const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'https://erica-khaki.vercel.app';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const js = new Set(); const routes = new Set(); const hrefs = new Set();
  ctx.on('response', async r => { if (/\.js(\?|$)/.test(r.url()) && r.url().startsWith(BASE)) { try { js.add(await r.text()); } catch {} } });
  const p = await ctx.newPage();
  const seeds = ['/', '/?demo=patient', '/?demo=physician', '/physician', '/physician/dashboard', '/physician/messages', '/physician/patients', '/admin', '/portal', '/visit', '/login', '/signin'];
  const queue = [...seeds]; const seen = new Set();
  while (queue.length && seen.size < 150) {
    const u = queue.shift(); if (seen.has(u)) continue; seen.add(u);
    try { await p.goto(BASE + u, { waitUntil: 'networkidle', timeout: 30000 }); } catch (e) { console.log('ERR', u); continue; }
    const final = new URL(p.url()); routes.add(u + ' -> ' + final.pathname + final.search + final.hash);
    const links = await p.$$eval('a[href]', as => as.map(a => a.getAttribute('href')));
    for (const h of links) { if (!h || /^(https?:|mailto:|tel:)/.test(h) && !h.startsWith('https://erica-khaki')) { hrefs.add('EXT ' + h); continue; }
      const path = h.replace('https://erica-khaki.vercel.app', ''); hrefs.add(path);
      const clean = path.split('#')[0]; if (clean.startsWith('/') && !seen.has(clean)) queue.push(clean); }
  }
  const strs = new Set();
  for (const t of js) for (const m of t.matchAll(/["'`](\/(?:visit|portal|physician|admin|patient|account|conditions?|care|refill|note|work|legal|privacy|terms|hipaa|contact|about|how|faq|login|signin|signup|activate|onboarding|messages|eligib|start|treat|credentials|pricing|blog|help|support|referral|coming)[a-zA-Z0-9\-_/\[\]\.]*)["'`?#]/g)) strs.add(m[1]);
  fs.writeFileSync(process.argv[2] + '/routes.json', JSON.stringify({ visited: [...routes], hrefs: [...hrefs], jsRoutes: [...strs] }, null, 1));
  console.log('VISITED', routes.size); console.log([...routes].join('\n')); console.log('\nJS ROUTES', [...strs].sort().join('  ')); console.log('\nHREFS', [...hrefs].sort().join('  '));
  await b.close();
})();
