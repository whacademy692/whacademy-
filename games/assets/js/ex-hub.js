/**
 * ex-hub.js - W.H. Academy
 * The "Exercise Solutions" tab: every book question with its step-by-step solution.
 *   level 1  chapter cards            (exercise-solutions.html)
 *   level 2  exercise cards of one chapter, with buttons to the related theory
 *   level 3  one exercise: the book's question, then its step-by-step solution, question after question
 *            (one purple card with the whole working + one orange card with all the references), or a scenario MCQ test
 * The address keeps the place:  #1  = chapter 1,  #1-1.1 = chapter 1, exercise 1.1  (so Back and refresh land right).
 * What a student sees is gated by scope.js (same call as the Animations tab) on ex-registry.js; the plan gate is
 * Plan.FEATURES.exerciseSolutions in router.js. Solutions are plain data (assets in games/exercise-data/…), no player.
 */
(function () {
  'use strict';

  var ACCENT = { phys: 'physics', chem: 'chemistry', bio: 'biology', math: 'mathematics', cs: 'computerscience', science: 'science', geography: 'geography', history: 'history' };
  var ICON = { phys: '⚛️', chem: '🧪', bio: '🧬', math: '📐', cs: '💻', science: '🔬', geography: '🌍', history: '📜' };
  var CH_PALETTE = ['#7c3aed', '#0891b2', '#e11d48', '#059669', '#d97706', '#2563eb', '#c026d3', '#0d9488', '#ea580c', '#4f46e5', '#65a30d', '#db2777'];

  var profileCache = null;
  var groups = [];                 // [{key,name,classLevel,chapters:[{n,title,notes,exercises:[…]}]}]
  var view = { n: null, ex: null };
  var dataCache = {};              // file → parsed exercise json
  var hidePref = false;
  try { hidePref = localStorage.getItem('wha:ex:hide') === '1'; } catch (e) { /* ignore */ }

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function el(tag, attrs, kids) { return Utils.createEl(tag, attrs || {}, kids || []); }

  async function resolveProfile() {
    if (profileCache) return profileCache;
    var profile = null, gaps = [0, 600, 1400, 2800];
    for (var i = 0; i < gaps.length && !profile; i++) {
      if (gaps[i]) await sleep(gaps[i]);
      var cached = null;
      try { cached = Storage.getCachedDashboard(); } catch (e) { cached = null; }
      if (cached && cached.data && cached.data.profile && cached.data.profile.enrolledScope) { profile = cached.data.profile; break; }
      try {
        var data = await Api.dashboard.compose();
        if (data && data.profile) { try { Storage.setCachedDashboard(data); } catch (e) { /* ignore */ } profile = data.profile; try { Router.syncExerciseNav(profile); } catch (e) { /* ignore */ } }
      } catch (e) { /* retry */ }
    }
    profileCache = profile;
    return profile;
  }

  /** official board category chips: Class 11 Mathematics only (ex-slo.js) */
  function sloOn(g) { return !!window.WHA_SLO && !!g && g.key === 'math' && String(g.classLevel) === '11'; }
  function sloChip(code, long) {
    if (!code) return null;
    return el('span', { class: 'ex-slo ex-slo--' + code, title: window.WHA_SLO.LONG[code], text: (long ? window.WHA_SLO.LONG : window.WHA_SLO.LABEL)[code] });
  }
  function sloNote() {
    return el('p', { class: 'ex-slo__note' }, [
      el('span', { text: 'Summative topics are asked in the final exam. Formative topics are not asked directly, but they build the base. Labels: ' }),
      el('a', { href: window.WHA_SLO.URL, target: '_blank', rel: 'noopener', text: window.WHA_SLO.REF })
    ]);
  }

  function accentStyle(key) {
    var a = ACCENT[key];
    return a ? '--subject-accent: var(--subject-' + a + '-primary); --subject-accent-tint: var(--subject-' + a + '-secondary);' : '';
  }
  function chapterAccent(group, ch) {
    var h = 0, k = String(group.key || '');
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) % 97;
    return CH_PALETTE[(h + (parseInt(ch.n, 10) || 0)) % CH_PALETTE.length];
  }

  /* ---------------------------------------------------------------- data */
  function buildGroups(profile) {
    if (!window.WHA_Scope || !window.WHA_EXSOL || !profile) return [];
    var scope = window.WHA_Scope.parse(profile.enrolledScope);
    var out = [];
    window.WHA_Scope.allowedSubjects(scope, window.WHA_EXSOL).forEach(function (subj) {
      var chs = (subj.chapters || []).filter(function (c) { return (c.exercises || []).some(function (e) { return e.file; }); });
      if (!chs.length) return;
      chs.sort(function (a, b) { return a.n - b.n; });
      out.push({ key: subj.key, name: subj.name, classLevel: scope.classLevel, chapters: chs });
    });
    return out;
  }
  function countQ(ch) { return ch.exercises.reduce(function (s, e) { return s + (e.file ? e.count || 0 : 0); }, 0); }

  /** the animation registry tells us if this chapter has theory animations / animated solutions to link to */
  function animInfo(subjectKey, chapterN, exKey) {
    var r = { theory: false, solved: false };
    try {
      var scope = window.WHA_Scope.parse(profileCache.enrolledScope);
      var subs = window.WHA_Scope.allowedSubjects(scope, window.WHA_ANIMS || {});
      subs.forEach(function (s) {
        if (s.key !== subjectKey) return;
        (s.chapters || []).forEach(function (c) {
          if (c.n !== chapterN) return;
          (c.animations || []).forEach(function (a) {
            if (a.section === 'theory') r.theory = true;
            if (a.section === exKey) r.solved = true;
          });
        });
      });
    } catch (e) { /* no animation data: no buttons */ }
    return r;
  }

  async function loadExercise(file) {
    if (dataCache[file]) return dataCache[file];
    var res = await fetch(file, { cache: 'no-cache' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    var d = await res.json();
    dataCache[file] = d;
    return d;
  }

  /* ---------------------------------------------------------------- maths text */
  function mathInto(node, tex, display) {
    if (window.katex && typeof window.katex.render === 'function') {
      try { window.katex.render(tex, node, { displayMode: !!display, throwOnError: false }); return; } catch (e) { /* fall through */ }
    }
    node.textContent = tex;
  }
  /** question statement: plain words with \( … \) maths */
  function setQuestion(node, str) {
    str = String(str == null ? '' : str);
    if (str.indexOf('\\(') === -1) {
      if (window.WHAText) window.WHAText.set(node, str); else node.textContent = str;
      return;
    }
    var re = /\\\(([\s\S]*?)\\\)/g, last = 0, m;
    while ((m = re.exec(str))) {
      if (m.index > last) node.appendChild(document.createTextNode(str.slice(last, m.index)));
      var s = document.createElement('span'); mathInto(s, m[1], false); node.appendChild(s);
      last = re.lastIndex;
    }
    if (last < str.length) node.appendChild(document.createTextNode(str.slice(last)));
  }
  function setStep(node, str) {
    var t = String(str || '').trim(), d = false;
    if (t.slice(0, 2) === '\\[' && t.slice(-2) === '\\]') { t = t.slice(2, -2); d = true; }
    mathInto(node, t, d);
  }

  /** wide maths (matrices) comes in two layouts: `x` / `q` for wide screens, `n` / `qn` for phones (same maths, the
   *  matrix entries on more rows). CSS shows one of the two, depending on the width of the card. */
  function setTwo(node, wide, narrow, setter) {
    var w = el('div', { class: 'ex-v ex-v--w' }); setter(w, wide);
    var n = el('div', { class: 'ex-v ex-v--n' }); setter(n, narrow);
    node.appendChild(w); node.appendChild(n);
  }
  function statement(cls, q, qn) {
    var node = el(qn ? 'div' : 'p', { class: cls });
    if (qn) setTwo(node, q, qn, setQuestion); else setQuestion(node, q);
    return node;
  }

  /* ---------------------------------------------------------------- level 1: chapter cards */
  function chapterArt() {
    return '<svg viewBox="0 0 150 96" class="anim-chart ex-chart" focusable="false">' +
      '<rect class="ex-chart__sheet" x="34" y="10" width="62" height="78" rx="7"/>' +
      '<polyline class="anim-chart__a" points="46,30 52,36 62,24"/><polyline class="anim-chart__a" points="70,30 88,30"/>' +
      '<polyline class="anim-chart__b" points="46,52 52,58 62,46"/><polyline class="anim-chart__b" points="70,52 88,52"/>' +
      '<polyline class="anim-chart__c" points="46,74 52,80 62,68"/><polyline class="anim-chart__c" points="70,74 82,74"/>' +
      '<polyline class="anim-chart__c ex-chart__pen" points="104,70 128,30 134,34 110,74 102,78 104,70"/></svg>';
  }
  function chapterCard(group, ch) {
    var total = countQ(ch);
    var chips = ch.exercises.map(function (e) {
      return el('span', { class: 'anim-chip' + (e.file ? '' : ' is-soon'), title: e.title || e.label }, [
        el('span', { text: e.label }), el('b', { text: e.file ? String(e.count) : '·' })
      ]);
    });
    var art = el('span', { class: 'anim-chcard__art', 'aria-hidden': 'true' }, [el('span', { class: 'anim-chcard__n', text: 'Ch ' + ch.n })]);
    var pic = el('span', { class: 'anim-chcard__pic' }); pic.innerHTML = chapterArt(); art.appendChild(pic);
    var card = el('button', {
      class: 'anim-chcard', type: 'button', style: accentStyle(group.key) + '--acc:' + chapterAccent(group, ch) + ';',
      'aria-label': 'Chapter ' + ch.n + ' · ' + ch.title + ' — ' + total + ' solved questions'
    }, [
      art,
      el('span', { class: 'anim-chcard__body' }, [
        el('span', { class: 'anim-chcard__title', text: ch.title }),
        el('span', { class: 'anim-chcard__meta', text: total + (total === 1 ? ' question' : ' questions') + ' solved step by step' + ((ch.tests || []).length ? ' + ' + ch.tests.reduce(function (s, x) { return s + (x.count || 0); }, 0) + ' scenario MCQs' : '') }),
        el('span', { class: 'anim-chcard__chips' }, chips)
      ]),
      el('span', { class: 'anim-chcard__foot' }, [
        el('span', { class: 'anim-chcard__done', text: ch.exercises.filter(function (e) { return e.file; }).length + ' of ' + ch.exercises.length + ' exercises ready' }),
        el('span', { class: 'anim-chcard__cta' }, [el('span', { text: 'Open' }), el('span', { class: 'anim-chcard__go', 'aria-hidden': 'true', text: '→' })])
      ])
    ]);
    card.addEventListener('click', function () { go(ch.n, null); });
    return card;
  }

  /* ---------------------------------------------------------------- level 2: exercise cards */
  function btnLink(label, href, cls, newTab) {
    var a = el('a', { class: 'ex-btn ' + (cls || ''), href: href }, [el('span', { text: label })]);
    if (newTab) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }
  function exerciseCard(group, ch, e) {
    var ready = !!e.file;
    var kids = [
      el('div', { class: 'ex-card__top' }, [
        el('span', { class: 'ex-card__chip', text: e.label }),
        el('span', { class: 'ex-card__count', text: ready ? e.count + (e.count === 1 ? ' question' : ' questions') : 'Coming soon' })
      ]),
      el('h4', { class: 'ex-card__title', text: e.title || e.label })
    ];
    if (sloOn(group)) kids.push(sloChip(window.WHA_SLO.exercise(ch.n, e.key), true));
    if (ready) {
      var open = el('button', { class: 'ex-btn ex-btn--primary', type: 'button' }, [el('span', { text: 'Open solutions' }), el('span', { 'aria-hidden': 'true', text: ' →' })]);
      open.addEventListener('click', function () { go(ch.n, e.key); });
      kids.push(open);
      var an = animInfo(group.key, ch.n, e.key);
      var theory = [];
      (e.theory || []).forEach(function (t) { theory.push(btnLink(t.label, t.href, 'ex-btn--theory', true)); });
      if (an.theory) theory.push(btnLink('Theory animations', 'animations.html#' + ch.n + '-theory', 'ex-btn--anim'));
      if (theory.length) {
        kids.push(el('p', { class: 'ex-card__lead', text: 'Related theory' }));
        kids.push(el('div', { class: 'ex-card__btns' }, theory));
      }
      if (an.solved) {
        kids.push(el('div', { class: 'ex-card__btns ex-card__btns--alt' }, [btnLink('Watch these questions animated', 'animations.html#' + ch.n + '-' + e.key, 'ex-btn--anim')]));
      }
    }
    return el('article', { class: 'ex-card' + (ready ? '' : ' is-soon'), style: '--acc:' + chapterAccent(group, ch) + ';' }, kids);
  }
  function chapterView(group, ch) {
    return [
      window.WHAHub.chapterBar(group.chapters, ch.n, function () { go(null, null, group.key); }, function (n) { go(n, null, group.key); }),
      el('h3', { class: 'anim-chapterhead', text: 'Chapter ' + ch.n + ' · ' + ch.title }),
      el('p', { class: 'anim-chhint', text: 'Pick an exercise. Each question is shown exactly as in the book, with its solution step by step.' }),
      sloOn(group) ? sloNote() : null,
      el('div', { class: 'ex-grid' }, ch.exercises.map(function (e) { return exerciseCard(group, ch, e); }))
    ].concat((ch.tests || []).length ? [
      el('h4', { class: 'ex-tests__h', text: 'Scenario tests and practice' }),
      el('p', { class: 'anim-chhint', text: 'Real-life scenarios with multiple-choice questions on the whole chapter. Pick an option, see if you are right, then read the full solution.' }),
      el('div', { class: 'ex-grid' }, ch.tests.map(function (e) { return testCard(group, ch, e); }))
    ] : []);
  }
  function testCard(group, ch, e) {
    var open = el('button', { class: 'ex-btn ex-btn--primary', type: 'button' }, [el('span', { text: e.key === 'p' ? 'Start practice' : e.key === 'a' ? 'Start MCQs' : 'Start test' }), el('span', { 'aria-hidden': 'true', text: ' →' })]);
    open.addEventListener('click', function () { go(ch.n, e.key); });
    return el('article', { class: 'ex-card ex-card--test', style: '--acc:' + chapterAccent(group, ch) + ';' }, [
      el('div', { class: 'ex-card__top' }, [el('span', { class: 'ex-card__chip', text: e.label }), el('span', { class: 'ex-card__count', text: e.count + ' MCQs' })]),
      el('h4', { class: 'ex-card__title', text: e.title }),
      sloOn(group) ? sloChip(window.WHA_SLO.exercise(ch.n, e.key), true) : null,
      el('p', { class: 'ex-card__lead', text: e.about || '' }), open
    ]);
  }

  /* ---------------------------------------------------------------- level 3: one exercise */
  /** ONE purple card holds the whole working (every step in it, the answer as a green line at the bottom) and ONE orange
   *  card holds all the references of that solution, each tagged with the step it explains. Wide screens: side by side.
   *  Phones: the purple card first, the orange card under it. Used by the solutions AND by the MCQ tests. */
  function solBlock(steps) {
    var n = steps.length, anyRef = false;
    var sol = el('div', { class: 'ex-sc' });
    var refs = el('ol', { class: 'ex-rc__list' });
    steps.forEach(function (s, i) {
      var isAns = (i === n - 1) && /^answer$/i.test(s.t || '');
      var body = el('div', { class: 'ex-sc__math' });
      if (s.tb) { body.className = 'ex-sc__tbl'; body.appendChild(valueTable(s.tb)); }
      else if (s.p != null) { body.className = 'ex-sc__txt'; setQuestion(body, s.p); }
      else if (s.n) setTwo(body, s.x, s.n, setStep);
      else setStep(body, s.x);
      sol.appendChild(el('div', { class: 'ex-sc__step' + (isAns ? ' ex-sc__step--ans' : '') }, [
        el('div', { class: 'ex-sc__head' }, [
          el('span', { class: 'ex-sc__n', 'aria-hidden': 'true', text: String(i + 1) }),
          el('p', { class: 'ex-sc__t', text: s.t })
        ]),
        body
      ]));
      (s.r || []).forEach(function (txt) {
        anyRef = true;
        refs.appendChild(el('li', { class: 'ex-rc__i' }, [el('span', { class: 'ex-rc__n', text: 'Step ' + (i + 1) }), el('p', { text: txt })]));
      });
    });
    var kids = [sol];
    if (anyRef) kids.push(el('aside', { class: 'ex-rc', 'aria-label': 'References for this solution' }, [el('div', { class: 'ex-rc__tag', text: 'References' }), refs]));
    return el('div', { class: 'ex-solgrid' + (anyRef ? ' ex-solgrid--ref' : '') }, kids);
  }
  /** table of values: cells are TeX */
  function valueTable(tb) {
    function row(cells, tag) { return el('tr', {}, cells.map(function (c) { var n = el(tag); mathInto(n, c, false); return n; })); }
    return el('table', { class: 'ex-tbl' + (tb.head.length > 2 ? ' ex-tbl--3' : '') }, [el('thead', {}, [row(tb.head, 'th')]), el('tbody', {}, tb.rows.map(function (r) { return row(r, 'td'); }))]);
  }
  /** exam tips and common mistakes, shown under a solution */
  function tipBox(tips) {
    return el('div', { class: 'ex-tips', role: 'note' }, tips.map(function (t) {
      var x = el('p'); setQuestion(x, t.x);
      return el('div', { class: 'ex-tip ex-tip--' + t.k }, [el('b', { text: t.k === 'miss' ? '⚠️ Common mistake' : '💡 Exam tip' }), x]);
    }));
  }
  /** the colour key shown above every exercise: what the purple, orange and green parts mean */
  function colourKey() {
    function item(cls, title, text) { return el('div', { class: 'ex-key__i ex-key__i--' + cls }, [el('div', {}, [el('b', { text: title }), el('span', { text: text })])]); }
    return el('div', { class: 'ex-key', role: 'note', 'aria-label': 'What the colours mean' }, [
      item('sol', 'Purple card: solution', 'The whole working, step by step. This is what you write on your paper.'),
      item('ref', 'Orange card: references', 'The reasons and logic behind the steps, all in one place. They are not part of the solution, so you do not write them on paper.'),
      item('ans', 'Green line: answer', 'The final result, at the end of the purple card.')
    ]);
  }
  /** graph, tip and common mistake that belong to one solution (all optional) */
  function hint(kind, title, text) { return el('div', { class: 'ex-hint ex-hint--' + kind }, [el('b', { text: title }), el('span', { text: text })]); }
  function extras(p) {
    var out = [], f = p.fig && window.WHAExFig ? window.WHAExFig(p.fig) : null;
    if (f) out.push(f);
    if (p.tip) out.push(hint('tip', '💡 Tip', p.tip));
    if (p.miss) out.push(hint('miss', '⚠️ Common mistake', p.miss));
    return out;
  }
  function partCard(g, p, qLabel, slo) {
    var chipText = p.part ? '(' + p.part + ')' : 'Q' + g.n;
    var stmt = statement('ex-q__text', p.q, p.qn);
    var sol = el('details', { class: 'ex-sol' });
    sol.open = !hidePref;
    sol.appendChild(el('summary', { class: 'ex-sol__sum' }, [el('span', { text: 'Solution' }), el('span', { class: 'ex-sol__n', text: p.steps.length + (p.steps.length === 1 ? ' step' : ' steps') })]));
    sol.appendChild(solBlock(p.steps));
    extras(p).forEach(function (n) { sol.appendChild(n); });
    if (p.g && window.WHAGraph) sol.appendChild(window.WHAGraph.card(p.g));
    if (p.tips && p.tips.length) sol.appendChild(tipBox(p.tips));
    return el('article', { class: 'ex-q', id: 'q-' + qLabel.replace(/[^A-Za-z0-9]/g, '') }, [
      el('div', { class: 'ex-q__head' }, [
        el('span', { class: 'ex-q__chip', text: chipText }),
        p.level ? el('span', { class: 'ex-q__lvl ex-q__lvl--' + String(p.level).toLowerCase(), text: p.level }) : null,
        sloChip(slo)
      ]),
      stmt, sol
    ]);
  }

  /* ---------------------------------------------------------------- level 3b: a scenario MCQ test / the practice set */
  var LET = 'ABCD';
  function optNode(o, i) {
    var b = el('button', { class: 'ex-opt', type: 'button', 'data-i': String(i) }, [el('span', { class: 'ex-opt__l', 'aria-hidden': 'true', text: LET[i] })]);
    var v = el('span', { class: 'ex-opt__v' });
    if (o.k === 'tex') mathInto(v, o.v, false); else v.textContent = o.v;
    b.appendChild(v);
    return b;
  }
  /** first position of ch from `from` that is not inside { }, \left..\right or an environment (safe place to break a row) */
  function topIndex(tex, ch, from) {
    var depth = 0, re = /\\left(?![a-zA-Z])|\\right(?![a-zA-Z])|\\begin|\\end|\\.|[\s\S]/g, m;
    while ((m = re.exec(tex))) {
      var t = m[0];
      if (t === '{' || t === '\\left' || t === '\\begin') depth++;
      else if (t === '}' || t === '\\right' || t === '\\end') depth--;
      else if (t === ch && depth === 0 && m.index >= from) return m.index;
    }
    return -1;
  }
  function mcqSteps(q) {
    var o = q.opts[q.key];
    var ans = { t: 'Answer' };
    if (o.k === 'tex') ans.x = '\\[\\begin{aligned}&\\text{Option ' + LET[q.key] + ':}\\\\[7pt]&\\textcolor{#047857}{\\mathbf{' + o.v + '}}\\end{aligned}\\]';
    else ans.p = 'Option ' + LET[q.key] + ': ' + o.v;
    var eq = o.k === 'tex' ? topIndex(o.v, '=', 0) : -1;
    if (eq > 0 && o.v.length > 30) {   /* long option: two answer rows on phones */
      var br = topIndex(o.v, '[', eq), rows = [o.v.slice(0, eq)];
      if (br > 0) rows.push('{}' + o.v.slice(eq, br), '\\quad ' + o.v.slice(br)); else rows.push('{}' + o.v.slice(eq));
      ans.n = '\\[\\begin{aligned}&\\text{Option ' + LET[q.key] + ':}' + rows.map(function (r) {
        return '\\\\[7pt]&\\textcolor{#047857}{\\mathbf{' + r.replace(/\\dfrac/g, '\\tfrac') + '}}'; }).join('') + '\\end{aligned}\\]';
    }
    var sol = { t: 'Solution', x: q.sol, r: q.ref ? [q.ref] : [] };
    if (q.soln) sol.n = q.soln;
    return [sol, ans];
  }
  function testView(group, ch, e, data) {
    var skey = 'wha:ex:t:' + e.file, saved = {};
    try { saved = JSON.parse(localStorage.getItem(skey) || '{}') || {}; } catch (er) { saved = {}; }
    var back = el('button', { class: 'anim-chback', type: 'button' }, [el('span', { 'aria-hidden': 'true', text: '← ' }), el('span', { text: 'Chapter ' + ch.n })]);
    back.addEventListener('click', function () { go(ch.n, null); });
    var total = data.count, cards = [];
    var scoreT = el('span', { class: 'ex-tbar__s' }), fill = el('span', { class: 'ex-tbar__fill' });
    var reset = el('button', { class: 'ex-btn ex-btn--sm', type: 'button', text: 'Try again' });
    var done = el('div', { class: 'ex-tdone', role: 'status' });
    function update() {
      var a = 0, r = 0;
      cards.forEach(function (c) { if (saved[c.q.n] != null) { a++; if (saved[c.q.n] === c.q.key) r++; } });
      scoreT.textContent = 'Score ' + r + ' / ' + total + ' · answered ' + a;
      fill.style.width = Math.round(100 * a / total) + '%';
      done.textContent = '';
      if (a === total) {
        var pc = Math.round(100 * r / total);
        done.appendChild(el('b', { text: 'Test finished: ' + r + ' out of ' + total + ' (' + pc + '%)' }));
        done.appendChild(el('span', { text: pc >= 80 ? ' Excellent work.' : pc >= 50 ? ' Good. Read the solutions of the ones you missed and try again.' : ' Read the purple solutions carefully, then try the test again.' }));
      }
    }
    function mark(c, fromUser) {
      var pick = saved[c.q.n];
      var btns = c.node.querySelectorAll('.ex-opt');
      for (var i = 0; i < btns.length; i++) {
        btns[i].disabled = true;
        btns[i].classList.toggle('is-right', i === c.q.key);
        btns[i].classList.toggle('is-wrong', i === pick && i !== c.q.key);
      }
      c.res.textContent = pick === c.q.key ? 'Correct' : 'Not quite. The right answer is ' + LET[c.q.key] + '.';
      c.res.className = 'ex-mq__res ' + (pick === c.q.key ? 'is-right' : 'is-wrong');
      if (!c.sol.firstChild) c.sol.appendChild(solBlock(mcqSteps(c.q)));
      c.sol.hidden = false;
    }
    function clear(c) {
      c.node.querySelectorAll('.ex-opt').forEach(function (b) { b.disabled = false; b.classList.remove('is-right', 'is-wrong'); });
      c.res.textContent = ''; c.res.className = 'ex-mq__res'; c.sol.textContent = ''; c.sol.hidden = true;
    }
    reset.addEventListener('click', function () {
      saved = {}; try { localStorage.removeItem(skey); } catch (er) { /* ignore */ }
      cards.forEach(clear); update();
      try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (er) { /* ignore */ }
    });

    var body = el('div', { class: 'ex-list' });
    data.scenarios.forEach(function (S, si) {
      var intro = el('p', { class: 'ex-scn__intro' }); setQuestion(intro, S.intro);
      var box = el('section', { class: 'ex-scn' }, [
        el('div', { class: 'ex-group__head' }, [el('h5', { class: 'ex-group__t', text: (data.plain ? 'Set ' : 'Scenario ') + (si + 1) + ' · ' + S.title })]),
        el('div', { class: 'ex-scn__card' }, [el('span', { class: 'ex-scn__tag', text: data.plain ? 'Set' : 'Scenario' }), intro])
      ]);
      if (S.fig && window.WHAExFig) { var sf = window.WHAExFig(S.fig); if (sf) box.appendChild(sf); }
      S.mcqs.forEach(function (q) {
        var stmt = el('p', { class: 'ex-q__text' }); setQuestion(stmt, q.q);
        var res = el('p', { class: 'ex-mq__res', role: 'status' });
        var sol = el('div', { class: 'ex-mq__sol' }); sol.hidden = true;
        var opts = el('div', { class: 'ex-opts', role: 'group', 'aria-label': 'Answer options' }, q.opts.map(optNode));
        var node = el('article', { class: 'ex-q ex-mq', id: 'mq-' + q.n }, [
          el('div', { class: 'ex-q__head' }, [el('span', { class: 'ex-q__chip', text: 'Q' + q.n }), sloOn(group) ? sloChip(window.WHA_SLO.question(ch.n, e.key, q.n)) : null]), stmt, opts, res, sol
        ]);
        var c = { q: q, node: node, res: res, sol: sol };
        cards.push(c);
        opts.addEventListener('click', function (ev) {
          var b = ev.target.closest ? ev.target.closest('.ex-opt') : null;
          if (!b || b.disabled) return;
          saved[q.n] = parseInt(b.getAttribute('data-i'), 10);
          try { localStorage.setItem(skey, JSON.stringify(saved)); } catch (er) { /* ignore */ }
          mark(c, true); update();
        });
        box.appendChild(node);
      });
      body.appendChild(box);
    });
    cards.forEach(function (c) { if (saved[c.q.n] != null) mark(c, false); });
    update();

    var kind = data.id === 'p' ? 'Practice set' : 'Test';
    return [
      back,
      el('h3', { class: 'anim-chapterhead', text: 'Chapter ' + ch.n + ' · ' + ch.title }),
      el('div', { class: 'ex-bar' }, [el('div', { class: 'ex-bar__t' }, [
        el('h4', { class: 'ex-bar__title', text: data.title }),
        el('p', { class: 'ex-bar__meta', text: total + (data.plain ? ' MCQs' : ' scenario-based MCQs') + ' · pick an option to see the solution' })
      ])]),
      data.blurb ? el('p', { class: 'anim-chhint', text: data.blurb }) : null,
      sloOn(group) ? sloNote() : null,
      colourKey(),
      el('div', { class: 'ex-tbar' }, [el('div', { class: 'ex-tbar__top' }, [scoreT, reset]), el('span', { class: 'ex-tbar__track', 'aria-hidden': 'true' }, [fill])]),
      body, done
    ];
  }
  function exerciseView(group, ch, e, data) {
    var back = el('button', { class: 'anim-chback', type: 'button' }, [el('span', { 'aria-hidden': 'true', text: '← ' }), el('span', { text: 'Chapter ' + ch.n })]);
    back.addEventListener('click', function () { go(ch.n, null); });

    var tools = [];
    var toggle = el('button', { class: 'ex-btn', type: 'button', text: hidePref ? 'Show all solutions' : 'Hide all solutions' });
    toggle.addEventListener('click', function () {
      hidePref = !hidePref;
      try { localStorage.setItem('wha:ex:hide', hidePref ? '1' : '0'); } catch (er) { /* ignore */ }
      document.querySelectorAll('.ex-sol').forEach(function (d) { d.open = !hidePref; });
      toggle.textContent = hidePref ? 'Show all solutions' : 'Hide all solutions';
    });
    tools.push(toggle);
    (e.theory || []).slice(0, 0).forEach(function () { /* theory buttons live on the exercise card and per question */ });

    var jump = el('nav', { class: 'ex-jump', 'aria-label': 'Jump to a question' });
    data.questions.forEach(function (g) {
      var a = el('a', { class: 'ex-jump__a', href: '#q-Q' + g.n, text: 'Q' + g.n });
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        var t = document.getElementById('q-Q' + g.n + 'grp');
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      jump.appendChild(a);
    });

    var wrap = el('div', { class: 'ex-list' });
    var an = animInfo(group.key, ch.n, e.key);
    var head = [
      back,
      el('h3', { class: 'anim-chapterhead', text: 'Chapter ' + ch.n + ' · ' + ch.title }),
      el('div', { class: 'ex-bar' }, [
        el('div', { class: 'ex-bar__t' }, [
          el('h4', { class: 'ex-bar__title', text: e.label + ' · ' + (e.title || '') }),
          el('p', { class: 'ex-bar__meta', text: data.questions.reduce(function (s, g) { return s + g.parts.length; }, 0) + ' questions · step-by-step solutions' })
        ]),
        el('div', { class: 'ex-bar__btns' }, tools.concat(an.solved ? [btnLink('Watch animated', 'animations.html#' + ch.n + '-' + e.key, 'ex-btn--anim')] : []))
      ]),
      sloOn(group) ? sloNote() : null,
      colourKey(), jump, wrap
    ];

    // build the question cards in small batches so a long exercise never blocks the page
    var queue = data.questions.slice();
    (function next() {
      var n = 0;
      while (queue.length && n < 3) {
        var g = queue.shift(); n++;
        var box = el('section', { class: 'ex-group', id: 'q-Q' + g.n + 'grp' });
        var gh = [el('h5', { class: 'ex-group__t', text: g.parts.length > 1 || g.parts[0].part ? 'Question ' + g.n : 'Question ' + g.n })];
        if (g.theory) {
          var tl = btnLink('Theory: ' + g.theory.label, g.theory.href, 'ex-btn--theory ex-btn--sm', true);
          gh.push(tl);
        }
        box.appendChild(el('div', { class: 'ex-group__head' }, gh));
        g.parts.forEach(function (p) { box.appendChild(partCard(g, p, 'Q' + g.n + (p.part || ''), sloOn(group) ? window.WHA_SLO.question(ch.n, e.key, g.n, p.part) : null)); });
        wrap.appendChild(box);
      }
      if (queue.length) setTimeout(next, 0);
    })();
    return head;
  }

  /* ---------------------------------------------------------------- routing + page */
  /* address: "#s-math" = a subject's chapters, "#3@math" = a chapter, "#3-3.1@math" = an exercise ("#3-3.1" still works) */
  function go(n, exKey, subj) {
    var s = subj !== undefined ? subj : view.subj;
    view = { n: n, ex: exKey, subj: s };
    var twice = n != null && groups.filter(function (g) { return g.chapters.some(function (c) { return c.n === n; }); }).length > 1;   // add "@subject" only when two subjects share the number
    var hash = n != null ? '#' + n + (exKey ? '-' + exKey : '') + (twice && s ? '@' + s : '') : (s ? '#s-' + s : '');
    try { history.pushState(null, '', hash || location.pathname); } catch (e) { /* ignore */ }
    render();
    window.WHAHub.toTop();
  }
  function readHash() {
    var h = window.location.hash || '', s = /^#s-([a-z]+)$/.exec(h);
    var m = /^#(\d+)(?:-([^@]+))?(?:@([a-z]+))?$/.exec(h);
    view = m ? { n: parseInt(m[1], 10), ex: m[2] ? decodeURIComponent(m[2]) : null, subj: m[3] || null } : { n: null, ex: null, subj: s ? s[1] : null };
  }

  /** one plain line saying WHY the list is empty for this account (class / board / subjects) and what exists today */
  function emptyReason() {
    try {
      if (!profileCache || !window.WHA_Scope) return '';
      var sc = window.WHA_Scope.parse(profileCache.enrolledScope);
      var NAMES = { math: 'Mathematics', phys: 'Physics', chem: 'Chemistry', bio: 'Biology', cs: 'Computer Science' };
      var board = sc.board === 'kpk' ? ' (KPK Board)' : sc.board === 'punjab' ? ' (Punjab Board)' : sc.board === 'olevel' ? ' (O Level)' : '';
      var mine = sc.classLevel === null ? 'Your class could not be read from your account.'
        : 'Your account: Class ' + sc.classLevel + board + ' · ' + (sc.fullClass ? 'all subjects' : (sc.subjectKeys.map(function (k) { return NAMES[k] || k; }).join(', ') || 'no subject'));
      return mine + '. Available right now: Class 11 Mathematics (Federal Board), Unit 1 (Exercises 1.1 to 1.4, Review Exercise and scenario tests), Unit 2 (Exercises 2.1 to 2.6, Review Exercise and scenario tests), Unit 3 (Exercises 3.1 to 3.4, Review Exercise and scenario tests), Unit 4 (Exercises 4.1 to 4.8, Review Exercise and scenario tests), Unit 5 (Exercises 5.1 to 5.3, Review Exercise and scenario tests), Unit 6 (Exercises 6.1 to 6.3, Review Exercise and scenario tests), Unit 7 (Exercises 7.1 to 7.4, Review Exercise and scenario tests), Unit 8 (Exercises 8.1 to 8.3, Review Exercise, MCQs and scenario tests) and Unit 9 (Exercises 9.1 and 9.2, Review Exercise and scenario tests).';
    } catch (e) { return ''; }
  }

  async function render() {
    var box = Utils.qs('#ex-grid');
    if (!box) return;
    box.textContent = '';
    if (!groups.length) {
      var kids = [
        el('p', { class: 'empty-state__title', text: 'No exercise solutions for your subjects yet' }),
        el('p', { text: 'Solutions are added chapter by chapter — check back soon.' })
      ];
      var why = emptyReason();
      if (why) kids.push(el('p', { class: 'ex-empty__why', text: why }));
      box.appendChild(el('div', { class: 'empty-state' }, kids));
      return;
    }
    // the subject of the open chapter: named in the address, else the first one that has that chapter
    var has = function (g) { return g.chapters.some(function (c) { return c.n === view.n; }); };
    var subject = groups.filter(function (g) { return view.subj ? g.key === view.subj : (view.n != null && has(g)); })[0];
    var inChapter = !!subject && view.n != null && has(subject);
    window.WHAHub.setMode(inChapter);
    if (!subject) {
      box.appendChild(el('p', { class: 'anim-chhint', text: 'Pick a subject.' }));
      box.appendChild(window.WHAHub.subjectCards(groups.map(function (g) {
        var total = g.chapters.reduce(function (t, c) { return t + countQ(c); }, 0);
        return { name: g.name, icon: ICON[g.key] || '📘', meta: 'Class ' + g.classLevel + ' · ' + total + ' solved questions', note: g.chapters.length + ' chapters',
          style: accentStyle(g.key) + '--acc:var(--subject-accent, var(--color-brand-ink));', open: function () { go(null, null, g.key); } };
      })));
      return;
    }
    view.subj = subject.key;
    if (!inChapter) {
      var back = el('button', { class: 'anim-chback', type: 'button', text: '← All subjects' });
      back.addEventListener('click', function () { go(null, null, null); });
      box.appendChild(back);
    }
    box.appendChild(await_section(subject));
  }

  function groupHead(g) {
    var total = g.chapters.reduce(function (s, c) { return s + countQ(c); }, 0);
    return el('div', { class: 'subject-group__head', style: accentStyle(g.key) }, [
      el('span', { class: 'subject-group__icon', 'aria-hidden': 'true', text: ICON[g.key] || '📘' }),
      el('div', { class: 'subject-group__titles' }, [
        el('h2', { class: 'subject-group__name', text: g.name }),
        el('p', { class: 'subject-group__meta', text: 'Class ' + g.classLevel + ' · ' + total + ' solved questions' })
      ])
    ]);
  }
  function await_section(g) {
    var ch = view.n != null ? g.chapters.filter(function (c) { return c.n === view.n; })[0] : null;
    var sec = el('section', { class: 'subject-group', style: accentStyle(g.key) }, ch ? [] : [groupHead(g)]);
    if (!ch) {
      sec.appendChild(el('p', { class: 'anim-chhint', text: 'Pick a chapter to open its exercise solutions.' }));
      sec.appendChild(el('div', { class: 'anim-chgrid' }, g.chapters.map(function (c) { return chapterCard(g, c); })));
      return sec;
    }
    var e = view.ex ? ch.exercises.filter(function (x) { return x.key === view.ex && x.file; })[0] : null;
    var isTest = false;
    if (!e && view.ex) { e = (ch.tests || []).filter(function (x) { return x.key === view.ex && x.file; })[0] || null; isTest = !!e; }
    if (!e) { chapterView(g, ch).forEach(function (k) { sec.appendChild(k); }); return sec; }
    var holder = el('div', { class: 'ex-holder' }, [el('p', { class: 'anim-chhint', text: 'Loading solutions…' })]);
    sec.appendChild(holder);
    loadExercise(e.file).then(function (data) {
      holder.textContent = '';
      (isTest ? testView(g, ch, e, data) : exerciseView(g, ch, e, data)).forEach(function (k) { if (k) holder.appendChild(k); });
    }).catch(function () {
      holder.textContent = '';
      var rb = el('button', { class: 'btn btn--primary btn--sm', type: 'button', text: 'Try again' });
      rb.addEventListener('click', function () { render(); });
      holder.appendChild(el('div', { class: 'anim-fatal' }, [
        el('p', { class: 'anim-fatal__t', text: 'Could not load these solutions' }),
        el('p', { class: 'anim-fatal__s', text: 'Check your connection and try again.' }), rb
      ]));
    });
    return sec;
  }

  // the Courses tab draws the same question and test cards
  window.WHAExRender = { partCard: partCard, testView: testView, loadExercise: loadExercise };

  document.addEventListener('wha:ready', async function () {
    if (Router.currentPageName() !== 'exercise-solutions.html') return;
    var box = Utils.qs('#ex-grid');
    var profile = await resolveProfile();
    if (!profile) {
      if (box) {
        box.textContent = '';
        var rb = el('button', { class: 'btn btn--primary btn--sm', type: 'button', text: 'Try again' });
        rb.addEventListener('click', function () { window.location.reload(); });
        box.appendChild(el('div', { class: 'anim-fatal' }, [
          el('p', { class: 'anim-fatal__t', text: 'Could not check your account' }),
          el('p', { class: 'anim-fatal__s', text: 'The connection looks slow. Tap Try again.' }), rb
        ]));
      }
      return;
    }
    if (!(await Plan.can('exerciseSolutions'))) {
      if (box) box.innerHTML = Plan.lockHtml('exerciseSolutions', { message: 'Step-by-step solutions of every textbook exercise are part of the Plus and Max plans. Upgrade to open them.' });
      return;
    }
    groups = buildGroups(profile);
    readHash();
    render();
    window.addEventListener('hashchange', function () { readHash(); render(); });
    window.addEventListener('popstate', function () { readHash(); render(); });
  });
})();
