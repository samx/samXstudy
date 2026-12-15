/* =====================================================================
   3. APNA DATA YAHAN BADLO
   Sab kuch SAMPLE hai. Official / verified nahi hai.
   Nayi university jodni ho to "mdu" wala poora block copy karo.
   ===================================================================== */
const UNIVERSITIES = {
  mdu: {
    name: "MDU Rohtak",
    colleges: ["SAITM"],
    links: [
      ["Datesheet", "https://mdu.ac.in/admin/EventPage.aspx?id=2", ["When your exams are","Exam kab hai"]],
      ["Results", "https://result.mdu.ac.in/postexam/result.aspx", ["Marks and results","Marks aur result"]],
      ["Admit card", "https://mdu.ac.in/defaultMatter.aspx?PageId=188", ["Roll number slip","Roll number slip"]],
      ["Student portal", "https://student.mdu.ac.in/index", ["Student services","Student services"]],
      ["University website", "https://mdu.ac.in", ["Main website","Main website"]]
    ],
    // Naya course add karna ho to ek line jodo. Syllabus js/data/syllabus.js me jata hai.
    courses: {
      "B.Tech CSE (Data Science)": { semesters: 8 },
      "B.Tech CSE (AI/ML)": { semesters: 8 },
      "B.Tech CSE (Core)": { semesters: 8 },
      "B.Tech CST": { semesters: 8 },
      "B.Tech ECE": { semesters: 8 },
      "B.Tech IT": { semesters: 8 },
      "B.Tech Mechanical": { semesters: 8 },
      "B.Tech Civil": { semesters: 8 },
      "BCA": { semesters: 6 },
      "BBA": { semesters: 6 }
    }
  }
};

/* Syllabus js/data/syllabus.js se aata hai */
const SYL = window.SYLLABUS || {subjects:{}, branches:{}};
const NEP_PDF = SYL.pdf || "";
const baseSyllabus = p => ((SYL.branches[p.course]||{})[Number(p.sem)] || []).map(id => SYL.subjects[id]).filter(Boolean);
const hasBase = p => baseSyllabus(p).length > 0;

/* ===== 4. APP KA CODE (isse chhedne ki zarurat nahi) ===== */
const KEY = "mochi-study-v1";
const DEFAULTS = {profile:null, tasks:[], exams:null, done:{}, extra:{}, stats:{}, pyq:[], lib:{papers:[], syllabus:{}}, bm:{papers:[], q:[], cols:[]}, editing:null, lastMeta:null,
  prefs:{admin:true, lang:"en", theme:"auto", font:"16", focus:25, short:5, long:15, rounds:4, sound:true, autoStart:false},
  timer:{mode:"focus", left:null, end:null, count:0}};
let S;
try { const saved = JSON.parse(localStorage.getItem(KEY)) || {};
  S = {...structuredClone(DEFAULTS), ...saved};
  S.prefs = {...DEFAULTS.prefs, ...saved.prefs}; S.timer = {...DEFAULTS.timer, ...saved.timer};
} catch(e) { S = structuredClone(DEFAULTS); }
let storageOk = true;
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; }catch(e){ storageOk = false; } }

const $ = s => document.querySelector(s);
// L("English text", "Hinglish text")
const L = (en, hi) => S.prefs.lang==="hi" ? hi : en;
const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad = n => String(n).padStart(2,"0");
const iso = d => d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const today = () => iso(new Date());
const plus = n => { const d = new Date(); d.setDate(d.getDate()+n); return iso(d); };
const nice = s => new Date(s+"T00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
const daysTo = s => Math.round((new Date(s+"T00:00") - new Date(today()+"T00:00"))/864e5);
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,6);

const uni = () => UNIVERSITIES[S.profile.uni];
const course = () => uni().courses[S.profile.course];
const pkey = () => [S.profile.uni,S.profile.course,S.profile.sem].join("|");
function subjects(){
  const ex = S.extra[pkey()] || {subjects:[], topics:{}};
  if(ex.list) return ex.list;
  const added = customSyllabus(S.profile.uni, S.profile.course, S.profile.sem);
  const list = added ? added.map(s=>[s.name, s.topics]) : baseSyllabus(S.profile);
  return [...list.map(([n,t])=>({name:n, topics:[...t, ...(ex.topics[n]||[])]})),
          ...ex.subjects.map(n=>({name:n, custom:true, topics:ex.topics[n]||[]}))];
}
const tkey = (s,t) => pkey()+"|"+s+"|"+t;
function progress(list){
  let all=0, ok=0;
  list.forEach(s=>s.topics.forEach(t=>{all++; if(S.done[tkey(s.name,t)]) ok++;}));
  return {all, ok, pct: all ? Math.round(ok*100/all) : 0};
}
function sampleExams(){
  S.exams = (S.exams||[]).concat(subjects().slice(0,3).map((s,i)=>({id:uid(), name:s.name, date:plus(12+i*4), sample:true, key:pkey()})));
}
const myExams = () => (S.exams||[]).filter(e=>e.key===pkey()).sort((a,b)=>a.date.localeCompare(b.date));
const todayStats = () => S.stats[today()] || {sessions:0, minutes:0};

function streak(){
  const has = n => (S.stats[plus(-n)]?.sessions||0) > 0;
  let n = has(0) ? 0 : 1, c = 0;   // aaj abhi baaki ho to kal se gino
  while(has(n)){ c++; n++; }
  return c;
}
function weekCard(){
  const days = [6,5,4,3,2,1,0].map(n=>{ const k=plus(-n); return {k, m:Number(S.stats[k]?.minutes)||0}; });
  const max = Math.max(60, ...days.map(d=>d.m)), total = days.reduce((a,d)=>a+d.m,0), s = streak();
  return `<section class="card"><div class="row between"><h2>${L("This week","Is hafte")}</h2><span class="tag">${L("Streak: "+s+(s===1?" day":" days"), "Streak: "+s+" din")}</span></div>
    <div class="week">${days.map(d=>`<div><b>${d.m}</b><span><i style="height:${d.m*100/max}%"></i></span>${new Date(d.k+"T00:00").toLocaleDateString("en-IN",{weekday:"short"})}</div>`).join("")}</div>
    <p class="muted">${total ? L(total+" focus minutes in the last 7 days.", "Pichhle 7 din mein "+total+" minute focus.") : L("Finish your first focus session to see the chart.", "Pehla focus session poora karo, yahan chart banega.")}</p></section>`;
}

/* Backup se aaya data saaf karna */
function cleanBackup(text){
  const b = JSON.parse(text), p = b.profile, okId = x => /^[a-z0-9]+$/.test(x), okDate = x => /^\d{4}-\d{2}-\d{2}$/.test(x);
  if(!p || !Object.hasOwn(UNIVERSITIES, p.uni) || !Object.hasOwn(UNIVERSITIES[p.uni].courses, p.course) || !Array.isArray(b.tasks)) throw new Error("bad");
  const num = (v,def,max) => Math.min(max, Math.max(1, Math.round(Number(v))||def));
  const out = structuredClone(DEFAULTS), D = DEFAULTS.prefs, q = b.prefs||{};
  out.profile = {group:p.group==="B"?"B":"A", basic:String(p.basic||""), uni:p.uni, course:p.course, college:UNIVERSITIES[p.uni].colleges[0], name:String(p.name||""), sem:num(p.sem,1,8), year:num(p.year,2025,2100)};
  out.tasks = b.tasks.filter(t=>t && okId(t.id) && okDate(t.due)).map(t=>({id:t.id, title:String(t.title), subject:String(t.subject||""), due:t.due, done:!!t.done, pomo:Math.min(20,Math.max(0,Math.round(Number(t.pomo))||0)), pomoDone:Math.max(0,Math.round(Number(t.pomoDone))||0)}));
  out.exams = (Array.isArray(b.exams)?b.exams:[]).filter(e=>e && okId(e.id) && okDate(e.date)).map(e=>({id:e.id, name:String(e.name), date:e.date, key:String(e.key), sample:!!e.sample}));
  out.done = {...b.done};
  out.lib = cleanLib(b.lib); out.bm = cleanBm(b.bm);
  for(const [k,v] of Object.entries(b.extra||{})) out.extra[k] = {subjects:(v.subjects||[]).map(String),
    topics:Object.fromEntries(Object.entries(v.topics||{}).map(([s,t])=>[s,t.map(String)]))};
  for(const [k,v] of Object.entries(b.extra||{})) if(Array.isArray(v.list)) out.extra[k].list = v.list.map(s=>({name:String(s.name), topics:(s.topics||[]).map(String)}));
  for(const [k,v] of Object.entries(b.stats||{})) if(okDate(k)) out.stats[k] = {sessions:Number(v.sessions)||0, minutes:Number(v.minutes)||0};
  out.prefs = {admin:q.admin!==false, lang:q.lang==="hi"?"hi":"en", theme:["auto","light","dark"].includes(q.theme)?q.theme:"auto", font:["14","16","18","20"].includes(q.font)?q.font:"16",
    focus:num(q.focus,D.focus,180), short:num(q.short,D.short,180), long:num(q.long,D.long,180), rounds:num(q.rounds,D.rounds,10),
    sound:q.sound!==false, autoStart:!!q.autoStart};
  return out;
}

/* Mochi cat */
function cat(mood){
  const eyes = mood==="sleep" ? '<path d="M38 62q6 5 12 0M70 62q6 5 12 0"/>'
    : mood==="happy" ? '<path d="M38 64q6-8 12 0M70 64q6-8 12 0"/>'
    : '<g fill="var(--cat-line)" stroke="none"><circle cx="44" cy="62" r="5"/><circle cx="76" cy="62" r="5"/></g><g fill="#fff" stroke="none"><circle cx="46" cy="60" r="1.8"/><circle cx="78" cy="60" r="1.8"/></g>';
  return `<svg class="cat" viewBox="0 0 120 110" role="img" aria-label="Mochi cat">
  <g fill="var(--cat)" stroke="var(--cat-line)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
  <path d="M22 46C20 28 22 14 28 14s16 9 20 16q12-3 24 0c4-7 14-16 20-16s8 14 6 32c9 10 14 22 14 33 0 20-22 26-52 26S8 99 8 79c0-11 5-23 14-33z"/></g>
  <g fill="#ff9fc2" opacity=".75"><ellipse cx="31" cy="73" rx="8" ry="5"/><ellipse cx="89" cy="73" rx="8" ry="5"/></g>
  <g fill="none" stroke="var(--cat-line)" stroke-width="3" stroke-linecap="round">${eyes}<path d="M52 72q4 5 8 0q4 5 8 0"/><path d="M42 104q4-7 10 0M68 104q6-7 10 0"/></g>
  ${mood==="sleep"?'<text x="100" y="20" font-size="16" font-weight="800" fill="var(--accent)">z</text>':""}</svg>`;
}

const hasAdded = () => !!customSyllabus(S.profile.uni, S.profile.course, S.profile.sem);

/* ---------- Screens ---------- */
const ICONS = {
  home:["Home",'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>'],
  syllabus:["Syllabus",'<path d="M5 4h14v16H5zM9 8h6M9 12h6M9 16h3"/>'],
  pyq:["PYQs",'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 115 .5c-.5 1.5-2.500 1.500-2.500 3M12 16.5v.5"/>'],
  planner:["Planner",'<path d="M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"/>'],
  timer:["Timer",'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'],
  exams:["Exams",'<path d="M10 14l4-4M9 7l2-2a5 5 0 017 7l-2 2M15 17l-2 2a5 5 0 01-7-7l2-2"/>'],
  prefs:["Settings",'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>']
};
let route = "home", draft = null, editId = null, filter = "open", openSubject = null, askReset = false, askRestore = false, full = false;

function taskRow(t, edit){
  const late = !t.done && t.due < today();
  return `<div class="item"><label><input type="checkbox" data-act="toggleTask" data-id="${t.id}" ${t.done?"checked":""}>
   <span class="grow ${t.done?"done":""}">${esc(t.title)}<br><span class="muted">${t.subject?esc(t.subject)+" · ":""}${t.due===today()?L("Today","Aaj"):nice(t.due)}${late?' <span class="tag">Late</span>':""}${t.pomo?` · ${t.pomoDone||0}/${t.pomo} pomodoro`:""}</span></span></label>
   ${edit?`<button class="btn small" data-act="editTask" data-id="${t.id}">Edit</button><button class="btn small" data-act="delTask" data-id="${t.id}" aria-label="Delete task">✕</button>`:(t.pomo&&!t.done?`<button class="btn small main" data-act="focusTask" data-id="${t.id}">Focus</button>`:"")}</div>`;
}

const themeBtn = settings => { const dk = document.documentElement.getAttribute("data-mode")==="dark";
  return `<div class="row" style="justify-content:flex-end">${settings?'<a class="btn small" href="#prefs">⚙ Settings</a>':""}<button type="button" class="btn small" data-act="toggleTheme">${dk?"☀ Light mode":"☾ Dark mode"}</button></div>`; };

