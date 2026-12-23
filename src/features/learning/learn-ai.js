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
function open(topic,subject,unit,section){
 const q=prompt(topic,subject,unit,section).replace(/ First ask only:.*?Then explain/,' Explain').trim()+' In one answer give: an exam-ready English answer, the same in easy Hinglish, step-by-step working or derivation, labelled diagrams, formulas and examples, common mistakes, quick revision notes and 3 practice questions with answers.';
 navigator.clipboard?.writeText(q).catch(()=>{});
 const a=document.createElement('a');a.href='https://chatgpt.com/?q='+encodeURIComponent(q);a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer';document.body.append(a);a.click();a.remove();return q}
root.SamxLearnAI={prompt,url,open};
})(window);