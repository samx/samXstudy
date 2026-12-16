import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const sandbox={window:{}};
vm.runInNewContext(read('content.js'),sandbox);
const data=JSON.parse(JSON.stringify(sandbox.window.SAMX_CONTENT));
for(const f of ['app.js','visuals.js','rich-notes.js','samx-ecosystem.js'])new vm.Script(read(f),{filename:f});
assert.deepEqual(data,JSON.parse(read('content-backup.json')));
assert.ok(data.every(s=>s.edition==='bilingual-471-v1'));
const units=data.flatMap(s=>s.units), chapters=units.flatMap(u=>u.chapters);
assert.equal(data.length,9);assert.equal(units.length,36);assert.equal(chapters.length,471);
assert.equal(new Set(chapters.map(c=>c.id)).size,471);
for(const c of chapters){assert.ok(c.visualSvg||c.diagramFlow?.length||c.table?.length,c.title);assert.ok(c.examples?.length>=2,c.title);for(const k of ['title','english','hinglish','summary','summaryHi'])assert.equal(typeof c[k],'string',k);if(c.image?.startsWith('assets/'))assert.ok(fs.existsSync(path.join(root,c.image)),c.image);}
for(const f of ['vendor/mathjax/tex-svg.js','vendor/mathjax/LICENSE','samx-penguin.svg','samx-snowcap.svg','samx-winter-landscape.svg','samx-notes-winter.css'])assert.ok(fs.existsSync(path.join(root,f)),f);
console.log(`PASS: ${data.length} subjects, ${units.length} units, ${chapters.length} chapters. Canonical JSON backup matches; scripts parse; local referenced diagrams and required assets exist.`);

assert.ok(fs.existsSync(path.join(root,'../samx-ecosystem.css')),'shared stylesheet');
const richSandbox={window:{}};
vm.runInNewContext(read('rich-notes.js'),richSandbox);
const rich=richSandbox.window.SamxRichNotes;
let rendered=0,optional=0;
for(const c of chapters){
 for(const lang of ['en','hi'])for(const mode of ['full','summary','exam']){
  const html=rich.render(c,mode,lang,0);
  assert.ok(html.includes('nr-lesson'),c.id);
  assert.ok(!html.includes('STUDY BREAK')&&!html.includes('Memory aid'),c.id);
  rendered++;
 }
 const html=rich.render(c,'full','en',0);
 if(html.includes('Optional humour'))optional++;
}
assert.equal(rendered,2826);assert.equal(optional,4);
assert.equal(Object.keys(rich.formulas).length,50);
assert.ok(rich.block({type:'equation',latex:'\\frac{1}{2}'},false).includes('\\[\\frac{1}{2}\\]'));
assert.ok(rich.block({type:'table',rows:[['A'],['B']]},false).includes('<thead>'));
assert.ok(rich.block({type:'paragraph',text:'<script>alert(1)</script>'},false).includes('&lt;script&gt;'));
assert.equal(rich.block({type:'image',src:'javascript:alert(1)'},false),'');
assert.ok(rich.block({type:'animation',frames:[{text:'Step one'},{text:'Step two'}]},false).includes('data-nr-animate'));
console.log('PASS: '+rendered+' rich render combinations; curated equations, optional humour, escaping and animation markup.');

const catalogSandbox={window:{}};vm.runInNewContext(read('data/catalog.js'),catalogSandbox);
const catalog=JSON.parse(JSON.stringify(catalogSandbox.window.SAMX_CONTENT));
assert.deepEqual(catalog,data.map(s=>({...s,units:s.units.map(u=>({...u,chapters:u.chapters.map(c=>({id:c.id,title:c.title}))}))})));
for(const s of data)for(const u of s.units)assert.deepEqual(JSON.parse(read('data/units/'+s.id+'/'+u.id+'.json')),u);
assert.ok(Buffer.byteLength(read('data/catalog.js'))<Buffer.byteLength(read('content.js'))/10);
console.log('PASS: compact catalog and all 36 unit chunks exactly match published source.');
