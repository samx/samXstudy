/* Section-local navigation: one browser-history slot and in-memory ancestors. */
(()=>{'use strict';const H=history,M='sxSectionV2',NR='#workspace/notes/'+encodeURIComponent('#notes');
const read=()=>location.hash||'#home';
const canonical=h=>/^#(?:pyqs(?:[/-]|$)|pyq-|papers?(?:-|$)|workspace\/papers(?:\/|$))/i.test(h)?'#pyq':h;
const kind=h=>h.startsWith('#workspace/notes')?'notes':h.slice(1).split('/')[0]||'home';
const base=h=>kind(h)==='notes'?NR:'#'+kind(h);
function lineage(h){const root=base(h);if(h===root)return [root];if(kind(h)==='notes'){let a;try{a=decodeURIComponent(h.split('/').slice(2).join('/')).split('/')}catch{return [root,h]}const n=v=>'#workspace/notes/'+encodeURIComponent(v);if(a[0]==='#read'&&a.length>=3)return [root,n('#subject/'+a[1]),n(a.slice(0,3).join('/')),...(a.length>3?[h]:[])];return [root,h]}return h.split('/').map((_,i,a)=>a.slice(0,i+1).join('/')).filter(x=>(x!=='#pyq/my'||x===h)&&x!=='#syllabus/subject')}
let active=canonical(read()),stack=lineage(active),guard=!!H.state?.[M],leaving=false;
if(active!==read())H.replaceState(H.state,'',active);
if(guard&&kind(active)!=='syllabus'){active=base(active);stack=[active];H.replaceState({[M]:1},'',active);queueMicrotask(()=>emit(location.href))}
function emit(old){dispatchEvent(new HashChangeEvent('hashchange',{oldURL:old,newURL:location.href}))}
function go(raw){if(typeof raw!=='string')return;let h=canonical(raw.startsWith('#')?raw:'#'+raw);if(h===active&&read()===h)return;const old=location.href;
if(h==='#home'){active=h;stack=[h];if(guard){leaving=true;H.back()}else{H.replaceState({},'',h);emit(old)}return}
stack=lineage(h);active=h;if(!guard){if(read()!=='#home')H.replaceState({},'','#home');H.pushState({[M]:1},'',h);guard=true}else H.replaceState({[M]:1},'',h);emit(old)}
window.sxSectionGo=go;
addEventListener('popstate',e=>{if(!guard){if(e.state?.[M]){active=base(canonical(read()));stack=[active];guard=true;H.replaceState({[M]:1},'',active);emit(location.href)}return}
if(e.state?.[M])return;const old=location.href;if(leaving||stack.length<=1){leaving=false;guard=false;active='#home';stack=[active];if(read()!==active)H.replaceState({},'',active)}else{stack.pop();active=stack.at(-1);H.pushState({[M]:1},'',active)}emit(old)},true);
addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const a=e.target.closest?.('a[href]');if(!a||a.hasAttribute('download')||a.target&&a.target!=='_self'||a.hasAttribute('data-jump'))return;let u;try{u=new URL(a.href,location.href)}catch{return}if(u.origin!==location.origin)return;let h=u.hash;if(['/notes','/notes/','/notes/index.html'].includes(u.pathname)){h='#workspace/notes/'+encodeURIComponent(h||'#notes')}else if(!['/','/index.html'].includes(u.pathname))return;h=canonical(h);if(!/^#(?:home|syllabus|planner|timer|pyq|prefs|exams|datesheet|workspace\/notes)(?:\/|$)/.test(h))return;e.preventDefault();e.stopImmediatePropagation();go(h)},true);
})();

/* Mobile double-back hint, using native close requests with no history traps. */
(function installMobileBackExit(win){
  // Home only. The second close request belongs to the browser/OS, not app history.
  if(typeof win.CloseWatcher!=='function')return;
  const doc=win.document,mobile=win.matchMedia('(max-width: 900px)');
  let watcher=null,timer=null,toast=null;
  function onHome(){return mobile.matches&&doc.visibilityState!=='hidden'&&!doc.fullscreenElement&&doc.body?.classList.contains('r-home')&&(!win.location.hash||win.location.hash==='#home')}
  function hideToast(){if(toast){toast.remove();toast=null}}
  function stop(){if(watcher){watcher.destroy();watcher=null}if(timer!==null){win.clearTimeout(timer);timer=null}hideToast()}
  function showToast(){
    hideToast();
    toast=doc.createElement('div');toast.id='sx-back-exit-toast';
    toast.setAttribute('role','status');
    toast.textContent='Press back again to exit';
    doc.body.append(toast);
  }
  function arm(){
    if(!onHome()||watcher||timer!==null)return;
    try{
      const current=new win.CloseWatcher();watcher=current;
      current.addEventListener('close',()=>{
        if(watcher!==current)return;
        watcher=null;
        if(!onHome())return;
        // A Home dialog gets first priority over the exit hint.
        try{
          const modal=doc.getElementById('samx-aurora-frame')?.contentDocument?.querySelector('#modal.open');
          if(modal){modal.querySelector('#close')?.click();arm();return}
        }catch(_){}
        showToast();
        // No history entries are added. The next Back is the native close action.
        timer=win.setTimeout(()=>{timer=null;hideToast();arm()},2200);
      });
    }catch(_){watcher=null}
  }
  function sync(){if(onHome())arm();else stop()}
  win.addEventListener('hashchange',sync);
  win.addEventListener('popstate',sync);
  win.addEventListener('pageshow',sync);
  win.addEventListener('pagehide',stop);
  doc.addEventListener('visibilitychange',sync);
  doc.addEventListener('fullscreenchange',sync);
  doc.addEventListener('DOMContentLoaded',sync,{once:true});
  mobile.addEventListener('change',sync);
  sync();
})(window);
