// Startet die App auch ohne Netz: sofort aus dem Speicher, Aktualisierung im Hintergrund.
const CACHE = 'zeiterfassung-v1';
const FILES = ['ZeiterfassungsApp.html', 'index.html', 'manifest.webmanifest', 'icon.svg'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = url.origin + url.pathname; // ohne ?nfc=1
  const fresh = fetch(e.request).then(async r => {
    if (r.ok && !r.redirected) {
      const copy = r.clone();
      await (await caches.open(CACHE)).put(key, copy);
    }
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fresh));
});
