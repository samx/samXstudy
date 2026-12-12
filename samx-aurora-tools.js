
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
 if(view==='day'){ds=[new Date(selected+'T00:00:00')];}else if(view==='week'){let d=new Date(selected+'T00:00:00');d.setDate(d.getDate()-d.getDay());ds=Array.from({length:7},(_,i)=>{let x=new Date(d);x.setDate(d.getDate()+i);return x});}
 const title=month.toLocaleDateString('en-IN',{month:'long',year:'numeric'});
 return '<section class="au-card au-calendar"><div class="au-cardhead"><h2>▦ '+E(view==='day'?nice(selected):view==='week'?'Week of '+nice(iso(ds[0])):title)+'</h2><div class="au-controls"><button type="button" data-act="auMove" data-v="-1" aria-label="Previous '+view+'">‹</button><button type="button" data-act="auToday">Today</button><button type="button" data-act="auMove" data-v="1" aria-label="Next '+view+'">›</button></div></div><div class="au-segments"><button type="button" data-act="auView" data-v="day" aria-pressed="'+(view==='day')+'">Day</button><button type="button" data-act="auView" data-v="week" aria-pressed="'+(view==='week')+'">Week</button><button type="button" data-act="auView" data-v="month" aria-pressed="'+(view==='month')+'">Month</button></div><div class="au-cal-grid '+(view==='day'?'au-single-day':'')+'">'+(view==='day'?[]:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']).map(d=>'<span class="au-weekday">'+d+'</span>').join('')+ds.map(d=>dateButton(d,allDates)).join('')+'</div><div class="au-legend"><span><i class="taskdot"></i> Tasks</span><span><i class="examdot"></i> Exams</span></div></section>';
}
ACTIONS.auDay=b=>{selected=b.dataset.v;month=new Date(selected+'T00:00:00');month.setDate(1)};
ACTIONS.auToday=()=>{selected=today();month=new Date(selected+'T00:00:00');month.setDate(1)};
ACTIONS.auView=b=>{view=['day','week','month'].includes(b.dataset.v)?b.dataset.v:'month'};
ACTIONS.auMove=b=>{const n=Number(b.dataset.v);if(view==='week'||view==='day'){const d=new Date(selected+'T00:00:00');d.setDate(d.getDate()+(view==='day'?1:7)*n);selected=iso(d);month=new Date(d.getFullYear(),d.getMonth(),1)}else shiftMonth(n)};
ACTIONS.auAdd=()=>{editId=null;requestAnimationFrame(()=>{const f=document.querySelector('.au-editor');if(f)f.open=true;const input=document.getElementById('t-title');input?.scrollIntoView({block:'center',behavior:'auto'});input?.focus({preventScroll:true})})};
function examRows(xs){return xs.map((x,i)=>'<div class="au-exam"><span class="au-examicon tint-'+i%4+'">▤</span><div><b>'+E(x.name)+'</b><small>'+E(nice(x.date))+'</small></div><span class="au-pill tint-'+i%4+'">'+(daysTo(x.date)===0?'Today':daysTo(x.date)+'d left')+'</span></div>').join('')}

