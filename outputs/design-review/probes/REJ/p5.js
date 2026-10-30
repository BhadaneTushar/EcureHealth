const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app', O=__dirname+'/out/';
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}}); let out='';
 await p.goto(B+'/admin#libraries',{waitUntil:'networkidle'}); await p.waitForTimeout(800);
 const row=p.locator('main tr').nth(1); const btns=await row.locator('button').all(); out+='row buttons: '+(await Promise.all(btns.map(async x=>(await x.getAttribute('aria-label'))||(await x.innerText())))).join(' | ');
 if(btns.length){ await btns[btns.length-1].click(); await p.waitForTimeout(500); out+='\nMENU: '+(await p.locator('[role=menu],[role=dialog]').last().innerText().catch(()=>'none'));
   const edit=p.getByRole('menuitem',{name:/Edit/}); if(await edit.count()){ await edit.first().click(); await p.waitForTimeout(500); out+='\nEDIT DIALOG: '+(await p.locator('[role=dialog]').last().innerText()); out+='\nFIELDS: '+JSON.stringify(await p.$$eval('[role=dialog] input,[role=dialog] textarea',a=>a.map(e=>(e.labels?.[0]?.innerText||e.name||e.id)+'='+e.value.slice(0,80)))); await p.screenshot({path:O+'admin-lib-edit.png'}); }
 }
 fs.writeFileSync(O+'admin-edit.txt',out); console.log(out.slice(0,3000)); await b.close();})();
