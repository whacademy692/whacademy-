/**
 * nav-boot.js — paints the full side menu before the other scripts run, so tabs do not pop in one by one.
 * The menu of the last page is kept for this browser tab only and re-used for the same login.
 * router.js then re-checks every item (plan and subject rules) as before.
 */
(function () {
  'use strict';
  function who() { try { return String(JSON.parse(window.localStorage.getItem('wha:session_token')) || '').slice(-16); } catch (e) { return ''; } }
  var parts = ['.sidebar__nav', '.sidebar__footer'];
  function find(sel) { return document.querySelector('nav.sidebar ' + sel) || (sel === '.sidebar__footer' ? document.querySelector('nav.sidebar > div[style*="margin-top:auto"]') : null); }
  try {
    var me = who(), saved = JSON.parse(window.sessionStorage.getItem('wha:nav') || 'null');
    if (me && saved && saved.who === me) {
      var page = window.location.pathname.split('/').pop() || 'index.html';
      parts.forEach(function (sel, i) {
        var box = find(sel);
        if (!box || !saved.html[i]) return;
        box.innerHTML = saved.html[i];
        if (i === 1) box.classList.add('sidebar__footer');
        Array.prototype.forEach.call(box.querySelectorAll('[data-nav-page]'), function (a) {
          if (a.getAttribute('data-nav-page') === page) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
        });
        if (i === 0) box.scrollTop = saved.top || 0;
      });
    }
  } catch (e) { /* first visit: the normal menu is shown */ }
  window.addEventListener('pagehide', function () {
    try {
      var me = who(), nav = find('.sidebar__nav');
      if (!me || !nav) { window.sessionStorage.removeItem('wha:nav'); return; }
      window.sessionStorage.setItem('wha:nav', JSON.stringify({ who: me, top: nav.scrollTop, html: parts.map(function (s) { var b = find(s); return b ? b.innerHTML : ''; }) }));
    } catch (e) { /* storage blocked */ }
  });
})();
