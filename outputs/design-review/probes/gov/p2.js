const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app'; const out=__dirname+'/out/';
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:1000}});
 const dump=async(n)=>{ const btns=await p.$$eval('button,a,input,textarea,select',els=>els.map(e=>e.tagName+':'+(e.innerText||e.placeholder||e.value||e.getAttribute('aria-label')||'').trim().slice(0,60)+(e.maxLength>0?' max='+e.maxLength:'')+(e.disabled?' [disabled]':'')).join('\n'));
   fs.writeFileSync(out+n+'.txt',`URL: ${p.url()}\n\n`+await p.evaluate(()=>document.querySelector('main')?document.querySelector('main').innerText:document.body.innerText)+'\n--- CONTROLS ---\n'+btns); await p.screenshot({path:out+n+'.png',fullPage:true}); };
 await p.goto(B+'/portal?demo=patient',{waitUntil:'networkidle'}); await p.goto(B+'/portal/visit?step=identityawait p.goto(B+'/portal?new-visit=uti&demo=patient',{waitUntil:'networkidle'});demo=patient',{waitUntil:'networkidle'}); await p.waitForTimeout(1000); console.log(p.url());
 await p.getByText('Finish your visit').first().click(); await p.waitForTimeout(1500); await dump('fv_1');
 await b.close(); })();
