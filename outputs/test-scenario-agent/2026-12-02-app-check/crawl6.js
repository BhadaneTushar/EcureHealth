// Read-only pass 6: question editor dropdowns, Account page. Non-GET API calls aborted; nothing is saved.
const fs = require('fs'), path = require('path');
const A = path.resolve(__dirname, '../../../automation');
const { chromium } = require(A + '/node_modules/playwright');
const BASE = 'https://provider.qa.ecurahealth.com';
const clean = (s) => s.replace(/[​]/g, '').replace(/\n+/g, ' ⏎ ').slice(0, 4000);
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ storageState: __dirname + '/.auth-state.json', viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.route(/api\.qa\.ecurahealth\.com/, (r) => (['GET', 'HEAD', 'OPTIONS'].includes(r.request().method()) ? r.continue() : r.abort()));
  const o = {};
  const opts = async () => { await p.waitForTimeout(800); const v = await p.getByRole('option').allInnerTexts().catch(() => []); await p.keyboard.press('Escape'); await p.waitForTimeout(300); return v.map((s) => s.replace(/\s+/g, ' ').trim()); };
  await p.goto(BASE + '/configuration/questionnaires/a9b2fa09-4832-41cb-a231-3436c6ce4d67/d3bb8a4b-610f-45c3-9d43-f1b85e9e9da8'); await p.waitForTimeout(9000);
  await p.getByRole('button', { name: 'Add question' }).click(); await p.waitForTimeout(1500);
  const cb = p.locator('main [role=combobox], main button[aria-haspopup=listbox], main select');
  o.comboCount = await cb.count(); o.editorCombos = [];
  for (let i = 0; i < o.comboCount; i++) { await cb.nth(i).click().catch(() => {}); o.editorCombos.push(await opts()); }
  await p.getByRole('button', { name: 'Add option' }).click().catch(() => {});
  await p.getByRole('button', { name: /Restrict medication/ }).first().click().catch(() => {}); await p.waitForTimeout(1200);
  o.afterRestrict = clean(await p.locator('main').innerText()).slice(-1200);
  await p.getByRole('button', { name: 'Patient preview' }).click().catch(() => {}); await p.waitForTimeout(1500);
  o.preview = clean(await p.locator('main').innerText()).slice(-800);
  await p.getByRole('button', { name: /Pay for your visit/ }).click().catch(() => {}); await p.waitForTimeout(1500);
  o.builtInStep = clean(await p.locator('main').innerText()).slice(-800);

  const p2 = await ctx.newPage();
  await p2.route(/api\.qa\.ecurahealth\.com/, (r) => (['GET', 'HEAD', 'OPTIONS'].includes(r.request().method()) ? r.continue() : r.abort()));
  await p2.goto(BASE + '/dashboard'); await p2.waitForTimeout(4000);
  await p2.mouse.click(1405, 28); await p2.waitForTimeout(1200);
  await p2.getByText('Account', { exact: true }).click(); await p2.waitForTimeout(7000);
  o.accountUrl = new URL(p2.url()).pathname; o.account = clean(await p2.locator('main').innerText());
  o.accountButtons = [...new Set(await p2.locator('main button').allInnerTexts())].map((s) => s.trim()).filter(Boolean);
  await p2.screenshot({ path: __dirname + '/shots/h_account.png', fullPage: true });
  await p2.goto(BASE + '/dashboard'); await p2.waitForTimeout(3000);
  await p2.mouse.click(1405, 28); await p2.waitForTimeout(1200);
  await p2.getByText('Team & users', { exact: true }).click(); await p2.waitForTimeout(4000);
  o.teamUsersUrl = new URL(p2.url()).pathname;
  fs.writeFileSync(__dirname + '/inventory6.json', JSON.stringify(o, null, 1));
  console.log(JSON.stringify(o, null, 1));
  await b.close();
})();
