// Fresh copy when online, saved copy when offline or slow.
const CACHE = "trips-v4";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest", "./credits.html",
  "./hong-kong/", "./hong-kong/index.html", "./hong-kong/manifest.webmanifest",
  "./hong-kong/photos/27.jpg", "./hong-kong/photos/28.jpg", "./hong-kong/photos/29.jpg", "./hong-kong/photos/30.jpg", "./hong-kong/photos/31.jpg", 
  "./hong-kong/icon.svg", "./hong-kong/icon-180.png", "./hong-kong/icon-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  // Only remove this app's old caches: other sites on the same domain share this storage.
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("trips-v") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then((res) => {
      if (res.ok) cache.put(e.request, res.clone());
      return res;
    });
    if (!saved) return fresh;
    const slow = new Promise((resolve) => setTimeout(() => resolve(saved), 3000));
    return Promise.race([fresh.catch(() => saved), slow]);
  })());
});
