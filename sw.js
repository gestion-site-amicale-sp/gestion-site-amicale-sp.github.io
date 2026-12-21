// Service worker de l'appli : uniquement pour les notifications « Wizz » (aucun cache).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { corps: e.data && e.data.text() }; }
  const titre = d.titre || "📳 Wizz !";
  const opts = {
    body: d.corps || "La base de données a été mise à jour.",
    icon: "assets/icon-192.png",
    badge: "assets/icon-192.png",
    tag: d.type === "connexion" ? "connexion" : "wizz",
    renotify: true,
    vibrate: d.type === "connexion" ? [80, 40, 80] : [120, 60, 120, 60, 260],
    data: { url: d.url || (d.type === "connexion" ? "./" : "./?wizz=1"), d }
  };
  e.waitUntil((async () => {
    const cl = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    cl.forEach(c => c.postMessage(d.type === "connexion" ? { cnx: d } : { wizz: d }));
    await self.registration.showNotification(titre, opts);
  })());
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./?wizz=1", self.registration.scope).href;
  e.waitUntil((async () => {
    const cl = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of cl) {
      if (c.url.startsWith(self.registration.scope)) {
        const dd = (e.notification.data && e.notification.data.d) || {};
        if (dd.type !== "connexion") c.postMessage({ wizz: dd, clic: true });
        return c.focus();
      }
    }
    return self.clients.openWindow(url);
  })());
});