function planner(){
 const edited=S.tasks.find(x=>x.id===editId);
 const task={outerHTML:'<form class="wp-card wp-task" data-form="task"><label>Task<input id="t-title" name="title" required maxlength="100" value="'+E(edited?.title||'')+'" placeholder="What will you study?"></label><div class="wp-fields"><label>Subject<select name="subject"><option value="">General</option>'+subjects().map(s=>'<option '+(edited?.subject===s.name?'selected':'')+'>'+E(s.name)+'</option>').join('')+'</select></label><label>Date<input id="t-due" name="due" type="date" required value="'+E(edited?.due||selected)+'"></label><label>Sessions<input name="pomo" type="number" min="0" max="20" value="'+(edited?.pomo??1)+'"></label></div><div class="wp-submit"><button class="btn main">'+(edited?'Save changes':'＋ Add task')+'</button>'+(edited?'<button type="button" class="btn" data-act="cancelEdit">Cancel</button>':'')+'</div></form>'};
 const list={outerHTML:'<section class="wp-card wp-list"><div class="wp-tabs">'+[['open','Pending'],['done','Done'],['all','All']].map(x=>'<button type="button" class="btn small" data-act="filter" data-v="'+x[0]+'" aria-pressed="'+(filter===x[0])+'">'+x[1]+'</button>').join('')+'</div><div data-sx-limit="tasks">'+(S.tasks.filter(t=>filter==='all'||(filter==='done'?t.done:!t.done)).sort((a,b)=>String(a.due).localeCompare(String(b.due))).map(t=>taskRow(t,true)).join('')||'<p class="au-empty">No tasks here.</p>')+'</div></section>'};
 const exams={outerHTML:'<section class="wp-card wp-exams"><a class="btn wp-outline" href="#datesheet">View full datesheet →</a><div data-sx-limit="dates">'+myExams().filter(x=>!x.sample).map(x=>'<div class="item"><span class="grow">'+E(x.name)+' · '+E(nice(x.date))+'</span><button type="button" class="btn small" data-act="delExam" data-id="'+E(x.id)+'">×</button></div>').join('')+'</div><form class="stack" data-form="exam"><div class="two"><label>Exam<input id="e-name" name="name" required maxlength="60"></label><label>Date<input id="e-date" type="date" name="date" required></label></div><button class="btn wp-outline">＋ Add exam</button></form></section>'};
 const all=dates(),future=all.filter(x=>x.date>=today()),dayTasks=S.tasks.filter(x=>x.due===selected),dayExams=all.filter(x=>x.date===selected),done=dayTasks.filter(x=>x.done).length,pct=dayTasks.length?Math.round(done*100/dayTasks.length):0;
 const ym=month.getFullYear()+'-'+String(month.getMonth()+1).padStart(2,'0'),mt=S.tasks.filter(x=>x.due.startsWith(ym)),md=mt.filter(x=>x.done).length,mp=mt.length?Math.round(md*100/mt.length):0;
 const stats=todayStats();
 const content='<div class="au-planner"><div class="au-planner-toolbar"><div><h2>Your study plan</h2><small>Choose a date to view tasks and exams</small></div><button class="au-primary" type="button" data-act="auAdd">＋ Add Task</button></div><div class="au-plan-grid">'+calendar(all)+'<div class="au-plan-right"><section class="au-card"><div class="au-cardhead"><h2>☷ '+E(nice(selected))+'</h2><button type="button" data-act="auAdd">＋ Add task</button></div><div data-sx-limit="tasks">'+(dayTasks.length?dayTasks.map(x=>taskRow(x,true)).join(''):'<p class="au-empty">No tasks scheduled for this day.</p>')+'</div>'+(dayExams.length?'<h3>Exams on this date</h3>'+dayExams.map(x=>'<p class="au-exam">'+E(x.name)+'</p>').join(''):'')+'<div class="au-progress"><span>'+done+' / '+dayTasks.length+' tasks complete</span><b>'+pct+'%</b><div class="au-track"><i style="width:'+pct+'%"></i></div></div></section><section class="au-card"><div class="au-cardhead"><h2>▦ Upcoming exams</h2><a class="au-pill" href="#datesheet">View all →</a></div>'+ (future.length?examRows(future.slice(0,4)):'<p class="au-empty">No upcoming exams.</p>')+'</section></div></div><div class="au-plan-bottom"><section class="au-card"><h2>◉ This month progress</h2><div class="au-progress"><span>'+md+' / '+mt.length+' tasks complete</span><b>'+mp+'%</b><div class="au-track"><i style="width:'+mp+'%"></i></div></div></section><section class="au-card au-focus-shortcut"><div><h2>◷ Focus Timer</h2><p>'+stats.minutes+' focus minutes today</p><a class="au-primary" href="#timer">Open Focus →</a></div><span class="au-mini-mascot"></span></section></div><details class="au-card au-editor" '+(editId?'open':'')+'><summary>'+ (editId?'Edit task':'Add a task')+'</summary>'+task.outerHTML+'</details><details class="au-card au-alltasks"><summary>All tasks · '+S.tasks.length+'</summary>'+list.outerHTML+'</details><details class="au-card au-reminders"><summary>Datesheet & exam reminders</summary>'+exams.outerHTML+'</details></div>';
 return frame('planner','Study Planner','Plan · Organize · Track · Stay ahead',content);
}

