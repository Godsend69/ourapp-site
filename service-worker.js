self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await caches.delete('ourapp-cache-v1');
    await self.registration.unregister();
  })());
});