const SCREENS = {
  setup(){
    if(!draft) draft = {...(S.profile || {uni:"mdu", college:UNIVERSITIES.mdu.colleges[0], course:"B.Tech CSE (Data Science)", year:new Date().getFullYear()-1, sem:3, name:""})};
    if(!UNIVERSITIES[draft.uni].colleges.includes(draft.college)) draft.college=UNIVERSITIES[draft.uni].colleges[0];
    const u = UNIVERSITIES[draft.uni], c = u.courses[draft.course];
    const opts = (list, sel) => list.map(([v,l])=>`<option value="${esc(v)}" ${String(v)===String(sel)?"selected":""}>${esc(l)}</option>`).join("");
    const y = new Date().getFullYear();
    const colleges = u.colleges.map(x=>[x,x]);
    const names = Object.keys(u.courses), program = k => k.split(" ")[0];
    const programs = [...new Set(names.map(program))], branches = names.filter(k=>program(k)===program(draft.course) && k.includes(" "));
    return `${themeBtn()}<div class="hero">${cat("happy")}<div class="grow"><h1><img class="sx-wordmark" src="/samx-wordmark.svg" alt="SamX Study" width="598" height="147" style="display:inline-block!important;width:6.4em!important;height:1.58em!important;max-width:100%;object-fit:contain;vertical-align:middle;flex-shrink:0;filter:drop-shadow(0 1px 0 rgba(255,255,255,.40))"></h1><p>${L("Hi! Choose your study details first.","Hi! Pehle apni padhai ki details chuno.")}</p></div></div>
    <div class="row"><span class="muted">Language</span>${[["en","English"],["hi","Hinglish"]].map(([v,l])=>`<button type="button" class="btn small" data-act="pref" data-k="lang" data-v="${v}" aria-pressed="${S.prefs.lang===v}">${l}</button>`).join("")}</div>
    <form class="card" data-form="setup">
      <label>${L("Your name","Tumhara naam")}<input id="s-name" data-draft="name" value="${esc(draft.name||"")}" maxlength="30"></label>
      <label>University<select id="s-uni" data-draft="uni">${opts(Object.entries(UNIVERSITIES).map(([k,v])=>[k,v.name]), draft.uni)}</select></label>
      <label>College<select id="s-college" data-draft="college">${opts(colleges, draft.college)}</select></label>
      <label>Course and branch<select id="s-course" data-draft="course">${opts(names.map(k=>[k,k]), draft.course)}</select></label>
      <div class="two">
        <label>Admission year<select id="s-year" data-draft="year">${opts(Array.from({length:7},(_,i)=>[y-i,y-i]), draft.year)}</select></label>
        <label>Semester<select id="s-sem" data-draft="sem">${opts(Array.from({length:c.semesters},(_,i)=>[i+1,"Semester "+(i+1)]), draft.sem)}</select></label>
      </div>
      <button class="btn main" type="submit">Save and start</button>
    </form>`;
  },
  home(){
    const p = S.profile, pr = progress(subjects()), st = todayStats();
    const tasks = S.tasks.filter(t=>t.due===today() || (!t.done && t.due<today()));
    const left = tasks.filter(t=>!t.done).length;
    const ex = myExams().find(e=>e.date>=today());
    const mood = tasks.length && !left ? "happy" : "normal";
    const msg = !tasks.length ? L("Add your first task for today?","Aaj ka pehla task add karein?") : left ? L(`${left} ${left===1?"task":"tasks"} left today. One at a time!`, `Aaj ${left} task baaki. Ek ek karke!`) : L("All done. Great job!","Sab ho gaya. Shabaash!");
    const d = ex && daysTo(ex.date);
    return `${themeBtn(true)}<div class="hero">${cat(mood)}<div class="grow"><h1>Hi${p.name?", "+esc(p.name):""}!</h1><p>${msg}</p><p class="muted">${esc(p.course)} · Sem ${p.sem} · ${esc(p.college)}</p></div></div>
    <section class="card"><div class="row between"><h2>${L("Today's tasks","Aaj ke tasks")}</h2><a class="btn small" href="#planner">Add / edit</a></div>
      ${tasks.length ? tasks.map(t=>taskRow(t,false)).join("") : `<p class="muted">${L("No tasks for today.","Aaj ke liye koi task nahi hai.")}</p>`}</section>
    <section class="card"><div class="row between"><h2>Next exam</h2></div>
      ${ex ? `<div class="big">${d===0?L("Today","Aaj"):L(d+(d===1?" day left":" days left"), d+" din baaki")}</div><p><b>${esc(ex.name)}</b> · ${nice(ex.date)}</p>` : `<p class="muted">${L("No exam date yet.","Koi exam date nahi hai.")}</p>`}
      <a class="btn small" href="#planner">${L("Add your exam date","Apni exam date daalo")}</a></section>
    <section class="card"><h2>Study progress</h2><div class="row between"><span class="big">${pr.pct}%</span><span class="muted">${pr.ok} of ${pr.all} topics done</span></div>
      <div class="bar"><i style="width:${pr.pct}%"></i></div>
      <p class="muted">${L("Today","Aaj")}: ${st.sessions} focus ${L(st.sessions===1?"session":"sessions","session")}, ${st.minutes} ${L("min","minute")}</p>
      <a class="btn main" href="#timer">${L("Start focusing","Focus start karo")}</a></section>
    ${weekCard()}`;
  },
  syllabus(){
    const list = subjects(), pr = progress(list), ed = sylEdit;
    const pdfLink = hasBase(S.profile)&&NEP_PDF ? `<p class="muted">${L("Topics are shortened from the MDU syllabus. Before exams, check the","Topics MDU syllabus ka chhota roop hain, exam se pehle")} <a style="color:var(--accent)" href="${NEP_PDF}" target="_blank" rel="noopener noreferrer">original PDF</a>${L(".",". se milao.")}</p>` : "";
    return `<div class="row between"><h1>Syllabus</h1><button class="btn small" data-act="sylEdit" aria-pressed="${ed}">${ed?L("Done","Ho gaya"):L("Edit syllabus","Syllabus edit karo")}</button></div>
    ${pdfLink}
    ${list.length?`<section class="card"><p>Semester ${S.profile.sem}: <b>${pr.pct}%</b> complete</p><div class="bar"><i style="width:${pr.pct}%"></i></div></section>`:`<p class="card muted">${L("No syllabus for this course and semester yet. Add your subjects below.","Is course aur semester ka syllabus abhi nahi hai. Neeche se subject add karo.")}</p>`}
    ${list.map((s,i)=>{const p=progress([s]);return `<details class="card" data-subject="${i}" ${openSubject===i||ed&&list.length===1?"open":""}><summary>${esc(s.name)} <span class="muted">${p.ok}/${p.all}</span></summary>
      <div class="bar" style="margin:10px 0"><i style="width:${p.pct}%"></i></div>
      ${ed?`<div class="row"><input style="flex:1" data-ren="sub" data-i="${i}" value="${esc(s.name)}" maxlength="60" aria-label="Subject name"><button class="btn small" data-act="delSub" data-i="${i}" aria-label="Delete subject">✕</button></div>`:""}
      ${s.topics.map((t,j)=>ed?`<div class="item"><input class="grow" style="flex:1" data-ren="top" data-i="${i}" data-j="${j}" value="${esc(t)}" maxlength="120" aria-label="Topic"><button class="btn small" data-act="delTopic" data-i="${i}" data-j="${j}" aria-label="Delete topic">✕</button></div>`:`<div class="item"><label><input type="checkbox" data-act="topic" data-key="${esc(tkey(s.name,t))}" ${S.done[tkey(s.name,t)]?"checked":""}><span class="grow ${S.done[tkey(s.name,t)]?"done":""}">${esc(t)}</span></label></div>`).join("")}
      <form class="row" data-form="topic" data-name="${esc(s.name)}"><input class="grow" style="flex:1" name="t" id="topic-${i}" placeholder="${L("New topic","Naya topic")}" required maxlength="120" aria-label="${L("New topic","Naya topic")}"><button class="btn small">Add</button></form></details>`}).join("")}
    <form class="card" data-form="subject"><h2>${L("Add a subject","Subject add karo")}</h2><div class="row"><input style="flex:1" name="s" id="new-subject" placeholder="${L("Subject name","Subject ka naam")}" required maxlength="60" aria-label="${L("Subject name","Subject ka naam")}"><button class="btn main">Add</button></div></form>
    ${ed?`<button class="btn" data-act="sylReset">${askSylReset?L("Tap again to restore default","Dobara tap karo, default wapas aa jayega"):L("Restore default syllabus","Default syllabus wapas lao")}</button>`:""}`;
  },
  planner(){
    const t = S.tasks.find(x=>x.id===editId);
    const list = S.tasks.filter(x=>filter==="done"?x.done:!x.done).sort((a,b)=>a.due.localeCompare(b.due));
    return `<h1>Planner</h1>
    <form class="card" data-form="task"><h2>${t?L("Edit task","Task edit karo"):L("New task","Naya task")}</h2>
      <label>${L("What will you study?","Kya padhna hai?")}<input id="t-title" name="title" required maxlength="100" value="${t?esc(t.title):""}" placeholder="${L("e.g. Revise DBMS Unit 2","Jaise: DBMS Unit 2 revise")}"></label>
      <div class="two"><label>Subject<select id="t-subject" name="subject"><option value="">General</option>${subjects().map(s=>`<option ${t&&t.subject===s.name?"selected":""}>${esc(s.name)}</option>`).join("")}</select></label>
      <label>Deadline<input id="t-due" type="date" name="due" required value="${t?t.due:today()}"></label>
      <label>${L("Pomodoro sessions","Kitne pomodoro")}<input id="t-pomo" type="number" name="pomo" min="0" max="20" value="${t?t.pomo||0:1}" inputmode="numeric"></label></div>
      <div class="row"><button class="btn main">${t?"Save changes":"Add task"}</button>${t?'<button type="button" class="btn" data-act="cancelEdit">Cancel</button>':""}</div></form>
    <section class="card"><div class="row"><button class="btn small" data-act="filter" data-v="open" aria-pressed="${filter==="open"}">${L("Pending","Baaki")}</button><button class="btn small" data-act="filter" data-v="done" aria-pressed="${filter==="done"}">Done</button></div>
      ${list.length?list.map(x=>taskRow(x,true)).join(""):`<p class="muted">${filter==="done"?L("No finished tasks yet.","Abhi koi task done nahi hua."):L("Nothing pending. Add a new task above.","Koi task baaki nahi. Upar se naya add karo.")}</p>`}</section>
    <section class="card"><h2>Exam dates</h2>
      ${myExams().map(e=>`<div class="item"><span class="grow">${esc(e.name)}<br><span class="muted">${nice(e.date)}</span> </span><button class="btn small" data-act="delExam" data-id="${e.id}" aria-label="Delete exam">✕</button></div>`).join("") || `<p class="muted">${L("No exams.","Koi exam nahi.")}</p>`}
      <form class="stack" data-form="exam"><div class="two"><label>Exam / subject<input id="e-name" name="name" required maxlength="60"></label><label>Date<input id="e-date" type="date" name="date" required></label></div><button class="btn">Add exam date</button></form></section>`;
  },
  timer(){
    const T = S.timer, st = todayStats(), P = S.prefs;
    const field = (k,l) => `<label>${l}<input type="number" id="p-${k}" data-pref="${k}" min="1" max="${k==="rounds"?10:180}" value="${P[k]}" inputmode="numeric"></label>`;
    const art = cat(T.mode!=="focus"?"sleep":T.end?"normal":"happy");
    const slogan = T.mode==="focus"?L("Keep your phone aside and study with Mochi.","Phone side mein, Mochi ke saath padho."):L("Break time. Drink water and stretch.","Break time. Paani piyo, stretch karo.");
    const face = `${art}<div class="clock" id="clock">${fmt(remaining())}</div><p class="muted">${slogan}</p>`;
    if(full) return `<section class="card timer full" data-act="full" role="button" tabindex="0" aria-label="${L("Exit full screen","Full screen band karo")}">${face}</section>`;
    const open = S.tasks.filter(x=>!x.done && x.pomo);
    return `<h1>Pomodoro</h1>
    <section class="card timer">
      <div class="row">${[["focus","Focus"],["short","Short break"],["long","Long break"]].map(([k,l])=>`<button class="btn small" data-act="mode" data-v="${k}" aria-pressed="${T.mode===k}">${l}</button>`).join("")}</div>
      ${face}
      ${open.length?`<label style="width:100%;text-align:left">${L("Studying which task?","Kaunsa task padh rahe ho?")}<select id="timer-task"><option value="">${L("No task","Koi task nahi")}</option>${open.map(x=>`<option value="${x.id}" ${T.task===x.id?"selected":""}>${esc(x.title)} (${x.pomoDone||0}/${x.pomo})</option>`).join("")}</select></label>`:""}
      <div class="row"><button class="btn main" data-act="startPause">${T.end?"Pause":"Start"}</button><button class="btn" data-act="resetTimer">Reset</button><button class="btn" data-act="skip">Skip</button><button class="btn" data-act="full">Full screen</button></div>
      <p class="muted">${L("Today","Aaj")}: ${st.sessions} ${L(st.sessions===1?"session":"sessions","session")} · ${st.minutes} ${L("focus minutes","minute focus")}</p></section>
    <section class="card"><h2>Timer time (minutes)</h2><div class="two">${field("focus","Focus")}${field("short","Short break")}${field("long","Long break")}${field("rounds",L("Focus rounds before long break","Long break kitne focus ke baad"))}</div></section>`;
  },
  exams(){
    return `<h1>Exam links</h1><p class="muted">${esc(uni().name)}. ${L("Buttons open the university website in a new tab. Confirm dates and notices there.","Buttons university ki website naye tab mein kholte hain. Dates aur notices wahi par confirm karo.")}</p>
    ${uni().links.map(([l,url,d])=>`<section class="card"><div class="row between"><div class="grow"><h2>${esc(l)}</h2><p class="muted">${esc(L(d[0],d[1]))}</p></div><a class="btn main" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Open</a></div><p class="muted" style="overflow-wrap:anywhere;user-select:all">${esc(url)}</p></section>`).join("")}
    <p class="muted">SamX Study ${L("is not an official MDU app. If a link does not open, copy the address into your browser.","MDU ka official app nahi hai. Link na khule to address copy karke browser mein daalo.")}</p>`;
  },
  prefs(){
    const P = S.prefs;
    const seg = (k, list) => `<div class="row">${list.map(([v,l])=>`<button class="btn small" data-act="pref" data-k="${k}" data-v="${v}" aria-pressed="${String(P[k])===v}">${l}</button>`).join("")}</div>`;
    const check = (k,l) => `<div class="item"><label><input type="checkbox" data-pref="${k}" ${P[k]?"checked":""}><span>${l}</span></label></div>`;
    return `<h1>Settings</h1>
    <section class="card"><h2>Language</h2>${seg("lang",[["en","English"],["hi","Hinglish"]])}<h2>Theme</h2>${seg("theme",[["auto","Auto"],["light","Light"],["dark","Dark"]])}<h2>Font size</h2>${seg("font",[["14","Small"],["16","Normal"],["18","Large"],["20","Extra large"]])}</section>
    <section class="card"><h2>Timer</h2>${check("sound",L("Sound when time is up","Time khatam hone par awaaz"))}${check("autoStart",L("Start the next focus / break automatically","Agla focus / break apne aap start ho"))}<a class="btn small" href="#timer">${L("Change focus / break minutes","Focus / break minutes badlo")}</a></section>
    <section class="card"><h2>${L("My details","Meri details")}</h2><p class="muted">${esc(uni().name)} · ${esc(S.profile.college)} · ${esc(S.profile.course)} · Admission ${S.profile.year} · Sem ${S.profile.sem}</p><a class="btn" href="#setup">${L("Change setup","Setup badlo")}</a></section>
    <section class="card"><h2>Backup</h2><p class="muted">${L("Before changing phone or clearing your browser, copy a backup and keep it in WhatsApp or Notes.","Phone badalne ya browser saaf karne se pehle backup copy karke WhatsApp ya Notes mein rakh lo.")}</p>
      <button class="btn" data-act="copyBackup">${L("Copy backup","Backup copy karo")}</button>
      <label>${L("Restore: paste your backup here","Restore: backup yahan paste karo")}<textarea id="backup" rows="3"></textarea></label>
      <button class="btn" data-act="restore">${askRestore?L("Yes, replace current data","Haan, abhi ka data badal do"):"Restore"}</button>
      <p class="muted" id="msg" role="status"></p></section>
    <section class="card"><h2>Data</h2><p class="muted">${L("Everything is saved only in this browser. It will not move to another phone.","Sab kuch sirf isi browser mein save hota hai. Dusre phone par nahi jayega.")}</p>
    ${askReset?`<p><b>${L("All tasks, progress, settings AND your paper library will be deleted. Sure?","Saare tasks, progress, settings AUR aapki paper library mit jayegi. Pakka?")}</b></p><div class="row"><button class="btn main" data-act="doReset">${L("Yes, delete","Haan, delete karo")}</button><button class="btn" data-act="noReset">${L("No","Nahi")}</button></div>`:'<button class="btn" data-act="askReset">Reset app</button>'}</section>`;
  }
};

