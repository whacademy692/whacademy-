/**
 * courses.js - W.H. Academy - the "Courses" tab engine.
 *   courses.html            one card for each enrolled subject
 *   courses.html#s-phys     chapter cards of that subject
 *   courses.html#1          chapter 1: weeks, days, week tests
 *   courses.html#1-d3       study day 3: notes, video, questions with solutions, game
 * A day has `groups` (questions from Exercise Solutions), or `read` (notes sections) and `anims` (animations).
 *   courses.html#1-t2       a week test (opens when that week's steps are done)
 * Content is data only (course-registry.js). Questions and solutions come from the Exercise Solutions files and are
 * drawn by ex-hub.js (window.WHAExRender). Progress is kept on this device and synced to the account (student/courseProgress).
 */
(function () {
  'use strict';
  var groups = [], cur = null, plan = '', store = { s: {}, n: {} }, storeKey = '', baseKey = '', renderNo = 0;
  var weekPapers = []; // week test papers on the server (30 marks, 40 minutes)
  // Classes whose Mathematics course has week papers. Class 9 opens without finishing the week's steps
  // while the papers are being tested (Rehan's rule: add a lock only when he asks).
  var WEEK_CLASSES = { '9': { open: true }, '11': { open: false } };
  function weekRule() { return cur && cur.key === 'math' ? WEEK_CLASSES[String(cur.classLevel)] : null; }
  function weekOf(ch, w) { return weekRule() ? weekPapers.filter(function (p) { return p.chapter === ch.n && (!w || p.week === w); }) : []; }
  var owner = '', syncTimer = 0, shown = '';
  // Each subject keeps its own progress, on this device and on the account.
  var subs = {}, SERVER = { math: 'math', phys: 'physics' };

  function el(tag, attrs, kids) { return Utils.createEl(tag, attrs || {}, (kids || []).filter(Boolean)); }
  function read(key) {
    var v;
    try { v = JSON.parse(localStorage.getItem(key) || '') || {}; } catch (e) { v = {}; }
    v.s = v.s || {}; v.n = v.n || {};
    return v;
  }
  function load() { store = read(storeKey); }
  function put(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  function write() { put(storeKey, store); }
  // Math keeps the old key, so progress saved before other subjects arrived is still there.
  function sub(g) {
    subs[g.key] = subs[g.key] || { course: g.classLevel + ':' + SERVER[g.key], key: baseKey + (g.key === 'math' ? '' : ':' + g.key), onServer: {}, syncing: false };
    return subs[g.key];
  }
  function use(g) { cur = g; storeKey = sub(g).key; load(); }
  // address prefix: the first subject needs none, so old links keep working
  function pre() { return cur === groups[0] ? '' : cur.key + '-'; }
  function save() { write(); syncSoon(2000); }

  /* ---- keep the same progress on every device ---- */
  function unsent(u) {
    var out = [], v = read(u.key);
    ['s', 'n'].forEach(function (t) {
      Object.keys(v[t]).forEach(function (k) { if (!u.onServer[t + ':' + k]) out.push(t + ':' + k); });
    });
    return out;
  }
  function syncSoon(ms) { clearTimeout(syncTimer); syncTimer = setTimeout(sync, ms); }
  // Sends what the server does not have yet and takes what other devices added. Offline or an error: the course
  // keeps working from this device and the next sync sends it.
  function sync() { groups.forEach(syncOne); }
  function syncOne(g) {
    var u = sub(g);
    if (u.syncing) return;
    u.syncing = true;
    var add = unsent(u);
    Api.request('student/courseProgress', { course: u.course, owner: owner, add: add }).then(function (d) {
      u.syncing = false;
      if (!d || !d.items || d.mismatch) return;
      add.forEach(function (x) { u.onServer[x] = 1; }); // sent once per visit, even one the server would not keep
      var v = read(u.key), news = false;
      d.items.forEach(function (x) {
        u.onServer[x] = 1;
        var t = x.charAt(0), k = x.slice(2);
        if ((t === 's' || t === 'n') && !v[t][k]) { v[t][k] = 1; news = true; }
      });
      if (news) {
        put(u.key, v);
        if (storeKey === u.key) load();
        if (shown === 'list') { var y = window.scrollY; render(); window.scrollTo(0, y); } // an open day or test stays
      }
      if (add.length && unsent(u).length) syncSoon(2000); // marked while the request was on its way
    }).catch(function () { u.syncing = false; });
  }
  function anyUnsent() { return groups.some(function (g) { return unsent(sub(g)).length > 0; }); }

  /* ---- progress ---- */
  function qid(g, q) { return g.ex + ':' + q; }
  // Animations are a Max-plan feature: other plans see them locked, and they are not counted in progress.
  function canAnim() { return plan !== 'Basic' && plan !== 'Plus'; }
  function dayQ(ch, d) {
    var out = [];
    (d.groups || []).forEach(function (g) { g.q.forEach(function (q) { out.push(ch.n + '/' + qid(g, q)); }); });
    if (canAnim()) (d.anims || []).forEach(function (a) { out.push(ch.n + '/a:' + a.id); });
    return out;
  }
  function theoryOf(ch, g) {
    var out = [];
    try {
      window.WHA_EXSOL.classes['11'].math.chapters.forEach(function (c) {
        if (c.n !== ch.n) return;
        var key = g.ex === 'r' ? 'rev' : g.ex; // the review is 'rev' in ex-registry
        c.exercises.forEach(function (e) { if (e.key === key) out = e.theory || []; });
      });
    } catch (e) { /* no notes links */ }
    return out;
  }
  function dayNotes(ch, d) {
    var seen = {}, out = [];
    if (d.read) return d.read;
    d.groups.forEach(function (g) { theoryOf(ch, g).forEach(function (t) { if (!seen[t.href]) { seen[t.href] = 1; out.push(t); } }); });
    if (!out.length) { // a review day with no section links: offer the whole chapter's notes
      try {
        window.WHA_EXSOL.classes['11'].math.chapters.forEach(function (c) {
          if (c.n === ch.n && c.notes) out.push({ label: 'Chapter notes', href: c.notes });
        });
      } catch (e) { /* no notes links */ }
    }
    return out;
  }
  function count(days, ch) {
    var total = 0, done = 0, notes = {};
    days.forEach(function (d) {
      dayQ(ch, d).forEach(function (k) { total++; if (store.s[k]) done++; });
      dayNotes(ch, d).forEach(function (t) { notes[t.href] = 1; });
    });
    Object.keys(notes).forEach(function (h) { total++; if (store.n[h]) done++; });
    return { total: total, done: done, pc: total ? Math.floor(100 * done / total) : 0 };
  }
  function weekDays(ch, w) { return ch.days.filter(function (d) { return d.week === w; }); }
  function bar(c) {
    return el('div', { class: 'co-bar' }, [
      el('span', { class: 'co-bar__track', 'aria-hidden': 'true' }, [el('span', { class: 'co-bar__fill', style: 'width:' + c.pc + '%' })]),
      el('span', { class: 'co-bar__t', text: c.pc + '% done' })
    ]);
  }
  function link(text, href, cls, newTab) {
    var a = el('a', { class: 'co-btn ' + (cls || ''), href: href, text: text });
    if (newTab) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }

  /* ---- plan ---- */
  // Basic: the first chapter. Plus: the first half (plusUpTo in course-registry.js). Max, or an unknown plan: all
  // (same rule as Plan in router.js).
  function allowed(ch, g) {
    if (plan === 'Basic') return ch.n === 1;
    if (plan === 'Plus') return ch.n <= g.plusUpTo;
    return true;
  }
  function upgradeBox() {
    var g = groups[0], two = groups.length > 1;
    var half = groups.map(function (x) { return (two ? x.name + ': ' : '') + 'Chapters 1 to ' + x.plusUpTo; }).join(', ');
    var box = el('div', { class: 'co-up', role: 'note' }, [
      el('h3', { text: 'Want the full book course?' }),
      el('p', { text: plan === 'Basic'
        ? 'Your Basic plan includes the Chapter 1 course. Plus includes ' + half + ', and Max the full book.'
        : 'Your Plus plan includes ' + half + '. Max includes the full book.' }),
      g.chapters.every(function (ch) { return ch.days; }) ? null
        : el('p', { class: 'co-note', text: 'Chapters are being added one by one. A chapter marked “Coming soon” is not ready on any plan yet.' })
    ]);
    var list = el('ul');
    box.appendChild(list);
    box.appendChild(link('See upgrade options', 'upgrade.html', 'co-btn--go'));
    var money = function (n) { return '₨' + Number(n || 0).toLocaleString('en-US'); };
    Api.request('student/upgradeStatus', {}).then(function (s) {
      (s.options || []).filter(function (o) { return o.direction === 'up'; }).forEach(function (o) {
        var more = Number(o.newFee) - Number(s.currentFee);
        list.appendChild(el('li', { text: o.tier + ': ' + money(more) + ' more a month, new fee ' + money(o.newFee) + '. Pay now ' + money(o.dueNow) + '.' }));
      });
    }).catch(function () { /* the upgrade page shows the fees */ });
    return box;
  }

  /* ---- views ---- */
  // First screen: one card for each enrolled subject (the same cards as Animations and Exercise Solutions).
  // "#s-phys" opens that subject's chapters.
  function hasLocked(g) { return g.chapters.some(function (ch) { return !allowed(ch, g); }); }
  function subjectHash(g) { return window.WHAHub ? 's-' + g.key : ''; }
  function subjectList() {
    return window.WHAHub.subjectCards(groups.map(function (g) {
      use(g);
      var ready = g.chapters.filter(function (ch) { return ch.days; });
      var days = [], total = 0, done = 0;
      ready.filter(function (ch) { return allowed(ch, g); }).forEach(function (ch) {
        var c = count(ch.days, ch); total += c.total; done += c.done; days.push(ch.n);
      });
      var a = { math: 'math', phys: 'physics', chem: 'chemistry', bio: 'biology' }[g.key];
      return {
        key: g.key, name: g.name,
        meta: 'Class ' + g.classLevel + ' · ' + ready.length + (ready.length === 1 ? ' chapter ready' : ' chapters ready'),
        note: !ready.length ? 'Coming soon' : !days.length ? '🔒 Upgrade needed' : (total ? Math.floor(100 * done / total) : 0) + '% done',
        style: (a ? '--subject-accent: var(--subject-' + a + '-primary); --subject-accent-tint: var(--subject-' + a + '-secondary);' : '') + '--acc:var(--subject-accent, var(--color-brand-ink));',
        open: function () { location.hash = 's-' + g.key; }
      };
    }));
  }
  function home() {
    var picked = groups.filter(function (g) { return location.hash === '#s-' + g.key; })[0];
    if (!picked && window.WHAHub) return [el('p', { class: 'co-note', text: 'Pick a subject.' }), subjectList()];
    var out = picked ? [back('All subjects', '')] : [];
    (picked ? [picked] : groups).forEach(function (g) { use(g); out = out.concat(section(g)); });
    if ((picked ? [picked] : groups).some(hasLocked)) out.push(upgradeBox());
    return out;
  }
  function section(g) {
    var cards = g.chapters.map(function (ch) {
      var ready = !!ch.days, may = allowed(ch, g), open = ready && may;
      var kids = [
        el('span', { class: 'co-card__n', text: 'Chapter ' + ch.n }),
        el('span', { class: 'co-card__t', text: ch.title }),
        el('span', { class: 'co-card__m', text: ch.weeks + (ch.weeks === 1 ? ' week' : ' weeks') })
      ];
      if (open) kids.push(bar(count(ch.days, ch)));
      kids.push(el('span', { class: 'co-card__s', text: !may ? (ready ? '🔒 Upgrade needed' : '🔒 Upgrade needed · Coming soon') : ready ? 'Open course →' : 'Coming soon' }));
      var card = el('button', { class: 'co-card' + (open ? '' : ' is-off'), type: 'button' }, kids);
      var to = (g === groups[0] ? '' : g.key + '-') + ch.n;
      if (open) card.addEventListener('click', function () { location.hash = to; });
      else card.disabled = true;
      return card;
    });
    return [
      el('h2', { class: 'co-h', text: g.name + ' · Class ' + g.classLevel }),
      el('div', { class: 'co-grid' }, cards)
    ];
  }
  function back(text, hash) {
    var b = el('button', { class: 'co-back', type: 'button', text: '← ' + text });
    b.addEventListener('click', function () { location.hash = hash; });
    return b;
  }
  function chapter(ch) {
    var all = count(ch.days, ch);
    var out = [
      back('All chapters', subjectHash(cur)),
      el('h2', { class: 'co-h', text: (groups.length > 1 ? cur.name + ' · ' : '') + 'Chapter ' + ch.n + ' · ' + ch.title }),
      bar(all),
      el('p', { class: 'co-note', text: 'About 2 hours a day, Monday to Friday. Saturday is for ' + (ch.weekTests || weekOf(ch).length ? 'tests' : 'revision') + '. You may study on any day and go faster.' }),
      el('div', { class: 'co-row' }, [
        link('Basic games', ch.game, ''),
        (plan !== 'Basic' && plan !== 'Plus') ? link('Advanced games', 'advanced-games.html', '')
          : link('🔒 Advanced games (Max plan): upgrade', 'upgrade.html', '')
      ])
    ];
    var weeks = [];
    ch.days.forEach(function (d) { if (weeks.indexOf(d.week) === -1) weeks.push(d.week); });
    weeks.forEach(function (w) {
      var c = count(weekDays(ch, w), ch);
      out.push(el('h3', { class: 'co-wk', text: 'Week ' + w }));
      out.push(el('div', { class: 'co-days' }, weekDays(ch, w).map(function (d) {
        var i = ch.days.indexOf(d) + 1, dc = count([d], ch);
        var b = el('button', { class: 'co-day' + (dc.pc === 100 ? ' is-done' : ''), type: 'button' }, [
          el('span', { class: 'co-day__d', text: 'Day ' + i + ' · ' + d.day }),
          el('span', { class: 'co-day__t', text: d.title }),
          el('span', { class: 'co-day__m', text: (d.anims ? dayNotes(ch, d).length + ' to read · ' + d.anims.length + ' animations' + (canAnim() ? '' : ' 🔒') : dayQ(ch, d).length + ' questions') + ' · ' + (dc.pc === 100 ? 'Done ✓' : dc.pc + '% done') })
        ]);
        b.addEventListener('click', function () { location.hash = pre() + ch.n + '-d' + i; });
        return b;
      })));
      weekOf(ch, w).forEach(function (p) { out.push(paperCard(ch, p, c)); });
      if (ch.weekTests) out.push(el('div', { class: 'co-tests' }, [el('p', { class: 'co-tests__h', text: 'Saturday: Week ' + w + ' practice MCQs' })].concat(
        (ch.weekTests[String(w)] || []).map(function (t) {
          var open = c.done === c.total;
          var b = el('button', { class: 'co-btn' + (open ? ' co-btn--go' : ''), type: 'button', text: (open ? '' : '🔒 ') + t.title + ' (' + t.count + ' MCQs)' });
          if (open) b.addEventListener('click', function () { location.hash = ch.n + '-t' + t.key; });
          else b.disabled = true;
          return b;
        }),
        c.done === c.total ? [] : [el('p', { class: 'co-note', text: 'Opens after you read this week’s notes and open the solution of every question (' + (c.total - c.done) + ' steps left).' })]
      )));
    });
    var complete = all.done === all.total;
    out.push(el('div', { class: 'co-up' }, [
      el('h3', { text: 'Chapter Boss Battle' }),
      el('p', { text: !ch.weekTests ? 'Test yourself on this chapter in Boss Battle.'
        : plan === 'Basic' ? 'Take the Easy paper when you are ready.'
        : weekPapers.some(function (p) { return p.chapter === ch.n && !p.passed; }) ? 'The Easy paper is open. To open Medium and Hard, finish every step of this chapter and pass its week tests.'
        : complete ? 'Your Easy, Medium and Hard papers are open.'
        : 'The Easy paper is open now. Finish every step of this chapter to open the Medium and Hard papers.' }),
      link('Go to Boss Battle', 'boss-battle.html', 'co-btn--go')
    ]));
    return out;
  }
  function day(ch, i, box, token) {
    var d = ch.days[i - 1], R = window.WHAExRender;
    var prog = el('div', {}, [bar(count([d], ch))]);
    function refresh() { prog.textContent = ''; prog.appendChild(bar(count([d], ch))); }
    var notes = el('div', { class: 'co-row' }, dayNotes(ch, d).map(function (t) {
      var a = link((store.n[t.href] ? '✓ ' : '') + t.label, t.href, 'co-btn--note', true);
      a.addEventListener('click', function () { store.n[t.href] = 1; save(); a.textContent = '✓ ' + t.label; refresh(); });
      return a;
    }));
    var video = d.video && /^https:\/\/(www\.youtube\.com|youtu\.be)\//.test(d.video)
      ? link('▶ Watch the lecture', d.video, 'co-btn--go', true)
      : el('p', { class: 'co-note', text: 'Video lecture coming soon.' });
    var groups = d.groups || [];
    var list = el('div', { class: 'ex-list' }, groups.length ? [el('p', { class: 'co-note', text: 'Loading questions…' })] : []);
    var solved = d.anims && d.anims.length ? [
      el('h3', { class: 'co-wk', text: '3. Watch it solved, step by step' }),
      canAnim() ? null : el('p', { class: 'co-note', text: 'Animations are part of the Max plan. Your progress counts the notes.' }),
      el('div', { class: 'co-row' }, d.anims.map(function (x) {
        if (!canAnim()) return link('🔒 ' + x.label, 'upgrade.html', '');
        var key = ch.n + '/a:' + x.id;
        var a = link((store.s[key] ? '✓ ' : '') + x.label, 'anim-player.html?a=' + encodeURIComponent(x.id), 'co-btn--note', true);
        a.addEventListener('click', function () { store.s[key] = 1; save(); a.textContent = '✓ ' + x.label; refresh(); });
        return a;
      }))
    ] : [];
    var nav = el('div', { class: 'co-row' }, [
      i > 1 ? link('← Day ' + (i - 1), '#' + pre() + ch.n + '-d' + (i - 1), '') : null,
      i < ch.days.length ? link('Day ' + (i + 1) + ' →', '#' + pre() + ch.n + '-d' + (i + 1), 'co-btn--go') : link('Back to the chapter', '#' + pre() + ch.n, 'co-btn--go')
    ]);
    [back('Chapter ' + ch.n, pre() + ch.n),
      el('h2', { class: 'co-h', text: 'Day ' + i + ' · Week ' + d.week + ' ' + d.day }),
      el('p', { class: 'co-note', text: d.title }), prog,
      el('h3', { class: 'co-wk', text: '1. Watch' }), video,
      el('h3', { class: 'co-wk', text: '2. Read the notes' }), notes,
      groups.length ? el('h3', { class: 'co-wk', text: '3. Solve, then open the solution' }) : null, list].concat(solved, [
      el('h3', { class: 'co-wk', text: '4. Play' }), el('div', { class: 'co-row' }, [link('Play a chapter game', ch.game, '')]),
      nav]).forEach(function (n) { if (n) box.appendChild(n); });

    if (groups.length) Promise.all(groups.map(function (g) { return R.loadExercise(g.file); })).then(function (files) {
      if (token !== renderNo) return;
      list.textContent = '';
      groups.forEach(function (g, gi) {
        list.appendChild(el('h4', { class: 'co-ex', text: g.label }));
        files[gi].questions.forEach(function (qq) {
          qq.parts.forEach(function (p) {
            var id = qq.n + ':' + (p.part || '');
            if (g.q.indexOf(id) === -1) return;
            var card = R.partCard(qq, p, 'Q' + qq.n + (p.part || ''));
            card.id = 'co-' + g.ex + '-' + id.replace(/[^A-Za-z0-9]/g, '-');
            var chip = card.querySelector('.ex-q__chip');
            if (chip) chip.textContent = 'Q' + qq.n + (p.part ? ' (' + p.part + ')' : '');
            var sol = card.querySelector('details.ex-sol');
            sol.open = false;
            sol.addEventListener('toggle', function () {
              if (!sol.open) return;
              store.s[ch.n + '/' + qid(g, id)] = 1; save(); refresh();
            });
            list.appendChild(card);
          });
        });
      });
    }).catch(function () {
      if (token !== renderNo) return;
      list.textContent = '';
      var b = el('button', { class: 'co-btn co-btn--go', type: 'button', text: 'Try again' });
      b.addEventListener('click', render);
      list.appendChild(el('p', { class: 'co-note', text: 'Could not load the questions. Check your connection.' }));
      list.appendChild(b);
    });
  }
  function test(g, ch, key, box, token) {
    var t = null, week = null;
    Object.keys(ch.weekTests || {}).forEach(function (w) { ch.weekTests[w].forEach(function (x) { if (x.key === key) { t = x; week = Number(w); } }); });
    if (!t) return false;
    var c = count(weekDays(ch, week), ch);
    if (c.done !== c.total) return false;
    box.appendChild(back('Chapter ' + ch.n, String(ch.n)));
    var holder = el('div', {}, [el('p', { class: 'co-note', text: 'Loading test…' })]);
    box.appendChild(holder);
    window.WHAExRender.loadExercise(t.file).then(function (data) {
      if (token !== renderNo) return;
      holder.textContent = '';
      window.WHAExRender.testView(g, ch, t, data).slice(1).forEach(function (n) { if (n) holder.appendChild(n); });
    }).catch(function () { holder.textContent = 'Could not load the test. Check your connection and reload.'; });
    return true;
  }

  /* ---- week test paper ---- */
  function paperCard(ch, p, c) {
    var ready = (weekRule() || {}).open || c.done === c.total || p.attempts > 0;
    var go = el('button', { class: 'co-btn' + (ready ? ' co-btn--go' : ''), type: 'button',
      text: !ready ? '🔒 Start the week test' : p.attempts ? (p.passed ? 'See result and solutions' : 'See result / try again') : 'Start the week test' });
    if (ready) go.addEventListener('click', function () { location.hash = pre() + ch.n + (p.attempts ? '-r' : '-p') + p.week; });
    else go.disabled = true;
    return el('div', { class: 'co-up' }, [
      el('h3', { text: 'Week ' + p.week + ' test paper' }),
      el('p', { text: '30 marks · 40 minutes · 16 MCQs, 4 short, 1 long. Pass mark 18.' }),
      p.attempts ? el('p', { class: 'co-note', text: 'Best: ' + p.best + ' / 30 · ' + (p.passed ? 'Passed ✓' : 'Not passed yet') }) : null,
      ready ? null : el('p', { class: 'co-note', text: 'Opens after you finish this week’s steps.' }),
      go
    ]);
  }
  function loadPapers() {
    return Api.request('student/weekTest/list', {}).then(function (d) { weekPapers = (d && d.papers) || []; }).catch(function () { /* no papers shown */ });
  }
  function paper(ch, week, mode, box, token) {
    var p = weekOf(ch, week)[0];
    if (!p || p.lock || !window.BossFbmExam) return false;
    var mount = el('div', {}, [el('p', { class: 'co-note', text: 'Loading test…' })]);
    box.appendChild(mount);
    var attempt = 0;
    var hooks = {
      showView: function () { window.scrollTo(0, 0); },
      onBack: function () { location.hash = pre() + ch.n; },
      onRetake: function () { location.hash = pre() + ch.n + '-p' + week; },
      submit: function (id, answers) { return Api.request('student/weekTest/submit', { paperId: id, attempt: attempt, answers: answers }); },
      onDone: function () { loadPapers().then(function () { location.hash = pre() + ch.n + '-r' + week; }); }
    };
    var op = mode === 'r' ? 'student/weekTest/result' : 'student/weekTest/paper';
    Api.request(op, { paperId: p.paperId }).then(function (d) {
      if (token !== renderNo) return;
      mount.textContent = '';
      if (mode === 'r') { window.BossFbmExam.renderResult(d.submission, d.paper, mount, hooks); return; }
      attempt = d.attempt;
      window.BossFbmExam.start(d, hooks, mount);
    }).catch(function (e) {
      if (token !== renderNo) return;
      mount.textContent = '';
      mount.appendChild(back('Chapter ' + ch.n, String(ch.n)));
      mount.appendChild(el('p', { class: 'co-note', text: (e && e.message) || 'Could not load the test. Check your connection.' }));
    });
    return true;
  }

  function render() {
    var box = Utils.qs('#co-root');
    if (!box) return;
    var token = ++renderNo;
    if (window.BossFbmExam) window.BossFbmExam.stop(); // the answers stay saved on this device
    box.textContent = '';
    load();
    if (!groups.length) {
      box.appendChild(el('div', { class: 'empty-state' }, [
        el('p', { class: 'empty-state__title', text: 'No course for your class yet' }),
        el('p', { text: 'Courses are ready for Class 9 and Class 11 Mathematics and Physics (Federal Board).' })
      ]));
      return;
    }
    var h = /^#(?:([a-z]+)-)?(\d+)(?:-([dtpr])(\d+))?$/.exec(location.hash || '');
    var g = (h && h[1] && groups.filter(function (x) { return x.key === h[1]; })[0]) || groups[0];
    use(g);
    var m = h && (!h[1] || h[1] === g.key) ? [h[0], h[2], h[3], h[4]] : null;
    var ch = m ? g.chapters.filter(function (c) { return c.n === Number(m[1]) && c.days && allowed(c, g); })[0] : null;
    var add = function (nodes) { nodes.forEach(function (n) { if (n) box.appendChild(n); }); };
    shown = 'list';
    if (!ch) add(home());
    else if (m[2] === 'd' && ch.days[Number(m[3]) - 1]) { shown = 'day'; day(ch, Number(m[3]), box, token); }
    else if (m[2] === 't' && test(g, ch, m[3], box, token)) shown = 'test';
    else if ((m[2] === 'p' || m[2] === 'r') && paper(ch, Number(m[3]), m[2], box, token)) shown = 'paper';
    else add(chapter(ch));
    window.scrollTo(0, 0);
  }

  document.addEventListener('wha:ready', async function () {
    if (Router.currentPageName() !== 'courses.html') return;
    var box = Utils.qs('#co-root');
    var data = null;
    try { data = Storage.getCachedDashboard(); data = data && data.data; } catch (e) { data = null; }
    try {
      if (!data || !data.profile || !data.profile.enrolledScope) {
        data = await Api.dashboard.compose();
        Storage.setCachedDashboard(data);
      }
    } catch (e) { data = null; }
    if (!data || !data.profile) {
      box.textContent = '';
      box.appendChild(el('p', { class: 'co-note', text: 'Could not check your account. Check your connection and reload the page.' }));
      return;
    }
    try { Router.syncCoursesNav(data.profile); } catch (e) { /* menu only */ }
    plan = Plan.normalize(await Plan.get());
    baseKey = 'wha:course:v1:' + (data.profile.studentId || Storage.getStudentId() || 'me');
    function build(enrolled) {
      var scope = window.WHA_Scope.parse(enrolled);
      groups = window.WHA_Scope.allowedSubjects(scope, window.WHA_COURSES).map(function (s) {
        var src = window.WHA_COURSES.classes[String(scope.classLevel)][s.key];
        return { key: s.key, name: s.name, classLevel: scope.classLevel, chapters: s.chapters,
          plusUpTo: src.plusUpTo || Math.floor(s.chapters.length / 2) };
      });
    }
    build(data.profile.enrolledScope);
    owner = String(data.profile.studentId || Storage.getStudentId() || '');
    if (groups.some(function (g) { return g.key === 'math' && !!WEEK_CLASSES[String(g.classLevel)]; })) await loadPapers();
    render();
    sync();
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && anyUnsent()) sync(); else if (document.visibilityState === 'visible') sync(); });
    window.addEventListener('online', sync);
    document.addEventListener('wha:plan', function (e) {
      plan = e.detail.plan;
      build(e.detail.data.profile.enrolledScope);
      if (/^#(?:[a-z]+-)?\d+-/.test(location.hash)) return; // an open day or test stays as it is
      var y = window.scrollY;
      render();
      window.scrollTo(0, y);
    });
    window.addEventListener('hashchange', render);
  });
})();
