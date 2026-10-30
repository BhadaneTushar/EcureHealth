// READ-ONLY portal + admin probe. Never Save/Submit/Pay/Send.
const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app', O=__dirname+'/out/';
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}}); let out='';
 const grab=async(tag,url)=>{ if(url) await p.goto(B+url,{waitUntil:'networkidle'}); await p.waitForTimeout(600); out+=`\n\n######## ${tag} ${p.url()}\n`+(await p.locator('body').innerText()); await p.screenshot({path:O+tag+'.png',fullPage:true}); };
 await grab('portal-0733','/portal/visits?visit=EH-20260618-0733&demo=patient');
 await grab('portal-visits','/portal/visits?demo=patient');
 await grab('portal-rx','/portal/prescriptions?demo=patient');
 await grab('portal-account','/portal/account?demo=patient');
 await grab('portal-msg-new','/portal/messages?new=1&demo=patient');
 // admin content libraries
 await grab('admin-lib','/admin#libraries');
 const combos=await p.locator('main [role=combobox], main button[aria-haspopup]').all(); out+='\n--combos '+combos.length;
 for(const [i,c] of combos.entries()){ try{ await c.click({timeout:3000}); await p.waitForTimeout(400); const opts=await p.locator('[role=option],[role=menuitem],[role=menuitemradio]').allInnerTexts(); out+=`\n--combo ${i} (${(await c.innerText()).trim()}): `+opts.join(' | '); await p.keyboard.press('Escape'); }catch(e){ out+=`\n--combo ${i} err`; } }
 for(const pg of [2,3]){ const btn=p.getByRole('button',{name:String(pg),exact:true}).last(); if(await btn.count()){ await btn.click(); await p.waitForTimeout(500); out+=`\n\n######## admin-lib page ${pg}\n`+(await p.locator('main').innerText()); } }
 fs.writeFileSync(O+'portal-admin.txt',out); console.log('ok'); await b.close();})();
