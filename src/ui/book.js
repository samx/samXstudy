(()=>{
function paint(){
 el('progress').textContent=questions.filter(x=>done.has(x.id)).length+' / '+questions.length+' practised';
 document.querySelectorAll('[data-done]').forEach(b=>{
  const yes=done.has(b.dataset.done);
  b.setAttribute('aria-pressed',yes);
  b.title=yes?'Mark unpractised':'Mark practised';
  b.closest('article').classList.toggle('completed',yes);
 });
}
function update(){
 paint()
 const percent=Math.round(100*questions.filter(x=>done.has(x.id)).length/questions.length)+'%'
 el('book-pct').textContent=percent
 el('book-ring').style.setProperty('--p',percent)
}
function render(){
 el('list').innerHTML=['short','long'].map(mode=>{
 const rows=questions.filter(x=>x.mode===mode)
 return '<section class="chapter" id="'+mode+'"><h2 class="book-title">'+(mode==='short'?'Short':'Long')+' Questions</h2>'+[...new Set(rows.map(x=>x.topic))].map(topic=>{
 const cards=rows.filter(x=>x.topic===topic).map(x=>{
 const repeat=x.refs.length>1||x.refs.some(r=>groups.has(r.slice(0,2)))
 if(!repeat&&el('star').getAttribute('aria-pressed')==='true')return ''
 return '<article class="study-card"><button class="mark" data-done="'+x.id+'"><i class="tick" aria-hidden=true>✓</i><span>'+(repeat?'<strong class="repeat">★</strong>':'')+x.q+'</span></button><button class="explain" data-ai="'+x.id+'" aria-label="AI Explain">✦</button></article>'
 }).join('')
 return cards?'<h3 class="topic-name">'+topic+'</h3>'+cards:''
 }).join('')+'</section>'
 }).join('')
 update()
}
el('star').onclick=e=>{e.target.setAttribute('aria-pressed',e.target.getAttribute('aria-pressed')!=='true');render();window.scrollTo(0,0)}
el('list').onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.ai){
 const x=questions.find(x=>x.id===b.dataset.ai)
 SamxLearnAI.open(x.q,subject,x.topic,'MDU Semester 1 · '+x.mode+' answer');return
 }
 const id=b.dataset.done
 if(done.has(id))done.delete(id);else done.add(id)
 try{localStorage.setItem(storage,JSON.stringify([...done]))}catch{}
 update()
}

render()
onscroll=()=>document.querySelectorAll('.bar a').forEach(a=>a.classList.toggle('on',a.hash===(el('long').getBoundingClientRect().top<100?'#long':'#short')))

})();