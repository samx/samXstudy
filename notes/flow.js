/* Continuous reading: topics open as you scroll; finished ones fade behind. */
(()=>{const root=document.getElementById('app');if(!root||!('IntersectionObserver'in window))return;
let io,ready=false;
function open(card){const d=card.querySelector('.sx-chapter-fold');if(!d||card.dataset.flow)return;card.dataset.flow='1';d.open=true;
 window.SamxRichNotes?.prepare(card);window.SamxVisuals?.mount(card,typeof lang==='string'?lang:'en');if(typeof ensureMath==='function')ensureMath().then(m=>m.typesetPromise([card])).catch(()=>{})}
function wire(){document.documentElement.classList.toggle('sx-reading',location.hash.startsWith('#read'));io?.disconnect();const cards=[...root.querySelectorAll('.reading .chapter')];if(!cards.length)return;
 io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&ready)open(e.target)}),{rootMargin:'0px 0px 500px'});
 ready=false;setTimeout(()=>{ready=true;const i=Number(root.dataset.sxChapter||0);if(i)cards[i]?.scrollIntoView();cards.forEach(c=>io.observe(c))},60)}
let t;const fade=()=>{t=0;const line=innerHeight*.22;for(const c of root.querySelectorAll('.reading .chapter')){const r=c.getBoundingClientRect();c.classList.toggle('sx-past',r.bottom<line||r.top>innerHeight*.82)}};
addEventListener('scroll',()=>{t||=requestAnimationFrame(fade)},{passive:true,capture:true});
new MutationObserver(m=>{if(m.some(x=>x.target===root))wire()}).observe(root,{childList:true});wire()})();
