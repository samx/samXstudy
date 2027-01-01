/* Shared course/semester scope for the study and notes libraries. */
(function(root){
'use strict';
const paperIds=Object.freeze({'maths-i':'maths1','maths-ii':'maths2','semiconductor-physics':'physics','physics-i':'physics','beee':'beee','chemistry':'chem','workshop':'wt','uhv':'uhv','pps':'pps','iot':'iot','english':'english'});
const university=p=>p?.uni||'mdu'; // Existing untagged content belongs to MDU.
const sameUniversity=(item,p)=>!p||university(item)===university(p);
const allCourses=p=>p?.course==='All';
const semesterMatches=(p,sem)=>allCourses(p)||Number(sem)===Number(p?.sem);
function availableIds(p,syllabus){
 if(!p)return [];
 const branches=university(p)==='mdu'?syllabus?.branches:syllabus?.universities?.[university(p)]?.branches;
 if(!branches)return [];
 const list=allCourses(p)?Object.values(branches).flatMap(b=>Object.values(b).flat()):branches[p.course]?.[Number(p.sem)]||[];
 return [...new Set(list)];
}
function catalogIds(p,syllabus){
 const available=availableIds(p,syllabus);
 if(!p||allCourses(p))return available;
 if(Array.isArray(p.paperIds))return available.filter(id=>p.paperIds.includes(id));
 return university(p)==='kumaun'?[]:available;
}
function universityIds(p,syllabus){return availableIds({...p,course:'All'},syllabus)}
function selectionKey(p){return key(p)+'|'+(Array.isArray(p?.paperIds)?[...p.paperIds].sort().join(','):'legacy')}

function ids(profile,syllabus){let list=catalogIds(profile,syllabus);if(!profile||allCourses(profile)||Array.isArray(profile.paperIds)||university(profile)==='kumaun')return list;try{const saved=JSON.parse(localStorage.getItem('mochi-study-v1')||'{}'),ex=saved.extra?.[key(profile)];const names=Array.isArray(ex?.list)?ex.list.map(s=>s.name):ex?.subjects||[];const normalize=n=>String(n||'').toLowerCase().replace(/[^a-z0-9]/g,'');const aliases={mathsicalculusandlinearalgebra:'maths1',mathematicsicalculusandlinearalgebra:'maths1',mathematics1calculusandlinearalgebra:'maths1',mathsiiprobabilityandstatistics:'maths2',semiconductorphysics:'physics',engineeringphysics:'physics',programmingforproblemsolvingpps:'pps',introductiontointernetofthingsiot:'iot',basicelectricalandelectronicsengineeringbeee:'beee',workshoptechnologywt:'wt',universalhumanvaluesuhv:'uhv'};const find=n=>Object.entries(syllabus?.subjects||{}).find(([,v])=>normalize(v[0])===normalize(n))?.[0]||aliases[normalize(n)];const custom=names.map(find).filter(id=>universityIds(profile,syllabus).includes(id));if(Array.isArray(ex?.list)){const migrated=saved.syllabusRevision?.[key(profile)+'|course-scope-v3'];list=migrated?custom:[...new Set([...list,...custom.filter(id=>list.includes(id))])]}else list=[...list,...custom]}catch{}return [...new Set(list)]}
function profile(){try{return JSON.parse(localStorage.getItem('mochi-study-v1')||'{}').profile||null}catch{return null}}
function key(p){return [p?.uni,p?.course,Number(p?.sem)||0].join('|')}
function noteMatches(note,p,syllabus){return !!p&&sameUniversity(note,p)&&semesterMatches(p,note.semester)&&ids(p,syllabus).includes(note.id)}
function paperMatches(paper,p,syllabus){return !!p&&sameUniversity(paper,p)&&semesterMatches(p,paper.sem)&&(allCourses(p)||university(p)==='kumaun'||String(p.course||'').startsWith('B.Tech'))&&ids(p,syllabus).includes(paperIds[paper.slug]||paper.slug)}
function examMatches(id,p,syllabus){return !!p&&university(p)==='mdu'&&(id==='dsa'||id==='maths1'||id==='chem'||id==='wt'||id==='beee')&&catalogIds(p,syllabus).includes(id)}
root.SamXLibraryScope={ids,profile,key,noteMatches,paperMatches,catalogIds,availableIds,selectionKey,universityIds,sameUniversity,allCourses,semesterMatches,examMatches};
})(typeof window!=='undefined'?window:globalThis);
