// Guarda el Tesoro hispánico para usarlo sin conexión. Solo toca su propia caja.
const V = 'tesoro-hispanico-v3';
const ARCH = ['./', 'index.html', 'manifest.webmanifest', 'tesoro-icono.svg', 'tesoro-icono-192.png', 'tesoro-icono-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(ARCH))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('tesoro-hispanico-') && k !== V).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
