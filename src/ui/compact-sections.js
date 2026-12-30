// Keep the established settings URLs so backups and bookmarked views still work.
(()=>{
 const original=SCREENS.prefs;
 SCREENS.prefs=()=>{
  const box=document.createElement('div');
  box.innerHTML=original();
  const cards=[...box.querySelectorAll(':scope>section.card')];
  if(!cards.length)return box.innerHTML;
  const match=location.hash.match(/^#prefs\/(\d+)$/);
  const card=match&&cards[+match[1]];
  if(card&&match[1]==='0'){const group=card.querySelector('[data-k="theme"]')?.parentElement;if(group){group.previousElementSibling?.remove();group.remove()}}
  if(card)return '<a class="btn sx-page-back" href="#prefs">← Settings</a>'+card.outerHTML;
  const theme=cards[0].querySelector('[data-k="theme"]')?.parentElement;
  if(S.prefs.theme!=='auto')theme?.querySelector('[data-v=auto]')?.remove();
  const selectors=theme?.outerHTML||'';
  const entries=cards.map((item,i)=>{
   if(item.classList.contains('samx-community'))return '';
   if(i>4&&!item.querySelector('button,input,select,a'))return '';
   const title=i===0?'Language & text size':item.querySelector('h2')?.textContent||'Preferences';
   const link=document.createElement('a');
   link.className='setting-link';
   link.href='#prefs/'+i;
   link.textContent=title;
   return link.outerHTML;
  }).join('');
  return '<h1 class="settings-title">Settings</h1><section class="appearance"><strong>Appearance</strong>'+selectors+'</section><nav class="settings-list" aria-label="Preferences">'+entries+'</nav>';
 };
 if(route==='prefs')render();
})();
