/**
 * ex-fig.js - W.H. Academy
 * Small graphs drawn inside a solution (Exercise Solutions tab). Data only: {k:'circle'|'tri'|'wave'|'pole'|'mast', ...}
 * window.WHAExFig(spec) returns a <figure> element (or null).
 */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, text) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (text != null) n.textContent = text;
    return n;
  }
  function html(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function canvas(w, h, label) { return svg('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'ex-fig__svg', role: 'img', 'aria-label': label || 'Graph' }); }
  function line(s, x1, y1, x2, y2, cls) { s.appendChild(svg('line', { x1: x1, y1: y1, x2: x2, y2: y2, class: cls })); }
  function text(s, x, y, t, cls, anchor) { s.appendChild(svg('text', { x: x, y: y, class: cls || 'f-t', 'text-anchor': anchor || 'middle' }, t)); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function legend(items) {
    var ul = html('ul', 'ex-fig__legend');
    items.forEach(function (it) {
      var li = html('li');
      li.appendChild(html('span', 'ex-fig__key ex-fig__key--' + it.c + (it.dash ? ' is-dash' : ''), it.mark || ''));
      li.appendChild(html('span', '', it.t));
      ul.appendChild(li);
    });
    return ul;
  }

  function circle(spec) {
    var W = 320, c = 160, R = 108, s = canvas(W, W, 'Angles on a circle'), items = [];
    s.appendChild(svg('circle', { cx: c, cy: c, r: R, class: 'f-ring' }));
    line(s, 18, c, W - 18, c, 'f-axis'); line(s, c, 18, c, W - 18, 'f-axis');
    text(s, W - 10, c - 8, 'x'); text(s, c + 12, 18, 'y');
    var used = [];
    spec.a.forEach(function (a, i) {
      var deg = a[0], t = deg * Math.PI / 180, col = i % 4;
      var ex = c + R * Math.cos(t), ey = c - R * Math.sin(t);
      line(s, c, c, ex, ey, 'f-ray f-c' + col);
      s.appendChild(svg('circle', { cx: ex, cy: ey, r: 5, class: 'f-dot f-c' + col }));
      var ar = 24 + i * 13, sweep = deg % 360, d = 'M ' + (c + ar) + ' ' + c + ' A ' + ar + ' ' + ar + ' 0 ' + (Math.abs(sweep) > 180 ? 1 : 0) + ' ' + (sweep > 0 ? 0 : 1) + ' ' +
        (c + ar * Math.cos(t)) + ' ' + (c - ar * Math.sin(t));
      if (Math.abs(sweep) > 0.5) s.appendChild(svg('path', { d: d, class: 'f-arc f-c' + col }));
      var near = used.filter(function (u) { var df = Math.abs(((deg - u) % 360 + 540) % 360 - 180); return df < 14; }).length;
      var lr = R + 20 + near * 20;
      used.push(deg);
      text(s, c + lr * Math.cos(t), c - lr * Math.sin(t) + 6, String(i + 1), 'f-num f-c' + col);
      items.push({ c: col, mark: String(i + 1), t: a[1] + ' = ' + r1(deg) + '°' });
    });
    return [s, legend(items)];
  }

  function oneTri(it) {
    var W = 300, H = 230, s = canvas(W, H, it.t), ax = Math.abs(it.x), ay = Math.abs(it.y);
    var k = Math.min(170 / ax, 140 / ay), bw = ax * k, bh = ay * k;
    var sx = it.x < 0 ? -1 : 1, sy = it.y < 0 ? -1 : 1;
    var ox = W / 2 - sx * bw / 2, oy = H / 2 + sy * bh / 2;
    var px = ox + sx * bw, py = oy - sy * bh;
    line(s, 14, oy, W - 14, oy, 'f-axis'); line(s, ox, 12, ox, H - 12, 'f-axis');
    s.appendChild(svg('path', { d: 'M ' + ox + ' ' + oy + ' L ' + px + ' ' + oy + ' L ' + px + ' ' + py + ' Z', class: 'f-tri' }));
    s.appendChild(svg('path', { d: 'M ' + (px - sx * 12) + ' ' + oy + ' L ' + (px - sx * 12) + ' ' + (oy - sy * 12) + ' L ' + px + ' ' + (oy - sy * 12), class: 'f-arc f-c1' }));
    text(s, (ox + px) / 2, oy + (sy > 0 ? 24 : -10), it.xl);
    text(s, px + sx * 10, (oy + py) / 2 + 6, it.yl, 'f-t', sx > 0 ? 'start' : 'end');
    text(s, (ox + px) / 2 - sx * 14, (oy + py) / 2 - sy * 8 + 4, it.rl);
    var th = Math.atan2(it.y, it.x), ar = 28;
    s.appendChild(svg('path', { d: 'M ' + (ox + ar) + ' ' + oy + ' A ' + ar + ' ' + ar + ' 0 0 ' + (th > 0 ? 0 : 1) + ' ' + (ox + ar * Math.cos(th)) + ' ' + (oy - ar * Math.sin(th)), class: 'f-arc f-c0' }));
    text(s, ox + 46 * Math.cos(th / 2), oy - 46 * Math.sin(th / 2) + 6, it.n, 'f-num f-c0');
    var box = html('div', 'ex-fig__one');
    box.appendChild(html('p', 'ex-fig__t', it.t));
    box.appendChild(s);
    return box;
  }
  function tri(spec) {
    var row = html('div', 'ex-fig__row');
    spec.items.forEach(function (it) { row.appendChild(oneTri(it)); });
    return [row];
  }

  function wave(spec) {
    var W = 340, H = 230, L = 44, Rr = 10, T = 14, B = 32, s = canvas(W, H, 'Graph of the two sides');
    var all = [];
    spec.s.forEach(function (q) { q.y.forEach(function (v) { if (v !== null) all.push(v); }); });
    var lo = Math.min.apply(null, all.concat([0])), hi = Math.max.apply(null, all.concat([0]));
    if (hi - lo < 0.5) { hi += 0.5; lo -= 0.5; }
    var pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
    function X(i, n) { return L + (W - L - Rr) * i / (n - 1); }
    function Y(v) { return T + (H - T - B) * (hi - v) / (hi - lo); }
    for (var g = 0; g <= 4; g++) {
      var gx = L + (W - L - Rr) * g / 4;
      line(s, gx, T, gx, H - B, 'f-grid');
      text(s, gx, H - 8, Math.round(spec.x0 + (spec.x1 - spec.x0) * g / 4) + '°', 'f-tick', g === 4 ? 'end' : 'middle');
    }
    var top = Math.floor((hi - pad) * 10) / 10, bot = Math.ceil((lo + pad) * 10) / 10;
    [top, 0, bot].forEach(function (v, i) {
      if (i !== 1 && Math.abs(Y(v) - Y(0)) < 20) return;
      line(s, L, Y(v), W - Rr, Y(v), v === 0 ? 'f-axis' : 'f-grid');
      text(s, L - 6, Y(v) + 5, String(v), 'f-tick', 'end');
    });
    spec.s.forEach(function (q, k) {
      var d = '', prev = null;
      q.y.forEach(function (v, i) {
        if (v === null) { prev = null; return; }
        var jump = prev !== null && Math.abs(v - prev) > 4;
        d += (prev === null || jump ? ' M ' : ' L ') + r1(X(i, q.y.length)) + ' ' + r1(Y(v));
        prev = v;
      });
      s.appendChild(svg('path', { d: d.trim() || 'M 0 0', class: 'f-wave f-c' + k + (k ? ' is-dash' : '') }));
    });
    var items = spec.s.map(function (q, k) { return { c: k, dash: k > 0, t: q.l + (k ? ' (dashed)' : ' (solid)') }; });
    return [s, legend(items), html('p', 'ex-fig__axis', 'Across: ' + spec.v + ' in degrees')];
  }

  function pole() {
    var s = canvas(320, 260, 'Pole braced by two wires'), gy = 226, bx = 230, ax = 110, m = 26;
    line(s, 30, gy, 300, gy, 'f-axis'); line(s, bx, gy, bx, gy - 7 * m, 'f-pole');
    line(s, ax, gy, bx, gy - 3 * m, 'f-ray f-c0'); line(s, ax, gy, bx, gy - 7 * m, 'f-ray f-c1');
    text(s, ax - 14, gy + 6, 'A', 'f-num'); text(s, bx, gy + 24, 'B', 'f-num');
    text(s, bx + 16, gy - 3 * m + 6, 'D', 'f-num'); text(s, bx + 16, gy - 7 * m + 8, 'C', 'f-num');
    text(s, (ax + bx) / 2, gy + 24, '3 m'); text(s, bx + 10, gy - 1.5 * m + 6, '3 m', 'f-t', 'start'); text(s, bx + 10, gy - 5 * m, '7 m total', 'f-t', 'start');
    text(s, ax + 34, gy - 8, 'α', 'f-num f-c0');
    return [s];
  }
  function mast() {
    var s = canvas(340, 210, 'Mast with two cables'), gy = 160, o = 196, m = 36;
    line(s, 16, gy, 324, gy, 'f-axis'); line(s, o, gy, o, gy - 3 * m, 'f-pole');
    line(s, o - 4 * m, gy, o, gy - 3 * m, 'f-ray f-c0'); line(s, o + 3 * m, gy, o, gy - 3 * m, 'f-ray f-c1');
    text(s, o, gy - 3 * m - 10, 'P', 'f-num'); text(s, o, gy + 24, 'O', 'f-num');
    text(s, o - 4 * m, gy + 24, 'A', 'f-num'); text(s, o + 3 * m, gy + 24, 'B', 'f-num');
    text(s, o - 2 * m, gy + 46, '4 m'); text(s, o + 1.5 * m, gy + 46, '3 m'); text(s, o + 8, gy - 1.3 * m, '3 m', 'f-t', 'start');
    text(s, o - 4 * m + 40, gy - 7, 'α', 'f-num f-c0'); text(s, o + 3 * m - 34, gy - 7, 'β', 'f-num f-c1');
    return [s];
  }

  var DRAW = { circle: circle, tri: tri, wave: wave, pole: pole, mast: mast };
  window.WHAExFig = function (spec) {
    if (!spec || !DRAW[spec.k]) return null;
    var f = html('figure', 'ex-fig ex-fig--' + spec.k);
    f.appendChild(html('div', 'ex-fig__tag', 'Graph'));
    DRAW[spec.k](spec).forEach(function (n) { f.appendChild(n); });
    if (spec.cap) f.appendChild(html('figcaption', 'ex-fig__cap', spec.cap));
    return f;
  };
})();
