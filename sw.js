// Renuevo de Sion · Alabanza 2.0.0: guarda la app en el dispositivo para abrir al instante y sin internet.
const CACHE = 'renuevo-alabanza-2.0.0';
const SHELL = ["./", "index.html", "app.css?v=2.0.0", "app.js?v=2.0.0", "manifest.webmanifest", "icon-192.png", "icon-512.png", "fonts/atkinson-400.woff2", "fonts/atkinson-700.woff2", "fonts/bricolage.woff2", "fonts/plexmono-500.woff2"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); });
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('renuevo-alabanza') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }) || (e.request.mode === 'navigate' ? await c.match('index.html') : null);
    if (hit) return hit;
    try { const r = await fetch(e.request); if (r && r.ok) c.put(e.request, r.clone()); return r; } catch (err) { return new Response('', { status: 504 }); }
  }));
});
