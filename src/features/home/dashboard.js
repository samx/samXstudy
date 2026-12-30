const [sidebar,toplinks,mobile,tiles,tasks,taskcount,taskfill,taskpct,exams,week,snow,modaltitle,modalbody,modal,close,add,notice,profile,avatarbtn,search]=["sidebar","toplinks","mobile","tiles","tasks","taskcount","taskfill","taskpct","exams","week","snow","modaltitle","modalbody","modal","close","add","notice","profile","avatarbtn","search"].map(id=>document.getElementById(id));
const paths={home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',layers:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',play:'<path d="m5 3 15 9-15 9z"/>',paper:'<path d="M5 3h10l5 5v13H5zM15 3v6h5M8 13h9M8 17h7"/>',book:'<path d="M3 4h5q4 0 4 3v14q0-3-4-3H3zM21 4h-5q-4 0-4 3v14q0-3 4-3h5z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 11h18M7 15h2M12 15h2M17 15h1"/>',timer:'<circle cx="12" cy="13" r="8"/><path d="M9 2h6M12 9v5l3 1"/>',chat:'<path d="M21 11a9 9 0 0 1-13 8l-5 2 2-5a9 9 0 1 1 16-5z"/><path d="M8 10h8M8 14h4"/>',star:'<path d="m12 2 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',settings:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',bell:'<path d="M4 17h16l-2-3V9a6 6 0 0 0-12 0v5zM10 21h4"/>',tasks:'<path d="M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1"/>',flame:'<path d="M12 2c3 6 7 8 7 13a7 7 0 1 1-14 0c0-3 2-6 4-8 0 4 2 5 3 6 2-3 2-6 0-11z"/>',chart:'<path d="M3 21v-7h4v7zM10 21V9h4v12zM17 21V3h4v18z"/>'};function svg(k){return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[k]||paths.paper}</svg>`}document.querySelectorAll('[data-icon]').forEach(x=>x.innerHTML=svg(x.dataset.icon));
const site=new URL('./',location.href).href,pyqHome='/#pyq',papers='/#pyq';const links=[['Home','home',site+'#home'],['Study','play',site],['Papers','paper',papers],['Notes','book',site+'notes/#notes'],['Syllabus','layers',site+'#syllabus'],['Planner','calendar',site+'#planner'],['Focus Timer','timer',site+'#timer'],['SamX Channel','chat','https://whatsapp.com/channel/0029VbA9omnIyPtKEhsYr62m'],['Saved','star',site+'notes/#saved'],['Downloads','download',site+'#prefs'],['Settings','settings',site+'#prefs']];function nav(a,cl){return `<a href="${a[2]}" class="${cl} ${a[0]==='Home'?'active':''}">${svg(a[1])}<span>${a[0]}</span></a>`}sidebar.innerHTML=links.slice(0,9).map(a=>nav(a,'navlink')).join('')+'<div class="quick">Quick Access</div>'+links.slice(9).map(a=>nav(a,'navlink')).join('');toplinks.innerHTML=[links[0],links[4],['PYQ',links[2][1],links[2][2]],['Focus',links[6][1],links[6][2]]].map(a=>nav(a,'toplink')).join('');const desktopMQ=matchMedia('(min-width:901px)');const mini=document.getElementById('home-mini');function placeMini(){(desktopMQ.matches?document.querySelector('.top'):document.body).append(mini)}desktopMQ.addEventListener('change',placeMini);placeMini();mobile.innerHTML=[links[0],links[4],['PYQ',links[2][1],links[2][2]],links[6]].map(a=>nav([a[0]==='Focus Timer'?'Focus':a[0]==='PYQs App'?'PYQs':a[0],a[1],a[2]],'')).join('');
function tileArt(k){return '<img class="study-art" alt="" src="/assets/dashboard/'+k+'.webp">'}
const tiledata=[['Notes','Study by subject','books','#b28eff','#f0bdff',site+'notes/#notes'],['Syllabus','Tick every topic','syllabus','#92c5ff','#94e1ff',site+'#syllabus'],['PYQ','Previous Year Papers','papers','#ee9fe9','#ffbaf1',papers],['Planner','Tasks & exams','planner','#8ce0d4','#a0ffe7',site+'#planner'],['Focus Timer','Pomodoro + music','timer','#ffc46f','#ffe0a5',site+'#timer']];tiles.innerHTML=tiledata.map(a=>`<a class="study-link" style="--bg:${a[3]};--glow:${a[4]}" href="${a[5]}">${tileArt(a[2])}<span class="study-label"><b>${a[0]}</b><small>${a[1]}</small></span></a>`).join('');

const escapeText=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bridge=window.parent!==window?window.parent.samxAurora:null;
if(!bridge){location.replace('./#home');}else{
let current={};
function openModal(title,body){modaltitle.textContent=title;modalbody.innerHTML=body;modal.classList.add('open');close.focus()}
close.onclick=()=>modal.classList.remove('open');
modal.onclick=e=>{if(e.target===modal)close.click()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')close.click();if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();search.focus()}});
function syncHomeTheme(){
 try{const root=window.parent!==window?window.parent.document.documentElement:document.documentElement;document.documentElement.dataset.sxHomeTheme=(root.dataset.mode||root.dataset.theme)==='dark'?'dark':'light'}catch(_){document.documentElement.dataset.sxHomeTheme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}
}
try{if(window.parent!==window)new MutationObserver(syncHomeTheme).observe(window.parent.document.documentElement,{attributes:true,attributeFilter:['data-mode','data-theme']})}catch(_){}
function renderLive(){
 syncHomeTheme();
 current=bridge.snapshot();
 document.documentElement.dataset.mode=current.theme==='dark'?'dark':'light';
 const p=current.profile||{}, pr=current.progress||{ok:0,all:0,pct:0};
 document.getElementById('greet').textContent='Hi'+(p.name?', '+p.name:'')+'! 👋';
 document.getElementById('profiledetails').textContent=[p.course,[p.course==='All'?'All semesters':p.sem?'Sem '+p.sem:'',p.college].filter(Boolean).join(' · ')].filter(Boolean).join('\n');

 const ts=current.tasks||[];
 tasks.innerHTML=ts.slice(0,4).map((t,i)=>'<div class="task"><input id="task'+i+'" type="checkbox" '+(t.done?'checked':'')+' data-i="'+i+'"><label for="task'+i+'" title="'+escapeText(t.name)+'">'+escapeText(t.name)+'</label><span class="category">'+escapeText(t.tag)+'</span></div>').join('')||( '<p class="empty-state">No tasks for today.</p>');
 if(ts.length>4)tasks.insertAdjacentHTML('beforeend','<a class="taskmore" href="./#planner">More · '+(ts.length-4)+' remaining →</a>');
 const n=ts.filter(t=>t.done).length,pct=ts.length?Math.round(n/ts.length*100):0;
 taskcount.textContent=ts.length+' tasks · '+n+' completed';taskfill.style.width=pct+'%';taskpct.textContent=pct+'%';
 const colors=[['#c5b7ff','#5135bd'],['#a6e4d7','#168b80'],['#ffd28e','#d46d0b'],['#f5c6eb','#9254ad']];
 const es=current.exams||[];
 exams.innerHTML=es.slice(0,4).map((a,i)=>'<div class="exam" style="--t:'+colors[i%4][0]+';--c:'+colors[i%4][1]+'"><span class="symbol">'+(window.parent.SamXSubjectArt?.icon(a.sub)||'▤')+'</span><b title="'+escapeText(a.name)+'">'+escapeText(a.name)+'</b><span class="exam-date">'+escapeText(String(a.dateLabel).replace(/\s+\d{4}$/,''))+'</span><span class="count">'+escapeText(a.countdown)+'</span></div>').join('')||'<p class="empty-state">No upcoming exams.</p>';
 document.getElementById('streakvalue').innerHTML='<span>'+Number(current.streak||0)+' '+(current.streak===1?'Day':'Days')+(current.streak?' <span class="streak-fire" role="img" aria-label="Streak flame">🔥</span>':'')+'</span>';
 week.innerHTML=(current.week||[]).map(d=>'<div class="day">'+escapeText(d.label)+'<span class="dot '+(d.done?'on':'')+'" aria-label="'+(d.done?'Study session recorded':'No session recorded')+'">'+(d.done?'✓':'')+'</span></div>').join('');
 document.querySelector('.progress strong').textContent=pr.pct+'%';
 document.querySelector('.progress .fill').style.width=pr.pct+'%';
 document.getElementById('topiccount').textContent=pr.ok+' / '+pr.all+' topics';
 document.documentElement.dataset.motion=current.motion?'on':'off';
}
tasks.addEventListener('change',e=>{if(e.target.matches('input[data-i]')){const t=current.tasks[+e.target.dataset.i];if(t)bridge.toggleTask(t.id,e.target.checked);renderLive()}});
for(let i=0;i<25;i++){const s=document.createElement('i');s.style.left=(i*37.17%100)+'%';s.style.setProperty('--t',(6+i%7)+'s');s.style.setProperty('--d',(-i*.71)+'s');snow.append(s)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.closest('.founder'))return;e.preventDefault();bridge.navigate(a.href)});
add.onclick=()=>bridge.navigate(new URL('#planner',site).href);
profile.onclick=()=>bridge.navigate(new URL('#prefs',site).href);
avatarbtn.onclick=()=>bridge.navigate(new URL('#setup',site).href);
notice.onclick=()=>{const es=(current.exams||[]).filter(x=>x.days<=7), pending=(current.tasks||[]).filter(t=>!t.done).length;openModal('Study updates','<p>'+pending+' pending task'+(pending===1?'':'s')+'.</p>'+es.map(x=>'<p>'+escapeText(x.name)+' · '+escapeText(x.countdown)+'</p>').join('')+(es.length?'':'<p>No exams in the next 7 days.</p>')+'<a href="./#planner">Open planner →</a>')};
search.addEventListener('keydown',e=>{if(e.key==='Enter'){const q=search.value.trim().toLowerCase();if(!q){openModal('Search','<p>Type a subject, topic or study tool.</p>');return}const ns=[...links,['Semester Exam','paper','/samx-semester-exam.html']].filter(l=>l[0].toLowerCase().includes(q)).map(l=>'<a href="'+escapeText(l[2])+'">'+escapeText(l[0])+' →</a>');const ss=(current.subjects||[]).flatMap(s=>{const matching=(s.topics||[]).filter(t=>t.toLowerCase().includes(q));return (s.name.toLowerCase().includes(q)||matching.length)?['<a href="./#syllabus">'+escapeText(s.name)+(matching.length?'<span class="result-topic"> · '+escapeText(matching.slice(0,3).join(' · '))+'</span>':'')+' →</a>']:[]});openModal('Search results',[...ns,...ss].slice(0,20).join('')||'<p>No matching study tools or syllabus topics.</p>')}});
// The dashboard lives in a same-origin frame; only the explicit button requests fullscreen.
const fullButton="<button type=\"button\" class=\"sx-full-nav\" data-sx-full-toggle aria-label=\"Fullscreen\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5\"/></svg><span>Fullscreen</span></button>";
toplinks.insertAdjacentHTML('beforeend',fullButton);
// Fullscreen is desktop-only; no mobile navigation item.
document.addEventListener('click',e=>{if(e.target.closest('[data-sx-full-toggle]')){e.preventDefault();window.parent.samxFullscreen?.toggle()}});

function syncFullButton(){const api=window.parent.samxFullscreen;const available=!!api?.canEnter?.();document.querySelectorAll('[data-sx-full-toggle]').forEach(b=>{b.hidden=!available;b.style.setProperty('display',available?'':'none',available?'':'important');b.setAttribute('aria-pressed',String(!!api?.isActive?.()))})}
window.samxSyncFullButton=syncFullButton;
window.parent.document.addEventListener('fullscreenchange',syncFullButton);window.parent.addEventListener('resize',syncFullButton);window.parent.addEventListener('hashchange',syncFullButton);syncFullButton();
window.samxAuroraRefresh=renderLive;
function miniTick(){if(!bridge.timerStatus)return;const t=bridge.timerStatus();const m=document.getElementById('home-mini');m.hidden=true;document.getElementById('mini-clock').textContent=t.clock;document.getElementById('mini-mode').textContent=(t.mode==='focus'?'Focus':'Break')+(t.running?' · Running':t.paused?' · Paused':' · Ready');const b=document.getElementById('mini-toggle');const icon=t.running?'pause':'play';if(b.dataset.icon!==icon){b.innerHTML=t.running?"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"6\" y=\"4\" width=\"4.5\" height=\"16\" rx=\"1.6\" fill=\"currentColor\" stroke=\"none\"/><rect x=\"13.5\" y=\"4\" width=\"4.5\" height=\"16\" rx=\"1.6\" fill=\"currentColor\" stroke=\"none\"/></svg>":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 4.8a1.5 1.5 0 0 0-2.3 1.3v11.8A1.5 1.5 0 0 0 8 19.2l10-5.9a1.5 1.5 0 0 0 0-2.6z\" fill=\"currentColor\" stroke=\"none\"/></svg>";b.dataset.icon=icon}b.dataset.running=String(t.running);b.setAttribute('aria-label',t.running?'Pause timer':t.paused?'Resume timer':'Start timer');b.title=b.getAttribute('aria-label')}
document.getElementById('mini-toggle').onclick=()=>{bridge.timerToggle?.();miniTick()};miniTick();
renderLive();bridge.ready();
function refreshUpcoming(){if(JSON.stringify(current.exams)!==JSON.stringify(bridge.snapshot().exams))renderLive()}
setInterval(()=>{if(!document.hidden&&window.frameElement?.getClientRects().length)refreshUpcoming()},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshUpcoming()});
}

