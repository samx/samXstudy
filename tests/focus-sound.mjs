import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const browser={window:{}};vm.runInNewContext(read('src/features/focus/sound-engine.js'),browser);
class Param{constructor(){this.value=0}linearRampToValueAtTime(v){this.value=v}exponentialRampToValueAtTime(v){this.value=v}cancelScheduledValues(){}setValueAtTime(v){this.value=v}setTargetAtTime(v){assert.ok(Number.isFinite(v));this.value=v}}
class Node{constructor(){for(const k of ['gain','frequency','Q','detune','pan','playbackRate','threshold','knee','ratio','attack','release'])this[k]=new Param();this.port={postMessage(){}}}connect(){return this}disconnect(){}start(){}stop(){}}
class Context{constructor(){this.state='suspended';this.currentTime=0;this.sampleRate=100;this.destination=new Node();this.audioWorklet={addModule:async()=>{}}}resume(){this.state='running';return Promise.resolve()}createGain(){return new Node()}createDynamicsCompressor(){return new Node()}createBiquadFilter(){return new Node()}createOscillator(){return new Node()}createStereoPanner(){return new Node()}createChannelMerger(){return new Node()}createBufferSource(){return new Node()}createBuffer(ch,n){const data=Array.from({length:ch},()=>new Float32Array(n));return{getChannelData:i=>data[i]}}}
for(const worklet of [true,false]){const timers=[];const e=browser.window.SamxFocusEngine({AudioContext:Context,AudioWorkletNode:worklet?Node:undefined,setTimeout:f=>timers.push(f)});for(const id of ['midnight-focus','frozen-serenity','cozy-study-cafe','deep-study','zen-garden','cosmic-flow','binaural-beats'])for(const v of [0,1]){assert.equal(await e.start(id,v),true);timers.splice(0).forEach(f=>f());e.setVolume(.5);e.setIntensity(.8);e.setRainMix(true);e.stop()}const p=e.start('deep-study');e.stop();assert.equal(await p,false)}
let Processor;class Base{constructor(){this.port={onmessage:null}}}
vm.runInNewContext(read('src/features/focus/noise-worklet.js'),{AudioWorkletProcessor:Base,registerProcessor:(_,p)=>Processor=p});
for(const color of ['white','brown']){const p=new Processor({processorOptions:{color}});const a=[new Float32Array(128),new Float32Array(128)],b=[new Float32Array(128),new Float32Array(128)];assert.equal(p.process([], [a]),true);p.process([], [b]);assert.ok(a[0].some((x,i)=>x!==b[0][i]));assert.ok(a[0].some((x,i)=>x!==a[1][i]));assert.ok([...a[0],...a[1],...b[0],...b[1]].every(x=>Number.isFinite(x)&&Math.abs(x)<=1));p.port.onmessage({data:'stop'});assert.equal(p.process([], [a]),false)}
for(const path of ['samx-aurora-tools.js','src/features/focus/sound-engine.js','src/features/focus/noise-worklet.js','sw.js'])new vm.Script(read(path),{filename:path});
assert.ok(read('index.html').includes('sound-engine.js')&&read('index.html').indexOf('sound-engine.js')<read('index.html').indexOf('samx-aurora-tools.js'));
assert.ok(read('sw.js').includes('noise-worklet.js?v=1'));
assert.ok(!read('samx-aurora-tools.js').includes('/focus-music/'));
console.log('PASS: 28 sound graphs, cancellation, continuous stereo noise, syntax and integration references');
