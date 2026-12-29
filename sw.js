// Legt alle Dateien auf dem Gerät ab, damit der Trainer ohne Internet läuft.
const CACHE = 'trainer-2';
const FILES = ['./', 'index.html', 'engine.js', 'odds.js', 'lessons.js', 'app.css', 'fonts.css',
  'fonts/AbrilFatface0.woff2', 'fonts/Figtree1.woff2', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Zuerst die gespeicherte Datei, im Hintergrund eine neuere holen
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
