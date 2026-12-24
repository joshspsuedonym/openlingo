// OpenLingo service worker: keeps the app working offline. Files are served from the cache
// and refreshed from the network in the background, so an update shows on the next visit.
// tests/validate.mjs checks that FILES lists every script and stylesheet in index.html.
const V = 'openlingo-10';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/apple-touch-icon.png',
  'css/fonts.css',
  'css/style.css',
  'js/courses/sr.js',
  'js/courses/sr-ext.js',
  'js/courses/sr-a2.js',
  'js/courses/sr-b1.js',
  'js/courses/sr-b2.js',
  'js/courses/sr-c1.js',
  'js/courses/sr-c2.js',
  'js/courses/sr-read.js',
  'js/courses/sr-words.js',
  'js/courses/sr-read2.js',
  'js/courses/sr-read3.js',
  'js/courses/ru.js',
  'js/courses/ru-ext.js',
  'js/courses/ru-a2.js',
  'js/courses/ru-b1.js',
  'js/courses/ru-b2.js',
  'js/courses/ru-c1.js',
  'js/courses/ru-c2.js',
  'js/courses/ru-read.js',
  'js/courses/ru-words.js',
  'js/courses/ru-read2.js',
  'js/courses/ru-read3.js',
  'js/courses/zh.js',
  'js/courses/zh-ext.js',
  'js/courses/zh-a2.js',
  'js/courses/zh-b1.js',
  'js/courses/zh-b2.js',
  'js/courses/zh-c1.js',
  'js/courses/zh-c2.js',
  'js/courses/zh-read.js',
  'js/courses/zh-words.js',
  'js/courses/zh-read2.js',
  'js/courses/zh-read3.js',
  'js/courses/fr.js',
  'js/courses/fr-a2.js',
  'js/courses/fr-b1.js',
  'js/courses/fr-b2.js',
  'js/courses/fr-c1.js',
  'js/courses/fr-c2.js',
  'js/courses/fr-read.js',
  'js/courses/fr-words.js',
  'js/courses/fr-read2.js',
  'js/courses/fr-read3.js',
  'js/courses/es.js',
  'js/courses/es-a2.js',
  'js/courses/es-b1.js',
  'js/courses/es-b2.js',
  'js/courses/es-c1.js',
  'js/courses/es-c2.js',
  'js/courses/es-read.js',
  'js/courses/es-words.js',
  'js/courses/es-read2.js',
  'js/courses/es-read3.js',
  'js/courses/pl.js',
  'js/courses/pl-a2.js',
  'js/courses/pl-b1.js',
  'js/courses/pl-b2.js',
  'js/courses/pl-c1.js',
  'js/courses/pl-c2.js',
  'js/courses/pl-read.js',
  'js/courses/pl-words.js',
  'js/courses/pl-read2.js',
  'js/courses/pl-read3.js',
  'js/courses/uk.js',
  'js/courses/uk-a2.js',
  'js/courses/uk-b1.js',
  'js/courses/uk-b2.js',
  'js/courses/uk-c1.js',
  'js/courses/uk-c2.js',
  'js/courses/uk-read.js',
  'js/courses/uk-words.js',
  'js/courses/uk-read2.js',
  'js/courses/uk-read3.js',
  'js/grammar.js',
  'js/grammar-ext.js',
  'js/grammar-b2.js',
  'js/grammar-c1.js',
  'js/grammar-es.js',
  'js/grammar-pl.js',
  'js/grammar-uk.js',
  'js/app.js',
  'fonts/rubik-cyrillic-ext.woff2',
  'fonts/rubik-cyrillic.woff2',
  'fonts/rubik-latin-ext.woff2',
  'fonts/rubik-latin.woff2',
];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
