/* W.H. Academy - live graphs inside the Exercise Solutions tab. No libraries, no eval (CSP safe).
 * WHAGraph.card(spec) -> DOM node.  WHAGraph.fn('2*sin(3*x)') -> function (shared with tests). */
(function () {
  'use strict';

  /* ---------------------------------------------------------------- tiny expression compiler */
  var FN = {
    sin: Math.sin, cos: Math.cos, tan: Math.tan, sqrt: Math.sqrt, abs: Math.abs,
    cot: function (v) { return Math.cos(v) / Math.sin(v); },
    sec: function (v) { return 1 / Math.cos(v); },
    csc: function (v) { return 1 / Math.sin(v); }
  };
  function compile(src) {
    var s = String(src).replace(/\s+/g, ''), i = 0;
    function peek() { return s.charAt(i); }
    function expr() {
      var a = term();
      while (peek() === '+' || peek() === '-') { var op = s.charAt(i++); a = bin(op, a, term()); }
      return a;
    }
    function term() {
      var a = unary();
      while (peek() === '*' || peek() === '/') { var op = s.charAt(i++); a = bin(op, a, unary()); }
      return a;
    }
    function unary() {
      if (peek() === '-') { i++; var v = unary(); return function (x) { return -v(x); }; }
      var a = atom();
      if (peek() === '^') { i++; var b = unary(); return (function (p, q) { return function (x) { return Math.pow(p(x), q(x)); }; })(a, b); }
      return a;
    }
    function atom() {
      var m = /^(\d+(\.\d+)?)/.exec(s.slice(i));
      if (m) { i += m[0].length; var n = parseFloat(m[0]); return function () { return n; }; }
      if (peek() === '(') { i++; var e = expr(); i++; return e; }
      m = /^[a-z]+/.exec(s.slice(i));
      if (!m) throw new Error('bad expression ' + src);
      i += m[0].length;
      if (m[0] === 'x') return function (x) { return x; };
      if (m[0] === 'pi') return function () { return Math.PI; };
      var f = FN[m[0]]; if (!f) throw new Error('unknown ' + m[0]);
      i++; var arg = expr(); i++;
      return function (x) { return f(arg(x)); };
    }
    function bin(op, a, b) {
      if (op === '+') return function (x) { return a(x) + b(x); };
      if (op === '-') return function (x) { return a(x) - b(x); };
      if (op === '*') return function (x) { return a(x) * b(x); };
      return function (x) { return a(x) / b(x); };
    }
    return expr();
  }

  /* ---------------------------------------------------------------- helpers */
  var PI = Math.PI;
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function num(v, d) {
    if (!isFinite(v) || Math.abs(v) > 1e4) return 'undefined';
    var s = v.toFixed(d == null ? 2 : d);
    if (s.indexOf('.') > -1) s = s.replace(/\.?0+$/, '');
    return (s === '-0' ? '0' : s).replace('-', '−');
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function piLabel(v, den) {
    var k = Math.round(v / PI * den); if (!k) return '0';
    var g = gcd(Math.abs(k), den), a = Math.abs(k) / g, b = den / g;
    return (k < 0 ? '−' : '') + (a === 1 ? '' : a) + 'π' + (b === 1 ? '' : '/' + b);
  }
  function xText(spec, x) {
    if (spec.u !== 'pi') return num(x, spec.kind === 'ac' ? 4 : 2);
    var k = x / PI * 36;
    return Math.abs(k - Math.round(k)) < 1e-3 ? piLabel(x, 36) : num(x / PI, 2) + 'π';
  }
  function niceStep(span, max) {
    var raw = span / max, p = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10)), m = raw / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
  }
  function xTicks(spec, width) {
    var lo = spec.x[0], hi = spec.x[1], max = Math.max(3, Math.floor(width / 52)), out = [], v;
    if (spec.ticks) return spec.ticks;
    if (spec.u === 'pi') {
      var dens = [[12, 1], [6, 1], [4, 1], [3, 1], [2, 1], [1, 1], [1, 2], [1, 4], [1, 8]], st = 4 * PI, den = 1;
      for (var i = 0; i < dens.length; i++) {
        var s = PI * dens[i][1] / dens[i][0];
        if ((hi - lo) / s <= max) { st = s; den = dens[i][0]; break; }
      }
      for (v = Math.ceil(lo / st - 1e-6) * st; v <= hi + 1e-6; v += st) out.push([v, piLabel(v, den)]);
    } else {
      var t = niceStep(hi - lo, max);
      for (v = Math.ceil(lo / t - 1e-6) * t; v <= hi + 1e-6; v += t) out.push([v, num(v, 2)]);
    }
    return out;
  }
  function colours(node) {
    var cs = getComputedStyle(node);
    function c(n, d) { return (cs.getPropertyValue(n) || '').trim() || d; }
    return {
      ink: c('--exg-ink', '#111827'), grid: c('--exg-grid', '#e5e7eb'), axis: c('--exg-axis', '#374151'), bg: c('--exg-bg', '#ffffff'),
      a: c('--exg-a', '#4f46e5'), b: c('--exg-b', '#db2777'), pt: c('--exg-pt', '#ea580c'), ok: c('--exg-ok', '#059669'),
      bad: c('--exg-bad', '#dc2626'), band: c('--exg-band', 'rgba(79,70,229,.10)'), per: c('--exg-per', 'rgba(5,150,105,.12)')
    };
  }
  function dot(g, x, y, r, fill, ring) { g.beginPath(); g.arc(x, y, r, 0, 2 * PI); g.fillStyle = fill; g.fill(); if (ring) { g.lineWidth = 2; g.strokeStyle = ring; g.stroke(); } }
  function line(g, x1, y1, x2, y2, col, w, dash) { g.save(); g.setLineDash(dash || []); g.strokeStyle = col; g.lineWidth = w || 1; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
  function label(g, text, x, y, col, bg, align, W) {
    var w = g.measureText(text).width, lx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    if (W) lx = Math.max(2, Math.min(W - w - 4, lx));
    g.fillStyle = bg; g.fillRect(lx - 3, y - 10, w + 6, 20);
    g.fillStyle = col; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(text, lx, y);
  }

  /* ---------------------------------------------------------------- the y(x) plot, drawn inside box {x,y,w,h} */
  function plot(g, C, spec, fns, box, xp, shown, font, marker) {
    var lo = spec.x[0], hi = spec.x[1], y0 = spec.y[0], y1 = spec.y[1];
    var L = box.x + 38, R = box.x + box.w - 10, T = box.y + 10, B = box.y + box.h - 28;
    function X(x) { return L + (x - lo) / (hi - lo) * (R - L); }
    function Y(y) { return B - (y - y0) / (y1 - y0) * (B - T); }
    g.font = font;
    if (spec.band) { g.fillStyle = C.band; g.fillRect(L, Y(spec.band[1]), R - L, Y(spec.band[0]) - Y(spec.band[1])); }
    if (spec.per && !spec.kind) {
      var a = lo <= 0 && 0 + spec.per <= hi ? 0 : lo, b = Math.min(hi, a + spec.per);
      g.fillStyle = C.per; g.fillRect(X(a), T, X(b) - X(a), B - T);
      line(g, X(a), T + 14, X(b), T + 14, C.ok, 2);
      label(g, 'one period', (X(a) + X(b)) / 2, T + 14, C.ok, C.bg, 'center', R + 8);
    }
    var yt = niceStep(y1 - y0, Math.max(4, Math.floor((B - T) / 40))), v;
    for (v = Math.ceil(y0 / yt - 1e-6) * yt; v <= y1 + 1e-6; v += yt) {
      line(g, L, Y(v), R, Y(v), C.grid, 1);
      g.fillStyle = C.ink; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(num(v, 2), L - 5, Y(v));
    }
    xTicks(spec, R - L).forEach(function (t) {
      line(g, X(t[0]), T, X(t[0]), B, C.grid, 1);
      g.fillStyle = C.ink; g.textAlign = 'center'; g.textBaseline = 'top';
      var w = g.measureText(t[1]).width / 2;
      g.fillText(t[1], Math.max(w + 1, Math.min(box.x + box.w - w - 1, X(t[0]))), B + 7);
    });
    if (y0 <= 0 && y1 >= 0) line(g, L, Y(0), R, Y(0), C.axis, 1.6);
    if (lo <= 0 && hi >= 0) line(g, X(0), T, X(0), B, C.axis, 1.6);
    (spec.v || []).forEach(function (x) { if (x >= lo - 1e-6 && x <= hi + 1e-6) line(g, X(x), T, X(x), B, C.bad, 1.4, [5, 4]); });

    var end = lo + (hi - lo) * shown;
    g.save(); g.beginPath(); g.rect(L - 1, T - 1, R - L + 2, B - T + 2); g.clip();
    fns.forEach(function (f, k) {
      var n = Math.ceil((R - L) * 3), pen = false, prev = 0, i, x, y;
      g.strokeStyle = k ? C.b : C.a; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath();
      var cuts = spec.v || [];
      for (i = 0; i <= n; i++) {
        x = lo + (hi - lo) * i / n;
        if (x > end + 1e-9) break;
        y = f(x);
        var crossed = cuts.some(function (c) { return c > x - (hi - lo) / n && c <= x; });
        if (!isFinite(y) || Math.abs(y) > 1e6) { pen = false; continue; }
        if (pen && (crossed || (Math.abs(y - prev) > (y1 - y0) * 0.9 && y * prev < 0))) pen = false;
        var py = Math.max(T - 40, Math.min(B + 40, Y(y)));
        if (pen) g.lineTo(X(x), py); else g.moveTo(X(x), py);
        pen = true; prev = y;
      }
      g.stroke();
    });
    g.restore();
    (spec.h || []).forEach(function (h) {
      line(g, L, Y(h[0]), R, Y(h[0]), C.ok, 1.8, [7, 4]);
      label(g, h[1], R - 2, Y(h[0]) + (Y(h[0]) - 14 < T ? 11 : -11), C.ok, C.bg, 'right');
    });
    [spec.pts, spec.pts2].forEach(function (pts, k) {
      (pts || []).forEach(function (p) {
        if (p[0] <= end + 1e-6 && p[1] >= y0 && p[1] <= y1) dot(g, X(p[0]), Y(p[1]), 3.6, k ? C.b : C.pt, C.bg);
      });
    });
    (spec.marks || []).forEach(function (m, k) {
      if (m[0] > end + 1e-6) return;
      dot(g, X(m[0]), Y(m[1]), 6.5, C.ok, C.bg);
      label(g, m[2], X(m[0]) + 8, Y(m[1]) + (k % 2 ? 18 : -18), C.ok, C.bg, 'left', R);
    });
    if (xp != null) {
      var xs = spec.sym ? [xp, -xp] : [xp];
      xs.forEach(function (x, j) {
        if (x < lo - 1e-9 || x > hi + 1e-9) return;
        fns.forEach(function (f, k) {
          var y = f(x);
          line(g, X(x), T, X(x), B, C.axis, 1, [2, 3]);
          if (!isFinite(y) || y < y0 || y > y1) return;
          line(g, X(lo <= 0 && hi >= 0 ? 0 : lo), Y(y), X(x), Y(y), j ? C.b : (k ? C.b : C.pt), 1.4, [4, 3]);
          dot(g, X(x), Y(y), 7, j ? C.b : (k ? C.b : C.pt), C.bg);
        });
        if (spec.sym) label(g, j ? '−x' : 'x', X(x), B - 12, C.ink, C.bg, 'center', R);
      });
    }
    if (marker) marker(X, Y, T, B);
    return { X: X, L: L, R: R, T: T, B: B };
  }

  /* ---------------------------------------------------------------- scenes beside the graph */
  function sceneWheel(g, C, spec, box, t, font) {
    var r = Math.min(box.w / 2 - 44, box.h / 2 - 34), cx = box.x + box.w / 2, cy = box.y + 14 + r;
    var phi = 2 * PI * (t - (spec.t0 || 0)) / spec.T + (spec.sine ? PI / 2 : 0);
    var h = spec.C - spec.R * Math.cos(phi), k = r / spec.R, ground = cy + spec.C * k, i;
    ground = Math.min(ground, box.y + box.h - 16);
    line(g, box.x + 6, ground, box.x + box.w - 6, ground, C.axis, 3);
    line(g, cx, cy, cx - r * 0.55, ground, C.axis, 3); line(g, cx, cy, cx + r * 0.55, ground, C.axis, 3);
    g.strokeStyle = C.a; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, r, 0, 2 * PI); g.stroke();
    var turn = 2 * PI * t / spec.T;
    for (i = 0; i < 8; i++) { var q = turn + i * PI / 4; line(g, cx, cy, cx - r * Math.sin(q), cy + r * Math.cos(q), C.grid, 2); }
    var px = cx - r * Math.sin(phi), py = cy + r * Math.cos(phi);
    line(g, px, py, px, ground, C.pt, 2, [4, 3]);
    dot(g, px, py, 10, C.pt, C.bg);
    g.font = font;
    label(g, 'h = ' + num(h, 1) + ' ' + spec.unit, px + (px > cx ? -12 : 12), Math.min(ground - 14, (py + ground) / 2), C.pt, C.bg, px > cx ? 'right' : 'left', box.x + box.w);
  }
  function scenePendulum(g, C, spec, box, t, font) {
    var cx = box.x + box.w / 2, top = box.y + 14, len = Math.min(box.h - 90, box.w * 0.75), max = 0.55;
    var h = spec.C + spec.A * Math.cos(2 * PI * t / spec.T);
    var th = max * Math.sqrt(Math.max(0, (h - (spec.C - spec.A)) / (2 * spec.A)));
    var bx = cx - len * Math.sin(th), by = top + len * Math.cos(th);
    line(g, cx - 40, top, cx + 40, top, C.axis, 5);
    g.strokeStyle = C.grid; g.lineWidth = 2; g.setLineDash([4, 4]); g.beginPath(); g.arc(cx, top, len, PI / 2 - max, PI / 2 + max); g.stroke(); g.setLineDash([]);
    line(g, cx, top, cx, top + len, C.grid, 2, [4, 4]);
    line(g, cx, top, bx, by, C.a, 3);
    dot(g, bx, by, 16, C.pt, C.bg);
    var base = box.y + box.h - 30;
    line(g, box.x + 10, base, box.x + box.w - 10, base, C.axis, 3);
    g.font = font;
    label(g, 'base', box.x + 14, base + 14, C.ink, C.bg, 'left');
    line(g, bx, by + 16, bx, base, C.pt, 2, [4, 3]);
    label(g, 'h = ' + num(h, 1) + ' ' + spec.unit, bx + 10, (by + 16 + base) / 2, C.pt, C.bg, 'left', box.x + box.w);
  }
  function scenePole(g, C, spec, box, t, font) {
    var cx = box.x + box.w / 2, base = box.y + box.h - 30, top = box.y + 34, sway = Math.min(box.w / 2 - 40, 90);
    var y = spec.A * Math.sin(2 * PI * t / spec.T), dx = y / spec.A * sway;
    line(g, box.x + 10, base, box.x + box.w - 10, base, C.axis, 3);
    line(g, cx, top - 10, cx, base, C.grid, 2, [5, 5]);
    g.strokeStyle = C.a; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, base); g.quadraticCurveTo(cx, (base + top) / 2, cx + dx, top); g.stroke(); g.lineCap = 'butt';
    g.fillStyle = C.pt; g.beginPath(); g.moveTo(cx + dx, top); g.lineTo(cx + dx + 30, top + 9); g.lineTo(cx + dx, top + 18); g.fill();
    g.font = font;
    label(g, '−8', cx - sway, base + 15, C.ink, C.bg, 'center'); label(g, 'rest', cx, base + 15, C.ink, C.bg, 'center'); label(g, '+8', cx + sway, base + 15, C.ink, C.bg, 'center');
    line(g, cx - sway, top - 6, cx - sway, base, C.grid, 1); line(g, cx + sway, top - 6, cx + sway, base, C.grid, 1);
    label(g, 'y = ' + num(y, 1) + ' ' + spec.unit, cx, top - 20, C.pt, C.bg, 'center', box.x + box.w);
  }
  function sceneAC(g, C, spec, box, v, font) {
    var y = box.y + 22, mid = box.x + box.w / 2, len = Math.min(box.w / 2 - 20, 150) * Math.min(1, Math.abs(v) / 180);
    g.font = font;
    var dir = Math.abs(v) < 4 ? 0 : v > 0 ? 1 : -1, col = dir < 0 ? C.b : C.a;
    line(g, mid - 160 > box.x ? mid - 160 : box.x + 8, y, mid + 160 < box.x + box.w ? mid + 160 : box.x + box.w - 8, y, C.grid, 10);
    if (dir) {
      line(g, mid - dir * len / 2, y, mid + dir * len / 2, y, col, 6);
      g.fillStyle = col; g.beginPath(); g.moveTo(mid + dir * (len / 2 + 12), y); g.lineTo(mid + dir * len / 2, y - 10); g.lineTo(mid + dir * len / 2, y + 10); g.fill();
    }
    label(g, dir > 0 ? 'current flows forward →' : dir < 0 ? '← current flows backward' : 'zero: current turns round', mid, y + 24, dir ? col : C.ink, C.bg, 'center');
  }

  /* ---------------------------------------------------------------- the card */
  var SCENE = { wheel: sceneWheel, pendulum: scenePendulum, pole: scenePole };
  function card(spec) {
    var kind = spec.kind, two, fns, names;
    if (kind === 'wheel') {
      var wf = function (t) { return spec.C - spec.R * Math.cos(2 * PI * (t - (spec.t0 || 0)) / spec.T + (spec.sine ? PI / 2 : 0)); };
      spec = Object.assign({ x: [0, spec.T], y: [0, spec.C + spec.R + 3], u: 'n' }, spec); fns = [wf]; names = ['height (' + spec.unit + ')'];
    } else if (kind === 'pendulum') {
      var pf = function (t) { return spec.C + spec.A * Math.cos(2 * PI * t / spec.T); };
      spec = Object.assign({ x: [0, 2 * spec.T], y: [0, spec.C + spec.A + 3], u: 'n' }, spec); fns = [pf]; names = ['height (' + spec.unit + ')'];
    } else if (kind === 'pole') {
      var qf = function (t) { return spec.A * Math.sin(2 * PI * t / spec.T); };
      spec = Object.assign({ x: [0, 2 * spec.T], y: [-10, 10], u: 'n' }, spec); fns = [qf]; names = ['distance from rest (' + spec.unit + ')'];
    } else {
      fns = spec.f.map(function (f) { return compile(f.e); }); names = spec.f.map(function (f) { return f.l; });
    }
    two = fns.length > 1;
    var lo = spec.x[0], hi = spec.x[1], speed = kind === 'wheel' ? 14 : kind === 'pole' ? 10 : kind === 'pendulum' ? 8 : 6; /* seconds to sweep */
    var xp = spec.mark != null ? spec.mark : spec.marks && !spec.sym ? spec.marks[0][0] : lo + (hi - lo) * (spec.sym ? 0.68 : 0.62);
    var shown = 1, playing = false, last = 0, W = 0;

    var root = el('figure', 'exg');
    var head = el('figcaption', 'exg__head');
    head.appendChild(el('span', 'exg__title', kind && kind !== 'ac' ? 'Live model' : 'Live graph'));
    names.forEach(function (n, i) { var k = el('span', 'exg__key exg__key--' + (i ? 'b' : 'a'), n); head.appendChild(k); });
    var cv = el('canvas', 'exg__cv'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Graph of ' + names.join(' and ') + (spec.note ? '. ' + spec.note : ''));
    var read = el('div', 'exg__read'); read.setAttribute('aria-live', 'off');
    var bar = el('div', 'exg__bar');
    var play = el('button', 'exg__btn', '▶ Play'); play.type = 'button';
    var range = el('input', 'exg__range'); range.type = 'range'; range.min = '0'; range.max = '1000'; range.setAttribute('aria-label', kind ? 'Move time' : 'Move the point along x');
    bar.appendChild(play); bar.appendChild(range);
    root.appendChild(head); root.appendChild(cv); root.appendChild(read); root.appendChild(bar);
    if (spec.note) root.appendChild(el('p', 'exg__note', spec.note));

    function readout() {
      var v = kind ? 't = ' + num(xp, kind === 'pole' ? 3 : 1) + ' ' + spec.tunit : spec.kind === 'ac' ? '' : 'x = ' + xText(spec, xp);
      if (kind === 'ac') v = 't = ' + num(xp, 4) + ' s';
      fns.forEach(function (f, i) { v += '   ·   ' + (kind && kind !== 'ac' ? (kind === 'pole' ? 'y' : 'h') : two ? (names[i] === 'y = x' ? 'line' : names[i].replace(/^y = /, '')) : kind === 'ac' ? 'V' : 'y') + ' = ' + num(f(xp)); });
      if (spec.sym) v += '   ·   at −x: y = ' + num(fns[0](-xp));
      read.textContent = v;
    }
    function draw() {
      var w = Math.round(cv.clientWidth); if (!w) return;
      W = w;
      var wide = w >= 620, scene = SCENE[kind], gh = w >= 620 ? 340 : 270;
      var sh = scene ? (wide ? 0 : 250) : kind === 'ac' ? 64 : 0, h = (scene && wide ? 340 : gh) + sh;
      var dpr = Math.min(2.5, window.devicePixelRatio || 1);
      if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.height = h + 'px'; }
      var g = cv.getContext('2d'), C = colours(root), font = '600 ' + (w >= 620 ? 15 : 13) + 'px system-ui, -apple-system, Segoe UI, sans-serif';
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h); g.fillStyle = C.bg; g.fillRect(0, 0, w, h);
      var box = { x: 0, y: 0, w: w, h: gh };
      if (scene) {
        if (wide) { var sw = Math.round(w * 0.42); scene(g, C, spec, { x: 0, y: 0, w: sw, h: h }, xp, font); box = { x: sw, y: 0, w: w - sw, h: h }; }
        else { scene(g, C, spec, { x: 0, y: 0, w: w, h: sh }, xp, font); box = { x: 0, y: sh, w: w, h: gh }; }
      } else if (kind === 'ac') { sceneAC(g, C, spec, { x: 0, y: 0, w: w, h: sh }, fns[0](xp), font); box = { x: 0, y: sh, w: w, h: gh }; }
      plot(g, C, spec, fns, box, xp, shown, font, spec.mark != null ? function (X, Y, T, B) {
        line(g, X(spec.mark), T, X(spec.mark), B, C.ok, 1.6, [6, 4]);
        label(g, 't = ' + spec.mark + ': ' + num(fns[0](spec.mark), 2), X(spec.mark) + 6, T + 10, C.ok, C.bg, 'left', box.x + box.w);
      } : null);
      readout();
    }
    function sync() { range.value = String(Math.round((xp - lo) / (hi - lo) * 1000)); }
    function stop() { playing = false; play.textContent = '▶ Play'; }
    function tick(now) {
      if (!playing) return;
      if (!root.isConnected || !cv.clientWidth) { stop(); shown = 1; return; }
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      xp = Math.min(hi, xp + (hi - lo) * dt / speed);
      shown = kind ? 1 : Math.max(shown, (xp - lo) / (hi - lo));
      sync(); draw();
      if (xp >= hi) { if (kind) xp = lo; else { stop(); shown = 1; return; } }
      requestAnimationFrame(tick);
    }
    play.addEventListener('click', function () {
      if (playing) { stop(); shown = 1; draw(); return; }
      if (!kind || xp >= hi - 1e-9) { xp = lo; if (!kind) shown = 0; }
      playing = true; play.textContent = '❚❚ Pause'; last = performance.now();
      requestAnimationFrame(tick);
    });
    function moveTo(x) { stop(); shown = 1; xp = Math.max(lo, Math.min(hi, x)); sync(); draw(); }
    range.addEventListener('input', function () {
      var x = lo + (hi - lo) * range.value / 1000;
      if (spec.u === 'pi') { var s = PI / 36; if (Math.abs(x - Math.round(x / s) * s) < (hi - lo) / 400) x = Math.round(x / s) * s; }
      stop(); shown = 1; xp = x; draw();
    });
    var dragging = false;
    function point(e) {
      var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      var L = 38, R = r.width - 10;
      if (SCENE[kind]) { if (W >= 620) L = Math.round(W * 0.42) + 38; else if (y < 250) return; }
      moveTo(lo + (x - L) / (R - L) * (hi - lo));
    }
    cv.addEventListener('pointerdown', function (e) { dragging = true; point(e); });
    cv.addEventListener('pointermove', function (e) { if (dragging) point(e); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { cv.addEventListener(n, function () { dragging = false; }); });

    sync();
    if (window.ResizeObserver) new ResizeObserver(function () { requestAnimationFrame(draw); }).observe(cv);
    else setTimeout(draw, 300);
    cards.push({ node: root, draw: draw });
    return root;
  }
  var cards = [];
  if (window.MutationObserver) new MutationObserver(function () {
    cards = cards.filter(function (c) { return c.node.isConnected; });
    cards.forEach(function (c) { c.draw(); });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  window.WHAGraph = { card: card, fn: compile };
})();
