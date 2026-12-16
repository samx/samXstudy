/* Local procedural sound engine. No network audio files. */
window.SamxFocusEngine = function createFocusEngine(env=window){
  const Ctx=env.AudioContext||env.webkitAudioContext;
  let ctx=null, master=null, worklet=null, fallback=null, scene=null, generation=0, volume=.28, intensity=.5, mix=false;
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,Number.isFinite(+x)?+x:a));
  const random=()=>Math.random();
  function ramp(param,value,seconds=.35){const t=ctx.currentTime;if(param.cancelAndHoldAtTime)param.cancelAndHoldAtTime(t);else{param.cancelScheduledValues(t);param.setValueAtTime(param.value,t)}param.setTargetAtTime(value,t,Math.max(.02,seconds/3))}
  function unlock(){
    if(!Ctx)return Promise.reject(Error('Web Audio is not supported'));
    if(!ctx){
      ctx=new Ctx();
      master=ctx.createGain();master.gain.value=volume*.42;
      const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-14;limiter.knee.value=12;limiter.ratio.value=8;limiter.attack.value=.01;limiter.release.value=.25;
      master.connect(limiter);limiter.connect(ctx.destination);
      worklet=ctx.audioWorklet&&env.AudioWorkletNode?Promise.resolve(ctx.audioWorklet.addModule('/src/features/focus/noise-worklet.js?v=1')).then(()=>true,()=>false):Promise.resolve(false);
    }
    return ctx.state==='running'?Promise.resolve():ctx.resume();
  }
  function stop(){
    generation++;
    const old=scene;scene=null;if(!old)return;
    const t=ctx.currentTime;
    ramp(old.out.gain,0,.65);
    for(const n of old.sources){try{if(typeof n.stop==='function')n.stop(t+.85)}catch{}}
    env.setTimeout(()=>{for(const n of old.nodes){try{n.port?.postMessage('stop');n.disconnect()}catch{}}},1000);
  }
  function setVolume(v){volume=clamp(v);if(master)ramp(master.gain,volume*.42)}
  function setIntensity(v){intensity=clamp(v);if(scene)ramp(scene.rain.gain,.35+intensity*.65,.8)}
  function setRainMix(v){mix=!!v;if(scene)ramp(scene.overlay.gain,mix&&scene.id!=='frozen-serenity'?.45:0,.8)}
  async function start(id,variant=0){
    stop();const ticket=generation;
    await unlock();const hasWorklet=await worklet;if(ticket!==generation)return false;
    const known=['midnight-focus','frozen-serenity','cozy-study-cafe','deep-study','zen-garden','cosmic-flow','binaural-beats'];
    if(!known.includes(id))throw Error('Unknown sound');
    variant=variant===1?1:0;
    const nodes=[],sources=[],t=ctx.currentTime;
    const keep=n=>(nodes.push(n),n);
    const gain=(v,dest)=>{const g=keep(ctx.createGain());g.gain.value=v;if(dest)g.connect(dest);return g};
    const out=gain(0,master),rain=gain(.35+intensity*.65,out),overlay=gain(mix&&id!=='frozen-serenity'?.45:0,rain);
    function noise(color='white'){
      if(hasWorklet){const n=keep(new env.AudioWorkletNode(ctx,'samx-continuous-noise',{numberOfInputs:0,numberOfOutputs:1,outputChannelCount:[2],processorOptions:{color}}));sources.push(n);return n}
      if(!fallback){
        const length=Math.round(ctx.sampleRate*48);fallback=ctx.createBuffer(2,length,ctx.sampleRate);
        for(let ch=0;ch<2;ch++){const data=fallback.getChannelData(ch);for(let i=0;i<length;i++)data[i]=random()*2-1;}
      }
      const n=keep(ctx.createBufferSource());n.buffer=fallback;n.loop=true;n.playbackRate.value=.94+random()*.12;sources.push(n);n.start(t,random()*46);return n
    }
    function osc(hz,type='sine'){const o=keep(ctx.createOscillator());o.type=type;o.frequency.value=hz;sources.push(o);o.start(t);return o}
    function mod(param,amount,period){const o=osc(1/(period*(.85+random()*.3)));const g=gain(amount,param);o.connect(g)}
    function band(source,low,high,level,dest,depth=0,period=25){
      const hp=keep(ctx.createBiquadFilter()),lp=keep(ctx.createBiquadFilter());hp.type='highpass';hp.frequency.value=low;hp.Q.value=.5;lp.type='lowpass';lp.frequency.value=high;lp.Q.value=.5;
      const g=gain(level,dest);source.connect(hp);hp.connect(lp);lp.connect(g);if(depth)mod(g.gain,depth,period);return g
    }
    function tone(hz,level,pan,dest=out,drift=true){
      const o=osc(hz),g=gain(level);o.connect(g);
      if(ctx.createStereoPanner){const p=keep(ctx.createStereoPanner());p.pan.value=pan;g.connect(p);p.connect(dest)}else if(pan===-1||pan===1){const merger=keep(ctx.createChannelMerger(2));g.connect(merger,0,pan===-1?0:1);merger.connect(dest)}else g.connect(dest);
      if(drift){mod(g.gain,level*.25,31+random()*43);mod(o.detune,2.5,53+random()*60)}
    }
    let white=null;const air=()=>white||(white=noise());
    function rainTexture(dest,soft=false){band(air(),160,soft?2200:3600,.21,dest,.025,37);band(air(),65,750,.13,dest,.025,61)}
    try{
      if(id==='frozen-serenity'){rainTexture(rain,variant===0)}
      else if(id==='cozy-study-cafe'){band(air(),45,variant?1100:700,.34,out,.15,14);band(air(),220,1700,.10,out,.04,19)}
      else if(id==='zen-garden'){band(air(),80,variant?1800:1050,.26,out,.08,27);band(air(),600,2600,.06,out,.025,43)}
      else if(id==='cosmic-flow'){const n=noise('brown');band(n,22,hasWorklet?(variant?320:190):(variant?190:125),hasWorklet?.38:.55,out,.025,47)}
      else if(id==='binaural-beats'){const base=variant?180:174,beat=variant?10:6;tone(base,.10,-1,out,false);tone(base+beat,.10,1,out,false);band(air(),80,900,.09,out,.015,55)}
      else {const notes=id==='deep-study'?(variant?[110,164.81,220]:[98,146.83,196]):(variant?[130.81,196,261.63,329.63]:[110,164.81,220,261.63]);notes.forEach((hz,i)=>tone(hz,i===0?.085:.038,[-.16,.2,-.35,.35][i]));band(air(),55,variant?1000:650,.10,out,.022,57)}
      if(id!=='frozen-serenity')rainTexture(overlay,true);
      scene={id,out,rain,overlay,nodes,sources};ramp(out.gain,1,1.8);return true;
    }catch(error){for(const n of sources){try{n.stop?.();n.port?.postMessage('stop')}catch{}}for(const n of nodes){try{n.disconnect()}catch{}}throw error}
  }
  return {unlock,start,stop,setVolume,setIntensity,setRainMix,get state(){return ctx?.state||'closed'}};
};
