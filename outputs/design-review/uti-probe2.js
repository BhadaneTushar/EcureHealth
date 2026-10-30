// UTI review probe 2: drive the live UTI intake with synthetic data, dumping each screen. Stops before payment.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = 'https://erica-khaki.vercel.app';
const OUT = path.join(__dirname, 'capture-uti');
fs.mkdirSync(OUT, { recursive: true });
let n = 0;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const dump = async (name) => {
    const txt = await page.locator('body').innerText();
    const file = `intake_${String(++n).padStart(2, '0')}_${name}`;
    fs.writeFileSync(path.join(OUT, file + '.txt'), page.url() + '\n\n' + txt);
    await page.screenshot({ path: path.join(OUT, file + '.png'), fullPage: true });
    console.log('dumped', file, page.url());
  };
  await page.goto(`${BASE}/visit/uti`, { waitUntil: 'networkidle' });
  const inputs = page.locator('input[type=text]');
  await page.getByLabel('Legal first name').fill('Maria');
  await page.getByLabel('Legal last name').fill('Delgado');
  await page.getByLabel('Email address').fill('maria.delgado@example.com');
  await page.getByLabel('Mobile number').fill('(203) 555-0164');
  await page.getByText('Choose a state…').click();
  await page.getByRole('option', { name: 'Connecticut' }).click();
  await page.getByText('Select…').first().click();
  await page.getByRole('option', { name: /^Yes/ }).click();
  await page.getByText('Select…').first().click();
  await page.getByRole('option', { name: 'Female' }).click();
  await dump('eligibility-filled');
  await page.getByRole('button', { name: 'Check eligibility' }).click();
  await page.waitForLoadState('networkidle');
  await dump('after-eligibility');
  const popupP = page.context().waitForEvent('page', { timeout: 5000 }).catch(() => null);
  await page.getByRole('button', { name: 'Open email' }).click();
  const popup = await popupP;
  if (popup) { console.log('popup', popup.url()); await popup.waitForLoadState('networkidle'); fs.writeFileSync(path.join(OUT, 'intake_email_popup.txt'), popup.url() + '\n\n' + await popup.locator('body').innerText()); }
  await page.waitForLoadState('networkidle');
  await dump('email');
  if (process.env.STEPS) await require(process.env.STEPS)(page, dump);
  await browser.close();
})().catch(async (e) => { console.error(e.message); process.exit(1); });