function render(){
  if(!S.profile) route = "setup";
  if(route!=="timer") full = false;
  $("#app").innerHTML = SCREENS[route]() + (storageOk?"":`<p class="muted">${L("This browser is not saving your data. Try turning off private mode.","Is browser mein save nahi ho pa raha. Private mode band karke dekho.")}</p>`);
  $("#nav").hidden = !S.profile;
  document.body.className = (S.profile?"":"nonav ")+"r-"+route+(route==="paper"||route.startsWith("pyq")?" lib":"");
  const inLib = route==="paper" || route.startsWith("pyq");
  
  $("#nav").innerHTML = Object.entries(ICONS).filter(([k])=>k!=="prefs").map(([k,[l,p]])=>`<a href="#${k}" ${route===k||(k==="pyq"&&inLib)?'aria-current="page"':""}><svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>${l}</a>`).join("");
}
function go(){
  let h = location.hash.slice(1);
  if(h.startsWith("paper-")){ if(lib.paper!==h.slice(6)){ lib.paper=h.slice(6); } h="paper"; }
  else { lib.open=null; lib.jump=null; }
  route = SCREENS[h] ? h : "home";
  lib.msg=""; lib.sure=null;
  // Papers aur Explorer ke filters alag rahen
  if((route==="pyq"||route==="pyq-explore") && lib.filterPage!==route){ ACTIONS.clearFilters(); lib.filterPage=route; }
  draft = null; editId = null; askReset = false; askRestore = false;
  render(); window.scrollTo(0,0);
  const app=$("#app"); app.classList.remove("enter"); void app.offsetWidth; app.classList.add("enter");
  if(route==="paper") setTimeout(scrollJump,60);
}

/* ---------- Theme ---------- */
const dark = matchMedia("(prefers-color-scheme: dark)");
function applyLook(){
  const root = document.documentElement, host = root.getAttribute("data-theme");
  const mode = S.prefs.theme!=="auto" ? S.prefs.theme : host || (dark.matches?"dark":"light");
  root.setAttribute("data-mode", mode);
  root.style.fontSize = S.prefs.font+"px";
  root.lang = S.prefs.lang==="hi" ? "hi-Latn" : "en";
}
dark.addEventListener("change", applyLook);
new MutationObserver(applyLook).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});

/* ---------- Timer ---------- */
const length = () => S.prefs[S.timer.mode]*60;
function remaining(){ const T=S.timer; return T.end ? Math.max(0, Math.ceil((T.end-Date.now())/1000)) : (T.left ?? length()); }
function fmt(s){ return pad(Math.floor(s/60))+":"+pad(s%60); }
let audio;
function beep(){
  if(!S.prefs.sound || !audio) return;
  [0,.25,.5].forEach((at,i)=>{ const o=audio.createOscillator(), g=audio.createGain();
    o.frequency.value=[660,880,990][i]; g.gain.setValueAtTime(.2,audio.currentTime+at); g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+at+.22);
    o.connect(g).connect(audio.destination); o.start(audio.currentTime+at); o.stop(audio.currentTime+at+.23); });
}
function setMode(m){ S.timer.mode=m; S.timer.left=null; S.timer.end=null; }
function nextMode(finished){
  const T=S.timer;
  if(T.mode!=="focus") return setMode("focus");
  if(finished) T.count++;
  setMode(finished && T.count % S.prefs.rounds === 0 ? "long" : "short");
}
function tick(){
  const T=S.timer;
  if(T.end && remaining()===0){
    if(T.mode==="focus"){ const cur=S.tasks.find(x=>x.id===T.task && !x.done); if(cur) cur.pomoDone=(cur.pomoDone||0)+1;
      const s=todayStats(); S.stats[today()]={sessions:s.sessions+1, minutes:s.minutes+S.prefs.focus}; }
    beep(); nextMode(true);
    if(S.prefs.autoStart) T.end = Date.now()+length()*1000;
    save(); if(route==="timer"||route==="home") render();
  }
  if($("#clock")) $("#clock").textContent = fmt(remaining());
  document.title = T.end ? fmt(remaining())+" · SamX Study" : "SamX Study";
}
setInterval(tick, 500);
function setFull(on){
  full = on;
  try{
    const r = on ? document.documentElement.requestFullscreen?.() : document.fullscreenElement && document.exitFullscreen();
    r?.catch?.(()=>{});
  }catch(e){}
  render();
}
document.addEventListener("fullscreenchange", ()=>{ if(!document.fullscreenElement && full){ full=false; render(); } });
document.addEventListener("keydown", e=>{ if(full && ["Escape","Enter"," "].includes(e.key)){ e.preventDefault(); setFull(false); } });

/* ---------- Clicks and forms ---------- */
const ACTIONS = {
  toggleTask:el=>{ const t=S.tasks.find(x=>x.id===el.dataset.id); t.done=el.checked; },
  editTask:el=>{ editId=el.dataset.id; setTimeout(()=>{ $("#t-title").focus(); }); },
  cancelEdit:()=>{ editId=null; },
  focusTask:el=>{ S.timer.task=el.dataset.id; if(S.timer.mode!=="focus") setMode("focus"); location.hash="timer"; },
  delTask:el=>{ S.tasks=S.tasks.filter(x=>x.id!==el.dataset.id); if(editId===el.dataset.id) editId=null; },
  delExam:el=>{ S.exams=S.exams.filter(x=>x.id!==el.dataset.id); },
  filter:el=>{ filter=el.dataset.v; },
  topic:el=>{ if(el.checked) S.done[el.dataset.key]=true; else delete S.done[el.dataset.key]; },
  mode:el=>setMode(el.dataset.v),
  startPause:()=>{ const T=S.timer;
    if(T.end){ T.left=remaining(); T.end=null; }
    else { try{ audio = audio || new (window.AudioContext||window.webkitAudioContext)(); audio.resume(); }catch(e){}
      T.end=Date.now()+remaining()*1000; T.left=null; } },
  resetTimer:()=>setMode(S.timer.mode),
  skip:()=>nextMode(false),
  full:()=>{ if(!full && !S.timer.end) ACTIONS.startPause(); setFull(!full); },
  toggleTheme:()=>{ S.prefs.theme = document.documentElement.getAttribute("data-mode")==="dark" ? "light" : "dark"; applyLook(); },
  pref:el=>{ S.prefs[el.dataset.k]=el.dataset.v; applyLook(); },
  askReset:()=>{ askReset=true; },
  noReset:()=>{ askReset=false; },
  doReset:()=>{ try{localStorage.removeItem(KEY);}catch(e){} S=structuredClone(DEFAULTS); askReset=false; applyLook(); location.hash="setup"; }
};
document.addEventListener("click", e=>{
  const el=e.target.closest("[data-act]");
  if(!el) return;
  if(el.dataset.act==="copyBackup"){
    const text = JSON.stringify(S), box = $("#backup");
    const manual = ()=>{ box.value=text; box.select(); $("#msg").textContent=L("Text is selected. Now copy it.","Text select ho gaya hai. Ab copy karo."); };
    try{ navigator.clipboard.writeText(text).then(()=>{ $("#msg").textContent=L("Backup copied.","Backup copy ho gaya."); }, manual); }catch(err){ manual(); }
    return;
  }
  if(el.dataset.act==="restore"){
    let next;
    try{ next = cleanBackup($("#backup").value.trim()); }
    catch(err){ $("#msg").textContent=L("This backup is not valid. Paste the full text again.","Yeh backup sahi nahi hai. Poora text dobara paste karo."); return; }
    if(!askRestore){ askRestore=true; el.textContent=L("Yes, replace current data","Haan, abhi ka data badal do"); $("#msg").textContent=L("Current data will be removed. Press the button again to confirm.","Abhi ka data hat jayega. Pakka ho to button dobara dabao."); return; }
    S=next; askRestore=false; save(); applyLook(); render(); $("#msg").textContent=L("Your data is back.","Data wapas aa gaya."); return;
  }
  ACTIONS[el.dataset.act](el);
  if(el.dataset.act!=="doReset") save();
  render();
});
// subject khula rahe jab topic tick karein
document.addEventListener("toggle", e=>{ const d=e.target.dataset?.subject; if(d===undefined) return;
  if(e.target.open) openSubject=+d; else if(openSubject===+d) openSubject=null; }, true);

document.addEventListener("change", e=>{
  const el=e.target;
  if(el.dataset.draft){
    const k=el.dataset.draft; draft[k]=el.value;
    if(k==="uni"){ const u=UNIVERSITIES[el.value]; draft.college=u.colleges[0]; draft.course=Object.keys(u.courses)[0]; }
    if(k==="program"){ draft.course=Object.keys(UNIVERSITIES[draft.uni].courses).find(c=>c.split(" ")[0]===el.value); }
    if(k==="uni"||k==="course"||k==="program") draft.sem=Math.min(draft.sem, UNIVERSITIES[draft.uni].courses[draft.course].semesters);
    if(["uni","program","course","college","year","sem","group"].includes(k)){ render(); document.getElementById(el.id)?.focus(); }
  }
  if(el.id==="timer-task"){ S.timer.task=el.value; save(); }
  if(el.dataset.pref){
    const k=el.dataset.pref;
    if(el.type==="checkbox") S.prefs[k]=el.checked;
    else { const v=Math.min(+el.max, Math.max(1, Math.round(+el.value)||DEFAULTS.prefs[k])); S.prefs[k]=v; el.value=v;
      if(k===S.timer.mode && !S.timer.end) S.timer.left=null; }
    save(); tick();
  }
});
document.addEventListener("submit", e=>{
  e.preventDefault();
  const f=e.target, d=Object.fromEntries(new FormData(f)), kind=f.dataset.form;
  if(kind==="setup"){
    const {program, other, ...rest} = draft;
    S.profile={...rest, sem:+draft.sem, year:+draft.year};
    
    save(); if(location.hash==="#home") go(); else location.hash="home";
    return;
  }
  const clean = v => v.trim();
  if(kind==="task" && clean(d.title)){
    const data={title:clean(d.title), subject:d.subject, due:d.due, pomo:Math.min(20,Math.max(0,Math.round(+d.pomo)||0))};
    if(editId) Object.assign(S.tasks.find(x=>x.id===editId), data); else S.tasks.push({id:uid(), done:false, ...data});
    editId=null; filter="open";
  }
  if(kind==="exam" && clean(d.name)) S.exams.push({id:uid(), name:clean(d.name), date:d.date, key:pkey()});
  if(kind==="topic"||kind==="subject"){
    const ex = S.extra[pkey()] || (S.extra[pkey()]={subjects:[], topics:{}});
    const all = subjects();
    if(ex.list){
      if(kind==="subject"){ const n=clean(d.s); if(n && !ex.list.some(s=>s.name===n)){ ex.list.push({name:n, topics:[]}); openSubject=ex.list.length-1; } }
      else { const s=ex.list.find(x=>x.name===f.dataset.name), t=clean(d.t); if(s && t && !s.topics.includes(t)) s.topics.push(t); }
    } else if(kind==="subject"){ const n=clean(d.s); if(n && !all.some(s=>s.name===n)){ ex.subjects.push(n); openSubject=all.length; } }
    else { const n=f.dataset.name, t=clean(d.t), s=all.find(x=>x.name===n);
      if(t && !s.topics.includes(t)) (ex.topics[n]=ex.topics[n]||[]).push(t); }
  }
  save(); render();
});

/* =====================================================================
   PYQ LIBRARY
   Papers aapke browser mein (S.lib) save hote hain. Sabko dikhane ke liye
   "library.json" file app ke saath upload karo (Manage screen dekho).
   ===================================================================== */
const TAGS = {
  imp: ["Most Important","Important","Regular"],
  types: ["Conceptual","Numerical","Definition","Diagram Based","Comparison","Short Answer","Long Answer","Derivation","Application Based"],
  pattern: ["Repeated","Frequently Asked","New Pattern","High Weightage"]
};
const SAMPLE_PAPER = {id:"sample", sample:true, status:"published", uni:"mdu", course:"B.Tech CSE", sem:3, subject:"Basics of Electronics",
  year:2025, session:"Dec", code:"SAMPLE-000", duration:"3 hours", marks:20, instructions:"Question 1 is compulsory. Attempt one question from Section B.",
  sections:[{id:"ss1", title:"Section A", questions:[{id:"sq1", no:"1", text:"Answer the following:", marks:0, subs:[
      {id:"sa", no:"a", text:"Define a semiconductor.", marks:2},{id:"sb", no:"b", text:"Draw the symbol of a PN junction diode.", marks:2},{id:"sc", no:"c", text:"Differentiate between LED and photodiode.", marks:2}]}]},
    {id:"ss2", title:"Section B", questions:[{id:"sq2", no:"2", text:"Explain the working of a PN junction diode with a neat diagram.", marks:7, subs:[]},
      {id:"sq3", no:"3", text:"Explain the operation of an SR flip-flop.", marks:7, subs:[], or:true}]}]};

let lib = {shared:{papers:[], syllabus:{}}, loading:false, msg:"", open:null, ed:null, pick:new Set(), sort:"new",
  f:{text:"", uni:"", course:"", branch:"", sem:"", subject:"", year:"", topic:"", imp:"", type:"", pattern:"", saved:false}, insight:"", jump:null};

