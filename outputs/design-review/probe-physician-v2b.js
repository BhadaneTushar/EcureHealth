const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 const out='capture-v2-physician/'; const dump=async(n)=>{fs.writeFileSync(out+n+'.txt',await p.evaluate(()=>document.body.innerText)); await p.screenshot({path:out+n+'.png',fullPage:true});};
 for (const [label,name] of [['Reject Visit','reject'],['Approve & Prescribe','approve']]) {
  await p.goto('https://erica-khaki.vercel.app/physician/cases/EH-Q-1001',{waitUntil:'networkidle'});
  try{ await p.getByText(/I have reviewed this patient/).first().click({timeout:3000}); await p.waitForTimeout(300);}catch(e){console.log('no ack')}
  const el=p.locator(`text=${label}`).first(); console.log(label, await el.count(), await el.evaluate(e=>e.tagName+' disabled='+(e.disabled||e.closest('button')?.disabled)).catch(()=>'?'));
  try{ await el.click({timeout:4000}); await p.waitForTimeout(800); await dump('EH-Q-1001_'+name);}catch(e){console.log('fail',label,e.message.split('\n')[0]);}
 }
 await b.close(); })();
