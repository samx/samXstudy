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
    // Naya course add karna ho to ek line jodo. Syllabus src/data/syllabus-data.js me jata hai.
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
      "BBA": { semesters: 6 },
      "All": { semesters: 8 }
    }
  },
  kumaun: {
    name: "Kumaun University",
    colleges: ["M.B.P.G. College"],
    links: [["University website", "https://www.kunainital.ac.in/", ["Main website","Main website"]]],
    courses: {"B.Sc": {semesters: 8}, "All": {semesters: 8}}
  }
};

/* Syllabus src/data/syllabus-data.js se aata hai */
const SYL = window.SYLLABUS || {subjects:{}, branches:{}};
const NEP_PDF = SYL.pdf || "";
const baseSyllabus = p => window.SamXLibraryScope.availableIds(p,SYL).map(id=>SYL.subjects[id]).filter(Boolean);
const hasBase = p => baseSyllabus(p).length > 0;
const isAllCourses = p => window.SamXLibraryScope.allCourses(p);
const semesterLabel = p => isAllCourses(p) ? "All semesters" : "Semester "+p.sem;
const DSA_KEY = "samx-dsa-syllabus-progress-v1", dsaName=SYL.subjects.dsa?.[0];
const dsaIds=SYL.dsaTopicIds||{}, dsaPrefix="mdu|dsa|3|";
const dsaKey=(t)=>dsaPrefix+dsaIds[t];
const isDsaKey=k=>typeof k==="string"&&k.startsWith(dsaPrefix)&&Object.values(dsaIds).includes(k.slice(dsaPrefix.length));

/* ===== 4. APP KA CODE (isse chhedne ki zarurat nahi) ===== */
const KEY = "mochi-study-v1";
const DEFAULTS = {profile:null, tasks:[], exams:null, done:{}, extra:{}, stats:{}, pyq:[], lib:{papers:[], syllabus:{}}, bm:{papers:[], q:[], cols:[]}, editing:null, lastMeta:null,
  prefs:{admin:true, lang:"en", theme:"light", font:"16", focus:25, short:5, long:15, rounds:4, sound:true, autoStart:false},
  timer:{mode:"focus", left:null, end:null, count:0}};
let S;
try { const saved = JSON.parse(localStorage.getItem(KEY)) || {};
  S = {...structuredClone(DEFAULTS), ...saved};
  S.prefs = {...DEFAULTS.prefs, ...saved.prefs}; S.timer = {...DEFAULTS.timer, ...saved.timer};
} catch(e) { S = structuredClone(DEFAULTS); }
let storageOk = true;
let lastDsaProgress;
function syncDsaProgress(){
 try{
  const raw=localStorage.getItem(DSA_KEY);if(raw===null)return;
  const v=JSON.parse(raw);if(!Array.isArray(v))return;
  const selected=new Set(v);
  for(const [topic,id] of Object.entries(dsaIds)){const k=dsaKey(topic);if(selected.has(id))S.done[k]=true;else delete S.done[k];}
  lastDsaProgress=JSON.stringify(Object.values(dsaIds).filter(id=>selected.has(id)));
 }catch{}
}
syncDsaProgress();
function save(){ try{
 localStorage.setItem(KEY, JSON.stringify(S));
 const next=JSON.stringify(Object.values(dsaIds).filter(id=>S.done[dsaPrefix+id]));
 if(next!==lastDsaProgress){localStorage.setItem(DSA_KEY,next);lastDsaProgress=next;}
 storageOk = true;
 }catch(e){ storageOk = false; } }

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
function upcomingExam(r,now=Date.now()){
 const date=String(r.date||"");if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return false;
 const indianDate=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(now);
 const todayIST=["year","month","day"].map(k=>indianDate.find(v=>v.type===k).value).join("-");
 if(date!==todayIST)return date>todayIST;
 let end=String(r.time||"").split(/(?:[–—-]|\bto\b)/i).at(-1)?.trim()||"";
 const range=String(r.time||"").match(/(?:[–—-]|\bto\b)/i);
 const m=range&&end.match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?\b/i);
 let hour,minute;
 if(m){hour=Number(m[1]);minute=Number(m[2]||0);const suffix=m[3]?.toUpperCase();if(suffix&&hour>=1&&hour<=12)hour=hour%12+(suffix==="PM"?12:0);else if(suffix||hour>=1&&hour<=12&&!end.includes(":"))hour=NaN;}
 if(!(hour>=0&&hour<24&&minute>=0&&minute<60)&&date==="2026-12-22"&&(!r.uni||r.uni==="mdu")&&/math(?:ematics|s)?[\s-]*(?:i\b|1\b)/i.test(r.subject||r.name||"")){hour=17;minute=0;}
 return !(hour>=0&&hour<24&&minute>=0&&minute<60)||now<Date.parse(date+"T"+pad(hour)+":"+pad(minute)+":00+05:30");
}
const uid = () => Date.now().toString(36)+Math.random().toString(36).slice(2,6);

