const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const OUT = __dirname + '/out'; fs.mkdirSync(OUT, { recursive: true });
const B = 'https://erica-khaki.vercel.app';
const routes = ['/portal','/portal/visits','/portal/messages','/portal/messages?new=1','/portal/prescriptions','/portal/payments','/portal/account','/portal/visits?visit=EH-20261029-0951','/portal/visits?visit=EH-20260618-0733'];
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1440, height: 1000 } });
  for (const r of routes) {
    const u = B + r + (r.includes('?') ? '&' : '?') + 'demo=patient';
    await pg.goto(u, { waitUntil: 'networkidle' }).catch(()=>{});
    await pg.waitForTimeout(1500);
    const name = r.replace(/[^a-z0-9]+/gi, '_');
    const t = await pg.evaluate(() => document.body.innerText);
    fs.writeFileSync(path.join(OUT, 'portal' + name + '.txt'), pg.url() + '\n\n' + t);
    await pg.screenshot({ path: path.join(OUT, 'portal' + name + '.png'), fullPage: true });
  }
  await br.close();
})();
