const CACHE = "samx-approved-winter-v1";
const FILES = ["samx-winter.css","samx-winter.js","samx-snowcap.svg","samx-winter-landscape.svg","./","index.html","manifest.json","icon-192.png","icon-512.png","library.json","samx-v2.css","samx-v2.js","samx-xmas.css","samx-xmas.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("samx-")&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok){try{await c.put(e.request,r.clone())}catch(_){}}return r;}catch(_){return await c.match(e.request,{ignoreSearch:true})||new Response("Offline resource unavailable",{status:503});}})());});
