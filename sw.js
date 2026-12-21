/* Offline app shell + map tiles you have already looked at. Live place/road search always uses the network. */
const CACHE = "amd-shell-v24", TILES = "amd-tiles-v1", MAX_TILES = 500;
const SHELL = ["./", "index.html", "app.js", "data.js", "data/amts.js", "amts.js", "translit.js", "router.js", "sched.js", "manifest.webmanifest",
  "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "icons/icon-192.png", "icons/icon-512.png", "art/jali.svg", "art/torana.svg", "art/lotus.svg", "art/mandala.svg", "art/rangoli.svg"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== TILES).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });

async function trim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_TILES; i++) await cache.delete(keys[i]);     // oldest first
}
// map tiles: network first (normal browsing, no bulk downloading), keep the ones you viewed for offline use
async function tile(req) {
  const cache = await caches.open(TILES);
  try {
    const r = await fetch(new Request(req.url, { mode: "cors", credentials: "omit" }));
    if (r.ok) { cache.put(req.url, r.clone()).then(() => trim(cache)).catch(() => {}); }
    return r;
  } catch (e) {
    const m = await cache.match(req.url);
    return m || Response.error();
  }
}
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (/(^|\.)tile\.openstreetmap\.org$/.test(u.hostname)) { e.respondWith(tile(e.request)); return; }
  if (u.origin !== location.origin) return;                                              // everything else: network only
  const key = u.origin + u.pathname;                                                      // ignore ?v= and ?cache-busters so files are stored once
  e.respondWith(fetch(e.request, { cache: "no-store" }).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); } return r; })
    .catch(() => caches.match(key).then((m) => m || (e.request.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
