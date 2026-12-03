// Read-only pass 5: profile dropdown and question editor. Non-GET API calls aborted.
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
  await p.goto(BASE + '/dashboard'); await p.waitForTimeout(4000);
  await p.mouse.click(1405, 28); await p.waitForTimeout(1500);
  await p.screenshot({ path: __dirname + '/shots/g_profile_dropdown.png' });
  o.afterProfileClick = clean(await p.locator('body').innerText()).slice(0, 800);
  o.popover = clean(await p.locator('[role=menu],[data-radix-popper-content-wrapper],[role=dialog]').last().innerText().catch(() => 'none'));
  await p.keyboard.press('Escape');

  await p.goto(BASE + '/configuration/questionnaires/a9b2fa09-4832-41cb-a231-3436c6ce4d67/d3bb8a4b-610f-45c3-9d43-f1b85e9e9da8'); await p.waitForTimeout(9000);
  await p.screenshot({ path: __dirname + '/shots/g_q_editor.png', fullPage: true });
  await p.getByRole('button', { name: 'Edit', exact: true }).click().catch((e) => (o.editErr = e.message.split('\n')[0]));
  await p.waitForTimeout(2500);
  await p.screenshot({ path: __dirname + '/shots/g_q_edit_panel.png', fullPage: true });
  o.editPanel = clean(await p.locator('main').innerText()).slice(-2500);
  await p.keyboard.press('Escape'); await p.waitForTimeout(500);
  await p.getByRole('button', { name: 'Add question' }).click({ timeout: 5000 }).catch((e) => (o.addErr = e.message.split('\n')[0]));
  await p.waitForTimeout(2000);
  await p.screenshot({ path: __dirname + '/shots/g_q_add.png', fullPage: true });
  o.afterAdd = clean(await p.locator('[role=dialog],[role=menu],[role=listbox]').last().innerText().catch(() => 'none'));
  fs.writeFileSync(__dirname + '/inventory5.json', JSON.stringify(o, null, 1));
  console.log(JSON.stringify(o, null, 1));
  await b.close();
})();
