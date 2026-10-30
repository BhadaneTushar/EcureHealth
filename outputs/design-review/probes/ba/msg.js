// BA probe: patient new-message flow (demo patient). Never clicks Send.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const BASE = 'https://erica-khaki.vercel.app';
const OUT = path.join(__dirname, 'out', 'msg'); fs.mkdirSync(OUT, { recursive: true });
let n = 0;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const dump = async (name) => { const f = String(++n).padStart(2, '0') + '_' + name; fs.writeFileSync(path.join(OUT, f + '.txt'), page.url() + '\n\n' + await page.locator('body').innerText()); await page.screenshot({ path: path.join(OUT, f + '.png'), fullPage: true }); };
  await page.goto(`${BASE}/portal/messages?demo=patient`, { waitUntil: 'networkidle' });
  await page.getByText('How messages work').first().click().catch(() => {}); await page.waitForTimeout(500); await dump('how'); await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'New message' }).first().click().catch(e => console.log(e.message)); await page.waitForTimeout(800); await dump('new');
  console.log('BUTTONS', (await page.getByRole('button').allInnerTexts()).filter(s => s && s.length < 80).join(' | '));
  await browser.close();
})();
