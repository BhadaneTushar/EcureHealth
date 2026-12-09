// Read-only crawl of the QA Provider Portal: visits internal links (no clicks on actions), records UI inventory.
const fs=require('fs'),path=require('path');const A=path.resolve(__dirname,'../../../automation');
const {chromium}=require(A+'/node_modules/playwright');
const BASE='https://provider.qa.ecurahealth.com';
const norm=u=>u.replace(/[0-9a-f]{8}-[0-9a-f-]{27,}/gi,':id').replace(/\/\d+(?=\/|$)/g,'/:id');
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({storageState:__dirname+'/.auth-state.json',viewport:{width:1440,height:900}});
 const p=await ctx.newPage();
 const queue=['/dashboard','/visit-queue','/messages','/patients','/configuration'];const seenPat=new Set(),out=[];
 let i=0;
 while(queue.length&&out.length<80){
  const r=queue.shift();const pat=norm(r);if(seenPat.has(pat))continue;seenPat.add(pat);
  await p.goto(BASE+r).catch(()=>{});
  await p.waitForLoadState('domcontentloaded');await p.locator('main, h1').first().waitFor({timeout:15000}).catch(()=>{});
  await p.waitForFunction(()=>!document.querySelector('[aria-busy="true"],.animate-pulse,.animate-spin'),null,{timeout:10000}).catch(()=>{});
  const inv=await p.evaluate(()=>{
   const vis=e=>{const s=e.getBoundingClientRect();return s.width>0&&s.height>0};
   const t=e=>(e.innerText||e.getAttribute('aria-label')||e.getAttribute('placeholder')||e.value||'').trim().replace(/\s+/g,' ').slice(0,80);
   const q=(s)=>[...document.querySelectorAll(s)].filter(vis);
   const main=document.querySelector('main')||document.body;
   return {url:location.pathname+location.search,
    headings:q('h1,h2,h3,h4').map(t),
    tabs:q('[role=tab]').map(e=>t(e)+(e.getAttribute('aria-selected')==='true'?' *':'')),
    buttons:[...new Set([...main.querySelectorAll('button,[role=button]')].filter(vis).map(t).filter(Boolean))],
    tableHeaders:q('th,[role=columnheader]').map(t),
    rows:q('tbody tr,[role=row]').length,
    fields:q('input,select,textarea,[role=combobox],[role=switch],[role=checkbox]').map(e=>{const id=e.id;const l=id&&document.querySelector(`label[for="${id}"]`);return `${e.tagName.toLowerCase()}${e.type?':'+e.type:''}${e.getAttribute('role')?'['+e.getAttribute('role')+']':''} "${(l&&t(l))||e.getAttribute('aria-label')||e.placeholder||e.name||''}"`}),
    links:[...document.querySelectorAll('a[href^="/"]')].map(a=>a.getAttribute('href')),
    text:main.innerText.replace(/\n{2,}/g,'\n').slice(0,2500)};
  });
  inv.route=r;inv.pattern=pat;i++;
  await p.screenshot({path:`${__dirname}/shots/${String(i).padStart(2,'0')}-${pat.replace(/[^a-z0-9]+/gi,'_').slice(0,60)}.png`,fullPage:true});
  out.push(inv);console.log(i,pat,'| h:',inv.headings.slice(0,3).join(' / '),'| tabs',inv.tabs.length,'| btn',inv.buttons.length,'| rows',inv.rows);
  for(const l of inv.links){const u=l.split('#')[0];if(!seenPat.has(norm(u))&&!queue.some(x=>norm(x)===norm(u))&&!/sign-?out|logout/.test(u))queue.push(u);}
 }
 fs.writeFileSync(__dirname+'/inventory.json',JSON.stringify(out,null,1));await b.close();
})().catch(e=>{console.error('ERR',e.message);process.exit(1)});
