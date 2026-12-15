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
const symbols={maths1:'∑',maths2:'∑',physics:'⚛',chem:'⚗',beee:'ϟ',wt:'⚙',uhv:'♡',pps:'⌘',iot:'◎',english:'Aa'};
function decorate(){
 if(route!=='syllabus'){opened.clear();return}
 const k=JSON.stringify([S.profile?.course,S.profile?.sem,S.profile?.year]);if(k!==profile){profile=k;opened.clear()}
 if(sylEdit)return;
 const list=cards(),subs=subjects();
 for(const d of list){
  if(d.dataset.sxSimple==='1')continue;
  const sub=subs[Number(d.dataset.subject)],sum=d.querySelector(':scope>summary');if(!sub||!sum)continue;
  d.dataset.sxSimple='1';
  const sid=sidFor(sub.name),nm=el('span','sx-syl-name',sub.name),badge=el('span','sx-syl-icon',symbols[sid]||'✦');badge.setAttribute('aria-hidden','true');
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
