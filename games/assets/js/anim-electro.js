/**
 * anim-electro.js — W.H. Academy · Animation Lab (electrostatics add-on, Federal Class 11 Physics, unit 10)
 * ----------------------------------------------------------------------------
 * Loaded after anim-wave.js. It ADDS one shape type and five CSS-3D models; it does not change any existing one.
 *
 * Shape:
 *   efield  electric field lines of up to two point charges, traced numerically
 *           (q1, q2 = charges in units, x1, x2 = world x positions, y = world y, box = [x, y, w, h] the lines are clipped to,
 *            sep = 1 draws each charge alone to show why separate sets would have to cross)
 *
 * ILLUSTRATIVE: the pictures are teaching models, not measurements. k = 1 is used for the drawings.
 * ----------------------------------------------------------------------------
 */
(function (root) {
  'use strict';

  var A = root.WHA_Anim;
  if (!A || !A.SHAPES) { if (root.console) root.console.warn('[anim] anim-electro.js needs the animation engine'); return; }
  var SHAPES = A.SHAPES, H = A.helpers, svg = H.svg, f2 = H.f2;

  /** field of the listed charges at (px, py): returns [Ex, Ey]. charges: [{q, x, y}] */
  function fieldAt(ch, px, py) {
    var ex = 0, ey = 0, i;
    for (i = 0; i < ch.length; i++) {
      var dx = px - ch[i].x, dy = py - ch[i].y, r2 = Math.max(dx * dx + dy * dy, 1e-4), r = Math.sqrt(r2), k = ch[i].q / r2;
      ex += k * dx / r; ey += k * dy / r;
    }
    return [ex, ey];
  }

  /** one field line from (x0, y0). dir = +1 follows E, -1 goes against it. Stops at another charge, outside the box, or at a neutral point */
  function trace(ch, from, x0, y0, dir, box) {
    var pts = [[x0, y0]], x = x0, y = y0, ds = 0.07, n, i;
    for (n = 0; n < 1100; n++) {
      var e = fieldAt(ch, x, y), m = Math.hypot(e[0], e[1]);
      if (m < 2e-4) break;
      var hx = x + 0.5 * ds * dir * e[0] / m, hy = y + 0.5 * ds * dir * e[1] / m, e2 = fieldAt(ch, hx, hy), m2 = Math.hypot(e2[0], e2[1]);
      if (m2 < 2e-4) break;
      x += ds * dir * e2[0] / m2; y += ds * dir * e2[1] / m2;
      pts.push([x, y]);
      if (x < box[0] || x > box[0] + box[2] || y < box[1] || y > box[1] + box[3]) break;
      var hit = false;
      for (i = 0; i < ch.length; i++) if (i !== from && Math.hypot(x - ch[i].x, y - ch[i].y) < 0.26) { pts.push([ch[i].x, ch[i].y]); hit = true; break; }
      if (hit) break;
    }
    return pts;
  }

  /** all lines for a set of charges (each in 'own' list may start lines); returns [{pts, dir}] */
  function allLines(ch, startFrom, dir, offsetMode, box) {
    var out = [], c, j;
    startFrom.forEach(function (ci) {
      var q = Math.abs(ch[ci].q), N = Math.max(4, Math.round(8 * q)), off = offsetMode ? Math.PI / N : 0;
      for (j = 0; j < N; j++) {
        var a = off + 2 * Math.PI * j / N, sx = ch[ci].x + 0.28 * Math.cos(a), sy = ch[ci].y + 0.28 * Math.sin(a);
        out.push({ pts: trace(ch, ci, sx, sy, dir, box), dir: dir, ci: ci });
      }
    });
    return out;
  }

  SHAPES.efield = function (def, eng, node, where) {
    var cq1 = eng.cx(def.q1, where + '.q1', 0), cq2 = eng.cx(def.q2, where + '.q2', 0), cx1 = eng.cx(def.x1, where + '.x1', 0), cx2 = eng.cx(def.x2, where + '.x2', 0);
    var csep = def.sep !== undefined ? eng.cx(def.sep, where + '.sep', 0) : null;
    var yw = def.y, box = def.box || [0.5, 6.4, 11.9, 8.0];
    var g = svg('g', {}, node.g), lines = [], els = [], last = '';
    var colMain = eng.roleCss(def.role || 'field', where), colPos = eng.roleCss('pos', where), colNeg = eng.roleCss('neg', where);

    function clear() { while (g.firstChild) g.removeChild(g.firstChild); els = []; }

    function rebuild(q1, q2, x1, x2, sep) {
      var ch = [], i;
      if (q1 !== 0) ch.push({ q: q1, x: x1, y: yw });
      if (q2 !== 0) ch.push({ q: q2, x: x2, y: yw });
      lines = [];
      if (!ch.length) return;
      if (sep) {
        ch.forEach(function (c, k) {
          var one = [c], L = allLines(one, [0], c.q > 0 ? 1 : -1, true, box);
          L.forEach(function (l) { l.col = (c === ch[0] && q1 !== 0 && c.x === x1) ? colPos : colNeg; l.dash = true; });
          lines = lines.concat(L);
        });
        return;
      }
      var pos = [], neg = [];
      ch.forEach(function (c, k) { (c.q > 0 ? pos : neg).push(k); });
      var like = ch.length === 2 && ch[0].q * ch[1].q > 0;
      var L = pos.length ? allLines(ch, pos, 1, like || ch.length === 1, box) : allLines(ch, neg, -1, like || ch.length === 1, box);
      L.forEach(function (l) { l.col = colMain; });
      lines = L;
    }

    function arrowAt(pts, dir) {
      var n = pts.length; if (n < 12) return null;
      var m = Math.max(5, Math.min(n - 6, Math.floor(n * 0.42))), a = pts[m - 2], b = pts[m + 2];
      var tx = (b[0] - a[0]) * dir, ty = (b[1] - a[1]) * dir, tl = Math.hypot(tx, ty) || 1;
      return { x: pts[m][0], y: pts[m][1], tx: tx / tl, ty: ty / tl };
    }

    return {
      update: function (c) {
        var env = c.env, q1 = Math.round(cq1(env)), q2 = Math.round(cq2(env)), x1 = cx1(env), x2 = cx2(env), sep = csep ? csep(env) > 0.5 : false;
        var key = [q1, q2, f2(x1), f2(x2), sep ? 1 : 0].join('|');
        if (key !== last) { last = key; clear(); rebuild(q1, q2, x1, x2, sep); }
        // (re)draw in screen space every time the stage is resized or panned
        var sc = c.map(0, 0), sc1 = c.map(1, 0), scale = Math.abs(sc1[0] - sc[0]) || 1;
        while (g.firstChild) g.removeChild(g.firstChild);
        lines.forEach(function (l) {
          var d = '', i, p, step = l.pts.length > 400 ? 2 : 1;
          for (i = 0; i < l.pts.length; i += step) { p = c.map(l.pts[i][0], l.pts[i][1]); d += (i ? 'L' : 'M') + f2(p[0]) + ' ' + f2(p[1]); }
          var path = svg('path', { d: d }, g);
          path.style.fill = 'none'; path.style.stroke = l.col; path.style.strokeWidth = 'calc(var(--anim-sw, 1) * 1.8px)'; path.style.strokeLinecap = 'round';
          if (l.dash) { path.style.strokeDasharray = '6 5'; path.style.strokeOpacity = '0.85'; }
          var ar = arrowAt(l.pts, l.dir);
          if (ar) {
            var P = c.map(ar.x, ar.y), Q = c.map(ar.x + ar.tx, ar.y + ar.ty), vx = Q[0] - P[0], vy = Q[1] - P[1], vl = Math.hypot(vx, vy) || 1; vx /= vl; vy /= vl;
            var s = 5.5, tri = svg('polygon', { points: [[P[0] + vx * s, P[1] + vy * s], [P[0] - vx * s - vy * s * 0.75, P[1] - vy * s + vx * s * 0.75], [P[0] - vx * s + vy * s * 0.75, P[1] - vy * s - vx * s * 0.75]].map(function (a) { return f2(a[0]) + ',' + f2(a[1]); }).join(' ') }, g);
            tri.style.fill = l.col; tri.style.stroke = 'none';
          }
        });
      }
    };
  };

  root.WHA_Electro = { fieldAt: fieldAt, trace: trace };
})(typeof window !== 'undefined' ? window : this);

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
    if (def.viewNames) def.viewNames.forEach(function (n, i) { if (C.viewsEl.children[i] && n) C.viewsEl.children[i].textContent = n; });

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



  // ====================================================================== helpers for the wave scenes
  var f1 = function (v) { return (+v).toFixed(1); };
  var f2s = function (v) { return (+v).toFixed(2); };
  var f3s = function (v) { return (+v).toFixed(3); };
  function sig3(v) {
    v = +v; if (!isFinite(v)) return '–'; if (v === 0) return '0';
    var a = Math.abs(v);
    if (a >= 1000 || a < 0.01) return v.toExponential(2).replace('e+', '×10^').replace('e-', '×10^−');
    return v.toPrecision(3);
  }
  function fit(w, h, mw, mh) { return function (W, H) { return Math.min(mw * W / w, mh * H / h); }; }
  function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function togg(id) { return function (a) { a.set(id, a.P(id, 0) > 0.5 ? 0 : 1); }; }
  function flag(id) { return function (e) { return e[id] > 0.5; }; }
  var GHOST = 'rgba(100,116,139,.75)', TEAL = '#0e7c86', AMBER = '#d97706', RED = '#dc2626', BLUE = '#2563eb', MAG = '#c026d3', NAVY = '#1f3a5f', GREEN = '#16a34a';
  function circle(a, parent, cx, cy, cz, r, plane, color, bg, th) {
    var d = a.face(parent, bg || 'transparent', (th || 2) + 'px solid ' + color); d.style.borderRadius = '50%';
    if (plane === 'x') d.put([cx, cy + r, cz - r], [0, 0, 1], [0, -1, 0], 2 * r, 2 * r);
    else if (plane === 'y') d.put([cx - r, cy, cz - r], [1, 0, 0], [0, 0, 1], 2 * r, 2 * r);
    else d.put([cx - r, cy + r, cz], [1, 0, 0], [0, -1, 0], 2 * r, 2 * r);
    return d;
  }
  function badge(text) { return function () { return text; }; }
  function canvasBill(a, w, h, p) {
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.style.cssText = 'display:block;width:' + w + 'px;height:' + h + 'px;background:rgba(255,255,255,.88);border:1px solid rgba(71,85,105,.5);border-radius:6px';
    var b = a.kit.bill(a.base, p, '', cv, 'c'); b.cv = cv; b.ctx = cv.getContext('2d'); return b;
  }

  // ====================================================================== electrostatics scenes
  var SCALE_NOTE = 'ILLUSTRATIVE';
  function qcol(q) { return q > 0 ? '#dc2626' : (q < 0 ? '#2563eb' : '#94a3b8'); }
  function sgn(q) { return q > 0 ? '+' : (q < 0 ? '−' : ''); }
  function fnum(v, d) { return (+v).toFixed(d); }
  function ease(cur, tgt, dt, tau) { return cur + (tgt - cur) * Math.min(1, dt / tau); }
  function badgeTag(a, p) { var t = a.tag(SCALE_NOTE, '#64748b', 'c'); t.at(p); return t; }

  // ================================================================ M1 Coulomb bench
  scene('el-coulomb', function () {
    var X0 = -2.7, PER = 9;     // left sphere is fixed; 1 m = 9 scene units on the ruler
    function lenOf(e, sep) { var l = 0.2 + (e.len - 0.35) * 0.55; return e.att > 0.5 ? Math.min(l, 0.42 * sep) : l; }
    return {
      view: [-24, -22], front: [-24, -22], side: [-4, 0], top: [-88, 0], viewNames: ['Angled', 'Front', 'Top'], scale: fit(7.0, 3.9, 0.94, 0.8),
      shift: function (W, H, narrow, a) { return [0, a.S * 1.5]; },
      sliders: [
        { id: 'q1', label: 'Charge q₁', min: -5, max: 5, step: 1, show: function (v) { return (v > 0 ? '+' : '') + v.toFixed(0) + ' µC'; } },
        { id: 'q2', label: 'Charge q₂', min: -5, max: 5, step: 1, show: function (v) { return (v > 0 ? '+' : '') + v.toFixed(0) + ' µC'; } },
        { id: 'r', label: 'Distance r', min: 0.1, max: 0.6, step: 0.05, show: function (v) { return v.toFixed(2) + ' m'; } }
      ],
      buttons: [{ label: 'Wrong: bigger charge, bigger force', run: togg('wr'), on: flag('wr') }],
      trips: [
        function (e) { return 'F = ' + f2s(e.F) + ' N on each sphere'; },
        function (e) { return e.rep > 0.5 ? 'like charges: repel' : (e.att > 0.5 ? 'unlike charges: attract' : 'one charge is zero: no force'); },
        function (e) { return e.wr > 0.5 ? 'the two arrows are always equal' : 'r = ' + f2s(e.r) + ' m, 1/r² law'; }
      ],
      build: function (a) {
        var G = a.G, i;
        G.bench = a.box(a.base, '#d6b98c', '#b08d5c', '1px solid #6b4f2a'); G.bench.set(-3.2, 3.2, -0.22, 0, -0.6, 0.6);
        G.ruler = a.face(a.base, 'rgba(254,243,199,.95)', '1px solid #a16207'); G.ruler.put([X0, 0.004, 0.52], [1, 0, 0], [0, 0, 1], 0.6 * PER, 0.2);
        G.tick = []; for (i = 0; i <= 6; i++) { var t = a.line(a.base, '#78350f', 1.5); t.set([X0 + i * 0.1 * PER, 0.006, 0.52], [X0 + i * 0.1 * PER, 0.006, 0.52 + (i % 5 ? 0.1 : 0.17)]); G.tick.push(t); }
        G.tk0 = a.tag('0', '#78350f', 'c'); G.tk0.at([X0, 0.02, 0.9]); G.tk6 = a.tag('0.6 m', '#78350f', 'c'); G.tk6.at([X0 + 0.6 * PER, 0.02, 0.9]);
        G.p1 = a.line(a.base, '#64748b', 3); G.p2 = a.line(a.base, '#64748b', 3);
        G.s1 = a.dot(a.base, '#dc2626', 20, true); G.s2 = a.dot(a.base, '#dc2626', 20, true);
        G.dim = a.line(a.base, '#334155', 2, true);
        G.f1 = a.arrow(a.base, '#d97706', 4); G.f2 = a.arrow(a.base, '#d97706', 4);
        G.w1 = a.arrow(a.base, '#ef4444', 3); G.w2 = a.arrow(a.base, '#ef4444', 3);
        G.t1 = a.tag('q₁', '#475569', 'c'); G.t2 = a.tag('q₂', '#475569', 'c'); G.tr = a.tag('r', '#334155', 'c'); G.tF = a.tag('F', '#b45309', 'c'); G.tw = a.tag('✗ unequal arrows: impossible', '#b91c1c', 'c');
        G.gw = a.narrow ? 190 : 230; G.gh = a.narrow ? 92 : 112; G.gr = canvasBill(a, G.gw, G.gh, [0, 2.55, -0.55]); G.key = '';
        G.bd = badgeTag(a, [0, 3.35, -0.55]); G.bd.text('Force F against r, arrows on a log scale');
      },
      update: function (a, e) {
        var G = a.G, q1 = e.q1, q2 = e.q2, r = e.r, sep = r * PER, x1 = X0, x2 = X0 + sep, rd1 = 0.2 + 0.04 * Math.abs(q1), rd2 = 0.2 + 0.04 * Math.abs(q2), S = a.S;
        G.s1.at([x1, rd1, 0]); G.s2.at([x2, rd2, 0]); G.s1.size(2 * rd1 * S); G.s2.size(2 * rd2 * S);
        G.s1.dot.style.background = qcol(q1); G.s2.dot.style.background = qcol(q2);
        G.p1.set([x1, 0, 0], [x1, rd1, 0]); G.p2.set([x2, 0, 0], [x2, rd2, 0]);
        G.dim.set([x1, 0.02, 0.38], [x2, 0.02, 0.38]); G.tr.text('r = ' + f2s(r) + ' m').at([(x1 + x2) / 2, 0.02, 0.62]);
        G.t1.text('q₁ = ' + (q1 > 0 ? '+' : '') + q1 + ' µC').at([x1, rd1 * 2 + 0.3, 0]); G.t2.text('q₂ = ' + (q2 > 0 ? '+' : '') + q2 + ' µC').at([x2, rd2 * 2 + 0.3, 0]);
        var on = e.F > 0.0001, L = lenOf(e, sep), d = e.d;
        G.f1.style.display = G.f2.style.display = on ? '' : 'none';
        if (on) { G.f1.set([x1, 0.95 * rd1 + 0.05, 0.04], [x1 - d * L, 0.95 * rd1 + 0.05, 0.04]); G.f2.set([x2, 0.95 * rd2 + 0.05, 0.04], [x2 + d * L, 0.95 * rd2 + 0.05, 0.04]); }
        G.tF.show(on).text('F = ' + f2s(e.F) + ' N each').at([(x1 + x2) / 2, 1.38, 0.04]);
        var wr = e.wr > 0.5 && on; G.w1.style.display = G.w2.style.display = wr ? '' : 'none'; G.tw.show(wr);
        if (wr) {
          var big = e.big, k1 = big === 1 ? 1.6 : 0.5, k2 = big === 2 ? 1.6 : 0.5, y3 = 0.95;
          G.w1.set([x1, y3, 0.04], [x1 - d * L * k1, y3, 0.04]); G.w2.set([x2, y3, 0.04], [x2 + d * L * k2, y3, 0.04]); G.tw.at([(x1 + x2) / 2, 1.72, 0.04]);
        }
        var key = [q1, q2, fnum(r, 2)].join('|');
        if (key !== G.key) { G.key = key; this.graph(a, e); }
      },
      graph: function (a, e) {
        var G = a.G, c = G.gr.ctx, w = G.gw, h = G.gh, pl = 30, pr = 8, pt = 8, pb = 20, p = Math.abs(e.q1 * e.q2) * 0.009, fm = p / 0.01, i;
        c.clearRect(0, 0, w, h); c.font = '10px sans-serif'; c.fillStyle = '#475569'; c.strokeStyle = '#475569'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(pl, pt); c.lineTo(pl, h - pb); c.lineTo(w - pr, h - pb); c.stroke();
        c.fillText('F (N)', 2, 10); c.fillText('r (m)', w - 34, h - 4); c.fillText('0.1', pl - 6, h - 9); c.fillText('0.6', w - pr - 16, h - 9);
        function X(r) { return pl + (r - 0.1) / 0.5 * (w - pl - pr); } function Y(f) { return h - pb - (fm > 0 ? f / fm : 0) * (h - pb - pt); }
        c.strokeStyle = '#7c3aed'; c.lineWidth = 2; c.beginPath();
        for (i = 0; i <= 60; i++) { var r = 0.1 + 0.5 * i / 60, f = p / (r * r); if (i) c.lineTo(X(r), Y(f)); else c.moveTo(X(r), Y(f)); } c.stroke();
        c.fillStyle = '#d97706'; c.beginPath(); c.arc(X(e.r), Y(e.F), 4.5, 0, 6.2832); c.fill();
        c.fillStyle = '#475569'; c.fillText(f2s(e.F) + ' N', Math.min(w - 44, X(e.r) + 6), Math.max(18, Y(e.F) - 6));
      }
    };
  });

  // ================================================================ M2 field of a point charge
  scene('el-point', function () {
    var DIRS = [], R = 2.7, RS = 0.14, U = 2.4;   // U = scene units per metre for r
    (function () {
      var i, j, k, v;
      [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(function (d) { DIRS.push({ d: d, tier: 0 }); });
      [[1, 1, 0], [1, -1, 0], [-1, 1, 0], [-1, -1, 0], [1, 0, 1], [1, 0, -1], [-1, 0, 1], [-1, 0, -1], [0, 1, 1], [0, 1, -1], [0, -1, 1], [0, -1, -1]].forEach(function (d) { var m = Math.SQRT2; DIRS.push({ d: [d[0] / m, d[1] / m, d[2] / m], tier: 1 }); });
      for (i = -1; i <= 1; i += 2) for (j = -1; j <= 1; j += 2) for (k = -1; k <= 1; k += 2) { v = Math.sqrt(3); DIRS.push({ d: [i / v, j / v, k / v], tier: 2 }); }
    })();
    function nLines(q) { var m = Math.abs(q); return m < 0.5 ? 0 : (m < 4 ? 6 : (m < 8 ? 18 : 26)); }
    return {
      view: [-22, -30], front: [-22, -30], side: [-6, 0], top: [-88, 0], viewNames: ['Angled', 'Front', 'Top'], scale: fit(5.6, 5.6, 0.92, 0.86),
      shift: function () { return [0, 0]; },
      sliders: [
        { id: 'Q', label: 'Source Q', min: -10, max: 10, step: 1, show: function (v) { return (v > 0 ? '+' : '') + v.toFixed(0) + ' nC'; } },
        { id: 'qt', label: 'Test charge q', min: 1, max: 5, step: 1, show: function (v) { return v.toFixed(0) + ' nC'; } },
        { id: 'r', label: 'Distance r', min: 0.1, max: 0.5, step: 0.05, show: function (v) { return v.toFixed(2) + ' m'; } }
      ],
      buttons: [{ label: 'Wrong: E depends on q', run: togg('wr'), on: flag('wr') }],
      trips: [
        function (e) { return 'E = kQ/r² = ' + fnum(e.E, 0) + ' N/C'; },
        function (e) { return 'F = qE = ' + f2s(e.Fu) + ' µN on the test charge'; },
        function (e) { return e.wr > 0.5 ? 'WRONG: E = F/q is the same for every q' : 'lines shown: ' + nLines(e.Q) + ' (more lines for a bigger |Q|)'; }
      ],
      build: function (a) {
        var G = a.G, i; G.ln = []; G.dots = [];
        for (i = 0; i < DIRS.length; i++) { G.ln.push(a.line(a.base, 'rgba(14,124,134,.85)', 2)); G.dots.push(a.dot(a.base, '#0e7c86', 6, false)); }
        G.src = a.dot(a.base, '#dc2626', 24, true); G.src.at([0, 0, 0]);
        G.sg = a.tag('+', '#7f1d1d', 'c');
        G.r1 = circle(a, a.base, 0, 0, 0, 1, 'y', 'rgba(100,116,139,.9)', 'rgba(100,116,139,.06)', 1.5); G.r1b = circle(a, a.base, 0, 0, 0, 1, 'x', 'rgba(100,116,139,.55)', 'transparent', 1.2);
        G.r2 = circle(a, a.base, 0, 0, 0, 2, 'y', 'rgba(100,116,139,.9)', 'transparent', 1.5); G.r2b = circle(a, a.base, 0, 0, 0, 2, 'x', 'rgba(100,116,139,.55)', 'transparent', 1.2);
        G.tc = a.dot(a.base, '#d97706', 11, true);
        G.fa = a.arrow(a.base, '#d97706', 4);
        G.e1 = a.arrow(a.base, '#16a34a', 3.5); G.e2 = a.arrow(a.base, '#16a34a', 3.5); G.w1 = a.arrow(a.base, '#ef4444', 3); G.w2 = a.arrow(a.base, '#ef4444', 3);
        G.tq = a.tag('Q', '#7f1d1d', 'c'); G.trr = a.tag('r', '#475569', 'c'); G.tr2 = a.tag('2r', '#475569', 'c'); G.te = a.tag('E', '#166534', 'c'); G.te2 = a.tag('E/4', '#166534', 'c'); G.tw = a.tag('✗ same E at 2r', '#b91c1c', 'c'); G.tt = a.tag('q', '#b45309', 'c');
        G.bd = badgeTag(a, [0, -2.0, 0]);
      },
      update: function (a, e) { this.draw(a, e); },
      frame: function (a, e, dt) { this.draw(a, e, true); },
      draw: function (a, e, tick) {
        var G = a.G, Q = e.Q, n = nLines(Q), i, rr = U * e.r, t = a.t, col = qcol(Q), out = Q >= 0;
        G.src.dot.style.background = col; G.sg.text(Q > 0 ? '+' : (Q < 0 ? '−' : '0')).at([0, 0.38, 0]); G.src.size(Math.max(14, 14 + 1.2 * Math.abs(Q)) * Math.min(1.4, a.S / 40));
        for (i = 0; i < DIRS.length; i++) {
          var D = DIRS[i], on = n > 0 && (n === 26 || (n === 18 && D.tier < 2) || (n === 6 && D.tier === 0)), d = D.d;
          G.ln[i].style.display = on ? '' : 'none'; G.dots[i].show(on);
          if (!on) continue;
          G.ln[i].set([d[0] * RS, d[1] * RS, d[2] * RS], [d[0] * R, d[1] * R, d[2] * R]);
          var u = (t * 0.32 + i * 0.137) % 1, s = out ? u : 1 - u, rho = RS + s * (R - RS);
          G.dots[i].at([d[0] * rho, d[1] * rho, d[2] * rho]); G.dots[i].dot.style.background = out ? '#f59e0b' : '#38bdf8';
        }
        G.r1.put([-rr, 0, -rr], [1, 0, 0], [0, 0, 1], 2 * rr, 2 * rr); G.r2.put([-2 * rr, 0, -2 * rr], [1, 0, 0], [0, 0, 1], 4 * rr, 4 * rr);
        G.r1b.put([0, rr, -rr], [0, 0, 1], [0, -1, 0], 2 * rr, 2 * rr); G.r2b.put([0, 2 * rr, -2 * rr], [0, 0, 1], [0, -1, 0], 4 * rr, 4 * rr);
        G.trr.text('r = ' + f2s(e.r) + ' m').at([-rr * 0.72, 0.04, rr * 0.72]); G.tr2.text('2r').at([-2 * rr * 0.72, 0.04, 2 * rr * 0.72]);
        var sg = Q > 0 ? 1 : (Q < 0 ? -1 : 0), al = (0.35 + 0.6 * Math.sqrt(clamp(e.E / 9000, 0, 1))) * 0.9;
        G.tc.at([rr, 0, 0]); G.tt.text('q = ' + e.qt + ' nC').at([rr, -0.28, 0]);
        G.fa.style.display = sg ? '' : 'none'; if (sg) G.fa.set([rr, 0.02, 0], [rr + sg * al, 0.02, 0]);
        G.te.text('F = ' + f2s(e.Fu) + ' µN').at([rr + sg * al * 0.5, 0.3, 0]);
        // field arrows at r and 2r (up the +y axis): lengths 1 and 1/4 when correct, equal when the wrong idea is on
        var wr = e.wr > 0.5 && sg !== 0, L1 = 0.8 * Math.sign(Q || 1), L2 = wr ? L1 : L1 / 4, y1 = rr, y2 = 2 * rr;
        G.e1.style.display = sg ? '' : 'none'; G.e2.style.display = sg ? '' : 'none';
        if (sg) { G.e1.set([0, y1, 0], [0, y1 + L1 * 0.8, 0]); G.e2.set([0, y2, 0], [0, y2 + L2 * 0.8, 0]); }
        G.w1.style.display = G.w2.style.display = 'none';
        G.te2.show(sg !== 0).text(wr ? 'same E' : 'E/4').at([0.28, y2 + L2 * 0.4, 0]); G.tw.show(wr).at([0.35, y2 + 0.8, 0]);
        G.tq.text('Q = ' + (Q > 0 ? '+' : '') + Q + ' nC').at([0, -0.35, 0]);
      }
    };
  });

  // ================================================================ M3 parallel plates
  scene('el-plates', function () {
    var YS = [0.55, 1.2, 1.85], ZS = [-0.55, 0.55], FR = [0.25, 0.5, 0.75];
    function gap(e) { return 0.5 + 0.3 * e.dcm; }
    return {
      view: [-20, -28], front: [-20, -28], side: [-4, 0], top: [-88, 0], viewNames: ['Angled', 'Front', 'Top'], scale: fit(5.0, 3.0, 0.92, 0.8),
      shift: function (W, H, narrow, a) { return [0, a.S * 1.15]; },
      sliders: [
        { id: 'V', label: 'Voltage V', min: 0, max: 500, step: 10, show: function (v) { return v.toFixed(0) + ' V'; } },
        { id: 'dcm', label: 'Gap d', min: 1, max: 10, step: 0.5, show: function (v) { return v.toFixed(1) + ' cm'; } },
        { id: 'xp', label: 'Probe position', min: 0, max: 1, step: 0.05, show: function (v) { return (v * 100).toFixed(0) + '% of the gap'; } }
      ],
      buttons: [{ label: 'Wrong: E is stronger near +', run: togg('wr'), on: flag('wr') }],
      trips: [
        function (e) { return 'E = V/d = ' + fnum(e.E, 0) + ' V/m'; },
        function (e) { return 'V at the probe = ' + fnum(e.Vp, 0) + ' V'; },
        function (e) { return 'force on +1 µC = ' + f2s(e.Fm) + ' mN'; }
      ],
      build: function (a) {
        var G = a.G, i, j, k;
        G.pp = a.box(a.base, '#fca5a5', '#ef4444', '1px solid #7f1d1d'); G.pn = a.box(a.base, '#93c5fd', '#3b82f6', '1px solid #1e3a8a');
        G.fr = FR.map(function () { return a.face(a.base, 'rgba(124,58,237,.07)', '1.5px dashed rgba(124,58,237,.9)'); });
        G.pr = a.face(a.base, 'rgba(217,119,6,.25)', '2px solid #d97706');
        G.ar = []; for (i = 0; i < FR.length; i++) for (j = 0; j < YS.length; j++) for (k = 0; k < ZS.length; k++) G.ar.push({ f: i, y: YS[j], z: ZS[k], a: a.arrow(a.base, '#0e7c86', 3) });
        G.pd = a.dot(a.base, '#d97706', 12, true);
        G.tp = a.tag('+', '#b91c1c', 'c'); G.tn = a.tag('−', '#1d4ed8', 'c'); G.tv = FR.map(function () { return a.tag('V', '#6d28d9', 'c'); }); G.td = a.tag('d', '#334155', 'c'); G.tw = a.tag('✗ not true: E is the same everywhere', '#b91c1c', 'c');
        G.dm = a.line(a.base, '#334155', 2); G.tpv = a.tag('probe', '#b45309', 'c');
        G.bd = badgeTag(a, [0, 2.75, 0]); G.bd.text('ILLUSTRATIVE: edge effects not shown');
      },
      update: function (a, e) {
        var G = a.G, g = gap(e), x0 = -g / 2, x1 = g / 2, k;
        G.pp.set(x0 - 0.1, x0, 0, 2.4, -1.2, 1.2); G.pn.set(x1, x1 + 0.1, 0, 2.4, -1.2, 1.2);
        G.tp.at([x0 - 0.3, 2.6, 0]).text('+  ' + fnum(e.V, 0) + ' V'); G.tn.at([x1 + 0.3, 2.6, 0]).text('−  0 V');
        FR.forEach(function (f, i) { var x = x0 + f * g; G.fr[i].put([x, 2.4, -1.2], [0, 0, 1], [0, -1, 0], 2.4, 2.4); G.tv[i].at([x, -0.18, 1.2]).text(fnum(e.V * (1 - f), 0) + ' V'); });
        var xp = x0 + e.xp * g; G.pr.put([xp, 2.4, -1.2], [0, 0, 1], [0, -1, 0], 2.4, 2.4); G.pd.at([xp, 1.2, 0]); G.tpv.at([xp, 1.55, 0]).text('probe ' + fnum(e.Vp, 0) + ' V');
        G.dm.set([x0, -0.35, 1.3], [x1, -0.35, 1.3]); G.td.at([0, -0.6, 1.3]).text('d = ' + fnum(e.dcm, 1) + ' cm');
        var wr = e.wr > 0.5, base = Math.min(0.15 + 0.5 * clamp(e.E / 50000, 0, 1), 0.22 * g), on = e.V > 0;
        G.ar.forEach(function (o) {
          o.a.style.display = on ? '' : 'none'; if (!on) return;
          var x = x0 + FR[o.f] * g, L = wr ? base * (1.45 - 0.8 * (FR[o.f] - 0.25) / 0.5) : base;
          o.a.set([x - L / 2, o.y, o.z], [x + L / 2, o.y, o.z]);
        });
        G.tw.show(wr).at([0, 3.05, 0]);
      }
    };
  });

  // ================================================================ M4 ferrofluid spikes
  scene('el-ferro', function () {
    var N = 7, PITCH = 0.34, HMAX = 0.95, DR = 1.65, NP = 20;
    function Bof(z) { return 1 / (1 + Math.pow(z / 2, 3)); }
    var B1 = Bof(1), BC = Bof(4);
    function hOf(B) { return Math.max(0, (B - BC) / (B1 - BC)); }
    function stateOf(h) { return h <= 0.001 ? 'flat' : (h < 0.3 ? 'rippled' : 'spiked'); }
    var P0 = [], i0; for (i0 = 0; i0 < NP; i0++) P0.push(hash(i0 * 3 + 1) * 360);
    return {
      view: [-24, -26], front: [-24, -26], side: [-2, 0], top: [-88, 0], viewNames: ['Angled', 'Front', 'Top'], scale: function (W, H, n) { return n ? Math.min(0.9 * W / 3.4, 0.8 * H / 5.6) : Math.min(0.9 * W / 6.6, 0.82 * H / 4.6); },
      shift: function (W, H, n, a) { return n ? [0, a.S * 0.75] : [-a.S * 1.5, 0]; },
      sliders: [{ id: 'dz', label: 'Magnet distance', min: 1, max: 8, step: 0.5, show: function (v) { return v.toFixed(1) + ' cm'; } }],
      buttons: [
        { label: 'Magnet', run: togg('mg'), on: flag('mg'), text: function (e) { return e.mg > 0.5 ? 'Magnet: On' : 'Magnet: Removed'; } },
        { label: 'Wrong: it stays magnetised', run: togg('wr'), on: flag('wr') }
      ],
      trips: [
        function (e, a) { var G = a.G, h = G.tgt || 0; return 'distance ' + fnum(e.dz, 1) + ' cm · ' + stateOf(h); },
        function (e, a) { var G = a.G; return 'alignment ' + (Math.round((G.tal || 0) * 10) * 10) + '%'; },
        function (e) { return e.wr > 0.5 ? 'WRONG: real ferrofluid forgets the magnet in 0.5 s' : 'spikes appear only when the field passes a threshold'; }
      ],
      build: function (a) {
        var G = a.G, i, j;
        G.dish = a.cylY(a.base, 28, 'rgba(100,116,139,.55)', '#334155', '1px solid #1e293b'); G.dish.set(0, -0.08, 0.32, 0, DR);
        G.liq = a.face(a.base, '#0f172a', '1px solid #020617'); G.liq.style.borderRadius = '50%';
        G.sp = [];
        for (i = 0; i < N; i++) for (j = 0; j < N; j++) {
          var x = (i - 3) * PITCH, z = (j - 3) * PITCH, c1 = a.face(a.base, 'rgba(15,23,42,.96)'), c2 = a.face(a.base, 'rgba(30,41,59,.96)');
          c1.style.clipPath = c2.style.clipPath = 'polygon(50% 0,0 100%,100% 100%)'; c1.style.webkitClipPath = c2.style.webkitClipPath = 'polygon(50% 0,0 100%,100% 100%)';
          G.sp.push({ x: x, z: z, p: 1 - 0.55 * (Math.hypot(x, z) / 1.44) * (Math.hypot(x, z) / 1.44), c1: c1, c2: c2 });
        }
        G.mag = a.cylY(a.base, 20, '#94a3b8', '#e2e8f0', '1px solid #475569'); G.mt = a.tag('N', '#b91c1c', 'c'); G.mb = a.tag('S', '#1d4ed8', 'c'); G.rod = a.line(a.base, 'rgba(100,116,139,.8)', 3, true);
        G.rodz = a.tag('z', '#334155', 'c'); G.cross = a.tag('✗ spikes should have vanished', '#b91c1c', 'c');
        G.in = canvasBill(a, a.narrow ? 140 : 172, a.narrow ? 100 : 128, [a.narrow ? 0 : 3.9, a.narrow ? 2.45 : 0.9, 0.2]);
        G.s = 0; G.sl = 0; G.al = 0; G.hs = 0; G.ts = '';
        G.bd = badgeTag(a, [0, -2.3, 0]);
      },
      update: function (a, e) {
        var G = a.G, B = e.mg > 0.5 ? Bof(e.dz) : 0, h = hOf(B), al = clamp(B / B1, 0, 1);
        if (e.mg > 0.5) G.sl = h;                // last strength, used by the wrong-idea toggle
        G.tgt = e.mg > 0.5 ? h : (e.wr > 0.5 ? G.sl : 0); G.tal = e.mg > 0.5 ? al : (e.wr > 0.5 ? G.al : 0);
        if (G.first !== 1) { G.first = 1; G.s = G.tgt; G.al = G.tal; G.sl = e.mg > 0.5 ? h : 0; }
        this.draw(a, e);
      },
      frame: function (a, e, dt) {
        var G = a.G; G.s = ease(G.s, G.tgt || 0, dt, e.mg > 0.5 ? 0.35 : 0.2); G.al = ease(G.al, G.tal || 0, dt, e.mg > 0.5 ? 0.3 : 0.17);
        this.draw(a, e, true);
      },
      draw: function (a, e) {
        var G = a.G, h = G.s, lvl = 0.2 - 0.07 * Math.min(1, h * 1.3), i;
        G.hs = h; G.liq.put([-DR + 0.03, lvl, -DR + 0.03], [1, 0, 0], [0, 0, 1], 2 * DR - 0.06, 2 * DR - 0.06);
        for (i = 0; i < G.sp.length; i++) {
          var o = G.sp[i], hh = HMAX * h * o.p, on = hh > 0.025;
          o.c1.style.display = o.c2.style.display = on ? '' : 'none'; if (!on) continue;
          var w = 0.3 * (1 - 0.0); o.c1.put([o.x - w / 2, lvl + hh, o.z], [1, 0, 0], [0, -1, 0], w, hh); o.c2.put([o.x, lvl + hh, o.z - w / 2], [0, 0, 1], [0, -1, 0], w, hh);
        }
        var my = -(0.3 + 0.2 * e.dz), mgOn = e.mg > 0.5;
        G.mag.set(0, my - 0.3, my, 0, 0.7); G.mag.style.opacity = mgOn ? 1 : 0.35;
        G.mt.at([0.9, my - 0.02, 0]); G.mb.at([0.9, my - 0.3, 0]); G.rod.set([0, my, 0], [0, 0.1, 0]); G.rodz.text('z = ' + fnum(e.dz, 1) + ' cm').at([0.35, my / 2, 0]);
        G.cross.show(e.wr > 0.5 && !mgOn && G.s > 0.02).at([0, 1.45, 0]);
        this.inset(a, e);
      },
      inset: function (a, e) {
        var G = a.G, c = G.in.ctx, w = G.in.cv.width, h = G.in.cv.height, i, al = G.al, t = a.t;
        var k = Math.round(al * 20) + '|' + Math.round(t * 12);
        c.clearRect(0, 0, w, h); c.font = '10px sans-serif'; c.fillStyle = '#334155'; c.fillText('microscope view (ILLUSTRATIVE)', 4, 11);
        for (i = 0; i < NP; i++) {
          var cx = 18 + (i % 5) * ((w - 36) / 4), cy = 32 + Math.floor(i / 5) * ((h - 46) / 3), b = P0[i], diff = ((90 - b + 540) % 360) - 180;
          var ang = (b + diff * al + Math.sin(t * 6 + i * 2.3) * 14 * (1 - 0.75 * al)) * Math.PI / 180, L = 11, dx = Math.cos(ang) * L, dy = -Math.sin(ang) * L;
          c.strokeStyle = '#0e7c86'; c.fillStyle = '#0e7c86'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx - dx, cy - dy); c.lineTo(cx + dx, cy + dy); c.stroke();
          c.beginPath(); c.arc(cx + dx, cy + dy, 2.8, 0, 6.2832); c.fill();
        }
      }
    };
  });

  // ================================================================ M5 Faraday cage
  scene('el-cage', function () {
    var HS = 0.9, CY = 1.05;
    var PROBES = [[-2.1, CY, 0.2], [-0.45, CY - 0.2, 0.25], [0, CY, 0], [0.45, CY + 0.25, -0.25]];
    var ROWS = [[0.35, -0.5], [0.35, 0.5], [1.75, -0.5], [1.75, 0.5]];
    var P0 = [], i0; for (i0 = 0; i0 < 9; i0++) P0.push([(hash(i0 + 3) * 2 - 1) * 0.7, CY + (hash(i0 + 41) * 2 - 1) * 0.7, (hash(i0 + 77) * 2 - 1) * 0.7]);
    function pfrac(e) { return clamp(e.E0 / 100, 0, 1); }
    return {
      view: [-20, -30], front: [-20, -30], side: [-4, 0], top: [-88, 0], viewNames: ['Angled', 'Front', 'Top'], scale: fit(7.0, 3.4, 0.94, 0.8),
      shift: function (W, H, narrow, a) { return [0, a.S * 1.3]; },
      sliders: [{ id: 'E0', label: 'Outside field E₀', min: 0, max: 100, step: 10, show: function (v) { return v.toFixed(0) + ' %'; } },
                { id: 'pp', label: 'Probe place (0 = outside)', min: 0, max: 3, step: 1, show: function (v) { return v === 0 ? 'outside' : 'inside ' + v.toFixed(0); } }],
      buttons: [
        { label: 'Cage', run: togg('cg'), on: flag('cg'), text: function (e) { return e.cg > 0.5 ? 'Cage: Closed' : 'Cage: Removed'; } },
        { label: 'Wrong: it blocks a compass', run: togg('wr'), on: flag('wr') }
      ],
      trips: [
        function (e) { return 'E outside = ' + fnum(e.E0, 0) + ' %'; },
        function (e) { return 'E induced inside = ' + (e.cg > 0.5 ? '−' + fnum(e.E0, 0) : '0') + ' %'; },
        function (e) { return 'E total inside = ' + fnum(e.cg > 0.5 ? 0 : e.E0, 0) + ' %'; }
      ],
      build: function (a) {
        var G = a.G, i, j, sx, sy, sz, ed = [];
        G.bar = [];
        [-1, 1].forEach(function (sy_) { [-1, 1].forEach(function (sz_) { ed.push([[-HS, CY + sy_ * HS, sz_ * HS], [HS, CY + sy_ * HS, sz_ * HS]]); }); });
        [-1, 1].forEach(function (sx_) { [-1, 1].forEach(function (sz_) { ed.push([[sx_ * HS, CY - HS, sz_ * HS], [sx_ * HS, CY + HS, sz_ * HS]]); }); });
        [-1, 1].forEach(function (sx_) { [-1, 1].forEach(function (sy_) { ed.push([[sx_ * HS, CY + sy_ * HS, -HS], [sx_ * HS, CY + sy_ * HS, HS]]); }); });
        ed.forEach(function (p) { var b = a.line(a.base, '#475569', 5); b.set(p[0], p[1]); G.bar.push(b); });
        G.out = []; ROWS.forEach(function (rw) { G.out.push({ l: a.arrow(a.base, '#0e7c86', 3.5), r: a.arrow(a.base, '#0e7c86', 3.5), m: a.arrow(a.base, '#16a34a', 3.5), y: rw[0] + 0.0, z: rw[1] }); });
        G.el = P0.map(function () { return a.dot(a.base, '#2563eb', 9, true); });
        G.pos = []; for (i = 0; i < 9; i++) G.pos.push(a.dot(a.base, '#dc2626', 9, true));
        G.probe = a.dot(a.base, '#d97706', 13, true); G.pa = a.arrow(a.base, '#16a34a', 4);
        G.tpb = a.tag('probe', '#b45309', 'c'); G.tn = a.tag('− collect here', '#1d4ed8', 'c'); G.tp = a.tag('+ left behind', '#b91c1c', 'c'); G.te = a.tag('E₀', '#0f766e', 'c'); G.ti = a.tag('inside: 0', '#166534', 'c');
        G.cmp = a.line(a.base, '#b91c1c', 3); G.cmpc = a.dot(a.base, '#f8fafc', 20, true); G.tmg = a.tag('compass still turns: steady magnetic fields get through', '#334155', 'c');
        G.mag = a.box(a.base, '#fecaca', '#fca5a5', '1px solid #7f1d1d'); G.mag.set(2.3, 2.9, CY - 0.18, CY + 0.18, -0.18, 0.18); G.tN = a.tag('N', '#b91c1c', 'c'); G.tS = a.tag('S', '#1d4ed8', 'c');
        G.ind = 0; G.rot = 0; G.tmo = 0; G.first = 0;
        G.bd = badgeTag(a, [0, 2.6, 0]);
      },
      update: function (a, e) { var G = a.G; if (!G.first) { G.first = 1; G.ind = e.cg > 0.5 ? pfrac(e) : 0; } this.draw(a, e); },
      frame: function (a, e, dt) { var G = a.G, tg = e.cg > 0.5 ? pfrac(e) : 0; G.ind = ease(G.ind, tg, dt, 0.5); G.rot = ease(G.rot, e.wr > 0.5 ? 1 : 0, dt, 0.4); this.draw(a, e, true); },
      draw: function (a, e) {
        var G = a.G, e0 = pfrac(e), ind = G.ind, tot = Math.max(0, e0 - ind), i, cg = e.cg > 0.5;
        G.bar.forEach(function (b) { b.style.opacity = cg ? 1 : 0.15; });
        var LL = 1.35 * e0, LM = 1.45 * tot;
        G.out.forEach(function (o, i) {
          var y = o.y, z = o.z, on = e0 > 0.02;
          o.l.style.display = on ? '' : 'none'; o.r.style.display = on ? '' : 'none'; o.m.style.display = (e0 > 0.02 && tot > 0.03) ? '' : 'none';
          if (on) { o.l.set([-3.35, y, z], [-3.35 + LL, y, z]); o.r.set([1.55, y, z], [1.55 + LL, y, z]); }
          if (e0 > 0.02 && tot > 0.03) o.m.set([-0.75, y, z * 0.9], [-0.75 + LM, y, z * 0.9]);
        });
        G.te.show(e0 > 0.02).text('E₀ = ' + fnum(e.E0, 0) + ' %').at([-2.7, 2.35, 0]);
        // electrons drift to the -x face, positive charges show on the +x face
        for (i = 0; i < G.el.length; i++) {
          var p0 = P0[i], fx = -HS, fy = CY + (((i % 3) - 1) * 0.55), fz = (Math.floor(i / 3) - 1) * 0.55, k = e0 > 0.02 ? clamp(ind / e0, 0, 1) : 0;
          G.el[i].at([p0[0] + (fx - p0[0]) * k, p0[1] + (fy - p0[1]) * k, p0[2] + (fz - p0[2]) * k]);
        }
        for (i = 0; i < G.pos.length; i++) { var pk = e0 > 0.02 ? clamp(ind / e0, 0, 1) : 0; G.pos[i].show(pk > 0.05); G.pos[i].at([HS, CY + (((i % 3) - 1) * 0.55), (Math.floor(i / 3) - 1) * 0.55]); G.pos[i].size(4 + 6 * pk); }
        var kk = e0 > 0.02 ? clamp(ind / e0, 0, 1) : 0;
        G.tn.show(kk > 0.4).at([-HS - 0.1, CY - 1.2, 0]); G.tp.show(kk > 0.4).at([HS + 0.1, CY - 1.2, 0]);
        var pi = e.pp, pr = PROBES[Math.round(pi)], inside = pi > 0.5, val = inside ? (cg ? tot : e0) : e0;
        G.probe.at(pr); G.tpb.text('probe: E = ' + fnum(val * 100, 0) + ' %').at([pr[0], pr[1] + 0.55, pr[2]]);
        G.pa.style.display = val > 0.03 ? '' : 'none'; if (val > 0.03) G.pa.set(pr, [pr[0] + 1.0 * val, pr[1], pr[2]]);
        G.ti.show(cg && ind > 0 && tot < 0.02 && e0 > 0.02).text('inside: total field 0').at([0, CY + 1.15, 0]);
        // compass wrong idea
        var wr = e.wr > 0.5; G.cmp.style.display = wr ? '' : 'none'; G.cmpc.show(wr); G.tmg.show(wr); G.mag.style.display = G.tN.e.style.display = G.tS.e.style.display = wr ? '' : 'none';
        if (wr) {
          var ang = (1 - G.rot) * 70 + Math.sin(a.t * 7) * 5 * (1 - G.rot), rad = ang * Math.PI / 180;
          G.cmpc.at([0, CY - 0.55, 0]); G.cmp.set([0, CY - 0.55, 0], [0.5 * Math.cos(rad), CY - 0.55 + 0.5 * Math.sin(rad), 0]);
          G.tN.at([2.6, CY + 0.35, 0]); G.tS.at([2.6, CY - 0.35, 0]); G.tmg.at([0, CY + 1.6, 0]);
        }
      }
    };
  });

})(typeof window !== 'undefined' ? window : this);
