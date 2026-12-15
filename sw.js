/* SamX Study: network-first app shell; exact-URL offline fallback. */
const CACHE = "samx-release-2026-12-16-reader-3";
const FILES = [
  "install.html",
  "samx-install.js?v=1",
  "samx-install.css?v=1",
  "samx-wordmark.svg",
  "samx-compact-sections.css?v=2",
  "samx-compact-sections.js?v=6",
  "notes/app.js?v=reader-3",
  "notes/rich-notes.js?v=reader-3",
  "notes/reader.css?v=reader-3",
  "samx-learn-ai.js?v=1",
  "samx-learning-progress.css?v=1",
  "samx-library-scope.js?v=4",
  "samx-library-polish.css?v=4",
  "samx-pdf-viewer.js?v=4",
  "syllabus.js?v=1",
  "notes/samx-preview-limits.js?v=3",
  "samx-page-limits.js?v=2",
  "samx-cozy-release.css?v=1",
  "samx-topic-priorities.js?v=4",
  "samx-syllabus-interactive.js?v=19",
  "notes/index.html",
  "notes/style.css?v=bilingual-471-v1",
  "notes/content.js?v=bilingual-471-v1",
  "notes/visuals.js?v=reader-3",
  "samx-unified-polish.css?v=14",
  "samx-syllabus-interactive.js?v=19",
  "samx-focus-native.css",
  "samx-syllabus-interactive.js",
  "samx-workspace.js",
  "samx-fullscreen.js",
  "focus-girl-art.webp",
  "focus-boy-art.webp",
  "focus-winter-art.webp",
  "samx-focus-studio.css",
  "samx-five-nav.js",
  "focus-girl.svg",
  "focus-boy.svg",
  "focus-cabin.svg",
  "samx-master.js",
  "samx-master.css",
  "samx-aurora-tools.js",
  "samx-aurora-tools.css",
  "samx-aurora.js",
  "samx-aurora.html",
  "samx-page-limits.js",
  "samx-planner.css",
  "samx-planner.css?v=2",
  "samx-planner.js",
  "samx-planner-winter.svg",
  "samx-creator-footer.webp",
  "samx-winter.css",
  "samx-winter.js",
  "samx-snowcap.svg",
  "samx-winter-landscape.svg",
  "./",
  "index.html",
  "manifest.json",
  "samx-round-icon.svg",
  "icon-192.png",
  "icon-512.png",
  "library.json",
  "samx-v2.css",
  "samx-v2.js",
  "samx-xmas.css",
  "samx-xmas.js",
  "samx-ecosystem.css",
  "samx-ecosystem.js",
  "samx-bed.svg",
  "samx-penguin.svg",
  "samx-settings.json",
  "icon-180.png",
  "samx-aurora-tools.css?v=3",
  "samx-master.css?v=6",
  "samx-focus-studio.css?v=10",
  "samx-focus-native.css?v=3",
  "samx-xmas.js?v=6",
  "samx-winter.js?v=6",
  "samx-master.js?v=7",
  "samx-aurora-tools.js?v=30",
  "samx-aurora.js?v=21",
  "samx-five-nav.js?v=4",
  "samx-fullscreen.js?v=7",
  "samx-workspace.js?v=6",
  "samx-syllabus-interactive.js?v=1",
  "samx-aurora.html?v=19",
  "assets/aurora/winter-landscape.webp",
  "assets/aurora/sidebar-art.webp",
  "assets/aurora/mascot.webp",
  "assets/aurora/task-cat.webp",
  "assets/aurora/footer-art.webp"
];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(FILES.map(async path => { const request = new Request(new URL(path, self.registration.scope), {cache:"no-store"}); const response = await fetch(request); if (response.ok && !response.redirected) await cache.put(request, response); }));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith("samx-") && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin ||
      url.pathname.startsWith("/focus-music/") || request.headers.has("range")) return;
  if (/^\/smart-pyq(?:\/|$)/i.test(url.pathname)) { event.respondWith(Response.redirect(new URL('/#pyq',self.location.origin).href, 302)); return; }
  const fresh = url.pathname === "/samx-wordmark.svg" || request.mode === "navigate" || ["document","iframe","script","style"].includes(request.destination) || /\.(html|js|mjs|css|json)$/i.test(url.pathname);
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    // Online code is always fetched fresh; the exact cached URL is only an offline fallback.
    try {
      const response = await fetch(request, fresh ? {cache:"no-store"} : {});
      if (response.ok && !response.redirected && response.type !== "opaque") {
        try { await cache.put(request, response.clone()); } catch (_) {}
      }
      return response;
    } catch (_) {
      return await cache.match(request) || new Response("Offline resource unavailable", {status:503});
    }
  })());
});
