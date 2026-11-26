/* Service worker: membuat Jam Ceria bisa dimainkan tanpa internet setelah dibuka sekali. */
const CACHE = 'jam-ceria-v3';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './css/base.css', './css/screens.css', './css/quiz.css', './css/extra.css',
  './js/core.js', './js/art.js', './js/audio.js', './js/questions.js', './js/stickers.js',
  './js/stories1.js', './js/stories2.js', './js/story.js', './js/puzzle.js', './js/screens.js',
  './js/quiz.js', './js/games.js', './js/main.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
    if (res && res.ok && new URL(e.request.url).origin === location.origin) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
    }
    return res;
  }).catch(() => caches.match('./index.html'))));
});
