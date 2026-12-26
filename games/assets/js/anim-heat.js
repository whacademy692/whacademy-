/**
 * anim-heat.js — W.H. Academy · Animation Lab (heat and geothermal add-on, FBISE Class 10 Physics Unit 10)
 * Loaded after anim-scenes.js. Registers five CSS-3D models; it changes no existing model.
 * All numbers come from the lesson engine. Sizes are ILLUSTRATIVE.
 */
(function (root) {
  'use strict';
  var A = root.WHA_AnimScenes;
  if (!A || !A.register || !A.lib) return;
  var L = A.lib, el = L.el, clamp = L.clamp, r2 = L.r2, add = L.add, mul = L.mul, sub = L.sub, norm = L.norm, cross = L.cross, dot = L.dot, Kit = L.Kit, chrome = L.chrome;
  var PI = Math.PI;

  // ------------------------------------------------------------------ shared frame
  function make(cfg, ctx, def) {
    var eng = ctx.eng, C = chrome(ctx, cfg), base = C.base;
    var api = { eng: eng, C: C, view: ctx.view, base: base, kit: null, S: 1, G: {}, narrow: false, env: {}, shown: false, t: 0 };
    var rafId = 0, last = 0, sliders = [], toggles = [], trips = [];
    if (!def.sky) C.sky.style.display = 'none';
    var nb = C.viewsEl.lastChild; if (nb && /^(Night|Day)$/.test(nb.textContent)) C.viewsEl.removeChild(nb);

    /** the student takes over: finish a half-played lesson step first, so it cannot overwrite the choice a moment later */
    function take() { if (eng.stepRunning && eng.next) eng.next(); if (eng.pause) eng.pause(); }
    api.P = function (id, d) { var v = eng.values ? Number(eng.values[id]) : NaN; return isFinite(v) ? v : d; };
    api.col = function (k, d) { return eng.roles && eng.roles[k] ? 'var(--anim-c-' + k + ')' : d; };
    api.set = function (id, v) { if (eng.setParam) eng.setParam(id, v, 'user'); update(); };
    api.group = function (parent, cls) { return el('div', 'sc-grp ' + (cls || ''), parent || base); };
    api.css = function (p) { return api.kit.css(p); };
    api.tr = function (g, p, extra) { var c = api.kit.css(p || [0, 0, 0]); g.style.transform = 'translate3d(' + r2(c[0]) + 'px,' + r2(c[1]) + 'px,' + r2(c[2]) + 'px)' + (extra || ''); };

    /** flat rectangle that can be moved / resized later */
    api.face = function (parent, bg, border) {
      var d = el('div', 'sc-q', parent);
      d.style.background = bg || 'transparent'; if (border) { d.style.border = border; d.style.boxSizing = 'border-box'; }
      d.put = function (p, a, b, w, h) { var S = api.S; d.style.width = Math.max(0, w * S).toFixed(1) + 'px'; d.style.height = Math.max(0, h * S).toFixed(1) + 'px'; api.kit.setQuad(d, p, a, b); return d; };
      return d;
    };
    /** a box made of six faces. set(x0,x1,y0,y1,z0,z1) */
    api.box = function (parent, top, side, border) {
      var g = api.group(parent), F = [top, side, side, side, side, side].map(function (c) { return api.face(g, c, border); });
      g.set = function (x0, x1, y0, y1, z0, z1) {
        var w = x1 - x0, h = y1 - y0, d = z1 - z0;
        F[0].put([x0, y1, z0], [1, 0, 0], [0, 0, 1], w, d); F[1].put([x0, y0, z0], [1, 0, 0], [0, 0, 1], w, d);
        F[2].put([x0, y1, z1], [1, 0, 0], [0, -1, 0], w, h); F[3].put([x0, y1, z0], [1, 0, 0], [0, -1, 0], w, h);
        F[4].put([x0, y1, z0], [0, 0, 1], [0, -1, 0], d, h); F[5].put([x1, y1, z0], [0, 0, 1], [0, -1, 0], d, h);
        return g;
      };
      g.faces = F; return g;
    };
    /** upright cylinder wall (n strips) with optional lids. set(cx, y0, y1, cz, r) */
    api.cylY = function (parent, n, wall, lid, border) {
      var g = api.group(parent), S_ = [], i, top = null, bot = null;
      for (i = 0; i < n; i++) S_.push(api.face(g, wall));
      if (lid) { top = api.face(g, lid, border); bot = api.face(g, lid, border); top.style.borderRadius = bot.style.borderRadius = '50%'; }
      g.set = function (cx, y0, y1, cz, r) {
        for (var j = 0; j < n; j++) {
          var a0 = 2 * PI * j / n, a1 = 2 * PI * (j + 1) / n, p = [cx + r * Math.cos(a0), y1, cz + r * Math.sin(a0)];
          var c = [r * (Math.cos(a1) - Math.cos(a0)), 0, r * (Math.sin(a1) - Math.sin(a0))];
          S_[j].put(p, c, [0, -1, 0], Math.hypot(c[0], c[2]) * 1.04, y1 - y0);
        }
        if (top) { top.put([cx - r, y1, cz - r], [1, 0, 0], [0, 0, 1], 2 * r, 2 * r); bot.put([cx - r, y0, cz - r], [1, 0, 0], [0, 0, 1], 2 * r, 2 * r); }
        return g;
      };
      return g;
    };
    /** flat disc facing along the x axis (a ring when bg is transparent) */
    api.ringX = function (parent, bg, border) {
      var d = api.face(parent, bg, border); d.style.borderRadius = '50%';
      d.set = function (x, y, z, r) { return d.put([x, y + r, z - r], [0, 0, 1], [0, -1, 0], 2 * r, 2 * r); };
      return d;
    };
    /** a bar whose end points can be changed later */
    api.line = function (parent, color, thPx, dashed) {
      var g = api.group(parent), s = [el('div', 'sc-bar__s', g), el('div', 'sc-bar__s', g)];
      s.forEach(function (x) { x.style.background = dashed ? 'repeating-linear-gradient(90deg,' + color + ' 0 7px,transparent 7px 12px)' : color; x.style.borderRadius = '3px'; });
      g.set = function (p1, p2) {
        var c1 = api.kit.css(p1), c2 = api.kit.css(p2), d = sub(c2, c1), len = Math.hypot(d[0], d[1], d[2]) || 0.001, u = mul(d, 1 / len);
        var up = Math.abs(u[1]) > 0.98 ? [0, 0, 1] : [0, -1, 0], k = dot(up, u), v = norm(sub(up, mul(u, k))), w = cross(u, v);
        for (var i = 0; i < 2; i++) {
          var e = s[i]; e.style.width = len.toFixed(1) + 'px'; e.style.height = thPx + 'px'; e.style.top = (-thPx / 2) + 'px';
          var B = i === 0 ? v : w, Cx = i === 0 ? w : mul(v, -1);
          e.style.transform = 'matrix3d(' + [u[0], u[1], u[2], 0, B[0], B[1], B[2], 0, Cx[0], Cx[1], Cx[2], 0, c1[0], c1[1], c1[2], 1].map(r2).join(',') + ')';
        }
        return g;
      };
      g.show = function (on) { g.style.display = on ? '' : 'none'; return g; };
      return g;
    };
    /** arrow (shaft + four-barb head), visible from every side. set(from, to) */
    api.arrow = function (parent, color, thPx) {
      var g = api.group(parent), shaft = api.line(g, color, thPx), barbs = [0, 1, 2, 3].map(function () { return api.line(g, color, thPx); });
      g.set = function (p1, p2) {
        var d = sub(p2, p1), len = Math.hypot(d[0], d[1], d[2]);
        if (len * api.S < 5) { g.style.display = 'none'; return g; }
        g.style.display = '';
        var u = mul(d, 1 / len), up = Math.abs(u[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], s1 = norm(cross(u, up)), s2 = cross(u, s1);
        var hl = Math.min(len * 0.45, 13 / api.S), hw = hl * 0.55, back = sub(p2, mul(u, hl));
        shaft.set(p1, p2);
        [s1, mul(s1, -1), s2, mul(s2, -1)].forEach(function (s, i) { barbs[i].set(p2, add(back, mul(s, hw))); });
        return g;
      };
      return g;
    };
    /** a round dot / ball that always faces the camera */
    api.dot = function (parent, color, px, ring) {
      var d = el('i', '');
      d.style.cssText = 'display:block;border-radius:50%;width:' + px + 'px;height:' + px + 'px;background:' + color + ';' + (ring ? 'box-shadow:0 0 0 1.5px rgba(255,255,255,.95);' : '');
      var b = api.kit.bill(parent || base, [0, 0, 0], '', d, 'c');
      b.dot = d; b.at = function (p) { api.kit.moveBill(b, p); return b; };
      b.size = function (s) { d.style.width = d.style.height = s.toFixed(1) + 'px'; };
      b.show = function (on) { b.parentNode.style.display = on ? '' : 'none'; };
      return b;
    };
    api.tag = function (text, bg, anchor) {
      var t = api.kit.pill(base, [0, 0, 0], '', text, null, anchor); t.e.style.background = bg; t.e.style.color = '#fff';
      t.at = function (p) { var c = api.kit.css(p); t.a.style.transform = 'translate3d(' + r2(c[0]) + 'px,' + r2(c[1]) + 'px,' + r2(c[2]) + 'px)'; return t; };
      t.text = function (s) { if (t.e.textContent !== s) t.e.textContent = s; return t; };
      t.show = function (on) { t.e.style.display = on ? '' : 'none'; return t; };
      return t;
    };

    // -------------------------------------------------------------- controls
    (def.trips || []).forEach(function (fn) { trips.push({ e: el('div', 'anim-sc-trip', C.row1), fn: fn }); });
    C.row2.style.flexWrap = 'wrap'; C.row2.style.gap = '6px';
    (def.sliders || []).forEach(function (s) {
      var sl = C.slider(C.row2, s.label, s.min, s.max, s.step, api.P(s.id, s.min), s.show, function (v) {
        if (eng.setParam) { take(); if (s.before) s.before(api); eng.setParam(s.id, v, 'user'); } update();
      });
      sl.wrap.style.flex = '1 1 240px';
      sliders.push({ s: s, sl: sl });
    });
    (def.buttons || []).forEach(function (b) {
      var btn = C.btn(C.row3, b.label, function () { if (!b.cameraOnly) { take(); api.env = eng.buildEnv(eng.values); } b.run(api); update(); }, b.cls || 'anim-sc-b--toggle');
      C.row3.insertBefore(btn, C.viewsEl); toggles.push({ b: b, e: btn });
    });

    function layout() {
      var W = Math.max(280, eng.view.W), H = Math.max(220, eng.view.H);
      api.W = W; api.H = H; api.narrow = W < 520;
      api.S = def.scale(W, H, api.narrow, api);
      api.kit = new Kit(api.S, C);
      base.textContent = ''; C.clearTags(); api.G = {};
      var sh = def.shift ? def.shift(W, H, api.narrow, api) : [0, 0];
      base.style.transform = 'translate(' + sh[0].toFixed(0) + 'px,' + sh[1].toFixed(0) + 'px)';
      api.env = eng.buildEnv(eng.values);
      def.build(api);
      update();
    }
    function update() {
      if (!api.kit) return;
      api.env = eng.buildEnv(eng.values);
      def.update(api, api.env);
      trips.forEach(function (t) {
        var s = t.fn(api.env, api); if (t.e.textContent !== s) t.e.textContent = s;
        // phones hide scene read-outs by default; these labs need the numbers, so keep them in a compact size
        t.e.style.display = api.narrow ? 'flex' : ''; t.e.style.fontSize = api.narrow ? '11px' : ''; t.e.style.padding = api.narrow ? '4px 8px' : '';
      });
      sliders.forEach(function (x) { if (document.activeElement !== x.sl.input) x.sl.set(api.P(x.s.id, x.s.min)); });
      toggles.forEach(function (x) {
        if (x.b.text) { var s = x.b.text(api.env, api); if (x.e.textContent !== s) x.e.textContent = s; }
        if (x.b.on) x.e.classList.toggle('is-on', !!x.b.on(api.env, api));
      });
      C.place();
    }
    function tick(ts) {
      if (!api.shown) return;
      var dt = Math.min(0.05, ((ts - last) / 1000) || 0); last = ts;
      var still = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!still && api.kit && def.frame) { api.t += dt; def.frame(api, api.env, dt); }
      rafId = root.requestAnimationFrame(tick);
    }
    var basePlace = C.place;
    C.place = function () { basePlace(); declutter(); };
    function declutter() {
      if (C.root3d.hidden) return;
      var vis = C.tags.filter(function (t) { return t.e.style.display !== 'none'; }), br = C.box.getBoundingClientRect(), W = br.width;
      var rs = vis.map(function (t) { var r = t.e.getBoundingClientRect(); return { t: t, l: r.left - br.left, tp: r.top - br.top, w: r.width, h: r.height, dx: 0, dy: 0 }; });
      rs.forEach(function (r) { if (r.l < 4) r.dx = 4 - r.l; var rm = r.tp < 380 ? 50 : 4; if (r.l + r.w > W - rm) r.dx = (W - rm) - (r.l + r.w); if (r.tp < 4) r.dy = 4 - r.tp; r.l += r.dx; r.tp += r.dy; });
      rs.sort(function (a, b) { return a.tp - b.tp; });
      for (var i = 1; i < rs.length; i++) for (var j = 0; j < i; j++) {
        var a = rs[j], b = rs[i];
        if (a.l < b.l + b.w + 2 && b.l < a.l + a.w + 2 && a.tp < b.tp + b.h && b.tp < a.tp + a.h) { var push = a.tp + a.h + 3 - b.tp; b.tp += push; b.dy += push; }
      }
      rs.forEach(function (r) {
        if (!r.dx && !r.dy) return;
        var x = parseFloat(r.t.e.style.getPropertyValue('--X')) || 0, y = parseFloat(r.t.e.style.getPropertyValue('--Y')) || 0;
        r.t.e.style.setProperty('--X', (x + r.dx).toFixed(1) + 'px'); r.t.e.style.setProperty('--Y', (y + r.dy).toFixed(1) + 'px');
      });
    }
    var bar = ctx.box.querySelector('.anim-bar');
    function lift(on) { if (bar) { bar.style.position = on ? 'relative' : ''; bar.style.zIndex = on ? '30' : ''; } }
    var baseShow = C.show;
    C.show = function (on) { lift(on); api.shown = !!on; baseShow(on); root.cancelAnimationFrame(rafId); if (on) { update(); last = 0; if (def.frame) rafId = root.requestAnimationFrame(tick); } };
    C.onHide = function () { root.cancelAnimationFrame(rafId); };
    var baseDestroy = C.destroy; C.destroy = function () { api.shown = false; lift(false); root.cancelAnimationFrame(rafId); baseDestroy(); };
    api.relayout = layout;
    layout();
    return { C: C, el: C.root3d, initialView: def.view || [-18, -28], rebuild: layout, onSourceChange: update, destroy: C.destroy };
  }
  function scene(name, defF) { A.register(name, function (cfg, ctx) { var d = defF(cfg, ctx); return make({ viewFront: d.front, viewSide: d.side, viewTop: d.top }, ctx, d); }); }

  var f1 = function (v) { return (+v).toFixed(1); };
  var f2n = function (v) { return String(+(+v).toFixed(2)); };
  function play(api, id) { api.eng.setParam(id, 0, 'user'); api.eng.startClock(id, true); }
  function toggle(api, id) { api.eng.toggleClock(id); }
  function fit(w, h, mw, mh) { return function (W, H) { return Math.min(mw * W / w, mh * H / h); }; }
  var GLASS = 'rgba(148,163,184,.13)', GLASSB = '1.5px solid rgba(51,65,85,.55)', WATER = 'rgba(14,165,233,.22)', WATERT = 'rgba(14,165,233,.42)';

  var GHOST = 'rgba(100,116,139,.75)';
  function wire(a, x0, x1, y0, y1, z0, z1, col, th, dashed) {
    var P = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]];
    [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(function (e) { a.line(a.base, col, th || 2, dashed).set(P[e[0]], P[e[1]]); });
  }
  function beam(a, x0, x1, y) { a.box(a.base, '#64748b', '#475569', '1px solid #334155').set(x0, x1, y, y + 0.08, -0.16, 0.16); }


  var BT = function (id, label, vals) { return { label: label, run: function (a) { a.set(id, (Math.round(a.P(id, 0)) + 1) % vals.length); }, text: function (e) { return label + ': ' + vals[Math.round(e[id])]; } }; };
  var TB = function (id, label) { return { label: label, run: function (a) { a.set(id, a.P(id, 0) > 0.5 ? 0 : 1); }, on: function (e) { return e[id] > 0.5; }, text: function (e) { return label + (e[id] > 0.5 ? ': on' : ': off'); } }; };

  // ---- M1 Leslie cube ----------------------------------------------------
  scene('g10-leslie', function () {
    var NAMES = ['Dull black', 'Shiny black', 'White', 'Silver'], BG = ['#111827', '#475569', '#f8fafc', '#cbd5e1'];
    return {
      view: [-22, -35], scale: fit(2.4, 2.5, 0.86, 0.8),
      sliders: [{ id: 'Tw', label: 'Water', min: 40, max: 90, step: 10, show: function (v) { return v.toFixed(0) + ' °C'; } }],
      buttons: [BT('face', 'Face', NAMES)],
      trips: [function (e) { return NAMES[Math.round(e.face)] + ': ' + Math.round(e.pwr) + ' W/m²'; }, function () { return 'Same temperature on all faces'; }],
      build: function (a) {
        var s = 0.5, G = a.G;
        a.face(a.base, BG[0]).put([-s, s, s], [1, 0, 0], [0, -1, 0], 1, 1);
        a.face(a.base, BG[1], '1px solid #0f172a').put([s, s, s], [0, 0, -1], [0, -1, 0], 1, 1);
        a.face(a.base, BG[2], '1px solid #94a3b8').put([s, s, -s], [-1, 0, 0], [0, -1, 0], 1, 1);
        a.face(a.base, 'linear-gradient(120deg,#e2e8f0,#94a3b8 45%,#f8fafc 55%,#94a3b8)', '1px solid #64748b').put([-s, s, -s], [0, 0, 1], [0, -1, 0], 1, 1);
        a.face(a.base, '#b45309').put([-s, s, -s], [1, 0, 0], [0, 0, 1], 1, 1);
        a.face(a.base, '#334155').put([-s, -s, -s], [1, 0, 0], [0, 0, 1], 1, 1);
        var at = [[0, -0.66, 0.5], [0.5, -0.66, 0], [0, -0.66, -0.5], [-0.5, -0.66, 0]];
        G.tags = NAMES.map(function (n, i) { return a.tag(n, '#1F3A5F', 'd').at(at[i]); });
        G.ar = a.arrow(a.base, '#C0392B', 6);
      },
      update: function (a, e) {
        var f = Math.round(e.face), dir = [[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]][f], len = 0.15 + Math.min(1, e.pwr / 500) * 0.7;
        a.G.ar.set(mul(dir, 0.55), mul(dir, 0.55 + len));
        a.G.tags.forEach(function (t, i) { t.e.style.background = i === f ? '#C0392B' : '#1F3A5F'; t.show(!a.narrow || i === f); });
      }
    };
  });

  // ---- M2 vacuum flask cut-away ------------------------------------------
  scene('g10-flask', function () {
    return {
      view: [-14, -12], scale: fit(2.4, 2.4, 0.84, 0.82),
      sliders: [{ id: 'hr', label: 'Hours', min: 0, max: 6, step: 0.5, show: function (v) { return v.toFixed(1); } }],
      buttons: [TB('stop', 'Stopper'), TB('vac', 'Vacuum'), TB('silv', 'Silvering')],
      trips: [function (e) { return 'Drink ' + f1(e.Tc) + ' °C'; }, function () { return 'ILLUSTRATIVE'; }],
      build: function (a) {
        var G = a.G, i;
        function half(r, y0, y1, bg, border) {
          var out = [], n = 9;
          for (i = 0; i < n; i++) {
            var a0 = PI + PI * i / n, a1 = PI + PI * (i + 1) / n, p = [r * Math.cos(a0), y1, r * Math.sin(a0)];
            var c = [r * (Math.cos(a1) - Math.cos(a0)), 0, r * (Math.sin(a1) - Math.sin(a0))];
            out.push(a.face(a.base, bg, border).put(p, c, [0, -1, 0], Math.hypot(c[0], c[2]) * 1.04, y1 - y0));
          }
          return out;
        }
        half(0.72, -0.85, 0.7, 'rgba(71,85,105,.85)');
        G.outer = half(0.58, -0.72, 0.68, '#cbd5e1');
        G.inner = half(0.42, -0.6, 0.66, '#e2e8f0');
        G.liq = a.cylY(a.base, 14, 'rgba(217,119,6,.75)', 'rgba(180,83,9,.85)'); G.liq.set(0, -0.56, 0.42, 0, 0.34);
        G.cork = a.cylY(a.base, 14, '#92400e', '#78350f'); G.cork.set(0, 0.68, 0.92, 0, 0.36);
        a.box(a.base, '#334155', '#1e293b').set(-0.2, 0.2, -0.86, -0.74, -0.2, 0.2);
        G.tv = a.tag('', '#0E7C86', 'r'); G.ts = a.tag('', '#475569', 'l');
        a.tag('outer case', '#334155', 'l').at([-0.74, -0.45, 0]); a.tag('hot drink', '#92400e', 'd').at([0, 0.05, 0.36]);
        a.tag('support', '#1e293b', 'd').at([0, -0.98, 0.2]); G.tk = a.tag('stopper', '#78350f', 'd').at([0, 1.05, 0]);
      },
      update: function (a, e) {
        var G = a.G, vac = e.vac > 0.5, sv = e.silv > 0.5, st = e.stop > 0.5;
        var col = sv ? 'linear-gradient(90deg,#f8fafc,#94a3b8,#f8fafc)' : 'rgba(125,211,252,.45)';
        G.outer.forEach(function (f) { f.style.background = col; }); G.inner.forEach(function (f) { f.style.background = col; });
        G.cork.style.display = st ? '' : 'none'; G.tk.show(st);
        G.tv.text(vac ? 'vacuum gap' : 'air in gap').at([0.52, 0.4, 0]);
        G.ts.text(sv ? 'silvered walls' : 'plain glass').at([-0.55, 0.25, 0]);
      }
    };
  });

  // ---- M3 room convection -------------------------------------------------
  scene('g10-room', function () {
    function path(e, u) {
      var cool = e.dev > 0.5, high = e.ht > 0.5, good = cool === high, ang = 2 * PI * u;
      if (good) { var s = cool ? -1 : 1; return [-0.85 + 0.85 * (1 - Math.cos(ang)), s * -0.55 * Math.cos(ang + PI / 2) * 1, 0]; }
      return [-0.85 + 0.85 * (1 - Math.cos(ang)), (high ? 0.5 : -0.5) + 0.12 * Math.sin(ang), 0];
    }
    function place(a, e) {
      for (var i = 0; i < a.G.d.length; i++) {
        var lane = i % 3, p = path(e, ((i / a.G.d.length) * 3 + a.t * 0.08) % 1);
        a.G.d[i].at([p[0], p[1], (lane - 1) * 0.35]);
      }
    }
    return {
      view: [-16, -26], scale: fit(2.7, 2.0, 0.88, 0.82),
      buttons: [BT('dev', 'Device', ['heater', 'cooler']), BT('ht', 'Height', ['floor', 'ceiling'])],
      trips: [function (e) { return (e.dev > 0.5) === (e.ht > 0.5) ? 'Full loop: whole room' : 'Air stays in one layer'; }, function () { return 'ILLUSTRATIVE'; }],
      build: function (a) {
        var G = a.G, i;
        wire(a, -1.1, 1.1, -0.75, 0.75, -0.6, 0.6, GHOST, 2);
        a.face(a.base, 'rgba(180,83,9,.25)').put([-1.1, -0.75, -0.6], [1, 0, 0], [0, 0, 1], 2.2, 1.2);
        G.dv = a.box(a.base, '#C0392B', '#991b1b'); G.tg = a.tag('', '#1F3A5F', 'l'); G.d = [];
        for (i = 0; i < 24; i++) G.d.push(a.dot(a.base, '#0E7C86', 9, true));
      },
      update: function (a, e) {
        var y = e.ht > 0.5 ? 0.45 : -0.75, cool = e.dev > 0.5;
        a.G.dv.set(-1.1, -0.9, y, y + 0.3, -0.35, 0.35);
        a.G.dv.faces.forEach(function (f) { f.style.background = cool ? '#2563eb' : '#C0392B'; });
        a.G.tg.text(cool ? 'cooler' : 'heater').at([-1.12, y > 0 ? y - 0.14 : y + 0.42, 0.35]);
        place(a, e);
      },
      frame: place
    };
  });

  // ---- M4 Earth cut-away ---------------------------------------------------
  scene('g10-earth', function () {
    var L4 = [['crust', 1.0, '#92400e'], ['mantle', 0.93, '#ea580c'], ['outer core: liquid', 0.55, '#f59e0b'], ['inner core: solid', 0.2, '#fde68a']];
    return {
      view: [-4, -14], scale: fit(2.7, 2.3, 0.86, 0.82),
      sliders: [{ id: 'my', label: 'Time', min: 0, max: 10, step: 0.5, show: function (v) { return v.toFixed(1) + ' Myr'; } }, { id: 'sp', label: 'Speed', min: 2, max: 10, step: 1, show: function (v) { return v.toFixed(0) + ' cm/yr'; } }],
      trips: [function (e) { return 'Plate moved ' + Math.round(e.km) + ' km'; }, function () { return 'Not to scale'; }],
      build: function (a) {
        var G = a.G;
        L4.forEach(function (q, i) {
          var r = q[1], d = a.face(a.base, q[2]); d.put([-r, r, i * 0.012], [1, 0, 0], [0, -1, 0], 2 * r, 2 * r); d.style.borderRadius = '50%';
        });
        a.tag('crust', '#92400e', 'd').at([-0.85, 0.75, 0.1]); a.tag('mantle', '#c2410c', 'd').at([0, 0.72, 0.1]);
        a.tag('outer core: liquid', '#b45309', 'd').at([0, 0.38, 0.1]); a.tag('inner core: solid', '#78350f', 'd').at([0, -0.05, 0.1]);
        G.d = []; for (var i = 0; i < 16; i++) G.d.push(a.dot(a.base, '#fff', 7, false));
        G.m = a.dot(a.base, '#1F3A5F', 13, true); G.tm = a.tag('marker on plate', '#1F3A5F', 'd');
      },
      update: function (a, e) {
        var th = PI / 2 - (e.km / 1000) * 1.4;
        var p = [1.04 * Math.cos(th), 1.04 * Math.sin(th), 0.08]; a.G.m.at(p); a.G.tm.at([p[0] * 1.2, p[1] * 1.14, 0.1]);
        this.frameDots(a);
      },
      frameDots: function (a) {
        for (var i = 0; i < 16; i++) {
          var side = i < 8 ? -1 : 1, u = ((i % 8) / 8 + a.t * 0.07) % 1, g = 2 * PI * u;
          a.G.d[i].at([side * (0.72 + 0.14 * Math.cos(g)), -0.1 - 0.22 * Math.sin(g) * side * side, 0.09]);
        }
      },
      frame: function (a) { this.frameDots(a); }
    };
  });

  // ---- M5 plate boundaries --------------------------------------------------
  scene('g10-plates', function () {
    return {
      view: [-26, -24], scale: fit(2.8, 2.0, 0.88, 0.82),
      sliders: [{ id: 'am', label: 'Movement', min: 0, max: 1, step: 0.05, show: f2n }],
      buttons: [BT('mv', 'Motion', ['apart', 'together', 'sideways'])],
      trips: [function (e) { return ['Ridge and new crust', 'Trench and mountains', 'Earthquake fault'][Math.round(e.mv)]; }],
      build: function (a) {
        var G = a.G;
        a.box(a.base, '#ea580c', '#c2410c').set(-1.2, 1.2, -0.75, -0.3, -0.55, 0.55);
        G.l = a.box(a.base, '#a8a29e', '#78716c', '1px solid #44403c'); G.r = a.box(a.base, '#93c5fd', '#3b82f6', '1px solid #1e40af');
        G.x = a.box(a.base, '#C0392B', '#991b1b'); G.tg = a.tag('', '#1F3A5F', 'd');
        a.tag('solid mantle', '#7c2d12', 'd').at([0, -0.6, 0.58]);
      },
      update: function (a, e) {
        var G = a.G, m = Math.round(e.mv), am = e.am, gap = m === 0 ? 0.28 * am : 0, dz = m === 2 ? 0.28 * am : 0, dip = m === 1 ? 0.22 * am : 0;
        G.l.set(-1.1, -gap, -0.3, -0.05, -0.45 + dz, 0.45 + dz);
        G.r.set(gap, 1.1, -0.3 - dip, -0.05 - dip, -0.45 - dz, 0.45 - dz);
        if (m === 0) G.x.set(-gap, gap, -0.3, -0.14, -0.45, 0.45);
        else if (m === 1) G.x.set(-0.42, -0.05, -0.05, -0.05 + 0.4 * am, -0.45, 0.45);
        else G.x.set(-0.015, 0.015, -0.3, -0.03, -0.75, 0.75);
        G.x.style.display = am > 0.02 ? '' : 'none';
        G.tg.text(['new crust', 'mountains', 'fault'][m]).at([m === 1 ? -0.25 : 0, m === 1 ? 0.55 : 0.2, 0]);
        G.tg.show(am > 0.02);
      }
    };
  });
})(typeof window !== 'undefined' ? window : this);
