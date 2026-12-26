// Paintchips offline cache. Written by build-paintchips-web.py; the version changes by itself.
const CACHE = 'paintchips-886c01b35c';
const CORE = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "ink/celestial.webp", "ink/stag.webp", "ink/bicycle.webp", "ink/seaturtle2.webp", "ink/floral.webp", "ink/spacewalk2.webp", "ink/treehouse.webp", "ink/peacock2.webp", "ink/violinist.webp", "ink/harbor.webp"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('paintchips-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

// Opens from the phone's own copy, so it is quick and works offline. A new version
// downloads in the background and shows up the next time the app is opened.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const want = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(want, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
