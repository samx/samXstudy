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
for(const f of ['app.js','visuals.js','samx-ecosystem.js'])new vm.Script(read(f),{filename:f});
assert.deepEqual(data,JSON.parse(read('samx-notes-backup.json')));
assert.deepEqual(data,JSON.parse(read('content-backup.json')));
const units=data.flatMap(s=>s.units), chapters=units.flatMap(u=>u.chapters);
assert.equal(data.length,9);assert.equal(units.length,36);assert.equal(chapters.length,366);
for(const c of chapters){for(const k of ['title','english','hinglish','summary','summaryHi'])assert.equal(typeof c[k],'string',k);if(c.image?.startsWith('assets/'))assert.ok(fs.existsSync(path.join(root,c.image)),c.image);}
for(const f of ['vendor/mathjax/tex-svg.js','vendor/mathjax/LICENSE','samx-penguin.svg','samx-snowcap.svg','samx-winter-landscape.svg','samx-ecosystem.css','samx-notes-winter.css'])assert.ok(fs.existsSync(path.join(root,f)),f);
console.log(`PASS: ${data.length} subjects, ${units.length} units, ${chapters.length} chapters. Content backups match; scripts parse; local referenced diagrams and required assets exist.`);
