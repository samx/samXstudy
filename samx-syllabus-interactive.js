/* Syllabus discovery layer; all edits and topic completion use existing app state. */
(()=>{
'use strict';
let query='',filter='all',profileKey='',savedOpen=null;
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
const cards=()=>[...document.querySelectorAll('#app>details[data-subject]')];
function apply(){
 const box=document.querySelector('.sx-syl-tools');if(!box)return;
 const q=query.toLocaleLowerCase().trim(), active=!!q||filter!=='all';
 const list=cards();if(active&&!savedOpen)savedOpen=new Set(list.filter(d=>d.open).map(d=>d.dataset.subject));
 let visible=0,topics=0;
 for(const d of list){
  const name=d.querySelector('.sx-syl-name')?.textContent.toLocaleLowerCase()||'';
  const matchesName=!q||name.includes(q);let section='',heading=null,headingVisible=false,has=false;
  const flush=()=>{if(heading)heading.hidden=active&&!headingVisible};
  for(const child of [...d.children]){
   if(child.matches('h3.uh')){flush();heading=child;section=child.textContent.toLocaleLowerCase();headingVisible=false;continue}
   if(!child.matches('.item'))continue;
   const cb=child.querySelector('input[data-act=topic]');if(!cb)continue;
   const match=(!q||matchesName||section.includes(q)||child.textContent.toLocaleLowerCase().includes(q))&&(filter==='all'||(filter==='done'?cb.checked:!cb.checked));
   child.hidden=active&&!match;if(match){has=true;headingVisible=true;topics++}
  }
  flush();d.hidden=active&&!(has||(filter==='all'&&matchesName));if(!d.hidden){visible++;if(active)d.open=true}
 }
 if(!active&&savedOpen){for(const d of list)d.open=savedOpen.has(d.dataset.subject);savedOpen=null}
 box.querySelector('.sx-syl-count').textContent=visible+' '+L('subjects','subjects')+' · '+topics+' '+L('topics shown','topics dikh rahe hain')+(visible===0?' · '+L('No matches','Koi match nahi'):'');
 for(const b of box.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.sylFilter===filter));
}
function decorate(){
 if(route!=='syllabus'){savedOpen=null;return}
 const key=JSON.stringify([S.profile?.course,S.profile?.sem,S.profile?.year]);if(key!==profileKey){profileKey=key;query='';filter='all';savedOpen=null}
 const list=cards();if(sylEdit||!list.length)return;
 const subjectsNow=subjects();
 for(const d of list){
  const summary=d.querySelector('summary');const sub=subjectsNow[Number(d.dataset.subject)];if(!summary||!sub)continue;
  const p=progress([sub]);const name=el('span','sx-syl-name',sub.name);const meter=el('span','sx-syl-meter');meter.setAttribute('aria-hidden','true');const fill=el('i');fill.style.width=p.pct+'%';meter.append(fill);name.append(meter);
  const old=[...summary.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(old)old.replaceWith(name);else if(!summary.querySelector('.sx-syl-name'))summary.prepend(name);
  d.dataset.sylComplete=String(p.all>0&&p.ok===p.all);
 }
 const tools=el('section','sx-syl-tools');tools.setAttribute('aria-label',L('Syllabus filters','Syllabus filters'));
 const search=el('input','sx-syl-search');search.type='search';search.placeholder=L('Search subjects, units or topics…','Subject, unit ya topic khojo…');search.setAttribute('aria-label',search.placeholder);search.value=query;
 const filters=el('div','sx-syl-filters');filters.setAttribute('role','group');filters.setAttribute('aria-label',L('Topic status','Topic status'));
 for(const [key,label] of [['all',L('All','Sab')],['pending',L('Pending','Baaki')],['done',L('Completed','Complete')]]){const b=el('button','btn small',label);b.type='button';b.dataset.sylFilter=key;b.addEventListener('click',()=>{filter=key;apply()});filters.append(b)}
 const count=el('p','sx-syl-count');count.setAttribute('aria-live','polite');tools.append(search,filters,count);list[0].before(tools);
 search.addEventListener('input',()=>{query=search.value;apply()});apply();
}
const prior=render;render=function(){prior();decorate()};decorate();
})();