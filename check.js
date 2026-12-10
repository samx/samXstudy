// Error dhundhne ke liye: terminal me `node tools/check.js` chalao (Node installed hona chahiye).
// Ye JS syntax, manifest, syllabus aur pyq-list ki galtiyan batata hai.
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, ".."); let bad = 0;
const fail = m => { console.log("X ", m); bad++; }, ok = m => console.log("OK", m);
for (const f of ["js/config.js","js/data/syllabus.js","js/data/pyq-list.js","js/app.js","sw.js"]) {
  try { new vm.Script(fs.readFileSync(path.join(root,f),"utf8"), {filename:f}); ok(f+" syntax"); } catch(e){ fail(f+": "+e.message); }
}
try { new vm.Script(fs.readFileSync(path.join(root,"js/sync.js"),"utf8").replace(/^/,"(async()=>{").concat("})()")); ok("js/sync.js syntax"); } catch(e){ fail("js/sync.js: "+e.message); }
for (const f of ["manifest.json","library.json"]) { try { JSON.parse(fs.readFileSync(path.join(root,f),"utf8")); ok(f); } catch(e){ fail(f+": "+e.message); } }
const win = {}; vm.runInNewContext(["js/data/syllabus.js","js/data/pyq-list.js"].map(f=>fs.readFileSync(path.join(root,f),"utf8").replace(/^const U/m,"var U")).join("\n"), {window:win});
const S = win.SYLLABUS;
for (const [b, sems] of Object.entries(S.branches)) for (const [sem, ids] of Object.entries(sems)) for (const id of ids) if (!S.subjects[id]) fail(`syllabus: "${b}" sem ${sem} me subject id "${id}" nahi mila`);
(win.DRIVE_PYQS||[]).forEach((d,i)=>{ if(!/^https:\/\//.test(d.url||"")) fail(`pyq-list line ${i+1}: url https se shuru hona chahiye`); });
console.log(bad ? `\n${bad} problem mili.` : "\nSab theek hai.");
process.exit(bad?1:0);
