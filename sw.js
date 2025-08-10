// sw.js
self.addEventListener("install", (event) => {
  // segera aktifkan SW
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// handle clicks on notifications
self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const data = event.notification.data || {};
  const url = data.url || "/";

  // fokus tab bila sudah terbuka, atau buka tab baru
  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((windowClients) => {
        for (let client of windowClients) {
          // jika ada tab dengan url yang sama, fokuskan
          if (client.url === url && "focus" in client) {
            return client.focus();
          }
        }
        // jika tidak ada, buka window baru
        if (self.clients.openWindow) {
          return self.clients.openWindow(url);
        }
      })
  );
});

// OPTIONAL: handle push event if nanti kamu implement server push
self.addEventListener("push", function (event) {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (e) {
    payload = {
      title: "Push",
      body: event.data ? event.data.text() : "You have a message",
    };
  }
  const title = payload.title || "Server Push";
  const options = {
    body: payload.body || "",
    icon: payload.icon || "/icons/icon-192.png",
    badge: payload.badge || "/icons/icon-192.png",
    data: payload.data || payload,
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
