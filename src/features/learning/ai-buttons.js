/* AI Explain button on every exam question. */
(()=>{const S=location.pathname.includes('dsa')?'Data Structures and Algorithms':'Mathematics-I';
for(const a of document.querySelectorAll('.question,article.q,li.question')){if(a.querySelector('.sx-ai'))continue;
const text=(a.querySelector('.prompt')||a).textContent.trim(),b=document.createElement('button');b.type='button';b.className='sx-ai practice';b.textContent='✦ AI Explain';
b.onclick=e=>{e.preventDefault();e.stopPropagation();SamxLearnAI.open(text,S,a.closest('.unit')?.querySelector('h2')?.textContent||'','Exam question')};
(a.querySelector('.q-actions')||a).append(b)}})();
