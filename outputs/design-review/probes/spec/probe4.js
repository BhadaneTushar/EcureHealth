// Read-only probe 4
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const OUT = path.join(__dirname, 'out'); const BASE = 'https://erica-khaki.vercel.app';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(BASE + '/physician/cases/EH-20261029-0951', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  await p.getByRole('tab', { name: /Intake Form/ }).first().click(); await p.waitForTimeout(600);
  let t = await p.evaluate(() => document.body.innerText); fs.writeFileSync(path.join(OUT, 'p4_case0951_intake.txt'), t);
  await p.goto(BASE + '/portal/account?demo=patient', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  await p.getByRole('tab', { name: /Notifications/ }).first().click().catch(()=>p.getByText(/^Notifications$/).first().click()); await p.waitForTimeout(600);
  t = await p.evaluate(() => [...document.querySelectorAll('[role=switch],input[type=checkbox],[role=checkbox]')].map(x => (x.getAttribute('aria-label')||x.id) + '=' + (x.getAttribute('aria-checked') ?? x.checked)).join('\n'));
  fs.writeFileSync(path.join(OUT, 'p4_notif_switches.txt'), t);
  await p.goto(BASE + '/portal/payments?demo=patient', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  await p.getByRole('button', { name: /View receipt for Urinary/ }).first().click(); await p.waitForTimeout(800);
  t = await p.evaluate(() => [...document.querySelectorAll('[role=dialog]')].map(d => d.innerText).join('\n---\n')); fs.writeFileSync(path.join(OUT, 'p4_receipt.txt'), t);
  await p.screenshot({ path: path.join(OUT, 'p4_receipt.png') });
  await b.close();
})();
