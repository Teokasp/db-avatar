const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 try{
 const page=await browser.newPage({viewport:{width:Number(process.env.WIDTH||1360),height:900}});
 page.setDefaultTimeout(4500);
 const errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.log(e.stack.slice(0,320))});
 page.on('response',r=>{if(r.status()>=400)console.log(r.status(),r.url())});
 await page.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:8765/')?r.continue():r.abort());
 await page.goto('http://127.0.0.1:8765/');
 await page.evaluate(()=>go('manager'));
 const f=page.frameLocator('#v-manager iframe');
 await f.locator('body').waitFor();

 const tab=async k=>{await f.locator('[data-tab="'+k+'"]').evaluate(a=>a.click());await f.locator('#view-'+k).waitFor()};
 await tab('calendar');
 await f.locator('#srt-calendar-panel .shell').waitFor();
 await tab('hyp');await f.locator('#team-hyp article').first().waitFor();
 await tab('tasks');
 await f.locator('[name=title]').fill('Проверить спрос');
 await f.locator('#newTask button').click();
 await f.locator('#taskList button').last().click();
 assert.equal(await page.locator('.trial select option:checked').innerText(),'Проверить спрос');
 await page.locator('.trial form button').first().click();
 await page.locator('[name=result]').fill('Согласовано');
 await page.locator('[name=next]').fill('Повторить на защите');
 await page.locator('.trial article button').click();
 await page.reload();await page.evaluate(()=>go('avatar'));
 await page.getByText('Согласовано',{exact:true}).waitFor();
 await page.locator('.trial article button').click();
 assert.equal(await page.locator('[name=action]').inputValue(),'Повторить на защите');
 await page.evaluate(()=>go('manager'));await tab('tasks');
 assert.equal(await f.locator('#taskList select').last().inputValue(),'В работе');
 assert.deepEqual(errors,[]);console.log('OK');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