const uni = () => UNIVERSITIES[S.profile.uni];
const course = () => uni().courses[S.profile.course];
const pkey = () => [S.profile.uni,S.profile.course,S.profile.sem].join("|");
function unfilteredSubjects(){
  const key=pkey(), canonical=S.profile.uni==='mdu' && Number(S.profile.sem)===1 && !!SYL.branches[S.profile.course]?.[1]?.length;
  // Replace stale pre-update syllabus overrides once, not on each render.
  // Keep the previous data locally for recovery; future user edits are respected.
  if(canonical && S.syllabusRevision?.[key]!=='exact-list-v1'){
    S.syllabusRevision ||= {};
    const previous=S.extra[key];
    if(previous){
      S.syllabusArchive ||= {};
      S.syllabusArchive[key] ||= {};
      S.syllabusArchive[key]['before-exact-list-v1']=structuredClone(previous);
    }
    const standardNames=new Set(baseSyllabus(S.profile).map(([n])=>n.toLowerCase()));
    const customNames=(previous?.subjects||[]).filter(n=>typeof n==='string'&&!standardNames.has(n.toLowerCase())&&!/^(engineering physics|mathematics[- ]?i)$/i.test(n));
    const customTopics=Object.fromEntries(customNames.map(n=>[n,[...(previous?.topics?.[n]||[])]]));
    S.extra[key]={subjects:customNames,topics:customTopics};
    const math=SYL.subjects.maths1[0],prefix=key+'|'+math+'|';
    if(S.done[prefix+'Indeterminate forms']&&S.done[prefix+"L'Hôpital's rule"]) S.done[prefix+"Indeterminate forms & L'Hôpital's rule"]=true;
    S.syllabusRevision[key]='exact-list-v1';
    save();
  }
  if(canonical && !S.syllabusRevision?.[key+'|course-scope-v3']){
    const previous=S.extra[key]||{subjects:[],topics:{}};
    const defaults=baseSyllabus(S.profile), normalize=n=>String(n||'').toLowerCase().replace(/[^a-z0-9]/g,'');
    const known=new Map(Object.values(SYL.subjects).map(([n,t])=>[normalize(n),{name:n,topics:t}]));
    const aliases={engineeringphysics:'physics',mathematicsicalculusandlinearalgebra:'maths1',mathematics1calculusandlinearalgebra:'maths1',programmingforproblemsolving:'pps',introductiontoiot:'iot',basicelectricalandelectronicsengineering:'beee',workshoptechnology:'wt',universalhumanvalues:'uhv'};
    for(const [n,id] of Object.entries(aliases))if(SYL.subjects[id])known.set(n,{name:SYL.subjects[id][0],topics:SYL.subjects[id][1]});
    const old=Array.isArray(previous.list)?previous.list:[...defaults.map(([name,topics])=>({name,topics:[...topics,...(previous.topics?.[name]||[])]})),...(previous.subjects||[]).map(name=>({name,topics:previous.topics?.[name]||[]}))];
    const explicit=new Set(previous.explicitCatalog||[]), wanted=new Set(defaults.map(([n])=>normalize(n)));
    const restored=defaults.map(([name,topics])=>{const match=old.find(x=>known.get(normalize(x.name))?.name===name||normalize(x.name)===normalize(name));return {name,topics:match?.topics?.length?[...match.topics]:[...topics]}});
    for(const item of old){const match=known.get(normalize(item.name));if(!match||explicit.has(match.name)&&!wanted.has(normalize(match.name))){if(!restored.some(x=>normalize(x.name)===normalize(item.name)))restored.push({...item,topics:[...(item.topics||[])]});}}
    S.syllabusArchive ||= {};S.syllabusArchive[key] ||= {};S.syllabusArchive[key]['before-course-scope-v3']=structuredClone(previous);
    S.extra[key]={...previous,list:restored,explicitCatalog:[...explicit]};
    S.syllabusRevision ||= {};S.syllabusRevision[key+'|course-scope-v3']=true;S.syllabusRevision[key+'|nine-catalogue-repair']=true;S.syllabusRevision[key+'|course-scope-v2']=true;save();
  }
  const ex = S.extra[key] || {subjects:[], topics:{}};
  if(!S.syllabusRevision?.[key+'|dsa-catalog-v1']&&baseSyllabus(S.profile).some(([name])=>name===dsaName)){
    if(Array.isArray(ex.list)&&!ex.list.some(s=>s.name===dsaName))ex.list.push({name:dsaName,topics:[...SYL.subjects.dsa[1]]});
    S.syllabusRevision ||= {};S.syllabusRevision[key+'|dsa-catalog-v1']=true;save();
  }
  if(ex.list){
    if(canonical && !S.syllabusRevision?.[key+'|course-scope-v2']){
      const nine=['maths1','physics','beee','chem','wt','uhv','pps','iot','english'].map(id=>SYL.subjects[id]);
      if(ex.list.length===9&&nine.every(([name,topics])=>ex.list.some(x=>x.name===name&&JSON.stringify(x.topics)===JSON.stringify(topics)))){
        S.syllabusArchive ||= {}; S.syllabusArchive[key] ||= {}; S.syllabusArchive[key]['before-course-scope-v2']=structuredClone(ex);
        const keep=new Set(baseSyllabus(S.profile).map(v=>v[0]));ex.list=ex.list.filter(x=>keep.has(x.name));
      }
      S.syllabusRevision ||= {};S.syllabusRevision[key+'|course-scope-v2']=true;S.syllabusRevision[key+'|nine-catalogue-repair']=true;save();
    }
    if(canonical && !S.syllabusRevision?.[key+'|nine-catalogue-repair']){
      const oldIds=S.profile.course==='B.Tech CSE (Data Science)'||S.profile.course==='B.Tech CSE (AI/ML)'?['maths1','chem','beee','wt','uhv']:['maths1','physics','pps','iot','english'];
      const oldNames=oldIds.map(id=>SYL.subjects[id]?.[0]);
      if(ex.list.length===5&&oldNames.every(n=>ex.list.some(s=>s.name===n))){
        S.syllabusArchive ||= {}; S.syllabusArchive[key] ||= {}; S.syllabusArchive[key]['before-nine-catalogue-repair']=structuredClone(ex);
        for(const [name,topics] of baseSyllabus(S.profile))if(!ex.list.some(s=>s.name===name))ex.list.push({name,topics:[...topics]});
      }
      S.syllabusRevision ||= {};S.syllabusRevision[key+'|nine-catalogue-repair']=true;save();
    }
    return ex.list;
  }
  const added = canonical ? null : customSyllabus(S.profile.uni, S.profile.course, S.profile.sem);
  const list = added ? added.map(s=>[s.name, s.topics]) : baseSyllabus(S.profile);
  return [...list.map(([n,t])=>({name:n, topics:[...t, ...(ex.topics[n]||[])]})),
          ...ex.subjects.map(n=>({name:n, custom:true, topics:ex.topics[n]||[]}))];
}
// Filter only the visible catalog; never rewrite stored checkmarks when a paper is hidden.
function subjects(){
 const p=S.profile;if(!p)return [];
 const scope=window.SamXLibraryScope;
 let all=unfilteredSubjects();
 // Published Kumaun paper outlines are versioned centrally; retain local custom data,
 // but show current catalog topics for recognized titles.
 if(p.uni==='kumaun'){const catalog=new Map(baseSyllabus(p));all=all.map(s=>catalog.has(s.name)?{...s,topics:[...catalog.get(s.name)]}:s);for(const [name,topics] of catalog)if(!all.some(x=>x.name===name))all.push({name,topics:[...topics]})}
 if(scope.allCourses(p)||(!Array.isArray(p.paperIds)&&p.uni!=='kumaun'))return all;
 const names=new Set(scope.catalogIds(p,SYL).map(id=>SYL.subjects[id]?.[0]));
 // New catalogue entries must remain available even when a legacy custom list exists.
 const selected=all.filter(s=>names.has(s.name));
 for(const [name,topics] of baseSyllabus(p))if(names.has(name)&&!selected.some(s=>s.name===name))selected.push({name,topics:[...topics]});
 return selected;
}
const tkey = (s,t) => S.profile.uni==="mdu"&&s===dsaName&&Object.hasOwn(dsaIds,t)?dsaKey(t):(S.profile.uni==="kumaun"&&SYL.universities.kumaun.branches["B.Sc"][1].some(id=>SYL.subjects[id][0]===s)?"kumaun|B.Sc|1":pkey())+"|"+s+"|"+t;
const isH = t => String(t).startsWith("# ");
const unitCount = (s,j) => { let a=0,k=0; for(let x=j+1;x<s.topics.length&&!isH(s.topics[x]);x++){ a++; if(S.done[tkey(s.name,s.topics[x])]) k++; } return k+"/"+a; };
function progress(list){
  let all=0, ok=0;
  list.forEach(s=>s.topics.forEach(t=>{ if(isH(t)) return; all++; if(S.done[tkey(s.name,t)]) ok++;}));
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
  out.profile = {group:p.group==="B"?"B":"A", basic:String(p.basic||""), uni:p.uni, course:p.course, college:UNIVERSITIES[p.uni].colleges[0], name:String(p.name||""), sem:isAllCourses(p)?0:num(p.sem,1,UNIVERSITIES[p.uni].courses[p.course].semesters), year:num(p.year,2025,2100)};
  if(Array.isArray(p.paperIds))out.profile.paperIds=window.SamXLibraryScope.availableIds(out.profile,SYL).filter(id=>p.paperIds.includes(id));
  out.tasks = b.tasks.filter(t=>t && okId(t.id) && okDate(t.due)).map(t=>({id:t.id, title:String(t.title), subject:String(t.subject||""), due:t.due, done:!!t.done, pomo:Math.min(20,Math.max(0,Math.round(Number(t.pomo))||0)), pomoDone:Math.max(0,Math.round(Number(t.pomoDone))||0)}));
  out.exams = (Array.isArray(b.exams)?b.exams:[]).filter(e=>e && okId(e.id) && okDate(e.date)).map(e=>({id:e.id, name:String(e.name), date:e.date, key:String(e.key), sample:!!e.sample}));
  out.done = {...b.done};
  out.lib = cleanLib(b.lib); out.bm = cleanBm(b.bm);
  for(const [k,v] of Object.entries(b.extra||{})) out.extra[k] = {subjects:(v.subjects||[]).map(String),
    topics:Object.fromEntries(Object.entries(v.topics||{}).map(([s,t])=>[s,t.map(String)]))};
  for(const [k,v] of Object.entries(b.extra||{})) if(Array.isArray(v.list)) out.extra[k].list = v.list.map(s=>({name:String(s.name), topics:(s.topics||[]).map(String)}));
  for(const [k,v] of Object.entries(b.stats||{})) if(okDate(k)) out.stats[k] = {sessions:Number(v.sessions)||0, minutes:Number(v.minutes)||0};
  out.prefs = {admin:q.admin!==false, lang:q.lang==="hi"?"hi":"en", theme:["auto","light","dark"].includes(q.theme)?q.theme:"light", font:["14","16","18","20"].includes(q.font)?q.font:"16",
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
    if(!draft) draft = {...(S.profile || {uni:"mdu", college:UNIVERSITIES.mdu.colleges[0], course:"B.Tech CSE (Data Science)", year:2026, sem:1, name:""})};
    if(!UNIVERSITIES[draft.uni].colleges.includes(draft.college)) draft.college=UNIVERSITIES[draft.uni].colleges[0];
    const u = UNIVERSITIES[draft.uni], c = u.courses[draft.course];
    const opts = (list, sel) => list.map(([v,l])=>`<option value="${esc(v)}" ${String(v)===String(sel)?"selected":""}>${esc(l)}</option>`).join("");
    const y = new Date().getFullYear();
    const colleges = u.colleges.map(x=>[x,x]);
    const names = Object.keys(u.courses), program = k => k.split(" ")[0];
    const programs = [...new Set(names.map(program))], branches = names.filter(k=>program(k)===program(draft.course) && k.includes(" "));
    const scope=window.SamXLibraryScope, available=scope.availableIds(draft,SYL);
    const meta=SYL.universities?.[draft.uni]?.papers||{};
    if(!isAllCourses(draft)&&!Array.isArray(draft.paperIds))draft.paperIds=draft.uni==='kumaun'?[]:[...available];
    const selected=new Set(draft.paperIds||[]);
    const categories=[...new Set(available.map(id=>meta[id]?.role||'Core papers'))];
    const paperPicker=isAllCourses(draft)?'<p class="muted">All available papers from this university will be shown.</p>':available.length?`<button type="button" class="sx-paper-launch" id="sx-paper-launch" aria-haspopup="dialog"><span class="sx-picker-mark" aria-hidden="true">▦</span><span><strong>Choose subjects</strong><small id="sx-paper-count">${available.filter(id=>selected.has(id)).length} of ${available.length} selected</small></span><span aria-hidden="true">›</span></button>
    <dialog class="sx-paper-picker" id="sx-paper-dialog" aria-labelledby="sx-paper-title"><div class="sx-paper-head"><div><h2 id="sx-paper-title">Choose subjects</h2><p>Select the papers on your examination form.</p></div><button type="button" class="sx-paper-close" aria-label="Close subject selection" data-paper-close>✕</button></div><div class="sx-paper-body">${categories.map(role=>`<section class="sx-paper-group"><h3>${esc(role)}</h3><div class="sx-paper-grid">${available.filter(id=>(meta[id]?.role||'Core papers')===role).map(id=>`<label class="sx-paper-option"><input type="checkbox" data-paper-id="${esc(id)}" ${selected.has(id)?'checked':''}>${window.SamXSubjectArt?.icon(id)||""}<span><strong>${esc(meta[id]?.discipline||SYL.subjects[id][0])}</strong>${meta[id]?.discipline?`<small>${esc(SYL.subjects[id][0])}</small>`:''}</span></label>`).join('')}</div></section>`).join('')}</div><div class="sx-paper-bottom"><span id="sx-paper-dialog-count">${available.filter(id=>selected.has(id)).length} selected</span><button type="button" class="btn main" data-paper-close>Done</button></div></dialog>`:'<p class="muted">No published papers for this semester yet. You can update your profile when they become available.</p>';

    return `${themeBtn()}<div class="hero">${cat("happy")}<div class="grow"><span class="sx-section-kicker">❄ Winter · Study Season</span><h1>${S.profile?L("Your profile","Tumhari profile"):L("Set up your profile","Apni profile banao")}</h1><p>${L("Choose your study details.","Apni padhai ki details chuno.")}</p></div></div>
    <div class="row"><span class="muted">Language</span>${[["en","English"],["hi","Hinglish"]].map(([v,l])=>`<button type="button" class="btn small" data-act="pref" data-k="lang" data-v="${v}" aria-pressed="${S.prefs.lang===v}">${l}</button>`).join("")}</div>
    <form class="card" data-form="setup">
      <label>${L("Your name","Tumhara naam")}<input id="s-name" data-draft="name" value="${esc(draft.name||"")}" maxlength="30"></label>
      <label>University<select id="s-uni" data-draft="uni">${opts(Object.entries(UNIVERSITIES).map(([k,v])=>[k,v.name]), draft.uni)}</select></label>
      <label>College<select id="s-college" data-draft="college">${opts(colleges, draft.college)}</select></label>
      <label>Course and branch<select id="s-course" data-draft="course">${opts(names.map(k=>[k,k]), draft.course)}</select></label>
      <div class="two">
        <label>Admission year<select id="s-year" data-draft="year">${opts(Array.from({length:7},(_,i)=>[y-i,y-i]), draft.year)}</select></label>
        <label>Semester<select id="s-sem" data-draft="sem">${opts(isAllCourses(draft)?[[0,"All semesters"]]:Array.from({length:c.semesters},(_,i)=>[i+1,"Semester "+(i+1)]), draft.sem)}</select></label>
      </div>
      ${paperPicker}
      <p id="sx-paper-error" role="alert" class="muted" hidden></p>
      <button class="btn main" type="submit">Save and start</button>
    </form>`;
  },
  home(){
    const p = S.profile, pr = progress(subjects()), st = todayStats();
    const tasks = S.tasks.filter(t=>t.due===today() || (!t.done && t.due<today()));
    const left = tasks.filter(t=>!t.done).length;
    const ex = myExams().find(e=>upcomingExam({...e,uni:p.uni})&&(!Array.isArray(p.paperIds)||subjects().some(s=>s.name.toLowerCase()===String(e.name).toLowerCase())));
    const mood = tasks.length && !left ? "happy" : "normal";
    const msg = !tasks.length ? L("Add your first task for today?","Aaj ka pehla task add karein?") : left ? L(`${left} ${left===1?"task":"tasks"} left today. One at a time!`, `Aaj ${left} task baaki. Ek ek karke!`) : L("All done. Great job!","Sab ho gaya. Shabaash!");
    const d = ex && daysTo(ex.date);
    return `${themeBtn(true)}<div class="hero">${cat(mood)}<div class="grow"><h1>Hi${p.name?", "+esc(p.name):""}!</h1><p>${msg}</p><p class="muted">${esc(p.course)} · ${semesterLabel(p)} · ${esc(p.college)}</p></div></div>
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
    const pdfLink = S.profile.uni==="mdu"&&Number(S.profile.sem)===1&&hasBase(S.profile)&&NEP_PDF ? `<p class="muted">${L("Topics are shortened from the MDU syllabus. Before exams, check the","Topics MDU syllabus ka chhota roop hain, exam se pehle")} <a style="color:var(--accent)" href="${NEP_PDF}" target="_blank" rel="noopener noreferrer">original PDF</a>${L(".",". se milao.")}</p>` : "";
    return `<div class="row between sx-section-hero"><div class="grow"><img class="sx-library-wordmark" src="/samx-wordmark.svg" alt="SamX Study"><h1>Syllabus</h1><p>${semesterLabel(S.profile)}</p></div><button class="btn small" data-act="sylEdit" aria-pressed="${ed}">${ed?L("Done","Ho gaya"):L("Edit syllabus","Syllabus edit karo")}</button></div>
    ${ed?pdfLink:""}
    ${list.length?`<section class="card sx-syllabus-progress"><b>Study progress</b><strong>${pr.pct}%</strong><div class="bar"><i style="width:${pr.pct}%"></i></div><small>${pr.ok}/${pr.all} topics</small></section>`:`<p class="card muted">${L("No syllabus for this course and semester yet. Add your subjects below.","Is course aur semester ka syllabus abhi nahi hai. Neeche se subject add karo.")}</p>`}
    ${list.map((s,i)=>{const p=progress([s]);return `<details class="card" data-subject="${i}" ${openSubject===i||ed&&list.length===1?"open":""}><summary>${esc(s.name)} <span class="muted">${p.ok}/${p.all}</span></summary>
      <div class="bar" style="margin:10px 0"><i style="width:${p.pct}%"></i></div>
      ${ed?`<div class="row"><input style="flex:1" data-ren="sub" data-i="${i}" value="${esc(s.name)}" maxlength="60" aria-label="Subject name"><button class="btn small" data-act="delSub" data-i="${i}" aria-label="Delete subject">✕</button></div>`:""}
      ${s.topics.map((t,j)=>ed?`<div class="item"><input class="grow" style="flex:1" data-ren="top" data-i="${i}" data-j="${j}" value="${esc(t)}" maxlength="120" aria-label="Topic"><button class="btn small" data-act="delTopic" data-i="${i}" data-j="${j}" aria-label="Delete topic">✕</button></div>`:isH(t)?`<h3 class="uh">${esc(t.slice(2))} <span class="muted">${unitCount(s,j)}</span></h3>`:`<div class="item"><label><input type="checkbox" data-act="topic" data-key="${esc(tkey(s.name,t))}" ${S.done[tkey(s.name,t)]?"checked":""}><span class="grow ${S.done[tkey(s.name,t)]?"done":""}">${esc(t)}</span></label></div>`).join("")}
      ${ed||s.custom||!s.topics.length?`<form class="row" data-form="topic" data-name="${esc(s.name)}"><input class="grow" style="flex:1" name="t" id="topic-${i}" placeholder="${L("New topic","Naya topic")}" required maxlength="120" aria-label="${L("New topic","Naya topic")}"><button class="btn small">Add</button></form>`:""}</details>`}).join("")}
    ${ed?`<form class="card" data-form="subject"><h2>${L("Add a subject","Subject add karo")}</h2><div class="row"><input style="flex:1" name="s" id="new-subject" placeholder="${L("Subject name","Subject ka naam")}" required maxlength="60" aria-label="${L("Subject name","Subject ka naam")}"><button class="btn main">Add</button></div></form>`:(!list.length||list.length%2===1)?`<details class="card sx-add-subject"><summary><span class="sx-syl-icon sx-add-icon"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="4" width="24" height="24" rx="8" fill="#c1eddf" stroke="#187d68" stroke-width="1.5"/><path d="M16 10v12M10 16h12" stroke="#13755f" stroke-width="3" stroke-linecap="round"/></svg></span><span class="sx-syl-name">Add Subject</span><span aria-hidden="true">＋</span></summary><form class="row" data-form="subject"><input class="grow" name="s" required maxlength="60" placeholder="Subject name" aria-label="Subject name"><button class="btn main">Add</button></form></details>`:""}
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
      <div class="row"><button class="btn main" data-act="startPause">${T.end?"Pause":"Start"}</button><button class="btn" data-act="resetTimer">Reset</button><button class="btn" data-act="skip">Skip</button></div>
      <p class="muted">${L("Today","Aaj")}: ${st.sessions} ${L(st.sessions===1?"session":"sessions","session")} · ${st.minutes} ${L("focus minutes","minute focus")}</p></section>
    <section class="card"><h2>Timer time (minutes)</h2><div class="two">${field("focus","Focus")}${field("short","Short break")}${field("long","Long break")}${field("rounds",L("Focus rounds before long break","Long break kitne focus ke baad"))}</div></section>`;
  },
  exams(){
    return `<h1>Exam links</h1><p class="muted">${esc(uni().name)}. ${L("Buttons open the university website in a new tab. Confirm dates and notices there.","Buttons university ki website naye tab mein kholte hain. Dates aur notices wahi par confirm karo.")}</p>
    ${uni().links.map(([l,url,d])=>`<section class="card"><div class="row between"><div class="grow"><h2>${esc(l==='Datesheet'?'Official datesheet':l)}</h2><p class="muted">${esc(L(d[0],d[1]))}</p></div><a class="btn main" href="${esc(url)}" target="_blank" rel="noopener noreferrer">Open</a></div></section>`).join("")}
    <p class="muted">SamX Study ${L("is not an official MDU app. Confirm dates on the official website.","MDU ka official app nahi hai. Dates official website pe confirm karo.")}</p>`;
  },
  prefs(){
    const P = S.prefs;
    const seg = (k, list) => `<div class="row">${list.map(([v,l])=>`<button class="btn small" data-act="pref" data-k="${k}" data-v="${v}" aria-pressed="${String(P[k])===v}">${l}</button>`).join("")}</div>`;
    const check = (k,l) => `<div class="item"><label><input type="checkbox" data-pref="${k}" ${P[k]?"checked":""}><span>${l}</span></label></div>`;
    return `<div class="sx-section-hero"><div class="grow"><span class="sx-section-kicker">❄ Winter · Study Season</span><h1>Settings</h1><p>${L("Make SamX Study yours.","SamX Study ko apne hisaab se set karo.")}</p></div><a class="btn small" href="#setup">Profile</a></div>
    <section class="card"><h2>Language</h2>${seg("lang",[["en","English"],["hi","Hinglish"]])}<h2>Theme</h2>${seg("theme",[["auto","Auto"],["light","Light"],["dark","Dark"]])}<h2>Font size</h2>${seg("font",[["14","Small"],["16","Normal"],["18","Large"],["20","Extra large"]])}</section>
    <section class="card"><h2>Timer</h2>${check("sound",L("Sound when time is up","Time khatam hone par awaaz"))}${check("autoStart",L("Start the next focus / break automatically","Agla focus / break apne aap start ho"))}<a class="btn small" href="#timer">${L("Change focus / break minutes","Focus / break minutes badlo")}</a></section>
    <section class="card"><h2>${L("My details","Meri details")}</h2><p class="muted">${esc(uni().name)} · ${esc(S.profile.college)} · ${esc(S.profile.course)} · Admission ${S.profile.year} · ${semesterLabel(S.profile)}</p><a class="btn" href="#setup">${L("Change setup","Setup badlo")}</a></section>
    <section class="card"><h2>Backup</h2><p class="muted">${L("Before changing phone or clearing your browser, copy a backup and keep it in WhatsApp or Notes.","Phone badalne ya browser saaf karne se pehle backup copy karke WhatsApp ya Notes mein rakh lo.")}</p>
      <button class="btn" data-act="copyBackup">${L("Copy backup","Backup copy karo")}</button>
      <label>${L("Restore: paste your backup here","Restore: backup yahan paste karo")}<textarea id="backup" rows="3"></textarea></label>
      <button class="btn" data-act="restore">${askRestore?L("Yes, replace current data","Haan, abhi ka data badal do"):"Restore"}</button>
      <p class="muted" id="msg" role="status"></p></section>
    <section class="card"><h2>Data</h2><p class="muted">${L("Everything is saved only in this browser. It will not move to another phone.","Sab kuch sirf isi browser mein save hota hai. Dusre phone par nahi jayega.")}</p>
    ${askReset?`<p><b>${L("All tasks, progress, settings AND your paper library will be deleted. Sure?","Saare tasks, progress, settings AUR aapki paper library mit jayegi. Pakka?")}</b></p><div class="row"><button class="btn main" data-act="doReset">${L("Yes, delete","Haan, delete karo")}</button><button class="btn" data-act="noReset">${L("No","Nahi")}</button></div>`:'<button class="btn" data-act="askReset">Reset app</button>'}</section>`;
  }
};

let lastSetupMarkup=null;
function render(){
  if(!S.profile) route = "setup";
  if(route!=="timer"&&route!=="planner") full = false;
  const app=$("#app"),markup=SCREENS[route]()+(storageOk?"":`<p class="muted">${L("This browser is not saving your data. Try turning off private mode.","Is browser mein save nahi ho pa raha. Private mode band karke dekho.")}</p>`);
  // Async startup completions must not replace an identical active setup form.
  // A native select can be midway through its input/change dispatch.
  if(route!=="setup"||lastSetupMarkup!==markup||!app.querySelector('form[data-form="setup"]')){
    const pickerWasOpen=route==="setup"&&app.querySelector('#sx-paper-dialog')?.open;
    app.innerHTML=markup;
    if(route==="setup"){
      const picker=app.querySelector('#sx-paper-dialog'),launch=app.querySelector('#sx-paper-launch');
      if(picker&&launch){
        launch.addEventListener('click',()=>{if(!picker.open)picker.showModal()});
        picker.querySelectorAll('[data-paper-close]').forEach(b=>b.addEventListener('click',()=>picker.close()));
        picker.addEventListener('close',()=>launch.focus());
        if(pickerWasOpen)picker.showModal();
      }
      for(const field of app.querySelectorAll('[data-draft],[data-paper-id]')){
        // Target listeners also survive a node being detached during event dispatch.
        field.addEventListener("input",()=>updateSetup(field));
        field.addEventListener("change",()=>updateSetup(field));
      }
    }
  }
  lastSetupMarkup=route==="setup"?markup:null;
  $("#nav").hidden = !S.profile;
  document.body.className = (S.profile?"":"nonav ")+"r-"+route;
  const inLib = route==="paper" || route.startsWith("pyq");
  
  $("#nav").innerHTML = Object.entries(ICONS).filter(([k])=>["home","syllabus","pyq","timer"].includes(k)).map(([k,[l,p]])=>`<a href="#${k}" ${route===k||(k==="pyq"&&inLib)?'aria-current="page"':""}><svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>${l}</a>`).join("");
}
function go(){
  let h = location.hash.slice(1);
  if(/^syllabus(?:\/|$)/.test(h))h="syllabus";if(/^timer(?:\/|$)/.test(h))h="timer";if(/^planner(?:\/|$)/.test(h))h="planner";if(/^prefs(?:\/|$)/.test(h))h="prefs";
  if (/^(?:pyqs?(?:[/-]|$)|papers?(?:-|$)|workspace\/papers(?:\/|$))/i.test(h)) h="pyq";
  lib.open=null; lib.jump=null;
  const previousRoute=route;
  route = SCREENS[h] ? h : "home";
  if(previousRoute!==route){openSubject=null;full=false;filter="open";sylEdit=false;askSylReset=false;}
  lib.msg=""; lib.sure=null;
  // Papers aur Explorer ke filters alag rahen
  if((route==="pyq"||route==="pyq-explore") && lib.filterPage!==route){ ACTIONS.clearFilters(); lib.filterPage=route; }
  if(route!=="setup"||previousRoute!=="setup")draft = null; editId = route==="planner" ? location.hash.match(/^#planner\/task\/([a-z0-9]+)$/)?.[1]||null : null; askReset = false; askRestore = false;
  render(); window.scrollTo(0,0);
  $("#app").classList.remove("enter");
  if(route==="paper") setTimeout(scrollJump,60);
}

/* ---------- Theme ---------- */
const dark = matchMedia("(prefers-color-scheme: dark)");
function applyLook(){
  const root = document.documentElement, host = root.getAttribute("data-theme");
  const mode = S.prefs.theme!=="auto" ? S.prefs.theme : host || (dark.matches?"dark":"light");
  if(root.dataset.mode!==mode) root.dataset.mode=mode;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content",mode==="dark"?"#070e21":"#f3f7ff");
  root.style.fontSize = S.prefs.font+"px";
  root.lang = S.prefs.lang==="hi" ? "hi-Latn" : "en";
}
dark.addEventListener("change", applyLook);
function restoreAppearance(){
 try{
  const saved=JSON.parse(localStorage.getItem("mochi-study-v1")||"null")?.prefs?.theme||localStorage.getItem("samx-revision-theme");
  if(["dark","light","auto"].includes(saved)&&saved!==S.prefs.theme){
   S.prefs.theme=saved;applyLook();
   if(route==="prefs")render();
  }
 }catch{}
}
addEventListener("pageshow",restoreAppearance);
addEventListener("storage",e=>{if(e.key==="mochi-study-v1"||e.key==="samx-revision-theme")restoreAppearance()});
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
    save(); if(route==="timer"||route==="home"||route==="planner") render();
  }
  if($("#clock")) $("#clock").textContent = fmt(remaining());
  document.title = T.end ? fmt(remaining())+" · SamX Study" : "SamX Study";
}
setInterval(tick, 500);
function setFull(on){full=false;window.samxFullscreen?.toggle();}

/* ---------- Clicks and forms ---------- */
const ACTIONS = {
  toggleTask:el=>{ const t=S.tasks.find(x=>x.id===el.dataset.id); t.done=el.checked; },
  editTask:el=>{ window.sxSectionGo("#planner/task/"+encodeURIComponent(el.dataset.id)); },
  cancelEdit:()=>{ editId=null; if(route==="planner")window.sxSectionGo("#planner"); },
  focusTask:el=>{ S.timer.task=el.dataset.id; if(S.timer.mode!=="focus") setMode("focus"); window.sxSectionGo("#timer"); },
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
  full:()=>window.samxFullscreen?.toggle(),
  toggleTheme:()=>{ S.prefs.theme = document.documentElement.getAttribute("data-mode")==="dark" ? "light" : "dark"; applyLook(); },
  pref:el=>{ S.prefs[el.dataset.k]=el.dataset.v; applyLook(); },
  askReset:()=>{ askReset=true; },
  noReset:()=>{ askReset=false; },
  doReset:()=>{ try{localStorage.removeItem(KEY);}catch(e){} S=structuredClone(DEFAULTS); askReset=false; applyLook(); window.sxSectionGo("#setup"); }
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

// Keep the draft current on native input as well as change. Mobile selectors
// may receive both events; ignore detached controls and duplicate values.
function updateSetup(el){
  if(route!=="setup"||!draft)return false;
  if(el.dataset.paperId){
    const ids=new Set(draft.paperIds||[]);if(el.checked)ids.add(el.dataset.paperId);else ids.delete(el.dataset.paperId);
    draft.paperIds=[...ids];
    const total=window.SamXLibraryScope.availableIds(draft,SYL).length;
    const count=document.getElementById('sx-paper-count'),inside=document.getElementById('sx-paper-dialog-count');
    if(count)count.textContent=ids.size+' of '+total+' selected';
    if(inside)inside.textContent=ids.size+' selected';
    const error=document.getElementById('sx-paper-error');if(error)error.hidden=true;return true;
  }
  if(!el.dataset.draft)return false;
  const k=el.dataset.draft,v=el.value;
  if(String(draft[k]??"")===v)return true;
  if(k==="uni"&&!Object.hasOwn(UNIVERSITIES,v))return true;
  if(k==="course"&&!Object.hasOwn(UNIVERSITIES[draft.uni].courses,v))return true;
  draft[k]=v;
  if(k==="uni"){const u=UNIVERSITIES[v];draft.college=u.colleges[0];draft.course=Object.keys(u.courses)[0];}
  if(k==="program")draft.course=Object.keys(UNIVERSITIES[draft.uni].courses).find(c=>c.split(" ")[0]===v);
  if(k==="uni"||k==="course"||k==="program")draft.sem=isAllCourses(draft)?0:Math.max(1,Math.min(Number(draft.sem)||1,UNIVERSITIES[draft.uni].courses[draft.course].semesters));
  if(["uni","program","course","sem"].includes(k))delete draft.paperIds;
  if(["uni","program","course","college","year","sem","group"].includes(k)){render();document.getElementById(el.id)?.focus();}
  return true;
}
document.addEventListener("change", e=>{
  const el=e.target;
  if(updateSetup(el))return;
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
    const available=window.SamXLibraryScope.availableIds(draft,SYL);
    if(!isAllCourses(draft)&&available.length&&!(draft.paperIds||[]).some(id=>available.includes(id))){
      const err=document.getElementById('sx-paper-error');if(err){err.hidden=false;err.textContent='Select at least one subject to continue.';err.scrollIntoView({block:'nearest'});}return;
    }
    if(!isAllCourses(draft)&&available.length)draft.paperIds=available.filter(id=>draft.paperIds.includes(id));else delete draft.paperIds;
    const {program, other, ...rest} = draft;
    S.profile={...rest, sem:isAllCourses(draft)?0:+draft.sem, year:+draft.year};
    
    save(); if(location.hash==="#home") go(); else window.sxSectionGo("#home");
    return;
  }
  const clean = v => v.trim();
  if(kind==="task" && clean(d.title)){
    const data={title:clean(d.title), subject:d.subject, due:d.due, pomo:Math.min(20,Math.max(0,Math.round(+d.pomo)||0))};
    if(editId) Object.assign(S.tasks.find(x=>x.id===editId), data); else S.tasks.push({id:uid(), done:false, ...data});
    editId=null; filter="open"; if(route==="planner"&&location.hash.startsWith("#planner/task")){save();window.sxSectionGo("#planner");return;}
  }
  if(kind==="exam" && clean(d.name)) (S.exams||(S.exams=[])).push({id:uid(), name:clean(d.name), date:d.date, key:pkey()});
  if(kind==="topic"||kind==="subject"){
    const ex = S.extra[pkey()] || (S.extra[pkey()]={subjects:[], topics:{}});
    const all = subjects();
    if(ex.list){
      if(kind==="subject"){ const n=clean(d.s); if(n && !ex.list.some(s=>s.name.toLowerCase()===n.toLowerCase())){ ex.list.push({name:n, topics:[]}); openSubject=ex.list.length-1; } }
      else { const s=ex.list.find(x=>x.name===f.dataset.name), t=clean(d.t); if(s && t && !s.topics.includes(t)) s.topics.push(t); }
    } else if(kind==="subject"){ const n=clean(d.s); if(n && !all.some(s=>s.name.toLowerCase()===n.toLowerCase())){ ex.subjects.push(n); openSubject=all.length; } }
    else { const n=f.dataset.name, t=clean(d.t), s=all.find(x=>x.name===n);
      if(s && t && !s.topics.includes(t)) (ex.topics[n]=ex.topics[n]||[]).push(t); }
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
  const add = list => (list||[]).forEach(s=>{ if(low(s.name)===low(paper.subject)) s.topics.filter(t=>!t.startsWith("# ")).forEach(t=>out.push(t.replace(/^(unit|module)\s*[\divx]+\s*[:.\-]\s*/i,""))); });
  add(customSyllabus(paper.uni, paper.course, paper.sem));
  Object.values(S.lib.syllabus).forEach(add); Object.values(lib.shared.syllabus).forEach(add);
  allPapers().filter(p=>low(p.subject)===low(paper.subject)).forEach(p=>items([p],true).forEach(i=>out.push(...tagsOf(i.x).topics)));
  // "A, B, C" wali line ko alag topics banao
  return uniq(out.flatMap(t=>t.split(/[,;|]/).map(s=>s.trim())));
}
function allSubjects(){
  const out=[];
  Object.values(S.lib.syllabus).concat(Object.values(lib.shared.syllabus)).forEach(l=>l.forEach(s=>out.push(s.name)));
  Object.values(UNIVERSITIES).forEach(u=>Object.values(u.courses).forEach(c=>Object.values(c.subjects||{}).forEach(l=>out.push(...l))));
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
  const give=(x, prev)=>{ if(prev && !used.has(prev.id)){ x.id=prev.id; x.tags=prev.tags; if(!x.diagramFile && norm(x.text)===norm(prev.text)) x.diagramFile=safeDiagram(prev.diagramFile); used.add(prev.id); } };
  walk(parsed, x=>give(x, byText.get(norm(x.text)+"#"+x.no)));
  walk(parsed, (x,pos)=>{ if(!x.id) give(x, byPos.get(pos)); if(!x.id) x.id=uid(); });
  parsed.forEach((s,i)=>{ s.id = old[i]?.id || uid(); });
  return parsed;
}

/* ---------- safe import ---------- */
const okId = x => typeof x==="string" && /^[a-z0-9]{1,40}$/.test(x);
const num0 = v => { const n=Number(v); return Number.isFinite(n)&&n>0 ? n : 0; };
const strs = a => Array.isArray(a) ? a.map(String) : [];
const safeDiagram = v => typeof v === "string" && (/^(?:diagrams\/)?[a-z0-9_-]+\.(?:png|jpe?g)$/i.test(v) || (v.length <= 2800000 && /^data:image\/(?:png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(v))) ? v : null;

const diagramHTML = x => safeDiagram(x.diagramFile) ? `<img class="pyq-diagram" loading="lazy" src="${esc(x.diagramFile)}" alt="${L("Question diagram","Sawal ka diagram")}">` : "";
function cleanItem(x){
  const t=x.tags||{};
  return {id:okId(x.id)?x.id:uid(), no:String(x.no||""), text:String(x.text||""), marks:num0(x.marks), diagramFile:safeDiagram(x.diagramFile),
    tags:{imp:TAGS.imp.includes(t.imp)?t.imp:"", types:strs(t.types).filter(v=>TAGS.types.includes(v)), pattern:strs(t.pattern).filter(v=>TAGS.pattern.includes(v)), topics:strs(t.topics)}};
}
function cleanPaper(p){
  if(!p || !Array.isArray(p.sections)) throw new Error("bad paper");
  return {id:okId(p.id)?p.id:uid(), status:p.status==="published"?"published":"draft", contributed:!!p.contributed, ocrDraft:!!p.ocrDraft, sourceFile:String(p.sourceFile||""),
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
/* ===== samX-Papers repo se papers + dates (apna alag PYQ repo). URL badalna ho to sirf ye ek line badlo ===== */

function fromPapersRepo(o){
  const imp={"Very important":"Most Important","Important":"Important","Regular":"Regular"};
  const item=x=>cleanItem({id:x.id, no:x.label||"", text:[x.text,x.equation].filter(Boolean).join("\n"), marks:x.marks, diagramFile:x.image, tags:{imp:imp[x.importance]||""}});
  const papers=(Array.isArray(o&&o.papers)?o.papers:[]).map(p=>{ try{
    return cleanPaper({id:p.id, status:"published", uni:"mdu", course:p.course||"B.Tech CSE (Core)", sem:p.sem, subject:p.subject, year:p.year, session:p.session, code:p.code, duration:p.duration, marks:p.marks, instructions:p.instructions,
      sections:(p.sections||[]).map(s=>({id:s.id, title:s.title, questions:(s.questions||[]).map(q=>({...item(q), or:!!q.or, subs:(q.parts||[]).map(item)}))}))});
  }catch(e){ return null; }}).filter(Boolean);
  return {papers, dates:Array.isArray(o&&o.dates)?o.dates:[]};
}
async function sxAcademicRead(key){const url=new URL('https://utdhcnorhewzrhpvnnma.supabase.co/rest/v1/academic_content');url.searchParams.set('select','payload');url.searchParams.set('key','eq.'+key);const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),5000);try{const r=await fetch(url,{headers:{apikey:'sb_publishable_aAV6GPum1YYUoaxm1b-pTw_m6dxT-16'},cache:'no-store',signal:controller.signal});if(!r.ok)throw Error('Content unavailable');const rows=await r.json();return Array.isArray(rows)&&rows.length===1?rows[0].payload:null;}finally{clearTimeout(timer)}}
async function sxContentOrFile(key,path,validate){let data=await sxAcademicRead(key).catch(()=>null);if(data&&validate(data))return data;return fetch(path,{cache:'no-store'}).then(r=>r.ok?r.json():null)}
function loadShared(){
  if(!location.protocol.startsWith("http") || !document.querySelector('link[rel="manifest"]')) return;
  lib.loading=true;
  const own=sxContentOrFile('study_library','library.json',o=>Array.isArray(o.papers)&&o.syllabus&&typeof o.syllabus==='object'&&!Array.isArray(o.syllabus)).then(o=>{
    if(o){ const c=cleanLib(o); lib.shared={papers:c.papers.filter(p=>p.status==="published"), syllabus:c.syllabus}; }
  }).catch(()=>{ lib.msg=L("The shared library could not be loaded.","Shared library load nahi ho payi."); });
  const remote=sxAcademicRead('papers').catch(()=>null);
  Promise.all([own,remote]).then(([,r])=>{
    if(r&&Array.isArray(r.dates)&&window.samxRemoteDates) window.samxRemoteDates(r.dates);
  }).finally(()=>{ lib.loading=false; if(S.profile&&['home','planner','syllabus','datesheet'].includes(route)) render(); });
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
    <p class="wrapany samx-math"><b>${it.parent&&it.parent.text?`<span class="muted">${esc(it.parent.text)}<br></span>`:""}${esc(it.x.text)}</b></p>${diagramHTML(it.x)}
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
        <b>${u?"("+esc(u.no)+")":"Q"+esc(q.no)+"."}</b><span class="txt samx-math">${esc(x.text)} ${!live&&isSavedQ(x.id)?PAW:""}${diagramHTML(x)}</span><span class="mk">${total?"["+total+"]":""}</span></button>
      ${open?`<div class="panel"><div class="row"><button class="btn small ${isSavedQ(x.id)?"saved":""}" data-act="bmQ" data-id="${x.id}" aria-pressed="${isSavedQ(x.id)}">${isSavedQ(x.id)?PAW+" Saved":"Bookmark"}</button></div>
        <div><b>Topic:</b> ${t.topics.map(esc).join(", ")||L("not tagged","tag nahi hua")}</div>
        <div><b>Importance:</b> ${t.imp||L("not tagged","tag nahi hua")}</div>
        <div><b>${L("Question type","Sawal ka type")}:</b> ${t.types.join(", ")||L("not tagged","tag nahi hua")}</div>
        ${t.pattern.length?`<div><b>Pattern:</b> ${t.pattern.join(", ")}</div>`:""}
        <div>${repeatText(it,pool)}</div><b>Collections</b>${colPicker(x.id)}</div>`:""}`;
  };
  return `<article class="sheet">
    <header><h2>${esc(UNIVERSITIES[p.uni].name.toUpperCase())}</h2><div>${esc(p.course)}${p.ocrDraft?" · branch unspecified":""}, Semester ${p.sem}</div><h3>${esc(p.subject||"Subject")}</h3>
      <div>${L("Examination","Examination")}: ${esc(examName(p))}${p.code?" · Paper code: "+esc(p.code):""}</div></header>
    <div class="meta"><span>Time: ${esc(p.duration||"-")}</span><span>Maximum marks: ${p.marks||"-"}</span></div>
    ${p.ocrDraft?`<p class="pyq-source">OCR draft · verify with original scan. ${p.sourceFile?"Source: "+esc(p.sourceFile):""}</p>`:""}${p.instructions?`<div class="wrapany"><b>Instructions:</b> ${esc(p.instructions)}</div>`:""}
    ${p.sections.map((s,i)=>`${s.title?`<div class="sec" id="sec-${i}">${esc(s.title)}</div>`:`<div id="sec-${i}"></div>`}
      ${s.questions.map(q=>`${q.or?'<div class="or">OR</div>':""}${line(q)}${q.subs.map(u=>line(q,u)).join("")}`).join("")}`).join("")}
  </article>`;
}

