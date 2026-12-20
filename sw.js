/* FormCoach — service worker : l'app marche hors ligne après la première visite.
   - fichiers de l'app : réseau d'abord (les mises à jour arrivent), cache en secours ;
   - moteur MediaPipe (jsDelivr) : cache après le premier chargement ;
   - le modèle de suivi (storage.googleapis.com) est mis en cache par l'app elle-même. */
const V = "formcoach-v4-1", CDN = "formcoach-cdn";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("formcoach-v") && k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin === location.origin) {
    e.respondWith(fetch(r).then((res) => { if (res.ok) { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r).then((m) => m || caches.match("./index.html"))));
  } else if (u.hostname === "cdn.jsdelivr.net") {
    e.respondWith(caches.open(CDN).then(async (c) => {
      const hit = await c.match(r); if (hit) return hit;
      const res = await fetch(r); if (res.ok) c.put(r, res.clone()); return res;
    }));
  }
});
