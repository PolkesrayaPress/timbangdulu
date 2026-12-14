const VERSION = '2.7.0';
const CACHE = 'timbang-dulu-app-v2-7-0';
const PREFIX = 'timbang-dulu-app-';
const ASSETS = ['./index.html', './style.css', './app.js', './pwa.js', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png'];
const allowed = new Set(ASSETS.map(path => new URL(path, self.registration.scope).href));
const home = new URL('./index.html', self.registration.scope).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => Promise.all(ASSETS.map(path => {
    const url = new URL(path, self.registration.scope);
    return fetch(new Request(url, {cache: 'reload'})).then(response => {
      if (!response.ok || response.type === 'opaque') throw new Error('Aset PWA gagal dimuat: ' + path);
      return cache.put(url.href, response);
    });
  }))));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => (key.startsWith(PREFIX) || key.startsWith('timbang-dulu-v1-')) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => (await caches.match(home)) || new Response('TIMBANG DULU belum tersimpan untuk penggunaan offline.', {status: 503})));
    return;
  }
  const canonical = url.origin + url.pathname;
  if (!allowed.has(canonical)) return;
  // An HTML update can arrive while an older worker still controls the page.
  // Never answer a newer versioned asset request with an older cached script.
  if (url.searchParams.has('tdv') && url.searchParams.get('tdv') !== VERSION) {
    event.respondWith(fetch(request));
    return;
  }
  event.respondWith(caches.match(canonical).then(hit => hit || fetch(request)));
});
