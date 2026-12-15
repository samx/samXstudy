/* Source-based priorities, preserving existing checklist keys. */
(()=>{'use strict';
const data=window.SAMX_PRIORITY||{topics:[]},notes=window.SAMX_NOTE_INDEX||[];
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const stop=new Set(['a','an','the','of','and','in','for','to','with','on','introduction','fundamentals','basic','concept','concepts','principle','principles','types','applications']);
const words=s=>[...new Set(norm(s).split(' ').filter(w=>w&&!stop.has(w)).map(w=>w.length>4&&w.endsWith('s')?w.slice(0,-1):w))];
function score(a,b){const x=words(a),y=words(b);if(!x.length||!y.length)return 0;const n=x.filter(w=>y.includes(w)).length;return norm(a)===norm(b)?3:n===x.length?1+n/(100+y.length):n===y.length&&n>=2?.85+n/100:n>=2&&n/x.length>=.7&&n/y.length>=.5?.65+n/100:0}
function best(q,items,name){const a=items.map((v,i)=>({v,i,s:score(q,name(v))})).filter(x=>x.s>=.67).sort((a,b)=>b.s-a.s);return a.length&&(!a[1]||a[0].s-a[1].s>.04)?a[0]:null}
const sidFor=n=>Object.entries(SYL.subjects||{}).find(([,v])=>v[0]===n)?.[0]||notes.find(s=>norm(s.title)===norm(n))?.id||'';
const unitFor=h=>{const m=h.match(/\bunit\s*(\d+)/i);return m?'u'+m[1]:''};
const groups=(s,u)=>data.topics.filter(t=>t.subject_id===s&&t.unit_id===u);
let profile='';const opened=new Map();
function stars(t){const e=el('span','sx-syl-stars');e.setAttribute('role','img');e.setAttribute('aria-label',t.stars+' of 5 manual revision priority');e.title=t.stars+'/5 revision priority (advisory, not measured exam frequency)';for(let i=0;i<5;i++){const s=el('span',i<t.stars?'sx-star filled':'sx-star empty','★');s.setAttribute('aria-hidden','true');e.append(s)}return e}
function link(s,u,q){const unit=notes.find(x=>x.id===s)?.units.find(x=>x.id===u);if(!unit)return null;const ch=best(q,unit.chapters,x=>x),a=el('a','sx-syl-note','Notes ↗');a.href='/notes/#read/'+encodeURIComponent(s)+'/'+encodeURIComponent(u)+(ch?'/'+ch.i:'');a.title=ch?'Open '+ch.v:'Open unit notes; exact chapter not matched';return a}
const cards=()=>[...document.querySelectorAll('#app>details[data-subject]')];
const symbols={maths1:'<path d="M22 6H9l8 10-8 10h13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',maths2:'<path d="M22 6H9l8 10-8 10h13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',physics:'<ellipse cx="16" cy="16" rx="13" ry="5" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)" fill="none" stroke="currentColor" stroke-width="1.8"/><ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(-60 16 16)" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="16" cy="16" r="2.5" fill="currentColor"/>',chem:'<path d="M12 5h8M13 5v9L6 26q-1 2 2 2h16q3 0 2-2l-7-12V5" fill="#ffffff99" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="m9 23 4-7h6l4 7z" fill="currentColor" opacity=".6"/><circle cx="17" cy="11" r="1.5" fill="currentColor"/>',beee:'<path d="M18 3 6 18h9l-1 11 12-16h-9z" fill="currentColor" stroke="#fff" stroke-width="1"/>',wt:'<path d="m20 4-3 6 4 4 7-3a9 9 0 0 1-12 10l-8 8-5-5 8-8A9 9 0 0 1 20 4Z" fill="currentColor"/>',uhv:'<path d="M16 27 5 15C-1 6 11 1 16 10 21 1 33 6 27 15Z" fill="currentColor" stroke="white" stroke-width="1.2"/>',pps:'<rect x="3" y="5" width="26" height="22" rx="5" fill="#fff9" stroke="currentColor" stroke-width="2"/><path d="m11 12-4 4 4 4m10-8 4 4-4 4m-3-10-4 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',iot:'<path d="M5 12a17 17 0 0 1 22 0M9 17a11 11 0 0 1 14 0M13 22a5 5 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><circle cx="16" cy="26" r="2" fill="currentColor"/>',english:'<path d="M3 6q9-3 13 3 4-6 13-3v20q-9-3-13 2-4-5-13-2z" fill="#fff9" stroke="currentColor" stroke-width="2"/><path d="M16 9v19M7 12l5 1m-5 5 5 1m8-6 5-1m-5 7 5-1" stroke="currentColor" stroke-width="1.5"/> '};
function subjectIcon(sid){return '<svg viewBox="0 0 32 32" aria-hidden="true">'+(symbols[sid]||symbols.english)+'</svg>'}
function decorate(){
 if(route!=='syllabus'){opened.clear();return}
 const k=JSON.stringify([S.profile?.course,S.profile?.sem,S.profile?.year]);if(k!==profile){profile=k;opened.clear()}
 if(sylEdit)return;
 const list=cards(),subs=subjects();
 for(const d of list){
  if(d.dataset.sxSimple==='1')continue;
  const sub=subs[Number(d.dataset.subject)],sum=d.querySelector(':scope>summary');if(!sub||!sum)continue;
  d.dataset.sxSimple='1';
  const sid=sidFor(sub.name),nm=el('span','sx-syl-name',sub.name),badge=el('span','sx-syl-icon');badge.innerHTML=subjectIcon(sid);badge.dataset.subjectIcon=sid||'custom';badge.setAttribute('aria-hidden','true');
  const old=[...sum.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(old)old.replaceWith(nm);sum.prepend(badge);
  let body=null,mapped='',ix=0;
  function create(h,unit){const u=el('details','sx-syl-unit');u.dataset.unit=unit||'extra'+ix++;const su=el('summary');body=el('div','sx-syl-unit-content');h.before(u);su.append(h);u.append(su,body);u.open=opened.get(d.dataset.subject)===u.dataset.unit;u.addEventListener('toggle',()=>{if(!u.isConnected)return;if(u.open){opened.set(d.dataset.subject,u.dataset.unit);for(const other of d.querySelectorAll('.sx-syl-unit'))if(other!==u)other.open=false}else if(opened.get(d.dataset.subject)===u.dataset.unit)opened.delete(d.dataset.subject)})}
  for(const child of [...d.children]){
   if(child.matches('h3.uh')){const uid=unitFor(child.textContent),noteUnit=notes.find(s=>s.id===sid)?.units.find(x=>x.id===uid);mapped=sid==='physics'&&(!noteUnit||!score(child.textContent.replace(/^Unit\s*\d+:\s*/i,''),noteUnit.title))?'':uid;create(child,uid);continue}
   if(!child.matches('.item')||!child.querySelector('input[data-act=topic]'))continue;
   if(!body){const h=el('h3','uh','Topics');child.before(h);create(h,'general')}
   body.append(child);const cb=child.querySelector('input[data-act=topic]'),topic=child.querySelector('label .grow')?.textContent.trim()||'';
   const t=best(topic,groups(sid,mapped),x=>x.topic)?.v,meta=el('div','sx-syl-meta');
   if(t&&Number.isInteger(t.stars)&&t.stars>=0&&t.stars<=5)meta.append(stars(t));
   const a=link(sid,mapped,topic);if(a)meta.append(a);
   child.append(meta);cb.addEventListener('click',()=>{openSubject=Number(d.dataset.subject)});
  }
  if(sid==='physics'&&sub.topics.some(t=>t.includes('Wave Optics'))){
   const warning=el('p','sx-syl-legend','Legacy Physics outline — check the H-Scheme Semiconductor Physics notes.');
   const a=el('a','sx-syl-note','Notes ↗');a.href='/notes/#subject/physics';warning.append(' ',a);d.append(warning)
  }
 }
}
const previous=render;render=function(){previous();decorate()};decorate();
})();
