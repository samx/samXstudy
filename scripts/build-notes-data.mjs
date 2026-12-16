import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dir=path.join(root,'notes'),sandbox={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(dir,'content.js'),'utf8'),sandbox);
const data=JSON.parse(JSON.stringify(sandbox.window.SAMX_CONTENT));
const catalog=data.map(s=>({...s,units:s.units.map(u=>({...u,chapters:u.chapters.map(c=>({id:c.id,title:c.title}))}))}));
fs.mkdirSync(path.join(dir,'data'),{recursive:true});
fs.writeFileSync(path.join(dir,'data/catalog.js'),'// Generated from notes/content.js. Run node scripts/build-notes-data.mjs after content changes.\nwindow.SAMX_CONTENT = '+JSON.stringify(catalog)+';\nwindow.SAMX_LEGACY_INDEX = '+JSON.stringify(sandbox.window.SAMX_LEGACY_INDEX)+';\n');
for(const s of data){if(!/^[a-z0-9_-]+$/.test(s.id))throw Error('Invalid subject ID');for(const u of s.units){if(!/^u[0-9]+$/.test(u.id))throw Error('Invalid unit ID');const folder=path.join(dir,'data/units',s.id);fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(path.join(folder,u.id+'.json'),JSON.stringify(u))}}
console.log('Generated '+data.reduce((n,s)=>n+s.units.length,0)+' unit files and catalog');
