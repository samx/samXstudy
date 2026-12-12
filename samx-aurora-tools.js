
/* Aurora Planner & Focus: presentation built on the existing Study state. */
(()=>{
'use strict';
const planner0=SCREENS.planner,timer0=SCREENS.timer,root=document.documentElement;
const E=esc,el=()=>document.createElement('template');
const navItems=[['⌂','Home','#home'],['▤','PYQs App','https://samx-papers.vercel.app/pyqs/#home'],['▷','Study','#home'],['▧','Papers','https://samx-papers.vercel.app/pyqs/#papers'],['▥','Notes','/notes/#notes'],['▱','Syllabus','#syllabus'],['▦','Planner','#planner'],['◷','Focus Timer','#timer'],['◉','SamX Channel','https://whatsapp.com/channel/0029VbA9omnIyPtKEhsYr62m'],['☆','Saved','/notes/#saved'],['⚙','Settings','#prefs']];
const navLink=(item,page)=>'<a href="'+item[2]+'" '+(item[2]==='#'+page?'aria-current="page"':'')+'><span aria-hidden="true">'+item[0]+'</span>'+item[1]+'</a>';
function frame(page,title,subtitle,body){
 const items=navItems.slice(0,9).map(x=>navLink(x,page)).join('');
 return '<div class="au-shell"><aside class="au-rail" aria-label="Study navigation"><strong>❄ Sam<span>X</span> Study</strong><small>Study · Prepare · Excel</small><nav>'+items+'<hr>'+navItems.slice(9).map(x=>navLink(x,page)).join('')+'</nav></aside><div class="au-main"><header class="au-top"><a class="au-brand-mobile" href="#home">❄ SamX Study</a><nav>'+[navItems[0],navItems[1],navItems[4],navItems[6],navItems[7]].map(x=>navLink(x,page)).join('')+'</nav><a class="au-top-avatar" aria-label="Profile" href="#setup"></a></header><header class="au-hero"><div class="au-avatar" aria-hidden="true"></div><div><h1>'+title+' ✧</h1><p>'+subtitle+'</p><span class="au-pill">❄ Winter · Study Season</span></div><a class="au-pill au-hero-action" href="'+(page==='timer'?'#planner':'#timer')+'">'+(page==='timer'?'← Planner':'◷ Focus Timer →')+'</a></header>'+body+(page==='planner'?'<div class="au-footer" role="img" aria-label="A little creation by SamX"></div>':'')+'</div></div>';
}
let selected=today(),month=new Date(selected+'T00:00:00'),view='month';
month.setDate(1);
function shiftMonth(n){month=new Date(month.getFullYear(),month.getMonth()+n,1)}
function dates(){
 const a=[...(window.samxWinterDates?.()||[]).map(x=>({name:x.subject,date:x.date})),...myExams().filter(x=>!x.sample).map(x=>({name:x.name,date:x.date}))];const seen=new Set();
 return a.filter(x=>x.name&&x.date&&!seen.has(x.name.toLowerCase()+'|'+x.date)&&seen.add(x.name.toLowerCase()+'|'+x.date)).sort((a,b)=>a.date.localeCompare(b.date));
}
function dateButton(d,allDates){
 const k=iso(d),t=S.tasks.filter(x=>x.due===k),ex=allDates.filter(x=>x.date===k);
 return '<button type="button" class="au-day '+(d.getMonth()!==month.getMonth()?'outside':'')+'" data-act="auDay" data-v="'+k+'" aria-pressed="'+(selected===k)+'" aria-label="'+E(nice(k)+', '+t.length+' tasks, '+ex.length+' exams')+'"><b>'+d.getDate()+'</b><span class="au-dots">'+(t.length?'<i class="taskdot"></i>':'')+(ex.length?'<i class="examdot"></i>':'')+'</span></button>';
}
function calendar(allDates){
 const first=new Date(month),start=new Date(first);start.setDate(1-first.getDay());
 let ds=Array.from({length:42},(_,i)=>{let d=new Date(start);d.setDate(start.getDate()+i);return d});
 if(view==='week'){let d=new Date(selected+'T00:00:00');d.setDate(d.getDate()-d.getDay());ds=Array.from({length:7},(_,i)=>{let x=new Date(d);x.setDate(d.getDate()+i);return x});}
 const title=month.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
 return '<section class="au-card au-calendar"><div class="au-cardhead"><h2>▦ '+E(view==='week'?'Week of '+nice(iso(ds[0])):title)+'</h2><div class="au-controls"><button type="button" data-act="auMove" data-v="-1" aria-label="Previous '+view+'">‹</button><button type="button" data-act="auToday">Today</button><button type="button" data-act="auMove" data-v="1" aria-label="Next '+view+'">›</button></div></div><div class="au-segments"><button type="button" data-act="auView" data-v="week" aria-pressed="'+(view==='week')+'">Week</button><button type="button" data-act="auView" data-v="month" aria-pressed="'+(view==='month')+'">Month</button></div><div class="au-cal-grid">'+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>'<span class="au-weekday">'+d+'</span>').join('')+ds.map(d=>dateButton(d,allDates)).join('')+'</div><div class="au-legend"><span><i class="taskdot"></i> Tasks</span><span><i class="examdot"></i> Exams</span></div></section>';
}
ACTIONS.auDay=b=>{selected=b.dataset.v;month=new Date(selected+'T00:00:00');month.setDate(1)};
ACTIONS.auToday=()=>{selected=today();month=new Date(selected+'T00:00:00');month.setDate(1)};
ACTIONS.auView=b=>{view=b.dataset.v==='week'?'week':'month'};
ACTIONS.auMove=b=>{const n=Number(b.dataset.v);if(view==='week'){const d=new Date(selected+'T00:00:00');d.setDate(d.getDate()+7*n);selected=iso(d);month=new Date(d.getFullYear(),d.getMonth(),1)}else shiftMonth(n)};
ACTIONS.auAdd=()=>{editId=null;requestAnimationFrame(()=>{const f=document.querySelector('.au-editor');if(f)f.open=true;const input=document.getElementById('t-title');input?.scrollIntoView({block:'center',behavior:'auto'});input?.focus({preventScroll:true})})};
function examRows(xs){return xs.map((x,i)=>'<div class="au-exam"><span class="au-examicon tint-'+i%4+'">▤</span><div><b>'+E(x.name)+'</b><small>'+E(nice(x.date))+'</small></div><span class="au-pill tint-'+i%4+'">'+(daysTo(x.date)===0?'Today':daysTo(x.date)+'d left')+'</span></div>').join('')}
function planner(){
 if(full)return timer0();
 const t=el();t.innerHTML=planner0();const task=t.content.querySelector('.wp-task'),list=t.content.querySelector('.wp-list'),exams=t.content.querySelector('.wp-exams');
 if(!task||!list||!exams)return planner0();
 const due=task.querySelector('#t-due');if(due&&!editId)due.value=selected;
 // HTML serialization does not preserve a changed input.value unless the attribute is set.
 if(due&&!editId)due.setAttribute('value',selected);
 const all=dates(),future=all.filter(x=>x.date>=today()),dayTasks=S.tasks.filter(x=>x.due===selected),dayExams=all.filter(x=>x.date===selected),done=dayTasks.filter(x=>x.done).length,pct=dayTasks.length?Math.round(done*100/dayTasks.length):0;
 const ym=month.getFullYear()+'-'+String(month.getMonth()+1).padStart(2,'0'),mt=S.tasks.filter(x=>x.due.startsWith(ym)),md=mt.filter(x=>x.done).length,mp=mt.length?Math.round(md*100/mt.length):0;
 const stats=todayStats();
 const content='<div class="au-planner"><div class="au-planner-toolbar"><div><h2>Your study plan</h2><small>Choose a date to view tasks and exams</small></div><button class="au-primary" type="button" data-act="auAdd">＋ Add Task</button></div><div class="au-plan-grid">'+calendar(all)+'<div class="au-plan-right"><section class="au-card"><div class="au-cardhead"><h2>☷ '+E(nice(selected))+'</h2><button type="button" data-act="auAdd">＋ Add task</button></div><div data-sx-limit="tasks">'+(dayTasks.length?dayTasks.map(x=>taskRow(x,true)).join(''):'<p class="au-empty">No tasks scheduled for this day.</p>')+'</div>'+(dayExams.length?'<h3>Exams on this date</h3>'+dayExams.map(x=>'<p class="au-exam">'+E(x.name)+'</p>').join(''):'')+'<div class="au-progress"><span>'+done+' / '+dayTasks.length+' tasks complete</span><b>'+pct+'%</b><div class="au-track"><i style="width:'+pct+'%"></i></div></div></section><section class="au-card"><div class="au-cardhead"><h2>▦ Upcoming exams</h2><a class="au-pill" href="#datesheet">View all →</a></div>'+ (future.length?examRows(future.slice(0,4)):'<p class="au-empty">No upcoming exams.</p>')+'</section></div></div><div class="au-plan-bottom"><section class="au-card"><h2>◉ This month progress</h2><div class="au-progress"><span>'+md+' / '+mt.length+' tasks complete</span><b>'+mp+'%</b><div class="au-track"><i style="width:'+mp+'%"></i></div></div></section><section class="au-card au-focus-shortcut"><div><h2>◷ Focus Timer</h2><p>'+stats.minutes+' focus minutes today</p><a class="au-primary" href="#timer">Open Focus →</a></div><span class="au-mini-mascot"></span></section></div><details class="au-card au-editor" '+(editId?'open':'')+'><summary>'+ (editId?'Edit task':'Add a task')+'</summary>'+task.outerHTML+'</details><details class="au-card au-alltasks"><summary>All tasks · '+S.tasks.length+'</summary>'+list.outerHTML+'</details><details class="au-card au-reminders"><summary>Datesheet & exam reminders</summary>'+exams.outerHTML+'</details></div>';
 return frame('planner','Study Planner','Plan · Organize · Track · Stay ahead',content);
}
let ambient=null,ambientKind='',ambientVolume=.35;
try{ambientVolume=Math.max(0,Math.min(1,Number(localStorage.getItem('samx-aurora-volume')??.35)||0))}catch{}
function stopAmbient(){if(ambient){try{ambient.source.stop();ambient.ctx.close()}catch{}ambient=null}ambientKind=''}
function ambientUI(){
 return '<section class="au-glass au-sounds"><h2>♫ Ambient Sounds</h2><p>Optional background sound</p><div class="au-sound-grid">'+[['rain','☂','Rain'],['forest','♧','Forest'],['night','☾','Night'],['fire','♨','Fireplace']].map(a=>'<button type="button" data-au-sound="'+a[0]+'" aria-pressed="'+(ambientKind===a[0])+'"><span>'+a[1]+'</span>'+a[2]+'</button>').join('')+'</div><label>Volume <input type="range" min="0" max="100" value="'+Math.round(ambientVolume*100)+'" data-au-volume aria-label="Ambient sound volume"></label><small data-au-sound-status role="status">'+(ambientKind?'Playing '+ambientKind:'Choose a sound to play')+'</small></section>';
}
function updateAmbientUI(){document.querySelectorAll('[data-au-sound]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.auSound===ambientKind)));const s=document.querySelector('[data-au-sound-status]');if(s)s.textContent=ambientKind?'Playing '+ambientKind:'Choose a sound to play'}
function startAmbient(kind){
 if(ambientKind===kind){stopAmbient();updateAmbientUI();return}
 stopAmbient();
 try{
 const music=document.querySelector('.xm-ctl [data-xm="music"][aria-pressed="true"]');if(music)music.click();
 const C=window.AudioContext||window.webkitAudioContext;if(!C)throw Error('Audio unavailable');
 const ctx=new C(),len=ctx.sampleRate*4,buf=ctx.createBuffer(1,len,ctx.sampleRate),data=buf.getChannelData(0);let last=0;
 for(let i=0;i<len;i++){const r=Math.random()*2-1;last=(last+.045*r)/1.045;data[i]=kind==='rain'?r*.28+last*1.1:kind==='fire'?last*1.5+(Math.random()<.001?r*.65:0):last*(kind==='night'?1.3:2.1);}
 const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=buf;source.loop=true;filter.type='lowpass';filter.frequency.value={rain:2600,forest:1050,night:380,fire:1300}[kind];gain.gain.value=ambientVolume*.45;source.connect(filter);filter.connect(gain);gain.connect(ctx.destination);ambient={ctx,source,gain};ambientKind=kind;source.start();ctx.resume().catch(()=>{stopAmbient();updateAmbientUI()});
 }catch(e){stopAmbient();const s=document.querySelector('[data-au-sound-status]');if(s)s.textContent='Audio unavailable on this device.';return}
 updateAmbientUI();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-au-sound]');if(b)startAmbient(b.dataset.auSound);else if(e.target.closest('[data-xm="music"]')&&ambientKind){stopAmbient();updateAmbientUI()}},true);
document.addEventListener('input',e=>{if(!e.target.matches('[data-au-volume]'))return;ambientVolume=Number(e.target.value)/100;if(ambient)ambient.gain.gain.value=ambientVolume*.45;try{localStorage.setItem('samx-aurora-volume',String(ambientVolume))}catch{}});
function timer(){
 const t=el();t.innerHTML=timer0();
 const section=t.content.querySelector('.timer');if(!section)return timer0();
 const clock=section.querySelector('#clock');if(!clock)return timer0();
 const ring=document.createElement('div');ring.className='au-ring';ring.innerHTML='<div class="au-ring-inner"><span class="au-mode-label">'+(S.timer.mode==='focus'?'Focus Time':S.timer.mode==='short'?'Short Break':'Long Break')+'</span></div>';
 clock.replaceWith(ring);ring.firstElementChild.append(clock);ring.firstElementChild.insertAdjacentHTML('beforeend','<span class="au-round">Pomodoro '+((S.timer.count||0)%Math.max(1,S.prefs.rounds)+1)+' of '+S.prefs.rounds+'</span>');
 section.querySelectorAll('.cat').forEach(n=>n.remove());
 section.classList.add('au-timer-card');
 if(full){section.classList.add('au-full');section.insertAdjacentHTML('beforeend','<div class="au-full-scene" aria-hidden="true"></div>');return section.outerHTML;}
 const settings=t.content.querySelector('.wp-settings');const st=todayStats(),goals=S.tasks.filter(x=>!x.done&&x.pomo).slice(0,4);
 const scene=document.createElement('div');scene.className='au-timer-scene';scene.setAttribute('aria-hidden','true');ring.after(scene);
 const modes=section.querySelector('.wp-tabs');if(modes){const labels={focus:'Pomodoro',short:'Short Break',long:'Long Break'};modes.querySelectorAll('[data-act=mode]').forEach(b=>b.textContent=labels[b.dataset.v]||b.textContent);modes.insertAdjacentHTML('beforeend','<button type="button" class="btn small" data-act="auCustom">Custom</button>')}
 const content='<div class="au-focus-page"><div class="au-focus-grid"><div class="au-focus-center">'+section.outerHTML+(settings?settings.outerHTML:'')+'</div><aside class="au-focus-side"><section class="au-glass"><h2>◷ Today’s Focus</h2><div class="au-focus-stats"><div><b>'+st.sessions+' / '+S.prefs.rounds+'</b><small>Sessions</small></div><div><b>'+st.minutes+' min</b><small>Total focus</small></div></div></section><section class="au-card au-goals"><h2>☷ Focus Goals</h2>'+(goals.length?goals.map(x=>'<label class="au-goal"><input type="checkbox" data-act="toggleTask" data-id="'+E(x.id)+'"><span>'+E(x.title)+'</span><small>'+(x.pomoDone||0)+' / '+x.pomo+'</small></label>').join(''):'<p class="au-empty">No pending focus tasks.</p>')+'<a class="au-pill" href="#planner">＋ Add goal in Planner</a></section>'+ambientUI()+'</aside></div></div>';
 return frame('timer','Focus Timer','Stay focused · Study at your own pace',content);
}
ACTIONS.auCustom=()=>{requestAnimationFrame(()=>{const d=document.querySelector('.wp-settings');if(d){d.open=true;d.scrollIntoView({block:'nearest',behavior:'auto'});d.querySelector('input')?.focus({preventScroll:true})}})};
SCREENS.planner=planner;SCREENS.timer=timer;
// Full screen is a view option, not a command to start the session.
ACTIONS.full=()=>setFull(!full);
let lastRoute='';
const expanded=new Set();
document.addEventListener('toggle',e=>{const d=e.target;if(!d.matches?.('.au-editor,.au-alltasks,.au-reminders'))return;const k=['au-editor','au-alltasks','au-reminders'].find(x=>d.classList.contains(x));if(d.open)expanded.add(k);else expanded.delete(k)},true);
const before=render;render=function(){before();if(route!==lastRoute){if(route!=='timer')stopAmbient();lastRoute=route;}if(route==='planner')for(const k of expanded){const d=document.querySelector('.'+k);if(d)d.open=true}updateRing();};
function updateRing(){if(route!=='timer'&&!(full&&route==='planner'))return;const ring=document.querySelector('.au-ring');if(ring){const secs=Math.max(1,Number(S.prefs[S.timer.mode])*60);ring.style.setProperty('--au-angle',Math.max(0,Math.min(360,remaining()/secs*360))+'deg');ring.dataset.running=String(!!S.timer.end)}}
setInterval(updateRing,500);
window.addEventListener('pagehide',stopAmbient);
if(S.profile&&['planner','timer'].includes(route))render();
})();
