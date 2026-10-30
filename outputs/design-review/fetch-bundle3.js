const { chromium } = require('playwright'); const fs=require('fs'),path=require('path');
const B='https://erica-khaki.vercel.app';
(async()=>{ const b=await chromium.launch(); const c=await b.newContext({viewport:{width:1440,height:900}}); const p=await c.newPage();
 const seen=new Set(); const save=async r=>{const u=r.url(); if(!u.includes('/_next/')||!/\.(js|css)(\?|$)/.test(u)||seen.has(u))return; seen.add(u); try{fs.writeFileSync('bundle3/'+path.basename(u.split('?')[0]),await r.body())}catch{}};
 p.on('response',save);
 for(const r of ['/','/conditions','/conditions/uti','/conditions/htn-refill','/conditions/worknote','/visit/uti','/visit/acne','/visit/htn-refill','/visit/worknote','/coming-soon?condition=ed','/sign-in','/portal?demo=patient','/portal/visits?demo=patient','/portal/messages?demo=patient','/portal/prescriptions?demo=patient','/portal/payments?demo=patient','/portal/account?demo=patient','/physician','/physician/cases/EH-Q-1001','/physician/messages','/physician/patients','/physician/profile','/admin']){ await p.goto(B+r,{waitUntil:'networkidle'}).catch(()=>{}); console.log(r,'->',p.url().replace(B,'')); }
 await b.close(); console.log('files',seen.size); })();
