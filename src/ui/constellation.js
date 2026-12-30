(()=>{
 const root=document.documentElement;
 let host=root;
 try{if(parent!==window)host=parent.document.documentElement}catch{/* Cross-origin embeds use the local theme. */}
 const notes=root.dataset.samxApp==='notes';
 const revision=root.hasAttribute('data-revision');
 if(revision&&!root.dataset.theme){
  let value;
  try{value=JSON.parse(localStorage.getItem('mochi-study-v1')||'{}').prefs?.theme}catch{}
  root.dataset.theme=value==='dark'||(value==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches)?'dark':'light';
 }
 const canvas=document.createElement('canvas');
 canvas.id='sky-dots';canvas.setAttribute('aria-hidden','true');
 document.body.prepend(canvas);
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let active=true,timer,w,h,stars=[],phase=0;
 function sync(){
  if(revision&&root.dataset.mode!==root.dataset.theme)root.dataset.mode=root.dataset.theme;
  if(notes&&root.dataset.mode!==(host.dataset.mode||'light'))root.dataset.mode=host.dataset.mode||'light';
  paint();
 }
 function resize(){
  w=innerWidth;h=innerHeight;
  const scale=Math.min(devicePixelRatio||1,1.5);
  canvas.width=w*scale;canvas.height=h*scale;ctx.setTransform(scale,0,0,scale,0,0);
  stars=Array.from({length:Math.min(115,Math.ceil(w*h/8400))},()=>[Math.random()*w,Math.random()*h,Math.random()*6.28]);
  paint();
 }
 function paint(){
  clearTimeout(timer);
  if(!active||document.hidden||!w||!h||root.dataset.auroraVisible==='1'||root.dataset.sxWorkspace)return;
  const dark=!!root.dataset.focusRoom||root.dataset.mode==='dark';
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle=dark?'#65dbff':'#305eab';ctx.strokeStyle=ctx.fillStyle;
  const pts=stars.map(([x,y,r])=>[x+25*Math.cos(phase+r),y+34*Math.sin(phase*.7+r)]);
  pts.forEach(([x,y],i)=>{
   ctx.globalAlpha=root.dataset.focusRoom ? .76:.42;ctx.beginPath();ctx.arc(x,y,1.15,0,Math.PI*2);ctx.fill();
   for(let j=0;j<i;j++){
    const [a,b]=pts[j],d=(a-x)**2+(b-y)**2;
    if(d>14500)continue;
    ctx.globalAlpha=(root.dataset.focusRoom ? .34:.19)*(1-d/14500);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke();
   }
  });
  if(!reduce.matches&&host.dataset.samxMotion!=='off'){phase+=.014;timer=setTimeout(paint,85)}
 }
 new IntersectionObserver(([e])=>{active=e.isIntersecting;paint()}).observe(canvas);
 new MutationObserver(sync).observe(host,{attributes:true,attributeFilter:['data-mode','data-focus-room','data-samx-motion','data-theme','data-aurora-visible','data-sx-workspace']});
 document.addEventListener('visibilitychange',paint);reduce.addEventListener('change',paint);
 addEventListener('resize',resize);resize();sync();
})();
