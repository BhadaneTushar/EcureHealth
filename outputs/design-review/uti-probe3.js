// UTI review probe 3: seeded approved UTI visit AVS in the patient portal (demo=patient mode, read-only).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, 'capture-uti');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto('https://erica-khaki.vercel.app/portal/visits?visit=EH-20250903-0412&demo=patient', { waitUntil: 'networkidle' });
  fs.writeFileSync(path.join(OUT, 'portal_avs_EH-20250903-0412.txt'), page.url() + '\n\n' + await page.locator('body').innerText());
  await page.screenshot({ path: path.join(OUT, 'portal_avs_EH-20250903-0412.png'), fullPage: true });
  const popupP = page.context().waitForEvent('page', { timeout: 8000 }).catch(() => null);
  await page.getByText('After-visit summary', { exact: true }).last().click();
  const popup = (await popupP) || page;
  await popup.waitForLoadState('networkidle');
  fs.writeFileSync(path.join(OUT, 'portal_avs_doc_EH-20250903-0412.txt'), popup.url() + '\n\n' + await popup.locator('body').innerText());
  await popup.screenshot({ path: path.join(OUT, 'portal_avs_doc_EH-20250903-0412.png'), fullPage: true });
  await browser.close();
})().catch((e) => { console.error(e.message); process.exit(1); });
