// usage: node drv.js <name> <startPath> [actions...]  action: click:Text | fill:Label=Value | wait | dump:name | goto:path
const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app'; const out=__dirname+'/out/';
const FORBID=/^(submit|pay|send|confirm rejection|override|approve|save|sign and send|release)/i;
(async()=>{ const [name,start,...acts]=process.argv.slice(2);
 const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:1000}});
 const dump=async(n)=>{ const c=await p.$$eval('button,a,input,textarea,select,[role=radio],[role=checkbox]',els=>els.filter(e=>e.offsetParent!==null).map(e=>e.tagName+':'+(e.innerText||e.placeholder||e.value||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,70)+(e.maxLength>0?' max='+e.maxLength:'')+(e.disabled?' [disabled]':'')).join('\n'));
   fs.writeFileSync(out+n+'.txt',`URL: ${p.url()}\n\n`+await p.evaluate(()=>{const m=document.querySelector('[role=dialog]')||document.querySelector('main')||document.body; return m.innerText})+'\n--- CONTROLS ---\n'+c); await p.screenshot({path:out+n+'.png',fullPage:true}); console.log('dumped',n,p.url()); };
 await p.goto(B+start,{waitUntil:'networkidle'}); let i=0;
 for (const a of acts){ const [k,...r]=a.split(':'); const v=r.join(':');
  try{
  if(k==='click'){ if(FORBID.test(v)) {console.log('FORBIDDEN',v); continue;} const loc=p.getByRole('button',{name:v,exact:false}).or(p.getByRole('link',{name:v})).or(p.getByText(v,{exact:true})).first(); await loc.click({timeout:5000}); await p.waitForTimeout(700);}
  else if(k==='fill'){ const [l,val]=v.split('='); await p.getByLabel(l).first().fill(val,{timeout:5000}); }
  else if(k==='goto'){ await p.goto(B+v,{waitUntil:'networkidle'}); }
  else if(k==='dump'){ await dump(name+'_'+(v||++i)); }
  else if(k==='wait'){ await p.waitForTimeout(+v||1000); }
  }catch(e){ console.log('ERR',a,e.message.split('\n')[0]); }
 }
 await dump(name+'_end'); await b.close(); })();
