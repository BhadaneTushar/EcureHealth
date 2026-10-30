const { chromium } = require('playwright');
const B='https://erica-khaki.vercel.app';
(async()=>{
 const br=await chromium.launch(); const pg=await br.newPage({viewport:{width:1400,height:1000}});
 const out=[];
 for (const u of ['/portal?demo=patient','/portal/messages?demo=patient','/portal/messages?demo=patient&thread=th-1','/portal/messages?demo=patient&new=1']){
  await pg.goto(B+u,{waitUntil:'networkidle'}); await pg.waitForTimeout(800);
  out.push('##### '+u+' -> '+pg.url()+'\n'+(await pg.locator('main').innerText().catch(()=>pg.innerText('body'))));
  if(u.includes('new=1')) out.push('DIALOG:\n'+await pg.locator('[role=dialog]').innerText().catch(()=>'none'));
  await pg.screenshot({path:'shot'+out.length+'.png'});
 }
 require('fs').writeFileSync('p1.txt',out.join('\n\n'));
 await br.close();
})();
