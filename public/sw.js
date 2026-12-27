/* HSC Study Planner offline app shell. Bump VERSION for every release. */
const VERSION = "v9";
const CACHE_PREFIX = "hsc-study-planner-";
const CACHE_NAME = CACHE_PREFIX + VERSION;
const APP_SCOPE = new URL("./", self.location.href);
const DEV = new URL(self.location.href).searchParams.has("dev");

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    // In the dev preview, register a harmless worker without caching the HMR shell.
    if (DEV) {
      await self.skipWaiting();
      return;
    }
    const cache = await caches.open(CACHE_NAME);
    const shellResponse = await fetch(APP_SCOPE.href, { cache: "reload" });
    if (!shellResponse.ok) throw new Error("Unable to fetch the Study Tracker app shell");
    await cache.put(APP_SCOPE.href, shellResponse.clone());

    const html = await shellResponse.clone().text();
    const assetPaths = [
      "./manifest.webmanifest",
      "./icon-192.png",
      "./icon-512.png",
      "./icon-maskable-512.png",
      ...Array.from(
        html.matchAll(/(?:src|href)=["']([^"']+\.(?:js|css)(?:\?[^"']*)?)["']/g),
        (match) => match[1]
      )
    ];
    const assetUrls = [...new Set(assetPaths.map((path) => new URL(path, APP_SCOPE).href))]
      .filter((url) => new URL(url).origin === self.location.origin && url.startsWith(APP_SCOPE.href));

    // Optional assets must never prevent the service worker from installing.
    await Promise.allSettled(assetUrls.map(async (url) => {
      const response = await fetch(url, { cache: "reload" });
      if (response.ok) await cache.put(url, response);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  // The listener itself is required for installability; dev mode passes through.
  if (DEV) return;
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(APP_SCOPE.href)) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(APP_SCOPE.href, response.clone());
        return response;
      } catch {
        return (await cache.match(APP_SCOPE.href)) || new Response(
          "You are offline. Reconnect to open the Study Tracker.",
          { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } }
        );
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch {
      return new Response("", { status: 504, statusText: "Offline resource unavailable" });
    }
  })());
});
