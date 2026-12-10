/* SAT1600 service worker: keeps the app shell and downloaded content packs available offline.
   Timed mock tests and the AI tutor still need a connection in the full product. */
const SHELL = "sat1600-shell-v1";
self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(["./", "./manifest.webmanifest", "./assets/logo.webp"])).catch(() => {}));
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== "GET" || url.origin !== location.origin) return;
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then((res) => { const c = res.clone(); caches.open(SHELL).then((x) => x.put("./", c)); return res; })
      .catch(() => caches.match("./").then((m) => m || Response.error())));
    return;
  }
  e.respondWith(caches.match(r).then((m) => m || fetch(r).then((res) => {
    if (res.ok && url.pathname.includes("/assets/")) { const c = res.clone(); caches.open(SHELL).then((x) => x.put(r, c)); }
    return res;
  })));
});
