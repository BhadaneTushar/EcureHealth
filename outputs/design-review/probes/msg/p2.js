const { chromium } = require('playwright');
const B='https://erica-khaki.vercel.app';
const fs=require('fs');const out=[];const log=(s)=>out.push(s);
(async()=>{
 const br=await chromium.launch(); const pg=await br.newPage({viewport:{width:1400,height:1100}});
 await pg.goto(B+'/portal/messages?demo=patient',{waitUntil:'networkidle'});
 // How messages work
 await pg.getByRole('button',{name:'How messages work'}).click().catch(e=>log('no how btn '+e));
 await pg.waitForTimeout(600);
 log('##### HOW MESSAGES WORK\n'+await pg.locator('[role=dialog]').innerText().catch(()=>'none'));
 await pg.keyboard.press('Escape');
 // Reopen conversation
 await pg.getByRole('button',{name:/Reopen conversation/}).click().catch(e=>log('no reopen '+e));
 await pg.waitForTimeout(600);
 log('##### AFTER REOPEN CLICK\n'+await pg.locator('main').innerText());
 const dlg=await pg.locator('[role=dialog]').innerText().catch(()=>'');
 log('DIALOG:'+dlg);
 await pg.screenshot({path:'reopen.png'});
 await pg.keyboard.press('Escape');
 // second thread
 await pg.goto(B+'/portal/messages?demo=patient',{waitUntil:'networkidle'});
 await pg.getByText('My urine is orange or red').first().click();
 await pg.waitForTimeout(600);
 log('##### THREAD 2\n'+await pg.locator('main').innerText());
 // filters
 for(const f of ['Waiting on reply','Answered']){await pg.getByRole('tab',{name:f}).click().catch(()=>pg.getByText(f,{exact:true}).first().click());await pg.waitForTimeout(400);log('##### FILTER '+f+'\n'+(await pg.locator('main').innerText()).slice(0,600));}
 fs.writeFileSync('p2.txt',out.join('\n\n'));
 await br.close();
})();
