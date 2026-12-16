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
for (const file of [...fs.readdirSync(root).filter(f => f.endsWith(".js")), ...featureScripts, 'admin/app.js']) {
  test(file + " syntax", () => new vm.Script(file === "sync.js" ? "(async()=>{\n" + read(file) + "\n})()" : read(file), {filename:file}));
}
for (const file of ["manifest.json","library.json","samx-settings.json","vercel.json"]) {
  test(file + " JSON", () => JSON.parse(read(file)));
}
for (const file of ["index.html","notes/index.html","install.html","samx-aurora.html","notes/sources.html","admin/index.html"]) {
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
console.log(failures ? failures + " checks failed." : "All static checks passed.");
process.exitCode = failures ? 1 : 0;
