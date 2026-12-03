// Service worker: guarda o app inteiro para funcionar offline.
// Ao alterar qualquer arquivo do site, aumente a versão abaixo.
const VERSAO = 'estudos-v6';
const ARQUIVOS = [
  './', 'index.html', 'styles.css', 'app.js', 'data.js', 'ligacoes.js', 'videos.js', 'questoes.js', 'manifest.webmanifest',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache primeiro; se não houver, rede (e guarda para a próxima vez).
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== location.origin) return; // vídeos do YouTube etc. vão direto à rede
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit ||
      fetch(e.request).then(res => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copia = res.clone();
          caches.open(VERSAO).then(c => c.put(e.request, copia));
        }
        return res;
      }).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : undefined)
    )
  );
});
