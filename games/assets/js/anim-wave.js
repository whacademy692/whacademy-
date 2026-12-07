/**
 * anim-wave.js — W.H. Academy · Animation Lab (waves add-on, Federal Class 11 Physics, unit 9)
 * ----------------------------------------------------------------------------
 * Loaded after anim-scenes.js. It ADDS one shape type and seven CSS-3D models; it does not change any existing one.
 *
 * Shape:
 *   wfield  a small colour map made of SVG cells
 *           kind "gap"     Huygens sum of at least 30 point sources across a gap (ripple tank)
 *           kind "stress"  stress-colour picture of a plastic hook or notched bar between crossed polaroids
 *
 * ILLUSTRATIVE: the field pictures are teaching models (two-dimensional waves, a prescribed stress field), not a full simulation.
 * ----------------------------------------------------------------------------
 */
(function (root) {
  'use strict';

  var A = root.WHA_Anim;
  if (!A || !A.SHAPES) { if (root.console) root.console.warn('[anim] anim-wave.js needs the animation engine'); return; }
  var SHAPES = A.SHAPES, H = A.helpers, svg = H.svg, f2 = H.f2, clamp = H.clamp;

  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function rgb(c) { return 'rgb(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ')'; }

  // ------------------------------------------------------------ stress model (also used by the tests)
  /** unit square, y up. Returns null outside the plastic, otherwise the relative stress 0..1 */
  function stressAt(shape, u, v) {
    var d, s;
    if (shape === 1) {                                   // notched bar: 0 <= u <= 1, 0.28 <= v <= 0.72, notch from the top at u = 0.5 down to v = 0.52
      if (u < 0.02 || u > 0.98 || v < 0.28 || v > 0.72) return null;
      var half = Math.max(0, (v - 0.52) / 0.20) * 0.07;  // the notch is a thin wedge that narrows to the tip
      if (v > 0.52 && Math.abs(u - 0.5) < 0.07 - half * 0.9 + 0.0) return null;
      d = Math.hypot(u - 0.5, v - 0.52);
      s = 0.10 + 0.90 * Math.exp(-d * d / 0.012);
      return Math.min(1, s);
    }
    // hook: U-bend (half ring) with a long shank on the left and a short tip on the right
    var cx = 0.5, cy = 0.5, ri = 0.13, ro = 0.31, rr = Math.hypot(u - cx, v - cy);
    var inBend = v <= cy && rr >= ri && rr <= ro;
    var shank = u >= cx - ro && u <= cx - ri && v > cy && v <= 0.97;
    var tip = u >= cx + ri && u <= cx + ro && v > cy && v <= 0.64;
    if (!(inBend || shank || tip)) return null;
    d = Math.hypot(u - cx, v - (cy - ri));
    s = 0.10 + 0.90 * Math.exp(-d * d / 0.018);
    return Math.min(1, s);
  }
  function sin2(x) { var s = Math.sin(x * Math.PI / 180); return s * s; }
  /** colour (0..1 each) after crossed (par = 0) or parallel (par = 1) polaroids for a retardation D in nm */
  function polar(D, par) {
    var r = sin2(180 * D / 650), g = sin2(180 * D / 550), b = sin2(180 * D / 450);
    return par ? [1 - r, 1 - g, 1 - b] : [r, g, b];
  }

  // ------------------------------------------------------------ the shape
  SHAPES.wfield = function (def, eng, node, where) {
    var kind = def.kind || 'gap';
    var box = (def.box || [0, 0, 10, 8]).map(function (v, i) { return eng.cx(v, where + '.box' + i, 0); });
    var nx0 = def.nx || 48, ny0 = def.ny || 30;
    var cells = [], arc = null, i, j;
    var gapG = svg('g', {}, node.g);
    var q = {};
    ['lam', 'gap', 't', 'mode', 'load', 'ana', 'shp', 'px', 'py'].forEach(function (k) { if (def[k] !== undefined) q[k] = eng.cx(def[k], where + '.' + k, 0); });
    var span = def.span || [-20, 20, 0, 24];               // gap: physical rectangle in cm (x0, x1, y0, y1)
    var out = def.out;                                      // stress: param that receives the retardation at the probe
    if (kind === 'gap' && def.arc) { arc = svg('path', {}, node.g); arc.style.fill = 'none'; arc.style.stroke = eng.roleCss(def.arcRole || 'warm', where); arc.style.strokeWidth = 'calc(var(--anim-sw, 1) * 2.4px)'; }
    var probe = kind === 'stress' ? svg('circle', {}, node.g) : null;
    if (probe) { probe.style.fill = 'none'; probe.style.stroke = eng.roleCss(def.probeRole || 'warm', where); probe.style.strokeWidth = 'calc(var(--anim-sw, 1) * 2.5px)'; }
    var outline = kind === 'stress' ? svg('rect', {}, node.g) : null;
    var last = '', built = false, nx = nx0, ny = ny0, cw = 0, ch = 0, lastOut = null;

    function build(narrow) {
      while (gapG.firstChild) gapG.removeChild(gapG.firstChild);
      cells = [];
      nx = narrow ? Math.round(nx0 * 0.7) : nx0; ny = narrow ? Math.round(ny0 * 0.7) : ny0;
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var r = svg('rect', {}, gapG); r.setAttribute('shape-rendering', 'crispEdges'); r.style.stroke = 'none'; cells.push(r); }
      built = true; last = '';
    }

    var COLS = { neg: [8, 47, 73], mid: [30, 100, 140], pos: [186, 230, 253], d0: [15, 23, 42], d1: [251, 191, 36] };
    var SRC = [];

    function gapField(env, t, lam, a, inten) {
      var N = Math.max(30, Math.min(80, Math.ceil(a / 0.5))), k, n = 0, w = a / N, x0 = span[0], x1 = span[1], y0 = span[2], y1 = span[3];
      SRC.length = 0;
      for (k = 0; k < N; k++) SRC.push(-a / 2 + (k + 0.5) * w);
      var vals = new Array(nx * ny), mx = 1e-9, ii, jj, xs, ys, re, im, rk, ph, cph = 360 * t;
      for (jj = 0; jj < ny; jj++) {
        ys = y0 + (jj + 0.5) / ny * (y1 - y0);
        for (ii = 0; ii < nx; ii++) {
          xs = x0 + (ii + 0.5) / nx * (x1 - x0); re = 0; im = 0;
          for (k = 0; k < N; k++) {
            rk = Math.hypot(xs - SRC[k], ys + 0.0001);
            ph = (360 * rk / lam - cph) * Math.PI / 180; var wgt = 1 / Math.sqrt(Math.max(rk, 0.4));
            re += Math.cos(ph) * wgt; im += Math.sin(ph) * wgt;
          }
          re *= w; im *= w;
          var amp = Math.hypot(re, im); if (amp > mx) mx = amp;
          vals[n++] = inten ? amp * amp : re;
        }
      }
      var s = inten ? 1 / (mx * mx) : 1 / mx;
      for (n = 0; n < vals.length; n++) vals[n] *= s;
      return vals;
    }
    function arcPoints(lam, a, R) {
      var N = Math.max(30, Math.min(80, Math.ceil(a / 0.5))), w = a / N, pts = [], th, k, re, im, x, y, rk, ph, mx = 1e-9, amps = [];
      for (th = -89; th <= 89; th += 2) {
        x = R * Math.sin(th * Math.PI / 180); y = R * Math.cos(th * Math.PI / 180); re = 0; im = 0;
        for (k = 0; k < N; k++) { rk = Math.hypot(x - (-a / 2 + (k + 0.5) * w), y); ph = 360 * rk / lam * Math.PI / 180; re += Math.cos(ph) / Math.sqrt(rk); im += Math.sin(ph) / Math.sqrt(rk); }
        var I = re * re + im * im; if (I > mx) mx = I; amps.push([th, I]);
      }
      amps.forEach(function (p) { p[1] /= mx; });
      return amps;
    }

    return {
      update: function (c) {
        var env = c.env, bx = box[0](env), by = box[1](env), bw = box[2](env), bh = box[3](env);
        var p0 = c.map(bx, by + bh), p1 = c.map(bx + bw, by);
        if (!isFinite(p0[0] + p1[0] + p0[1] + p1[1])) return false;
        var narrow = (p1[0] - p0[0]) < 330;
        if (!built || (narrow ? Math.round(nx0 * 0.7) : nx0) !== nx) build(narrow);
        cw = (p1[0] - p0[0]) / nx; ch = (p1[1] - p0[1]) / ny;
        var key, vals, n = 0;
        if (kind === 'gap') {
          var lam = q.lam(env), a = q.gap(env), t = q.t ? q.t(env) : 0, mode = q.mode ? q.mode(env) : 0;
          key = [lam, a, mode, mode > 0.5 ? 0 : Math.round(t * 400), nx, f2(p0[0]), f2(p1[0])].join('|');
          if (key !== last) {
            last = key; vals = gapField(env, t, lam, a, mode > 0.5);
            for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
              var v = vals[n], col, r = cells[n++];
              if (mode > 0.5) col = mix(COLS.d0, COLS.d1, Math.pow(clamp(v, 0, 1), 0.6));
              else col = v < 0 ? mix(COLS.mid, COLS.neg, clamp(-v, 0, 1)) : mix(COLS.mid, COLS.pos, clamp(v, 0, 1));
              r.setAttribute('x', f2(p0[0] + i * cw)); r.setAttribute('y', f2(p0[1] + j * ch)); r.setAttribute('width', f2(cw + 0.6)); r.setAttribute('height', f2(ch + 0.6));
              r.style.fill = rgb(col);
            }
          }
          if (arc) {
            var R = Math.min(span[1], span[3]) * 0.8, pts = arcPoints(lam, a, R), d = '', sx = (p1[0] - p0[0]) / (span[1] - span[0]), sy = (p0[1] - p1[1]) / (span[3] - span[2]);
            pts.forEach(function (pp, k) {
              var rad = R * (1 + 0.18 * pp[1]), th = pp[0] * Math.PI / 180, X = rad * Math.sin(th), Y = rad * Math.cos(th);
              d += (k ? 'L' : 'M') + f2(p0[0] + (X - span[0]) * sx) + ' ' + f2(p0[1] - (Y - span[2]) * sy);
            });
            arc.setAttribute('d', d);
          }
          if (!(def.still)) eng._simLive = mode < 0.5;
        } else {
          var shp = Math.round(q.shp(env)), load = q.load(env) / 100, ana = q.ana(env) > 0.5 ? 1 : 0, pu = q.px ? q.px(env) : 0.5, pv = q.py ? q.py(env) : 0.5;
          key = [shp, load, ana, nx, f2(p0[0]), f2(p1[0])].join('|');
          if (key !== last) {
            last = key;
            for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
              var u = (i + 0.5) / nx, vv = 1 - (j + 0.5) / ny, s = stressAt(shp, u, vv), r2 = cells[n++];
              r2.setAttribute('x', f2(p0[0] + i * cw)); r2.setAttribute('y', f2(p0[1] + j * ch)); r2.setAttribute('width', f2(cw + 0.6)); r2.setAttribute('height', f2(ch + 0.6));
              if (s === null) { r2.style.fillOpacity = '0'; continue; }
              var cc = polar(load * s * 2000, ana);
              r2.style.fillOpacity = '1'; r2.style.fill = rgb([cc[0] * 255, cc[1] * 255, cc[2] * 255]);
            }
          }
          var ps = stressAt(shp, pu, pv), D = ps === null ? 0 : load * ps * 2000;
          var pp2 = c.map(bx + pu * bw, by + pv * bh);
          probe.setAttribute('cx', f2(pp2[0])); probe.setAttribute('cy', f2(pp2[1])); probe.setAttribute('r', f2(8));
          if (out && eng.paramDefs[out] && (lastOut === null || Math.abs(D - lastOut) > 0.4)) { lastOut = D; eng.setParam(out, Math.round(D), 'preset'); }
        }
      }
    };
  };

  root.WHA_Wave = { stressAt: stressAt, polar: polar };
})(typeof window !== 'undefined' ? window : this);

