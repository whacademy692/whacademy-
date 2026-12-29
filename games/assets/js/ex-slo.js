/**
 * ex-slo.js - W.H. Academy - official board category of Class 11 Mathematics (FBISE) material.
 * Source: FBISE Assessment Framework, Mathematics Grade 11, Curriculum 2022-23, Scheme of Studies 2024.
 * Codes: S = Summative, F = Formative, N = no separate SLO, X = not in the FBISE syllabus.
 * A list entry is [question number or range, code] or [question number, code, 'part part'].
 */
(function () {
  'use strict';
  var REF = 'FBISE Assessment Framework, Mathematics Grade 11, Curriculum 2022-23, Scheme of Studies 2024';
  var URL = 'https://mail.fbise.edu.pk/ModelPaper/50_percent/Maths_HSSC_I_model_paper_50_percent.pdf';
  var LABEL = { S: 'Summative', F: 'Formative', N: 'No separate SLO', X: 'Not in FBISE syllabus', M: 'Mixed' };
  var LONG = {
    S: 'Summative: asked in the final exam',
    F: 'Formative: not asked directly in the final exam',
    N: 'No separate SLO: supporting topic',
    X: 'Not in the FBISE syllabus',
    M: 'Mixed: see the label on each question'
  };
  /* exercises: one code, or {d: default, q: [[from, to, code]]} */
  var EX = {
    1: { '1.1': 'F', '1.2': { d: 'F', q: [[8, 8, 'N']] }, '1.3': 'S', '1.4': 'S',
         rev: { d: 'F', q: [[3, 3, 'S'], [4, 4, 'N'], [7, 8, 'S']] } },
    2: { '2.1': 'F', '2.2': 'F', '2.3': 'S', '2.4': 'S', '2.5': 'S', '2.6': 'S',
         rev: { d: 'S', p: { '1:i': 'F', '1:ii': 'F', '1:iv': 'F' } } },
    3: { '3.1': 'F', '3.2': 'S', '3.3': 'S', '3.4': 'S',
         rev: { d: 'S', p: { '1:i': 'F', '2:ii': 'F' } } },
    4: { '4.1': 'N', '4.2': 'S', '4.3': 'S', '4.4': { d: 'S', q: [[1, 4, 'F']] }, '4.5': 'S', '4.6': 'S',
         '4.7': { d: 'S', q: [[1, 12, 'N'], [13, 22, 'F']] }, '4.8': 'S',
         rev: { d: 'S', q: [[11, 12, 'N']], p: { '1:iii': 'N', '1:iv': 'F', '1:vi': 'N', '1:xi': 'F', '1:xii': 'N', '1:xiii': 'N', '1:xiv': 'N', '1:xv': 'N', '1:xvi': 'N', '1:xviii': 'N', '1:xx': 'N' } } },
    5: { '5.1': 'S', '5.2': 'S', '5.3': 'S', rev: 'S' },
    6: { '6.1': 'N', '6.2': 'S', '6.3': 'S', rev: 'S' },
    7: { '7.1': 'S', '7.2': { d: 'S', q: [[1, 1, 'F'], [18, 18, 'F']] }, '7.3': 'X', '7.4': 'S',
         rev: { d: 'S', q: [[5, 5, 'X']], p: { '1:i': 'F', '1:ii': 'F', '1:vii': 'X', '1:viii': 'X', '1:x': 'X' } } },
    8: { '8.1': 'S', '8.2': 'S', '8.3': 'S', rev: 'S' },
    9: { '9.1': 'S', '9.2': 'S', rev: 'S' }
  };
  /* MCQ tests (t1..t5) and practice (p): only questions that are NOT summative */
  var TESTS = {
    1: { t2: [[5, 16, 'F']], t3: [[1, 12, 'F'], [13, 16, 'N']] },
    2: { t2: [[1, 16, 'F']], t3: [[1, 16, 'F']], p: [[1, 17, 'F']] },
    3: { t1: [[1, 4, 'F'], [13, 16, 'F']], t2: [[1, 16, 'F']], t5: [[13, 13, 'F']], p: [[1, 37, 'F'], [48, 51, 'F']] },
    4: { t1: [[9, 10, 'F']], t2: [[1, 8, 'F'], [13, 16, 'N']], t5: [[1, 4, 'F'], [5, 8, 'N']], p: [[14, 17, 'F'], [85, 90, 'F'], [91, 95, 'N']] },
    7: { t1: [[13, 16, 'X']], t4: [[1, 16, 'X']], t5: [[15, 15, 'X']], p: [[52, 84, 'X']] }
  };
  function inRange(list, n) {
    for (var i = 0; list && i < list.length; i++) if (n >= list[i][0] && n <= list[i][1]) return list[i][2];
    return null;
  }
  /** one question (part optional). Returns null when unknown, so nothing is guessed. */
  function question(ch, key, n, part) {
    var c = EX[ch]; if (!c) return null;
    if (/^(t\d|p)$/.test(key)) return inRange((TESTS[ch] || {})[key], n) || 'S';
    var r = c[key]; if (!r) return null;
    if (typeof r === 'string') return r;
    var p = part && r.p ? r.p[n + ':' + part] : null;
    return p || inRange(r.q, n) || r.d;
  }
  /** a whole exercise or test: one code, or M when its questions differ */
  function exercise(ch, key) {
    if (/^(t\d|p)$/.test(key)) {
      if (!EX[ch]) return null;
      var l = (TESTS[ch] || {})[key];
      if (!l) return 'S';
      return l.length === 1 && l[0][0] === 1 && l[0][1] >= 16 && key !== 'p' ? l[0][2] : 'M';
    }
    var r = (EX[ch] || {})[key];
    if (!r) return null;
    return typeof r === 'string' ? r : 'M';
  }
  window.WHA_SLO = { REF: REF, URL: URL, LABEL: LABEL, LONG: LONG, question: question, exercise: exercise };
})();
