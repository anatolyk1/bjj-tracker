/* ════════════════════════════════════════
   BJJ Tracker — Service Worker
   Cache-first + network fallback
════════════════════════════════════════ */

const CACHE   = 'bjj-tracker-v1';
const OFFLINE = './index.html';

const PRECACHE = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap',
];

/* ── INSTALL: pré-carrega todos os assets ── */
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

/* ── ACTIVATE: remove caches antigos ── */
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/* ── FETCH: cache-first, network fallback ── */
self.addEventListener('fetch', e => {
  // Ignora requests que não são GET
  if (e.request.method !== 'GET') return;

  // Ignora requests de outras origens (exceto Google Fonts)
  const url = new URL(e.request.url);
  const isSameOrigin  = url.origin === self.location.origin;
  const isGoogleFonts = url.hostname.includes('fonts.googleapis.com') ||
                        url.hostname.includes('fonts.gstatic.com');

  if (!isSameOrigin && !isGoogleFonts) return;

  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;

      return fetch(e.request)
        .then(response => {
          if (!response || response.status !== 200) return response;

          // Cacheia a resposta para uso futuro
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(e.request, clone));
          return response;
        })
        .catch(() => {
          // Offline e não tem cache: serve o index
          if (e.request.destination === 'document') {
            return caches.match(OFFLINE);
          }
        });
    })
  );
});

/* ── SYNC: mostra notificação de update disponível ── */
self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});
