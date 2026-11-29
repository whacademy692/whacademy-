/**
 * anim-text.js — W.H. Academy
 * One shared way to show short "label" text that contains maths — titles, questions,
 * parameter / readout / legend labels, hub cards — on every animation page.
 *
 * Authors write quantities the way they say them:  v_x   a_n   N_A   R_max   x^2   22^25   v_{ix}
 * and may also use \( ... \) for real TeX. This helper turns both into proper maths:
 *   • with KaTeX loaded (animation player)  → KaTeX, identical to the step text;
 *   • without KaTeX (animation hub)         → <i>v</i><sub>x</sub> style markup, no library needed.
 * Text is never put in via innerHTML — everything is built with createElement / textNode.
 *
 * Public API (global WHAText):
 *   WHAText.set(el, str)      put str into el (plain text when it has no maths)
 *   WHAText.plain(str)        a readable plain string (for aria-label / title attributes / document.title)
 *   WHAText.has(str)          true if str contains any maths
 *   WHAText.split(str)        [{t:'text'|'math', v}]  implicit-maths tokens only (used by anim-engine)
 *   WHAText.toTex(token)      TeX for one implicit token
 */
(function (root) {
  'use strict';

  var SUBW = '(?:max|min|rms|net|avg|av|cm|ix|iy|fx|fy|ij|tot|esc)';
  // letter(s) + _sub [+ ^sup]   |   letters/digits + ^sup.   Boundary before the token is checked by hand
  // (no look-behind: it would be a syntax error on older iPhones).
  var SUPX = '(?:\\{[^}\\s]+\\}|\\([^()]{1,14}\\)|[\u2212-]?\\d+|[A-Za-z])';
  var TOKEN = new RegExp(
    '[A-Za-z\u0394\u03B8\u03B1\u03B2\u03B3\u03BB\u03BC\u03C9\u03C1\u03C3\u03C6\u03C4\u03B5]{1,2}' +
      '_(?:\\{[^}\\s]{1,14}\\}|' + SUBW + '(?![A-Za-z0-9])|[A-Za-z]|\\d{1,2})' +
      '(?:\\^' + SUPX + ')?' +
    '|[A-Za-z0-9]{1,3}\\^' + SUPX +
    '|\\^' + SUPX, 'g');                // last one only counts straight after a ")":  (1+i)^(-2)
  var BAD_BEFORE = /[A-Za-z\\_]/, BAD_AFTER = /[A-Za-z0-9_]/;
  var TEXTUAL = /^(?:max|min|rms|net|avg|av|cm|tot|esc)$/;

  function has(s) {
    s = String(s == null ? '' : s);
    return /\\\(|\\\[/.test(s) || split(s).some(function (p) { return p.t === 'math'; });
  }

  function matchBrace(s, i) {                 // s[i] === '{' -> index of its closing '}' (or -1)
    var d = 0;
    for (var k = i; k < s.length; k++) { var c = s.charAt(k); if (c === '{') d++; else if (c === '}' && --d === 0) return k; }
    return -1;
  }
  /** end of a raw TeX run that starts at the backslash at s[i]:  \frac{144}{6}   \times10^{-1}   \bar{1}.6020 */
  function rawEnd(s, i) {
    var j = i, e;
    while (j < s.length) {
      var c = s.charAt(j);
      if (c === '\\' && /[A-Za-z]/.test(s.charAt(j + 1))) { j++; while (/[A-Za-z]/.test(s.charAt(j))) j++; continue; }
      if (c === '{') { e = matchBrace(s, j); if (e < 0) break; j = e + 1; continue; }
      if (c === '^' || c === '_') {
        j++;
        if (s.charAt(j) === '{') { e = matchBrace(s, j); if (e < 0) break; j = e + 1; }
        else if (/[-A-Za-z0-9]/.test(s.charAt(j))) j++;
        continue;
      }
      if (j > i && /[0-9]/.test(c)) { j++; continue; }
      if (j > i && c === '.' && /[0-9]/.test(s.charAt(j + 1))) { j++; continue; }
      break;
    }
    return j;
  }

  /** implicit tokens (v_x, N_A, x^2 ...) inside a run that has no raw TeX */
  function splitTokens(s, out) {
    if (s.indexOf('_') < 0 && s.indexOf('^') < 0) { if (s) out.push({ t: 'text', v: s }); return; }
    var last = 0, m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(s))) {
      var i = m.index, e = i + m[0].length;
      var prev = i > 0 ? s.charAt(i - 1) : '', next = s.charAt(e);
      // a letter/digit/backslash right before = we are inside a longer word (snake_case ...). Skip.
      if (m[0].charAt(0) === '^' && prev !== ')') { TOKEN.lastIndex = i + 1; continue; }
      if (prev && BAD_BEFORE.test(prev) && !(i === last && last > 0)) { TOKEN.lastIndex = i + 1; continue; }
      if (next && BAD_AFTER.test(next) && !/^(?:[A-Za-z]{1,2}[_^]|[A-Za-z]\u0302|[A-Z](?![A-Za-z0-9_]))/.test(s.slice(e))) { TOKEN.lastIndex = i + 1; continue; }
      if (i > last) out.push({ t: 'text', v: s.slice(last, i) });
      out.push({ t: 'math', v: m[0], tex: toTex(m[0]) });
      last = e;
    }
    if (last < s.length) out.push({ t: 'text', v: s.slice(last) });
  }

  /** Split plain text into text / maths parts: [{t:'text', v}] and [{t:'math', v, tex}] (bare tokens and raw TeX runs). */
  function split(s) {
    s = String(s == null ? '' : s);
    if (s.indexOf('_') < 0 && s.indexOf('^') < 0 && s.indexOf('\\') < 0) return [{ t: 'text', v: s }];
    var out = [], last = 0, i = 0;
    while (i < s.length) {
      if (s.charAt(i) === '\\' && /[A-Za-z]/.test(s.charAt(i + 1))) {
        var e = rawEnd(s, i), b = i;
        while (b > last && /[0-9.\-+]/.test(s.charAt(b - 1))) b--;        // "-\frac{4}{5}", "2\times3": keep the sign / digits attached
        if (b > last && s.charAt(b) === '.' ) b++;
        splitTokens(s.slice(last, b), out);
        out.push({ t: 'math', v: s.slice(b, e), tex: s.slice(b, e), raw: true });
        last = i = e; continue;
      }
      i++;
    }
    splitTokens(s.slice(last), out);
    return out.length ? out : [{ t: 'text', v: s }];
  }

  function brace(x) { return x.charAt(0) === '{' ? x : '{' + x + '}'; }
  /** "v_ix" -> "v_{ix}", "R_max" -> "R_{\mathrm{max}}", "22^25" -> "22^{25}" */
  function parts(tok) {
    var m = /^([^_^]*)(?:_(\{[^}]+\}|[A-Za-z]+|\d+))?(?:\^(\{[^}]+\}|\([^()]+\)|[\u2212-]?\d+|[A-Za-z]))?$/.exec(tok);
    if (!m) return null;
    return { base: m[1], sub: m[2] ? m[2].replace(/^\{|\}$/g, '') : '',
             sup: m[3] ? m[3].replace(/^[{(]|[})]$/g, '').replace(/\u2212/g, '-') : '' };
  }
  function toTex(tok) {
    var p = parts(tok); if (!p) return tok;
    var t = p.base || '{}';
    if (p.sub) t += '_{' + (TEXTUAL.test(p.sub) ? '\\mathrm{' + p.sub + '}' : p.sub) + '}';
    if (p.sup) t += '^{' + p.sup + '}';
    return t;
  }

  function plain(s) {
    s = String(s == null ? '' : s).replace(/\*\*/g, '');
    s = s.replace(/\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g, function (a, b, c) { return b || c; });
    return split(s).map(function (p) {
      if (p.t === 'text') return p.v;
      if (p.raw) return p.v;
      var q = parts(p.v); if (!q) return p.v;
      return q.base + (q.sub ? ' ' + q.sub : '') + (q.sup ? ' ^' + q.sup : '');
    }).join('').replace(/\\(?:dfrac|frac)/g, '').replace(/\\([A-Za-z]+)/g, '$1').replace(/[{}]/g, '');
  }

  function el(tag, text) { var e = document.createElement(tag); if (text) e.textContent = text; return e; }

  /** Markup fallback (no KaTeX): <i>base</i><sub>…</sub><sup>…</sup> */
  function tokenNode(tok) {
    var q = parts(tok); if (!q) return document.createTextNode(tok);
    var w = el('span'); w.className = 'wha-m';
    var b = /^[A-Za-zΔθαβγλμωρσφτε]+$/.test(q.base) ? el('i', q.base) : el('span', q.base);
    w.appendChild(b);
    if (q.sub) w.appendChild(el('sub', q.sub));
    if (q.sup) w.appendChild(el('sup', q.sup));
    return w;
  }
  function texNode(tex, display) {
    if (root.katex) {
      var span = el('span'); span.className = 'wha-math' + (display ? ' wha-math--block' : '');
      try { root.katex.render(tex, span, { throwOnError: false, displayMode: !!display, trust: false, output: 'html' }); return span; }
      catch (e) { /* fall through to text */ }
    }
    return document.createTextNode(plain('\\(' + tex + '\\)'));
  }
  function implicitNode(part) {
    if (root.katex) return texNode(part.tex, false);
    return part.raw ? document.createTextNode(plain(part.v)) : tokenNode(part.v);
  }

  /** Put str into el. No maths -> plain textContent (fast, safe). */
  function set(target, str) {
    var s = String(str == null ? '' : str);
    if (target.__wt === s) return target;
    target.__wt = s;
    if (!has(s)) { target.textContent = s; return target; }
    var frag = document.createDocumentFragment();
    var re = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g, last = 0, m;
    function addText(t) { split(t).forEach(function (p) { frag.appendChild(p.t === 'text' ? document.createTextNode(p.v) : implicitNode(p)); }); }
    while ((m = re.exec(s))) {
      if (m.index > last) addText(s.slice(last, m.index));
      frag.appendChild(texNode(m[1] !== undefined ? m[1] : m[2], m[2] !== undefined));
      last = re.lastIndex;
    }
    if (last < s.length) addText(s.slice(last));
    target.textContent = ''; target.appendChild(frag);
    return target;
  }

  /** Typeset bare quantities / raw TeX found in the text nodes under rootEl (used by the chapter games). Idempotent. */
  var SKIP = 'script,style,textarea,input,pre,code,[data-nomath],.katex,.wha-m,.wha-math';
  function typesetIn(rootEl) {
    if (!rootEl || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(rootEl, 4 /* SHOW_TEXT */, null), nodes = [], n;
    while ((n = walker.nextNode())) {
      var v = n.nodeValue;
      if (!v || (v.indexOf('_') < 0 && v.indexOf('^') < 0 && v.indexOf('\\') < 0)) continue;
      if (/\\\(|\\\[|\$\$/.test(v)) continue;                 // still waiting for KaTeX auto-render
      var par = n.parentNode;
      if (par && par.closest && par.closest(SKIP)) continue;
      nodes.push(n);
    }
    nodes.forEach(function (tn) {
      var ps = split(tn.nodeValue);
      if (!ps.some(function (p) { return p.t === 'math'; })) return;
      var frag = document.createDocumentFragment();
      ps.forEach(function (p) { frag.appendChild(p.t === 'text' ? document.createTextNode(p.v) : implicitNode(p)); });
      tn.parentNode.replaceChild(frag, tn);
    });
  }
  /** Keep typesetting whatever the page adds under rootEl later (cards that repaint). */
  function watch(rootEl) {
    if (!rootEl || rootEl.__whaWatch || typeof MutationObserver === 'undefined') return;
    rootEl.__whaWatch = true;
    var queued = false;
    new MutationObserver(function () {
      if (queued) return; queued = true;
      (root.requestAnimationFrame || root.setTimeout)(function () { queued = false; typesetIn(rootEl); });
    }).observe(rootEl, { childList: true, subtree: true });
  }

  root.WHAText = { set: set, plain: plain, has: has, split: split, toTex: toTex, typesetIn: typesetIn, watch: watch };
})(typeof window !== 'undefined' ? window : this);
