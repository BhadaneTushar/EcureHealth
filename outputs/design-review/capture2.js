const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const BASE = 'https://erica-khaki.vercel.app';
const out = path.join(__dirname, 'capture-conditions'); fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(BASE + '/conditions', { waitUntil: 'networkidle' });
  const hrefs = [...new Set(await p.$$eval('a', as => as.map(a => a.getAttribute('href')).filter(h => h && /^\/(conditions\/|coming-soon)/.test(h))))];
  const idx = [];
  for (const r of hrefs) {
    const name = r.slice(1).replace(/[\/?=&]/g, '_');
    await p.goto(BASE + r, { waitUntil: 'networkidle' });
    // expand every collapsed button/accordion that is not navigation
    for (const btn of await p.$$('button[aria-expanded="false"], details:not([open]) > summary')) { try { await btn.click({ timeout: 2000 }); } catch {} }
    await p.waitForTimeout(300);
    const text = await p.evaluate(() => document.body.innerText);
    const start = await p.$$eval('a', as => as.filter(a => /start/i.test(a.innerText)).map(a => a.getAttribute('href')));
    let startStatus = '';
    for (const s of start) { const res = await p.request.get(BASE + s); startStatus += `${s}=${res.status()} `; }
    fs.writeFileSync(path.join(out, name + '.txt'), `URL: ${BASE + r}\nSTART: ${startStatus}\n\n${text}\n`);
    idx.push(`${r}\t${startStatus}`);
  }
  fs.writeFileSync(path.join(out, '_index.tsv'), idx.join('\n')); await b.close();
})();
