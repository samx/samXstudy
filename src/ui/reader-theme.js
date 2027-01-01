(()=>{
 const root=document.documentElement,system=matchMedia('(prefers-color-scheme:dark)');
 const read=()=>{
  try{return JSON.parse(localStorage.getItem('mochi-study-v1')||'null')?.prefs?.theme||localStorage.getItem('samx-revision-theme')||'light'}catch{return 'light'}
 };
 function sync(){
  const v=read();
  const dark=v==='dark'||(v==='auto'&&system.matches);
  root.dataset.theme=dark?'dark':'light';
  root.dataset.mode=root.dataset.theme;
  for(const b of document.querySelectorAll('#theme,.book-mode')){
   b.textContent=dark?'☀':'☾';
   b.setAttribute('aria-label',dark?'Use light theme':'Use dark theme');
   b.setAttribute('aria-pressed',String(dark));
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#090b11':'#f3f7ff');
 }
 function toggle(){
  const next=root.dataset.theme==='dark'?'light':'dark';
  try{
   const state=JSON.parse(localStorage.getItem('mochi-study-v1')||'null');
   if(state?.prefs){state.prefs.theme=next;localStorage.setItem('mochi-study-v1',JSON.stringify(state))}
   localStorage.setItem('samx-revision-theme',next);
  }catch{}
  sync();
 }
 sync();
 addEventListener('DOMContentLoaded',()=>{
  const nav=document.querySelector('.book-nav');
  if(nav){
   const btn=document.createElement('button');btn.className='book-mode';btn.type='button';
   nav.append(btn);
   btn.onclick=()=>{const existing=document.getElementById('theme');if(existing)existing.click();else toggle()};
  }
  document.getElementById('theme')?.addEventListener('click',sync);
  sync();
 });
 addEventListener('pageshow',sync);
 addEventListener('storage',e=>{if(['mochi-study-v1','samx-revision-theme'].includes(e.key))sync()});
 system.addEventListener('change',sync);
})();
