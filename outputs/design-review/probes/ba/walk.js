// BA probe: eligibility -> demo inbox -> activation -> password -> walk portal intake, dumping each step.
// Read-only: stops before any Submit / Pay / Save card. Synthetic data only.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const BASE = 'https://erica-khaki.vercel.app';
const COND = process.env.COND || 'uti';
const OUT = path.join(__dirname, 'out', 'walk-' + COND + (process.env.TAG || ''));
fs.mkdirSync(OUT, { recursive: true });
let n = 0;
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await ctx.newPage();
  const dump = async (name) => {
    const txt = await page.locator('body').innerText().catch(() => '');
    const f = String(++n).padStart(2, '0') + '_' + name;
    fs.writeFileSync(path.join(OUT, f + '.txt'), page.url() + '\n\n' + txt);
    await page.screenshot({ path: path.join(OUT, f + '.png'), fullPage: true });
    console.log('dumped', f, page.url());
  };
  await page.goto(`${BASE}/visit/${COND}`, { waitUntil: 'networkidle' });
  await page.getByLabel('Legal first name').fill('Maria');
  await page.getByLabel('Legal last name').fill('Delgado');
  await page.getByLabel('Email address').fill('maria.delgado@example.com');
  await page.getByLabel('Mobile number').fill('(203) 555-0164');
  await page.getByText('Choose a state…').click();
  await page.getByRole('option', { name: process.env.STATE || 'Connecticut' }).click();
  await page.getByText('Select…').first().click();
  await page.getByRole('option', { name: new RegExp('^' + (process.env.AGE || 'Yes')) }).last().click();
  for (let k=0;k<3 && await page.getByText('Select…').count();k++) { await page.getByText('Select…').first().click(); await page.waitForTimeout(300); const yes = page.getByRole('option', { name: /^Yes/ }); if (await yes.count()) await yes.first().click(); else await page.getByRole('option', { name: process.env.SEX || 'Female', exact: true }).click(); }
  await page.getByRole('button', { name: 'Check eligibility' }).click();
  await page.waitForLoadState('networkidle'); await page.waitForTimeout(800);
  await dump('after-eligibility');
  if (process.env.STOPELIG) { await browser.close(); return; }
  await page.getByRole('button', { name: 'Open email' }).click();
  await page.waitForLoadState('networkidle');
  await page.waitForURL(/inbox/, { timeout: 15000 }).catch(() => {}); console.log(page.url());
  const code = new URL(page.url()).searchParams.get('code');
  await page.getByRole('link', { name: 'Open patient portal' }).or(page.getByRole('button', { name: 'Open patient portal' })).first().click();
  await page.waitForLoadState('networkidle');
  await page.locator('input').first().click(); await page.keyboard.type(code);
  await page.getByRole('button', { name: /Verify code/ }).click().catch(() => {});
  await page.waitForTimeout(1500);
  const pw = page.locator('input[type=password]');
  for (let i = 0; i < await pw.count(); i++) await pw.nth(i).fill('Synthetic-Demo-2026!');
  await dump('password');
  await page.getByRole('button').filter({ hasText: /password|continue|save|create/i }).first().click();
  await page.waitForLoadState('networkidle'); await page.waitForTimeout(1500);
  for (let i = 0; i < 30; i++) {
    const body = await page.locator('main').first().innerText().catch(() => '');
    await dump('step');
    if (/Submit visit|Card number|Pay $|Place order/i.test(body)) { console.log('stop at pay/submit', i); break; }
    if (/Submit questionnaire/.test(body)) { if (!process.env.PASTPAY) break; await page.getByText('Agree to all').first().click(); await dump('agreed'); await page.getByRole('button', { name: 'Submit questionnaire' }).click(); await page.waitForTimeout(1500); continue; }
    if (process.env.EXTRA) await require(process.env.EXTRA)(page, dump, body);
    // pick safe answers
    const pick = async (re) => { const l = page.locator('main').first().getByText(re).first(); if (await l.count()) { await l.click().catch(() => {}); return true; } return false; };
    if (/I'd like to choose my medication/.test(body)) { await pick(/I'd like to choose my medication/); await page.waitForTimeout(500); await dump('choose'); const cb = page.getByRole('combobox').first(); if (await cb.count()) { await cb.click().catch(()=>{}); await page.waitForTimeout(400); await dump('medlist'); const opt = page.getByRole('option').first(); await opt.click().catch(()=>{}); await page.waitForTimeout(400); await dump('medpicked'); } }
    if (process.env.RED && /Are you experiencing any of the following/.test(body)) { await pick(/^Fever/); await pick(/^Chills/); } else await pick(/^None of (the )?(above|these)/i) || await pick(/^No known (drug )?allergies/i) || await pick(/^No$/);
    await pick(/^No current medications/i);
    await pick(/^Burning or pain when urinating$/);
    await pick(/^1 to 3 days ago$/);
    const next = page.getByRole('button', { name: /^(Continue|Next|Save and continue)/i }).first();
    if (!(await next.count()) || !(await next.isEnabled())) { console.log('no enabled next at', i); await dump('blocked'); break; }
    const before = await page.locator('main').first().innerText();
    await next.click();
    await page.waitForFunction((b) => document.querySelector('main') && document.querySelector('main').innerText !== b, before, { timeout: 8000 }).catch(() => console.log('no change'));
    await page.waitForTimeout(500);
  }
  await browser.close();
})().catch(e => { console.error(e.message); process.exit(1); });
