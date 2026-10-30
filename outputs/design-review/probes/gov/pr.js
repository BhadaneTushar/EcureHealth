const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1000,height:1200}});
 await p.goto('https://erica-khaki.vercel.app/portal/visits?visit=EH-20260618-0733&demo=patient',{waitUntil:'networkidle'});
 await p.emulateMedia({media:'print'}); await p.screenshot({path:__dirname+'/out/ref_print.png',fullPage:false}); await b.close(); })();
