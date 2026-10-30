const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app';
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.goto(B+'/portal?demo=patient',{waitUntil:'networkidle'});
 for (const r of ['/portal','/portal/visits','/portal/visits?visit=EH-20250903-0412','/portal/visits?visit=EH-20260618-0733','/portal/prescriptions','/portal/payments','/portal/account','/portal/messages','/portal/messages?thread=th-1','/portal/visit?step=identity']) {
  await p.goto(B+r+(r.includes('?')?'&':'?')+'demo=patient',{waitUntil:'networkidle'});
  for (const btn of await p.$$('button[aria-expanded="false"]')) { try{await btn.click({timeout:800})}catch{} }
  const n=r.slice(1).replace(/[\/?=&]/g,'_'); fs.writeFileSync('capture-portal/'+n+'.txt',`URL: ${p.url()}\n\n`+await p.evaluate(()=>document.body.innerText)); await p.screenshot({path:'capture-portal/'+n+'.png',fullPage:true}); }
 await b.close(); })();
