/**
 * boss-fbm-exam.js — Federal (FBISE) Maths board-pattern Boss paper (Class 9 and 11), and the Courses week test
 * (timing.variant 'week': 30 marks, no OR choice, can be retaken; the caller passes hooks.submit).
 * Section A MCQs (straight + scenario), Sections B/C "A OR B" arrange-the-steps.
 * 3-hour wall-clock timer, device autosave, one submit. Answer keys and solutions
 * are never sent by the server before submission; the database grades on insert.
 */
(function (global) {
  'use strict';
  var PFX = 'whx:fbm:';
  var S = null;

  function esc(v) { return Utils.escapeHtml(v == null ? '' : String(v)); }
  function lsGet(k) { try { return JSON.parse(global.localStorage.getItem(k)); } catch (e) { return null; } }
  function lsSet(k, v) { try { global.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function lsDel(k) { try { global.localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  function toast(m, k) { try { Notifications.toast(m, k || 'info'); } catch (e) { /* ignore */ } }

  function isPaper(p) { return !!(p && p.layout && p.layout.timing && p.layout.timing.variant === 'fbm'); }
  function isWeek(p) { return !!(p && p.layout && p.layout.timing && p.layout.timing.variant === 'week'); }
  function total(section) { // questions of a section (an OR pair counts once)
    if (section === 'A') return S.paper.questions.filter(function (q) { return q.type === 'mcq'; }).length;
    return pairs(S.paper.questions, section).length;
  }
  function secMarks(qs, section) {
    if (section === 'A') return altMarks(qs.filter(function (q) { return q.type === 'mcq'; }));
    return pairs(qs, section).reduce(function (a, p) { return a + altMarks(p.alts.A); }, 0);
  }
  function patternRows() {
    var qs = S.paper.questions, mcq = total('A'), scen = qs.filter(function (q) { return q.type === 'mcq' && q.split; }).map(function (q) { return q.split; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).length * 4;
    function row(k, what) { return '<tr><td>' + k + '</td><td>' + what + '</td><td>' + secMarks(qs, k) + '</td></tr>'; }
    function subj(k, word) {
      var list = pairs(qs, k), each = list.length ? altMarks(list[0].alts.A) : 0;
      return row(k, list.length + ' ' + word + ' questions, each with an OR choice (' + each + ' each)');
    }
    var one = (qs.filter(function (q) { return q.type === 'mcq'; })[0] || {}).marks;
    return row('A', (mcq - scen) + ' MCQs + ' + scen + ' scenario MCQs (' + one + ' each)') + subj('B', 'short') + subj('C', 'long') + '</table>';
  }
  function duration() { return isWeek(S.paper) ? mins() + ' minutes' : '3 hours'; }
  function chosen(p, key) { return S.d.pick[key] || (p.alts.B.length ? '' : 'A'); }
  function isResult(data) { return !!(data && isPaper(data.paper)); }
  function pausedOnDevice(pid) {
    try {
      for (var i = 0; i < global.localStorage.length; i++) {
        var k = global.localStorage.key(i);
        if (k.indexOf(PFX) === 0 && k.indexOf(PFX + 'pc:') !== 0 && k.indexOf(PFX + 'data:') !== 0 && k.split(':').indexOf(pid) >= 0) {
          var d = lsGet(k); if (d && d.pausedAt) return true;
        }
      }
    } catch (e) { /* private mode */ }
    return false;
  }
  function cardNote(paper) {
    return '<p class="bb-paper-card__meta">📝 Board pattern · 3 hours · auto-checked · solutions unlock after you submit' +
      (paper && pausedOnDevice(paper.paperId) ? ' <span class="bb-pill bb-pill--pending">Paused · resume</span>' : '') + '</p>';
  }

  /* ---------- text: $math$ + [[argand:...]] and [[plot:...]] animated figures ---------- */
  function figure(spec) {
    var pts = spec.split(';').map(function (p) { var a = p.split(','); return { x: Number(a[0]), y: Number(a[1]), l: a[2] || '' }; })
      .filter(function (p) { return isFinite(p.x) && isFinite(p.y); });
    if (!pts.length) return '';
    var m = Math.max.apply(null, pts.map(function (p) { return Math.max(Math.abs(p.x), Math.abs(p.y)); }).concat([1]));
    var n = Math.ceil(m) + 1, C = 160, u = 130 / n, g = '';
    var every = n > 8 ? 2 : 1;
    for (var i = -n; i <= n; i++) {
      var X = C + i * u, Y = C - i * u;
      g += '<path class="fbm-grid" d="M' + X + ' ' + (C - n * u) + 'V' + (C + n * u) + 'M' + (C - n * u) + ' ' + Y + 'H' + (C + n * u) + '"/>';
      if (i && i % every === 0) g += '<text class="fbm-tick" x="' + X + '" y="' + (C + 13) + '" text-anchor="middle">' + i + '</text>' +
        '<text class="fbm-tick" x="' + (C - 5) + '" y="' + (Y + 4) + '" text-anchor="end">' + i + '</text>';
    }
    var v = pts.map(function (p, k) {
      var x = C + p.x * u, y = C - p.y * u;
      var ang = Math.atan2(y - C, x - C), h = 9;
      var head = 'M' + x + ' ' + y + 'L' + (x - h * Math.cos(ang - 0.45)) + ' ' + (y - h * Math.sin(ang - 0.45)) +
        'L' + (x - h * Math.cos(ang + 0.45)) + ' ' + (y - h * Math.sin(ang + 0.45)) + 'Z';
      return '<line class="fbm-vec fbm-c' + (k % 3) + '" x1="' + C + '" y1="' + C + '" x2="' + x + '" y2="' + y + '" pathLength="1"/>' +
        '<path class="fbm-head fbm-c' + (k % 3) + '" d="' + head + '"/><circle class="fbm-dot fbm-c' + (k % 3) + '" cx="' + x + '" cy="' + y + '" r="3.5"/>' +
        '<text class="fbm-lbl" x="' + (x + (p.x >= 0 ? 7 : -7)) + '" y="' + (y + (p.y >= 0 ? -9 : 20)) + '" text-anchor="' + (p.x >= 0 ? 'start' : 'end') + '">' + esc(p.l) + '</text>';
    }).join('');
    return '<figure class="fbm-fig"><svg viewBox="0 0 320 320" role="img" aria-label="Argand diagram">' + g +
      '<path class="fbm-axis" d="M20 160H300M160 20V300"/><text class="fbm-ax" x="300" y="152" text-anchor="end">Re</text><text class="fbm-ax" x="168" y="28">Im</text>' + v + '</svg></figure>';
  }
  /* [[plot:2;sin,a,b,c,d,label;...]] : y = d + a*sin(b*x + c*pi), x from 0 to (first number)*pi */
  function plot(spec) {
    var parts = spec.split(';'), span = Number(parts.shift()) || 2;
    var fns = parts.map(function (p) { var a = p.split(','); return { f: a[0], a: Number(a[1]), b: Number(a[2]), c: Number(a[3]) || 0, d: Number(a[4]) || 0, l: a[5] || '' }; })
      .filter(function (p) { return (p.f === 'sin' || p.f === 'cos') && isFinite(p.a) && isFinite(p.b); });
    if (!fns.length) return '';
    var top = Math.ceil(Math.max.apply(null, fns.map(function (p) { return Math.abs(p.d) + Math.abs(p.a); }).concat([1])) - 1e-9);
    var W = 340, H = 230, L = 30, R = 12, T = 24, B = 26, X = span * Math.PI;
    function px(x) { return L + (W - L - R) * x / X; }
    function py(y) { return T + (H - T - B) * (top - y) / (2 * top); }
    var g = '', i, step = top > 6 ? 2 : 1;
    for (i = -top; i <= top; i++) {
      g += '<path class="fbm-grid" d="M' + L + ' ' + py(i) + 'H' + (W - R) + '"/>';
      if (i % step === 0) g += '<text class="fbm-tick" x="' + (L - 6) + '" y="' + (py(i) + 4) + '" text-anchor="end">' + i + '</text>';
    }
    var quarters = Math.round(span * 2), skip = quarters > 4 ? 2 : 1;
    for (i = 1; i <= quarters; i++) {
      var x = px(i * Math.PI / 2), lbl = i % 2 ? (i === 1 ? '' : i) + 'π/2' : (i === 2 ? '' : i / 2) + 'π';
      g += '<path class="fbm-grid" d="M' + x + ' ' + T + 'V' + (H - B) + '"/>';
      if (i % skip === 0) g += '<text class="fbm-tick" x="' + x + '" y="' + (H - 8) + '" text-anchor="middle">' + lbl + '</text>';
    }
    g += '<path class="fbm-axis" d="M' + L + ' ' + py(0) + 'H' + (W - R) + 'M' + L + ' ' + T + 'V' + (H - B) + '"/>';
    var curves = fns.map(function (p, k) {
      var d = '';
      for (var j = 0; j <= 240; j++) {
        var t = X * j / 240, y = p.d + p.a * Math[p.f](p.b * t + p.c * Math.PI);
        d += (j ? 'L' : 'M') + px(t).toFixed(1) + ' ' + py(y).toFixed(1);
      }
      return '<path class="fbm-vec fbm-curve fbm-c' + (k % 3) + '" d="' + d + '" pathLength="1"/>' +
        (p.l ? '<text class="fbm-lbl fbm-c' + (k % 3) + '-t" x="' + (L + 8 + k * 70) + '" y="' + (T - 8) + '">' + esc(p.l) + '</text>' : '');
    }).join('');
    return '<figure class="fbm-fig fbm-fig--plot"><svg viewBox="0 0 340 230" role="img" aria-label="Graph">' + g + curves + '</svg></figure>';
  }
  /* [[table:h1|h2;a|b]]  [[venn:onlyA;both;onlyB;outside]]  [[map:x,y,Name;...]]  [[cuboids:l,b,h;L,B,H]] */
  function tex(v) { return window.MathText ? MathText.toHtml(v) : esc(v); }
  function table(spec) {
    return '<table class="fbm-pattern">' + spec.split(';').map(function (r, i) {
      var t = i ? 'td' : 'th';
      return '<tr>' + r.split('|').map(function (c) { return '<' + t + '>' + tex(c) + '</' + t + '>'; }).join('') + '</tr>';
    }).join('') + '</table>';
  }
  function fig(w, h, label, body) { return '<figure class="fbm-fig fbm-fig--plot"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + body + '</svg></figure>'; }
  function txt(x, y, v, anchor) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="14" fill="#0f172a">' + esc(v) + '</text>'; }
  function venn(spec) {
    var v = spec.split(';');
    return fig(340, 220, 'Venn diagram of sets A and B',
      '<rect x="8" y="8" width="324" height="204" fill="none" stroke="#334155"/>' +
      '<circle cx="130" cy="108" r="80" fill="none" stroke="#4f46e5" stroke-width="2"/><circle cx="210" cy="108" r="80" fill="none" stroke="#db2777" stroke-width="2"/>' +
      txt(92, 48, 'A') + txt(248, 48, 'B') + txt(24, 28, 'U') +
      txt(90, 112, v[0] || '') + txt(170, 112, v[1] || '') + txt(250, 112, v[2] || '') + txt(170, 204, v[3] || ''));
  }
  function map(spec) {
    var pts = spec.split(';').map(function (p) { var a = p.split(','); return { x: Number(a[0]), y: Number(a[1]), l: a[2] || '' }; })
      .filter(function (p) { return isFinite(p.x) && isFinite(p.y); });
    if (!pts.length) return '';
    var n = Math.ceil(Math.max.apply(null, pts.map(function (p) { return Math.max(p.x, p.y); }))) + 1, u = 280 / n, g = '', i;
    for (i = 0; i <= n; i++) {
      g += '<path class="fbm-grid" d="M' + (30 + i * u) + ' 20V300M30 ' + (300 - i * u) + 'H310"/>';
      if (n <= 14 || i % 2 === 0) g += '<text class="fbm-tick" x="' + (30 + i * u) + '" y="315" text-anchor="middle">' + i + '</text><text class="fbm-tick" x="24" y="' + (304 - i * u) + '" text-anchor="end">' + i + '</text>';
    }
    pts.forEach(function (p) {
      var x = 30 + p.x * u, y = 300 - p.y * u;
      g += '<circle class="fbm-dot fbm-c0" cx="' + x + '" cy="' + y + '" r="4"/>' + txt(x + (p.x > n / 2 ? -7 : 7), y + (p.x > n / 2 ? 18 : -7), p.l + ' (' + p.x + ', ' + p.y + ')', p.x > n / 2 ? 'end' : 'start');
    });
    return fig(340, 330, 'Map on a coordinate grid', g);
  }
  function cuboids(spec) {
    var list = spec.split(';').map(function (p) { return p.split(','); });
    function box(x, y, w, h, d, v) {
      var o = d * 0.6;
      return '<g fill="#e0e7ff" stroke="#3730a3"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>' +
        '<path d="M' + x + ' ' + y + 'l' + o + ' ' + (-o) + 'h' + w + 'l' + (-o) + ' ' + o + 'Z"/><path d="M' + (x + w) + ' ' + y + 'l' + o + ' ' + (-o) + 'v' + h + 'l' + (-o) + ' ' + o + 'Z"/></g>' +
        txt(x + w / 2, y + h + 17, v[0]) + txt(x + w + o / 2 + 8, y + h - o / 2 + 8, v[1], 'start') + txt(x - 6, y + h / 2 + 4, v[2], 'end');
    }
    var a = list[0] || [], b = list[1] || [];
    return fig(360, 210, 'Two similar cuboids', box(52, 90, 70, 60, 35, a) + box(192, 60, 105, 90, 52, b));
  }
  function html(t) {
    return String(t == null ? '' : t).split(/(\[\[(?:argand|plot|table|venn|map|cuboids):[^\]]*\]\])/).map(function (part) {
      var f = /^\[\[argand:([^\]]*)\]\]$/.exec(part);
      if (f) return figure(f[1]);
      f = /^\[\[plot:([^\]]*)\]\]$/.exec(part);
      if (f) return plot(f[1]);
      f = /^\[\[(table|venn|map|cuboids):([^\]]*)\]\]$/.exec(part);
      if (f) return { table: table, venn: venn, map: map, cuboids: cuboids }[f[1]](f[2]);
      return window.MathText ? MathText.toHtml(part) : esc(part);
    }).join('');
  }

  /* ---------- paper structure ---------- */
  function sorted(qs) { return qs.slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }); }
  function altOf(q) { return String(q.part || 'A').split('.')[0]; }
  function subOf(q) { return String(q.part || '').split('.')[1] || ''; }
  function pairs(qs, section) {
    var map = {}, out = [];
    sorted(qs).forEach(function (q) {
      if (q.section !== section) return;
      if (!map[q.group]) { map[q.group] = { no: q.group, alts: { A: [], B: [] } }; out.push(map[q.group]); }
      map[q.group].alts[altOf(q)].push(q);
    });
    return out;
  }
  function altMarks(list) { return list.reduce(function (a, q) { return a + Number(q.marks || 0); }, 0); }

  /* ---------- exam state ---------- */
  function save() { if (S) lsSet(S.key, S.d); }
  function stop() {
    if (!S) return;
    clearInterval(S.tick); clearTimeout(S.retry);
    if (global.ExamKit) { global.ExamKit.cancelDrag(); global.ExamKit.closeDialog(); }
    global.removeEventListener('online', S.online);
    global.removeEventListener('storage', S.other);
    S = null;
  }
  function start(data, hooks, mount) {
    stop();
    var sid = (data.student && data.student.studentId) || 'me';
    var key = PFX + sid + ':' + data.paper.paperId + (data.attempt ? ':' + data.attempt : '');
    var d = lsGet(key) || { started: 0, ans: {}, steps: {}, pick: {}, pending: false };
    S = { data: data, paper: data.paper, hooks: hooks, mount: mount, key: key, d: d };
    S.online = function () { if (S && S.d.pending) submit(true); };
    global.addEventListener('online', S.online);
    // Pauses are remembered even after the paper is skipped.
    S.pcKey = PFX + 'pc:' + key.slice(PFX.length);
    d.pauses = Math.max(Number(d.pauses) || 0, Number(lsGet(S.pcKey)) || 0);
    // Paused from another tab: this tab must pause too.
    S.other = function (e) {
      if (!S || e.key !== S.key || !e.newValue) return;
      var n = lsGet(S.key); if (n && n.pausedAt && !S.d.pausedAt) { S.d = n; showPaused(); }
    };
    global.addEventListener('storage', S.other);
    if (d.started) lsSet(PFX + 'data:' + data.paper.paperId, data); // for resuming without internet
    S.mount = mount;
    hooks.showView('bb-attempt-view');
    if (d.pausedAt) showPaused(); else if (d.started) run(); else intro();
  }
  function showPaused() {
    if (S.tick) clearInterval(S.tick);
    if (global.ExamKit) { global.ExamKit.cancelDrag(); global.ExamKit.closeDialog(); }
    var max = global.ExamKit ? global.ExamKit.MAX_PAUSES : 3, rest = Math.max(0, mins() * 60000 - (S.d.pausedAt - S.d.started));
    S.mount.innerHTML = '<div class="bb-paper-sheet fbm ek-paused"><h2 class="fbm-title">' + esc(S.paper.title) + '</h2>' +
      '<p><b>Paused.</b> The clock is stopped. Time left: ' + Math.ceil(rest / 60000) + ' minutes.</p>' +
      '<p>Pauses left after this one: ' + Math.max(0, max - S.d.pauses) + ' of ' + max + '.</p>' +
      '<button type="button" class="btn btn--primary" data-act="resume">Resume paper</button>' +
      '<button type="button" class="btn btn--tertiary" data-act="back">‹ Back</button></div>';
    S.mount.onclick = function (e) {
      var a = e.target.closest('[data-act]'); if (!a || !S) return;
      if (a.dataset.act === 'back') { var h = S.hooks; stop(); h.onBack(); }
      if (a.dataset.act === 'resume') { S.d.started += Date.now() - S.d.pausedAt; delete S.d.pausedAt; save(); run(); }
    };
  }
  function exitPaper() {
    var h = S.hooks;
    // Time already over (waiting to send): nothing to pause or delete.
    if (!global.ExamKit || S.d.pending || left() <= 0) { save(); stop(); h.onBack(); return; }
    var session = S;
    global.ExamKit.askExit(S.d.pauses, {
      pause: function () {
        if (S !== session || S.sending) return;
        S.d.pauses += 1; S.d.pausedAt = Date.now(); lsSet(S.pcKey, S.d.pauses); save(); stop(); h.onBack();
        toast('Paper paused. The clock is stopped.', 'info');
      },
      skip: function () {
        if (S !== session || S.sending) return;
        var key = S.key, pid = S.paper.paperId; stop(); lsDel(key); lsDel(PFX + 'data:' + pid); h.onBack();
        toast('Paper skipped. Your answers were deleted.', 'info');
      },
      submit: function () { if (S === session) submit(true); }
    });
  }
  function mins() { var t = S.paper.layout.timing; return Number(t.totalMinutes) || 180; }
  function left() { return S.d.started + mins() * 60000 - Date.now(); }

  function intro() {
    S.mount.innerHTML = '<div class="bb-paper-sheet fbm">' +
      '<button type="button" class="btn btn--tertiary btn--sm" data-act="back">‹ Back to Arena</button>' +
      '<h2 class="fbm-title">' + esc(S.paper.title) + '</h2>' +
      '<table class="fbm-pattern"><tr><th>Section</th><th>Questions</th><th>Marks</th></tr>' +
      (isWeek(S.paper)
        ? '<tr><td>A</td><td>16 MCQs (1 each)</td><td>16</td></tr><tr><td>B</td><td>4 short questions (2 each)</td><td>8</td></tr><tr><td>C</td><td>1 long question</td><td>6</td></tr></table>'
        : patternRows()) +
      '<ul class="fbm-rules"><li><b>Time: ' + duration() + '.</b> The clock keeps running even if you close the app. At 0:00 the paper is submitted automatically.</li>' +
      (global.ExamKit ? '<li>' + global.ExamKit.RULE + '</li>' : '') +
      '<li>Sections B and C: ' + (isWeek(S.paper) ? '' : 'choose ONE question of each OR pair. ') + 'Delete the wrong or extra steps, then put the correct steps in order: drag a step (on a phone, hold it) and drop it where the line shows, use the arrows, or type the position number in the box on the step.</li>' +
      '<li>A correct step in the correct order earns marks. Every wrong step you leave in cuts marks at the same rate.</li>' +
      '<li>You can submit only after answering every question. A question still empty when the time ends gets 0. Your answers are saved on this device; finish on the same device.</li>' +
      (isWeek(S.paper) ? '<li>Pass mark: 18 out of 30. Solutions open when you pass. You can try again.</li></ul>'
        : '<li>Marks and solutions appear only after you submit. You cannot attempt again.</li></ul>') +
      '<button type="button" class="btn btn--primary fbm-big" data-act="begin">Start paper (' + duration() + ')</button></div>';
    S.mount.onclick = function (e) {
      var a = e.target.closest('[data-act]'); if (!a) return;
      if (a.dataset.act === 'back') { var h = S.hooks; stop(); h.onBack(); }
      if (a.dataset.act === 'begin') { S.d.started = Date.now(); save(); lsSet(PFX + 'data:' + S.paper.paperId, S.data); run(); }
    };
  }

  function stepsState(q) {
    var st = S.d.steps[q.qId];
    var ids = q.steps.map(function (s) { return s.sId; });
    if (!st) st = { order: ids, removed: [], touched: false };
    return st;
  }
  function stepsHtml(q) {
    var st = stepsState(q), by = {};
    q.steps.forEach(function (s) { by[s.sId] = s; });
    function card(id, i, gone) {
      if (!by[id]) return '';
      return '<li class="fbm-step' + (gone ? ' fbm-step--gone' : '') + '" data-sid="' + esc(id) + '">' +
        '<div class="fbm-step__text">' + html(by[id].text) + '</div><div class="fbm-step__btns">' +
        (gone ? '<button type="button" data-op="restore">↩ Bring back</button>'
          : '<input type="number" class="ek-pos" inputmode="numeric" min="1" max="' + st.order.length + '" value="' + (i + 1) + '" data-was="' + (i + 1) + '" aria-label="Position of this step, 1 to ' + st.order.length + '"><span class="ek-grip" aria-hidden="true">⠿<b class="ek-word">&nbsp;Drag</b></span><button type="button" data-op="up" aria-label="Move up">↑</button>' +
            '<button type="button" data-op="down" aria-label="Move down">↓</button><button type="button" data-op="del" class="fbm-del">✕ Delete</button>') +
        '</div></li>';
    }
    return '<div class="fbm-steps" data-qid="' + esc(q.qId) + '">' +
      '<p class="fbm-state">' + (st.touched ? '✔ Saved as your answer' : 'Not attempted yet') +
      (st.touched ? ' · <button type="button" data-op="clear">Clear my answer</button>'
        : ' · <button type="button" data-op="keep">My order is ready</button>') + '</p>' +
      '<ol class="fbm-list">' + st.order.map(function (id, i) { return card(id, i, false); }).join('') + '</ol>' +
      (st.removed.length ? '<p class="fbm-gone-h">Deleted steps</p><ol class="fbm-list">' + st.removed.map(function (id) { return card(id, 0, true); }).join('') + '</ol>' : '') +
      '</div>';
  }

  function panelA() {
    var out = '', n = 0, last = '';
    sorted(S.paper.questions).forEach(function (q) {
      if (q.type !== 'mcq') return;
      n++;
      if (q.split && q.split !== last) { last = q.split; out += '<div class="fbm-scenario">' + html(q.split) + '</div>'; }
      out += '<fieldset class="fbm-q"><legend class="fbm-qno">Q' + n + '</legend><div class="fbm-qtext">' + html(q.text) + '</div>' +
        q.options.map(function (o, i) {
          var on = String(S.d.ans[q.qId]) === String(i);
          return '<button type="button" class="fbm-opt' + (on ? ' is-on' : '') + '" aria-pressed="' + on + '" data-mcq="' + esc(q.qId) + '" data-i="' + i + '">' +
            '<b>' + 'ABCD'[i] + '</b><span>' + html(o) + '</span></button>';
        }).join('') + '</fieldset>';
    });
    return out;
  }
  function panelPairs(section) {
    return pairs(S.paper.questions, section).map(function (p) {
      var key = section + p.no, pick = chosen(p, key), either = p.alts.B.length > 0;
      function choice(a) {
        var list = p.alts[a];
        return '<div class="fbm-choice' + (pick === a ? ' is-on' : '') + '">' +
          list.map(function (q) { return '<div class="fbm-qtext">' + (subOf(q) ? '<b>(' + esc(subOf(q)) + ')</b> ' : '') + html(q.text) + (list.length > 1 ? ' <em>[' + q.marks + ']</em>' : '') + '</div>'; }).join('') +
          (either ? '<button type="button" class="btn ' + (pick === a ? 'btn--primary' : 'btn--secondary') + '" data-pick="' + key + '" data-alt="' + a + '">' + (pick === a ? '✔ Chosen' : 'Solve this one') + '</button>' : '') + '</div>';
      }
      return '<section class="fbm-q" id="fbm-' + key + '"><h3 class="fbm-qno">Q' + p.no + ' · ' + altMarks(p.alts.A) + ' marks</h3>' +
        choice('A') + (either ? '<p class="fbm-or">OR</p>' + choice('B') : '') +
        (pick ? p.alts[pick].map(function (q) { return (subOf(q) ? '<h4>Part (' + esc(subOf(q)) + ')</h4>' : '') + stepsHtml(q); }).join('') : '') +
        '</section>';
    }).join('');
  }

  function counts() {
    var a = Object.keys(S.d.ans).length, done = { B: 0, C: 0 };
    ['B', 'C'].forEach(function (s) {
      pairs(S.paper.questions, s).forEach(function (p) {
        var pick = chosen(p, s + p.no);
        if (pick && p.alts[pick].some(function (q) { return S.d.steps[q.qId] && S.d.steps[q.qId].touched; })) done[s]++;
      });
    });
    return { a: a, b: done.B, c: done.C };
  }
  // Sections A, B and C sit one under another. Only the section that changed is redrawn.
  function paintPanel(keep, only) {
    var y = window.scrollY, c = counts(), done = { A: c.a, B: c.b, C: c.c };
    ['A', 'B', 'C'].forEach(function (k) {
      var box = S.mount.querySelector('[data-sec="' + k + '"]');
      if ((only && only !== k) || !total(k)) return;
      var shut = !!(S.d.min && S.d.min[k]);
      box.className = 'fbm-sec' + (shut ? ' is-shut' : '');
      box.innerHTML = '<button type="button" class="fbm-sec__head" data-min="' + k + '" aria-expanded="' + !shut + '">' +
        '<span>Section ' + k + ' \u00b7 ' + done[k] + '/' + total(k) + ' done</span><span>' + (shut ? 'Open \u25bc' : 'Minimize \u25b2') + '</span></button>' +
        (shut ? '' : '<div class="fbm-sec__body">' + (k === 'A' ? panelA() : panelPairs(k)) +
          '<button type="button" class="btn btn--secondary fbm-big" data-min="' + k + '">Minimize Section ' + k + ' \u25b2</button></div>');
    });
    if (keep) window.scrollTo(0, y);
  }
  // Smooth open/close of a section body. Only the part on screen is animated, so long sections stay smooth.
  function slide(body, open, done) {
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var h = Math.min(body.getBoundingClientRect().height, window.innerHeight);
    if (still || !body.animate || h < 8) { done(); return; }
    var ended = false, from = { height: '0px', opacity: 0 }, to = { height: h + 'px', opacity: 1 };
    body.style.overflow = 'hidden';
    function end() { if (ended) return; ended = true; done(); body.style.overflow = ''; anim.cancel(); }
    var anim = body.animate(open ? [from, to] : [to, from], { duration: open ? 420 : 340, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
    anim.onfinish = end;
    setTimeout(end, 800); // in case the finish event never comes (tab in background)
  }
  // Close or open one section card, then keep its heading in view below the timer bar.
  function toggleSec(k) {
    if (S.moving) return;
    var session = S, box = S.mount.querySelector('[data-sec="' + k + '"]');
    S.d.min = S.d.min || {};
    var closing = !S.d.min[k];
    function redraw() {
      session.d.min[k] = closing;
      save();
      paintPanel(false, k);
      var over = box.getBoundingClientRect().top - session.mount.querySelector('.fbm-bar').getBoundingClientRect().bottom - 8;
      if (over < 0) window.scrollBy(0, over);
    }
    function free() { session.moving = false; }
    S.moving = true;
    if (closing) slide(box.querySelector('.fbm-sec__body'), false, function () { free(); if (S === session) redraw(); });
    else { redraw(); slide(box.querySelector('.fbm-sec__body'), true, free); }
  }
  function clock() {
    if (!S) return;
    var ms = Math.max(0, left()), s = Math.floor(ms / 1000);
    var el = S.mount.querySelector('#fbm-clock');
    if (el) {
      el.textContent = Math.floor(s / 3600) + ':' + ('0' + Math.floor(s / 60) % 60).slice(-2) + ':' + ('0' + s % 60).slice(-2);
      el.classList.toggle('is-low', ms < 600000);
    }
    if (ms <= 0 && !S.d.pending && !S.sending) submit(true);
  }
  function run() {
    S.mount.innerHTML = '<div class="bb-paper-sheet fbm">' +
      '<div class="fbm-bar"><button type="button" class="btn btn--tertiary btn--sm" data-act="exit">‹ Exit</button><span id="fbm-clock" role="timer"></span>' +
      '<button type="button" class="btn btn--primary btn--sm" data-act="submit">Submit</button></div>' +
      '<div data-sec="A"></div><div data-sec="B"></div><div data-sec="C"></div>' +
      '<button type="button" class="btn btn--primary fbm-big" data-act="submit">Submit paper</button></div>';
    S.mount.onclick = onClick;
    S.mount.onchange = onPosition;
    if (global.ExamKit) global.ExamKit.dragSort(S.mount, {
      item: '.fbm-step',
      canDrag: function (li) { return !!S && !S.d.pending && !S.sending && !li.classList.contains('fbm-step--gone') && !!li.closest('.fbm-steps'); },
      onDrop: function (li, index) {
        if (!S || S.d.pending || S.sending) return;
        var qid = li.closest('.fbm-steps').dataset.qid, id = li.dataset.sid;
        var q = S.paper.questions.filter(function (x) { return x.qId === qid; })[0];
        var st = stepsState(q), at = st.order.indexOf(id);
        if (at < 0 || at === index) return;
        st.order.splice(at, 1); st.order.splice(index, 0, id);
        st.touched = true; S.d.steps[qid] = st; save();
        paintPanel(true, li.closest('[data-sec]').getAttribute('data-sec'));
      }
    });
    // keep the timer bar just below the app's own sticky header
    var bar = S.mount.querySelector('.fbm-bar');
    var head = [].filter.call(document.querySelectorAll('header, .topbar, .app-header, .navbar'), function (h) {
      var cs = getComputedStyle(h); return (cs.position === 'sticky' || cs.position === 'fixed') && h.getBoundingClientRect().top < 2 && h.offsetHeight < 140;
    })[0];
    if (head) bar.style.top = head.offsetHeight + 'px';
    paintPanel();
    clock();
    S.tick = setInterval(clock, 1000);
    if (S.d.pending) submit(true);
  }
  function onClick(e) {
    var b = e.target.closest('button'); if (!b || !S) return;
    if (S.d.pending && b.dataset.act !== 'exit' && b.dataset.act !== 'submit' && !b.dataset.min) return; // time is up / waiting to send
    if (b.dataset.act === 'exit') { exitPaper(); return; }
    if (b.dataset.act === 'submit') { submit(false); return; }
    if (b.dataset.min) { toggleSec(b.dataset.min); return; }
    var sec = b.closest('[data-sec]');
    sec = sec && sec.getAttribute('data-sec');
    if (b.dataset.mcq) {
      var q = b.dataset.mcq;
      if (String(S.d.ans[q]) === b.dataset.i) delete S.d.ans[q]; else S.d.ans[q] = Number(b.dataset.i);
      save(); paintPanel(true, sec); return;
    }
    if (b.dataset.pick) { S.d.pick[b.dataset.pick] = b.dataset.alt; save(); paintPanel(true, sec); return; }
    if (b.dataset.op) {
      var box = b.closest('.fbm-steps'), qid = box.dataset.qid;
      var question = S.paper.questions.filter(function (x) { return x.qId === qid; })[0];
      var st = stepsState(question), li = b.closest('li'), id = li && li.dataset.sid, op = b.dataset.op;
      var i = st.order.indexOf(id);
      if (op === 'clear') { delete S.d.steps[qid]; save(); paintPanel(true, sec); return; }
      if (op === 'up' && i > 0) st.order.splice(i - 1, 0, st.order.splice(i, 1)[0]);
      if (op === 'down' && i >= 0 && i < st.order.length - 1) st.order.splice(i + 1, 0, st.order.splice(i, 1)[0]);
      if (op === 'del' && i >= 0) { st.order.splice(i, 1); st.removed.push(id); }
      if (op === 'restore') { st.removed.splice(st.removed.indexOf(id), 1); st.order.push(id); }
      st.touched = true; S.d.steps[qid] = st; save(); paintPanel(true, sec);
    }
  }

  // A step number typed in its box moves the step to that position.
  function onPosition(e) {
    var box = e.target;
    if (!S || !box.classList || !box.classList.contains('ek-pos')) return;
    if (S.d.pending || S.sending) { box.value = box.dataset.was; return; }
    var qid = box.closest('.fbm-steps').dataset.qid, id = box.closest('li').dataset.sid;
    var q = S.paper.questions.filter(function (x) { return x.qId === qid; })[0];
    var st = stepsState(q), at = st.order.indexOf(id), to = Number(box.value), n = st.order.length;
    if (!Number.isInteger(to) || to < 1 || to > n) { box.value = box.dataset.was; toast('Type a number from 1 to ' + n + '.', 'error'); return; }
    if (at < 0 || to - 1 === at) return;
    st.order.splice(at, 1); st.order.splice(to - 1, 0, id);
    st.touched = true; S.d.steps[qid] = st; save();
    var sec = box.closest('[data-sec]').getAttribute('data-sec'), session = S;
    // Redraw a moment later, so a tap on another button that ended the typing is not lost.
    setTimeout(function () { if (S === session) paintPanel(true, sec); }, 250);
  }
  function answers() {
    var out = {};
    Object.keys(S.d.ans).forEach(function (k) { out[k] = S.d.ans[k]; });
    ['B', 'C'].forEach(function (s) {
      pairs(S.paper.questions, s).forEach(function (p) {
        var pick = chosen(p, s + p.no);
        if (!pick) return;
        p.alts[pick].forEach(function (q) { var st = S.d.steps[q.qId]; if (st && st.touched && st.order.length) out[q.qId] = st.order; });
      });
    });
    return out;
  }
  // The first question the student has not answered: an MCQ, or a B/C question (all parts of the chosen OR side).
  function firstLeft() {
    var list = sorted(S.paper.questions).filter(function (q) { return q.type === 'mcq'; });
    for (var i = 0; i < list.length; i++) {
      if (S.d.ans[list[i].qId] === undefined) return { sec: 'A', find: '[data-mcq="' + list[i].qId + '"]', name: 'Section A, Q' + (i + 1) };
    }
    var out = null;
    ['B', 'C'].forEach(function (s) {
      pairs(S.paper.questions, s).forEach(function (p) {
        var pick = chosen(p, s + p.no);
        if (!out && !(pick && p.alts[pick].every(function (q) { var st = S.d.steps[q.qId]; return st && st.touched && st.order.length; }))) {
          out = { sec: s, find: '#fbm-' + s + p.no, name: 'Section ' + s + ', Q' + p.no };
        }
      });
    });
    return out;
  }
  // Opens that section if it is shut and brings the question under the timer bar.
  function goTo(t) {
    if (S.d.min && S.d.min[t.sec]) { S.d.min[t.sec] = false; save(); paintPanel(false, t.sec); }
    var el = S.mount.querySelector(t.find);
    if (!el) return;
    el = el.closest('.fbm-q') || el;
    window.scrollBy(0, el.getBoundingClientRect().top - S.mount.querySelector('.fbm-bar').getBoundingClientRect().bottom - 8);
  }
  function submit(auto) {
    if (!S || S.sending) return;
    if (!auto) {
      var c = counts();
      // When time is up the paper still goes as it is (auto); before that every question must be answered.
      var todo = left() > 0 && firstLeft();
      if (todo) {
        toast('Answer all questions first. Left: ' + todo.name + ' (done: A ' + c.a + '/' + total('A') + ', B ' + c.b + '/' + total('B') + ', C ' + c.c + '/' + total('C') + ').', 'error');
        goTo(todo);
        return;
      }
      if (!window.confirm('Attempted: Section A ' + c.a + '/' + total('A') + ', B ' + c.b + '/' + total('B') + ', C ' + c.c + '/' + total('C') + '.\nSubmit now? You cannot change these answers afterwards.')) return;
    }
    S.sending = true;
    var paperId = S.paper.paperId, hooks = S.hooks, key = S.key, pcKey = S.pcKey;
    var send = hooks.submit || Api.bossBattle.submit;
    send(paperId, answers()).then(function () {
      lsDel(key); lsDel(pcKey); lsDel(PFX + 'data:' + paperId); stop(); toast('Paper submitted. Your result is ready.', 'success'); hooks.onDone(paperId);
    }).catch(function (err) {
      if (!S) return;
      S.sending = false;
      if (/already submitted/i.test((err && err.message) || '')) { lsDel(key); stop(); hooks.onDone(paperId); return; }
      if (err && err.isNetworkError) {
        // Only a time-up paper is frozen and re-sent; an early submit stays editable.
        if (left() <= 0) { S.d.pending = true; save(); clearTimeout(S.retry); S.retry = setTimeout(function () { submit(true); }, 15000); }
        toast('No internet. Your answers are saved' + (S.d.pending ? ' and will be sent automatically.' : '; press Submit again when online.'), 'error');
        return;
      }
      toast((err && err.message) || 'Could not submit. Please try again.', 'error');
    });
  }

  /* ---------- result: marks first, then the unlocked solutions ---------- */
  function renderResult(sub, paper, mount, hooks) {
    if (isWeek(paper)) return renderWeekResult(sub, paper, mount, hooks);
    var by = {}; (sub.items || []).forEach(function (it) { by[it.qId] = it; });
    var sec = { A: [0, secMarks(paper.questions, 'A')], B: [0, secMarks(paper.questions, 'B')], C: [0, secMarks(paper.questions, 'C')] };
    paper.questions.forEach(function (q) { var it = by[q.qId]; if (it && it.awardedMarks != null && sec[q.section]) sec[q.section][0] += Number(it.awardedMarks); });
    var head = '<div class="bb-paper-sheet fbm"><button type="button" class="btn btn--tertiary btn--sm" data-act="back">‹ Back to Arena</button>' +
      '<h2 class="fbm-title">' + esc(paper.title) + '</h2>';
    if (!sub.graded) {
      mount.innerHTML = head + '<p class="fbm-scenario">Your paper is submitted. The result is not ready yet; your teacher will check it.</p></div>';
    } else {
      var pct = Math.round(Number(sub.awardedMarks) / Number(sub.totalMarks || 100) * 100);
      var body = solutions(paper, by);
      mount.innerHTML = head +
        '<div class="fbm-score"><strong>' + r2(sub.awardedMarks) + '</strong> / ' + esc(sub.totalMarks) + ' <span>' + pct + '%</span></div><span class="bb-result-score" hidden></span>' +
        '<table class="fbm-pattern"><tr><th>Section A</th><th>Section B</th><th>Section C</th></tr><tr>' +
        ['A', 'B', 'C'].map(function (k) { return '<td>' + r2(sec[k][0]) + ' / ' + sec[k][1] + '</td>'; }).join('') + '</tr></table>' +
        (sub.overallFeedback ? '<div class="fbm-why">' + html(sub.overallFeedback) + '</div>' : '') +
        body + '</div>';
    }
    mount.onclick = function (e) { if (e.target.closest('[data-act="back"]')) hooks.onBack(); };
    hooks.showView('bb-result-view');
  }
  function r2(x) { return Math.round(x * 100) / 100; }
  function solutions(paper, by) {
      var body = '', n = 0;
      sorted(paper.questions).forEach(function (q) {
        var it = by[q.qId]; if (!it) return;
        if (q.type === 'mcq') {
          n++;
          var mine = (it.yourAnswer === '' || it.yourAnswer == null) ? null : Number(it.yourAnswer);
          body += (q.split ? '<div class="fbm-scenario">' + html(q.split) + '</div>' : '') +
            '<div class="fbm-q"><h3 class="fbm-qno">A · Q' + n + ' · ' + r2(it.awardedMarks) + ' / ' + q.marks + '</h3><div class="fbm-qtext">' + html(q.text) + '</div>' +
            q.options.map(function (o, i) {
              var cls = i === Number(it.correctIndex) ? ' is-right' : (i === mine ? ' is-wrong' : '');
              return '<div class="fbm-opt' + cls + '"><b>' + 'ABCD'[i] + '</b><span>' + html(o) + '</span>' + (i === mine ? '<i>your answer</i>' : '') + '</div>';
            }).join('') +
            (it.correction ? '<div class="fbm-why">' + html(it.correction) + '</div>' : '') + '</div>';
        } else {
          var skipped = !it.yourSteps || !it.yourSteps.length;
          var sol = String(it.modelAnswer || '').split('\n').filter(Boolean);
          var label = q.section + ' · Q' + q.group + ' · ' + (altOf(q) === 'A' ? 'first' : 'OR') + ' question' + (subOf(q) ? ' (' + subOf(q) + ')' : '');
          body += '<div class="fbm-q"><h3 class="fbm-qno">' + esc(label) + (skipped ? ' · not attempted' : ' · ' + r2(it.awardedMarks) + ' / ' + q.marks) + '</h3>' +
            '<div class="fbm-qtext">' + html(q.text) + '</div>' +
            (skipped ? '' : '<h4>Your steps</h4><ol class="fbm-list">' + it.yourSteps.map(function (s) {
              var ok = sol.indexOf(s.text) >= 0;
              return '<li class="fbm-step ' + (ok ? 'is-right' : 'is-wrong') + '"><div class="fbm-step__text">' + html(s.text) + '</div><div class="fbm-step__btns">' + (ok ? '✓ belongs to the solution' : '✗ wrong step') + '</div></li>';
            }).join('') + '</ol>' + (it.correction ? '<div class="fbm-why">' + html(it.correction) + '</div>' : '')) +
            '<details class="fbm-sol"><summary>Show correct solution</summary><ol class="fbm-list">' + sol.map(function (l) { return '<li class="fbm-step"><div class="fbm-step__text">' + html(l) + '</div></li>'; }).join('') + '</ol></details></div>';
        }
      });
      return body;
  }
  function renderWeekResult(sub, paper, mount, hooks) {
    var sec = sub.sections || {}, by = {};
    (sub.items || []).forEach(function (it) { by[it.qId] = it; });
    mount.innerHTML = '<div class="bb-paper-sheet fbm"><button type="button" class="btn btn--tertiary btn--sm" data-act="back">‹ Back to the chapter</button>' +
      '<h2 class="fbm-title">' + esc(paper.title) + '</h2>' +
      '<div class="fbm-score"><strong>' + r2(sub.awardedMarks) + '</strong> / ' + esc(sub.totalMarks) + ' <span>' + (sub.passed ? 'Passed ✓' : 'Not passed') + '</span></div>' +
      '<table class="fbm-pattern"><tr><th>Section A</th><th>Section B</th><th>Section C</th></tr><tr><td>' + r2(sec.A || 0) + ' / 16</td><td>' + r2(sec.B || 0) + ' / 8</td><td>' + r2(sec.C || 0) + ' / 6</td></tr></table>' +
      (sub.hidden ? '<p class="fbm-scenario">You need ' + esc(sub.passMarks) + ' marks to pass. Revise this week and try again. Solutions open when you pass.</p>' : '') +
      (!sub.passed && hooks.onRetake ? '<button type="button" class="btn btn--primary fbm-big" data-act="retake">Try again</button>' : '') +
      solutions(paper, by) + '</div>';
    mount.onclick = function (e) {
      if (e.target.closest('[data-act="back"]')) hooks.onBack();
      else if (e.target.closest('[data-act="retake"]')) hooks.onRetake();
    };
    hooks.showView('bb-result-view');
  }
  function discard(sid, pid) { lsDel(PFX + sid + ':' + pid); lsDel(PFX + 'pc:' + sid + ':' + pid); lsDel(PFX + 'data:' + pid); }
  function tryOffline(paperId, hooks, mount) {
    var data = lsGet(PFX + 'data:' + paperId);
    if (!data) return false;
    start(data, hooks, mount);
    return true;
  }

  global.BossFbmExam = { isPaper: isPaper, isResult: isResult, cardNote: cardNote, start: start, stop: stop, renderResult: renderResult, discard: discard, tryOffline: tryOffline };
})(window);
