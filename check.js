// Run from any directory: node check.js
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = __dirname;
let failures = 0;
const test = (name, fn) => {
  try { fn(); console.log("PASS", name); }
  catch (error) { failures++; console.error("FAIL", name, error.message); }
};
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const exists = file => { if (!fs.existsSync(path.join(root,file))) throw Error("Missing " + file); };
const featureScripts = fs.readdirSync(path.join(root, "src"), {recursive:true}).filter(f => f.endsWith(".js")).map(f => path.join("src", f));
for (const file of [...fs.readdirSync(root).filter(f => f.endsWith(".js")), ...featureScripts]) {
  test(file + " syntax", () => new vm.Script(file === "sync.js" ? "(async()=>{\n" + read(file) + "\n})()" : read(file), {filename:file}));
}
for (const file of ["manifest.json","library.json","samx-settings.json","vercel.json"]) {
  test(file + " JSON", () => JSON.parse(read(file)));
}
for (const file of ["index.html","notes/index.html","install.html","samx-aurora.html","notes/sources.html"]) {
  test(file + " local script/style links", () => {
    for (const match of read(file).matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)=["']([^"']+)["']/gi)) {
      const target = match[1];
      if (!/^(?:\/)?[\w./-]+\.(?:js|mjs|css|json|svg|png)(?:\?[^"'\s]+)?$/i.test(target)) continue;
      const clean = target.split("?")[0];
      exists(clean.startsWith("/") ? clean.slice(1) : path.join(path.dirname(file),clean));
    }
  });
}
test("service worker precache paths", () => {
  const match = read("sw.js").match(/const FILES = (\[[\s\S]*?\]);/);
  if (!match) throw Error("Missing FILES manifest");
  for (const item of JSON.parse(match[1])) exists(item.split("?")[0]);
});
test("shared course library scope",()=>{
 const sandbox={window:{}};vm.runInNewContext(read("src/data/syllabus-data.js"),sandbox);vm.runInNewContext(read("src/features/library/scope.js"),sandbox);
 const {SamXLibraryScope:a,SYLLABUS:s}=sandbox.window;const ds={course:"B.Tech CSE (Data Science)",sem:1},core={course:"B.Tech CST",sem:1},bca={course:"BCA",sem:1};
 const check=(value,expected)=>{if(value!==expected)throw Error("Scope mismatch")};
 check(a.paperMatches({slug:"chemistry",sem:1},ds,s),true);check(a.paperMatches({slug:"chemistry",sem:1},core,s),false);check(a.paperMatches({slug:"maths-i",sem:1},bca,s),false);check(a.paperMatches({slug:"maths-i",sem:2},core,s),false);check(a.noteMatches({id:"physics",semester:1},core,s),true);check(a.noteMatches({id:"physics",semester:1},ds,s),false);
});
test("university scope and DSA checklist parity",()=>{
 const sandbox={window:{}};vm.runInNewContext(read("src/data/syllabus-data.js"),sandbox);vm.runInNewContext(read("src/features/library/scope.js"),sandbox);
 const {SamXLibraryScope:a,SYLLABUS:s}=sandbox.window;const assert=require("node:assert/strict");
 const cse={uni:"mdu",course:"B.Tech CSE (Core)",sem:3},all={uni:"mdu",course:"All",sem:0},bsc={uni:"kumaun",course:"B.Sc",sem:1},kuAll={uni:"kumaun",course:"All",sem:0};
 assert.equal(a.catalogIds(cse,s).join(","),"dsa");
 assert.equal(a.catalogIds(all,s).includes("maths1"),true);assert.equal(a.catalogIds(all,s).includes("dsa"),true);
 for(const p of [bsc,kuAll]){
  assert.equal(a.ids(p,s).length,p===kuAll?34:0);assert.equal(a.sameUniversity({uni:"mdu"},p),false);
  assert.equal(a.noteMatches({id:"maths1",semester:1},p,s),false);assert.equal(a.paperMatches({slug:"maths-i",sem:1},p,s),false);assert.equal(a.examMatches("dsa",p,s),false);
 }
 const picked={...bsc,paperIds:["ku_math_dsc","ku_physics_ge"]};assert.deepEqual(Array.from(a.ids(picked,s)),["ku_math_dsc","ku_physics_ge"]);assert.equal(a.noteMatches({id:"ku_math_dsc",uni:"kumaun",semester:1},picked,s),true);
 assert.equal(a.examMatches("dsa",cse,s),true);assert.equal(a.examMatches("maths1",cse,s),false);assert.equal(a.examMatches("maths1",all,s),true);
 const htmlIds=[...read("samx-dsa.html").matchAll(/data-sid="(s[1-4]-\d+-\d+)"/g)].map(m=>m[1]);
 assert.equal(htmlIds.length,41);assert.deepEqual(htmlIds,Array.from(Object.values(s.dsaTopicIds)));
 assert.equal(s.subjects.dsa[1].filter(t=>t.startsWith("# ")).length,4);
 assert.equal(s.subjects.dsa[1].filter(t=>!t.startsWith("# ")).length,41);
});
test("same-day exam expiry in IST",()=>{
 const code=read("src/core/study-runtime.js").match(/function upcomingExam\(r,now=Date.now\(\)\)\{[\s\S]*?\n\}/)[0];
 const sandbox={};vm.runInNewContext('const pad=n=>String(n).padStart(2,"0");'+code,sandbox);
 const now=Date.parse("2026-12-22T17:00:00+05:30"),assert=require("node:assert/strict"),math={date:"2026-12-22",name:"Maths 1"};
 assert.equal(sandbox.upcomingExam(math,now-1),true);assert.equal(sandbox.upcomingExam(math,now),false);
 assert.equal(sandbox.upcomingExam({date:"2026-12-22",name:"Physics",time:"2 PM – 5 PM"},now),false);
 assert.equal(sandbox.upcomingExam({date:"2026-12-22",name:"Physics",time:""},now),true);
 assert.equal(sandbox.upcomingExam({date:"2026-12-22",name:"Physics"},Date.parse("2026-12-23T00:00:00+05:30")),false);
 assert.equal(sandbox.upcomingExam({date:"2026-12-23",name:"Physics"},now),true);
});
for(const file of ["samx-dsa.html","samx-semester-exam.html"])test(file+" inline script syntax",()=>{for(const m of read(file).matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(m[1].trim())new vm.Script(m[1],{filename:file});});

test("Kumaun maths notes and date paper IDs",()=>{
 const sandbox={window:{SAMX_CONTENT:[]}};for(const f of ["src/data/syllabus-data.js","src/features/library/scope.js","notes/data/kumaun-maths.js"])vm.runInNewContext(read(f),sandbox);
 const {SYLLABUS:s,SAMX_CONTENT:[n],SamXLibraryScope:a}=sandbox.window,assert=require("node:assert/strict"),k=s.universities.kumaun;
 assert.equal(Object.keys(k.papers).length,34);assert.equal(k.exams.length,15);assert.equal(n.units.length,4);
 assert.equal(n.units.flatMap(u=>u.chapters).length,42);
 assert.equal(JSON.stringify(n.units.flatMap(u=>u.chapters.map(c=>c.title))),JSON.stringify(s.subjects.ku_math_dsc[1].filter(t=>!t.startsWith("# "))));
 const profile={uni:"kumaun",course:"B.Sc",sem:1,paperIds:["ku_math_dsc","ku_physics_ge"]};
 assert.equal(k.exams.filter(e=>a.ids(profile,s).includes(e.sub)).length,2);
 assert.ok(Object.values(k.papers).every(p=>p.topics.length>0&&p.source&&p.status!=='pending'));
 // Every date must map to a real checkbox-bearing published subject.
 for(const row of k.exams){assert.ok(k.papers[row.sub]);assert.ok(s.subjects[row.sub][1].some(t=>!t.startsWith("# ")));assert.ok(a.availableIds({uni:"kumaun",course:"B.Sc",sem:1},s).includes(row.sub));}
 for(const id of ["maths1","physics","chem","pps","beee","wt","english","uhv","iot"]){assert.ok(s.subjects[id][1].some(t=>!t.startsWith("# ")));assert.ok(a.universityIds({uni:"mdu"},s).includes(id));}
 assert.equal(k.papers.ku_bot_dsc.topics.filter(t=>t.startsWith("# ")).length,4);
 assert.equal(k.papers.ku_econ_ge.topics.filter(t=>t.startsWith("# ")).length,4);
 assert.equal(n.units[3].title,"Elements of Number Theory");
 assert.equal(n.units.flatMap(u=>u.chapters).reduce((sum,c)=>sum+c.practiceCount,0),126);
 for(const c of n.units.flatMap(u=>u.chapters)){assert.ok(c.english&&c.hinglish&&c.bookPage>0);exists("notes/assets/kumaun/lesson-"+String(c.bookLesson).padStart(2,"0")+".webp")}
 exists("notes/assets/kumaun/fundamental-mathematics-i.pdf");exists("assets/aurora/creator-banner-v2.webp");
});
console.log(failures ? failures + " checks failed." : "All static checks passed.");
process.exitCode = failures ? 1 : 0;
