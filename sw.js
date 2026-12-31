// Guarda la app para usarla sin conexión.
// Solo toca sus propias cajas: en este sitio viven otras apps (como LECTIO) con las suyas.
const V = 'cuaderno-lectio-v4';
const ARCH = ['./', 'index.html', 'datos.json', 'icono.svg', 'icono-192.png', 'icono-256.png', 'icono-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(ARCH))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cuaderno-lectio-') && k !== V).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
