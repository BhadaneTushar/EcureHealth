const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app'; const out='capture-extra/';
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 const dump=async(n)=>{ for (const btn of await p.$$('button[aria-expanded="false"]')) { try{await btn.click({timeout:800})}catch{} }
   fs.writeFileSync(out+n+'.txt',`URL: ${p.url()}\n\n`+await p.evaluate(()=>document.body.innerText)); await p.screenshot({path:out+n+'.png',fullPage:true}); };
 await p.goto(B+'/admin',{waitUntil:'networkidle'});
 for (const t of ['Conditions','Questionnaires','Eligibility','Review hours','Content libraries','Team & access']) {
   try{ await p.getByText(t,{exact:true}).first().click({timeout:3000}); await p.waitForTimeout(600); await dump('admin_'+t.replace(/\W+/g,'-')); }catch(e){ console.log('miss',t); } }
 for (const r of ['/physician/profile','/portal?new=1','/portal/visits?new-visit=1','/portal/messages?new-visit=1','/sign-in?new-visit=1','/physician/cases/EH-20261029-0951','/physician/cases/EH-Q-1002','/physician/cases/EH-Q-1020','/coming-soon?condition=ed']) {
   await p.goto(B+r,{waitUntil:'networkidle'}); await dump(r.slice(1).replace(/[\/?=&]/g,'_')); }
 await b.close(); })();
