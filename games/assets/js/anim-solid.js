/**
 * anim-solid.js — W.H. Academy · Animation Lab (physics of solids add-on)
 * ----------------------------------------------------------------------------
 * Loaded after anim-shapes.js, anim-scenes.js and anim-fluid.js. It ADDS two shape
 * types and eight CSS-3D models; it does not change any existing one.
 *
 * Shapes:
 *   cryst   64 equal particles that freeze into one crystal, six grains or a glass
 *   hold    keeps a parameter at the largest value seen (used for "largest strain")
 *
 * ILLUSTRATIVE: the particle pictures are teaching models, not molecular dynamics.
 * ----------------------------------------------------------------------------
 */
(function (root) {
  'use strict';

  var A = root.WHA_Anim;
  if (!A || !A.SHAPES) { if (root.console) root.console.warn('[anim] anim-solid.js needs the animation engine'); return; }
  var SHAPES = A.SHAPES, H = A.helpers, svg = H.svg, f2 = H.f2, clamp = H.clamp;

  function rng(seed) {
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function byRows(a, b) { var ra = Math.floor(a[1] / 1.15), rb = Math.floor(b[1] / 1.15); return ra - rb || a[0] - b[0]; }

  // 2-D positions in a 9 x 9 box -------------------------------------------------
  function single() { var o = [], i, j; for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) o.push([1 + i, 1 + j, 0]); return o; }
  var SEEDS = [[1.9, 1.9], [4.9, 1.4], [7.5, 2.7], [1.7, 6.3], [4.6, 4.9], [6.8, 7.1]], TILT = [8, 38, -25, 15, 48, -8];
  function poly() {
    for (var s = 1.06; s > 0.8; s -= 0.005) {
      var cand = [], g, i, j, k;
      for (g = 0; g < 6; g++) {
        var th = TILT[g] * Math.PI / 180, c = Math.cos(th), sn = Math.sin(th);
        for (i = -9; i <= 9; i++) for (j = -9; j <= 9; j++) {
          var x = SEEDS[g][0] + s * (i * c - j * sn), y = SEEDS[g][1] + s * (i * sn + j * c);
          if (x < 0.46 || x > 8.54 || y < 0.46 || y > 8.54) continue;
          var d0 = Math.hypot(x - SEEDS[g][0], y - SEEDS[g][1]), m = 1e9;
          for (k = 0; k < 6; k++) if (k !== g) m = Math.min(m, Math.hypot(x - SEEDS[k][0], y - SEEDS[k][1]) - d0);
          if (m > 0.02) cand.push([x, y, g, m]);
        }
      }
      cand.sort(function (a, b) { return b[3] - a[3]; });
      var out = [];
      for (i = 0; i < cand.length && out.length < 64; i++) {
        var ok = true;
        for (k = 0; k < out.length; k++) if (Math.hypot(cand[i][0] - out[k][0], cand[i][1] - out[k][1]) < 0.8) { ok = false; break; }
        if (ok) out.push(cand[i]);
      }
      if (out.length === 64) return out.sort(byRows);
    }
    return single();
  }
  function glass(seed) {
    var R = rng(seed), p = [], i, j, it;
    for (j = 0; j < 8; j++) for (i = 0; i < 8; i++) p.push([1 + i + (R() - 0.5) * 1.7, 1 + j + (R() - 0.5) * 1.7, 0]);
    for (it = 0; it < 260; it++) {
      for (i = 0; i < 64; i++) for (j = i + 1; j < 64; j++) {
        var dx = p[j][0] - p[i][0], dy = p[j][1] - p[i][1], d = Math.hypot(dx, dy) || 0.001;
        if (d < 0.97) { var m = (0.97 - d) * 0.5 / d; p[i][0] -= dx * m; p[i][1] -= dy * m; p[j][0] += dx * m; p[j][1] += dy * m; }
      }
      for (i = 0; i < 64; i++) { p[i][0] = clamp(p[i][0], 0.46, 8.54); p[i][1] = clamp(p[i][1], 0.46, 8.54); }
    }
    return p.sort(byRows);
  }
  var CACHE2 = null;
  function sets2() { if (!CACHE2) CACHE2 = [single(), poly(), glass(71)]; return CACHE2; }
  /** the temperature below which particle i is held (glass: a different value for each particle) */
  function release(i) { return 40 + 30 * ((i * 37) % 64) / 63; }
  function held(i, T, cool) { return cool === 2 ? T <= release(i) : T <= 60; }

  SHAPES.cryst = function (def, eng, node, where) {
    var box = (def.box || [0, 0, 9, 9]).map(function (v, i) { return eng.cx(v, where + '.box' + i, i < 2 ? 0 : 9); });
    var Tf = eng.cx(def.T, where + '.T', 100), Cf = eng.cx(def.cool, where + '.cool', 0), Kf = eng.cx(def.col, where + '.col', 0);
    var roles = (def.roles || ['body', 'a', 'b', 'chg', 'ela', 'force']).map(function (r) { return eng.roleCss(r, where); });
    var main = eng.roleCss(def.role || 'body', where), hot = eng.roleCss('chg', where);
    var dots = [], i;
    for (i = 0; i < 64; i++) { var e = svg('circle', {}, node.g); e.style.strokeWidth = '1.5px'; dots.push({ e: e, x: null, y: null }); }
    var clock = 0;
    return {
      update: function (c) {
        var env = c.env, T = Tf(env), cool = Math.round(Cf(env)), col = Kf(env) > 0.5;
        var still = H.reducedMotion(), dt = still ? 0 : Math.min(0.05, (eng._dt || 16) / 1000);
        clock += dt;
        var S = sets2(), solid = S[cool], base = S[2], moving = false;
        var bx = box[0](env), by = box[1](env), bw = box[2](env), bh = box[3](env), k = c.view.k * c.sc;
        var ease = still ? 1 : 1 - Math.exp(-dt * 7);
        for (var n = 0; n < 64; n++) {
          var d = dots[n], h = held(n, T, cool), tx, ty;
          if (h) { tx = solid[n][0]; ty = solid[n][1]; }
          else {
            var amp = 0.16 + 0.3 * clamp((T - 40) / 60, 0, 1);
            tx = clamp(base[n][0] + amp * Math.sin(clock * (2.1 + (n % 7) * 0.33) + n * 1.7), 0.42, 8.58);
            ty = clamp(base[n][1] + amp * Math.cos(clock * (1.8 + (n % 5) * 0.41) + n * 2.9), 0.42, 8.58);
            if (!still) moving = true;
          }
          if (d.x === null || still) { d.x = tx; d.y = ty; }
          else { d.x += (tx - d.x) * ease; d.y += (ty - d.y) * ease; if (Math.abs(tx - d.x) + Math.abs(ty - d.y) > 0.012) moving = true; else { d.x = tx; d.y = ty; } }
          var p = c.map(bx + d.x * bw / 9, by + d.y * bh / 9);
          if (!isFinite(p[0] + p[1])) continue;
          var fill = col ? roles[(Math.floor(n / 8) + n) % roles.length] : (h ? main : hot);
          var shade = !col && h && cool === 1 ? (solid[n][2] % 2 ? 0.45 : 0.95) : (h ? 0.85 : 0.6);
          d.e.setAttribute('cx', f2(p[0])); d.e.setAttribute('cy', f2(p[1])); d.e.setAttribute('r', f2(0.37 * bw / 9 * k));
          d.e.style.fill = fill; d.e.style.fillOpacity = shade; d.e.style.stroke = fill;
        }
        if (moving) eng._simLive = true;
      }
    };
  };

  /** { type:'hold', param:'e1', value:'e', when:'un > 0.5' } */
  SHAPES.hold = function (def, eng, node, where) {
    var val = eng.cx(def.value, where + '.value'), when = eng.cx(def.when, where + '.when', 1);
    if (!eng.paramDefs[def.param]) eng.issue('error', where, 'hold: unknown param "' + def.param + '"');
    return {
      update: function (c) {
        if (!(when(c.env) > 0.5)) return;
        var v = val(c.env);
        if (isFinite(v) && v > eng.values[def.param] + 1e-9) eng.setParam(def.param, v, 'preset');
      }
    };
  };

  root.WHA_Solid = { rng: rng, held: held };
})(typeof window !== 'undefined' ? window : this);

