
const CACHE_NAME = "yukk-forex-v2";
const APP_FILES = [
  "/yukk-forex-signal/",
  "/yukk-forex-signal/index.html",
  "/yukk-forex-signal/manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request).catch(async () => {
      const cached = await caches.match(event.request);
      return cached || caches.match("/yukk-forex-signal/");
    })
  );
});

self.addEventListener("push", event => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch {
    data = { body: event.data ? event.data.text() : "New trading update" };
  }

  event.waitUntil(
    self.registration.showNotification(data.title || "YUKK FOREX SIGNAL", {
      body: data.body || "New signal update",
      icon: "/yukk-forex-signal/icon-192.png",
      badge: "/yukk-forex-signal/icon-192.png",
      data: { url: data.url || "/yukk-forex-signal/" },
      tag: data.tag || "yukk-forex",
      renotify: true
    })
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const target = new URL(
    event.notification.data?.url || "/yukk-forex-signal/",
    self.location.origin
  ).href;

  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true })
      .then(windows => {
        for (const client of windows) {
          if (client.url.startsWith(self.location.origin)) {
            return client.focus();
          }
        }
        return clients.openWindow(target);
      })
  );
});
