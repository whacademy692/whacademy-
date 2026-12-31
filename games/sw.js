/**
 * sw.js — W.H. Academy Service Worker
 *
 * Cache-first for static assets (engine/UI shell), network-first with
 * offline fallback for chapter content.
 */
// Bump on every frontend deploy.
// v142: GitHub Pages sends max-age=600, and cache.add()/fetch() inside a worker honour that browser cache, so a
// just-deployed site kept serving the OLD files (new look for a second after a hard refresh, then old again).
// Fix: pre-cache and revalidate with cache:'reload' / 'no-cache', and app files (html/css/js) are NETWORK-FIRST.
// v174: a failed network fetch + empty cache used to answer undefined -> Chrome "This site can't be reached ERR_FAILED"
// (pages then opened a few seconds later on the next try). Now: one quick retry, then cache, then a friendly self-retrying page.
// v175: Class 11 Physics Unit 3 (Translatory Motion) game content + notes page added.
// v178: Class 11 Physics Unit 4 (Rotational and Circular Motion) game content + notes page added.
// v180: Class 11 Physics Unit 5 (Work and Energy) game content + notes page; Unit 4 notes page head fixed.
// v182: Class 11 Physics Unit 5 (Work and Energy) animations and questions; Unit 6 (Fluid Mechanics) notes page, animations, 3-D models and questions.
// v183: API requests now go through api.whacademypk.com (Cloudflare Worker).
// v184: Class 11 Physics Unit 7 (Physics of Solids) game content + notes page added.
// v185: Class 11 Physics Unit 7 (Physics of Solids) animations, 3-D models and advanced-game questions added; chapter-tab Back link fixed.
// v186: Class 11 Physics Unit 9 (Waves) game content + notes page added.
// v187: Class 11 Physics Unit 9 (Waves) animations, 3-D models, solved exercise and advanced-game questions added.
// v188: Class 11 Physics Unit 9 (Waves) and Unit 10 (Electrostatics) game content + notes pages added.
// v189: Class 11 Physics Unit 10 (Electrostatics) animations, 3-D models, solved exercise and advanced-game questions added.
// v193: Class 10 Maths Unit 3 (Matrices and Determinants) animations, solved exercise and advanced-game questions added.
// v194: Class 10 Maths Unit 2 (Quadratic Equations) notes page and game content added.
// v195: Class 10 Maths Unit 2 (Quadratic Equations) animations, solved exercise and advanced-game questions added.
// v197: Class 10 Maths Unit 4 (Linear and Quadratic Inequalities) animations, solved exercise and advanced-game questions added.
// v198: Class 10 Maths Unit 5 (Algebraic Fractions) notes page and game content added.
// v199: Class 10 Maths Unit 5 (Algebraic Fractions) animations, solved exercise and advanced-game questions added.
// v200: new "Exercise Solutions" tab: Class 11 Maths Unit 1, Exercise 1.1 first (test).
// v201: Exercise Solutions empty-state now says why (class/board/subjects).
// v202: Exercise Solutions Ex 1.1 re-written step by step in academy style; phone maths fits.
// v203: Ex 1.1 final format: blue solution / orange reference / green answer boxes with a colour key, bigger maths; public Complex Numbers page uses the same format (15 of 32 parts).
// v204: Exercise Solutions: one purple card for the whole working + one orange card for all references; Class 11 Maths Unit 1 complete (Ex 1.2, 1.3, 1.4, Review) with 5 scenario MCQ tests and a 100-MCQ practice set; public Complex Numbers page in the new format.
// v205: Exercise Solutions tab shown only when the student's subjects include Maths; source wording removed from Test 1 and a reference text.
// v206: Exercise Solutions: Class 11 Maths Unit 2, Exercises 2.1 to 2.4 (wide matrices have a phone layout).
// v207: Exercise Solutions: Class 11 Maths Unit 2, Exercises 2.5, 2.6 and the Review Exercise (Unit 2 complete).
// v213: teacher pen on every tab: small-icon mode, hide sidebar, whiteboard, rubbing eraser, text fonts/resize, Save PDF.
// v232: PIN set/reset sends the one-time proof token (backend v12.37).
// v246: new "Courses" tab (Class 11 Maths, Chapter 1).
// v248: Courses Chapter 2 (Matrices and Determinants); Plus = Chapters 1 to 4.
// v249: Courses Chapters 3 (Vectors) and 4 (Sequences and Series).
// v250: every tab re-checks the plan; Courses Chapter 5.
// v251: plan changes apply live, without reloading a page in use.
// v252: a refresh continues an unfinished game at the same question.
// v253: Courses Chapters 6 to 9 (the full Class 11 Maths book); student login turns the teacher pen off.
// v254: the teacher pen needs a pass from the teacher or admin panel, checked by the server.
// v255: course progress is saved on the server.
const CACHE_VERSION = 'wha-v279'; /* Boss Battle: chapter number for Physics titles; paper length on the start screen */
const STATIC_CACHE = `${CACHE_VERSION}-static`;

