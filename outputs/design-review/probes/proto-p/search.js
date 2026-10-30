const { chromium } = require('playwright');
const fs = require('fs');
const B = 'https://erica-khaki.vercel.app';
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1440, height: 1000 } });
  await pg.goto(B + '/conditions', { waitUntil: 'networkidle' });
  const box = pg.getByRole('textbox', { name: /Search conditions/ });
  for (const q of ['note', 'Macrobid', 'Tretinoin', 'burning', 'zzzz', 'tick']) {
    await box.fill(q); await pg.waitForTimeout(700);
    const t = await pg.evaluate(() => document.querySelector('main')?.innerText || document.body.innerText);
    console.log('### ' + q + '\n' + t.slice(0, 700).replace(/\n+/g, ' | '));
  }
  await br.close();
})();
