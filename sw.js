// Minimal service worker for PWA installability. Version 2.
// Passthrough only: no caching, so the game always loads the latest version.
self.addEventListener('install', function (event) { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('message', function (event) {
  if (event.data && event.data.type === 'SKIP_WAITING') { self.skipWaiting(); }
});
self.addEventListener('fetch', function (event) {
  event.respondWith(fetch(event.request));
});
