/**
 * boss-missing.js - W.H. Academy - "Coming soon" rows on the Boss Battle page for papers that are not
 * uploaded yet (chapter, full book or whole class), each with a button that asks the academy for it.
 */
(function () {
  'use strict';
  var esc = function (v) { return Utils.escapeHtml(v == null ? '' : String(v)); };
  var asked = {}, open = {};

  function slug(v) {
    return String(v || '').toLowerCase().replace(/\.html.*$/, '').split('/').pop()
      .replace(/-(easy|hard)$/, '').replace(/^(fbise|kpk|punjab)-/, '').replace(/\band\b/g, '').replace(/[^a-z0-9]/g, '');
  }
  function isEasy(p) { return /-easy$/.test(String(p.chapterRef || '')); }
  function sameSubject(p, s) { return String(p.subject || '').trim().toLowerCase() === String(s.name || '').trim().toLowerCase(); }
  function covers(p, ch) {
    var n = /^Ch\s*(\d+)\b/i.exec(p.title || '') || /-CH(\d+)(?:-[EMH])?$/i.exec(p.paperId || '');
    if (n) return Number(n[1]) === Number(ch.unit || ch.n);
    var ref = slug(p.chapterRef);
    return !!ref && (ref === slug(ch.title) || (!!ch.notes && ref === slug(ch.notes)));
  }
  function key(level, subject, chapter) { return level + '|' + subject + '|' + chapter; }

  function missing(level, papers, scopeText) {
    var subjects = [];
    try { subjects = WHA_Scope.allowedSubjects(WHA_Scope.parse(scopeText), window.WHA_CONTENT); } catch (e) { return []; }
    var out = [];
    function add(subject, chapter, list) {
      if (list.some(isEasy)) return;
      out.push({ subject: subject, chapter: chapter, what: list.length ? 'Easy paper' : 'Paper' });
    }
    if (level === 'L3') {
      if (subjects.length) add('', 'Whole class', papers);
      return out;
    }
    subjects.forEach(function (s) {
      var mine = papers.filter(function (p) { return sameSubject(p, s); });
      if (level === 'L2') { add(s.name, 'Full book', mine); return; }
      s.chapters.forEach(function (ch) {
        add(s.name, 'Ch ' + (ch.unit || ch.n) + ' · ' + ch.title, mine.filter(function (p) { return covers(p, ch); }));
      });
    });
    return out;
  }

  function row(level, m) {
    var done = !!asked[key(level, m.subject, m.chapter)];
    return '<article class="bb-paper-card bb-paper-card--locked"><div class="bb-paper-card__body">' +
      '<h4 class="bb-paper-card__title">' + esc(m.chapter) + '</h4>' +
      '<p class="bb-paper-card__meta">' + esc((m.subject ? m.subject + ' · ' : '') + m.what) + '</p>' +
      '<span class="bb-pill bb-pill--locked">Coming soon</span></div>' +
      '<button type="button" class="btn btn--secondary bb-ask" data-level="' + level + '" data-subject="' + esc(m.subject) +
      '" data-chapter="' + esc(m.chapter) + '"' + (done ? ' disabled' : '') + '>' + (done ? 'Requested ✓' : 'Request this paper') + '</button></article>';
  }

  window.WHABossMissing = {
    html: function (level, papers, data) {
      asked = {};
      ((data && data.paperRequests) || []).concat(window.WHABossMissing.sent).forEach(function (r) { asked[key(r.level, r.subject, r.chapter)] = 1; });
      var list = missing(level, papers, data && data.student && data.student.enrolledScope);
      if (!list.length) return '';
      return '<details class="bb-group" data-missing="' + level + '"' + (open[level] ? ' open' : '') + '>' +
        '<summary class="bb-group__head"><span class="bb-group__name">Coming soon</span>' +
        '<span class="bb-group__count">' + list.length + ' not added yet</span></summary>' +
        '<div class="bb-group__body">' + list.map(function (m) { return row(level, m); }).join('') + '</div></details>';
    },
    sent: [],
    bind: function (view) {
      Utils.qsa('details[data-missing]', view).forEach(function (d) {
        d.addEventListener('toggle', function () { open[d.getAttribute('data-missing')] = d.open; });
      });
      Utils.qsa('.bb-ask', view).forEach(function (b) {
        b.addEventListener('click', function () {
          var req = { level: b.getAttribute('data-level'), subject: b.getAttribute('data-subject'), chapter: b.getAttribute('data-chapter') };
          b.disabled = true; b.textContent = 'Sending…';
          Api.request('student/paperRequest/create', req).then(function () {
            window.WHABossMissing.sent.push(req);
            b.textContent = 'Requested ✓';
          }).catch(function (e) {
            b.disabled = false; b.textContent = 'Request this paper';
            try { Notifications.toast((e && e.message) || 'Could not send the request. Try again.', 'error'); } catch (x) { /* ignore */ }
          });
        });
      });
    }
  };
})();
