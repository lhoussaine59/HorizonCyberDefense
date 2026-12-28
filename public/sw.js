// Service worker minimal de HCD : rend le site installable (PWA).
// Il ne met rien en cache : toujours la version en ligne du site.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
