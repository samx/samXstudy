/* Shared course/semester scope for the study and notes libraries. */
(function(root){
'use strict';
const paperIds=Object.freeze({'maths-i':'maths1','maths-ii':'maths2','semiconductor-physics':'physics','physics-i':'physics','beee':'beee','chemistry':'chem','workshop':'wt','uhv':'uhv','pps':'pps','iot':'iot','english':'english'});
function ids(profile,syllabus){const sem=Number(profile?.sem),branch=syllabus?.branches?.[profile?.course]?.[sem];let list=Array.isArray(branch)?branch.filter(x=>typeof x==='string'):[];if(profile?.uni==='mdu'&&sem===1&&list.length)list=['maths1','physics','beee','chem','wt','uhv','pps','iot','english'];try{const saved=JSON.parse(localStorage.getItem('mochi-study-v1')||'{}'),ex=saved.extra?.[key(profile)];const names=Array.isArray(ex?.list)?ex.list.map(s=>s.name):ex?.subjects||[];const normalize=n=>String(n||'').toLowerCase().replace(/[^a-z0-9]/g,'');const aliases={semiconductorphysics:'physics',engineeringphysics:'physics',programmingforproblemsolvingpps:'pps',introductiontointernetofthingsiot:'iot',basicelectricalandelectronicsengineeringbeee:'beee',workshoptechnologywt:'wt',universalhumanvaluesuhv:'uhv'};const find=n=>Object.entries(syllabus?.subjects||{}).find(([,v])=>normalize(v[0])===normalize(n))?.[0]||aliases[normalize(n)];const custom=names.map(find).filter(Boolean);if(Array.isArray(ex?.list))list=custom;else list=[...list,...custom]}catch{}return [...new Set(list)]}
function profile(){try{return JSON.parse(localStorage.getItem('mochi-study-v1')||'{}').profile||null}catch{return null}}
function key(p){return [p?.uni,p?.course,Number(p?.sem)||0].join('|')}
function noteMatches(note,p,syllabus){return !!p&&Number(note.semester)===Number(p.sem)&&ids(p,syllabus).includes(note.id)}
function paperMatches(paper,p,syllabus){return !!p&&String(p.course||'').startsWith('B.Tech')&&Number(paper.sem)===Number(p.sem)&&ids(p,syllabus).includes(paperIds[paper.slug])}
root.SamXLibraryScope={ids,profile,key,noteMatches,paperMatches};
})(typeof window!=='undefined'?window:globalThis);
