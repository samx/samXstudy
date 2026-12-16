import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const handlers = new Map();
const origin = 'https://example.test';
const scope = origin + '/';
vm.runInNewContext(fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), {
  URL, Request, Response, location: {origin},
  self: {registration:{scope},location:{origin},addEventListener:(name,handler)=>handlers.set(name,handler)},
  caches:{open:async()=>({match:async()=>undefined,put:async()=>{},keys:async()=>[]})},
  fetch:async()=>new Response('{}',{headers:{'content-type':'application/json'}})
});
function intercepted(path, options={}) {
  let pending;
  handlers.get('fetch')({request:new Request(new URL(path, scope), options),respondWith:p=>{pending=p}});
  return pending;
}
const unit = '/notes/data/units/maths1/u1.json?v=bilingual-471-v1';
for (const [path, options] of [
  [unit, {headers:{Authorization:'Bearer test-only'}}],
  [unit+'&owner=1', {}],
  ['/admin/', {}], ['/ADMIN/', {}], ['/api', {}], ['/api/content', {}],
  ['/src/core/config.js', {headers:{Authorization:'Bearer test-only'}}],
  ['/src/core/config.js?owner=1', {}],
  ['/focus-music/example.mp3', {}],
  ['/src/core/config.js', {headers:{Range:'bytes=0-10'}}],
  ['/src/core/config.js', {method:'POST'}],
  ['https://other.example/data.json', {}]
]) assert.equal(intercepted(path, options), undefined, path+' should bypass service worker');
for (const path of [unit,'/src/core/config.js','/index.html']) {
  const result=intercepted(path);
  assert.ok(result, path+' should be intercepted');
  assert.equal((await result).status,200);
}
console.log('PASS service worker public/private routing');
