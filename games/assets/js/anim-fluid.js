/**
 * anim-fluid.js — W.H. Academy · Animation Lab (fluid mechanics add-on)
 * ----------------------------------------------------------------------------
 * Loaded after anim-shapes.js and anim-scenes.js. It ADDS shape types and real-world
 * 3-D scenes; it does not change any existing one.
 *
 * Shapes:
 *   ode       a small deterministic simulation (path mode) or a running one (live mode)
 *   button    a tap target inside the drawing that sets / plays parameters
 *   beads     tracer particles along a channel (spacing follows speed)
 *   windflow  smoke lines past an object (potential flow ahead, illustrative wake behind)
 *   thump     a soft beat sound (only after the student switches sound on)
 * ----------------------------------------------------------------------------
 */
(function (root) {
  'use strict';

  var A = root.WHA_Anim, X = root.WHA_AnimExpr;
  if (!A || !X) { if (root.console) root.console.warn('[anim] anim-fluid.js needs the animation engine'); return; }
  var SHAPES = A.SHAPES, H = A.helpers, svg = H.svg, f2 = H.f2, clamp = H.clamp;
  function ok2(s) { return isFinite(s[0]) && isFinite(s[1]); }
  function frameDt(eng) { return H.reducedMotion() ? 0 : Math.min(0.05, (eng._dt || 16) / 1000) * (eng.ui.speed || 1); }

  // ===================================================================== ode
  /**
   * { type:'ode', state:[[name, init]], aux:[[name, expr]], rate:[[name, expr]], limit:[[name, lo, hi, zeroName]],
   *   h:0.002, time:'t', tmax:'60', stop:'y >= 100', keys:['m'], out:{n:expr}, end:{n:expr}, peak:{n:expr}, low:{n:expr},
   *   live:{clock:'u', scale:'1'}, traces:[{x, y, role, width, dash, all}] }
   * Rates are applied one after the other (so "v" then "y" gives v += a·dt, y += v·dt). Inside any of these
   * expressions the state names, the aux names and s (= simulated seconds) can be used.
   * path mode: the state is a pure function of the parameters and of `time` — scrubbing and reloading give the same numbers.
   */
  function hookEnv(eng) {
    if (eng._odeList) return;
    eng._odeList = [];
    var base = eng.buildEnv;
    eng.buildEnv = function (vals) {
      var env = base.call(this, vals);
      if (this._odeBusy || !this._odeList.length) return env;
      this._odeBusy = true;
      try {
        for (var i = 0; i < this._odeList.length; i++) { this._odeList[i].solve(env, vals || this.values); env = base.call(this, vals); }
      } finally { this._odeBusy = false; }
      return env;
    };
  }

  SHAPES.ode = function (def, eng, node, where) {
    eng.simVars = eng.simVars || {};
    hookEnv(eng);
    eng.locals.s = 1;
    function pairs(list, tag) {
      return (list || []).map(function (p) { eng.locals[p[0]] = 1; return { n: p[0], src: p[1] }; });
    }
    var state = pairs(def.state), aux = pairs(def.aux);
    state.forEach(function (p) { p.fn = eng.cx(p.src, where + '.state.' + p.n); });
    aux.forEach(function (p) { p.fn = eng.cx(p.src, where + '.aux.' + p.n); });
    var rate = (def.rate || []).map(function (p) { return { n: p[0], fn: eng.cx(p[1], where + '.rate.' + p[0]) }; });
    var limit = (def.limit || []).map(function (p) { return { n: p[0], lo: eng.cx(p[1], where + '.limit', -1e30), hi: eng.cx(p[2], where + '.limit', 1e30), z: p[3] || null }; });
    var stop = def.stop !== undefined ? eng.cx(def.stop, where + '.stop') : null;
    function outs(obj, tag) {
      return Object.keys(obj || {}).map(function (n) {
        eng.locals[n] = 1; if (eng.simVars[n] === undefined) eng.simVars[n] = 0;
        return { n: n, fn: eng.cx(obj[n], where + '.' + tag + '.' + n) };
      });
    }
    var out = outs(def.out, 'out'), endO = outs(def.end, 'end'), peakO = outs(def.peak, 'peak'), lowO = outs(def.low, 'low');
    var h = def.h || 0.005, live = def.live || null;
    var timeF = !live ? eng.cx(def.time, where + '.time', 0) : null;
    var tmaxF = eng.cx(def.tmax, where + '.tmax', 30);
    var scaleF = live ? eng.cx(live.scale, where + '.live.scale', 1) : null;
    var keys = def.keys || null;
    var traces = (def.traces || []).map(function (tr, i) {
      var el = svg('path', {}, node.g);
      el.style.fill = 'none'; el.style.stroke = eng.roleCss(tr.role || def.role, where + '.traces');
      el.style.strokeWidth = 'calc(var(--anim-sw, 1) * ' + (tr.width || 3) + 'px)';
      el.setAttribute('stroke-linejoin', 'round'); el.setAttribute('stroke-linecap', 'round');
      if (tr.dash) el.style.strokeDasharray = tr.dash === true ? '7 7' : tr.dash;
      return { el: el, all: !!tr.all, def: tr, x: eng.cx(tr.x, where + '.traces[' + i + '].x'), y: eng.cx(tr.y, where + '.traces[' + i + '].y'),
        vis: tr.visible !== undefined ? eng.cx(tr.visible, where + '.traces.visible') : null };
    });

    var sig = null, samples = [], ds = 0, nPer = 1, tStop = null, endState = null, query = 0;
    var cur = null, curS = 0, lastU = null, carry = 0;

    function frame(env) { var E = Object.create(env); return E; }
    function initState(env) {
      var E = frame(env), st = {};
      E.s = 0;
      for (var i = 0; i < state.length; i++) { st[state[i].n] = state[i].fn(E); E[state[i].n] = st[state[i].n]; }
      return st;
    }
    function load(E, st, s) { for (var k in st) E[k] = st[k]; E.s = s; for (var i = 0; i < aux.length; i++) E[aux[i].n] = aux[i].fn(E); }
    function step(E, st, s) {
      load(E, st, s);
      for (var i = 0; i < rate.length; i++) { var r = rate[i]; st[r.n] += r.fn(E) * h; E[r.n] = st[r.n]; }
      for (var j = 0; j < limit.length; j++) {
        var L = limit[j], lo = L.lo(E), hi = L.hi(E);
        if (st[L.n] < lo) { st[L.n] = lo; if (L.z) st[L.z] = 0; }
        else if (st[L.n] > hi) { st[L.n] = hi; if (L.z) st[L.z] = 0; }
        E[L.n] = st[L.n];
      }
      if (stop) { E.s = s + h; return stop(E) > 0.5; }
      return false;
    }
    function copy(st) { var o = {}; for (var k in st) o[k] = st[k]; return o; }
    function evalOn(env, st, s, fn) { var E = frame(env); load(E, st, s); return fn(E); }

    function solvePath(env, vals) {
      var s = '';
      var ks = keys || Object.keys(vals);
      for (var i = 0; i < ks.length; i++) s += vals[ks[i]] + ';';
      var tmax = clamp(tmaxF(env), h, 2000);
      s += tmax;
      if (s !== sig) {
        sig = s; samples = []; tStop = null;
        var nSteps = Math.ceil(tmax / h);
        nPer = Math.max(1, Math.ceil(nSteps / 600)); ds = nPer * h;
        var st = initState(env), E = frame(env), done = false, peaks = peakO.map(function () { return -Infinity; }), lows = lowO.map(function () { return Infinity; });
        function track(t) {
          load(E, st, t);
          for (var p = 0; p < peakO.length; p++) { var v = peakO[p].fn(E); if (v > peaks[p]) peaks[p] = v; }
          for (var q = 0; q < lowO.length; q++) { var w = lowO[q].fn(E); if (w < lows[q]) lows[q] = w; }
        }
        samples.push(copy(st)); track(0);
        var kmax = nSteps;
        for (var n = 1; n <= kmax; n++) {
          if (!done) {
            done = step(E, st, (n - 1) * h);
            if (done) tStop = n * h;
            if (peakO.length || lowO.length) track(n * h);
          }
          if (n % nPer === 0) samples.push(copy(st));
          if (done) break;
        }
        endState = copy(st);
        var tEnd = tStop === null ? nSteps * h : tStop;
        for (var e = 0; e < endO.length; e++) eng.simVars[endO[e].n] = evalOn(env, endState, tEnd, endO[e].fn);
        for (var a = 0; a < peakO.length; a++) eng.simVars[peakO[a].n] = peaks[a];
        for (var b = 0; b < lowO.length; b++) eng.simVars[lowO[b].n] = lows[b];
      } else if (endState) {
        var tE = tStop === null ? Math.ceil(clamp(tmaxF(env), h, 2000) / h) * h : tStop;
        for (var e2 = 0; e2 < endO.length; e2++) eng.simVars[endO[e2].n] = evalOn(env, endState, tE, endO[e2].fn);
      }
      if (def.id) { (eng.odePaths || (eng.odePaths = {}))[def.id] = { samples: samples, ds: ds, end: copy(endState), tEnd: tStop === null ? Math.ceil(tmax / h) * h : tStop }; }
      var tq = Math.max(0, timeF(env));
      var limitT = tStop === null ? Math.ceil(clamp(tmaxF(env), h, 2000) / h) * h : tStop;
      var sq = Math.min(tq, limitT);
      var st2, s2;
      if (tStop !== null && tq >= tStop - 1e-9) { st2 = copy(endState); s2 = tStop; }
      else {
        var idx = Math.min(samples.length - 1, Math.floor(sq / ds + 1e-9));
        st2 = copy(samples[idx]); s2 = idx * ds;
        var left = Math.round((sq - s2) / h), E2 = frame(env);
        for (var m = 0; m < left; m++) { step(E2, st2, s2); s2 += h; }
      }
      cur = st2; curS = s2; query = sq;
      for (var o = 0; o < out.length; o++) eng.simVars[out[o].n] = evalOn(env, cur, curS, out[o].fn);
    }

    function solveLive(env, vals) {
      var u = Number(vals[live.clock]), s = '';
      var ks = keys || [];
      for (var i = 0; i < ks.length; i++) s += vals[ks[i]] + ';';
      if (s !== sig || cur === null) { sig = s; cur = initState(env); curS = 0; carry = 0; lastU = u; }
      var d = u - lastU;
      if (d < 0) { var pd = eng.paramDefs[live.clock]; d += pd.max - pd.min; }
      lastU = u;
      if (d > 0) {
        d = Math.min(d, 5) * scaleF(env) + carry;
        var n = Math.floor(d / h); carry = d - n * h;
        var E = frame(env);
        for (var k = 0; k < n; k++) { step(E, cur, curS); curS += h; }
      }
      for (var o = 0; o < out.length; o++) eng.simVars[out[o].n] = evalOn(env, cur, curS, out[o].fn);
    }

    eng._odeList.push({ solve: function (env, vals) { if (live) solveLive(env, vals); else solvePath(env, vals); } });

    return {
      update: function (c) {
        if (!traces.length) return;
        var env = c.env;
        for (var i = 0; i < traces.length; i++) {
          var tr = traces[i];
          if (tr.vis && !(tr.vis(env) > 0.5)) { tr.el.style.display = 'none'; continue; }
          tr.el.style.display = '';
          var d = '', pen = false, E = Object.create(env);
          var n = tr.all ? samples.length : Math.min(samples.length, Math.floor(query / ds + 1e-9) + 1);
          for (var k = 0; k <= n; k++) {
            var st, s;
            if (k < n) { st = samples[k]; s = k * ds; }
            else if (!tr.all && cur) { st = cur; s = curS; }
            else if (tr.all && endState) { st = endState; s = tStop === null ? (samples.length - 1) * ds : tStop; }
            else break;
            if (tStop !== null && s > tStop) { st = endState; s = tStop; }
            load(E, st, s);
            var px = tr.x(E), py = tr.y(E);
            if (!isFinite(px + py)) { pen = false; continue; }
            var p = c.map(px, py); d += (pen ? 'L' : 'M') + f2(p[0]) + ' ' + f2(p[1]); pen = true;
          }
          tr.el.setAttribute('d', d || 'M0 0');
        }
      }
    };
  };

  // ================================================================== button
  /**
   * { type:'button', at:[x,y], w:3, h:0.9, text:'Open now', role:'ans', active:'expr',
   *   press:[{set:'p', to:'expr'}, {add:'p', by:'expr'}, {play:'t'}, {pause:'t'}, {toggle:'t'}] }
   */
  SHAPES.button = function (def, eng, node, where) {
    var at = eng.P(def.at, where + '.at'), wF = eng.cx(def.w, where + '.w', 3), hF = eng.cx(def.h, where + '.h', 0.9);
    var acts = (def.press || []).map(function (p, i) {
      return { p: p, fn: p.to !== undefined ? eng.cx(p.to, where + '.press[' + i + '].to') : (p.by !== undefined ? eng.cx(p.by, where + '.press[' + i + '].by') : null) };
    });
    acts.forEach(function (a) {
      ['set', 'add', 'play', 'pause', 'toggle'].forEach(function (k) { if (a.p[k] && !eng.paramDefs[a.p[k]]) eng.issue('error', where, 'button: unknown param "' + a.p[k] + '"'); });
    });
    var activeF = def.active !== undefined ? eng.cx(def.active, where + '.active') : null;
    var text = String(def.text || 'Go');
    eng.lintTemplate(text, where + '.text');
    var col = eng.roleCss(def.role || 'ink', where);
    var g = svg('g', { 'class': 'anim-fl-btn', tabindex: '0', role: 'button' }, node.g);
    g.style.pointerEvents = 'auto'; g.style.cursor = 'pointer';
    var rect = svg('rect', {}, g), tx = svg('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g);
    rect.style.strokeWidth = '2px'; rect.style.stroke = col;
    tx.style.fontWeight = '800'; tx.style.fontFamily = 'var(--font-body)'; tx.style.userSelect = 'none';
    function fire() {
      // finish a half-played lesson step first, so it cannot overwrite the student's choice a moment later
      if (eng.stepRunning && eng.next) eng.next();
      eng.pause();
      var env = eng.buildEnv(eng.values);
      var plays = [];
      acts.forEach(function (a) {
        var p = a.p;
        if (p.set) eng.setParam(p.set, a.fn(env), 'user');
        else if (p.add) eng.setParam(p.add, eng.values[p.add] + a.fn(env), 'user');
        else if (p.play) plays.push(p.play);
        else if (p.pause) eng.stopClock(p.pause);
        else if (p.toggle) { if (eng.paramDefs[p.toggle].type === 'clock') eng.toggleClock(p.toggle); else eng.setParam(p.toggle, eng.values[p.toggle] ? 0 : 1, 'user'); }
      });
      plays.forEach(function (id) { eng.startClock(id, true); });
      eng.invalidate();
    }
    g.addEventListener('click', function (e) { if (eng.pickChallenge) return; e.stopPropagation(); fire(); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fire(); } });
    g.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    var lastT = null, lastOn = null;
    return {
      update: function (c) {
        var p = at(c.env), s = c.map(p[0], p[1]);
        if (!ok2(s)) return false;
        var k = c.view.k * c.sc, W = Math.max(40, wF(c.env) * k), Hh = clamp(hF(c.env) * k, 24, 48);
        var fs = clamp(Hh * 0.46, 10.5, 15);
        var str = eng.text(text);
        if (str !== lastT) { lastT = str; tx.textContent = str; g.setAttribute('aria-label', str); }
        var need = str.length * fs * 0.58 + 14; if (need > W) W = need;
        rect.setAttribute('x', f2(s[0] - W / 2)); rect.setAttribute('y', f2(s[1] - Hh / 2)); rect.setAttribute('width', f2(W)); rect.setAttribute('height', f2(Hh)); rect.setAttribute('rx', f2(Hh / 2.6));
        tx.setAttribute('x', f2(s[0])); tx.setAttribute('y', f2(s[1])); tx.style.fontSize = fs.toFixed(1) + 'px';
        var on = activeF ? activeF(c.env) > 0.5 : false;
        if (on !== lastOn) { lastOn = on; rect.style.fill = on ? col : 'var(--surface, #fff)'; tx.style.fill = on ? '#fff' : col; }
      }
    };
  };

  // =================================================================== beads
  /**
   * { type:'beads', axis:'x'|'y', from:'0', to:'10', lanes:3, per:14, off:'expr(s,k,f)', speed:'expr(s,k,f)',
   *   r:3.5, role, role2, slug:'expr' (>0.5 colours equal-time groups), bend:{x,y,r} }
   * s = coordinate along the flow, k = lane number 0..lanes-1, f = lane position -1..1.  Beads in a lane are equally
   * spaced IN TIME, so they are far apart where the flow is fast and crowded where it is slow.
   */
  SHAPES.beads = function (def, eng, node, where) {
    var axisY = def.axis === 'y';
    eng.locals.s = 1; eng.locals.k = 1; eng.locals.f = 1;
    var from = eng.cx(def.from, where + '.from', 0), to = eng.cx(def.to, where + '.to', 10);
    var lanes = def.lanes || 1, per = def.per || 14, rpx = def.r || 3.5;
    var offF = eng.cx(def.off, where + '.off', 0), spF = eng.cx(def.speed, where + '.speed', 1);
    var slugF = def.slug !== undefined ? eng.cx(def.slug, where + '.slug') : null;
    var rateF = def.run !== undefined ? eng.cx(def.run, where + '.run') : null;
    var bend = def.bend ? { x: eng.cx(def.bend.x, where + '.bend.x'), y: eng.cx(def.bend.y, where + '.bend.y'), r: eng.cx(def.bend.r, where + '.bend.r') } : null;
    var col = eng.roleCss(def.role, where), col2 = def.slug !== undefined ? eng.roleCss(def.role2 || 'ans', where) : col;
    var dots = [], i, k;
    for (k = 0; k < lanes; k++) for (i = 0; i < per; i++) { var e = svg('circle', { r: rpx }, node.g); dots.push({ e: e, k: k, i: i, c: '' }); }
    var clock = 0, NS = 60;
    return {
      update: function (c) {
        var env = c.env, a = from(env), b = to(env);
        if (!(b > a)) return false;
        var run = rateF ? rateF(env) : 1;
        var dt = frameDt(eng) * (run > 0 ? run : 0);
        clock += dt;
        var E = Object.create(env), slug = slugF ? slugF(env) > 0.5 : false;
        var bx = 0, by = 0, br = 0; if (bend) { bx = bend.x(env); by = bend.y(env); br = bend.r(env); }
        var moving = false;
        for (var L = 0; L < lanes; L++) {
          E.k = L; E.f = lanes > 1 ? -1 + 2 * L / (lanes - 1) : 0;
          var T = [0], ds = (b - a) / NS;
          for (var n = 0; n < NS; n++) { E.s = a + (n + 0.5) * ds; var v = spF(E); T.push(T[n] + ds / Math.max(0.02, isFinite(v) ? v : 0.02)); }
          var tot = T[NS];
          if (run > 0) moving = true;
          var shift = (L * 0.37) % 1;
          for (var j = 0; j < per; j++) {
            var d = dots[L * per + j];
            var phase = ((j + shift) / per + clock / tot) % 1, tt = phase * tot, lo = 0, hi = NS;
            while (hi - lo > 1) { var m = (lo + hi) >> 1; if (T[m] <= tt) lo = m; else hi = m; }
            var s = a + (lo + (tt - T[lo]) / Math.max(1e-9, T[hi] - T[lo])) * ds;
            E.s = s;
            var o = offF(E), x = axisY ? o : s, y = axisY ? s : o;
            if (br > 0) {
              var dx = x - bx, dy = y - by, rr = Math.hypot(dx, dy), R = br * 1.9;
              if (rr < R) {
                var push = (R - rr) / R;
                if (axisY) x += (dx >= 0 ? 1 : -1) * push * br * 1.15; else y += (dy >= 0 ? 1 : -1) * push * br * 1.15;
              }
            }
            var p = c.map(x, y);
            if (!ok2(p)) { d.e.style.display = 'none'; continue; }
            d.e.style.display = ''; d.e.setAttribute('cx', f2(p[0])); d.e.setAttribute('cy', f2(p[1]));
            /* a "slug": groups of neighbouring beads (equal times) are coloured differently */
            var cc = slug && (Math.floor(j / Math.max(1, per / 4)) % 2) ? col2 : col;
            if (cc !== d.c) { d.c = cc; d.e.style.fill = cc; }
          }
        }
        if (moving && !H.reducedMotion()) eng._simLive = true;
      }
    };
  };

  // ================================================================ windflow
  /**
   * { type:'windflow', x0, x1, y0 (centre), half, cx, a (body radius), wake (half width of the wake),
   *   mode:'expr' (0 smooth all round · 1 steady bubble · 2 turbulent), pace:'expr' (screen speed), lines:12, role }
   * Ahead of and beside the body: potential flow round a cylinder. Behind it: an ILLUSTRATIVE wake.
   */
  SHAPES.windflow = function (def, eng, node, where) {
    function cx(n, d) { return eng.cx(def[n], where + '.' + n, d); }
    var x0 = cx('x0', 0), x1 = cx('x1', 12), yc = cx('y0', 6), half = cx('half', 3), bx = cx('cx', 5), aF = cx('a', 0.8), wkF = cx('wake', 0.6), modeF = cx('mode', 0), paceF = cx('pace', 2), onF = cx('on', 1);
    var N = def.lines || 12, col = eng.roleCss(def.role, where), wcol = eng.roleCss(def.role2 || 'ans', where);
    var paths = [], dots = [], i, j, ND = 7, swirl = [];
    for (i = 0; i < N; i++) {
      var p = svg('path', {}, node.g); p.style.fill = 'none'; p.style.stroke = col; p.style.strokeWidth = 'calc(var(--anim-sw, 1) * 1.8px)'; p.style.opacity = '0.65'; paths.push(p);
      for (j = 0; j < ND; j++) { var d = svg('circle', { r: 2.8 }, node.g); d.style.fill = col; dots.push(d); }
    }
    var bub = [0, 1].map(function () { var p = svg('path', {}, node.g); p.style.fill = 'none'; p.style.stroke = wcol; p.style.strokeWidth = '2px'; return p; });
    for (i = 0; i < 12; i++) { var q = svg('circle', { r: 3 }, node.g); q.style.fill = wcol; swirl.push(q); }
    var t = 0, M = 90;
    return {
      update: function (c) {
        var env = c.env, X0 = x0(env), X1 = x1(env), Y = yc(env), hh = half(env), BX = bx(env), a = aF(env), W = wkF(env), mode = Math.round(modeF(env));
        var on = onF(env) > 0.5, dt = frameDt(eng), pace = paceF(env);
        t += dt;
        var wakeLen = Math.max(0.5, X1 - BX - a);
        for (var L = 0; L < N; L++) {
          var f = -1 + 2 * (L + 0.5) / N, off = f * hh, pts = [], x = X0, y = off;
          var inWake = mode > 0 && Math.abs(off) < W * 1.15;
          var stepx = (X1 - X0) / M;
          for (var n = 0; n <= M; n++) {
            var xx = X0 + n * stepx, dx = xx - BX;
            if (n > 0) {
              var sub = 4;
              for (var s = 0; s < sub; s++) {
                var ex = X0 + (n - 1 + s / sub) * stepx - BX, r2 = ex * ex + y * y, a2 = a * a;
                if (r2 < a2 * 1.02) { var rr = Math.sqrt(r2) || 1e-3; y = (y >= 0 ? 1 : -1) * Math.sqrt(Math.max(0, a2 * 1.04 - ex * ex)); r2 = a2 * 1.04; }
                var ux = 1 - a2 * (ex * ex - y * y) / (r2 * r2), uy = -2 * a2 * ex * y / (r2 * r2);
                y += clamp(uy / Math.max(0.25, ux), -3, 3) * stepx / sub;
              }
              if (dx * dx + y * y < a * a) y = (y >= 0 ? 1 : -1) * Math.sqrt(Math.max(0, a * a - dx * dx) + 0.01);
            }
            var yy = y;
            if (mode > 0 && dx > 0) {
              /* behind the body the smoke cannot close up again: keep it outside the wake */
              var k = clamp(dx / (a * 1.2 + 0.1), 0, 1);
              var sign = off >= 0 ? 1 : -1;
              var edge = W * (mode === 1 ? clamp(1 - (dx - a) / (a * 3.2), 0.25, 1) : 1 + 0.12 * dx);
              var keep = sign * (edge + Math.abs(off) * 0.55);
              if (Math.abs(off) < edge * 1.2) yy = y * (1 - k) + keep * k;
              if (mode === 2 && Math.abs(off) < W * 1.5) {
                var amp = W * 0.55 * clamp((dx - a * 0.4) / (a * 2), 0, 1) * (1 - Math.abs(off) / (W * 1.7));
                yy += amp * (Math.sin(dx * 3.1 - t * 7 + L * 2.3) + 0.6 * Math.sin(dx * 5.7 - t * 11.3 + L * 4.1));
              }
            }
            pts.push([xx, Y + yy]);
          }
          var dstr = '';
          for (var m = 0; m < pts.length; m++) { var sp = c.map(pts[m][0], pts[m][1]); dstr += (m ? 'L' : 'M') + f2(sp[0]) + ' ' + f2(sp[1]); }
          paths[L].setAttribute('d', dstr); paths[L].style.display = on ? '' : 'none';
          for (var q2 = 0; q2 < ND; q2++) {
            var dd = dots[L * ND + q2], ph = ((q2 + (L * 0.31) % 1) / ND + t * pace / (X1 - X0)) % 1, fi = ph * M, ia = Math.floor(fi), ib = Math.min(M, ia + 1), fr = fi - ia;
            var pp = c.map(pts[ia][0] + (pts[ib][0] - pts[ia][0]) * fr, pts[ia][1] + (pts[ib][1] - pts[ia][1]) * fr);
            dd.setAttribute('cx', f2(pp[0])); dd.setAttribute('cy', f2(pp[1])); dd.style.display = on ? '' : 'none';
          }
        }
        /* trapped eddies (steady) or shed eddies (turbulent) */
        var showB = mode === 1 && on;
        for (var b = 0; b < 2; b++) {
          bub[b].style.display = showB ? '' : 'none';
          if (!showB) continue;
          var sg = b ? -1 : 1, ex0 = BX + a * 1.75, ey0 = Y + sg * W * 0.38, rx = a * 0.75, ry = W * 0.3, s2 = '';
          for (var g = 0; g <= 28; g++) { var an = g / 28 * 6.2832; var pq = c.map(ex0 + rx * Math.cos(an), ey0 + ry * Math.sin(an)); s2 += (g ? 'L' : 'M') + f2(pq[0]) + ' ' + f2(pq[1]); }
          bub[b].setAttribute('d', s2);
        }
        for (var w = 0; w < swirl.length; w++) {
          var sw = swirl[w];
          if (!on || mode === 0 || W < 0.05) { sw.style.display = 'none'; continue; }
          sw.style.display = '';
          var px, py;
          if (mode === 1) {
            var top = w % 2 === 0, an2 = (w / 12) * 6.2832 + (top ? -1 : 1) * t * Math.min(4, pace * 1.6);
            px = BX + a * 1.75 + a * 0.75 * Math.cos(an2); py = Y + (top ? 1 : -1) * W * 0.38 + W * 0.3 * Math.sin(an2);
          } else {
            var ph3 = (w / 12 + t * pace * 0.55 / wakeLen) % 1, side = w % 2 ? 1 : -1;
            var R = W * (0.15 + 0.35 * ph3), an3 = t * 9 * side + w * 1.7;
            px = BX + a * 0.9 + ph3 * wakeLen + R * Math.cos(an3); py = Y + side * W * 0.45 * (0.4 + ph3) + R * Math.sin(an3);
            if (px > X1) px = X1;
          }
          var ps = c.map(px, py); sw.setAttribute('cx', f2(ps[0])); sw.setAttribute('cy', f2(ps[1]));
        }
        if (!H.reducedMotion() && on) eng._simLive = true;
      }
    };
  };

  // =================================================================== thump
  /** { type:'thump', on:'snd', beat:'expr (beat number)', when:'expr (>0.5: this beat is audible)' } */
  var actx = null;
  SHAPES.thump = function (def, eng, node, where) {
    var onF = eng.cx(def.on, where + '.on', 0), beatF = eng.cx(def.beat, where + '.beat', 0), whenF = eng.cx(def.when, where + '.when', 0);
    var last = null;
    function play() {
      try {
        var C = root.AudioContext || root.webkitAudioContext; if (!C) return;
        actx = actx || new C();
        if (actx.state === 'suspended') actx.resume();
        var o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
        o.type = 'sine'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.12);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.18);
      } catch (e) { /* sound is optional */ }
    }
    return {
      update: function (c) {
        var b = beatF(c.env);
        if (last !== null && b === last + 1 && onF(c.env) > 0.5 && whenF(c.env) > 0.5) play();
        last = b;
      }
    };
  };
})(typeof window !== 'undefined' ? window : this);