/* Retired typed/OCR paper screens removed. Current PDF library is registered below. */

function paperCard(p){
  return `<a class="card paper-card" href="#paper-${p.id}"><div class="row between"><h3 class="grow">${esc(p.subject)}</h3>${S.bm.papers.includes(p.id)?PAW:""}${p.sample?'<span class="tag">Sample</span>':""}${p.ocrDraft?'<span class="chip">OCR draft</span>':""}</div>
    <p>${esc(examName(p))}${p.code?" · "+esc(p.code):""}</p><p class="muted">${esc(p.course)} · ${semesterLabel(p)} · ${p.marks||"-"} marks · ${esc(p.duration||"-")} · ${items([p],false).length} questions</p></a>`;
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
    return (!f.uni||p.uni===f.uni) && (!f.course||program(p.course)===f.course) && (!f.branch||p.course==="B.Tech"||branchOf(p.course)===f.branch) && (!f.sem||p.sem==f.sem) && (!f.subject||p.subject===f.subject) && (!f.year||p.year==f.year)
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

/* ===== DRIVE PYQ: papers src/data/drive-papers.js me hain. Add karne ke liye Drive tab ka "Add Drive paper" tool use karo ===== */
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
    <p class="muted">${L("Fill it, tap Add line, repeat for more files. Then tap Copy all and paste the lines inside the [ ] of src/data/drive-papers.js on GitHub.","Bharo, Add line dabao, aur files ke liye dohrao. Phir Copy all dabake lines GitHub par src/data/drive-papers.js ke [ ] ke andar paste karo.")}</p>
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
const own = () => { const ex=(S.extra[pkey()] ||= {subjects:[], topics:{}}); if(!ex.list) ex.list=unfilteredSubjects().map(s=>({name:s.name, topics:[...s.topics]})); return ex.list; };
const moveDone = (oN,nN,oT,nT) => { const a=tkey(oN,oT), b=tkey(nN,nT); if(S.done[a]){ delete S.done[a]; S.done[b]=true; } };
Object.assign(ACTIONS,{
  sylEdit:()=>{ sylEdit=!sylEdit; askSylReset=false; },
  delTopic:el=>{ openSubject=+el.dataset.i; const name=subjects()[+el.dataset.i]?.name, s=own().find(x=>x.name===name); if(!s)return; const t=s.topics.splice(+el.dataset.j,1)[0]; delete S.done[tkey(s.name,t)]; },
  delSub:el=>{ const name=subjects()[+el.dataset.i]?.name, l=own(), i=l.findIndex(x=>x.name===name);if(i<0)return;const s=l.splice(i,1)[0]; s.topics.forEach(t=>delete S.done[tkey(s.name,t)]); },
  sylReset:()=>{ if(!askSylReset){ askSylReset=true; return; } delete S.extra[pkey()]; askSylReset=false; sylEdit=false; }
});
document.addEventListener("change", e=>{
  const el=e.target; if(!el.dataset || !el.dataset.ren) return;
  const name=subjects()[+el.dataset.i]?.name,l=own(), i=l.findIndex(x=>x.name===name), s=l[i], v=el.value.trim(); openSubject=+el.dataset.i;if(!s)return;
  if(!v){ render(); return; }
  if(el.dataset.ren==="sub"){ if(l.some((x,k)=>k!==i&&x.name===v)){ render(); return; } s.topics.forEach(t=>moveDone(s.name,v,t,t)); s.name=v; }
  else { const j=+el.dataset.j; if(s.topics[j]!==v && s.topics.includes(v)){ render(); return; } moveDone(s.name,s.name,s.topics[j],v); s.topics[j]=v; }
  save(); render();
});

/* ===== OPTIONAL LOGIN / SYNC (Firebase). Login zaruri nahi. ===== */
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
window.addEventListener("samx-sync", () => {if(route!=="setup")render()});
/* SamXStudy PYQ Studio v3 — insert before loadShared() in the existing main script. */
;(() => {
  const ownerKey='samx-pyq-owner-v2';
  let owner=false;
  try {
    const url=new URL(location.href);
    if(url.searchParams.has('owner')) {
      localStorage.setItem(ownerKey,url.searchParams.get('owner')==='1'?'1':'0');
      url.searchParams.delete('owner'); history.replaceState(null,'',url);
    }
    owner=false; // Retired local owner workspace; keep published datesheet bridge.
  } catch(e) {}
  S.prefs.admin=owner;
  const style=document.createElement('style');
  style.textContent=`
  .sx-sheet{font-family:Nunito,system-ui,sans-serif;border-radius:24px;padding:clamp(12px,3vw,24px);background:var(--card)}
  .sx-sheet header{padding:16px;border-radius:20px;background:linear-gradient(125deg,var(--card) 70%,color-mix(in srgb,var(--lav) 35%,var(--card)));color:var(--ink)}
  .sx-sheet .meta{border:0;padding:10px;border-radius:12px;background:var(--bg);font-size:.88rem;flex-wrap:wrap}
  .sx-sheet .sec{margin:26px 0 12px;font-family:inherit;font-size:.86rem}
  .sx-instructions{font-size:.86rem;color:var(--muted);white-space:pre-wrap}
  .sx-question{border:1px solid var(--line);border-radius:23px;margin:16px 0;padding:10px 12px;background:linear-gradient(145deg,var(--card) 72%,color-mix(in srgb,var(--lav) 24%,var(--card)));box-shadow:0 5px 18px #30204f0a;animation:sx-in .35s ease both}
  .sx-question:nth-of-type(3n+2){background:linear-gradient(145deg,var(--card) 72%,color-mix(in srgb,var(--lav) 24%,var(--card)))}
  .sx-question:nth-of-type(3n){background:linear-gradient(145deg,var(--card) 72%,color-mix(in srgb,var(--lav) 24%,var(--card)))}
  .sx-qline{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px;align-items:start}
  .sx-sheet .ql{grid-template-columns:auto minmax(0,1fr) auto;gap:7px;padding:7px 3px;font-size:.94rem;border-radius:12px;align-items:start}
  .sx-sheet .ql.sub{padding:5px 3px 5px 12px;font-size:.9rem;grid-template-columns:1.7em minmax(0,1fr) auto}
  .sx-qline+.sx-qline{border-top:1px solid color-mix(in srgb,var(--line) 65%,transparent)}
  .sx-qside{display:flex;align-items:center;gap:3px;flex-direction:column;padding-top:2px;max-width:94px}
  .sx-mark{font-size:.74rem;font-weight:800;white-space:nowrap;color:var(--muted)}
  .sx-priority{font-size:.65rem;font-weight:800;line-height:1.25;border-radius:8px;padding:3px 5px;text-align:center;background:transparent;color:var(--muted);border:1px solid var(--line)}
  .sx-priority.high{background:transparent;color:var(--accent)} .sx-priority.regular{background:transparent}
  .sx-book{border:0;background:transparent;color:var(--accent);cursor:pointer;border-radius:10px;width:34px;height:34px;display:grid;place-items:center;transition:transform .2s ease,background .2s ease}
  .sx-book:hover{background:var(--lav)} .sx-book:active{transform:scale(.84)} .sx-book svg{width:19px;height:19px}
  .sx-or{display:flex;align-items:center;gap:12px;margin:12px auto;max-width:85%;font-weight:800;font-size:.75rem;letter-spacing:.12em;color:var(--accent)}
  .sx-or:before,.sx-or:after{content:'';height:1px;background:var(--line);flex:1}.sx-or span{border:1px solid var(--line);border-radius:99px;padding:4px 18px;background:var(--card)}
  .sx-comp{display:inline-block;font-size:.7rem;font-weight:800;border-radius:99px;background:var(--mint);padding:3px 9px;margin:0 0 3px 3px}
  .sx-diagram{max-width:100%;max-height:260px;object-fit:contain;display:block;margin:6px auto;border-radius:10px;background:white}
  .sx-build{border-radius:24px;background:var(--card);border:1px solid var(--line);padding:14px;display:grid;gap:12px}
  .sx-build-grid{display:grid;gap:14px;min-width:0}.sx-tools{display:flex;flex-direction:column;gap:10px;min-width:0}
  .sx-edit-section{border:1px solid var(--line);background:var(--bg);padding:10px;border-radius:18px;display:grid;gap:10px;min-width:0}
  .sx-edit-q{border:1px solid var(--line);border-radius:15px;background:var(--card);padding:10px;display:grid;gap:7px;min-width:0}
  .sx-edit-row{display:grid;grid-template-columns:3.1rem minmax(0,1fr) 4.1rem;gap:6px;align-items:start}
  .sx-edit-row input{padding:7px 6px;min-height:36px}.sx-edit-row textarea{width:100%;min-height:56px;padding:7px;resize:vertical;font:inherit;border:1px solid var(--line);border-radius:10px;color:var(--ink);background:var(--bg)}
  .sx-edit-sub{border-top:1px dashed var(--line);padding:6px 0 0 8px}.sx-edit-meta{display:flex;align-items:center;flex-wrap:wrap;gap:5px}.sx-edit-meta select{width:auto;max-width:100%;min-height:32px;padding:3px 7px;font-size:.8rem}.sx-upload{display:inline-flex;cursor:pointer;font-size:.78rem;color:var(--accent);padding:4px 7px;border:1px solid var(--line);border-radius:99px}.sx-upload input{position:absolute;width:1px;height:1px;opacity:0;min-height:0}.sx-upload:focus-within{outline:2px solid var(--accent)}
  .sx-owner-link{margin-left:auto;align-self:center}.sx-build textarea{max-width:100%}.sx-edit-q .btn.small{min-height:30px;font-size:.75rem;padding:3px 8px}
  @media(min-width:1000px){.sx-build-grid{grid-template-columns:minmax(0,1fr) 180px;align-items:start}.sx-tools{position:sticky;top:16px}}
  @media(max-width:480px){.sx-sheet .ql{font-size:.88rem}.sx-sheet .ql.sub{font-size:.84rem;padding-left:5px}.sx-question{padding:8px;margin:14px 0}.sx-qside{max-width:68px}.sx-priority{font-size:.6rem}.sx-edit-row{grid-template-columns:2.7rem minmax(0,1fr) 3.6rem}}
  @keyframes sx-in{from{opacity:.3;transform:translateY(7px) scale(.99)}to{opacity:1;transform:none}}
  @media(prefers-reduced-motion:reduce){.sx-question{animation:none}.sx-book{transition:none}}
  `; document.head.append(style);
  // OR applies to the next item at either level; preserve choice flags in the raw editor.
  parsePaper=function(text){const sections=[],notes=[];let sec=null,q=null,last=null,or=false;const SUB=/^(?:\(([a-z]|[ivx]{1,4})\)|([a-z]|[ivx]{1,4})\))\s*(.*)$/i;
    const addSub=(no,rest,choice)=>{const [t,m]=takeMarks(rest);last={no,text:t,marks:m,or:!!choice&&q.subs.length>0};q.subs.push(last);};
    String(text).split('\n').forEach(raw=>{const line=raw.trim();let m;if(!line)return;if(line.length<60&&/^(section|part|unit)\s*[-–:]?\s*([a-z]|\d+|[ivx]+)\b/i.test(line)){sec={title:line,questions:[]};sections.push(sec);q=last=null;or=false;return;}if(/^\(?or\)?$/i.test(line)){or=true;return;}
    if((m=line.match(/^(?:Q(?:uestion)?\s*\.?\s*(\d+)|(\d{1,2})(?=[.)](?:\s|$)))\s*[.):\-]?\s*(.*)$/i))){if(!sec){sec={title:'',questions:[]};sections.push(sec);}q={no:m[1]||m[2],text:'',marks:0,subs:[],or:or&&sec.questions.length>0};or=false;sec.questions.push(q);last=q;const inner=m[3].match(SUB);if(inner)addSub(inner[1]||inner[2],inner[3],false);else [q.text,q.marks]=takeMarks(m[3]);return;}
    if(q&&(m=line.match(SUB))){addSub(m[1]||m[2],m[3],or);or=false;return;}if(last){const [t,mk]=takeMarks(line);last.text=(last.text?last.text+'\n':'')+t;if(mk)last.marks=mk;return;}notes.push(line.replace(/^(instructions?|note)\s*:\s*/i,''));});return {instructions:notes.join('\n'),sections};};
  paperToText=function(p){const mk=x=>x.marks?' ['+x.marks+']':'';const out=p.instructions?p.instructions.split('\n').map(l=>'Note: '+l):[];p.sections.forEach(s=>{out.push('');if(s.title)out.push(s.title);s.questions.forEach((q,j)=>{if(j&&q.or)out.push('OR');out.push('Q'+q.no+'. '+q.text+mk(q));q.subs.forEach((u,k)=>{if(k&&u.or)out.push('OR');out.push('('+u.no+') '+u.text+mk(u));});});});return out.join('\n').trim();};
  const imageOK=v=>typeof v==='string'&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v)&&v.length<420000;
  const oldClean=cleanItem; cleanItem=x=>{const n=oldClean(x);if(imageOK(x.image))n.image=x.image;if(x.or)n.or=true;return n;};
  const oldKeep=keepIds; keepIds=(parsed,old)=>{const imgs=new Map();old.forEach(s=>s.questions.forEach(q=>[q,...q.subs].forEach(x=>{if(imageOK(x.image))imgs.set(x.id,x.image);})));const out=oldKeep(parsed,old);out.forEach(s=>s.questions.forEach(q=>[q,...q.subs].forEach(x=>{if(imgs.has(x.id))x.image=imgs.get(x.id);})));return out;};
  const imgHTML=x=>imageOK(x.image)?`<img class="sx-diagram" src="${esc(x.image)}" alt="Question diagram">`:'';
  const bookmark=x=>`<button type="button" class="sx-book" data-act="bmQ" data-id="${esc(x.id)}" aria-label="${isSavedQ(x.id)?'Remove bookmark':'Bookmark question'}" aria-pressed="${isSavedQ(x.id)}"><svg viewBox="0 0 24 24" fill="${isSavedQ(x.id)?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8"><path d="M6 4h12v17l-6-4-6 4z"/></svg></button>`;
  const priority=x=>{const p=tagsOf(x).imp;return p?`<span class="sx-priority ${p==='Most Important'?'high':p==='Regular'?'regular':''}">${p==='Most Important'?'Very important':esc(p)}</span>`:'';};
  sheet=(p,live)=>{
    const pool=live?[]:items(realPapers(),true);
    const line=(q,u,s)=>{const x=u||q,t=tagsOf(x),open=!live&&lib.open===x.id;
      const it={p,q,x,s,parent:u?q:null,label:'Q'+q.no+(u?' ('+u.no+')':'')};
      const computed=!u&&!x.marks&&q.subs.length&&q.subs.every(v=>v.marks)?choiceMarks(q.subs,v=>v.marks).total:0;
      return `<div class="sx-qline"><button type="button" class="ql ${u?'sub':''} ${lib.jump===x.id?'flash':''}" id="q-${esc(x.id)}" ${live?'disabled':`data-act="openPanel" data-id="${esc(x.id)}" aria-expanded="${open}"`}><b>${u?'('+esc(u.no)+')':'Q'+esc(q.no)+'.'}</b><span class="txt">${esc(x.text)||(!u&&q.subs.length?'':'—')}${imgHTML(x)}</span><span class="sx-mark">${x.marks?'['+x.marks+']':computed?'['+computed+']':''}</span></button><div class="sx-qside">${priority(x)}${live?'':bookmark(x)}</div></div>${open?`<div class="panel"><div><b>Importance:</b> ${esc(t.imp||'Not tagged')}</div><div><b>Topic:</b> ${esc(t.topics.join(', ')||'Not tagged')}</div><div><b>Type:</b> ${esc(t.types.join(', ')||'Not tagged')}</div>${repeatText(it,pool)}<b>Collections</b>${colPicker(x.id)}</div>`:''}`;
    };
    return `<article class="sheet sx-sheet"><header><h2>${esc(p.subject||'Subject')}</h2><div>${esc(UNIVERSITIES[p.uni].name)} · ${esc(p.course)} · Semester ${p.sem}</div><div>${esc(examName(p))}${p.code?' · '+esc(p.code):''}</div></header><div class="meta"><span>Time: ${esc(p.duration||'—')}</span><span>Maximum marks: ${p.marks||'—'}</span></div>${p.instructions?`<p class="sx-instructions"><b>Instructions:</b> ${esc(p.instructions)}</p>`:''}${p.sections.map((s,i)=>`<div id="sec-${i}" ${s.title?'class="sec"':''}>${esc(s.title)}</div>${s.questions.map((q,j)=>`${q.or?'<div class="sx-or"><span>OR</span></div>':''}<section class="sx-question">${line(q,null,s)}${q.subs.map((u,k)=>`${k&&u.or?'<div class="sx-or sx-inner-or"><span>OR</span></div>':''}${line(q,u,s)}`).join('')}</section>`).join('')}`).join('')}</article>`;
  };
  // Owner controls are hidden on normal visits. This is a UI preference, not authentication.
  const oldRender=render; render=function(){S.prefs.admin=owner;oldRender();const root=$('#app');if(!root)return;const tabs=root.querySelector('.tabs');if(tabs){const a=tabs.querySelector('a[href="#pyq-manage"]');if(!owner)a?.remove();else if(a){a.textContent='⚙ Studio';a.classList.add('sx-owner-link');}}};
  const oldManage=SCREENS['pyq-manage']; SCREENS['pyq-manage']=()=>owner?oldManage().replace(/<section class="card"><div class="item"><label><input type="checkbox" data-pref="admin"[\s\S]*?<\/section>/,'<section class="card"><p class="muted">Owner tools are local. Export library.json and push it to publish.</p><button class="btn small" data-act="sxExitOwner">Exit owner mode</button></section>'):head('PYQ Studio')+'<section class="card"><p>Student view. Browse published papers.</p><a class="btn" href="#pyq">Back to papers</a></section>';
  const oldPrefs=SCREENS.prefs;SCREENS.prefs=()=>oldPrefs()+(owner?'<section class="card"><h2>Owner tools</h2><a class="btn main" href="#pyq-manage">Open PYQ Studio</a><button class="btn" data-act="sxExitOwner">Exit owner mode</button></section>':'');
  ACTIONS.sxExitOwner=()=>{owner=false;S.prefs.admin=false;try{localStorage.removeItem(ownerKey);}catch(e){}window.sxSectionGo('#pyq');};
  const item=(no,marks=0)=>({id:uid(),no:String(no),text:'',marks, tags:{imp:'',types:[],pattern:[],topics:[]}});
  const question=(no,marks=0,or=false)=>({...item(no,marks),or,subs:[]});
  const section=title=>({id:uid(),title,questions:[]});
  const ed=()=>S.editing;
  const rewrite=()=>{ed().text=paperToText(ed());};
  const find=id=>items([ed()],true).find(i=>i.x.id===id);
  const nextNo=()=>Math.max(0,...ed().sections.flatMap(s=>s.questions.map(q=>Number(q.no)||0)))+1;
  const subNo=q=>{for(let n=0;n<26;n++){const a=String.fromCharCode(97+n);if(!q.subs.some(x=>x.no===a))return a;}return String(q.subs.length+1);};
  const refresh=()=>{rewrite();save();const pv=$('#preview'),checks=$('#checks'),tags=$('#tags');if(pv)pv.innerHTML=sheet(ed(),true);if(checks)checks.innerHTML=checksHtml();if(tags)tags.innerHTML=tagEditor();};
  let raw=false;
  const oldAdd=ACTIONS.addPaper; ACTIONS.addPaper=el=>{if(!owner)return;raw=false;oldAdd(el);};
  const oldEdit=ACTIONS.editPaper; ACTIONS.editPaper=el=>{if(!owner)return;raw=false;oldEdit(el);};
  const guard=fn=>el=>{if(!owner||!ed())return;fn(el);rewrite();};
  ACTIONS.sxPreset=guard(()=>{if(ed().sections.length&&!confirm('Replace the current questions with a blank 75-mark template?'))return;const first=section('');const q=question(1);q.subs=Array.from({length:6},(_,i)=>item(String.fromCharCode(97+i),2.5));first.questions=[q];ed().sections=[first,...Array.from({length:4},(_,i)=>{const s=section('Section '+String.fromCharCode(65+i));s.questions=[question(2+i*2,15),question(3+i*2,15,true)];return s;})];ed().instructions='';ed().marks=75;ed().duration='3 hours';});
  ACTIONS.sxSection=guard(()=>{const n=ed().sections.filter(s=>s.title).length;ed().sections.push(section('Section '+String.fromCharCode(65+n)));});
  ACTIONS.sxQ=guard(el=>{const s=ed().sections[+el.dataset.s];s.questions.push(question(nextNo(),0,el.dataset.or==='1'&&s.questions.length>0));});
  ACTIONS.sxSub=guard(el=>{const q=find(el.dataset.id).q;const u=item(subNo(q));u.or=el.dataset.or==='1'&&q.subs.length>0;q.subs.push(u);});
  ACTIONS.sxBlank=guard(()=>{if(ed().sections.length&&!confirm('Replace questions with one blank section?'))return;const s=section('');s.questions=[question(1)];ed().sections=[s];});
  ACTIONS.sxDelete=guard(el=>{const i=find(el.dataset.id);if(!i)return;if(!confirm('Remove this item?'))return;const a=i.x===i.q?i.s.questions:i.q.subs;const idx=a.indexOf(i.x);a.splice(idx,1);if(idx===0&&a[0])a[0].or=false;});
  ACTIONS.sxDelSection=guard(el=>{if(confirm('Remove this section and its questions?'))ed().sections.splice(+el.dataset.s,1);});
  ACTIONS.sxRemoveImage=guard(el=>{delete find(el.dataset.id).x.image;});
  ACTIONS.sxRaw=el=>{if(!owner||!ed())return;if(raw)syncText();else rewrite();raw=!raw;};
  const row=(x,q,isSub)=>`<div class="sx-edit-row"><input aria-label="${isSub?'Part':'Question number'}" data-sx="no" data-id="${x.id}" value="${esc(x.no)}"><textarea aria-label="Question text" data-sx="text" data-id="${x.id}" placeholder="${isSub?'Sub-question':'Question / heading'}">${esc(x.text)}</textarea><input aria-label="Marks" type="number" min="0" step="0.5" data-sx="marks" data-id="${x.id}" value="${x.marks||''}" placeholder="Marks"></div><div class="sx-edit-meta"><select data-sx="imp" data-id="${x.id}" aria-label="Importance">${option([['Most Important','Very important'],['Important','Important'],['Regular','Regular']],tagsOf(x).imp,'Not tagged')}</select><label class="sx-upload">+ Image<input type="file" data-sx="image" data-id="${x.id}" accept="image/png,image/jpeg,image/webp"></label>${x.image?`<button class="btn small" data-act="sxRemoveImage" data-id="${x.id}">Remove image</button>`:''}<button class="btn small" data-act="sxDelete" data-id="${x.id}">Remove</button></div>${imgHTML(x)}`;
  const build=()=>`<section class="sx-build"><div class="row between"><h2>2. Question builder</h2><button class="btn small" data-act="sxRaw">${raw?'Visual editor':'Paste text'}</button></div>${raw?`<textarea id="paper-text" class="big-text" aria-label="Paper text">${esc(ed().text)}</textarea>`:`<div class="sx-build-grid"><div class="stack"><label>Instructions<textarea data-sx="instructions" rows="2">${esc(ed().instructions)}</textarea></label>${ed().sections.map((s,i)=>`<div class="sx-edit-section"><div class="row"><input class="grow" aria-label="Section title" placeholder="Compulsory (no section heading)" data-sx="title" data-s="${i}" value="${esc(s.title)}"><button class="btn small" data-act="sxDelSection" data-s="${i}">Remove</button></div>${s.questions.map((q,j)=>`${q.or?'<div class="sx-or"><span>OR</span></div>':''}<div class="sx-edit-q"><div class="row between"><b>Q${esc(q.no)}</b>${j?`<label class="sx-edit-meta" style="flex-direction:row"><input type="checkbox" data-sx="or" data-id="${q.id}" ${q.or?'checked':''}> OR above</label>`:''}</div>${row(q,q,false)}${q.subs.map((u,k)=>`<div class="sx-edit-sub">${k?`<label class="sx-edit-meta" style="flex-direction:row"><input type="checkbox" data-sx="or" data-id="${u.id}" ${u.or?'checked':''}> OR with previous part</label>`:''}${row(u,q,true)}</div>`).join('')}<div class="row"><button class="btn small" data-act="sxSub" data-id="${q.id}">+ Part</button><button class="btn small" data-act="sxSub" data-id="${q.id}" data-or="1" ${q.subs.length?'':'disabled'}>+ OR part</button></div></div>`).join('')}<div class="row"><button class="btn small" data-act="sxQ" data-s="${i}">+ Question</button><button class="btn small" data-act="sxQ" data-s="${i}" data-or="1">+ OR alternative</button></div></div>`).join('')}</div><aside class="sx-tools"><button class="btn main" data-act="sxPreset">75-mark preset (optional)</button><button class="btn" data-act="sxBlank">Blank paper</button><button class="btn" data-act="sxSection">+ Section</button><p class="muted">Use any structure. OR can be between main questions or between parts (a) and (b). Edit labels, marks and instructions freely.</p><p class="muted">Importance is a manual study tag, not an exam prediction. Draft autosaves here.</p></aside></div>`}</section>`;
  const oldEditor=editorScreen; editorScreen=()=>{const html=oldEditor();return owner?html.replace(/<section class="card"><h2>2\.[\s\S]*?(?=<section class="card"><h2>3\.)/,build()):html;};
  const oldProblems=problems;problems=p=>{const list=oldProblems(p).filter(msg=>!items([p],true).some(i=>i.x.image&&i.x===i.q&&!i.q.subs.length&&msg.startsWith(i.label+': ')));items([p],true).forEach(i=>{if((i.x!==i.q||!i.q.subs.length)&&!i.x.text.trim()&&!i.x.image)list.push(i.label+': question text');});return [...new Set(list)];};
  // Blank draft entries must remain editable; do not reparse the generated text on each visual save.
  const oldSync=syncText; syncText=()=>{if(owner&&!raw){rewrite();return;}oldSync();};
  function choiceMarks(list, marks){let total=0, group=[], unequal=false;const flush=()=>{if(group.length){total+=group[0];if(group.some(v=>v!==group[0]))unequal=true;group=[];}};list.forEach((x,i)=>{if(!i||!x.or)flush();group.push(marks(x));});flush();return {total,unequal};}
  const oldWarnings=warnings; warnings=p=>{const w=oldWarnings(p).filter(t=>!t.startsWith('Question marks add up')&&!t.startsWith('Sawalon ke marks'));let unequal=false,total=0;for(const s of p.sections){const r=choiceMarks(s.questions,q=>{const r=choiceMarks(q.subs,u=>u.marks||0);unequal||=r.unequal;return q.marks||r.total;});total+=r.total;unequal||=r.unequal;}if(unequal)w.push('Some OR alternatives have unequal marks; verify against the paper.');if(p.marks&&total&&total!==p.marks)w.push('Estimated attempted marks: '+total+' / '+p.marks+'. Check the printed instructions.');return w;};
  const update=el=>{if(!owner||!ed()||raw)return;const k=el.dataset.sx;if(!k||k==='image')return;if(k==='instructions')ed().instructions=el.value;else if(k==='title')ed().sections[+el.dataset.s].title=el.value;else {const i=find(el.dataset.id);if(!i)return;if(k==='imp')i.x.tags={...tagsOf(i.x),imp:el.value};else if(k==='or')i.x.or=el.checked;else if(k==='marks')i.x.marks=Math.max(0,Number(el.value)||0);else i.x[k]=el.value;}refresh();};
  document.addEventListener('input',e=>{if(e.target.dataset.sx&&!['image','or','imp'].includes(e.target.dataset.sx))update(e.target);});
  document.addEventListener('change',e=>{const el=e.target,k=el.dataset.sx;if(!owner||!ed()||!k)return;if(k==='or'||k==='imp'){update(el);if(k==='or')render();}if(k==='image'){const file=el.files?.[0],id=el.dataset.id,pid=ed().id;if(!file)return;if(file.size>300000||!['image/png','image/jpeg','image/webp'].includes(file.type)){alert('Use PNG, JPEG or WebP under 300 KB.');el.value='';return;}const reader=new FileReader();reader.onload=()=>{if(!ed()||ed().id!==pid||!imageOK(reader.result))return;const i=find(id);if(i){i.x.image=reader.result;refresh();render();}};reader.readAsDataURL(file);}});

  // App-wide typography: handwritten display/text, sans for metadata and controls.
  const font=document.createElement('link');font.rel='stylesheet';font.href='https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap';document.head.append(font);
  style.textContent+=`
  body,h1,h2,h3,.sx-sheet,.sx-sheet h2,.sx-sheet h3{font-family:'Patrick Hand',Nunito,system-ui,sans-serif}
  body{font-size:1.12rem;line-height:1.45}h1{font-size:2rem}h2{font-size:1.45rem}h3{font-size:1.2rem}
  .btn,input,select,textarea,.muted,.tag,.chip,.meta,.sx-qside,.sx-mark,.sx-or,body>nav,.clock,.sx-edit-meta,.sx-date-meta{font-family:Nunito,system-ui,sans-serif}
  .card{box-shadow:0 3px 18px #30204f07}.sx-sheet .ql{font-size:1.12rem}.sx-sheet .ql.sub{font-size:1.04rem;padding-top:3px;padding-bottom:3px}
  .sx-question{margin:18px 0;padding:10px 12px;box-shadow:0 3px 14px #30204f08}.sx-question .sx-qline{border-top-color:transparent}
  .sx-inner-or{margin:3px 0 3px 1.3rem;max-width:62%;font-size:.65rem}.sx-inner-or span{padding:1px 12px}
  .sx-focus-island{display:inline-flex;align-items:center;justify-content:space-between;gap:14px;max-width:100%;padding:10px 16px;border-radius:999px;border:1px solid var(--line);background:linear-gradient(120deg,var(--card),color-mix(in srgb,var(--lav) 28%,var(--card)));color:var(--ink);text-decoration:none;box-shadow:0 5px 16px #30204f0c;font-family:Nunito,system-ui,sans-serif;font-size:.88rem;font-weight:800;transition:transform .18s ease}.sx-focus-island:active{transform:scale(.98)}.sx-focus-time{font-variant-numeric:tabular-nums;color:var(--accent)}
  .sx-date-row{display:grid;grid-template-columns:5.5rem minmax(0,1fr) auto;align-items:center;gap:10px;padding:12px 0;border-top:1px solid var(--line)}.sx-date-meta{font-size:.8rem;color:var(--muted)}.sx-date-day{border:1px solid var(--line);background:var(--bg);border-radius:12px;padding:8px;text-align:center;font-family:Nunito,system-ui,sans-serif;font-size:.78rem}.sx-date-day strong{display:block;font-size:1.25rem;line-height:1.1}.sx-date-row .grow{overflow-wrap:anywhere}
  @media(max-width:480px){.sx-sheet .ql{font-size:1.03rem}.sx-sheet .ql.sub{font-size:.98rem}.sx-question{padding:8px}.sx-date-row{grid-template-columns:4.2rem minmax(0,1fr) auto;gap:7px}}
  @media(prefers-reduced-motion:reduce){.sx-focus-island{transition:none}}
  `;
  const oldHome=SCREENS.home;
  SCREENS.home=()=>oldHome()+(()=>{const rows=publicDates().rows.filter(matchesProfile).filter(x=>upcomingExam(x)).slice(0,12);return rows.length?`<section class="card"><h2>Upcoming exams</h2><div class="sx-date-items" data-sx-limit="dates">${dateRows(rows,false)}</div></section>`:'';})();
  setInterval(()=>{const el=document.getElementById('sx-focus-time');if(route==='home'&&el)el.textContent=fmt(remaining());},500);
  // Datesheet is a separate static library: owner edits locally, exports JSON, publishes via GitHub.
  const dateKey='samx-datesheet-v3';
  const blankDates=()=>({title:'Exam datesheet',pdf:'',rows:[]});
  const validDate=x=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(x))return false;const d=new Date(x+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===x;};
  const safeLink=x=>{try{const u=new URL(String(x));return u.protocol==='https:'?u.href:'';}catch(e){return '';}};
  const cleanDates=x=>({title:String(x?.title||'Exam datesheet').slice(0,160),pdf:safeLink(x?.pdf),rows:(Array.isArray(x?.rows)?x.rows:[]).filter(r=>r&&validDate(String(r.date))&&String(r.subject||'').trim()).map(r=>({id:okId(r.id)?r.id:uid(),date:String(r.date),subject:String(r.subject).slice(0,180),time:String(r.time||'').slice(0,100),uni:String(r.uni||'mdu'),course:String(r.course||'all'),sem:Number(r.sem)||0,code:String(r.code||'').slice(0,80),sub:String(r.sub||'').slice(0,20)})).sort((a,b)=>a.date.localeCompare(b.date))});
  let sharedDates=cleanDates({title:'First-year exam datesheet',pdf:'',rows:[['2026-12-22','Maths 1','maths1'],['2026-12-28','Physics','physics'],['2026-12-31','Chemistry','chem'],['2027-01-04','PPS','pps'],['2027-01-07','BEEE','beee'],['2027-01-09','WT','wt'],['2027-01-12','English','english'],['2027-01-14','UHV','uhv'],['2027-01-16','IoT','iot']].map(([date,subject,sub],i)=>({id:'d'+i,date,subject,sub,time:sub==='maths1'?'2:00 PM – 5:00 PM':'',course:'all',sem:1}))}), localDates=null,dateEdit=null,dateMsg='';
  try{const v=localStorage.getItem(dateKey);if(v)localDates=cleanDates(JSON.parse(v));}catch(e){}
  const kuDates=cleanDates({title:'Kumaun University · NEP Sem 1 · 2026–27',rows:SYL.universities?.kumaun?.exams||[]}).rows;
  function publicDates(){const base=owner&&localDates?localDates:sharedDates;return {...base,rows:[...base.rows.filter(r=>r.uni!=='kumaun'),...kuDates].sort((a,b)=>a.date.localeCompare(b.date))};}
  let winterRemoteDates=[];
  window.samxRemoteDates=list=>{winterRemoteDates=Array.isArray(list)?list:[];const rem=(Array.isArray(list)?list:[]).map((d,i)=>({id:'pr'+i+String(d.id||'').slice(0,20),date:String(d.date||''),subject:String(d.subject||''),time:String(d.time||''),uni:String(d.uni||'mdu'),course:String(d.course||'all'),sem:Number(d.sem)||0,code:String(d.code||''),sub:winterSubjectKey(d.subject)})).filter(r=>validDate(r.date)&&r.subject);if(!rem.length)return;const key=r=>r.uni+'|'+winterSubjectKey(r.subject)+'|'+r.course+'|'+Number(r.sem||0);const keys=new Set(rem.map(key));sharedDates=cleanDates({...sharedDates,rows:[...sharedDates.rows.filter(r=>!keys.has(key(r))),...rem]});};
  const SUBRX={dsa:/data structures|\bdsa\b/i,maths1:/maths?[- ]?(i\b|1)/i,maths2:/maths?[- ]?(ii\b|2)/i,physics:/physics/i,chem:/chemistry/i,pps:/programming|\bpps\b/i,beee:/beee|basic electrical/i,wt:/workshop|\bwt\b/i,english:/english/i,uhv:/human values|\buhv\b/i,iot:/internet of things|\biot\b/i};
  function mySubs(){const out=new Set();try{subjects().forEach(s=>{for(const k in SUBRX)if(SUBRX[k].test(s.name))out.add(k);});}catch(e){}return out;}
  /* samx-winter-date-bridge */
  function winterSubjectKey(s){const v=String(s||'').trim();if(/(?:math(?:ematics|s)?)[\s-]*(?:ii\b|2\b)/i.test(v))return 'maths2';if(/(?:math(?:ematics|s)?)[\s-]*(?:i\b|1\b)/i.test(v))return 'maths1';for(const k in SUBRX)if(k!=='maths1'&&k!=='maths2'&&SUBRX[k].test(v))return k;return v.toLowerCase().replace(/[^a-z0-9]/g,'');}
  function matchesProfile(r){if(!S.profile||!window.SamXLibraryScope.sameUniversity(r,S.profile))return false;const p=S.profile,course=String(r.course||'all');if(isAllCourses(p))return true;if(p.uni==='kumaun')return (!r.sem||Number(r.sem)===Number(p.sem))&&window.SamXLibraryScope.catalogIds(p,SYL).includes(r.sub);const scope=course.toLowerCase()==='all'||course==='B.Tech'&&p.course.startsWith('B.Tech')||course===p.course;if(!scope||r.sem&&Number(r.sem)!==Number(p.sem))return false;const key=SYL.subjects[r.sub]?r.sub:winterSubjectKey(r.subject);return !!key&&subjects().some(s=>s.name===SYL.subjects[key]?.[0]||winterSubjectKey(s.name)===key);}
  window.samxWinterDates=()=>{const groups=new Map();const weight=r=>(r.course===S.profile.course?4:r.course==='B.Tech'?2:0)+(Number(r.sem)===Number(S.profile.sem)?1:0);for(const r of publicDates().rows.filter(matchesProfile)){const k=(r.uni==='kumaun'?r.sub:winterSubjectKey(r.subject))+(isAllCourses(S.profile)?'|'+r.course+'|'+r.sem:'');const group=groups.get(k)||[];group.push(r);groups.set(k,group);}const out=[];for(const group of groups.values()){const highest=Math.max(...group.map(weight));let chosen=group.filter(r=>weight(r)===highest);if(chosen.some(r=>r.id.startsWith('pr')))chosen=chosen.filter(r=>r.id.startsWith('pr'));const seen=new Set();for(const r of chosen){const k=r.date+'|'+r.code;if(!seen.has(k)){seen.add(k);out.push(r);}}}return out.sort((a,b)=>a.date.localeCompare(b.date));};
  function writeDates(d){localDates=cleanDates(d);try{localStorage.setItem(dateKey,JSON.stringify(localDates));dateMsg='Saved on this device. Export to publish.';}catch(e){dateMsg='Browser storage failed. Export your datesheet before leaving.';}}
  function dateSubject(r){const key=r.uni==='kumaun'?r.sub:(SYL.subjects[r.sub]?r.sub:winterSubjectKey(r.subject));return {key,title:SYL.subjects[key]?.[0]};}
  function dateRows(rows,editing){const visible=new Set(subjects().map(s=>s.name));return rows.length?rows.map(r=>{
    const {key,title}=dateSubject(r),active=title&&visible.has(title),past=!upcomingExam(r);
    const checklist=active?`<a class="sx-date-checklist" href="#syllabus/subject/${encodeURIComponent(title)}">Syllabus →</a>`:title?`<a class="sx-date-checklist" href="#setup">Select subject →</a>`:'';
    return `<div class="sx-date-row${past?' sx-date-past':''}"><div class="sx-date-day"><strong>${r.date.slice(8)}</strong>${esc(new Date(r.date+'T00:00:00').toLocaleDateString('en-IN',{month:'short',year:'numeric'}))}</div><div class="sx-date-info"><span class="sx-date-icon">${window.SamXSubjectArt?.icon(key)||''}</span><div class="grow"><b>${esc(r.subject)}</b><div class="sx-date-meta">${[r.time||'Time not supplied',r.code,(editing||isAllCourses(S.profile))?(r.course==='all'?'All branches':r.course):'',(editing||isAllCourses(S.profile))&&r.sem?'Sem '+r.sem:'',past?'Past exam':''].filter(Boolean).map(esc).join(' · ')}</div></div></div>${editing?`<div class="stack" style="gap:4px"><button class="btn small" data-act="sxDateEdit" data-id="${r.id}">Edit</button><button class="btn small" data-act="sxDateDel" data-id="${r.id}">Remove</button></div>`:checklist}</div>`;
  }).join(''):'<p class="muted">No dates added for this view yet.</p>';}
  let allDates=false;
  SCREENS.datesheet=()=>{const d=S.profile.uni==='mdu'?publicDates():{...blankDates(),title:'Kumaun University · B.Sc. Sem 1 · 2026–27',rows:publicDates().rows.filter(r=>window.SamXLibraryScope.sameUniversity(r,S.profile))},rows=allDates?d.rows.filter(r=>window.SamXLibraryScope.sameUniversity(r,S.profile)):window.samxWinterDates();const r=dateEdit||{id:'',subject:'',date:'',time:'',course:S.profile.course,sem:S.profile.sem,code:''};return `<div class="row between"><h1>Datesheet</h1><a class="btn small" href="#exams">Exam links</a></div><section class="card"><h2>${esc(d.title)}</h2><p class="muted">All times are IST. Check the university notice for changes. ${S.profile.uni==='kumaun'?'The supplied DSC/GE schedule is listed; AEC, SEC and VAC dates are not supplied.':'Times not published in this schedule are marked accordingly.'}</p>${d.pdf?`<a class="btn" href="${esc(d.pdf)}" target="_blank" rel="noopener noreferrer">Open original notice / PDF</a>`:''}<div class="row"><button class="btn small" data-act="sxDateFilter" aria-pressed="${!allDates}" data-v="my">My subjects</button><button class="btn small" data-act="sxDateFilter" aria-pressed="${allDates}" data-v="all">All exams</button></div>${dateRows(rows,false)}</section>${owner?`<section class="card"><h2>Datesheet editor</h2><p class="muted">Owner-only controls (local, not a login).</p>${dateMsg?`<p role="status">${esc(dateMsg)}</p>`:''}<label>Notice title<input id="sx-d-title" value="${esc(d.title)}"></label><label>Original PDF / notice URL (HTTPS)<input id="sx-d-pdf" type="url" value="${esc(d.pdf)}" placeholder="https://…"></label><button class="btn small" data-act="sxDateMeta">Save notice details</button><hr><h3>${r.id?'Edit exam':'Add exam'}</h3><label>Subject<input id="sx-d-sub" value="${esc(r.subject)}"></label><div class="two"><label>Date<input id="sx-d-date" type="date" value="${esc(r.date)}"></label><label>Time<input id="sx-d-time" value="${esc(r.time)}" placeholder="9:30 AM – 12:30 PM"></label><label>Course / branch<select id="sx-d-course">${option([['all','All branches'],...Object.keys(UNIVERSITIES.mdu.courses)],r.course)}</select></label><label>Semester<select id="sx-d-sem">${option([[0,'All semesters'],1,2,3,4,5,6,7,8],r.sem)}</select></label></div><label>Paper code (optional)<input id="sx-d-code" value="${esc(r.code)}"></label><div class="row"><button class="btn main" data-act="sxDateSave">${r.id?'Update exam':'+ Add exam'}</button>${r.id?'<button class="btn" data-act="sxDateCancel">Cancel</button>':''}</div>${dateRows(d.rows,true)}<button class="btn main" data-act="sxDateExport">Download datesheet.json</button><p class="muted">Push this file beside index.html to share the schedule with students.</p></section>`:''}`;};
  const oldExams=SCREENS.exams;SCREENS.exams=()=>`<section class="card"><div class="row between"><h2>Datesheet</h2><a class="btn main" href="#datesheet">Open</a></div><p class="muted">Published schedule, exam dates and original notice.</p></section>`+oldExams();
  const prefsWithOwner=SCREENS.prefs;SCREENS.prefs=()=>prefsWithOwner()+(owner?'<section class="card"><h2>Datesheet</h2><a class="btn" href="#datesheet">Manage datesheet</a></section>':'');
  ACTIONS.sxDateFilter=el=>{allDates=el.dataset.v==='all';};
  const dateGuard=fn=>el=>{if(owner)fn(el);};
  ACTIONS.sxDateMeta=dateGuard(()=>{const title=$('#sx-d-title').value.trim(),pdf=$('#sx-d-pdf').value.trim();if(pdf&&!safeLink(pdf)){dateMsg='Use a valid HTTPS link.';return;}writeDates({...publicDates(),title,pdf});});
  ACTIONS.sxDateSave=dateGuard(()=>{const date=$('#sx-d-date').value,subject=$('#sx-d-sub').value.trim();if(!validDate(date)||!subject){dateMsg='Enter a subject and valid date.';return;}const r={id:dateEdit?.id||uid(),date,subject,time:$('#sx-d-time').value.trim(),course:$('#sx-d-course').value,sem:Number($('#sx-d-sem').value),code:$('#sx-d-code').value.trim()};const d=publicDates();writeDates({...d,rows:[...d.rows.filter(x=>x.id!==r.id),r]});dateEdit=null;});
  ACTIONS.sxDateEdit=dateGuard(el=>{dateEdit=publicDates().rows.find(r=>r.id===el.dataset.id)||null;});
  ACTIONS.sxDateCancel=dateGuard(()=>{dateEdit=null;});
  ACTIONS.sxDateDel=dateGuard(el=>{if(confirm('Remove this exam?')){const d=publicDates();writeDates({...d,rows:d.rows.filter(x=>x.id!==el.dataset.id)});if(dateEdit?.id===el.dataset.id)dateEdit=null;}});
  ACTIONS.sxDateExport=dateGuard(()=>{const blob=new Blob([JSON.stringify(publicDates(),null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='datesheet.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);});
  if(location.protocol.startsWith('http'))sxContentOrFile('datesheet','datesheet.json',o=>Array.isArray(o.rows)).then(d=>{if(d){sharedDates=cleanDates(d);if(winterRemoteDates.length)window.samxRemoteDates(winterRemoteDates);if(['home','datesheet'].includes(route))render();}}).catch(()=>{});
})();

/* Native PDF archive: public read-only; files are uploaded by the project owner in Storage. */
(()=>{
  const base='https://utdhcnorhewzrhpvnnma.supabase.co/storage/v1/object';
  const apiKey="sb_publishable_aAV6GPum1YYUoaxm1b-pTw_m6dxT-16";
  const subjectsBySlug={'maths-i':'Mathematics – I','maths-ii':'Mathematics – II','physics-i':'Physics – I (legacy scheme)','physics-ii':'Physics – II (legacy scheme)','semiconductor-physics':'Semiconductor Physics','chemistry':'Engineering Chemistry','beee':'Basic Electrical and Electronics Engineering','uhv':'Universal Human Values','pps':'Programming for Problem Solving','iot':'Internet of Things','workshop':'Workshop Technology','english':'English'};
  const months=['','January','February','March','April','May','June','July','August','September','October','November','December'];
  let rows=[],loading=false,loaded=false,error='',chosenYear=null,chosenSubject=null,selected=null,scope='my',lastProfile='',expanded=false;
  function parse(name){
    const m=/^sem([1-8])__([a-z0-9-]+)__(\d{4})-(0[1-9]|1[0-2])__([a-z0-9-]+)__([a-z0-9-]+)\.pdf$/i.exec(name);
    if(!m)return null;
    return {name,sem:Number(m[1]),slug:m[2].toLowerCase(),year:Number(m[3]),month:Number(m[4]),code:m[5],variant:m[6].toLowerCase()};
  }
  function cleanPaperCatalog(items){
    const unique=[...new Map(items.map(p=>[p.name,p])).values()];
    // These known designs are alternate layouts of the same legacy paper.
    const key=p=>[p.sem,p.slug,p.year,p.month,p.code.toLowerCase()].join('|');
    const preferred=new Set(unique.filter(p=>p.slug==='maths-i'&&['snowy-village','original'].includes(p.variant)).map(key));
    const filtered=unique.filter(p=>!(p.slug==='maths-i'&&p.variant==='winter-reference'&&preferred.has(key(p))));
    return filtered.sort((a,b)=>b.year-a.year||b.month-a.month||a.slug.localeCompare(b.slug)||Number(b.variant==='original')-Number(a.variant==='original')||a.code.localeCompare(b.code)||a.variant.localeCompare(b.variant));
  }
  function refresh(){if(route==='pyq'&&S.profile)render()}
  async function load(){
    if(loading)return;
    loading=true;error='';refresh();
    try{
      const next=[];const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
      try{
        for(let offset=0;;offset+=100){
          const r=await fetch(base+'/list/pyqs',{method:'POST',headers:{apikey:apiKey,'Content-Type':'application/json'},body:JSON.stringify({prefix:'',limit:100,offset,sortBy:{column:'name',order:'asc'}}),signal:controller.signal});
          if(!r.ok)throw Error('Storage request failed');
          const batch=await r.json();if(!Array.isArray(batch))throw Error('Invalid catalog');
          for(const item of batch){if(typeof item.name!=='string')continue;const p=parse(item.name);if(p)next.push(p);}
          if(batch.length<100)break;
        }
      }finally{clearTimeout(timer)}
      rows=cleanPaperCatalog(next);loaded=true;
    }catch(e){rows=cleanPaperCatalog(rows);loaded=true;error='Could not load the online PDF library. Retry to refresh published files.'}
    finally{loading=false;if(selected&&!rows.some(p=>p.name===selected))selected=null;refresh()}
  }
  const url=p=>base+'/public/pyqs/'+encodeURIComponent(p.name);
  const label=p=>subjectsBySlug[p.slug]||p.slug.split('-').map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(' ');
  const variant=p=>p.reconstructed?'Reconstructed · PNG paper':p.variant==='original'?'Original PDF':p.variant.replace(/-/g,' ');
  const btn=(action,text,value='')=>'<button type="button" class="btn small" data-pdf-action="'+action+'" data-pdf-value="'+esc(value)+'">'+text+'</button>';
  const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" width="28" height="28" aria-hidden="true"><path d="M6 2h8l4 4v16H6z"/><path d="M14 2v5h5M9 12h6m-6 4h6"/></svg>';
  let lastPath="";
  function parsePath(){const m=/^#pyq(?:\/(my|all)(?:\/([a-z0-9-]+)(?:\/(\d{4}))?)?)?$/.exec(location.hash);scope=m?.[1]==="all"?"all":"my";chosenSubject=m?.[2]||null;chosenYear=m?.[3]?Number(m[3]):null;if(lastPath!==location.hash){lastPath=location.hash;expanded=false}}
  function step(hash,back=false,replace=false){if(window.sxSectionGo){window.sxSectionGo(hash);return}if(hash===location.hash)return;if(back&&history.state?.sxPyqFrom===hash){history.back();return}const old=location.href;const state={...history.state};delete state.samxPdfReader;if(!back&&!replace)state.sxPyqFrom=location.hash;else if(!replace)delete state.sxPyqFrom;history[back||replace?"replaceState":"pushState"](state,"",hash);window.dispatchEvent(new HashChangeEvent("hashchange",{oldURL:old,newURL:location.href}))}
  const pathFor=(s=scope,sub=null,year=null)=>"#pyq"+(s==="all"||sub?"/"+s:"")+(sub?"/"+sub:"")+(year?"/"+year:"");
  SCREENS.pyq=()=>{
    parsePath();
    const semester=Number(S.profile?.sem)||1;
    const profileKey=window.SamXLibraryScope.key(S.profile);
    if(profileKey!==lastProfile){lastProfile=profileKey;selected=null;expanded=false;}
    const visible=rows.filter(p=>window.SamXLibraryScope.sameUniversity(p,S.profile)&&(scope==='all'||window.SamXLibraryScope.paperMatches(p,S.profile,SYL)));
    const slugs=[...new Set(visible.map(p=>p.slug))].sort((a,b)=>label({slug:a}).localeCompare(label({slug:b})));
    const subjectPapers=visible.filter(p=>p.slug===chosenSubject);
    const ys=[...new Set(subjectPapers.map(p=>p.year))];
    const mapped=window.SamXLibraryScope.ids(S.profile,SYL);
    const subjectIcons={'maths-i':'∑','maths-ii':'∑','physics-i':'⚛','physics-ii':'⚛','semiconductor-physics':'⚛','chemistry':'⚗','beee':'ϟ','uhv':'♡','pps':'⌘','iot':'◎','workshop':'⚙','english':'Aa'};
    const row=(action,value,title,subtitle,art)=>'<button type="button" class="sx-pdf-row" data-pdf-action="'+action+'" data-pdf-value="'+esc(value)+'"><span class="sx-pdf-icon">'+art+'</span><span class="grow"><strong>'+esc(title)+'</strong><small>'+esc(subtitle)+'</small></span><span aria-hidden="true">›</span></button>';
    const limit=list=>list;
    const more=()=>'';
    let body='';
    if(!loaded||loading)body='<p role="status" class="muted">Loading question papers…</p>';
    else if(!visible.length)body='<p class="muted">'+(scope==='my'&&!mapped.length?'No verified syllabus mapping is available for this course and semester.':'No matching PDFs have been published yet.')+'</p>'+(scope==='my'?btn('scope','Browse all available papers','all'):'');
    else if(chosenSubject===null){
      body='<h2>Choose a subject</h2><div class="sx-pdf-grid">'+limit(slugs).map(s=>row('subject',s,label({slug:s}),visible.filter(p=>p.slug===s).length+' papers',esc(subjectIcons[s]||'PDF'))).join('')+(slugs.length%2===1?'<button type="button" class="sx-pdf-row sx-balance-add" data-pdf-action="scope" data-pdf-value="'+(scope==='my'?'all':'my')+'"><span class="sx-pdf-icon">⋯</span><span class="grow"><strong>More</strong><small>'+(scope==='my'?'All available papers':'My course papers')+'</small></span><span>›</span></button>':'')+'</div>'+more(slugs);
    }else if(chosenYear===null){
      body=btn('subjects','← All subjects')+'<h2>'+esc(label({slug:chosenSubject}))+'</h2><div class="sx-pdf-grid">'+limit(ys).map(y=>row('year',y,String(y),subjectPapers.filter(p=>p.year===y).length+' papers',icon)).join('')+'</div>'+more(ys);
    }else{
      const papers=subjectPapers.filter(p=>p.year===chosenYear);
      body=btn('years','← All years')+'<h2>'+esc(label({slug:chosenSubject}))+' · '+chosenYear+'</h2><div class="sx-pdf-grid sx-pdf-docs">'+limit(papers).map(p=>row('open',p.name,months[p.month]+' '+p.year+(p.code==='unknown'?'':' · '+p.code),variant(p)+(scope==='all'?' · Sem '+p.sem:''),icon)).join('')+'</div>'+more(papers);
    }
    if(error)body='<p role="alert" class="muted">'+esc(error)+'</p>'+btn('reload','Retry')+body;
    return '<section class="sx-pdf-shell"><header class="sx-pdf-banner"><div class="grow"><img class="sx-library-wordmark" src="/samx-wordmark.svg" alt="SamX Study"><h1>Question Papers</h1><p>'+esc(scope==='my'?(S.profile.course+' · '+semesterLabel(S.profile)):'All courses & semesters · '+uni().name)+'</p></div><img class="sx-library-mascot" src="/samx-penguin.svg" alt="" width="72" height="72"></header><div class="sx-pdf-controls"><div class="row"><button type="button" class="btn small" data-pdf-action="scope" data-pdf-value="my" aria-pressed="'+(scope==='my')+'">My course</button><button type="button" class="btn small" data-pdf-action="scope" data-pdf-value="all" aria-pressed="'+(scope==='all')+'">All</button></div>'+'</div><div class="sx-pdf-list">'+body+'</div></section>';
  };
  document.addEventListener('click',e=>{
    const b=e.target.closest?.('[data-pdf-action]');if(!b||route!=='pyq')return;
    e.preventDefault();e.stopImmediatePropagation();
    const v=b.dataset.pdfValue;
    switch(b.dataset.pdfAction){
      case 'reload':load();return;
      case 'scope':step(pathFor(v==='all'?'all':'my'),false,true);return;
      case 'year':step(pathFor(scope,chosenSubject,Number(v)));return;
      case 'subject':step(pathFor(scope,v));return;
      case 'years':step(pathFor(scope,chosenSubject),true);return;
      case 'subjects':step(pathFor(scope),true);return;
      case 'open':{const p=rows.find(p=>p.name===v);if(p&&(window.SamXLibraryScope.sameUniversity(p,S.profile)&&(scope==='all'||window.SamXLibraryScope.paperMatches(p,S.profile,SYL)))){if(p.reconstructed){location.href='/exam-paper-image.html?kind=maths-i&paper='+encodeURIComponent(p.session)+'&scope='+encodeURIComponent(scope)+'&from=pyq';return}if(!window.SamXPdfViewer?.open(url(p),label(p)+' · '+months[p.month]+' '+p.year))window.alert('PDF reader unavailable. Reload the app and try again.')}return;}
      case 'back':selected=null;break;
      case 'more':expanded=!expanded;break;
    }
    refresh();window.scrollTo(0,0);
  },true);
  function onRoute(){if(route==='pyq'){window.SamXPdfViewer?.warm();if(!loaded&&!loading&&!error)load()}else{lastPath='';scope='my';chosenSubject=null;chosenYear=null;expanded=false;error=''}}
  window.addEventListener('hashchange',()=>setTimeout(onRoute,0));
  window.addEventListener('DOMContentLoaded',onRoute,{once:true});
})();

loadShared();
window.addEventListener("hashchange", go);
if(S.profile?.basic?.startsWith("Other")) S.profile.basic="Other";
if(S.profile && UNIVERSITIES[S.profile.uni]) S.profile.college=UNIVERSITIES[S.profile.uni].colleges[0];
// purana / galat saved data ho to setup dobara
if(S.profile && !UNIVERSITIES[S.profile.uni]?.courses[S.profile.course]) S.profile=null;
if(S.profile&&isAllCourses(S.profile))S.profile.sem=0;
window.addEventListener("storage",e=>{if(e.key===DSA_KEY){syncDsaProgress();if(S.profile&&["home","syllabus"].includes(route))render();}});
window.addEventListener("pageshow",()=>{syncDsaProgress();if(S.profile&&["home","syllabus"].includes(route))render();});
applyLook(); go(); tick();

;(()=>{ const m=document.querySelector(".made"); if(m) m.textContent=(window.SAMX_CONFIG||{}).madeBy||"Made by SamX"; })();


