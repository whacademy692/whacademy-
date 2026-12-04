/**
 * anim-scenes.js — W.H. Academy · Animation Lab (real-world 3D scenes)
 * ----------------------------------------------------------------------------
 * A spec may ask for a real-world 3D model with   "scene3d": { "type": "ladder", ... }
 * (or just the string "ladder"). The scene is built from plain CSS-3D (no WebGL), lives
 * inside .anim-stage so the stage-view controller (anim-controls.js) can orbit it, and
 * brings its own small control panel — a slider to change the picture, a play-it
 * button, Front / Side / Top camera buttons, Spin and Day/Night — so the student can
 * PLAY with the situation, not just look at it.
 *
 *   ladder  → a ladder against a house wall (climbing kid · foot slider · safe-angle meter)
 *   pole    → a pole held by a taut cable      (anchor slider · flying bird)
 *   tent    → a triangular tent                (height slider · campfire · night glow)
 *   map     → ships on a chart                 (sail the routes · shortest-distance lines)
 *   carnot  → a Carnot engine                  (hot/cold blocks · insulating jacket · follows the spec's T1, T2, Vr, ph)
 *   dot3d · ramp3d · hill3d · coaster3d · pulley3d · orbit3d  → canvas 3-D models (own small renderer, no WebGL);
 *            they read and write the spec's params, so the flat drawing, the steps and the 3-D model always agree
 *
 * Model units are metres (or km on the map): x → right, y → up, z → toward the viewer.
 * All labels are "billboards" that always face the camera, so they stay readable from any angle.
 *
 *   WHA_AnimScenes.create(cfg, ctx) → { rebuild(), onView(rx, ry), initialView, destroy() } | null
 *     ctx = { eng, stage, box, view }   view = { get(), set(rx, ry), animateTo(rx, ry, ms), onUser(cb) }
 * ----------------------------------------------------------------------------
 */
