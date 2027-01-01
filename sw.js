/* SamX Study: network-first app shell; exact-URL offline fallback. */
const CACHE = "samx-release-2027-01-01-surface-1";
const FILES = [
  "src/ui/surface.css","src/ui/reader-theme.js",
  "src/ui/book.css","src/ui/book.js","src/ui/book-units.js","samx-beee.html",
  "src/ui/constellation.js?v=orbit-2","src/features/library/scope.js?v=beee-1",
  "src/ui/welcome.css?v=desktop-1",
  "src/ui/revision.css",
  "assets/dashboard/700.woff2",
  "assets/dashboard/800.woff2",
  "assets/dashboard/books.webp",
  "assets/dashboard/cat.webp",
  "assets/dashboard/gear.webp",
  "assets/dashboard/mascot.webp",
  "assets/dashboard/papers.webp",
  "assets/dashboard/planner.webp",
  "assets/dashboard/syllabus.webp",
  "assets/dashboard/timer.webp",
  "assets/dashboard/x.png",

  "assets/gear.svg",
  "src/ui/orbit.css?v=welcome-1",
  "src/ui/constellation.js?v=welcome-1",
  "src/ui/fixes.css?v=4",
  "assets/shyam.webp",
  "src/ui/mobile-layout.css?v=mobile-10",
  "install.html",
  "samx-wordmark.svg",
  "notes/index.html",
  "notes/data/kumaun-maths.js?v=2",
  "focus-girl-art.webp",
  "focus-boy-art.webp",
  "focus-winter-art.webp",
  "focus-girl.svg",
  "focus-boy.svg",
  "focus-cabin.svg",
  "samx-aurora.html",
  "samx-wt.html","src/data/wt-questions.js","src/features/library/scope.js?v=wt-1",
  "samx-chemistry.html",
  "src/ui/fixes.css?v=iris-1",
  "samx-semester-exam.html",
  "samx-dsa.html",
  "src/ui/exam-theme.css?v=profile-2",
  "exam-paper-image.html",
  "samx-planner-winter.svg",
  "samx-creator-footer.webp",
  "samx-snowcap.svg",
  "samx-winter-landscape.svg",
  "./",
  "index.html",
  "icon-192.png",
  "icon-512.png",
  "library.json",
  "samx-bed.svg",
  "samx-penguin.svg",
  "samx-settings.json",
  "samx-aurora.html?v=23",
  "assets/aurora/winter-landscape.webp",
  "assets/aurora/sidebar-art.webp",
  "assets/aurora/mascot.webp",
  "assets/aurora/task-cat.webp",
  "assets/aurora/creator-banner-v2.webp",
  "src/ui/academic-polish.css?v=2",
  "src/ui/subject-art.js?v=orbit-2",
  "src/features/syllabus/ku-book-progress.js?v=1",
  "src/features/library/scope.js?v=iris-1",
  "src/features/library/scope.js?v=profile-2",
  "src/features/library/pdf-viewer.js?v=15e5217e0f88",
  "manifest.json",
  "samx-install.css?v=1",
  "src/pwa/install.js?v=f6d003f26c51",
  "samx-round-icon.svg",
  "icon-180.png",
  "samx-v2.css",
  "samx-xmas.css",
  "samx-winter.css",
  "samx-ecosystem.css",
  "samx-planner.css?v=2",
  "samx-aurora-tools.css?v=3",
  "samx-master.css?v=6",
  "samx-focus-studio.css?v=10",
  "samx-focus-native.css?v=3",
  "samx-cozy-release.css?v=1",
  "samx-compact-sections.css?v=2",
  "samx-library-polish.css?v=a181feaa24ca",
  "samx-unified-polish.css?v=14",
  "samx-learning-progress.css?v=1",
  "samx-v2.js?v=academic-5",
  "samx-xmas.js?v=6",
  "samx-winter.js?v=6",
  "src/features/planner/planner.js?v=d19e66b1b895",
  "samx-master.js?v=7",
  "src/features/focus/sound-engine.js?v=welcome-1",
  "src/features/focus/noise-worklet.js?v=1",
  "samx-aurora-tools.js?v=welcome-1",
  "src/ui/page-limits.js?v=3c4c06fc469e",
  "samx-aurora.js?v=welcome-1",
  "samx-ecosystem.js",
  "samx-five-nav.js?v=4",
  "samx-fullscreen.js?v=7",
  "samx-workspace.js?v=6",
  "src/features/syllabus/topic-priorities.js?v=b2cdb30a8c68",
  "src/features/learning/learn-ai.js?v=093aecec90b4",
  "src/features/syllabus/interactive.js?v=academic-4",
  "src/ui/compact-sections.js?v=orbit-2",
  "notes/style.css?v=bilingual-471-v1",
  "notes/samx-notes-winter.css?v=balanced-2",
  "notes/visuals.js?v=reader-3",
  "notes/rich-notes.js?v=reader-3",
  "notes/samx-ecosystem.js?v=mobile-9",
  "notes/samx-round-icon.svg",
  "notes/reader.css?v=reader-4",
  "src/ui/study-base.css?v=organize-2",
  "src/core/config.js?v=organize-2",
  "src/data/syllabus-data.js?v=rain-1",
  "src/data/drive-papers.js?v=organize-2",
  "src/core/study-runtime.js?v=iris-1",
  "src/pwa/register.js?v=organize-2",
  "src/ui/layout.js?v=organize-2",
  "src/ui/math-render.js?v=organize-2",
  "src/core/navigation.js?v=orbit-2",
  "notes/data/catalog.js?v=bilingual-471-v1",
  "notes/app.js?v=welcome-1",
  "src/features/home/dashboard.css?v=organize-2",
  "src/features/home/dashboard.js?v=welcome-1"
];
const UNIT_CACHE = "samx-public-note-units-v1";
const MAX_UNITS = 72;
const RUNTIME_CACHE = "samx-public-assets-v7";
const MAX_RUNTIME = 100;
const SHELL_URLS = new Set(FILES.map(path=>new URL(path,self.registration.scope).href));
const boundedPut = async (cache,request,response,limit)=>{await cache.put(request,response);const keys=await cache.keys();for(const key of keys.slice(0,Math.max(0,keys.length-limit)))await cache.delete(key)};
async function unitResponse(request){
 const cache=await caches.open(UNIT_CACHE);
 try{
  const response=await fetch(request,{cache:"no-cache"});
  if(response.ok&&!response.redirected&&response.headers.get("content-type")?.includes("json")){
   try{await cache.put(request,response.clone());const keys=await cache.keys();for(const key of keys.slice(0,Math.max(0,keys.length-MAX_UNITS)))await cache.delete(key)}catch(_){}
  }
  return response;
 }catch(_){return await cache.match(request)||new Response("Offline unit unavailable",{status:503})}
}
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
      if (key.startsWith("samx-") && key !== CACHE && key !== UNIT_CACHE && key !== RUNTIME_CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin ||
      url.pathname.startsWith("/focus-music/") || request.headers.has("range")) return;
  if (/^\/(?:smart-pyq(?:\/|$)|pyq-studio\.html$|maths-pyq-archive\.html$)/i.test(url.pathname)) { event.respondWith(Response.redirect(new URL('/#pyq',self.location.origin).href, 302)); return; }
  if(/^\/notes\/data\/units\/[a-z0-9_-]+\/u[0-9]+\.json$/.test(url.pathname)&&url.searchParams.get("v")==="bilingual-471-v1"){event.respondWith(unitResponse(request));return;}
  // Do not persist arbitrary routes, private requests or owner/studio navigation.
  if(url.searchParams.has("owner")||url.pathname.startsWith("/api/")||/^\/admin(?:\/|$)/.test(url.pathname)||request.headers.has("authorization"))return;
  const shell = SHELL_URLS.has(url.href);
  const publicAsset = /^\/(?:src\/|assets\/|notes\/(?:assets\/|data\/|vendor\/)|focus-wallpapers\/)/.test(url.pathname) || /^\/(?:index\.html|notes\/?|samx-[\w.-]+|icon-\d+\.png|manifest\.json|install\.html|library\.json)$/.test(url.pathname) || url.pathname === "/";
  if(!shell&&!publicAsset)return;
  const fresh = url.pathname === "/samx-wordmark.svg" || request.mode === "navigate" || ["document","iframe","script","style"].includes(request.destination) || /\.(html|js|mjs|css|json)$/i.test(url.pathname);
  event.respondWith((async () => {
    const cache = await caches.open(shell?CACHE:RUNTIME_CACHE);
    // Release-scoped precached versioned JS/CSS can be reused without a network round trip.
    if (shell && url.searchParams.has('v') && /\.(?:js|css)$/.test(url.pathname)) {
      const cached = await cache.match(request);
      if (cached) return cached;
    }
    try {
      const response = await fetch(request, fresh ? {cache:"no-cache"} : {});
      if (response.ok && !response.redirected && response.type !== "opaque") {
        try { if(shell)await cache.put(request,response.clone());else await boundedPut(cache,request,response.clone(),MAX_RUNTIME); } catch (_) {}
      }
      return response;
    } catch (_) {
      return await cache.match(request) || new Response("Offline resource unavailable", {status:503});
    }
  })());
});
