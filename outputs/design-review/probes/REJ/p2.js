// READ-ONLY: opens dialogs, never clicks Confirm/Send/Refer/Approve/Override.
const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app', O=__dirname+'/out/';
const CASES=['EH-Q-1001','EH-Q-1021','EH-Q-1002','EH-Q-1009','EH-Q-1027','EH-Q-1030','EH-Q-1004','EH-Q-1007','EH-Q-1028','EH-Q-1031'];
const dlg=async p=>p.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog],[role=alertdialog]')].pop(); if(!d) return null; return {text:d.innerText, checks:[...d.querySelectorAll('[role=checkbox],input[type=checkbox]')].map(e=>(e.closest('label')?.innerText||e.id)+'='+(e.getAttribute('aria-checked')??e.checked)), areas:[...d.querySelectorAll('textarea')].map(t=>t.id+' ph='+t.placeholder+' val='+t.value)}});
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}}); let out='';
 for(const id of CASES){ await p.goto(B+'/physician/cases/'+id,{waitUntil:'networkidle'}); await p.waitForTimeout(500);
  const main=await p.locator('main').innerText(); out+=`\n\n######## ${id}\n--- PAGE (decision panel area) ---\n`+main.slice(0,2500);
  const ack=p.getByText(/I have reviewed this patient/).first(); if(await ack.count()){ await ack.click(); } else { out+='\n[no ack checkbox]'; continue; }
  await p.getByRole('button',{name:'Reject Visit'}).click(); await p.waitForTimeout(500);
  out+='\n--- REJECT DIALOG ---\n'+JSON.stringify(await dlg(p),null,1); await p.screenshot({path:O+id+'_reject.png'}); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  if(['EH-Q-1001','EH-Q-1027'].includes(id)){
   await p.getByRole('button',{name:'More actions'}).click(); await p.getByRole('menuitem',{name:/Refer/}).click(); await p.waitForTimeout(400);
   out+='\n--- REFER DIALOG ---\n'+JSON.stringify(await dlg(p),null,1); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
   await p.getByRole('button',{name:'More actions'}).click(); await p.getByRole('menuitem',{name:/Clarification/}).click(); await p.waitForTimeout(400);
   out+='\n--- CLARIFY DIALOG ---\n'+JSON.stringify(await dlg(p),null,1); await p.keyboard.press('Escape'); await p.waitForTimeout(300);
   const ed=p.getByRole('button',{name:'Edit Rx'}); if(await ed.isEnabled()){ await ed.click(); await p.waitForTimeout(400); out+='\n--- EDIT RX DIALOG ---\n'+JSON.stringify(await dlg(p),null,1); await p.keyboard.press('Escape'); await p.waitForTimeout(300);}
  }
  if(id==='EH-Q-1027'||id==='EH-Q-1002'){ const ap=p.getByRole('button',{name:/^Approve/}); if(await ap.isEnabled()){ await ap.click(); await p.waitForTimeout(400); out+='\n--- APPROVE DIALOG ---\n'+JSON.stringify(await dlg(p),null,1); await p.screenshot({path:O+id+'_approve.png'}); await p.keyboard.press('Escape'); } }
 }
 for(const id of ['EH-Q-1012','EH-Q-1011']){ await p.goto(B+'/physician/cases/'+id,{waitUntil:'networkidle'}); await p.waitForTimeout(500); out+=`\n\n######## ${id} (decided)\n`+(await p.locator('main').innerText()).slice(0,3000); await p.screenshot({path:O+id+'.png',fullPage:true}); }
 fs.writeFileSync(O+'physician-dialogs.txt',out); console.log('ok'); await b.close();})();
