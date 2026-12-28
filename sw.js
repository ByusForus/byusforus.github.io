// Purge obsolete, cached public-site pages and use the network for current content.
self.addEventListener('install', event => { self.skipWaiting(); });
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('imani-cache-')).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
// No media or authentication responses are cached by this service worker.
