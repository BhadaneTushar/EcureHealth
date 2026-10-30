// BA probe: physician case actions. Opens dialogs only; never confirms approve/reject/override/send.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const BASE = 'https://erica-khaki.vercel.app';
const ID = process.env.ID || 'EH-Q-1002';
const OUT = path.join(__dirname, 'out', 'case-' + ID); fs.mkdirSync(OUT, { recursive: true });
let n = 0;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const dump = async (name) => { const f = String(++n).padStart(2, '0') + '_' + name; fs.writeFileSync(path.join(OUT, f + '.txt'), page.url() + '\n\n' + await page.locator('body').innerText()); await page.screenshot({ path: path.join(OUT, f + '.png'), fullPage: true }); };
  const state = async () => { for (const nm of ['Reject Visit', 'Edit Rx', 'Approve & Prescribe']) { const b = page.getByRole('button', { name: nm }).first(); console.log(nm, (await b.count()) ? ('enabled=' + await b.isEnabled()) : 'absent'); } };
  await page.goto(`${BASE}/physician/cases/${ID}`, { waitUntil: 'networkidle' });
  await state();
  console.log('ALL BUTTONS:', (await page.getByRole('button').allInnerTexts()).filter(s => s && s.length < 50).join(' | '));
  const ack = page.getByRole('checkbox').first();
  console.log('checkbox count', await page.getByRole('checkbox').count());
  if (await ack.count()) { await ack.click().catch(e => console.log('ack err', e.message)); await page.waitForTimeout(400); console.log('after ack:'); await state(); }
  await dump('acked');
  const tryOpen = async (nm, tag) => { const b = page.getByRole('button', { name: nm }).first(); if (await b.count() && await b.isEnabled()) { await b.click(); await page.waitForTimeout(700); await dump(tag); console.log(tag, 'dialog buttons:', (await page.getByRole('dialog').getByRole('button').allInnerTexts().catch(() => [])).join(' | ')); await page.keyboard.press('Escape'); await page.waitForTimeout(400); } };
  await tryOpen('Approve & Prescribe', 'approve');
  await tryOpen('Reject Visit', 'reject');
  await tryOpen('Edit Rx', 'editrx');
  // look for more-actions menu
  const more = page.getByRole('button', { name: /more|actions|⋯|…/i }).first();
  if (await more.count()) { await more.click(); await page.waitForTimeout(400); await dump('more'); console.log('menu:', (await page.getByRole('menuitem').allInnerTexts()).join(' | ')); }
  await browser.close();
})().catch(e => { console.error(e.message); process.exit(1); });
