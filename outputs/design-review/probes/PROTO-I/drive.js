// PROTO-I probe: drive a live /visit/<id> intake with synthetic data, dumping each screen.
// Read-only: clicks "Submit questionnaire" (client-side triage, no charge) but never clicks Pay.
// Usage: COND=uti PLAN=./plans/uti-green.js TAG=uti-green node drive.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = 'https://erica-khaki.vercel.app';
const COND = process.env.COND || 'uti';
const TAG = process.env.TAG || COND;
const OUT = path.join(__dirname, 'out', TAG);
fs.mkdirSync(OUT, { recursive: true });
const PLAN = process.env.PLAN ? require(path.resolve(__dirname, process.env.PLAN)) : {};
const PNG = path.join(__dirname, 'synthetic.png');
let n = 0;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const dump = async (name) => {
    const txt = await page.locator('body').innerText().catch(() => '');
    const file = `${String(++n).padStart(2, '0')}_${name}`.replace(/[^\w.-]/g, '_').slice(0, 60);
    fs.writeFileSync(path.join(OUT, file + '.txt'), page.url() + '\n\n' + txt);
    if (process.env.SHOTS) await page.screenshot({ path: path.join(OUT, file + '.png'), fullPage: true });
    return txt;
  };
  const pick = async (trigger, option) => {
    await trigger.click();
    await page.getByRole('option', { name: option }).first().click();
  };
  await page.goto(`${BASE}/visit/${COND}`, { waitUntil: 'networkidle' });
  await page.getByLabel('Legal first name').fill('Maria');
  await page.getByLabel('Legal last name').fill('Delgado');
  await page.getByLabel('Email address').fill('maria.delgado@example.com');
  await page.getByLabel('Mobile number').fill('(203) 555-0164');
  await pick(page.getByText('Choose a state…'), PLAN.state || 'Connecticut');
  // remaining "Select…" dropdowns in order: age, then condition-specific (diagnosis, sex)
  const elig = PLAN.elig || [/^Yes/, PLAN.sex || 'Female'];
  for (const opt of elig) {
    const sel = page.getByText('Select…').first();
    if (!(await sel.count())) break;
    await pick(sel, opt);
  }
  const cb = page.locator('main input[type=checkbox], main [role=checkbox]');
  for (let i = 0; i < await cb.count(); i++) await cb.nth(i).click().catch(() => {});
  await dump('eligibility-filled');
  await page.getByRole('button', { name: 'Check eligibility' }).click();
  await page.waitForLoadState('networkidle');
  const t = await dump('after-eligibility');
  if (PLAN.stopAfterEligibility || !/eligible/i.test(t) || /isn.t available to you/i.test(t)) { await browser.close(); return; }
  await page.getByRole('button', { name: 'Open email' }).click();
  await page.waitForURL(/inbox/, { timeout: 15000 }).catch(() => {});
  const code = new URL(page.url()).searchParams.get('code');
  await page.getByRole('link', { name: 'Open patient portal' }).or(page.getByRole('button', { name: 'Open patient portal' })).first().click();
  await page.waitForLoadState('networkidle');
  await page.locator('input').first().click();
  await page.keyboard.type(code);
  await page.getByRole('button', { name: /Verify code/ }).click();
  await page.waitForLoadState('networkidle');
  const pw = page.locator('input[type=password]');
  await pw.first().waitFor({ timeout: 10000 }).catch(() => {});
  for (let i = 0; i < await pw.count(); i++) await pw.nth(i).fill('Synthetic-Demo-2026!');
  await page.getByRole('button').filter({ hasText: /password|continue|save|create/i }).first().click();
  await page.waitForURL(/\/portal/, { timeout: 30000 }).catch(() => {});
  await page.waitForLoadState('networkidle');
  await page.getByText(/Question \d+ of|Step \d+ of/).first().waitFor({ timeout: 20000 }).catch(() => console.log('  no question header yet'));
  await dump('portal-first');
  const main = page.locator('main').first();
  const clickText = async (lbl) => {
    let exact = lbl.startsWith('=');
    let t = lbl.replace(/^=/, '');
    if (t.includes(' — ')) { t = t.split(' — ')[0]; exact = true; }
    await main.getByText(t, { exact }).first().click().catch(() => console.log('  miss', lbl));
  };
  for (let i = 0; i < 40; i++) {
    const body = await main.innerText().catch(() => '');
    const title = (body.match(/\n([^\n]{8,120}\?)\n/) || [])[1] || body.split('\n').slice(0, 6).join(' | ');
    await dump('step');
    if (/Pay for your visit/.test(body) || /Card number/i.test(body)) { console.log('STOP at payment'); break; }
    if (/needs an in-person exam|isn.t available to you|not available|In-person evaluation|Please seek|Call 911/i.test(body) && i > 0 && PLAN.stopOnStop !== false) {
      const btn = page.getByRole('button', { name: /^(Continue|Submit questionnaire)/ }).first();
      if ((await btn.count()) && !(await btn.isEnabled())) { console.log('STOP screen (continue disabled)'); }
    }
    let handled = false;
    for (const [re, act] of PLAN.answers || []) {
      if (re.test(body)) {
        handled = true;
        if (typeof act === 'function') await act(page, main, clickText, dump);
        else for (const l of act) await clickText(l);
        break;
      }
    }
    if (!handled) {
      if (/Drug allergies/.test(body)) await clickText('No known drug allergies');
      if (/Current medications|Medication history/.test(body)) {
        if (/In the last six months/.test(body)) await clickText('=None of the above');
        await clickText('No current medications');
      }
      if (/Treatment preference/.test(body)) await clickText('Let my physician choose');
      if (/Where should we send|pharmacy/i.test(body) && !/Treatment/.test(body)) {
        const opt = main.getByRole('radio').first();
        if (await opt.count()) await opt.click().catch(() => {});
      }
      if (/Verify your identity|Add photos/i.test(body)) { console.log('STOP at upload step (no uploads in this probe)'); break; }
      if (/Review & confirm|Review and submit|I consent|I confirm/.test(body)) {
        const cbs = main.locator('[role=checkbox], input[type=checkbox]');
        for (let k = 0; k < await cbs.count(); k++) {
          const st = await cbs.nth(k).getAttribute('aria-checked');
          if (st !== 'true') await cbs.nth(k).click().catch(() => {});
        }
      }
    }
    await dump('answered');
    const next = page.getByRole('button', { name: /^(Continue|Submit questionnaire|Next)/ }).first();
    if (!(await next.count()) || !(await next.isEnabled())) { console.log('no enabled next at', i, '::', title); break; }
    const label = (await next.innerText()).trim();
    const before = body;
    await next.click();
    await page.waitForFunction((b) => (document.querySelector('main')?.innerText || '') !== b, before, { timeout: 10000 }).catch(() => console.log('  no change after', label));
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(400);
  }
  await browser.close();
})().catch(async (e) => { console.error('ERR', e.message); process.exit(1); });
