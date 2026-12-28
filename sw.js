/* FormCoach — service worker : l'app marche entièrement hors ligne.
   - fichiers de l'app : réseau d'abord (mises à jour), copie locale si pas de réseau ou réseau trop lent ;
   - moteur-*.js (moteur de suivi et modèles, ~25 Mo) : copie locale d'abord, téléchargés une seule fois. */
const V = "formcoach-v10-1", ENGINE = "formcoach-moteur-1";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "no-cache" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("formcoach-") && k !== V && k !== ENGINE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin) return;
  if (/\/moteur-[\w-]+\.js$/.test(u.pathname)) {
    e.respondWith(caches.open(ENGINE).then(async (c) => {
      const hit = await c.match(u.pathname); if (hit) return hit;
      const res = await fetch(r); if (res.ok) c.put(u.pathname, res.clone()); return res;
    }));
    return;
  }
  const local = () => caches.match(r, { ignoreSearch: true }).then((m) => m || (r.mode === "navigate" ? caches.match("./index.html") : undefined));
  const net = fetch(u.href, { cache: "no-cache" }).then((res) => { if (res.ok && !u.search) { const cp = res.clone(); caches.open(V).then((c) => c.put(u.pathname, cp)); } return res; });
  const slow = new Promise((ok) => setTimeout(ok, 3000)).then(local);
  e.respondWith(Promise.race([net, slow.then((m) => m || net)]).catch(() => local().then((m) => m || Response.error())));
});
