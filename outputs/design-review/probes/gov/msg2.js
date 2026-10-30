const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app'; const out=__dirname+'/out/';
const topic=process.argv[2]; const reasonIdx=+process.argv[3]||0;
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:1000}});
 const d=()=>p.locator('[role=dialog]').last();
 const dump=async(n)=>{ const t=await d().innerText();
  const c=await p.$$eval('[role=dialog] button,[role=dialog] textarea,[role=dialog] input',els=>els.map(e=>e.tagName+':'+(e.innerText||e.placeholder||e.value||'').trim().replace(/\s+/g,' ').slice(0,80)+(e.maxLength>0?' max='+e.maxLength:'')+(e.disabled?' [dis]':'')).join('\n'));
  fs.writeFileSync(out+'msg_'+topic+'_'+n+'.txt',t+'\n--- C ---\n'+c); await p.screenshot({path:out+'msg_'+topic+'_'+n+'.png'}); };
 await p.goto(B+'/portal/messages?demo=patient',{waitUntil:'networkidle'});
 await p.getByRole('button',{name:'New message'}).first().click(); await p.waitForTimeout(800);
 await d().getByText('Seasonal Allergies').first().click(); await d().getByRole('button',{name:'Continue'}).click(); await p.waitForTimeout(500);
 await d().locator(`input[value="${topic}"]`).click({force:true}); await d().getByRole('button',{name:'Continue'}).click(); await p.waitForTimeout(700); await dump('reason');
 try{ const r=d().locator('input[type=radio],input[type=checkbox]'); if(await r.count()){ await r.nth(reasonIdx).click({force:true}); await d().getByRole('button',{name:'Continue'}).click({timeout:3000}); await p.waitForTimeout(700); await dump('detail'); } }catch(e){console.log(e.message.split('\n')[0])}
 await b.close(); })();
