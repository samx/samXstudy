/* SamX persistent workspace, retaining the top document across all study sections. */
(()=>{'use strict';
const root=document.documentElement,study=location.origin;
const defs={notes:{origin:study,path:'/notes/',initial:'#notes',title:'SamX Notes'}};
const frames=new Map();let current='',lastKey='';
const style=document.createElement('style');style.textContent='#sx-workspace{position:fixed;inset:0;width:100%;height:100%;height:100dvh;z-index:2147483100;background:var(--surface,#fff)}#sx-workspace[hidden],#sx-workspace iframe[hidden]{display:none!important}#sx-workspace iframe{border:0;display:block;width:100%;height:100%;background:var(--surface,#fff)}html[data-sx-workspace]:has(#sx-workspace:not([hidden])) body{overflow:hidden!important}html[data-sx-workspace]:has(#sx-workspace:not([hidden])) body>:not(#sx-workspace):not(#sx-full-exit):not(script):not(style):not(link){visibility:hidden!important;pointer-events:none!important}';
document.head.append(style);const host=document.createElement('div');host.id='sx-workspace';host.hidden=true;document.body.append(host);
function classify(raw){let u;try{u=new URL(raw,location.href)}catch{return null}if(u.origin===study&&(u.pathname==='/'||u.pathname==='/index.html'))return {kind:'root',hash:u.hash||'#home'};if(u.origin===study&&['/notes','/notes/','/notes/index.html'].includes(u.pathname))return {kind:'notes',hash:u.hash||'#notes'};return null}
function navigate(raw){const dest=classify(raw);if(!dest)return false;const hash=dest.kind==='root'?dest.hash:'#workspace/'+dest.kind+'/'+encodeURIComponent(dest.hash);if(location.hash!==hash)window.sxSectionGo(hash);else if(dest.kind!=='root')send(frames.get(dest.kind),'local-route',{hash:dest.hash});return true}
function send(record,action,extra={}){
 const child=record?.frame?.contentWindow;
 if(!child)return;
 // Update the retained reader before painting its previous unit.
 if(action==="local-route" && record.origin===location.origin && child.samxApplyNotesRoute){child.samxApplyNotesRoute(extra);return}
 child.postMessage({samxWorkspace:1,action,...extra},record.origin);
}
function broadcast(){const on=!!document.fullscreenElement;for(const rec of frames.values())send(rec,'state',{on})}
function createNotesFrame(hash='#notes'){
 const existing=frames.get('notes');if(existing)return existing;
 const def=defs.notes,frame=document.createElement('iframe');frame.title=def.title;frame.setAttribute('allow','fullscreen');frame.setAttribute('allowfullscreen','');frame.referrerPolicy='strict-origin-when-cross-origin';
 const url=new URL(def.path,def.origin);url.searchParams.set('samxEmbed','1');url.searchParams.set('release','20261216-02');url.hash=hash;
 const rec={frame,origin:def.origin,hash,ready:false};frames.set('notes',rec);frame.src=url.href;host.append(frame);
 frame.addEventListener('load',()=>{try{if(frame.contentDocument?.querySelector('#app')?.childElementCount){rec.ready=true;if(current==='notes'){host.hidden=false;send(rec,'local-route',{hash:rec.hash});}}}catch{}send(rec,'state',{on:!!document.fullscreenElement});});
 return rec;
}
function sync(){if(/^#workspace\/papers(?:\/|$)/.test(location.hash)){location.replace('#pyq');return}const m=location.hash.match(/^#workspace\/(notes)(?:\/(.*))?$/);if(!m){current='';lastKey='';host.hidden=true;delete root.dataset.sxWorkspace;return}const kind=m[1],d=defs[kind];let hash=d.initial;try{if(m[2])hash=decodeURIComponent(m[2])}catch{}if(!hash.startsWith('#'))hash=d.initial;
const entering=current!==kind;current=kind;host.inert=false;root.dataset.sxWorkspace=kind;
const rec=createNotesFrame(hash);host.hidden=!rec.ready;
for(const [k,r] of frames)r.frame.hidden=k!==kind;
rec.hash=hash;
if(rec.ready&&(lastKey!==location.hash||entering))send(rec,'local-route',{hash,reset:entering&&hash==='#notes'});

lastKey=location.hash;broadcast()}
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download'))return;const dest=classify(a.href);if(!dest||dest.kind==='root')return;e.preventDefault();e.stopImmediatePropagation();navigate(a.href)},true);
addEventListener('message',e=>{const rec=[...frames.values()].find(r=>r.frame.contentWindow===e.source&&r.origin===e.origin);const d=e.data;if(!rec||d?.samxWorkspace!==1)return;if(d.action==='ready'){try{if(!rec.frame.contentDocument?.querySelector('#app')?.childElementCount)return}catch{return}rec.ready=true;if(rec===frames.get(current)){host.hidden=false;send(rec,'local-route',{hash:rec.hash,reset:rec.hash==='#notes'})}send(rec,'state',{on:!!document.fullscreenElement});return}if(rec!==frames.get(current))return;switch(d.action){case 'navigate':if(typeof d.url==='string')navigate(d.url);break;case 'notes-route':if(typeof d.hash==='string'&&/^#(?:notes|home|subject|read|saved)(?:\/|$)/.test(d.hash)){const next='#workspace/notes/'+encodeURIComponent(d.hash==='#home'?'#notes':d.hash);if(location.hash!==next){window.sxSectionGo(next);}}break;case 'enter':{const reader=rec===frames.get('notes')&&d.reader==='notes'?'notes':rec===frames.get('papers')&&['legacy','paper'].includes(d.reader)?d.reader:'';if(reader)Promise.resolve(window.samxFullscreen?.enter(reader)).then(broadcast);break;}case 'toggle':Promise.resolve(window.samxFullscreen?.toggle()).then(broadcast);break;case 'exit':window.samxFullscreen?.exit();broadcast();break;case 'show':window.samxFullscreen?.show();break}});
document.addEventListener('fullscreenchange',broadcast);document.addEventListener('samx-fullscreen-mode',broadcast);addEventListener('hashchange',sync);
window.samxWorkspace={navigate,sync};sync();
const prewarm=()=>{if(S.profile&&!navigator.connection?.saveData&&!frames.has('notes'))createNotesFrame()};if('requestIdleCallback'in window)requestIdleCallback(prewarm,{timeout:2500});else setTimeout(prewarm,1200);
})();