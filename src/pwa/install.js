(()=>{
'use strict';
let deferred=null,installed=false,busy=false;
const modes=['standalone','fullscreen','minimal-ui','window-controls-overlay'].map(mode=>matchMedia('(display-mode: '+mode+')'));
const isInstalled=()=>installed||navigator.standalone===true||modes.some(m=>m.matches);
function instructions(){
  const ua=navigator.userAgent||'', ios=/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(ios)return 'Open this site in Safari, tap Share, choose Add to Home Screen, enable Open as Web App if offered, then tap Add.';
  if(/Android/i.test(ua))return 'Open this site in Chrome. Tap the three-dot menu and choose Install app or Add to Home screen if available. If you opened this link in another app, open it in Chrome first.';
  if(/Macintosh/i.test(ua)&&/Safari/i.test(ua)&&!/Chrome|Chromium|Edg/i.test(ua))return 'In Safari, choose File > Add to Dock if available. You can also open this site in Chrome or Edge.';
  return 'In Chrome or Edge, use the install icon in the address bar or the browser menu (Install app / Apps). If no install option appears, you can continue studying in your browser.';
}
function refresh(){
  for(const card of document.querySelectorAll('[data-sx-install-card]')){
    const active=isInstalled();
    card.hidden=active&&!card.hasAttribute('data-sx-install-page');
    const button=card.querySelector('[data-sx-install]');
    button.hidden=active;
    button.disabled=busy;
    button.textContent=deferred?'Install app':'How to install';
    card.querySelector('[data-sx-install-status]').textContent=active?'App is already installed or running in app mode.':'Free • No APK or unknown-source permission needed';
    const help=card.querySelector('[data-sx-install-help]');
    if(active)help.hidden=true;
  }
}
function mount(){
  const app=document.getElementById('app');
  if(app&&(document.body.classList.contains('r-setup')||document.body.classList.contains('r-prefs'))&&!app.querySelector('[data-sx-install-card]')){
    const card=document.createElement('section');
    card.className='sx-install-card';
    card.setAttribute('data-sx-install-card','');
    card.innerHTML='<div class="sx-install-heading"><img src="/icon-192.png" width="48" height="48" alt=""><div><h2>Install samXstudy</h2><p>Keep your study space one tap away.</p></div></div><button type="button" class="sx-install-button" data-sx-install>How to install</button><p class="sx-install-status" data-sx-install-status role="status"></p><p class="sx-install-help" data-sx-install-help hidden></p>';
    const hero=app.querySelector(':scope > .hero, :scope > .sx-section-hero');
    if(hero)hero.after(card);else app.prepend(card);
  }
  refresh();
}
function showHelp(card){const help=card.querySelector('[data-sx-install-help]');help.textContent=instructions();help.hidden=false;}
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferred=event;refresh();});
window.addEventListener('appinstalled',()=>{installed=true;deferred=null;refresh();});
for(const mode of modes){if(mode.addEventListener)mode.addEventListener('change',refresh);else if(mode.addListener)mode.addListener(refresh);}
window.addEventListener('pageshow',refresh);
document.addEventListener('click',async event=>{
  const button=event.target.closest?.('[data-sx-install]');
  if(!button||busy||isInstalled())return;
  const card=button.closest('[data-sx-install-card]');
  if(!card)return;
  if(!deferred){showHelp(card);return;}
  const prompt=deferred;deferred=null;busy=true;refresh();
  try{await prompt.prompt();const choice=await prompt.userChoice;if(choice?.outcome!=='accepted')showHelp(card);}
  catch{showHelp(card);}
  finally{busy=false;refresh();}
});
function init(){mount();const app=document.getElementById('app');if(app)new MutationObserver(mount).observe(app,{childList:true});window.addEventListener('hashchange',mount);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
