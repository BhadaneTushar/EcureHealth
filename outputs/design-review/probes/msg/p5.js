const { chromium } = require('playwright');
const B='https://erica-khaki.vercel.app';
const fs=require('fs');const out=[];const log=(s)=>out.push(s);
(async()=>{
 const br=await chromium.launch(); const pg=await br.newPage({viewport:{width:1500,height:1200}});
 await pg.goto(B+'/physician/messages',{waitUntil:'networkidle'}); await pg.waitForTimeout(800);
 log('##### DEFAULT\n'+await pg.locator('main').innerText());
 for(const f of ['All','Needs reply','Intake-routed','Templates']){
   await pg.getByRole('tab',{name:f,exact:true}).first().click().catch(async()=>{await pg.getByText(f,{exact:true}).first().click()});
   await pg.waitForTimeout(600);
   log('##### TAB '+f+'\n'+(await pg.locator('main').innerText()));
   const sh=pg.locator('[data-slot=sheet-content],[role=dialog]'); if(await sh.count()){log('SHEET: '+await sh.last().innerText()); await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);}
   await pg.screenshot({path:'phys-'+f.replace(/\W/g,'')+'.png'});
 }
 // back to Needs reply & open template picker
 await pg.getByText('Needs reply',{exact:true}).first().click(); await pg.waitForTimeout(500);
 const btn=pg.getByRole('button',{name:/Reply from template/}).first();
 if(await btn.count()){await btn.click(); await pg.waitForTimeout(600); log('##### TEMPLATE PICKER\n'+await pg.locator('[role=listbox],[role=menu],[role=dialog]').last().innerText().catch(()=>'?'));}
 else { const cb=pg.getByRole('combobox').first(); if(await cb.count()){await cb.click();await pg.waitForTimeout(500);log('##### COMBO\n'+await pg.locator('[role=listbox]').last().innerText().catch(()=>'?'));} }
 await pg.screenshot({path:'phys-picker.png'});
 fs.writeFileSync('p5.txt',out.join('\n\n'));
 await br.close();
})();
