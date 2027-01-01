(()=>{
 const root=document.documentElement;
 let host=root;
 try{if(parent!==window)host=parent.document.documentElement}catch{}
 const notes=root.dataset.samxApp==='notes', revision=root.hasAttribute('data-revision');
 const canvas=document.createElement('canvas');
 canvas.id='sky-dots';canvas.setAttribute('aria-hidden','true');
 document.body.prepend(canvas);
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let active=true,frame=0,w=0,h=0,stars=[],phase=0,last=0,range=140;
 let pointer=null;
 const moving=()=>!reduce.matches&&root.dataset.samxMotion!=='off'&&host.dataset.sxGlobalMotion!=='off';
 // Stagger only the visible tiles on navigation, never on timer ticks or edits.
 let entryFrame;
 function reveal(){
  cancelAnimationFrame(entryFrame);
  entryFrame=requestAnimationFrame(()=>{
   if(!moving()||root.dataset.focusRoom||document.hidden)return;
   const tiles=document.querySelectorAll('#landing .exam-tile,#app :is(.wp-card,.sx-syl-page-tile,.sx-date-row,.nf-tile,.sx-simple-music-row,.setting-link,.sx-pdf-row,.subject,.unit,.note-resume,.nr-index),.book .study-card');
   let order=0;
   for(const tile of tiles){
    const rect=tile.getBoundingClientRect();
    if(!rect.height||rect.bottom<0||rect.top>=innerHeight)continue;
    tile.animate?.([{opacity:.46,translate:'0 8px'},{opacity:1,translate:'0 0'}],{
     duration:310,delay:order*32,easing:'cubic-bezier(.22,.75,.28,1)',fill:'backwards'
    });
    if(++order===8)break;
   }
  });
 }
 addEventListener('hashchange',reveal);
 addEventListener('pageshow',e=>{if(!e.persisted)reveal()});
 // Move the tile highlight locally; never add a screen-wide tap overlay.
 const surfaces='.study-link,.exam-tile,.nf-tile,.sx-syl-page-tile,.study-card,.sx-pdf-row,.setting-link,.wp-card,.subject';
 let lit=null,lightFrame=0;
 function light(e){
  const tile=moving()&&e.target.closest?.(surfaces);
  if(lit!==tile)lit?.style.removeProperty('--light-x');
  lit=tile||null;
  cancelAnimationFrame(lightFrame);
  if(!lit)return;
  lightFrame=requestAnimationFrame(()=>{
   const rect=lit.getBoundingClientRect();
   const x=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));
   lit.style.setProperty('--light-x',(32+68*x)+'%');
  });
 }
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse')light(e)},{passive:true});
 document.addEventListener('pointerleave',()=>light({target:document}));
 addEventListener('pointerdown',e=>{
  if(!moving()||e.button!==0)return;
  const tile=e.target.closest?.(surfaces);
  if(!tile)return;
  const icon=tile.querySelector('.subject-art,.study-art,.sx-discipline-icon,.nf-tile-icon,.sx-pdf-icon');
  icon?.animate?.([{scale:1},{scale:.90,rotate:'-5deg'},{scale:1.08,rotate:'3deg'},{scale:1,rotate:'0deg'}],{duration:340,easing:'ease-out'});
 },{passive:true});
 function aim(e){
  if(!moving())return;
  pointer={x:e.clientX,y:e.clientY,time:performance.now(),touch:e.pointerType!=='mouse'};
 }
 addEventListener('pointercancel',()=>{pointer=null},{passive:true});
 addEventListener('pointerdown',aim,{passive:true});
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse')aim(e)},{passive:true});
 document.addEventListener('pointerleave',()=>{if(!pointer?.touch)pointer=null});
 function sync(){
  const mode=revision?root.dataset.theme:notes?(host===root?root.dataset.theme:host.dataset.mode):null;
  if(mode&&root.dataset.mode!==mode)root.dataset.mode=mode;
  let motion=host!==root?host.dataset.samxMotion:root.dataset.samxMotion;
  try{motion=motion||localStorage.getItem('samx-motion')}catch{}
  motion=motion==='off'?'off':'on';
  if(root.dataset.samxMotion!==motion)root.dataset.samxMotion=motion;
  if(!moving())pointer=null;
  cancelAnimationFrame(frame);last=0;paint(performance.now());
 }
 function resize(){
  // Keep a fixed pixel field while mobile toolbar/keyboard changes clip the viewport.
  const width=innerWidth, height=width===w?Math.max(h,innerHeight):innerHeight;
  if(!width||!height)return;
  if(width===w&&height===h)return;
  const sameWidth=w===width;
  w=width;h=height;
  canvas.style.setProperty('height',h+'px','important');
  const scale=Math.min(devicePixelRatio||1,1.5);
  canvas.width=w*scale;canvas.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0);
  if(!sameWidth)stars.length=0;
  const n=Math.min(175,Math.ceil(w*h/6800));
  range=Math.max(112,Math.min(184,Math.sqrt(w*h/Math.max(1,n))*1.68));
  if(stars.length>n)stars.length=n;
  while(stars.length<n)stars.push({u:Math.random(),y0:Math.random()*h,r:Math.random()*Math.PI*2,s:.55+Math.random()*.85});
  sync();
 }
 function paint(now){
  if(!active||document.hidden||!w||!h||root.dataset.auroraVisible==='1'||root.dataset.sxWorkspace)return;
  const animate=moving();
  if(animate)frame=requestAnimationFrame(paint);
  if(last&&now-last<30)return;
  if(last&&animate)phase+=Math.min(60,now-last)*.00038;
  last=now;
  const dark=!!root.dataset.focusRoom||root.dataset.mode==='dark';
  const colors=dark?['#72caff','#aaa2ff','#87e6db']:['#14686b','#ad536e','#527340'];
  ctx.clearRect(0,0,w,h);
  ctx.lineWidth=.85;
  const age=pointer?now-pointer.time:0;
  if(pointer?.touch&&age>1050)pointer=null;
  const cells=new Map(),stride=Math.ceil(w/range)+5;
  for(let i=0;i<stars.length;i++){
   const a=stars[i],t=phase*a.s+a.r;
   let x=a.u*w+23*Math.cos(t),y=a.y0+28*Math.sin(t*.84+a.r);
   const near=pointer?Math.max(0,1-Math.hypot(x-pointer.x,y-pointer.y)/160)*(pointer.touch?1-age/1050:1):0;
   if(near){x+=(pointer.x-x)*near*.14;y+=(pointer.y-y)*near*.14}
   a.x=x;a.y=y;
   const key=Math.floor(x/range)+stride*Math.floor(y/range);
   ctx.strokeStyle=dark?'#8cb9fa':'#5375c3';
   // Only compare adjacent buckets. Each pair is drawn at most once.
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
    const bucket=cells.get(key+dx+dy*stride);
    if(!bucket)continue;
    for(const b of bucket){
     const d=((b.x-x)**2+(b.y-y)**2)/(range*range);
     if(d>=1)continue;
     ctx.globalAlpha=(1-d)*((dark ? .22 : .085)+near*.32);
     ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(b.x,b.y);ctx.stroke();
     if(d<.8&&i%9===0){
      const k=(t*.48+b.r)%1;
      ctx.fillStyle=colors[i%3];ctx.globalAlpha=.68*(1-d)*Math.sin(Math.PI*k);
      ctx.beginPath();ctx.arc(x+(b.x-x)*k,y+(b.y-y)*k,1.35,0,2*Math.PI);ctx.fill();
     }
    }
   }
   if(!cells.has(key))cells.set(key,[]);
   cells.get(key).push(a);
   ctx.fillStyle=colors[i%3];
   const pulse=(1+Math.sin(t*1.6))/2;
   if(i%4===0||near>.1){
    ctx.globalAlpha=(dark ? .045 : .018)+.036*pulse+.11*near;
    ctx.beginPath();ctx.arc(x,y,3.3+pulse*2+near*4,0,2*Math.PI);ctx.fill();
   }
   ctx.globalAlpha=Math.min(1,(dark ? .42 : .19)+pulse*(dark ? .24 : .13)+near*.32);
   ctx.beginPath();ctx.arc(x,y,.95+a.s*.46+near,0,2*Math.PI);ctx.fill();
  }
 }
 new IntersectionObserver(([entry])=>{active=entry.isIntersecting;sync()}).observe(canvas);
 const observer=new MutationObserver(sync);
 const opts={attributes:true,attributeFilter:['data-mode','data-focus-room','data-samx-motion','data-sx-global-motion','data-theme','data-aurora-visible','data-sx-workspace']};
 observer.observe(host,opts);
 if(host!==root)observer.observe(root,opts);
 addEventListener('storage',e=>{if(e.key==='samx-motion')root.dataset.samxMotion=e.newValue||'on'});
 document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync);
 addEventListener('resize',resize);resize();
})();