/* ---------- data ---------- */
const low = s => String(s||"").trim().toLowerCase();
const uniq = a => [...new Set(a.filter(x=>x!==""&&x!=null))];
const program = c => String(c).split(" ")[0];
const branchOf = c => String(c).split(" ").slice(1).join(" ");
function allPapers(){
  const mine = S.lib.papers, ids = new Set(mine.map(p=>p.id));
  return [...mine, ...lib.shared.papers.filter(p=>!ids.has(p.id))];
}
// students ko sirf published papers dikhte hain
function published(){
  const list = allPapers().filter(p=>p.status==="published");
  return list;
}
const realPapers = () => published().filter(p=>!p.sample);
const findPaper = id => allPapers().find(p=>p.id===id) || (id==="sample"?SAMPLE_PAPER:null);
// har question aur subquestion alag item
function items(papers, withParents){
  const out=[];
  papers.forEach(p=>p.sections.forEach(s=>s.questions.forEach(q=>{
    if(!q.subs.length || withParents) out.push({p, s, q, x:q, label:"Q"+q.no});
    q.subs.forEach(u=>out.push({p, s, q, x:u, parent:q, label:"Q"+q.no+" ("+u.no+")"}));
  })));
  return out;
}
const tagsOf = x => ({imp:"", types:[], pattern:[], topics:[], ...x.tags});
const paperMarks = p => p.sections.reduce((a,s)=>a+s.questions.reduce((b,q)=>b+(q.marks||q.subs.reduce((c,u)=>c+(u.marks||0),0)),0),0);
const examName = p => (p.session?p.session+" ":"")+p.year;

/* ---------- repeated / similar ---------- */
const norm = t => low(t).replace(/[^a-z0-9ऀ-ॿ]+/g," ").trim();
const STOP = new Set("a an the of in on and or to with its is are be what why how explain define describe discuss write short note notes draw give state neat diagram following answer for between detail brief working operation".split(" "));
const words = t => new Set(norm(t).split(" ").filter(w=>w.length>1 && !STOP.has(w)));
function alike(a,b){
  const A=words(a), B=words(b); if(A.size<2||B.size<2) return 0;
  let n=0; A.forEach(w=>{ if(B.has(w)) n++; });
  return n/(A.size+B.size-n);
}
function repeats(it, pool){
  const exact=[], similar=[], me=norm(it.x.text);
  pool.forEach(o=>{
    if(o.p.id===it.p.id || low(o.p.subject)!==low(it.p.subject) || !me) return;
    if(norm(o.x.text)===me) exact.push(o); else if(alike(o.x.text,it.x.text)>=.6) similar.push(o);
  });
  const exams = new Set([it, ...exact].map(o=>examName(o.p))).size;
  return {exact, similar, exams};
}

/* ---------- syllabus topics ---------- */
const sylKey = (uniId, courseName, sem) => [uniId, courseName, sem].join("|");
const customSyllabus = (uniId, courseName, sem) => S.lib.syllabus[sylKey(uniId,courseName,sem)] || lib.shared.syllabus[sylKey(uniId,courseName,sem)];
function topicsFor(paper){
  const out=[];
  const add = list => (list||[]).forEach(s=>{ if(low(s.name)===low(paper.subject)) s.topics.forEach(t=>out.push(t.replace(/^(unit|module)\s*[\divx]+\s*[:.\-]\s*/i,""))); });
  add(customSyllabus(paper.uni, paper.course, paper.sem));
  Object.values(S.lib.syllabus).forEach(add); Object.values(lib.shared.syllabus).forEach(add);
  allPapers().filter(p=>low(p.subject)===low(paper.subject)).forEach(p=>items([p],true).forEach(i=>out.push(...tagsOf(i.x).topics)));
  // "A, B, C" wali line ko alag topics banao
  return uniq(out.flatMap(t=>t.split(/[,;|]/).map(s=>s.trim())));
}
function allSubjects(){
  const out=[];
  Object.values(S.lib.syllabus).concat(Object.values(lib.shared.syllabus)).forEach(l=>l.forEach(s=>out.push(s.name)));
  Object.values(UNIVERSITIES).forEach(u=>Object.values(u.courses).forEach(c=>Object.values(c.subjects).forEach(l=>out.push(...l))));
  allPapers().forEach(p=>out.push(p.subject));
  return uniq(out).sort();
}

/* ---------- smart suggestions (rules hain, AI nahi) ---------- */
function suggest(it, paper, pool){
  const t=low(it.x.text), m=it.x.marks||0, types=[];
  const has = re => re.test(t);
  if(has(/\b(define|what do you mean|state the)\b/)) types.push("Definition");
  if(has(/\b(calculate|compute|find the|determine|solve|evaluate)\b/)) types.push("Numerical");
  if(has(/\b(draw|diagram|sketch|block diagram)\b/)) types.push("Diagram Based");
  if(has(/\b(differentiate|distinguish|compare|difference between)\b/)) types.push("Comparison");
  if(has(/\b(derive|prove|show that|obtain the expression)\b/)) types.push("Derivation");
  if(has(/\b(design|implement|write a program|write an algorithm|apply|case study)\b/)) types.push("Application Based");
  if(has(/\b(explain|why|how does|describe|discuss|what is)\b/)) types.push("Conceptual");
  if(m && m<=3) types.push("Short Answer");
  if(m>=7) types.push("Long Answer");
  const qw=words(it.x.text);
  const topics=topicsFor(paper).filter(topic=>{ const w=[...words(topic)]; return w.length && w.filter(x=>qw.has(x)).length >= Math.ceil(w.length*.6); }).slice(0,3);
  const r=repeats({...it, p:paper}, pool), pattern=[];
  if(r.exams>=2) pattern.push("Repeated");
  if(r.exams>=3) pattern.push("Frequently Asked");
  if(m>=8) pattern.push("High Weightage");
  const imp = r.exams>=3 ? "Most Important" : r.exams===2 ? "Important" : "";
  return {imp, types, pattern, topics, repeat:r};
}

/* ---------- paper text <-> structure ---------- */
const MARKS = /\s*(?:\[\s*(\d+(?:\.\d+)?)\s*(?:marks?)?\s*\]|\(\s*(\d+(?:\.\d+)?)\s*marks?\s*\))\s*$/i;
function takeMarks(text){ const m=text.match(MARKS); return m ? [text.slice(0,m.index).trim(), +(m[1]||m[2])] : [text.trim(), 0]; }
function parsePaper(text){
  const sections=[], notes=[]; let sec=null, q=null, last=null, or=false;
  const need = () => { if(!sec){ sec={title:"", questions:[]}; sections.push(sec); } };
  const addSub = (no, rest) => { const [t,m]=takeMarks(rest); last={no, text:t, marks:m}; q.subs.push(last); };
  const SUB = /^(?:\(([a-z]|[ivx]{1,4})\)|([a-z]|[ivx]{1,4})\))\s*(.*)$/i;
  String(text).split("\n").forEach(raw=>{
    const line=raw.trim(); let m;
    if(!line) return;
    if(line.length<60 && /^(section|part|unit)\s*[-–:]?\s*([a-z]|\d+|[ivx]+)\b/i.test(line)){ sec={title:line, questions:[]}; sections.push(sec); q=last=null; return; }
    if(/^\(?or\)?$/i.test(line)){ or=true; return; }
    if((m=line.match(/^(?:Q(?:uestion)?\s*\.?\s*(\d+)|(\d{1,2})(?=[.)](?:\s|$)))\s*[.):\-]?\s*(.*)$/i))){
      need(); q={no:m[1]||m[2], text:"", marks:0, subs:[], or}; or=false; sec.questions.push(q); last=q;
      const inner=m[3].match(SUB);
      if(inner) addSub(inner[1]||inner[2], inner[3]); else [q.text,q.marks]=takeMarks(m[3]);
      return;
    }
    if(q && (m=line.match(SUB))){ addSub(m[1]||m[2], m[3]); return; }
    if(last){ const [t,mk]=takeMarks(line); last.text=(last.text?last.text+"\n":"")+t; if(mk) last.marks=mk; return; }
    notes.push(line.replace(/^(instructions?|note)\s*:\s*/i,""));
  });
  return {instructions:notes.join("\n"), sections};
}
function paperToText(p){
  const mk = x => x.marks ? " ["+x.marks+"]" : "";
  const out = p.instructions ? p.instructions.split("\n").map(l=>"Note: "+l) : [];
  p.sections.forEach(s=>{ out.push(""); if(s.title) out.push(s.title);
    s.questions.forEach(q=>{ if(q.or) out.push("OR"); out.push("Q"+q.no+". "+q.text+mk(q)); q.subs.forEach(u=>out.push("("+u.no+") "+u.text+mk(u))); });
  });
  return out.join("\n").trim();
}
// text dobara padhne par purani id aur tags bachao (bookmarks na tooten)
function keepIds(parsed, old){
  const byText=new Map(), byPos=new Map(), used=new Set();
  const walk=(secs, fn)=>secs.forEach((s,si)=>s.questions.forEach(q=>{ fn(q, si+"|"+q.no); q.subs.forEach(u=>fn(u, si+"|"+q.no+"|"+u.no)); }));
  walk(old, (x,pos)=>{ byText.set(norm(x.text)+"#"+x.no, x); byPos.set(pos, x); });
  const give=(x, prev)=>{ if(prev && !used.has(prev.id)){ x.id=prev.id; x.tags=prev.tags; used.add(prev.id); } };
  walk(parsed, x=>give(x, byText.get(norm(x.text)+"#"+x.no)));
  walk(parsed, (x,pos)=>{ if(!x.id) give(x, byPos.get(pos)); if(!x.id) x.id=uid(); });
  parsed.forEach((s,i)=>{ s.id = old[i]?.id || uid(); });
  return parsed;
}

/* ---------- safe import ---------- */
const okId = x => typeof x==="string" && /^[a-z0-9]{1,40}$/.test(x);
const num0 = v => { const n=Number(v); return Number.isFinite(n)&&n>0 ? n : 0; };
const strs = a => Array.isArray(a) ? a.map(String) : [];
function cleanItem(x){
  const t=x.tags||{};
  return {id:okId(x.id)?x.id:uid(), no:String(x.no||""), text:String(x.text||""), marks:num0(x.marks),
    tags:{imp:TAGS.imp.includes(t.imp)?t.imp:"", types:strs(t.types).filter(v=>TAGS.types.includes(v)), pattern:strs(t.pattern).filter(v=>TAGS.pattern.includes(v)), topics:strs(t.topics)}};
}
function cleanPaper(p){
  if(!p || !Array.isArray(p.sections)) throw new Error("bad paper");
  return {id:okId(p.id)?p.id:uid(), status:p.status==="published"?"published":"draft", contributed:!!p.contributed,
    uni:Object.hasOwn(UNIVERSITIES,p.uni)?p.uni:"mdu", course:String(p.course||"B.Tech CSE (Core)"), sem:num0(p.sem)||1, subject:String(p.subject||""),
    year:num0(p.year), session:String(p.session||""), code:String(p.code||""), duration:String(p.duration||""), marks:num0(p.marks), instructions:String(p.instructions||""),
    sections:p.sections.map(s=>({id:okId(s.id)?s.id:uid(), title:String(s.title||""),
      questions:(s.questions||[]).map(q=>({...cleanItem(q), or:!!q.or, subs:(q.subs||[]).map(cleanItem)}))}))};
}
function cleanSyllabus(o){
  return Object.fromEntries(Object.entries(o||{}).map(([k,l])=>[String(k), (Array.isArray(l)?l:[]).map(s=>({name:String(s.name), topics:strs(s.topics)}))]));
}
const cleanLib = o => ({papers:(o?.papers||[]).map(cleanPaper), syllabus:cleanSyllabus(o?.syllabus)});
function cleanBm(o){
  return {papers:strs(o?.papers).filter(okId), q:strs(o?.q).filter(okId),
    cols:(o?.cols||[]).filter(c=>okId(c.id)).map(c=>({id:c.id, name:String(c.name), items:strs(c.items).filter(okId)}))};
}
// Netlify wali shared library
function loadShared(){
  if(!location.protocol.startsWith("http") || !document.querySelector('link[rel="manifest"]')) return;
  lib.loading=true;
  fetch("library.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(o=>{
    if(o){ const c=cleanLib(o); lib.shared={papers:c.papers.filter(p=>p.status==="published"), syllabus:c.syllabus}; }
  }).catch(()=>{ lib.msg=L("The shared library could not be loaded.","Shared library load nahi ho payi."); })
   .finally(()=>{ lib.loading=false; if(S.profile) render(); });
}

/* ---------- small UI pieces ---------- */
const PAW = '<svg class="paw" viewBox="0 0 24 24" aria-label="Saved"><circle cx="5" cy="10" r="2.4"/><circle cx="9.5" cy="5.5" r="2.4"/><circle cx="14.500" cy="5.500" r="2.400"/><circle cx="19" cy="10" r="2.400"/><path d="M12 11c-3.500 0-6.500 3.500-6.500 6.200 0 2.800 3 2 6.500 2s6.500.8 6.500-2c0-2.700-3-6.200-6.500-6.200z"/></svg>';
const tabs = () => `<nav class="tabs" aria-label="PYQ sections" style="position:static;border:0;background:none;padding:0 0 4px;justify-content:flex-start">${[["pyq","Papers"],["pyq-explore","Explorer"],["pyq-saved",L("Bookmarks","Saved")],["pyq-important","Important"],["pyq-drive","Drive"],["pyq-insights","Insights"],["pyq-manage",S.prefs.admin?"Manage":L("Contribute","Paper bhejo")]].map(([h,l])=>`<a href="#${h}" ${route===h?'aria-current="page"':""}>${l}</a>`).join("")}</nav>`;
const head = title => `<h1>${title}</h1>${tabs()}${lib.msg?`<p class="card" role="status">${esc(lib.msg)}</p>`:""}${lib.loading?'<div class="skeleton" aria-label="Loading"></div>':""}`;
const empty = text => `<section class="card" style="align-items:center;text-align:center">${cat("sleep")}<p class="muted">${text}</p></section>`;
const option = (list, sel, first) => (first!=null?`<option value="">${first}</option>`:"")+list.map(v=>{const [val,lab]=Array.isArray(v)?v:[v,v]; return `<option value="${esc(val)}" ${String(val)===String(sel)?"selected":""}>${esc(lab)}</option>`;}).join("");
const chips = x => { const t=tagsOf(x); return [t.imp&&t.imp!=="Regular"?`<span class="chip hot">${t.imp}</span>`:t.imp?`<span class="chip">${t.imp}</span>`:"",
  ...t.pattern.map(v=>`<span class="chip hot">${v}</span>`), ...t.types.map(v=>`<span class="chip">${v}</span>`), ...t.topics.map(v=>`<span class="chip">${esc(v)}</span>`)].join(""); };
const isSavedQ = id => S.bm.q.includes(id);

