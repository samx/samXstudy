/* Section-local navigation: native browser history for section views. */
(()=>{'use strict';const H=history,NR='#workspace/notes/'+encodeURIComponent('#notes');
const read=()=>location.hash||'#home';
const canonical=h=>/^#(?:pyqs(?:[/-]|$)|pyq-|papers?(?:-|$)|workspace\/papers(?:\/|$))/i.test(h)?'#pyq':h;
const kind=h=>h.startsWith('#workspace/notes')?'notes':h.slice(1).split('/')[0]||'home';
const base=h=>kind(h)==='notes'?NR:'#'+kind(h);
function lineage(h){const root=base(h);if(h===root)return [root];if(kind(h)==='notes'){let a;try{a=decodeURIComponent(h.split('/').slice(2).join('/')).split('/')}catch{return [root,h]}const n=v=>'#workspace/notes/'+encodeURIComponent(v);if(a[0]==='#read'&&a.length>=3)return [root,n('#subject/'+a[1]),n(a.slice(0,3).join('/')),...(a.length>3?[h]:[])];return [root,h]}return h.split('/').map((_,i,a)=>a.slice(0,i+1).join('/')).filter(x=>(x!=='#pyq/my'||x===h)&&x!=='#syllabus/subject')}
// The top document owns navigation, including embedded Notes.
const key='sxTrail';
function trail(){
 const saved=H.state?.[key];
 return Array.isArray(saved)&&saved.at(-1)===read()?saved:[read()];
}
function write(path,replace=false){
 H[replace?'replaceState':'pushState']({[key]:path},'',path.at(-1));
}
function notify(old){
 dispatchEvent(new HashChangeEvent('hashchange',{oldURL:old,newURL:location.href}));
}
let returning=false;
function go(raw){
 if(typeof raw!=='string'||returning)return;
 const h=canonical(raw.startsWith('#')?raw:'#'+raw);
 const old=location.href;
 if(h===read()&&location.hash)return;
 let before=trail();
 if(read()==='#setup'||h==='#setup'){
   write([h],true);notify(old);return;
 }
 const index=before.lastIndexOf(h);
 if(index>=0&&index<before.length-1){
   returning=true;
   H.go(index-before.length+1);
   return;
 }
 if(h==='#home'){write([h],true);notify(old);return}
 // Keep one entry per visited view. Do not synthesize duplicate hashchange events on Back.
 if(before.length===1&&before[0]==='#home')write(before,true);
 write([...before,h]);notify(old);
}
window.sxSectionGo=go;
addEventListener('popstate',()=>{returning=false});
const initial=canonical(read());
if(initial!==read())write([initial],true);
if(!H.state?.[key]&&initial!=='#home'&&initial!=='#setup'){
 const path=['#home',...lineage(initial)];
 for(let i=1;i<=path.length;i++)write(path.slice(0,i),i===1);
}
addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const a=e.target.closest?.('a[href]');if(!a||a.hasAttribute('download')||a.target&&a.target!=='_self'||a.hasAttribute('data-jump'))return;let u;try{u=new URL(a.href,location.href)}catch{return}if(u.origin!==location.origin)return;let h=u.hash;if(['/notes','/notes/','/notes/index.html'].includes(u.pathname)){h='#workspace/notes/'+encodeURIComponent(h||'#notes')}else if(!['/','/index.html'].includes(u.pathname))return;h=canonical(h);if(!/^#(?:home|syllabus|planner|timer|pyq|prefs|exams|datesheet|workspace\/notes)(?:\/|$)/.test(h))return;e.preventDefault();e.stopImmediatePropagation();go(h)},true);
})();