const tracks=[['piano','🎹','Snow Piano'],['pads','✧','Aurora Ambient'],['lofi','♫','Cozy Lo-fi'],['drone','☾','Deep Calm'],['rain','☂','Rain · Night Forest']];
let chosen='off',volume=.28,engine=null,unlocked=false,preview=false;
try{chosen=localStorage.getItem('samx-focus-track-v2')||'off';volume=Math.min(1,Math.max(0,Number(localStorage.getItem('samx-focus-volume-v2')??.28)))}catch{}
if(!tracks.some(x=>x[0]===chosen))chosen='off';if(!Number.isFinite(volume))volume=.28;
function shutSound(){if(!engine)return;const o=engine;engine=null;clearInterval(o.interval);try{o.ctx.close().catch(()=>{})}catch{}}
function soundUI(){return '<section class="au-glass au-sounds"><h2>♫ Focus Sound Studio</h2><p>Original instrumental soundscapes · Continuous</p><div class="au-sound-grid">'+tracks.map(a=>'<button type="button" data-au-sound="'+a[0]+'" aria-pressed="'+(chosen===a[0])+'"><span aria-hidden="true">'+a[1]+'</span>'+a[2]+'</button>').join('')+'</div><div class="au-music-actions"><button type="button" data-au-preview>'+(preview?'Stop preview':'Preview music')+'</button><button type="button" data-au-off>Silence</button></div><label>Volume <input type="range" min="0" max="100" value="'+Math.round(volume*100)+'" data-au-volume aria-label="Music volume"></label><small data-au-sound-status role="status">'+(chosen==='off'?'Music off':(engine?'Playing ':'Selected ')+tracks.find(x=>x[0]===chosen)[2])+'</small></section>'}
function musicStatus(){document.querySelectorAll('[data-au-sound]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.auSound===chosen)));const s=document.querySelector('[data-au-sound-status]');if(s){const v=chosen==='off'?'Music off':(engine?'Playing ':'Selected ')+tracks.find(x=>x[0]===chosen)[2];if(s.textContent!==v)s.textContent=v}const p=document.querySelector('[data-au-preview]');if(p)p.textContent=preview?'Stop preview':'Preview music'}
function beginSound(){
 if(engine||chosen==='off'||!unlocked)return;
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
 try{const ctx=new C(),master=ctx.createGain(),low=ctx.createBiquadFilter(),delay=ctx.createDelay(1),wet=ctx.createGain();
 low.type='lowpass';low.frequency.value=chosen==='lofi'?1800:chosen==='drone'?650:2400;master.gain.value=volume*.44;master.connect(low);low.connect(ctx.destination);delay.delayTime.value=.32;wet.gain.value=.12;low.connect(delay);delay.connect(wet);wet.connect(ctx.destination);
 const kind=chosen,chords=[[48,55,60,64],[45,52,57,64],[41,48,53,60],[43,50,55,62],[50,57,62,65],[47,54,59,62],[40,52,55,59],[48,55,62,67]],mel=[72,76,79,74,76,72,69,67,72,74,76,79,81,79,76,74,67,71,74,76,79,74,72,69,65,69,72,76,74,72,69,67];
 const progressions=[[0,1,2,3],[0,4,2,3],[1,2,0,3],[6,2,4,3],[0,7,1,2],[4,1,2,3],[0,2,5,3],[1,4,0,7],[2,0,4,3],[6,1,2,3],[0,7,2,4],[1,2,3,0]];
 let pos=0,next=ctx.currentTime+.08;let seed=12739;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function noiseBuffer(seconds){const b=ctx.createBuffer(1,Math.floor(ctx.sampleRate*seconds),ctx.sampleRate),d=b.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){v=.93*v+.07*(rnd()*2-1);d[i]=v*.8+(rnd()*2-1)*.2}const n=Math.min(1024,Math.floor(d.length/4));for(let i=0;i<n;i++){const t=i/n;d[d.length-n+i]=d[d.length-n+i]*(1-t)+d[i]*t}return b}
 let rainBuffer;
 function noise(at,dur,amp,freq){const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();src.buffer=rainBuffer||(rainBuffer=noiseBuffer(8));src.loop=true;filter.type='lowpass';filter.frequency.value=freq;gain.gain.setValueAtTime(.0001,at);gain.gain.linearRampToValueAtTime(amp,at+Math.min(.8,dur*.25));gain.gain.exponentialRampToValueAtTime(.0001,at+dur);src.connect(filter);filter.connect(gain);gain.connect(master);src.start(at);src.stop(at+dur+.03)}
 function wildlife(at,freq,dur,amp){const osc=ctx.createOscillator(),g=ctx.createGain();osc.type='sine';osc.frequency.setValueAtTime(freq,at);osc.frequency.linearRampToValueAtTime(freq*.86,at+dur);g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(amp,at+.025);g.gain.exponentialRampToValueAtTime(.0001,at+dur);osc.connect(g);g.connect(master);osc.start(at);osc.stop(at+dur+.03)}
 if(kind==='rain'){const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),g=ctx.createGain();rainBuffer=noiseBuffer(12);src.buffer=rainBuffer;src.loop=true;filter.type='lowpass';filter.frequency.value=1800;g.gain.value=.40;src.connect(filter);filter.connect(g);g.connect(master);src.start();low.frequency.value=3900;}

 function tone(note,at,dur,amp,type,attack){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=440*Math.pow(2,(note-69)/12);g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(amp,at+attack);g.gain.exponentialRampToValueAtTime(.0001,at+dur);o.connect(g);g.connect(master);o.start(at);o.stop(at+dur+.05)}
 function phrase(at){const section=Math.floor(pos/8)%progressions.length,bar=pos%8,ch=chords[progressions[section][bar%4]],phraseIndex=(section*7+bar*3)%mel.length;if(kind==='rain'){if(pos%7===3)noise(at+1,4.8,.19,105);if(pos%3===1)for(let i=0;i<3;i++)wildlife(at+.7+i*.28,1800+80*rnd(),.12,.014);if(pos%5===2)for(let i=0;i<2;i++)wildlife(at+2+i*.44,125+20*rnd(),.28,.024);pos++;return}if(kind==='piano'){ch.forEach((n,i)=>tone(n+12,at+i*.35,3.6,.065,'sine',.025));for(let i=0;i<3;i++)tone(mel[(phraseIndex+i*2)%mel.length],at+1.1+i*1.7,3.2,.075,'triangle',.018)}
 else if(kind==='pads'||kind==='drone'){ch.forEach(n=>{tone(kind==='drone'?n-12:n,at,9,.045,'sine',2.4);if(kind==='pads')tone(n+12,at+.3,8.7,.026,'triangle',2.8)})}
 else{ch.forEach((n,i)=>tone(n,at+i*.12,3.8,.045,'triangle',.06));for(let i=0;i<4;i++){tone(ch[0]-12,at+i*1.7,.75,.075,'sine',.02);if(i%2===0)tone(mel[(phraseIndex+i)%mel.length]-12,at+i*1.7+.6,1.7,.06,'sine',.03)}}pos=(pos+1)%96}
 const span=kind==='rain'?6:kind==='pads'||kind==='drone'?6.2:5.6;
 function schedule(){if(ctx.state==='closed')return;if(next<ctx.currentTime-.2)next=ctx.currentTime+.04;while(next<ctx.currentTime+1.5){phrase(next);next+=span}}
 const current={ctx,master,interval:setInterval(schedule,400)};engine=current;schedule();ctx.resume().catch(()=>{if(engine===current){shutSound();unlocked=false;musicStatus()}});
 }catch{shutSound();unlocked=false}
}
function syncMusic(){const want=chosen!=='off'&&(preview||!!S.timer.end&&S.timer.mode==='focus');if(want)beginSound();else shutSound();musicStatus()}
function choose(k){if(k!=='off'&&!tracks.some(x=>x[0]===k))return;shutSound();chosen=k;unlocked=true;preview=false;try{localStorage.setItem('samx-focus-track-v2',k)}catch{}syncMusic()}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-au-sound],[data-au-off],[data-au-preview],[data-act="startPause"]');if(!b)return;if(b.dataset.auSound){choose(b.dataset.auSound);return}if(b.hasAttribute('data-au-off')){choose('off');return}if(b.hasAttribute('data-au-preview')){if(chosen==='off')choose('piano');unlocked=true;preview=!preview;syncMusic();return}unlocked=true;preview=false;queueMicrotask(syncMusic)},true);
document.addEventListener('input',ev=>{if(!ev.target.matches('[data-au-volume]'))return;volume=Number(ev.target.value)/100;if(engine)engine.master.gain.setTargetAtTime(volume*.44,engine.ctx.currentTime,.08);try{localStorage.setItem('samx-focus-volume-v2',String(volume))}catch{}});
function button(act,label,cls='',attrs=''){return '<button type="button" class="btn '+cls+'" data-act="'+act+'" '+attrs+'>'+label+'</button>'}