function colPicker(id){
  return `<div class="chips">${S.bm.cols.map(c=>`<button class="chip" data-act="toCol" data-col="${c.id}" data-id="${id}" aria-pressed="${c.items.includes(id)}">${esc(c.name)}</button>`).join("")||`<span class="muted">${L("Make collections on the Bookmarks tab.","Saved tab mein collection banao.")}</span>`}</div>`;
}
function repeatText(it, pool){
  if(it.p.sample) return L("Sample paper, so no repetition data.","Sample paper hai, repetition data nahi.");
  const r=repeats(it,pool), link=o=>`<button class="chip" data-act="openQ" data-p="${o.p.id}" data-id="${o.x.id}">${esc(examName(o.p))} ${o.label}</button>`;
  if(!r.exact.length && !r.similar.length) return L("No repeat found in the papers added so far.","Ab tak ke papers mein repeat nahi mila.");
  return `${r.exact.length?`<div class="chips"><b>${L("Exact same in","Bilkul same")}:</b>${r.exact.map(link).join("")}</div>`:""}${r.similar.length?`<div class="chips"><b>${L("Similar (not the same)","Milta julta")}:</b>${r.similar.map(link).join("")}</div>`:""}`;
}
function qCard(it, pool){
  const t=tagsOf(it.x);
  return `<section class="card qcard">
    <p class="wrapany"><b>${it.parent&&it.parent.text?`<span class="muted">${esc(it.parent.text)}<br></span>`:""}${esc(it.x.text)}</b></p>
    <p class="muted">${esc(it.p.subject)} · ${esc(examName(it.p))} · ${esc(it.s.title||"")} ${it.label}${it.x.marks?" · "+it.x.marks+" marks":""}${it.p.sample?" · SAMPLE":""}</p>
    <div class="chips">${chips(it.x)}</div>
    <div class="row"><button class="btn small ${isSavedQ(it.x.id)?"saved":""}" data-act="bmQ" data-id="${it.x.id}" aria-pressed="${isSavedQ(it.x.id)}">${isSavedQ(it.x.id)?PAW+" Saved":"Bookmark"}</button>
      <button class="btn small main" data-act="openQ" data-p="${it.p.id}" data-id="${it.x.id}">${L("Open in paper","Paper mein dekho")}</button></div></section>`;
}

/* ---------- Paper View ---------- */
function sheet(p, live){
  const pool = live ? [] : items(realPapers(), true);
  const line = (q, u) => {
    const x=u||q, it={p, q, x, s:null, parent:u?q:null, label:"Q"+q.no+(u?" ("+u.no+")":"")}, open=!live && lib.open===x.id, t=tagsOf(x);
    const total = x.marks;   // sirf wahi marks jo paper mein likhe hain
    return `<button type="button" class="ql ${u?"sub":""} ${lib.jump===x.id?"flash":""}" id="q-${x.id}" ${live?"disabled style='color:inherit'":`data-act="openPanel" data-id="${x.id}" aria-expanded="${open}"`}>
        <b>${u?"("+esc(u.no)+")":"Q"+esc(q.no)+"."}</b><span class="txt">${esc(x.text)} ${!live&&isSavedQ(x.id)?PAW:""}</span><span class="mk">${total?"["+total+"]":""}</span></button>
      ${open?`<div class="panel"><div class="row"><button class="btn small ${isSavedQ(x.id)?"saved":""}" data-act="bmQ" data-id="${x.id}" aria-pressed="${isSavedQ(x.id)}">${isSavedQ(x.id)?PAW+" Saved":"Bookmark"}</button></div>
        <div><b>Topic:</b> ${t.topics.map(esc).join(", ")||L("not tagged","tag nahi hua")}</div>
        <div><b>Importance:</b> ${t.imp||L("not tagged","tag nahi hua")}</div>
        <div><b>${L("Question type","Sawal ka type")}:</b> ${t.types.join(", ")||L("not tagged","tag nahi hua")}</div>
        ${t.pattern.length?`<div><b>Pattern:</b> ${t.pattern.join(", ")}</div>`:""}
        <div>${repeatText(it,pool)}</div><b>Collections</b>${colPicker(x.id)}</div>`:""}`;
  };
  return `<article class="sheet">
    <header><h2>${esc(UNIVERSITIES[p.uni].name.toUpperCase())}</h2><div>${esc(p.course)}, Semester ${p.sem}</div><h3>${esc(p.subject||"Subject")}</h3>
      <div>${L("Examination","Examination")}: ${esc(examName(p))}${p.code?" · Paper code: "+esc(p.code):""}</div></header>
    <div class="meta"><span>Time: ${esc(p.duration||"-")}</span><span>Maximum marks: ${p.marks||"-"}</span></div>
    ${p.instructions?`<div class="wrapany"><b>Instructions:</b> ${esc(p.instructions)}</div>`:""}
    ${p.sections.map((s,i)=>`${s.title?`<div class="sec" id="sec-${i}">${esc(s.title)}</div>`:`<div id="sec-${i}"></div>`}
      ${s.questions.map(q=>`${q.or?'<div class="or">OR</div>':""}${line(q)}${q.subs.map(u=>line(q,u)).join("")}`).join("")}`).join("")}
  </article>`;
}

/* ---------- screens ---------- */
Object.assign(SCREENS, {
  pyq(){
    const f=lib.f, list=published().filter(p=>(!f.course||program(p.course)===f.course) && (!f.branch||branchOf(p.course)===f.branch) && (!f.sem||p.sem==f.sem) && (!f.subject||p.subject===f.subject) && (!f.year||p.year==f.year)
      && (!f.uni||p.uni===f.uni) && (!f.text || low([p.subject,p.code,examName(p),p.course].join(" ")).includes(low(f.text))));
    list.sort((a,b)=> lib.sort==="az" ? a.subject.localeCompare(b.subject) : lib.sort==="old" ? a.year-b.year : b.year-a.year);
    return `${head("PYQ Library")}${filterBar(["uni","course","branch","sem","subject","year"])}
      <label>Sort<select id="lib-sort">${option([["new",L("Newest first","Naye pehle")],["old",L("Oldest first","Purane pehle")],["az","Subject A-Z"]], lib.sort)}</select></label>
      <div id="results" class="stack">${list.length?list.map(paperCard).join(""):empty(L("No papers match.","Koi paper nahi mila."))}</div>`;
  },
  "pyq-explore"(){
    return `${head("Question Explorer")}${filterBar(["uni","course","branch","sem","subject","year","topic","imp","type","pattern","saved"])}<div id="results" class="stack">${explorerResults()}</div>`;
  },
  "pyq-saved"(){
    const pool=items(published(),true), papers=published().filter(p=>S.bm.papers.includes(p.id));
    const saved=pool.filter(i=>isSavedQ(i.x.id));
    return `${head("Bookmarks")}
      <h2>Papers</h2>${papers.length?papers.map(paperCard).join(""):empty(L("No saved papers yet. Open a paper and tap Save paper.","Abhi koi paper save nahi. Paper kholkar Save paper dabao."))}
      <h2>Collections</h2>
      <form class="card" data-lform="col"><div class="row"><input style="flex:1" name="name" id="col-name" required maxlength="40" placeholder="${L("e.g. End-term revision","Jaise: End-term revision")}" aria-label="Collection name"><button class="btn main">${L("Create","Banao")}</button></div></form>
      ${S.bm.cols.map(c=>{const inside=pool.filter(i=>c.items.includes(i.x.id)); return `<details class="card" data-keep="${c.id}" ${lib.openCol===c.id?"open":""}><summary>${esc(c.name)} <span class="muted">${inside.length}</span></summary><div class="stack" style="margin-top:10px">${inside.map(i=>qCard(i,pool)+`<button class="btn small" data-act="toCol" data-col="${c.id}" data-id="${i.x.id}">${L("Remove from collection","Collection se hatao")}</button>`).join("")||`<p class="muted">${L("Empty. Add questions using the buttons below each saved question.","Khali hai. Saved sawal ke neeche se add karo.")}</p>`}<button class="btn small" data-act="delCol" data-id="${c.id}">${L("Delete collection","Collection delete")}</button></div></details>`}).join("")}
      <h2>${L("Saved questions","Saved sawal")}</h2>
      ${saved.length?saved.map(i=>qCard(i,pool)+(S.bm.cols.length?`<div>${colPicker(i.x.id)}</div>`:"")).join(""):empty(L("No saved questions yet.","Abhi koi sawal save nahi."))}`;
  },
  "pyq-important"(){
    const pool=items(realPapers(),false), seen=new Set();
    const list=pool.filter(i=>{ const t=tagsOf(i.x), r=repeats(i,pool); const k=low(i.p.subject)+"|"+norm(i.x.text);
      if(seen.has(k) || !(t.imp==="Most Important"||t.imp==="Important"||r.exams>=2)) return false; seen.add(k); i.exams=r.exams; i.rank=(t.imp==="Most Important"?100:t.imp==="Important"?50:0)+r.exams; return true; })
      .sort((a,b)=>a.p.subject.localeCompare(b.p.subject)||b.rank-a.rank);
    return `${head("Important Questions")}<p class="muted">${L("Questions you tagged as important, or that appear in 2 or more exams in this library. This is not a prediction.","Jo aapne important tag kiye, ya library mein 2+ exams mein aaye. Yeh prediction nahi hai.")}</p>
      ${list.length?list.map(i=>`${i.exams>=2?`<span class="tag">${L("Seen in "+i.exams+" exams",i.exams+" exams mein aaya")}</span>`:""}${qCard(i,pool)}`).join(""):empty(L("Nothing here yet. Add more papers and tag questions.","Abhi kuch nahi. Aur papers add karke tag karo."))}`;
  },
  "pyq-insights"(){
    const papers=realPapers(), subs=uniq(papers.map(p=>p.subject)).sort();
    if(!subs.length) return head("PYQ Insights")+empty(L("Insights appear after you publish real papers. The sample paper is not counted.","Real papers publish karne ke baad insights banenge. Sample paper nahi gina jata."));
    if(!subs.includes(lib.insight)) lib.insight=subs[0];
    const mine=papers.filter(p=>p.subject===lib.insight), list=items(mine,false), all=items(papers,false);
    const count=(keys)=>{ const m=new Map(); keys.forEach(k=>m.set(k,(m.get(k)||0)+1)); return [...m]; };
    const bars=(data,none)=>{ const max=Math.max(1,...data.map(d=>d[1])); return data.length?data.map(([k,v])=>`<div class="meter"><span>${esc(k)}</span><div class="bar"><i style="width:${v*100/max}%"></i></div><b>${v}</b></div>`).join(""):`<p class="muted">${none}</p>`; };
    const card=(t,body)=>`<section class="card"><h2>${t}</h2>${body}</section>`, untagged=L("Tag questions to see this.","Sawal tag karne par dikhega.");
    const seen=new Set(), rep=list.map(i=>({i, n:repeats(i,all).exams})).filter(r=>{ const k=norm(r.i.x.text); if(r.n<2||seen.has(k)) return false; seen.add(k); return true; }).sort((a,b)=>b.n-a.n).slice(0,8);
    const exams=uniq(mine.map(examName)).length, saved=list.filter(i=>isSavedQ(i.x.id));
    return `${head("PYQ Insights")}<label>Subject<select id="lib-insight">${option(subs, lib.insight)}</select></label>
      ${exams<3?`<p class="card">${L(`Only ${exams} ${exams===1?"exam":"exams"} added for this subject. That is too little to show a real pattern.`,`Is subject ke sirf ${exams} exam hain. Pattern batane ke liye kam hain.`)}</p>`:""}
      <section class="card"><div class="row between"><div><span class="big">${mine.length}</span> papers</div><div><span class="big">${list.length}</span> questions</div></div></section>
      ${card("Year-wise questions", bars(count(list.map(i=>String(i.p.year))).sort(), "-"))}
      ${card("Topic-wise questions", bars(count(list.flatMap(i=>tagsOf(i.x).topics)).sort((a,b)=>b[1]-a[1]), untagged))}
      ${card("Repeated questions", rep.length?rep.map(r=>`<div class="item"><span class="grow">${esc(r.i.x.text)}<br><span class="muted">${r.n} exams</span></span><button class="btn small" data-act="openQ" data-p="${r.i.p.id}" data-id="${r.i.x.id}">Open</button></div>`).join(""):`<p class="muted">${L("No exact repeats found yet.","Abhi koi exact repeat nahi mila.")}</p>`)}
      ${card("Marks distribution", bars(count(list.map(i=>i.x.marks?i.x.marks+" marks":"Not set")).sort((a,b)=>parseFloat(a[0])-parseFloat(b[0])), "-"))}
      ${card("Question types", bars(count(list.flatMap(i=>tagsOf(i.x).types)).sort((a,b)=>b[1]-a[1]), untagged))}
      ${card(L("Your bookmarked questions","Aapke saved sawal"), saved.map(i=>`<p class="wrapany">${esc(i.x.text)}</p>`).join("")||`<p class="muted">${L("None yet. Counting bookmarks across all students needs accounts and a server.","Abhi koi nahi. Sab students ke bookmarks ginne ke liye account aur server chahiye.")}</p>`)}`;
  },
  paper(){
    const p=findPaper(lib.paper);
    if(!p || (p.status!=="published" && !S.prefs.admin)) return head("PYQ Library")+(lib.loading?"":empty(L("This paper is not available.","Yeh paper available nahi hai.")));
    const list=published(), i=list.findIndex(x=>x.id===p.id), saved=S.bm.papers.includes(p.id);
    return `<div class="row between"><a class="btn small" href="#pyq">← Papers</a><button class="btn small ${saved?"saved":""}" data-act="bmPaper" data-id="${p.id}" aria-pressed="${saved}">${saved?PAW+" Saved":L("Save paper","Paper save karo")}</button></div>
      <p class="muted"><span class="tag">${p.sample?"SAMPLE, not a real paper":L("Typed copy, not official","Type ki hui copy, official nahi")}</span> ${L("Tap any question for options.","Option ke liye sawal par tap karo.")}</p>
      ${p.sections.length>1?`<div class="chips">${p.sections.map((s,n)=>`<button class="chip" data-act="jumpSec" data-i="${n}">${esc(s.title||"Part "+(n+1))}</button>`).join("")}</div>`:""}
      ${sheet(p)}
      <div class="row between">${i>0?`<a class="btn small" href="#paper-${list[i-1].id}">← ${L("Previous","Pichla")}</a>`:"<span></span>"}${i>=0&&i<list.length-1?`<a class="btn small" href="#paper-${list[i+1].id}">${L("Next","Agla")} →</a>`:""}</div>`;
  }
});
function paperCard(p){
  return `<a class="card paper-card" href="#paper-${p.id}"><div class="row between"><h3 class="grow">${esc(p.subject)}</h3>${S.bm.papers.includes(p.id)?PAW:""}${p.sample?'<span class="tag">Sample</span>':""}</div>
    <p>${esc(examName(p))}${p.code?" · "+esc(p.code):""}</p><p class="muted">${esc(p.course)} · Sem ${p.sem} · ${p.marks||"-"} marks · ${esc(p.duration||"-")} · ${items([p],false).length} questions</p></a>`;
}
function filterBar(keys){
  const papers=published(), pool=items(papers,false), f=lib.f;
  const lists={
    uni:["University", uniq(papers.map(p=>p.uni)).map(k=>[k,UNIVERSITIES[k].name])], course:["Course", uniq(papers.map(p=>program(p.course)))], branch:["Branch", uniq(papers.map(p=>branchOf(p.course)))],
    sem:["Semester", uniq(papers.map(p=>p.sem)).sort()], subject:["Subject", uniq(papers.map(p=>p.subject)).sort()], year:["Year", uniq(papers.map(p=>p.year)).sort().reverse()],
    topic:["Topic", uniq(pool.flatMap(i=>tagsOf(i.x).topics)).sort()], imp:["Importance", TAGS.imp], type:["Question type", TAGS.types], pattern:["Exam pattern", TAGS.pattern]};
  const active=keys.filter(k=>f[k]).length;
  return `<input id="lib-search" type="search" value="${esc(f.text)}" placeholder="${L("Search","Dhoondho")}" aria-label="Search">
    <details class="card" data-filters ${lib.showFilters?"open":""}><summary>Filters${active?" ("+active+")":""}</summary><div class="two" style="margin-top:10px">
    ${keys.filter(k=>lists[k]).map(k=>`<label>${lists[k][0]}<select id="f-${k}" data-f="${k}">${option(lists[k][1], f[k], "All")}</select></label>`).join("")}</div>
    ${keys.includes("saved")?`<div class="item"><label><input type="checkbox" data-f="saved" id="f-saved" ${f.saved?"checked":""}><span>${L("Bookmarked only","Sirf saved")}</span></label></div>`:""}
    <button class="btn small" data-act="clearFilters" style="margin-top:8px">${L("Clear filters","Filters hatao")}</button></details>`;
}
function explorerResults(){
  const f=lib.f, pool=items(published(),false);
  const list=pool.filter(i=>{ const t=tagsOf(i.x), p=i.p;
    return (!f.uni||p.uni===f.uni) && (!f.course||program(p.course)===f.course) && (!f.branch||branchOf(p.course)===f.branch) && (!f.sem||p.sem==f.sem) && (!f.subject||p.subject===f.subject) && (!f.year||p.year==f.year)
      && (!f.topic||t.topics.includes(f.topic)) && (!f.imp||t.imp===f.imp) && (!f.type||t.types.includes(f.type)) && (!f.pattern||t.pattern.includes(f.pattern)) && (!f.saved||isSavedQ(i.x.id))
      && (!f.text || low([i.x.text, i.parent?.text, p.subject, p.year, ...t.topics].join(" ")).includes(low(f.text))); });
  return `<p class="muted">${list.length} ${L(list.length===1?"question":"questions","sawal")}</p>${list.slice(0,100).map(i=>qCard(i,pool)).join("")||empty(L("No questions match.","Koi sawal nahi mila."))}${list.length>100?`<p class="muted">${L("Showing the first 100. Use filters to narrow down.","Pehle 100 dikh rahe hain. Filter lagao.")}</p>`:""}`;
}

