const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app', O=__dirname+'/out/';
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.goto(B+'/physician',{waitUntil:'networkidle'});
 const ids=[...new Set((await p.locator('main').innerText()).match(/EH-[QR0-9]-?[0-9-]+/g)||[])];
 const hrefs=await p.$$eval('a[href*="/physician/cases/"]',a=>[...new Set(a.map(x=>x.getAttribute('href')))]);
 fs.writeFileSync(O+'queue.txt',(await p.locator('main').innerText())+'\n'+hrefs.join('\n'));
 console.log('cases',hrefs.length, hrefs.join(' '));
 await b.close();})();
