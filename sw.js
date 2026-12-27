// Só a casca fica em cache, para abrir sem internet. Treinos e aplicativo ficam no banco local do aparelho.
const NAME = '1bao-casca-1', FILES = ['./', './index.html', './manifest.json', './icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('1bao-casca-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const key = r.mode === 'navigate' ? './index.html' : r;
  e.respondWith(caches.open(NAME).then(async c => { const hit = await c.match(key), net = fetch(r).then(x => { if (x.ok) c.put(key, x.clone()); return x; }); if (hit) { e.waitUntil(net.catch(() => {})); return hit; } return net; }));
});
