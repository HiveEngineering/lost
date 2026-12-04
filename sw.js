/* Lost? service worker: app shell network-first; map tiles cache-first (kept for offline use) */
const VER = 'lost-v0.3.0';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-32.png', './icon-180.png'];
const TILES = 'lost-tiles-v1';
const TILE_HOSTS = /tile\.opentopomap\.org|tile\.openstreetmap\.org|server\.arcgisonline\.com|services\.arcgisonline\.com|maps-cartes\.services\.geo\.ca|datacube\.services\.geo\.ca|egisp\.dfo-mpo\.gc\.ca|basemap\.nationalmap\.gov/;
const noCors = new Set();
let puts = 0;
async function trim(cache) { const ks = await cache.keys(); if (ks.length > 15000) for (const k of ks.slice(0, 2000)) await cache.delete(k); }
self.addEventListener('install', e => { e.waitUntil(caches.open(VER).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lost-v') && k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (/app-build\.json$/.test(url.pathname)) return; // always fresh
    if (req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname)) {
      e.respondWith(fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(VER).then(x => x.put('./index.html', c)); } return r; }).catch(() => caches.match('./index.html')));
    } else {
      e.respondWith(caches.match(req, { ignoreSearch: true }).then(m => m || fetch(req).then(r => { if (r.ok) { const c = r.clone(); caches.open(VER).then(x => x.put(req, c)); } return r; })));
    }
    return;
  }
  if (req.destination === 'image' && (TILE_HOSTS.test(url.hostname) || /\/(MapServer|ImageServer)\/(export|exportImage|tile)\b/i.test(url.pathname)) && !/GetFeatureInfo/i.test(url.search)) {
    e.respondWith((async () => {
      const cache = await caches.open(TILES);
      const hit = await cache.match(req.url, { ignoreVary: true });
      if (hit) return hit;
      if (!noCors.has(url.hostname)) {
        try {
          const r = await fetch(req.url, { mode: 'cors', credentials: 'omit' });
          if (r.ok) cache.put(req.url, r.clone()).then(() => { if (++puts % 500 === 0) trim(cache); }).catch(() => { });
          return r;
        } catch (err) { if (self.navigator.onLine) noCors.add(url.hostname); }
      }
      return fetch(req);
    })());
  }
});
