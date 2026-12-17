/* Minimal in-app PDF.js reader. The public file is rendered locally, never re-encoded. */
(()=>{
'use strict';
const CDN='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/';
let dialog,scroller,status,session=null,library=null,previousFocus=null,backPending=false,opening=false,ownsFullscreen=false,wasFullscreen=false,openSequence=0;
const marker='samxPdfReader';
let orientationOwned=false;
function isPhoneReader(){
 return matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<=767&&Math.max(screen.width,screen.height)<=1200;
}
function unlockReader(){
 if(!orientationOwned)return;orientationOwned=false;
 try{screen.orientation?.unlock?.()}catch{}
}
function requestLandscape(id){
 if(!isPhoneReader())return;
 dialog.classList.add('sx-reader-phone');
 try{
  if(typeof screen.orientation?.lock!=='function')return;
  Promise.resolve(screen.orientation.lock('landscape')).then(()=>{
   if(id===openSequence&&dialog?.open)orientationOwned=true;
   else if(!dialog?.open&&!opening){try{screen.orientation?.unlock?.()}catch{}}
  }).catch(()=>{});
 }catch{}
}
function make(){
 if(dialog)return;
 dialog=document.createElement('dialog');dialog.className='sx-reader-overlay';dialog.setAttribute('aria-label','Question paper reader');
 dialog.innerHTML='<div class="sx-reader-scroll" tabindex="0" aria-label="Question paper pages"><div class="sx-reader-status" role="status"></div></div>';
 document.body.append(dialog);scroller=dialog.querySelector('.sx-reader-scroll');status=dialog.querySelector('.sx-reader-status');
 dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
 dialog.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close()}});
}
function release(){
 const s=session;session=null;if(!s)return;
 s.observer?.disconnect();for(const task of s.renders)try{task.cancel()}catch{}
 s.controller?.abort();if(s.task)Promise.resolve(s.task.destroy()).catch(()=>{});
 for(const canvas of scroller.querySelectorAll('canvas')){canvas.width=0;canvas.height=0}
}
function hide(){
 ++openSequence;opening=false;wasFullscreen=false;
 release();if(dialog?.open)dialog.close();unlockReader();dialog?.classList.remove('sx-reader-phone');document.documentElement.classList.remove('sx-reader-active');
 if(scroller){scroller.replaceChildren(status);status.textContent=''}
 if(ownsFullscreen){ownsFullscreen=false;if(document.fullscreenElement===document.documentElement)try{Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}}
 if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});previousFocus=null;
}
function close(){
 if(!dialog?.open)return;hide();
 if(history.state?.[marker]===true){backPending=true;history.back()}
}
addEventListener('popstate',()=>{backPending=false;if(dialog?.open&&history.state?.[marker]!==true)hide()});
addEventListener('hashchange',()=>{if(dialog?.open||opening)hide()});
document.addEventListener('fullscreenchange',()=>{
 if(document.fullscreenElement){if(dialog?.open)wasFullscreen=true;return}
 ownsFullscreen=false;
 if(wasFullscreen&&dialog?.open)close();
});
function showError(s){
 if(session!==s)return;
 s.observer?.disconnect();for(const task of s.renders)try{task.cancel()}catch{}
 status.replaceChildren();status.setAttribute('role','alert');
 const p=document.createElement('p');p.textContent='Unable to open this PDF. Check your connection and try again.';
 const retry=document.createElement('button');retry.type='button';retry.className='btn';retry.textContent='Retry';retry.onclick=()=>{if(session===s)start(s.url,s.title)};
 const direct=document.createElement('a');direct.className='btn';direct.href=s.url;direct.target='_blank';direct.rel='noopener noreferrer';direct.textContent='Open PDF directly';
 status.append(p,retry,direct);status.hidden=false;scroller.replaceChildren(status);
}
let warmed=false;
function warm(){
 if(!warmed){
  warmed=true;
  for(const [rel,href] of [['preconnect','https://cdn.jsdelivr.net'],['preconnect','https://utdhcnorhewzrhpvnnma.supabase.co'],['modulepreload',CDN+'legacy/build/pdf.worker.mjs']]){
   const link=document.createElement('link');link.rel=rel;link.href=href;link.crossOrigin='anonymous';document.head.append(link);
  }
 }
 return getLibrary().catch(()=>null);
}
function getLibrary(){
 if(!library)library=import(CDN+'legacy/build/pdf.mjs').then(pdfjs=>{pdfjs.GlobalWorkerOptions.workerSrc=CDN+'legacy/build/pdf.worker.mjs';return pdfjs}).catch(e=>{library=null;throw e});
 return library;
}
async function draw(s,item){
 if(session!==s||item.state!=='waiting')return;item.state='rendering';
 try{
  const page=await s.pdf.getPage(item.number);if(session!==s)return;
  const unit=page.getViewport({scale:1});
  const target=Math.max(1800,Math.min(3200,Math.ceil(item.node.clientWidth*(devicePixelRatio||1))));
  const scale=Math.min(target/unit.width,4096/Math.max(unit.width,unit.height),Math.sqrt(8000000/(unit.width*unit.height)));
  const viewport=page.getViewport({scale});
  item.node.style.aspectRatio=unit.width+'/'+unit.height;
  const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.floor(viewport.width));canvas.height=Math.max(1,Math.floor(viewport.height));canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Page '+item.number);
  const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw Error('Canvas unavailable');
  const task=page.render({canvasContext:ctx,viewport});s.renders.add(task);
  try{await task.promise}finally{s.renders.delete(task)}
  if(session!==s){canvas.width=0;canvas.height=0;return}
  item.node.replaceChildren(canvas);item.node.dataset.rendered='true';item.state='done';
  page.cleanup();
 }catch(e){if(session===s){item.state='failed';showError(s)}}
}
function queue(s,item){if(session!==s||item.state!=='waiting'||item.queued)return;item.queued=true;s.queue.push(item);pump(s)}
async function pump(s){if(s.busy)return;s.busy=true;try{while(session===s&&s.queue.length){const item=s.queue.shift();await draw(s,item);if(item.state==='failed')break}}finally{s.busy=false}}
async function start(url,title){
 release();scroller.replaceChildren(status);scroller.scrollTop=0;status.hidden=false;status.setAttribute('role','status');status.textContent='';
 const s={url,title,task:null,pdf:null,renders:new Set(),observer:null,queue:[],busy:false,controller:new AbortController()};session=s;
 try{
  const bytes=fetch(url,{cache:'force-cache',signal:s.controller.signal}).then(async r=>{if(!r.ok)throw Error('PDF unavailable');const size=Number(r.headers.get('content-length'));if(size>8*1024*1024){await r.body?.cancel();return null}const b=await r.arrayBuffer();return b.byteLength<=8*1024*1024?new Uint8Array(b):null}).catch(()=>null);
  const [pdfjs,data]=await Promise.all([getLibrary(),bytes]);if(session!==s)return;
  s.task=pdfjs.getDocument({...(data?{data}:{url}),isEvalSupported:false,enableXfa:false,disableFontFace:false,cMapUrl:CDN+'cmaps/',cMapPacked:true,standardFontDataUrl:CDN+'standard_fonts/'});
  s.pdf=await s.task.promise;if(session!==s)return;
  const first=await s.pdf.getPage(1);if(session!==s)return;const size=first.getViewport({scale:1});
  const pages=document.createElement('div');pages.className='sx-reader-pages';
  const items=[];
  for(let i=1;i<=s.pdf.numPages;i++){const node=document.createElement('section');node.className='sx-reader-page';node.style.aspectRatio=size.width+'/'+size.height;node.setAttribute('aria-label','Page '+i);pages.append(node);items.push({number:i,node,state:'waiting',queued:false})}
  status.hidden=true;scroller.append(pages);
  if('IntersectionObserver'in window){const map=new Map(items.map(x=>[x.node,x]));s.observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){s.observer.unobserve(entry.target);queue(s,map.get(entry.target))}}},{root:scroller,rootMargin:'500px 0px'});for(const item of items)s.observer.observe(item.node)}
  else for(const item of items)queue(s,item);
  queue(s,items[0]);
 }catch(e){showError(s)}
}
window.SamXPdfViewer={open(raw,title){
 let url;try{url=new URL(raw);if(url.origin!=='https://utdhcnorhewzrhpvnnma.supabase.co'||!url.pathname.startsWith('/storage/v1/object/public/pyqs/')||!url.pathname.toLowerCase().endsWith('.pdf'))return false}catch{return false}
 if(backPending||opening)return false;
 make();
 if(dialog.open){dialog.setAttribute('aria-label',title||'Question paper reader');start(url.href,title);return true}
 opening=true;previousFocus=document.activeElement;
 const id=++openSequence,root=document.documentElement;
 const show=()=>{
  if(id!==openSequence)return;opening=false;
  dialog.showModal();root.classList.add('sx-reader-active');try{history.pushState({...history.state,[marker]:true},'',location.href)}catch{}
  dialog.setAttribute('aria-label',title||'Question paper reader');wasFullscreen=!!document.fullscreenElement;requestLandscape(id);scroller.focus({preventScroll:true});start(url.href,title);
 };
 // Request fullscreen directly during the paper click, before loading PDF.js or opening the modal.
 // A dialog itself cannot be fullscreened; the document root can.
 if(!document.fullscreenElement&&typeof root.requestFullscreen==='function'&&document.fullscreenEnabled!==false){
  try{
   const result=root.requestFullscreen({navigationUI:'hide'});
   Promise.resolve(result).then(()=>{
    if(id!==openSequence){if(document.fullscreenElement===root)try{Promise.resolve(document.exitFullscreen()).catch(()=>{})}catch{}return}
    ownsFullscreen=document.fullscreenElement===root;show();
   },()=>show());
  }catch{show()}
 }else show();
 return true
},close,warm};
})();
