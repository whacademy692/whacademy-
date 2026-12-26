/**
 * anim-measure.js — W.H. Academy · Animation Lab (measuring instruments add-on, Federal Class 9 Physics, unit 1)
 * ----------------------------------------------------------------------------
 * Loaded after anim-electro.js. It ADDS shape types and three CSS-3D models; it does not change any existing one.
 *
 * Shapes (all sizes in world units; scale values are expressions):
 *   vernier  whole vernier callipers   {x,y,w, open (mm), ze (mm), obj:"none"|"sphere"|"tube"|"depth"}
 *   vzoom    magnified vernier scale    {x,y,w, tenths (position of vernier zero, 0.1 mm), hit (0/1)}
 *   sgauge   whole screw gauge          {x,y,w, gap (mm), ze (mm), obj:"none"|"wire"|"ball"|"paper"}
 *   szoom    magnified sleeve/thimble   {x,y,w, hund (observed reading, 0.01 mm), hit (0/1)}
 *   mrule    window of a metre rule     {x,y,w, from, to (cm), worn (0/1)}
 *   cylinder measuring cylinder         {x,y,w,h, vmax, level (cm³), stone (-1 none, 0..1 how far lowered), stonev (cm³)}
 *   balance  beam balance               {x,y,w, tilt (-1..1), right (grams of standard masses), left:"none"|"stone"|"beaker", raised (0/1)}
 *   watch    stopwatch                  {x,y (centre), r, t (seconds)}
 *
 * ILLUSTRATIVE: teaching drawings, not to scale.
 * ----------------------------------------------------------------------------
 */
