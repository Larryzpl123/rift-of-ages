// Network first, so players always get the newest version; the cache is only used offline.
const CACHE = 'rift-of-ages';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const page = e.request.mode === 'navigate';
  e.respondWith(
    fetch(page ? new Request(url.href, { cache: 'no-cache' }) : e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(page ? './' : e.request, copy)); }
      return r;
    }).catch(() => caches.match(page ? './' : e.request).then(r => r || Response.error()))
  );
});
