/* Book edition 2 has a new topic order. Retain legacy records, migrating only the exact title match. */
(()=>{'use strict';const base='samx:',old='ku_math_dsc/u2',fresh='ku_math_dsc_r2/u2',pk=base+'progress-bilingual-471-v1',sk=base+'saved-bilingual-471-v1',rk=base+'resume-bilingual-471-v1',flag=base+'ku-book-r2-migrated';
try{
 if(localStorage.getItem(flag))return;
 const p=JSON.parse(localStorage.getItem(pk)||'{}'), saved=JSON.parse(localStorage.getItem(sk)||'[]'), r=JSON.parse(localStorage.getItem(rk)||'null');
 if(p&&typeof p==='object'&&!Array.isArray(p)&&Array.isArray(p[old])&&p[old].includes(4)&&!Array.isArray(p[fresh])){p[fresh]=[6];localStorage.setItem(pk,JSON.stringify(p))}
 if(Array.isArray(saved)&&saved.includes(old+'/chapter/4')&&!saved.includes(fresh+'/chapter/6'))localStorage.setItem(sk,JSON.stringify([...saved,fresh+'/chapter/6']));
 if(r?.subject==='ku_math_dsc'&&r.edition!==2){localStorage.setItem(base+'ku-book-r1-resume',JSON.stringify(r));if(r.unit==='u2'&&r.chapter===4)localStorage.setItem(rk,JSON.stringify({...r,chapter:6,edition:2}));else localStorage.removeItem(rk)}
 localStorage.setItem(flag,'1');
}catch{/* New keys do not reuse old indices, even if migration cannot be saved. */}
})();
