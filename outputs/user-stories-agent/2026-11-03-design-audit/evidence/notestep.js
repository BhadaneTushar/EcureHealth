const { chromium } = require('playwright');
const lines = t => [...new Set(t.split('\n').map(x => x.trim()).filter(Boolean))];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://erica-khaki.vercel.app/sign-in?new-visit=1', { waitUntil: 'networkidle' });
  await p.fill('input', '123456'); await p.getByRole('button', { name: 'Verify code' }).click(); await p.waitForTimeout(600);
  for (const i of await p.locator('input[type=password]').all()) await i.fill('Synth3tic!Pass');
  await p.getByRole('button', { name: /Set password/ }).click(); await p.waitForURL(/portal\/visit/, { timeout: 10000 }).catch(() => {}); await p.waitForTimeout(800);
  const M = p.locator('main').first();
  for (let k = 0; k < 3; k++) { const add = p.locator('main button:visible', { hasText: /^Add$/ }).first(); if (!(await add.count())) break; await add.click(); await p.waitForTimeout(400); await p.locator('button:visible', { hasText: /^Upload photo$/ }).first().click(); await p.waitForTimeout(2600); }
  await p.locator('main button:visible', { hasText: /^Continue$/ }).click(); await p.waitForTimeout(800);
  await p.locator('main input:visible').first().fill('06510'); await p.getByRole('button', { name: 'Find pharmacies' }).click(); await p.getByText(/ mib/).first().waitFor({ timeout: 8000 }).catch(() => {}); await p.waitForTimeout(500);
  console.log('PHARMACY LIST:', lines(await M.innerText()).slice(6, 30).join(' ¦ ').slice(0, 700));
  await p.getByText('CVS Pharmacy #1042', { exact: true }).first().click({ force: true }); await p.waitForTimeout(500); console.log('after pick, Continue disabled:', await p.locator('main button:visible', { hasText: /^Continue$/ }).first().isDisabled());
  await p.locator('main button:visible', { hasText: /^Continue$/ }).click(); await p.waitForTimeout(800);
  await p.getByText('Work note', { exact: false }).first().click({ force: true }); await p.waitForTimeout(500);
  console.log('\nNOTE STEP after choosing Work note:', lines(await M.innerText()).join(' ¦ ').slice(0, 1200));
  console.log('CTL:', (await p.locator('main button:visible, main input:visible, main [role=radio]:visible, main [role=combobox]:visible').evaluateAll(es => es.map(e => (e.innerText || e.placeholder || e.getAttribute('aria-label') || e.type || '').trim().replace(/\s+/g, ' ')).filter(Boolean))).join(' | '));
  for (let dp = 0; dp < 3; dp++) { const pd = p.locator('main button:visible', { hasText: /^Pick a date$/ }).first(); if (!(await pd.count())) break; await pd.click(); await p.waitForTimeout(300);
    const cal = p.locator('[data-slot=popover-content]:visible').last(); console.log(`  calendar ${dp}:`, lines(await cal.innerText()).slice(0, 12).join(' ¦ '), '| disabled days:', await cal.locator('button[disabled], button[aria-disabled=true]').count(), 'enabled:', await cal.locator('button:not([disabled]):not([aria-disabled=true])', { hasText: /^\d{1,2}$/ }).count());
    const days = cal.locator('button:not([disabled]):not([aria-disabled=true])', { hasText: /^\d{1,2}$/ }); const c = await days.count(); await days.nth(dp === 0 ? Math.max(c - 2, 0) : c - 1).click().catch(() => {}); await p.waitForTimeout(300); await M.locator('h1, h2').first().click({ force: true }).catch(() => {}); }
  for (const inp of await p.locator('main input:visible').all()) { if (!(await inp.inputValue())) { const ph = await inp.getAttribute('placeholder'); await inp.fill(/attn|super/i.test(ph || '') ? 'M. Rivera' : 'Northfield Logistics'); } }
  await p.waitForTimeout(400);
  console.log('\nAFTER DATES:', lines(await M.innerText()).join(' ¦ ').slice(0, 1200));
  const cont = p.locator('main button:visible', { hasText: /^Continue$/ }).first(); console.log('Continue disabled:', await cont.isDisabled());
  if (!(await cont.isDisabled())) { await cont.click(); await p.waitForTimeout(1000); console.log('\nPAY STEP:', lines(await M.innerText()).join(' ¦ ').slice(0, 1500)); console.log('CTL:', (await p.locator('main button:visible, main input:visible, main [role=radio]:visible').evaluateAll(es => es.map(e => (e.innerText || e.placeholder || e.getAttribute('aria-label') || e.type || '').trim().replace(/\s+/g, ' ')).filter(Boolean))).join(' | '));
    const pay = p.locator('main button:visible:not([disabled])', { hasText: /^(Continue|Submit|Pay|Confirm|Save card|Submit visit)/ }).last(); if (await pay.count()) { console.log('clicking', await pay.innerText()); await pay.click(); await p.waitForTimeout(1500); console.log('\nAFTER PAY:', lines(await p.locator('body').innerText()).slice(0, 60).join(' ¦ ').slice(0, 1800)); const r = p.locator('main button:visible:not([disabled])', { hasText: /^(Submit|Submit visit|Confirm|Place|Send)/ }).last(); if (await r.count()) { console.log('clicking', await r.innerText()); await r.click(); await p.waitForTimeout(2500); console.log('\nFINAL:', lines(await p.locator('body').innerText()).slice(0, 60).join(' ¦ ').slice(0, 1800)); } } }
  await b.close();
})();
