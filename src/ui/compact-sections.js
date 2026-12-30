/* Settings use fixed links and subpages instead of expanding cards. */
(()=>{'use strict';const original=SCREENS.prefs;
SCREENS.prefs=()=>{const raw=original();const box=document.createElement('div');box.innerHTML=raw;const cards=[...box.querySelectorAll(':scope>section.card')];if(!cards.length)return raw;
const match=location.hash.match(/^#prefs\/(\d+)$/);
if(match){const card=cards[Number(match[1])];return card?'<a class="btn sx-page-back" href="#prefs">← Settings</a>'+card.outerHTML:raw;}
const grid=document.createElement('div');grid.className='sx-prefs-grid';cards.forEach((card,i)=>{const label=card.querySelector('h2')?.textContent?.trim()||'Settings';const a=document.createElement('a');a.className='sx-pdf-row sx-syl-page-tile';a.href='#prefs/'+i;const icon=document.createElement('span');icon.className='sx-pdf-icon';icon.textContent='⚙';const name=document.createElement('strong');name.className='grow';name.textContent=i===0&&card.querySelector('[data-k=theme]')?'Language, theme & font':label;const arrow=document.createElement('span');arrow.textContent='›';a.append(icon,name,arrow);grid.append(a);card.remove()});box.append(grid);return box.innerHTML};
if(route==='prefs')render();
})();