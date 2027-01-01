// Keep each subject's existing storage, filtering, answer and syllabus handlers.
(()=>{
 const root=document.querySelector('#reader,main.reader')||document.querySelector('main');
 const cards=[...root.querySelectorAll('article.question')];
 if(!cards.length)return;
 const maths=root.id==='reader',dsa=!!root.querySelector('#syllabus');
 const name=maths?'Mathematics I':dsa?'Data Structures & Algorithms':'Engineering Chemistry';
 const book=root.querySelector('.main-reader')||root;
 book.classList.add('book','legacy');
 if(!maths&&!dsa){
  book.removeAttribute('style');
  book.querySelector('p').remove();
  book.querySelector('h1').hidden=true;
 }
 const units=[...book.querySelectorAll('.unit')];
 const tools=document.createElement('details');
 tools.className='book-tools';
 tools.innerHTML='<summary>'+ (dsa?'Syllabus & search':'Search, filters & downloads')+'</summary>';
 if(maths||dsa){
  for(const node of root.querySelectorAll('.sidebar,.toolbar,#syllabus'))tools.append(node);
  book.prepend(tools);
  const syllabus=document.querySelector('#syllabus');
  if(syllabus){
   if(location.hash==='#syllabus')tools.open=true;
   addEventListener('hashchange',()=>{if(location.hash==='#syllabus'){tools.open=true;syllabus.scrollIntoView()}});
  }
 }
 book.insertAdjacentHTML('afterbegin',`
 <nav class="book-nav"><b>sam<em>X</em>study</b><a href="${maths?'#':'samx-semester-exam.html'}">← Semester Exam</a></nav>
 <header id="book-head"><div><h1>${name}</h1><small id="book-progress"></small></div><div id="book-ring"><div id="book-pct"></div></div></header>
 <div class="bar">${units.map((u,i)=>'<button title="'+u.querySelector('h2').textContent+'" data-jump-unit="'+i+'">U'+(i+1)+'</button>').join('')}<button id="star" aria-pressed="false">★ Repeated</button></div>`);
 for(const u of units){
  u.classList.add('chapter');
  u.querySelector('h2').classList.add('book-title');
  u.querySelectorAll('h3').forEach(h=>h.classList.add('topic-name'));
 }
 for(const card of cards){
  const source=card.querySelector('.year')?.textContent||'';
  const repeated=maths?(source.match(/20\d\d/g)||[]).length>1:dsa?(source.match(/\b[IV]+ Q/g)||[]).length>1:source.includes('Repeated');
  card.classList.add('study-card');
  const mark=card.querySelector('.practice:not(.sx-ai)'),ai=card.querySelector('.sx-ai');
  mark.setAttribute('aria-label','Practised');
  mark.classList.add('mark');
  for(const n of mark.childNodes)if(n.nodeType===3)n.textContent='';
  mark.insertAdjacentHTML('afterbegin','<i class="tick" aria-hidden="true">✓</i>');
  const prompt=card.querySelector('.prompt');
  if(repeated){
   card.classList.add('recurring');
   prompt.insertAdjacentHTML('beforebegin','<strong class="repeat">★</strong>');
  }
  const row=document.createElement('div');
  row.className='book-row';
  card.prepend(row);
  row.append(mark);
  const copy=document.createElement('div');
  copy.className='copy';
  if(repeated)copy.append(card.querySelector('.repeat'));
  copy.append(prompt);
  row.append(copy);
  copy.onclick=()=>{if(!getSelection().toString())mark.click()};
  if(ai){
   ai.classList.add('explain');ai.textContent='✦';ai.setAttribute('aria-label','AI Explain');
   ai.onclick=()=>SamxLearnAI.open([prompt.textContent,card.querySelector('.formula')?.innerText].filter(Boolean).join(' '),name,card.closest('.unit').querySelector('h2').textContent,'MDU exam question');
   row.append(ai);
  }
 }
 function progress(){
  let n=0;
  for(const c of cards){
   const done=c.querySelector('.mark').getAttribute('aria-pressed')==='true';
   c.classList.toggle('completed',done);
   if(done)n++;
  }
  const pct=Math.round(n/cards.length*100)+'%';
  document.getElementById('book-progress').textContent=n+' / '+cards.length+' practised';
  document.getElementById('book-ring').style.setProperty('--p',pct);
  document.getElementById('book-pct').textContent=pct;
 }
 const observer=new MutationObserver(progress);
 cards.forEach(c=>observer.observe(c.querySelector('.mark'),{attributes:true,attributeFilter:['aria-pressed']}));
 progress();
 book.querySelector(".bar").insertAdjacentHTML("afterend",'<div class="only-empty" hidden>No repeated questions match this search.</div>');
 const bar=book.querySelector('.bar'),star=bar.querySelector('#star');
 const jumps=[...bar.querySelectorAll('[data-jump-unit]')];
 function highlight(){
  const visible=units.filter(u=>u.getClientRects().length);
  const active=visible.filter(u=>u.getBoundingClientRect().top<=120).pop()||visible[0];
  jumps.forEach((b,i)=>{b.classList.toggle('on',units[i]===active);b.disabled=!visible.includes(units[i])});
 }
 jumps.forEach((b,i)=>b.onclick=()=>units[i].scrollIntoView());
 star.onclick=()=>{
  const only=book.classList.toggle('only-stars');
  star.setAttribute('aria-pressed',only);
  book.querySelector(".only-empty").hidden=!only;
  bar.scrollIntoView();highlight();
 };
 new MutationObserver(highlight).observe(root,{subtree:true,attributes:true,attributeFilter:['hidden']});
 addEventListener('scroll',highlight,{passive:true});
 addEventListener('hashchange',highlight);
 highlight();
})();