/* ---------- actions ---------- */
const flip = (list, v) => list.includes(v) ? list.filter(x=>x!==v) : [...list, v];
function note(msg){ lib.msg=msg; }
Object.assign(ACTIONS, {
  bmQ:el=>{ const id=el.dataset.id; S.bm.q=flip(S.bm.q,id); if(!S.bm.q.includes(id)) S.bm.cols.forEach(c=>c.items=c.items.filter(x=>x!==id)); },
  bmPaper:el=>{ S.bm.papers=flip(S.bm.papers, el.dataset.id); },
  toCol:el=>{ const c=S.bm.cols.find(x=>x.id===el.dataset.col), id=el.dataset.id; c.items=flip(c.items,id); if(c.items.includes(id) && !isSavedQ(id)) S.bm.q.push(id); },
  delCol:el=>{ S.bm.cols=S.bm.cols.filter(c=>c.id!==el.dataset.id); },
  openPanel:el=>{ lib.open = lib.open===el.dataset.id ? null : el.dataset.id; lib.jump=null; },
  openQ:el=>{ lib.jump=el.dataset.id; lib.open=el.dataset.id; const h="paper-"+el.dataset.p; if(location.hash==="#"+h) setTimeout(scrollJump,30); else location.hash=h; },
  jumpSec:el=>{ setTimeout(()=>document.getElementById("sec-"+el.dataset.i)?.scrollIntoView({behavior:"smooth"}),30); },
  clearFilters:()=>{ Object.keys(lib.f).forEach(k=>lib.f[k]= k==="saved"?false:""); }
});
function scrollJump(){ if(lib.jump) document.getElementById("q-"+lib.jump)?.scrollIntoView({block:"center"}); }
document.addEventListener("input", e=>{
  if(e.target.id!=="lib-search") return;
  lib.f.text=e.target.value;
  const box=$("#results"); if(!box) return;
  if(route==="pyq-explore") box.innerHTML=explorerResults();
  else { const tmp=document.createElement("div"); tmp.innerHTML=SCREENS.pyq(); box.innerHTML=tmp.querySelector("#results").innerHTML; }
});
document.addEventListener("change", e=>{
  const el=e.target;
  if(el.dataset.f){ lib.f[el.dataset.f] = el.type==="checkbox" ? el.checked : el.value; render(); document.getElementById(el.id)?.focus(); }
  if(el.id==="lib-sort"){ lib.sort=el.value; render(); }
  if(el.id==="lib-insight"){ lib.insight=el.value; render(); }
});
document.addEventListener("toggle", e=>{ const d=e.target;
  if(d.dataset?.filters!==undefined) lib.showFilters=d.open;
  if(d.dataset?.keep){ if(d.open) lib.openCol=d.dataset.keep; else if(lib.openCol===d.dataset.keep) lib.openCol=null; }
}, true);
document.addEventListener("submit", e=>{
  if(e.target.dataset.lform!=="col") return;
  const name=new FormData(e.target).get("name").trim();
  if(name){ const c={id:uid(), name, items:[]}; S.bm.cols.push(c); lib.openCol=c.id; save(); render(); }
});
/* ===== Manage: paper banana, syllabus, import / export ===== */
const PAPER_FORMAT = `Note: Q1 is compulsory.

Section A
Q1. Answer the following:
(a) Define a semiconductor. [2]
(b) Differentiate between LED and photodiode. [2]

Section B
Q2. Explain the working of a PN junction diode. [8]
OR
Q3. Explain the SR flip-flop. [8]`;
const PAPER_PROMPT = `Type out the attached exam question paper exactly as printed. Do not correct, shorten, translate or invent anything. If a word is unreadable, write [unclear]. Use only this plain text format:
Note: general instructions
Section A
Q1. question text [marks]
(a) sub-question text [marks]
OR
Q2. ...`;
const SYL_FORMAT = `Subject: Data Structures
Unit 1: Arrays, Linked lists
Unit 2: Stacks, Queues

Subject: Digital Electronics
Unit 1: Number systems, Logic gates`;
const SYL_PROMPT = `From the attached university syllabus, list the subjects and unit-wise topics for the semester I name. Copy from the document only; do not add topics. Use only this plain text format:
Subject: name
Unit 1: topic, topic
Unit 2: topic, topic`;

function parseSyllabus(text){
  const out=[]; let cur=null;
  String(text).split("\n").map(l=>l.trim()).filter(Boolean).forEach(line=>{
    const m=line.match(/^subject\s*[:\-]\s*(.+)$/i);
    if(m){ cur={name:m[1].trim(), topics:[]}; out.push(cur); } else if(cur) cur.topics.push(line.replace(/^[-•*]\s*/,""));
  });
  return out;
}
const syllabusToText = list => list.map(s=>"Subject: "+s.name+"\n"+s.topics.join("\n")).join("\n\n");

function newPaper(){
  const last=S.lastMeta||{};
  return {id:uid(), status:"draft", uni:"mdu", course:last.course||S.profile.course, sem:last.sem||S.profile.sem, subject:"", year:last.year||new Date().getFullYear()-1,
    session:last.session||"Dec", code:"", duration:last.duration||"3 hours", marks:last.marks||75, instructions:"", sections:[], text:""};
}
function syncText(){
  const ed=S.editing, parsed=parsePaper(ed.text);
  ed.instructions=parsed.instructions; ed.sections=keepIds(parsed.sections, ed.sections);
}
function problems(p){
  const out=[], list=items([p],true);
  if(!p.subject.trim()) out.push("Subject");
  if(!p.year) out.push("Year");
  if(!p.session.trim()) out.push("Session");
  if(!p.marks) out.push("Maximum marks");
  if(!p.duration.trim()) out.push("Time duration");
  if(!list.length) out.push(L("At least one question","Kam se kam ek sawal"));
  list.filter(i=>!i.x.text && !i.q.subs.length).forEach(i=>out.push(i.label+": "+L("question text","sawal ka text")));
  return out;
}
function warnings(p){
  const out=[], same=allPapers().find(o=>o.id!==p.id && low(o.subject)===low(p.subject) && o.year===p.year && low(o.session)===low(p.session) && o.course===p.course && low(o.code)===low(p.code));
  if(same) out.push(L("A paper with the same subject, session and code already exists.","Isi subject, session aur code ka paper pehle se hai."));
  const seen=new Map();
  items([p],false).forEach(i=>{ const k=norm(i.x.text); if(!k) return; if(seen.has(k)) out.push(seen.get(k)+" = "+i.label+": "+L("same text twice","same sawal do baar")); else seen.set(k,i.label); });
  const total=paperMarks(p);
  if(p.marks && total && total!==p.marks) out.push(L(`Question marks add up to ${total}, maximum is ${p.marks}. This is normal if there are choices.`,`Sawalon ke marks ${total} hain, maximum ${p.marks}. Choice wale paper mein yeh normal hai.`));
  return out;
}
function tagEditor(){
  const ed=S.editing, list=items([ed],true).filter(i=>!(i.x===i.q && i.q.subs.length));
  if(!list.length) return `<p class="muted">${L("Questions appear here after you type the paper.","Paper type karne ke baad sawal yahan aayenge.")}</p>`;
  const pool=items(allPapers().filter(p=>p.id!==ed.id && p.status==="published"), false);
  const topics=topicsFor(ed);
  const toggle=(i,kind,v)=>{ const t=tagsOf(i.x), on=kind==="imp"?t.imp===v:t[kind].includes(v); return `<button type="button" class="chip" data-act="tag" data-id="${i.x.id}" data-k="${kind}" data-v="${esc(v)}" aria-pressed="${on}">${esc(v)}</button>`; };
  return `<datalist id="topic-list">${topics.map(t=>`<option value="${esc(t)}">`).join("")}</datalist>
  <div class="card"><b>${L("Bulk edit","Ek saath tag")}</b><p class="muted">${lib.pick.size} ${L("selected","chune hue")}</p>
    <div class="row"><button type="button" class="btn small" data-act="pickAll">${L("Select all","Sab chuno")}</button><button type="button" class="btn small main" data-act="acceptAll">${L("Accept all suggestions","Saare suggestion maano")}</button></div>
    <select id="bulk-tag" aria-label="Bulk tag"><option value="">${L("Add a tag to selected…","Chune huon par tag lagao…")}</option>${Object.entries(TAGS).map(([k,l])=>l.map(v=>`<option value="${k}|${v}">${v}</option>`).join("")).join("")}${topics.map(v=>`<option value="topics|${esc(v)}">Topic: ${esc(v)}</option>`).join("")}</select></div>
  ${list.map(i=>{ const s=suggest(i,ed,pool), t=tagsOf(i.x), si=ed.sections.indexOf(i.s);
    const pending=[...(s.imp&&!t.imp?[["imp",s.imp]]:[]), ...s.types.filter(v=>!t.types.includes(v)).map(v=>["types",v]), ...s.pattern.filter(v=>!t.pattern.includes(v)).map(v=>["pattern",v]), ...s.topics.filter(v=>!t.topics.includes(v)).map(v=>["topics",v])]
      .filter(([k,v])=>!(ed.rejected||[]).includes(i.x.id+k+v));
    return `<details class="card" data-tagq="${i.x.id}" ${lib.tagOpen===i.x.id?"open":""}><summary>${i.label} <span class="muted">${esc(i.x.text.slice(0,60))}</span> ${pending.length?`<span class="tag">${pending.length} ${L("suggestions","suggestion")}</span>`:""}</summary>
      <div class="stack" style="margin-top:10px">
      <div class="item"><label><input type="checkbox" data-act="pick" data-id="${i.x.id}" ${lib.pick.has(i.x.id)?"checked":""}><span>${L("Select for bulk edit","Bulk edit ke liye chuno")}</span></label></div>
      ${pending.length?`<div><b>${L("Suggested (not applied yet)","Suggestion (abhi lage nahi)")}</b><div class="chips">${pending.map(([k,v])=>`<span class="chips" style="gap:0"><button type="button" class="chip suggest" data-act="tag" data-id="${i.x.id}" data-k="${k}" data-v="${esc(v)}">✓ ${esc(v)}</button><button type="button" class="chip" data-act="reject" data-key="${esc(i.x.id+k+v)}" aria-label="Reject ${esc(v)}">✕</button></span>`).join("")}</div></div>`:""}
      ${s.repeat.exact.length?`<p class="muted">${L("Exact same question in","Same sawal")}: ${s.repeat.exact.map(o=>esc(examName(o.p))).join(", ")}</p>`:""}
      ${s.repeat.similar.length?`<p class="muted">${L("Similar (check yourself)","Milta julta (khud check karo)")}: ${s.repeat.similar.map(o=>esc(examName(o.p)+": "+o.x.text.slice(0,50))).join("; ")}</p>`:""}
      <div><b>Importance</b><div class="chips">${TAGS.imp.map(v=>toggle(i,"imp",v)).join("")}</div></div>
      <div><b>Type</b><div class="chips">${TAGS.types.map(v=>toggle(i,"types",v)).join("")}</div></div>
      <div><b>Pattern</b><div class="chips">${TAGS.pattern.map(v=>toggle(i,"pattern",v)).join("")}</div></div>
      <div><b>Topics</b><div class="chips">${t.topics.map(v=>toggle(i,"topics",v)).join("")}</div><div class="row"><input style="flex:1" id="tp-${i.x.id}" list="topic-list" maxlength="60" placeholder="${L("Topic name","Topic ka naam")}" aria-label="Topic"><button type="button" class="btn small" data-act="addTopic" data-id="${i.x.id}">Add</button></div></div>
      <div class="row"><button type="button" class="btn small" data-act="moveQ" data-s="${si}" data-q="${i.s.questions.indexOf(i.q)}" data-d="-1">↑ ${L("Move up","Upar")}</button><button type="button" class="btn small" data-act="moveQ" data-s="${si}" data-q="${i.s.questions.indexOf(i.q)}" data-d="1">↓ ${L("Move down","Neeche")}</button></div>
      </div></details>`; }).join("")}
  ${ed.sections.length>1?`<div class="card"><b>${L("Section order","Section ka order")}</b>${ed.sections.map((s,n)=>`<div class="item"><span class="grow">${esc(s.title||"Part "+(n+1))}</span><button type="button" class="btn small" data-act="moveS" data-s="${n}" data-d="-1" aria-label="Up">↑</button><button type="button" class="btn small" data-act="moveS" data-s="${n}" data-d="1" aria-label="Down">↓</button></div>`).join("")}</div>`:""}`;
}
const checksHtml = () => { const p=problems(S.editing), w=warnings(S.editing);
  return `${p.length?`<p><span class="tag">${L("Missing","Baaki")}</span> ${p.map(esc).join(", ")}</p>`:`<p><span class="tag" style="background:var(--mint)">${L("Ready","Taiyar")}</span> ${items([S.editing],false).length} questions</p>`}${w.map(x=>`<p class="muted">⚠ ${esc(x)}</p>`).join("")}`; };

