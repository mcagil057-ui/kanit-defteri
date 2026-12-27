// Kanıt Defteri — çevrimdışı önbellek
const ONBELLEK = 'kanitdefteri-v3';
const DOSYALAR = ['./', './index.html', './stil.css', './vakalar.js', './gorsel.js', './oyun.js', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR.map(d => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== ONBELLEK).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
// Önce önbellekten aç (internetsiz çalışsın), arkadan yenisini indir (güncelleme bir sonraki açılışta gelir).
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(ONBELLEK).then(async c => {
    const eski = await c.match(e.request, { ignoreSearch: true });
    const yeni = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => null);
    return eski || (await yeni) || c.match('./index.html');
  }));
});
