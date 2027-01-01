
/* Aurora Planner & Focus: presentation built on the existing Study state. */
(()=>{
'use strict';
const planner0=SCREENS.planner,timer0=SCREENS.timer,root=document.documentElement;
const E=esc,el=()=>document.createElement('template');
function frame(page,title,subtitle,body){return window.SamXMaster.frame(page,title+' ✧',subtitle,body,{tools:true,footer:page==='planner'})}
let selected=today(),month=new Date(selected+'T00:00:00'),view='month';
month.setDate(1);
function shiftMonth(n){month=new Date(month.getFullYear(),month.getMonth()+n,1)}
function dates(){
 const a=[...(window.samxWinterDates?.()||[]).map(x=>({name:x.subject,date:x.date,sub:x.sub})),...myExams().filter(x=>!x.sample).map(x=>({name:x.name,date:x.date}))];const seen=new Set();
 return a.filter(x=>x.name&&x.date&&!seen.has(x.name.toLowerCase()+'|'+x.date)&&seen.add(x.name.toLowerCase()+'|'+x.date)).sort((a,b)=>a.date.localeCompare(b.date));
}
function dateButton(d,allDates){
 const k=iso(d),t=S.tasks.filter(x=>x.due===k),ex=allDates.filter(x=>x.date===k);
 return '<button type="button" class="au-day '+(d.getMonth()!==month.getMonth()?'outside':'')+'" data-act="auDay" data-v="'+k+'" aria-pressed="'+(selected===k)+'" aria-label="'+E(nice(k)+', '+t.length+' tasks, '+ex.length+' exams')+'"><b>'+d.getDate()+'</b><span class="au-dots">'+(t.length?'<i class="taskdot"></i>':'')+(ex.length?'<i class="examdot"></i>':'')+'</span></button>';
}
function calendar(allDates){
 const first=new Date(month),start=new Date(first);start.setDate(1-first.getDay());
 let ds=Array.from({length:42},(_,i)=>{let d=new Date(start);d.setDate(start.getDate()+i);return d});
 if(view==='day'){ds=[new Date(selected+'T00:00:00')];}else if(view==='week'){let d=new Date(selected+'T00:00:00');d.setDate(d.getDate()-d.getDay());ds=Array.from({length:7},(_,i)=>{let x=new Date(d);x.setDate(d.getDate()+i);return x});}
 const title=month.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
 return '<section class="au-card au-calendar"><div class="au-cardhead"><h2>▦ '+E(view==='day'?nice(selected):view==='week'?'Week of '+nice(iso(ds[0])):title)+'</h2><div class="au-controls"><button type="button" data-act="auMove" data-v="-1" aria-label="Previous '+view+'">‹</button><button type="button" data-act="auToday">Today</button><button type="button" data-act="auMove" data-v="1" aria-label="Next '+view+'">›</button></div></div><div class="au-segments"><button type="button" data-act="auView" data-v="day" aria-pressed="'+(view==='day')+'">Day</button><button type="button" data-act="auView" data-v="week" aria-pressed="'+(view==='week')+'">Week</button><button type="button" data-act="auView" data-v="month" aria-pressed="'+(view==='month')+'">Month</button></div><div class="au-cal-grid '+(view==='day'?'au-single-day':'')+'">'+(view==='day'?[]:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']).map(d=>'<span class="au-weekday">'+d+'</span>').join('')+ds.map(d=>dateButton(d,allDates)).join('')+'</div><div class="au-legend"><span><i class="taskdot"></i> Tasks</span><span><i class="examdot"></i> Exams</span></div></section>';
}
ACTIONS.auDay=b=>{selected=b.dataset.v;month=new Date(selected+'T00:00:00');month.setDate(1)};
ACTIONS.auToday=()=>{selected=today();month=new Date(selected+'T00:00:00');month.setDate(1)};
ACTIONS.auView=b=>{view=['day','week','month'].includes(b.dataset.v)?b.dataset.v:'month'};
ACTIONS.auMove=b=>{const n=Number(b.dataset.v);if(view==='week'||view==='day'){const d=new Date(selected+'T00:00:00');d.setDate(d.getDate()+(view==='day'?1:7)*n);selected=iso(d);month=new Date(d.getFullYear(),d.getMonth(),1)}else shiftMonth(n)};
ACTIONS.auAdd=()=>{editId=null;window.sxSectionGo('#planner/task')};
function examRows(xs){return xs.map((x,i)=>'<div class="au-exam"><span class="au-examicon tint-'+i%4+'">'+(x.sub&&window.SamXSubjectArt?window.SamXSubjectArt.icon(x.sub):'▤')+'</span><div><b>'+E(x.name)+'</b><small>'+E(nice(x.date).replace(/\s+\d{4}$/,''))+'</small></div><span class="au-pill tint-'+i%4+'">'+(daysTo(x.date)===0?'Today':daysTo(x.date)+'d left')+'</span></div>').join('')}

function planner(){
 const edited=S.tasks.find(x=>x.id===editId);
 const task={outerHTML:'<form class="wp-card wp-task" data-form="task"><label>Task<input id="t-title" name="title" required maxlength="100" value="'+E(edited?.title||'')+'" placeholder="What will you study?"></label><div class="wp-fields"><label>Subject<select name="subject"><option value="">General</option>'+subjects().map(s=>'<option '+(edited?.subject===s.name?'selected':'')+'>'+E(s.name)+'</option>').join('')+'</select></label><label>Date<input id="t-due" name="due" type="date" required value="'+E(edited?.due||selected)+'"></label><label>Sessions<input name="pomo" type="number" min="0" max="20" value="'+(edited?.pomo??1)+'"></label></div><div class="wp-submit"><button class="btn main">'+(edited?'Save changes':'＋ Add task')+'</button>'+(edited?'<button type="button" class="btn" data-act="cancelEdit">Cancel</button>':'')+'</div></form>'};
 const list={outerHTML:'<section class="wp-card wp-list"><div class="wp-tabs">'+[['open','Pending'],['done','Done'],['all','All']].map(x=>'<button type="button" class="btn small" data-act="filter" data-v="'+x[0]+'" aria-pressed="'+(filter===x[0])+'">'+x[1]+'</button>').join('')+'</div><div data-sx-limit="tasks">'+(S.tasks.filter(t=>filter==='all'||(filter==='done'?t.done:!t.done)).sort((a,b)=>String(a.due).localeCompare(String(b.due))).map(t=>taskRow(t,true)).join('')||'<p class="au-empty">No tasks here.</p>')+'</div></section>'};
 const exams={outerHTML:'<section class="wp-card wp-exams"><a class="btn wp-outline" href="#datesheet">View full datesheet →</a><div data-sx-limit="dates">'+myExams().filter(x=>!x.sample).map(x=>'<div class="item"><span class="grow">'+E(x.name)+' · '+E(nice(x.date))+'</span><button type="button" class="btn small" data-act="delExam" data-id="'+E(x.id)+'">×</button></div>').join('')+'</div><form class="stack" data-form="exam"><div class="two"><label>Exam<input id="e-name" name="name" required maxlength="60"></label><label>Date<input id="e-date" type="date" name="date" required></label></div><button class="btn wp-outline">＋ Add exam</button></form></section>'};
 const sub=location.hash.split('/')[1];
 const header='<div class="row between sx-section-hero"><div class="grow"><h1>Planner</h1><p>'+E(S.profile.course+' · Semester '+S.profile.sem)+'</p></div></div>';
 if(['task','tasks','reminders'].includes(sub))return header+'<a class="btn sx-page-back" href="#planner">← Planner</a><section class="au-card"><h2>'+(sub==='task'?(edited?'Edit task':'Add task'):sub==='tasks'?'All tasks':'Datesheet & exam reminders')+'</h2>'+(sub==='task'?task.outerHTML:sub==='tasks'?list.outerHTML:exams.outerHTML)+'</section>';
 const all=dates(),future=all.filter(x=>x.date>=today()),dayTasks=S.tasks.filter(x=>x.due===selected),dayExams=all.filter(x=>x.date===selected),done=dayTasks.filter(x=>x.done).length,pct=dayTasks.length?Math.round(done*100/dayTasks.length):0;
 const ym=month.getFullYear()+'-'+String(month.getMonth()+1).padStart(2,'0'),mt=S.tasks.filter(x=>x.due.startsWith(ym)),md=mt.filter(x=>x.done).length,mp=mt.length?Math.round(md*100/mt.length):0;
 const stats=todayStats();
 const content='<div class="au-planner"><div class="au-planner-toolbar"><div><h2>Your study plan</h2><small>Choose a date to view tasks and exams</small></div><button class="au-primary" type="button" data-act="auAdd">＋ Add Task</button></div><div class="au-plan-grid">'+calendar(all)+'<div class="au-plan-right"><section class="au-card"><div class="au-cardhead"><h2>☷ '+E(nice(selected))+'</h2><button type="button" data-act="auAdd">＋ Add task</button></div><div data-sx-limit="tasks">'+(dayTasks.length?dayTasks.map(x=>taskRow(x,true)).join(''):'<p class="au-empty">No tasks scheduled for this day.</p>')+'</div>'+(dayExams.length?'<h3>Exams on this date</h3>'+dayExams.map(x=>'<p class="au-exam">'+E(x.name)+'</p>').join(''):'')+'<div class="au-progress"><span>'+done+' / '+dayTasks.length+' tasks complete</span><b>'+pct+'%</b><div class="au-track"><i style="width:'+pct+'%"></i></div></div></section><section class="au-card"><div class="au-cardhead"><h2>▦ Upcoming exams</h2><a class="au-pill" href="#datesheet">View all →</a></div>'+ (future.length?examRows(future.slice(0,4)):'<p class="au-empty">No upcoming exams.</p>')+'</section></div></div><nav class="sx-planner-action-card" aria-label="Planner tools"><a class="sx-planner-action" href="#planner/task"><span class="sx-pdf-icon">＋</span><span class="grow"><strong>Add Task</strong><small>Plan a study session</small></span><span class="sx-tile-chevron" aria-hidden="true">›</span></a><a class="sx-planner-action" href="#planner/tasks"><span class="sx-pdf-icon">☷</span><span class="grow"><strong>All Tasks</strong><small>'+S.tasks.length+' tasks</small></span><span class="sx-tile-chevron" aria-hidden="true">›</span></a><a class="sx-planner-action" href="#planner/reminders"><span class="sx-pdf-icon">▦</span><span class="grow"><strong>Datesheet &amp; Exam Reminders</strong><small>Manage exam dates</small></span><span class="sx-tile-chevron" aria-hidden="true">›</span></a></nav></div>';
 return '<div class="row between sx-section-hero"><div class="grow"><h1>Planner</h1><p>'+E(S.profile.course+' · Semester '+S.profile.sem)+'</p></div></div>'+content;
}

const tracks=[['midnight-focus','moon','Peaceful Ambient',['Soft Aurora','Quiet Night']],['frozen-serenity','snow','Gentle Rain',['Soft Rain','Window Rain']],['cozy-study-cafe','leaf','Ocean Calm',['Soft Shore','Open Sea']],['deep-study','headphones','Deep Focus',['Quiet Mind','Warm Depth']],['zen-garden','leaf','Forest Birds',['Soft Breeze','Leaf Canopy']],['cosmic-flow','star','Brown Noise',['Warm Brown','Soft Brown']],['binaural-beats','headphones','Binaural Beats',['6 Hz Difference','10 Hz Difference']]];
const soundEngine=window.SamxFocusEngine();
const defaultSound='zen-garden'; // Forest Birds · Soft Breeze (variant 0)
let chosen=defaultSound,variant=0,volume=1,intensity=.5,rainMix=false,unlocked=false,preview=false,playing=false,pending=false,status='',gen=0;
try{chosen=localStorage.getItem('samx-focus-track-v3')||defaultSound;variant=Number(localStorage.getItem('samx-focus-variant-v1'))===1?1:0;volume=Number(localStorage.getItem('samx-focus-volume-v2')??1);intensity=Number(localStorage.getItem('samx-focus-rain-intensity-v1')??.5);rainMix=localStorage.getItem('samx-focus-rain-mix-v1')==='true'}catch{}
if(!tracks.some(x=>x[0]===chosen))chosen='off';
volume=Number.isFinite(volume)?Math.max(0,Math.min(1,volume)):1;intensity=Number.isFinite(intensity)?Math.max(0,Math.min(1,intensity)):.5;
soundEngine.setVolume(volume);soundEngine.setIntensity(intensity);soundEngine.setRainMix(rainMix);
function wantMusic(){return chosen!=='off'&&unlocked&&(preview||!!S.timer.end&&S.timer.mode==='focus')}
function saveSound(){try{localStorage.setItem('samx-focus-track-v3',chosen);localStorage.setItem('samx-focus-variant-v1',String(variant));localStorage.setItem('samx-focus-volume-v2',String(volume));localStorage.setItem('samx-focus-rain-intensity-v1',String(intensity));localStorage.setItem('samx-focus-rain-mix-v1',String(rainMix))}catch{}}
function shutSound(){gen++;playing=false;pending=false;soundEngine.stop()}
function selectedSoundName(){return chosen==='off'?'Sound off':tracks.find(t=>t[0]===chosen)[3][variant]}
function musicStatus(){
 const soundName=document.querySelector('[data-act="sxMusic"] small');
 if(soundName&&soundName.textContent!==selectedSoundName())soundName.textContent=selectedSoundName();
 const mute=document.querySelector('[data-focus-mute]');
 if(mute){const on=chosen!=='off';mute.textContent=on?'Sound on':'Sound off';mute.setAttribute('aria-pressed',String(on))}

 if(route!=='timer'||document.hidden)return;
 document.querySelectorAll('[data-au-track]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.trackGroup===chosen&&Number(b.dataset.auTrack)===variant)));
 document.querySelectorAll('[data-au-sound]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.auSound===chosen)));
 const label=playing||pending?'Pause sound':'Play sound';
 document.querySelectorAll('[data-au-preview]').forEach(p=>{if(p.textContent!==label)p.textContent=label});
 const selected=tracks.find(x=>x[0]===chosen);
 const msg=status||(chosen==='off'?'Sound off':pending?'Preparing sound…':playing?(soundEngine.state==='running'?'Playing · ':'Audio interrupted · ')+selected[3][variant]:'Selected · '+selected[3][variant]);
 document.querySelectorAll('[data-au-sound-status]').forEach(p=>{if(p.textContent!==msg)p.textContent=msg})
}
function allowSound(){unlocked=true;const token=gen;soundEngine.unlock().catch(()=>{if(token!==gen)return;unlocked=false;preview=false;shutSound();status='Audio unavailable. Tap Play sound to try again.';musicStatus()})}
function syncMusic(){
 if(!wantMusic()){if(playing||pending)shutSound();musicStatus();return}
 if(playing||pending){musicStatus();return}
 const token=gen;pending=true;status='';musicStatus();
 soundEngine.start(chosen,variant).then(ok=>{if(token!==gen)return;pending=false;playing=ok;musicStatus()}).catch(()=>{if(token!==gen)return;shutSound();unlocked=false;preview=false;status='Audio unavailable. Tap Play sound to try again.';musicStatus()})
}
let lastSound=chosen;
function choose(k,v=0){if(k!=='off'&&!tracks.some(x=>x[0]===k))return;shutSound();chosen=k;variant=v===1?1:0;status='';preview=k!=='off'&&(!S.timer.end||S.timer.mode!=='focus');unlocked=false;saveSound();if(k!=='off')allowSound();syncMusic()}
document.addEventListener('click',ev=>{
 if(ev.target.closest('[data-focus-mute]')){
   if(chosen==='off'){
     chosen=tracks.some(t=>t[0]===lastSound)?lastSound:defaultSound;
     saveSound();allowSound();syncMusic();
   }else{lastSound=chosen;choose('off')}
   return;
 }
 const b=ev.target.closest('[data-au-sound],[data-au-off],[data-au-preview],[data-au-track],[data-act="startPause"]');if(!b)return;
 if(b.dataset.auSound){choose(b.dataset.auSound);window.sxSectionGo('#timer/music/'+encodeURIComponent(b.dataset.auSound));return}
 if(b.hasAttribute('data-au-track')){choose(b.dataset.trackGroup,Number(b.dataset.auTrack));return}
 if(b.hasAttribute('data-au-off')){if(chosen!=='off')lastSound=chosen;choose('off');return}
 if(b.hasAttribute('data-au-preview')){
  if(playing||pending){preview=false;unlocked=false;shutSound();musicStatus();return}
  const group=location.hash.match(/^#timer\/music\/([a-z-]+)$/)?.[1];
  if(group&&group!==chosen&&tracks.some(t=>t[0]===group)){choose(group);return}
  if(chosen==='off'){choose(defaultSound);return}
  preview=true;status='';allowSound();syncMusic();return
 }
 preview=false;status='';if(chosen!=='off')allowSound();queueMicrotask(syncMusic);
},true);
document.addEventListener('input',ev=>{const target=ev.target;if(target.matches('[data-au-volume]')){volume=Number(target.value)/100;const readout=target.closest('.focus-level')?.querySelector('output');if(readout)readout.textContent=target.value+'%';soundEngine.setVolume(volume);saveSound()}else if(target.matches('[data-au-intensity]')){intensity=Number(target.value)/100;soundEngine.setIntensity(intensity);saveSound()}else if(target.matches('[data-au-rain-mix]')){rainMix=target.checked;soundEngine.setRainMix(rainMix);saveSound()}});
function button(act,label,cls='',attrs=''){return '<button type="button" class="btn '+cls+'" data-act="'+act+'" '+attrs+'>'+label+'</button>'}

let customOpen=false;
ACTIONS.sxCustom=()=>{window.sxSectionGo('#timer/custom')};ACTIONS.sxMusic=()=>{window.sxSectionGo('#timer/music')};
let zen=false,activePreset='pomodoro',goal=120,zenTheme='amoled';
const zenThemes=['amoled','midnight','aurora','dusk'];try{const t=localStorage.getItem('samx-focus-view-theme');if(zenThemes.includes(t))zenTheme=t}catch{}
document.addEventListener('change',e=>{if(!e.target.matches('[data-zen-theme]')||!zenThemes.includes(e.target.value))return;zenTheme=e.target.value;document.querySelector('.nf-minimal')?.setAttribute('data-zen-theme',zenTheme);try{localStorage.setItem('samx-focus-view-theme',zenTheme)}catch{}});
try{activePreset=localStorage.getItem('samx-focus-preset')||'pomodoro';goal=Math.min(720,Math.max(15,Number(localStorage.getItem('samx-focus-goal')||120)))}catch{}
if(!Number.isFinite(goal))goal=120;
const presets={pomodoro:[25,5],deep:[50,10]};if(!['pomodoro','deep','custom'].includes(activePreset))activePreset='custom';
ACTIONS.sfPreset=el=>{const k=el.dataset.v,p=presets[k];if(!p)return;if((S.timer.end||S.timer.left!=null)&&!confirm('Change focus mode and reset the current session?'))return;activePreset=k;S.prefs.focus=p[0];S.prefs.short=p[1];setMode('focus');try{localStorage.setItem('samx-focus-preset',k)}catch{}};
let zenNative=false,zenRequest=0;
function focusDesktop(){return typeof matchMedia==='function'&&matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)').matches&&root.dataset?.samxLayout!=='mobile'}
function closeZen(){delete root.dataset.focusRoom;zen=false;zenChoose=false;zenRequest++;if(zenNative&&document.fullscreenElement){zenNative=false;try{document.exitFullscreen()?.catch(()=>{})}catch{}}zenNative=false}
let zenChoose=false;
ACTIONS.sfZen=()=>{if(zen){closeZen();return}zenChoose=!zenChoose};
ACTIONS.sfZenCancel=()=>{zenChoose=false};
ACTIONS.sfZenPick=el=>{const t=el.dataset.v;if(!zenThemes.includes(t))return;zenTheme=t;try{localStorage.setItem('samx-focus-view-theme',t)}catch{}zenChoose=false;zen=true;root.dataset.focusRoom=t;const id=++zenRequest;if(!document.fullscreenElement&&document.documentElement.requestFullscreen){try{Promise.resolve(document.documentElement.requestFullscreen({navigationUI:'hide'})).then(()=>{if(id===zenRequest&&zen&&route==='timer')zenNative=!!document.fullscreenElement;else if(document.fullscreenElement)document.exitFullscreen()?.catch(()=>{})}).catch(()=>{})}catch{}}};
document.addEventListener('fullscreenchange',()=>{if(zenNative&&!document.fullscreenElement){closeZen();if(route==='timer')render()}});

// All legacy quick-focus launchers open the same room; keep the running session intact.
document.addEventListener('click',e=>{const launch=e.target.closest?.('[data-sw-open="timer"],[data-sw-focus]');if(!launch)return;e.preventDefault();e.stopImmediatePropagation();if(location.hash!=='#timer')window.sxSectionGo('#timer');else render()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&route==='timer'&&(zen||zenChoose)){closeZen();render()}});
document.addEventListener('click',e=>{if(route==='timer'&&zen&&e.target.closest?.('.nf-full-clock')){closeZen();render()}});document.addEventListener('keydown',e=>{if(route==='timer'&&zen&&e.target.closest?.('.nf-full-clock')&&['Enter',' '].includes(e.key)){e.preventDefault();closeZen();render()}});
let lastDesktop=focusDesktop();if(typeof addEventListener==='function')addEventListener('resize',()=>{const next=focusDesktop();if(next!==lastDesktop){lastDesktop=next;if(zen&&route==='timer')render()}});
document.addEventListener('change',e=>{if(e.target.matches('[data-sf-goal]')){goal=Math.min(720,Math.max(15,Math.round(Number(e.target.value)||120)));try{localStorage.setItem('samx-focus-goal',String(goal))}catch{}render()}});
function durationLabel(min){return min>=60?Math.floor(min/60)+'h '+min%60+'m':min+'m'}
function focusStats(){const st=todayStats();const week=[];const d=new Date(today()+'T12:00:00');for(let i=6;i>=0;i--){const x=new Date(d);x.setDate(x.getDate()-i);week.push({key:iso(x),label:x.toLocaleDateString('en',{weekday:'short'}),minutes:Number(S.stats[iso(x)]?.minutes)||0})}const max=Math.max(1,...week.map(x=>x.minutes));let streak=0;const day=new Date(d);if(!st.sessions)day.setDate(day.getDate()-1);while(Number(S.stats[iso(day)]?.sessions)>0&&streak<3650){streak++;day.setDate(day.getDate()-1)}const pct=Math.min(100,Math.round(st.minutes/goal*100));return '<aside class="sf-stats"><section class="sf-card"><h2 class="nf-heading">'+nativeIcon('timer')+' Today’s Focus</h2><div class="sf-metrics"><div><span>'+nativeIcon('timer')+'</span><b>'+durationLabel(st.minutes)+'</b><small>Focus time</small></div><div><span>'+nativeIcon('check')+'</span><b>'+st.sessions+'</b><small>Sessions</small></div><div><span>'+nativeIcon('star')+'</span><b>'+streak+'</b><small>Day streak</small></div></div></section><section class="sf-card"><div class="sf-line"><h2 class="nf-heading">'+nativeIcon('target')+' Today’s Goal</h2><b>'+durationLabel(st.minutes)+' / '+durationLabel(goal)+'</b></div><div class="sf-line"><div class="sf-progress"><i style="width:'+pct+'%"></i></div><b>'+pct+'%</b></div><details><summary>Set goal</summary><label>Minutes<input type="number" data-sf-goal min="15" max="720" value="'+goal+'"></label></details></section><section class="sf-card"><div class="sf-line"><h2 class="nf-heading">'+nativeIcon('chart')+' Last 7 Days</h2><b>'+durationLabel(week.reduce((n,x)=>n+x.minutes,0))+'</b></div><div class="sf-week">'+week.map(x=>'<div title="'+x.minutes+' min"><div class="sf-week-track"><i style="height:'+Math.round(x.minutes/max*100)+'%"></i></div><small>'+x.label+'</small></div>').join('')+'</div></section></aside>'}
/* Focus Timer uses the same header, cards and palette as Profile, Settings and Syllabus. */
function nativeIcon(k){const paths={timer:'<circle cx="12" cy="13" r="8"/><path d="M9 2h6m-3 0v3m6 1 2-2m-8 5v4l3 2"/>',bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7z" fill="currentColor" stroke="none"/>',moon:'<path d="M20 15A8.5 8.5 0 0 1 9 4a8.5 8.5 0 1 0 11 11z"/>',coffee:'<path d="M3 9h14v6a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 10h2a2 2 0 0 1 0 4h-2M7 3v3m5-3v3"/>',headphones:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="3" y="13" width="4" height="7" rx="2"/><rect x="17" y="13" width="4" height="7" rx="2"/>',leaf:'<path d="M20 4c-12-1-17 5-15 11 2 6 12 5 15-11zM4 20 15 9"/>',star:'<path d="m12 2 3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',chart:'<path d="M3 3v18h18M7 17v-4m5 4V9m5 8V5"/>',check:'<path d="m5 12 4 4 10-10"/>',reset:'<path d="M4 11a8 8 0 1 1 2 6M4 11V4m0 7h7"/>',play:'<path d="m8 4 13 8-13 8z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="4"/>',skip:'<path d="m5 5 12 7-12 7z" fill="currentColor" stroke="none"/><path d="M19 5v14"/>',full:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',snow:'<path d="M12 2v20M3 7l18 10M3 17 21 7M8 4l4 4 4-4M8 20l4-4 4 4"/>',music:'<path d="M9 18V5l11-2v13M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',settings:'<path d="M3 6h18M3 12h18M3 18h18"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>'};return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[k]||paths.snow)+'</svg>'}
function timer(){
 const musicPath=location.hash.match(/^#timer\/music(?:\/([a-z-]+))?$/);
 if(musicPath){
 const group=tracks.find(t=>t[0]===musicPath[1]);const back='<a class="btn sx-page-back" href="'+(group?'#timer/music':'#timer')+'">← '+(group?'Soundscapes':'Focus session')+'</a>';
 const choices=group?group[3].map((name,i)=>'<button type="button" class="sx-simple-music-row" data-au-track="'+i+'" data-track-group="'+group[0]+'" aria-pressed="'+(chosen===group[0]&&variant===i)+'"><span class="sx-pdf-icon">'+nativeIcon(group[1])+'</span><span class="grow"><strong>'+E(name)+'</strong><small>Continuous evolving sound</small></span><span class="sx-tile-chevron" aria-hidden="true">▶</span></button>').join(''):tracks.map(a=>'<button type="button" class="sx-simple-music-row" data-au-sound="'+a[0]+'" aria-pressed="'+(chosen===a[0])+'"><span class="sx-pdf-icon">'+nativeIcon(a[1])+'</span><span class="grow"><strong>'+E(a[2])+'</strong><small>Explore soundscapes</small></span><span class="sx-tile-chevron" aria-hidden="true">›</span></button>').join('');
 return '<section class="sx-simple-music">'+back+'<div class="sx-section-hero"><div class="grow"><h1>'+E(group?group[2]:'Focus Sounds')+'</h1><p>Gentle, continuously evolving audio · generated on your device</p></div></div><div class="sx-simple-music-controls"><button type="button" class="btn" data-au-preview>'+(playing||pending?'Pause sound':'Play sound')+'</button><button type="button" class="btn" data-au-off>Silence</button><label>Volume <input type="range" min="0" max="100" value="'+Math.round(volume*100)+'" data-au-volume aria-label="Sound volume"></label></div><div class="sx-simple-music-list">'+choices+'</div><div class="sx-simple-music-controls"><label>Rain intensity <input type="range" min="0" max="100" value="'+Math.round(intensity*100)+'" data-au-intensity></label><label><input type="checkbox" data-au-rain-mix '+(rainMix?'checked':'')+'> Layer gentle rain</label></div><p class="muted">Start quietly. '+(group?.[0]==='binaural-beats'?'Stereo headphones are needed for binaural beats; focus benefits are not established. ':'')+'No tracks or downloads required. Background playback depends on your device.</p><span data-au-sound-status role="status"></span></section>'
 }
 const T=S.timer,running=!!T.end,label=T.mode==='focus'?'Focus Time':T.mode==='short'?'Short Break':'Long Break';
 const modes=[['focus','Focus'],['short','Short Break'],['long','Long Break']];
 const ring='<div class="nf-ring"><div class="nf-ring-inner"><span>'+label+'</span><div id="clock" class="nf-clock">'+fmt(remaining())+'</div><small>'+(running?'Session running':T.left!=null?'Paused':'Ready to focus')+'</small></div></div>';
 const controls='<div class="nf-controls">'+button('resetTimer',nativeIcon('reset'),'nf-round','aria-label="Reset timer" title="Reset timer"')+button('startPause',nativeIcon(running?'pause':'play')+'<span>'+(running?'Pause':T.left!=null?'Resume':'Start')+'</span>','main nf-start','aria-label="'+(running?'Pause':T.left!=null?'Resume':'Start')+' timer"')+button('skip',nativeIcon('skip'),'nf-round','aria-label="Skip session" title="Skip session"')+'</div>';
 const modebar='<div class="nf-modebar" aria-label="Session type">'+modes.map(([k,n])=>button('nfMode',n,'small','data-v="'+k+'" aria-pressed="'+(T.mode===k)+'"')).join('')+'</div>';
 const level='<div class="focus-level"><button type="button" data-focus-mute aria-pressed="'+(chosen!=='off')+'">'+(chosen==='off'?'Sound off':'Sound on')+'</button><input aria-label="Focus volume" data-au-volume type="range" min="0" max="100" value="'+Math.round(volume*100)+'"><output>'+Math.round(volume*100)+'%</output></div>';
 const face='<div class="nf-cardhead"><h2 class="nf-heading">'+nativeIcon('timer')+' Focus session</h2>'+button('sfZen','Focus view','small nf-fullbtn','aria-label="Open distraction-free focus view"')+'</div><div class="nf-timer-main"><div class="nf-timer-art">'+ring+'</div>'+controls+'</div>'+level;
 if(zen){
 return '<section class="card nf-timer nf-full nf-minimal" data-zen-theme="'+zenTheme+'" aria-label="Focus timer"><div id="clock" class="nf-full-clock" role="button" tabindex="0" aria-label="Exit focus view">'+fmt(remaining())+'</div></section>';
 }
 
 const tiles='<div class="nf-presets"><h2 class="nf-heading">'+nativeIcon('star')+' Study modes</h2><div class="nf-preset-grid">'+[['pomodoro','timer','Pomodoro','25 + 5 min'],['deep','snow','Deep Focus','50 + 10 min'],['custom','settings','Custom','Set your time'],['music','music','Focus Sounds',selectedSoundName()]].map(([k,icon,name,detail],i)=>'<button class="btn nf-tile nf-tone-'+i+'" type="button" data-act="'+(k==='music'?'sxMusic':k==='custom'?'sxCustom':'sfPreset')+'" data-v="'+k+'" '+(k==='music'?'aria-label="Open focus music"':k==='custom'?'aria-pressed="'+(activePreset==='custom')+'"':'aria-pressed="'+(activePreset===k&&S.prefs.focus===presets[k][0]&&S.prefs.short===presets[k][1])+'"')+'><span class="nf-tile-icon">'+nativeIcon(icon)+'</span><span><b>'+name+'</b><small>'+detail+'</small></span></button>').join('')+'</div></div>';
 const tasks=S.tasks.filter(x=>!x.done&&x.pomo);
 const taskPicker=tasks.length?'<label class="nf-task-picker">Study task<select id="timer-task"><option value="">No task selected</option>'+tasks.map(x=>'<option value="'+E(x.id)+'" '+(T.task===x.id?'selected':'')+'>'+E(x.title)+'</option>').join('')+'</select></label>':'';
 const custom=location.hash==='#timer/custom'?'<section class="card nf-custom"><h2 class="nf-heading">'+nativeIcon('settings')+' Custom timer</h2><div class="two">'+[['focus','Focus minutes'],['short','Short break'],['long','Long break'],['rounds','Rounds']].map(([k,n])=>'<label>'+n+'<input type="number" data-pref="'+k+'" min="1" max="'+(k==='rounds'?10:180)+'" value="'+E(S.prefs[k])+'" inputmode="numeric"></label>').join('')+'</div>'+taskPicker+'</section>':'';
 const hero='<div class="sx-section-hero nf-hero"><div class="nf-hero-content"><img src="/assets/aurora/mascot.webp" alt="" class="nf-mascot"><div class="grow"><h1>Focus Timer</h1><p>Pomodoro · Study modes · Music</p></div></div></div>';
 if(location.hash==='#timer/custom')return hero+'<a class="btn sx-page-back" href="#timer">← Study modes</a>'+custom;const today=todayStats(); const daily='<section class="card nf-daily"><h2 class="nf-heading">'+nativeIcon('chart')+' Today</h2><div class="nf-daily-values"><span><b>'+durationLabel(today.minutes)+'</b> Focus time</span><span><b>'+today.sessions+'</b> Sessions</span></div></section>';return hero+'<div class="nf-workspace nf-approved"><div class="nf-column nf-primary"><section class="card nf-timer">'+face+'</section></div><div class="nf-column nf-secondary">'+tiles+daily+'</div></div>'+(zenChoose?'<section class="nf-theme-picker" role="dialog" aria-modal="true" aria-label="Choose focus view template"><div class="nf-theme-panel"><div class="row between"><h2>Focus view</h2>'+button('sfZenCancel','×','small','aria-label="Cancel"')+'</div><div class="nf-theme-grid">'+[['amoled','AMOLED Black'],['midnight','Winter Midnight'],['aurora','Snowy Aurora'],['dusk','Winter Sunset']].map(([k,n])=>'<button type="button" class="nf-theme-option" data-act="sfZenPick" data-v="'+k+'"><span class="nf-theme-swatch" data-zen-theme="'+k+'">'+fmt(remaining())+'</span><b>'+n+'</b></button>').join('')+'</div></div></section>':'');
}
ACTIONS.nfMode=el=>{if(!['focus','short','long'].includes(el.dataset.v))return;if(el.dataset.v===S.timer.mode)return;if((S.timer.end||S.timer.left!=null)&&!confirm('Switch session and reset the timer?'))return;setMode(el.dataset.v)};
document.addEventListener('change',e=>{if(!e.target.matches('[data-sf-mode]'))return;if((S.timer.end||S.timer.left!=null)&&!confirm('Switch session and reset the timer?')){e.target.value=S.timer.mode;return}setMode(e.target.value);save();render()});
document.addEventListener('change',e=>{if(e.target.matches('[data-pref="focus"],[data-pref="short"]')&&route==='timer'){activePreset='custom';try{localStorage.setItem('samx-focus-preset','custom')}catch{} }});
ACTIONS.auCustom=()=>{requestAnimationFrame(()=>{const d=document.querySelector('.wp-settings');if(d){d.open=true;d.scrollIntoView({block:'nearest',behavior:'auto'});d.querySelector('input')?.focus({preventScroll:true})}})};
SCREENS.planner=()=>{try{return planner()}catch(e){console.error('Aurora planner fallback',e);return planner0()}};SCREENS.timer=()=>{try{return timer()}catch(e){console.error('Aurora focus fallback',e);return timer0()}};
// Full screen is a view option, not a command to start the session.
ACTIONS.full=()=>route==='timer'?ACTIONS.sfZen():window.samxFullscreen?.toggle();
let lastRoute='';
const expanded=new Set();
document.addEventListener('toggle',e=>{const d=e.target;if(!d.matches?.('.au-editor,.au-alltasks,.au-reminders'))return;const k=['au-editor','au-alltasks','au-reminders'].find(x=>d.classList.contains(x));if(d.open)expanded.add(k);else expanded.delete(k)},true);
const before=render;render=function(){before();if(route!==lastRoute){expanded.clear();if(route!=='timer'){preview=false;closeZen();customOpen=false;}lastRoute=route;}if(route==='planner')for(const k of expanded){const d=document.querySelector('.'+k);if(d)d.open=true}updateRing();syncMusic();};
function updateRing(){if(document.hidden||route!=='timer')return;const ring=document.querySelector('.nf-ring');if(ring){const secs=Math.max(1,Number(S.prefs[S.timer.mode])*60);ring.style.setProperty('--nf-progress',Math.max(0,Math.min(360,remaining()/secs*360))+'deg');ring.dataset.running=String(!!S.timer.end)}}
setInterval(()=>{if(S.timer.end)updateRing();if(playing||pending||wantMusic())syncMusic()},500);
window.addEventListener('pagehide',()=>{unlocked=false;preview=false;shutSound()});
window.samxFocusMusic={unlock(){if(chosen!=='off')allowSound();preview=false;syncMusic()}};
if(S.profile&&['planner','timer'].includes(route))render();
})();

