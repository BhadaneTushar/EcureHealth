const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app'; const out=__dirname+'/out/';
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:1000}});
 const dump=async(n)=>{ const d=p.locator('[role=dialog]').last(); const t=(await d.count())?await d.innerText():await p.locator('body').innerText();
  const c=await p.$$eval('[role=dialog] button,[role=dialog] textarea,[role=dialog] input',els=>els.map(e=>e.tagName+':'+(e.innerText||e.placeholder||e.value||'').trim().replace(/\s+/g,' ').slice(0,80)+(e.maxLength>0?' max='+e.maxLength:'')+(e.disabled?' [dis]':'')).join('\n'));
  fs.writeFileSync(out+'msg_'+n+'.txt',t+'\n--- C ---\n'+c); await p.screenshot({path:out+'msg_'+n+'.png'}); };
 await p.goto(B+'/portal/messages?demo=patient',{waitUntil:'networkidle'});
 await p.getByRole('button',{name:'New message'}).first().click(); await p.waitForTimeout(800); await dump('1');
 const d=()=>p.locator('[role=dialog]').last();
 await d().getByText('Seasonal Allergies').first().click(); await d().getByRole('button',{name:'Continue'}).click(); await p.waitForTimeout(600); await dump('2');
 // list topics, then for each topic click and dump reasons
 const topics=await d().locator('button, [role=radio], label').allInnerTexts(); fs.writeFileSync(out+'msg_topics.txt',topics.join('\n'));
 await b.close(); })();
