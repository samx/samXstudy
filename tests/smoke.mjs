import { chromium } from 'playwright';
import assert from 'node:assert/strict';

const browser = await chromium.launch({headless:true});
const base = process.env.SAMX_TEST_URL || 'http://127.0.0.1:8000';
const failures = [];
async function run(label, viewport, mobile) {
  const context = await browser.newContext({viewport, isMobile:mobile, hasTouch:mobile});
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));
  // Keep tests deterministic and avoid fetching external fonts, papers or audio.
  await context.route('**/*', route => {
    const url = new URL(route.request().url());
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
    const assets = await home.locator('img[src^="assets/aurora/"]').evaluateAll(async imgs => {
      await Promise.all(imgs.map(img => img.decode()));
      return imgs.every(img => img.naturalWidth > 0);
    });
    assert.equal(assets,true,'Dashboard artwork loads');
    for (const hash of ['planner','syllabus','prefs','timer']) {
      await page.evaluate(h => location.hash = h,hash);
      await page.waitForFunction(h => document.body.classList.contains('r-'+h),hash);
      assert.ok((await page.locator('#app').innerText()).trim().length > 0,hash+' renders');
    }
    const start = page.locator('#app [data-act="startPause"]').first();
    await start.click();
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('mochi-study-v1')).timer.end > Date.now());
    await page.locator('#app [data-act="startPause"]').first().click();
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('mochi-study-v1')).timer.end == null);
    await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => document.body.classList.contains('r-timer'));
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('mochi-study-v1')).profile.name),'Smoke Test');
    await page.goto(base + '/notes/#notes', {waitUntil:'domcontentloaded'});
    await page.waitForFunction(() => document.querySelector('#app')?.innerText.trim().length > 30);
    assert.deepEqual(pageErrors,[],'Unexpected page errors');
    console.log('PASS',label);
  } catch(error) {
    failures.push(label + ': ' + error.message + '\nPage errors: ' + pageErrors.join('; '));
    await page.screenshot({path:'smoke-'+label+'.png',fullPage:true}).catch(()=>{});
  } finally { await context.close(); }
}
try {
  await run('desktop',{width:1440,height:900},false);
  await run('mobile',{width:390,height:844},true);
} finally { await browser.close(); }
if(failures.length) throw Error(failures.join('\n'));