function editorScreen(){
  const e=S.editing, admin=S.prefs.admin;
  const field=(k,label,type="text",extra="")=>`<label>${label}<input id="p-${k}" data-p="${k}" type="${type}" value="${esc(e[k]||"")}" ${extra}></label>`;
  const courses=Object.keys(UNIVERSITIES[e.uni].courses), programs=uniq(courses.map(program)), branches=courses.filter(c=>program(c)===program(e.course)&&branchOf(c));
  return `<section class="card"><h2>1. ${L("Paper details","Paper ki details")}</h2><div class="two">
      <label>University<select id="p-uni" data-p="uni">${option(Object.entries(UNIVERSITIES).map(([k,v])=>[k,v.name]), e.uni)}</select></label>
      <label>Course<select id="p-program" data-p="program">${option(programs, program(e.course))}</select></label>
      ${branches.length?`<label>Branch<select id="p-course" data-p="course">${option(branches.map(c=>[c,branchOf(c)]), e.course)}</select></label>`:""}
      <label>Semester<select id="p-sem" data-p="sem">${option([1,2,3,4,5,6,7,8], e.sem)}</select></label>
      ${field("subject","Subject","text",'list="subject-list"')}
      ${field("year",L("Exam year","Exam ka saal"),"number")}
      <label>Session<select id="p-session" data-p="session">${option(["Dec","May","July","Special"], e.session)}</select></label>
      ${field("code","Paper code")}${field("duration","Time")}${field("marks","Maximum marks","number")}</div>
      <datalist id="subject-list">${allSubjects().map(s=>`<option value="${esc(s)}">`).join("")}</datalist></section>
    <section class="card"><h2>2. ${L("Type or paste the paper","Paper type ya paste karo")}</h2>
      <details><summary class="muted">${L("How to write it (example)","Kaise likhna hai (example)")}</summary><div class="code">${esc(PAPER_FORMAT)}</div></details>
      <button type="button" class="btn small" data-act="copyPrompt" data-v="paper">${L("Copy AI prompt to type from a photo","Photo se type karwane ka AI prompt copy karo")}</button>
      <textarea id="paper-text" class="big-text" aria-label="Paper text">${esc(e.text)}</textarea></section>
    <section class="card"><h2>3. ${L("Live preview","Preview")}</h2><div id="preview">${sheet(e,true)}</div></section>
    <h2>4. Tags</h2><p class="muted">${L("Suggestions come from simple word rules and repeats in your library, not AI. Nothing is applied until you accept it.","Suggestion simple rules aur repeat se aate hain, AI se nahi. Aapke accept kiye bina kuch nahi lagta.")}</p>
    <button type="button" class="btn small" data-act="refreshTags">${L("Refresh question list","Sawal list refresh")}</button>
    <div id="tags" class="stack">${tagEditor()}</div>
    <section class="card"><h2>5. ${admin?"Publish":L("Send to admin","Admin ko bhejo")}</h2><div id="checks">${checksHtml()}</div>
      <div class="row">${admin?`<button class="btn main" data-act="savePaper" data-v="published">Publish</button>`:`<button class="btn main" data-act="sendPaper">${L("Copy to send","Bhejne ke liye copy karo")}</button>`}
      <button class="btn" data-act="savePaper" data-v="draft">${L("Save draft","Draft save karo")}</button><button class="btn" data-act="closeEditor">${L("Close","Band karo")}</button></div></section>
    <textarea id="out-text" rows="4" hidden aria-label="Copy this"></textarea>`;
}
SCREENS["pyq-manage"] = function(){
  const admin=S.prefs.admin, title=admin?"Manage Papers":L("Contribute a paper","Paper bhejo");
  if(S.editing) return head(title)+editorScreen();
  const mine=S.lib.papers;
  const course=lib.sylCourse||S.profile.course, sem=lib.sylSem||S.profile.sem, key=sylKey("mdu",course,sem);
  const row=p=>`<div class="item"><span class="grow"><b>${esc(p.subject||"(no subject)")}</b> ${esc(examName(p))}<br><span class="muted">${esc(p.course)} · Sem ${p.sem}</span> <span class="tag" ${p.status==="published"?'style="background:var(--mint)"':""}>${p.status==="published"?"Published":p.contributed?L("Contribution, waiting","Contribution, pending"):"Draft"}</span></span>
    <div class="row"><button class="btn small" data-act="editPaper" data-id="${p.id}">Edit</button>
    ${admin?`<button class="btn small" data-act="togglePub" data-id="${p.id}">${p.status==="published"?"Unpublish":p.contributed?L("Approve","Approve"):"Publish"}</button>`:""}
    <button class="btn small" data-act="delPaper" data-id="${p.id}">${lib.sure===p.id?L("Sure? Tap again","Pakka? Dobara dabao"):p.contributed?"Reject":"Delete"}</button></div></div>`;
  return `${head(title)}
    <section class="card"><button class="btn main" data-act="addPaper">+ ${L("New paper","Naya paper")}</button>
      ${mine.length?mine.map(row).join(""):`<p class="muted">${L("No papers added yet.","Abhi koi paper add nahi hua.")}</p>`}</section>
    ${admin?`<section class="card"><h2>Syllabus</h2><div class="two"><label>Course<select id="syl-course">${option(Object.keys(UNIVERSITIES.mdu.courses), course)}</select></label><label>Semester<select id="syl-sem">${option([1,2,3,4,5,6,7,8], sem)}</select></label></div>
      <details><summary class="muted">${L("How to write it (example)","Kaise likhna hai (example)")}</summary><div class="code">${esc(SYL_FORMAT)}</div></details>
      <button class="btn small" data-act="copyPrompt" data-v="syl">${L("Copy AI prompt to convert a syllabus PDF","Syllabus PDF badalne ka AI prompt copy karo")}</button>
      <textarea id="syl-text" class="big-text" aria-label="Syllabus text">${esc(syllabusToText(S.lib.syllabus[key]||[]))}</textarea>
      <button class="btn main" data-act="saveSyl">${L("Save syllabus","Syllabus save karo")}</button></section>
    <section class="card"><h2>${L("Share with students","Students tak pahunchao")}</h2><p class="muted">${L("Download library.json, put it inside the samx-app folder, and upload the folder to Netlify. Only published papers and your syllabus go into it.","library.json download karo, samx-app folder ke andar daalo, aur folder Netlify par upload karo. Sirf published papers aur syllabus jaate hain.")}</p>
      <div class="row"><button class="btn main" data-act="downloadLib">${L("Download library.json","library.json download")}</button><button class="btn" data-act="copyLib">${L("Copy as text","Text copy karo")}</button></div></section>`:""}
    <section class="card"><h2>${admin?L("Import","Import karo"):L("Import a paper or library","Paper ya library import")}</h2><p class="muted">${admin?L("Paste a paper a student sent, or a library.json. Student papers wait here until you approve them.","Student ka bheja paper ya library.json paste karo. Approve karne tak pending rahega."):L("Paste library text shared with you.","Shared library text yahan paste karo.")}</p>
      <textarea id="import-text" rows="3" aria-label="Import text"></textarea><button class="btn" data-act="importLib">Import</button></section>
    <textarea id="out-text" rows="4" hidden aria-label="Copy this"></textarea>
    <section class="card"><div class="item"><label><input type="checkbox" data-pref="admin" id="admin-mode" ${admin?"checked":""}><span>${L("I manage this library (admin tools)","Main library manage karta hoon (admin tools)")}</span></label></div>
      <p class="muted">${L("This switch is not a password. Changes made here stay on this device until the owner uploads library.json.","Yeh password nahi hai. Yahan ke badlav isi device par rehte hain jab tak owner library.json upload na kare.")}</p></section>`;
};
const exportLib = () => {
  const map=new Map(allPapers().filter(p=>p.status==="published").map(p=>{ const {text, rejected, contributed, ...rest}=p; return [p.id,rest]; }));
  return JSON.stringify({papers:[...map.values()], syllabus:{...lib.shared.syllabus, ...S.lib.syllabus}}, null, 1);
};
function copyOut(text, done){
  const manual=()=>{ const box=$("#out-text")||$("#backup"); if(!box) return; box.hidden=false; box.value=text; box.select(); box.scrollIntoView({block:"center"}); };
  try{ navigator.clipboard.writeText(text).then(()=>{ lib.msg=done; render(); window.scrollTo(0,0); }, manual); }catch(err){ manual(); }
}
function storePaper(status){
  syncText();
  const {rejected, ...p}=S.editing; p.status=status;
  const i=S.lib.papers.findIndex(x=>x.id===p.id);
  if(i>=0) S.lib.papers[i]=p; else S.lib.papers.unshift(p);
  S.lastMeta={course:p.course, sem:p.sem, year:p.year, session:p.session, duration:p.duration, marks:p.marks};
}
const edItem = id => items([S.editing],true).find(i=>i.x.id===id).x;
function setTag(x, kind, v, force){
  const t=tagsOf(x);
  if(kind==="imp") t.imp = !force && t.imp===v ? "" : v;
  else t[kind] = force ? uniq([...t[kind], v]) : flip(t[kind], v);
  x.tags=t;
}
function suggestionsFor(){
  const ed=S.editing, pool=items(allPapers().filter(p=>p.id!==ed.id && p.status==="published"), false);
  return items([ed],true).filter(i=>!(i.x===i.q && i.q.subs.length)).map(i=>({i, s:suggest(i,ed,pool)}));
}
const move = (list,i,d) => { const j=i+d; if(j<0||j>=list.length) return; [list[i],list[j]]=[list[j],list[i]]; };
// Yeh buttons screen dobara draw karte hain, isliye pehle text padh lo
Object.assign(ACTIONS, {
  addPaper:()=>{ S.editing=newPaper(); lib.msg=""; lib.pick.clear(); window.scrollTo(0,0); },
  editPaper:el=>{ const p=structuredClone(S.lib.papers.find(x=>x.id===el.dataset.id)); p.text=p.text||paperToText(p); S.editing=p; lib.msg=""; lib.pick.clear(); window.scrollTo(0,0); },
  closeEditor:()=>{ S.editing=null; lib.msg=""; },
  savePaper:el=>{ syncText();
    if(el.dataset.v==="published" && problems(S.editing).length){ note(L("Fill the missing details first: ","Pehle yeh bharo: ")+problems(S.editing).join(", ")); window.scrollTo(0,0); return; }
    storePaper(el.dataset.v); S.editing=null; note(el.dataset.v==="published"?L("Paper published.","Paper publish ho gaya."):L("Draft saved.","Draft save ho gaya.")); window.scrollTo(0,0); },
  sendPaper:()=>{ syncText(); const p=problems(S.editing);
    if(p.length){ note(L("Fill the missing details first: ","Pehle yeh bharo: ")+p.join(", ")); window.scrollTo(0,0); return; }
    const {text, rejected, ...rest}=S.editing; const out=JSON.stringify({contribution:{...rest, status:"draft"}});
    setTimeout(()=>copyOut(out, L("Copied. Send it to the library admin on WhatsApp or email.","Copy ho gaya. Admin ko WhatsApp ya email par bhejo."))); },
  togglePub:el=>{ const p=S.lib.papers.find(x=>x.id===el.dataset.id);
    if(p.status!=="published" && problems(p).length){ note(L("Cannot publish. Missing: ","Publish nahi ho sakta. Baaki: ")+problems(p).join(", ")); return; }
    p.status=p.status==="published"?"draft":"published"; p.contributed=false; note(""); },
  delPaper:el=>{ if(lib.sure!==el.dataset.id){ lib.sure=el.dataset.id; return; } S.lib.papers=S.lib.papers.filter(p=>p.id!==el.dataset.id); lib.sure=null; },
  tag:el=>{ syncText(); setTag(edItem(el.dataset.id), el.dataset.k, el.dataset.v); },
  reject:el=>{ (S.editing.rejected=S.editing.rejected||[]).push(el.dataset.key); },
  addTopic:el=>{ const v=$("#tp-"+el.dataset.id).value.trim(); if(v){ syncText(); setTag(edItem(el.dataset.id),"topics",v,true); } },
  pick:el=>{ if(el.checked) lib.pick.add(el.dataset.id); else lib.pick.delete(el.dataset.id); },
  pickAll:()=>{ syncText(); suggestionsFor().forEach(({i})=>lib.pick.add(i.x.id)); },
  acceptAll:()=>{ syncText(); const no=S.editing.rejected||[];
    suggestionsFor().forEach(({i,s})=>{ const ok=(k,v)=>!no.includes(i.x.id+k+v);
      if(s.imp && !tagsOf(i.x).imp && ok("imp",s.imp)) setTag(i.x,"imp",s.imp,true);
      ["types","pattern","topics"].forEach(k=>s[k].filter(v=>ok(k,v)).forEach(v=>setTag(i.x,k,v,true))); }); },
  refreshTags:()=>{ syncText(); },
  moveQ:el=>{ syncText(); move(S.editing.sections[+el.dataset.s].questions, +el.dataset.q, +el.dataset.d); S.editing.text=paperToText(S.editing); },
  moveS:el=>{ syncText(); move(S.editing.sections, +el.dataset.s, +el.dataset.d); S.editing.text=paperToText(S.editing); },
  copyPrompt:el=>{ const t=el.dataset.v==="syl"?SYL_PROMPT:PAPER_PROMPT; setTimeout(()=>copyOut(t, L("Prompt copied. In ChatGPT or any AI, attach the photo or PDF and paste it. Check the result against the original.","Prompt copy ho gaya. AI mein photo ya PDF lagakar paste karo. Result ko original se milao."))); },
  saveSyl:()=>{ const key=sylKey("mdu", $("#syl-course").value, $("#syl-sem").value), text=$("#syl-text").value, list=parseSyllabus(text);
    if(text.trim() && !list.length){ note(L('Start each subject with "Subject: name".','Har subject "Subject: naam" se shuru karo.')); lib.sylDraft=text; setTimeout(()=>{ $("#syl-text").value=text; }); return; }
    if(list.length) S.lib.syllabus[key]=list; else delete S.lib.syllabus[key];
    note(L(`Syllabus saved: ${list.length} subjects.`,`Syllabus save: ${list.length} subjects.`)); window.scrollTo(0,0); },
  downloadLib:()=>{ const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([exportLib()],{type:"application/json"})); a.download="library.json"; document.body.append(a); a.click(); a.remove();
    note(L("If nothing downloaded (this happens in the preview link), use Copy as text.","Download na ho (preview link mein nahi hota) to Copy as text dabao.")); },
  copyLib:()=>{ const t=exportLib(); setTimeout(()=>copyOut(t, L("Library copied.","Library copy ho gayi."))); },
  importLib:()=>{ try{
      const o=JSON.parse($("#import-text").value.trim());
      if(o.contribution){ const p=cleanPaper(o.contribution); p.status="draft"; p.contributed=true;
        if(S.lib.papers.some(x=>x.id===p.id)) p.id=uid(); S.lib.papers.unshift(p); note(L("Contribution added as pending.","Contribution pending mein add hua.")); }
      else { if(!o.papers && !o.syllabus) throw new Error("bad"); const c=cleanLib(o); let added=0;
        c.papers.forEach(p=>{ if(!S.lib.papers.some(x=>x.id===p.id)){ S.lib.papers.push(p); added++; } });
        S.lib.syllabus={...c.syllabus, ...S.lib.syllabus}; note(L(`Imported ${added} new papers.`,`${added} naye paper import hue.`)); }
    }catch(err){ note(L("That text is not a valid paper or library.","Yeh text sahi paper ya library nahi hai.")); }
    window.scrollTo(0,0); }
});
let previewTimer;
document.addEventListener("input", e=>{
  const el=e.target;
  if(!S.editing) return;
  if(el.id==="paper-text") S.editing.text=el.value;
  else if(el.dataset.p && el.tagName==="INPUT") S.editing[el.dataset.p] = el.type==="number" ? num0(el.value) : el.value;
  else return;
  save(); clearTimeout(previewTimer);
  previewTimer=setTimeout(()=>{ if(!S.editing || !$("#preview")) return; syncText(); $("#preview").innerHTML=sheet(S.editing,true); $("#tags").innerHTML=tagEditor(); $("#checks").innerHTML=checksHtml(); save(); }, 400);
});
document.addEventListener("change", e=>{
  const el=e.target, ed=S.editing;
  if(ed && el.dataset.p && el.tagName==="SELECT"){
    const k=el.dataset.p;
    if(k==="program") ed.course=Object.keys(UNIVERSITIES[ed.uni].courses).find(c=>program(c)===el.value);
    else ed[k] = k==="sem" ? +el.value : el.value;
    save(); render(); document.getElementById(el.id)?.focus();
  }
  if(el.id==="bulk-tag" && el.value){ const [k,...v]=el.value.split("|"); syncText(); lib.pick.forEach(id=>{ const f=items([S.editing],true).find(i=>i.x.id===id); if(f) setTag(f.x,k,v.join("|"),true); }); save(); render(); }
  if(el.id==="admin-mode"){ render(); }
  if(el.id==="syl-course"||el.id==="syl-sem"){ lib.sylCourse=$("#syl-course").value; lib.sylSem=+$("#syl-sem").value; render(); }
});
document.addEventListener("toggle", e=>{ const d=e.target.dataset?.tagq; if(d){ if(e.target.open) lib.tagOpen=d; else if(lib.tagOpen===d) lib.tagOpen=null; } }, true);

