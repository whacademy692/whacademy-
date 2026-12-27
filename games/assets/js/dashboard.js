/**
 * dashboard.js — W.H. Academy
 * Renders dashboard.html from the dashboard/compose payload
 * (Dashboard.gs): { recommendation, xpTotal, streak, revisionDueCount,
 * weakTopics, recentAchievements, recentCertificates }.
 */

(function () {

  const RECOMMENDATION_COPY = {
    1: { title: 'Continue where you left off', cta: 'Continue', href: (data) => `games.html?chapter=${encodeURIComponent(data.chapterRef)}` },
    2: { title: 'Time to revise', cta: 'Start Revision', href: () => 'revision.html' },
    3: { title: 'A topic worth practicing', cta: 'Practice Now', href: () => 'games.html' },
    4: { title: 'Ready for something new', cta: 'Browse Chapters', href: () => 'games.html' }
  };

  function renderSkeleton() {
    Utils.qs('#dashboard-content').hidden = true;
    Utils.qs('#dashboard-skeleton').hidden = false;
  }

  /**
   * Shows WHO is signed in — name, class and Student ID — plus a one-tap
   * "Not you? Log out".
   *
   * Siblings routinely share one device and one parent email, each with their
   * own Student ID. Before this, nothing on screen said which child was signed
   * in: if one forgot to log out, the next would land silently in the wrong
   * account and start earning XP there, with no way to notice. This is the
   * cheap, high-value part of proper multi-profile support.
   */
  function renderIdentity(profile, plan) {
    const banner = Utils.qs('#identity-banner');
    if (!banner || !profile || !profile.studentId) return;

    const name = (profile.fullName || '').trim();
    const initial = name ? name.charAt(0).toUpperCase() : '?';

    Utils.qs('#identity-initial').textContent = initial;
    Utils.qs('#identity-name').textContent = name || 'Signed in';

    const cls = Utils.qs('#identity-class');
    cls.textContent = profile.classLevel ? 'Class ' + profile.classLevel : '';
    cls.hidden = !profile.classLevel;

    const idChip = Utils.qs('#identity-id');
    idChip.textContent = profile.studentId;
    idChip.hidden = false;

    // Plan pill. An unknown / empty plan shows nothing (that student keeps full access).
    const pill = Utils.qs('#identity-plan');
    const tier = (typeof Plan !== 'undefined' && Plan.normalize) ? Plan.normalize(plan) : String(plan || '');
    const known = tier === 'Basic' || tier === 'Plus' || tier === 'Max';
    pill.className = known ? 'idc__plan idc__plan--' + tier : 'idc__plan';
    pill.textContent = known ? tier + ' plan' : '';
    pill.hidden = !known;

    banner.hidden = false;
  }

  function renderRecommendation(recommendation) {
    const card = Utils.qs('#recommendation-card');
    const copy = RECOMMENDATION_COPY[recommendation.tier] || RECOMMENDATION_COPY[4];
    card.querySelector('.card--nav__title').textContent = copy.title;
    const subtitleEl = card.querySelector('.card--nav__meta');
    if (recommendation.tier === 2) {
      subtitleEl.textContent = `${recommendation.data.dueCount} item(s) due for revision`;
    } else if (recommendation.tier === 3 && recommendation.data.topic) {
      subtitleEl.textContent = `Focus area: ${recommendation.data.topic.topicTag}`;
    } else if (recommendation.tier === 1 && recommendation.data.chapterRef) {
      subtitleEl.textContent = recommendation.data.chapterRef.split('/').pop().replace(/_/g, ' ');
    } else {
      subtitleEl.textContent = 'Explore your next chapter';
    }
    const ctaBtn = card.querySelector('.btn');
    ctaBtn.textContent = copy.cta;
    ctaBtn.href = copy.href(recommendation.data);
  }

  function renderStats(data) {
    const xpEl = Utils.qs('#stat-xp .card--stat__value');
    Animations.countUp(xpEl, 0, data.xpTotal);

    const streakEl = Utils.qs('#stat-streak .card--stat__value');
    streakEl.textContent = data.streak.currentStreak;
    Utils.qs('#stat-streak .card--stat__label').textContent = Utils.pluralize(data.streak.currentStreak, 'day streak');

    Utils.qs('#stat-revision .card--stat__value').textContent = data.revisionDueCount;
  }

  function renderWeakTopics(weakTopics) {
    const container = Utils.qs('#weak-topics-list');
    container.innerHTML = '';
    if (!weakTopics || weakTopics.length === 0) {
      container.appendChild(Utils.createEl('p', { class: 'text-body-sm', text: 'No focus areas right now — nice work.' }));
      return;
    }
    weakTopics.forEach((topic) => {
      const row = Utils.createEl('a', { class: 'card card--interactive cluster', href: `revision.html?topic=${encodeURIComponent(topic.topicTag)}`, style: 'justify-content:space-between;' }, [
        Utils.createEl('span', { text: topic.topicTag.replace(/-/g, ' ') }),
        Utils.createEl('span', { class: 'badge badge--warning', text: Utils.formatPercent(topic.accuracy) })
      ]);
      container.appendChild(row);
    });
  }

  function renderAchievements(achievements) {
    const container = Utils.qs('#recent-achievements');
    container.innerHTML = '';
    if (!achievements || achievements.length === 0) {
      container.appendChild(Utils.createEl('p', { class: 'text-body-sm', text: 'Complete a chapter to earn your first achievement.' }));
      return;
    }
    achievements.forEach((a) => {
      container.appendChild(Utils.createEl('div', { class: 'achievement-card' }, [
        Utils.createEl('div', { class: 'badge badge--info', text: a.category }),
        Utils.createEl('p', { class: 'achievement-card__title', text: a.achievementId.replace(/-/g, ' ') })
      ]));
    });
  }

  function renderCertificates(certificates) {
    const container = Utils.qs('#recent-certificates');
    container.innerHTML = '';
    if (!certificates || certificates.length === 0) {
      container.appendChild(Utils.createEl('p', { class: 'text-body-sm', text: 'Finish a chapter to earn your first certificate.' }));
      return;
    }
    certificates.forEach((c) => {
      container.appendChild(Utils.createEl('a', { class: 'card card--interactive', href: 'achievements.html#certificates' }, [
        Utils.createEl('p', { style: 'font-weight:700;', text: c.scopeRef.split('/').pop().replace(/_/g, ' ') }),
        Utils.createEl('p', { class: 'text-caption', text: Utils.formatFriendlyDate(c.issuedAt) })
      ]));
    });
  }

  /**
   * MY SUBJECTS — the enrolledScope-gated content list.
   *
   * The student sees only their class and (for Class 9-12) only their chosen
   * subjects. Each chapter shows exactly the buttons that are wired for it:
   * Notes, Quiz, Game. Chapters with nothing wired yet read "Coming soon".
   */
  function renderMySubjects(profile) {
    const section = Utils.qs('#my-subjects-section');
    const list = Utils.qs('#my-subjects-list');
    const intro = Utils.qs('#my-subjects-intro');
    const tag = Utils.qs('#my-subjects-tag');
    if (!section || !list) return;

    // Guard: the registry + scope modules must be present.
    if (!window.WHA_Scope || !window.WHA_CONTENT) { section.hidden = true; return; }

    const scope = window.WHA_Scope.parse(profile && profile.enrolledScope);
    const subjects = window.WHA_Scope.allowedSubjects(scope, window.WHA_CONTENT);

    if (!subjects.length) {
      // Enrolled class/subjects have no content in the registry yet (e.g. Class
      // 10-12), OR the scope was empty. Either way, show nothing rather than
      // leaking other classes' material.
      // Exception: a KPK / Punjab Board student whose board has no content for their class yet gets a friendly note.
      if (scope.board && scope.classLevel !== null) {
        section.hidden = false;
        if (intro) intro.textContent = 'Your study material is being prepared.';
        if (tag) tag.textContent = 'Class ' + scope.classLevel;
        list.innerHTML = '';
        list.appendChild(Utils.createEl('div', { class: 'empty-state' }, [
          Utils.createEl('p', { class: 'empty-state__title', text: 'Your content is being added' }),
          Utils.createEl('p', { text: 'Notes and games for your board are being added chapter by chapter. Check back soon.' })
        ]));
        return;
      }
      section.hidden = true;
      return;
    }
    section.hidden = false;

    const subjectNames = subjects.map((x) => x.name);
    const isOLevel = scope.board === 'olevel';
    if (intro && isOLevel) {
      intro.textContent = 'Cambridge O Level Mathematics. Choose your book below; every chapter that is uploaded is yours to open.';
    } else if (intro) {
      intro.textContent = scope.fullClass
        ? 'You are enrolled in Class ' + scope.classLevel + '. Everything below is yours to explore.'
        : 'You have enrolled for these subjects: ' + subjectNames.join(', ') + '.';
    }
    if (tag) tag.textContent = isOLevel ? 'Cambridge O Level' : ('Class ' + (scope.classLevel || ''));

    list.innerHTML = '';
    renderSubjectGrid(subjects, list);
  }

  // Fallback palette (primary, light-secondary) for subjects without a token.
  const SUBJECT_PALETTE = [
    ['#4f46e5', '#e4e3fb'], ['#0ea5e9', '#dbf0fd'], ['#0d9488', '#d3f1ed'],
    ['#c2410c', '#fbe3d5'], ['#0891b2', '#d5f0f7'], ['#7c3aed', '#ede9fe'],
    ['#db2777', '#fce7f3'], ['#16a34a', '#dcfce7']
  ];

  function subjectColors(name) {
    const slug = String(name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const known = ['science', 'mathematics', 'computerscience', 'geography', 'history'];
    if (known.indexOf(slug) >= 0) {
      return {
        primary: 'var(--subject-' + slug + '-primary)',
        secondary: 'var(--subject-' + slug + '-secondary)'
      };
    }
    let h = 0;
    for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) % SUBJECT_PALETTE.length;
    return { primary: SUBJECT_PALETTE[h][0], secondary: SUBJECT_PALETTE[h][1] };
  }

  // View 1: a grid of gradient subject cards. Tapping one opens its chapters.
  function renderSubjectGrid(subjects, container) {
    container.innerHTML = '';
    const grid = Utils.createEl('div', { class: 'subject-grid' });
    subjects.forEach((subject) => {
      const c = subjectColors(subject.name);
      const card = Utils.createEl('button', {
        class: 'subject-card', type: 'button',
        style: '--sc-primary:' + c.primary + '; --sc-secondary:' + c.secondary + ';'
      }, [
        Utils.createEl('span', { class: 'subject-card__name', text: subject.name }),
        Utils.createEl('span', { class: 'subject-card__count', text: subject.chapters.length ? (subject.chapters.length + ' chapters') : 'Content coming soon' }),
        Utils.createEl('span', { class: 'subject-card__go', text: 'View chapters →' })
      ]);
      card.addEventListener('click', () => renderSubjectChapters(subject, container, subjects));
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }

  // View 2: the chosen subject's chapters, tinted in that subject's colour,
  // with a button back to the grid.
  function renderSubjectChapters(subject, container, allSubjects) {
    container.innerHTML = '';
    const c = subjectColors(subject.name);
    const vars = '--sc-primary:' + c.primary + '; --sc-secondary:' + c.secondary + ';';

    const back = Utils.createEl('button', { class: 'btn btn--secondary btn--sm', type: 'button' },
      [Utils.createEl('span', { text: subject.book ? '← All books' : '← All subjects' })]);
    back.addEventListener('click', () => renderSubjectGrid(allSubjects, container));
    container.appendChild(back);

    container.appendChild(Utils.createEl('div', { class: 'subject-chapters__header', style: vars }, [
      Utils.createEl('h3', { class: 'subject-chapters__title', text: subject.book ? ('Mathematics · ' + subject.name) : subject.name }),
      Utils.createEl('span', { class: 'subject-chapters__count', text: subject.chapters.length ? (subject.chapters.length + ' chapters') : 'Coming soon' })
    ]));

    const listWrap = Utils.createEl('div', { class: 'chapter-list', style: vars });
    if (!subject.chapters.length) {
      listWrap.appendChild(Utils.createEl('div', { class: 'empty-state' }, [
        Utils.createEl('p', { class: 'empty-state__title', text: 'Content is being added' }),
        Utils.createEl('p', { text: subject.book ? 'The chapters for this book will appear here very soon.' : 'The chapters for this subject will appear here very soon.' })
      ]));
    }
    subject.chapters.forEach((ch) => listWrap.appendChild(renderChapterRow(ch)));
    container.appendChild(listWrap);
  }

  function renderChapterRow(chapter) {
    const row = Utils.createEl('div', { class: 'chapter-item' });

    const label = chapter.n ? ('Ch ' + chapter.n + '  ·  ' + chapter.title) : chapter.title;
    row.appendChild(Utils.createEl('span', { class: 'chapter-item__label', text: label }));

    const actions = Utils.createEl('div', { class: 'chapter-item__actions' });
    let any = false;

    if (chapter.game) {
      any = true;
      actions.appendChild(Utils.createEl('a', {
        class: 'btn btn--primary btn--sm', href: chapter.game,
        'aria-label': 'Play ' + chapter.title
      }, [Utils.createEl('span', { text: 'Play' })]));
    }
    if (chapter.notes) {
      any = true;
      actions.appendChild(Utils.createEl('a', {
        class: 'btn btn--secondary btn--sm', href: chapter.notes,
        target: '_blank', rel: 'noopener', 'aria-label': 'Notes for ' + chapter.title
      }, [Utils.createEl('span', { text: 'Notes' })]));
    }
    if (chapter.quiz) {
      any = true;
      actions.appendChild(Utils.createEl('a', {
        class: 'btn btn--secondary btn--sm', href: chapter.quiz,
        target: '_blank', rel: 'noopener', 'aria-label': 'Quiz for ' + chapter.title
      }, [Utils.createEl('span', { text: 'Quiz' })]));
    }
    if (!any) {
      actions.appendChild(Utils.createEl('span', { class: 'text-caption', text: 'Coming soon' }));
    }

    row.appendChild(actions);
    return row;
  }

  function renderError() {
    Utils.qs('#dashboard-skeleton').hidden = true;
    Utils.qs('#dashboard-error').hidden = false;
  }

  // ---- Yearly promotion lock (4c) ------------------------------------------
  // Same enrollment config as enroll.html / the admin panel, so the scope the
  // backend computes matches exactly.
  var PROMO_STREAMS = { low: ['Not applicable'], matric: ['Biology group','Computer group'], inter: ['Pre-Medical','Pre-Engineering','ICS'] };
  // Subjects depend on the STREAM for classes 9-12 (Federal board groups).
  var PROMO_SUBJECTS_MIDDLE = ['Mathematics','Science','History','Geography','Computer'];
  var PROMO_SUBJECTS_BY_STREAM = {
    'Biology group':   ['Mathematics','Physics','Chemistry','Biology'],
    'Computer group':  ['Mathematics','Physics','Chemistry','Computer'],
    'Pre-Medical':     ['Physics','Chemistry','Biology'],
    'Pre-Engineering': ['Physics','Chemistry','Mathematics'],
    'ICS':             ['Physics','Mathematics','Computer']
  };
  function promoSubjectsFor(cls, stream){
    if (Number(cls) <= 8) return PROMO_SUBJECTS_MIDDLE;
    if (Number(cls) >= 11) return ['Mathematics','Physics'];   // Intermediate: Math & Physics only
    return PROMO_SUBJECTS_BY_STREAM[String(stream||'')] || [];  // 9-10: by group (includes Computer)
  }
  function promoSubjChipsHtml(list){
    if (!list.length) return '<span style="color:#64748b;font-size:.9rem;">Choose your stream first to see its subjects.</span>';
    return list.map(function(sub){
      return '<label style="display:inline-flex;align-items:center;gap:6px;border:1px solid #cbd5e1;border-radius:999px;padding:6px 12px;margin:4px 6px 0 0;cursor:pointer;">' +
        '<input type="checkbox" class="promo-subj" value="' + promoEsc(sub) + '"> ' + promoEsc(sub) + '</label>';
    }).join('');
  }
  /* Middle: [tier, flat(all 5), per-subject]. Matric/Inter: [tier, per-subject]. */
  var PROMO_PLANS = { Middle: [['Basic',2500,999],['Plus',4700,1700],['Max',5500,2500]], Matric: [['Basic',1200],['Plus',1999],['Max',2500]], Intermediate: [['Basic',2000],['Plus',3300],['Max',3999]] };
  var _promoBand = '';
  function promoPlanOf(band, tier){ var r=null; (PROMO_PLANS[band]||[]).forEach(function(p){ if(p[0]===tier) r=p; }); return r; }
  function promoComputeFee(band, tier, count){ var p=promoPlanOf(band,tier); if(!p||!count) return 0; if(band==='Middle') return count>=5 ? p[1] : p[2]*count; return p[1]*count; }
  var PROMO_TUITION = ['Online','Home Tuition'];
  function promoKeyOf(c){ c = Number(c); return c <= 8 ? 'low' : (c <= 10 ? 'matric' : 'inter'); }
  function promoBandOf(c){ c = Number(c); return c <= 8 ? 'Middle' : (c <= 10 ? 'Matric' : 'Intermediate'); }
  function promoEsc(v){ return Utils.escapeHtml ? Utils.escapeHtml(String(v == null ? '' : v)) : String(v == null ? '' : v); }

  var promoPollTimer = null;
  function startPromoPoll(){
    if (promoPollTimer) return;
    // While the student is locked (filling or awaiting approval), quietly re-check
    // every 15s so an admin approval opens the new class on its own — no refresh.
    promoPollTimer = setInterval(function(){
      Api.dashboard.compose().then(function(data){ renderAll(data || {}); }).catch(function(){});
    }, 15000);
  }
  function stopPromoPoll(){ if (promoPollTimer){ clearInterval(promoPollTimer); promoPollTimer = null; } }
  function hidePromotionLock(){
    stopPromoPoll();
    var el = Utils.qs('#promotion-lock');
    if (el) { el.hidden = true; el.innerHTML = ''; }
  }

  // ---- Fee lock (v12.20) — mirrors the promotion lock -----------------------
  var _feePoll = null;
  function stopFeePoll(){ if (_feePoll) { clearInterval(_feePoll); _feePoll = null; } }
  function startFeePoll(){
    stopFeePoll();
    _feePoll = setInterval(function(){
      Api.dashboard.compose().then(function(data){
        try { Storage.setCachedDashboard(data); } catch (e) {}
        var fl = data && data.feeLock;
        if (!fl || !fl.locked) { renderAll(data || {}); }
      }).catch(function(){});
    }, 25000);
  }
  function hideFeeLock(){
    stopFeePoll();
    var el = Utils.qs('#fee-lock');
    if (el) { el.hidden = true; el.innerHTML = ''; }
  }
  function feeMoney(n){ n = Number(n) || 0; return 'Rs ' + n.toLocaleString('en-US'); }
  function showFeeLock(fl){
    var el = Utils.qs('#fee-lock');
    if (!el) return;
    var sk = Utils.qs('#dashboard-skeleton'); if (sk) sk.hidden = true;
    var c = Utils.qs('#dashboard-content'); if (c) c.hidden = true;
    var er = Utils.qs('#dashboard-error'); if (er) er.hidden = true;
    el.style.cssText = 'position:fixed;inset:0;z-index:9999;overflow:auto;background:var(--surface,#f8fafc);display:flex;align-items:flex-start;justify-content:center;padding:24px 16px;';
    el.hidden = false;
    startFeePoll();
    var wa = fl.whatsappUrl
      ? '<a href="' + promoEsc(fl.whatsappUrl) + '" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;background:#25d366;color:#fff;font-weight:700;padding:13px 22px;border-radius:12px;text-decoration:none;margin-top:6px;">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.1 1.5 5.9L0 24l6.3-1.5c1.7.9 3.7 1.5 5.7 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0z"/></svg>' +
        'I have paid — message on WhatsApp</a>'
      : '';
    el.innerHTML =
      '<div style="max-width:520px;width:100%;background:#fff;border:1px solid #fecaca;border-radius:16px;padding:28px;margin-top:40px;box-shadow:0 10px 30px rgba(2,6,23,.08);">' +
        '<div style="font-size:2rem;margin-bottom:6px;">🔒</div>' +
        '<h1 style="margin:0 0 8px;font-size:1.35rem;color:#dc2626;">Fee pending — dashboard locked</h1>' +
        '<p style="color:#475569;line-height:1.55;margin:0 0 10px;">You have not submitted your <strong>' + promoEsc(fl.label) + '</strong> fee ' +
          '(total <strong>' + feeMoney(fl.total) + '</strong>). Fee is due between the <strong>' + fl.dueFrom + '–' + fl.dueTo + '</strong> of each month.</p>' +
        '<p style="color:#475569;line-height:1.55;margin:0 0 16px;">If you have already paid, message W.H. Academy on WhatsApp with your <strong>Name, Father name and Class</strong> (Student ID too if you know it) and your <strong>payment screenshot</strong>. Once it is confirmed, your dashboard opens automatically.</p>' +
        wa +
        '<p style="color:#64748b;font-size:.85rem;margin-top:16px;">You can also open <a href="fee.html">My Fee</a> to see each month.</p>' +
      '</div>';
  }
  function showPromotionLock(promo){
    var el = Utils.qs('#promotion-lock');
    if (!el) return;
    Utils.qs('#dashboard-skeleton').hidden = true;
    var c = Utils.qs('#dashboard-content'); if (c) c.hidden = true;
    var er = Utils.qs('#dashboard-error'); if (er) er.hidden = true;
    el.style.cssText = 'position:fixed;inset:0;z-index:9999;overflow:auto;background:var(--surface,#f8fafc);display:flex;align-items:flex-start;justify-content:center;padding:24px 16px;';
    el.hidden = false;
    startPromoPoll();

    var target = promo.targetClass;
    if (promo.submitted) {
      el.innerHTML =
        '<div style="max-width:520px;width:100%;background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:28px;margin-top:40px;box-shadow:0 10px 30px rgba(2,6,23,.08);">' +
          '<h1 style="margin:0 0 8px;font-size:1.4rem;">Request submitted ✓</h1>' +
          '<p style="color:#475569;line-height:1.5;">Your promotion to <strong>Class ' + promoEsc(target) + '</strong> is now with W.H. Academy for approval. ' +
          'Once your fee is confirmed and approved, your new class opens automatically. You will keep your same PIN' +
          ' (your Student ID may change — we will email it).</p>' +
          '<p style="color:#64748b;font-size:.9rem;margin-top:14px;">You can close this page and come back later.</p>' +
        '</div>';
      return;
    }

    var k = promoKeyOf(target), band = promoBandOf(target);
    var isMiddle = Number(target) <= 8;
    var streamOpts = '<option value="">— Select —</option>' + PROMO_STREAMS[k].map(function(x){ return '<option' + (isMiddle && x === 'Not applicable' ? ' selected' : '') + '>' + promoEsc(x) + '</option>'; }).join('');
    var subjChips = promoSubjChipsHtml(promoSubjectsFor(target, isMiddle ? 'Not applicable' : ''));
    _promoBand = band;
    var planOpts = '<option value="">— Select —</option>' + PROMO_PLANS[band].map(function(p){
      var label = (band === 'Middle')
        ? (p[0] + ' — all 5: PKR ' + p[1].toLocaleString() + '  ·  or PKR ' + p[2].toLocaleString() + '/subject')
        : (p[0] + ' — PKR ' + p[1].toLocaleString() + ' per subject');
      return '<option value="' + p[0] + '">' + promoEsc(label) + '</option>';
    }).join('');
    var tuitionOpts = '<option value="">— Select —</option>' + PROMO_TUITION.map(function(t){ return '<option>' + promoEsc(t) + '</option>'; }).join('');

    el.innerHTML =
      '<div style="max-width:560px;width:100%;background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:28px;margin-top:24px;box-shadow:0 10px 30px rgba(2,6,23,.08);">' +
        '<h1 style="margin:0 0 6px;font-size:1.4rem;">You have been promoted 🎉</h1>' +
        '<p style="color:#475569;line-height:1.5;margin:0 0 18px;">Welcome to <strong>Class ' + promoEsc(target) + '</strong>! ' +
        'Choose your subjects and plan for the new class to continue. Your personal details and PIN stay the same.</p>' +
        '<div style="display:flex;flex-direction:column;gap:14px;">' +
          '<div><label style="font-weight:600;display:block;margin-bottom:4px;">Stream</label>' +
            '<select id="promo-stream" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;">' + streamOpts + '</select></div>' +
          '<div><label style="font-weight:600;display:block;margin-bottom:4px;">Subjects</label><div id="promo-subjects">' + subjChips + '</div></div>' +
          '<div><label style="font-weight:600;display:block;margin-bottom:4px;">Plan</label>' +
            '<select id="promo-plan" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;">' + planOpts + '</select></div>' +
          '<div><label style="font-weight:600;display:block;margin-bottom:4px;">Tuition mode</label>' +
            '<select id="promo-tuition" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:10px;">' + tuitionOpts + '</select></div>' +
          '<p class="promo-err" id="promo-err" style="color:#dc2626;font-size:.9rem;min-height:1em;margin:0;"></p>' +
          '<button id="promo-submit" class="btn btn--primary btn--lg" style="width:100%;">Submit for approval</button>' +
        '</div>' +
      '</div>';

    var streamSel = Utils.qs('#promo-stream');
    if (streamSel) streamSel.addEventListener('change', function(){
      var box = Utils.qs('#promo-subjects');
      if (box) box.innerHTML = promoSubjChipsHtml(promoSubjectsFor(target, this.value));
    });
    var btn = Utils.qs('#promo-submit');
    if (btn) btn.addEventListener('click', function(){ submitPromotion(target); });
  }
  function submitPromotion(target){
    var err = Utils.qs('#promo-err'); if (err) err.textContent = '';
    var stream = (Utils.qs('#promo-stream') || {}).value || '';
    var planRaw = (Utils.qs('#promo-plan') || {}).value || '';
    var tuition = (Utils.qs('#promo-tuition') || {}).value || '';
    var subjects = Array.prototype.slice.call(document.querySelectorAll('.promo-subj:checked')).map(function(c){ return c.value; });
    function bad(m){ if (err) err.textContent = m; }
    if (!stream) return bad('Please choose a stream.');
    if (!subjects.length) return bad('Please select at least one subject.');
    if (!planRaw) return bad('Please choose a plan.');
    if (!tuition) return bad('Please choose a tuition mode.');
    var planTier = planRaw, planPrice = promoComputeFee(_promoBand, planTier, subjects.length);
    var btn = Utils.qs('#promo-submit'); if (btn) { btn.disabled = true; btn.textContent = 'Submitting…'; }
    Api.request('student/promotionSubmit', { stream: stream, subjects: subjects, planTier: planTier, planPrice: planPrice, tuitionMode: tuition })
      .then(function(){ return Api.dashboard.compose(); })
      .then(function(data){ renderAll(data || {}); })
      .catch(function(e){
        if (btn) { btn.disabled = false; btn.textContent = 'Submit for approval'; }
        bad((e && e.message) || 'Something went wrong. Please try again.');
      });
  }

  // All seven panels in one place so a cache paint and a fresh paint stay
  // identical. Every render function clears its own container / sets its own
  // text, so calling this twice (cache first, fresh second) can never duplicate.
  function renderAll(data) {
    var promo = data && data.promotion;
    if (promo && promo.required) { showPromotionLock(promo); return; }
    hidePromotionLock();
    var fl = data && data.feeLock;
    if (fl && fl.locked) { showFeeLock(fl); return; }
    hideFeeLock();
    renderIdentity(data.profile, data.plan);
    if (typeof Router !== 'undefined' && Router.setUpgradePlan) Router.setUpgradePlan(data.plan, data.profile);
    renderRecommendation(data.recommendation);
    renderStats(data);
    renderWeakTopics(data.weakTopics);
    renderAchievements(data.recentAchievements);
    renderCertificates(data.recentCertificates);
    renderMySubjects(data.profile);
  }

  // plan changed while the dashboard is open (app.js)
  document.addEventListener('wha:plan', function (e) { renderAll(e.detail.data); });

  async function loadDashboard() {
    const cached = Storage.getCachedDashboard();
    const haveCache = !!(cached && cached.data);
    let revealed = false;

    // Cache-first: if we have a previous snapshot, paint it INSTANTLY instead of
    // making the student watch a skeleton while Apps Script wakes up and reads
    // sheets. The fresh copy quietly replaces it as soon as it arrives, so the
    // page feels immediate even though the network round-trip still takes a
    // couple of seconds. First-ever load (no cache) still shows the skeleton.
    if (haveCache) {
      renderAll(cached.data);
      Animations.revealContent(Utils.qs('#dashboard-skeleton'), Utils.qs('#dashboard-content'));
      revealed = true;
    } else {
      renderSkeleton();
    }

    try {
      const data = await Api.dashboard.compose();
      Storage.setCachedDashboard(data);
      renderAll(data);
      if (!revealed) {
        Animations.revealContent(Utils.qs('#dashboard-skeleton'), Utils.qs('#dashboard-content'));
        revealed = true;
      }
    } catch (err) {
      // If cache is already on screen, a failed background refresh is harmless —
      // keep the usable dashboard and just note it's not fresh. Only when we have
      // nothing to show do we fall to the error state.
      if (!revealed) {
        renderError();
      } else {
        Notifications.info('Couldn\u2019t refresh just now — showing your last saved progress.');
      }
    }
  }

  // ---- MY CHAPTERS — the student's own chapter/topic performance ----
  // Keep the dashboard current without a manual refresh: when the tab becomes
  // visible again (e.g. after an admin change), re-fetch the latest data.
  document.addEventListener('visibilitychange', function(){
    if (document.visibilityState === 'visible') { loadDashboard(); }
  });

  function myChapAccColor(a) { return a < 0.5 ? '#ef4444' : (a < 0.75 ? '#f59e0b' : '#22c55e'); }
  function myChapTitle(ref) {
    return String(ref).split('/').pop().replace(/[_-]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  function renderMyChapters(chapters) {
    const section = Utils.qs('#my-chapters-section');
    const list = Utils.qs('#my-chapters-list');
    if (!section || !list) return;
    section.hidden = false;
    list.innerHTML = '';

    if (!chapters || !chapters.length) {
      list.appendChild(Utils.createEl('p', { class: 'text-body-sm', text: 'Play a few games and your chapter-by-chapter performance will show up here.' }));
      return;
    }

    chapters.forEach((c) => {
      const pctText = c.lowSample ? 'keep going' : Utils.formatPercent(c.accuracy);
      const head = Utils.createEl('div', { class: 'mychap__head' }, [
        Utils.createEl('span', { class: 'mychap__name', text: myChapTitle(c.chapterRef) }),
        Utils.createEl('span', { class: 'mychap__pct', text: pctText, style: c.lowSample ? 'color:var(--color-text-secondary);font-weight:700;' : ('color:' + myChapAccColor(c.accuracy)) })
      ]);
      const track = Utils.createEl('span', { class: 'mychap__track' }, [
        Utils.createEl('i', { class: 'mychap__fill', style: 'width:' + Math.round((c.lowSample ? 0 : c.accuracy) * 100) + '%;background:' + (c.lowSample ? '#cbd5e1' : myChapAccColor(c.accuracy)) + ';' })
      ]);
      const hint = Utils.createEl('span', { class: 'mychap__hint', text: c.attemptCount + ' attempts' + (c.lowSample ? ' · not enough yet for a score' : '') });
      const summary = Utils.createEl('summary', {}, [head, track, hint]);

      const topicsWrap = Utils.createEl('div', { class: 'mychap__topics' });
      (c.topics || []).forEach((t) => {
        const right = t.lowSample
          ? Utils.createEl('span', { class: 'text-caption', text: 'not enough data' })
          : Utils.createEl('span', { text: Utils.formatPercent(t.accuracy), style: 'color:' + myChapAccColor(t.accuracy) + ';font-weight:700;' });
        topicsWrap.appendChild(Utils.createEl('div', { class: 'mychap__topic' }, [
          Utils.createEl('span', { class: 'mychap__topic-name', text: String(t.topicTag).replace(/-/g, ' ') }),
          right
        ]));
      });
      if (!(c.topics || []).length) {
        topicsWrap.appendChild(Utils.createEl('p', { class: 'text-caption', text: 'No topic breakdown yet.' }));
      }

      list.appendChild(Utils.createEl('details', { class: 'card mychap' }, [summary, topicsWrap]));
    });
  }

  async function loadMyChapters() {
    try {
      const data = await Api.analytics.myBreakdown();
      renderMyChapters(data.chapters || []);
    } catch (err) {
      // Non-critical — the section just stays hidden if this can't load.
    }
  }

  document.addEventListener('wha:ready', () => {
    if (Router.currentPageName() !== 'dashboard.html') return;
    loadDashboard();
    loadMyChapters();
    const retryBtn = Utils.qs('#dashboard-retry');
    if (retryBtn) retryBtn.addEventListener('click', loadDashboard);
  });
})();
