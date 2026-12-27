// Kanıt Defteri — çevrimdışı önbellek
const ONBELLEK = 'kanitdefteri-v5';
const DOSYALAR = ['./', './index.html', './stil.css', './vakalar.js', './gorsel.js', './oyun.js', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('kanitdefteri') && x !== ONBELLEK).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
// Dosyalar hep aynı sürümün önbelleğinden gelir. Güncelleme için ONBELLEK sürümünü artır; oyun yenisi inince haber verir.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(ONBELLEK).then(async c => (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(async h => {
    if (e.request.mode === 'navigate') return c.match('./index.html');
    throw h;
  })));
});
