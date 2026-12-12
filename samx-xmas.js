/* SamX Study: Christmas layer (home tiles, snow, music, AMOLED timer, footer logo, PYQ source status). */
(()=>{
'use strict';
const root=document.documentElement, $=s=>document.querySelector(s);
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const COMMUNITY='https://whatsapp.com/channel/0029VbA9omnIyPtKEhsYr62m';

/* ---------- home: sab tiles ek size, alag halke rang ---------- */
const TILES=[['📚','Notes','Subjects & PDFs','#notes','--t1'],['📖','Syllabus','Tick every topic','#syllabus','--t2'],['❓','PYQ Library','Papers by subject','#pyq','--t3'],['🗂️','PYQ Studio','Build & practise','#pyq-studio','--t4'],
 ['🗓️','Planner','Tasks & exams','#planner','--t5'],['⏱️','Focus Timer','Pomodoro + music','#timer','--t6'],['📝','Datesheet','Your exam dates','#datesheet','--t7'],['💬','SamX Channel','WhatsApp channel',COMMUNITY,'--t8']];
const tile=([i,t,s,h,c])=>`<a class="xm-tile" style="--tc:var(${c})" href="${h}" ${h===COMMUNITY?'target="_blank" rel="noopener noreferrer"':''}><span class="ic" aria-hidden="true">${i}</span><span><b>${t}</b><small>${s}</small></span><span class="go" aria-hidden="true">→</span></a>`;
function festive(){const n=new Date(),y=n.getFullYear(),m=n.getMonth(),d=n.getDate();
 const xm=new Date(y,11,25),days=Math.ceil((xm-new Date(y,m,d))/864e5);
 if(m===11&&d<=26) return [d>=20?'Merry Christmas':'Christmas season','🎄 '+(days>0?days+' days to Christmas':days===0?'It’s Christmas today!':'Hope you had a lovely Christmas')];
 if((m===11&&d>26)||(m===0&&d<=6)) return ['Happy New Year','✨ New year, new rank'];
 return ['Happy studying','❄️ Stay warm, stay focused'];}
const home1=SCREENS.home;
SCREENS.home=()=>{let h=home1();
 const a=h.indexOf('<section class="samx-piles stack">'), mark='</details></div></section>', b=h.indexOf(mark,a);
 const [greet,chip]=festive();
 const mid=`<div class="xm-chips"><span>${chip}</span></div><div class="xm-sec"><h2>Your workspace</h2></div><section class="xm-tiles">${TILES.map(tile).join('')}</section>`;
 if(a>=0&&b>=0) h=h.slice(0,a)+mid+h.slice(b+mark.length); else h+=mid;
 h=h.replace(/<section class="card samx-community">[\s\S]*?<\/section>/,'').replace('<section class="card"><h2>Upcoming exams</h2>','<section class="card xm-exams"><h2>Upcoming exams</h2>');
 return h.replace('<div class="hero">','<div class="hero xm-hero"><i class="xm-lights"></i>').replace('<h1>Hi',`<span class="xm-greet">${greet}</span><h1>Hi`);};

/* ---------- snow ---------- */
function snow(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
 const c=document.createElement('canvas');c.id='xm-snow';document.body.append(c);const x=c.getContext('2d');let W,H,fl=[];
 const size=()=>{const r=devicePixelRatio||1;W=c.width=innerWidth*r;H=c.height=innerHeight*r;x.setTransform(r,0,0,r,0,0);const n=Math.round(Math.min(70,innerWidth/18));while(fl.length<n)fl.push(mk(true));fl.length=n;};
 const mk=a=>({x:Math.random()*innerWidth,y:a?Math.random()*innerHeight:-10,r:1+Math.random()*2.6,v:.35+Math.random()*.9,s:Math.random()*6.28,w:.4+Math.random()*.8});
 size();addEventListener('resize',size);let t=0;
 (function f(){requestAnimationFrame(f);if(document.hidden||root.dataset.samxMotion==='off')return;t+=.01;x.clearRect(0,0,innerWidth,innerHeight);
  const dark=root.dataset.mode==='dark';x.fillStyle=dark?'rgba(255,255,255,.85)':'rgba(120,150,205,.75)';
  for(const p of fl){p.y+=p.v;p.x+=Math.sin(t*p.w+p.s)*.5;if(p.y>innerHeight+8){Object.assign(p,mk(false));}x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill();}})();
}

/* ---------- music: free, khud generate hota hai (koi copyright file nahi) ---------- */
const Music=(()=>{let ctx,master,lp,tid,next=0,step=0,on=false;
 const N=m=>440*Math.pow(2,(m-69)/12),CH=[[48,55,59,64],[45,52,57,64],[41,48,57,60],[43,50,55,59]],PE=[72,74,76,79,81,84];
 function init(){ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=0;lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1700;master.connect(lp);
  const d=ctx.createDelay(2),fb=ctx.createGain(),wet=ctx.createGain();d.delayTime.value=.46;fb.gain.value=.4;wet.gain.value=.38;lp.connect(ctx.destination);lp.connect(d);d.connect(fb);fb.connect(d);d.connect(wet);wet.connect(ctx.destination);}
 function pad(f,t,dur,v){const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+1.4);g.gain.linearRampToValueAtTime(v,t+dur-1.6);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.1);}
 function bell(f,t,v){[[1,1],[2,.35],[3.01,.12]].forEach(([m,a])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+2.4);o.connect(g);g.connect(master);o.start(t);o.stop(t+2.5);});}
 function bar(t){CH[step%4].forEach(m=>{pad(N(m),t,7.2,.05);pad(N(m)*1.004,t,7.2,.025);});for(let i=0;i<4;i++)if(Math.random()<.75)bell(N(PE[Math.floor(Math.random()*PE.length)]),t+i*1.7+Math.random()*.3,.07);step++;}
 const loop=()=>{while(next<ctx.currentTime+2){bar(next);next+=6.8;}};
 return{get on(){return on},
  start(){if(on)return;if(!ctx)init();ctx.resume();on=true;const n=ctx.currentTime;master.gain.cancelScheduledValues(n);master.gain.setTargetAtTime(.9,n,1.2);next=n+.05;loop();tid=setInterval(loop,500);bell(N(79),n+.05,.1);bell(N(84),n+.35,.09);},
  stop(){if(!on)return;on=false;clearInterval(tid);const n=ctx.currentTime;master.gain.cancelScheduledValues(n);master.gain.setTargetAtTime(0,n,.7);},
  ding(){if(!ctx)return;const n=ctx.currentTime;bell(N(84),n,.12);bell(N(76),n+.25,.1);}};})();
