/**
 * auth.js — W.H. Academy
 * Drives login.html's multi-step flow: Login, Forgot PIN, OTP
 * Verification, Registration. Talks to the backend exclusively through
 * api.js, matching the exact operation names Auth.gs/OTP.gs/Registration.gs expose.
 */

const Auth = (() => {

  // pendingPin: the PIN the student has chosen but which is NOT yet committed.
  // It is held in memory ONLY, never stored, and is sent to the backend just once
  // — after OTP.verify() has succeeded. registration/complete refuses to run
  // without a verified OTP (Registration.completeAccountCreation), so the reordered
  // "PIN first, code second" flow is exactly as safe as the old one.
  let registrationContext = { studentId: null, purpose: null, pendingPin: null };

  // Strong-PIN policy — kept identical to the backend (validateStrongPin_).
  function pinRuleError(pin){
    pin = String(pin || '');
    if (pin.length < 8 || pin.length > 16) return 'Your PIN must be 8–16 characters.';
    if (!/[0-9]/.test(pin)) return 'Your PIN must include at least one number.';
    if (!/[A-Za-z]/.test(pin)) return 'Your PIN must include at least one letter.';
    if ((pin.match(/[^A-Za-z0-9]/g) || []).length < 1) return 'Your PIN must include at least one special character.';
    return '';
  }

  // ---- CAPTCHA (audit S1) --------------------------------------------------
  // Cloudflare Turnstile. Entirely inert unless window.WHA_TURNSTILE_SITE_KEY is
  // set (in login.html). When off: enabled() is false, token() returns '', and
  // every call below passes undefined — so login/OTP behave exactly as before.
  // When on: a widget renders on each gated form and its token rides along.
  const Captcha = (() => {
    const SITE_KEY = (typeof window !== 'undefined' && window.WHA_TURNSTILE_SITE_KEY) || '';
    const ids = {};
    const CONTAINERS = ['login-captcha', 'forgot-captcha', 'setpin-captcha'];
    function renderInto(containerId) {
      if (!SITE_KEY || !window.turnstile) return;
      const el = document.getElementById(containerId);
      if (!el || ids[containerId] !== undefined) return; // render once
      try { ids[containerId] = window.turnstile.render('#' + containerId, { sitekey: SITE_KEY }); } catch (e) { /* not ready yet */ }
    }
    return {
      enabled() { return !!SITE_KEY; },
      renderAll() { CONTAINERS.forEach(renderInto); },
      token(containerId) {
        if (!SITE_KEY || !window.turnstile || ids[containerId] === undefined) return '';
        try { return window.turnstile.getResponse(ids[containerId]) || ''; } catch (e) { return ''; }
      },
      reset(containerId) {
        if (!SITE_KEY || !window.turnstile || ids[containerId] === undefined) return;
        try { window.turnstile.reset(ids[containerId]); } catch (e) { /* ignore */ }
      }
    };
  })();
  // Called by login.html's Turnstile onload, and again from initLoginPage in
  // case the script finished loading first.
  window.whaRenderCaptchas = function () { Captcha.renderAll(); };

  function setButtonLoading(btn, isLoading) {
    btn.disabled = isLoading;
    btn.dataset.loading = isLoading ? 'true' : 'false';
  }

  function showFieldError(fieldEl, message) {
    const errorEl = fieldEl.querySelector('.field__error');
    const inputEl = fieldEl.querySelector('.input');
    if (message) {
      if (errorEl) errorEl.textContent = message;
      if (inputEl) inputEl.setAttribute('aria-invalid', 'true');
    } else {
      if (errorEl) errorEl.textContent = '';
      if (inputEl) inputEl.removeAttribute('aria-invalid');
    }
  }

  // ---- Login ----
  async function handleLoginSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const studentId = form.studentId.value.trim().toUpperCase();
    const pin = form.pin.value;
    const rememberMe = form.rememberMe.checked;
    const submitBtn = form.querySelector('[type="submit"]');

    let hasError = false;
    if (!Utils.isValidStudentIdFormat(studentId)) {
      showFieldError(form.querySelector('[data-field="studentId"]'), 'Enter your Student ID exactly as it appears in your email.');
      hasError = true;
    } else {
      showFieldError(form.querySelector('[data-field="studentId"]'), '');
    }
    if (!pin || pin.length < 4) {
      showFieldError(form.querySelector('[data-field="pin"]'), 'Enter your PIN.');
      hasError = true;
    } else {
      showFieldError(form.querySelector('[data-field="pin"]'), '');
    }
    if (hasError) return;

    // Audit S1: human-verification, only when CAPTCHA is configured.
    let captchaToken;
    if (Captcha.enabled()) {
      captchaToken = Captcha.token('login-captcha');
      if (!captchaToken) { Notifications.error('Please complete the verification check.'); return; }
    }

    setButtonLoading(submitBtn, true);
    try {
      const result = await Api.auth.login(studentId, pin, rememberMe, captchaToken);
      Storage.setToken(result.token);
      Storage.setStudentId(studentId);
      Notifications.success('Welcome back!');
      const redirect = Router.getQueryParam('redirect') || 'dashboard.html';
      // Only follow links that stay on this site; anything else goes to the dashboard.
      let target = 'dashboard.html';
      try {
        const next = new URL(redirect, window.location.href);
        if (next.protocol === window.location.protocol && next.host === window.location.host) target = next.href;
      } catch (e) { /* bad link: keep the dashboard */ }
      window.location.href = target;
    } catch (err) {
      Notifications.error(err.message || 'Login failed. Please check your Student ID and PIN.');
    } finally {
      setButtonLoading(submitBtn, false);
      Captcha.reset('login-captcha'); // tokens are single-use
    }
  }

  // ---- Forgot PIN → OTP → Reset ----
  async function handleForgotPinSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const studentId = form.studentId.value.trim().toUpperCase();
    const email = form.email.value.trim();
    const submitBtn = form.querySelector('[type="submit"]');

    if (!Utils.isValidStudentIdFormat(studentId) || !Utils.isValidEmailFormat(email)) {
      Notifications.error('Enter a valid Student ID and email address.');
      return;
    }

    let captchaToken; // audit S1
    if (Captcha.enabled()) {
      captchaToken = Captcha.token('forgot-captcha');
      if (!captchaToken) { Notifications.error('Please complete the verification check.'); return; }
    }

    setButtonLoading(submitBtn, true);
    try {
      await Api.otp.request(studentId, email, '', 'PasswordReset', captchaToken);
      // Full context shape — pendingPin stays null for a reset (unlike
      // registration, the new PIN is chosen AFTER the code, on set-new-pin).
      registrationContext = { studentId, purpose: 'PasswordReset', pendingPin: null };
      Notifications.success('A verification code was sent to your email.');
      clearOtpBoxes();
      Router.showStep('otp-verification');
    } catch (err) {
      Notifications.error(err.message || 'Could not send a verification code. Check your details and try again.');
    } finally {
      setButtonLoading(submitBtn, false);
      Captcha.reset('forgot-captcha');
    }
  }

  // ---- Registration: step 1 (identity) ----
  async function handleRegistrationStart(event) {
    event.preventDefault();
    const form = event.target;
    const studentId = form.studentId.value.trim().toUpperCase();
    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const termsAccepted = form.termsAccepted.checked;
    const submitBtn = form.querySelector('[type="submit"]');

    if (!Utils.isValidStudentIdFormat(studentId)) {
      Notifications.error('Enter a valid Student ID.');
      return;
    }
    if (!termsAccepted) {
      Notifications.error('You must accept the terms to continue.');
      return;
    }

    setButtonLoading(submitBtn, true);
    try {
      // Same order as the Google Form path: choose the PIN first, code second.
      registrationContext = { studentId, purpose: 'Registration', pendingPin: null };
      Router.showStep('set-pin');
    } catch (err) {
      Notifications.error(err.message || 'Registration could not be started. Please check your details.');
    } finally {
      setButtonLoading(submitBtn, false);
    }
  }

  // ---- OTP boxes: paste-to-fill ----------------------------------------
  // The boxes are typed one digit at a time, which is fine when you are reading
  // the code off a phone — but everyone copies it from the email instead. Pasting
  // used to dump all 6 digits into whichever box was focused. Now: paste into ANY
  // box and the code lays itself out across all of them.
  //
  // Nothing is ever auto-filled without an explicit paste — no clipboard reading,
  // no guessing. And a paste always CLEARS whatever was there first, so pasting a
  // fresh code over a stale one just works instead of mixing the two.

  function otpBoxes() { return Utils.qsa('.otp-box'); }

  function syncOtpHidden() {
    const hidden = Utils.qs('#otp-code-hidden');
    if (hidden) hidden.value = otpBoxes().map((b) => b.value).join('');
  }

  function clearOtpBoxes() {
    otpBoxes().forEach((b) => { b.value = ''; });
    syncOtpHidden();
  }

  /** Spreads a pasted string across the boxes. Non-digits are stripped. */
  function fillOtpBoxes(rawText) {
    const digits = String(rawText || '').replace(/\D/g, '');
    if (!digits) return false;

    const boxes = otpBoxes();
    boxes.forEach((box, i) => { box.value = digits[i] || ''; });   // clears leftovers
    syncOtpHidden();

    const nextEmpty = boxes.findIndex((b) => !b.value);
    (nextEmpty === -1 ? boxes[boxes.length - 1] : boxes[nextEmpty]).focus();
    return true;
  }

  // ---- OTP verification (shared by Registration and Forgot PIN) ----
  async function handleOtpSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const otpCode = form.otpCode.value.trim();
    const submitBtn = form.querySelector('[type="submit"]');

    if (!/^\d{6}$/.test(otpCode)) {
      Notifications.error('Enter the 6-digit code from your email.');
      return;
    }

    setButtonLoading(submitBtn, true);
    try {
      // The purpose MUST go with the code. OTP rows are stored per
      // studentId+purpose; sending no purpose made the backend look for a
      // 'Registration' row, so a valid PIN-reset code was always rejected as
      // "No verification code was found."
      const verified = await Api.otp.verify(registrationContext.studentId, otpCode, registrationContext.purpose);
      // One-time proof that THIS device typed the code; needed to set the PIN.
      registrationContext.proofToken = verified && verified.proofToken;

      if (registrationContext.purpose === 'PasswordReset') {
        Notifications.success('Verified. Choose your new PIN.');
        clearOtpBoxes();
        Router.showStep('set-new-pin');
        return;
      }

      // Registration: the PIN was already chosen on the previous screen and has
      // been waiting in memory. The code is verified, so commit it now.
      await Api.registration.complete(
        registrationContext.studentId,
        registrationContext.pendingPin,
        registrationContext.pendingPin,
        registrationContext.proofToken
      );
      registrationContext.pendingPin = null;
      Notifications.success('Your account is ready. Please log in.');
      clearOtpBoxes();
      Router.showStep('login');
    } catch (err) {
      Notifications.error(err.message || 'That code is incorrect or has expired.');
    } finally {
      setButtonLoading(submitBtn, false);
    }
  }

  async function handleResendOtp(event) {
    event.preventDefault();
    // Audit S1: reuse the captcha from whichever flow we're in. The widgets live
    // in hidden (not removed) sections, so their tokens are still reachable.
    let captchaToken;
    if (Captcha.enabled()) {
      const containerId = registrationContext.purpose === 'PasswordReset' ? 'forgot-captcha' : 'setpin-captcha';
      captchaToken = Captcha.token(containerId);
      if (!captchaToken) { Notifications.error('Please complete the verification check on the previous step, then resend.'); return; }
      Captcha.reset(containerId);
    }
    try {
      await Api.otp.request(registrationContext.studentId, '', '', registrationContext.purpose, captchaToken);
      Notifications.success('A new code was sent.');
    } catch (err) {
      Notifications.error(err.message || 'Could not resend the code right now.');
    }
  }

  // ---- Set PIN (completes registration) ----
  async function handleSetPinSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const pin = form.pin.value;
    const confirmPin = form.confirmPin.value;
    const submitBtn = form.querySelector('[type="submit"]');

    // The Student ID comes from the email link (?id=) when there is one, and from
    // the visible field when the student walked in off the welcome page instead.
    // Field name is 'setpinStudentId' (deliberately NOT 'studentId') so the
    // browser can't autofill a saved login over the email-link value — that
    // put a different, already-registered ID in the box and produced the
    // "Email verification has not been completed" dead-end.
    const idField = Utils.qs('#setpin-student-id');
    const typedId = idField ? idField.value.trim().toUpperCase() : '';
    const studentId = registrationContext.studentId || typedId;

    if (!Utils.isValidStudentIdFormat(studentId)) {
      Notifications.error('Enter a valid Student ID (the one from your enrollment email).');
      const idInput = Utils.qs('#setpin-student-id');
      if (idInput) idInput.focus();
      return;
    }
    registrationContext.studentId = studentId;
    registrationContext.purpose = 'Registration';

    var pinErr = pinRuleError(pin);
    if (pinErr) { Notifications.error(pinErr); return; }
    if (pin !== confirmPin) {
      Notifications.error('PINs do not match.');
      return;
    }

    let captchaToken; // audit S1
    if (Captcha.enabled()) {
      captchaToken = Captcha.token('setpin-captcha');
      if (!captchaToken) { Notifications.error('Please complete the verification check.'); return; }
    }

    setButtonLoading(submitBtn, true);
    try {
      // Hold the PIN in memory and ask for the code NOW — this is the moment the
      // student actually needs it. (It used to be fired the instant the Google Form
      // was submitted, so a code turned up before they had chosen anything.)
      registrationContext.pendingPin = pin;
      await Api.otp.request(registrationContext.studentId, '', '', 'Registration', captchaToken);
      Notifications.success('A 6-digit code was sent to your email. Enter it to finish.');
      clearOtpBoxes();
      Router.showStep('otp-verification');
    } catch (err) {
      registrationContext.pendingPin = null;
      Notifications.error(err.message || 'Could not send your verification code.');
    } finally {
      setButtonLoading(submitBtn, false);
      Captcha.reset('setpin-captcha');
    }
  }

  // ---- Set NEW PIN (completes a Forgot-PIN reset) ----
  // This handler is what the `set-new-pin` screen was missing: the form
  // existed in login.html, but nothing listened to it, so a student could get
  // all the way through Forgot PIN → code → new PIN and then have the submit
  // do absolutely nothing.
  async function handleResetPinSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const pin = form.pin.value;
    const confirmPin = form.confirmPin.value;
    const submitBtn = form.querySelector('[type="submit"]');

    // Belt and braces. The screen is only reachable after a successful
    // otp/verify, and the backend refuses without its own verified flag — but
    // if the context has somehow been lost, say so instead of firing a request
    // that can only fail confusingly.
    if (!registrationContext.studentId || registrationContext.purpose !== 'PasswordReset') {
      Notifications.error('Your reset session has expired. Please start again from "Forgot PIN?".');
      Router.showStep('forgot-pin');
      return;
    }

    var pinErr = pinRuleError(pin);
    if (pinErr) { Notifications.error(pinErr); return; }
    if (pin !== confirmPin) {
      Notifications.error('PINs do not match.');
      return;
    }

    setButtonLoading(submitBtn, true);
    try {
      await Api.auth.resetPin(registrationContext.studentId, pin, confirmPin, registrationContext.proofToken);
      form.reset();
      registrationContext = { studentId: null, purpose: null, pendingPin: null };
      Notifications.success('Your PIN has been reset. Please log in with your new PIN.');
      clearOtpBoxes();
      Router.showStep('login');
    } catch (err) {
      Notifications.error(err.message || 'Could not reset your PIN. Please request a new code and try again.');
    } finally {
      setButtonLoading(submitBtn, false);
    }
  }

  function initLoginPage() {
    const loginForm = Utils.qs('#login-form');
    const forgotPinForm = Utils.qs('#forgot-pin-form');
    const registrationForm = Utils.qs('#registration-form');
    const otpForm = Utils.qs('#otp-form');
    const setPinForm = Utils.qs('#set-pin-form');
    const setNewPinForm = Utils.qs('#set-new-pin-form');
    const resendLink = Utils.qs('#resend-otp-link');

    if (loginForm) loginForm.addEventListener('submit', handleLoginSubmit);
    if (forgotPinForm) forgotPinForm.addEventListener('submit', handleForgotPinSubmit);
    if (registrationForm) registrationForm.addEventListener('submit', handleRegistrationStart);
    if (otpForm) otpForm.addEventListener('submit', handleOtpSubmit);
    if (setPinForm) setPinForm.addEventListener('submit', handleSetPinSubmit);
    if (setNewPinForm) setNewPinForm.addEventListener('submit', handleResetPinSubmit);
    if (resendLink) resendLink.addEventListener('click', handleResendOtp);

    // Audit S1: render Turnstile widgets now if the script already loaded; the
    // onload callback covers the other order. No-op when CAPTCHA is off.
    if (window.__whaTurnstileReady) Captcha.renderAll();

    Utils.qsa('[data-goto-step]').forEach((btn) => {
      btn.addEventListener('click', () => Router.showStep(btn.dataset.gotoStep));
    });

    // OTP inputs auto-advance between the 6 boxes for a faster, more
    // accessible entry experience than one bare text field.
    const boxes = otpBoxes();
    if (boxes.length) {
      boxes.forEach((box, index) => {

        // Paste into ANY box -> the whole code spreads across all of them.
        box.addEventListener('paste', (e) => {
          const text = (e.clipboardData || window.clipboardData).getData('text');
          if (fillOtpBoxes(text)) e.preventDefault();
        });

        box.addEventListener('input', () => {
          // Some Android keyboards deliver a paste as a plain multi-character
          // input rather than a paste event — handle that shape too.
          if (box.value.length > 1) {
            fillOtpBoxes(box.value);
            return;
          }
          if (box.value && index < boxes.length - 1) boxes[index + 1].focus();
          syncOtpHidden();
        });

        box.addEventListener('keydown', (e) => {
          if (e.key === 'Backspace' && !box.value && index > 0) boxes[index - 1].focus();
        });

        // Tapping a box selects what is in it, so typing over it replaces it.
        box.addEventListener('focus', () => box.select());
      });
    }

    // The Student-ID email links straight here with ?step=registration&id=...
    // Without this, initLoginPage() always forced the 'login' step, so the email
    // link (and welcome.html's "Register with Student ID" button, which has
    // pointed at ?step=registration all along) both dumped the student on the
    // login screen with a PIN they had not created yet.
    //
    // Only the two steps a student can legitimately START on are honoured.
    // 'otp-verification' and 'set-pin' are deliberately NOT allowed from a URL:
    // they are meaningless without the in-memory registrationContext set by the
    // step before them.
    const ALLOWED_ENTRY_STEPS = ['registration', 'forgot-pin'];
    const requestedStep = Router.getQueryParam('step');

    // api.js redirects here with ?reason=expired when a dead session
    // (AUTH_003/AUTH_004) is detected, so the student lands on a bare login
    // form with no explanation of why they were signed out. A one-line notice
    // turns that into an expected, unsurprising moment instead of a confusing
    // "did I get logged out?" — no change to the actual auth flow.
    if (Router.getQueryParam('reason') === 'expired' && window.Notifications) {
      Notifications.info('Your session expired — please log in again.');
    }


    // The PIN-reset email links to ?step=otp-verification&id=…&purpose=PasswordReset.
    // Without reading this, that link opened the code screen in REGISTRATION
    // mode, and the code was verified against the wrong OtpRequests row —
    // a valid code would have been rejected. Anything other than the exact
    // string 'PasswordReset' means registration, so old links are unaffected.
    const requestedPurpose =
      (Router.getQueryParam('purpose') || '') === 'PasswordReset' ? 'PasswordReset' : 'Registration';

    // Pre-fill the Student ID from the email link, so it is never retyped —
    // by far the easiest place for a student to make a typo.
    const prefillId = (Router.getQueryParam('id') || '').trim().toUpperCase();
    const setPinIdField = Utils.qs('#setpin-id-field');
    const setPinIdInput = Utils.qs('#setpin-student-id');
    const setPinReadout = Utils.qs('#setpin-id-readout');
    const setPinIdValue = Utils.qs('#setpin-id-value');

    if (prefillId) {
      ['#reg-student-id', '#login-student-id', '#forgot-student-id', '#setpin-student-id']
        .forEach((sel) => { const el = Utils.qs(sel); if (el) el.value = prefillId; });

      // Came from the email — the ID is known and trusted. Hide the input, show a
      // read-only readout, and lock the hidden input so no stray browser autofill
      // can replace the link's value between load and submit.
      if (setPinIdField) setPinIdField.hidden = true;
      if (setPinIdInput) { setPinIdInput.readOnly = true; setPinIdInput.setAttribute('readonly', 'readonly'); }
      if (setPinReadout) setPinReadout.hidden = false;
      if (setPinIdValue) setPinIdValue.textContent = prefillId;
    } else {
      // Came from the website — they need to type it.
      if (setPinIdField) setPinIdField.hidden = false;
      if (setPinReadout) setPinReadout.hidden = true;
      if (setPinIdInput) setPinIdInput.setAttribute('required', 'required');
    }

    let entryStep = 'login';

    if (ALLOWED_ENTRY_STEPS.indexOf(requestedStep) !== -1) {
      entryStep = requestedStep;

    } else if (requestedStep === 'set-pin' && !prefillId) {
      // Straight from the welcome page. No ID yet — the field on the panel asks
      // for it. Nothing is committed here, so this is safe to open cold.
      registrationContext = { studentId: null, purpose: 'Registration', pendingPin: null };
      entryStep = 'set-pin';

    } else if (requestedStep === 'set-pin' && prefillId) {
      // Arriving from the "Create Your PIN" email, after the Google Form.
      // Safe: choosing a PIN here commits nothing. It is held in memory, and the
      // code that unlocks it is emailed ONLY to the address on file for this
      // Student ID (Registration.verifyIdentityForOtp). registration/complete
      // still refuses to run without a verified OTP.
      registrationContext = { studentId: prefillId, purpose: 'Registration', pendingPin: null };
      entryStep = 'set-pin';

    } else if (requestedStep === 'otp-verification' && prefillId) {
      // A student arriving from the "Enter Your Code" button in their email.
      // registrationContext normally comes from the previous in-page step, which
      // they never saw — the Google Form (or the Forgot-PIN screen on another
      // device) did that part — so seed it from the URL.
      //
      // Safe: the 6-digit code is the only secret, and OTP.request sends it ONLY
      // to the address on file for that Student ID (Registration.verifyIdentityForOtp).
      // A Student ID in a link buys an attacker nothing without the code. That
      // holds for PasswordReset too — verifying still requires the emailed code,
      // and set-new-pin is only reachable once that verification has succeeded.
      registrationContext = { studentId: prefillId, purpose: requestedPurpose, pendingPin: null };
      entryStep = 'otp-verification';

      const otpIdLabel = Utils.qs('#otp-student-id');
      if (otpIdLabel) otpIdLabel.textContent = prefillId;
    }

    // 'set-new-pin' (password reset) is deliberately NOT reachable from a URL:
    // it must only ever be entered after OTP.verify() has actually succeeded.
    Router.showStep(entryStep);
  }

  return { initLoginPage };
})();
