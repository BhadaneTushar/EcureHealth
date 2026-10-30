module.exports = { elig: [/^Yes/, process.env.SEX || 'Female'], answers: [
  [/Do your symptoms match/, ['=Yes']],
  [/pregnant, breastfeeding/, [process.env.PREG || '=No']],
  [/Drug allergies/, async (page, main) => { await main.getByRole('checkbox', { name: /No known/ }).or(main.getByRole('button', { name: /No known/ })).first().click().catch(()=>{}); }],
  [/Current medications/, async (page, main) => { await main.getByRole('checkbox', { name: /No current/ }).or(main.getByRole('button', { name: /No current/ })).first().click().catch(()=>{}); }],
  [/Treatment preference/, async (page, main, click, dump) => {
    await click("I'd like to choose my medication"); await page.waitForTimeout(600);
    const cb = main.getByText(/Choose medication|Choose a medication/).first(); await cb.click().catch(() => {});
    await page.waitForTimeout(600); await dump('med-list');
    await page.keyboard.press('Escape').catch(()=>{});
    await click('Let my physician choose');
  }],
]};
