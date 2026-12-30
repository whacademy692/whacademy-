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

  /* ---------- moving picture on a chapter card: the drawn scenes live in chapter-art.js ---------- */
  function chapterArt(title, subjectKey) {
    return window.WHAChapterArt ? window.WHAChapterArt.svg(title, subjectKey) : '';
  }

  window.WHAHub = { subjectCards: subjectCards, chapterBar: chapterBar, setMode: setMode, toTop: toTop, chapterArt: chapterArt };
})();
