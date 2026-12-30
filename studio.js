(()=>{
const home=document.body.id==='desk',notes=document.documentElement.dataset.samxApp==='notes';
const bridge=home&&parent.samxAurora;
const links=[['home','Home'],['syllabus','Syllabus'],['notes','Notes'],['pyq','Papers'],['planner','Planner'],['timer','Focus'],['prefs','Settings']];
const topbar=document.createElement('div');topbar.id='studio-top';
topbar.innerHTML='<a class="sxlogo" href="/#home"><i>SX</i> samXstudy</a><div class="sxlinks" role="navigation" aria-label="Study sections" id="sxlinks">'+links.map(([id,label])=>'<a data-page="'+id+'" href="'+(id==='notes'?'/notes/#notes':'/#'+id)+'">'+label+'</a>').join('')+'</div><div class="sxtools"><button id="sxmode" aria-label="Switch colour theme">◐</button><button id="sxmenu" aria-controls="sxlinks" aria-expanded="false">Menu</button></div>';
document.body.prepend(topbar);
const bottom=document.createElement('div');bottom.id='studio-bottom';bottom.innerHTML='<span>samXstudy / Built by Shyam</span><a href="https://whatsapp.com/channel/0029VbA9omnIyPtKEhsYr62m" target="_blank" rel="noopener noreferrer">SamX Channel ↗</a><a href="https://samx-me.vercel.app/" target="_blank" rel="noopener noreferrer">Meet Your Founder ↗</a>';
document.body.append(bottom);
const menu=topbar.querySelector('#sxmenu'),list=topbar.querySelector('.sxlinks');
function show(open){list.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'}
menu.onclick=()=>show(!list.classList.contains('open'));
topbar.addEventListener("click",e=>{if(e.target.closest("a"))show(false)},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&list.classList.contains('open')){show(false);menu.focus()}});
document.addEventListener('click',e=>{
 if(!menu.contains(e.target))show(false);
 const a=e.target.closest('a[href]');if(!a||a.target||e.defaultPrevented||e.ctrlKey||e.metaKey||a.origin!==location.origin)return;
 if(bridge){e.preventDefault();bridge.navigate(a.href)}
 else if(notes&&parent!==window&&a.pathname==='/'&&parent.samxWorkspace){e.preventDefault();parent.samxWorkspace.navigate(a.href)}
});
function active(){show(false);const route=home?'home':notes?'notes':location.hash.slice(1).split('/')[0];for(const a of list.children){if(a.dataset.page===route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}}
active();window.addEventListener('hashchange',active);
const mode=topbar.querySelector('#sxmode');
if(home)mode.onclick=()=>parent.document.querySelector('#sxmode').click();
else if(notes)mode.onclick=()=>{if(parent!==window&&parent.document.querySelector('#sxmode')){parent.document.querySelector('#sxmode').click();document.documentElement.dataset.theme=parent.document.documentElement.dataset.mode}else document.querySelector('#theme').click()};
else mode.dataset.act='toggleTheme';
})();