// purane PYQ sawal ek draft paper mein le aao
if(S.profile && S.pyq?.length){
  const groups={}; S.pyq.forEach(x=>(groups[x.subject||"General"]=groups[x.subject||"General"]||[]).push(x));
  Object.entries(groups).forEach(([subject,l])=>S.lib.papers.push(cleanPaper({subject:subject+" (old questions)", course:S.profile.course, sem:S.profile.sem, year:Number(l[0].year)||0,
    sections:[{title:"", questions:l.map((x,i)=>({id:x.id, no:String(i+1), text:x.q, marks:x.marks}))}]})));
  S.oldPyq=S.pyq; S.pyq=[]; save();
}

/* ===== DRIVE PYQ: papers js/data/pyq-list.js me hain. Add karne ke liye Drive tab ka "Add Drive paper" tool use karo ===== */
const asList = v => Array.isArray(v) ? v : [v];
const driveList = () => Array.isArray(window.DRIVE_PYQS) ? window.DRIVE_PYQS.filter(d=>d && /^https:\/\//.test(d.url||"")) : [];
const driveFor = (d,p) => { const c=asList(d.course||"all"), m=asList(d.sem||"all"); return (c.includes("all")||c.includes(p.course)) && (m.includes("all")||m.map(Number).includes(Number(p.sem))); };
let driveOut = "";
SCREENS["pyq-drive"] = () => {
  const p=S.profile, all=driveList(), show=lib.driveAll?all:all.filter(d=>driveFor(d,p)), by={}, order=subjects().map(s=>s.name);
  show.forEach(d=>(by[d.subject||"Other"] ??= []).push(d));
  const keys=Object.keys(by).sort((a,b)=>(order.indexOf(a)<0?99:order.indexOf(a))-(order.indexOf(b)<0?99:order.indexOf(b)));
  const courses=Object.keys(UNIVERSITIES[p.uni].courses), subs=Object.values(SYL.subjects).map(x=>x[0]);
  return `${head("PYQ Library")}<div class="row">${[[false,L("My branch and semester","Meri branch aur semester")],[true,L("All papers","Sab papers")]].map(([v,l])=>`<button type="button" class="btn small" data-act="driveAll" data-v="${v}" aria-pressed="${!!lib.driveAll===v}">${l}</button>`).join("")}</div>
  ${show.length?keys.map(sub=>`<section class="card"><h2>${esc(sub)}</h2>${by[sub].sort((a,b)=>(b.year||0)-(a.year||0)).map(d=>`<a class="item" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer"><span class="grow">${esc(d.title||sub)}<br><span class="muted">${esc(asList(d.course||"all").join(", ")==="all"?"All branches":asList(d.course).join(", "))} · Sem ${esc(asList(d.sem||"all").join(", "))}${d.year?" · "+esc(d.year):""}</span></span><span class="tag">Drive</span></a>`).join("")}</section>`).join(""):`<p class="card muted">${L("No papers for your branch and semester yet.","Tumhari branch aur semester ke papers abhi nahi hain.")}</p>`}
  ${S.prefs.admin?`<details class="card"><summary>${L("Add Drive paper (owner tool)","Drive paper add karo (owner tool)")}</summary>
    <p class="muted">${L("Fill it, tap Add line, repeat for more files. Then tap Copy all and paste the lines inside the [ ] of js/data/pyq-list.js on GitHub.","Bharo, Add line dabao, aur files ke liye dohrao. Phir Copy all dabake lines GitHub par js/data/pyq-list.js ke [ ] ke andar paste karo.")}</p>
    <div class="stack"><label>Drive link<input id="dg-url" placeholder="https://drive.google.com/file/d/..."></label>
    <label>Title<input id="dg-title" placeholder="Maths-I Dec 2025"></label>
    <div class="two"><label>Branch<select id="dg-course"><option value="all">All branches</option>${courses.map(c=>`<option>${esc(c)}</option>`).join("")}</select></label>
    <label>Semester<select id="dg-sem"><option value="all">All</option>${[1,2,3,4,5,6,7,8].map(n=>`<option>${n}</option>`).join("")}</select></label>
    <label>Subject<input id="dg-subject" list="dg-subs" placeholder="Maths-I"></label><datalist id="dg-subs">${subs.map(x=>`<option value="${esc(x)}">`).join("")}</datalist>
    <label>Year<input id="dg-year" type="number" placeholder="2025"></label></div>
    <div class="row"><button type="button" class="btn main" onclick="driveGen()">Add line</button><button type="button" class="btn" onclick="driveCopy()">Copy all</button></div>
    <textarea id="dg-out" rows="5" readonly style="width:100%">${esc(driveOut)}</textarea><p class="muted" id="dg-msg"></p></div></details>`:""}`;
};
function driveGen(){
  const g=id=>document.getElementById(id), url=g("dg-url").value.trim(), msg=g("dg-msg");
  if(!/^https:\/\//.test(url)){ msg.textContent=L("Paste a full https link first.","Pehle poora https link paste karo."); return; }
  const o={title:g("dg-title").value.trim(), course:g("dg-course").value, sem:g("dg-sem").value==="all"?"all":Number(g("dg-sem").value), subject:g("dg-subject").value.trim(), year:Number(g("dg-year").value)||undefined, url};
  driveOut += (driveOut?"\n":"")+"  "+JSON.stringify(o)+",";
  g("dg-out").value=driveOut; g("dg-url").value=""; g("dg-title").value=""; msg.textContent=L("Line added.","Line add ho gayi.");
}
function driveCopy(){
  const t=document.getElementById("dg-out"), msg=document.getElementById("dg-msg"); if(!driveOut){ msg.textContent=L("Nothing to copy yet.","Abhi copy karne ko kuch nahi."); return; }
  t.select(); try{ navigator.clipboard.writeText(driveOut).then(()=>{msg.textContent=L("Copied.","Copy ho gaya.");},()=>{msg.textContent=L("Text selected. Copy it now.","Text select hai. Ab copy karo.");}); }catch(e){ msg.textContent=L("Text selected. Copy it now.","Text select hai. Ab copy karo."); }
}
ACTIONS.driveAll = el => { lib.driveAll = el.dataset.v==="true"; };

/* ===== SYLLABUS EDIT ===== */
let sylEdit=false, askSylReset=false;
const own = () => { const ex=(S.extra[pkey()] ||= {subjects:[], topics:{}}); if(!ex.list) ex.list=subjects().map(s=>({name:s.name, topics:[...s.topics]})); return ex.list; };
const moveDone = (oN,nN,oT,nT) => { const a=pkey()+"|"+oN+"|"+oT, b=pkey()+"|"+nN+"|"+nT; if(S.done[a]){ delete S.done[a]; S.done[b]=true; } };
Object.assign(ACTIONS,{
  sylEdit:()=>{ sylEdit=!sylEdit; askSylReset=false; },
  delTopic:el=>{ openSubject=+el.dataset.i; const s=own()[+el.dataset.i], t=s.topics.splice(+el.dataset.j,1)[0]; delete S.done[tkey(s.name,t)]; },
  delSub:el=>{ const s=own().splice(+el.dataset.i,1)[0]; s.topics.forEach(t=>delete S.done[tkey(s.name,t)]); },
  sylReset:()=>{ if(!askSylReset){ askSylReset=true; return; } delete S.extra[pkey()]; askSylReset=false; sylEdit=false; }
});
document.addEventListener("change", e=>{
  const el=e.target; if(!el.dataset || !el.dataset.ren) return;
  const l=own(), i=+el.dataset.i, s=l[i], v=el.value.trim(); openSubject=i;
  if(!v){ render(); return; }
  if(el.dataset.ren==="sub"){ if(l.some((x,k)=>k!==i&&x.name===v)){ render(); return; } s.topics.forEach(t=>moveDone(s.name,v,t,t)); s.name=v; }
  else { const j=+el.dataset.j; if(s.topics[j]!==v && s.topics.includes(v)){ render(); return; } moveDone(s.name,s.name,s.topics[j],v); s.topics[j]=v; }
  save(); render();
});

/* ===== OPTIONAL LOGIN / SYNC (sync.js + Firebase). Login zaruri nahi. ===== */
const syncCard = () => { const y=window.SamxSync;
  if(!y||!y.enabled) return `<section class="card"><h2>${L("Login and sync","Login aur sync")}</h2><p class="muted">${L("Optional. Coming soon.","Optional hai. Jaldi aa raha hai.")}</p></section>`;
  return `<section class="card"><h2>${L("Login and sync","Login aur sync")}</h2><p class="muted">${y.user?esc(y.user.email||""):L("Optional. Use it only if you want your data on all devices.","Optional. Sab devices par data chahiye to hi use karo.")}</p>
  <div class="row">${y.user?`<button class="btn main" data-act="syncUp">${L("Save to cloud","Cloud me save")}</button><button class="btn" data-act="syncDown">${L("Load from cloud","Cloud se lao")}</button><button class="btn" data-act="syncOut">${L("Log out","Log out")}</button>`:`<button class="btn main" data-act="syncIn">${L("Login with Google","Google se login")}</button>`}</div></section>`; };
const _prefs = SCREENS.prefs; SCREENS.prefs = () => _prefs() + syncCard();
Object.assign(ACTIONS, {
  syncIn:()=>{ window.SamxSync.login(); }, syncOut:()=>{ window.SamxSync.logout(); },
  syncUp:()=>{ window.SamxSync.push(JSON.stringify(S)); },
  syncDown:()=>{ window.SamxSync.pull().then(t=>{ if(t){ try{ S=cleanBackup(t); save(); applyLook(); render(); }catch(e){} } }); }
});
window.addEventListener("samx-sync", () => render());
loadShared();
window.addEventListener("hashchange", go);
if(S.profile?.basic?.startsWith("Other")) S.profile.basic="Other";
if(S.profile && UNIVERSITIES[S.profile.uni]) S.profile.college=UNIVERSITIES[S.profile.uni].colleges[0];
// purana / galat saved data ho to setup dobara
if(S.profile && !UNIVERSITIES[S.profile.uni]?.courses[S.profile.course]) S.profile=null;
applyLook(); go(); tick();

;(()=>{ const m=document.querySelector(".made"); if(m) m.textContent=(window.SAMX_CONFIG||{}).madeBy||"Made by SamX"; })();
