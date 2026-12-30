/**
 * hub-common.js — shared pieces of the Animations and Exercise Solutions tabs:
 * subject cards, the chapter list bar on an opened chapter, and the moving picture on chapter cards.
 */
(function () {
  'use strict';
  function el(tag, attrs, kids) { return Utils.createEl(tag, attrs || {}, kids || []); }

  /* ---------- moving scene on a subject card: drawn art, not an emoji ---------- */
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function sym(cls, x, y, t) { return '<text class="hub-scene__sym hub-scene__sym--' + cls + '" x="' + x + '" y="' + y + '">' + t + '</text>'; }
  function anim(attr, values, dur) { return still ? '' : '<animate attributeName="' + attr + '" values="' + values + '" dur="' + dur + '" repeatCount="indefinite"/>'; }
  function move(type, from, to, dur) { return still ? '' : '<animateTransform attributeName="transform" type="' + type + '" from="' + from + '" to="' + to + '" dur="' + dur + '" repeatCount="indefinite"/>'; }

  function mathScene() {
    /* a point goes round a circle and draws the sine wave beside it, in step */
    var xs = [], ys = [], wave = [], i, a, x;
    for (i = 0; i <= 24; i++) { a = i / 24 * 2 * Math.PI; xs.push((72 + 30 * Math.cos(a)).toFixed(1)); ys.push((70 - 30 * Math.sin(a)).toFixed(1)); }
    for (x = 16; x <= 260; x += 4) wave.push(x + ',' + (70 + 30 * Math.sin((x - 124) / 96 * 2 * Math.PI)).toFixed(1));
    var X = xs.join(';'), Y = ys.join(';');
    return '<defs><clipPath id="hub-wave-clip"><rect x="124" y="30" width="134" height="80"/></clipPath></defs>' +
      '<path class="hub-scene__axis" d="M32 70H260M72 30V110M124 34V106"/><circle class="hub-scene__axis" cx="72" cy="70" r="30"/>' +
      '<g clip-path="url(#hub-wave-clip)"><polyline class="hub-scene__wave" points="' + wave.join(' ') + '">' + move('translate', '0 0', '96 0', '4s') + '</polyline></g>' +
      '<line class="hub-scene__arm" x1="72" y1="70" x2="102" y2="70">' + anim('x2', X, '4s') + anim('y2', Y, '4s') + '</line>' +
      '<line class="hub-scene__link" x1="102" y1="70" x2="124" y2="70">' + anim('x1', X, '4s') + anim('y1', Y, '4s') + anim('y2', Y, '4s') + '</line>' +
      '<circle class="hub-scene__gold" cx="102" cy="70" r="5.5">' + anim('cx', X, '4s') + anim('cy', Y, '4s') + '</circle>' +
      '<circle class="hub-scene__gold" cx="124" cy="70" r="4.5">' + anim('cy', Y, '4s') + '</circle>' +
      sym('a', 34, 28, 'π') + sym('b', 152, 22, 'Σ') + sym('c', 248, 30, '√x') + sym('d', 232, 124, 'x²') + sym('b', 110, 126, '∫');
  }
  function physScene() {
    /* an atom with three electrons on their own orbits */
    function orbit(turn, dur, id) {
      var d = 'M94 68a56 20 0 1 0 112 0a56 20 0 1 0 -112 0';
      return '<g transform="rotate(' + turn + ' 150 68)"><path class="hub-scene__orbit" d="' + d + '"/><circle class="' + id + '" r="6"' + (still ? ' cx="206" cy="68">' : '>') +
        (still ? '' : '<animateMotion path="' + d + '" dur="' + dur + '" repeatCount="indefinite"/>') + '</circle></g>';
    }
    return orbit(0, '2.6s', 'hub-scene__gold') + orbit(60, '3.3s', 'hub-scene__white') + orbit(120, '4s', 'hub-scene__gold') +
      '<circle class="hub-scene__core" cx="150" cy="68" r="13">' + anim('r', '13;15;13', '2s') + '</circle><circle class="hub-scene__white" cx="145" cy="64" r="4"/>' +
      sym('a', 42, 34, 'E = mc²') + sym('b', 252, 36, 'F = ma') + sym('c', 44, 114, 'λ') + sym('d', 252, 112, 'v = fλ');
  }
  function chemScene() {
    function bubble(x, r, dur) { return '<circle class="hub-scene__white" cx="' + x + '" cy="96" r="' + r + '">' + anim('cy', '100;66', dur) + anim('opacity', '1;0', dur) + '</circle>'; }
    return '<path class="hub-scene__liquid" d="M128 78h44l18 32q4 8-5 8h-70q-9 0-5-8z"/><path class="hub-scene__glass" d="M136 26h28M142 26v34l-32 52q-4 8 6 8h68q10 0 6-8l-32-52V26"/>' +
      bubble(140, 4, '2.2s') + bubble(156, 6, '3s') + bubble(166, 3, '1.8s') + sym('a', 58, 46, 'H₂O') + sym('b', 238, 40, 'CO₂') + sym('c', 64, 108, 'pH') + sym('d', 242, 108, 'NaCl');
  }
  function bioScene() {
    var out = '', i, x, h;
    for (i = 0; i < 11; i++) {
      x = 75 + i * 15; h = 34 * Math.cos(i * 0.65);
      var y = [68 - h, 68 + h, 68 - h].map(function (n) { return n.toFixed(1); }).join(';'), z = [68 + h, 68 - h, 68 + h].map(function (n) { return n.toFixed(1); }).join(';');
      out += '<line class="hub-scene__link" x1="' + x + '" x2="' + x + '" y1="' + (68 - h).toFixed(1) + '" y2="' + (68 + h).toFixed(1) + '">' + anim('y1', y, '3.6s') + anim('y2', z, '3.6s') + '</line>' +
        '<circle class="hub-scene__gold" cx="' + x + '" cy="' + (68 - h).toFixed(1) + '" r="5">' + anim('cy', y, '3.6s') + '</circle>' +
        '<circle class="hub-scene__white" cx="' + x + '" cy="' + (68 + h).toFixed(1) + '" r="5">' + anim('cy', z, '3.6s') + '</circle>';
    }
    return out + sym('a', 40, 40, 'DNA') + sym('c', 262, 104, 'cell');
  }
  function bookScene() {
    return '<g class="hub-scene__sym hub-scene__sym--b"><path class="hub-scene__glass" d="M150 54c-18-12-40-12-58-6v56c18-6 40-6 58 6 18-12 40-12 58-6V48c-18-6-40-6-58 6zM150 54v56"/></g>' +
      sym('a', 56, 40, 'A') + sym('c', 244, 46, '?') + sym('d', 232, 116, '✓');
  }
  var SCENES = { math: mathScene, phys: physScene, chem: chemScene, bio: bioScene };
  function subjectScene(key) { return '<svg viewBox="0 0 300 136" class="hub-scene" focusable="false">' + (SCENES[key] || bookScene)() + '</svg>'; }

  /** first screen: one card for each enrolled subject */
  function subjectCards(list, onPick) {
    return el('div', { class: 'anim-chgrid hub-subjects' }, list.map(function (s) {
      var card = el('button', { class: 'anim-chcard hub-subject', type: 'button', style: s.style || '' }, [
        el('span', { class: 'anim-chcard__art', 'aria-hidden': 'true' }),
        el('span', { class: 'anim-chcard__body' }, [
          el('span', { class: 'anim-chcard__title', text: s.name }),
          el('span', { class: 'anim-chcard__meta', text: s.meta })
        ]),
        el('span', { class: 'anim-chcard__foot' }, [
          el('span', { class: 'anim-chcard__done', text: s.note || '' }),
          el('span', { class: 'anim-chcard__cta' }, [el('span', { text: 'See chapters' }), el('span', { 'aria-hidden': 'true', text: '→' })])
        ])
      ]);
      card.firstChild.innerHTML = subjectScene(s.key);   // fixed drawings from above, no outside text
      card.addEventListener('click', s.open);
      if (onPick) card.addEventListener('click', onPick);
      return card;
    }));
  }

  /** top of an opened chapter: back button + a drop-down list of every chapter */
  function chapterBar(chapters, current, onBack, onJump) {
    var back = el('button', { class: 'anim-chback', type: 'button' }, [el('span', { 'aria-hidden': 'true', text: '← ' }), el('span', { text: 'All chapters' })]);
    back.addEventListener('click', onBack);
    var list = el('div', { class: 'hub-jump__list' }, chapters.map(function (c) {
      var b = el('button', { class: 'hub-jump__item', type: 'button', text: 'Chapter ' + c.n + ' · ' + c.title });
      if (c.n === current) b.setAttribute('aria-current', 'true');
      b.addEventListener('click', function () { if (c.n !== current) onJump(c.n); else menu.open = false; });
      return b;
    }));
    var menu = el('details', { class: 'hub-jump' }, [el('summary', { class: 'anim-chback' }, [el('span', { text: 'Chapter list ▾' })]), list]);
    return el('div', { class: 'hub-bar' }, [back, menu]);
  }

  /** hides the page title and search while a chapter is open, so its content starts at the top */
  function setMode(inChapter) { var m = document.getElementById('main-content'); if (m) m.classList.toggle('hub-inchapter', !!inChapter); }
  function toTop() {
    try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
  }

  /* ---------- moving picture on a chapter card: an equation and a small graph of the chapter's own idea ---------- */
  function line(cls, pts) { return '<polyline class="anim-chart__' + cls + '" points="' + pts + '"/>'; }
  function curve(cls, f) { var p = []; for (var x = 0; x <= 100; x += 4) p.push((25 + x) + ',' + f(x).toFixed(1)); return line(cls, p.join(' ')); }
  var AXES = '<path class="hub-art__axis" d="M22 84H132M30 92V34"/>';
  var ART = [
    [/complex/i, 'z = r(cos θ + i sin θ)', AXES + '<circle class="hub-art__axis" cx="30" cy="84" r="46"/>' + line('a', '30,84 72,56') + line('b', '72,56 72,84') + line('c', '30,84 72,84')],
    [/matri|determinant/i, 'det A = ad − bc', '<path class="hub-art__axis" d="M52 36h-12v54h12M108 36h12v54h-12"/><circle class="anim-chart__s1" cx="62" cy="50" r="11"/><circle class="anim-chart__s1" cx="98" cy="76" r="11"/><circle class="anim-chart__s2" cx="98" cy="50" r="11"/><circle class="anim-chart__s2" cx="62" cy="76" r="11"/><text class="hub-art__t" x="62" y="55">a</text><text class="hub-art__t" x="98" y="55">b</text><text class="hub-art__t" x="62" y="81">c</text><text class="hub-art__t" x="98" y="81">d</text>'],
    [/vector/i, 'a · b = |a||b| cos θ', AXES + line('a', '30,84 112,66 100,62 112,66 103,75') + line('b', '30,84 72,42 60,45 72,42 70,55') + line('c', '58,78 60,68 52,62')],
    [/sequence|series|progression/i, 'aₙ = a + (n − 1)d', AXES + line('a', '42,84 42,72') + line('b', '62,84 62,63') + line('c', '82,84 82,54') + line('a', '102,84 102,45') + line('b', '122,84 122,36')],
    [/polynomial|factori|division/i, 'P(x) = (x − a) Q(x) + R', AXES + curve('a', function (x) { var t = (x - 50) / 34; return 62 - 22 * (t * t * t - 1.6 * t); })],
    [/permutation|combination/i, 'ⁿCᵣ = n! ⁄ r!(n − r)!', '<circle class="anim-chart__s1" cx="46" cy="66" r="14"/><circle class="anim-chart__s2" cx="80" cy="66" r="14"/><circle class="anim-chart__s3" cx="114" cy="66" r="14"/><text class="hub-art__t" x="46" y="71">A</text><text class="hub-art__t" x="80" y="71">B</text><text class="hub-art__t" x="114" y="71">C</text>'],
    [/induction|binomial/i, '(a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ', '<text class="hub-art__t" x="66" y="49">1</text><text class="hub-art__t" x="90" y="49">1</text><circle class="anim-chart__s1" cx="78" cy="62" r="11"/><text class="hub-art__t" x="54" y="67">1</text><text class="hub-art__t" x="78" y="67">2</text><text class="hub-art__t" x="102" y="67">1</text><circle class="anim-chart__s2" cx="66" cy="80" r="11"/><circle class="anim-chart__s2" cx="90" cy="80" r="11"/><text class="hub-art__t" x="42" y="85">1</text><text class="hub-art__t" x="66" y="85">3</text><text class="hub-art__t" x="90" y="85">3</text><text class="hub-art__t" x="114" y="85">1</text>'],
    [/fundamental|identit/i, 'sin²θ + cos²θ = 1', AXES + '<circle class="hub-art__axis" cx="76" cy="62" r="28"/>' + line('a', '76,62 96,42') + line('b', '96,42 96,62') + line('c', '76,62 96,62')],
    [/trigonometr/i, 'y = sin x', AXES + curve('a', function (x) { return 62 - 22 * Math.sin(x / 16); }) + curve('b', function (x) { return 62 - 22 * Math.cos(x / 16); })],
    [/pythag/i, 'a² + b² = c²', line('a', '38,84 118,84') + line('b', '118,84 118,36') + line('c', '38,84 118,36')],
    [/differenti|derivative/i, 'dy⁄dx = lim Δy⁄Δx', AXES + curve('a', function (x) { return 84 - x * x / 220; }) + line('b', '64,86 122,44')],
    [/integrat/i, '∫ f(x) dx', AXES + curve('a', function (x) { return 58 - 16 * Math.sin(x / 22); }) + line('b', '55,84 55,44') + line('c', '105,84 105,42')],
    [/linear|graph|function|coordinate|geometry|line/i, 'y = mx + c', AXES + line('a', '32,80 124,38') + line('b', '70,62 98,62 98,49')],
    [/set|venn|probability/i, 'n(A ∪ B)', '<circle class="anim-chart__s1" cx="60" cy="62" r="26"/><circle class="anim-chart__s2" cx="94" cy="62" r="26"/>'],
    [/motion|kinemat|dynamic|force|momentum/i, 'F = ma', AXES + curve('a', function (x) { return 84 - x * x / 230; }) + line('b', '40,56 108,56 98,50 108,56 98,62')],
    [/wave|oscillat|sound|light|optic/i, 'v = fλ', AXES + curve('a', function (x) { return 62 - 20 * Math.sin(x / 9); })],
    [/heat|thermo|temperature/i, 'Q = mcΔT', AXES + curve('a', function (x) { return 82 - 40 * (1 - Math.exp(-x / 35)); })],
    [/electr|circuit|current|magnet/i, 'V = IR', '<path class="hub-art__axis" d="M36 46h84v40H36z"/>' + line('a', '56,46 62,36 70,56 78,36 86,56 92,46')],
    [/energy|work|power/i, 'W = F d cos θ', AXES + line('a', '30,80 122,40')],
    [/fluid|matter|pressure/i, 'P = ρgh', AXES + curve('a', function (x) { return 62 - 7 * Math.sin(x / 10); })]
  ];
  var BY_SUBJECT = { math: ['f(x) = y', AXES + curve('a', function (x) { return 84 - x * x / 250; })], phys: ['E = mc²', AXES + curve('a', function (x) { return 62 - 18 * Math.sin(x / 14); })], chem: ['PV = nRT', AXES + curve('a', function (x) { return 84 - 900 / (x + 18); })] };
  function chapterArt(title, subjectKey) {
    var hit = null;
    for (var i = 0; i < ART.length && !hit; i++) if (ART[i][0].test(title || '')) hit = [ART[i][1], ART[i][2]];
    hit = hit || BY_SUBJECT[subjectKey] || BY_SUBJECT.math;
    return '<svg viewBox="0 0 150 96" class="anim-chart hub-art" focusable="false"><g class="hub-art__float"><text class="hub-art__eq" x="80" y="20">' + hit[0] + '</text></g><g class="hub-art__plot">' + hit[1] + '</g></svg>';
  }

  window.WHAHub = { subjectCards: subjectCards, chapterBar: chapterBar, setMode: setMode, toTop: toTop, chapterArt: chapterArt };
})();