/**
 * Fluid Mechanics real-world 3D models for the Animation Lab (Class 11 Physics, unit 6).
 * Pure CSS-3D. Registers its builders with anim-scenes.js. All numbers come from the
 * lesson's own engine (eng.buildEnv), so the model and the flat drawing always agree.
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

  // ================================================================ M1 immersion tank
  scene('fl-immersion', function () {
    return {
      view: [-14, -26], scale: fit(1.55, 1.98, 0.9, 0.9), shift: function (W, H, n, a) { return [0, 0.76 * a.S]; },
      sliders: [{ id: 'h1', label: 'Top face depth', min: -0.1, max: 0.5, step: 0.01, show: function (v) { return v.toFixed(2) + ' m'; } }],
      buttons: [
        { label: 'Side forces', run: function (a) { var on = a.P('sf', 0) > 0.5; if (!on) { a.set('sf', 1); a.set('hp', 1); } else if (a.P('hp', 0) < 4) a.set('hp', a.P('hp', 0) + 1); else { a.set('sf', 0); a.set('hp', 0); } }, on: function (e) { return e.sf > 0.5; } },
        { label: 'Liquid', run: function (a) { var v = a.P('liq', 1000); a.set('liq', v === 1000 ? 900 : (v === 900 ? 13600 : 1000)); }, text: function (e) { return 'Liquid: ' + (e.liq < 950 ? 'oil' : (e.liq > 5000 ? 'mercury' : 'water')); } }
      ],
      trips: [function (e) { return 'F₁ = ' + f1(e.F1) + ' N   F₂ = ' + f1(e.F2) + ' N'; }, function (e) { return 'Upthrust F₂ − F₁ = ' + f1(e.Fb) + ' N   Balance ' + f1(e.bal) + ' N'; }],
      build: function (a) {
        var G = a.G;
        a.box(a.base, '#8d6e53', '#a68466').set(-0.62, 0.78, -0.07, -0.02, -0.34, 0.34);
        G.water = a.box(a.base, WATERT, WATER);
        G.water.set(-0.3, 0.3, 0, 0.9, -0.2, 0.2);
        var T = a.box(a.base, 'transparent', GLASS, GLASSB); T.set(-0.3, 0.3, 0, 1.02, -0.2, 0.2); T.faces[0].style.display = 'none';
        a.line(a.base, '#475569', 6).set([0.3, 0.9, 0], [0.4, 0.9, 0]); a.line(a.base, '#475569', 6).set([0.4, 0.9, 0], [0.5, 0.82, 0]);
        // stand and balance
        a.line(a.base, '#334155', 7).set([-0.52, -0.02, -0.24], [-0.52, 1.72, -0.24]); a.line(a.base, '#334155', 7).set([-0.52, 1.72, -0.24], [0, 1.72, 0]);
        a.box(a.base, '#e2e8f0', '#cbd5e1', '1px solid #475569').set(-0.11, 0.11, 1.46, 1.66, -0.05, 0.05);
        a.line(a.base, '#334155', 4).set([0, 1.66, 0], [0, 1.72, 0]);
        G.str = a.line(a.base, '#1f2937', 3);
        G.cyl = a.cylY(a.base, 18, 'rgba(120,134,156,.96)', '#cbd5e1', '1.5px solid #475569');
        // beaker
        G.bw = a.cylY(a.base, 16, 'rgba(14,165,233,.45)', 'rgba(14,165,233,.6)');
        G.bk = a.cylY(a.base, 16, 'rgba(148,163,184,.14)'); G.bk.set(0.58, 0, 0.36, 0, 0.1);
        G.bkr = a.cylY(a.base, 16, 'rgba(51,65,85,.75)'); G.bkr.set(0.58, 0.355, 0.365, 0, 0.101);
        G.a1 = a.arrow(a.base, a.col('prs', '#7c3aed'), 6); G.a2 = a.arrow(a.base, a.col('up', '#16a34a'), 6);
        G.aw = a.arrow(a.base, a.col('down', '#dc2626'), 6); G.ab = a.arrow(a.base, a.col('ans', '#d97706'), 8);
        G.side = []; for (var k = 0; k < 4; k++) for (var d = 0; d < 4; d++) G.side.push({ k: k, d: d, a: a.arrow(a.base, '#475569', 3), h: a.arrow(a.base, a.col('warm', '#ea580c'), 6) });
        G.t1 = a.tag('', '#6d28d9', 'l'); G.t2 = a.tag('', '#15803d', 'l'); G.tw = a.tag('', '#b91c1c', 'l'); G.tb = a.tag('', '#b45309', 'r'); G.tbal = a.tag('', '#334155', 'r'); G.tbk = a.tag('', '#0369a1', 'd');
      },
      update: function (a, e) {
        var G = a.G, r = Math.sqrt(e.A / PI), yt = 0.9 - e.he, yb = yt - e.h, ym = (yt + yb) / 2, heavy = e.liq > 5000;
        var side = heavy ? 'rgba(100,116,139,.35)' : (e.liq < 950 ? 'rgba(234,179,8,.22)' : WATER), top = heavy ? 'rgba(100,116,139,.6)' : (e.liq < 950 ? 'rgba(234,179,8,.45)' : WATERT);
        G.water.faces.forEach(function (f, i) { f.style.background = i === 0 ? top : side; });
        G.cyl.set(0, yb, yt, 0, r);
        if (e.flt) G.str.set([0, 1.46, 0], [0.05, yt, 0]); else G.str.set([0, 1.46, 0], [0, yt, 0]);
        var k = 0.0052;
        G.a1.set([-r * 0.4, yt + Math.min(0.32, e.F1 * k), 0], [-r * 0.4, yt, 0]);
        G.a2.set([r * 0.4, yb - Math.min(0.32, e.F2 * k, Math.max(0.06, yb)), 0], [r * 0.4, yb, 0]);
        G.aw.set([-r - 0.09, ym, 0], [-r - 0.09, ym - Math.min(0.4, e.W * 0.004), 0]);
        G.ab.set([r + 0.09, ym, 0], [r + 0.09, ym + Math.min(0.4, e.Fb * 0.0052), 0]);
        var fr = [0.14, 0.38, 0.62, 0.86], dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]], hp = Math.round(e.hp);
        G.side.forEach(function (s) {
          var y = yt - fr[s.k] * e.h, on = e.sf > 0.5 && y < 0.895, len = clamp((0.9 - y) * 0.2, 0, 0.17), dv = dirs[s.d];
          var tip = [dv[0] * r, y, dv[1] * r], from = [dv[0] * (r + len), y, dv[1] * (r + len)], hi = hp === s.k + 1;
          if (on && !hi) s.a.set(from, tip); else s.a.style.display = 'none';
          if (on && hi) s.h.set(from, tip); else s.h.style.display = 'none';
        });
        var vd = e.A * e.sub, bh = Math.min(0.34, vd / (PI * 0.1 * 0.1));
        if (e.bk > 0.5 && bh > 0.004) { G.bw.style.display = ''; G.bw.set(0.58, 0.003, bh, 0, 0.096); } else G.bw.style.display = 'none';
        G.bk.style.display = G.bkr.style.display = e.bk > 0.5 ? '' : 'none';
        G.t1.text('F₁ ' + f1(e.F1) + ' N').at([-r * 0.4, yt + Math.min(0.32, e.F1 * k) * 0.8, 0]).show(e.F1 > 0.5);
        G.t2.text('F₂ ' + f1(e.F2) + ' N').at([r * 0.4, yb - Math.min(0.2, e.F2 * k * 0.7, Math.max(0.05, yb)), 0]);
        G.tw.text('W ' + f1(e.W) + ' N').at([-r - 0.09, ym - 0.12, 0]);
        G.tb.text('Upthrust ' + f1(e.Fb) + ' N').at([r + 0.1, ym + Math.min(0.4, e.Fb * 0.0052) * 0.7, 0]);
        G.tbal.text('Balance ' + f1(e.bal) + ' N' + (e.flt ? ' (floating)' : '')).at([0.12, 1.56, 0]);
        G.tbk.text('Displaced ' + f2n(vd * 1000) + ' L').at([0.58, -0.02, 0.12]).show(e.bk > 0.5);
      }
    };
  });

  // ================================================================ M2 ship
  scene('fl-ship', function () {
    return {
      sky: true, view: [-11, 70], front: [-4, 90], side: [-8, 0], top: [-88, 0],
      scale: function (W, H, n) { return Math.min(W / (n ? 45 : 52), H / 24); }, shift: function (W, H, n, a) { return [0, 2.2 * a.S]; },
      sliders: [{ id: 'm', label: 'Mass', min: 400, max: 2000, step: 50, show: function (v) { return v + ' t'; } },
        { id: 'KG', label: 'Height of G', min: 1, max: 8, step: 0.25, show: function (v) { return v.toFixed(2) + ' m'; } }],
      buttons: [{ label: 'Give it a push', cls: 'anim-sc-b--go', run: function (a) { if (a.P('th0', 0) < 1) a.eng.setParam('th0', 8, 'user'); play(a, 't'); } },
        { label: 'Pause / Go', run: function (a) { toggle(a, 't'); } }],
      trips: [function (e) { return 'Draught ' + f2n(e.d) + ' m   GM ' + (+e.GM).toFixed(2) + ' m'; }, function (e) { return e.capz ? 'CAPSIZED' : 'Roll ' + f1(e.th) + '°  ' + (e.st ? 'righting couple' : 'overturning couple') + ' ' + f2n(Math.abs(e.mom)) + ' MN m'; }],
      build: function (a) {
        var G = a.G;
        G.hull = a.group(a.base); G.inner = a.group(G.hull);
        var H = G.inner;
        function f(bg, p, u, v, w, h) { return a.face(H, bg, '1.5px solid rgba(15,23,42,.6)').put(p, u, v, w, h); }
        f('#7f1d1d', [-25, 0, -5], [1, 0, 0], [0, 0, 1], 50, 10);
        [-5, 5].forEach(function (z) { f('rgba(185,28,28,.62)', [-25, 1.5, z], [1, 0, 0], [0, -1, 0], 50, 1.5); f('rgba(71,85,105,.5)', [-25, 5, z], [1, 0, 0], [0, -1, 0], 50, 3.5); });
        [-25, 25].forEach(function (x) { f('rgba(148,163,184,.24)', [x, 5, -5], [0, 0, 1], [0, -1, 0], 10, 5); });
        f('rgba(203,213,225,.6)', [-25, 5, -5], [1, 0, 0], [0, 0, 1], 50, 10);
        G.cont = [];
        var cols = ['#ea580c', '#2563eb', '#16a34a', '#d97706', '#7c3aed'];
        for (var k = 0; k < 5; k++) { var layer = a.group(H); [[-16, -7], [-4, 5], [8, 17]].forEach(function (xx, i) { a.box(layer, cols[(k + i) % 5], cols[(k + i) % 5], '1px solid rgba(15,23,42,.7)').set(xx[0], xx[1], 5 + k * 1.05, 6 + k * 1.05, -3.4, 3.4); }); G.cont.push(layer); }
        a.line(H, '#334155', 4).set([21, 5, 0], [21, 12, 0]);
        a.face(H, '#dc2626').put([21, 12, 0], [1, 0, 0], [0, -1, 0], 3.2, 1.8);
        G.mk = [a.line(H, '#ffffff', 5), a.line(H, '#ffffff', 5)];
        // sea
        a.face(a.base, 'rgba(14,116,144,.9)').put([-28, -7.5, -11], [1, 0, 0], [0, 0, 1], 56, 22);
        a.face(a.base, 'rgba(14,165,233,.30)', '2px solid rgba(2,132,199,.8)').put([-28, 0, -12], [1, 0, 0], [0, 0, 1], 56, 24);
        G.aG = a.arrow(a.base, a.col('down', '#dc2626'), 6); G.aB = a.arrow(a.base, a.col('up', '#16a34a'), 6);
        G.line = a.line(a.base, a.col('up', '#16a34a'), 2, true);
        G.dG = a.dot(a.base, a.col('down', '#dc2626'), 13, true); G.dB = a.dot(a.base, a.col('up', '#16a34a'), 13, true); G.dM = a.dot(a.base, '#ffffff', 11); G.dM.dot.style.border = '2.5px solid #334155';
        G.tG = a.tag('G  weight', '#b91c1c', 'r'); G.tB = a.tag('B  upthrust', '#15803d', 'r'); G.tM = a.tag('M', '#334155', 'l'); G.tS = a.tag('', '#15803d', 'u'); G.tC = a.tag('CAPSIZED', '#b91c1c', 'd');
      },
      update: function (a, e) {
        var G = a.G, th = e.th, X = -25.8;
        G.hull.style.transform = 'rotateX(' + r2(th) + 'deg)';
        a.tr(G.inner, [0, -e.d, 0]);
        G.cont.forEach(function (g, i) { g.style.display = i < e.ncont ? '' : 'none'; });
        G.mk[0].set([-25.1, e.d, -5.1], [-18, e.d, -5.1]); G.mk[1].set([-25.1, e.d, 5.1], [-18, e.d, 5.1]);
        function w(sx, sy) { return [X, (sy - 7.5) / 0.85, (sx - 6) / 0.85]; }
        var g = w(e.gx, e.gy), b = w(e.bx, e.by), m = w(e.Mx, e.My);
        G.dG.at(g); G.dB.at(b); G.dM.at(m); G.dM.show(m[1] < 16);
        G.aG.set(g, [g[0], g[1] - 4, g[2]]); G.aB.set([b[0], b[1] - 4, b[2]], b);
        G.line.set(b, [X, Math.min(m[1], 16), b[2] + (m[2] - b[2]) * Math.min(1, (16 - b[1]) / Math.max(0.01, m[1] - b[1]))]);
        G.line.show(m[1] > b[1]);
        G.tG.at(g); G.tB.at([b[0], b[1] - 2.4, b[2]]); G.tM.at(m).show(m[1] < 16);
        G.tS.text('GM ' + (+e.GM).toFixed(2) + ' m: ' + (e.st ? 'stable' : 'unstable')).at([0, 12.6, 0]); G.tS.e.style.background = e.st ? '#15803d' : '#b91c1c';
        G.tC.at([0, -5, 6]).show(!!e.capz);
      }
    };
  });

  // ================================================================ M3 layers
  scene('fl-layers', function () {
    var COL = [null, [14, 165, 233, 0.26], [13, 148, 136, 0.42], [217, 119, 6, 0.55]];
    function rgba(c, k) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (c[3] * k).toFixed(3) + ')'; }
    function stack(a, parent, x0, w) {
      var s = { x0: x0, w: w, g: a.group(parent), slabs: [], vel: [] };
      a.box(s.g, '#94a3b8', '#64748b', '1px solid #334155').set(x0 - 0.06, x0 + w + 0.06, -0.12, 0, -0.52, 0.52);
      for (var j = 0; j < 10; j++) { var b = a.box(s.g, 'transparent', 'transparent', '1px solid rgba(15,23,42,.18)'); b.set(x0, x0 + w, j * 0.1, (j + 1) * 0.1, -0.45, 0.45); s.slabs.push(b); }
      s.top = a.box(s.g, 'rgba(148,163,184,.75)', 'rgba(100,116,139,.8)', '1px solid #334155'); s.top.set(x0 - 0.06, x0 + w + 0.06, 1, 1.1, -0.5, 0.5);
      s.dye = a.line(s.g, '#dc2626', 6);
      s.stripes = []; for (var k = 0; k < 5; k++) s.stripes.push(a.line(s.g, '#0f172a', 2));
      for (var i = 0; i < 10; i++) s.vel.push(a.arrow(s.g, a.col('flow', '#0891b2'), 3));
      return s;
    }
    function paint(a, s, e, ci) {
      s.slabs.forEach(function (b, j) { var k = j % 2 ? 0.62 : 1; b.faces.forEach(function (f, n) { f.style.background = rgba(COL[ci], n < 2 ? k * 0.8 : k); }); });
      var D = e.Dd / 3.4 * s.w * 0.55, x = s.x0 + s.w * 0.22;
      s.dye.set([x, 0, 0.47], [x + (e.wr > 0.5 ? 0 : D), 1, 0.47]);
      var sl = (e.u * e.v * 1.4) % (s.w / 5);
      s.stripes.forEach(function (l, k) { var px = s.x0 + k * s.w / 5 + sl; l.set([px, 1.103, -0.5], [px, 1.103, 0.5]); });
      s.vel.forEach(function (v, j) { var f = e.wr > 0.5 ? 1 : (j + 0.5) / 10; v.set([s.x0 - 0.02, j * 0.1 + 0.05, 0.47], [s.x0 - 0.02 + Math.min(s.w * 0.7, f * e.v * 1.8), j * 0.1 + 0.05, 0.47]); });
    }
    return {
      view: [-20, -28], scale: fit(3.6, 2.2, 0.9, 0.75), shift: function (W, H, n, a) { return [0, 0.5 * a.S]; },
      sliders: [{ id: 'v', label: 'Plate speed', min: 0, max: 0.5, step: 0.01, show: function (v) { return v.toFixed(2) + ' m/s'; } },
        { id: 'gap', label: 'Gap', min: 2, max: 20, step: 0.5, show: function (v) { return v + ' mm'; } }],
      buttons: [{ label: 'Liquid', run: function (a) { var v = a.P('eta', 5); a.set('eta', v > 3 ? 0.0010016 : (v > 1 ? 5 : 1.41)); }, text: function (e) { return 'Liquid: ' + (e.col < 1.5 ? 'water' : (e.col < 2.5 ? 'glycerin' : 'honey')); } },
        { label: 'Compare', run: function (a) { a.set('cmp', a.P('cmp', 0) > 0.5 ? 0 : 1); }, on: function (e) { return e.cmp > 0.5; } }],
      trips: [function (e) { return 'Force ' + (e.F >= 0.01 ? f2n(e.F) + ' N' : f2n(e.F * 1000) + ' mN') + '   gradient ' + Math.round(e.grad) + ' s⁻¹'; }, function () { return 'The gap is drawn greatly enlarged.'; }],
      build: function (a) {
        var G = a.G;
        G.one = stack(a, a.base, -0.9, 1.8);
        G.meter = a.group(a.base);
        a.box(G.meter, 'transparent', GLASS, GLASSB).set(1.2, 1.38, -0.12, 1.5, -0.09, 0.09);
        G.fill = a.box(G.meter, '#f59e0b', '#d97706');
        G.hook = a.line(G.meter, '#334155', 4); G.hook.set([0.96, 1.05, 0], [1.2, 1.05, 0]);
        G.pull = a.arrow(G.meter, a.col('ans', '#d97706'), 6);
        G.three = [stack(a, a.base, -1.65, 0.95), stack(a, a.base, -0.47, 0.95), stack(a, a.base, 0.71, 0.95)];
        G.tF = a.tag('', '#b45309', 'u'); G.tV = a.tag('', '#0e7490', 'u'); G.tB = a.tag('Fixed plate', '#334155', 'd');
        G.t3 = [a.tag('', '#0369a1', 'u'), a.tag('', '#0f766e', 'u'), a.tag('', '#b45309', 'u')];
      },
      update: function (a, e) {
        var G = a.G, cmp = e.cmp > 0.5;
        G.one.g.style.display = G.meter.style.display = cmp ? 'none' : ''; G.three.forEach(function (s) { s.g.style.display = cmp ? '' : 'none'; });
        if (!cmp) {
          paint(a, G.one, e, Math.round(e.col));
          G.fill.set(1.23, 1.35, -0.1, -0.1 + Math.max(0.005, e.lf * 1.56), -0.06, 0.06);
          G.pull.set([0.97, 1.05, 0.52], [0.97 + 0.12 + e.lf * 0.4, 1.05, 0.52]);
        } else G.three.forEach(function (s, i) { paint(a, s, e, i + 1); });
        G.tF.text('F = ' + (e.F >= 0.01 ? f2n(e.F) + ' N' : f2n(e.F * 1000) + ' mN')).at([1.29, 1.52, 0]).show(!cmp);
        G.tV.text('Top plate ' + f2n(e.v) + ' m/s').at([-0.2, 1.14, 0]).show(!cmp);
        G.tB.at([0, -0.14, 0.52]).show(!cmp);
        [['water', e.Fw], ['glycerin', e.Fg], ['honey', e.Fh]].forEach(function (p, i) { G.t3[i].text(p[0] + ' ' + (p[1] >= 0.01 ? f2n(p[1]) + ' N' : f2n(p[1] * 1000) + ' mN')).at([-1.18 + i * 1.18, 1.14 + (i % 2) * 0.28, 0]).show(cmp); });
      },
      frame: null
    };
  });

  // ================================================================ M4 wind tunnel
  scene('fl-tunnel', function () {
    var NAMES = ['', 'sphere', 'flat plate', 'car', 'teardrop'];
    var LINES = [], N = 13;
    [-0.62, -0.4, -0.2, -0.07, 0.07, 0.2, 0.4, 0.62].forEach(function (y) { LINES.push([y, 0]); });
    [-0.3, 0.3].forEach(function (z) { [-0.2, 0.07, 0.4].forEach(function (y) { LINES.push([y, z]); }); });
    function path(e, y0, z0, x, ph, t) {
      var a = e.oa * 0.4, r0 = Math.hypot(y0, z0) || 0.01, y = y0, z = z0;
      var push = a * Math.exp(-Math.pow((x + 0.35) / (a * 1.7), 2)) * Math.exp(-r0 / (a * 2.2));
      if (x > -0.35 && e.md === 0) push = a * Math.exp(-Math.pow((x + 0.35) / (a * 1.9), 2)) * Math.exp(-r0 / (a * 2.2));
      var wk = e.wk * 0.36;
      if (x > -0.35 && wk > 0) push = Math.max(push, Math.max(0, wk - r0) * clamp((x + 0.35) / 0.4, 0, 1));
      y += y0 / r0 * push; z += z0 / r0 * push;
      if (x > -0.3 && wk > 0 && r0 < wk * 1.5) {
        var amp = (e.md === 2 ? 0.28 : 0.08) * wk * clamp((x + 0.3) / 0.5, 0, 1);
        y += amp * Math.sin(11 * x - (e.md === 2 ? t * 9 : 0) + ph); z += amp * Math.cos(8 * x - (e.md === 2 ? t * 7 : 0) + ph * 2);
      }
      return [x, y, z];
    }
    return {
      view: [-16, -30], scale: fit(5.4, 2.7, 0.94, 0.82),
      sliders: [{ id: 'lv', label: 'Air speed', min: -2, max: 1.3, step: 0.01, show: function (v) { var s = Math.pow(10, v); return (s < 1 ? s.toFixed(2) : s.toFixed(1)) + ' m/s'; }, before: function (a) { a.eng.setParam('crp', 0, 'user'); } },
        { id: 'D', label: 'Size D', min: 0.05, max: 1, step: 0.05, show: function (v) { return v.toFixed(2) + ' m'; } }],
      buttons: [{ label: 'Shape', run: function (a) { a.set('obj', (Math.round(a.P('obj', 1)) % 4) + 1); }, text: function (e) { return 'Shape: ' + NAMES[Math.round(e.obj)]; } },
        { label: 'Smoke', run: function (a) { a.set('sm', a.P('sm', 1) > 0.5 ? 0 : 1); }, on: function (e) { return e.sm > 0.5; } }],
      trips: [function (e) { return e.crp > 0.5 ? 'Reference picture: Re below 1' : 'Re = ' + (e.Re2 >= 1e6 ? f1(e.Re2 / 1e6) + ' million' : String(Math.round(e.Re2))); }, function (e) { return ['Smooth all round', 'Steady swirls behind', 'Turbulent wake'][Math.round(e.md)] + ' (illustrative)'; }],
      build: function (a) {
        var G = a.G;
        a.face(a.base, 'rgba(100,116,139,.55)').put([-2.4, -0.85, -0.6], [1, 0, 0], [0, 0, 1], 4.8, 1.2);
        a.face(a.base, GLASS, GLASSB).put([-2.4, 0.85, -0.6], [1, 0, 0], [0, -1, 0], 4.8, 1.7);
        [[-0.85, 0.6], [0.85, 0.6], [0.85, -0.6], [-0.85, -0.6]].forEach(function (p) { a.line(a.base, '#334155', 4).set([-2.4, p[0], p[1]], [2.4, p[0], p[1]]); });
        [-2.4, 2.4].forEach(function (x) { a.line(a.base, '#334155', 4).set([x, -0.85, 0.6], [x, 0.85, 0.6]); a.line(a.base, '#334155', 4).set([x, -0.85, -0.6], [x, 0.85, -0.6]); a.line(a.base, '#334155', 4).set([x, 0.85, -0.6], [x, 0.85, 0.6]); });
        a.ringX(a.base, 'rgba(71,85,105,.18)', '4px solid #334155').set(2.52, 0, 0, 0.7);
        G.fan = [0, 1, 2].map(function () { return a.line(a.base, '#475569', 11); });
        a.line(a.base, '#475569', 5).set([-2.55, -0.75, 0], [-2.55, 0.75, 0]);
        G.dots = []; LINES.forEach(function (l, i) { for (var k = 0; k < N; k++) { var d = a.dot(a.base, a.col('flow', '#0891b2'), l[1] ? 5 : 6); G.dots.push({ d: d, l: l, i: i, u: k / N }); } });
        G.body = [null];
        var C1 = '#64748b', B = '1px solid rgba(15,23,42,.35)';
        // sphere: crossed discs give a round look from every side
        var s = a.group(a.base); G.body.push(s);
        // flat plate
        var p = a.group(a.base); G.body.push(p);
        var car = a.group(a.base); G.body.push(car);
        var tear = a.group(a.base); G.body.push(tear);
        G.sph = s; G.plate = p; G.car = car; G.tear = tear; G.C1 = C1; G.B = B;
        G.sdot = a.dot(s, 'radial-gradient(circle at 35% 30%,#f1f5f9,#64748b 62%,#334155)', 10);
        G.pbox = a.box(p, '#94a3b8', '#64748b', B);
        G.cb1 = a.box(car, '#ef4444', '#dc2626', B); G.cb2 = a.box(car, '#bfdbfe', '#93c5fd', B);
        G.wh = []; [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(function (q) { var w = a.face(car, '#111827', '2px solid #9ca3af'); w.style.borderRadius = '50%'; G.wh.push({ w: w, q: q }); });
        G.rings = []; for (var i = 0; i < 12; i++) G.rings.push(a.ringX(tear, 'rgba(100,116,139,.8)', '1px solid rgba(15,23,42,.45)'));
        G.nose = a.dot(tear, 'radial-gradient(circle at 35% 30%,#e2e8f0,#64748b 65%,#334155)', 10);
        G.tF = a.tag('Fan', '#334155', 'u'); G.tO = a.tag('', '#475569', 'd'); G.tW = a.tag('', '#b45309', 'u');
      },
      update: function (a, e) {
        var G = a.G, o = Math.round(e.obj), r = e.oa * 0.4, cx = -0.35;
        G.sph.style.display = o === 1 ? '' : 'none'; G.plate.style.display = o === 2 ? '' : 'none'; G.car.style.display = o === 3 ? '' : 'none'; G.tear.style.display = o === 4 ? '' : 'none';
        G.sdot.size(2 * 0.3 * a.S); G.sdot.at([cx, 0, 0]);
        G.pbox.set(cx - 0.035, cx + 0.035, -0.42, 0.42, -0.34, 0.34);
        G.cb1.set(cx - 0.45, cx + 0.45, -0.12, 0.1, -0.22, 0.22); G.cb2.set(cx - 0.2, cx + 0.22, 0.1, 0.27, -0.2, 0.2);
        G.wh.forEach(function (w) { w.w.put([cx + w.q[0] * 0.28 - 0.09, -0.04, w.q[1] * 0.23], [1, 0, 0], [0, -1, 0], 0.18, 0.18); });
        G.rings.forEach(function (d, i) { var x = cx - 0.12 + i * 0.075, rr = 0.2 * (1 - Math.pow(i / 12, 1.5)); d.set(x, 0, 0, Math.max(0.012, rr)); });
        G.nose.size(0.4 * a.S); G.nose.at([cx - 0.12, 0, 0]);
        G.dots.forEach(function (p) { p.d.show(e.sm > 0.5); });
        G.tF.at([2.52, 0.74, 0]); G.tO.text(NAMES[o] + ', D = ' + f2n(e.D) + ' m').at([cx, -0.5, 0.4]);
        G.tW.text(e.md === 0 ? 'No wake' : (e.md === 1 ? 'Steady swirls' : 'Turbulent wake')).at([0.9, 0.88, 0]);
        this.frame(a, e, 0);
      },
      frame: function (a, e) {
        var G = a.G; if (!G.dots) return;
        var sp = e.pace * 0.17, t = a.t;
        G.dots.forEach(function (p) { var u = (p.u + t * sp) % 1, x = -2.35 + u * 4.7; p.d.at(path(e, p.l[0], p.l[1], x, p.i * 1.7, t)); });
        G.fan.forEach(function (f, k) { var an = t * (1 + e.pace * 3) + k * 2 * PI / 3; f.set([2.53, 0, 0], [2.53, 0.62 * Math.cos(an), 0.62 * Math.sin(an)]); });
      }
    };
  });

  // ============================================================ pipe helpers (M5, M6)
  function pipe(a, xs, rad, yc, nr) {
    var g = a.group(a.base), rings = [], lines = [], i, k;
    for (i = 0; i < xs.length; i++) rings.push(a.ringX(g, 'rgba(56,189,248,.07)', '1.5px solid rgba(51,65,85,.5)'));
    for (k = 0; k < nr; k++) { var row = []; for (i = 0; i < xs.length - 1; i++) row.push(a.line(g, k % 2 ? 'rgba(51,65,85,.35)' : 'rgba(51,65,85,.7)', 3)); lines.push(row); }
    g.draw = function () {
      xs.forEach(function (x, j) { rings[j].set(x, yc(x), 0, rad(x)); });
      lines.forEach(function (row, n) { var an = 2 * PI * n / nr; row.forEach(function (l, j) { var p = xs[j], q = xs[j + 1]; l.set([p, yc(p) + rad(p) * Math.sin(an), rad(p) * Math.cos(an)], [q, yc(q) + rad(q) * Math.sin(an), rad(q) * Math.cos(an)]); }); });
    };
    return g;
  }
  function range(a, b, n) { var o = []; for (var i = 0; i <= n; i++) o.push(a + (b - a) * i / n); return o; }
  function sm(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }

  // ================================================================ M5 pipe squeezer
  scene('fl-pipe', function () {
    var SC = 0.45, MID = 6.4;
    function X(s) { return (s - MID) * SC; }
    function area(e, s) { return e.A1 + (e.A2 - e.A1) * (sm((s - 4) / 1.5) - sm((s - 7.5) / 1.5)); }
    function rad(e, s) { return 0.6 * 2 * Math.sqrt(area(e, s) / PI) * 0.3; }
    var BE = [[0, 0], [0.55, 0], [0.55, 1.57], [0.55, 3.14], [0.55, 4.71], [0.82, 0.8], [0.82, 2.36], [0.82, 3.93], [0.82, 5.5]];
    return {
      view: [-14, -24], scale: fit(6.8, 3.95, 0.96, 0.88), shift: function (W, H, n, a) { return [0, -0.28 * a.S]; },
      sliders: [{ id: 'A2', label: 'Throat area', min: 0.5, max: 8, step: 0.1, show: function (v) { return v.toFixed(1) + ' cm²'; } },
        { id: 'v1', label: 'Wide speed', min: 0.2, max: 3, step: 0.1, show: function (v) { return v.toFixed(1) + ' m/s'; } }],
      buttons: [{ label: 'Fill the jug', cls: 'anim-sc-b--go', run: function (a) { a.eng.setParam('wr', 0, 'user'); play(a, 'u'); } },
        { label: 'One slug', run: function (a) { a.set('slug', a.P('slug', 0) > 0.5 ? 0 : 1); }, on: function (e) { return e.slug > 0.5; } }],
      trips: [function (e) { return 'v₂ = ' + (e.rev > 0.5 ? f2n(e.v2) + ' m/s' : '?') + '   Q = ' + f2n(e.Q) + ' L/s'; }, function (e) { return 'A₁v₁ = A₂v₂   1 L fills in ' + f1(e.tfill) + ' s'; }],
      build: function (a) {
        var G = a.G;
        G.pipe = pipe(a, [0.5, 1.6, 2.8, 4, 4.5, 5, 5.5, 6.5, 7.5, 8, 8.5, 9, 10.2, 11.2, 12.3].map(X), function (x) { return rad(a.env, x / SC + MID); }, function () { return 0.35; }, 8);
        G.beads = []; for (var k = 0; k < 11; k++) BE.forEach(function (q, i) { G.beads.push({ d: a.dot(a.base, a.col('flow', '#0891b2'), 6), q: q, k: k, i: i, s: 0.55 + (k + (i % 3) / 3) * 11.7 / 11 }); });
        G.tube = [2.3, 6.5].map(function () { return { glass: a.cylY(a.base, 10, 'rgba(148,163,184,.22)'), water: a.cylY(a.base, 10, 'rgba(14,165,233,.7)', 'rgba(14,165,233,.9)') }; });
        a.box(a.base, '#8d6e53', '#a68466').set(-3.1, 3.5, -1.52, -1.45, -0.6, 0.6);
        G.jw = a.cylY(a.base, 18, 'rgba(14,165,233,.5)', 'rgba(14,165,233,.7)');
        a.cylY(a.base, 18, 'rgba(148,163,184,.16)').set(3.02, -1.45, -0.42, 0, 0.36);
        a.cylY(a.base, 18, 'rgba(51,65,85,.7)').set(3.02, -0.43, -0.41, 0, 0.362);
        G.pour = [a.line(a.base, 'rgba(14,165,233,.85)', 7), a.line(a.base, 'rgba(14,165,233,.85)', 7)];
        G.t1 = a.tag('', '#1d4ed8', 'd'); G.t2 = a.tag('', '#a21caf', 'd'); G.tj = a.tag('', '#0369a1', 'd'); G.tp = a.tag('', '#6d28d9', 'u');
      },
      update: function (a, e) {
        var G = a.G;
        G.pipe.draw();
        G.tube.forEach(function (t, i) {
          var s = i ? 6.5 : 2.3, x = X(s), y0 = 0.35 + rad(e, s), top = 0.35 + ((i ? e.lv2 : e.lv1) - 7.4) * 0.27, on = e.pt > 0.5;
          t.glass.style.display = t.water.style.display = on ? '' : 'none';
          t.glass.set(x, y0, 2.25, 0, 0.09); t.water.set(x, y0, Math.max(y0 + 0.02, top), 0, 0.075);
        });
        G.jw.style.display = e.lit > 0.004 ? '' : 'none'; if (e.lit > 0.004) G.jw.set(3.02, -1.44, -1.44 + e.lit * 0.96, 0, 0.35);
        var pour = e.u > 0.001 && e.lit < 1; G.pour.forEach(function (l) { l.show(pour); });
        G.pour[0].set([X(12.3), 0.35, 0], [2.85, 0.15, 0]); G.pour[1].set([2.85, 0.15, 0], [3.02, -1.4 + e.lit * 0.96, 0]);
        G.t1.text('A₁ ' + f2n(e.A1) + ' cm²,  v₁ ' + f2n(e.v1) + ' m/s').at([X(2.2), 0.35 - rad(e, 2.2), 0.2]);
        G.t2.text('A₂ ' + f2n(e.A2) + ' cm²,  v₂ ' + (e.rev > 0.5 ? f2n(e.v2) + ' m/s' : '?')).at([X(6.5), 0.35 - rad(e, 6.5) - 0.42, 0.2]);
        G.tj.text(f2n(e.lit) + ' L').at([3.02, -1.5, 0.36]);
        G.tp.text('Pressure drop ' + f1(e.dPk) + ' kPa').at([X(4.4), 2.28, 0]).show(e.pt > 0.5 && e.rev > 0.5);
        this.frame(a, e, 0);
      },
      frame: function (a, e, dt) {
        var G = a.G; if (!G.beads) return;
        G.beads.forEach(function (b) {
          var v = 1.2 * e.v1 * e.A1 / area(e, b.s);
          if (e.wr > 0.5) v = b.s > 7.4 ? 0.4 * e.v1 : 1.2 * e.v1 * Math.max(0.12, 1 - clamp((b.s - 2.5) / 3, 0, 1));
          b.s += v * dt; if (e.wr > 0.5 && b.s > 5.5 && b.s < 7.4) b.s = 0.55; if (b.s > 12.25) b.s -= 11.7;
          var r = rad(e, b.s) * b.q[0];
          b.d.at([X(b.s), 0.35 + r * Math.sin(b.q[1]), r * Math.cos(b.q[1])]);
          var slug = e.slug > 0.5 && b.k < 3;
          b.d.dot.style.background = e.wr > 0.5 ? a.col('no', '#dc2626') : (slug ? a.col('ans', '#d97706') : a.col('flow', '#0891b2'));
        });
      }
    };
  });

  // ================================================================ M6 energy bars
  scene('fl-bars', function () {
    var SC = 0.45, MID = 5.65;
    function X(s) { return (s - MID) * SC; }
    function s6(s) { return sm((s - 3.2) / 4.8); }
    function g(e, s) { return 1 + (e.ratio - 1) * s6(s); }
    function rad(e, s) { return 0.7 / Math.sqrt(g(e, s)) * 0.42; }
    function yc(e, s) { return 0.55 + e.rise * 0.16 * s6(s); }
    return {
      view: [-14, -26], scale: fit(5.9, 4.5, 0.95, 0.85), shift: function (W, H, n, a) { return [0, 0.15 * a.S]; },
      sliders: [{ id: 'pos', label: 'Parcel', min: 0, max: 100, step: 1, show: function (v) { return v + ' %'; } },
        { id: 'rise', label: 'Rise', min: 0, max: 10, step: 0.5, show: function (v) { return v.toFixed(1) + ' m'; } },
        { id: 'ratio', label: 'Area ratio', min: 0.5, max: 3, step: 0.1, show: function (v) { return v.toFixed(1); } }],
      buttons: [{ label: 'Zoom small terms', run: function (a) { a.set('zoom', a.P('zoom', 0) > 0.5 ? 0 : 1); }, on: function (e) { return e.zoom > 0.5; } }],
      trips: [function (e) { return 'P ' + Math.round(e.P) + ' + ½ρv² ' + f1(e.kin) + ' + ρgh ' + f1(e.pot) + ' = ' + Math.round(e.tot) + ' kPa'; }, function (e) { return e.imp ? 'Impossible: vapour bubbles would form' : (e.zoom > 0.5 ? 'Broken axis: P and total start at ' + Math.round(e.base) + ' kPa' : 'Energy per unit volume'); }],
      build: function (a) {
        var G = a.G;
        G.pipe = pipe(a, [0.5, 1.8, 3.2, 3.9, 4.6, 5.3, 6, 6.7, 7.4, 8, 9.4, 10.8].map(X), function (x) { return rad(a.env, x / SC + MID); }, function (x) { return yc(a.env, x / SC + MID); }, 6);
        G.beads = []; for (var k = 0; k < 14; k++) [0, 2.1, 4.2].forEach(function (an, i) { G.beads.push({ d: a.dot(a.base, a.col('flow', '#0891b2'), 5), an: an, s: 0.55 + (k + i / 3) * 10.2 / 14 }); });
        G.par = a.dot(a.base, 'rgba(234,88,12,.85)', 20, true);
        a.box(a.base, '#cbd5e1', '#94a3b8').set(-2.6, 2.6, -1.9, -1.84, 0.2, 1.0);
        var cols = [a.col('prs', '#7c3aed'), a.col('ke', '#ea580c'), a.col('pe', '#059669'), a.col('ans', '#d97706')];
        G.bars = cols.map(function (c) { return a.box(a.base, c, c, '1px solid rgba(15,23,42,.45)'); });
        G.tb = cols.map(function (c, i) { var t = a.tag('', ['#6d28d9', '#c2410c', '#047857', '#b45309'][i], 'u'); return t; });
        G.tot = a.line(a.base, a.col('ans', '#d97706'), 3, true);
        G.tp = a.tag('', '#c2410c', 'u'); G.tr = a.tag('', '#047857', 'r'); G.ti = a.tag('Impossible: vapour bubbles', '#b91c1c', 'u');
      },
      update: function (a, e) {
        var G = a.G, s = e.xp;
        G.pipe.draw();
        G.par.at([X(s), yc(e, s), 0]); G.par.size(rad(e, s) * 1.5 * a.S);
        var vals = [e.P, e.kin, e.pot, e.tot], hs = [Math.max(0, e.P - e.base), e.kin, e.pot, Math.max(0, e.tot - e.base)], names = ['P ', '½ρv² ', 'ρgh ', 'total '];
        var k = e.sc * 0.27, BX = [-1.95, -0.65, 0.65, 1.95];
        G.bars.forEach(function (b, i) {
          var h = clamp(hs[i] * k, 0.006, 1.45);
          b.set(BX[i] - 0.3, BX[i] + 0.3, -1.84, -1.84 + h, 0.35, 0.85);
          G.tb[i].text(names[i] + (i === 1 || i === 2 ? f1(vals[i]) : String(Math.round(vals[i])))).at([BX[i], -1.84 + h, 0.6]);
        });
        var ht = -1.84 + clamp(hs[3] * k, 0, 1.45); G.tot.set([-2.4, ht, 0.9], [2.4, ht, 0.9]);
        G.tp.text('v = ' + f1(e.v) + ' m/s').at([X(s), yc(e, s) + rad(e, s) + 0.05, 0]);
        G.tr.text('rise ' + f1(e.rise) + ' m').at([X(10.8), yc(e, 10.8), 0]);
        G.ti.at([0, 0.2, 0.6]).show(!!e.imp);
        this.frame(a, e, 0);
      },
      frame: function (a, e, dt) {
        var G = a.G; if (!G.beads) return;
        G.beads.forEach(function (b) {
          if (!e.imp) b.s += e.v1 * g(e, b.s) * 0.7 * dt;
          if (b.s > 10.75) b.s -= 10.2;
          var r = rad(e, b.s) * 0.55;
          b.d.at([X(b.s), yc(e, b.s) + r * Math.sin(b.an), r * Math.cos(b.an)]);
        });
      }
    };
  });

  // ================================================================ M7 leaking tank
  scene('fl-tank', function () {
    return {
      view: [-14, -22], scale: fit(1.95, 1.42, 0.96, 0.9), shift: function (W, H, n, a) { return [0, 0.52 * a.S]; },
      sliders: [{ id: 'h2', label: 'Hole height', min: 0.05, max: 0.95, step: 0.05, show: function (v) { return v.toFixed(2) + ' m'; }, before: function (a) { a.eng.setParam('mode', 1, 'user'); a.eng.setParam('wr', 0, 'user'); } }],
      buttons: [{ label: 'One hole', run: function (a) { a.eng.setParam('wr', 0, 'user'); a.eng.setParam('mode', 1, 'user'); play(a, 'u'); }, on: function (e) { return e.mode < 1.5; } },
        { label: 'Three holes', run: function (a) { a.eng.setParam('wr', 0, 'user'); a.eng.setParam('mode', 3, 'user'); play(a, 'u'); }, on: function (e) { return e.mode > 2.5; } },
        { label: 'Drain', cls: 'anim-sc-b--go', run: function (a) { a.eng.setParam('wr', 0, 'user'); a.eng.setParam('mode', 2, 'user'); play(a, 'u'); }, on: function (e) { return Math.round(e.mode) === 2; } }],
      trips: [function (e) { return Math.round(e.mode) === 2 ? 'Time ' + Math.round(e.ts) + ' s   level ' + (+e.Hn).toFixed(2) + ' m' : (e.mode > 2.5 ? 'Three jets: the middle one lands farthest' : 'v = ' + f2n(e.vj) + ' m/s   range ' + f2n(e.xr) + ' m'); },
        function (e) { return Math.round(e.mode) === 2 ? 'Jet speed ' + f2n(e.vd) + ' m/s   empty at ' + Math.round(e.Td) + ' s' : 'Water surface 1.00 m above the floor'; }],
      build: function (a) {
        var G = a.G, OX = -0.5;
        G.OX = OX;
        a.face(a.base, 'linear-gradient(90deg,#d6d3d1,#e7e5e4)', '1px solid #78716c').put([OX - 0.5, 0, -0.45], [1, 0, 0], [0, 0, 1], 1.95, 0.9);
        for (var k = 0; k <= 6; k++) a.line(a.base, '#57534e', 2).set([OX + k * 0.2, 0.003, 0.05], [OX + k * 0.2, 0.003, 0.3]);
        G.water = a.box(a.base, WATERT, 'rgba(14,165,233,.35)');
        var T = a.box(a.base, 'transparent', GLASS, GLASSB); T.set(OX - 0.3, OX, 0, 1.1, -0.17, 0.17); T.faces[0].style.display = 'none';
        function jet(color) { var j = { segs: [], drops: [], hole: a.dot(a.base, color, 10, true) }; for (var i = 0; i < 14; i++) j.segs.push(a.line(a.base, color, 4)); for (var d = 0; d < 7; d++) j.drops.push(a.dot(a.base, '#38bdf8', 7)); return j; }
        G.jets = [jet(a.col('flow', '#0891b2')), jet(a.col('m1', '#2563eb')), jet(a.col('warm', '#ea580c')), jet(a.col('m2', '#c026d3'))];
        G.t0 = a.tag('0', '#57534e', 'd'); G.t5 = a.tag('0.5 m', '#57534e', 'd'); G.t1 = a.tag('1.0 m', '#57534e', 'd');
        G.tl = [a.tag('', '#b45309', 'u'), a.tag('', '#1d4ed8', 'l'), a.tag('', '#a21caf', 'u')];
        G.th = a.tag('', '#0369a1', 'l');
      },
      update: function (a, e) {
        var G = a.G, OX = G.OX, mode = Math.round(e.mode), wr = e.wr > 0.5;
        G.water.set(OX - 0.3, OX, 0, Math.max(0.004, e.Hn), -0.17, 0.17);
        var list = [];
        if (wr) list = [null, { h: 0.05, v: Math.sqrt(19.6 * 0.95) }, { h: 0.5, v: Math.sqrt(19.6 * 0.5) }, null];
        else if (mode === 1) list = [{ h: e.h2, v: e.vj }, null, null, null];
        else if (mode === 3) list = [null, { h: 0.2, v: Math.sqrt(19.6 * 0.8) }, { h: 0.5, v: Math.sqrt(19.6 * 0.5) }, { h: 0.8, v: Math.sqrt(19.6 * 0.2) }];
        else list = [e.Hn > 0.015 ? { h: 0.012, v: e.vd } : null, null, null, null];
        G.list = list;
        G.jets.forEach(function (j, i) {
          var q = list[i]; j.hole.show(!!q); j.segs.forEach(function (s) { s.show(!!q); }); j.drops.forEach(function (d) { d.show(!!q); });
          if (!q) return;
          var tf = Math.sqrt(2 * q.h / 9.8);
          j.hole.at([OX, q.h, 0]);
          j.segs.forEach(function (s, n) { var t0 = tf * n / 14, t1 = tf * (n + 1) / 14; s.set([OX + q.v * t0, q.h - 4.9 * t0 * t0, 0], [OX + q.v * t1, q.h - 4.9 * t1 * t1, 0]); });
        });
        G.t0.at([OX, 0, 0.32]); G.t5.at([OX + 0.5, 0, 0.32]); G.t1.at([OX + 1, 0, 0.32]);
        function land(t, q, txt, show) { if (!show || !q) { t.show(false); return; } t.show(true); t.text(txt).at([OX + q.v * Math.sqrt(2 * q.h / 9.8), 0.01, 0]); }
        if (mode === 3 && !wr) { land(G.tl[0], list[2], 'middle 1.00 m', true); land(G.tl[1], list[1], 'others 0.80 m', true); G.tl[2].show(false); }
        else if (wr) { land(G.tl[0], list[2], '0.5 m hole: 1.00 m', true); land(G.tl[1], list[1], '0.05 m hole: ' + f2n(2 * Math.sqrt(0.05 * 0.95)) + ' m', true); G.tl[2].show(false); }
        else if (mode === 1) { land(G.tl[0], list[0], 'range ' + f2n(e.xr) + ' m', true); G.tl[1].show(false); G.tl[2].show(false); }
        else G.tl.forEach(function (t) { t.show(false); });
        G.th.text(mode === 2 && !wr ? 'level ' + (+e.Hn).toFixed(2) + ' m' : 'surface 1.00 m').at([OX - 0.3, Math.max(0.05, e.Hn), 0.17]);
        this.frame(a, e, 0);
      },
      frame: function (a) {
        var G = a.G; if (!G.list) return;
        G.jets.forEach(function (j, i) {
          var q = G.list[i]; if (!q) return;
          var tf = Math.sqrt(2 * q.h / 9.8);
          j.drops.forEach(function (d, n) { var f = (a.t * 0.9 + n / 7) % 1, t = f * tf; d.at([G.OX + q.v * t, q.h - 4.9 * t * t, 0]); });
        });
      }
    };
  });

  // ================================================================ M8 wing
  scene('fl-wing', function () {
    var FOIL = [[3.8, 10.0], [3.95, 10.22], [4.35, 10.4], [5.0, 10.47], [5.8, 10.38], [6.6, 10.2], [7.9, 9.9], [6.6, 9.88], [5.2, 9.84], [4.25, 9.82], [3.9, 9.9]];
    var SC = 0.42;
    function P(x, y, z) { return [(x - 5.6) * SC, (y - 10) * SC + 0.55, z]; }
    function off(e, f, s) {
      return 10 + f * 2.1 + (f > 0 ? 0.75 : -0.2) * Math.exp(-Math.pow((s - 5.3) / 1.5, 2)) * (1 - Math.abs(f) * 0.55) - e.al * 0.085 * clamp((s - 5.2) / 3, 0, 1.7) * (1 - Math.abs(f) * 0.45) + e.al * 0.04 * Math.exp(-Math.pow((s - 3.9) / 1.2, 2));
    }
    return {
      sky: true, view: [-12, -26], scale: fit(5.4, 4.4, 0.95, 0.86), shift: function (W, H, n, a) { return [0, 0.2 * a.S]; },
      sliders: [{ id: 'v', label: 'Air speed', min: 0, max: 100, step: 1, show: function (v) { return v + ' m/s'; } },
        { id: 'al', label: 'Tilt', min: 0, max: 12, step: 0.5, show: function (v) { return v + '°'; } }],
      buttons: [{ label: 'Air lines', cameraOnly: true, run: function (a) { a.G.hide = !a.G.hide; a.hideLines = !a.hideLines; }, on: function (e, a) { return !a.hideLines; } }],
      trips: [function (e) { return 'Top ' + Math.round(e.vt) + ' m/s   bottom ' + Math.round(e.vb) + ' m/s'; }, function (e) { return 'Lift ' + f1(e.F) + ' kN   weight ' + f1(e.Wk) + ' kN: ' + (e.fly ? 'takes off' : 'stays on ground') + ' (illustrative)'; }],
      build: function (a) {
        var G = a.G;
        G.wing = a.group(a.base); G.wi = a.group(G.wing);
        FOIL.forEach(function (p, i) {
          var q = FOIL[(i + 1) % FOIL.length], p0 = P(p[0], p[1], -1.0), p1 = P(q[0], q[1], -1.0), d = sub(p1, p0);
          a.face(G.wi, i < 6 ? '#cbd5e1' : '#94a3b8', '1px solid rgba(51,65,85,.35)').put(p0, d, [0, 0, 1], Math.hypot(d[0], d[1]) * 1.03, 2.0);
          [-1.0, 1.0].forEach(function (z) { a.line(G.wi, '#334155', 5).set(P(p[0], p[1], z), P(q[0], q[1], z)); });
        });
        G.lines = []; G.dots = [];
        for (var k = 0; k < 6; k++) [-0.55, 0.75].forEach(function (z) {
          var f = -1 + 0.4 * k, row = { f: f, z: z, segs: [] };
          for (var n = 0; n < 12; n++) row.segs.push(a.line(a.base, 'rgba(8,145,178,.35)', 2));
          G.lines.push(row);
          for (var m = 0; m < 6; m++) G.dots.push({ d: a.dot(a.base, a.col('flow', '#0891b2'), 6), f: f, z: z, s: 0.4 + (m + (k % 3) / 3) * 10.6 / 6 });
        });
        G.al = a.arrow(a.base, a.col('up', '#16a34a'), 9); G.aw = a.arrow(a.base, a.col('down', '#dc2626'), 9);
        G.tl = a.tag('', '#15803d', 'r'); G.tw = a.tag('', '#b91c1c', 'r'); G.tt = a.tag('', '#6d28d9', 'l'); G.tb = a.tag('', '#6d28d9', 'l');
        // runway and plane
        a.face(a.base, '#475569', '2px solid #1f2937').put([-2.7, -1.75, -0.75], [1, 0, 0], [0, 0, 1], 5.4, 1.5);
        for (var i = 0; i < 7; i++) a.line(a.base, '#fbbf24', 4).set([-2.45 + i * 0.75, -1.745, 0], [-2.1 + i * 0.75, -1.745, 0]);
        G.pl = a.group(a.base); G.pi = a.group(G.pl);
        a.box(G.pi, '#f8fafc', '#e2e8f0', '1px solid #64748b').set(-0.75, 0.65, -0.1, 0.1, -0.11, 0.11);
        a.box(G.pi, '#93c5fd', '#60a5fa', '1px solid #1e40af').set(-0.25, 0.1, -0.02, 0.02, -0.75, 0.75);
        a.box(G.pi, '#93c5fd', '#60a5fa', '1px solid #1e40af').set(0.45, 0.65, 0.0, 0.03, -0.3, 0.3);
        a.box(G.pi, '#ef4444', '#dc2626', '1px solid #7f1d1d').set(0.45, 0.65, 0.1, 0.42, -0.02, 0.02);
        G.wheels = [[-0.5, 0], [0.05, 0.28], [0.05, -0.28]].map(function (w) { var d = a.dot(G.pi, '#111827', 9); d.at([w[0], -0.17, w[1]]); return d; });
        G.tp = a.tag('', '#334155', 'u');
      },
      update: function (a, e) {
        var G = a.G, piv = a.css(P(5.6, 10, 0));
        G.wing.style.transform = 'translate3d(' + r2(piv[0]) + 'px,' + r2(piv[1]) + 'px,0) rotateZ(' + r2(e.al) + 'deg) translate3d(' + r2(-piv[0]) + 'px,' + r2(-piv[1]) + 'px,0)';
        G.lines.forEach(function (row) {
          var show = !a.hideLines && e.v > 0;
          row.segs.forEach(function (s, n) { var s0 = 0.4 + n * 10.6 / 12, s1 = s0 + 10.6 / 12; s.show(show); if (show) s.set(P(s0, off(e, row.f, s0), row.z), P(s1, off(e, row.f, s1), row.z)); });
        });
        G.dots.forEach(function (d) { d.d.show(!a.hideLines && e.v > 0); });
        var base0 = P(5.5, 10.5, 0), ln = e.La * SC;
        G.al.set(base0, [base0[0], base0[1] + ln, 0]); G.aw.set(P(5.5, 9.8, 0), [base0[0], P(5.5, 9.8, 0)[1] - 1.7 * SC, 0]);
        G.tl.text('Lift ' + f1(e.F) + ' kN').at([base0[0], base0[1] + ln * 0.9, 0]);
        G.tw.text('Weight ' + f1(e.Wk) + ' kN').at([base0[0], P(5.5, 8.6, 0)[1], 0]);
        G.tt.text('faster: ' + Math.round(e.vt) + ' m/s').at(P(2.4, 12.1, 0)); G.tb.text('slower: ' + Math.round(e.vb) + ' m/s').at(P(2.4, 8.2, 0));
        a.tr(G.pl, [0.2, -1.5 + e.lift * 0.28, 0]); G.pi.style.transform = e.fly ? 'rotateZ(8deg)' : 'none';
        G.wheels.forEach(function (w) { w.show(!e.fly); });
        G.tp.text(e.fly ? 'Takes off' : 'Stays on ground').at([0.2, -1.25 + e.lift * 0.28, 0]); G.tp.e.style.background = e.fly ? '#15803d' : '#b91c1c';
        this.frame(a, e, 0);
      },
      frame: function (a, e, dt) {
        var G = a.G; if (!G.dots) return;
        G.dots.forEach(function (d) {
          var sp = (0.35 + e.v * 0.035) * (1 + Math.exp(-Math.pow((d.s - 5.6) / 1.8, 2)) * (d.f > 0 ? 0.03 * e.al : -0.01 * e.al));
          if (e.v > 0) d.s += sp * dt; if (d.s > 11) d.s -= 10.6;
          d.d.at(P(d.s, off(e, d.f, d.s), d.z));
        });
      }
    };
  });

  // ================================================================ M9 Magnus pitch
  scene('fl-magnus', function () {
    function sample(p, t) {
      var s = p.samples, i = Math.max(0, Math.min(s.length - 1, t / p.ds)), k = Math.floor(i), f = i - k, a = s[k], b = s[Math.min(s.length - 1, k + 1)];
      return [a.px + (b.px - a.px) * f, Math.max(0, a.py + (b.py - a.py) * f), a.pz + (b.pz - a.pz) * f];
    }
    function points(p, n) {
      var tEnd = p.tEnd, o = [];
      for (var i = 0; i <= n; i++) { var t = tEnd * i / n; o.push(i === n ? [p.end.px, Math.max(0, p.end.py), p.end.pz] : sample(p, t)); }
      return o;
    }
    return {
      sky: true, view: [-24, 38], front: [-9, 90], side: [-8, 0], top: [-88, 0],
      scale: function (W, H, n, a) { var xm = a.eng.buildEnv(a.eng.values).xmax; return Math.min(W / (xm * 1.12), H / (xm * 0.52)); },
      shift: function (W, H, n, a) { return [0, 0.12 * H]; },
      sliders: [{ id: 'w', label: 'Spin', min: -400, max: 400, step: 5, show: function (v) { return v + ' rad/s'; }, before: function (a) { a.eng.setParam('u', 0, 'user'); } },
        { id: 'ang', label: 'Launch angle', min: 0, max: 45, step: 1, show: function (v) { return v + '°'; }, before: function (a) { a.eng.setParam('u', 0, 'user'); } }],
      buttons: [{ label: 'Launch', cls: 'anim-sc-b--go', run: function (a) { play(a, 'u'); } },
        { label: 'Spin axis', run: function (a) { a.eng.setParam('u', 0, 'user'); a.set('ax', (Math.round(a.P('ax', 3)) % 4) + 1); }, text: function (e) { return 'Axis: ' + ['', 'backspin', 'topspin', 'left side', 'right side'][Math.round(e.ax)]; } },
        { label: 'Behind', cameraOnly: true, run: function (a) { a.C.stopSpin(); a.view.animateTo(-9, 90, 650); } }],
      trips: [function (e) { return 'Magnus force ' + f2n(e.Fm0) + ' N   weight ' + f2n(e.Wt) + ' N'; },
        function (e) { return e.fb && e.done ? (e.goal ? 'GOAL: round the wall into the target' : (e.blk ? 'Blocked by the wall' : 'Missed the target')) : (e.ax > 2.5 ? 'Sideways change ' + f1(Math.abs(e.side)) + ' m' : 'Extra height ' + f1(e.extra) + ' m') + '   range ' + f1(e.rng) + ' m'; }],
      build: function (a) {
        var G = a.G, e = a.env, xm = e.xmax, cx = xm / 2;
        G.cx = cx; G.xm = xm;
        function Q(p) { return [p[0] - cx, p[1], p[2]]; }
        G.Q = Q;
        var wz = Math.max(8, xm * 0.2);
        a.face(a.base, 'repeating-linear-gradient(90deg,#4d9a46 0 ' + (a.S * xm / 12).toFixed(1) + 'px,#5aab52 0 ' + (a.S * xm / 6).toFixed(1) + 'px)', '2px solid #f8fafc').put(Q([-1, 0, -wz]), [1, 0, 0], [0, 0, 1], xm + 2, 2 * wz);
        a.line(a.base, 'rgba(255,255,255,.75)', 2, true).set(Q([0, 0.02, 0]), Q([xm, 0.02, 0]));
        if (e.fb) {
          for (var i = 0; i < 4; i++) {
            var z = -0.45 + 0.49 * i;
            a.box(a.base, '#b91c1c', '#dc2626', '1px solid #7f1d1d').set(9.0 - cx, 9.3 - cx, 0.0, 1.65, z, z + 0.45);
            var h = a.dot(a.base, '#a16207', Math.max(5, 0.36 * a.S)); h.at(Q([9.15, 1.83, z + 0.225]));
          }
          var th = Math.max(3, 0.14 * a.S);
          [[[20, 0, -4], [20, 2.44, -4]], [[20, 0, -2.6], [20, 2.44, -2.6]], [[20, 2.44, -4], [20, 2.44, -2.6]]].forEach(function (s) { a.line(a.base, '#ffffff', th).set(Q(s[0]), Q(s[1])); });
          a.face(a.base, 'rgba(34,197,94,.35)', '2px solid #16a34a').put(Q([20, 2.44, -4]), [0, 0, 1], [0, -1, 0], 1.4, 2.44);
          G.tw = a.tag('wall', '#b91c1c', 'd'); G.tg = a.tag('target', '#15803d', 'u');
          G.tw.at(Q([9.15, 0, 1.5])); G.tg.at(Q([20, 2.5, -3.3]));
        }
        G.p1 = []; G.p0 = []; G.sh = [];
        for (var n = 0; n < 40; n++) G.p1.push(a.line(a.base, a.col('warm', '#ea580c'), 4));
        for (var m = 0; m < 40; m++) G.p0.push(a.line(a.base, 'rgba(241,245,249,.95)', 2));
        for (var s = 0; s < 40; s++) G.sh.push(a.line(a.base, 'rgba(15,23,42,.35)', 2));
        var ball = el('i', '');
        var bg = ['', '#f8fafc', '#bef264', '#b91c1c', '#f8fafc'][Math.round(e.ball)];
        ball.style.cssText = 'display:block;width:18px;height:18px;border-radius:50%;box-shadow:0 0 0 1.5px #0f172a;background:radial-gradient(circle at 35% 30%,#fff,' + bg + ' 55%,#64748b)';
        var seam = el('i', '', ball); seam.style.cssText = 'display:block;width:2px;height:18px;margin:0 auto;background:#0f172a;border-radius:2px';
        G.ball = a.kit.bill(a.base, [0, 0, 0], '', ball, 'c'); G.ballE = ball;
        G.fm = a.arrow(a.base, '#facc15', 6); G.tf = a.tag('Magnus force', '#a16207', 'r');
        G.sig = [e.ball, e.fb, Math.round(xm)].join('|');
      },
      update: function (a, e) {
        var G = a.G, sig = [e.ball, e.fb, Math.round(e.xmax)].join('|');
        if (sig !== G.sig) { a.relayout(); return; }
        var odes = a.eng.odePaths || {}, p1 = odes.od1, p0 = odes.od0, Q = G.Q;
        if (p1 && p0) {
          var q1 = points(p1, 40), q0 = points(p0, 40);
          G.p1.forEach(function (l, i) { l.set(Q(q1[i]), Q(q1[i + 1])); });
          G.p0.forEach(function (l, i) { l.show(i % 2 === 0); l.set(Q(q0[i]), Q(q0[i + 1])); });
          G.sh.forEach(function (l, i) { l.set(Q([q1[i][0], 0.03, q1[i][2]]), Q([q1[i + 1][0], 0.03, q1[i + 1][2]])); });
        }
        var bp = [e.bx_, Math.max(0, e.by_), e.bz_];
        a.kit.moveBill(G.ball, Q(bp));
        G.ballE.firstChild.style.transform = 'rotate(' + Math.round((e.u * Math.abs(e.w) * 57.3 * 0.12) % 360) + 'deg)';
        var showF = false;
        if (p1 && Math.abs(e.w) > 0) {
          var t = clamp(e.u, 0, p1.tEnd), d = p1.ds, A_ = sample(p1, Math.max(0, t - d)), B_ = sample(p1, Math.min(p1.tEnd, t + d)), v = sub(B_, A_);
          var om = [0, e.wy, e.wz], F = cross(om, v), l = Math.hypot(F[0], F[1], F[2]);
          if (l > 1e-9) {
            var len = G.xm * 0.09, tip = add(Q(bp), mul(F, len / l));
            G.fm.set(Q(bp), tip); G.tf.at(tip); showF = true;
          }
        }
        if (!showF) G.fm.style.display = 'none';
        G.tf.show(showF);
      }
    };
  });
})(typeof window !== 'undefined' ? window : this);
