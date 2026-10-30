const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app'; const out=__dirname+'/out/';
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 const dump=async(n)=>{ for (const btn of await p.$$('button[aria-expanded="false"]')) { try{await btn.click({timeout:500})}catch{} }
   fs.writeFileSync(out+n+'.txt',`URL: ${p.url()}\n\n`+await p.evaluate(()=>document.body.innerText)); await p.screenshot({path:out+n+'.png',fullPage:true}); };
 const routes=['/portal?demo=patient','/portal/visits?demo=patient','/portal/visits?visit=EH-20260618-0733&demo=patient','/portal/visits?visit=EH-20261029-0951&demo=patient','/portal/prescriptions?demo=patient','/portal/payments?demo=patient','/portal/account?demo=patient','/portal/messages?demo=patient','/portal/messages?new=1&demo=patient','/portal/messages?thread=th-1&demo=patient','/portal/visit?demo=patient','/portal/visit?step=identity&demo=patient','/portal/visit?step=pharmacy&demo=patient','/portal/visit?step=payment&demo=patient','/portal/visit?step=review&demo=patient','/conditions/htn-refill','/visit/htn-refill','/conditions/bc','/sign-in'];
 for (const r of routes){ try{ await p.goto(B+r,{waitUntil:'networkidle',timeout:30000}); await dump(r.slice(1).replace(/[\/?=&]/g,'_')); }catch(e){console.log('fail',r,e.message)} }
 await b.close(); })();
