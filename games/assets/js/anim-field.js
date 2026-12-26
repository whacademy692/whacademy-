/**
 * anim-field.js — W.H. Academy · Animation Lab (electric field add-on, FBISE Class 10 Physics Unit 15)
 * Loaded after anim-scenes.js. Registers one CSS-3D model; it changes no existing model.
 * Field directions come from the vector sum of point charges. Sizes are ILLUSTRATIVE.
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

  // ---- M1 charges and field in 3D -----------------------------------------
  scene('g10-field3d', function () {
    var NAMES = ['Single +', 'Single -', 'Dipole', 'Two like', 'Plates'];
    var SETS = [[[1, 0, 0, 0]], [[-1, 0, 0, 0]], [[1, -0.6, 0, 0], [-1, 0.6, 0, 0]], [[1, -0.6, 0, 0], [1, 0.6, 0, 0]]];
    var POS = 'var(--anim-c-bad, #C0392B)', NEG = 'var(--anim-c-flow, #0E7C86)', LINE = 'var(--anim-c-str, #64748b)';
    function seeds() {
      var out = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], k = 0.577;
      [-1, 1].forEach(function (x) { [-1, 1].forEach(function (y) { [-1, 1].forEach(function (z) { out.push([k * x, k * y, k * z]); }); }); });
      return out;
    }
    function trace(set, q0, d) {
      var p = [q0[1] + 0.1 * d[0], q0[2] + 0.1 * d[1], q0[3] + 0.1 * d[2]], sg = q0[0] > 0 ? 1 : -1, pts = [p], i, j, e, r, dx, m;
      for (i = 0; i < 90; i++) {
        e = [0, 0, 0];
        for (j = 0; j < set.length; j++) {
          dx = [p[0] - set[j][1], p[1] - set[j][2], p[2] - set[j][3]];
          r = Math.pow(dx[0] * dx[0] + dx[1] * dx[1] + dx[2] * dx[2], 1.5) + 1e-9;
          e = add(e, mul(dx, set[j][0] / r));
        }
        m = Math.hypot(e[0], e[1], e[2]); if (m < 1e-6) break;
        p = add(p, mul(e, sg * 0.05 / m)); pts.push(p);
        if (Math.hypot(p[0], p[1], p[2]) > 1.25) break;
        if (set.some(function (c) { return c[0] * q0[0] < 0 && Math.hypot(p[0] - c[1], p[1] - c[2], p[2] - c[3]) < 0.1; })) break;
      }
      return pts;
    }
    return {
      view: [-24, -30], scale: fit(2.7, 2.5, 0.88, 0.82),
      sliders: [],
      buttons: [BT('pre', 'Preset', NAMES)],
      trips: [function (e) { return ['Lines leave a + charge', 'Lines enter a - charge', 'From + to -', 'Zero field at the middle', 'Uniform field'][Math.round(e.pre)]; }],
      build: function (a) { a.G.host = a.group(a.base); a.G.last = -1; a.G.tg = a.tag('', '#1F3A5F', 'd'); },
      update: function (a, e) {
        var k = Math.round(e.pre), G = a.G;
        if (k === G.last) return;
        G.last = k; G.host.textContent = '';
        if (k === 4) {
          [[0.6, POS], [-0.6, NEG]].forEach(function (pl) { a.box(G.host, pl[1], pl[1]).set(-0.8, 0.8, pl[0] - 0.02, pl[0] + 0.02, -0.55, 0.55).style.opacity = ''; });
          [-0.55, 0, 0.55].forEach(function (x) { [-0.35, 0.35].forEach(function (z) { a.arrow(G.host, LINE, 3).set([x, 0.56, z], [x, -0.56, z]); }); });
        } else {
          var set = SETS[k], from = set.filter(function (c) { return c[0] > 0; });
          if (!from.length) from = set;
          var sinks = from.length < set.length ? set.filter(function (c) { return c[0] < 0; }) : [];
          from.concat(sinks).forEach(function (c) {
            seeds().forEach(function (d) {
              var pts = trace(set, c, d), step = 6, i, mid = Math.floor(pts.length / 2), end = pts[pts.length - 1];
              // from a sink keep only the lines that come from far away; the rest are already drawn from the + charge
              if (sinks.indexOf(c) >= 0 && from.some(function (q) { return Math.hypot(end[0] - q[1], end[1] - q[2], end[2] - q[3]) < 0.1; })) return;
              for (i = 0; i + 1 < pts.length; i += step) a.line(G.host, LINE, 2).set(pts[i], pts[Math.min(i + step, pts.length - 1)]);
              var u = pts[mid], v = pts[Math.min(mid + 4, pts.length - 1)];
              if (u !== v) a.arrow(G.host, LINE, 2).set(c[0] > 0 ? u : v, add(c[0] > 0 ? u : v, mul(norm(c[0] > 0 ? sub(v, u) : sub(u, v)), 0.16)));
            });
          });
          set.forEach(function (c) { var d = a.dot(G.host, c[0] > 0 ? POS : NEG, 22, true); d.at([c[1], c[2], c[3]]); d.dot.textContent = c[0] > 0 ? '+' : '\u2212'; d.dot.style.cssText += ';color:#fff;font:700 16px/22px sans-serif;text-align:center'; });
        }
        G.tg.text(NAMES[k]).at([0, 1.05, 0]);
      }
    };
  });
})(typeof window !== 'undefined' ? window : this);
