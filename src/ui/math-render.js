window.samxTypeset=(()=>{let queue=Promise.resolve();return ()=>{if(!window.MathJax?.typesetPromise)return;queue=queue.catch(()=>{}).then(()=>{const nodes=[...document.querySelectorAll(".samx-math:not([data-math-done])")];nodes.forEach(n=>n.dataset.mathDone="1");if(nodes.length)return MathJax.typesetPromise(nodes).catch(()=>{});});};})();
new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches?.(".samx-math")||n.querySelector?.(".samx-math")))))window.samxTypeset();}).observe(document.getElementById("app"),{childList:true,subtree:true});
window.samxTypeset();

