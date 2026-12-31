/**
 * boss-battle.js — W.H. Academy
 * The student-facing Boss-Battle tab. Three views inside one page:
 *
 *   LIST     the three level lanes (L1 chapter / L2 subject / L3 class) with
 *            each level's ACTIVE paper, plus a Past Papers shelf.
 *   ATTEMPT  a single paper rendered as an attractive, federal-board-style
 *            form: MCQ options, short-answer boxes (3-4 lines) and long-answer
 *            boxes (8-10 lines). Submitted in-app.
 *   RESULT   the student's own submission — "awaiting result" until a teacher
 *            grades it, then per-question marks + correction feedback.
 *
 * Everything is scoped server-side to the signed-in student's class + subjects
 * (BossBattle.gs), so this file never sends a class or subject.
 */

(function () {

  const esc = (v) => Utils.escapeHtml(v == null ? '' : String(v));

  const LEVEL_META = {
    L1: { label: 'Level 1', tag: 'Chapter', blurb: 'One chapter, one subject.', cls: 'l1' },
    L2: { label: 'Level 2', tag: 'Subject', blurb: 'The whole subject / book.', cls: 'l2' },
    L3: { label: 'Level 3', tag: 'Class',   blurb: 'A combined class-wide paper.', cls: 'l3' }
  };

  // In-memory cache of the paper currently open in the attempt view, so submit
  // can validate against the same question set the student saw.
  let currentPaper = null;

  // ---- view switching ----------------------------------------------------

  function el(id) { return Utils.qs('#' + id); }

  function showView(name) {
    ['bb-skeleton', 'bb-error', 'bb-list-view', 'bb-attempt-view', 'bb-result-view', 'bb-board-view']
      .forEach((v) => { const n = el(v); if (n) n.hidden = (v !== name); });
    const hero = el('bb-hero');
    if (hero) hero.hidden = (name === 'bb-attempt-view'); // give the paper full focus
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showError(message) {
    var errBox = el('bb-error');
    if (errBox) {
      var msgEl = errBox.querySelector('.error-state__message');
      if (msgEl) msgEl.textContent = message || 'Check your connection and try again.';
    }
    showView('bb-error');
  }

  // ---- LIST view ---------------------------------------------------------

  function statusPill(paper) {
    if (!paper.attempted) return '<span class="bb-pill bb-pill--new">New · not attempted</span>';
    if (paper.graded) {
      return '<span class="bb-pill bb-pill--graded">Result: ' + esc(paper.awardedMarks) +
        ' / ' + esc(paper.totalMarks) + '</span>';
    }
    return '<span class="bb-pill bb-pill--pending">Submitted · awaiting result</span>';
  }

  function paperMetaLine(paper) {
    const bits = [];
    if (paper.subject) bits.push(esc(paper.subject));
    if (paper.chapterRef) {
      const chap = String(paper.chapterRef).split('/').pop().replace(/[-_]/g, ' ');
      bits.push(esc(chap));
    }
    bits.push(esc(paper.questionCount) + ' questions');
    bits.push(esc(paper.totalMarks) + ' marks');
    return bits.join('  ·  ');
  }

  // The server decides the lock (and refuses to open a locked paper); this only shows why.
  function lockedPaperCard(paper) {
    const plan = paper.lock.type === 'plan';
    const ch = Number(paper.lock.chapter) || 0; // 0 = the whole course (Full Book papers)
    const note = plan ? (paper.lock.max ? 'Max plan' : 'Plus and Max plans')
      : paper.lock.type === 'week' ? 'Pass the Chapter ' + Number(paper.lock.chapter) + ' week test first'
      : (ch ? 'Finish the Chapter ' + ch + ' course' : 'Finish the whole course') + ' first (' + Number(paper.lock.percent) + '% done)';
    return '' +
      '<article class="bb-paper-card bb-paper-card--locked">' +
        '<div class="bb-paper-card__body">' +
          '<h4 class="bb-paper-card__title">' + esc(paper.title) + '</h4>' +
          '<p class="bb-paper-card__meta">' + paperMetaLine(paper) + '</p>' +
          '<span class="bb-pill bb-pill--locked">🔒 ' + note + '</span>' +
        '</div>' +
        '<a class="btn btn--secondary bb-lock-btn" href="' +
          (plan ? 'upgrade.html">Upgrade to open' : 'courses.html' + (ch ? '#' + ch : '') + '">Go to the course') +
        '</a>' +
      '</article>';
  }

  function activePaperCard(paper) {
    if (paper.lock) return lockedPaperCard(paper);
    const attempted = paper.attempted;
    const btnLabel = !attempted ? 'Enter Battle' : (paper.graded ? 'View result' : 'View submission');
    return '' +
      '<article class="bb-paper-card">' +
        '<div class="bb-paper-card__body">' +
          '<h4 class="bb-paper-card__title">' + esc(paper.title) + '</h4>' +
          '<p class="bb-paper-card__meta">' + paperMetaLine(paper) + '</p>' +
          statusPill(paper) +
          (window.BossFbmExam && paper.timing && paper.timing.variant === 'fbm' ? window.BossFbmExam.cardNote(paper) :
            (window.BossKpkExam ? window.BossKpkExam.cardNote(paper) : '')) +
        '</div>' +
        '<button class="btn ' + (attempted ? 'btn--secondary' : 'btn--primary') + ' bb-open-btn" ' +
          'data-paper-id="' + esc(paper.paperId) + '">' + btnLabel + '</button>' +
      '</article>';
  }

  // Papers are grouped chapter-wise (L2/L3: book-wise).
  const TIER_ORDER = { easy: 0, medium: 1, hard: 2 };
  function tierRank(p) {
    const m = String(p.chapterRef || '').match(/-(easy|hard)$/);
    return TIER_ORDER[m ? m[1] : 'medium'];
  }
  function groupPapers(levelKey, papers) {
    const groups = new Map();
    papers.forEach((p) => {
      const base = String(p.chapterRef || p.subject || '').replace(/-(easy|hard)$/, '');
      const key = levelKey + '|' + (p.subject || '') + '|' + base;
      if (!groups.has(key)) {
        // Titles differ by subject ("Ch 2 Vectors - ...", "... Chapter 2 Vectors · Easy"), so the
        // chapter number also comes from the paper ID (-CH2-); without it the chapter lands in an unnumbered card.
        const titled = String(p.title || '').match(/^Ch\s*(\d+)\s+(.*?)\s+-\s+/) ||
          String(p.title || '').match(/\bChapter\s+(\d+)\s+(.*?)\s*(?:·|$)/i);
        const idNo = /-CH(\d+)(?:-[A-Z0-9]+)?$/i.exec(p.paperId || '');
        const slug = base.split('/').pop().replace(/^fbise-/, '').replace(/[-_]+/g, ' ')
          .replace(/\b[a-z]/g, (c) => c.toUpperCase());
        const full = /full.?book/i.test(base);
        const chNo = levelKey === 'L1' && !full ? (titled ? Number(titled[1]) : (idNo ? Number(idNo[1]) : 0)) : 0;
        groups.set(key, {
          key: key,
          no: chNo || 999,
          name: full ? (p.subject || 'Subject') + ' · Full book' : (chNo ? 'Ch ' + chNo + ' · ' + (titled ? titled[2] : slug) : (slug || p.subject || 'Papers')),
          sub: p.subject || '',
          papers: []
        });
      }
      groups.get(key).papers.push(p);
    });
    const list = Array.from(groups.values());
    list.forEach((g) => g.papers.sort((a, b) => tierRank(a) - tierRank(b) || String(a.title).localeCompare(String(b.title))));
    return list.sort((a, b) => a.sub.localeCompare(b.sub) || a.no - b.no || a.name.localeCompare(b.name));
  }
  function chapterKey(name) { const m = /^Ch\s*(\d+)/i.exec(name || ''); return m ? 'ch' + Number(m[1]) : ''; }
  // Level -> subjects -> chapters (or full book), built from the papers plus the "coming soon" rows.
  function buildTree(levelKey, papers, data) {
    const subjects = new Map();
    function subject(name) {
      const k = String(name || '').trim().toLowerCase();
      if (!subjects.has(k)) subjects.set(k, { key: k, name: name || 'Whole class', chapters: new Map() });
      return subjects.get(k);
    }
    groupPapers(levelKey, papers).forEach((g) => {
      const key = levelKey === 'L1' ? (chapterKey(g.name) || g.key) : 'book';
      const s = subject(g.sub);
      if (!s.chapters.has(key)) s.chapters.set(key, { key: key, no: g.no, name: levelKey === 'L1' ? g.name : 'Full book', papers: [], missing: null });
      const c = s.chapters.get(key);
      c.papers = c.papers.concat(g.papers);
    });
    const soon = window.WHABossMissing ? window.WHABossMissing.list(levelKey, papers, data) : [];
    soon.forEach((m) => {
      // A whole-class (L3) request has no subject: show it only when the level has no subject yet.
      if (!m.subject && subjects.size) return;
      const s = subject(m.subject);
      const key = levelKey === 'L1' ? (chapterKey(m.chapter) || m.chapter) : 'book';
      if (!s.chapters.has(key)) {
        const n = chapterKey(m.chapter);
        s.chapters.set(key, { key: key, no: n ? Number(n.slice(2)) : 999, name: m.chapter, papers: [], missing: null });
      }
      s.chapters.get(key).missing = m;
    });
    return subjects;
  }

  const SUBJECT_CLS = { mathematics: 'math', math: 'math', physics: 'physics', chemistry: 'chemistry', biology: 'biology', computer: 'computer', 'computer science': 'computer' };
  function paperCount(list) {
    const done = list.filter((p) => p.attempted).length;
    if (!list.length) return 'Coming soon';
    return list.length + (list.length === 1 ? ' paper' : ' papers') + (done ? ' · ' + done + ' done' : '');
  }
  function navCard(cls, goKey, goValue, mark, title, sub, soon) {
    return '<button type="button" class="bb-card bb-card--' + cls + (soon ? ' bb-card--soon' : '') + '" data-go="' + goKey + '" data-value="' + esc(goValue) + '">' +
      '<span class="bb-card__mark" aria-hidden="true">' + esc(mark) + '</span>' +
      '<span class="bb-card__text"><span class="bb-card__title">' + esc(title) + '</span><span class="bb-card__sub">' + esc(sub) + '</span></span>' +
      '<span class="bb-card__arrow" aria-hidden="true">›</span></button>';
  }
  function grid(cards) {
    return cards.length ? '<div class="bb-cards">' + cards.join('') + '</div>'
      : '<div class="bb-empty-lane">No active paper here yet. Check back soon.</div>';
  }

  // Where the student is in the cards. Kept while the list is refreshed or a paper is closed.
  const nav = { level: '', subject: null, chapter: '' };

  function navHtml(byLevel, data) {
    if (!nav.level) {
      return grid(Object.keys(LEVEL_META).map((k) => navCard(LEVEL_META[k].cls, 'level', k, k.slice(1),
        LEVEL_META[k].label + ' · ' + LEVEL_META[k].tag, LEVEL_META[k].blurb + ' ' + (byLevel[k].length ? paperCount(byLevel[k]) : ''), false)));
    }
    const meta = LEVEL_META[nav.level];
    const tree = buildTree(nav.level, byLevel[nav.level], data);
    const subject = nav.subject === null ? null : tree.get(nav.subject);
    if (!subject) { nav.subject = null; nav.chapter = ''; }
    const chapter = subject && nav.chapter ? subject.chapters.get(nav.chapter) : null;
    if (subject && !chapter) nav.chapter = '';
    const trail = [meta.label + ' · ' + meta.tag].concat(subject ? [subject.name] : [], chapter ? [chapter.name] : []);
    const top = '<div class="bb-trail"><button type="button" class="btn btn--tertiary btn--sm" data-go="up">‹ Back</button>' +
      '<h3 class="bb-trail__path">' + trail.map(esc).join(' <span aria-hidden="true">›</span> ') + '</h3></div>';
    if (chapter) {
      return top + '<div class="bb-papers">' + chapter.papers.map(activePaperCard).join('') +
        (chapter.missing ? window.WHABossMissing.row(nav.level, chapter.missing) : '') + '</div>';
    }
    if (subject) {
      const list = Array.from(subject.chapters.values()).sort((a, b) => a.no - b.no || a.name.localeCompare(b.name));
      return top + grid(list.map((c) => navCard(SUBJECT_CLS[subject.key] || 'math', 'chapter', c.key,
        c.no < 999 && nav.level === 'L1' ? c.no : '★', c.name, paperCount(c.papers), !c.papers.length)));
    }
    return top + grid(Array.from(tree.values()).sort((a, b) => a.name.localeCompare(b.name)).map((s) => {
      const all = [].concat.apply([], Array.from(s.chapters.values()).map((c) => c.papers));
      return navCard(SUBJECT_CLS[s.key] || 'math', 'subject', s.key, s.name.charAt(0), s.name, paperCount(all), !all.length);
    }));
  }

  function renderNav(byLevel, data) {
    const host = el('bb-nav');
    if (!host) return;
    host.innerHTML = navHtml(byLevel, data);
    const past = el('bb-past-wrap');
    if (past) past.hidden = !!nav.level;
    Utils.qsa('.bb-open-btn', host).forEach((btn) => {
      btn.addEventListener('click', () => openPaper(btn.getAttribute('data-paper-id')));
    });
    if (window.WHABossMissing) window.WHABossMissing.bind(host);
    Utils.qsa('[data-go]', host).forEach((btn) => {
      btn.addEventListener('click', () => {
        const go = btn.getAttribute('data-go'), value = btn.getAttribute('data-value');
        if (go === 'level') { nav.level = value; nav.subject = null; nav.chapter = ''; }
        else if (go === 'subject') { nav.subject = value; nav.chapter = ''; }
        else if (go === 'chapter') nav.chapter = value;
        else if (nav.chapter) nav.chapter = '';
        else if (nav.subject !== null) nav.subject = null;
        else nav.level = '';
        renderNav(byLevel, data);
        const top = el('bb-nav').getBoundingClientRect().top;
        if (top < 0) window.scrollBy(0, top - 80);
      });
    });
  }

  // Past Papers shelf is a Plus/Max feature; set at the top of loadList().
  let pastLocked = false;

  function pastPapersSection(pastPapers) {
    if (pastLocked) {
      return '<section class="bb-past"><h3 class="bb-section-title">Past Papers</h3>' +
        Plan.lockHtml('pastPapers', { message: 'Practise with past papers on the Plus and Max plans. Upgrade to unlock them.' }) +
        '</section>';
    }
    if (!pastPapers || !pastPapers.length) return '';
    const cards = pastPapers.map((p) =>
      '<article class="bb-past-card">' +
        '<div class="bb-past-card__body">' +
          '<h4 class="bb-past-card__title">' + esc(p.title) + '</h4>' +
          '<p class="bb-paper-card__meta">' + paperMetaLine(p) + '</p>' +
        '</div>' +
        '<button class="btn btn--secondary btn--sm bb-open-btn" data-paper-id="' + esc(p.paperId) + '">View paper</button>' +
      '</article>'
    ).join('');
    return '' +
      '<section class="bb-past">' +
        '<h3 class="bb-section-title">Past Papers <span class="bb-muted-note">practice only · not ranked</span></h3>' +
        '<div class="bb-past__grid">' + cards + '</div>' +
      '</section>';
  }

  function renderList(activeData, pastData, myBadges) {
    const papers = (activeData && activeData.papers) || [];
    const byLevel = { L1: [], L2: [], L3: [] };
    papers.forEach((p) => { if (byLevel[p.level]) byLevel[p.level].push(p); });

    const subtitle = el('bb-hero-subtitle');
    if (subtitle && activeData.student) {
      const name = (activeData.student.fullName || '').split(' ')[0] || 'Champion';
      subtitle.textContent = 'Ready, ' + name + '? Beat the boss, earn the badge.';
    }

    const view = el('bb-list-view');
    view.innerHTML =
      '<div class="bb-arena-top">' +
        '<div id="bb-my-badges" class="bb-mybadges"></div>' +
        '<button class="btn btn--secondary btn--sm bb-board-btn" id="bb-open-board" type="button">🏆 Battle Bosses</button>' +
      '</div>' +
      '<div id="bb-nav" class="bb-nav"></div>' +
      '<div id="bb-past-wrap">' + pastPapersSection((pastData && pastData.papers) || []) + '</div>';

    Utils.qsa('#bb-past-wrap .bb-open-btn', view).forEach((btn) => {
      btn.addEventListener('click', () => openPaper(btn.getAttribute('data-paper-id')));
    });
    renderNav(byLevel, activeData);
    const boardBtn = el('bb-open-board');
    if (boardBtn) boardBtn.addEventListener('click', loadBoard);

    renderMyBadges(myBadges);
    showView('bb-list-view');
  }

  // ---- BADGES + BATTLE BOSSES BOARD --------------------------------------

  // Small chips above the arena showing the student's own earned badges.
  function renderMyBadges(data) {
    const host = el('bb-my-badges');
    if (!host) return;
    const badges = (data && data.badges) || [];
    if (!badges.length) {
      const pending = data && data.l3status === 'pending';
      host.innerHTML = '<span class="bb-mybadges__empty">' +
        (pending ? 'L3 badge pending — finish your remaining L3 papers.'
                 : 'No badges yet — score 50%+ on a boss paper to earn one.') + '</span>';
      return;
    }
    host.innerHTML = '<span class="bb-mybadges__label">Your badges</span>' +
      badges.map((b) => badgeChip(b, true)).join('');
  }

  // 50–64% bronze, 65–84% silver, 85%+ gold. Only applies where a percent is
  // known (a student's own badges); the public board has no percents.
  function badgeTier(pct) {
    if (pct == null) return '';
    if (pct >= 85) return ' bb-badge--gold';
    if (pct >= 65) return ' bb-badge--silver';
    return ' bb-badge--bronze';
  }
  function badgeChip(b, withPercent) {
    const lvl = esc(b.level || '');
    const tier = withPercent ? badgeTier(b.percent) : '';
    const pct = (withPercent && b.percent != null) ? ' <em>' + esc(b.percent) + '%</em>' : '';
    return '<span class="bb-badge bb-badge--' + lvl.toLowerCase() + tier + '" title="' + esc(b.label || '') + '">' +
      '<span class="bb-badge__lvl">' + lvl + '</span>' + esc(b.label || '') + pct + '</span>';
  }

  async function loadBoard() {
    const view = el('bb-board-view');
    view.innerHTML = '<div class="bb-board"><button class="btn btn--tertiary btn--sm" id="bb-board-back">‹ Back to Arena</button>' +
      '<p class="bb-muted-note" style="margin-top:var(--space-4);">Loading the board…</p></div>';
    el('bb-board-back').addEventListener('click', loadList);
    showView('bb-board-view');
    try {
      const data = await Api.bossBattle.rankingBoard();
      renderBoard(data);
    } catch (err) {
      console.error('[boss-battle] board failed:', err);
      view.innerHTML = '<div class="bb-board"><button class="btn btn--tertiary btn--sm" id="bb-board-back2">‹ Back to Arena</button>' +
        '<p class="bb-muted-note" style="margin-top:var(--space-4);">Could not load the board. Try again.</p></div>';
      el('bb-board-back2').addEventListener('click', loadList);
    }
  }

  function renderBoard(data) {
    const board = (data && data.board) || [];
    const cls = (data && data.classLevel) ? ('Class ' + data.classLevel) : 'your class';
    const rows = board.length
      ? board.map((row) =>
          '<div class="bb-rank-row' + (row.isYou ? ' bb-rank-row--you' : '') + '">' +
            '<span class="bb-rank-row__pos">' + medal(row.rank) + '</span>' +
            '<div class="bb-rank-row__main">' +
              '<div class="bb-rank-row__name">' + esc(row.studentName) + (row.isYou ? ' <span class="bb-you-tag">you</span>' : '') + '</div>' +
              '<div class="bb-rank-row__badges">' + (row.badges || []).map((b) => badgeChip(b, false)).join('') + '</div>' +
            '</div>' +
            '<span class="bb-rank-row__count">' + esc(row.badgeCount) + '</span>' +
          '</div>').join('')
      : '<p class="bb-muted-note" style="margin-top:var(--space-5);">No badges in ' + esc(cls) + ' yet. Be the first — score 50%+ on a boss paper!</p>';

    el('bb-board-view').innerHTML =
      '<div class="bb-board">' +
        '<div class="bb-paper-topbar"><button class="btn btn--tertiary btn--sm" id="bb-board-back">‹ Back to Arena</button></div>' +
        '<div class="bb-board__head"><h2 class="bb-board__title">🏆 Battle Bosses</h2>' +
          '<p class="bb-board__sub">Top badge-holders in ' + esc(cls) + '. Badges only — no one sees anyone\u2019s papers.</p></div>' +
        '<div class="bb-board__list">' + rows + '</div>' +
      '</div>';
    el('bb-board-back').addEventListener('click', loadList);
    showView('bb-board-view');
  }

  function medal(rank) {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '#' + rank;
  }

  // ---- ATTEMPT view ------------------------------------------------------

  const TYPE_PARTS = [
    { type: 'mcq',   heading: 'Part A — Multiple Choice', hint: 'Choose one option.' },
    { type: 'short', heading: 'Part B — Short Questions',  hint: 'Answer briefly.' },
    { type: 'long',  heading: 'Part C — Long Questions',   hint: 'Answer in detail.' },
    { type: 'steps', heading: 'Part D — Solve by Steps',
      hint: 'Delete the steps that don\u2019t belong, then reorder the rest into the correct sequence.' }
  ];

  // Renders a step\u2019s (possibly LaTeX) text with the self-hosted KaTeX helper,
  // degrading to escaped plain text if MathText is unavailable.
  function mathHtml(text) {
    return (window.MathText ? window.MathText.toHtml(text) : esc(text).replace(/\n/g, '<br>'));
  }

  // Standard rules shown at the top of EVERY paper (general template, plan §6).
  // The paper's own optional `instructions` (set by the author) render below.
  const GENERAL_INSTRUCTIONS = [
    'Read every question carefully before you begin.',
    'The marks for each question are shown on its right.',
    'For "Solve by Steps", delete the steps that don\'t belong, then drag the rest into the correct order.',
    'Once you submit, your answers are final — you cannot change them.'
  ];

  function instructionsBlock(paper) {
    const general = '<ul class="bb-instructions__list">' +
      GENERAL_INSTRUCTIONS.map((li) => '<li>' + esc(li) + '</li>').join('') + '</ul>';
    const custom = (paper && paper.instructions)
      ? '<div class="bb-instructions__custom"><span class="bb-instructions__custom-label">For this paper</span>' +
        mathHtml(paper.instructions) + '</div>'
      : '';
    return '<div class="bb-instructions">' +
      '<div class="bb-instructions__title">Instructions</div>' + general + custom + '</div>';
  }

  function mcqBlock(q, num, readOnly, savedAnswer) {
    const opts = (q.options || []).map((opt, i) => {
      const checked = (String(savedAnswer) === String(i)) ? 'checked' : '';
      const chosen = checked ? ' bb-opt--chosen' : '';
      return '' +
        '<label class="bb-opt' + chosen + '">' +
          '<input type="radio" name="' + esc(q.qId) + '" value="' + i + '" ' + checked +
            (readOnly ? ' disabled' : '') + '>' +
          '<span class="bb-opt__mark">' + String.fromCharCode(65 + i) + '</span>' +
          '<span class="bb-opt__text">' + mathHtml(opt) + '</span>' +
        '</label>';
    }).join('');
    return questionShell(q, num, '<div class="bb-opts">' + opts + '</div>');
  }

  // Hard character cap per question — the federal-board "fixed space" rule.
  // Prefer an explicit backend value (q.maxChars / q.answerLimit); otherwise
  // derive a sane cap from the answer space (~80 chars per visible line),
  // clamped so a 3-line short box and a 14-line long box both stay reasonable.
  function answerCharLimit(q, rows) {
    const explicit = Number(q.maxChars != null ? q.maxChars : q.answerLimit);
    if (explicit > 0) return explicit;
    return Utils.clamp(rows * 80, 120, 2000);
  }

  function writtenBlock(q, num, readOnly, savedAnswer) {
    const rows = Utils.clamp(Number(q.maxLines) || (q.type === 'long' ? 10 : 4), 3, 14);
    const limit = answerCharLimit(q, rows);
    const val = savedAnswer != null ? esc(savedAnswer) : '';
    const used = savedAnswer != null ? String(savedAnswer).length : 0;
    const box =
      '<textarea class="bb-answer" data-qid="' + esc(q.qId) + '" rows="' + rows + '" ' +
        'maxlength="' + limit + '" ' +
        'placeholder="' + (readOnly ? '' : 'Write your answer here…') + '" ' +
        (readOnly ? 'readonly' : '') + '>' + val + '</textarea>' +
      // Counter only while attempting — a read-only past/submitted view doesn't need it.
      (readOnly ? '' :
        '<div class="bb-answer-meta">' +
          '<span class="bb-answer-count" data-count-for="' + esc(q.qId) + '">' +
            used + ' / ' + limit + ' characters' +
          '</span>' +
        '</div>');
    return questionShell(q, num, box);
  }

  // A single reorderable / deletable step card. `math` text is rendered via a
  // [data-math] span so KaTeX draws it after injection.
  function stepCard(step, readOnly, orderMatters) {
    const reorder = (orderMatters === false) ? '' :
      '<button type="button" class="bb-step-btn bb-step-up" aria-label="Move step up">\u2191</button>' +
      '<button type="button" class="bb-step-btn bb-step-down" aria-label="Move step down">\u2193</button>';
    const controls = readOnly ? '' :
      '<div class="bb-step-card__ctrls">' + reorder +
        '<button type="button" class="bb-step-btn bb-step-del" aria-label="Delete step">\u2715</button>' +
      '</div>';
    const drag = (readOnly || orderMatters === false) ? '' : ' draggable="true"';
    return '' +
      '<li class="bb-step-card" data-sid="' + esc(step.sId) + '"' + drag + '>' +
        (drag ? '<input type="number" class="ek-pos" inputmode="numeric" min="1" aria-label="Position of this step">' : '') +
        '<span class="bb-step-card__grip' + (drag ? ' ek-grip' : '') + '" aria-hidden="true">\u2630</span>' +
        '<span class="bb-step-card__text" data-math="' + esc(step.text) + '"></span>' +
        controls +
      '</li>';
  }

  // The full steps question. In an attempt the student sees the shuffled cards
  // (backend already stripped the answer key). In a read-only / submitted view
  // we render only the kept steps, in the order the student left them.
  function stepsBlock(q, num, readOnly, savedAnswer) {
    const orderMatters = q.orderMatters !== false;
    let active = (q.steps || []).slice();
    // savedAnswer is the kept sId order (from a submitted paper). Re-project the
    // cards onto it so the student sees exactly what they built.
    if (Array.isArray(savedAnswer) && savedAnswer.length) {
      const byId = {};
      (q.steps || []).forEach((s) => { byId[s.sId] = s; });
      active = savedAnswer.map((id) => byId[id]).filter(Boolean);
    } else if (Array.isArray(savedAnswer)) {
      active = [];   // submitted but deleted everything
    }

    const activeList =
      '<ol class="bb-steps__list" data-qid="' + esc(q.qId) + '">' +
        active.map((s) => stepCard(s, readOnly, orderMatters)).join('') +
      '</ol>';

    // The "removed" tray only exists while attempting — a place deleted steps
    // go so a mistaken delete is one tap to undo.
    const tray = readOnly ? '' :
      '<div class="bb-steps__tray" data-qid="' + esc(q.qId) + '" hidden>' +
        '<span class="bb-steps__tray-label">Removed steps <small>(tap \u21A9 to bring one back)</small></span>' +
        '<ol class="bb-steps__trash"></ol>' +
      '</div>';

    const hint = orderMatters
      ? 'Delete the steps that don\u2019t belong, then put the rest in order: drag, use \u2191\u2193, or type the position number.'
      : 'Delete the steps that don\u2019t belong — the order does not matter here.';
    const inner =
      '<div class="bb-steps" data-qid="' + esc(q.qId) + '">' +
        (readOnly ? '' : '<p class="bb-steps__hint">' + hint + '</p>') +
        activeList +
        tray +
      '</div>';

    // Build the shell ourselves so the question text renders as math too.
    return '' +
      '<div class="bb-q bb-q--steps">' +
        '<div class="bb-q__head">' +
          '<span class="bb-q__num">' + num + '</span>' +
          '<p class="bb-q__text" data-math="' + esc(q.text) + '"></p>' +
          '<span class="bb-q__marks">' + esc(q.marks) + '</span>' +
        '</div>' +
        inner +
      '</div>';
  }

  function questionShell(q, num, inner) {
    return '' +
      '<div class="bb-q">' +
        '<div class="bb-q__head">' +
          '<span class="bb-q__num">' + num + '</span>' +
          '<p class="bb-q__text">' + mathHtml(q.text) + '</p>' +
          '<span class="bb-q__marks">' + esc(q.marks) + '</span>' +
        '</div>' +
        inner +
      '</div>';
  }

  function renderAttempt(data) {
    currentPaper = data.paper;
    const paper = data.paper;
    const stu = data.student || {};
    // Board-style roll-number strip (class 9-12). OMR circle-filling comes later.
    const rollHtml = stu.rollNumber
      ? '<div class="bb-paper-roll" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin-top:12px;padding:10px 14px;border:1.5px solid var(--border,#cbd5e1);border-radius:10px;background:var(--surface-2,#f8fafc);font-size:.9rem">' +
          '<span><b>Roll No:</b> <span style="font-family:monospace;font-weight:800;letter-spacing:2px;font-size:1.05rem">' + esc(stu.rollNumber) + '</span></span>' +
          (stu.fullName ? '<span><b>Name:</b> ' + esc(stu.fullName) + '</span>' : '') +
          (paper.classLevel ? '<span><b>Class:</b> ' + esc(paper.classLevel) + '</span>' : '') +
          '<span style="color:var(--text-muted,#64748b)"><b>Paper ID:</b> ' + esc(paper.paperId) + '</span>' +
        '</div>'
      : '';
    const readOnly = !!data.readOnly;
    const saved = (data.submission && data.submission.items) ? {} : null;
    if (data.submission && data.submission.items) {
      data.submission.items.forEach((it) => { saved[it.qId] = it.yourAnswer; });
    }

    let bodyHtml = '';
    TYPE_PARTS.forEach((part) => {
      const qs = paper.questions.filter((q) => q.type === part.type);
      if (!qs.length) return;
      bodyHtml += '<div class="bb-part"><div class="bb-part__head"><h3>' + esc(part.heading) +
        '</h3><span>' + esc(part.hint) + '</span></div>';
      qs.forEach((q, i) => {
        const num = (part.type === 'mcq' ? (i + 1) : (part.type === 'short' ? (i + 1) : (i + 1)));
        const sa = saved ? saved[q.qId] : null;
        bodyHtml += (q.type === 'mcq')
          ? mcqBlock(q, num, readOnly, sa)
          : (q.type === 'steps')
            ? stepsBlock(q, num, readOnly, sa)
            : writtenBlock(q, num, readOnly, sa);
      });
      bodyHtml += '</div>';
    });

    const banner = readOnly
      ? '<div class="bb-readonly-note">' +
          (paper.status === 'Past'
            ? 'This is a past paper — practice only, not graded or ranked.'
            : 'You have already submitted this paper. This is a read-only view.') +
        '</div>'
      : instructionsBlock(paper);

    const submitBar = readOnly ? '' :
      '<div class="bb-submitbar">' +
        '<span class="bb-submitbar__count" id="bb-answered-count">0 answered</span>' +
        '<button class="btn btn--primary bb-submit-btn" id="bb-submit">Submit paper</button>' +
      '</div>';

    el('bb-attempt-view').innerHTML =
      '<div class="bb-paper-sheet">' +
        '<div class="bb-paper-topbar">' +
          '<button class="btn btn--tertiary btn--sm bb-back" id="bb-back">‹ Back to Arena</button>' +
          '<span class="bb-paper-topbar__marks">Total: ' + esc(paper.totalMarks) + ' marks</span>' +
        '</div>' +
        '<header class="bb-paper-head">' +
          '<span class="bb-paper-head__level bb-chip--' + (LEVEL_META[paper.level] ? LEVEL_META[paper.level].cls : 'l1') + '">' +
            esc(paper.level) + ' · ' + esc(LEVEL_META[paper.level] ? LEVEL_META[paper.level].tag : '') + '</span>' +
          '<h2 class="bb-paper-head__title">' + esc(paper.title) + '</h2>' +
          (paper.description ? '<p class="bb-paper-head__desc">' + esc(paper.description) + '</p>' : '') +
          rollHtml +
        '</header>' +
        banner +
        '<div class="bb-paper-body">' + bodyHtml + '</div>' +
        submitBar +
      '</div>';

    el('bb-back').addEventListener('click', () => {
      if (!readOnly && !window.confirm('Skip this paper? Your answers are not saved and nothing is submitted.')) return;
      loadList();
    });

    // Render any LaTeX (steps cards + steps question text) now that it's in the DOM.
    if (window.MathText) MathText.render(el('bb-attempt-view'));

    if (!readOnly) {
      const view = el('bb-attempt-view');
      const updateCount = () => {
        let answered = 0;
        paper.questions.forEach((q) => {
          if (q.type === 'mcq') {
            if (view.querySelector('input[name="' + CSS.escape(q.qId) + '"]:checked')) answered++;
          } else if (q.type === 'steps') {
            // A steps question counts as "answered" once the student has kept at
            // least one step (i.e. engaged with it).
            const list = view.querySelector('.bb-steps__list[data-qid="' + CSS.escape(q.qId) + '"]');
            if (list && list.querySelector('.bb-step-card')) answered++;
          } else {
            const ta = view.querySelector('textarea[data-qid="' + CSS.escape(q.qId) + '"]');
            if (ta && ta.value.trim()) answered++;
          }
        });
        const c = el('bb-answered-count');
        if (c) c.textContent = answered + ' / ' + paper.questions.length + ' answered';
      };
      wireSteps(view, updateCount);
      Utils.qsa('.bb-opt input', view).forEach((inp) => {
        inp.addEventListener('change', () => {
          // highlight the chosen option within its group
          const group = view.querySelectorAll('.bb-opt input[name="' + CSS.escape(inp.name) + '"]');
          group.forEach((g) => g.closest('.bb-opt').classList.toggle('bb-opt--chosen', g.checked));
          updateCount();
        });
      });
      Utils.qsa('.bb-answer', view).forEach((ta) => {
        ta.addEventListener('input', () => {
          updateCount();
          const qid = ta.getAttribute('data-qid');
          const meta = view.querySelector('.bb-answer-count[data-count-for="' + CSS.escape(qid) + '"]');
          if (meta) {
            const max = ta.getAttribute('maxlength');
            meta.textContent = ta.value.length + ' / ' + max + ' characters';
            meta.classList.toggle('bb-answer-count--full', !!max && ta.value.length >= Number(max));
          }
        });
      });
      el('bb-submit').addEventListener('click', () => submitPaper(paper));
      updateCount();
    }

    showView('bb-attempt-view');
  }

  // Wires every steps question in the attempt view: delete → tray, restore,
  // ↑/↓ reorder, and drag-and-drop (exam-kit.js). `onChange` refreshes the
  // answered-count. All moves are DOM node moves, so already-rendered KaTeX is
  // preserved (no re-render needed).
  function wireSteps(view, notify) {
    // Drag a step (mouse, or hold on a phone) and drop it where the line shows.
    if (window.ExamKit) window.ExamKit.dragSort(view, {
      item: '.bb-step-card',
      canDrag: function (card) { return card.getAttribute('draggable') === 'true'; },
      onDrop: function (card, index) {
        const list = card.parentNode;
        const rest = Utils.qsa('.bb-step-card', list).filter((c) => c !== card);
        list.insertBefore(card, rest[index] || null);
        list.dispatchEvent(new CustomEvent('bb:reordered', { bubbles: true }));
      }
    });
    Utils.qsa('.bb-steps', view).forEach((box) => {
      const qid = box.getAttribute('data-qid');
      const list = box.querySelector('.bb-steps__list');
      const tray = box.querySelector('.bb-steps__tray');
      const trash = tray ? tray.querySelector('.bb-steps__trash') : null;
      if (!list) return;

      // Keep the position boxes in step with the list; removed steps have no position.
      const renumber = () => {
        const cards = Utils.qsa('.bb-step-card', list);
        cards.forEach((c, i) => {
          const pos = c.querySelector('.ek-pos');
          if (pos) { pos.hidden = false; pos.value = i + 1; pos.max = cards.length; }
        });
        if (trash) Utils.qsa('.ek-pos', trash).forEach((pos) => { pos.hidden = true; });
      };
      const onChange = () => { renumber(); notify(); };
      box.addEventListener('bb:reordered', onChange);
      box.addEventListener('change', (e) => {
        const pos = e.target.closest('.ek-pos');
        if (!pos) return;
        const card = pos.closest('.bb-step-card');
        const cards = Utils.qsa('.bb-step-card', list);
        const to = Number(pos.value);
        if (!Number.isInteger(to) || to < 1 || to > cards.length) {
          Notifications.toast('Type a number from 1 to ' + cards.length + '.', 'error');
          renumber();
          return;
        }
        list.insertBefore(card, cards.filter((c) => c !== card)[to - 1] || null);
        onChange();
      });
      renumber();

      const refreshTray = () => {
        if (!tray) return;
        tray.hidden = !trash.querySelector('.bb-step-card');
      };

      // Delete a card → move it to the tray with a restore button.
      const makeRestoreCtrls = (card) => {
        const ctrls = card.querySelector('.bb-step-card__ctrls');
        if (ctrls) {
          ctrls.innerHTML =
            '<button type="button" class="bb-step-btn bb-step-restore" aria-label="Restore step">\u21A9</button>';
        }
        card.setAttribute('draggable', 'false');
        card.classList.add('bb-step-card--removed');
      };
      const makeActiveCtrls = (card) => {
        const ctrls = card.querySelector('.bb-step-card__ctrls');
        if (ctrls) {
          ctrls.innerHTML =
            '<button type="button" class="bb-step-btn bb-step-up" aria-label="Move step up">\u2191</button>' +
            '<button type="button" class="bb-step-btn bb-step-down" aria-label="Move step down">\u2193</button>' +
            '<button type="button" class="bb-step-btn bb-step-del" aria-label="Delete step">\u2715</button>';
        }
        card.setAttribute('draggable', 'true');
        card.classList.remove('bb-step-card--removed');
      };

      // Event delegation on the whole steps box.
      box.addEventListener('click', (e) => {
        const btn = e.target.closest('.bb-step-btn');
        if (!btn) return;
        const card = btn.closest('.bb-step-card');
        if (!card) return;

        if (btn.classList.contains('bb-step-del') && trash) {
          makeRestoreCtrls(card);
          trash.appendChild(card);
          refreshTray();
          onChange();
        } else if (btn.classList.contains('bb-step-restore')) {
          makeActiveCtrls(card);
          list.appendChild(card);
          refreshTray();
          onChange();
        } else if (btn.classList.contains('bb-step-up')) {
          const prev = card.previousElementSibling;
          if (prev) list.insertBefore(card, prev);
          onChange();
        } else if (btn.classList.contains('bb-step-down')) {
          const next = card.nextElementSibling;
          if (next) list.insertBefore(next, card);
          onChange();
        }
      });

      refreshTray();
    });
  }

  function collectAnswers(paper) {
    const view = el('bb-attempt-view');
    const answers = {};
    paper.questions.forEach((q) => {
      if (q.type === 'mcq') {
        const sel = view.querySelector('input[name="' + CSS.escape(q.qId) + '"]:checked');
        if (sel) answers[q.qId] = Number(sel.value);
      } else if (q.type === 'steps') {
        // The kept sIds in the order they now sit in the active list (top→bottom).
        const list = view.querySelector('.bb-steps__list[data-qid="' + CSS.escape(q.qId) + '"]');
        if (list) {
          const ids = Utils.qsa('.bb-step-card', list).map((c) => c.getAttribute('data-sid'));
          answers[q.qId] = ids;   // may be [] if they deleted everything
        }
      } else {
        const ta = view.querySelector('textarea[data-qid="' + CSS.escape(q.qId) + '"]');
        if (ta && ta.value.trim()) answers[q.qId] = ta.value.trim();
      }
    });
    return answers;
  }

  async function submitPaper(paper) {
    const answers = collectAnswers(paper);
    const answeredCount = Object.keys(answers).length;
    const total = paper.questions.length;

    let message = 'Submit your paper now? Your answers will be final.';
    if (answeredCount < total) {
      message = 'You have answered ' + answeredCount + ' of ' + total +
        ' questions. Unanswered questions get no marks. Submit anyway?';
    }
    if (!window.confirm(message)) return;

    const btn = el('bb-submit');
    if (btn) { btn.disabled = true; btn.textContent = 'Submitting…'; }

    try {
      await Api.bossBattle.submit(paper.paperId, answers);
      Notifications.toast('Paper submitted! Your teacher will grade it soon.', 'success');
      openPaper(paper.paperId); // reloads → shows the "awaiting result" view
    } catch (err) {
      if (btn) { btn.disabled = false; btn.textContent = 'Submit paper'; }
      const msg = (err && err.message) ? err.message : 'Could not submit. Please try again.';
      Notifications.toast(msg, 'error');
    }
  }

  // ---- RESULT view -------------------------------------------------------

  function renderResult(submission, paperTitle) {
    const graded = submission.graded;
    const items = submission.items || [];

    // Percentage (spec §4) — only when we have a positive total to divide by.
    const total = Number(submission.totalMarks);
    const pct = (graded && total > 0)
      ? Math.round((Number(submission.awardedMarks) / total) * 100)
      : null;

    // Overall teacher feedback (spec §4, "if provided"). Renders only when the
    // backend actually sends it — populate submission.overallFeedback on the
    // grade endpoint. teacherFeedback / overallComment are accepted as aliases.
    const overall = submission.overallFeedback || submission.teacherFeedback || submission.overallComment || '';
    const overallBlock = (graded && overall)
      ? '<div class="bb-result-overall">' +
          '<span class="bb-result-overall__label">Overall feedback</span>' +
          '<p class="bb-result-overall__body">' + esc(overall).replace(/\n/g, '<br>') + '</p>' +
        '</div>'
      : '';

    const header = graded
      ? '<div class="bb-result-score">' +
          '<div class="bb-result-score__ring"><span>' + esc(submission.awardedMarks) + '</span>' +
          '<small>/ ' + esc(submission.totalMarks) + '</small></div>' +
          '<div><h2 class="bb-result-score__title">Battle graded!</h2>' +
          (pct != null ? '<p class="bb-result-score__pct">' + pct + '%</p>' : '') +
          '<p class="bb-result-score__sub">Here is your teacher\'s feedback, question by question.</p></div>' +
        '</div>'
      : '<div class="bb-result-pending">' +
          '<div class="bb-result-pending__spinner" aria-hidden="true"></div>' +
          '<div><h2 class="bb-result-pending__title">Submitted — awaiting result</h2>' +
          '<p class="bb-result-pending__sub">Your paper is in. Your teacher will grade it and your marks + ' +
          'feedback will appear right here.</p></div>' +
        '</div>';

    const rows = items.map((it, i) => {
      let yourAns;
      if (it.type === 'mcq') {
        yourAns = mcqAnswerLabel(it);
      } else if (it.type === 'steps') {
        // The ordered sequence the student built, each step rendered as math.
        const steps = Array.isArray(it.yourSteps) ? it.yourSteps : [];
        yourAns = steps.length
          ? '<ol class="bb-steps__result">' +
              steps.map((s) => '<li class="bb-step-card bb-step-card--static">' +
                '<span class="bb-step-card__text" data-math="' + esc(s.text) + '"></span></li>').join('') +
            '</ol>'
          : '<em class="bb-muted-note">No steps kept</em>';
      } else {
        yourAns = it.yourAnswer ? esc(it.yourAnswer).replace(/\n/g, '<br>') : '<em class="bb-muted-note">No answer given</em>';
      }
      const gradedBlock = graded
        ? '<div class="bb-result-q__graded">' +
            '<span class="bb-pill bb-pill--graded">' +
              (it.awardedMarks == null ? '—' : esc(it.awardedMarks)) + ' / ' + esc(it.marks) + '</span>' +
            (it.correction ? '<p class="bb-result-q__fb"><strong>Teacher:</strong> ' +
              esc(it.correction).replace(/\n/g, '<br>') + '</p>' : '') +
          '</div>'
        : '';
      const qText = (it.type === 'steps')
        ? '<p class="bb-q__text" data-math="' + esc(it.text) + '"></p>'
        : '<p class="bb-q__text">' + mathHtml(it.text) + '</p>';
      return '' +
        '<div class="bb-result-q">' +
          '<div class="bb-q__head"><span class="bb-q__num">' + (i + 1) + '</span>' +
            qText +
            '<span class="bb-q__marks">' + esc(it.marks) + '</span></div>' +
          '<div class="bb-result-q__ans"><span class="bb-result-q__label">Your answer</span>' +
            '<div class="bb-result-q__ansbody">' + yourAns + '</div></div>' +
          gradedBlock +
        '</div>';
    }).join('');

    el('bb-result-view').innerHTML =
      '<div class="bb-paper-sheet">' +
        '<div class="bb-paper-topbar">' +
          '<button class="btn btn--tertiary btn--sm" id="bb-result-back">‹ Back to Arena</button>' +
        '</div>' +
        '<h2 class="bb-paper-head__title" style="margin-bottom:var(--space-4);">' + esc(paperTitle || submission.paperTitle || 'Your submission') + '</h2>' +
        header +
        overallBlock +
        '<div class="bb-paper-body">' + rows + '</div>' +
      '</div>';

    if (window.MathText) MathText.render(el('bb-result-view'));
    el('bb-result-back').addEventListener('click', loadList);
    showView('bb-result-view');
  }

  function mcqAnswerLabel(it) {
    if (it.yourAnswer === '' || it.yourAnswer == null) return '<em class="bb-muted-note">No answer given</em>';
    const idx = Number(it.yourAnswer);
    const opt = (it.options && it.options[idx] != null) ? it.options[idx] : '';
    return '<strong>' + String.fromCharCode(65 + idx) + '.</strong> ' + mathHtml(opt);
  }

  // ---- flow --------------------------------------------------------------

  async function openPaper(paperId) {
    showView('bb-skeleton');
    const kx = window.BossKpkExam;
    // Board-exam (KPK pattern) papers use their own timed screen — boss-kpk-exam.js.
    const kxHooks = { showView: showView, onDone: openPaper, onBack: loadList };
    try {
      const data = await Api.bossBattle.paper(paperId);
      // Federal Maths board papers have their own screen — boss-fbm-exam.js.
      const fbm = window.BossFbmExam;
      if (data.paper && data.paper.layout && data.paper.layout.timing && data.paper.layout.timing.variant === 'fbm') {
        if (!fbm) {
          Notifications.toast('Please close the app completely and open it again to load the new exam screen.', 'error');
          loadList(); return;
        }
        if (data.submission) {
          fbm.discard((data.student && data.student.studentId) || 'me', paperId);
          fbm.renderResult(data.submission, data.paper, el('bb-result-view'), kxHooks);
        } else if (data.readOnly) {
          Notifications.toast('This paper is closed. Solutions are shown only to students who submitted it.', 'info');
          loadList();
        } else {
          fbm.start(data, kxHooks, el('bb-attempt-view'));
        }
        return;
      }
      // Already submitted an active paper (or a graded one) → straight to result.
      if (data.submission) {
        if (kx && data.submission.boardExam) {
          kx.discard(paperId);
          kx.renderResult(data.submission, el('bb-result-view'), kxHooks, data.paper);
          return;
        }
        renderResult(data.submission, data.paper.title);
        return;
      }
      if (kx && kx.isBoardPaper(data.paper) && !data.readOnly) { kx.start(data, kxHooks); return; }
      // A board paper must never fall back to the generic one-page view (no timers, no autosave, no roll number).
      // If the exam script did not load (old cached files), say so instead of showing a broken paper.
      if (!kx && data.paper && data.paper.layout && data.paper.layout.format === 'board-exam' && !data.readOnly) {
        Notifications.toast('This board exam needs the latest app files. Please close the app completely, open it again, then refresh once (or clear site data).', 'error');
        loadList();
        return;
      }
      renderAttempt(data);
    } catch (err) {
      // No internet but an exam is already open on this device → resume it from the saved copy.
      if (window.BossFbmExam && err && err.isNetworkError && window.BossFbmExam.tryOffline(paperId, kxHooks, el('bb-attempt-view'))) return;
      if (kx && err && err.isNetworkError && kx.tryOffline(paperId, kxHooks)) return;
      Notifications.toast((err && err.message) || 'Could not open this paper.', 'error');
      loadList();
    }
  }

  async function loadList() {
    pastLocked = !(await Plan.can('pastPapers'));
    // Cache-first, same pattern as dashboard.js: if we have a previous snapshot,
    // paint it INSTANTLY (skip the skeleton entirely) instead of making the
    // student stare at loading cards while Apps Script wakes up. The fresh
    // network copy quietly replaces it — via renderList's view.innerHTML full
    // replace, so this can never duplicate cards — as soon as it lands. First
    // -ever visit (no cache yet) still shows the skeleton like before.
    const cached = Storage.getCachedBossPapers();
    const haveCache = !!(cached && cached.data);

    if (haveCache) {
      renderList(cached.data.active, cached.data.past);
    } else {
      showView('bb-skeleton');
    }

    try {
      const [active, past, badges] = await Promise.all([
        Api.bossBattle.activePapers(),
        pastLocked ? Promise.resolve({ papers: [] }) : Api.bossBattle.pastPapers().catch(() => ({ papers: [] })),
        Api.bossBattle.myBadges().catch(() => ({ badges: [] }))
      ]);
      Storage.setCachedBossPapers({ active, past });
      renderList(active, past, badges);
    } catch (err) {
      console.error('[boss-battle] loadList failed:', err);
      // Cache already on screen → a failed background refresh is harmless,
      // keep showing it rather than replacing a usable list with an error wall.
      if (!haveCache) showError((err && err.message) || null);
    }
  }

  document.addEventListener('wha:ready', () => {
    if (Router.currentPageName() !== 'boss-battle.html') return;
    const retry = el('bb-retry');
    if (retry) retry.addEventListener('click', loadList);

    // Plan changed while this page is open: redraw the list so the locks follow it.
    document.addEventListener('wha:plan', () => {
      const list = el('bb-list-view');
      if (list && !list.hidden) loadList();
    });

    // Optional deep-link: boss-battle.html?paper=<id> opens straight into it.
    const deep = Router.getQueryParam('paper');
    if (deep) { openPaper(deep); } else { loadList(); }
  });
})();