(function (root) {
  'use strict';

  var DEG = Math.PI / 180;
  function el(tag, cls, parent, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function num(v, d) { v = Number(v); return isFinite(v) ? v : d; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function r2(n) { return Math.round(n * 100) / 100; }
  function fmt(n, dp) { return String(+Number(n).toFixed(dp == null ? 2 : dp)); }
  function ext(base, over) { var o = {}, k; for (k in base) o[k] = base[k]; if (over) for (k in over) o[k] = over[k]; return o; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function norm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function lerp3(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function tween(ms, step, done) {
    var t0 = null, id = 0, dead = false;
    function f(ts) {
      if (dead) return;
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / ms);
      step(k);
      if (k < 1) id = root.requestAnimationFrame(f); else if (done) done();
    }
    id = root.requestAnimationFrame(f);
    return function () { dead = true; root.cancelAnimationFrame(id); };
  }

  // ======================================================================== 3D kit
  // Everything is placed with matrix3d so any plane/bar can be put anywhere in model space.
  function Kit(S, C) { this.S = S; this.C = C || null; }
  Kit.prototype.css = function (p) { return [p[0] * this.S, -p[1] * this.S, p[2] * this.S]; };
  Kit.prototype.dir = function (v) { return [v[0], -v[1], v[2]]; };
  function matrix(A, B, C, p) {
    return 'matrix3d(' + [A[0], A[1], A[2], 0, B[0], B[1], B[2], 0, C[0], C[1], C[2], 0, p[0], p[1], p[2], 1].map(function (n) { return r2(n); }).join(',') + ')';
  }
  /** a flat rectangle wm × hm (model units). p = its top-left corner, a = direction of its width, b = direction of its height (downwards). */
  Kit.prototype.setQuad = function (d, p, a, b) {
    var A = this.dir(norm(a)), B = this.dir(norm(b)), C = cross(A, B);
    d.style.transform = matrix(A, B, C, this.css(p));
  };
  Kit.prototype.quad = function (parent, cls, p, a, b, wm, hm) {
    var d = el('div', 'sc-q ' + (cls || ''), parent);
    d.style.width = (wm * this.S).toFixed(1) + 'px'; d.style.height = (hm * this.S).toFixed(1) + 'px';
    this.setQuad(d, p, a, b);
    return d;
  };
  /** a thin 3-D bar between two points (two crossed strips so it is visible from every side) */
  Kit.prototype.bar = function (parent, cls, p1, p2, thPx) {
    var c1 = this.css(p1), c2 = this.css(p2), d = sub(c2, c1), len = Math.hypot(d[0], d[1], d[2]) || 0.001, u = mul(d, 1 / len);
    var up = Math.abs(u[1]) > 0.98 ? [0, 0, 1] : [0, -1, 0];
    var k = dot(up, u), v = norm(sub(up, mul(u, k))), w = cross(u, v);
    var g = el('div', 'sc-bar', parent);
    for (var i = 0; i < 2; i++) {
      var s = el('div', 'sc-bar__s ' + (cls || ''), g);
      s.style.width = len.toFixed(1) + 'px'; s.style.height = thPx + 'px'; s.style.top = (-thPx / 2) + 'px';
      s.style.transform = i === 0 ? matrix(u, v, w, c1) : matrix(u, w, mul(v, -1), c1);
    }
    return g;
  };
  /** a flat ribbon lying on the ground (y = 0) from p1 to p2, wm wide */
  Kit.prototype.ribbon = function (parent, cls, p1, p2, wm, y) {
    var d = sub(p2, p1), len = Math.hypot(d[0], 0, d[2]) || 0.001, a = [d[0] / len, 0, d[2] / len], n = [-a[2], 0, a[0]];
    var o = add(p1, mul(n, -wm / 2)); o[1] = y == null ? 0.01 : y;
    return this.quad(parent, cls, o, a, n, len, wm);
  };
  /** a label / drawing that always faces the camera. content: string or element. anchor 'c' (centre) | 'b' (bottom-centre). */
  Kit.prototype.bill = function (parent, p, cls, content, anchor) {
    var c = this.css(p);
    var w = el('div', 'sc-bb', parent);
    w.style.transform = 'translate3d(' + r2(c[0]) + 'px,' + r2(c[1]) + 'px,' + r2(c[2]) + 'px)';
    var i = el('div', 'sc-bbi' + (anchor ? ' sc-bbi--' + anchor : '') + ' ' + (cls || ''), w);
    if (typeof content === 'string') i.textContent = content; else if (content) i.appendChild(content);
    if (/sc-(tree|bush|bird|flag|fire|boat|port)/.test(cls || '')) i.style.fontSize = this.S + 'px';   // art: 1em = 1 metre (labels keep a readable px size)
    return i;
  };
  /** A label that is drawn on a flat layer ABOVE the 3-D scene (so a bush, a tree or the ladder can never hide it) but is pinned to a real 3-D point:
   *  the point is a tiny invisible anchor inside the scene; the browser projects it, and C.place() reads where it landed on screen. */
  Kit.prototype.tag = function (parent, p, cls, content, anchor) {
    var c = this.css(p), a = el('div', 'sc-bb', parent);
    a.style.transform = 'translate3d(' + r2(c[0]) + 'px,' + r2(c[1]) + 'px,' + r2(c[2]) + 'px)';
    var e = el('div', 'sc-tag' + (anchor ? ' sc-tag--' + anchor : '') + ' ' + (cls || ''), this.C.ovl);
    if (typeof content === 'string') e.textContent = content; else if (content) e.appendChild(content);
    var t = { a: a, e: e }; this.C.tags.push(t);
    return t;
  };
  /** a coloured name tag:  "AC = 2.4 m"  with a small plain-words caption under it ("height of the top"). */
  Kit.prototype.pill = function (parent, p, cls, text, cap, anchor) {
    var t = this.tag(parent, p, 'sc-pill ' + cls + (cap ? ' sc-pill--cap' : ''), text, anchor);
    if (cap) el('small', 'sc-pill__cap', t.e, cap);
    return t;
  };
  Kit.prototype.moveBill = function (inner, p) {
    var c = this.css(p), w = inner.parentNode;
    w.style.transform = 'translate3d(' + r2(c[0]) + 'px,' + r2(c[1]) + 'px,' + r2(c[2]) + 'px)';
  };

  // ====================================================================== chrome
  // Sky, the 3D root, and the shared control panel (views · spin · day/night).
  function chrome(ctx, cfg) {
    var box = ctx.box, stage = ctx.stage, eng = ctx.eng;
    var C = { box: box, stage: stage, eng: eng, spin: false, night: false, killers: [], tags: [] };
    C.root3d = el('div', 'anim-scene3d', stage); C.root3d.hidden = true;
    C.base = el('div', 'anim-sc-base', C.root3d);
    C.sky = el('div', 'anim-sc-sky', null); box.insertBefore(C.sky, box.firstChild); C.sky.hidden = true;
    el('i', 'anim-sc-sun', C.sky);
    for (var i = 0; i < 4; i++) { var cl = el('i', 'anim-sc-cloud anim-sc-cloud--' + (i + 1), C.sky); cl.setAttribute('aria-hidden', 'true'); }
    el('i', 'anim-sc-stars', C.sky);
    C.ovl = el('div', 'anim-sc-ovl', box); C.ovl.hidden = true;            // flat layer for the name tags
    C.top = el('div', 'anim-sc-top', box); C.top.hidden = true;           // badges (top-left)
    C.hud = el('div', 'anim-sc-hud', null); C.hud.hidden = true;           // controls: a deck between the drawing and the play bar
    var barEl = box.querySelector('.anim-bar'); box.insertBefore(C.hud, barEl || null);
    C.row1 = el('div', 'anim-sc-hud__r1', C.hud);                        // read-outs
    C.row2 = el('div', 'anim-sc-hud__r2', C.hud);                        // slider
    C.row3 = el('div', 'anim-sc-hud__r3', C.hud);                        // buttons

    function fitSky() {
      C.sky.style.height = stage.offsetHeight + 'px'; C.ovl.style.height = stage.offsetHeight + 'px';
      if (C.root3d && !C.root3d.hidden) C.place();
    }
    C.clearTags = function () { C.tags.forEach(function (t) { if (t.e.parentNode) t.e.parentNode.removeChild(t.e); }); C.tags.length = 0; };
    /** pin every tag to the screen position of its 3-D anchor */
    C.place = function () {
      if (!C.tags.length || C.root3d.hidden) return;
      var br = box.getBoundingClientRect(), i, t, r, rs = [];
      for (i = 0; i < C.tags.length; i++) rs.push(C.tags[i].a.getBoundingClientRect());      // read first …
      for (i = 0; i < C.tags.length; i++) {                                                    // … then write
        t = C.tags[i]; r = rs[i];
        t.e.style.setProperty('--X', (r.left - br.left).toFixed(1) + 'px'); t.e.style.setProperty('--Y', (r.top - br.top).toFixed(1) + 'px');
      }
    };
    C.fitSky = fitSky;
    if (root.ResizeObserver) { var ro = new root.ResizeObserver(fitSky); ro.observe(stage); C.ro = ro; }

    C.btn = function (parent, label, onClick, cls) {
      var b = el('button', 'anim-sc-b ' + (cls || ''), parent, label); b.type = 'button';
      b.addEventListener('click', onClick);
      return b;
    };
    C.slider = function (parent, label, min, max, step, val, show, onInput) {
      var w = el('label', 'anim-sc-sl', parent);
      var t = el('span', 'anim-sc-sl__t', w);
      var rg = el('input', 'anim-range', w); rg.type = 'range'; rg.min = min; rg.max = max; rg.step = step; rg.value = val;
      function paint() {
        t.textContent = label + ' ' + show(parseFloat(rg.value));
        rg.style.setProperty('--fill', ((parseFloat(rg.value) - min) / ((max - min) || 1) * 100).toFixed(1) + '%');
      }
      rg.addEventListener('input', function () { paint(); onInput(parseFloat(rg.value)); });
      paint();
      return { wrap: w, input: rg, set: function (v, lbl) { rg.min = min; rg.value = v; if (lbl) label = lbl; paint(); }, range: function (a, b) { min = a; max = b; rg.min = a; rg.max = b; paint(); } };
    };

    // camera presets + spin + day/night (shared by every scene)
    var views = el('div', 'anim-sc-views', C.row3);
    var vb = [];
    [['Front', cfg.viewFront || [-12, -18]], ['Side', cfg.viewSide || [0, 90]], ['Top', cfg.viewTop || [-88, 0]]].forEach(function (v) {
      vb.push(C.btn(views, v[0], function () { stopSpin(); ctx.view.animateTo(v[1][0], v[1][1], 650); }, 'anim-sc-b--view'));
    });
    var spinB = C.btn(views, 'Spin', function () { C.spin ? stopSpin() : startSpin(); }, 'anim-sc-b--toggle');
    var nightB = C.btn(views, 'Night', function () {
      C.night = !C.night; box.classList.toggle('is-night', C.night); nightB.classList.toggle('is-on', C.night);
      nightB.textContent = C.night ? 'Day' : 'Night';
      if (C.onNight) C.onNight(C.night);
    }, 'anim-sc-b--toggle');
    C.viewsEl = views;

    var spinId = 0;
    function startSpin() {
      C.spin = true; spinB.classList.add('is-on');
      (function f() { if (!C.spin) return; var v = ctx.view.get(); ctx.view.set(v.rx, v.ry + 0.45); spinId = root.requestAnimationFrame(f); })();
    }
    function stopSpin() { C.spin = false; spinB.classList.remove('is-on'); root.cancelAnimationFrame(spinId); }
    C.stopSpin = stopSpin;
    ctx.view.onUser(stopSpin);

    C.show = function (on) {
      C.root3d.hidden = !on; C.sky.hidden = !on; C.top.hidden = !on; C.hud.hidden = !on; C.ovl.hidden = !on;
      box.classList.toggle('has-scene3d', on);
      if (on) fitSky(); else { stopSpin(); if (C.onHide) C.onHide(); }
    };
    C.onView = function (rx, ry) {
      C.root3d.style.setProperty('--sc-rx', String(r2(rx))); C.root3d.style.setProperty('--sc-ry', String(r2(ry)));
      C.ovl.classList.toggle('is-plan', Math.abs(rx) > 80);      // bird's-eye view: heights collapse, so only flat-on-the-ground labels stay
      C.place(); C.settle();
    };
    // the stage eases to a new angle for a moment (CSS transition) — keep re-pinning the tags until it has landed
    var settleUntil = 0, settleId = 0;
    C.settle = function () {
      settleUntil = (root.performance ? root.performance.now() : Date.now()) + 220;
      if (settleId) return;
      (function f() {
        settleId = 0; C.place();
        if ((root.performance ? root.performance.now() : Date.now()) < settleUntil) settleId = root.requestAnimationFrame(f);
      })();
    };
    C.destroy = function () {
      stopSpin(); settleUntil = 0; if (settleId) root.cancelAnimationFrame(settleId); if (C.ro) C.ro.disconnect();
      [C.root3d, C.sky, C.top, C.hud, C.ovl].forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); });
      box.classList.remove('has-scene3d', 'is-night');
    };
    C.onView(-14, -24);
    return C;
  }

  // ========================================================================= ladder
  function ladderScene(cfg, ctx) {
    var eng = ctx.eng, C = chrome(ctx, cfg), base = C.base, kit;
    var unit = cfg.unit || 'm';
    var nm = ext({ wall: 'AC', ground: 'CB', ladder: 'AB' }, cfg.names);
    var lt = cfg.letters === null ? null : ext({ top: 'A', foot: 'B', corner: 'C' }, cfg.letters);
    var st = { h: 2.4, d: 0.5, L: 2.45, f: 0, mode: 'idle', tri: true };
    var dyn, kid, trip, eqSym, eqNum, gauge, gaugeTxt, gaugePtr, slider, climbB, killClimb = null, killWave = 0;

    function source() {
      var h = cfg.hParam && eng.values ? eng.values[cfg.hParam] : cfg.h;
      var d = cfg.dParam && eng.values ? eng.values[cfg.dParam] : cfg.d;
      if (!isFinite(Number(h)) && eng.values && isFinite(eng.values.h)) h = eng.values.h;
      if (!isFinite(Number(d)) && eng.values && isFinite(eng.values.d)) d = eng.values.d;
      st.h = Math.max(0.3, num(h, 2.4)); st.d = Math.max(0.15, num(d, 0.5));
      st.L = Math.hypot(st.h, st.d);
    }
    function setD(d) {
      st.d = clamp(d, 0.1, st.L - 0.1); st.h = Math.sqrt(Math.max(0.01, st.L * st.L - st.d * st.d));
    }

    var Hw, Ww, Dg;
    function layout() {
      var W = Math.max(280, eng.view.W), H = Math.max(220, eng.view.H), L = st.L;
      Hw = L + 0.8; Ww = Math.max(4.2, L * 1.8); Dg = L + 0.9;
      var S = Math.min(0.64 * H / Hw, 0.9 * W / Ww);
      kit = new Kit(S, C);
      base.textContent = '';
      base.style.transform = 'translateY(' + (Hw * S * 0.27 + 4).toFixed(0) + 'px)';
      kit.quad(base, 'sc-ground sc-lit', [-Ww / 2, 0, 0], [1, 0, 0], [0, 0, 1], Ww, Dg);
      kit.quad(base, 'sc-path sc-lit', [-0.7, 0.004, 0], [1, 0, 0], [0, 0, 1], 1.4, Dg);
      kit.quad(base, 'sc-wall sc-lit', [-Ww / 2, Hw, 0], [1, 0, 0], [0, -1, 0], Ww, Hw);
      kit.quad(base, 'sc-coping sc-lit', [-Ww / 2, Hw + 0.1, -0.03], [1, 0, 0], [0, -1, 0], Ww, 0.1);
      kit.quad(base, 'sc-plinth sc-lit', [-Ww / 2, 0.22, 0.004], [1, 0, 0], [0, -1, 0], Ww, 0.22);
      var wy = Math.min(Hw - 0.5, 2.05);
      var win = kit.quad(base, 'sc-window', [0.78, wy, 0.006], [1, 0, 0], [0, -1, 0], 0.86, 1.0);
      el('i', 'sc-window__bar', win); el('i', 'sc-window__bar sc-window__bar--v', win);
      kit.quad(base, 'sc-sill sc-lit', [0.72, wy - 1.0, 0.006], [1, 0, 0], [0, -1, 0], 0.98, 0.07);
      // trees + bush (always face the camera)
      kit.bill(base, [-Ww / 2 + 0.55, 0, 0.9], 'sc-tree', tree(), 'b');
      kit.bill(base, [Ww / 2 - 0.5, 0, 0.55], 'sc-bush', bush(), 'b');
      kit.bill(base, [-Ww / 2 + 1.25, 0, 1.9], 'sc-bush sc-bush--s', bush(), 'b');
      dyn = el('div', 'sc-grp', base);
      kid = kit.quad(base, 'sc-kid', [0, 0, 0], [1, 0, 0], [0, -1, 0], 0.5, 0.95);
      kid.style.fontSize = S + 'px';
      kidArt(kid);
      build();
    }
    function tree() {
      var t = el('div', 'sc-treeart');
      el('i', 'sc-treeart__trunk', t); el('i', 'sc-treeart__f sc-treeart__f--1', t); el('i', 'sc-treeart__f sc-treeart__f--2', t); el('i', 'sc-treeart__f sc-treeart__f--3', t);
      return t;
    }
    function bush() {
      var t = el('div', 'sc-bushart');
      el('i', 'sc-bushart__a', t); el('i', 'sc-bushart__b', t); el('i', 'sc-bushart__c', t);
      return t;
    }
    function kidArt(k) {
      ['sc-kid__f sc-kid__back', 'sc-kid__f sc-kid__front'].forEach(function (c) {
        var f = el('div', c, k);
        el('i', 'k-leg k-leg--l', f); el('i', 'k-leg k-leg--r', f); el('i', 'k-boot k-boot--l', f); el('i', 'k-boot k-boot--r', f);
        el('i', 'k-arm k-arm--l', f); el('i', 'k-arm k-arm--r', f); el('i', 'k-body', f); el('i', 'k-head', f); el('i', 'k-hat', f);
        if (/front/.test(c)) { el('i', 'k-eye k-eye--l', f); el('i', 'k-eye k-eye--r', f); el('i', 'k-smile', f); }
      });
    }

    var W8 = ext({ wall: 'height of the top', ground: 'foot to the wall', ladder: 'the ladder' }, cfg.words);
    function pill(p, cls, text, cap, anchor) { return kit.pill(dyn, p, cls, text, cap, anchor); }
    function letter(p, ch, anchor) { return kit.tag(dyn, p, 'sc-pt', ch, anchor); }

    function build() {
      var S = kit.S, h = st.h, d = st.d, L = st.L;
      dyn.textContent = ''; C.clearTags();
      var th = Math.max(5, 0.05 * S), rg = Math.max(4, 0.036 * S);
      if (st.tri) {
        var tq = kit.quad(dyn, 'sc-tri', [0, h, 0], [0, 0, 1], [0, -1, 0], d, h);
        tq.style.clipPath = 'polygon(0 0, 0 100%, 100% 100%)';
      }
      kit.quad(dyn, 'sc-ra', [0, 0.24, 0], [0, 0, 1], [0, -1, 0], 0.24, 0.24);
      // ladder
      var zOff = 0.03;
      kit.bar(dyn, 'sc-rail sc-lit', [-0.2, 0, d + zOff], [-0.2, h, zOff], th);
      kit.bar(dyn, 'sc-rail sc-lit', [0.2, 0, d + zOff], [0.2, h, zOff], th);
      var n = Math.max(4, Math.round(L / 0.3));
      for (var i = 1; i < n; i++) { var t = i / n; kit.bar(dyn, 'sc-rung sc-lit', [-0.2, h * t, (d + zOff) * (1 - t) + zOff * t], [0.2, h * t, (d + zOff) * (1 - t) + zOff * t], rg); }
      kit.bar(dyn, 'sc-pad', [-0.22, 0.012, d + zOff + 0.02], [-0.18, 0.012, d + zOff + 0.02], th * 1.5);
      kit.bar(dyn, 'sc-pad', [0.18, 0.012, d + zOff + 0.02], [0.22, 0.012, d + zOff + 0.02], th * 1.5);
      // dimension lines (offset to the side so nothing hides behind the ladder)
      var xl = -0.78, xr = 0.8;
      kit.bar(dyn, 'sc-dim sc-dim--wall', [xl, 0.01, 0.025], [xl, h, 0.025], 6);
      kit.bar(dyn, 'sc-cap sc-cap--wall', [xl - 0.1, 0.01, 0.025], [xl + 0.1, 0.01, 0.025], 3);
      kit.bar(dyn, 'sc-cap sc-cap--wall', [xl - 0.1, h, 0.025], [xl + 0.1, h, 0.025], 3);
      kit.bar(dyn, 'sc-dim sc-dim--ground', [xr, 0.012, 0.0], [xr, 0.012, d], 6);
      kit.bar(dyn, 'sc-cap sc-cap--ground', [xr - 0.1, 0.012, 0.0], [xr + 0.1, 0.012, 0.0], 3);
      kit.bar(dyn, 'sc-cap sc-cap--ground', [xr - 0.1, 0.012, d], [xr + 0.1, 0.012, d], 3);
      // labels (billboards)
      pill([xl, h / 2, 0.025], 'sc-pill--wall', nm.wall + ' = ' + fmt(h) + ' ' + unit, W8.wall, 'l');
      pill([xr, 0.012, d / 2], 'sc-pill--ground', nm.ground + ' = ' + fmt(d) + ' ' + unit, W8.ground, 'd');
      pill([0.2, h * 0.5, d * 0.5 + 0.03], 'sc-pill--lad', nm.ladder + ' = ' + fmt(L) + ' ' + unit, W8.ladder, 'r');
      if (lt) {
        letter([0, h, 0.03], lt.top, 'u'); letter([0, 0, d + 0.03], lt.foot, 'd'); letter([0, 0, 0], lt.corner, 'l');
      }
      placeKid(); refresh(); C.place();
    }

    function placeKid() {
      var h = st.h, d = st.d, L = st.L, S = kit.S, f = st.f * 0.78 + 0.03;
      var u = [0, h / L, -d / L], nrm = [0, d / L, h / L];
      var foot = [0, 0, d + 0.03], top = [0, h, 0.03];
      var feet = add(lerp3(foot, top, f), mul(nrm, 0.13));
      var tl = add(add(feet, mul(u, 0.95)), [-0.25, 0, 0]);
      kit.setQuad(kid, tl, [1, 0, 0], mul(u, -1));
      kid.style.width = (0.5 * S).toFixed(1) + 'px'; kid.style.height = (0.95 * S).toFixed(1) + 'px';
      if (trip) {
        var s = f * L - 0.03 * L;
        trip.textContent = st.mode === 'idle' && st.f === 0 ? 'Press Climb — watch the kid go up the ladder' : 'Climbed ' + fmt(Math.max(0, s), 2) + ' ' + unit + ' along the ladder · ' + fmt(Math.max(0, s * h / L), 2) + ' ' + unit + ' up the wall';
      }
    }

    function refresh() {
      var h = st.h, d = st.d, L = st.L;
      if (eqSym) {
        eqSym.textContent = '';
        [[nm.wall + '²', 'wall'], [' + ', ''], [nm.ground + '²', 'ground'], [' = ', ''], [nm.ladder + '²', 'lad']].forEach(function (x) { el('b', x[1] ? 'sc-eq__' + x[1] : '', eqSym, x[0]); });
        eqNum.textContent = '';
        [[fmt(h * h), 'wall'], [' + ', ''], [fmt(d * d), 'ground'], [' = ', ''], [fmt(L * L), 'lad']].forEach(function (x) { el('b', x[1] ? 'sc-eq__' + x[1] : '', eqNum, x[0]); });
      }
      var ang = Math.atan2(h, d) / DEG, safe = ang >= 70 && ang <= 80;
      if (gauge) {
        gaugePtr.style.left = (clamp(ang, 0, 90) / 90 * 100).toFixed(1) + '%';
        gauge.classList.toggle('is-safe', safe); gauge.classList.toggle('is-bad', !safe);
        gaugeTxt.textContent = fmt(ang, 0) + '° with the ground — ' + (safe ? 'safe ✔' : ang > 80 ? 'too steep: it could tip over backwards!' : 'too flat: the foot could slip!');
      }
      if (slider) slider.set(st.d, nm.ground + ' =');
    }

    // ---- climbing ----------------------------------------------------------
    function climb() {
      if (killClimb) { killClimb(); killClimb = null; }
      var up = st.mode !== 'top' && st.f < 0.999;
      var from = st.f, to = up ? 1 : 0, ms = Math.max(1200, Math.abs(to - from) * (up ? 5200 : 3200));
      st.mode = up ? 'up' : 'down'; kid.classList.add('is-climb'); kid.classList.remove('is-wave');
      climbB.textContent = '❚❚ Pause'; climbB.classList.add('is-on');
      killClimb = tween(ms, function (k) { var e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; st.f = from + (to - from) * (up ? k : e); placeKid(); }, function () {
        killClimb = null; kid.classList.remove('is-climb');
        if (up) { st.mode = 'top'; kid.classList.add('is-wave'); climbB.textContent = '↓ Climb down'; }
        else { st.mode = 'idle'; climbB.textContent = '▶ Climb'; }
        climbB.classList.remove('is-on'); placeKid();
      });
    }
    function pauseOrClimb() {
      if (killClimb) { killClimb(); killClimb = null; kid.classList.remove('is-climb'); climbB.textContent = st.f > 0.99 ? '↓ Climb down' : '▶ Continue'; climbB.classList.remove('is-on'); st.mode = st.f > 0.99 ? 'top' : 'idle'; return; }
      climb();
    }

    // ---- control panel ------------------------------------------------------
    var eq = el('div', 'anim-sc-eq', C.row1);
    eqSym = el('div', 'anim-sc-eq__s', eq); eqNum = el('div', 'anim-sc-eq__n', eq);
    slider = C.slider(C.row2, nm.ground + ' =', 0.1, 3, 0.05, st.d, function (v) { return fmt(v) + ' ' + unit + '  (slide the foot)'; }, function (v) { setD(v); build(); });
    climbB = C.btn(C.row3, '▶ Climb', pauseOrClimb, 'anim-sc-b--go'); C.row3.insertBefore(climbB, C.viewsEl);
    var triB = C.btn(C.row3, 'Triangle', function () { st.tri = !st.tri; triB.classList.toggle('is-on', st.tri); build(); }, 'anim-sc-b--toggle is-on');
    C.row3.insertBefore(triB, C.viewsEl);
    // safe-angle meter (top-left, under the X/Y read-out)
    gauge = el('div', 'anim-sc-gauge', C.row1);
    el('div', 'anim-sc-gauge__t', gauge, 'Ladder angle');
    var bar = el('div', 'anim-sc-gauge__bar', gauge); el('i', 'anim-sc-gauge__zone', bar); gaugePtr = el('i', 'anim-sc-gauge__ptr', bar);
    gaugeTxt = el('div', 'anim-sc-gauge__m', gauge);
    trip = el('div', 'anim-sc-trip', C.row3);

    function reset() { source(); if (killClimb) { killClimb(); killClimb = null; } st.f = 0; st.mode = 'idle'; if (climbB) { climbB.textContent = '▶ Climb'; climbB.classList.remove('is-on'); } slider.range(0.1, Math.max(0.5, st.L - 0.1)); layout(); }
    source(); slider.range(0.1, Math.max(0.5, st.L - 0.1)); layout();
    C.onHide = function () { if (killClimb) { killClimb(); killClimb = null; kid.classList.remove('is-climb'); } };
    return {
      C: C, el: C.root3d, initialView: [-14, -26],
      rebuild: function () { reset(); },
      onSourceChange: function () { reset(); },
      destroy: C.destroy
    };
  }

  // =========================================================================== pole
  function poleScene(cfg, ctx) {
    var eng = ctx.eng, C = chrome(ctx, cfg), base = C.base, kit;
    var unit = cfg.unit || 'm';
    var nm = ext({ pole: 'AB', ground: 'BG', cable: 'AG' }, cfg.names);
    var lt = ext({ top: 'A', base: 'B', peg: 'G' }, cfg.letters || {});
    var st = { h: num(cfg.h, 24), d: num(cfg.d, 14), tri: true, f: 0, mode: 'idle' };
    var dyn, bird, eqSym, eqNum, slider, flyB, trip, killFly = null;
    var dMax = st.d * 2.2;

    function layout() {
      var W = Math.max(280, eng.view.W), H = Math.max(220, eng.view.H), h = st.h;
      var span = Math.max(h * 1.0, dMax * 0.9);
      var S = Math.min(0.54 * H / h, 0.8 * W / (dMax + 6));
      kit = new Kit(S, C);
      base.textContent = '';
      base.style.transform = 'translate(' + (-(dMax * 0.26) * S).toFixed(0) + 'px,' + (h * S * 0.42 + 4).toFixed(0) + 'px)';
      var gw = dMax + 10, gd = Math.max(14, h * 0.8);
      kit.quad(base, 'sc-ground sc-lit', [-5, 0, -gd / 2], [1, 0, 0], [0, 0, 1], gw, gd);
      kit.quad(base, 'sc-path sc-path--x sc-lit', [-5, 0.004, -0.9], [1, 0, 0], [0, 0, 1], gw, 1.8);
      kit.bill(base, [-3.4, 0, -gd * 0.3], 'sc-tree', tree(), 'b');
      kit.bill(base, [dMax * 0.92, 0, -gd * 0.32], 'sc-tree', tree(), 'b');
      kit.bill(base, [dMax * 0.7, 0, gd * 0.3], 'sc-bush', bush(), 'b');
      dyn = el('div', 'sc-grp', base);
      bird = kit.bill(base, [0, 0, 0], 'sc-bird', birdArt(), 'c'); bird.parentNode.hidden = true;
      build();
    }
    function tree() { var t = el('div', 'sc-treeart'); el('i', 'sc-treeart__trunk', t); el('i', 'sc-treeart__f sc-treeart__f--1', t); el('i', 'sc-treeart__f sc-treeart__f--2', t); el('i', 'sc-treeart__f sc-treeart__f--3', t); t.style.fontSize = '1.8em'; return t; }
    function bush() { var t = el('div', 'sc-bushart'); el('i', 'sc-bushart__a', t); el('i', 'sc-bushart__b', t); el('i', 'sc-bushart__c', t); t.style.fontSize = '2.2em'; return t; }
    function birdArt() { var b = el('div', 'sc-birdart'); el('i', 'sc-birdart__body', b); el('i', 'sc-birdart__wing sc-birdart__wing--l', b); el('i', 'sc-birdart__wing sc-birdart__wing--r', b); el('i', 'sc-birdart__beak', b); el('i', 'sc-birdart__eye', b); b.style.fontSize = '2.4em'; return b; }

    function build() {
      var S = kit.S, h = st.h, d = st.d, L = Math.hypot(h, d);
      dyn.textContent = ''; C.clearTags();
      if (st.tri) { var tq = kit.quad(dyn, 'sc-tri', [0, h, 0], [1, 0, 0], [0, -1, 0], d, h); tq.style.clipPath = 'polygon(0 0, 0 100%, 100% 100%)'; }
      kit.quad(dyn, 'sc-ra', [0, Math.min(2, h * 0.1), 0], [1, 0, 0], [0, -1, 0], Math.min(2, h * 0.1), Math.min(2, h * 0.1));
      kit.bar(dyn, 'sc-pole', [0, 0, 0], [0, h, 0], Math.max(7, S * 0.5));
      kit.bar(dyn, 'sc-cable', [0, h, 0], [d, 0.05, 0], Math.max(3, S * 0.13));
      kit.bar(dyn, 'sc-pad', [d - 0.2, 0.1, 0], [d + 0.2, 0.1, 0], Math.max(8, S * 0.5));
      var zo = 1.6;
      kit.bar(dyn, 'sc-dim sc-dim--wall', [-zo, 0.01, 0], [-zo, h, 0], 6);
      kit.bar(dyn, 'sc-cap sc-cap--wall', [-zo - 0.5, 0.01, 0], [-zo + 0.5, 0.01, 0], 3);
      kit.bar(dyn, 'sc-cap sc-cap--wall', [-zo - 0.5, h, 0], [-zo + 0.5, h, 0], 3);
      kit.bar(dyn, 'sc-dim sc-dim--ground', [0, 0.012, zo], [d, 0.012, zo], 6);
      kit.bar(dyn, 'sc-cap sc-cap--ground', [0, 0.012, zo - 0.5], [0, 0.012, zo + 0.5], 3);
      kit.bar(dyn, 'sc-cap sc-cap--ground', [d, 0.012, zo - 0.5], [d, 0.012, zo + 0.5], 3);
      var W8 = ext({ pole: 'height of the pole', ground: 'pole to the peg', cable: 'the cable' }, cfg.words);
      kit.pill(dyn, [-zo, h / 2, 0], 'sc-pill--wall', nm.pole + ' = ' + fmt(h) + ' ' + unit, W8.pole, 'l');
      kit.pill(dyn, [d / 2, 0.012, zo], 'sc-pill--ground', nm.ground + ' = ' + fmt(d) + ' ' + unit, W8.ground, 'd');
      kit.pill(dyn, [d / 2, h / 2, 0], 'sc-pill--lad', nm.cable + ' = ' + fmt(L) + ' ' + unit, W8.cable, 'r');
      kit.tag(dyn, [0, h + 1.7, 0], 'sc-pt', lt.top); kit.tag(dyn, [-0.9, 1.5, 0.6], 'sc-pt', lt.base); kit.tag(dyn, [d + 0.5, 1.5, 0.6], 'sc-pt', lt.peg);
      var flag = el('div', 'sc-flagart'); el('i', 'sc-flagart__pole', flag); el('i', 'sc-flagart__cloth', flag); flag.style.fontSize = '1.2em';
      kit.bill(dyn, [0.9, h - 0.2, 0], 'sc-flag', flag, 'c');
      place(); refresh(); C.place();
    }
    function place() {
      var h = st.h, d = st.d, L = Math.hypot(h, d);
      var p = lerp3([d, 0.4, 0], [0, h + 0.2, 0], st.f);
      kit.moveBill(bird, p);
      if (trip) trip.textContent = st.f === 0 && st.mode === 'idle' ? 'Press Fly — the bird follows the cable' : 'The bird has flown ' + fmt(st.f * L) + ' ' + unit + ' along the cable';
    }
    function refresh() {
      var h = st.h, d = st.d, L = Math.hypot(h, d);
      eqSym.textContent = '';
      [[nm.pole + '²', 'wall'], [' + ', ''], [nm.ground + '²', 'ground'], [' = ', ''], [nm.cable + '²', 'lad']].forEach(function (x) { el('b', x[1] ? 'sc-eq__' + x[1] : '', eqSym, x[0]); });
      eqNum.textContent = '';
      [[fmt(h * h, 1), 'wall'], [' + ', ''], [fmt(d * d, 1), 'ground'], [' = ', ''], [fmt(L * L, 1), 'lad'], [' → ' + nm.cable + ' = ' + fmt(L, 1) + ' ' + unit, '']].forEach(function (x) { el('b', x[1] ? 'sc-eq__' + x[1] : '', eqNum, x[0]); });
      slider.set(st.d, nm.ground + ' =');
    }
    function fly() {
      if (killFly) { killFly(); killFly = null; bird.parentNode.hidden = false; flyB.textContent = '▶ Fly'; flyB.classList.remove('is-on'); return; }
      bird.parentNode.hidden = false; st.f = 0; st.mode = 'up'; bird.classList.add('is-fly'); flyB.textContent = '❚❚ Stop'; flyB.classList.add('is-on');
      killFly = tween(Math.max(2500, Math.hypot(st.h, st.d) * 150), function (k) { st.f = k; place(); }, function () {
        killFly = null; st.mode = 'idle'; bird.classList.remove('is-fly'); flyB.textContent = '▶ Fly again'; flyB.classList.remove('is-on'); place();
      });
    }

    var eq = el('div', 'anim-sc-eq', C.row1); eqSym = el('div', 'anim-sc-eq__s', eq); eqNum = el('div', 'anim-sc-eq__n', eq);
    trip = el('div', 'anim-sc-trip', C.row1);
    slider = C.slider(C.row2, nm.ground + ' =', 3, dMax, 0.5, st.d, function (v) { return fmt(v, 1) + ' ' + unit + '  (move the anchor)'; }, function (v) { st.d = v; build(); });
    flyB = C.btn(C.row3, '▶ Fly', fly, 'anim-sc-b--go'); C.row3.insertBefore(flyB, C.viewsEl);
    var triB = C.btn(C.row3, 'Triangle', function () { st.tri = !st.tri; triB.classList.toggle('is-on', st.tri); build(); }, 'anim-sc-b--toggle is-on');
    C.row3.insertBefore(triB, C.viewsEl);
    layout();
    C.onHide = function () { if (killFly) { killFly(); killFly = null; bird.classList.remove('is-fly'); flyB.textContent = '▶ Fly'; flyB.classList.remove('is-on'); } };
    return { C: C, el: C.root3d, initialView: [-10, -16], rebuild: function () { layout(); }, destroy: C.destroy };
  }

  // =========================================================================== tent
  function tentScene(cfg, ctx) {
    var eng = ctx.eng, C = chrome(ctx, cfg), base = C.base, kit;
    var unit = cfg.unit || 'm';
    var nm = ext({ half: 'UH', height: 'TH', slant: 'TU' }, cfg.names);
    var lt = ext({ left: 'U', right: 'V', top: 'T', mid: 'H' }, cfg.letters || {});
    var st = { half: num(cfg.half, 2.5), h: num(cfg.h, 6), tri: true };
    var dyn, eqSym, eqNum, slider;
    var len = num(cfg.length, 4.5);

    function layout() {
      var W = Math.max(280, eng.view.W), H = Math.max(220, eng.view.H);
      var S = Math.min(0.62 * H / 9, 0.7 * W / 12);
      kit = new Kit(S, C);
      base.textContent = '';
      base.style.transform = 'translateY(' + (4 * S * 0.5 + 6).toFixed(0) + 'px)';
      kit.quad(base, 'sc-ground sc-lit', [-7.5, 0, -6], [1, 0, 0], [0, 0, 1], 15, 12);
      var fire = el('div', 'sc-fireart'); el('i', 'sc-fireart__log', fire); el('i', 'sc-fireart__f sc-fireart__f--1', fire); el('i', 'sc-fireart__f sc-fireart__f--2', fire); el('i', 'sc-fireart__f sc-fireart__f--3', fire); fire.style.fontSize = '1.4em';
      kit.bill(base, [st.half + 2.8, 0, len / 2 + 1.5], 'sc-fire', fire, 'b');
      kit.bill(base, [-st.half - 3.4, 0, -1.2], 'sc-tree', tree(), 'b');
      kit.bill(base, [st.half + 4, 0, -2.6], 'sc-tree', tree(), 'b');
      dyn = el('div', 'sc-grp', base);
      build();
    }
    function tree() { var t = el('div', 'sc-treeart'); el('i', 'sc-treeart__trunk', t); el('i', 'sc-treeart__f sc-treeart__f--1', t); el('i', 'sc-treeart__f sc-treeart__f--2', t); el('i', 'sc-treeart__f sc-treeart__f--3', t); t.style.fontSize = '2.4em'; return t; }
    function build() {
      var S = kit.S, a = st.half, h = st.h, sl = Math.hypot(a, h), z = len / 2;
      dyn.textContent = ''; C.clearTags();
      // two canvas slopes + back triangle + front triangle
      var ul = norm([a, h, 0]), ur = norm([a, -h, 0]);
      kit.quad(dyn, 'sc-canvas sc-canvas--l sc-lit', [-a, 0, -z], ul, [0, 0, 1], sl, len);
      kit.quad(dyn, 'sc-canvas sc-canvas--r sc-lit', [0, h, -z], ur, [0, 0, 1], sl, len);
      var back = kit.quad(dyn, 'sc-gable sc-lit', [-a, h, -z], [1, 0, 0], [0, -1, 0], 2 * a, h); back.style.clipPath = 'polygon(50% 0, 0 100%, 100% 100%)';
      var front = kit.quad(dyn, 'sc-gable sc-gable--front', [-a, h, z], [1, 0, 0], [0, -1, 0], 2 * a, h); front.style.clipPath = 'polygon(50% 0, 0 100%, 100% 100%)';
      var door = kit.quad(dyn, 'sc-door', [-a, h, z + 0.012], [1, 0, 0], [0, -1, 0], 2 * a, h); door.style.clipPath = 'polygon(50% 26%, 30% 100%, 70% 100%)';
      kit.bar(dyn, 'sc-poleb', [0, 0, z], [0, h, z], Math.max(5, S * 0.12));
      kit.bar(dyn, 'sc-ridge', [0, h, -z], [0, h, z], Math.max(4, S * 0.1));
      [[-a, z], [a, z], [-a, -z], [a, -z]].forEach(function (q) { kit.bar(dyn, 'sc-peg', [q[0], 0.02, q[1]], [q[0] * 1.14, 0.02, q[1] + (q[1] > 0 ? 0.25 : -0.25)], Math.max(4, S * 0.1)); });
      if (st.tri) { var tq = kit.quad(dyn, 'sc-tri sc-tri--tent', [-a, h, z + 0.03], [1, 0, 0], [0, -1, 0], 2 * a, h); tq.style.clipPath = 'polygon(50% 0, 0 100%, 50% 100%)'; }
      var f = z + 0.06;
      kit.bar(dyn, 'sc-dim sc-dim--wall', [0, 0.02, f], [0, h, f], 6);
      kit.bar(dyn, 'sc-dim sc-dim--ground', [0, 0.02, f], [a, 0.02, f], 6);
      kit.bar(dyn, 'sc-dim sc-dim--lad', [a, 0.02, f], [0, h, f], 5);
      var W8 = ext({ height: 'height of the tent', half: 'half the width', slant: 'the slanting side' }, cfg.words);
      kit.pill(dyn, [0, h * 0.5, f], 'sc-pill--wall', nm.height + ' = ' + fmt(h) + ' ' + unit, W8.height, 'l');
      kit.pill(dyn, [a * 0.5, 0.02, f], 'sc-pill--ground', nm.half + ' = ' + fmt(a) + ' ' + unit, W8.half, 'd');
      kit.pill(dyn, [a / 2, h / 2, f], 'sc-pill--lad', nm.slant + ' = ' + fmt(sl) + ' ' + unit, W8.slant, 'r');
      kit.tag(dyn, [0, h + 0.55, f], 'sc-pt', lt.top); kit.tag(dyn, [-a - 0.4, 0.4, f + 0.2], 'sc-pt', lt.left); kit.tag(dyn, [a + 0.4, 0.4, f + 0.2], 'sc-pt', lt.right); kit.tag(dyn, [-0.4, 0.4, f + 0.3], 'sc-pt', lt.mid);
      refresh(); C.place();
    }
    function refresh() {
      var a = st.half, h = st.h, sl = Math.hypot(a, h);
      eqSym.textContent = '';
      [[nm.half + '²', 'ground'], [' + ', ''], [nm.height + '²', 'wall'], [' = ', ''], [nm.slant + '²', 'lad']].forEach(function (x) { el('b', x[1] ? 'sc-eq__' + x[1] : '', eqSym, x[0]); });
      eqNum.textContent = '';
      [[fmt(a * a), 'ground'], [' + ', ''], [fmt(h * h), 'wall'], [' = ', ''], [fmt(sl * sl), 'lad'], [' → ' + nm.slant + ' = ' + fmt(sl) + ' ' + unit, '']].forEach(function (x) { el('b', x[1] ? 'sc-eq__' + x[1] : '', eqNum, x[0]); });
      slider.set(st.h, nm.height + ' =');
    }
    var eq = el('div', 'anim-sc-eq', C.row1); eqSym = el('div', 'anim-sc-eq__s', eq); eqNum = el('div', 'anim-sc-eq__n', eq);
    slider = C.slider(C.row2, nm.height + ' =', 2, 9, 0.5, st.h, function (v) { return fmt(v, 1) + ' ' + unit + '  (raise the pole)'; }, function (v) { st.h = v; build(); });
    var triB = C.btn(C.row3, 'Triangle', function () { st.tri = !st.tri; triB.classList.toggle('is-on', st.tri); build(); }, 'anim-sc-b--toggle is-on');
    C.row3.insertBefore(triB, C.viewsEl);
    C.onNight = function (on) { /* the CSS lights the tent and the fire */ };
    layout();
    return { C: C, el: C.root3d, initialView: [-14, -28], rebuild: function () { layout(); }, destroy: C.destroy };
  }

  // ============================================================================ map
  function mapScene(cfg, ctx) {
    var eng = ctx.eng, C = chrome(ctx, cfg), base = C.base, kit;
    var unit = cfg.unit || 'km';
    var D = (eng.spec && eng.spec.derived) || {}, P = {}, names = [];
    Object.keys(D).forEach(function (k) {
      if (Array.isArray(D[k]) && D[k].length === 2 && isFinite(D[k][0]) && isFinite(D[k][1])) { var nme = k.replace(/^p_/, ''); P[nme] = D[k]; names.push(nme); }
    });
    var routes = cfg.routes || [], ties = cfg.ties || [], hide = cfg.hidePoints || [];
    var st = { ties: false, sailed: 0 };
    var dyn, boats = [], tieEls = [], killSail = null, sailB, tieB, trip;
    var minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    names.forEach(function (n) { minX = Math.min(minX, P[n][0]); maxX = Math.max(maxX, P[n][0]); minY = Math.min(minY, P[n][1]); maxY = Math.max(maxY, P[n][1]); });
    var padK = 0.28, spanX = (maxX - minX) || 1, spanY = (maxY - minY) || 1;
    var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    function M(n) { var p = P[n]; return [p[0] - cx, 0, -(p[1] - cy)]; }          // map (east, north) → model (x, 0, z)

    function niceStep(x) { var p = Math.pow(10, Math.floor(Math.log(x) / Math.LN10)), m = x / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
    function pn(q) { return String(q).replace(/^p_/, ''); }
    function roleOf(rt, ri) { return rt.role || (ri ? 'legB' : 'legA'); }
    function boatCls(role) { return role === 'legB' ? 'sc-pill--boatB' : role === 'hyp' ? 'sc-pill--boatH' : 'sc-pill--boatA'; }

    function layout() {
      var W = Math.max(280, eng.view.W), H = Math.max(220, eng.view.H);
      var wx = spanX * (1 + padK * 2), wz = spanY * (1 + padK * 2);
      var S = Math.min(0.94 * W / wx, 0.86 * H / (wz * 0.85));
      kit = new Kit(S, C); C.clearTags();
      base.textContent = '';
      base.style.transform = 'translateY(6px)';
      var step = niceStep(Math.max(spanX, spanY) / 5);
      var sea = kit.quad(base, 'sc-sea', [-wx / 2, 0, -wz / 2], [1, 0, 0], [0, 0, 1], wx, wz);
      sea.style.setProperty('--grid', (step * S).toFixed(1) + 'px');
      kit.tag(base, [-wx / 2 + step * 0.25, 0.01, wz / 2 - step * 0.25], 'sc-scale', '1 square = ' + fmt(step, 0) + ' ' + unit, 'r');
      // compass rose lying on the water
      var rose = kit.quad(base, 'sc-rose', [wx / 2 - spanX * 0.2, 0.01, -wz / 2 + spanY * 0.06], [1, 0, 0], [0, 0, 1], spanX * 0.16, spanX * 0.16);
      ['N', 'E', 'S', 'W'].forEach(function (c) { el('b', 'sc-rose__' + c, rose, c); });
      dyn = el('div', 'sc-grp', base);
      var rw = Math.max(0.012 * spanX, 6 / S);
      routes.forEach(function (rt, ri) {
        var role = roleOf(rt, ri), ids = (rt.pts || []).map(pn), pts = ids.map(M);
        for (var i = 0; i + 1 < pts.length; i++) {
          kit.ribbon(dyn, 'sc-route sc-route--' + role, pts[i], pts[i + 1], rw);
          var len = Math.hypot(P[ids[i + 1]][0] - P[ids[i]][0], P[ids[i + 1]][1] - P[ids[i]][1]);
          kit.pill(dyn, lerp3(pts[i], pts[i + 1], 0.5), boatCls(role), ids[i] + ids[i + 1] + ' = ' + fmt(len, 0) + ' ' + unit, null, 'u');
        }
      });
      tieEls = [];
      ties.forEach(function (tp, ti) {
        var n0 = pn(tp[0]), n1 = pn(tp[1]), a = M(n0), b = M(n1);
        var q = kit.ribbon(dyn, 'sc-tie', a, b, rw * 1.2); tieEls[ti] = q;
        var dd = Math.hypot(P[n0][0] - P[n1][0], P[n0][1] - P[n1][1]);
        var lb = kit.pill(dyn, lerp3(a, b, 0.5), 'sc-pill--ans', n0 + n1 + ' = ' + fmt(dd, 1) + ' ' + unit, null, 'd');
        lb.e.style.display = st.ties ? '' : 'none'; tieEls[ti]._lab = lb; q.style.display = st.ties ? '' : 'none';
      });
      var dr = 6 / S;                                           // a 6-pixel disc marks every port on the water
      names.forEach(function (n) {
        if (hide.indexOf(n) >= 0) return;
        var m = M(n);
        kit.quad(dyn, 'sc-dot', [m[0] - dr, 0.02, m[2] - dr], [1, 0, 0], [0, 0, 1], dr * 2, dr * 2);
        kit.tag(dyn, m, 'sc-pt sc-pt--port', n, 'u');
      });
      boats = routes.map(function (rt, ri) {
        var role = roleOf(rt, ri);
        var art = el('div', 'sc-boatart sc-boatart--' + role);
        el('i', 'sc-boatart__sail', art); el('i', 'sc-boatart__hull', art); el('i', 'sc-boatart__flag', art);
        var b = kit.bill(dyn, M(pn(rt.pts[0])), 'sc-boat', art, 'b');
        b.style.fontSize = '17px';
        b._tag = kit.tag(dyn, M(pn(rt.pts[0])), 'sc-pill sc-pill--cap ' + boatCls(role), rt.name || ('Boat ' + (ri + 1)), null, 'u');
        b._tag.e.classList.add('sc-tag--boat');
        return b;
      });
      moveBoats(st.sailed);
      if (trip) trip.textContent = st.sailed ? '' : 'Press Sail — the boats set off from the first port';
      C.place();
    }
    function routeLen(rt) { var L = 0, pts = rt.pts.map(function (q) { return String(q).replace(/^p_/, ''); }); for (var i = 0; i + 1 < pts.length; i++) L += Math.hypot(P[pts[i + 1]][0] - P[pts[i]][0], P[pts[i + 1]][1] - P[pts[i]][1]); return L; }
    function moveBoats(k) {
      var maxL = Math.max.apply(null, routes.map(routeLen).concat([1]));
      routes.forEach(function (rt, ri) {
        var pts = rt.pts.map(function (q) { return String(q).replace(/^p_/, ''); }), total = routeLen(rt), dist = Math.min(1, k * maxL / total) * total, acc = 0, p = M(pts[0]);
        for (var i = 0; i + 1 < pts.length; i++) {
          var seg = Math.hypot(P[pts[i + 1]][0] - P[pts[i]][0], P[pts[i + 1]][1] - P[pts[i]][1]);
          if (dist <= acc + seg + 1e-9) { p = lerp3(M(pts[i]), M(pts[i + 1]), seg ? (dist - acc) / seg : 0); break; }
          acc += seg; p = M(pts[i + 1]);
        }
        kit.moveBill(boats[ri], p);
        var c = kit.css(p), t = boats[ri]._tag; t.a.style.transform = 'translate3d(' + r2(c[0]) + 'px,' + r2(c[1]) + 'px,' + r2(c[2]) + 'px)';
      });
      C.place();
    }
    function sail() {
      if (killSail) { killSail(); killSail = null; sailB.textContent = '▶ Sail'; sailB.classList.remove('is-on'); return; }
      st.sailed = 0; sailB.textContent = '❚❚ Stop'; sailB.classList.add('is-on');
      var maxL = Math.max.apply(null, routes.map(routeLen).concat([1]));
      killSail = tween(Math.max(3500, maxL * 70), function (k) { st.sailed = k; moveBoats(k); if (trip) trip.textContent = 'Sailed ' + fmt(k * maxL, 0) + ' ' + unit; }, function () {
        killSail = null; sailB.textContent = '▶ Sail again'; sailB.classList.remove('is-on');
        if (!st.ties) toggleTies(true);
      });
    }
    function toggleTies(on) {
      st.ties = on == null ? !st.ties : on; tieB.classList.toggle('is-on', st.ties);
      tieEls.forEach(function (q) { q.style.display = st.ties ? '' : 'none'; if (q._lab) q._lab.e.style.display = st.ties ? '' : 'none'; });
      C.place();
    }
    trip = el('div', 'anim-sc-trip', C.row1);
    sailB = C.btn(C.row3, '▶ Sail', sail, 'anim-sc-b--go'); C.row3.insertBefore(sailB, C.viewsEl);
    tieB = C.btn(C.row3, 'Shortest distance', function () { toggleTies(); }, 'anim-sc-b--toggle'); C.row3.insertBefore(tieB, C.viewsEl);
    C.row2.hidden = true;
    layout();
    C.onHide = function () { if (killSail) { killSail(); killSail = null; sailB.textContent = '▶ Sail'; sailB.classList.remove('is-on'); } };
    return { C: C, el: C.root3d, initialView: cfg.view || [-58, 0], rebuild: function () { layout(); }, destroy: C.destroy };
  }

  // ======================================================================== carnot
  // A real 3-D Carnot engine for the Carnot specs ("scene3d": "carnot"). It FOLLOWS the spec's own parameters
  // (T1, T2, Vr and the cycle clock ph), so the flat drawing, the P–V graph and this model always agree.
  // Model units: x → along the cylinder (the piston moves along x), y → up, z → toward the viewer.
  //   • glass cylinder + fixed cap + piston/rod/handle · gas tinted by its temperature + moving molecules
  //   • hot block ABOVE and cold block BELOW: each slides in and touches the cylinder ONLY during its isothermal stroke
  //   • insulating jacket fades in during the two adiabatic strokes · heat-flow arrows · name tags (never overlapping)
  //   γ = 5/3 is used only to place the adiabats (Beyond the book — Physics F8).
  function carnotScene(cfg, ctx) {
    var eng = ctx.eng, C = chrome(ctx, cfg), base = C.base, kit;
    var GM = cfg.gamma ? num(cfg.gamma, 5 / 3) : 5 / 3, RAD = 1, XC = -1.8, XO = 1.4, XH = 2.6, XSH = 0.4;     // XSH: model centred on x = XSH
    var NAME = ['a → b  Isothermal expansion', 'b → c  Adiabatic expansion', 'c → d  Isothermal compression', 'd → a  Adiabatic compression'];
    var HEAT = ['Heat Q₁ flows IN · T stays T₁', 'Insulated: Q = 0 · gas cools', 'Heat Q₂ flows OUT · T stays T₂', 'Insulated: Q = 0 · gas warms'];
    var WORK = ['Gas expands and does work', 'Gas expands and does work', 'Piston compresses the gas', 'Piston compresses the gas'];
    var COLS = ['#ea580c', '#7c3aed', '#2563eb', '#db2777'];
    var NP = 34, parts = [], i;
    for (i = 0; i < NP; i++) parts.push({ x: Math.random(), y: Math.random() * 2 - 1, z: Math.random() * 2 - 1, vx: Math.random() * 2 - 1, vy: Math.random() * 2 - 1, vz: Math.random() * 2 - 1 });
    var narrow = false, G = {}, st = { ph: 0, T1: 600, T2: 300, Vr: 2.2, leg: 0, f: 0, xp: -1.3, hotC: 0, coldC: 0, jac: 1, T: 600, V: 1 };
    var tHot, tCold, tGas, tPis, tJac, tQ1, tQ2, slider, playB, strokeBs = [], badge, trip1, trip2, rafId = 0, last = 0, shown = false;

    C.sky.style.display = 'none';                                    // a lab model: no sun and clouds
    var nb = C.viewsEl.lastChild; if (nb && /^(Night|Day)$/.test(nb.textContent)) C.viewsEl.removeChild(nb);

    function P(id, d) { var v = eng.values ? Number(eng.values[id]) : NaN; return isFinite(v) ? v : d; }
    function m(x, y, z) { return [x - XSH, y, z]; }
    function mvTag(t, x, y, z) { var c = kit.css(m(x, y, z)); t.a.style.transform = 'translate3d(' + r2(c[0]) + 'px,' + r2(c[1]) + 'px,' + r2(c[2]) + 'px)'; }

    function readState() {
      var T1 = P('T1', 600), T2 = P('T2', 300), Vr = P('Vr', 2.2), ph = clamp(P('ph', st.ph), 0, 3.9999);
      if (T1 <= T2 + 20) T1 = T2 + 20;
      var kk = Math.pow(T1 / T2, 1 / (GM - 1)), V1 = 1, V2 = Vr, V3 = Vr * kk, V4 = kk;
      var leg = Math.min(3, Math.floor(ph)), f = ph - leg, V, T;
      if (leg === 0) { V = V1 + (V2 - V1) * f; T = T1; }
      else if (leg === 1) { V = V2 + (V3 - V2) * f; T = T1 * Math.pow(V2 / V, GM - 1); }
      else if (leg === 2) { V = V3 + (V4 - V3) * f; T = T2; }
      else { V = V4 + (V1 - V4) * f; T = T2 * Math.pow(V4 / V, GM - 1); }
      var ramp = clamp(Math.min(f, 1 - f) / 0.1, 0, 1);
      st.ph = ph; st.T1 = T1; st.T2 = T2; st.Vr = Vr; st.leg = leg; st.f = f; st.V = V; st.T = T;
      st.xp = -1.3 + 2.4 * (V - V1) / (V3 - V1);
      st.hotC = leg === 0 ? ramp : 0; st.coldC = leg === 2 ? ramp : 0; st.jac = 1 - Math.max(st.hotC, st.coldC);
      var Rg = 8.314, Q1 = Rg * T1 * Math.log(Vr), Q2 = Rg * T2 * Math.log(Vr), Vs = [V1, V2, V3, V4][leg];
      st.Qs = leg === 0 ? Rg * T * Math.log(V / Vs) : Q1;                       // heat taken in so far
      st.Qo = leg < 2 ? 0 : (leg === 2 ? -Rg * T * Math.log(V / Vs) : Q2);       // heat given out so far
      st.W = st.Qs - st.Qo - 1.5 * Rg * (T - T1);                                // net work so far
    }
    function gasCol(a) { var t = clamp((st.T - st.T2) / (st.T1 - st.T2), 0, 1); return 'hsla(' + Math.round(210 - 210 * t) + ',88%,52%,' + a + ')'; }

    // ---------------------------------------------------------------- build
    function disc(parent, x, r, bg, border, extra) {
      var q = kit.quad(parent, 'sc-cn-disc', m(x, r, -r), [0, 0, 1], [0, -1, 0], 2 * r, 2 * r);
      q.style.borderRadius = '50%'; if (bg) q.style.background = bg; if (border) q.style.border = border; if (extra) q.style.cssText += extra;
      return q;
    }
    function strips(parent, r, x0, wm, n, bg) {                       // the curved wall of a cylinder, as n flat strips
      for (var j = 0; j < n; j++) {
        var a0 = 2 * Math.PI * j / n, a1 = 2 * Math.PI * (j + 1) / n, c = [0, r * (Math.cos(a1) - Math.cos(a0)), r * (Math.sin(a1) - Math.sin(a0))];
        var q = kit.quad(parent, 'sc-cn-s', m(x0, r * Math.cos(a0), r * Math.sin(a0)), [1, 0, 0], c, wm, Math.hypot(c[1], c[2]));
        q.style.background = bg;
      }
    }
    function block(parent, x0, x1, y0, y1, z0, z1, varTop, varSide) {  // a box from 6 flat faces
      var W = x1 - x0, H = y1 - y0, D = z1 - z0, F = [
        [m(x0, y1, z0), [1, 0, 0], [0, 0, 1], W, D, varTop], [m(x0, y0, z0), [1, 0, 0], [0, 0, 1], W, D, varSide],
        [m(x0, y1, z1), [1, 0, 0], [0, -1, 0], W, H, varSide], [m(x0, y1, z0), [1, 0, 0], [0, -1, 0], W, H, varSide],
        [m(x0, y1, z0), [0, 0, 1], [0, -1, 0], D, H, varSide], [m(x1, y1, z0), [0, 0, 1], [0, -1, 0], D, H, varSide]];
      F.forEach(function (f) { var q = kit.quad(parent, 'sc-cn-f', f[0], f[1], f[2], f[3], f[4]); q.style.background = 'var(' + f[5] + ')'; q.style.border = '1px solid rgba(15,23,42,.35)'; });
    }
    function layout() {
      var W = Math.max(280, eng.view.W), H = Math.max(220, eng.view.H);
      narrow = W < 520;                                           // phone: smaller model, one-line badge, so nothing sits on the labels
      var S = Math.min(0.9 * W / 4.9, (narrow ? 0.6 : 0.7) * H / 4.2);
      kit = new Kit(S, C);
      base.textContent = ''; C.clearTags(); base.style.transform = 'translateY(' + (H * (narrow ? 0.13 : 0.06)).toFixed(0) + 'px)';
      var N = 24, y;
      // glass cylinder
      G.shell = el('div', 'sc-grp', base); strips(G.shell, RAD, XC, XO - XC, N, 'rgba(110,130,160,.17)');
      G.cap = el('div', 'sc-grp', base); disc(G.cap, XC, RAD, 'rgba(148,163,184,.93)', '2px solid #475569'); disc(G.cap, XC - 0.1, RAD, 'rgba(100,116,139,.95)', '2px solid #334155');
      G.endRing = el('div', 'sc-grp', base); disc(G.endRing, XO, RAD, 'transparent', '2.5px solid rgba(51,65,85,.9)');
      // gas volume (a tinted cylinder that stretches with the piston)
      G.gas = el('div', 'sc-grp', base); strips(G.gas, 0.94 * RAD, XSH, 1 / S, N, 'var(--gas)');      // built at x = XSH so that m() puts it at 0 (the group is scaled in x)
      // insulating jacket (stripes = insulation)
      G.jac = el('div', 'sc-grp', base); strips(G.jac, 1.13 * RAD, XC - 0.12, XO - XC + 0.24, N, 'repeating-linear-gradient(90deg, rgba(71,85,105,.5) 0 9px, rgba(203,213,225,.5) 9px 14px)');
      disc(G.jac, XC - 0.12, 1.13 * RAD, 'transparent', '3px solid rgba(30,41,59,.85)'); disc(G.jac, XO + 0.12, 1.13 * RAD, 'transparent', '3px solid rgba(30,41,59,.85)');
      G.jacK = [].slice.call(G.jac.children);
      // reservoirs (blocks)
      G.hot = el('div', 'sc-grp', base); block(G.hot, -1.7, 1.3, RAD + 0.03, RAD + 0.43, -0.95, 0.95, '--hotT', '--hotS');
      G.cold = el('div', 'sc-grp', base); block(G.cold, -1.7, 1.3, -(RAD + 0.43), -(RAD + 0.03), -0.95, 0.95, '--coldT', '--coldS');
      // piston, rod, handle
      G.pis = el('div', 'sc-grp', base);
      disc(G.pis, 0, 0.96 * RAD, '#7c3aed', '2px solid #4c1d95'); disc(G.pis, 0.16, 0.96 * RAD, '#8b5cf6', '2px solid #4c1d95');
      strips(G.pis, 0.96 * RAD, 0, 0.16, 18, '#6d28d9');
      G.rod = el('div', 'sc-grp', base);
      var th = Math.max(6, 0.17 * S), q1 = kit.quad(G.rod, 'sc-cn-rod', m(XSH, th / 2 / S, 0), [1, 0, 0], [0, -1, 0], 1 / S, th / S), q2 = kit.quad(G.rod, 'sc-cn-rod', m(XSH, 0, -th / 2 / S), [1, 0, 0], [0, 0, 1], 1 / S, th / S);
      q1.style.background = q2.style.background = '#5b21b6';
      G.handle = el('div', 'sc-grp', base); disc(G.handle, XH, 0.46, '#8b5cf6', '3px solid #4c1d95'); disc(G.handle, XH + 0.1, 0.46, '#7c3aed', '3px solid #4c1d95');
      // molecules
      G.mol = el('div', 'sc-grp', base);
      parts.forEach(function (p) {
        var d = el('i', 'sc-cn-m'); d.style.cssText = 'display:block;width:8px;height:8px;border-radius:50%;background:var(--mol);box-shadow:0 0 0 1.5px rgba(255,255,255,.9)';
        p.e = kit.bill(G.mol, m(0, 0, 0), '', d, 'c');
      });
      // heat arrows (always upright)
      G.aH = []; G.aC = [];
      [-1, -0.1, 0.8].forEach(function (x) {
        var a = kit.bill(base, m(x, 0.55, 0), '', '⬇', 'c'), b = kit.bill(base, m(x, -0.55, 0), '', '⬇', 'c');
        a.style.cssText += ';font-size:30px;line-height:1;color:#ea580c;text-shadow:0 0 4px #fff,0 0 4px #fff,0 0 8px #fff';
        b.style.cssText += ';font-size:30px;line-height:1;color:#2563eb;text-shadow:0 0 4px #fff,0 0 4px #fff,0 0 8px #fff';
        G.aH.push(a.parentNode); G.aC.push(b.parentNode);
      });
      // name tags (flat layer; they are pinned to 3-D points and kept from overlapping)
      function tag(text, bg, up) { var t = kit.pill(base, m(0, 0, 0), '', text, null, up); t.e.style.background = bg; return t; }
      tHot = tag('', '#c2410c', 'u'); tCold = tag('', '#1d4ed8', 'd'); tGas = tag('Gas', '#0369a1', null); tPis = tag('Piston + rod', '#6d28d9', 'd');
      tJac = tag('Insulating jacket', '#334155', 'u'); tQ1 = tag('Q₁ in', '#c2410c', 'r'); tQ2 = tag('Q₂ out', '#1d4ed8', 'r');
      update();
    }

    // ---------------------------------------------------------------- per-frame update
    function px(v) { return (v * kit.S).toFixed(1) + 'px'; }
    function update() {
      if (!kit) return;
      readState();
      var S = kit.S, xp = st.xp, gap = 0.6;
      var hy = (1 - st.hotC) * gap, cy = (1 - st.coldC) * gap;
      G.gas.style.transform = 'translate3d(' + px(XC + 0.02 - XSH) + ',0,0) scale3d(' + ((xp - 0.04 - (XC + 0.02)) * S).toFixed(2) + ',1,1)';
      G.gas.style.setProperty('--gas', gasCol(0.2)); G.mol.style.setProperty('--mol', gasCol(1));
      G.pis.style.transform = 'translate3d(' + px(xp - XSH) + ',0,0)';
      G.rod.style.transform = 'translate3d(' + px(xp + 0.16 - XSH) + ',0,0) scale3d(' + Math.max(1, (XH - xp - 0.16) * S).toFixed(2) + ',1,1)';
      G.hot.style.transform = 'translate3d(0,' + px(-hy) + ',0)'; G.cold.style.transform = 'translate3d(0,' + px(cy) + ',0)';
      var hOn = st.hotC > 0.02, cOn = st.coldC > 0.02;
      // translucent faces (colour alpha, not group opacity — that would flatten the 3-D block) so the top view can see through
      G.hot.style.setProperty('--hotT', hOn ? 'rgba(251,146,60,.78)' : 'rgba(254,215,170,.78)'); G.hot.style.setProperty('--hotS', hOn ? 'rgba(234,88,12,.88)' : 'rgba(253,186,116,.88)');
      G.cold.style.setProperty('--coldT', cOn ? 'rgba(96,165,250,.78)' : 'rgba(191,219,254,.78)'); G.cold.style.setProperty('--coldS', cOn ? 'rgba(37,99,235,.88)' : 'rgba(147,197,253,.88)');
      G.jacK.forEach(function (k) { k.style.opacity = st.jac.toFixed(2); }); G.jac.style.display = st.jac > 0.03 ? '' : 'none';   // fade the strips, never the 3-D group (opacity would flatten it)
      G.aH.forEach(function (a) { a.style.display = st.hotC > 0.9 ? '' : 'none'; }); G.aC.forEach(function (a) { a.style.display = st.coldC > 0.9 ? '' : 'none'; });
      // tags
      tHot.e.textContent = 'Hot reservoir  T₁ = ' + Math.round(st.T1) + ' K'; tCold.e.textContent = 'Cold reservoir  T₂ = ' + Math.round(st.T2) + ' K';
      mvTag(tHot, -0.2, RAD + 0.43 + hy, 0); mvTag(tCold, -0.2, -(RAD + 0.43) - cy, 0); mvTag(tGas, (XC + xp) / 2, 0, 0); mvTag(tPis, XH, -0.46, 0);
      mvTag(tJac, 0.9, 1.13 * RAD, 0); mvTag(tQ1, 1.3, RAD + 0.23 + hy, 0); mvTag(tQ2, 1.3, -(RAD + 0.23) - cy, 0);
      tJac.e.style.display = st.jac > 0.6 ? '' : 'none'; tQ1.e.style.display = st.hotC > 0.9 ? '' : 'none'; tQ2.e.style.display = st.coldC > 0.9 ? '' : 'none';
      // read-outs and buttons
      var L = st.leg;
      badge.firstChild.textContent = NAME[L]; badge.firstChild.style.color = COLS[L]; badge.lastChild.textContent = HEAT[L] + ' · ' + WORK[L]; badge.lastChild.style.display = narrow ? 'none' : '';
      trip1.textContent = 'T = ' + Math.round(st.T) + ' K   V = ' + fmt(st.V, 2) + ' V₁';
      trip2.textContent = 'Heat in ' + Math.round(st.Qs) + ' J   Heat out ' + Math.round(st.Qo) + ' J   Work ' + Math.round(st.W) + ' J';
      if (slider && document.activeElement !== slider.input) slider.set(st.ph);
      strokeBs.forEach(function (b, k) { b.classList.toggle('is-on', k === L); });
      if (playB) { var run = eng.clockRunning && eng.clockRunning('ph'); playB.textContent = run ? '❚❚ Pause' : '▶ Play'; playB.classList.toggle('is-on', !!run); }
      C.place();
    }
    // molecules move on their own (speed follows the temperature)
    function tick(ts) {
      if (!shown) return;
      var dt = Math.min(0.05, ((ts - last) / 1000) || 0); last = ts;
      var sp = (0.35 + 0.6 * Math.sqrt(st.T / st.T2)) * 0.9, xl = XC + 0.12, xr = st.xp - 0.12;
      parts.forEach(function (p) {
        p.x += p.vx * dt * sp; p.y += p.vy * dt * sp; p.z += p.vz * dt * sp;
        if (p.y * p.y + p.z * p.z > 1) { var n = Math.hypot(p.y, p.z), ny = p.y / n, nz = p.z / n, d = p.vy * ny + p.vz * nz; p.vy -= 2 * d * ny; p.vz -= 2 * d * nz; p.y = ny * 0.98; p.z = nz * 0.98; }
        if (p.x < 0) { p.x = 0; p.vx = Math.abs(p.vx); } if (p.x > 1) { p.x = 1; p.vx = -Math.abs(p.vx); }
        kit.moveBill(p.e, m(xl + p.x * (xr - xl), p.y * 0.8 * RAD, p.z * 0.8 * RAD));
      });
      rafId = root.requestAnimationFrame(tick);
    }

    // ---------------------------------------------------------------- controls
    badge = el('div', 'anim-sc-badge', C.top); badge.style.cssText = 'background:rgba(255,255,255,.94);border-radius:12px;padding:5px 9px;max-width:min(80%,300px);box-shadow:0 2px 10px rgba(15,23,42,.25);font:700 11px/1.25 var(--font-body);color:#334155';
    el('div', '', badge).style.cssText = 'font-weight:800;font-size:12px'; el('div', '', badge);
    trip1 = el('div', 'anim-sc-trip', C.row1); trip2 = el('div', 'anim-sc-trip', C.row1);
    slider = C.slider(C.row2, 'Cycle', 0, 3.99, 0.01, 0, function (v) { return v.toFixed(2); }, function (v) { if (!(eng.setParam && eng.setParam('ph', v, 'user'))) { st.ph = v; } update(); });
    ['a→b', 'b→c', 'c→d', 'd→a'].forEach(function (t, k) {
      var b = C.btn(C.row3, t, function () { if (eng.setParam) eng.setParam('ph', k + 0.02, 'user'); update(); }, 'anim-sc-b--toggle');
      b.style.color = COLS[k]; C.row3.insertBefore(b, C.viewsEl); strokeBs.push(b);
    });
    playB = C.btn(C.row3, '▶ Play', function () { if (eng.toggleClock) eng.toggleClock('ph'); update(); }, 'anim-sc-b--go'); C.row3.insertBefore(playB, C.viewsEl);

    var baseShow = C.show;
    C.show = function (on) { shown = !!on; baseShow(on); if (on) { update(); last = 0; root.cancelAnimationFrame(rafId); rafId = root.requestAnimationFrame(tick); } else root.cancelAnimationFrame(rafId); };
    var basePlace = C.place;
    C.place = function () { basePlace(); declutter(); };
    // keep the name tags from sitting on top of each other (push the lower one down)
    function declutter() {
      if (C.root3d.hidden) return;
      var vis = C.tags.filter(function (t) { return t.e.style.display !== 'none'; }), br = C.box.getBoundingClientRect(), rs = vis.map(function (t) { var r = t.e.getBoundingClientRect(); return { t: t, l: r.left - br.left, tp: r.top - br.top, w: r.width, h: r.height, dy: 0 }; });
      rs.sort(function (a, b) { return a.tp - b.tp; });
      for (var i = 1; i < rs.length; i++) for (var j = 0; j < i; j++) {
        var a = rs[j], b = rs[i];
        if (a.l < b.l + b.w + 2 && b.l < a.l + a.w + 2 && a.tp + a.dy < b.tp + b.dy + b.h && b.tp + b.dy < a.tp + a.dy + a.h) b.dy += (a.tp + a.dy + a.h + 3) - (b.tp + b.dy);
      }
      rs.forEach(function (r) { if (r.dy) { var y = parseFloat(r.t.e.style.getPropertyValue('--Y')) || 0; r.t.e.style.setProperty('--Y', (y + r.dy).toFixed(1) + 'px'); } });
    }
    C.onHide = function () { root.cancelAnimationFrame(rafId); };
    var baseDestroy = C.destroy; C.destroy = function () { root.cancelAnimationFrame(rafId); baseDestroy(); };
    layout();
    return { C: C, el: C.root3d, initialView: cfg.view || [-20, -32], rebuild: function () { layout(); }, onSourceChange: update, destroy: C.destroy };
  }

  // ================================================================ canvas 3-D
  // A small software 3-D renderer on a 2-D canvas (no WebGL, no libraries): perspective camera, shaded faces drawn far-to-near,
  // soft ground shadows, arrows, and name tags that are kept apart and inside the picture.
  // Model axes are the same as the CSS-3D scenes: x → right, y → up, z → toward the viewer.
  var S3L = norm([-0.45, 0.82, 0.38]);
  function s3rgb(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  function s3col(c, k, a) {
    var v = s3rgb(c), i;
    for (i = 0; i < 3; i++) v[i] = Math.round(k <= 1 ? v[i] * k : v[i] + (255 - v[i]) * Math.min(1, k - 1));
    return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + (a == null ? 1 : a) + ')';
  }
  function s3len(a) { return Math.hypot(a[0], a[1], a[2]); }

  function S3(cv) { this.cv = cv; this.g = cv.getContext('2d'); this.items = []; this.tags = []; this.blocks = []; this.night = false; this.font = 'system-ui, sans-serif'; }
  S3.prototype.rot = function (p) {
    var c = this.cam, x = p[0], y = -p[1], z = p[2];
    var x1 = x * c.cy + z * c.sy, z1 = -x * c.sy + z * c.cy;
    return [x1, y * c.cx - z1 * c.sx, y * c.sx + z1 * c.cx];
  };
  S3.prototype.proj = function (p) {
    var c = this.cam, v = this.rot(sub(p, c.target)), k = c.D / Math.max(c.D * 0.15, c.D - v[2]);
    return { x: c.ox + v[0] * k * c.S, y: c.oy + v[1] * k * c.S, z: v[2], k: k };
  };
  /** frame(o): o = { W, H, rx, ry, zoom, box:[min,max], init:[rx,ry], pad:{l,r,t,b}, follow:{at,mag} } */
  S3.prototype.frame = function (o) {
    var lo = o.box[0], hi = o.box[1], mid = mul(add(lo, hi), 0.5), rad = s3len(sub(hi, lo)) / 2 || 1, self = this;
    var pad = ext({ l: 8, r: 46, t: 30, b: 10 }, o.pad);
    var aw = Math.max(60, o.W - pad.l - pad.r), ah = Math.max(60, o.H - pad.t - pad.b);
    function fit(rx, ry) {
      self.cam = { cx: Math.cos(rx * DEG), sx: Math.sin(rx * DEG), cy: Math.cos(ry * DEG), sy: Math.sin(ry * DEG), D: rad * 4, S: 1, ox: 0, oy: 0, target: mid };
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, i;
      for (i = 0; i < 8; i++) {
        var q = self.proj([i & 1 ? hi[0] : lo[0], i & 2 ? hi[1] : lo[1], i & 4 ? hi[2] : lo[2]]);
        x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y);
      }
      return { S: Math.min(aw / (x1 - x0 || 1), ah / (y1 - y0 || 1)), mx: (x0 + x1) / 2, my: (y0 + y1) / 2 };
    }
    var first = fit(o.init[0], o.init[1]), now = fit(o.rx, o.ry);       // (the second call leaves this.cam at the current angles)
    var S = Math.min(now.S, first.S * 1.25) * (o.zoom || 1);
    this.cam.S = S; this.cam.ox = pad.l + aw / 2 - now.mx * S; this.cam.oy = pad.t + ah / 2 - now.my * S;
    if (o.follow) { this.cam.target = o.follow.at; this.cam.S = first.S * o.follow.mag * (o.zoom || 1); this.cam.ox = o.W / 2; this.cam.oy = o.H * 0.56; }
    this.W = o.W; this.H = o.H; this.items = []; this.tags = []; this.blocks = []; this.panels = []; this.narrow = o.W < 520;
  };
  S3.prototype.push = function (it) { it.n = this.items.length; this.items.push(it); return it; };
  /** a flat polygon. o: layer (0 ground, 2 default, 3 objects, 4 on top), a (alpha), flat (no shading), edge (colour), ew, bias, cull (outward normal) */
  S3.prototype.face = function (pts, col, o) {
    o = o || {};
    var P = [], z = 0, i;
    for (i = 0; i < pts.length; i++) { P.push(this.proj(pts[i])); z += P[i].z; }
    z /= pts.length;
    var k = 1;
    if (o.cull) { var nv = this.rot(o.cull); var cp = this.rot(sub(pts[0], this.cam.target)); if (dot(nv, sub([0, 0, this.cam.D], cp)) <= 0) return null; }
    if (!o.flat) {
      var n = o.cull || norm(cross(sub(pts[1], pts[0]), sub(pts[2] || pts[1], pts[0]))), v = this.rot(n);
      if (!o.cull && v[2] < 0) { n = mul(n, -1); v = mul(v, -1); }
      k = 0.56 + 0.40 * Math.max(0, dot(n, S3L)) + 0.14 * Math.max(0, v[2]);
    }
    if (this.night && !o.glow) k *= 0.62;
    return this.push({ t: 'f', P: P, z: z + (o.bias || 0), layer: o.layer == null ? 2 : o.layer, fill: s3col(col, k, o.a), edge: o.edge, ew: o.ew, a: o.a });
  };
  /** a line (polyline). width in px. o: dash, layer, a, bias, cap */
  S3.prototype.line = function (pts, col, w, o) {
    o = o || {};
    var P = [], i, z = 0;
    for (i = 0; i < pts.length; i++) { P.push(this.proj(pts[i])); z += P[i].z; }
    return this.push({ t: 'l', P: P, z: z / pts.length + (o.bias || 0), layer: o.layer == null ? 2 : o.layer, col: s3col(col, this.night && !o.glow ? 0.85 : 1, o.a), w: w, dash: o.dash, cap: o.cap });
  };
  /** a long path cut into pieces so that each piece can be sorted by depth on its own */
  S3.prototype.path = function (pts, col, w, o) { for (var i = 1; i < pts.length; i++) this.line([pts[i - 1], pts[i]], col, w, o); };
  S3.prototype.arrow = function (a, b, col, w, o) {
    o = o || {};
    var A = this.proj(a), B = this.proj(b);
    if (Math.hypot(B.x - A.x, B.y - A.y) < 2) return null;
    return this.push({ t: 'a', A: A, B: B, z: (A.z + B.z) / 2 + (o.bias || 0), layer: o.layer == null ? 4 : o.layer, col: s3col(col, 1, o.a), w: w, dash: o.dash });
  };
  S3.prototype.ball = function (c, r, col, o) {
    o = o || {};
    var q = this.proj(c);
    return this.push({ t: 'b', q: q, r: Math.max(1, r * q.k * this.cam.S), z: q.z + (o.bias == null ? r * 0.6 : o.bias), layer: o.layer == null ? 3 : o.layer, col: col, a: o.a, glow: o.glow });
  };
  S3.prototype.halo = function (c, r, col, a) {
    var q = this.proj(c);
    return this.push({ t: 'h', q: q, r: Math.max(2, r * q.k * this.cam.S), z: q.z + 1e3, layer: 4, col: col, a: a });
  };
  /** a block with corner o and three edge vectors u, v, w (right-handed) */
  S3.prototype.solid = function (o0, u, v, w, col, opt) {
    var c = function (i, j, k) { return add(add(add(o0, mul(u, i)), mul(v, j)), mul(w, k)); };
    var nu = norm(u), nv = norm(v), nw = norm(w), self = this;
    [[[c(0, 0, 0), c(0, 1, 0), c(0, 1, 1), c(0, 0, 1)], mul(nu, -1)], [[c(1, 0, 0), c(1, 1, 0), c(1, 1, 1), c(1, 0, 1)], nu],
     [[c(0, 0, 0), c(1, 0, 0), c(1, 0, 1), c(0, 0, 1)], mul(nv, -1)], [[c(0, 1, 0), c(1, 1, 0), c(1, 1, 1), c(0, 1, 1)], nv],
     [[c(0, 0, 0), c(1, 0, 0), c(1, 1, 0), c(0, 1, 0)], mul(nw, -1)], [[c(0, 0, 1), c(1, 0, 1), c(1, 1, 1), c(0, 1, 1)], nw]].forEach(function (f) {
      self.face(f[0], col, ext({ cull: f[1], edge: 'rgba(15,23,42,.38)', ew: 1 }, opt));
    });
  };
  S3.prototype.boxAt = function (x0, y0, z0, x1, y1, z1, col, o) { this.solid([x0, y0, z0], [x1 - x0, 0, 0], [0, y1 - y0, 0], [0, 0, z1 - z0], col, o); };
  /** a cylinder (or drum) from point c along the vector ax, radius r */
  S3.prototype.drum = function (c, ax, r, col, o) {
    o = o || {};
    var n = o.n || 16, a = norm(ax), ref = Math.abs(a[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], p = norm(cross(a, ref)), q = cross(a, p), c2 = add(c, ax), r2b = o.r2 == null ? r : o.r2, i;
    var A = [], B = [];
    for (i = 0; i < n; i++) { var t = 2 * Math.PI * i / n, d = add(mul(p, Math.cos(t)), mul(q, Math.sin(t))); A.push(add(c, mul(d, r))); B.push(add(c2, mul(d, r2b))); }
    for (i = 0; i < n; i++) {
      var j = (i + 1) % n, tm = 2 * Math.PI * (i + 0.5) / n, nm = add(mul(p, Math.cos(tm)), mul(q, Math.sin(tm)));
      this.face([A[i], A[j], B[j], B[i]], col, ext({ cull: o.open ? null : nm }, o));
    }
    if (!o.open) { this.face(A, o.cap || col, ext(o, { cull: mul(a, -1), edge: 'rgba(15,23,42,.4)', ew: 1 })); this.face(B, o.cap || col, ext(o, { cull: a, edge: 'rgba(15,23,42,.4)', ew: 1 })); }
  };
  /** ground plane with a grid */
  S3.prototype.ground = function (x0, x1, z0, z1, col, step, y) {
    y = y || 0;
    this.face([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], col, { layer: 0, flat: true, a: this.night ? 0.55 : 1 });
    var gc = this.night ? '#93c5fd' : '#3f6212', v;
    for (v = Math.ceil(x0 / step) * step; v <= x1 + 1e-6; v += step) this.line([[v, y, z0], [v, y, z1]], gc, 1, { layer: 0, a: 0.2 });
    for (v = Math.ceil(z0 / step) * step; v <= z1 + 1e-6; v += step) this.line([[x0, y, v], [x1, y, v]], gc, 1, { layer: 0, a: 0.2 });
  };
  S3.prototype.shadow = function (c, rx, rz, y) {
    var pts = [], i;
    for (i = 0; i < 18; i++) { var t = 2 * Math.PI * i / 18; pts.push([c[0] + rx * Math.cos(t), (y || 0) + 0.005, c[2] + rz * Math.sin(t)]); }
    this.face(pts, '#0f172a', { layer: 1, flat: true, a: 0.2 });
  };
  /** a name tag pinned to a 3-D point. o: bg, fg, pri (higher = placed first), dx, dy (px), small */
  S3.prototype.tag = function (p, text, o) { if (text) this.tags.push({ q: this.proj(p), text: text, o: o || {} }); };
  /** a read-out card with energy-style bars, drawn at the top-left of the picture */
  S3.prototype.bars = function (title, rows, pos) { this.panels.push({ title: title, rows: rows, pos: pos }); };

  S3.prototype.sky = function () {
    var g = this.g, gr = g.createLinearGradient(0, 0, 0, this.H);
    if (this.night) { gr.addColorStop(0, '#0b1230'); gr.addColorStop(1, '#27365f'); } else { gr.addColorStop(0, '#bfe0fb'); gr.addColorStop(0.7, '#e9f5ff'); gr.addColorStop(1, '#f6fbf4'); }
    g.fillStyle = gr; g.fillRect(0, 0, this.W, this.H);
    if (this.night) { g.fillStyle = 'rgba(255,255,255,.8)'; for (var i = 0; i < 46; i++) { var x = (i * 137.5) % this.W, y = (i * 59.7) % (this.H * 0.75); g.fillRect(x, y, i % 5 ? 1.2 : 2, i % 5 ? 1.2 : 2); } }
  };
  S3.prototype.draw = function () {
    var g = this.g;
    this.sky();
    this.items.sort(function (a, b) { return a.layer - b.layer || (a.layer < 2 ? a.n - b.n : a.z - b.z) || a.n - b.n; });
    g.lineJoin = 'round';
    this.items.forEach(function (it) {
      var i;
      g.setLineDash(it.dash || []);
      if (it.t === 'f') {
        g.beginPath(); g.moveTo(it.P[0].x, it.P[0].y); for (i = 1; i < it.P.length; i++) g.lineTo(it.P[i].x, it.P[i].y); g.closePath();
        g.fillStyle = it.fill; g.fill();
        if (it.edge) { g.strokeStyle = it.edge; g.lineWidth = it.ew || 1; g.stroke(); }
        else if (it.a == null || it.a >= 1) { g.strokeStyle = it.fill; g.lineWidth = 0.8; g.stroke(); }
      } else if (it.t === 'l') {
        g.beginPath(); g.moveTo(it.P[0].x, it.P[0].y); for (i = 1; i < it.P.length; i++) g.lineTo(it.P[i].x, it.P[i].y);
        g.strokeStyle = it.col; g.lineWidth = it.w; g.lineCap = it.cap || 'round'; g.stroke();
      } else if (it.t === 'a') {
        var dx = it.B.x - it.A.x, dy = it.B.y - it.A.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, h = Math.min(L * 0.6, 7 + it.w * 2.1), s = h * 0.46;
        var bx = it.B.x - ux * h, by = it.B.y - uy * h;
        [[it.w + 3, 'rgba(255,255,255,.85)'], [it.w, it.col]].forEach(function (pass, n) {
          g.strokeStyle = pass[1]; g.lineWidth = pass[0]; g.lineCap = 'round';
          g.beginPath(); g.moveTo(it.A.x, it.A.y); g.lineTo(bx + ux, by + uy); g.stroke();
          g.setLineDash([]);
          g.beginPath(); g.moveTo(it.B.x, it.B.y); g.lineTo(bx - uy * s, by + ux * s); g.lineTo(bx + uy * s, by - ux * s); g.closePath();
          if (n === 0) { g.lineWidth = 3; g.stroke(); } else { g.fillStyle = it.col; g.fill(); }
          g.setLineDash(it.dash || []);
        });
      } else if (it.t === 'b') {
        var q = it.q, rg = g.createRadialGradient(q.x - it.r * 0.35, q.y - it.r * 0.4, it.r * 0.1, q.x, q.y, it.r);
        rg.addColorStop(0, s3col(it.col, 1.55, it.a)); rg.addColorStop(0.6, s3col(it.col, 1, it.a)); rg.addColorStop(1, s3col(it.col, 0.55, it.a));
        g.fillStyle = rg; g.beginPath(); g.arc(q.x, q.y, it.r, 0, 2 * Math.PI); g.fill();
      } else if (it.t === 'h') {
        var hg = g.createRadialGradient(it.q.x, it.q.y, 0, it.q.x, it.q.y, it.r);
        hg.addColorStop(0, s3col(it.col, 1, it.a)); hg.addColorStop(1, s3col(it.col, 1, 0));
        g.fillStyle = hg; g.beginPath(); g.arc(it.q.x, it.q.y, it.r, 0, 2 * Math.PI); g.fill();
      }
    });
    g.setLineDash([]);
    this.drawPanels();
    this.drawTags();
  };
  S3.prototype.rrect = function (x, y, w, h, r) {
    var g = this.g;
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  };
  S3.prototype.drawPanels = function () {
    var g = this.g, self = this, yl = 38, yr = 8;
    this.panels.forEach(function (p) {
      var fs = self.narrow ? 10.5 : 12, rowH = fs + 11, w = self.narrow ? 150 : 206, h = 22 + p.rows.length * rowH + 4, right = p.pos === 'tr', x = right ? self.W - w - 50 : 8, y = right ? yr : yl;
      g.fillStyle = 'rgba(255,255,255,.93)'; self.rrect(x, y, w, h, 10); g.fill();
      g.strokeStyle = 'rgba(15,23,42,.14)'; g.lineWidth = 1; g.stroke();
      g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillStyle = '#334155'; g.font = '800 ' + fs + 'px ' + self.font; g.fillText(p.title, x + 9, y + 12);
      p.rows.forEach(function (r, i) {
        var ry = y + 22 + i * rowH;
        g.font = '700 ' + (fs - 0.5) + 'px ' + self.font; g.fillStyle = '#334155'; g.textAlign = 'left'; g.fillText(r[0], x + 9, ry + 6);
        g.textAlign = 'right'; g.fillStyle = r[3]; g.fillText(r[2], x + w - 9, ry + 6);
        g.fillStyle = '#e2e8f0'; self.rrect(x + 9, ry + 13, w - 18, 5, 2.5); g.fill();
        var f = Math.max(0, Math.min(1, r[1]));
        if (f > 0.004) { g.fillStyle = r[3]; self.rrect(x + 9, ry + 13, Math.max(5, (w - 18) * f), 5, 2.5); g.fill(); }
      });
      self.blocks.push({ x: x, y: y, w: w, h: h });
      if (right) yr += h + 6; else yl += h + 6;
    });
    g.textAlign = 'left';
  };
  S3.prototype.drawTags = function () {
    var g = this.g, self = this, placed = [], W = this.W, H = this.H;
    this.tags.sort(function (a, b) { return (b.o.pri || 0) - (a.o.pri || 0); });
    function hit(a, b) { return a.x < b.x + b.w + 2 && b.x < a.x + a.w + 2 && a.y < b.y + b.h + 2 && b.y < a.y + a.h + 2; }
    function cost(r) {
      var c = 0;
      placed.concat(self.blocks).forEach(function (o) { if (hit(r, o)) c += (Math.min(r.x + r.w, o.x + o.w) - Math.max(r.x, o.x) + 3) * (Math.min(r.y + r.h, o.y + o.h) - Math.max(r.y, o.y) + 3); });
      return c;
    }
    this.tags.forEach(function (t) {
      var q = t.q, o = t.o;
      if (q.x < -40 || q.x > W + 40 || q.y < -40 || q.y > H + 40) return;
      var fs = (self.narrow ? 10.5 : 12) * (o.small ? 0.92 : 1);
      g.font = '800 ' + fs + 'px ' + self.font;
      var w = Math.ceil(g.measureText(t.text).width) + 12, h = Math.ceil(fs) + 9;
      var x0 = q.x - w / 2 + (o.dx || 0), y0 = q.y - h / 2 + (o.dy || 0), best = null, bc = 1e18, i, k;
      var tries = [[0, 0]];
      for (k = 1; k <= 5; k++) tries.push([0, -k * (h + 3)], [0, k * (h + 3)], [k * (w * 0.55), 0], [-k * (w * 0.55), 0], [w * 0.6, -k * (h + 3)], [-w * 0.6, -k * (h + 3)], [w * 0.6, k * (h + 3)], [-w * 0.6, k * (h + 3)]);
      for (i = 0; i < tries.length; i++) {
        var r = { x: clamp(x0 + tries[i][0], 3, Math.max(3, W - w - 3)), y: clamp(y0 + tries[i][1], 3, Math.max(3, H - h - 3)), w: w, h: h };
        var c = cost(r) + 0.001 * i;
        if (c < bc) { bc = c; best = r; }
        if (c < 1) break;
      }
      best.text = t.text;
      var cx = best.x + w / 2, cy = best.y + h / 2;
      best.d = { q: q, o: o, fs: fs, cx: cx, cy: cy, lead: Math.hypot(cx - (q.x + (o.dx || 0)), cy - (q.y + (o.dy || 0))) > 6 || !!o.dx || !!o.dy };
      placed.push(best);
    });
    /* all pointer lines and dots first, all name boxes second: a pointer can never cross out another label's text */
    placed.forEach(function (r) {
      var d = r.d, q = d.q;
      if (!d.lead) return;
      g.strokeStyle = 'rgba(15,23,42,.55)'; g.lineWidth = 1.2; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(q.x, q.y); g.lineTo(d.cx, d.cy); g.stroke(); g.setLineDash([]);
      g.fillStyle = d.o.bg || '#1e293b'; g.beginPath(); g.arc(q.x, q.y, 2.6, 0, 2 * Math.PI); g.fill();
    });
    placed.forEach(function (r) {
      var d = r.d;
      g.fillStyle = d.o.bg || '#1e293b'; self.rrect(r.x, r.y, r.w, r.h, 7); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.2; g.stroke();
      g.font = '800 ' + d.fs + 'px ' + self.font;
      g.fillStyle = d.o.fg || '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(r.text, d.cx, d.cy + 0.5);
    });
    this.placed = placed;
  };

  /** the shared shell of a canvas scene: chrome + canvas + read-out line + sliders (linked to the spec's params) + buttons */
  function s3Scene(cfg, ctx, def) {
    var eng = ctx.eng, box = ctx.box, stage = ctx.stage;
    var conf = ext(def.views || {}, cfg), C = chrome(ctx, conf), shown = false, dead = false;
    var init = cfg.view || def.view;
    C.sky.style.display = 'none';
    var cv = el('canvas', 'anim-s3', null);
    cv.style.cssText = 'position:absolute;left:0;top:0;z-index:12;pointer-events:none;display:block';
    cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', cfg.aria || def.aria);
    cv.hidden = true;
    box.insertBefore(cv, C.ovl);
    var R = new S3(cv);
    var S = { cfg: cfg, ctx: ctx, C: C, R: R, state: {} };
    S.P = function (id, d) { var v = eng.values ? Number(eng.values[id]) : NaN; return isFinite(v) ? v : d; };
    S.set = function (id, v) { if (eng.setParam) eng.setParam(id, v, 'user'); update(); };
    S.running = function (id) { return !!(eng.clockRunning && eng.clockRunning(id)); };
    S.play = function (id) {
      if (!eng.toggleClock) return;
      var d = eng.paramDefs && eng.paramDefs[id];
      if (d && !S.running(id) && S.P(id, 0) >= d.max - 1e-6 && eng.setParam) eng.setParam(id, d.min, 'user');
      eng.toggleClock(id); update();
    };
    S.info = el('div', 'anim-sc-trip', C.row1);
    S.info.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px 14px;flex:1 1 100%;font-weight:800;color:var(--color-text-primary);font-variant-numeric:tabular-nums';
    var sliders = [], buttons = [];
    C.row2.style.cssText = 'display:grid;gap:6px';
    var deckNarrow = null;
    function layoutDeck() {
      var n = (stage.clientWidth || 600) < 520;
      if (n === deckNarrow) return; deckNarrow = n;
      C.row2.style.gridTemplateColumns = n ? 'repeat(2,minmax(0,1fr))' : 'repeat(auto-fit,minmax(' + (sliders.length > 3 ? 152 : 190) + 'px,1fr))';
      sliders.forEach(function (s) {
        s.sl.wrap.style.cssText = n ? 'grid-template-columns:minmax(0,1fr);gap:0;padding:3px 10px 2px;min-width:0' : 'grid-template-columns:auto minmax(52px,1fr);gap:8px;padding:2px 10px;min-width:0';
        s.sl.input.style.minWidth = '0';
      });
      if (n && sliders.length % 2) sliders[sliders.length - 1].sl.wrap.style.gridColumn = '1 / -1';
      [].forEach.call(C.row3.querySelectorAll('.anim-sc-b'), function (b) { b.style.padding = n ? '0 9px' : ''; b.style.fontSize = n ? '11.5px' : ''; });
      C.row3.style.gap = n ? '5px' : '';
    }
    (def.sliders || []).forEach(function (s) {
      var d = eng.paramDefs && eng.paramDefs[s.id]; if (!d) return;
      var sl = C.slider(C.row2, s.label, d.min, d.max, d.step, S.P(s.id, d.default), s.show, function (v) { if (s.before) s.before(S); S.set(s.id, v); });
      sl.input.setAttribute('aria-label', s.label);
      sliders.push({ id: s.id, sl: sl });
    });
    (def.buttons || []).forEach(function (b) {
      var e = C.btn(C.row3, '', function () { b.on(S); update(); }, b.go ? 'anim-sc-b--go' : 'anim-sc-b--toggle');
      C.row3.insertBefore(e, C.viewsEl);
      buttons.push({ e: e, b: b });
    });
    function draw() {
      if (!shown || dead) return;
      layoutDeck();
      var W = stage.clientWidth || eng.view.W, H = stage.clientHeight || eng.view.H, dpr = Math.min(2.5, root.devicePixelRatio || 1);
      if (W < 40 || H < 40) return;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px'; }
      R.g.setTransform(dpr, 0, 0, dpr, 0, 0);
      R.night = C.night;
      var cs = root.getComputedStyle ? root.getComputedStyle(box).getPropertyValue('--font-body') : '';
      if (cs) R.font = cs;
      var v = ctx.view.get(), f = def.frame(S);
      R.frame(ext({ W: W, H: H, rx: v.rx, ry: v.ry, zoom: v.zoom, init: init }, f));
      // keep name tags away from the on-screen buttons
      var br = box.getBoundingClientRect();
      [].forEach.call(box.querySelectorAll('.anim-stage-tools, .anim-3d-deg'), function (n) {
        if (n.hidden) return; var r = n.getBoundingClientRect(); if (r.width) R.blocks.push({ x: r.left - br.left, y: r.top - br.top, w: r.width, h: r.height });
      });
      var ui = R.blocks.slice();
      def.build(S, R);
      R.draw();
      cv.__s3 = { W: W, H: H, items: R.items.length, tags: R.placed, ui: ui, panels: R.blocks.slice(ui.length) };
    }
    function update() {
      if (dead) return;
      sliders.forEach(function (s) { if (document.activeElement !== s.sl.input) s.sl.set(S.P(s.id, 0)); });
      buttons.forEach(function (x) {
        var t = typeof x.b.label === 'function' ? x.b.label(S) : x.b.label;
        if (x.e.textContent !== t) x.e.textContent = t;
        x.e.classList.toggle('is-on', !!(x.b.active && x.b.active(S)));
      });
      if (def.sync) def.sync(S);
      if (def.info) {
        var list = def.info(S), key = list.join('|');
        if (S.info.__k !== key) { S.info.__k = key; S.info.textContent = ''; list.forEach(function (t) { el('span', '', S.info, t); }); }
      }
      draw();
    }
    var baseShow = C.show;
    C.show = function (on) { shown = !!on; cv.hidden = !on; baseShow(on); if (on) update(); };
    C.place = draw;                                            // called on every camera move, resize and settle
    C.onNight = draw;
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
    var baseDestroy = C.destroy;
    C.destroy = function () { dead = true; if (cv.parentNode) cv.parentNode.removeChild(cv); baseDestroy(); };
    return { C: C, el: C.root3d, initialView: init, rebuild: update, onSourceChange: update, destroy: C.destroy };
  }
  function s3n(v, dp) { var s = Number(v).toFixed(dp == null ? 0 : dp); if (/^-0(\.0+)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }

  // ================================================================ A2  work as a dot product
  function dot3dScene(cfg, ctx) {
    function st(S) {
      var ex = S.P('ex', 0) >= 0.5, F, d, uf, ud;
      if (ex) { F = [3, 4, 0]; d = [2, 1, 5]; uf = ud = 1; }
      else {
        var Fm = S.P('F', 10), dm = S.P('d', 6), th = S.P('th', 40) * DEG;
        d = [dm, 0, 0]; F = [Fm * Math.cos(th), Fm * Math.sin(th) * 0.9, Fm * Math.sin(th) * Math.sqrt(1 - 0.81)];
        uf = 0.32; ud = 0.62;
      }
      var Fl = s3len(F), dl = s3len(d), W = dot(F, d), cos = W / (Fl * dl || 1);
      return { ex: ex, F: F, d: d, uf: uf, ud: ud, Fl: Fl, dl: dl, W: W, th: Math.acos(clamp(cos, -1, 1)) / DEG, comp: dl > 1e-9 ? W / dl : Fl * Math.cos(S.P('th', 40) * DEG) };
    }
    return s3Scene(cfg, ctx, {
      aria: '3-D axes with a force arrow, a displacement arrow and the shadow of the force along the displacement. Drag to rotate.',
      view: [-22, -24], views: { viewFront: [0, 0], viewSide: [0, 90], viewTop: [-89, 0] },
      sliders: [{ id: 'F', label: 'Force F', show: function (v) { return v + ' N'; }, before: function (S) { if (S.P('ex', 0)) S.set('ex', 0); } },
        { id: 'd', label: 'Move d', show: function (v) { return v + ' m'; }, before: function (S) { if (S.P('ex', 0)) S.set('ex', 0); } },
        { id: 'th', label: 'Angle θ', show: function (v) { return v + '°'; }, before: function (S) { if (S.P('ex', 0)) S.set('ex', 0); } }],
      sync: function (S) { S.C.row2.style.opacity = S.P('ex', 0) >= 0.5 ? '0.4' : ''; },
      buttons: [{ label: 'F=(3,4,0)  d=(2,1,5)', on: function (S) { S.set('ex', S.P('ex', 0) ? 0 : 1); }, active: function (S) { return S.P('ex', 0) >= 0.5; } }],
      info: function (S) {
        var s = st(S);
        if (s.ex) return ['F·d = 3×2 + 4×1 + 0×5', 'W = ' + s3n(s.W) + ' J', 'θ = ' + s3n(s.th, 1) + '°'];
        var th = S.P('th', 40), Fm = S.P('F', 10), dm = S.P('d', 6), c = Fm * Math.cos(th * DEG);
        return ['F cos θ = ' + s3n(c, 2) + ' N', 'W = F d cos θ = ' + s3n(c * dm, 2) + ' J', c > 1e-9 ? 'positive work' : (c < -1e-9 ? 'negative work' : 'zero work')];
      },
      frame: function (S) {
        if (S.P('ex', 0) >= 0.5) return { box: [[-0.8, 0, -0.8], [4.4, 4.6, 5.4]] };
        var s = st(S), fx = s.F[0] * s.uf, hi = Math.max(5, s.d[0] * s.ud + 0.5, fx + 0.5), lo = Math.min(-1.2, fx - 0.5, -s.d[0] * s.ud * 0), top = Math.max(3.4, s.F[1] * s.uf + 0.8);
        return { box: [[lo, 0, -1.4], [hi, top, 1.8]], pad: { t: 24 } };
      },
      build: function (S, R) {
        var s = st(S), O = [0, 0.02, 0];
        if (s.ex) R.ground(-1, 6, -1, 6, '#dcefd2', 1); else R.ground(-7, 8, -3, 4, '#dcefd2', 1);
        var ax = s.ex ? [[4.8, 0, 0, 'x'], [0, 4.5, 0, 'y'], [0, 0, 5.6, 'z']] : [[Math.max(5.2, s.d[0] * s.ud + 0.8), 0, 0, 'x'], [0, Math.max(3.4, s.F[1] * s.uf + 0.7), 0, 'y'], [0, 0, 2.4, 'z']];
        ax.forEach(function (a) { R.arrow(O, [a[0], a[1] + 0.02, a[2]], '#64748b', 1.6, { layer: 2 }); R.tag([a[0] * 1.03, a[1] * 1.03 + 0.1, a[2] * 1.03], a[3], { bg: '#64748b', small: true, pri: 1 }); });
        var F = mul(s.F, s.uf), d = mul(s.d, s.ud);
        var dh = s.dl > 1e-9 ? norm(s.d) : [1, 0, 0], sh = mul(dh, s.comp * s.uf);
        if (!s.ex) R.line([[-6.2, 0.02, 0], [6.2, 0.02, 0]], '#1d4ed8', 1.4, { dash: [5, 5], a: 0.55 });
        else R.line([add(O, mul(dh, -1.6)), add(O, mul(dh, 6))], '#1d4ed8', 1.4, { dash: [5, 5], a: 0.5 });
        if (s.ex) {   // the component boxes: how far each vector goes along x, y and z
          [[F, '#dc2626'], [d, '#1d4ed8']].forEach(function (v) {
            var p = v[0];
            R.line([O, [p[0], 0.02, 0], [p[0], 0.02, p[2]], [p[0], p[1], p[2]]], v[1], 1.3, { dash: [4, 4], a: 0.6, layer: 2 });
          });
        }
        // shadow of F along d, with the perpendicular drop line
        var tipS = add(O, sh);
        R.face([O, add(O, F), tipS], s.comp >= 0 ? '#16a34a' : '#ea580c', { a: 0.14, flat: true, layer: 2 });
        if (Math.abs(s.comp) > 0.05) R.arrow(O, tipS, s.comp >= 0 ? '#16a34a' : '#ea580c', 7, { layer: 3, bias: -1e3 });
        R.line([add(O, F), tipS], '#334155', 1.8, { dash: [3, 4], layer: 4 });
        var back = s3len(sub(add(O, F), tipS));
        if (back > 0.5 && s3len(sh) > 0.5) {   // right-angle mark
          var a1 = mul(norm(sub(O, tipS)), 0.32), a2 = mul(norm(sub(add(O, F), tipS)), 0.32);
          R.line([add(tipS, a1), add(add(tipS, a1), a2), add(tipS, a2)], '#334155', 1.4, { layer: 4 });
        }
        if (s.dl > 1e-9) R.arrow(O, add(O, d), '#2563eb', 4.5, { bias: 1 });
        if (s.Fl > 1e-9) R.arrow(O, add(O, F), '#dc2626', 4.5, { bias: 2 });
        if (s.Fl > 0.1 && s.dl > 0.1 && s.th > 3) {   // angle arc from d to F
          var fh = norm(F), perp = sub(fh, mul(dh, dot(fh, dh))), pl = s3len(perp), pp = pl > 1e-6 ? mul(perp, 1 / pl) : [0, 1, 0], rr = 1.05, arc = [], i;
          for (i = 0; i <= 20; i++) { var t = s.th * DEG * i / 20; arc.push(add(O, add(mul(dh, rr * Math.cos(t)), mul(pp, rr * Math.sin(t))))); }
          R.line(arc, '#7c3aed', 2.4, { layer: 4 });
          R.tag(arc[10], 'θ = ' + s3n(s.th, s.ex ? 1 : 0) + '°', { bg: '#7c3aed', pri: 3, dy: -24, dx: s.th > 90 ? -34 : 52 });
        }
        R.ball(O, 0.14, '#334155');
        R.tag(add(O, F), s.ex ? 'F = (3, 4, 0) N' : 'F = ' + s3n(s.Fl) + ' N', { bg: '#b91c1c', pri: 5, dy: -16, dx: s.th > 90 ? -26 : 0 });
        R.tag(add(O, d), s.ex ? 'd = (2, 1, 5) m' : 'd = ' + s3n(S.P('d', 6), S.P('d', 6) % 1 ? 1 : 0) + ' m', { bg: '#1d4ed8', pri: 4, dy: 18, dx: 14 });
        R.tag(add(O, mul(sh, 0.6)), Math.abs(s.comp) < 0.05 ? 'shadow = 0 → W = 0' : 'shadow F cos θ = ' + s3n(s.comp, 2) + ' N', { bg: s.comp >= 0 ? '#15803d' : '#c2410c', pri: 6, dy: 48 });
      }
    });
  }

  // ================================================================ A4  the ramp
  function ramp3dScene(cfg, ctx) {
    function st(S) {
      var th = S.P('th', 30), m = S.P('m', 40), h = S.P('h', 8), p = clamp(S.P('t', 0), 0, 1);
      var F = m * 9.8 * Math.sin(th * DEG), L = h / Math.sin(th * DEG), W = m * 9.8 * h;
      var Hm = 2.4 + 0.26 * h, base = th >= 89.9 ? 0 : Hm / Math.tan(th * DEG), Lm = Hm / Math.sin(th * DEG);
      return { th: th, m: m, h: h, p: p, F: F, L: L, W: W, Hm: Hm, base: base, Lm: Lm };
    }
    return s3Scene(cfg, ctx, {
      aria: '3-D ramp with a crate being pulled to a fixed height. Change the angle: the ramp gets longer or shorter. Drag to rotate.',
      view: [-24, -18], views: { viewFront: [-6, 0], viewSide: [-16, 70], viewTop: [-88, 0] },
      sliders: [{ id: 'th', label: 'Angle θ', show: function (v) { return v + '°'; } },
        { id: 'm', label: 'Mass m', show: function (v) { return v + ' kg'; } },
        { id: 'h', label: 'Height h', show: function (v) { return v + ' m'; } }],
      buttons: [{ label: function (S) { return S.running('t') ? '❚❚ Pause' : '▶ Pull up'; }, on: function (S) { S.play('t'); }, active: function (S) { return S.running('t'); }, go: true }],
      info: function (S) { var s = st(S); return ['Force mg sin θ = ' + s3n(s.F) + ' N', 'Distance h / sin θ = ' + s3n(s.L, 2) + ' m', 'Work = mgh = ' + s3n(s.W) + ' J']; },
      frame: function (S) { var s = st(S), bw = Math.max(s.base, s.Hm / Math.tan(22 * DEG)); return { box: [[-bw - 0.6, 0, -1.8], [3.4, s.Hm + 1.7, 1.8]], pad: { t: 36 } }; },
      build: function (S, R) {
        var s = st(S), H = s.Hm, B = s.base, z = 1.5, th = s.th * DEG;
        var bw = Math.max(B, H / Math.tan(22 * DEG));
        R.ground(-bw - 2, 5, -3.4, 3.4, '#cfe8bd', 1);
        // the platform (its top is always at height h) and the wedge
        R.boxAt(0, 0, -z, 2.8, H, z, '#94a3b8');
        if (B > 0.01) {
          R.face([[-B, 0, z], [0, 0, z], [0, H, z]], '#d6a05a', { cull: [0, 0, 1], edge: 'rgba(120,53,15,.6)' });
          R.face([[-B, 0, -z], [0, H, -z], [0, 0, -z]], '#d6a05a', { cull: [0, 0, -1], edge: 'rgba(120,53,15,.6)' });
          var n = 14, i;
          for (i = 0; i < n; i++) {
            var a = i / n, b = (i + 1) / n;
            R.face([[-B + B * a, H * a, -z], [-B + B * b, H * b, -z], [-B + B * b, H * b, z], [-B + B * a, H * a, z]], i % 2 ? '#e9b76f' : '#e3ad62', { cull: [-Math.sin(th), Math.cos(th), 0], bias: -0.3 });
          }
        }
        var u = [Math.cos(th), Math.sin(th), 0], nn = [-Math.sin(th), Math.cos(th), 0];
        var cs = 1.45, travel = Math.max(0, s.Lm - cs), pos = travel * s.p;
        var foot = add([-B, 0, 0], mul(u, pos)), o = add(add(foot, mul(nn, 0.03)), [0, 0, -0.7]);
        R.solid(o, mul(u, cs), mul(nn, 1.15), [0, 0, 1.4], '#b45309', { layer: 3 });
        [0.3, 0.72].forEach(function (k) { R.line([add(add(o, mul(u, cs * k)), [0, 0, 1.42]), add(add(add(o, mul(u, cs * k)), mul(nn, 1.15)), [0, 0, 1.42])], '#fde68a', 2.6, { layer: 3, bias: 0.9 }); });
        var mid = add(add(foot, mul(u, cs)), mul(nn, 0.6));
        var al = 0.45 + 2.2 * Math.sin(th) * (0.35 + 0.65 * s.m / 100);
        R.arrow(mid, add(mid, mul(u, al)), '#dc2626', 5);
        R.tag(add(mid, mul(u, al)), 'F = ' + s3n(s.F) + ' N', { bg: '#b91c1c', pri: 6, dy: -22, dx: 6 });
        var c = add(add(foot, mul(u, cs / 2)), mul(nn, 0.58));
        R.arrow(add(c, [0, 0, 0.75]), add(c, [0, -1.5, 0.75]), '#7c3aed', 3.6);
        R.tag(add(c, [0, -1.5, 0.75]), 'mg = ' + s3n(s.m * 9.8) + ' N', { bg: '#6d28d9', pri: 3, dy: 14, dx: -30, small: true });
        R.tag(add(c, mul(nn, 0.7)), s.m + ' kg', { bg: '#78350f', pri: 2, dy: -20, dx: -34, small: true });
        // height and length markers
        R.line([[3.15, 0, z], [3.15, H, z]], '#15803d', 2.6, { layer: 4 });
        [0, H].forEach(function (y) { R.line([[2.95, y, z], [3.35, y, z]], '#15803d', 2.6, { layer: 4 }); });
        R.tag([3.15, H / 2, z], 'h = ' + s.h + ' m', { bg: '#15803d', pri: 5 });
        var o1 = [-B, 0, z + 0.55], o2 = [0, H, z + 0.55];
        R.line([o1, o2], '#1e3a8a', 2, { dash: [6, 4], layer: 4 });
        R.tag(mul(add(o1, o2), 0.5), 'distance = ' + s3n(s.L, 2) + ' m', { bg: '#1e3a8a', pri: 4, dy: 34, dx: 26 });
        if (B > 1.2) {
          var arc = [], rr = Math.min(1.5, B * 0.55), k2;
          for (k2 = 0; k2 <= 12; k2++) { var t = th * k2 / 12; arc.push([-B + rr * Math.cos(t), rr * Math.sin(t) + 0.02, z + 0.03]); }
          R.line(arc, '#e11d48', 2.4, { layer: 4 });
          R.tag(arc[6], 'θ = ' + s.th + '°', { bg: '#be123c', pri: 2, dx: 34, dy: 18, small: true });
        } else R.tag([-B, 0.2, z], 'θ = ' + s.th + '°', { bg: '#be123c', pri: 2, dx: -22, small: true });
        R.bars('Same work for every angle', [['Force', s.F / (100 * 9.8), s3n(s.F) + ' N', '#dc2626'], ['Distance', s.L / (10 / Math.sin(10 * DEG)), s3n(s.L, 1) + ' m', '#1d4ed8'], ['Work', s.W / (100 * 9.8 * 10), s3n(s.W) + ' J', '#15803d']]);
      }
    });
  }

  // ================================================================ A8  three roads up one hill
  function hill3dScene(cfg, ctx) {
    var RH = 9.4, HH = 5.4, RT = 0.9, MPU = 100 / 5.4;                       // the real summit is 100 m high
    function surf(r, f, lift) { var k = clamp((RH - r) / (RH - RT), 0, 1); return [r * Math.cos(f), HH * Math.pow(k, 1.08) + (lift || 0), r * Math.sin(f)]; }
    function corner(k) { var r = RH + (RT - RH) * k / 6, f = (k % 2 ? 98 : 24) * DEG; return [r * Math.cos(f), r * Math.sin(f)]; }
    function road(id, u) {
      var r = RH + (RT - RH) * u;
      if (id === 1) return surf(r, 130 * DEG, 0.1);
      if (id === 2) return surf(r, (-60 + 560 * u) * DEG, 0.1);
      var w = u * 6, i = Math.min(5, Math.floor(w)), q = w - i, a = corner(i), b = corner(i + 1), x = a[0] + (b[0] - a[0]) * q, z = a[1] + (b[1] - a[1]) * q;
      return surf(Math.hypot(x, z), Math.atan2(z, x), 0.1);
    }
    var PTS = {}, LEN = {};
    [1, 2, 3].forEach(function (id) {
      var n = id === 1 ? 40 : (id === 2 ? 150 : 140), a = [], l = [0], i;
      for (i = 0; i <= n; i++) { a.push(road(id, i / n)); if (i) l.push(l[i - 1] + s3len(sub(a[i], a[i - 1]))); }
      PTS[id] = a; LEN[id] = l;
    });
    function along(id, p) {                                                      // point at fraction p of the road's LENGTH
      var a = PTS[id], l = LEN[id], s = p * l[l.length - 1], i = 1;
      while (i < l.length - 1 && l[i] < s) i++;
      var k = (s - l[i - 1]) / (l[i] - l[i - 1] || 1), q = lerp3(a[i - 1], a[i], clamp(k, 0, 1));
      return { p: q, t: norm(sub(a[i], a[i - 1])) };
    }
    var NAMES = { 1: 'Steep straight road', 2: 'Spiral road', 3: 'Zig-zag road' }, COL = { 1: '#dc2626', 2: '#7c3aed', 3: '#0369a1' };
    function st(S) {
      var id = Math.round(S.P('road', 1)), m = S.P('m', 1000), p = clamp(S.P('t', 0), 0, 1), c = along(id, p);
      var l = LEN[id], L = l[l.length - 1] * MPU, y = clamp((c.p[1] - 0.1) * MPU, 0, 100), s = p * L, f = 0.03 * m * 9.8;
      return { id: id, m: m, p: p, c: c, L: L, y: y, s: s, f: f, Wg: m * 9.8 * y, Wf: f * s, Wg1: m * 9.8 * 100, Wf1: f * L };
    }
    function kj(v) { return s3n(v / 1000) + ' kJ'; }
    return s3Scene(cfg, ctx, {
      aria: '3-D hill with a steep straight road, a spiral road and a zig-zag road to the same summit. Pick a road and drive the car up. Drag to rotate.',
      view: [-32, -14], views: { viewFront: [-14, 0], viewSide: [-14, 90], viewTop: [-89, 0] },
      sliders: [{ id: 'm', label: 'Car mass', show: function (v) { return v + ' kg'; } }, { id: 't', label: 'Drive', show: function (v) { return Math.round(v * 100) + '%'; } }],
      buttons: [1, 2, 3].map(function (id) { return { label: id === 1 ? 'Straight' : (id === 2 ? 'Spiral' : 'Zig-zag'), on: function (S) { S.set('road', id); S.set('t', 0); }, active: function (S) { return Math.round(S.P('road', 1)) === id; } }; })
        .concat([{ label: function (S) { return S.running('t') ? '❚❚ Pause' : '▶ Drive'; }, on: function (S) { S.play('t'); }, active: function (S) { return S.running('t'); }, go: true }]),
      info: function (S) { var s = st(S); return [NAMES[s.id] + ': ' + s3n(s.L) + ' m long', 'Height now ' + s3n(s.y) + ' m', 'ILLUSTRATIVE friction 3% of weight']; },
      frame: function () { return { box: [[-9.4, 0, -9.4], [9.4, 7.4, 9.4]], pad: { t: 22, b: 4 } }; },
      build: function (S, R) {
        var s = st(S), na = 40, nr = 11, i, j;
        R.ground(-12, 12, -12, 12, '#cdd9a8', 2);
        for (i = 0; i < na; i++) {
          var f0 = 2 * Math.PI * i / na, f1 = 2 * Math.PI * (i + 1) / na;
          for (j = 0; j < nr; j++) {
            var r0 = RH + (RT - RH) * j / nr, r1 = RH + (RT - RH) * (j + 1) / nr;
            var q = [surf(r0, f0), surf(r0, f1), surf(r1, f1), surf(r1, f0)];
            var n = norm(cross(sub(q[2], q[0]), sub(q[1], q[3]))); if (n[1] < 0) n = mul(n, -1);
            R.face(q, j < 4 ? ((i + j) % 2 ? '#5f9f4a' : '#66a850') : (j < 8 ? ((i + j) % 2 ? '#8a9a52' : '#93a359') : ((i + j) % 2 ? '#a89070' : '#b09878')), { cull: n });
          }
          R.face([surf(RT, f0), surf(RT, f1), [0, HH, 0]], '#c2ad8c', { cull: [0, 1, 0] });
        }
        [1, 2, 3].forEach(function (id) {
          var on = id === s.id, a = PTS[id], k;
          for (k = 1; k < a.length; k++) {
            R.line([a[k - 1], a[k]], on ? '#fde047' : '#e2e8f0', on ? 7.5 : 4.5, { bias: 0.75 });
            R.line([a[k - 1], a[k]], COL[id], on ? 3.6 : 2.2, { bias: 0.77 });
          }
          if (on) R.path(a, COL[id], 1.4, { layer: 4, dash: [2, 5], a: 0.55 });       // faint trace of the part hidden behind the hill
        });
        // trees
        [[8.6, 3.6], [-8.2, 6.4], [-10, -2], [3, 10.2], [10.2, -5], [-4, -10], [10.4, 7.6], [-10.6, 9.8]].forEach(function (t) {
          R.shadow([t[0], 0, t[1]], 0.75, 0.75);
          R.line([[t[0], 0, t[1]], [t[0], 0.7, t[1]]], '#78350f', 3.5);
          R.drum([t[0], 0.55, t[1]], [0, 1.35, 0], 0.62, '#15803d', { r2: 0.02, n: 8, open: true, layer: 2 });
        });
        // summit flag
        R.line([[0, HH, 0], [0, HH + 1.7, 0]], '#1e293b', 2.5, { layer: 3 });
        R.face([[0, HH + 1.7, 0], [1.05, HH + 1.4, 0], [0, HH + 1.1, 0]], '#f59e0b', { layer: 3, flat: true });
        R.tag([0, HH + 1.8, 0], 'Summit 100 m', { bg: '#92400e', pri: 5, dy: -11 });
        // the car
        var p = s.c.p, t = s.c.t, side = norm(cross(t, [0, 1, 0])), up = norm(cross(side, t));
        var base = add(p, mul(up, 0.28)), cx = function (a, b, c) { return add(add(add(base, mul(t, a)), mul(up, b)), mul(side, c)); };
        R.solid(cx(-0.5, 0, -0.3), mul(t, 1), mul(up, 0.34), mul(side, 0.6), '#2563eb', { layer: 3, bias: 1.4 });
        R.solid(cx(-0.32, 0.34, -0.26), mul(t, 0.52), mul(up, 0.28), mul(side, 0.52), '#bfdbfe', { layer: 3, bias: 1.6 });
        [[-0.32, -0.33], [0.32, -0.33], [-0.32, 0.33], [0.32, 0.33]].forEach(function (w) { R.ball(cx(w[0], -0.02, w[1]), 0.15, '#1f2937', { bias: 1.5 }); });
        R.tag(cx(0, 0.75, 0), 'car · ' + s3n(s.y) + ' m up', { bg: '#1d4ed8', pri: 6, dy: -16 });
        [1, 2, 3].forEach(function (id) { var q2 = along(id, id === 2 ? 0.06 : 0.1).p; R.tag(q2, id === 1 ? 'straight' : (id === 2 ? 'spiral' : 'zig-zag'), { bg: COL[id], pri: 3, dy: 13, small: true }); });
        // altitude meter + work bars
        var wmax = 0; [1, 2, 3].forEach(function (id) { wmax = Math.max(wmax, LEN[id][LEN[id].length - 1] * MPU * s.f); });
        wmax = Math.max(wmax, s.Wg1);
        R.bars(NAMES[s.id], [['Altitude', s.y / 100, s3n(s.y) + ' m', '#15803d'], ['Against gravity', s.Wg / wmax, kj(s.Wg), '#7c3aed'], ['Against friction', s.Wf / wmax, kj(s.Wf), '#ea580c']]);
      }
    });
  }

  // ================================================================ A12  roller coaster
  var COAST = (function () {
    var K = [[-12, 36], [36, 0], [66, 18], [92, 3], [114, 3]];
    function h(x) {
      var i = 1; while (i < K.length - 1 && x > K[i][0]) i++;
      var a = K[i - 1], b = K[i], u = clamp((x - a[0]) / (b[0] - a[0]), 0, 1);
      return a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * u)) / 2;
    }
    var N = 1260, X = [], Y = [], L = [0], i;
    for (i = 0; i <= N; i++) { X.push(-12 + 126 * i / N); Y.push(h(X[i])); if (i) L.push(L[i - 1] + Math.hypot(X[i] - X[i - 1], Y[i] - Y[i - 1])); }
    function find(arr, v) { var lo = 0, hi = arr.length - 1; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (arr[m] <= v) lo = m; else hi = m; } return lo; }
    function at(s) {
      s = clamp(s, 0, L[N]); var i = Math.min(N - 1, find(L, s)), k = (s - L[i]) / (L[i + 1] - L[i] || 1);
      var x = X[i] + (X[i + 1] - X[i]) * k, y = h(x), dx = X[i + 1] - X[i], dy = Y[i + 1] - Y[i], l = Math.hypot(dx, dy) || 1;
      return { x: x, y: y, tx: dx / l, ty: dy / l };
    }
    function startX(h0) { return 48 * Math.acos(clamp(h0, 0, 36) / 18 - 1) / Math.PI - 12; }
    function startS(h0) { var x = startX(h0), i = Math.min(N - 1, find(X, x)); return L[i] + (L[i + 1] - L[i]) * (x - X[i]) / (X[i + 1] - X[i]); }
    var memo = {};
    /** the ride, sampled every 0.05 s for 30 s: [position along the track, speed, state (0 moving, 1 end of track, 2 stopped)] */
    function ride(h0, u, mu) {
      var key = h0 + '|' + u + '|' + mu; if (memo[key]) return memo[key];
      var s = startS(h0), v = u, hz = 0, out = [], dt = 0.005, n, state = 0, g = 9.8;
      for (n = 0; n <= 6000; n++) {
        if (n % 10 === 0) out.push([s, state === 2 ? 0 : Math.abs(v), state]);
        if (state) continue;
        var p = at(s), fr = mu * g * Math.abs(p.tx);
        if (n > 0 && mu > 0 && Math.abs(v) < 0.06 && Math.abs(p.ty) * g <= fr + 0.02) { state = 2; continue; }
        var dirv = v > 0 ? 1 : (v < 0 ? -1 : (p.ty < 0 ? 1 : -1));
        v += (-g * p.ty - dirv * fr) * dt;
        s += v * dt;
        var q = at(s); hz += Math.abs(q.x - p.x);
        var v2 = u * u + 2 * g * (h0 - q.y) - 2 * mu * g * hz;
        if (v2 > 0.25 && v !== 0) v = (v > 0 ? 1 : -1) * Math.sqrt(v2);          // keep the energy book exact
        if (s >= L[N] - 0.01) { s = L[N]; state = 1; }
        if (s <= 0) { s = 0; v = Math.abs(v) * 0.2; }
      }
      memo[key] = out; return out;
    }
    return { h: h, at: at, startX: startX, startS: startS, ride: ride, L: L[N] };
  })();
  function coasterState(S) {
    var h0 = S.P('h0', 30), u = S.P('u', 5), m = S.P('m', 500), mu = S.P('fr', 0) >= 0.5 ? 0.05 : 0, t = clamp(S.P('t', 0), 0, 30);
    var run = COAST.ride(h0, u, mu), k = t / 0.05, i = Math.min(run.length - 2, Math.floor(k)), f = clamp(k - i, 0, 1), a = run[i], b = run[i + 1];
    var s = a[0] + (b[0] - a[0]) * f, p = COAST.at(s), ended = a[2];
    var total = 0.5 * m * u * u + m * 9.8 * h0, U = Math.min(total, m * 9.8 * p.y), K, heat;
    if (mu === 0) K = total - U;
    else K = ended === 2 ? 0 : Math.min(0.5 * m * Math.pow(a[1] + (b[1] - a[1]) * f, 2), total - U);
    heat = Math.max(0, total - U - K);
    return { h0: h0, u: u, m: m, mu: mu, t: t, s: s, p: p, y: p.y, K: K, U: U, heat: heat, total: total, v: Math.sqrt(Math.max(0, 2 * K / m)), ended: ended, back: b[0] < a[0] - 1e-6 };
  }
  function coaster3dScene(cfg, ctx) {
    var ride = false;
    function kj(v) { return s3n(v / 1000, 1) + ' kJ'; }
    function reset(S) { if (S.running('t')) S.play('t'); S.set('t', 0); }
    return s3Scene(cfg, ctx, {
      aria: '3-D roller coaster track with a 30 metre hill, a dip and a smaller hill. Bars show kinetic energy, potential energy and heat. Drag to rotate.',
      view: [-12, -16], views: { viewFront: [-6, 0], viewSide: [-14, 62], viewTop: [-74, 0] },
      sliders: [{ id: 'h0', label: 'Height', show: function (v) { return v + ' m'; }, before: reset }, { id: 'u', label: 'Speed', show: function (v) { return v + ' m/s'; }, before: reset },
        { id: 'm', label: 'Mass', show: function (v) { return v + ' kg'; } }, { id: 't', label: 'Time', show: function (v) { return (+v).toFixed(1) + ' s'; } }],
      buttons: [{ label: function (S) { return S.running('t') ? '❚❚ Pause' : '▶ Ride'; }, on: function (S) { S.play('t'); }, active: function (S) { return S.running('t'); }, go: true },
        { label: 'Reset', on: reset },
        { label: function (S) { return S.P('fr', 0) >= 0.5 ? 'Friction: ON' : 'Friction: off'; }, on: function (S) { reset(S); S.set('fr', S.P('fr', 0) >= 0.5 ? 0 : 1); }, active: function (S) { return S.P('fr', 0) >= 0.5; } },
        { label: 'Ride cam', on: function (S) { ride = !ride; if (ride) S.ctx.view.animateTo(-16, -52, 500); else S.ctx.view.animateTo(-12, -16, 500); }, active: function () { return ride; } }],
      info: function (S) { var s = coasterState(S); return ['Height ' + s3n(s.y, 1) + ' m', 'Speed ' + s3n(s.v, 1) + ' m/s', s.ended === 1 ? 'end of track' : (s.ended === 2 ? 'stopped by friction' : (s.mu ? 'K + U + heat = total' : 'K + U = total'))]; },
      frame: function (S) {
        var s = coasterState(S);
        if (ride) return { box: [[-12, 0, -6], [114, 38, 6]], follow: { at: [s.p.x, s.p.y + 3, 0], mag: 3 } };
        return { box: [[-13, 0, -5], [115, 37, 5]], pad: { t: S.ctx.eng.view.W < 520 ? 66 : 30, r: 14, l: 6, b: 6 } };
      },
      build: function (S, R) {
        var s = coasterState(S), i, n = 150, pts = [];
        R.ground(-18, 122, -16, 16, '#cfe8bd', 6);
        for (i = 0; i <= n; i++) { var x = -12 + 126 * i / n; pts.push([x, COAST.h(x) + 0.35]); }
        for (i = 1; i <= n; i++) {
          [-1.5, 1.5].forEach(function (z) { R.line([[pts[i - 1][0], pts[i - 1][1], z], [pts[i][0], pts[i][1], z]], '#b91c1c', 3.2); });
          if (i % 2 === 0) R.line([[pts[i][0], pts[i][1] - 0.25, -1.8], [pts[i][0], pts[i][1] - 0.25, 1.8]], '#7c2d12', 1.8);
        }
        for (i = 3; i <= n; i += 9) {
          var q = pts[i]; if (q[1] < 1.4) continue;
          [-1.5, 1.5].forEach(function (z) { R.line([[q[0], 0, z * 1.5], [q[0], q[1] - 0.4, z]], '#64748b', 2); });
          if (q[1] > 7) { R.line([[q[0], 0, -2.25], [q[0], q[1] * 0.5, 1.88]], '#94a3b8', 1.2); R.line([[q[0], q[1] * 0.5, -1.88], [q[0], q[1] - 0.4, 1.5]], '#94a3b8', 1.2); }
        }
        // height guides
        [[COAST.startX(30), 30, '30 m'], [66, 18, '18 m'], [36, 0, '0 m (bottom)']].forEach(function (g, k) {
          if (g[1] > 0) R.line([[g[0], 0, 5], [g[0], g[1], 5]], '#15803d', 1.8, { dash: [5, 4], layer: 4 });
          R.tag([g[0], g[1] > 0 ? g[1] * 0.55 : 0, 5], g[2], { bg: '#15803d', pri: 2 + (k === 0), small: true, dy: g[1] > 0 ? 0 : 14 });
        });
        var sp = COAST.at(COAST.startS(s.h0));
        R.line([[-12, s.h0 + 0.35, -3], [114, s.h0 + 0.35, -3]], '#7c3aed', 1.4, { dash: [7, 6], a: 0.65, layer: 2 });
        R.tag([sp.x, s.h0 + 0.5, -3], 'start ' + s.h0 + ' m', { bg: '#6d28d9', pri: 3, dy: -14, small: true });
        // the cart
        var p = s.p, t = [p.tx, p.ty, 0], up = [-p.ty, p.tx, 0], base = add([p.x, p.y + 0.35, 0], mul(up, 0.75));
        var c = function (a, b, z) { return add(add(base, mul(t, a)), add(mul(up, b), [0, 0, z])); };
        R.shadow([p.x, 0, 0], 3.2, 2);
        R.solid(c(-2.6, 0, -1.9), mul(t, 5.2), mul(up, 2), [0, 0, 3.8], '#2563eb', { layer: 3 });
        R.solid(c(1.7, 2, -1.7), mul(t, 0.7), mul(up, 0.7), [0, 0, 3.4], '#1e3a8a', { layer: 3 });
        [[-1.1, 0], [0.6, 0]].forEach(function (r, k) { R.ball(c(r[0], 3.1, 0), 0.75, k ? '#f59e0b' : '#fbbf24', { bias: 3 }); R.line([c(r[0], 2, 0), c(r[0], 2.6, 0)], '#be123c', 4, { layer: 3, bias: 2 }); });
        [[-1.8, -2], [1.8, -2], [-1.8, 2], [1.8, 2]].forEach(function (w) { R.ball(c(w[0], -0.15, w[1]), 0.7, '#111827', { bias: 3.2 }); });
        if (s.v > 0.3) { var al = 3 + s.v * 0.42, dir = s.back ? -1 : 1; R.arrow(c(dir * 2.8, 1.1, 2), c(dir * (2.8 + al), 1.1, 2), '#2563eb', 4); }
        if (s.mu && s.heat > s.total * 0.02 && S.running('t')) R.halo(c(-2.4, -0.4, 2), 2.4, '#f97316', 0.75);
        R.tag(c(0, 4.4, 0), s3n(s.v, 1) + ' m/s · ' + s3n(s.y, 1) + ' m', { bg: '#1d4ed8', pri: 6, dy: -34, dx: 34 });
        R.bars('Total energy ' + kj(s.total), [['K.E  ½mv²', s.K / s.total, kj(s.K), '#15803d'], ['P.E  mgh', s.U / s.total, kj(s.U), '#7c3aed'], ['Heat  f s', s.heat / s.total, kj(s.heat), '#ea580c']], 'tr');
      }
    });
  }

  // ================================================================ A16  pulley and efficiency
  function pulley3dScene(cfg, ctx) {
    function st(S) {
      var W = S.P('W', 200), D = S.P('D', 2), eta = S.P('eta', 40) / 100, p = clamp(S.P('t', 0), 0, 1);
      var E = W / eta;
      return { W: W, D: D, eta: eta, p: p, E: E, inp: E * D, out: W * D, heat: E * D - W * D };
    }
    return s3Scene(cfg, ctx, {
      aria: '3-D single fixed pulley: a hand pulls the rope down and a bucket rises. Bars show input energy, useful output and heat. Drag to rotate.',
      view: [-12, -20], views: { viewFront: [-4, 0], viewSide: [-8, 78], viewTop: [-80, 0] },
      sliders: [{ id: 'W', label: 'Load', show: function (v) { return v + ' N'; } }, { id: 'D', label: 'Lift', show: function (v) { return (+v).toFixed(1) + ' m'; } },
        { id: 'eta', label: 'Efficiency', show: function (v) { return v + '%'; } }],
      buttons: [{ label: function (S) { return S.running('t') ? '❚❚ Pause' : '▶ Pull rope'; }, on: function (S) { S.play('t'); }, active: function (S) { return S.running('t'); }, go: true },
        { label: 'Rusty 40%', on: function (S) { S.set('eta', 40); }, active: function (S) { return S.P('eta', 40) === 40; } },
        { label: 'Oiled 95%', on: function (S) { S.set('eta', 95); }, active: function (S) { return S.P('eta', 40) === 95; } }],
      info: function (S) { var s = st(S); return ['Effort ' + s3n(s.E) + ' N', 'rope pulled d = ' + s3n(s.D, 1) + ' m', 'load raised D = ' + s3n(s.D, 1) + ' m']; },
      frame: function (S) { return { box: [[-3.4, 0, -1.4], [4, 6.3, 1.4]], pad: { l: S.ctx.eng.view.W < 520 ? 96 : 150, t: 30 } }; },
      build: function (S, R) {
        var s = st(S), rise = s.D * s.p, PY = 5.2, PR = 0.62, rust = s.eta < 0.7;
        R.ground(-5, 6, -3, 3, '#e2e8f0', 1);
        // frame
        [[-2.7, -1], [3.2, -1]].forEach(function (q) { R.boxAt(q[0] - 0.14, 0, q[1] - 0.14, q[0] + 0.14, 5.75, q[1] + 0.14, '#92643c'); });
        R.boxAt(-2.9, 5.75, -1.16, 3.4, 6.05, -0.84, '#a8754a');
        R.boxAt(-0.14, 5.75, -0.85, 0.14, 6.02, 0.14, '#a8754a');
        R.line([[0, 5.8, -0.28], [0, PY, -0.28]], '#475569', 6, { layer: 2 });
        R.line([[0, 5.8, 0.28], [0, PY, 0.28]], '#475569', 6, { layer: 3, bias: 3 });
        // wheel with spokes that turn as the rope moves
        R.drum([0, PY, -0.16], [0, 0, 0.32], PR, rust ? '#b45309' : '#94a3b8', { n: 28, layer: 3, cap: rust ? '#c2681f' : '#cbd5e1' });
        var a0 = -rise / PR, k;
        for (k = 0; k < 3; k++) { var a = a0 + k * Math.PI / 3; R.line([[-0.5 * Math.cos(a), PY - 0.5 * Math.sin(a), 0.18], [0.5 * Math.cos(a), PY + 0.5 * Math.sin(a), 0.18]], '#334155', 2.4, { layer: 3, bias: 2 }); }
        R.ball([0, PY, 0.22], 0.15, '#1f2937', { bias: 3.4 });
        var heatFrac = (1 - s.eta) * (0.35 + 0.65 * s.p);
        if (heatFrac > 0.02) R.halo([0, PY, 0.25], 0.55 + 1.15 * heatFrac, '#f97316', Math.min(0.85, 0.25 + heatFrac));
        // rope
        var by = 0.35 + rise, bh = 0.85, hx = PR, hy = 3.95 - rise;
        var rope = [[-PR, by + bh + 0.55, 0]];
        rope.push([-PR, PY, 0]);
        for (k = 1; k < 12; k++) { var t = Math.PI - Math.PI * k / 12; rope.push([PR * Math.cos(t), PY + PR * Math.sin(t), 0]); }
        rope.push([hx, PY, 0], [hx, hy - 0.55, 0]);
        R.path(rope, '#ca8a04', 3.6, { layer: 3, bias: 2.4 });
        // bucket
        R.shadow([-PR, 0, 0], 0.75, 0.75);
        R.drum([-PR, by, 0], [0, bh, 0], 0.48, '#2563eb', { r2: 0.64, n: 18, layer: 3, cap: '#1e40af' });
        R.line([[-PR - 0.62, by + bh, 0], [-PR, by + bh + 0.55, 0], [-PR + 0.62, by + bh, 0]], '#334155', 2, { layer: 3, bias: 2.5 });
        // hand and a person
        var px = 1.75;
        R.shadow([px, 0, 0.1], 0.6, 0.45);
        [-0.22, 0.26].forEach(function (dz) { R.line([[px + dz * 0.4, 0.05, dz], [px, 1.25, dz * 0.3]], '#1f2937', 8, { layer: 3 }); });
        R.line([[px, 1.25, 0], [px - 0.08, 2.5, 0]], '#0f766e', 17, { layer: 3, bias: 0.1 });
        R.ball([px - 0.1, 2.98, 0], 0.32, '#e0a878', { bias: 0.6 });
        [0.22, -0.22].forEach(function (dz, n2) { var sh = [px - 0.1, 2.38, dz], hd = [hx + 0.02, hy - 0.2 - 0.28 * n2, 0], el2 = [(sh[0] + hd[0]) / 2 + 0.22, Math.min(sh[1], hd[1]) - 0.12 + Math.abs(sh[1] - hd[1]) * 0.28, dz]; R.line([sh, el2, hd], '#e0a878', 5.5, { layer: 3, bias: 3 - n2 }); R.ball(hd, 0.12, '#e0a878', { bias: 3.5 }); });
        // effort and load arrows
        var al = 0.45 + 1.15 * Math.min(1, s.E / 800), lw = 0.45 + 1.15 * Math.min(1, s.W / 800);
        R.arrow([hx, hy - 0.55, 0.05], [hx, hy - 0.55 - al, 0.05], '#dc2626', 5);
        R.tag([hx, hy - 0.55 - al, 0], 'effort ' + s3n(s.E) + ' N', { bg: '#b91c1c', pri: 6, dy: 12, dx: 26 });
        R.arrow([-PR, by + 0.35, 0.68], [-PR, by + 0.35 - lw, 0.68], '#7c3aed', 5);
        R.tag([-PR, by + 0.35 - lw * 0.7, 0.68], 'load ' + s3n(s.W) + ' N', { bg: '#6d28d9', pri: 5, dx: -52 });
        // distance markers D (load) and d (hand)
        function dim(x, y0, y1, text, bg, dx) {
          R.line([[x, y0, 0.7], [x, y1, 0.7]], bg, 2.4, { layer: 4, dash: [5, 4] });
          [y0, y1].forEach(function (y) { R.line([[x - 0.2, y, 0.7], [x + 0.2, y, 0.7]], bg, 2.6, { layer: 4 }); });
          R.tag([x, (y0 + y1) / 2, 0.7], text, { bg: bg, pri: 4, dx: dx });
        }
        dim(-1.85, 0.35, 0.35 + s.D, 'D = ' + s3n(s.D, 1) + ' m', '#15803d', -22);
        dim(2.85, 3.4 - s.D, 3.4, 'd = ' + s3n(s.D, 1) + ' m', '#1d4ed8', 24);
        if (1 - s.eta > 0.001) R.tag([0.15, PY + 0.55, 0.3], rust ? 'rusty axle gets hot' : 'a little heat', { bg: '#c2410c', pri: 2, dx: 74, dy: -4, small: true });
        var mx = Math.max(s.inp, 1);
        R.bars('Energy so far (' + Math.round(s.p * 100) + '%)', [['Input  P d', s.p * s.inp / mx, s3n(s.p * s.inp) + ' J', '#dc2626'], ['Useful  W D', s.p * s.out / mx, s3n(s.p * s.out) + ' J', '#15803d'], ['Heat', s.p * s.heat / mx, s3n(s.p * s.heat) + ' J', '#ea580c']]);
      }
    });
  }

  // ================================================================ Short 5.5  the Moon in orbit
  function orbit3dScene(cfg, ctx) {
    var RO = 5.6;
    return s3Scene(cfg, ctx, {
      aria: '3-D Moon in a circular orbit around the Earth. The gravity force points to the Earth and the velocity is along the tangent. Drag to rotate.',
      view: [-44, -12], views: { viewFront: [-18, 0], viewSide: [-18, 90], viewTop: [-89, 0] },
      sliders: [{ id: 't', label: 'Moon position', show: function (v) { return Math.round(v) + '°'; } }],
      buttons: [{ label: function (S) { return S.running('t') ? '❚❚ Pause' : '▶ Orbit'; }, on: function (S) { S.play('t'); }, active: function (S) { return S.running('t'); }, go: true }],
      info: function () { return ['Force: toward the Earth', 'Motion: along the tangent', 'θ = 90° → W = F d cos 90° = 0']; },
      frame: function (S) { var thin = S.ctx.eng.view.W < 520; return { box: [[-6.1, -1.4, -5.8], [6.1, 1.4, 5.8]], pad: { l: 14, r: 52, t: thin ? 92 : 42, b: 8 } }; },
      build: function (S, R) {
        var a = S.P('t', 35) * DEG, i, orb = [];
        for (i = 0; i <= 90; i++) { var t = 2 * Math.PI * i / 90; orb.push([RO * Math.cos(t), 0, -RO * Math.sin(t)]); }
        var night = R.night; R.night = night;
        R.path(orb, '#64748b', 1.8, { dash: [6, 5] });
        R.ball([0, 0, 0], 1.7, '#2563eb', { bias: 0 });
        R.halo([0, 0, 0], 2.35, '#60a5fa', 0.22);
        R.tag([0, -1.75, 0], 'Earth', { bg: '#1d4ed8', pri: 3 });
        var M = [RO * Math.cos(a), 0, -RO * Math.sin(a)], inw = norm(mul(M, -1)), tan = [-Math.sin(a), 0, -Math.cos(a)];
        R.ball(M, 0.8, '#94a3b8', { bias: 0 });
        R.line([[0, 0, 0], M], '#94a3b8', 1.2, { dash: [3, 5] });
        var fe = add(M, mul(inw, 3.3)), ve = add(M, mul(tan, 3.5));
        R.arrow(add(M, mul(inw, 0.82)), fe, '#dc2626', 5.5);
        R.arrow(add(M, mul(tan, 0.82)), ve, '#2563eb', 5.5);
        R.line([add(M, mul(inw, 1.1)), add(add(M, mul(inw, 1.1)), mul(tan, 0.5)), add(add(M, mul(inw, 0.6)), mul(tan, 0.5))], '#334155', 1.6, { layer: 4 });
        var arc = []; for (i = 0; i <= 10; i++) { var q = a + 0.5 * i / 10; arc.push([RO * Math.cos(q), 0.04, -RO * Math.sin(q)]); }
        R.path(arc, '#16a34a', 7, { layer: 3, bias: -2 });
        R.tag(fe, 'F (gravity)', { bg: '#b91c1c', pri: 6, dy: 14 });
        R.tag(ve, 'velocity v', { bg: '#1d4ed8', pri: 5, dy: -12 });
        R.tag(arc[10], 'small step d', { bg: '#15803d', pri: 4, dy: 30, dx: -34, small: true });
        R.tag(add(M, [0, 1.2, 0]), 'angle F to d: 90°', { bg: '#475569', pri: 2, dy: -14, small: true });
        R.bars('Work done by gravity', [['W each small step', 0, '0 J', '#15803d'], ['Speed', 0.7, 'constant', '#2563eb']]);
      }
    });
  }

  // ======================================================================== public
  var BUILDERS = { ladder: ladderScene, pole: poleScene, tent: tentScene, map: mapScene, carnot: carnotScene,
    dot3d: dot3dScene, ramp3d: ramp3dScene, hill3d: hill3dScene, coaster3d: coaster3dScene, pulley3d: pulley3dScene, orbit3d: orbit3dScene };
  function create(cfg, ctx) {
    if (typeof cfg === 'string') cfg = { type: cfg };
    if (!cfg || !BUILDERS[cfg.type]) return null;
    try {
      var sc = BUILDERS[cfg.type](cfg, ctx);
      var C = sc.C;
      return {
        el: sc.el, initialView: sc.initialView,
        show: C.show, hide: function () { C.show(false); },
        rebuild: sc.rebuild, onView: C.onView, onSourceChange: sc.onSourceChange || null, destroy: sc.destroy
      };
    } catch (e) { if (root.console) root.console.warn('[anim] scene failed', e); return null; }
  }
  /** add-on scene packs (anim-fluid.js) register their builders and reuse the same building blocks */
  function register(name, fn) { BUILDERS[name] = fn; root.WHA_AnimScenes.types = Object.keys(BUILDERS); }
  root.WHA_AnimScenes = { create: create, types: Object.keys(BUILDERS), register: register,
    lib: { el: el, num: num, clamp: clamp, r2: r2, fmt: fmt, ext: ext, cross: cross, dot: dot, norm: norm, sub: sub, add: add, mul: mul, lerp3: lerp3, tween: tween, Kit: Kit, chrome: chrome } };
})(typeof window !== 'undefined' ? window : this);
