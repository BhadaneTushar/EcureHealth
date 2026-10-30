const { chromium } = require('playwright');
const B='https://erica-khaki.vercel.app';
const fs=require('fs');const out=[];const log=(s)=>out.push(s);
const flows=[
 ['Urinary tract infection (UTI)','I am experiencing a side effect','Trouble breathing, swelling of my face or lips, or yellow skin or eyes'],
 ['Urinary tract infection (UTI)','My symptoms are not improving','I now have a fever, back pain or chills'],
 ['Seasonal Allergies','Something else',"I'm having thoughts of harming myself"],
 ['Urinary tract infection (UTI)','I am experiencing a side effect','My urine is orange or red'],
 ['Seasonal Allergies','I am experiencing a side effect','A rash'],
 ['Eczema / Atopic Dermatitis','My symptoms are not improving',"My flare isn't improving"],
];
(async()=>{
 const br=await chromium.launch(); const pg=await br.newPage({viewport:{width:1400,height:1200}});
 let n=0;
 for(const [v,t,r] of flows){
  n++;
  await pg.goto(B+'/portal/messages?demo=patient&new=1',{waitUntil:'networkidle'});
  const d=pg.locator('[role=dialog]').last();
  await d.getByText(v,{exact:true}).click(); await d.getByRole('button',{name:'Continue'}).click(); await pg.waitForTimeout(300);
  await d.getByText(t,{exact:true}).first().click(); await d.getByRole('button',{name:'Continue'}).click(); await pg.waitForTimeout(300);
  await d.getByText(r,{exact:true}).first().click(); await d.getByRole('button',{name:'Continue'}).click(); await pg.waitForTimeout(700);
  let txt=await pg.locator('[role=dialog]').last().innerText();
  log(`##### FLOW ${n}: ${v} > ${t} > ${r}\n`+txt);
  await pg.screenshot({path:`flow${n}.png`});
  // if at detail step, type and continue to review
  const ta=pg.locator('[role=dialog] textarea');
  if(await ta.count()){
    await ta.fill('Started two days ago, mild.');
    log('COUNTER: '+await pg.locator('#message-detail-count').innerText());
    await pg.locator('[role=dialog]').last().getByRole('button',{name:'Continue'}).click(); await pg.waitForTimeout(500);
    log('REVIEW:\n'+await pg.locator('[role=dialog]').last().innerText());
    await pg.screenshot({path:`flow${n}-review.png`});
  }
 }
 fs.writeFileSync('p4.txt',out.join('\n\n'));
 await br.close();
})();
