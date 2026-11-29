// Shows question text that may contain LaTeX written as \( ... \) or \[ ... \] (the platform banks use it).
// Plain text is set with textContent (safe, fast). Maths is rendered with the self-hosted KaTeX (games/assets/vendor/katex),
// loaded on demand the first time a maths question appears. While it loads, or if it fails, the formula shows as readable text.

const MATH = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g;
const ROOT = new URL('../../../assets/vendor/katex/', import.meta.url);
let loading = null;

// Bare quantities written the way people say them — v_x, N_A, R_max, x^2, 22^25, v_{ix} — are maths too.
// (Same rules as games/assets/js/anim-text.js; no look-behind so older iPhones can parse it.)
const SUBW = '(?:max|min|rms|net|avg|av|cm|ix|iy|fx|fy|ij|tot|esc)';
const SUPX = '(?:\\{[^}\\s]+\\}|\\([^()]{1,14}\\)|[\u2212-]?\\d+|[A-Za-z])';
const TOKEN = new RegExp(
  '[A-Za-z\u0394\u03B8\u03B1\u03B2\u03B3\u03BB\u03BC\u03C9\u03C1\u03C3\u03C6\u03C4\u03B5]{1,2}' +
    '_(?:\\{[^}\\s]{1,14}\\}|' + SUBW + '(?![A-Za-z0-9])|[A-Za-z]|\\d{1,2})' +
    '(?:\\^' + SUPX + ')?' +
  '|[A-Za-z0-9]{1,3}\\^' + SUPX +
  '|\\^' + SUPX, 'g');                // last one only counts straight after a ")":  (1+i)^(-2)
