/* Preserve disclosure choices across timer/Planner renders; never touches Home. */
(()=>{'use strict';
const app=document.getElementById('app');if(!app)return;
const remembered=new Map();
const focus=[['.nf-presets','Study modes','focus-modes'],['.nf-sounds','Focus music','focus-music'],['.nf-stats','Progress & statistics','focus-stats']];
function compact(){
 if(route==='home'||route==='setup')return;
 if(route==='timer'){for(const [selector,label,key] of focus){const n=app.querySelector(selector);if(!n||n.parentElement?.classList.contains('sx-secondary-fold'))continue;const d=document.createElement('details');d.className='sx-secondary-fold';d.dataset.sxFold=key;d.open=remembered.get(key)===true;const s=document.createElement('summary');s.textContent=label;n.before(d);d.append(s,n);}}
 if(route==='planner'){for(const [selector,key] of [['.au-editor','planner-editor'],['.au-alltasks','planner-tasks'],['.au-reminders','planner-exams']]){const d=app.querySelector(selector);if(!d)continue;d.dataset.sxFold=key;if(!d.open&&remembered.has(key)&&!(key==='planner-editor'&&editId))d.open=remembered.get(key);}}
}
app.addEventListener('toggle',e=>{const d=e.target;if(d.matches?.('details[data-sx-fold]')&&d.isConnected)remembered.set(d.dataset.sxFold,d.open)},true);
const previous=render;render=function(){previous();compact()};compact();
})();
