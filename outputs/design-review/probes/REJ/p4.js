const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app', O=__dirname+'/out/';
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}}); let out='';
 for(const u of ['/portal/visit?step=pharmacy&demo=patient','/portal/visit?condition=eczema&step=pharmacy&demo=patient']){ await p.goto(B+u,{waitUntil:'networkidle'}); await p.waitForTimeout(800); out+=`\n######## ${u} -> ${p.url()}\n`+(await p.locator('body').innerText()).slice(0,4000); await p.screenshot({path:O+'pharm-step'+(out.length%7)+'.png',fullPage:true}); }
 fs.writeFileSync(O+'pharm-step.txt',out); await b.close();})();
