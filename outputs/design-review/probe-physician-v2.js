const { chromium } = require('playwright'); const fs=require('fs');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 const out='capture-v2-physician/'; const dump=async(n)=>{fs.writeFileSync(out+n+'.txt',await p.evaluate(()=>document.body.innerText)); await p.screenshot({path:out+n+'.png',fullPage:true});};
 for (const id of ['EH-Q-1001','EH-Q-1004','EH-Q-1012']) {
  await p.goto('https://erica-khaki.vercel.app/physician/cases/'+id,{waitUntil:'networkidle'}); await dump(id+'_brief');
  for (const tab of ['Intake Form','Chart Note']) { try{ await p.getByRole('tab',{name:new RegExp(tab)}).first().click({timeout:3000}); }catch{ try{await p.getByText(tab,{exact:true}).first().click({timeout:3000});}catch(e){console.log('no tab',tab,id)} } await p.waitForTimeout(500); await dump(id+'_'+tab.replace(' ','-')); }
  if(id==='EH-Q-1001'){ try{ await p.getByRole('button',{name:/Reject Visit/}).click({timeout:3000}); await p.waitForTimeout(600); await dump(id+'_reject'); }catch(e){console.log('no reject')}
   await p.keyboard.press('Escape'); try{ await p.getByRole('button',{name:/Approve & Prescribe/}).click({timeout:3000}); await p.waitForTimeout(600); await dump(id+'_approve'); }catch(e){console.log('no approve')} }
 }
 await b.close(); })();
