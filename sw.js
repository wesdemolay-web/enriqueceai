// EnriqueceAí: guarda a casca do app para abrir rápido e sem internet
const CACHE = 'eai-v' + "1796701818395";
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(resp => { const c = resp.clone(); caches.open(CACHE).then(ca => ca.put(r, c)); return resp; }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
