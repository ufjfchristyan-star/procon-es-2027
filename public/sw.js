// Rede primeiro: com internet, sempre a versão publicada; sem internet, a última cópia aberta.
const CACHE = 'procon-es-2027-v4';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  ),
);

self.addEventListener('message', (e) => {
  if (!Array.isArray(e.data?.precache)) return;
  e.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      const keep = new Set(e.data.precache);
      await cache.addAll([...keep]);
      // Remove arquivos de versões antigas
      for (const req of await cache.keys()) if (!keep.has(req.url)) await cache.delete(req);
    }),
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(request).catch(async () => {
      const cached = await caches.match(request, { ignoreSearch: true, ignoreVary: true });
      return cached ?? Response.error();
    }),
  );
});
