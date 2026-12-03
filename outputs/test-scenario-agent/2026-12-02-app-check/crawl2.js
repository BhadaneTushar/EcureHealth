// Read-only deep pass: waits for data, records inventory, opens create/edit dialogs and closes them WITHOUT saving.
const fs=require('fs'),path=require('path');const A=path.resolve(__dirname,'../../../automation');
const {chromium}=require(A+'/node_modules/playwright');const BASE='https://provider.qa.ecurahealth.com';
const routes=['/patients','/configuration/conditions','/configuration/questionnaires','/configuration/eligibility','/configuration/review-hours','/configuration/content-libraries','/configuration/message-routing','/configuration/rejection-library','/configuration/pharmacy-notes','/configuration/faq','/configuration/medication-library','/configuration/practice','/configuration/team','/configuration/audit-log'];
const INV=()=>{const vis=e=>{const s=e.getBoundingClientRect();return s.width>0&&s.height>0};
 const t=e=>(e.innerText||e.getAttribute('aria-label')||e.getAttribute('placeholder')||'').trim().replace(/\s+/g,' ').slice(0,80);
 const root=document.querySelector('[role=dialog]')||document.querySelector('main')||document.body;const q=s=>[...root.querySelectorAll(s)].filter(vis);
 return{dialog:!!document.querySelector('[role=dialog]'),headings:q('h1,h2,h3,h4,legend').map(t),tabs:q('[role=tab]').map(t),
  buttons:[...new Set(q('button,[role=button]').map(t).filter(Boolean))],th:q('th,[role=columnheader]').map(t),rows:q('tbody tr').length,
  fields:q('input,select,textarea,[role=combobox],[role=switch],[role=checkbox],[role=radio]').map(e=>{const l=e.id&&document.querySelector(`label[for="${e.id}"]`);return `${e.getAttribute('role')||e.type||e.tagName.toLowerCase()} "${(l&&t(l))||e.getAttribute('aria-label')||e.placeholder||e.name||''}"`}),
  text:root.innerText.replace(/[\u200b]/g,'').replace(/\n{2,}/g,'\n').slice(0,3500)}};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({storageState:__dirname+'/.auth-state.json',viewport:{width:1440,height:900}});const p=await ctx.newPage();
 p.on('request',r=>{if(!['GET','HEAD','OPTIONS'].includes(r.method())&&/api\./.test(r.url())){console.log('!! BLOCKED write',r.method(),r.url());}});
 await p.route(/api\.qa\.ecurahealth\.com/,r=>['GET','HEAD','OPTIONS'].includes(r.request().method())?r.continue():r.abort());
 const out={};
 for(const r of routes){await p.goto(BASE+r);await p.waitForTimeout(9000);
  const page=await p.evaluate(INV);page.dialogs=[];const slug=r.replace(/\W+/g,'_');
  await p.screenshot({path:`${__dirname}/shots/d${slug}.png`,fullPage:true});
  // open primary create button + first row action menu / first row
  const cands=[p.getByRole('button',{name:/^(add|new|create|invite)\b/i}).first(),p.locator('tbody tr').first().getByRole('button').last(),p.locator('tbody tr').first()];
  for(const [k,c] of cands.entries()){
   if(!(await c.isVisible().catch(()=>false)))continue;
   await c.click({timeout:3000}).catch(()=>{});await p.waitForTimeout(2500);
   const menu=p.getByRole('menuitem');const mi=await menu.allInnerTexts().catch(()=>[]);
   if(mi.length){page.dialogs.push({via:k,menu:mi});const ed=menu.filter({hasText:/edit|view/i}).first();
     if(await ed.isVisible().catch(()=>false)){await ed.click();await p.waitForTimeout(2500);}else{await p.keyboard.press('Escape');continue;}}
   const inv=await p.evaluate(INV);inv.via=k;inv.url=new URL(p.url()).pathname;page.dialogs.push(inv);
   await p.screenshot({path:`${__dirname}/shots/d${slug}_${k}.png`,fullPage:true});
   await p.keyboard.press('Escape');await p.waitForTimeout(500);
   if(new URL(p.url()).pathname!==r){await p.goto(BASE+r);await p.waitForTimeout(7000);}
  }
  out[r]=page;console.log(r,'| btn',page.buttons.length,'| th',page.th.length,'| rows',page.rows,'| dialogs',page.dialogs.map(d=>d.menu?'menu['+d.menu.join('/')+']':(d.dialog?'dialog':'page:'+d.url)).join(', '));}
 fs.writeFileSync(__dirname+'/inventory2.json',JSON.stringify(out,null,1));await b.close();})().catch(e=>{console.error('ERR',e.message);process.exit(1)});