// Network fetch with ONE quick retry (a cold/failed connection usually works the second time).
function fetchRetry(request) {
  return fetch(request, { cache: 'no-cache' }).catch((err) => {
    console.warn('[sw] network fetch failed, retrying once:', request.url, err && err.message);
    return new Promise((resolve) => setTimeout(resolve, 400)).then(() => fetch(request, { cache: 'no-cache' }));
  });
}

// Last resort when the network AND the cache both have nothing: never hand the browser `undefined`.
function offlineFallback(request) {
  if (request.mode !== 'navigate') return Response.error();
  const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Reconnecting - W.H. Academy</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;' +
    'background:#0f172a;color:#e2e8f0;font-family:system-ui,sans-serif;text-align:center;padding:24px}h1{font-size:1.25rem;margin:0 0 8px}' +
    'p{margin:0 0 16px;color:#94a3b8}button{background:#4f46e5;color:#fff;border:0;border-radius:8px;padding:10px 18px;font-size:1rem;cursor:pointer}</style></head>' +
    '<body><div><h1>Reconnecting&hellip;</h1><p id="m">Your connection dropped for a moment. Trying again.</p>' +
    '<button onclick="location.reload()">Try again now</button></div>' +
    '<script>var n=0;setInterval(function(){if(++n<=6)location.reload();else document.getElementById("m").textContent="Still cannot connect. Check your internet and tap Try again."},2500)</script></body></html>';
  return new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

const STATIC_ASSETS = [
  'welcome.html', 'login.html', 'dashboard.html', 'profile.html', 'settings.html',
  'games.html', 'leaderboard.html', 'revision.html', 'achievements.html', 'boss-battle.html', 'badges.html',
  'progress.html', 'guide.html', 'advanced-games.html', 'advanced-ranks.html',
  'assets/css/pages/adv.css', 'assets/js/adv-games.js', 'assets/js/adv-ranks.js',
  'animations.html', 'anim-player.html', 'exercise-solutions.html', 'upgrade.html', 'fee.html',
  'assets/css/pages/ex.css', 'assets/js/ex-registry.js', 'assets/js/ex-registry-ch8.js', 'assets/js/ex-fig.js', 'assets/js/ex-graph.js', 'assets/js/ex-slo.js', 'assets/js/ex-hub.js', 'assets/css/pages/ex-pen.css', 'assets/js/ex-pen.js', 'assets/js/ex-pdf.js',
  'courses.html', 'assets/css/pages/courses.css', 'assets/js/course-registry.js', 'assets/js/courses.js',
  'assets/css/pages/upgrade.css', 'assets/js/upgrade.js',
  'assets/css/pages/requests.css', 'assets/js/requests.js',
  'assets/css/pages/anim.css', 'assets/js/anim-registry.js', 'assets/js/anim-text.js', 'assets/js/anim-hub.js', 'assets/js/anim-player.js', 'assets/js/hub-common.js', 'assets/js/chapter-art.js', 'assets/js/nav-boot.js',
  'assets/js/anim-expr.js', 'assets/js/anim-engine.js', 'assets/js/anim-shapes.js', 'assets/js/anim-ui.js',
  'assets/js/anim-controls.js', 'assets/js/anim-scenes.js', 'assets/js/anim-fluid.js', 'assets/js/anim-solid.js', 'assets/js/anim-heat.js', 'assets/js/anim-field.js', 'assets/js/anim-house.js', 'assets/js/anim-wave.js', 'assets/js/anim-electro.js', 'assets/js/anim-measure.js', 'assets/css/pages/anim-scenes.css',
  'assets/css/pages/boss-battle.css', 'assets/js/boss-battle.js', 'assets/js/badges.js',
  'assets/css/pages/boss-steps.css', 'assets/css/pages/boss-badges.css', 'assets/js/katex-render.js',
  'assets/css/pages/boss-kpk-exam.css', 'assets/js/boss-kpk-exam.js',
  'assets/css/pages/boss-fbm-exam.css', 'assets/js/boss-fbm-exam.js',
  'assets/css/pages/exam-kit.css', 'assets/js/exam-kit.js',
  'assets/vendor/katex/katex.min.js', 'assets/vendor/katex/katex.min.css',
  'assets/css/variables.css', 'assets/css/main.css', 'assets/css/layout.css',
  'assets/css/components.css', 'assets/css/animations.css', 'assets/css/responsive.css',
  'assets/css/pages/login.css', 'assets/css/pages/dashboard.css', 'assets/css/pages/games.css',
  'assets/css/pages/profile.css', 'assets/css/pages/settings.css',
  'assets/css/notifications-center.css',
  'assets/js/utils.js', 'assets/js/storage.js', 'assets/js/api.js', 'assets/js/router.js',
  'assets/js/auth.js', 'assets/js/dashboard.js', 'assets/js/games.js', 'assets/js/profile.js',
  'assets/js/leaderboard.js', 'assets/js/revision.js', 'assets/js/progress.js', 'assets/js/animations.js',
  'assets/js/notifications.js', 'assets/js/notifications-center.js', 'assets/js/app.js',
  'assets/js/scope.js', 'assets/js/content-registry.js', 'assets/js/fee.js',
  'manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) =>
      Promise.all(STATIC_ASSETS.map((asset) =>
        cache.add(new Request(asset, { cache: 'reload' })).catch(() => {
          console.warn('[sw] could not pre-cache:', asset);
        })
      ))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys
        .filter((key) => key.startsWith('wha-') && key !== STATIC_CACHE)
        .map((key) => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

/* Closed-app Web Push delivery. Payload is produced by the trusted backend. */
self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (_) {
    payload = {
      title: 'W.H. Academy',
      body: event.data ? event.data.text() : 'You have a new W.H. Academy update.'
    };
  }

  const title = String(payload.title || 'W.H. Academy').slice(0, 140);
  const body = String(payload.body || payload.message || 'You have a new W.H. Academy update.').slice(0, 500);

  let targetUrl = new URL('dashboard.html', self.registration.scope).href;
  try {
    const candidate = new URL(String(payload.url || 'dashboard.html'), self.registration.scope);
    if (candidate.origin === self.location.origin &&
        candidate.pathname.startsWith(new URL(self.registration.scope).pathname)) {
      targetUrl = candidate.href;
    }
  } catch (_) {}

  const options = {
    body,
    tag: String(payload.tag || 'wha-update').slice(0, 120),
    renotify: !!payload.renotify,
    data: {
      url: targetUrl,
      notificationId: String(payload.notificationId || '')
    }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  let targetUrl = new URL('dashboard.html', self.registration.scope).href;
  try {
    const candidate = new URL(
      String((event.notification.data && event.notification.data.url) || 'dashboard.html'),
      self.registration.scope
    );
    if (candidate.origin === self.location.origin &&
        candidate.pathname.startsWith(new URL(self.registration.scope).pathname)) {
      targetUrl = candidate.href;
    }
  } catch (_) {}

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (clients) => {
      for (const client of clients) {
        try {
          if (new URL(client.url).origin === self.location.origin) {
            if ('navigate' in client) await client.navigate(targetUrl);
            return client.focus();
          }
        } catch (_) {}
      }
      return self.clients.openWindow(targetUrl);
    })
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET') return;
  if (url.origin !== self.location.origin) return;

  // Chapter content and animation specs: network-first so a corrected lesson
  // reaches students immediately; the cached copy is only the offline fallback.
  // Advanced games (Neon Racer / Auto Defense) are a module graph: every file must come from the SAME deploy,
  // so they are network-first too (cache-first would mix an old racer/scene.js with a new defense.js and break the game).
  const isAdvGame = url.pathname.includes('/games/advanced/') || /\/assets\/js\/adv-(games|ranks)\.js$/.test(url.pathname) ||
    url.pathname.endsWith('/assets/css/pages/adv.css') || /\/advanced-(games|ranks)\.html$/.test(url.pathname);
  const isChapterContent = isAdvGame || (url.pathname.includes('/games/classes/') || url.pathname.includes('/games/anim-data/')) &&
    (url.pathname.endsWith('.json') || url.pathname.endsWith('.html') ||
     url.pathname.endsWith('.css') || url.pathname.endsWith('.js'));

  if (isChapterContent) {
    event.respondWith(
      fetchRetry(event.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(STATIC_CACHE).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match(event.request).then((cached) => cached || offlineFallback(event.request)))
    );
    return;
  }

  // App shell (pages, styles, scripts, manifest): network-first so a deploy shows at once; the cache is only the offline fallback.
  // 'no-cache' = always revalidate with the server (a cheap 304 when nothing changed), ignoring GitHub's 10-minute max-age.
  const isAppFile = event.request.mode === 'navigate' || /\.(html|css|js|json)$/.test(url.pathname);
  if (isAppFile) {
    event.respondWith(
      fetchRetry(event.request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((cached) => cached || offlineFallback(event.request)))
    );
    return;
  }

  // Everything else (images, fonts): cache-first, refreshed in the background.
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networked = fetch(event.request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networked;
    })
  );
});
