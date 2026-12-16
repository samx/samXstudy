// Bounded load smoke test against the local/explicitly supplied test server only.
import assert from 'node:assert/strict';
import {performance} from 'node:perf_hooks';
const base=new URL(process.env.SAMX_TEST_URL||'http://127.0.0.1:8000');
if(!['127.0.0.1','localhost','[::1]'].includes(base.hostname))throw Error('Use a local test server; do not load-test production.');
const paths=['/','/notes/','/notes/data/catalog.js','/notes/data/units/maths1/u1.json'];
const times=[];let bytes=0;const workers=8,requests=80;
await Promise.all(Array.from({length:workers},(_,worker)=>(async()=>{for(let i=worker;i<requests;i+=workers){const start=performance.now();const r=await fetch(new URL(paths[i%paths.length],base),{signal:AbortSignal.timeout(10000)});assert.ok(r.ok,paths[i%paths.length]+' HTTP '+r.status);bytes+=(await r.arrayBuffer()).byteLength;times.push(performance.now()-start)}})()));
times.sort((a,b)=>a-b);assert.equal(times.length,requests);
console.log(JSON.stringify({requests,concurrency:workers,errors:0,p95ms:Math.round(times[Math.ceil(times.length*.95)-1]),bytes}));
