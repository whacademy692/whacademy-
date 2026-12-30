/**
 * chapter-art.js — W.H. Academy
 * The moving picture on a Maths / Physics chapter card: one drawn scene per chapter,
 * in the same style as the subject cards (hub-common.js). Fixed drawings only, no outside text.
 * window.WHAChapterArt.svg(title, subjectKey) → string ('' if no scene) ;  .watch(node) pauses it off screen.
 */
(function () {
  'use strict';
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = '#fff', G = '#ffd166', M = '#a7f3d0', P = '#ffc2d4', S = '#bae6fd', D = 'rgba(15,23,42,.34)', F = 'rgba(255,255,255,.18)', X = 'rgba(255,255,255,.55)';
  var uid = 0, u = '';                                  // gradient ids must differ between cards

  /* ---- animation (nothing when the student asked for reduced motion) ---- */
  function an(attr, values, dur, extra) { return still ? '' : '<animate attributeName="' + attr + '" values="' + values + '" dur="' + dur + 's" repeatCount="indefinite"' + (extra || '') + '/>'; }
  function tr(type, values, dur, extra) { return still ? '' : '<animateTransform attributeName="transform" type="' + type + '" values="' + values + '" dur="' + dur + 's" repeatCount="indefinite"' + (extra || '') + '/>'; }
  function along(path, dur, extra) { return still ? '' : '<animateMotion path="' + path + '" dur="' + dur + 's" repeatCount="indefinite"' + (extra || '') + '/>'; }
  function spin(cx, cy, dur, back) { return tr('rotate', '0 ' + cx + ' ' + cy + ';' + (back ? -360 : 360) + ' ' + cx + ' ' + cy, dur); }
  function draw(dur) { return an('stroke-dashoffset', '100;0;0', dur, ' keyTimes="0;0.65;1"'); }
  function blink(dur, begin) { return an('opacity', '0.15;1;0.15', dur, begin ? ' begin="' + begin + 's"' : ''); }

  /* ---- shapes ---- */
  function t(x, y, s, size, fill, anchor) { return '<text x="' + x + '" y="' + y + '" fill="' + (fill || W) + '" font-size="' + (size || 13) + '" font-weight="800" text-anchor="' + (anchor || 'middle') + '">' + s + '</text>'; }
  function eq(s, x) { return t(x || 168, 22, s, 14); }
  function p(d, stroke, w, fill, kids, extra) { return '<path d="' + d + '" stroke="' + (stroke || W) + '" stroke-width="' + (w || 2.5) + '" fill="' + (fill || 'none') + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '>' + (kids || '') + '</path>'; }
  function dp(d, stroke, w, dur) { return p(d, stroke, w, null, draw(dur), ' pathLength="100" stroke-dasharray="100"'); }   // a curve that draws itself
  function ln(x1, y1, x2, y2, stroke, w, kids, extra) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (stroke || W) + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round"' + (extra || '') + '>' + (kids || '') + '</line>'; }
  function c(x, y, r, fill, kids, stroke, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || W) + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + '>' + (kids || '') + '</circle>'; }
  function r(x, y, w, h, fill, rx, stroke, kids) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + (fill || F) + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '>' + (kids || '') + '</rect>'; }
  function g(kids, extra) { return '<g' + (extra ? ' ' + extra : '') + '>' + kids + '</g>'; }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    function q(da) { return (x2 - h * Math.cos(a + da)).toFixed(1) + ',' + (y2 - h * Math.sin(a + da)).toFixed(1); }
    return ln(x1, y1, (x2 - 5 * Math.cos(a)).toFixed(1), (y2 - 5 * Math.sin(a)).toFixed(1), color, w || 3) +
      '<polygon points="' + x2 + ',' + y2 + ' ' + q(0.45) + ' ' + q(-0.45) + '" fill="' + (color || W) + '"/>';
  }
  function ball(x, y, rad, tone, kids) { return c(x, y, rad, 'url(#' + u + (tone || 'g') + ')', kids); }   // shaded sphere: g gold, s sky, p pink, m mint
  function fx(f, x0, x1, step) { var d = [], x; for (x = x0; x <= x1; x += step || 3) d.push((d.length ? 'L' : 'M') + x + ' ' + f(x).toFixed(1)); return d.join(''); }
  function axes(ox, oy, x1, y0) { return arrow(ox - 8, oy, x1, oy, X, 1.6) + arrow(ox, oy + 8, ox, y0, X, 1.6); }
  function car(y, dur, from, to) {
    var wheel = function (x) { return c(x, y, 7, '#1e293b', '', W, 2) + g(ln(x - 4, y, x + 4, y, W, 1.6) + ln(x, y - 4, x, y + 4, W, 1.6) + spin(x, y, 0.6)); };
    return g(p('M0 ' + (y - 6) + 'v-9q0-4 5-4h9l9-12h24l12 12h9q5 0 5 5v8z', W, 1.5, G) + p('M26 ' + (y - 19) + 'l7-9h9v9zM46 ' + (y - 28) + 'h2l9 9h-11z', 'none', 0, '#1e3a8a') +
      wheel(17) + wheel(59) + tr('translate', from + ' 0;' + to + ' 0', dur), 'transform="translate(' + ((from + to) / 2) + ' 0)"');
  }
  function road(y) { return ln(10, y, 290, y, W, 3) + ln(10, y + 9, 290, y + 9, X, 3, an('stroke-dashoffset', '28;0', 0.7), ' stroke-dasharray="14 14"'); }
  function thermo(x, top, bot, lo, hi, dur) {
    return r(x - 6, top, 12, bot - top, F, 6, W) + r(x - 3, lo, 6, bot - lo, '#ff5a5f', 3, null, an('y', lo + ';' + hi + ';' + lo, dur) + an('height', (bot - lo) + ';' + (bot - hi) + ';' + (bot - lo), dur)) + c(x, bot + 5, 10, '#ff5a5f', '', W, 2);
  }
  function flame(x, y) { return p('M' + x + ' ' + y + 'c-13 0-13-13 0-27c2 10 13 14 13 18c0 6-6 9-13 9z', 'none', 0, G, tr('scale', '1 1;1.06 1.2;0.96 0.95;1 1', 0.7, ' additive="sum"'), ' style="transform-origin:' + x + 'px ' + y + 'px"'); }

  /* ================================================================ MATHS ================================================================ */
  var MATH = {
    complex: function () {
      return eq('z = r(cos θ + i sin θ)', 172) + axes(120, 90, 232, 32) + c(120, 90, 46, 'none', '', X, 1.4) +
        g(arrow(120, 90, 166, 90, G, 3.5) + c(166, 90, 5, W) + tr('rotate', '0 120 90;-360 120 90', 8)) + p('M140 90a20 20 0 0 0-6-14', M, 2) +
        t(238, 94, 'Re', 12, S) + t(120, 130, 'r = |z|', 12, M) + t(182, 52, 'i = √−1', 13, P);
    },
    quadratic: function () {
      return eq('ax² + bx + c = 0') + axes(60, 98, 240, 32) + dp('M82 42Q146 200 210 42', G, 3.5, 4) +
        ball(146, 121, 6, 's') + c(103, 98, 5, W, an('r', '4;6.5;4', 1.6)) + c(189, 98, 5, W, an('r', '4;6.5;4', 1.6)) +
        ln(146, 40, 146, 116, X, 1.4, '', ' stroke-dasharray="4 4"') + t(103, 88, 'α', 14, M) + t(189, 88, 'β', 14, M);
    },
    matrix: function () {
      var cell = function (x, y, v, tone, begin) { return ball(x, y, 14, tone, an('r', '14;17;14', 2.4, ' begin="' + begin + 's"')) + t(x, y + 5, v, 14, '#3b0764'); };
      return eq('det A = ad − bc', 150) + p('M92 36H80v92h12M188 36h12v92h-12', W, 4) + dp('M100 44L180 118', M, 3, 3) + dp('M180 44L100 118', P, 3, 3) +
        cell(114, 58, 'a', 'g', 0) + cell(166, 58, 'b', 's', 0.6) + cell(114, 104, 'c', 's', 0.6) + cell(166, 104, 'd', 'g', 0) + t(232, 66, '| A |', 16, G);
    },
    vector2d: function () {
      return eq('R = A + B') + axes(62, 116, 244, 30) + arrow(62, 116, 148, 98, G, 4) + arrow(148, 98, 190, 44, S, 4) + dp('M62 116L190 44', W, 3, 3) +
        c(62, 116, 5, M, along('M0 0L128-72', 3)) + ln(190, 44, 190, 116, X, 1.4, '', ' stroke-dasharray="4 4"') + t(108, 122, 'A', 14, G) + t(180, 74, 'B', 14, S) + t(112, 72, 'R', 14);
    },
    vector3d: function () {
      return eq('r = xî + yĵ + zk̂') + arrow(130, 98, 232, 98, G) + arrow(130, 98, 130, 32, M) + arrow(130, 98, 76, 128, P) + t(238, 102, 'y', 13, G) + t(120, 40, 'z', 13, M) + t(68, 130, 'x', 13, P) +
        p('M130 98L156 120L206 120L180 98M156 120V68L206 68L180 46L130 46L156 68M206 68V120M180 46V98', X, 1.3, null, '', ' stroke-dasharray="4 4"') +
        arrow(130, 98, 206, 68, W, 4) + ball(206, 68, 6, 's', an('r', '5;7.5;5', 1.8));
    },
    sequence: function () {
      var out = eq('aₙ = a + (n − 1)d', 176) + ln(52, 122, 232, 122, W, 2.5), i, h;
      for (i = 0; i < 6; i++) { h = 16 + i * 13; out += r(66 + i * 27, 122 - h, 19, h, i % 2 ? S : G, 3, null, an('height', '0;' + h + ';' + h + ';0', 5, ' keyTimes="0;' + (0.08 + i * 0.09).toFixed(2) + ';0.92;1"') + an('y', '122;' + (122 - h) + ';' + (122 - h) + ';122', 5, ' keyTimes="0;' + (0.08 + i * 0.09).toFixed(2) + ';0.92;1"')) + t(75 + i * 27, 135, 'a' + (i + 1), 12); }
      return out + dp('M75 98L210 33', M, 2.5, 5);
    },
    polydiv: function () {
      return eq('P(x) = (x − a) Q(x) + R', 180) + t(60, 68, 'x − 2', 15, G) + p('M92 48q14 20 0 40M92 48H244', W, 2.5) + t(105, 68, 'x³ − 4x² + x + 6', 15, W, 'start') +
        t(105, 42, 'x² − 2x − 3', 15, M, 'start') + g(t(105, 90, '−(x³ − 2x²)', 14, P, 'start') + ln(105, 97, 220, 97, X, 1.5) + t(128, 114, '−2x² + x', 14, W, 'start') + blink(4)) +
        g(r(196, 112, 48, 22, D, 11) + t(220, 128, 'R = 0', 13, G) + an('opacity', '0;0;1;1', 4, ' keyTimes="0;0.6;0.75;1"'));
    },
    permcomb: function () {
      var k = '0;0.25;0.33;0.58;0.66;0.92;1', dur = 6;
      var bl = function (x, tone, ch, shift) { return g(ball(x, 72, 17, tone) + t(x, 78, ch, 16, '#134e4a') + tr('translate', shift, dur, ' keyTimes="' + k + '"')); };
      return eq('ⁿPᵣ = n! ⁄ (n − r)!', 176) + bl(94, 'g', 'A', '0 0;0 0;56 0;56 0;112 0;112 0;0 0') + bl(150, 's', 'B', '0 0;0 0;56 0;56 0;-56 0;-56 0;0 0') + bl(206, 'p', 'C', '0 0;0 0;-112 0;-112 0;-56 0;-56 0;0 0') +
        r(70, 92, 160, 6, X, 3) + t(150, 120, '3! = 6 arrangements', 13, M);
    },
    binomial: function () {
      var rows = [['1'], ['1', '1'], ['1', '2', '1'], ['1', '3', '3', '1'], ['1', '4', '6', '4', '1']], out = eq('(a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ', 180);
      rows.forEach(function (row, i) { row.forEach(function (v, j) { var x = 150 + (j - i / 2) * 30, y = 42 + i * 22; out += g(c(x, y, 10.5, i % 2 ? S : G) + t(x, y + 4.5, v, 13, '#431407') + an('opacity', '0;1;1;0', 6, ' keyTimes="0;' + (0.1 + i * 0.13).toFixed(2) + ';0.92;1"')); }); });
      return out;
    },
    identity: function () {
      var X_ = [], Y_ = [], i, a;
      for (i = 0; i <= 24; i++) { a = i / 24 * 2 * Math.PI; X_.push((120 + 46 * Math.cos(a)).toFixed(1)); Y_.push((82 - 46 * Math.sin(a)).toFixed(1)); }
      var xs = X_.join(';'), ys = Y_.join(';');
      return eq('sin²θ + cos²θ = 1', 190) + ln(62, 82, 180, 82, X, 1.6) + ln(120, 30, 120, 132, X, 1.6) + c(120, 82, 46, 'none', '', W, 2.5) +
        ln(120, 82, 152, 49, G, 3.5, an('x2', xs, 8) + an('y2', ys, 8)) + ln(152, 82, 152, 49, P, 3.5, an('x1', xs, 8) + an('x2', xs, 8) + an('y2', ys, 8)) + ln(120, 82, 152, 82, M, 3.5, an('x2', xs, 8)) +
        c(152, 49, 5.5, W, an('cx', xs, 8) + an('cy', ys, 8)) + t(222, 68, 'sin θ', 14, P) + t(222, 94, 'cos θ', 14, M);
    },
    trigfun: function () {
      var mv = tr('translate', '0 0;-120 0', 4), clip = '<clipPath id="' + u + 'c"><rect x="50" y="34" width="190" height="96"/></clipPath>';
      return clip + eq('y = sin x ,  y = cos x', 176) + axes(52, 84, 244, 30) + g(g(p(fx(function (x) { return 84 - 34 * Math.sin((x - 50) / 120 * 2 * Math.PI); }, 50, 366, 4), G, 3.5) + p(fx(function (x) { return 84 - 34 * Math.cos((x - 50) / 120 * 2 * Math.PI); }, 50, 366, 4), S, 2.5) + mv), 'clip-path="url(#' + u + 'c)"') +
        t(42, 54, '1', 12) + t(42, 122, '−1', 12);
    },
    invtrig: function () {
      return eq('y = sin⁻¹x') + axes(150, 82, 240, 30) + ln(84, 134, 210, 34, X, 1.4, '', ' stroke-dasharray="4 4"') +
        dp(fx(function (x) { var v = (x - 150) / 56; return 82 - 30 * Math.asin(Math.max(-1, Math.min(1, v))); }, 94, 206, 4), G, 3.5, 4) +
        dp(fx(function (x) { return 82 - 36 * Math.sin((x - 150) / 34); }, 97, 203, 4), S, 2.5, 4) + t(212, 100, 'x = 1', 12) + t(186, 46, 'π⁄2', 13, G) + t(116, 126, '−π⁄2', 13, G);
    },
    function_: function () {
      return eq('y = f(x)', 180) + r(112, 48, 74, 62, D, 12, W) + t(149, 87, 'f', 30, G) + arrow(52, 79, 108, 79, M) + arrow(190, 79, 246, 79, P) +
        g(ball(0, 0, 10, 's') + t(0, 5, 'x', 13, '#0c4a6e') + along('M48 79H132', 3) + an('opacity', '1;1;0', 3, ' keyTimes="0;0.8;1"')) +
        g(ball(0, 0, 11, 'g') + t(0, 5, 'y', 13, '#451a03') + along('M168 79H244', 3) + an('opacity', '0;1;1', 3, ' keyTimes="0;0.3;1"')) +
        g(c(149, 110, 9, 'none', '', X, 3) + p('M149 98v24M137 110h24', X, 2) + spin(149, 110, 5));
    },
    limit: function () {
      var f = function (x) { return 118 - (x - 66) * (x - 66) / 300; };
      return eq('f′(x) = lim Δy⁄Δx') + axes(62, 118, 240, 30) + p(fx(f, 66, 222, 4), G, 3.5) +
        g(ln(96, 134, 214, 68, W, 2.5) + an('opacity', '0.9;0.9', 1)) + ball(150, 95, 6, 's') +
        c(210, 49, 5, P, an('cx', '214;154;214', 4) + an('cy', fx(f, 214, 214).slice(1).split(' ')[1] + ';' + f(154).toFixed(1) + ';' + f(214).toFixed(1), 4)) +
        ln(150, 95, 210, 49, P, 2.5, an('x2', '214;154;214', 4) + an('y2', f(214).toFixed(1) + ';' + f(154).toFixed(1) + ';' + f(214).toFixed(1), 4)) + t(232, 98, 'Δx → 0', 13, M);
    },
    integral: function () {
      var f = function (x) { return 70 - 24 * Math.sin((x - 60) / 36); }, out = eq('∫ₐᵇ f(x) dx') + axes(62, 116, 244, 30), i, x, y;
      for (i = 0; i < 9; i++) { x = 82 + i * 15; y = f(x + 7); out += r(x, y.toFixed(1), 14, (116 - y).toFixed(1), i % 2 ? S : M, 1, null, an('opacity', '0;0.75;0.75;0', 5, ' keyTimes="0;' + (0.06 + i * 0.07).toFixed(2) + ';0.9;1"')); }
      return out + p(fx(f, 66, 234, 3), G, 3.5) + t(82, 131, 'a', 13) + t(217, 131, 'b', 13);
    },
    diffeq: function () {
      var out = eq('dy⁄dx = f(x, y)'), x, y, a;
      for (x = 62; x <= 242; x += 30) for (y = 46; y <= 120; y += 25) { a = Math.atan((y - 84) / 60); out += ln((x - 7 * Math.cos(a)).toFixed(1), (y - 7 * Math.sin(a)).toFixed(1), (x + 7 * Math.cos(a)).toFixed(1), (y + 7 * Math.sin(a)).toFixed(1), X, 2); }
      var d = 'M56 100Q140 98 236 40';
      return out + dp(d, G, 3.5, 4) + dp('M56 70Q140 76 236 126', M, 3, 4) + ball(0, 0, 6, 's', along(d, 4));
    },
    mathkin: function () {
      return eq('v = ds⁄dt ,  a = dv⁄dt', 176) + p('M70 80V34M70 80H214', X, 1.6) + dp('M70 80L112 44H170L212 80', M, 3, 5) + t(228, 70, 'v–t', 13, M) + road(122) + car(114, 5, 20, 200);
    },
    analytic: function () {
      var out = eq('d = √(Δx² + Δy²)', 176), i;
      for (i = 0; i < 7; i++) out += ln(66 + i * 28, 32, 66 + i * 28, 128, 'rgba(255,255,255,.18)', 1);
      for (i = 0; i < 5; i++) out += ln(56, 38 + i * 22, 244, 38 + i * 22, 'rgba(255,255,255,.18)', 1);
      return out + axes(66, 104, 248, 30) + dp('M94 104L206 38', G, 3.5, 3) + ln(94, 104, 206, 104, P, 2, '', ' stroke-dasharray="5 4"') + ln(206, 104, 206, 38, M, 2, '', ' stroke-dasharray="5 4"') +
        ball(94, 104, 7, 's') + ball(206, 38, 7, 'p') + ball(150, 71, 6, 'g', an('r', '5;8;5', 1.8)) + t(96, 122, 'A', 13) + t(222, 42, 'B', 13) + t(140, 62, 'M', 13, G);
    },
    conic: function () {
      var d = 'M58 90a62 34 0 1 0 124 0a62 34 0 1 0-124 0';
      return eq('x²⁄a² + y²⁄b² = 1', 176) + p(d, W, 3) + dp('M236 40Q172 90 236 134', M, 3, 4) + ball(80, 90, 6, 'g') + ball(160, 90, 6, 'g') +
        ln(80, 90, 120, 56, P, 2, an('x2', '182;120;58;120;182', 6) + an('y2', '90;124;90;56;90', 6)) + ln(160, 90, 120, 56, S, 2, an('x2', '182;120;58;120;182', 6) + an('y2', '90;124;90;56;90', 6)) +
        c(120, 56, 5.5, W, an('cx', '182;120;58;120;182', 6) + an('cy', '90;124;90;56;90', 6)) + t(80, 110, 'F₁', 13) + t(160, 110, 'F₂', 13);
    },
    pythag: function () {
      var sq = function (d, fill, begin) { return p(d, W, 2, fill, blink(3, begin)); };
      return eq('a² + b² = c²', 206) + sq('M112 100h36v36h-36z', G, 0) + sq('M112 100v-48H64v48z', S, 1) + sq('M112 52L148 100L196 64L160 16z', M, 2) +
        p('M112 52V100H148Z', W, 3.5, D) + p('M112 92h8v8', W, 1.5) + t(130, 123, 'a²', 14, '#1e293b') + t(88, 80, 'b²', 14, '#1e293b') + t(157, 66, 'c²', 14, '#1e293b');
    },
    sector: function () {
      return eq('s = rθ ,  A = ½r²θ', 190) + c(128, 86, 44, F, '', X, 1.5) + p('M128 86H172A44 44 0 0 0 150 48Z', W, 2.5, G, an('d', 'M128 86H172A44 44 0 0 0 150 48Z;M128 86H172A44 44 0 0 0 90 64Z;M128 86H172A44 44 0 0 0 150 48Z', 4)) +
        c(128, 86, 4) + t(150, 102, 'r', 14, M) + t(140, 80, 'θ', 14) + g(c(222, 92, 24, 'none', '', W, 3) + p('M222 68v48M198 92h48M205 75l34 34M239 75l-34 34', X, 1.5) + spin(222, 92, 5)) + ln(150, 116, 240, 116, W, 2);
    },
    solids: function () {
      return eq('V = πr²h') + p('M56 56v60c0 6 12 10 27 10s27-4 27-10V56', W, 2.5, F) + '<ellipse cx="83" cy="56" rx="27" ry="10" fill="' + G + '" stroke="#fff" stroke-width="2">' + an('cy', '116;56;116', 6) + '</ellipse><ellipse cx="83" cy="56" rx="27" ry="10" fill="none" stroke="#fff" stroke-width="2"/>' +
        p('M168 48L134 116q34 20 68 0z', W, 2.5, F) + '<ellipse cx="168" cy="116" rx="34" ry="10" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>' + ball(240, 96, 28, 's') + '<ellipse cx="240" cy="96" rx="28" ry="8" fill="none" stroke="#fff" stroke-width="1.5">' + an('ry', '8;2;8', 4) + '</ellipse>';
    },
    similar: function () {
      return eq('a⁄a′ = b⁄b′ = c⁄c′') + p('M52 118H112L76 68Z', W, 3, G) + p('M142 126H246L184 40Z', W, 3, S) +
        g(p('M52 118H112L76 68Z', M, 2.5, null, '', ' stroke-dasharray="5 4"') + tr('translate', '0 0;90 8;90 8;0 0', 5) + an('opacity', '0;1;1;0', 5)) + t(82, 134, 'small', 12) + t(194, 116, '~', 24, '#0c4a6e');
    },
    transform: function () {
      var tri = function (fill, kids) { return g(p('M0 0L34 0L10-30Z', W, 2.5, fill) + kids, 'transform="translate(96 108)"'); };
      return eq('rotate · reflect · translate', 176) + ln(150, 32, 150, 132, X, 2, '', ' stroke-dasharray="6 5"') + axes(56, 108, 250, 30) + g(tri(G, ''), '') +
        g(p('M204 108L170 108L194 78Z', W, 2.5, P) + blink(3)) + g(p('M96 108h34l-24-30z', W, 2, M) + tr('rotate', '0 96 108;-90 96 108;-90 96 108;0 96 108', 5)) + t(150, 46, '', 12);
    },
    stddev: function () {
      var f = function (x) { return 116 - 70 * Math.exp(-((x - 150) * (x - 150)) / 1800); };
      return eq('σ = √( Σ(x − μ)² ⁄ n )') + ln(52, 116, 248, 116, W, 2) + p(fx(f, 120, 180, 3) + 'L180 116L120 116Z', 'none', 0, M, an('opacity', '0.25;0.75;0.25', 3)) + dp(fx(f, 54, 246, 4), G, 3.5, 4) +
        ln(150, 46, 150, 116, W, 2, '', ' stroke-dasharray="4 4"') + t(150, 132, 'μ', 14) + t(120, 132, '−σ', 13, M) + t(180, 132, '+σ', 13, M);
    },
    probability: function () {
      var die = function (x, y, rot, dur) { return g(r(x - 22, y - 22, 44, 44, W, 9) + [[-11, -11], [11, -11], [0, 0], [-11, 11], [11, 11]].map(function (d) { return c(x + d[0], y + d[1], 4.2, '#831843'); }).join('') + tr('rotate', rot.map(function (a) { return a + ' ' + x + ' ' + y; }).join(';'), dur)); };
      return eq('P(A and B) = P(A)·P(B)', 180) + die(88, 82, [0, 25, -15, 0], 2.4) + die(146, 100, [0, -30, 20, 0], 2.9) +
        g(c(216, 82, 25, 'url(#' + u + 'g)', '', W, 2) + t(216, 90, 'H', 22, '#451a03') + tr('scale', '1 1;0.08 1;1 1', 1.2), 'style="transform-origin:216px 82px"');
    },
    realnum: function () {
      var out = eq('ℚ ∪ ℚ′ = ℝ') + arrow(150, 96, 262, 96, W) + arrow(150, 96, 38, 96, W), i;
      for (i = -3; i <= 3; i++) out += ln(150 + i * 32, 90, 150 + i * 32, 102, W, 2) + t(150 + i * 32, 118, String(i), 13);
      return out + ball(195, 96, 7, 'g', an('r', '6;9;6', 1.6)) + t(195, 76, '√2', 15, G) + ball(251, 96, 6, 'p') + t(249, 76, 'π', 15, P) + ball(134, 96, 6, 's') + t(134, 76, '−½', 14, S) + dp('M150 96Q172 44 195 96', M, 2, 3);
    },
    logs: function () {
      return eq('log(ab) = log a + log b') + axes(62, 112, 244, 30) + dp(fx(function (x) { return 88 - 24 * Math.log((x - 62) / 26); }, 68, 236, 4), G, 3.5, 4) +
        dp(fx(function (x) { return 112 - 9 * Math.pow(1.02, x - 62); }, 62, 178, 4), S, 2.5, 4) + ball(88, 88, 5, 'p') + t(92, 126, '1', 13) + t(222, 74, 'y = log x', 13, G) + t(206, 44, 'y = aˣ', 13, S);
    },
    sets: function () {
      return eq('A ∪ B ,  A ∩ B', 180) + r(50, 34, 200, 98, F, 12, X) + c(124, 84, 38, 'rgba(255,209,102,.6)', an('cx', '112;126;112', 4), W, 2.5) + c(176, 84, 38, 'rgba(186,230,253,.6)', an('cx', '188;174;188', 4), W, 2.5) +
        t(104, 90, 'A', 17) + t(198, 90, 'B', 17) + t(150, 89, '∩', 17, '#1e1b4b') + t(236, 52, 'U', 14);
    },
    factor: function () {
      var k = ' keyTimes="0;0.3;0.5;0.8;1"';
      var piece = function (x, y, w, h, fill, lab, dx, dy) { return g(r(x, y, w, h, fill, 3, W) + t(x + w / 2, y + h / 2 + 5, lab, 13, '#1e293b') + tr('translate', '0 0;0 0;' + dx + ' ' + dy + ';' + dx + ' ' + dy + ';0 0', 6, k)); };
      return eq('x² + 5x + 6 = (x + 2)(x + 3)', 182) + piece(90, 38, 58, 58, G, 'x²', -12, -2) + piece(150, 38, 30, 58, S, '3x', 14, -2) + piece(90, 98, 58, 20, M, '2x', -12, 10) + piece(150, 98, 30, 20, P, '6', 14, 10);
    },
    lineq: function () {
      return eq('2x + 3 = 11') + p('M150 58L136 126h28z', W, 2.5, F) +
        g(ln(76, 58, 224, 58, W, 4) + p('M76 58L58 90h36zM224 58L206 90h36z', X, 1.5) + r(52, 90, 48, 8, W, 4) + r(200, 90, 48, 8, W, 4) +
          r(56, 74, 16, 16, G, 3) + r(76, 74, 16, 16, G, 3) + t(64, 87, 'x', 13, '#451a03') + t(84, 87, 'x', 13, '#451a03') + ball(216, 82, 8, 's') + ball(234, 82, 8, 's') +
          tr('rotate', '-6 150 58;6 150 58;-6 150 58', 4)) + c(150, 58, 6, G);
    },
    inequal: function () {
      var f = function (x) { return 118 - (x - 150) * (x - 150) / 90; };
      return eq('y ≥ ax² + bx + c ,  x + y < 4', 178) + axes(62, 116, 244, 30) + p('M62 48L232 116H62Z', 'none', 0, M, an('opacity', '0.15;0.5;0.15', 3)) + ln(62, 48, 232, 116, W, 3, '', ' stroke-dasharray="8 5"') +
        dp(fx(function (x) { return 112 - 0.012 * (x - 148) * (x - 148); }, 70, 226, 4), G, 3.5, 4) + ball(104, 100, 6, 's', an('cy', '100;84;100', 3));
    },
    algfrac: function () {
      var strike = function (x, y, begin) { return ln(x - 24, y + 4, x + 24, y - 10, P, 3.5, an('opacity', '0;0;1;1', 4, ' keyTimes="0;' + begin + ';' + (begin + 0.1).toFixed(2) + ';1"')); };
      return eq('cancel the common factor') + t(110, 70, '(x − 3)(x + 2)', 17) + ln(52, 80, 168, 80, W, 3) + t(110, 104, '(x − 3)(x − 1)', 17) + strike(80, 68, 0.25) + strike(80, 102, 0.4) +
        t(188, 86, '=', 22, G) + g(t(232, 70, 'x + 2', 17, M) + ln(204, 80, 260, 80, M, 3) + t(232, 104, 'x − 1', 17, M) + an('opacity', '0;0;1;1', 4, ' keyTimes="0;0.55;0.7;1"'));
    },
    bearing: function () {
      return eq('bearing 060°', 196) + c(110, 82, 46, F, '', W, 2.5) + t(110, 48, 'N', 14, G) + t(110, 124, 'S', 13) + t(148, 87, 'E', 13) + t(72, 87, 'W', 13) +
        g(p('M110 82L104 80L110 46L116 80Z', 'none', 0, P) + tr('rotate', '0 110 82;60 110 82;60 110 82;0 110 82', 5)) + c(110, 82, 5) + dp('M110 82L232 46', M, 2.5, 5) +
        g(p('M-16 0h32l-6 9h-20zM0-2v-22l14 18z', W, 2, G) + along('M164 114q22 6 44 0t44 0', 6)) + p('M160 126q11-7 22 0t22 0t22 0t22 0t22 0', S, 2);
    },
    lines: function () {
      return eq('vertically opposite ∠s equal', 176) + ln(52, 58, 248, 58, W, 3) + ln(52, 112, 248, 112, W, 3) + ln(108, 132, 196, 36, G, 3.5) + p('M144 58a20 20 0 0 1 33-1', 'none', 0) +
        p('M176 58h-20a20 20 0 0 0 33-14z', 'none', 0, M, blink(3)) + p('M127 112h-20a20 20 0 0 0 34-14z', 'none', 0, M, blink(3)) + p('M238 52l8 6-8 6M238 106l8 6-8 6', W, 2.5) + t(198, 84, 'parallel', 13, S);
    },
    polygon: function () {
      var poly = function (cx, cy, n, rad, fill, dur, back) { var pts = [], i; for (i = 0; i < n; i++) pts.push((cx + rad * Math.cos(i * 2 * Math.PI / n - Math.PI / 2)).toFixed(1) + ' ' + (cy + rad * Math.sin(i * 2 * Math.PI / n - Math.PI / 2)).toFixed(1)); return g(p('M' + pts.join('L') + 'Z', W, 3, fill) + spin(cx, cy, dur, back)); };
      return eq('sum = (n − 2) × 180°') + poly(78, 90, 3, 34, G, 10) + poly(150, 86, 5, 34, S, 12, true) + poly(222, 90, 6, 30, M, 14) + t(78, 134, '180°', 12) + t(150, 134, '540°', 12) + t(214, 134, '720°', 12);
    },
    construct: function () {
      return eq('compass + ruler', 180) + r(48, 108, 204, 16, G, 3) + p('M60 108v7M76 108v5M92 108v7M108 108v5M124 108v7M140 108v5M156 108v7M172 108v5M188 108v7M204 108v5M220 108v7M236 108v5', '#451a03', 1.5) +
        ln(96, 100, 196, 100, W, 3) + dp('M196 100A100 100 0 0 0 146 13', M, 2.5, 4) + g(ln(146, 36, 120, 100, W, 4) + ln(146, 36, 172, 98, W, 4) + p('M172 98l4 10-9-6z', G, 2, G) + c(146, 36, 7, G) + tr('rotate', '-9 120 100;12 120 100;-9 120 100', 4)) + ball(96, 100, 4, 's');
    },
    statistics: function () {
      var out = eq('mean · median · mode') + ln(50, 122, 176, 122, W, 2.5);
      [34, 58, 84, 62, 40].forEach(function (h, i) { out += r(58 + i * 23, 122 - h, 21, h, [S, M, G, M, S][i], 2, W, an('height', (h * 0.6) + ';' + h + ';' + (h * 0.6), 3, ' begin="' + (i * 0.2) + 's"') + an('y', (122 - h * 0.6) + ';' + (122 - h) + ';' + (122 - h * 0.6), 3, ' begin="' + (i * 0.2) + 's"')); });
      return out + g(c(224, 82, 32, S) + p('M224 82V50A32 32 0 0 1 255 90Z', W, 1.5, G) + p('M224 82L255 90A32 32 0 0 1 206 108Z', W, 1.5, P) + spin(224, 82, 14));
    },
    chords: function () {
      return eq('⊥ from centre bisects chord', 182) + c(140, 84, 48, F, '', W, 3) + c(140, 84, 4) + ln(99, 109, 181, 109, G, 3.5) + ln(140, 84, 140, 109, M, 2.5) + p('M140 101h8v8', M, 1.5) +
        dp('M99 109A48 48 0 0 0 181 109', P, 5, 3) + ln(99, 109, 140, 84, X, 1.5) + ln(181, 109, 140, 84, X, 1.5) + ball(0, 0, 6, 's', along('M99 109H181', 3)) + t(212, 104, 'chord', 13, G) + t(212, 124, 'arc', 13, P);
    },
    tangent: function () {
      return eq('tangent ⊥ radius', 190) + c(124, 84, 40, F, '', W, 3) + c(124, 84, 4) + g(ln(124, 84, 164, 84, M, 2.5) + ln(164, 30, 164, 138, G, 3.5) + p('M156 84v-8h8', W, 1.5) + ball(164, 84, 6, 's') + tr('rotate', '-35 124 84;35 124 84;-35 124 84', 6)) + t(232, 72, '90°', 18, G);
    },
    circleconstruct: function () {
      return eq('circle through 3 points', 182) + dp('M186 82A46 46 0 1 1 185.9 81', M, 2.5, 5) + ball(100, 57, 6, 'g') + ball(94, 101, 6, 'p') + ball(182, 62, 6, 's') +
        p('M100 57L94 101L182 62Z', X, 1.5, null, '', ' stroke-dasharray="4 4"') + g(ln(140, 34, 140, 82, W, 4) + ln(140, 34, 186, 82, W, 4) + c(140, 34, 6, G) + spin(140, 82, 5), 'opacity="0.85"') + c(140, 82, 5);
    },
    trigapp: function () {
      return eq('tan θ = height ⁄ base', 184) + ln(36, 126, 264, 126, W, 2.5) + p('M196 126V54h30v72zM192 54l19-18 19 18z', W, 2.5, F) + r(205, 66, 12, 12, G, 2) + r(205, 90, 12, 12, G, 2) +
        dp('M60 120L211 36', G, 2.5, 4) + ln(60, 120, 196, 120, X, 1.5, '', ' stroke-dasharray="5 4"') + p('M92 120a32 32 0 0 0-4-16', M, 2.5) + t(104, 114, 'θ', 15, M) + ball(60, 120, 7, 's') + t(252, 60, 'h', 16, P) + arrow(240, 122, 240, 44, P, 2);
    }
  };

  /* ================================================================ PHYSICS ================================================================ */
  var PHYS = {
    measure: function () {
      var out = eq('reading = main + vernier', 182) + r(46, 46, 210, 28, '#e2e8f0', 3, W), i;
      for (i = 0; i <= 40; i++) out += ln(58 + i * 4.6, 46, 58 + i * 4.6, i % 5 ? 55 : 62, '#0f172a', 1.2);
      out += p('M46 46V36h14v38l-8 34h-6z', W, 2, '#cbd5e1');
      var j = p('M88 74V36h-12v38l8 34h4z', W, 2, '#cbd5e1') + r(76, 66, 82, 24, G, 3, W);
      for (i = 0; i <= 10; i++) j += ln(84 + i * 6.5, 66, 84 + i * 6.5, i % 5 ? 74 : 79, '#451a03', 1.2);
      return out + g(j + tr('translate', '0 0;52 0;52 0;0 0', 5)) + ball(66, 100, 13, 's', an('r', '12;13;12', 5));
    },
    kinematics: function () { return eq('s = vt ,  v = s ⁄ t', 176) + t(60, 62, '0 m', 12) + t(150, 62, '50 m', 12) + t(232, 62, '100 m', 12) + p('M60 68v10M150 68v10M232 68v10', W, 2) + ln(60, 73, 232, 73, X, 1.5) + road(120) + car(112, 4, 14, 190); },
    projectile: function () {
      var d = 'M62 118Q150 -6 238 118';
      return eq('v = u + at ,  s = ut + ½at²', 182) + ln(40, 122, 262, 122, W, 3) + p(d, X, 2, null, '', ' stroke-dasharray="5 6"') + g(r(-6, -6, 34, 13, D, 4, W), 'transform="translate(58 116) rotate(-52)"') + c(58, 118, 9, '#1e293b', '', W, 2) +
        g(ball(0, 0, 9, 'g') + arrow(10, 0, 36, 0, M, 2.5) + along(d, 3)) + arrow(200, 56, 200, 88, P, 2.5) + t(212, 76, 'g', 14, P) + p('M86 118a26 26 0 0 0-9-19', W, 2) + t(98, 112, 'θ', 14);
    },
    rotation: function () {
      var d = 'M204 90a70 36 0 1 0-140 0a70 36 0 1 0 140 0';
      var rad = ln(134, 90, 204, 90, W, 2.5, an('x2', '204;134;64;134;204', 5) + an('y2', '90;54;90;126;90', 5));
      return eq('v = rω ,  F = mv² ⁄ r', 176) + p(d, X, 2, F, '', ' stroke-dasharray="6 5"') + rad +
        g(ball(0, 0, 11, 'g') + along(d, 5), still ? 'transform="translate(204 90)"' : '') + c(134, 90, 6) + arrow(204, 90, 204, 52, M, 3) + arrow(204, 90, 168, 90, P, 3) + t(216, 56, 'v', 15, M) + t(180, 108, 'F꜀', 14, P);
    },
    dynamics1: function () {
      var k = ' keyTimes="0;0.7;1"';
      return eq('F = ma') + ln(36, 122, 264, 122, W, 3) + p('M44 128l8-6M72 128l8-6M100 128l8-6M128 128l8-6M156 128l8-6M184 128l8-6M212 128l8-6M240 128l8-6', X, 2) +
        g(r(70, 76, 52, 46, G, 5, W) + t(96, 105, 'm', 18, '#451a03') + arrow(26, 99, 68, 99, W, 5) + arrow(124, 99, 164, 99, M, 4) + tr('translate', '-10 0;82 0;-10 0', 4, k)) + t(58, 82, 'F', 17) + t(232, 90, 'a →', 15, M);
    },
    dynamics2: function () {
      var k = ' keyTimes="0;0.4;0.6;1"';
      return eq('m₁v₁ + m₂v₂ = constant', 176) + ln(36, 112, 264, 112, W, 3) + g(ball(70, 92, 20, 'g') + t(70, 97, 'm₁', 14, '#451a03') + tr('translate', '0 0;60 0;34 0;-6 0', 4, k)) +
        g(ball(196, 96, 16, 's') + t(196, 101, 'm₂', 13, '#0c4a6e') + tr('translate', '0 0;-30 0;10 0;50 0', 4, k)) + g(p('M150 60l4 12 12-4-7 11 11 7-13 2 1 13-8-10-8 10 1-13-13-2 11-7-7-11 12 4z', W, 1.5, P) + an('opacity', '0;0;1;0;0', 4, ' keyTimes="0;0.38;0.45;0.55;1"'));
    },
    workenergy: function () {
      var d = 'M70 66Q104 66 126 108T200 108Q226 70 262 66';
      return eq('W = Fd cos θ ,  K.E = ½mv²', 180) + p(d + 'L262 134H48Z', W, 3, F) + g(r(-13, -17, 26, 12, P, 4, W) + c(-7, -4, 4.5, '#1e293b', '', W, 1.5) + c(7, -4, 4.5, '#1e293b', '', W, 1.5) + along(d, 4, ' rotate="auto" keyPoints="0;0.45;1" keyTimes="0;0.6;1" calcMode="linear"')) +
        r(268, 34, 9, 40, D, 2, W) + r(282, 34, 9, 40, D, 2, W) + r(269, 54, 7, 19, M, 1, null, an('height', '8;38;8', 4) + an('y', '65;35;65', 4)) + r(283, 54, 7, 19, G, 1, null, an('height', '38;8;38', 4) + an('y', '35;65;35', 4));
    },
    fluid: function () {
      var d = 'M36 52H104C130 52 132 70 156 70H264V100H156C132 100 130 118 104 118H36Z', out = eq('A₁v₁ = A₂v₂') + p(d, W, 3, 'rgba(125,211,252,.55)');
      var flow = function (path, dur, begin) { return '<circle r="3.5" fill="#fff"' + (still ? ' cx="80" cy="85"' : '') + '>' + along(path, dur, ' begin="-' + begin + 's" keyPoints="0;0.32;0.5;1" keyTimes="0;0.55;0.68;1" calcMode="linear"') + '</circle>'; };
      [['M40 66H104C132 66 132 78 156 78H260'], ['M40 85H260'], ['M40 104H104C132 104 132 92 156 92H260']].forEach(function (a, i) { [0, 0.8, 1.6, 2.4].forEach(function (b) { out += flow(a[0], 3.2, b + i * 0.2); }); });
      return out + t(70, 136, 'slow', 13, S) + t(220, 118, 'fast', 13, G);
    },
    solidstate: function () {
      var out = eq('stress = E × strain', 178), i, j, xs, bonds = '', atoms = '';
      for (i = 0; i < 5; i++) for (j = 0; j < 3; j++) {
        xs = [70 + i * 28, 70 + i * 37];
        var mv = an('cx', xs[0] + ';' + xs[1] + ';' + xs[0], 3.6), y = 54 + j * 30;
        if (i < 4) bonds += ln(xs[0], y, xs[0] + 28, y, X, 2.5, an('x1', xs[0] + ';' + xs[1] + ';' + xs[0], 3.6) + an('x2', (xs[0] + 28) + ';' + (xs[1] + 37) + ';' + (xs[0] + 28), 3.6));
        if (j < 2) bonds += ln(xs[0], y, xs[0], y + 30, X, 2.5, an('x1', xs[0] + ';' + xs[1] + ';' + xs[0], 3.6) + an('x2', xs[0] + ';' + xs[1] + ';' + xs[0], 3.6));
        atoms += ball(xs[0], y, 9, (i + j) % 2 ? 's' : 'g', mv);
      }
      return out + bonds + atoms + r(44, 40, 10, 88, W, 3) + g(arrow(200, 84, 232, 84, P, 5) + tr('translate', '-8 0;28 0;-8 0', 3.6));
    },
    pressure: function () {
      var coil = function (top) { var d = 'M128 ' + top, i, h = (112 - top) / 8; for (i = 1; i <= 8; i++) d += 'L' + (128 + (i % 2 ? 22 : -22) * (i < 8 ? 1 : 0)) + ' ' + (top + h * i).toFixed(1); return d; };
      return eq('P = F⁄A ,  F = kx', 190) + r(74, 118, 108, 10, W, 3) + p(coil(58), S, 4, null, an('d', coil(58) + ';' + coil(82) + ';' + coil(58), 3)) +
        g(r(100, 36, 56, 22, G, 4, W) + t(128, 52, 'load', 13, '#451a03') + arrow(128, 14, 128, 34, P, 4) + tr('translate', '0 0;0 24;0 0', 3)) + p('M206 58h16M206 82h16M214 58v24', M, 2.5) + t(232, 75, 'x', 16, M);
    },
    heat: function () {
      var mol = '', i;
      [[92, 70], [116, 58], [140, 74], [104, 88], [130, 92], [156, 62]].forEach(function (m, i) { mol += ball(m[0], m[1], 5.5, i % 2 ? 's' : 'g', an('cx', m[0] + ';' + (m[0] + 14) + ';' + (m[0] - 10) + ';' + m[0], 1.1 + i * 0.17) + an('cy', m[1] + ';' + (m[1] - 9) + ';' + (m[1] + 8) + ';' + m[1], 0.9 + i * 0.13)); });
      return eq('ΔQ = ΔU + W') + p('M72 38v66h106V38', W, 3, F) + g(r(75, 36, 100, 10, G, 2, W) + r(121, 24, 8, 12, W) + tr('translate', '0 10;0 -2;0 10', 4)) + mol + flame(100, 134) + flame(128, 134) + flame(156, 134) + thermo(220, 44, 108, 96, 56, 4);
    },
    heattransfer: function () {
      var out = eq('Q = mcΔT') + r(46, 74, 104, 12, 'url(#' + u + 'h)', 6, W) + flame(58, 122) + t(98, 66, 'conduction', 12, G), i;
      for (i = 0; i < 6; i++) out += c(62 + i * 16, 80, 3.5, W, blink(1.8, i * 0.25));
      out += p('M172 66v40q0 14 14 14h26q14 0 14-14V66', W, 2.5, 'rgba(125,211,252,.45)') + dp('M188 112V84q0-12 11-12t11 12v28', P, 2.5, 2.5) + t(199, 58, 'convection', 12, S) + flame(199, 138);
      for (i = 0; i < 3; i++) out += p('M240 ' + (86 + i * 14) + 'q6-6 12 0t12 0t12 0', G, 2.5, null, blink(1.5, i * 0.3));
      return out;
    },
    thermal: function () {
      return eq('Q = mLf') + g(r(58, 66, 50, 50, 'rgba(224,242,254,.85)', 8, W) + p('M68 76l12 10M94 72l-8 14', S, 2) + tr('scale', '1 1;0.72 0.55;1 1', 5), 'style="transform-origin:83px 116px"') +
        '<ellipse cx="83" cy="118" rx="26" ry="6" fill="' + S + '">' + an('rx', '24;46;24', 5) + '</ellipse>' + arrow(130, 94, 168, 94, W) + p('M186 66v40q0 14 14 14h28q14 0 14-14V66', W, 2.5, F) + r(189, 92, 50, 24, S, 9) +
        [0, 1, 2].map(function (i) { return p('M' + (200 + i * 15) + ' 62q-6-8 0-14t0-14', W, 2.5, null, blink(2, i * 0.5)); }).join('') + flame(214, 140) + t(148, 84, 'melt', 12);
    },
    density: function () {
      return eq('ρ = m ⁄ V') + p('M62 46v68q0 10 10 10h90q10 0 10-10V46', W, 3, 'rgba(125,211,252,.5)') + ln(62, 66, 172, 66, W, 2) +
        g(r(78, 52, 30, 26, G, 4, W) + tr('translate', '0 0;0 5;0 0', 2.4)) + g(r(130, 48, 28, 28, '#475569', 4, W) + tr('translate', '0 0;0 46;0 46;0 0', 5)) + t(93, 70, 'wood', 12, '#451a03') + thermo(222, 40, 108, 90, 56, 4);
    },
    waves: function () {
      var clip = '<clipPath id="' + u + 'c"><rect x="52" y="34" width="200" height="98"/></clipPath>';
      return clip + eq('v = fλ') + ln(52, 84, 252, 84, X, 1.5, '', ' stroke-dasharray="4 4"') + g(g(p(fx(function (x) { return 84 - 28 * Math.sin((x - 52) / 80 * 2 * Math.PI); }, 52, 336, 4), G, 4) + tr('translate', '0 0;-80 0', 2)), 'clip-path="url(#' + u + 'c)"') +
        ball(152, 84, 7, 's', an('cy', '84;56;84;112;84', 2)) + p('M72 46v-6h80v6', W, 2) + t(112, 38, 'λ', 15) + arrow(34, 110, 34, 58, P, 2.5);
    },
    sound: function () {
      var out = eq('v = fλ  (sound)') + p('M52 68h20l24-22v76l-24-22H52z', W, 2.5, G), i;
      for (i = 0; i < 4; i++) out += p('M108 58q24 26 0 52', W, 3.5, null, tr('translate', '0 0;110 0', 2, ' begin="-' + (i * 0.5) + 's"') + an('opacity', '1;0', 2, ' begin="-' + (i * 0.5) + 's"'), still ? ' transform="translate(' + i * 26 + ' 0)"' : '');
      return out + p('M250 72c0-22-26-24-28-6c-1 9 8 10 7 20c-1 8 6 16 13 8', W, 3.5) + p('M242 74c-2-8-12-7-12 1', W, 2.5);
    },
    optics: function () {
      var ray = function (d, col) { return p(d, col, 2.8, null, an('stroke-dashoffset', '24;0', 0.8), ' stroke-dasharray="10 2"'); };
      return eq('1⁄f = 1⁄p + 1⁄q') + ln(40, 86, 262, 86, X, 1.5) + p('M150 36q26 50 0 100q-26-50 0-100z', W, 2.5, 'rgba(186,230,253,.55)') + ray('M52 56H150L250 112', G) + ray('M52 56L150 86L236 112', M) + ray('M52 72H150L232 108', P) +
        arrow(52, 86, 52, 54, W, 4) + arrow(214, 86, 214, 108, S, 4) + c(182, 86, 4) + t(182, 78, 'F', 13);
    },
    electrostatic: function () {
      var out = eq('F = k q₁q₂ ⁄ r²'), flow = an('stroke-dashoffset', '24;0', 1.2);
      ['M92 84H208', 'M92 84Q150 20 208 84', 'M92 84Q150 148 208 84', 'M92 84Q70 40 44 44', 'M92 84Q70 128 44 124', 'M208 84Q230 40 256 44', 'M208 84Q230 128 256 124'].forEach(function (d) { out += p(d, X, 2, null, flow, ' stroke-dasharray="7 5"'); });
      return out + ball(92, 84, 20, 'p', an('r', '19;22;19', 2)) + t(92, 91, '+', 24, '#831843') + ball(208, 84, 20, 's', an('r', '19;22;19', 2)) + t(208, 91, '−', 24, '#0c4a6e');
    },
    current: function () {
      var out = eq('I = Q ⁄ t', 120) + r(40, 82, 220, 40, F, 20, W) + p('M250 56a34 34 0 0 0-68 0', W, 3, D) + g(ln(216, 56, 194, 36, G, 3) + tr('rotate', '-10 216 56;80 216 56;40 216 56;80 216 56;-10 216 56', 4)) + c(216, 56, 4) + t(216, 72, 'ammeter', 12) + t(92, 56, 'electrons flow', 13, S), i;
      for (i = 0; i < 6; i++) out += g(ball(0, 0, 9, 's') + t(0, 4, '−', 13, '#0c4a6e') + along('M250 102H50', 3, ' begin="-' + (i * 0.5) + 's"'), still ? 'transform="translate(' + (60 + i * 34) + ' 102)"' : '');
      return out + arrow(116, 134, 184, 134, G, 3) + t(100, 138, 'I', 15, G);
    },
    circuit: function () {
      var loop = 'M64 54H236V118H64Z', out = eq('V = IR') + p(loop, W, 3) + r(58, 72, 12, 28, '#0f766e', 0) + ln(52, 78, 76, 78, W, 4) + ln(58, 94, 70, 94, W, 5) + r(120, 45, 56, 18, '#fde68a', 5, W) + ln(132, 45, 132, 63, '#b45309', 4) + ln(146, 45, 146, 63, '#111827', 4) + ln(160, 45, 160, 63, '#dc2626', 4) +
        c(150, 118, 26, G, an('opacity', '0.1;0.55;0.1', 2)) + c(150, 118, 14, '#fde68a', '', W, 2) + p('M143 122l4-9 4 9 4-9', '#b45309', 2) + c(236, 86, 13, '#1e293b', '', W, 2) + t(236, 91, 'A', 13), i;
      for (i = 0; i < 8; i++) out += c(still ? 90 + i * 16 : 0, still ? 54 : 0, 3.2, M, along(loop, 5, ' begin="-' + (i * 0.625) + 's"'));
      return out;
    },
    electronics: function () {
      var clip = '<clipPath id="' + u + 'c"><rect x="178" y="44" width="72" height="66"/></clipPath>';
      return clip + eq('diode: one way only') + ln(36, 86, 70, 86) + p('M70 66v40l34-20z', W, 2.5, G) + ln(104, 66, 104, 106, W, 4) + ln(104, 86, 150, 86) + c(0, 0, 4.5, M, along('M36 86H150', 1.6)) +
        r(174, 40, 82, 76, '#052e2b', 8, W) + ln(178, 80, 252, 80, X, 1) + g(g(p('M178 80q9-48 18 0h18q9-48 18 0h18q9-48 18 0h18', M, 2.5) + tr('translate', '0 0;-36 0', 1.6)), 'clip-path="url(#' + u + 'c)"') + t(215, 133, 'rectified', 12) + p('M60 122h40M72 128h16', X, 2);
    },
    magnet: function () {
      var out = eq('N → S field lines'), flow = an('stroke-dashoffset', '24;0', 1.2);
      ['M88 70Q150 26 212 70', 'M88 66Q150 -6 212 66', 'M88 98Q150 142 212 98', 'M88 102Q150 172 212 102'].forEach(function (d) { out += p(d, X, 2, null, flow, ' stroke-dasharray="7 5"'); });
      return out + r(88, 66, 62, 36, '#ef4444', 4, W) + r(150, 66, 62, 36, '#3b82f6', 4, W) + t(119, 91, 'N', 20) + t(181, 91, 'S', 20) + g(c(50, 112, 18, D, '', W, 2) + g(p('M50 98l5 14h-10z', 'none', 0, '#ff6b6b') + p('M50 126l5-14h-10z', 'none', 0, W) + tr('rotate', '-50 50 112;50 50 112;-50 50 112', 3)), '');
    },
    electromag: function () {
      var out = eq('F = BIL ,  ε = −ΔΦ⁄Δt', 182), i;
      out += r(102, 66, 116, 36, '#94a3b8', 4, W);
      for (i = 0; i < 8; i++) out += '<ellipse cx="' + (112 + i * 14) + '" cy="84" rx="7" ry="27" fill="none" stroke="' + G + '" stroke-width="3.5"/>';
      out += p('M112 111v17H48M210 111v17h40', W, 2.5) + c(0, 0, 4, M, along('M48 128H112V111', 1.4));
      return out + g(r(36, 72, 22, 24, '#ef4444', 3, W) + r(58, 72, 22, 24, '#3b82f6', 3, W) + t(47, 89, 'N', 13) + t(69, 89, 'S', 13) + tr('translate', '-8 0;18 0;-8 0', 2.4)) + p('M236 70q16 14 0 28M250 62q28 22 0 44', M, 2.5, null, blink(2.4));
    },
    emwaves: function () {
      var clip = '<clipPath id="' + u + 'c"><rect x="52" y="30" width="200" height="106"/></clipPath>', k = 2 * Math.PI / 76;
      return clip + eq('c = fλ = 3 × 10⁸ m s⁻¹', 178) + arrow(50, 86, 260, 86, W, 2) + g(g(p(fx(function (x) { return 86 - 32 * Math.sin((x - 52) * k); }, 52, 332, 4), G, 3.5) + p(fx(function (x) { return 86 + 15 * Math.sin((x - 52) * k); }, 52, 332, 4), S, 3) + tr('translate', '0 0;-76 0', 2)), 'clip-path="url(#' + u + 'c)"') + t(42, 58, 'E', 15, G) + t(42, 118, 'B', 15, S);
    },
    nuclear: function () {
      var nuc = '';
      [[0, 0, 'p'], [11, -6, 's'], [-11, -5, 's'], [-6, 9, 'p'], [8, 10, 's'], [1, -13, 'p'], [16, 5, 'p'], [-16, 6, 's']].forEach(function (n) { nuc += ball(96 + n[0], 84 + n[1], 9, n[2]); });
      return eq('E = Δm c²') + g(nuc + tr('translate', '0 0;2 -1;-2 1;0 0', 0.3)) + g(ball(0, 0, 7, 'p') + ball(9, 4, 7, 's') + ball(8, -6, 7, 'p') + ball(0, 6, 7, 's') + along('M112 76L240 46', 2)) + t(246, 70, 'α', 17, P) +
        ball(0, 0, 4.5, 'm', along('M112 92L250 118', 1.3)) + t(246, 134, 'β', 17, M) + p('M112 84q8-9 16 0t16 0t16 0t16 0t16 0t16 0t16 0t16 0', G, 3, null, an('stroke-dashoffset', '32;0', 0.8), ' stroke-dasharray="24 8"') + t(252, 90, 'γ', 17, G);
    },
    pvectors: function () {
      return eq('a · b = |a||b| cos θ') + axes(72, 116, 240, 30) + arrow(72, 116, 184, 116, S, 4) + g(arrow(72, 116, 158, 56, G, 4) + tr('rotate', '-14 72 116;10 72 116;-14 72 116', 5)) +
        ln(158, 56, 158, 116, X, 1.6, an('x1', '132;166;132', 5) + an('x2', '132;166;132', 5) + an('y1', '40;66;40', 5), ' stroke-dasharray="4 4"') + ln(72, 122, 158, 122, M, 4, an('x2', '132;166;132', 5)) + p('M104 116a32 32 0 0 0-6-19', P, 2.5) + t(114, 106, 'θ', 15, P) + t(196, 112, 'b', 15, S) + t(168, 50, 'a', 15, G);
    },
    science: function () {
      return eq('observe → test → conclude') + p('M84 36h28M90 36v32l-32 48q-6 10 6 10h68q12 0 6-10l-32-48V36', W, 3) + p('M74 96h48l16 24q3 4-3 4H62q-6 0-3-4z', 'none', 0, G) + c(90, 112, 4, W, an('cy', '114;86', 2) + an('opacity', '1;0', 2)) + c(104, 114, 6, W, an('cy', '116;90', 2.6) + an('opacity', '1;0', 2.6)) +
        g(c(204, 76, 28, F, '', W, 4) + ln(224, 96, 248, 122, W, 7) + p('M188 68q6-12 20-10', X, 3) + tr('translate', '0 0;-22 8;4 14;0 0', 6));
    },
    relativity: function () {
      var clk = function (x, label, dur) { return c(x, 86, 30, D, '', W, 3) + ln(x, 86, x, 64, G, 3, spin(x, 86, dur)) + c(x, 86, 4) + t(x, 134, label, 12); };
      return eq('t = t₀ ⁄ √(1 − v²⁄c²)') + clk(86, 'at rest', 3) + clk(214, 'moving fast', 7) + arrow(132, 86, 168, 86, M, 3);
    },
    particle: function () {
      var out = eq('p = uud ,  n = udd'), i;
      [[0, 'G'], [60, 'M'], [120, 'S']].forEach(function (o, i) { var d = 'M72 86a78 26 0 1 0 156 0a78 26 0 1 0-156 0'; out += g(p(d, X, 1.5) + ball(0, 0, 5.5, ['g', 'm', 's'][i], along(d, 2 + i * 0.5)), 'transform="rotate(' + o[0] + ' 150 86)"'); });
      return out + c(150, 86, 26, D, '', W, 2) + [[150, 74, 'u', 'g'], [139, 94, 'u', 'g'], [161, 94, 'd', 's']].map(function (q) { return ball(q[0], q[1], 10, q[3], an('r', '9;11;9', 1.4)) + t(q[0], q[1] + 4, q[2], 12, '#1e293b'); }).join('');
    }
  };

  /* title → scene. First match wins, so the longer names come first. */
  var MATCH = {
    math: [
      [/inverse trig/i, 'invtrig'], [/application of trig/i, 'trigapp'], [/fundamental.*trig|trig.*identit/i, 'identity'], [/bearing/i, 'bearing'], [/trigonometric func/i, 'trigfun'], [/trigonometr/i, 'trigapp'],
      [/complex/i, 'complex'], [/quadratic equation/i, 'quadratic'], [/linear equation/i, 'lineq'], [/inequalit/i, 'inequal'], [/matri|determinant/i, 'matrix'],
      [/vectors? in space/i, 'vector3d'], [/vector/i, 'vector2d'], [/sequence|series|progression/i, 'sequence'], [/division of poly/i, 'polydiv'], [/permutation|combination(?!.*event)/i, 'permcomb'], [/induction|binomial/i, 'binomial'],
      [/differential equation/i, 'diffeq'], [/limit|derivative|differentiat/i, 'limit'], [/integrat/i, 'integral'], [/kinematic|motion/i, 'mathkin'], [/conic/i, 'conic'], [/analytic|coordinate/i, 'analytic'],
      [/pythag/i, 'pythag'], [/sector|arc length/i, 'sector'], [/volume|surface area|solid/i, 'solids'], [/congruen|similar/i, 'similar'], [/transformation/i, 'transform'], [/deviation|dispersion/i, 'stddev'], [/probabilit/i, 'probability'],
      [/real number/i, 'realnum'], [/logarithm/i, 'logs'], [/\bsets?\b/i, 'sets'], [/factori/i, 'factor'], [/algebraic fraction/i, 'algfrac'], [/practical geometry of circle/i, 'circleconstruct'], [/practical geometry|construction/i, 'construct'],
      [/straight line/i, 'lines'], [/polygon/i, 'polygon'], [/statistic/i, 'statistics'], [/chord/i, 'chords'], [/tangent/i, 'tangent'], [/function|graph/i, 'function_']
    ],
    phys: [
      [/measurement|physical quantit/i, 'measure'], [/translatory/i, 'projectile'], [/rotational|circular|gravitation/i, 'rotation'], [/kinematic/i, 'kinematics'], [/\bdynamics\s*-?\s*ii|momentum/i, 'dynamics2'], [/\bdynamics|force/i, 'dynamics1'],
      [/work|energy/i, 'workenergy'], [/fluid/i, 'fluid'], [/pressure|deformation/i, 'pressure'], [/physics of solids/i, 'solidstate'], [/density/i, 'density'], [/transformation/i, 'thermal'], [/heat capacity|transfer/i, 'heattransfer'], [/heat|thermo/i, 'heat'],
      [/electromagnetic wave/i, 'emwaves'], [/electromagnet/i, 'electromag'], [/magnet/i, 'magnet'], [/electrostat/i, 'electrostatic'], [/electronic/i, 'electronics'], [/current electricity/i, 'current'], [/electric|current|circuit/i, 'circuit'], [/sound/i, 'sound'], [/optic|light/i, 'optics'], [/wave|oscillat/i, 'waves'],
      [/nuclear|radio/i, 'nuclear'], [/particle/i, 'particle'], [/relativity/i, 'relativity'], [/vector/i, 'pvectors'], [/nature of science/i, 'science']
    ]
  };
  var SCENES = { math: MATH, phys: PHYS };

  function sceneName(title, key) {
    var list = MATCH[key] || [], i;
    for (i = 0; i < list.length; i++) if (list[i][0].test(title || '')) return list[i][1];
    return '';
  }
  function grad(id, light, dark) { return '<radialGradient id="' + id + '" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="#fff"/><stop offset="0.3" stop-color="' + light + '"/><stop offset="1" stop-color="' + dark + '"/></radialGradient>'; }
  function svg(title, key) {
    var name = sceneName(title, key);
    if (!name) return '';
    u = 'wca' + (++uid) + '-';
    var defs = '<defs>' + grad(u + 'g', '#ffd166', '#d97706') + grad(u + 's', '#bae6fd', '#0284c7') + grad(u + 'p', '#ffc2d4', '#db2777') + grad(u + 'm', '#a7f3d0', '#059669') +
      '<linearGradient id="' + u + 'h" x1="0" x2="1"><stop offset="0" stop-color="#ff5a5f"/><stop offset="0.6" stop-color="#ffd166"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs>';
    return '<svg viewBox="0 0 300 140" class="hub-chscene" data-scene="' + name + '" focusable="false">' + defs + SCENES[key][name]() + '</svg>';
  }

  /* only the cards on screen keep moving */
  var io = window.IntersectionObserver ? new IntersectionObserver(function (list) {
    list.forEach(function (e) { var s = e.target.firstElementChild; if (s && s.pauseAnimations) { if (e.isIntersecting) s.unpauseAnimations(); else s.pauseAnimations(); } });
  }, { rootMargin: '60px' }) : null;
  function watch(node) { if (io && node) io.observe(node); }

  window.WHAChapterArt = { svg: svg, watch: watch, sceneName: sceneName };
})();
