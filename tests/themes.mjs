import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.SAMX_TEST_URL||'http://127.0.0.1:8000';
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined});
try{
 for(const width of [320,390,1360]){
  const page=await browser.newPage({viewport:{width,height:820},colorScheme:'dark',reducedMotion:'reduce',serviceWorkers:'block'});
  await page.route('**/*',r=>new URL(r.request().url()).origin===new URL(base).origin?r.continue():r.abort());
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const mode=()=>page.evaluate(()=>document.documentElement.dataset.mode);
  const fits=async path=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+' overflow at '+width);
  for(const subject of ['wt','beee','chemistry','dsa','semester-exam#revision','semester-exam']){
   const [name,anchor]=subject.split('#');
   await page.goto(base+'/samx-'+name+'.html'+(anchor?'#'+anchor:''));
   const toggle=page.locator(subject==='semester-exam'?'#theme':'.book-mode');
   assert.equal(await mode(),'light',subject);
   if(anchor||name==='dsa')await page.locator('.book-tools>summary').click();
   await fits(subject);
   await toggle.click();
   assert.equal(await mode(),'dark',subject);
   await fits(subject);
   await page.reload();
   assert.equal(await mode(),'dark',subject);
   await toggle.click();
   assert.equal(await mode(),'light',subject);
  }
  await page.goto(base+'/samx-wt.html');
  await page.locator('.book-mode').click();
  for(const path of ['/notes/','/install.html','/exam-paper-image.html']){
   await page.goto(base+path);assert.equal(await mode(),'dark',path);await fits(path);
  }
  assert.deepEqual(errors,[]);
  await page.close();
  console.log('PASS theme toggling, persistence and width',width);
 }
}finally{await browser.close()}
