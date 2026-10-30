const { chromium } = require('playwright');
const B='https://erica-khaki.vercel.app';
const fs=require('fs');const out=[];const log=(s)=>out.push(s);
(async()=>{
 const br=await chromium.launch(); const pg=await br.newPage({viewport:{width:1400,height:1100}});
 await pg.goto(B+'/portal/messages?demo=patient',{waitUntil:'networkidle'});
 await pg.getByRole('button',{name:/Reopen conversation/}).click();
 await pg.waitForTimeout(500);
 await pg.locator('[role=dialog]').getByRole('button',{name:/^Reopen$/}).click();
 await pg.waitForTimeout(600);
 log('##### REOPEN SELECTOR\n'+await pg.locator('[role=dialog]').last().innerText());
 await pg.screenshot({path:'reopen-selector.png'});
 // composer: for each visit list topics, and reasons per topic
 const visits=['Seasonal Allergies','Urinary tract infection (UTI)','Cold Sores Outbreak (HSV-1)','Eczema / Atopic Dermatitis'];
 for(const v of visits){
  await pg.goto(B+'/portal/messages?demo=patient&new=1',{waitUntil:'networkidle'});
  const d=pg.locator('[role=dialog]');
  await d.getByText(v,{exact:true}).click(); await d.getByRole('button',{name:'Continue'}).click(); await pg.waitForTimeout(400);
  const ttxt=await d.innerText(); log('##### VISIT '+v+' TOPICS\n'+ttxt);
  const radios=await d.getByRole('radio').all(); const labels=[];
  for(const r of radios){labels.push((await r.getAttribute('aria-label'))|| (await r.evaluate(e=>e.closest('label')?.innerText||e.parentElement.innerText)));}
  for(let i=0;i<radios.length;i++){
    await pg.goto(B+'/portal/messages?demo=patient&new=1',{waitUntil:'networkidle'});
    const d2=pg.locator('[role=dialog]');
    await d2.getByText(v,{exact:true}).click(); await d2.getByRole('button',{name:'Continue'}).click(); await pg.waitForTimeout(300);
    await d2.getByRole('radio').nth(i).click(); await d2.getByRole('button',{name:'Continue'}).click(); await pg.waitForTimeout(400);
    const t=await d2.innerText();
    log('--- '+v+' / topic#'+i+'\n'+t.split('Which')[0].slice(-0)+'\n'+t.replace(/^[\s\S]*?5\nReview\n/,''));
  }
 }
 fs.writeFileSync('p3.txt',out.join('\n\n'));
 await br.close();
})();
