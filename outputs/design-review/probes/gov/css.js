const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 for (const u of ['/','/sign-in']) { await p.goto('https://erica-khaki.vercel.app'+u,{waitUntil:'networkidle'});
 const r=await p.evaluate(()=>{const g=e=>e?getComputedStyle(e).fontFamily:null; const h=document.querySelector('h1'); return {h1:g(h), h1color:h?getComputedStyle(h).color:null, body:g(document.body), fonts:[...document.fonts].map(f=>f.family).filter((v,i,a)=>a.indexOf(v)===i)}});
 console.log(u, JSON.stringify(r)); }
 await b.close(); })();
