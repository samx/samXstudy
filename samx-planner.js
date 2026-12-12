/* Planner presentation layer. Uses the original ACTIONS, S, timer, routing and forms. */
(()=>{
'use strict';
const I={
 pencil:'<path d="m4 20 4-1 12-12-3-3L5 16zM14 7l3 3"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h3m3 0h2"/>',
 timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
 reset:'<path d="M3 12a9 9 0 1 1 3 7M3 5v7h7"/>',
 skip:'<path d="m5 5 11 7-11 7zM19 5v14"/>',
 full:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5m4-5v5"/>'
};
const icon=k=>'<span class="wp-icon" aria-hidden="true"><svg viewBox="0 0 24 24">'+I[k]+'</svg></span>';
const hero=(title,sub)=>'<header class="wp-hero"><div><h1>'+title+' ✨</h1><p>'+sub+'</p></div></header>';
const el=(html)=>{const t=document.createElement('template');t.innerHTML=html;return t.content.firstElementChild};
const origPlanner=SCREENS.planner, origTimer=SCREENS.timer;
// The original standalone timer remains the source of all existing form controls.
function timerParts(){
 if(full){
  const section=el(origTimer());section.classList.add('wp-full');section.removeAttribute('data-act');section.removeAttribute('role');section.removeAttribute('tabindex');section.removeAttribute('aria-label');
  section.insertAdjacentHTML('afterbegin','<button type="button" class="wp-exit" data-act="full" aria-label="Exit full screen">× Exit full screen</button>');
  return {full:section.outerHTML};
 }
 const t=document.createElement('template');t.innerHTML=origTimer();
 const timer=t.content.querySelector('.timer'), settings=t.content.querySelector('.card:not(.timer)');
 timer.classList.add('wp-card','wp-timer');
 const catArt=timer.querySelector('.cat'),heading=document.createElement('div');heading.className='wp-timer-heading';heading.innerHTML='<h2>'+icon('timer')+'Pomodoro</h2>';if(catArt)heading.append(catArt);timer.prepend(heading);
 const rows=timer.querySelectorAll('.row');rows[0]?.classList.add('wp-tabs');const actions=rows[rows.length-1];actions.classList.add('wp-timer-actions');
 for(const [act,key,label] of [['resetTimer','reset','Reset timer'],['skip','skip','Skip session'],['full','full','Full screen']]){const b=actions.querySelector('[data-act="'+act+'"]');if(b){b.classList.add('wp-icon-btn');b.innerHTML=icon(key);b.setAttribute('aria-label',label);b.title=label;}}
 const start=actions.querySelector('[data-act="startPause"]');if(start)start.textContent=(S.timer.end?'Ⅱ Pause':'▶ Start');
 timer.querySelector('label')?.classList.add('wp-task-select');const ps=timer.querySelectorAll('p.muted');ps[0]?.classList.add('wp-slogan');ps[ps.length-1]?.classList.add('wp-stats');
 const d=document.createElement('details');d.className='card wp-card wp-settings';d.innerHTML='<summary>Timer settings · minutes</summary>'+settings.querySelector('.two').outerHTML;
 return {timer:timer.outerHTML,settings:d.outerHTML};
}
function taskHtml(){
 const t=S.tasks.find(x=>x.id===editId);
 const subjectOptions=subjects().map(s=>'<option '+(t&&t.subject===s.name?'selected':'')+'>'+esc(s.name)+'</option>').join('');
 return '<form class="card wp-card wp-task" data-form="task"><h2>'+icon('pencil')+(t?'Edit task':'Add a new task')+'</h2>'+
 '<label>'+L('What will you study?','Kya padhna hai?')+'<input id="t-title" name="title" required maxlength="100" value="'+(t?esc(t.title):'')+'" placeholder="e.g. Revise DBMS Unit 2"></label>'+
 '<div class="wp-fields"><label>Subject<select id="t-subject" name="subject"><option value="">General</option>'+subjectOptions+'</select></label><label>Deadline<input id="t-due" type="date" name="due" required value="'+(t?t.due:today())+'"></label><label>Sessions<input id="t-pomo" type="number" name="pomo" min="0" max="20" value="'+(t?t.pomo||0:1)+'" inputmode="numeric"></label></div>'+
 '<div class="wp-submit"><button class="btn main">'+(t?'Save changes':'+ Add task')+'</button>'+(t?'<button type="button" class="btn" data-act="cancelEdit">Cancel</button>':'')+'</div></form>';
}
function taskList(){
 const items=S.tasks.filter(x=>filter==='all'||(filter==='done'?x.done:!x.done)).sort((a,b)=>a.due.localeCompare(b.due));
 const tabs=[['open','Pending'],['done','Done'],['all','All']].map(([k,l])=>'<button type="button" class="btn small" data-act="filter" data-v="'+k+'" aria-pressed="'+(filter===k)+'">'+l+'</button>').join('');
 const rows=items.map(x=>{const row=el(taskRow(x,true));for(const [a,k,label] of [['editTask','pencil','Edit task'],['delTask','trash','Delete task']]){const b=row.querySelector('[data-act="'+a+'"]');if(b){b.innerHTML=icon(k);b.setAttribute('aria-label',label);b.title=label;if(a==='delTask')b.classList.add('wp-delete')}}return row.outerHTML;}).join('');
 return '<section class="card wp-card wp-list"><div class="wp-tabs" aria-label="Task filters">'+tabs+'</div>'+(rows||'<p class="muted">No '+(filter==='done'?'finished':filter==='open'?'pending':'saved')+' tasks.</p>')+'</section>';
}
function exams(){
 const dates=(window.samxWinterDates?.()||[]).filter(r=>r.date>=today()).sort((a,b)=>a.date.localeCompare(b.date));
 const preview=dates.map(r=>'<div class="item" style="display:grid;gap:3px;border:1px solid var(--line);border-radius:12px;padding:9px;min-width:0;background:var(--card);overflow-wrap:anywhere"><time class="muted" datetime="'+esc(r.date)+'">'+esc(nice(r.date))+'</time><b>'+esc(r.subject)+'</b></div>').join('');
 const rows=myExams().map(e=>'<div class="item"><span class="grow">'+esc(e.name)+'<br><span class="muted">'+nice(e.date)+'</span></span><button type="button" class="btn small" data-act="delExam" data-id="'+e.id+'" aria-label="Delete exam">'+icon('trash')+'</button></div>').join('');
 return '<section class="card wp-card wp-exams"><h2>'+icon('calendar')+'Datesheet</h2><div data-sx-limit="dates" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">'+(preview||'<p class="muted">No upcoming dates for your subjects.</p>')+'</div><a class="btn wp-outline" href="#datesheet">View full datesheet →</a><h3>My exam reminders</h3>'+'<div class="wp-exam-items" data-sx-limit="dates">'+(rows||'<p class="muted">No exams added yet.</p>')+'</div>'+'<form class="stack" data-form="exam"><div class="two"><label>Exam / subject<input id="e-name" name="name" required maxlength="60" placeholder="Enter subject"></label><label>Date<input id="e-date" type="date" name="date" required></label></div><button class="btn wp-outline">+ Add exam date</button></form></section>';
}
SCREENS.planner=()=>{const p=timerParts();if(p.full)return p.full;return '<div class="wp-dashboard">'+hero('Planner','Plan • Focus • Study • Achieve')+taskHtml()+taskList()+exams()+p.timer+p.settings+'</div>'};
SCREENS.timer=()=>{const p=timerParts();if(p.full)return p.full;return '<div class="wp-standalone">'+hero('Focus timer','One session at a time')+p.timer+p.settings+'</div>'};
// Preserve expanded preferences through render calls (including preference changes).
let settingsOpen=false;
document.addEventListener('toggle',e=>{if(e.target.matches?.('.wp-settings'))settingsOpen=e.target.open},true);
const previous=render;render=function(){previous();const settings=document.querySelector('.wp-settings');if(settings)settings.open=settingsOpen;};
if(S.profile&&(route==='planner'||route==='timer'))render();
})();