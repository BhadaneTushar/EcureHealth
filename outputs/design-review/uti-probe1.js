// UTI review probe 1: physician case EH-Q-1001 tabs (Intake, Chart note, History) + queue for EH-Q-1012.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = 'https://erica-khaki.vercel.app';
const OUT = path.join(__dirname, 'capture-uti');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const dump = async (name) => {
    const txt = await page.locator('body').innerText();
    const vals = await page.$$eval('textarea', (els) => els.map((e) => e.value));
    fs.writeFileSync(path.join(OUT, name + '.txt'), page.url() + '\n\n' + txt + '\n\n--- TEXTAREA VALUES ---\n' + vals.join('\n---\n'));
    await page.screenshot({ path: path.join(OUT, name + '.png'), fullPage: true });
  };
  for (const id of (process.env.IDS || 'EH-Q-1001,EH-Q-1012,EH-Q-1021').split(',')) {
    await page.goto(`${BASE}/physician/cases/${id}`, { waitUntil: 'networkidle' });
    await dump(`case_${id}_brief`);
    for (const tab of ['Intake', 'Chart note', 'History']) {
      const t = page.getByRole('tab', { name: new RegExp('^' + tab) });
      if (await t.count()) {
        await t.first().click();
        await page.waitForTimeout(400);
        await dump(`case_${id}_${tab.replace(' ', '-').toLowerCase()}`);
      }
    }
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
