const CACHE_NAME = 'yukk-forex-shell-v2.13.2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png', './icon-32.png', './assets/yukk-logo.svg', './assets/yukk-app-icon.svg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(request).then(response => {
    if (response && response.ok) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  }).catch(() => caches.match(request).then(cached => cached || caches.match('./index.html'))));
});


// Push notifications: the Worker must send Web Push payloads to a saved subscription.
self.addEventListener('push', event => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (_) {
    payload = { body: event.data ? event.data.text() : '' };
  }
  const title = String(payload.title || 'YUKK FOREX SIGNAL').slice(0, 80);
  const options = {
    body: String(payload.body || payload.message || 'New trading update is available.').slice(0, 240),
    icon: './assets/yukk-app-icon.svg',
    badge: './icon-32.png',
    tag: String(payload.tag || payload.id || 'yukk-forex-update').slice(0, 100),
    renotify: Boolean(payload.renotify),
    data: { url: typeof payload.url === 'string' ? payload.url : './' },
    timestamp: Number.isFinite(Number(payload.timestamp)) ? Number(payload.timestamp) : Date.now()
  };
  if (Array.isArray(payload.actions)) {
    options.actions = payload.actions.slice(0, 2).map(action => ({
      action: String(action.action || '').slice(0, 32),
      title: String(action.title || '').slice(0, 32)
    }));
  }
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = event.notification && event.notification.data && event.notification.data.url;
  let destination = self.registration.scope;
  try {
    const parsed = new URL(typeof target === 'string' ? target : './', self.registration.scope);
    if (parsed.origin === self.location.origin) destination = parsed.href;
  } catch (_) {}
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if (new URL(client.url).origin === self.location.origin) {
        await client.navigate(destination);
        return client.focus();
      }
    }
    return self.clients.openWindow(destination);
  })());
});
