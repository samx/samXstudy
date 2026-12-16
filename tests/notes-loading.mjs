import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
const base=process.env.SAMX_TEST_URL||'http://127.0.0.1:8000';
const context=await browser.newContext({serviceWorkers:'block'});
try {
 const page=await context.newPage(), requests=[], errors=[];
 page.on('request',r=>requests.push(new URL(r.url()).pathname));
 page.on('pageerror',e=>errors.push(e.message));
 await context.route('**/*',r=>new URL(r.request().url()).origin===new URL(base).origin?r.continue():r.abort());
 await page.goto(base+'/notes/#notes');
 await page.locator('.subject').first().waitFor();
 assert.ok(requests.includes('/notes/data/catalog.js'),'catalog loaded');
 assert.ok(!requests.includes('/notes/content.js'),'full published snapshot not loaded');
 assert.equal(requests.filter(x=>x.startsWith('/notes/data/units/')).length,0,'no unit downloaded at library launch');
 await page.locator('.subject').first().click();
 await page.locator('.unit[href]').first().click();
 await page.locator('.nr-chapter').first().waitFor();
 assert.equal(requests.filter(x=>x.startsWith('/notes/data/units/')).length,1,'exactly one unit fetched for reader');
 assert.ok(await page.locator('.nr-lesson').count()>0,'full lesson rendered');
 assert.deepEqual(errors,[]);
 console.log('PASS: lightweight catalog; one selected unit loaded; full content rendered.');
} finally {await context.close();await browser.close()}
