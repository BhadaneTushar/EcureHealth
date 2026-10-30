// BA review probe: dump visible text of portal/physician/admin pages (read-only, demo mode).
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const BASE = 'https://erica-khaki.vercel.app';
const OUT = path.join(__dirname, 'out');
const urls = (process.env.URLS || '').split(',').filter(Boolean);
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  for (const u of urls) {
    await page.goto(BASE + u, { waitUntil: 'networkidle' }).catch(e => console.log('err', u, e.message));
    await page.waitForTimeout(800);
    const name = u.replace(/[^a-z0-9]+/gi, '_').slice(0, 80);
    const txt = await page.locator('body').innerText().catch(() => '');
    fs.writeFileSync(path.join(OUT, name + '.txt'), page.url() + '\n\n' + txt);
    await page.screenshot({ path: path.join(OUT, name + '.png'), fullPage: true });
    console.log(name, page.url(), txt.length);
  }
  await browser.close();
})();