const TEXTUAL = /^(?:max|min|rms|net|avg|av|cm|tot|esc)$/;
function matchBrace(s, i) { let d = 0; for (let k = i; k < s.length; k++) { const c = s.charAt(k); if (c === '{') d++; else if (c === '}' && --d === 0) return k; } return -1; }
/** end of a raw TeX run starting at the backslash at s[i]:  \frac{144}{6}   \times10^{-1}   \bar{1}.6020 */
function rawEnd(s, i) {
  let j = i, e;
  while (j < s.length) {
    const c = s.charAt(j);
    if (c === '\\' && /[A-Za-z]/.test(s.charAt(j + 1))) { j++; while (/[A-Za-z]/.test(s.charAt(j))) j++; continue; }
    if (c === '{') { e = matchBrace(s, j); if (e < 0) break; j = e + 1; continue; }
    if (c === '^' || c === '_') {
      j++;
      if (s.charAt(j) === '{') { e = matchBrace(s, j); if (e < 0) break; j = e + 1; } else if (/[-A-Za-z0-9]/.test(s.charAt(j))) j++;
      continue;
    }
    if (j > i && /[0-9]/.test(c)) { j++; continue; }
    if (j > i && c === '.' && /[0-9]/.test(s.charAt(j + 1))) { j++; continue; }
    break;
  }
  return j;
}
function splitTokens(s, out) {
  if (s.indexOf('_') < 0 && s.indexOf('^') < 0) { if (s) out.push({ t: 'text', v: s }); return; }
  let last = 0, m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(s))) {
    const i = m.index, e = i + m[0].length, prev = i > 0 ? s.charAt(i - 1) : '', next = s.charAt(e);
    if (m[0].charAt(0) === '^' && prev !== ')') { TOKEN.lastIndex = i + 1; continue; }
    if (prev && /[A-Za-z\\_]/.test(prev) && !(i === last && last > 0)) { TOKEN.lastIndex = i + 1; continue; }
    if (next && /[A-Za-z0-9_]/.test(next) && !/^(?:[A-Za-z]{1,2}[_^]|[A-Za-z]\u0302|[A-Z](?![A-Za-z0-9_]))/.test(s.slice(e))) { TOKEN.lastIndex = i + 1; continue; }
    if (i > last) out.push({ t: 'text', v: s.slice(last, i) });
    out.push({ t: 'math', tex: tokenTex(m[0]) }); last = e;
  }
  if (last < s.length) out.push({ t: 'text', v: s.slice(last) });
}
/** [{t:'text', v} | {t:'math', tex}] — bare quantities (v_x, N_A, x^2) and raw TeX runs (\frac{a}{b}) found in a plain-text run */
function splitImplicit(str) {
  const s = String(str);
  if (s.indexOf('_') < 0 && s.indexOf('^') < 0 && s.indexOf('\\') < 0) return [{ t: 'text', v: s }];
  const out = []; let last = 0, i = 0;
  while (i < s.length) {
    if (s.charAt(i) === '\\' && /[A-Za-z]/.test(s.charAt(i + 1))) {
      const e = rawEnd(s, i);
      splitTokens(s.slice(last, i), out);
      out.push({ t: 'math', tex: s.slice(i, e) });
      last = i = e; continue;
    }
    i++;
  }
  splitTokens(s.slice(last), out);
  return out.length ? out : [{ t: 'text', v: s }];
}
function tokenTex(tok) {
  const m = /^([^_^]*)(?:_(\{[^}]+\}|[A-Za-z]+|\d+))?(?:\^(\{[^}]+\}|\([^()]+\)|[\u2212-]?\d+|[A-Za-z]))?$/.exec(tok);
  if (!m) return tok;
  const sub = m[2] ? m[2].replace(/^\{|\}$/g, '') : '', sup = m[3] ? m[3].replace(/^[{(]|[})]$/g, '').replace(/\u2212/g, '-') : '';
  return (m[1] || '{}') + (sub ? '_{' + (TEXTUAL.test(sub) ? '\\mathrm{' + sub + '}' : sub) + '}' : '') + (sup ? '^{' + sup + '}' : '');
}
const hasImplicit = (s) => splitImplicit(s).some((p) => p.t === 'math');
export const hasMath = (s) => /\\\(|\\\[/.test(String(s)) || hasImplicit(s);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** The text with the \( \) markers removed (used until KaTeX is ready). */
export const plainMath = (s) => String(s).replace(MATH, (m, a, b) => a || b);

function ensureKatex() {
  if (window.katex) return Promise.resolve(true);
  if (loading) return loading;
  loading = new Promise((resolve) => {
    try {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = new URL('katex.min.css', ROOT).href; document.head.appendChild(l);
      const s = document.createElement('script'); s.src = new URL('katex.min.js', ROOT).href;
      s.onload = () => resolve(!!window.katex); s.onerror = () => { loading = null; resolve(false); };
      document.head.appendChild(s);
    } catch (e) { loading = null; resolve(false); }
  });
  return loading;
}

function renderTex(tex) {
  try { return window.katex.renderToString(tex, { throwOnError: false, displayMode: false }); } catch (e) { return esc(tex); }
}
function textRun(t) { return splitImplicit(t).map((p) => (p.t === 'math' ? renderTex(p.tex) : esc(p.v))).join(''); }
function html(text) {
  let out = '', last = 0, m;
  MATH.lastIndex = 0;
  while ((m = MATH.exec(text))) {
    out += textRun(text.slice(last, m.index));
    out += renderTex(m[1] || m[2]);
    last = m.index + m[0].length;
  }
  return out + textRun(text.slice(last));
}

/** Put `text` into `el`. */
export function setMath(el, text) {
  const t = String(text == null ? '' : text);
  el.__mt = t;
  if (!hasMath(t)) { el.textContent = t; return; }
  if (window.katex) { el.innerHTML = html(t); return; }
  el.textContent = plainMath(t);
  ensureKatex().then((ok) => { if (ok && el.__mt === t) { el.innerHTML = html(t); window.dispatchEvent(new Event('wha-math')); } });
}

// ---- keep long questions / answers from covering the game ----
// Shrinks the text (CSS variable --fit, 1 -> min) until the question and the answer buttons fit in their share of the screen.
let lastFit = null;
function fitEl(el, maxPx, min) {
  let s = 1; el.style.setProperty('--fit', '1');
  while (s > min && el.getBoundingClientRect().height > maxPx) { s = Math.round((s - 0.05) * 100) / 100; el.style.setProperty('--fit', String(s)); }
}
export function fitQuestionUi(qEl, optsEl) {
  lastFit = [qEl, optsEl];
  const H = window.innerHeight, land = matchMedia('(orientation:landscape) and (max-height:560px)').matches;
  fitEl(optsEl, land ? H * 0.84 : H * 0.27, 0.6);
  fitEl(qEl, land ? H * 0.62 : H * 0.2, 0.7);
}
window.addEventListener('wha-math', () => { if (lastFit) fitQuestionUi(lastFit[0], lastFit[1]); });
