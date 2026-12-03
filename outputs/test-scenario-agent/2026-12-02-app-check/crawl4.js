// Read-only pass 4: dropdown options, menus, question editor, signed-out screens. All non-GET API calls are aborted.
const fs = require('fs'), path = require('path');
const A = path.resolve(__dirname, '../../../automation');
const { chromium } = require(A + '/node_modules/playwright');
const BASE = 'https://provider.qa.ecurahealth.com';
const clean = (s) => s.replace(/[​]/g, '').replace(/\n+/g, ' ⏎ ').slice(0, 3000);
const safe = async (o, key, fn) => { try { await fn(); } catch (e) { o[key + ':error'] = e.message.split('\n')[0]; } };

(async () => {
  const b = await chromium.launch();
  const o = {};
  // signed-out screens
  const anon = await (await b.newContext()).newPage();
  await safe(o, 'signIn', async () => {
    await anon.goto(BASE + '/sign-in'); await anon.waitForTimeout(4000);
    o.signIn = clean(await anon.locator('body').innerText());
    o.signInLinks = await anon.locator('a').evaluateAll((a) => a.map((x) => x.innerText.trim() + ' -> ' + x.getAttribute('href')));
    await anon.getByRole('button', { name: /sign ?in|continue/i }).first().click(); await anon.waitForTimeout(1500);
    o.signInEmptySubmit = clean(await anon.locator('body').innerText());
    const fp = anon.getByText(/forgot/i).first();
    if (await fp.isVisible().catch(() => false)) {
      await fp.click(); await anon.waitForTimeout(3000);
      o.forgotUrl = new URL(anon.url()).pathname; o.forgot = clean(await anon.locator('body').innerText());
      await anon.screenshot({ path: __dirname + '/shots/f_forgot.png' });
    }
  });

  const ctx = await b.newContext({ storageState: __dirname + '/.auth-state.json', viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.route(/api\.qa\.ecurahealth\.com/, (r) => (['GET', 'HEAD', 'OPTIONS'].includes(r.request().method()) ? r.continue() : r.abort()));
  const opts = async () => {
    await p.waitForTimeout(800);
    const v = await p.getByRole('option').allInnerTexts().catch(() => []);
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    return v.map((s) => s.trim());
  };
  const dlgOrMain = async () => clean(await ((await p.locator('[role=dialog]').count()) ? p.locator('[role=dialog]').last() : p.locator('main')).innerText());

  await safe(o, 'profile', async () => {
    await p.goto(BASE + '/dashboard'); await p.waitForTimeout(4000);
    await p.getByText('Super Admin').first().click(); await p.waitForTimeout(1200);
    o.profileItems = (await p.getByRole('menuitem').allInnerTexts().catch(() => [])).map((s) => s.trim());
    await p.screenshot({ path: __dirname + '/shots/f_profile_menu.png' });
    for (const name of o.profileItems.filter((n) => !/sign ?out|log ?out/i.test(n))) {
      await p.goto(BASE + '/dashboard'); await p.waitForTimeout(3000);
      await p.getByText('Super Admin').first().click(); await p.waitForTimeout(800);
      await p.getByRole('menuitem', { name }).click(); await p.waitForTimeout(6000);
      o['menu:' + name] = { url: new URL(p.url()).pathname, text: await dlgOrMain() };
      await p.screenshot({ path: __dirname + '/shots/f_menu_' + name.replace(/\W+/g, '_') + '.png', fullPage: true });
      await p.keyboard.press('Escape');
    }
  });

  await safe(o, 'conditions', async () => {
    await p.goto(BASE + '/configuration/conditions'); await p.waitForTimeout(8000);
    o.conditionsFilterCombos = [];
    const fc = p.locator('main [role=combobox]');
    for (let i = 0; i < (await fc.count()); i++) { await fc.nth(i).click(); o.conditionsFilterCombos.push(await opts()); }
    await p.getByRole('button', { name: 'Add condition' }).click(); await p.waitForTimeout(1500);
    await p.locator('[role=dialog] [role=combobox]').first().click(); o.addConditionCategory = await opts();
    await p.keyboard.press('Escape'); await p.waitForTimeout(500);
    await p.getByRole('button', { name: /Edit Pink eye/ }).click(); await p.waitForTimeout(3000);
    const dcb = p.locator('[role=dialog] [role=combobox]'); o.editConditionCombos = [];
    for (let i = 0; i < (await dcb.count()); i++) { await dcb.nth(i).click(); o.editConditionCombos.push(await opts()); }
    await p.locator('[role=dialog]').getByRole('button', { name: 'Add medication' }).click(); await p.waitForTimeout(1500);
    o.conditionAddMed = clean(await p.locator('[role=dialog]').last().innerText());
  });

  await safe(o, 'questionnaire', async () => {
    await p.goto(BASE + '/configuration/questionnaires/a9b2fa09-4832-41cb-a231-3436c6ce4d67/d3bb8a4b-610f-45c3-9d43-f1b85e9e9da8'); await p.waitForTimeout(9000);
    await p.getByRole('button', { name: 'Add question' }).click(); await p.waitForTimeout(1500);
    o.addQuestion = clean(await p.locator('[role=dialog],[role=menu]').last().innerText().catch(() => 'none'));
    await p.screenshot({ path: __dirname + '/shots/f_add_question.png' }); await p.keyboard.press('Escape');
    await p.getByRole('button', { name: /What was your biological sex/ }).click(); await p.waitForTimeout(1500);
    await p.getByRole('button', { name: 'Edit', exact: true }).click(); await p.waitForTimeout(2000);
    o.editQuestion = clean(await p.locator('main').innerText());
    await p.screenshot({ path: __dirname + '/shots/f_edit_question.png', fullPage: true });
    const qcb = p.locator('main [role=combobox]'); o.editQuestionCombos = [];
    for (let i = 0; i < Math.min(await qcb.count(), 6); i++) { await qcb.nth(i).click().catch(() => {}); o.editQuestionCombos.push(await opts()); }
    await p.getByRole('button', { name: 'Patient preview' }).click().catch(() => {}); await p.waitForTimeout(2000);
    o.preview = clean(await p.locator('main').innerText()).slice(-1500);
    for (const s of ["Let's start with you", 'Pay for your visit', 'Which state']) {
      await p.getByRole('button', { name: new RegExp(s) }).click().catch(() => {}); await p.waitForTimeout(1500);
      o['step:' + s] = clean(await p.locator('main').innerText()).slice(-900);
    }
  });

  for (const [r, btn] of [['/configuration/rejection-library', 'New reason'], ['/configuration/medication-library', 'Add medication'], ['/configuration/team', 'Add user'], ['/configuration/content-libraries', 'New template'], ['/configuration/faq', 'New question']]) {
    await safe(o, 'combos:' + r, async () => {
      await p.goto(BASE + r); await p.waitForTimeout(8000);
      await p.getByRole('button', { name: btn }).first().click(); await p.waitForTimeout(1500);
      const c = p.locator('[role=dialog] [role=combobox]'); const arr = [];
      for (let i = 0; i < (await c.count()); i++) { await c.nth(i).click().catch(() => {}); arr.push(await opts()); }
      o['combos:' + r] = arr; await p.keyboard.press('Escape');
    });
  }

  await safe(o, 'team', async () => {
    await p.goto(BASE + '/configuration/team'); await p.waitForTimeout(8000);
    await p.locator('tbody tr').nth(1).click(); await p.waitForTimeout(2500);
    o.teamRow = { url: new URL(p.url()).pathname, text: await dlgOrMain() };
    await p.screenshot({ path: __dirname + '/shots/f_team_row.png', fullPage: true });
    await p.keyboard.press('Escape');
    await p.goto(BASE + '/configuration/team'); await p.waitForTimeout(8000);
    await p.locator('tbody tr').nth(1).locator('button').last().click().catch(() => {}); await p.waitForTimeout(1200);
    o.teamRowMenu = await p.getByRole('menuitem').allInnerTexts().catch(() => []);
  });

  await safe(o, 'eligibility', async () => {
    await p.goto(BASE + '/configuration/eligibility'); await p.waitForTimeout(8000);
    const ec = p.locator('main [role=combobox]'); o.eligCombos = [];
    for (let i = 0; i < (await ec.count()); i++) { await ec.nth(i).click().catch(() => {}); o.eligCombos.push((await opts()).slice(0, 8)); }
  });

  await safe(o, 'reviewHours', async () => {
    await p.goto(BASE + '/configuration/review-hours'); await p.waitForTimeout(8000);
    await p.getByRole('button', { name: /^2 7am/ }).click(); await p.waitForTimeout(1500);
    o.reviewDayClick = clean(await p.locator('[role=dialog],[role=menu]').last().innerText().catch(() => 'none'));
    await p.keyboard.press('Escape');
    const rc = p.locator('main [role=combobox]'); o.reviewHoursCombos = [];
    for (let i = 0; i < (await rc.count()); i++) { await rc.nth(i).click().catch(() => {}); o.reviewHoursCombos.push((await opts()).slice(0, 30)); }
  });

  fs.writeFileSync(__dirname + '/inventory4.json', JSON.stringify(o, null, 1));
  await b.close();
  console.log(Object.keys(o).join(', '));
})().catch((e) => { console.error('ERR', e.message.split('\n')[0]); process.exit(1); });
