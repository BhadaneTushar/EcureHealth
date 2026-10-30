const fs = require('fs'), path = require('path');
const BP = (process.env.BP || '132/84').split('/');
const SYM = process.env.SYM || '=None of the above';
module.exports = { elig: [/^Yes/, /^Yes/, 'Female'], answers: [
  [/What blood pressure medication/, async (page, main, click, dump) => {
    await main.getByText('Choose medication').first().click(); await page.waitForTimeout(500);
    fs.writeFileSync(path.join(__dirname, '..', 'out', process.env.TAG, 'medlist.txt'), await page.getByRole('listbox').first().innerText().catch(() => 'none'));
    await page.getByRole('option', { name: process.env.MED || 'Lisinopril' }).first().click();
    await page.waitForTimeout(300); await dump('med-picked');
    await main.getByText('Choose dose').first().click(); await page.waitForTimeout(300);
    await page.getByRole('option').first().click();
    await click('=1 tablet'); await click('=Every morning');
  }],
  [/two recent blood pressure readings/i, async (page, main, click, dump) => {
    const ins = main.locator('input'); const c = await ins.count(); console.log('bp inputs', c, await ins.evaluateAll(es => es.map(e => e.type + ':' + (e.getAttribute('aria-label') || e.placeholder))));
    let k = 0;
    for (let i = 0; i < c; i++) {
      const el = ins.nth(i); const type = await el.getAttribute('type');
      if (type === 'date') await el.fill('2026-10-27');
      else if (type !== 'file' && type !== 'checkbox') { await el.fill(k % 2 === 0 ? BP[0] : BP[1]); k++; }
    }
    for (let d = 0; d < 2; d++) {
      await main.getByText('Pick a date').first().click(); await page.waitForTimeout(500);
      const cells = page.locator('[role=gridcell] button:not([disabled]), button[name=day]:not([disabled]), [role=grid] button:not([disabled])');
      console.log('day buttons', await cells.count());
      const cnt = await cells.count(); await cells.nth(Math.max(0, cnt - 3)).click().catch(e => console.log('day miss'));
      await page.keyboard.press('Escape').catch(() => {}); await page.waitForTimeout(300);
    }
    await page.waitForTimeout(500); await dump('bp-filled');
  }],
  [/Are you experiencing any of these symptoms/, [SYM]],
  [/basic metabolic panel/, [process.env.BMP || '=Yes']],
  [/pregnant, breastfeeding/, ['=No']],
  [/Any new prescription medications/, [process.env.NEWMED || '=No']],
  [/Drug allergies/, async (page, main, click, dump) => {
    const el = main.getByRole('checkbox', { name: /No known/ }).or(main.getByRole('switch', { name: /No known/ })).or(main.getByRole('button', { name: /No known/ }));
    console.log('nkda roles', await el.count());
    await el.first().click().catch(() => main.getByText('No known drug allergies').first().click({ force: true }));
    await page.waitForTimeout(300);
  }],
  [/How often do you miss a dose/, ['=Never or rarely']],
  [/How many days of medication/, ['14 days or fewer']],
  [/bridge prescription last/, ['30-day supply']],
]};
