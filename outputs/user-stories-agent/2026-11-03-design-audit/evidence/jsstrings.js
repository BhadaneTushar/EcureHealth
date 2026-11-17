const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(); const js = [];
  ctx.on('response', async r => { if (/\.js(\?|$)/.test(r.url())) { try { js.push(await r.text()); } catch {} } });
  const p = await ctx.newPage();
  for (const u of ['/portal/visit?step=identity&demo=patient', '/portal?demo=patient', '/sign-in?new-visit=1', '/physician/cases/EH-Q-1001', '/portal/messages?new=1&demo=patient']) await p.goto('https://erica-khaki.vercel.app' + u, { waitUntil: 'networkidle' });
  const all = js.join('\n'); const f = (re) => [...new Set([...all.matchAll(re)].map(m => m[1]))].sort();
  console.log('STEP=', f(/step=([a-z\-]+)/g).join(' '));
  console.log('STEP IDS', f(/\bid:\s*"([a-z\-]{3,30})"/g).filter(x => /ident|pharm|pay|review|treat|allerg|med|health|note|photo|consent|confirm|elig/.test(x)).join(' '));
  console.log('DEMO=', f(/demo=([a-z\-]+)/g).join(' '));
  console.log('THREAD=', f(/thread=([a-z0-9\-]+)/g).join(' '));
  console.log('VISIT=', f(/visit=([A-Z0-9\-]+)/g).join(' '));
  console.log('QUERY KEYS', f(/[?&]([a-z\-]{2,20})=/g).join(' '));
  fs.writeFileSync(process.argv[2] + '/all-js.txt', all);
  await b.close();
})();
