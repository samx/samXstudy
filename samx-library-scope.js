/* Shared course/semester scope for the study and notes libraries. */
(function(root){
'use strict';
const paperIds=Object.freeze({'maths-i':'maths1','maths-ii':'maths2','semiconductor-physics':'physics','physics-i':'physics','beee':'beee','chemistry':'chem','workshop':'wt','uhv':'uhv','pps':'pps','iot':'iot','english':'english'});
function ids(profile,syllabus){const sem=Number(profile?.sem);const list=syllabus?.branches?.[profile?.course]?.[sem];return Array.isArray(list)?list.filter(x=>typeof x==='string'):[]}
function profile(){try{return JSON.parse(localStorage.getItem('mochi-study-v1')||'{}').profile||null}catch{return null}}
function key(p){return [p?.uni,p?.course,Number(p?.sem)||0].join('|')}
function noteMatches(note,p,syllabus){return !!p&&Number(note.semester)===Number(p.sem)&&ids(p,syllabus).includes(note.id)}
function paperMatches(paper,p,syllabus){return !!p&&String(p.course||'').startsWith('B.Tech')&&Number(paper.sem)===Number(p.sem)&&ids(p,syllabus).includes(paperIds[paper.slug])}
root.SamXLibraryScope={ids,profile,key,noteMatches,paperMatches};
})(typeof window!=='undefined'?window:globalThis);
