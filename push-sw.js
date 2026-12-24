// Wordt in de service worker geladen: toont herinneringen en opent de app bij een tik.
self.addEventListener("push", (event) => {
  let msg = { title: "Stamped", body: "", url: "/", tag: "stamped" };
  try {
    msg = { ...msg, ...event.data.json() };
  } catch (e) {
    /* geen of ongeldige inhoud: standaardtekst */
  }
  event.waitUntil(
    self.registration.showNotification(msg.title, {
      body: msg.body,
      icon: "/icon-192.png",
      badge: "/badge-96.png",
      tag: msg.tag,
      data: { url: msg.url },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || "/", self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) if (c.url.startsWith(self.location.origin) && "focus" in c) return c.navigate(url).then((w) => (w || c).focus());
      return self.clients.openWindow(url);
    }),
  );
});
