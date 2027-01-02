// LIC needs online data. Cache only a public offline explanation, never account content.
const RELEASE = 'ffb58b1ba339ad6cb37c';
const PREFIX = 'invincible-lic-offline-';
const CACHE = PREFIX + RELEASE;
const OFFLINE = '/invincible/lic/offline.html';
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        await cache.add(new Request(OFFLINE, { cache: 'reload' }));
      } catch (error) {
        await caches.delete(CACHE);
        throw error;
      }
    })(),
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});
self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    !url.pathname.startsWith('/invincible/lic/')
  )
    return;
  // Revalidate same-origin code without storing any app or customer data.
  if (event.request.mode !== 'navigate') {
    if (['script','style'].includes(event.request.destination) && event.request.cache === 'default')
      event.respondWith(fetch(event.request, {cache:'no-cache'}));
    return;
  }
  event.respondWith(
    fetch(event.request, {cache:'no-store'}).catch(async () => {
      const cache = await caches.open(CACHE);
      return (
        (await cache.match(OFFLINE)) ||
        new Response('Connect to the internet and reopen LIC Workspace.', { status: 503 })
      );
    }),
  );
});
