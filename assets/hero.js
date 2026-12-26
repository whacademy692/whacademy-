/* Pause hero animations when off screen or when the visitor prefers reduced motion. */
(function () {
  var hero = document.querySelector('.wha-hero'), svg = hero && hero.querySelector('.wh-art svg');
  if (!svg || !svg.pauseAnimations) return;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still) { svg.setCurrentTime(1); svg.pauseAnimations(); return; }
  if (!('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (e) {
    var on = e[e.length - 1].isIntersecting;
    hero.classList.toggle('wh-off', !on);
    if (on) svg.unpauseAnimations(); else svg.pauseAnimations();
  }).observe(hero);
})();