(function (root) {
  'use strict';

  var A = root.WHA_Anim;
  if (!A || !A.SHAPES) { if (root.console) root.console.warn('[anim] anim-measure.js needs the animation engine'); return; }
  var SHAPES = A.SHAPES, H = A.helpers, svg = H.svg, f2 = H.f2;
  var INK = 'var(--anim-ink, #1f3a5f)', METAL = '#cbd5e1', METAL2 = '#e2e8f0', EDGE = '#475569', GOLD = '#fef3c7', GOLDE = '#b45309', RED = '#dc2626', TEAL = '#0e7c86', WATER = '#bae6fd';

  /** builds a drawing that is repainted only when its numbers or the screen mapping change */
  function drawer(name, fields, paint) {
    SHAPES[name] = function (def, eng, node, where) {
      var fx = {}, k, last = '';
      for (k in fields) fx[k] = eng.cx(def[k] !== undefined ? def[k] : fields[k], where + '.' + k, fields[k]);
      var g = svg('g', {}, node.g);
      return {
        update: function (c) {
          var v = {}, key = '', k2;
          for (k2 in fx) { v[k2] = +fx[k2](c.env); if (!isFinite(v[k2])) return false; key += Math.round(v[k2] * 1000) + ','; }
          var o = c.map(0, 0), u = c.map(1, 0), s = Math.hypot(u[0] - o[0], u[1] - o[1]);
          key += f2(o[0]) + ',' + f2(o[1]) + ',' + f2(s);
          if (key === last) return;
          last = key;
          while (g.firstChild) g.removeChild(g.firstChild);
          var p = c.map(v.x, v.y);
          paint(pen(g, p[0], p[1], s), v, def);
        }
      };
    };
  }

  /** a pen with its origin at (ox, oy) in pixels; all lengths are world units, y upwards */
  function pen(g, ox, oy, s) {
    function X(x) { return f2(ox + x * s); }
    function Y(y) { return f2(oy - y * s); }
    function el(tag, at, fill, stroke, sw) {
      var e = svg(tag, at, g);
      e.style.fill = fill || 'none'; e.style.stroke = stroke || 'none'; e.style.strokeWidth = (sw || 1.2) + 'px';
      return e;
    }
    var P = {
      s: s,
      line: function (x1, y1, x2, y2, c, w, dash) { var e = el('line', { x1: X(x1), y1: Y(y1), x2: X(x2), y2: Y(y2) }, null, c || INK, w); if (dash) e.style.strokeDasharray = dash; return e; },
      rect: function (x, y, w, h, fill, stroke, r, sw) { return el('rect', { x: X(x), y: Y(y + h), width: f2(Math.max(0, w) * s), height: f2(Math.max(0, h) * s), rx: r === undefined ? 3 : r }, fill, stroke, sw); },
      circle: function (x, y, r, fill, stroke, sw) { return el('circle', { cx: X(x), cy: Y(y), r: f2(Math.max(0, r) * s) }, fill, stroke, sw); },
      poly: function (pts, fill, stroke, sw, open) { return el(open ? 'polyline' : 'polygon', { points: pts.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') }, fill, stroke, sw); },
      text: function (x, y, t, px, c, anchor, bold) {
        var e = svg('text', { x: X(x), y: Y(y), 'text-anchor': anchor || 'middle' }, g);
        e.style.fill = c || INK; e.style.stroke = 'none'; e.style.fontSize = f2(Math.max(8, px)) + 'px'; e.style.fontWeight = bold ? '700' : '400'; e.textContent = t; return e;
      }
    };
    return P;
  }
  function fx1(v) { return (Math.round(v * 10) / 10).toFixed(1); }

  // -------------------------------------------------------------- vernier scale, magnified
  drawer('vzoom', { x: 0, y: 0, w: 12, tenths: 234, hit: 1 }, function (P, v) {
    var W = v.w, pos = v.tenths / 10, lo = Math.floor(pos) - 2, mm = W / 14, fs = Math.min(15, mm * P.s * 0.55), m, k, L;
    function X(m2) { return (m2 - lo) * mm; }
    P.rect(-0.2, W * 0.17, W + 0.4, W * 0.17, METAL2, EDGE);
    for (m = lo; m <= lo + 14; m++) {
      L = (m % 10 === 0 ? 0.095 : m % 5 === 0 ? 0.072 : 0.048) * W;
      P.line(X(m), W * 0.17, X(m), W * 0.17 + L, m < 0 ? METAL : INK, 1.3);
      if (m >= 0 && m % 10 === 0) P.text(X(m), W * 0.285, (m / 10) + ' cm', fs + 1, INK, 'middle', true);
      else if (m > 0 && m % 5 === 0) P.text(X(m), W * 0.262, String(m % 10), fs - 1, EDGE);
    }
    P.rect(X(pos) - mm * 0.8, 0, mm * 10.6, W * 0.17, GOLD, GOLDE);
    var r = ((Math.round(v.tenths) % 10) + 10) % 10;
    for (k = 0; k <= 10; k++) {
      var x = X(pos + 0.9 * k), on = v.hit > 0.5 && k === r;
      P.line(x, W * 0.17, x, W * 0.17 - (k % 5 === 0 ? 0.085 : 0.055) * W, on ? RED : INK, on ? 3.2 : 1.4);
      if (k % 5 === 0) P.text(x, W * 0.033, String(k), fs, INK);
    }
    if (v.hit > 0.5) { var xr = X(pos + 0.9 * r); P.line(xr, W * 0.17, xr, W * 0.32, RED, 1.2, '4 3'); P.text(Math.min(Math.max(xr, W * 0.2), W * 0.8), W * 0.34, 'division ' + r + ' coincides', fs, RED, 'middle', true); }
  });

  // -------------------------------------------------------------- whole vernier callipers
  drawer('vernier', { x: 0, y: 0, w: 12, open: 25.4, ze: 0 }, function (P, v, def) {
    var W = v.w, mm = W * 0.72 / 80, x0 = W * 0.1, op = Math.max(0, v.open), sx = x0 + op * mm, i, obj = def.obj || 'none';
    var bt = W * 0.035, by = 0, jaw = W * 0.2;
    // depth rod
    P.rect(W * 0.97, by + bt * 0.25, op * mm, bt * 0.35, METAL, EDGE, 0);
    // main beam
    P.rect(x0 - W * 0.05, by, W * 0.97 - (x0 - W * 0.05), bt * 2, METAL2, EDGE);
    for (i = 0; i <= 80; i++) P.line(x0 + i * mm, by, x0 + i * mm, by + (i % 10 === 0 ? bt * 0.95 : i % 5 === 0 ? bt * 0.7 : bt * 0.45), INK, 0.8);
    for (i = 0; i <= 8; i++) P.text(x0 + i * 10 * mm, by + bt * 1.25, String(i), Math.min(13, W * P.s * 0.03), INK);
    // object between the outside jaws
    if (obj === 'sphere' && op > 0.5) { var r = op * mm / 2; P.circle(x0 + r, by - jaw * 0.6, r, '#94a3b8', EDGE, 1.4); P.circle(x0 + r * 0.65, by - jaw * 0.6 + r * 0.35, r * 0.22, '#f1f5f9'); }
    if (obj === 'tube' && op > 0.5) { var uy = by + bt * 2; P.rect(x0 - W * 0.018, uy + W * 0.012, op * mm + W * 0.036, W * 0.11, 'rgba(186,230,253,.55)', TEAL, 2); P.rect(x0, uy + W * 0.03, op * mm, W * 0.092, '#fff', TEAL, 0); }
    // fixed jaws
    P.poly([[x0, by], [x0, by - jaw], [x0 - W * 0.025, by - jaw], [x0 - W * 0.06, by - jaw * 0.45], [x0 - W * 0.06, by]], METAL, EDGE);
    P.poly([[x0, by + bt * 2], [x0, by + bt * 2 + W * 0.1], [x0 - W * 0.022, by + bt * 2 + W * 0.06], [x0 - W * 0.04, by + bt * 2]], METAL, EDGE);
    // sliding jaw + vernier plate
    var z = v.ze;
    P.poly([[sx, by], [sx, by - jaw], [sx + W * 0.025, by - jaw], [sx + W * 0.06, by - jaw * 0.45], [sx + W * 0.06, by]], METAL, EDGE);
    P.poly([[sx + op * 0, by + bt * 2], [sx, by + bt * 2 + W * 0.1], [sx + W * 0.022, by + bt * 2 + W * 0.06], [sx + W * 0.04, by + bt * 2]], METAL, EDGE);
    var px = x0 + (op + z) * mm;
    P.rect(px - W * 0.012, by - bt * 1.5, 9 * mm + W * 0.024, bt * 1.5, GOLD, GOLDE);
    for (i = 0; i <= 10; i++) P.line(px + i * 0.9 * mm, by, px + i * 0.9 * mm, by - (i % 5 === 0 ? bt * 0.9 : bt * 0.55), INK, 0.8);
    P.rect(px, by + bt * 2, 9 * mm, bt * 0.7, GOLD, GOLDE);
  });

  // -------------------------------------------------------------- whole screw gauge
  drawer('sgauge', { x: 0, y: 0, w: 12, gap: 1.28, ze: 0 }, function (P, v, def) {
    var W = v.w, mm = W * 0.022, gap = Math.max(0, v.gap), ax = W * 0.2, sx = ax + gap * mm, obj = def.obj || 'none', h = W * 0.07, i;
    var obs = gap + v.ze;
    // frame (C shape)
    P.poly([[W * 0.05, h * 0.9], [W * 0.14, h * 0.9], [W * 0.14, -W * 0.13], [W * 0.42, -W * 0.13], [W * 0.5, -h], [W * 0.56, -h], [W * 0.56, h], [W * 0.5, h], [W * 0.46, -h * 0.4], [W * 0.4, -W * 0.22], [W * 0.14, -W * 0.22], [W * 0.05, -W * 0.14]], METAL, EDGE, 1.5);
    P.rect(W * 0.14, -h * 0.3, ax - W * 0.14, h * 0.6, '#94a3b8', EDGE, 1);            // anvil
    P.rect(sx, -h * 0.3, W * 0.5 - sx, h * 0.6, '#94a3b8', EDGE, 1);                   // spindle
    if (obj === 'wire' && gap > 0.05) P.circle(ax + gap * mm / 2, 0, gap * mm / 2, '#d97706', '#92400e', 1.2);
    if (obj === 'ball' && gap > 0.05) P.circle(ax + gap * mm / 2, 0, gap * mm / 2, '#94a3b8', EDGE, 1.2);
    if (obj === 'paper' && gap > 0.05) { var n = 6; for (i = 0; i < n; i++) P.rect(ax + i * gap * mm / n, -h * 0.9, gap * mm / n * 0.8, h * 1.8, '#fff', EDGE, 0, 0.8); }
    // sleeve
    var s0 = W * 0.56;
    P.rect(s0, -h * 0.75, W * 0.26, h * 1.5, METAL2, EDGE, 2);
    P.line(s0, 0, s0 + W * 0.26, 0, INK, 1.2);
    // thimble moves with the spindle
    var tx = s0 + W * 0.02 + obs * mm * 0.9;
    for (i = 0; i <= Math.floor(obs); i++) { P.line(s0 + W * 0.02 + i * mm * 0.9, 0, s0 + W * 0.02 + i * mm * 0.9, h * 0.45, INK, 0.9); if (i % 5 === 0) P.text(s0 + W * 0.02 + i * mm * 0.9, h * 0.95, String(i), Math.min(12, W * P.s * 0.028), INK); }
    P.rect(tx, -h * 1.1, W * 0.16, h * 2.2, GOLD, GOLDE, 4);
    var turn = (obs % 0.5) / 0.5;
    for (i = 0; i < 9; i++) { var ph = ((i / 9) + turn) % 1; P.line(tx, -h * 1.05 + ph * h * 2.1, tx + W * 0.035, -h * 1.05 + ph * h * 2.1, INK, 0.9); }
    P.rect(tx + W * 0.16, -h * 0.55, W * 0.05, h * 1.1, '#94a3b8', EDGE, 3);            // ratchet
    for (i = 1; i < 5; i++) P.line(tx + W * 0.16 + i * W * 0.01, -h * 0.55, tx + W * 0.16 + i * W * 0.01, h * 0.55, EDGE, 0.8);
  });

  // -------------------------------------------------------------- sleeve and thimble, magnified
  drawer('szoom', { x: 0, y: 0, w: 12, hund: 673, hit: 1 }, function (P, v) {
    var W = v.w, obs = v.hund / 100, mm = W * 0.13, edge = W * 0.6, lo = obs - edge / mm + 0.3, fs = Math.min(15, W * P.s * 0.036), mid = W * 0.24, i;
    function X(m) { return (m - lo) * mm; }
    P.rect(0, mid - W * 0.085, edge, W * 0.17, METAL2, EDGE, 2);
    P.line(0, mid, edge, mid, INK, 2);
    for (i = Math.ceil(lo * 2) / 2; i <= obs + 1e-9; i += 0.5) {
      if (i < 0) continue;
      var whole = Math.abs(i - Math.round(i)) < 1e-9;
      P.line(X(i), mid, X(i), mid + (whole ? 0.055 : -0.055) * W, INK, 1.4);
      if (whole) P.text(X(i), mid + W * 0.095, String(Math.round(i)), fs, INK);
    }
    P.rect(edge, mid - W * 0.22, W * 0.4, W * 0.44, GOLD, GOLDE, 4);
    var div = ((Math.round(v.hund) % 50) + 50) % 50;
    for (i = -5; i <= 5; i++) {
      var d = ((div + i) % 50 + 50) % 50, y = mid + i * W * 0.04, on = v.hit > 0.5 && i === 0, big = d % 5 === 0;
      P.line(edge, y, edge + (big ? 0.09 : 0.05) * W, y, on ? RED : INK, on ? 3 : 1.2);
      if (big) P.text(edge + W * 0.13, y - W * 0.012, String(d), fs, on ? RED : INK, 'middle', on);
    }
    if (v.hit > 0.5) P.text(edge + W * 0.28, mid - W * 0.012, '← ' + div, fs + 1, RED, 'middle', true);
  });

  // -------------------------------------------------------------- metre rule window
  drawer('mrule', { x: 0, y: 0, w: 12, from: 0, to: 12, worn: 0 }, function (P, v) {
    var W = v.w, a = v.from, b = Math.max(v.to, a + 1), cm = W / (b - a), h = W * 0.11, fs = Math.min(13, cm * P.s * 0.55), i, n = Math.round((b - a) * 10), fine = cm * P.s > 34;
    P.rect(-W * 0.015, -h, W * 1.03, h, '#fde68a', GOLDE, 2);
    for (i = 0; i <= n; i++) {
      var val = a + i / 10, t = Math.round(val * 10);
      if (!fine && t % 5 !== 0) continue;
      var L = t % 10 === 0 ? 0.42 : t % 5 === 0 ? 0.3 : 0.2;
      P.line(i / 10 * cm, 0, i / 10 * cm, -h * L, INK, t % 10 === 0 ? 1.3 : 0.7);
      if (t % 10 === 0 && ((b - a) <= 14 || (t / 10) % 5 === 0)) P.text(i / 10 * cm, -h * 0.82, String(t / 10), fs, INK);
    }
    if (v.worn > 0.5 && a < 0.5) P.poly([[-W * 0.02, 0.02], [(0.5 - a) * cm, 0.02], [(0.15 - a) * cm, -h * 0.35], [(0.4 - a) * cm, -h * 0.6], [-W * 0.02, -h * 0.8]], 'var(--anim-bg, #fff)', RED, 1);
  });

  // -------------------------------------------------------------- measuring cylinder
  drawer('cylinder', { x: 0, y: 0, w: 3, h: 10, vmax: 100, level: 46, stone: -1, stonev: 31 }, function (P, v) {
    var W = v.w, Hh = v.h, vm = v.vmax || 100, fs = Math.min(13, W * P.s * 0.15), i, lv = Math.max(0, Math.min(vm, v.level)), y = lv / vm * Hh * 0.92;
    P.rect(-W * 0.2, -Hh * 0.05, W * 1.4, Hh * 0.05, METAL, EDGE, 4);
    P.rect(0, 0, W, y, WATER, null, 0);
    var men = Hh * 0.018;
    P.poly([[0, y + men], [W * 0.12, y + men * 0.25], [W * 0.3, y], [W * 0.7, y], [W * 0.88, y + men * 0.25], [W, y + men]], WATER, TEAL, 1.6);
    if (v.stone >= 0) {
      var r = W * 0.3, top = Hh * 1.06, bot = r * 0.8, sy = top + (bot - top) * Math.min(1, v.stone);
      P.line(W * 0.5, Hh * 1.12, W * 0.5, sy + r * 0.6, EDGE, 1);
      P.poly([[W * 0.5 - r, sy], [W * 0.5 - r * 0.5, sy + r * 0.75], [W * 0.5 + r * 0.4, sy + r * 0.7], [W * 0.5 + r, sy + r * 0.05], [W * 0.5 + r * 0.55, sy - r * 0.7], [W * 0.5 - r * 0.45, sy - r * 0.75]], '#78716c', '#44403c', 1.4);
    }
    P.poly([[0, Hh], [0, 0], [W, 0], [W, Hh]], null, EDGE, 2, true);
    P.line(W, Hh, W * 1.12, Hh * 1.02, EDGE, 2);
    for (i = 0; i <= vm; i += vm / 100 > 1 ? 5 : 1) {
      var yy = i / vm * Hh * 0.92;
      P.line(0, yy, W * (i % 10 === 0 ? 0.32 : i % 5 === 0 ? 0.22 : 0.12), yy, INK, i % 10 === 0 ? 1.2 : 0.6);
      if (i % 10 === 0 && i > 0) P.text(-W * 0.08, yy - Hh * 0.012, String(i), fs, INK, 'end');
    }
    P.text(W * 0.5, Hh * 1.0, 'cm³', fs, EDGE);
  });

  // -------------------------------------------------------------- beam balance
  drawer('balance', { x: 0, y: 0, w: 12, tilt: 0, right: 0, raised: 1 }, function (P, v, def) {
    var W = v.w, cx = W / 2, top = W * 0.5, a = Math.max(-1, Math.min(1, v.tilt)) * (v.raised > 0.5 ? 0.16 : 0), L = W * 0.36, left = def.left || 'none', i;
    P.rect(W * 0.14, -W * 0.02, W * 0.72, W * 0.045, '#a8825b', '#6b4f2a', 4);
    P.rect(cx - W * 0.014, W * 0.025, W * 0.028, top - W * 0.025, METAL, EDGE, 2);
    var lx = cx - L * Math.cos(a), ly = top + L * Math.sin(a), rx = cx + L * Math.cos(a), ry = top - L * Math.sin(a);
    P.line(lx, ly, rx, ry, '#334155', 5);
    P.poly([[cx - W * 0.025, top - W * 0.035], [cx + W * 0.025, top - W * 0.035], [cx, top]], GOLDE);
    // pointer and its small scale
    for (i = -5; i <= 5; i++) P.line(cx + i * W * 0.018, W * 0.17, cx + i * W * 0.018, W * 0.17 - (i === 0 ? 0.035 : 0.02) * W, INK, i === 0 ? 2 : 1);
    P.line(cx, top, cx - Math.sin(a) * (top - W * 0.17), top - Math.cos(a) * (top - W * 0.17), RED, 2);
    function pan(px, py) {
      var dy = py - W * 0.27;
      P.line(px, py, px - W * 0.1, dy, EDGE, 1); P.line(px, py, px + W * 0.1, dy, EDGE, 1);
      P.rect(px - W * 0.12, dy - W * 0.018, W * 0.24, W * 0.018, METAL, EDGE, 4);
      return dy;
    }
    var yl = pan(lx, ly), yr = pan(rx, ry);
    if (left === 'stone') P.poly([[lx - W * 0.055, yl], [lx - W * 0.04, yl + W * 0.055], [lx + W * 0.02, yl + W * 0.07], [lx + W * 0.06, yl + W * 0.035], [lx + W * 0.048, yl]], '#78716c', '#44403c', 1.2);
    if (left === 'beaker') { P.rect(lx - W * 0.05, yl, W * 0.1, W * 0.11, 'rgba(226,232,240,.5)', EDGE, 3); P.rect(lx - W * 0.047, yl + W * 0.004, W * 0.094, W * 0.055, WATER, null, 0); }
    // standard masses, largest first
    var rest = Math.round(v.right * 100), set = [10000, 5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2], list = [];
    for (i = 0; i < set.length; i++) while (rest >= set[i] && list.length < 14) { rest -= set[i]; list.push(set[i] / 100); }
    var x = rx - W * 0.105, yy = yr, row = 0;
    list.forEach(function (m) {
      var mw = W * (m >= 50 ? 0.075 : m >= 10 ? 0.058 : m >= 1 ? 0.045 : 0.036), mh = mw * (m >= 1 ? 0.8 : 0.3);
      if (x + mw > rx + W * 0.115) { x = rx - W * 0.09; yy += W * 0.062; row++; }
      P.rect(x, yy, mw, mh, '#fbbf24', '#92400e', 2, 1);
      if (m >= 10) P.text(x + mw / 2, yy + mh * 0.3, String(m), Math.min(11, mw * P.s * 0.42), '#451a03');
      x += mw + W * 0.006;
    });
  });

  // -------------------------------------------------------------- stopwatch
  drawer('watch', { x: 0, y: 0, r: 3, t: 0 }, function (P, v) {
    var r = v.r, i, t = Math.max(0, v.t), a = (t % 60) / 60 * 2 * Math.PI;
    P.rect(-r * 0.1, r, r * 0.2, r * 0.2, METAL, EDGE, 2);
    P.circle(0, 0, r, '#f8fafc', EDGE, 3);
    for (i = 0; i < 60; i++) { var q = i / 60 * 2 * Math.PI, k = i % 5 === 0 ? 0.84 : 0.91; P.line(Math.sin(q) * r * k, Math.cos(q) * r * k, Math.sin(q) * r * 0.96, Math.cos(q) * r * 0.96, INK, i % 5 === 0 ? 1.4 : 0.7); }
    for (i = 0; i < 60; i += 15) { var q2 = i / 60 * 2 * Math.PI; P.text(Math.sin(q2) * r * 0.68, Math.cos(q2) * r * 0.68 - r * 0.06, String(i || 60), Math.min(13, r * P.s * 0.15), INK); }
    P.line(0, 0, Math.sin(a) * r * 0.8, Math.cos(a) * r * 0.8, RED, 2.4);
    P.circle(0, 0, r * 0.06, RED);
    P.rect(-r * 0.45, -r * 0.55, r * 0.9, r * 0.28, '#0f172a', null, 3);
    P.text(0, -r * 0.46, t.toFixed(2) + ' s', Math.min(15, r * P.s * 0.17), '#a7f3d0', 'middle', true);
  });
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

  // ====================================================================== measuring instrument models
  function fit(wW, hH) { return function (W, H) { return Math.min(W * 0.86 / wW, H * 0.62 / hH); }; }
  var f1 = function (v) { return (+v).toFixed(1); }, f2s = function (v) { return (+v).toFixed(2); };

  scene('me-vernier', function () {
    var U = 0.085, X0 = -3.2;
    return {
      view: [-22, -24], front: [0, 0], side: [-4, 0], top: [-88, 0], viewNames: ['Angled', 'Front', 'Top'], scale: fit(8.6, 4.2),
      sliders: [{ id: 'open', label: 'Jaws open', min: 0, max: 40, step: 0.1, show: function (v) { return v.toFixed(1) + ' mm'; } }],
      buttons: [],
      trips: [function (e) { return 'MSR ' + Math.floor(e.obs + 1e-9) + ' mm'; }, function (e) { return 'VC ' + (Math.round(e.obs * 10) % 10); }, function (e) { return 'observed ' + f1(e.obs) + ' mm'; }],
      build: function (a) {
        var G = a.G, i;
        G.beam = a.box(a.base, '#e2e8f0', '#94a3b8', '1px solid #475569'); G.beam.set(X0 - 0.5, 4.2, 0, 0.55, -0.12, 0.12);
        for (i = 0; i <= 80; i++) { var t = a.line(a.base, '#1f3a5f', i % 10 ? 1 : 1.6); t.set([X0 + i * U, 0, 0.125], [X0 + i * U, i % 10 === 0 ? 0.26 : i % 5 === 0 ? 0.19 : 0.12, 0.125]); }
        for (i = 0; i <= 8; i += 2) a.tag(String(i) + ' cm', '#1f3a5f', 'c').at([X0 + i * 10 * U, 0.4, 0.13]);
        G.f = a.box(a.base, '#cbd5e1', '#64748b', '1px solid #475569'); G.f.set(X0 - 0.42, X0, -1.7, 0, -0.14, 0.14);
        G.fu = a.box(a.base, '#cbd5e1', '#64748b', '1px solid #475569'); G.fu.set(X0 - 0.22, X0, 0.55, 1.35, -0.08, 0.08);
        G.s = a.box(a.base, '#cbd5e1', '#64748b', '1px solid #475569'); G.su = a.box(a.base, '#cbd5e1', '#64748b', '1px solid #475569');
        G.v = a.box(a.base, '#fde68a', '#d97706', '1px solid #92400e'); G.rod = a.box(a.base, '#94a3b8', '#64748b', '1px solid #475569');
        G.vt = []; for (i = 0; i <= 10; i++) G.vt.push(a.line(a.base, '#1f3a5f', 1.2));
        G.ball = a.dot(a.base, '#94a3b8', 10, true);
        G.t1 = a.tag('outside jaws', '#475569', 'c'); G.t2 = a.tag('inside jaws', '#475569', 'c'); G.t3 = a.tag('depth rod', '#475569', 'c'); G.t4 = a.tag('vernier scale', '#b45309', 'c');
        G.t1.at([X0, -2.05, 0]); G.t2.at([X0, 1.65, 0]);
      },
      update: function (a, e) {
        var G = a.G, x = X0 + e.open * U, i;
        G.s.set(x, x + 0.42, -1.7, 0, -0.14, 0.14); G.su.set(x, x + 0.22, 0.55, 1.35, -0.08, 0.08);
        G.v.set(x - 0.08, x + 9 * U + 0.08, -0.45, 0, 0.12, 0.2); G.rod.set(4.2, 4.2 + e.open * U, 0.2, 0.34, -0.04, 0.04);
        for (i = 0; i <= 10; i++) G.vt[i].set([x + i * 0.9 * U, 0, 0.205], [x + i * 0.9 * U, i % 5 === 0 ? -0.26 : -0.17, 0.205]);
        var d = e.open * U; G.ball.show(d > 0.12); G.ball.at([(X0 + x) / 2, -1.1, 0]); G.ball.size(Math.max(2, d * a.S));
        G.t3.at([4.4 + d / 2, 0.75, 0]); G.t4.at([x + 0.4, -0.75, 0.2]);
      }
    };
  });

  var screwModel = function (slider, extra) { return function () {
    var U = 0.16 * extra;
    return {
      view: [-26, -22], front: [0, 0], side: [-6, 62], top: [-88, 0], viewNames: ['Angled', 'Front', 'Thimble'], scale: fit(9.0, 4.0),
      sliders: [slider],
      buttons: [],
      trips: [function (e) { return 'main ' + f1(Math.floor(e.obs * 2 + 1e-9) / 2) + ' mm'; }, function (e) { return 'division ' + (((Math.round(e.obs * 100) % 50) + 50) % 50); }, function (e) { return 'observed ' + f2s(e.obs) + ' mm'; }],
      build: function (a) {
        var G = a.G, m = '1px solid #475569', i;
        a.box(a.base, '#cbd5e1', '#64748b', m).set(-4.0, -3.35, -1.5, 0.45, -0.25, 0.25);
        a.box(a.base, '#cbd5e1', '#64748b', m).set(-3.35, -0.55, -1.5, -0.85, -0.25, 0.25);
        a.box(a.base, '#cbd5e1', '#64748b', m).set(-0.55, 0.0, -1.5, 0.45, -0.25, 0.25);
        a.box(a.base, '#94a3b8', '#475569', m).set(-3.35, -2.8, -0.18, 0.18, -0.18, 0.18);
        G.sp = a.box(a.base, '#94a3b8', '#475569', m);
        G.sl = a.box(a.base, '#e2e8f0', '#94a3b8', m); G.sl.set(0.0, 2.2, -0.34, 0.34, -0.34, 0.34);
        a.line(a.base, '#1f3a5f', 1.6).set([0, 0, 0.345], [2.2, 0, 0.345]);
        G.th = a.box(a.base, '#fde68a', '#d97706', '1px solid #92400e'); G.rt = a.box(a.base, '#94a3b8', '#475569', m);
        G.tk = []; for (i = 0; i < 9; i++) G.tk.push(a.line(a.base, '#1f3a5f', 1.2));
        G.mk = []; for (i = 0; i <= 10; i++) G.mk.push(a.line(a.base, '#1f3a5f', 1.2));
        G.obj = a.dot(a.base, '#d97706', 8, true);
        a.tag('anvil', '#475569', 'c').at([-3.1, 0.75, 0]); a.tag('frame', '#475569', 'c').at([-1.8, -1.9, 0.3]); a.tag('sleeve', '#475569', 'c').at([0.9, -0.75, 0.35]);
        G.t1 = a.tag('spindle', '#475569', 'c'); G.t2 = a.tag('thimble', '#b45309', 'c'); G.t3 = a.tag('ratchet', '#475569', 'c');
      },
      update: function (a, e) {
        var G = a.G, gap = e.gap * U, x = -2.8 + gap, tx = 0.25 + gap, i, div = Math.round(e.gap * 100) % 50;
        G.sp.set(x, 0.05, -0.15, 0.15, -0.15, 0.15); G.th.set(tx, tx + 1.3, -0.6, 0.6, -0.6, 0.6); G.rt.set(tx + 1.3, tx + 1.75, -0.28, 0.28, -0.28, 0.28);
        for (i = 0; i < 9; i++) { var ph = ((i / 9) + div / 50) % 1, y = -0.55 + ph * 1.1; G.tk[i].set([tx, y, 0.605], [tx + 0.3, y, 0.605]); }
        for (i = 0; i <= 10; i++) { var mx = 0.12 + i * U; var on = i <= e.gap + 1e-9; G.mk[i].style.display = on && mx < tx ? '' : 'none'; G.mk[i].set([mx, 0, 0.346], [mx, i % 5 === 0 ? 0.24 : 0.14, 0.346]); }
        G.obj.show(gap > 0.04); G.obj.at([-2.8 + gap / 2, 0, 0.2]); G.obj.size(Math.max(3, gap * a.S));
        G.t1.at([x + 0.5, 0.75, 0]); G.t2.at([tx + 0.65, 0.95, 0]); G.t3.at([tx + 1.55, -0.75, 0]);
      }
    };
  }; };
  scene('me-screw', screwModel({ id: 'wire', label: 'Gap', min: 0, max: 3, step: 0.01, show: function (v) { return v.toFixed(2) + ' mm'; } }, 3));
  scene('me-paper', screwModel({ id: 'n', label: 'Sheets', min: 1, max: 50, step: 1, show: function (v) { return v.toFixed(0) + ' sheets'; } }, 2));

  scene('me-balance', function () {
    var L = 2.6, TOP = 1.6;
    return {
      view: [-18, -18], front: [0, 0], side: [-6, 55], top: [-88, 0], viewNames: ['Angled', 'Front', 'Side'], scale: fit(8.0, 4.6),
      sliders: [{ id: 'm', label: 'Masses on right pan', min: 60, max: 100, step: 0.02, show: function (v) { return v.toFixed(2) + ' g'; } }],
      buttons: [],
      trips: [function (e) { return 'stone 82.72 g'; }, function (e) { return 'masses ' + f2s(e.m) + ' g'; }, function (e) { return Math.abs(e.m - 82.72) < 0.005 ? 'balanced' : (e.m > 82.72 ? 'right pan goes down' : 'left pan goes down'); }],
      build: function (a) {
        var G = a.G, w = '1px solid #6b4f2a', s = '1px solid #475569';
        a.box(a.base, '#c8a47a', '#a8825b', w).set(-3.4, 3.4, -1.75, -1.45, -0.8, 0.8);
        a.box(a.base, '#cbd5e1', '#64748b', s).set(-0.1, 0.1, -1.45, TOP, -0.1, 0.1);
        G.beam = a.line(a.base, '#334155', 7);
        G.l1 = a.line(a.base, '#64748b', 1.5); G.l2 = a.line(a.base, '#64748b', 1.5); G.r1 = a.line(a.base, '#64748b', 1.5); G.r2 = a.line(a.base, '#64748b', 1.5);
        G.pl = a.box(a.base, '#e2e8f0', '#94a3b8', s); G.pr = a.box(a.base, '#e2e8f0', '#94a3b8', s);
        G.stone = a.box(a.base, '#a8a29e', '#57534e', '1px solid #44403c'); G.mass = a.box(a.base, '#fbbf24', '#d97706', '1px solid #92400e');
        G.ptr = a.line(a.base, '#dc2626', 2.5);
        a.line(a.base, '#1f3a5f', 2).set([0, -0.55, 0.14], [0, -0.3, 0.14]);
        G.tl = a.tag('unknown (stone)', '#57534e', 'c'); G.tr = a.tag('standard masses', '#b45309', 'c'); a.tag('pointer', '#475569', 'c').at([0, -0.9, 0.3]);
      },
      update: function (a, e) {
        var G = a.G, t = Math.max(-1, Math.min(1, (e.m - 82.72) / 3)) * 0.17;
        var lx = -L * Math.cos(t), ly = TOP + L * Math.sin(t), rx = L * Math.cos(t), ry = TOP - L * Math.sin(t);
        G.beam.set([lx, ly, 0], [rx, ry, 0]);
        G.l1.set([lx, ly, 0], [lx - 0.6, ly - 1.7, 0]); G.l2.set([lx, ly, 0], [lx + 0.6, ly - 1.7, 0]);
        G.r1.set([rx, ry, 0], [rx - 0.6, ry - 1.7, 0]); G.r2.set([rx, ry, 0], [rx + 0.6, ry - 1.7, 0]);
        G.pl.set(lx - 0.75, lx + 0.75, ly - 1.8, ly - 1.7, -0.5, 0.5); G.pr.set(rx - 0.75, rx + 0.75, ry - 1.8, ry - 1.7, -0.5, 0.5);
        G.stone.set(lx - 0.35, lx + 0.35, ly - 1.7, ly - 1.2, -0.3, 0.3);
        var h = 0.2 + (e.m - 60) / 40 * 0.5; G.mass.set(rx - 0.28, rx + 0.28, ry - 1.7, ry - 1.7 + h, -0.28, 0.28);
        G.ptr.set([0, TOP, 0.13], [-Math.sin(t) * 2.0, TOP - Math.cos(t) * 2.0, 0.13]);
        G.tl.at([lx, ly - 2.15, 0]); G.tr.at([rx, ry - 2.15, 0]);
      }
    };
  });
})(typeof window !== 'undefined' ? window : this);
