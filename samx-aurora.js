/* Aurora Winter: isolated approved dashboard artwork and original Study state.
   The existing app remains the fallback and owns all data, routes and timer state. */
(()=>{
'use strict';
const root=document.documentElement;
const style=document.createElement('style');
style.textContent='html[data-aurora-visible] body{overflow:hidden!important}#samx-aurora-frame{position:fixed!important;inset:0!important;display:none;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;border:0!important;margin:0!important;padding:0!important;background:#242b75;z-index:2147483000}html[data-aurora-visible] #samx-aurora-frame{display:block!important}';
document.head.append(style);
let frame=null,loaded=false,restore=new Map();
const onHome=()=>!!S.profile&&route==='home'&&!location.hash.startsWith('#workspace/');
function visibility(show){
 if(show){root.dataset.auroraVisible='1';delete root.dataset.sxHomeLoading;for(const el of document.body.children){if(el===frame||el.id==='sx-full-exit'||['SCRIPT','STYLE','LINK'].includes(el.tagName))continue;if(!restore.has(el))restore.set(el,el.inert);el.inert=true;}}
 else{delete root.dataset.auroraVisible;for(const [el,was] of restore)el.inert=was;restore.clear();}
}
function snapshot(){
 const now=today(),p=S.profile||{},pr=S.profile?progress(subjects()):{ok:0,all:0,pct:0};
 const tasks=(S.tasks||[]).filter(t=>t.due===now||(!t.done&&t.due<now)).map(t=>({id:t.id,name:t.title,tag:t.subject||'Task',done:!!t.done}));
 const dates=[...(window.samxWinterDates?.()||[]).map(r=>({...r,name:r.subject})),...(S.profile?myExams():[]).filter(r=>!r.sample&&(!Array.isArray(p.paperIds)||subjects().some(s=>s.name.toLowerCase()===String(r.name).toLowerCase()))).map(r=>({...r,uni:p.uni}))];
 const seen=new Set(),exams=dates.filter(r=>r.name&&upcomingExam(r)).sort((a,b)=>a.date.localeCompare(b.date)).filter(r=>{const k=r.name.trim().toLowerCase()+'|'+r.date;if(seen.has(k))return false;seen.add(k);return true}).map(r=>{const d=daysTo(r.date);return {name:r.name,sub:r.sub||Object.keys(SYL.subjects).find(id=>SYL.subjects[id][0]===r.name)||'',dateLabel:nice(r.date),days:d,countdown:d===0?'Today':d===1?'1 day left':d+' days left'}});
 const monday=new Date();monday.setDate(monday.getDate()-(monday.getDay()+6)%7);
 const week=['M','T','W','T','F','S','S'].map((label,i)=>{const d=new Date(monday);d.setDate(d.getDate()+i);return {label,done:!!(S.stats[iso(d)]?.sessions)}});
 return {theme:root.dataset.mode==='dark'?'dark':'light',profile:{name:p.name,uni:p.uni,course:p.course,sem:p.sem,college:p.college,year:p.year},tasks,exams,progress:pr,streak:streak(),week,subjects:S.profile?subjects().map(x=>({name:String(x.name),topics:(x.topics||[]).map(String)})):[],motion:root.dataset.samxMotion!=='off'&&root.dataset.sxGlobalMotion!=='off'&&!matchMedia('(prefers-reduced-motion: reduce)').matches};
}
function navigate(raw){
 const u=new URL(raw,location.href);
 if(u.protocol!=='https:'&&u.origin!==location.origin)return;
 if(window.samxWorkspace?.navigate(u.href))return;
 if(u.origin===location.origin&&u.pathname===location.pathname){
  const target=u.hash||'#home';
  if(location.hash!==target){window.sxSectionGo(target);}
 }else location.assign(u.href);
}
window.samxAurora={
 snapshot,navigate,
 timerStatus(){return {running:!!S.timer.end,paused:S.timer.left!==null&&S.timer.left!==undefined,clock:fmt(remaining()),mode:S.timer.mode}},
 timerToggle(){ACTIONS.startPause();save();window.samxFocusMusic?.unlock();render()},
 toggleTask(id,done){const t=S.tasks.find(x=>x.id===id);if(t){t.done=!!done;save();render();}},
 ready(){loaded=true;visibility(onHome());}
};
function sync(){
 if(!onHome()){delete root.dataset.sxHomeLoading;visibility(false);return}
 if(!loaded){root.dataset.sxHomeLoading='1';setTimeout(()=>{if(!loaded)delete root.dataset.sxHomeLoading},8000)}
 if(!frame){frame=document.createElement('iframe');frame.id='samx-aurora-frame';frame.title='SamX Study – Aurora Winter dashboard';frame.src=new URL('samx-aurora.html?v=22',location.href).href;document.body.append(frame);}
 if(loaded){try{frame.contentWindow.samxAuroraRefresh?.();visibility(true)}catch(e){console.warn('Aurora dashboard unavailable:',e);visibility(false);delete root.dataset.sxHomeLoading;}}
}
const previous=render;render=function(){previous();sync();};
new MutationObserver(()=>{if(onHome()&&loaded)try{frame.contentWindow.samxAuroraRefresh?.()}catch{}}).observe(root,{attributes:true,attributeFilter:['data-samx-motion','data-sx-global-motion','data-mode']});
sync();
})();