const wallChoices=[['girl','Lo-fi Girl'],['boy','Study Boy'],['cabin','SamX Winter Cabin'],['black','AMOLED Black']];
let wall='girl',wallOpen=false,customOpen=false;
try{wall=localStorage.getItem('samx-focus-wall-v1')||'girl'}catch{}
if(!wallChoices.some(x=>x[0]===wall))wall='girl';
function scene(k=wall){const flakes=k==='black'?'': '<div class="sx-ambient">'+Array.from({length:20},(_,i)=>'<i style="--x:'+((i*37.7)%100)+'%;--s:'+(2+i%3)+'px;--t:'+(8+i%7)+'s;--d:'+(-i*.83)+'s"></i>').join('')+'</div>';return '<div class="sx-scene" data-wall="'+k+'" aria-hidden="true">'+flakes+'</div>'}
function tile(act,icon,label,detail,attrs='',color='#c7b4ff'){return '<button type="button" data-act="'+act+'" '+attrs+' style="--tile:'+color+'"><span class="sx-tile-icon" aria-hidden="true">'+icon+'</span><b>'+label+'</b><small>'+detail+'</small></button>'}
ACTIONS.sxWallToggle=()=>{wallOpen=!wallOpen};
ACTIONS.sxWall=b=>{const k=b.dataset.v;if(!wallChoices.some(x=>x[0]===k))return;wall=k;try{localStorage.setItem('samx-focus-wall-v1',k)}catch{}};
ACTIONS.sxCustom=()=>{customOpen=!customOpen};
function timer(){
 const T=S.timer,label=T.mode==='focus'?'Focus':T.mode==='short'?'Short Break':'Long Break';
 if(full)return '<section class="sx-zen timer full" aria-label="Fullscreen focus timer. Double tap or press Escape to return.">'+scene()+'<div id="clock" class="sx-zen-number">'+fmt(remaining())+'</div></section>';
 const ring='<div class="au-ring"><div class="au-ring-inner"><span class="sx-mode">❄</span><div id="clock" class="clock">'+fmt(remaining())+'</div><span class="sx-mode">'+label+'</span></div></div>';
 const controls='<div class="sx-focus-controls">'+button('resetTimer','↺ Reset','','aria-label="Reset timer"')+button('startPause',T.end?'Ⅱ':'▶','main','aria-label="'+(T.end?'Pause':T.left!==null&&T.left!==undefined?'Resume':'Start')+' timer"')+button('skip','» Skip','','aria-label="Skip session"')+button('full','⛶ Zen Mode','','title="Fullscreen; Escape or double tap to return"')+'</div>';
 const tileRow='<div class="sx-focus-tiles">'+tile('mode','◷','Focus',S.prefs.focus+' min','data-v="focus" aria-pressed="'+(T.mode==='focus')+'"','#c1a6ff')+tile('mode','☕','Short Break',S.prefs.short+' min','data-v="short" aria-pressed="'+(T.mode==='short')+'"','#9be3d9')+tile('mode','❄','Long Break',S.prefs.long+' min','data-v="long" aria-pressed="'+(T.mode==='long')+'"','#a4caff')+tile('sxCustom','☷','Custom','Set time','aria-expanded="'+customOpen+'"','#ffca93')+tile('sxWallToggle','▧','Wallpaper','Choose','aria-expanded="'+wallOpen+'"','#f1b3e5')+'</div>';
 const walls=wallOpen?'<section class="sx-focus-options"><h2>Choose Focus Wallpaper</h2><div class="sx-wall-grid">'+wallChoices.map(x=>'<button type="button" data-act="sxWall" data-v="'+x[0]+'" aria-pressed="'+(wall===x[0])+'">'+scene(x[0])+'<span>'+x[1]+'</span></button>').join('')+'</div></section>':'';
 const settings=customOpen?'<section class="sx-focus-options wp-settings"><h2>Custom timer</h2><div class="two">'+[['focus','Focus'],['short','Short break'],['long','Long break'],['rounds','Rounds']].map(x=>'<label>'+x[1]+'<input type="number" min="1" max="'+(x[0]==='rounds'?10:180)+'" data-pref="'+x[0]+'" value="'+E(S.prefs[x[0]])+'" inputmode="numeric"></label>').join('')+'</div></section>':'';
 const tasks=S.tasks.filter(x=>!x.done&&x.pomo);
 const task=tasks.length?'<section class="sx-focus-options"><label>Study task<select id="timer-task"><option value="">No task selected</option>'+tasks.map(x=>'<option value="'+E(x.id)+'" '+(T.task===x.id?'selected':'')+'>'+E(x.title)+'</option>').join('')+'</select></label></section>':'';
 const content='<div class="sx-focus-studio"><section class="sx-focus-stage">'+scene()+'<div class="sx-focus-main"><span class="sx-focus-kicker">❄ Focus Timer 2.0</span><h2 class="sx-focus-heading">Deep Focus Studio</h2><p class="sx-focus-sub">Study · Focus · Create · Grow</p>'+ring+controls+'</div><div class="sx-focus-sound">'+soundUI()+'</div></section>'+tileRow+walls+settings+task+'</div>';
 return frame('timer','Focus Timer','Study at your own pace',content);
}
let lastZenTap=0;
document.addEventListener('pointerup',e=>{if(!full||!e.target.closest('.sx-zen'))return;const n=Date.now();if(n-lastZenTap<340){lastZenTap=0;setFull(false)}else lastZenTap=n});
ACTIONS.auCustom=()=>{requestAnimationFrame(()=>{const d=document.querySelector('.wp-settings');if(d){d.open=true;d.scrollIntoView({block:'nearest',behavior:'auto'});d.querySelector('input')?.focus({preventScroll:true})}})};
SCREENS.planner=()=>{try{return planner()}catch(e){console.error('Aurora planner fallback',e);return planner0()}};SCREENS.timer=()=>{try{return timer()}catch(e){console.error('Aurora focus fallback',e);return timer0()}};
// Full screen is a view option, not a command to start the session.
ACTIONS.full=()=>setFull(!full);
let lastRoute='';
const expanded=new Set();
document.addEventListener('toggle',e=>{const d=e.target;if(!d.matches?.('.au-editor,.au-alltasks,.au-reminders'))return;const k=['au-editor','au-alltasks','au-reminders'].find(x=>d.classList.contains(x));if(d.open)expanded.add(k);else expanded.delete(k)},true);
const before=render;render=function(){before();if(route!==lastRoute){if(route!=='timer')preview=false;lastRoute=route;}if(route==='planner')for(const k of expanded){const d=document.querySelector('.'+k);if(d)d.open=true}updateRing();syncMusic();};
function updateRing(){if(route!=='timer'&&!(full&&route==='planner'))return;const ring=document.querySelector('.au-ring');if(ring){const secs=Math.max(1,Number(S.prefs[S.timer.mode])*60);ring.style.setProperty('--au-angle',Math.max(0,Math.min(360,remaining()/secs*360))+'deg');ring.dataset.running=String(!!S.timer.end)}}
setInterval(()=>{updateRing();syncMusic()},500);
window.addEventListener('pagehide',shutSound);
window.samxFocusMusic={unlock(){unlocked=true;preview=false;syncMusic()}};
if(S.profile&&['planner','timer'].includes(route))render();
})();
