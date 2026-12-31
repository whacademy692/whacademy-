/**
 * exam-kit.js - W.H. Academy - shared by the exam screens:
 *   1. ExamKit.dragSort: pick up a solution step (mouse, or hold on a phone) and drop it where the line shows.
 *   2. ExamKit.askExit / ExamKit.dialog: pause (max 3) or leave a paper.
 */
(function (global) {
  'use strict';
  var MAX_PAUSES = 3, HOLD_MS = 220, SLOP = 8;
  var roots = [], press = null, drag = null, docBound = false;

  function findOpts(target) {
    if (!target || !target.closest) return null;
    for (var i = 0; i < roots.length; i++) {
      var r = roots[i];
      if (!r.contains(target)) continue;
      var o = r.__ekDrag, item = target.closest(o.item);
      if (!item || !r.contains(item) || (o.canDrag && !o.canDrag(item))) return null;
      if (target.closest('button, a, input, textarea, select')) return null;
      return { opts: o, item: item };
    }
    return null;
  }
  function clearPress() { if (press) { clearTimeout(press.timer); press = null; } }

  function begin(x, y) {
    var item = press.item, opts = press.opts, list = item.parentNode, box = item.getBoundingClientRect();
    clearPress();
    var ghost = item.cloneNode(true);
    ghost.classList.add('ek-ghost');
    ghost.removeAttribute('data-sid');
    ghost.style.width = box.width + 'px';
    var line = document.createElement(item.tagName);
    line.className = 'ek-line'; line.setAttribute('aria-hidden', 'true');
    // The ghost stays inside the same list so it keeps the card styles (position: fixed).
    list.appendChild(ghost);
    item.classList.add('ek-source');
    drag = { item: item, list: list, opts: opts, ghost: ghost, line: line, x: x, y: y, dx: x - box.left, dy: 0, raf: 0, over: false };
    drag.dy = ghost.getBoundingClientRect().height + 16; // float above the finger, so the drop line stays visible
    if (global.navigator.vibrate) { try { global.navigator.vibrate(15); } catch (e) { /* ignore */ } }
    place();
    autoScroll();
  }
  function cards() {
    return Array.prototype.filter.call(drag.list.children, function (c) {
      return c !== drag.item && c !== drag.ghost && c !== drag.line && c.matches(drag.opts.item);
    });
  }
  function place() {
    var g = drag.ghost;
    g.style.left = (drag.x - drag.dx) + 'px';
    g.style.top = (drag.y - drag.dy) + 'px';
    // position: fixed is measured from a transformed parent if there is one; correct for that.
    var now = g.getBoundingClientRect();
    g.style.left = (parseFloat(g.style.left) + (drag.x - drag.dx - now.left)) + 'px';
    g.style.top = (parseFloat(g.style.top) + (drag.y - drag.dy - now.top)) + 'px';
    var lb = drag.list.getBoundingClientRect();
    drag.over = drag.y > lb.top - 90 && drag.y < lb.bottom + 90;
    if (!drag.over) { if (drag.line.parentNode) drag.line.parentNode.removeChild(drag.line); return; }
    var all = cards(), before = null;
    for (var i = 0; i < all.length; i++) {
      var b = all[i].getBoundingClientRect();
      if (drag.y < b.top + b.height / 2) { before = all[i]; break; }
    }
    if (before) drag.list.insertBefore(drag.line, before);
    else drag.list.insertBefore(drag.line, drag.ghost);
  }
  function autoScroll() {
    if (!drag) return;
    var up = 130 - drag.y, down = drag.y - (global.innerHeight - 90);
    var by = up > 0 ? -Math.min(18, 4 + up / 8) : down > 0 ? Math.min(18, 4 + down / 8) : 0;
    if (by) { global.scrollBy(0, by); place(); }
    drag.raf = global.requestAnimationFrame(autoScroll);
  }
  function finish(commit) {
    clearPress();
    if (!drag) return;
    var d = drag; drag = null;
    global.cancelAnimationFrame(d.raf);
    var index = -1;
    if (commit && d.over && d.line.parentNode === d.list) {
      index = 0;
      for (var c = d.list.firstElementChild; c && c !== d.line; c = c.nextElementSibling) {
        if (c !== d.item && c !== d.ghost && c.matches(d.opts.item)) index++;
      }
    }
    if (d.ghost.parentNode) d.ghost.parentNode.removeChild(d.ghost);
    if (d.line.parentNode) d.line.parentNode.removeChild(d.line);
    d.item.classList.remove('ek-source');
    if (index >= 0 && d.item.isConnected) d.opts.onDrop(d.item, index);
  }

  function move(x, y, ev) {
    if (drag) { if (ev.cancelable) ev.preventDefault(); drag.x = x; drag.y = y; place(); return; }
    if (!press) return;
    var far = Math.abs(x - press.x) > SLOP || Math.abs(y - press.y) > SLOP;
    if (!far) return;
    if (press.touch && !press.grip) { clearPress(); return; } // a normal scroll, not a drag
    if (ev.cancelable) ev.preventDefault();
    begin(x, y);
  }
  function bindDoc() {
    if (docBound) return;
    docBound = true;
    document.addEventListener('mousedown', function (e) {
      if (e.button !== 0 || drag) return;
      var hit = findOpts(e.target); if (!hit) return;
      press = { item: hit.item, opts: hit.opts, x: e.clientX, y: e.clientY, touch: false };
    });
    document.addEventListener('mousemove', function (e) { move(e.clientX, e.clientY, e); });
    document.addEventListener('mouseup', function () { finish(true); });
    document.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { finish(false); return; }
      var hit = findOpts(e.target); if (!hit) return;
      var t = e.touches[0];
      press = { item: hit.item, opts: hit.opts, x: t.clientX, y: t.clientY, touch: true, grip: !!e.target.closest('.ek-grip') };
      press.timer = setTimeout(function () { if (press) begin(press.x, press.y); }, HOLD_MS);
    }, { passive: true });
    document.addEventListener('touchmove', function (e) { var t = e.touches[0]; move(t.clientX, t.clientY, e); }, { passive: false });
    document.addEventListener('touchend', function (e) { if (drag && e.cancelable) e.preventDefault(); finish(true); }, { passive: false });
    document.addEventListener('touchcancel', function () { finish(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') finish(false); });
    document.addEventListener('contextmenu', function (e) { if (drag || (press && press.touch)) e.preventDefault(); });
    document.addEventListener('dragstart', function (e) { if (findOpts(e.target)) e.preventDefault(); });
    global.addEventListener('blur', function () { finish(false); });
  }
  function dragSort(root, opts) {
    root.__ekDrag = opts;
    if (roots.indexOf(root) < 0) roots.push(root);
    bindDoc();
  }

  /* ---------- dialogs ---------- */
  var box = null;
  function closeDialog() {
    if (!box) return;
    document.removeEventListener('keydown', box.__key);
    box.parentNode.removeChild(box);
    box = null;
  }
  // buttons: [{label, cls, on}] ; the first one is the safe choice (also Esc / tap outside).
  function dialog(title, lines, buttons) {
    closeDialog();
    box = document.createElement('div');
    box.className = 'ek-back';
    var card = document.createElement('div');
    card.className = 'ek-dialog'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true'); card.setAttribute('aria-label', title);
    var h = document.createElement('h3'); h.textContent = title; card.appendChild(h);
    lines.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; card.appendChild(p); });
    function run(b) { closeDialog(); if (b.on) b.on(); }
    buttons.forEach(function (b) {
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'btn ' + (b.cls || 'btn--secondary'); btn.textContent = b.label;
      btn.addEventListener('click', function () { run(b); });
      card.appendChild(btn);
    });
    box.appendChild(card);
    box.addEventListener('click', function (e) { if (e.target === box) run(buttons[0]); });
    box.__key = function (e) { if (e.key === 'Escape') run(buttons[0]); };
    document.addEventListener('keydown', box.__key);
    document.body.appendChild(box);
    card.querySelector('button').focus();
  }
  // used = pauses already taken on this paper.
  function askExit(used, on) {
    var left = Math.max(0, MAX_PAUSES - used), stay = { label: 'Continue the paper', cls: 'btn--primary' };
    if (!left) {
      dialog('No pauses left', ['You have used all ' + MAX_PAUSES + ' pauses.', 'If you leave now, your paper is submitted as it is. You cannot change it afterwards.'],
        [stay, { label: 'Submit paper now', on: on.submit }]);
      return;
    }
    dialog('Leave the paper?', ['Pause: your answers are saved on this device and the clock stops. Pauses left: ' + left + ' of ' + MAX_PAUSES + '.',
      'Skip: your answers are deleted and nothing is submitted.'], [stay,
      { label: 'Pause (' + left + ' left)', on: on.pause },
      { label: 'Skip this paper', cls: 'btn--tertiary', on: function () {
        dialog('Delete your answers?', ['All answers you gave in this paper will be deleted from this device.', 'Pauses already used stay used.'],
          [stay, { label: 'Yes, delete and skip', on: on.skip }]);
      } }]);
  }
  var RULE = 'Press Exit to pause or skip. You can pause ' + MAX_PAUSES + ' times; the clock stops only while paused. Closing the app without pausing does not stop the clock. ' +
    'With no pauses left, leaving the paper submits it. Skipping deletes your answers.';

  global.ExamKit = { MAX_PAUSES: MAX_PAUSES, RULE: RULE, dragSort: dragSort, cancelDrag: function () { finish(false); }, askExit: askExit, dialog: dialog, closeDialog: closeDialog };
})(window);
