const { chromium } = require('playwright');
const lines = t => [...new Set(t.split('\n').map(x => x.trim()).filter(Boolean))];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  for (const [name, url, state, year, sex] of [['restricted', '/visit/uti', 'New York', '1990', 'Female'], ['under18', '/visit/uti', 'Connecticut', '2012', 'Female'], ['male', '/visit/uti', 'Connecticut', '1990', 'Male'], ['ed-sc-block', '/visit/ed', 'South Carolina', '1990', 'Male'], ['htn-notdiag', '/visit/htn-refill', 'Connecticut', '1990', 'No']]) {
    await p.goto('https://erica-khaki.vercel.app' + url, { waitUntil: 'networkidle' });
    await p.fill('#pd-first', 'Jordan'); await p.fill('#pd-last', 'Ellis'); await p.fill('#pd-email', 'jordan.ellis@example.com'); await p.fill('#pd-phone', '2035550164');
    await p.locator('#state-input').click(); await p.locator('[role=option]', { hasText: new RegExp('^' + state + '$') }).click();
    await p.locator('#age-input').click(); await p.locator('select[aria-label="Choose the Year"]').selectOption(year); await p.locator('select[aria-label="Choose the Month"]').selectOption('4'); await p.locator('[data-slot=popover-content] button', { hasText: /^15$/ }).first().click(); await p.keyboard.press('Escape');
    for (const cb of await p.locator('main [role=combobox]:visible').all()) { if (!/select/i.test(await cb.innerText())) continue; await cb.click(); await p.waitForTimeout(200); const o = p.locator('[role=option]:visible', { hasText: new RegExp('^' + sex) }); if (await o.count()) await o.first().click(); else await p.locator('[role=option]:visible').last().click(); }
    const before = lines(await p.locator('body').innerText());
    await p.getByRole('button', { name: 'Check eligibility' }).click(); await p.waitForTimeout(1500);
    const after = lines(await p.locator('body').innerText()); const bs = new Set(before);
    console.log('##', name, p.url(), '\n', after.filter(x => !bs.has(x)).join(' ¦ ').slice(0, 1200));
    console.log('BTN', (await p.locator('main button:visible, main a:visible').allInnerTexts()).map(x => x.trim()).filter(Boolean).join(' | '), '\n');
  }
  await b.close();
})();
