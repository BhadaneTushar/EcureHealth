// Read-only: open demo deep links and dump visible text. Never clicks Pay.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const BASE = 'https://erica-khaki.vercel.app';
const urls = (process.env.URLS || '').split(',').filter(Boolean);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  fs.mkdirSync(path.join(__dirname, 'out', 'deep'), { recursive: true });
  for (const u of urls) {
    await p.goto(BASE + u, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
    const name = u.replace(/[^\w]+/g, '_').slice(0, 70);
    fs.writeFileSync(path.join(__dirname, 'out', 'deep', name + '.txt'), p.url() + '\n\n' + await p.locator('body').innerText());
    await p.screenshot({ path: path.join(__dirname, 'out', 'deep', name + '.png'), fullPage: true });
    console.log(u, '->', p.url());
  }
  await b.close();
})();
