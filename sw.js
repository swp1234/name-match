const CACHE_NAME = 'name-match-v4-bridge225-storycard-viral1';
const ASSETS = [
  '/name-match/',
  '/name-match/index.html',
  '/name-match/css/style.css',
  '/name-match/js/app.js',
  '/name-match/js/i18n.js',
  '/name-match/js/locales/ko.json',
  '/name-match/js/locales/en.json',
  '/name-match/js/locales/ja.json',
  '/name-match/js/locales/zh.json',
  '/name-match/js/locales/hi.json',
  '/name-match/js/locales/ru.json',
  '/name-match/js/locales/es.json',
  '/name-match/js/locales/pt.json',
  '/name-match/js/locales/id.json',
  '/name-match/js/locales/tr.json',
  '/name-match/js/locales/de.json',
  '/name-match/js/locales/fr.json',
  '/name-match/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
