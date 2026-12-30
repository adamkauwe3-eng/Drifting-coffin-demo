// Keeps the game's own files on the device, so it opens without a connection. The story still needs one, for the model.
const CACHE = "drifting-coffin-demo-3", CORE = ["./", "index.html", "ship.js", "game.js", "story.js", "connect.js", "engine.js", "media.js", "manifest.webmanifest", "icons/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;            // calls to a model are never kept
  const fresh = fetch(e.request).then(r => { if (r.ok && r.status === 200) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; });
  e.respondWith(/\.(js|html|webmanifest)$|\/$/.test(u.pathname) ? fresh.catch(() => caches.match(e.request)) : caches.match(e.request).then(hit => hit || fresh));   // code: newest first. Pictures and sound: the kept copy first.
});