/**
 * Physics of Solids 3-D models (Class 11 Physics, unit 7). Pure CSS-3D; registers its builders with anim-scenes.js.
 * The shared frame below is the same one anim-fluid.js uses. All numbers come from the lesson engine.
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

  // ================================================================ M1 box of particles
  var C3 = null;
  function sets3() {
    if (C3) return C3;
    var R = root.WHA_Solid.rng(33), one = [], poly = [], gl = [], i, j, k;
    for (j = 0; j < 4; j++) for (k = 0; k < 4; k++) for (i = 0; i < 4; i++) one.push([(i - 1.5) * 0.3, (j - 1.5) * 0.3, (k - 1.5) * 0.3, 0]);
    one.forEach(function (p) {
      var g = (p[0] > 0 ? 1 : 0) + (p[1] > 0 ? 2 : 0) + (p[2] > 0 ? 4 : 0);
      var c = [p[0] > 0 ? 0.3 : -0.3, p[1] > 0 ? 0.3 : -0.3, p[2] > 0 ? 0.3 : -0.3], v = [p[0] - c[0], p[1] - c[1], p[2] - c[2]];
      var t = [24, -31, 40, -18, 35, 12, -40, 27][g] * Math.PI / 180, ct = Math.cos(t), st = Math.sin(t), w;
      if (g % 3 === 0) w = [v[0] * ct - v[1] * st, v[0] * st + v[1] * ct, v[2]];
      else if (g % 3 === 1) w = [v[0] * ct - v[2] * st, v[1], v[0] * st + v[2] * ct];
      else w = [v[0], v[1] * ct - v[2] * st, v[1] * st + v[2] * ct];
      poly.push([c[0] + w[0] * 0.93, c[1] + w[1] * 0.93, c[2] + w[2] * 0.93, g]);
    });
    one.forEach(function (p) { gl.push([p[0] + (R() - 0.5) * 0.24, p[1] + (R() - 0.5) * 0.24, p[2] + (R() - 0.5) * 0.24, 0]); });
    C3 = [one, poly, gl];
    return C3;
  }
  function place3(a, e) {
    var G = a.G, S = sets3(), cool = Math.round(e.cool), T = e.T, col = e.col > 0.5, K = ['#0e7c86', '#2563eb', '#c026d3', '#d97706', '#16a34a', '#dc2626'];
    var liquid = 0;
    for (var n = 0; n < 64; n++) {
      var h = root.WHA_Solid.held(n, T, cool), p;
      if (h) p = S[cool][n];
      else {
        liquid++;
        var amp = 0.05 + 0.08 * clamp((T - 40) / 60, 0, 1), b = S[2][n];
        p = [clamp(b[0] + amp * Math.sin(a.t * (2.1 + (n % 7) * 0.33) + n * 1.7), -0.56, 0.56),
          clamp(b[1] + amp * Math.cos(a.t * (1.8 + (n % 5) * 0.41) + n * 2.9), -0.56, 0.56),
          clamp(b[2] + amp * Math.sin(a.t * (1.5 + (n % 3) * 0.52) + n * 0.8), -0.56, 0.56)];
      }
      G.d[n].at(p);
      var c = col ? K[(Math.floor(n / 8) + n) % 6] : (h ? (cool === 1 && S[1][n][3] % 2 ? '#5fb3ba' : '#0e7c86') : '#d97706');
      if (G.c[n] !== c) { G.c[n] = c; G.d[n].dot.style.background = c; }
    }
    return liquid;
  }
  scene('so-crystal', function () {
    return {
      view: [-18, -30], scale: fit(1.9, 1.9, 0.86, 0.84),
      sliders: [{ id: 'T', label: 'Temperature', min: 0, max: 100, step: 1, show: function (v) { return v.toFixed(0); } }],
      buttons: [
        { label: 'Cooling', run: function (a) { var c = Math.round(a.P('cool', 0)); a.set('T', 100); a.set('cool', (c + 1) % 3); }, text: function (e) { return 'Cooling: ' + ['slow', 'medium', 'quench'][Math.round(e.cool)]; } },
        { label: 'Cool', run: function (a) { a.set('T', 10); } },
        { label: 'Heat', run: function (a) { a.set('T', 100); } }
      ],
      trips: [function (e) { var c = Math.round(e.cool); var solid = c === 2 ? e.T <= 40 : e.T <= 60; return solid ? ['Single crystal', 'Polycrystal (grains)', 'Glass'][c] : (c === 2 && e.T < 70 ? 'Softening' : 'Liquid'); }, function () { return 'ILLUSTRATIVE model'; }],
      build: function (a) {
        var G = a.G; G.d = []; G.c = [];
        wire(a, -0.64, 0.64, -0.64, 0.64, -0.64, 0.64, GHOST, 2);
        a.face(a.base, 'rgba(100,116,139,.16)').put([-0.64, -0.64, -0.64], [1, 0, 0], [0, 0, 1], 1.28, 1.28);
        for (var n = 0; n < 64; n++) G.d.push(a.dot(a.base, '#0e7c86', Math.max(7, 0.15 * a.S), true));
      },
      update: function (a, e) { place3(a, e); },
      frame: function (a, e) { var c = Math.round(e.cool); if (c === 2 ? e.T > 40 : e.T > 60) place3(a, e); }
    };
  });

  // ================================================================ M2 unit cell
  scene('so-cell', function () {
    var TY = ['Simple cubic', 'Body-centred cubic', 'Face-centred cubic'];
    return {
      view: [-20, -32], scale: fit(1.95, 1.9, 0.84, 0.82),
      sliders: [{ id: 'cut', label: 'Slice', min: 0, max: 1, step: 0.05, show: function (v) { return v < 0.5 ? 'whole atoms' : 'cut at faces'; } }],
      buttons: [
        { label: 'Cell', run: function (a) { a.set('ty', (Math.round(a.P('ty', 0)) + 1) % 3); }, text: function (e) { return TY[Math.round(e.ty)]; } },
        { label: 'Slice', run: function (a) { a.set('cut', a.P('cut', 0) > 0.5 ? 0 : 1); }, on: function (e) { return e.cut > 0.5; } }
      ],
      trips: [function (e) { return 'Atoms per cell ' + Math.round(e.n) + ' · coordination ' + Math.round(e.cn); }, function (e) { return 'Packing ' + f1(e.pk) + ' %'; }],
      build: function (a) {
        var G = a.G, s = 0.5;
        wire(a, -s, s, -s, s, -s, s, '#47618a', 3);
        G.faces = [
          [[-s, s, -s], [1, 0, 0], [0, 0, 1]], [[-s, -s, -s], [1, 0, 0], [0, 0, 1]], [[-s, s, s], [1, 0, 0], [0, -1, 0]],
          [[-s, s, -s], [1, 0, 0], [0, -1, 0]], [[-s, s, -s], [0, 0, 1], [0, -1, 0]], [[s, s, -s], [0, 0, 1], [0, -1, 0]]
        ].map(function (f) { return a.face(a.base, 'rgba(148,163,184,.10)').put(f[0], f[1], f[2], 1, 1); });
        G.corner = []; G.fc = []; var i, j, k;
        for (i = -1; i <= 1; i += 2) for (j = -1; j <= 1; j += 2) for (k = -1; k <= 1; k += 2) { var d = a.dot(a.base, 'rgba(14,124,134,.9)', 10, true); d.at([i * s, j * s, k * s]); G.corner.push(d); }
        [[s, 0, 0], [-s, 0, 0], [0, s, 0], [0, -s, 0], [0, 0, s], [0, 0, -s]].forEach(function (p) { var d = a.dot(a.base, 'rgba(14,124,134,.9)', 10, true); d.at(p); G.fc.push(d); });
        G.mid = a.dot(a.base, '#d97706', 10, true); G.mid.at([0, 0, 0]);
        G.tag = a.tag('', '#47618a', 'd');
      },
      update: function (a, e) {
        var G = a.G, ty = Math.round(e.ty), r = e.r, cut = e.cut >= 0.5, S = a.S, R = (r * S).toFixed(1);
        var D = 2 * r * S * 0.96;
        G.corner.forEach(function (d) { d.size(D); d.show(!cut); });
        G.fc.forEach(function (d) { d.size(D); d.show(!cut && ty === 2); });
        G.mid.size(D); G.mid.show(ty === 1);
        var bg = 'rgba(148,163,184,.10)';
        if (cut) {
          var col = 'rgba(14,124,134,.72)', parts = ['0% 0%', '100% 0%', '0% 100%', '100% 100%'].map(function (at) { return 'radial-gradient(circle ' + R + 'px at ' + at + ',' + col + ' 97%,transparent 100%)'; });
          if (ty === 2) parts.push('radial-gradient(circle ' + R + 'px at 50% 50%,' + col + ' 97%,transparent 100%)');
          parts.push('linear-gradient(' + bg + ',' + bg + ')');
          bg = parts.join(',');
        }
        G.faces.forEach(function (f) { f.style.background = bg; });
        G.tag.text(TY[ty] + (cut ? ': ' + (ty === 0 ? '8 × ⅛ = 1' : (ty === 1 ? '8 × ⅛ + 1 = 2' : '8 × ⅛ + 6 × ½ = 4')) : '')).at([0, -0.78, 0.3]);
      }
    };
  });

  // ================================================================ M3 seven systems
  scene('so-seven', function () {
    var SYS = [[1, 1, 1, 90, 90, 90, 'Cubic'], [1, 1, 1.5, 90, 90, 90, 'Tetragonal'], [1, 1.5, 2, 90, 90, 90, 'Orthorhombic'], [1, 1, 1.5, 90, 90, 120, 'Hexagonal'],
      [1, 1, 1, 70, 70, 70, 'Rhombohedral'], [1, 1.2, 1.5, 90, 90, 110, 'Monoclinic'], [1, 1.2, 1.5, 70, 80, 100, 'Triclinic']];
    var NAMES = ['cannot form a cell', 'Cubic', 'Tetragonal', 'Orthorhombic', 'Hexagonal', 'Rhombohedral', 'Monoclinic', 'Triclinic', 'lower symmetry'];
    var deg = function (v) { return v.toFixed(0) + '°'; };
    return {
      view: [-18, -30], scale: fit(3.4, 3.0, 0.9, 0.86),
      sliders: [{ id: 'c', label: 'Edge c', min: 0.5, max: 2, step: 0.05, show: f2n }, { id: 'ga', label: 'Angle γ', min: 60, max: 120, step: 1, show: deg }],
      buttons: [{ label: 'Next system', run: function (a) {
        var s = Math.round(a.env.sys || 0), n = s >= 1 && s <= 7 ? s % 7 : 0, v = SYS[n];
        ['a', 'b', 'c', 'al', 'be', 'ga'].forEach(function (id, i) { a.set(id, v[i]); });
      } }],
      trips: [function (e) { return NAMES[Math.round(e.sys)]; }, function (e) { return 'V = ' + (+e.V).toFixed(3); }],
      build: function (a) {
        var G = a.G; G.E = [];
        var cols = [a.col('force', '#dc2626'), a.col('ela', '#16a34a'), a.col('body', '#0e7c86')];
        for (var ax = 0; ax < 3; ax++) for (var m = 0; m < 4; m++) G.E.push({ ax: ax, m: m, l: a.line(a.base, cols[ax], m === 0 ? 7 : 3) });
        G.o = a.dot(a.base, '#334155', 11, true);
        G.ta = a.tag('a', '#b91c1c', 'd'); G.tb = a.tag('b', '#15803d', 'l'); G.tc = a.tag('c', '#0e7c86', 'r');
      },
      update: function (a, e) {
        var G = a.G, ok = e.okk > 0.5;
        var va = [e.ax, e.ay, e.az], vb = [e.bx, e.by, 0], vc = [0, e.c, 0];
        var O = mul(add(add(va, vb), vc), -0.5), V = [va, vb, vc];
        G.E.forEach(function (q) {
          q.l.show(ok); if (!ok) return;
          var u = V[(q.ax + 1) % 3], w = V[(q.ax + 2) % 3], p = add(O, add(mul(u, q.m & 1), mul(w, (q.m >> 1) & 1)));
          q.l.set(p, add(p, V[q.ax]));
        });
        G.o.at(O); G.o.show(ok);
        G.ta.text('a = ' + f2n(e.a)).at(add(O, mul(va, 0.55))).show(ok);
        G.tb.text('b = ' + f2n(e.b)).at(add(O, mul(vb, 0.5))).show(ok);
        G.tc.text('c = ' + f2n(e.c)).at(add(O, mul(vc, 0.6))).show(ok);
      }
    };
  });

  // ================================================================ M4 loaded bar
  scene('so-loads', function () {
    var NM = ['Compression', 'Tension', 'Shear', 'Torsion', 'Bending'];
    function def3(t, Q, u, v, w) {
      var X, Y = v, Z = w;
      if (t === 1) { X = (u - 3) * (1 + 0.3 * Q); Y = v * (1 - 0.09 * Q); Z = w * (1 - 0.09 * Q); }
      else if (t === 0) { X = (u - 3) * (1 - 0.25 * Q); Y = v * (1 + 0.075 * Q); Z = w * (1 + 0.075 * Q); }
      else if (t === 2) { X = u - 3 + 0.9 * Q * (v + 0.5); }
      else if (t === 3) { var th = 90 * Q * u / 6 * PI / 180; X = u - 3; Y = v * Math.cos(th) - w * Math.sin(th); Z = v * Math.sin(th) + w * Math.cos(th); }
      else { var s = u / 6, d = 4.8 * Q * s * (1 - s), dp = 4.8 * Q * (1 - 2 * s) / 6, nn = Math.sqrt(1 + dp * dp); X = u - 3 + v * dp / nn; Y = -d + v / nn; }
      return [X / 3, Y / 3 * 1.15, Z / 3 * 1.15];
    }
    var CORN = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
    return {
      view: [-18, -26], scale: fit(3.4, 1.9, 0.9, 0.86),
      sliders: [{ id: 'q', label: 'Load', min: 0, max: 100, step: 1, show: function (v) { return v.toFixed(0) + ' %'; } }],
      buttons: [
        { label: 'Loading', run: function (a) { var t = Math.round(a.P('ty', 1)); a.set('mys', 0); a.set('ty', (t + 1) % 5); }, text: function (e) { return e.mys > 0.5 ? 'Mystery bar' : NM[Math.round(e.ty)]; } },
        { label: 'Fibres', run: function (a) { a.set('fib', a.P('fib', 0) > 0.5 ? 0 : 1); }, on: function (e) { return e.fib > 0.5; } }
      ],
      trips: [function (e) { return e.mys > 0.5 ? 'Which loading is this?' : NM[Math.round(e.t)] + ' · load ' + Math.round(e.Q * 100) + ' %'; }, function () { return 'ILLUSTRATIVE, exaggerated'; }],
      build: function (a) {
        var G = a.G, i, j, body = a.col('body', '#0e7c86');
        G.long = []; G.ring = [];
        for (j = 0; j < 4; j++) for (i = 0; i < 12; i++) G.long.push({ j: j, i: i, l: a.line(a.base, body, 4) });
        for (i = 0; i <= 6; i++) for (j = 0; j < 4; j++) G.ring.push({ i: i, j: j, l: a.line(a.base, body, i === 0 || i === 6 ? 4 : 2) });
        G.top = []; G.bot = [];
        for (i = 0; i < 12; i++) { G.top.push(a.line(a.base, a.col('force', '#dc2626'), 5)); G.bot.push(a.line(a.base, a.col('ela', '#16a34a'), 5)); }
        for (i = 0; i <= 6; i++) a.line(a.base, 'rgba(148,163,184,.6)', 1, true).set(def3(1, 0, i, -0.5, 0.5), def3(1, 0, i, 0.5, 0.5));
        a.line(a.base, 'rgba(148,163,184,.6)', 1, true).set(def3(1, 0, 0, 0.5, 0.5), def3(1, 0, 6, 0.5, 0.5));
        a.line(a.base, 'rgba(148,163,184,.6)', 1, true).set(def3(1, 0, 0, -0.5, 0.5), def3(1, 0, 6, -0.5, 0.5));
        G.f = [0, 1, 2].map(function () { return a.arrow(a.base, a.col('force', '#dc2626'), 6); });
        G.s = [0, 1].map(function () { return a.arrow(a.base, a.col('ela', '#16a34a'), 6); });
      },
      update: function (a, e) {
        var G = a.G, t = Math.round(e.t), Q = e.Q;
        G.long.forEach(function (s) { var c = CORN[s.j]; s.l.set(def3(t, Q, s.i / 2, c[0], c[1]), def3(t, Q, (s.i + 1) / 2, c[0], c[1])); });
        G.ring.forEach(function (s) { var c = CORN[s.j], d = CORN[(s.j + 1) % 4]; s.l.set(def3(t, Q, s.i, c[0], c[1]), def3(t, Q, s.i, d[0], d[1])); });
        var fib = e.fib > 0.5 && t === 4;
        for (var i = 0; i < 12; i++) {
          G.top[i].show(fib); G.bot[i].show(fib);
          if (fib) { G.top[i].set(def3(t, Q, i / 2, 0.5, 0.5), def3(t, Q, (i + 1) / 2, 0.5, 0.5)); G.bot[i].set(def3(t, Q, i / 2, -0.5, 0.5), def3(t, Q, (i + 1) / 2, -0.5, 0.5)); }
        }
        var on = Q > 0.02, L = def3(t, Q, 0, 0, 0), Rr = def3(t, Q, 6, 0, 0), k = 0.15 + 0.35 * Q;
        var Z = [0, 0, 0], F = [[Z, Z], [Z, Z], [Z, Z]], S = [[Z, Z], [Z, Z]];
        if (on && t === 1) { F[0] = [Rr, add(Rr, [k, 0, 0])]; F[1] = [L, add(L, [-k, 0, 0])]; }
        if (on && t === 0) { F[0] = [add(Rr, [k + 0.05, 0, 0]), Rr]; F[1] = [add(L, [-k - 0.05, 0, 0]), L]; }
        if (on && t === 2) { var tp = def3(t, Q, 3, 0.62, 0), bt = def3(t, Q, 3, -0.62, 0); F[0] = [add(tp, [-0.25, 0.04, 0]), add(tp, [-0.25 + k, 0.04, 0])]; F[1] = [add(bt, [0.25, -0.04, 0]), add(bt, [0.25 - k, -0.04, 0])]; }
        if (on && t === 3) { F[0] = [add(Rr, [0.1, 0.34, -0.1]), add(Rr, [0.1, 0.34, -0.1 + k])]; F[1] = [add(L, [-0.1, 0.34, 0.1]), add(L, [-0.1, 0.34, 0.1 - k])]; }
        if (on && t === 4) { var m = def3(t, Q, 3, 0.55, 0); F[2] = [add(m, [0, k + 0.08, 0]), m]; var l2 = def3(t, Q, 0.1, -0.55, 0), r2_ = def3(t, Q, 5.9, -0.55, 0); S[0] = [add(l2, [0, -k, 0]), l2]; S[1] = [add(r2_, [0, -k, 0]), r2_]; }
        G.f.forEach(function (f, i) { f.set(F[i][0], F[i][1]); });
        G.s.forEach(function (f, i) { f.set(S[i][0], S[i][1]); });
      }
    };
  });

  // ================================================================ M5 squeeze and shear
  scene('so-bulk', function () {
    var NM = ['steel', 'aluminium', 'copper', 'water'];
    return {
      view: [-18, -30], scale: fit(2.4, 2.1, 0.9, 0.86),
      sliders: [
        { id: 'P', label: 'Pressure', min: 0, max: 500, step: 10, show: function (v) { return v.toFixed(0) + ' MPa'; }, before: function (a) { a.set('tab', 0); } },
        { id: 'F', label: 'Side force', min: 0, max: 100, step: 5, show: function (v) { return v.toFixed(0) + ' kN'; }, before: function (a) { a.set('tab', 1); } }
      ],
      buttons: [
        { label: 'Test', run: function (a) { a.set('tab', a.P('tab', 0) > 0.5 ? 0 : 1); }, text: function (e) { return e.tab > 0.5 ? 'Test: shear' : 'Test: squeeze'; } },
        { label: 'Material', run: function (a) { var id = a.P('tab', 0) > 0.5 ? 'm2' : 'm'; a.set(id, (Math.round(a.P(id, 0)) + 1) % 4); }, text: function (e) { return NM[Math.round(e.tab > 0.5 ? e.m2 : e.m)]; } }
      ],
      trips: [function (e) { return e.tab > 0.5 ? (e.Sm > 0 ? 'θ = ' + (e.th * 100000).toFixed(2) + ' ×10⁻⁵ rad' : 'A liquid has no shear modulus') : 'ΔV = ' + (+e.dv).toFixed(3) + ' cm³'; },
        function (e) { return e.tab > 0.5 ? (e.Sm > 0 ? 'Top moves ' + (+e.dx).toFixed(2) + ' µm' : 'it flows') : 'drawing exaggerated'; }],
      build: function (a) {
        var G = a.G;
        G.sq = a.group(a.base); G.sh = a.group(a.base);
        G.cube = a.box(G.sq, 'rgba(14,124,134,.62)', 'rgba(14,124,134,.45)', '1.5px solid #0e5f66');
        var s = 0.5, ge = [[-s, -s, -s], [s, -s, -s], [s, -s, s], [-s, -s, s], [-s, s, -s], [s, s, -s], [s, s, s], [-s, s, s]];
        [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(function (q) { a.line(G.sq, GHOST, 2, true).set(ge[q[0]], ge[q[1]]); });
        G.pr = []; for (var i = 0; i < 6; i++) G.pr.push(a.arrow(G.sq, a.col('force', '#dc2626'), 6));
        var f = function () { return a.face(G.sh, 'rgba(14,124,134,.45)', '1.5px solid #0e5f66'); };
        G.F = [f(), f(), f(), f(), f(), f()];
        a.box(G.sh, '#94a3b8', '#64748b', '1px solid #475569').set(-0.75, 0.75, -0.36, -0.3, -0.55, 0.55);
        [[-0.55, -0.3, 0.5], [0.55, -0.3, 0.5], [-0.55, 0.3, 0.5], [0.55, 0.3, 0.5]].forEach(function (p) { a.line(G.sh, GHOST, 2, true).set([p[0], -0.3, 0.52], [p[0], 0.3, 0.52]); });
        a.line(G.sh, GHOST, 2, true).set([-0.55, 0.3, 0.52], [0.55, 0.3, 0.52]);
        G.fa = a.arrow(G.sh, a.col('force', '#dc2626'), 7); G.fb = a.arrow(G.sh, a.col('force', '#dc2626'), 7);
        G.tag = a.tag('', '#b45309', 'd');
      },
      update: function (a, e) {
        var G = a.G, tab = e.tab > 0.5;
        G.sq.style.display = tab ? 'none' : ''; G.sh.style.display = tab ? '' : 'none';
        if (!tab) {
          var h = e.side / 5.4 * 0.5;
          G.cube.set(-h, h, -h, h, -h, h);
          var len = 0.12 + 0.3 * e.P / 500, i = 0;
          [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(function (d) {
            var tip = mul(d, h + 0.03), from = mul(d, h + 0.03 + len);
            if (e.P > 0) G.pr[i].set(from, tip); else G.pr[i].set(tip, tip);
            i++;
          });
          G.tag.text('pressure ' + e.P.toFixed(0) + ' MPa').at([0, -0.82, 0.4]);
        } else {
          var liq = !(e.Sm > 0), x = liq ? 0 : e.sh / 6 * 1.1, w = 1.1, y0 = -0.3, y1 = liq && e.F > 0 ? -0.2 : 0.3, d = 0.5, X0 = -0.55;
          if (liq && e.F > 0) { w = 1.35; X0 = -0.65; }
          var hl = Math.hypot(x, y1 - y0);
          G.F[0].put([X0 + x, y1, -d], [1, 0, 0], [0, 0, 1], w, 2 * d); G.F[1].put([X0, y0, -d], [1, 0, 0], [0, 0, 1], w, 2 * d);
          G.F[2].put([X0 + x, y1, d], [1, 0, 0], [-x, y0 - y1, 0], w, hl); G.F[3].put([X0 + x, y1, -d], [1, 0, 0], [-x, y0 - y1, 0], w, hl);
          G.F[4].put([X0 + x, y1, -d], [0, 0, 1], [-x, y0 - y1, 0], 2 * d, hl); G.F[5].put([X0 + x + w, y1, -d], [0, 0, 1], [-x, y0 - y1, 0], 2 * d, hl);
          var k = e.F / 100 * 0.5;
          G.fa.set([X0 + x + 0.15, y1 + 0.09, 0], [X0 + x + 0.2 + k, y1 + 0.09, 0]);
          if (!liq) G.fb.set([0.4, -0.44, 0.58], [0.35 - k, -0.44, 0.58]); else G.fb.set([0, 0, 0], [0, 0, 0]);
          G.tag.text(liq ? 'water flows away' : 'force ' + e.F.toFixed(0) + ' kN').at([0, 0.62, 0]);
        }
      }
    };
  });

  // ================================================================ M6 hanging wire
  scene('so-wire', function () {
    var NM = ['steel', 'aluminium', 'copper', 'iron', 'brass'], COL = ['#64748b', '#9ca3af', '#c2693b', '#4b5563', '#b8962e'];
    return {
      view: [-12, -24], scale: fit(1.5, 2.15, 0.9, 0.9), shift: function (W, H, n, a) { return [0, 0.92 * a.S]; },
      sliders: [
        { id: 'F', label: 'Load', min: 0, max: 200, step: 5, show: function (v) { return v.toFixed(0) + ' N'; } },
        { id: 'd', label: 'Diameter', min: 0.5, max: 3, step: 0.1, show: function (v) { return v.toFixed(1) + ' mm'; } },
        { id: 'L', label: 'Length', min: 0.5, max: 5, step: 0.1, show: function (v) { return v.toFixed(1) + ' m'; } }
      ],
      buttons: [{ label: 'Material', run: function (a) { a.set('m', (Math.round(a.P('m', 0)) + 1) % 5); }, text: function (e) { return NM[Math.round(e.m)]; } }],
      trips: [function (e) { return 'Stress ' + f1(e.sg) + ' MPa'; }, function (e) { return e.ok_ > 0.5 ? 'ΔL = ' + (+e.dL).toFixed(3) + ' mm' : 'beyond elastic limit'; }],
      build: function (a) {
        var G = a.G;
        beam(a, -0.5, 0.5, 1.74);
        a.box(a.base, '#8d6e53', '#a68466').set(-0.62, 0.62, -0.07, -0.02, -0.34, 0.34);
        a.line(a.base, '#475569', 7).set([-0.5, -0.02, 0], [-0.5, 1.78, 0]);
        G.w = {}; G.bot = a.group(a.base);
        G.load = a.cylY(a.base, 16, 'rgba(220,38,38,.55)', 'rgba(248,113,113,.95)', '1px solid #991b1b');
        G.nat = a.line(a.base, GHOST, 2, true);
        G.ar = a.arrow(a.base, a.col('chg', '#d97706'), 5);
        G.t1 = a.tag('', '#0e7c86', 'r'); G.t2 = a.tag('', '#b45309', 'l'); G.t3 = a.tag('', '#b91c1c', 'd');
      },
      update: function (a, e) {
        var G = a.G, m = Math.round(e.m), top = 1.74, nat = top - (0.34 + 0.18 * e.L), yb = nat - e.dd / 6.4;
        var key = m + ':' + Math.round(e.d * 10);
        if (G.key !== key) { G.key = key; if (G.wl) G.wl.parentNode.removeChild(G.wl); G.wl = a.line(a.base, COL[m], 2 + 3.2 * e.d); }
        G.wl.set([0, top, 0], [0, yb, 0]);
        var h = 0.2 + 0.1 * e.F / 200, r = 0.15 + 0.05 * e.F / 200;
        G.load.set(0, yb - h, yb, 0, r);
        G.nat.set([-0.28, nat, 0], [0.3, nat, 0]);
        G.ar.set([0.3, nat, 0], [0.3, yb, 0]);
        G.t1.text(NM[m] + ' · d ' + e.d.toFixed(1) + ' mm').at([-0.03, (top + yb) / 2, 0]);
        G.t2.text(e.ok_ > 0.5 ? 'ΔL ' + (+e.dL).toFixed(3) + ' mm' : 'beyond elastic limit').at([0.5, nat + 0.14, 0]);
        G.t3.text(e.F.toFixed(0) + ' N').at([0, yb - h - 0.06, 0.2]);
      }
    };
  });

  // ================================================================ M7 Young modulus bench
  scene('so-youngs', function () {
    var NM = ['sample (steel)', 'new steel', 'new copper', 'new aluminium'], COL = ['#64748b', '#64748b', '#c2693b', '#9ca3af'];
    return {
      view: [-12, -24], scale: fit(1.7, 2.2, 0.9, 0.9), shift: function (W, H, n, a) { return [0, 0.95 * a.S]; },
      buttons: [
        { label: '+ mass', run: function (a) { a.set('n', Math.min(6, a.P('n', 0) + 1)); } },
        { label: '− mass', run: function (a) { a.set('n', Math.max(0, a.P('n', 0) - 1)); } },
        { label: 'Wire', run: function (a) { a.set('n', 0); a.set('p', 0); a.set('ln', 0); a.set('wi', (Math.round(a.P('wi', 0)) + 1) % 4); }, text: function (e) { return NM[Math.round(e.wi)]; } }
      ],
      trips: [function (e) { return 'Load ' + f1(e.F) + ' N'; }, function (e) { return 'Vernier ' + (+e.x).toFixed(2) + ' mm'; }],
      build: function (a) {
        var G = a.G;
        beam(a, -0.55, 0.55, 1.8);
        a.line(a.base, '#475569', 3).set([-0.22, 1.8, 0], [-0.22, 0.5, 0]);
        a.cylY(a.base, 14, 'rgba(100,116,139,.8)', '#cbd5e1', '1px solid #334155').set(-0.22, 0.3, 0.5, 0, 0.12);
        G.test = a.line(a.base, '#0e7c86', 4);
        G.ref = a.box(a.base, 'rgba(148,163,184,.55)', 'rgba(148,163,184,.4)', '1px solid #475569'); G.ref.set(-0.3, -0.14, 0.9, 1.2, -0.05, 0.05);
        G.ver = a.box(a.base, 'rgba(217,119,6,.55)', 'rgba(217,119,6,.4)', '1px solid #92400e');
        G.bar = a.line(a.base, '#92400e', 3);
        G.hang = a.line(a.base, '#334155', 3);
        G.discs = []; for (var i = 0; i < 6; i++) G.discs.push(a.cylY(a.base, 14, 'rgba(220,38,38,.6)', 'rgba(248,113,113,.95)', '1px solid #991b1b'));
        G.t1 = a.tag('reference', '#475569', 'r'); G.t2 = a.tag('test wire', '#0e7c86', 'l'); G.t3 = a.tag('', '#b45309', 'l'); G.t4 = a.tag('', '#b91c1c', 'd');
      },
      update: function (a, e) {
        var G = a.G, drop = e.x * 0.11, end = 0.62 - drop, n = Math.round(e.n);
        G.test.set([0.22, 1.8, 0], [0.22, end, 0]);
        G.ver.set(0.12, 0.34, 0.9 - drop, 1.14 - drop, -0.05, 0.05);
        G.bar.set([-0.14, 1.05, 0.06], [0.12, 1.02 - drop, 0.06]);
        var base = end - 0.36;
        G.hang.set([0.22, end, 0], [0.22, base, 0]);
        G.discs.forEach(function (d, i) { if (i < n) { d.style.display = ''; d.set(0.22, base + i * 0.056, base + i * 0.056 + 0.046, 0, 0.14); } else d.style.display = 'none'; });
        G.t1.at([-0.24, 1.55, 0]); G.t2.at([0.24, 1.55, 0]);
        G.t3.text('vernier ' + (+e.x).toFixed(2) + ' mm').at([0.37, 1.02 - drop, 0]);
        G.t4.text(n + ' × 0.5 kg = ' + f1(e.F) + ' N').at([0.22, base - 0.07, 0.15]);
      }
    };
  });

  // ================================================================ M8 spring and cart
  scene('so-spring', function () {
    var TURNS = 11, PER = 8;
    return {
      view: [-18, -22], scale: fit(2.7, 1.5, 0.92, 0.86),
      sliders: [
        { id: 'x', label: 'Extension', min: 0, max: 10, step: 0.5, show: function (v) { return v.toFixed(1) + ' cm'; }, before: function (a) { a.set('tab', 0); a.set('rel', 0); } },
        { id: 'k', label: 'k', min: 100, max: 1000, step: 50, show: function (v) { return v.toFixed(0) + ' N/m'; }, before: function (a) { a.set('tab', 0); } }
      ],
      buttons: [
        { label: 'Release', run: function (a) { if (a.P('rel', 0) > 0.5) { a.eng.stopClock('ck'); a.set('rel', 0); a.set('ck', 0); } else { a.set('tab', 0); a.set('rel', 1); play(a, 'ck'); } }, text: function (e) { return e.rel > 0.5 ? 'Hold again' : 'Release'; }, on: function (e) { return e.rel > 0.5; } },
        { label: 'Wire', run: function (a) { a.set('tab', a.P('tab', 0) > 0.5 ? 0 : 1); }, text: function (e) { return e.tab > 0.5 ? 'Show spring' : 'Show wire'; } }
      ],
      trips: [function (e) { return e.tab > 0.5 ? 'Wire k = ' + (e.kw / 10000).toFixed(2) + ' ×10⁴ N/m' : 'F = ' + f1(e.F) + ' N'; }, function (e) { return 'Energy ' + (+e.E).toFixed(3) + ' J' + (e.tab > 0.5 ? '' : ' · v ' + (+e.v).toFixed(2) + ' m/s'); }],
      build: function (a) {
        var G = a.G;
        G.sp = a.group(a.base); G.wi = a.group(a.base);
        a.box(G.sp, '#8d6e53', '#a68466').set(-1.3, 1.3, -0.25, -0.2, -0.3, 0.3);
        a.box(G.sp, '#64748b', '#475569').set(-1.28, -1.18, -0.2, 0.34, -0.2, 0.2);
        G.coil = []; for (var i = 0; i < TURNS * PER; i++) G.coil.push(a.line(G.sp, a.col('body', '#0e7c86'), 4));
        G.cart = a.box(G.sp, 'rgba(220,38,38,.75)', 'rgba(220,38,38,.55)', '1px solid #991b1b');
        G.wh = [0, 1, 2, 3].map(function () { return a.dot(G.sp, '#1f2937', Math.max(8, 0.11 * a.S), true); });
        G.nat = a.line(G.sp, GHOST, 2, true); G.nat.set([-0.28, -0.2, 0.3], [-0.28, 0.4, 0.3]);
        G.fa = a.arrow(G.sp, a.col('force', '#dc2626'), 6);
        a.box(G.wi, '#64748b', '#475569', '1px solid #334155').set(-0.4, 0.4, 0.78, 0.86, -0.16, 0.16);
        G.ww = a.line(G.wi, '#64748b', 7);
        G.wl = a.cylY(G.wi, 16, 'rgba(220,38,38,.55)', 'rgba(248,113,113,.95)', '1px solid #991b1b');
        G.t1 = a.tag('', '#b91c1c', 'd'); G.t2 = a.tag('', '#b45309', 'd');
      },
      update: function (a, e) {
        var G = a.G, tab = e.tab > 0.5;
        G.sp.style.display = tab ? 'none' : ''; G.wi.style.display = tab ? '' : 'none';
        if (!tab) {
          var x0 = -1.18, end = -0.28 + e.ext * 0.07, cart = end + e.cart * 0.16, N = TURNS * PER, prev = null;
          for (var i = 0; i <= N; i++) {
            var q = i / N, th = q * TURNS * 2 * PI, p = [x0 + (end - x0) * q, 0.03 + 0.13 * Math.sin(th), 0.13 * Math.cos(th)];
            if (prev) G.coil[i - 1].set(prev, p);
            prev = p;
          }
          G.cart.set(cart, cart + 0.34, -0.11, 0.17, -0.17, 0.17);
          [[0.07, 0.18], [0.27, 0.18], [0.07, -0.18], [0.27, -0.18]].forEach(function (w, i) { G.wh[i].at([cart + w[0], -0.13, w[1]]); });
          if (e.rel < 0.5) G.fa.set([cart + 0.36, 0.03, 0], [cart + 0.38 + e.F * 0.006, 0.03, 0]); else G.fa.set([0, 0, 0], [0, 0, 0]);
          G.t1.text(e.rel > 0.5 ? 'v = ' + (+e.v).toFixed(2) + ' m/s' : 'F = ' + f1(e.F) + ' N').at([cart + 0.3, 0.42, 0]);
          G.t2.text('stored ' + (+e.E).toFixed(3) + ' J').at([-0.75, -0.45, 0.3]);
        } else {
          var yb = 0.1 - e.xw * 0.18;
          G.ww.set([0, 0.8, 0], [0, yb, 0]);
          G.wl.set(0, yb - 0.26, yb, 0, 0.15);
          G.t1.text('stretch ' + (+e.xw).toFixed(2) + ' mm (magnified)').at([0, 0.98, 0]);
          G.t2.text('stored ' + (+e.E).toFixed(3) + ' J').at([0, yb - 0.4, 0.2]);
        }
      }
    };
  });
})(typeof window !== 'undefined' ? window : this);
