import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const browser = await chromium.launch({headless:true});
const base = process.env.SAMX_TEST_URL || 'http://127.0.0.1:8000';
const failures = [];
const paperName='sem1__maths-i__2025-12__24002__original.pdf';
function fixturePDF(){
 const chunks=['%PDF-1.4\n'];const offsets=[0];
 const stream='0.15 0.25 0.65 rg\n40 40 200 100 re f\n';
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>','<< /Type /Page /Parent 2 0 R /MediaBox [0 0 400 300] /Resources << >> /Contents 4 0 R >>','<< /Length '+Buffer.byteLength(stream)+' >>\nstream\n'+stream+'endstream'];
 for(let i=0;i<objects.length;i++){offsets.push(Buffer.byteLength(chunks.join('')));chunks.push((i+1)+' 0 obj\n'+objects[i]+'\nendobj\n')}
 const xref=Buffer.byteLength(chunks.join(''));chunks.push('xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(x=>String(x).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
 return Buffer.from(chunks.join(''));
}
const fixture=fixturePDF();
async function run(label, viewport, mobile) {
  const context = await browser.newContext({viewport, isMobile:mobile, hasTouch:mobile});
  // Exercise native fullscreen on desktop and rejected fullscreen fallback on mobile.
  await context.addInitScript(({mobile})=>{
    window.__pdfFullscreenRequests=0;
    window.__pdfLandscapeRequests=0;
    if(mobile&&screen.orientation){
      Object.defineProperty(screen.orientation,'lock',{configurable:true,value:function(orientation){
        if(orientation==='landscape')window.__pdfLandscapeRequests++;
        return Promise.reject(new DOMException('Orientation lock blocked for fallback test','NotAllowedError'));
      }});
    }
    const native=Element.prototype.requestFullscreen;
    if(native)Element.prototype.requestFullscreen=function(options){
      if(this===document.documentElement&&location.hash.startsWith('#pyq')){
        window.__pdfFullscreenRequests++;
        if(mobile)return Promise.reject(new DOMException('Fullscreen blocked for fallback test','NotAllowedError'));
      }
      return native.call(this,options);
    };
  },{mobile});
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));
  // Keep tests deterministic and avoid fetching external fonts, papers or audio.
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
    if(url.hostname==='cdn.jsdelivr.net'&&url.pathname.startsWith('/npm/pdfjs-dist@4.10.38/')){
      const name=url.pathname.slice('/npm/pdfjs-dist@4.10.38/'.length);
      if(!['legacy/build/pdf.mjs','legacy/build/pdf.worker.mjs'].includes(name))return route.abort();
      return route.fulfill({body:fs.readFileSync(path.join('node_modules/pdfjs-dist',name)),contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}});
    }
    if(url.hostname==='utdhcnorhewzrhpvnnma.supabase.co'&&url.pathname==='/storage/v1/object/list/pyqs'){
      if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'apikey, content-type'}});
      return route.fulfill({json:[{name:paperName}],headers:{'access-control-allow-origin':'*'}});
    }
    if(url.hostname==='utdhcnorhewzrhpvnnma.supabase.co'&&url.pathname.endsWith('/'+paperName))return route.fulfill({body:fixture,contentType:'application/pdf',headers:{'access-control-allow-origin':'*'}});
    return url.origin === new URL(base).origin ? route.continue() : route.abort();
  });
  try {
    await page.goto(base + '/#setup', {waitUntil:'domcontentloaded'});
    const setup = page.locator('form[data-form="setup"]');
    await setup.waitFor({state:'visible'});
    await setup.locator('#s-name').fill('Smoke Test');
    await setup.locator('button[type="submit"]').click();
    await page.waitForFunction(() => document.documentElement.dataset.auroraVisible === '1');
    const home = page.frameLocator('#samx-aurora-frame');
    await home.locator('#greet').waitFor({state:'visible'});
    assert.match(await home.locator('#greet').innerText(), /Smoke Test/i);
    assert.equal(await home.locator('#home-mini').isVisible(),false,'Retired home mini-timer stays hidden; full focus screen remains available');
    const assets = await home.locator('img[src^="/assets/dashboard/"]').evaluateAll(async imgs => {
      await Promise.all(imgs.map(img => img.decode()));
      return imgs.length >= 8 && imgs.every(img => img.naturalWidth > 0);
    });
    assert.equal(assets,true,'Dashboard artwork loads');
    for (const hash of ['planner','syllabus','prefs','timer']) {
      await page.evaluate(h => window.sxSectionGo('#'+h),hash);
      await page.waitForFunction(h => document.body.classList.contains('r-'+h),hash);
      assert.ok((await page.locator('#app').innerText()).trim().length > 0,hash+' renders');
    }
    if(!mobile){assert.equal(await page.locator('#sx-five-top').isVisible(),false,'Current clean header hides legacy navigation');}
    await page.locator('.nf-presets .nf-tile').first().waitFor({state:'visible'});
    const sounds=page.locator('[data-act="sxMusic"]');
    assert.match(await sounds.innerText(),/Soft Breeze/);
    assert.equal(await sounds.evaluate(el=>getComputedStyle(el).webkitTapHighlightColor),'rgba(0, 0, 0, 0)');
    await page.locator('[data-act="sfZen"]').click();
    await page.locator('[data-act="sfZenPick"][data-v="aurora"]').click();
    await page.locator('.nf-full-clock').waitFor({state:'visible'});
    assert.equal(await page.locator('.room-exit').count(),0);
    await page.locator('.nf-full-clock').click();
    await sounds.click();
    await page.waitForFunction(()=>location.hash==='#timer/music');
    await page.locator('[data-au-sound="midnight-focus"]').click();
    await page.waitForFunction(()=>location.hash==='#timer/music/midnight-focus');
    await page.locator('[data-au-track]').first().waitFor({state:'visible'});
    await page.evaluate(()=>history.back());
    await page.waitForFunction(()=>location.hash==='#timer/music');
    await page.evaluate(()=>history.back());
    await page.waitForFunction(()=>location.hash==='#timer');

    const start = page.locator('#app [data-act="startPause"]').first();
    await start.click();
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('mochi-study-v1')).timer.end > Date.now());
    await page.locator('#app [data-act="startPause"]').first().click();
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('mochi-study-v1')).timer.end == null);
    await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => document.body.classList.contains('r-timer'));
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('mochi-study-v1')).profile.name),'Smoke Test');
    await page.evaluate(()=>window.sxSectionGo('#pyq'));
    try {await page.locator('.sx-pdf-shell').waitFor({state:'visible',timeout:15000});} catch(e){throw Error('PYQ route diagnostic: '+JSON.stringify(await page.evaluate(()=>({hash:location.hash,body:document.body.className,text:document.querySelector('#app')?.innerText.slice(0,500)})))+'; '+e.message);}
    // Retired typed/OCR routes must never restore the old paper design.
    for(const legacyHash of ['#pyq-explore','#pyq-insights','#paper-old-draft']){
      await page.evaluate(()=>window.sxSectionGo('#syllabus'));
      await page.waitForFunction(()=>document.body.classList.contains('r-syllabus'));
      await page.evaluate(h=>window.sxSectionGo(h),legacyHash);
      await page.waitForFunction(()=>location.hash==='#pyq'&&document.body.classList.contains('r-pyq')&&!!document.querySelector('.sx-pdf-shell'));
      assert.equal(await page.locator('#app .sheet, #app .qcard').count(),0,'Legacy typed UI stays retired');
    }
    await page.evaluate(()=>window.sxSectionGo('#pyq'));
    await page.waitForFunction(()=>location.hash==='#pyq'&&!!document.querySelector('.sx-pdf-shell'));
    try { await page.locator('[data-pdf-action="subject"][data-pdf-value="maths-i"]').click({timeout:15000}); } catch(e) { throw Error('PYQ catalog failed: '+await page.locator('.sx-pdf-shell').innerText()+'; '+e.message); }
    await page.locator('[data-pdf-action="year"][data-pdf-value="2025"]').click();
    await page.locator('[data-pdf-action="open"]').click();
    const overlay=page.locator('dialog.sx-reader-overlay');
    await overlay.locator('[data-rendered="true"] canvas').waitFor({state:'visible',timeout:25000});
    const bounds=await overlay.boundingBox();
    const screen=await page.evaluate(()=>({width:innerWidth,height:innerHeight,native:document.fullscreenElement===document.documentElement,requests:window.__pdfFullscreenRequests}));
    assert.ok(Math.abs(bounds.width-screen.width)<2,'Reader fills viewport width');
    assert.ok(Math.abs(bounds.height-screen.height)<2,'Reader fills viewport height');
    assert.ok(screen.requests>=1,'Paper click requests browser fullscreen');
    assert.equal(screen.native,!mobile,'Native fullscreen or denied fallback');
    assert.equal(await overlay.locator('button:visible').count(),0,'No viewer buttons');
    const paper=await overlay.locator('canvas').boundingBox();
    if(mobile&&screen.height>screen.width){
      const layout=await overlay.evaluate(d=>({phone:d.classList.contains('sx-reader-phone'),scrollerWidth:d.querySelector('.sx-reader-scroll').clientWidth,scrollerHeight:d.querySelector('.sx-reader-scroll').clientHeight,requests:window.__pdfLandscapeRequests,hasLock:!!window.screen.orientation}));
      assert.equal(layout.phone,true,'Phone-only landscape fallback active');
      if(layout.hasLock)assert.equal(layout.requests,1,'Native landscape requested before fallback');
      assert.ok(Math.abs(layout.scrollerWidth-bounds.height)<2&&Math.abs(layout.scrollerHeight-bounds.width)<2,'Virtual landscape viewport fills phone');
      assert.ok(Math.abs(paper.height-bounds.height)<2,'Rotated paper fits landscape width');
      assert.ok(Math.abs(paper.x+paper.width-bounds.x-bounds.width)<2&&Math.abs(paper.y-bounds.y)<2,'Rotated PDF has no top or leading padding');
    }else{
      assert.ok(Math.abs(paper.width-bounds.width)<2,'PDF is edge-to-edge');
      assert.ok(Math.abs(paper.x-bounds.x)<2&&Math.abs(paper.y-bounds.y)<2,'No side or top padding');
      if(!mobile)assert.equal(await overlay.evaluate(d=>d.classList.contains('sx-reader-phone')),false,'Desktop orientation unchanged');
    }
    const pixel=await overlay.locator('canvas').evaluate(c=>Array.from(c.getContext('2d').getImageData(Math.floor(c.width*.25),Math.floor(c.height*.7),1,1).data));
    assert.ok(pixel[2]>pixel[0]&&pixel[0]<100,'Actual PDF page rendered');
    if(mobile)await page.evaluate(()=>history.back());
    else await page.evaluate(()=>document.exitFullscreen());
    await overlay.waitFor({state:'hidden'});
    assert.equal(await overlay.evaluate(d=>d.classList.contains('sx-reader-phone')),false,'Phone rotation removed after close');
    await page.waitForFunction(()=>!document.fullscreenElement&&!history.state?.samxPdfReader);
    assert.ok(await page.locator('[data-pdf-action="open"]').isVisible(),'Returns to same paper list');
    await page.evaluate(()=>history.back());
    await page.waitForFunction(()=>location.hash.endsWith('/maths-i'));
    await page.locator('[data-pdf-action="year"][data-pdf-value="2025"]').waitFor({state:'visible'});
    await page.evaluate(()=>history.back());
    await page.waitForFunction(()=>location.hash==='#pyq');
    await page.locator('[data-pdf-action="subject"]').waitFor({state:'visible'});
    await page.evaluate(()=>window.sxSectionGo('#syllabus'));
    await page.waitForFunction(()=>document.body.classList.contains('r-syllabus'));
    const subjectCount=await page.locator('.sx-syl-page-tile:not(.sx-balance-add)').count();
    assert.equal(await page.locator('.sx-syl-page-grid .sx-balance-add').count(),subjectCount===0||subjectCount%2===1?1:0,'Odd or empty syllabus gets Add Subject');
    await page.locator('.sx-syl-page-tile:not(.sx-balance-add)').first().click();
    await page.waitForFunction(()=>location.hash.startsWith('#syllabus/subject/'));
    await page.locator('.sx-syl-page-grid .sx-syl-page-tile').first().click();
    await page.locator('.sx-topic-page input[type=checkbox]').first().waitFor({state:'visible'});
    await page.evaluate(()=>history.back());
    await page.locator('.sx-syl-page-grid .sx-syl-page-tile').first().waitFor({state:'visible'});
    await page.evaluate(()=>history.back());
    await page.waitForFunction(()=>location.hash==='#syllabus');
    await page.evaluate(()=>window.sxSectionGo('#pyq'));
    await page.locator('[data-pdf-action="subject"]').waitFor({state:'visible'});
    assert.equal(await page.locator('[data-pdf-action="year"]').count(),0,'PYQ resets on entering');
    await page.evaluate(()=>window.samxWorkspace.navigate('/notes/#notes'));
    const notes=page.frameLocator('#sx-workspace iframe');
    await notes.locator('.subject').first().waitFor({state:'visible'});
    assert.equal(await notes.locator('.sx-preview-more').count(),0,'Notes show full library without More');
    await notes.locator('.subject').first().click();
    await page.waitForFunction(()=>decodeURIComponent(location.hash).includes('#subject/'));
    await notes.locator('.unit[href]').first().click();
    await page.waitForFunction(()=>decodeURIComponent(location.hash).includes('#read/'));
    await notes.locator('.nr-chapter').first().waitFor({state:'visible',timeout:20000});
    assert.ok(await notes.locator('.nr-lesson').count()>0,'Unit detail actually rendered');
    await page.evaluate(()=>history.back());
    await page.waitForFunction(()=>decodeURIComponent(location.hash).includes('#subject/'));
    await notes.locator('.unit[href]').first().waitFor({state:'visible'});
    await page.evaluate(()=>history.back());
    await page.waitForFunction(()=>decodeURIComponent(location.hash).endsWith('#notes'));
    await notes.locator('.subject').first().waitFor({state:'visible'});
    await page.evaluate(()=>window.samxWorkspace.navigate('/#syllabus'));
    await page.evaluate(()=>window.samxWorkspace.navigate('/notes/#notes'));
    await notes.locator('.subject').first().waitFor({state:'visible'});
    assert.equal(await notes.locator('#semester').inputValue(),'my','Notes returns to default course view');
    // A bookmarked legacy URL opened in a new tab must resolve to the current PDF library.
    const legacyPage=await context.newPage();
    try{
      await legacyPage.goto(base+'/#paper-old-draft',{waitUntil:'domcontentloaded'});
      await legacyPage.waitForFunction(()=>location.hash==='#pyq'&&!!document.querySelector('.sx-pdf-shell'));
      assert.equal(await legacyPage.locator('#app .sheet, #app .qcard').count(),0);
    }finally{await legacyPage.close()}
    await page.goto(base + '/notes/#notes', {waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => document.querySelector('#app')?.innerText.trim().length > 30);
    assert.deepEqual(pageErrors,[],'Unexpected page errors');
    console.log('PASS',label);
  } catch(error) {
    const diagnostic=await page.evaluate(()=>({hash:location.hash,body:document.body.className,text:document.querySelector('#app')?.innerText.slice(0,500)})).catch(()=>null);
    failures.push(label + ': ' + (error.stack||error.message) + '\nPage state: ' + JSON.stringify(diagnostic) + '\nPage errors: ' + pageErrors.join('; '));
    await page.screenshot({path:'smoke-'+label+'.png',fullPage:true}).catch(()=>{});
  } finally { await context.close(); }
}
try {
  await run('desktop',{width:1440,height:900},false);
  await run('mobile',{width:390,height:844},true);
} finally { await browser.close(); }
if(failures.length) throw Error(failures.join('\n'));