/**
 * Waves 3-D models (Class 11 Physics, unit 9). Pure CSS-3D; registers its builders with anim-scenes.js.
 * The shared frame below is the same one anim-fluid.js and anim-solid.js use. All numbers come from the lesson engine.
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

  // ================================================================ M1 intensity sphere
  scene('wv-intensity', function () {
    var N = 120;
    var RV = 1.05;   // the sphere is drawn at a fixed size; the view 'pulls back' so 1 m = RV / r scene units
    return {
      view: [-18, -28], scale: fit(3.1, 3.1, 0.9, 0.86),
      sliders: [
        { id: 'P', label: 'Power', min: 1, max: 100, step: 1, show: function (v) { return v.toFixed(0) + ' W'; } },
        { id: 'r', label: 'Distance', min: 1, max: 10, step: 0.1, show: function (v) { return v.toFixed(1) + ' m'; } },
        { id: 'Ad', label: 'Detector area', min: 0.1, max: 1, step: 0.1, show: function (v) { return v.toFixed(1) + ' m²'; } }
      ],
      buttons: [
        { label: '1 m ghost', run: togg('gh'), on: flag('gh') },
        { label: 'Amplitude bar', run: togg('amp'), on: flag('amp') },
        { label: '4 patches', run: togg('pat'), on: flag('pat') },
        { label: 'Wrong: 1/r', run: togg('w1r'), on: flag('w1r'), cls: 'anim-sc-b--toggle' }
      ],
      trips: [
        function (e) { return 'S = ' + f1(e.S) + ' m² · I = ' + sig3(e.I) + ' W/m²'; },
        function (e) { return 'P detector = ' + sig3(e.Pd) + ' W · amplitude ' + f2s(e.ar) + '×'; },
        function (e) { return e.w1r > 0.5 ? '1/r law would give P×r = ' + sig3(e.P * e.r) + ' W: impossible' : 'equal in all directions, nothing absorbed'; }
      ],
      build: function (a) {
        var G = a.G; G.rv = null; G.rings = []; G.dots = [];
        G.src = a.dot(a.base, '#fbbf24', 15, true); G.src.at([0, 0, 0]);
        var i;
        for (i = 0; i < 5; i++) G.rings.push(a.face(a.base, 'transparent', '1.5px solid rgba(14,124,134,.65)'));
        G.rings.forEach(function (d) { d.style.borderRadius = '50%'; });
        G.ghost = [0, 1, 2].map(function () { var d = a.face(a.base, 'transparent', '1.5px dashed rgba(100,116,139,.8)'); d.style.borderRadius = '50%'; return d; });
        for (i = 0; i < N; i++) G.dots.push(a.dot(a.base, 'rgba(245,158,11,.95)', 5, false));
        G.det = a.face(a.base, 'rgba(220,38,38,.6)', '2px solid #7f1d1d');
        G.p4 = [0, 1, 2, 3].map(function () { return a.face(a.base, 'rgba(220,38,38,.55)', '1.5px solid #7f1d1d'); });
        G.p1 = a.face(a.base, 'rgba(220,38,38,.55)', '1.5px solid #7f1d1d');
        G.bar = a.box(a.base, '#16a34a', '#15803d', '1px solid #14532d'); G.bar0 = a.box(a.base, 'rgba(100,116,139,.35)', 'rgba(100,116,139,.35)', '1px dashed #475569');
        G.tr = a.tag('r', '#0e7c86', 'r'); G.tp = a.tag('A_d', '#b91c1c', 'd'); G.tg = a.tag('1 m', '#475569', 'l'); G.ta = a.tag('amplitude', '#15803d', 'c');
        
      },
      update: function (a, e) {
        var G = a.G, rt = 1 / e.r;
        if (G.rv === null) G.rv = rt;
        draw(a, e, G.rv);
      },
      frame: function (a, e, dt) {
        var G = a.G, rt = 1 / e.r; G.rv += (rt - G.rv) * Math.min(1, dt / 0.13);
        draw(a, e, G.rv, true);
      }
    };
    function draw(a, e, k, tick) {
      var G = a.G, rv = RV, unit = RV * k;   // unit = scene units per metre
      // wire sphere: three great circles + two latitude rings
      G.rings[0].put([-rv, 0, -rv], [1, 0, 0], [0, 0, 1], 2 * rv, 2 * rv);
      G.rings[1].put([0 - rv, rv, 0], [1, 0, 0], [0, -1, 0], 2 * rv, 2 * rv);
      G.rings[2].put([0, rv, -rv], [0, 0, 1], [0, -1, 0], 2 * rv, 2 * rv);
      [3, 4].forEach(function (k, i) { var y = (i ? -0.55 : 0.55) * rv, rr = rv * Math.sqrt(1 - 0.3025); G.rings[k].put([-rr, y, -rr], [1, 0, 0], [0, 0, 1], 2 * rr, 2 * rr); });
      var gh = e.gh > 0.5, g1 = unit;
      G.ghost[0].style.display = G.ghost[1].style.display = G.ghost[2].style.display = gh ? '' : 'none';
      if (gh) { G.ghost[0].put([-g1, 0, -g1], [1, 0, 0], [0, 0, 1], 2 * g1, 2 * g1); G.ghost[1].put([-g1, g1, 0], [1, 0, 0], [0, -1, 0], 2 * g1, 2 * g1); G.ghost[2].put([0, g1, -g1], [0, 0, 1], [0, -1, 0], 2 * g1, 2 * g1); }
      var side = unit * Math.sqrt(e.Ad), n = Math.max(8, Math.ceil(120 * e.P / 100)), t = a.t, i;
      for (i = 0; i < N; i++) {
        var d = G.dots[i], on = i < n;
        d.show(on); if (!on) continue;
        var u = (i * 0.61803 + t * 0.32) % 1, th = Math.acos(1 - 2 * ((i + 0.5) / N)), ph = i * 2.39996, rho = u * rv;
        d.at([rho * Math.sin(th) * Math.cos(ph), rho * Math.cos(th), rho * Math.sin(th) * Math.sin(ph)]);
      }
      var al = clamp((Math.log(e.I) / Math.LN10 + 3.2) / 4.2, 0.12, 1);
      var four = e.pat > 0.5;
      G.det.style.display = four ? 'none' : '';
      G.p1.style.display = G.p4[0].style.display = G.p4[1].style.display = G.p4[2].style.display = G.p4[3].style.display = four ? '' : 'none';
      if (!four) { G.det.style.background = 'rgba(220,38,38,' + al.toFixed(2) + ')'; G.det.put([rv, side / 2, -side / 2], [0, 0, 1], [0, -1, 0], side, side); }
      else {
        var rh = rv / 2;
        G.p1.put([rh, side / 2, -side / 2], [0, 0, 1], [0, -1, 0], side, side);
        [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (c, k) { G.p4[k].put([rv, side - c[1] * side, -side + c[0] * side], [0, 0, 1], [0, -1, 0], side, side); });
      }
      // amplitude bar
      var ab = e.amp > 0.5;
      G.bar.style.display = G.bar0.style.display = ab ? '' : 'none';
      if (ab) { G.bar0.set(1.2, 1.3, 0, 0.55, -0.05, 0.05); G.bar.set(1.3, 1.4, 0, 0.55 * e.ar, -0.05, 0.05); G.ta.show(true).text('amplitude ' + f2s(e.ar) + '× (1 m = 1)').at([1.3, 0.7, 0]); } else G.ta.show(false);
      G.tr.text('r = ' + f1(e.r) + ' m').at([-Math.min(rv + 0.5, 1.7), 0.05, 0]);
      G.tp.text(four ? '4 patches, each ' + f1(e.Ad) + ' m²' : 'A_d = ' + f1(e.Ad) + ' m²').at([Math.min(rv + 0.7, 1.7), -0.05, 0]);
      G.tg.show(gh).text('1 m sphere, same scale').at([0, g1 + 0.12, 0]);
    }
  });

  // ================================================================ M2 two-source interference tank
  scene('wv-two-source', function () {
    var U = 0.135, PW = 192, PH = 112, X0 = -6.4, X1 = 6.4, Y0 = 0, Y1 = 7.2;   // wavelengths
    return {
      view: [-34, -12], front: [-34, -12], side: [0, 90], top: [-88, 0], viewNames: ['Tilted', 'Side', 'Top'], scale: fit(2.0, 1.5, 0.9, 0.8),
      shift: function () { return [0, 14]; },
      sliders: [
        { id: 's', label: 'Separation', min: 0.5, max: 6, step: 0.5, show: function (v) { return v.toFixed(1) + ' λ'; } },
        { id: 'px', label: 'Probe x', min: -5, max: 5, step: 0.1, show: function (v) { return v.toFixed(1) + ' λ'; } },
        { id: 'py', label: 'Probe y', min: 0.5, max: 6, step: 0.1, show: function (v) { return v.toFixed(1) + ' λ'; } }
      ],
      buttons: [
        { label: 'Phase', run: function (a) { a.set('ph', a.P('ph', 0) > 0.5 ? 0 : 1); }, text: function (e) { return e.ph > 0.5 ? 'Antiphase' : 'In phase'; } },
        { label: 'Nodal lines', run: togg('nod'), on: flag('nod') },
        { label: 'Path lengths', run: togg('pth'), on: flag('pth') }
      ],
      trips: [
        function (e) { return 'r₁ = ' + f2s(e.r1) + ' λ · r₂ = ' + f2s(e.r2) + ' λ · d = ' + f2s(e.d) + ' λ'; },
        function (e) { return 'amplitude factor ' + f2s(e.fac) + (e.fac > 1.8 ? ' · LOUD' : (e.fac < 0.2 ? ' · QUIET' : ' · in between')); },
        function () { return 'ILLUSTRATIVE: fall with distance ignored'; }
      ],
      build: function (a) {
        var G = a.G;
        G.pl = a.face(a.base, 'transparent', '2px solid #475569');
        G.cv = document.createElement('canvas'); G.cv.width = PW; G.cv.height = PH; G.cv.style.cssText = 'width:100%;height:100%;display:block;image-rendering:auto';
        G.pl.appendChild(G.cv); G.cx = G.cv.getContext('2d'); G.img = G.cx.createImageData(PW, PH);
        G.pl.put([X0 * U, 0, (Y1 / 2) * U], [1, 0, 0], [0, 0, -1], (X1 - X0) * U, (Y1 - Y0) * U);
        G.s1 = a.dot(a.base, BLUE, 12, true); G.s2 = a.dot(a.base, MAG, 12, true);
        G.pr = a.dot(a.base, '#facc15', 12, true); G.pole = a.line(a.base, '#92400e', 3);
        G.l1 = a.line(a.base, BLUE, 3, true); G.l2 = a.line(a.base, MAG, 3, true);
        G.t1 = a.tag('S₁', '#1d4ed8', 'd'); G.t2 = a.tag('S₂', '#a21a9b', 'd'); G.tp = a.tag('P', '#92400e', 'u');
        G.gr = canvasBill(a, 190, 96, [0, 0.62, -0.2]); G.acc = 0; G.last = 0;
      },
      update: function (a, e) { paint(a, e, 0); },
      frame: function (a, e, dt) { var G = a.G; G.acc += dt; if (G.acc < 0.033) return; G.acc = 0; paint(a, e, a.t); }
    };
    function paint(a, e, t) {
      var G = a.G, s = e.s, anti = e.ph > 0.5, tau = t / 1.5, phi0 = anti ? 180 : 0, nod = e.nod > 0.5;
      var data = G.img.data, px, py, o = 0, x, y, r1, r2, h, fac, v, d;
      for (py = 0; py < PH; py++) {
        y = Y1 - (py + 0.5) / PH * (Y1 - Y0);
        for (px = 0; px < PW; px++) {
          x = X0 + (px + 0.5) / PW * (X1 - X0);
          r1 = Math.hypot(x + s / 2, y); r2 = Math.hypot(x - s / 2, y);
          h = Math.sin(2 * PI * (tau - r1)) + Math.sin(2 * PI * (tau - r2) + phi0 * PI / 180);
          v = clamp(h / 2, -1, 1);
          var R, Gc, B;
          if (v < 0) { var k = -v; R = 30 - 22 * k; Gc = 100 - 53 * k; B = 140 - 67 * k; } else { R = 30 + 156 * v; Gc = 100 + 130 * v; B = 140 + 113 * v; }
          if (nod) {
            d = r1 - r2; fac = anti ? 2 * Math.abs(Math.sin(PI * d)) : 2 * Math.abs(Math.cos(PI * d));
            if (fac < 0.22) { R = 251; Gc = 191; B = 36; }
          }
          data[o++] = R; data[o++] = Gc; data[o++] = B; data[o++] = 255;
        }
      }
      G.cx.putImageData(G.img, 0, 0);
      var P = [e.px * U, 0, (Y1 / 2 - e.py) * U], S1 = [-s / 2 * U, 0, (Y1 / 2) * U], S2 = [s / 2 * U, 0, (Y1 / 2) * U];
      var hp = (Math.sin(2 * PI * (tau - e.r1)) + Math.sin(2 * PI * (tau - e.r2) + phi0 * PI / 180)) / 2;
      var tip = [P[0], hp * 0.07 + 0.03, P[2]];
      G.s1.at(S1); G.s2.at(S2); G.pr.at(tip); G.pole.set([P[0], 0, P[2]], tip);
      var pa = e.pth > 0.5;
      G.l1.show(pa); G.l2.show(pa);
      if (pa) { G.l1.set(S1, [P[0], 0.01, P[2]]); G.l2.set(S2, [P[0], 0.01, P[2]]); }
      G.t1.at([S1[0], 0.02, S1[2] + 0.04]); G.t2.at([S2[0], 0.02, S2[2] + 0.04]); G.tp.at([P[0], tip[1] + 0.03, P[2]]);
      // displacement at P against time
      var c = G.gr.ctx, W = 190, Hh = 96, k;
      c.clearRect(0, 0, W, Hh); c.fillStyle = '#fff'; c.fillRect(0, 0, W, Hh);
      c.strokeStyle = '#cbd5e1'; c.beginPath(); c.moveTo(0, Hh / 2); c.lineTo(W, Hh / 2); c.stroke();
      [[0, BLUE], [1, MAG], [2, RED]].forEach(function (cc) {
        c.strokeStyle = cc[1]; c.lineWidth = cc[0] === 2 ? 2.2 : 1.4; c.beginPath();
        for (k = 0; k <= 60; k++) {
          var tt = tau - 2 + 2 * k / 60, y1 = Math.sin(2 * PI * (tt - e.r1)), y2 = Math.sin(2 * PI * (tt - e.r2) + phi0 * PI / 180), yy = cc[0] === 0 ? y1 : (cc[0] === 1 ? y2 : y1 + y2);
          var X = k / 60 * W, Y = Hh / 2 - yy * Hh * 0.22;
          if (k) c.lineTo(X, Y); else c.moveTo(X, Y);
        }
        c.stroke();
      });
      c.fillStyle = '#334155'; c.font = '10px sans-serif'; c.fillText('P: blue S₁, pink S₂, red sum', 4, 11);
    }
  });

  // ================================================================ M3 string harmonics
  scene('wv-string', function () {
    var NS = 36, X0 = -0.95;
    function geom(e) {
      var rope = e.rope > 0.5, Lm = rope ? 1.7 : 0.55 + (e.L - 0.4) / 0.8 * 1.15;
      return { Lm: Lm, X1: X0 + Lm, rope: rope };
    }
    return {
      view: [-16, -22], front: [-12, -18], side: [0, 90], top: [-88, 0], scale: fit(2.7, 1.35, 0.9, 0.9),
      sliders: [
        { id: 'f', label: 'Driver frequency', min: 1, max: 800, step: 0.5, show: function (v) { return v.toFixed(1) + ' Hz'; } },
        { id: 'T', label: 'Tension', min: 10, max: 900, step: 1, show: function (v) { return v.toFixed(0) + ' N'; } },
        { id: 'L', label: 'Length', min: 0.4, max: 1.2, step: 0.05, show: function (v) { return v.toFixed(2) + ' m'; } },
        { id: 'mu', label: 'Mass per length', min: 1, max: 10, step: 0.5, show: function (v) { return v.toFixed(1) + ' g/m'; } }
      ],
      buttons: [1, 2, 3, 4, 5, 6].map(function (n) {
        return { label: 'n=' + n, run: function (a) { if (!locked(a)) a.set('f', Math.round(n * a.env.f1 * 2) / 2); }, text: function (e, a) { return locked(a) ? 'n=' + n + ' 🔒' : 'n=' + n; } };
      }).concat([{ label: 'Rope', run: togg('rope'), on: flag('rope'), text: function (e) { return e.rope > 0.5 ? 'Rope (6 m)' : 'Rope preset'; } }]),
      trips: [
        function (e) { return 'v = ' + f1(e.ve) + ' m/s · f₁ = ' + f1(e.f1) + ' Hz'; },
        function (e) { return e.res > 0.5 ? 'resonance n = ' + e.n + ' · λ = ' + f3s(e.lam) + ' m · fλ = ' + f1(e.f * e.lam) : 'between harmonics: no steady loops'; },
        function () { return 'ILLUSTRATIVE resonance width'; }
      ],
      build: function (a) {
        var G = a.G; G.seg = []; G.nodes = []; G.env1 = []; G.env2 = []; G.mass = [];
        var i;
        for (i = 0; i < NS; i++) G.seg.push(a.line(a.base, AMBER, 3.5));
        for (i = 0; i < NS; i++) { G.env1.push(a.line(a.base, 'rgba(217,119,6,.28)', 1.5)); G.env2.push(a.line(a.base, 'rgba(217,119,6,.28)', 1.5)); }
        for (i = 0; i < 13; i++) G.nodes.push(a.dot(a.base, '#334155', 9, true));
        G.vib = a.box(a.base, '#64748b', '#475569', '1px solid #334155');
        G.rule = a.box(a.base, '#e2e8f0', '#cbd5e1', '1px solid #64748b');
        G.pul = a.face(a.base, '#94a3b8', '2px solid #334155'); G.pul.style.borderRadius = '50%';
        G.rope = a.line(a.base, '#334155', 3);
        for (i = 0; i < 9; i++) G.mass.push(a.box(a.base, '#475569', '#334155', '1px solid #0f172a'));
        G.tt = a.tag('', '#92400e', 'u'); G.tn = a.tag('', '#334155', 'd');
        G.rulet = [];
        G.acc = 0;
      },
      update: function (a, e) { shape(a, e, 0); },
      frame: function (a, e) { shape(a, e, a.t); }
    };
    function locked(a) { var d = a.eng.challengeDone; return !(d && (d.c1 || d.c2 || d.c3)); }
    function shape(a, e, t) {
      var G = a.G, g = geom(e), n = Math.max(1, Math.round(e.nn)), res = e.res, yb = 0.45;
      var A0 = 0.14, amp = A0 * res, osc = Math.cos(2 * PI * 2 * t), i;
      var shp = n;
      var yprev = null, p0 = null;
      for (i = 0; i <= NS; i++) {
        var xi = i / NS, x = X0 + g.Lm * xi, tr = 0.012 * (1 - res) * (Math.sin(7 * xi * PI + 5 * t) + Math.sin(3 * xi * PI - 8 * t) * 0.8) * Math.sin(PI * xi);
        var y = yb + amp * Math.sin(shp * PI * xi) * osc + tr, p = [x, y, 0];
        if (p0) G.seg[i - 1].set(p0, p);
        var ye = amp * Math.sin(shp * PI * xi);
        if (i > 0) { G.env1[i - 1].set([X0 + g.Lm * (i - 1) / NS, yb + amp * Math.sin(shp * PI * (i - 1) / NS), 0], [x, yb + ye, 0]); G.env2[i - 1].set([X0 + g.Lm * (i - 1) / NS, yb - amp * Math.sin(shp * PI * (i - 1) / NS), 0], [x, yb - ye, 0]); }
        p0 = p;
      }
      var show = res > 0.5;
      for (i = 0; i < 13; i++) { var on = show && i <= n; G.nodes[i].show(on); if (on) G.nodes[i].at([X0 + g.Lm * i / n, yb, 0]); }
      G.vib.set(X0 - 0.2, X0, yb - 0.08, yb + 0.08, -0.12, 0.12);
      G.rule.style.display = g.rope ? 'none' : '';
      if (!g.rope) G.rule.set(X0, X0 + g.Lm, -0.02, 0.02, -0.18, -0.08);
      var xp = g.X1 + 0.08, rp = 0.1;
      G.pul.put([xp - rp, yb + rp, 0.0], [1, 0, 0], [0, -1, 0], 2 * rp, 2 * rp);
      G.rope.set([xp, yb, 0], [xp + rp * 0.2, yb - 0.1, 0]);
      var nm = clamp(Math.round(e.T / 100), 1, 9), yy = yb - 0.1;
      G.rope.set([g.X1, yb, 0], [xp + rp, yb, 0]);
      for (i = 0; i < 9; i++) { var vis = i < nm; G.mass[i].style.display = vis ? '' : 'none'; if (vis) { G.mass[i].set(xp + rp - 0.07, xp + rp + 0.07, yy - (i + 1) * 0.07, yy - i * 0.07 - 0.005, -0.07, 0.07); } }
      G.tt.text('T = ' + e.T.toFixed(0) + ' N').at([xp + rp, yy - nm * 0.07 - 0.04, 0]);
      G.tn.show(show).text('n = ' + n + (g.rope ? ' (rope)' : '')).at([X0 + g.Lm / 2, yb + 0.28, 0]);
    }
  });

  // ================================================================ M4 light wave in 3D
  scene('wv-em', function () {
    var NP = 34, XL = -1.3, XR = 1.3;
    return {
      view: [-22, -28], front: [-14, -26], side: [0, 90], top: [-88, 0], viewNames: ['Side', 'End-on', 'Top'], scale: fit(3.0, 1.8, 0.88, 0.8),
      sliders: [
        { id: 'th', label: 'Plane of E', min: 0, max: 180, step: 5, show: function (v) { return v.toFixed(0) + '°'; } },
        { id: 'wl', label: 'Wavelength (visual)', min: 1, max: 3, step: 0.5, show: function (v) { return v.toFixed(1); } }
      ],
      buttons: [
        { label: 'Polarized', run: togg('unp'), text: function (e) { return e.unp > 0.5 ? 'Unpolarized' : 'Polarized'; }, on: flag('unp') },
        { label: 'Wrong: B lags', run: togg('wr'), on: flag('wr') }
      ],
      trips: [
        function (e) { return 'θ = ' + e.th.toFixed(0) + '° · E vertical ' + f2s(e.ev) + ' · E horizontal ' + f2s(e.eh); },
        function (e) { return e.wr > 0.5 ? '✗ B does NOT lag: E and B rise and fall together' : (e.unp > 0.5 ? 'many planes, a new one every wavelength' : 'one plane of vibration'); }
      ],
      build: function (a) {
        var G = a.G; G.E = []; G.B = [];
        a.line(a.base, GHOST, 2.5).set([XL - 0.15, 0, 0], [XR + 0.2, 0, 0]);
        for (var i = 0; i < NP; i++) { G.E.push(a.arrow(a.base, a.col('e', TEAL), 3.5)); G.B.push(a.arrow(a.base, a.col('b', AMBER), 3)); }
        G.pl = a.line(a.base, '#0e7c86', 4); G.tl = a.tag('', '#0e7c86', 'u'); G.te = a.tag('E', '#0e7c86', 'u'); G.tb = a.tag('B', '#b45309', 'u'); G.tv = a.tag('travel', '#475569', 'r');
        G.bad = a.tag('✗ B lags a quarter wave', '#b91c1c', 'd');
      },
      update: function (a, e) { place(a, e, 0); },
      frame: function (a, e) { place(a, e, a.t); }
    };
    function place(a, e, t) {
      var G = a.G, lam = e.wl * 0.45, th0 = e.th * PI / 180, unp = e.unp > 0.5, wr = e.wr > 0.5, i;
      for (i = 0; i < NP; i++) {
        var x = XL + (XR - XL) * i / (NP - 1), pc = x / lam - 0.5 * t, th = unp ? hash(Math.floor(pc)) * PI : th0;
        var m = Math.cos(2 * PI * pc), mb = wr ? Math.cos(2 * PI * (pc - 0.25)) : m, ey = Math.cos(th), ez = Math.sin(th), by = -Math.sin(th), bz = Math.cos(th), L = 0.36;
        G.E[i].set([x, 0, 0], [x, ey * m * L, ez * m * L]);
        G.B[i].set([x, 0, 0], [x, by * mb * L * 0.8, bz * mb * L * 0.8]);
      }
      G.pl.show(!unp);
      if (!unp) G.pl.set([XR + 0.1, -Math.cos(th0) * 0.42, -Math.sin(th0) * 0.42], [XR + 0.1, Math.cos(th0) * 0.42, Math.sin(th0) * 0.42]);
      G.tl.show(!unp).text('plane of E').at([XR + 0.1, Math.cos(th0) * 0.46 + 0.02, Math.sin(th0) * 0.46]);
      G.te.at([XL + 0.02, 0.45, 0]); G.tb.at([XL + 0.02, -0.02, 0.42]); G.tv.at([XR + 0.05, 0.0, 0]); G.bad.show(wr).at([0, -0.5, 0]);
    }
  });

  // ================================================================ M5 Polaroid bench
  scene('wv-polaroid', function () {
    var XS = [-0.55, 0.1, 0.75], XL = -1.35, XSC = 1.4, RD = 0.34;
    return {
      view: [-16, -30], front: [-10, -22], side: [0, 90], top: [-88, 0], scale: fit(3.2, 1.5, 0.9, 0.8),
      sliders: [
        { id: 'I0', label: 'Source I₀', min: 4, max: 100, step: 1, show: function (v) { return v.toFixed(0) + ' W/m²'; } },
        { id: 't1', label: 'Filter 1', min: 0, max: 180, step: 0.5, show: function (v) { return v.toFixed(1) + '°'; } },
        { id: 't2', label: 'Filter 2', min: 0, max: 180, step: 5, show: function (v) { return v.toFixed(0) + '°'; } },
        { id: 't3', label: 'Filter 3', min: 0, max: 180, step: 5, show: function (v) { return v.toFixed(0) + '°'; } }
      ],
      buttons: [
        { label: 'Source', run: togg('src'), text: function (e) { return e.src > 0.5 ? 'Source: polarized 0°' : 'Source: unpolarized'; }, on: flag('src') },
        { label: 'Filter 3', run: togg('f3'), on: flag('f3'), text: function (e) { return e.f3 > 0.5 ? 'Filter 3 on' : 'Filter 3 off'; } },
        { label: 'Wrong', run: togg('wr'), on: flag('wr'), text: function () { return 'Wrong: angle from vertical'; } }
      ],
      trips: [
        function (e) { return 'after 1: ' + f2s(e.I1) + ' · after 2: ' + f2s(e.I2) + (e.f3 > 0.5 ? ' · after 3: ' + f2s(e.I3) : '') + ' W/m²'; },
        function (e) { return 'angles between neighbours: ' + Math.abs(e.t2 - e.t1).toFixed(1) + '°' + (e.f3 > 0.5 ? ' and ' + Math.abs(e.t3 - e.t2).toFixed(1) + '°' : ''); },
        function (e) { return e.wr > 0.5 ? '✗ wrong rule gives ' + f2s(e.wrong) + ', the meter says ' + f2s(e.If) : 'I = I(before) × cos² (angle between axes)'; }
      ],
      build: function (a) {
        var G = a.G, i; G.disc = []; G.axis = []; G.tag = [];
        a.box(a.base, '#94a3b8', '#64748b', '1px solid #334155').set(XL - 0.12, XSC + 0.12, -0.42, -0.38, -0.2, 0.2);
        G.lamp = a.dot(a.base, '#fde047', 26, true); G.lamp.at([XL, 0, 0]); G.lt = a.tag('lamp', '#92400e', 'd'); G.lt.at([XL, -0.22, 0]);
        for (i = 0; i < 3; i++) {
          var d = a.ringX(a.base, 'rgba(148,163,184,.25)', '3px solid #334155'); G.disc.push(d);
          G.axis.push(a.line(a.base, '#0f172a', 4));
          G.tag.push(a.tag('', '#334155', 'd'));
        }
        G.arr = [0, 1, 2, 3].map(function () { return a.arrow(a.base, '#dc2626', 4); });
        G.scr = a.ringX(a.base, 'rgba(245,158,11,1)', '3px solid #78350f');
        G.st = a.tag('', '#92400e', 'd'); G.meter = a.tag('', '#0f172a', 'u');
      },
      update: function (a, e) { place(a, e); }
    };
    function place(a, e) {
      var G = a.G, i, th = [e.t1, e.t2, e.t3], on = [true, true, e.f3 > 0.5];
      for (i = 0; i < 3; i++) {
        G.disc[i].style.display = on[i] ? '' : 'none'; G.axis[i].show(on[i]); G.tag[i].show(on[i]);
        if (!on[i]) continue;
        var t = th[i] * PI / 180, x = XS[i];
        G.disc[i].set(x, 0, 0, RD);
        G.axis[i].set([x, -Math.cos(t) * RD * 0.92, -Math.sin(t) * RD * 0.92], [x, Math.cos(t) * RD * 0.92, Math.sin(t) * RD * 0.92]);
        G.tag[i].text('filter ' + (i + 1) + ': ' + th[i].toFixed(i ? 0 : 1) + '°').at([x, -RD - 0.05, 0]);
      }
      // field arrows between the parts (length ~ sqrt(I))
      var xs = [XL + 0.2, (XS[0] + XS[1]) / 2, (XS[1] + XS[2]) / 2, XSC - 0.2], Is = [e.I0, e.I1, e.I2, e.f3 > 0.5 ? e.I3 : e.I2];
      var ang = [e.src > 0.5 ? 0 : null, e.t1, e.t2, e.f3 > 0.5 ? e.t3 : e.t2];
      for (i = 0; i < 4; i++) {
        var L = 0.34 * Math.sqrt(Is[i] / e.I0), ar = G.arr[i];
        if (i === 3 && e.f3 > 0.5) xs[3] = (XS[2] + XSC) / 2; else if (i === 2 && e.f3 < 0.5) xs[2] = (XS[1] + XSC) / 2;
        if (ang[i] === null) {   // unpolarized: a small star of arrows is replaced by a flat circle sign
          ar.set([xs[i], 0, 0], [xs[i], 0, 0]); continue;
        }
        var t2 = ang[i] * PI / 180;
        ar.set([xs[i], -Math.cos(t2) * L / 2, -Math.sin(t2) * L / 2], [xs[i], Math.cos(t2) * L / 2, Math.sin(t2) * L / 2]);
      }
      var If = e.f3 > 0.5 ? e.I3 : e.I2, bright = clamp(Math.pow(If / e.I0, 0.45), 0.04, 1);
      G.scr.style.background = 'rgba(245,158,11,' + bright.toFixed(2) + ')'; G.scr.set(XSC, 0, 0, 0.3);
      G.st.text('screen').at([XSC, -0.34, 0]); G.meter.text('meter ' + f2s(If) + ' W/m²').at([XSC, 0.38, 0]);
    }
  });

  // ================================================================ M6 binary source of gravitational waves
  scene('wv-gw-binary', function () {
    var NG = 15, SP = 0.2, CV = 2.2;
    return {
      view: [-38, -20], front: [-38, -20], side: [-12, 30], top: [-88, 0], viewNames: ['Tilted', 'Side', 'Top'], scale: fit(3.1, 2.3, 0.92, 0.8), shift: function () { return [0, 26]; },
      sliders: [{ id: 's', label: 'Separation', min: 1, max: 4, step: 0.1, show: function (v) { return v.toFixed(1); } }],
      buttons: [
        { label: 'Play inspiral', run: function (a) { var G = a.G; G.sv = 4; G.play = true; G.rd = 0; a.set('s', 4); }, text: function (e, a) { return a.G.play ? 'Inspiral…' : (a.G.rd > 0 ? 'Merged · play again' : 'Play inspiral'); } },
        { label: 'Wrong', run: togg('wr'), on: flag('wr'), text: function () { return 'Wrong: one still mass'; } }
      ],
      trips: [
        function (e) { return 'orbital frequency ' + f2s(e.fo) + ' (×) · wave frequency ' + f2s(e.fg) + ' = 2 × orbital'; },
        function (e) { return 'amplitude at the detector ' + f2s(e.am) + ' ×'; },
        function () { return 'ILLUSTRATIVE: Newtonian orbit, exaggerated amplitude'; }
      ],
      build: function (a) {
        var G = a.G, i, j; G.g = []; G.th = 0; G.hist = []; G.sv = a.P('s', 4); G.play = false; G.rd = 0; G.hacc = 0;
        for (j = 0; j < NG; j++) for (i = 0; i < NG; i++) G.g.push({ x: (i - (NG - 1) / 2) * SP, z: (j - (NG - 1) / 2) * SP, d: a.dot(a.base, '#0e7c86', 5, false) });
        G.m1 = a.dot(a.base, '#1d4ed8', 20, true); G.m2 = a.dot(a.base, '#c026d3', 20, true); G.det = a.dot(a.base, '#dc2626', 11, true);
        G.tdt = a.tag('detector', '#b91c1c', 'u'); G.tt = a.tag('', '#334155', 'u');
        G.gr = canvasBill(a, 180, 72, [0.0, 0.78, -0.2]);
      },
      update: function (a, e) { if (!a.G.play) a.G.sv = e.s; draw(a, e, 0); },
      frame: function (a, e, dt) {
        var G = a.G, s = G.sv;
        if (G.play) {
          s = Math.pow(Math.max(0.0001, Math.pow(s, 4) - 4 * 4.57 * dt), 0.25); G.sv = s;
          if (s <= 1.0 && a.P('s', 4) > 1.0001) a.set('s', 1.0);
          else if (s > 1.0) a.set('s', Math.round(s * 10) / 10);
          if (s <= 0.62) { G.play = false; G.rd = 0.001; }
        } else { G.sv = e.s; s = G.sv; }
        if (G.rd > 0) G.rd += dt;
        draw(a, e, dt);
      }
    };
    function draw(a, e, dt) {
      var G = a.G, s = G.sv, wr = e.wr > 0.5, i, merged = G.rd > 0, fo = Math.pow(4 / Math.max(s, 0.62), 1.5), fvis = Math.min(2, 0.25 * fo);
      if (!wr && !merged) G.th += 2 * PI * fvis * dt; else if (merged) G.th += 2 * PI * 2 * dt;
      var amp = Math.min(0.28, 0.07 * 4 / Math.max(s, 0.62)) * (merged ? Math.exp(-1.6 * G.rd) : 1);
      if (wr) amp = 0;
      var k = 2 * PI * (2 * fvis) / 0.9 * 0.5, th = G.th;
      for (i = 0; i < G.g.length; i++) {
        var p = G.g[i], rho = Math.hypot(p.x, p.z), ph = Math.atan2(p.z, p.x), y;
        if (wr) y = -0.16 * Math.exp(-rho * rho / 0.12);
        else y = amp * Math.cos(2 * (ph - th) + k * rho) / (1 + 2.2 * rho) * 1.6;
        p.d.at([p.x, y, p.z]);
        p.d.dot.style.background = y > 0.001 ? '#0e7c86' : '#1f3a5f';
      }
      var rs = 0.075 * s;
      if (merged) { G.m1.at([0, 0, 0]); G.m2.at([0, 0, 0]); G.m1.size(26); G.m2.show(false); G.m1.show(true); }
      else { G.m1.size(20); G.m2.size(20); G.m1.show(true); G.m2.show(!wr); G.m1.at(wr ? [0, -0.05, 0] : [rs * Math.cos(th), 0.02, rs * Math.sin(th)]); G.m2.at([-rs * Math.cos(th), 0.02, -rs * Math.sin(th)]); }
      var dp = [0.92, 0.0, 0.0]; G.det.at([dp[0], 0.02, 0.62]); G.tdt.at([dp[0], 0.1, 0.62]);
      G.tt.text(wr ? 'static dent: no ripples' : (merged ? 'merged: ring-down' : 's = ' + s.toFixed(1))).at([0, 0.34, 0]);
      // strain trace at the detector
      var ph2 = 2 * (Math.atan2(0.62, 0.92) - th) + k * Math.hypot(0.92, 0.62);
      G.hacc += dt; if (G.hacc > 0.03) { G.hacc = 0; G.hist.push(wr ? 0 : Math.cos(ph2) * (amp / 0.28)); if (G.hist.length > 120) G.hist.shift(); var c = G.gr.ctx, W = 180, Hh = 72; c.fillStyle = '#fff'; c.fillRect(0, 0, W, Hh); c.strokeStyle = '#cbd5e1'; c.beginPath(); c.moveTo(0, Hh / 2); c.lineTo(W, Hh / 2); c.stroke(); c.strokeStyle = '#dc2626'; c.lineWidth = 1.8; c.beginPath(); G.hist.forEach(function (v, j) { var X = j / 119 * W, Y = Hh / 2 - v * Hh * 0.4; if (j) c.lineTo(X, Y); else c.moveTo(X, Y); }); c.stroke(); c.fillStyle = '#334155'; c.font = '10px sans-serif'; c.fillText('strain at the detector', 4, 11); }
    }
  });

  // ================================================================ M7 gravitational waves stretch and squeeze
  scene('wv-gw-ring', function () {
    var NR = 24, R0 = 0.62;
    return {
      view: [-8, -14], front: [-6, -10], side: [0, 90], top: [-88, 0], scale: fit(2.4, 2.2, 0.86, 0.84),
      sliders: [
        { id: 'hd', label: 'Displayed strain', min: 0, max: 0.4, step: 0.02, show: function (v) { return v.toFixed(2); } },
        { id: 'per', label: 'Period', min: 1, max: 4, step: 0.5, show: function (v) { return v.toFixed(1) + ' s'; } },
        { id: 'ph', label: 'Phase', min: 0, max: 360, step: 15, show: function (v) { return v.toFixed(0) + '°'; } }
      ],
      buttons: [
        { label: 'Play', run: togg('run'), on: flag('run'), text: function (e) { return e.run > 0.5 ? 'Pause' : 'Play'; } },
        { label: 'Pattern', run: togg('pat'), text: function (e) { return e.pat > 0.5 ? 'Cross (extension)' : 'Plus'; }, on: flag('pat') },
        { label: 'Wrong', run: togg('wr'), on: flag('wr'), text: function () { return 'Wrong: swell equally'; } }
      ],
      trips: [
        function (e, a) { var c = Math.cos(a.G.t0 * PI / 180); return 'x arm ' + f3s(1 + e.hd / 2 * c) + ' · y arm ' + f3s(1 - e.hd / 2 * c) + ' · (ΔLx − ΔLy)/L = ' + f3s(e.hd * c); },
        function (e, a) { var c = Math.cos(a.G.t0 * PI / 180); return 'true h = 1×10^−21, L = 4000 m: ΔL = ' + (4e-18 * c).toExponential(1).replace('e-', '×10^−') + ' m'; },
        function () { return 'exaggerated about 10^20 times'; }
      ],
      build: function (a) {
        var G = a.G, i; G.p = []; G.ax = a.line(a.base, '#2563eb', 5); G.ay = a.line(a.base, '#c026d3', 5);
        for (i = 0; i < NR; i++) G.p.push(a.dot(a.base, '#0e7c86', 11, true));
        G.earth = a.dot(a.base, 'rgba(37,99,235,.28)', 70, false); G.earth.at([0, 0, -0.05]);
        G.ghost = circle(a, a.base, 0, 0, 0, R0, 'z', '#dc2626', 'transparent', 2); G.ghost.style.borderStyle = 'dashed';
        G.tx = a.tag('x arm', '#1d4ed8', 'r'); G.ty = a.tag('y arm', '#a21a9b', 'u'); G.tw = a.tag('', '#b91c1c', 'd'); G.tz = a.tag('wave travels towards you', '#475569', 'd');
        G.t0 = a.P('ph', 0); G.acc = 0;
      },
      update: function (a, e) { if (e.run < 0.5) { a.G.t0 = e.ph; } place(a, e, a.G.t0); },
      frame: function (a, e, dt) {
        var G = a.G;
        if (e.run > 0.5) { G.t0 = (G.t0 + 360 * dt / e.per) % 360; G.acc += dt; if (G.acc > 0.12) { G.acc = 0; a.eng.setParam('ph', Math.round(G.t0 / 15) * 15 % 360, 'preset'); } }
        place(a, e, G.t0);
      }
    };
    function place(a, e, phase) {
      var G = a.G, c = Math.cos(phase * PI / 180), i, h = e.hd / 2 * c, cross = e.pat > 0.5, wr = e.wr > 0.5;
      for (i = 0; i < NR; i++) {
        var t = 2 * PI * i / NR, x0 = R0 * Math.cos(t), y0 = R0 * Math.sin(t), x, y;
        if (wr) { x = x0 * (1 + h); y = y0 * (1 + h); }
        else if (cross) { var u = (x0 + y0) / Math.SQRT2, v = (-x0 + y0) / Math.SQRT2, u2 = u * (1 + h), v2 = v * (1 - h); x = (u2 - v2) / Math.SQRT2; y = (u2 + v2) / Math.SQRT2; }
        else { x = x0 * (1 + h); y = y0 * (1 - h); }
        G.p[i].at([x, y, 0]);
      }
      G.ghost.style.display = wr ? '' : 'none';
      var lx = R0 * (1 + (wr ? h : (cross ? 0 : h))) , ly = R0 * (1 - (wr ? -h : (cross ? 0 : h)));
      G.ax.set([-lx - 0.18, 0, 0.0], [lx + 0.18, 0, 0.0]); G.ay.set([0, -ly - 0.18, 0], [0, ly + 0.18, 0]);
      G.tx.at([lx + 0.2, 0, 0]); G.ty.at([0, ly + 0.2, 0]); G.tz.at([0, -R0 - 0.34, 0.0]);
      G.tw.show(wr).text('✗ real waves squeeze one way as they stretch the other').at([0, R0 + 0.36, 0]);
    }
  });
})(typeof window !== 'undefined' ? window : this);
