/* User-initiated learning handoff. Only academic context is included. */
(function(root){
'use strict';
const clean=(v,n=180)=>typeof v==='string'?v.replace(/\s+/g,' ').trim().slice(0,n):'';
function profile(){try{return JSON.parse(localStorage.getItem('mochi-study-v1')||'{}').profile||{}}catch{return {}}}
function prompt(topic,subject,unit,section,p=profile()){
 const course=clean(p.course),branch=clean(p.branch),semester=Number(p.sem),year=Number(p.year);
 const academic=[course,branch&&branch!==course?'Branch: '+branch:'',Number.isInteger(semester)&&semester>=1&&semester<=12?'Sem '+semester:'',clean(p.session,40)?'Session '+clean(p.session,40):Number.isInteger(year)&&year>=2000&&year<=2100?'Admission batch '+year:'',p.uni==='mdu'?'MDU H-Scheme':clean(p.uni,50)].filter(Boolean).join(', ');
 const context=[clean(subject),clean(unit),clean(topic),clean(section)].filter(Boolean).join(' → ');
 return 'Teach me '+context+(academic?' ('+academic+')':'')+'. First ask only: English or Hinglish? Summary or detailed lecture? Then explain from basics with relevant examples, formulas, diagrams, derivations and exam tips. Verify syllabus/PYQ claims; no invented PYQs.';
}
function url(topic,subject,unit,section,p){return 'https://chatgpt.com/?q='+encodeURIComponent(prompt(topic,subject,unit,section,p))}
const ACTIONS=[['Explain with AI',''],['Easy Hinglish','Explain in easy Hinglish.'],['Solve step by step','Solve step by step: Given, Required, Formula, Substitution, Calculation, Final answer with units.'],['Quick revision','Give short revision notes.'],['Practice questions','Create practice questions, answers at the end.'],['With diagrams','Explain with labelled diagrams.'],['Quiz me','Quiz me one question at a time and wait for my answer.'],['Common mistakes','Explain common mistakes and how to avoid them.']];
function kind(t){return /derive|derivation/i.test(t)?'Derive step by step without skipping reasoning.':/differentiate|compare|difference/i.test(t)?'Answer with a comparison table and examples.':/calculate|numerical|solve/i.test(t)?'Show Given, Formula, Substitution and Final answer with units.':/program|algorithm|code/i.test(t)?'Give logic, algorithm, code, dry run and output.':''}
function open(topic,subject,unit,section){
 const base=prompt(topic,subject,unit,section).replace(/ First ask only:.*?Then explain/,' Explain').concat(' ',kind(topic)).trim();
 document.getElementById('sx-ai-menu')?.remove();
 const d=document.createElement('dialog');d.id='sx-ai-menu';d.setAttribute('aria-label','AI Explain');
 d.style.cssText='border:1px solid #b8a0ed;border-radius:18px;padding:16px;width:min(360px,92vw);background:Canvas;color:CanvasText;font:600 14px system-ui';
 const h=document.createElement('p');h.textContent='✦ '+clean(topic,120);d.append(h);
 const g=document.createElement('div');g.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px';d.append(g);
 const css='display:block;padding:11px;border:1px solid #b8a0ed;border-radius:12px;color:inherit;background:transparent;text-decoration:none;text-align:center;font:inherit;cursor:pointer';
 let q=base;
 for(const [label,extra] of ACTIONS){const x=document.createElement('a');x.textContent=label;x.style.cssText=css;q=(base+' '+extra).trim();x.dataset.q=q;x.href='https://chatgpt.com/?q='+encodeURIComponent(q);x.target='_blank';x.rel='noopener noreferrer';x.referrerPolicy='no-referrer';x.onclick=()=>{last=x.dataset.q};g.append(x)}
 let last=base;
 const c=document.createElement('button');c.textContent='Copy prompt';c.style.cssText=css;c.onclick=async()=>{try{await navigator.clipboard.writeText(last);c.textContent='Copied ✓'}catch{const t=document.createElement('textarea');t.value=last;t.style.width='100%';d.append(t);t.select()}};
 const z=document.createElement('button');z.textContent='Close';z.style.cssText=css;z.onclick=()=>d.remove();g.append(c,z);
 const n=document.createElement('p');n.textContent='ChatGPT opens in a new tab. If the box is empty, copy the prompt and paste it.';n.style.fontWeight='400';d.append(n);
 d.addEventListener('close',()=>d.remove());document.body.append(d);d.showModal();return base}
root.SamxLearnAI={prompt,url,open};
})(window);