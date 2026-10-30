const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 for (const id of ['EH-Q-1001','EH-Q-1004']) {
 await p.goto('https://erica-khaki.vercel.app/physician/cases/'+id,{waitUntil:'networkidle'});
 await p.getByText(/I have reviewed this patient/).first().click(); await p.locator('text=Reject Visit').first().click(); await p.waitForTimeout(700);
 const r=await p.evaluate(()=>{const d=document.querySelector('[role=dialog]')||document.body; return {
  checked:[...d.querySelectorAll('input[type=checkbox],input[type=radio],[role=checkbox],[aria-pressed],[aria-checked]')].map(e=>(e.labels?.[0]?.innerText||e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,50)+'='+(e.checked??e.getAttribute('aria-checked')??e.getAttribute('aria-pressed'))),
  areas:[...d.querySelectorAll('textarea,input[type=text]')].map(e=>(e.placeholder||'')+' VALUE='+e.value)}});
 console.log(id, JSON.stringify(r,null,1));
 await p.screenshot({path:'capture-v2-physician/'+id+'_reject-dialog.png'});
 }
 await b.close(); })();