let musicOn=store.get('samx-music')!=='off', wasRunning=false;
setInterval(()=>{const run=!!(typeof S!=='undefined'&&S.timer&&S.timer.end)&&S.timer.mode==='focus';
 if(run&&musicOn&&!window.samxFocusMusic&&!Music.on){try{Music.start()}catch(e){}}
 if((!run||!musicOn||window.samxFocusMusic)&&Music.on)Music.stop();
 if(wasRunning&&!run){try{Music.ding()}catch(e){}} wasRunning=run;},400);

/* ---------- timer: music + AMOLED buttons ---------- */
const amoled=()=>store.get('samx-amoled')==='on';
function applyAmoled(){root.dataset.amoled=amoled()?'on':'off';}
function controls(){const dark=root.dataset.mode==='dark';
 return `<div class="xm-ctl"><button type="button" data-xm="music" aria-pressed="${musicOn}">🎵 Music ${musicOn?'on':'off'}</button>${dark?`<button type="button" data-xm="amoled" aria-pressed="${amoled()}">🌑 AMOLED ${amoled()?'on':'off'}</button>`:''}</div>`;}
document.addEventListener('click',e=>{const b=e.target.closest('[data-xm]');if(!b)return;e.stopPropagation();e.preventDefault();
 if(b.dataset.xm==='music'){musicOn=!musicOn;store.set('samx-music',musicOn?'on':'off');}
 if(b.dataset.xm==='amoled'){store.set('samx-amoled',amoled()?'off':'on');applyAmoled();}
 decorate();},true);

/* ---------- PYQ: samX-Papers kahan se aa raha hai ---------- */
function pyqSource(){if(!/^pyq/.test(route)||$('.xm-src'))return;const r=typeof lib!=='undefined'&&lib.remote,h=$('#app h1');if(!h)return;
 const t=r?(r.ok?`<b>✓ samX-Papers connected</b> · ${r.n} paper${r.n===1?'':'s'} from the Papers repo. New papers there show up here automatically.`:`samX-Papers could not be reached right now. Showing the app’s own library.`):'Connecting to samX-Papers…';
 h.insertAdjacentHTML('afterend',`<p class="xm-src">${t}</p>`);}

/* ---------- footer logo ---------- */
function footer(){let m=$('.made');if(!m){const w=$('.wrap');if(!w)return;m=document.createElement('p');m.className='made';w.append(m);}
 if(!m.querySelector('.xm-logo'))m.innerHTML='<span>Made by</span><span class="xm-logo" aria-label="SamX"><span class="xm-sam">Sam</span><span class="xm-x" aria-hidden="true">X</span></span>';}

function decorate(){
 const t=$('.timer');
 if(t){const old=t.querySelector('.xm-ctl');if(old)old.remove();if(t.classList.contains('au-timer-card')){pyqSource();footer();return;}
  if(t.classList.contains('full'))t.insertAdjacentHTML('beforeend',controls());
  else{const rows=t.querySelectorAll('.row');const last=rows[rows.length-1];if(last)last.insertAdjacentHTML('afterend',controls());}}
 pyqSource();footer();}
const render1=render;
let lastWinterRoute='';
render=function(){render1();applyAmoled();const a=$('#app');if(a&&lastWinterRoute!==route){lastWinterRoute=route;a.classList.remove('xm-enter');void a.offsetWidth;a.classList.add('xm-enter');}decorate();};
applyAmoled();
if(typeof S!=='undefined'&&S.profile)render();else decorate();
})();
