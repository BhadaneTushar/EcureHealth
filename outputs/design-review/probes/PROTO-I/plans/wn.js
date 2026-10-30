module.exports = { elig: [/^Yes/], answers: [
  [/What type of note do you need/, ['=Work Note']],
  [/What condition caused your absence/, async (page, main, click, dump) => {
    const cb = main.getByRole('combobox').first();
    if (await cb.count()) { await cb.click(); await page.waitForTimeout(400); require('fs').writeFileSync(require('path').join(__dirname,'..','out',process.env.TAG,'conds.txt'), await page.getByRole('listbox').first().innerText().catch(()=>'')); await page.getByRole('option').nth(1).click(); }
    else await click('Upper respiratory infection');
    await page.waitForTimeout(400); await dump('cond-picked');
    await click('=Nasal congestion'); await dump('one-symptom'); await click('=Sore throat');
  }],
  [/How are your symptoms now/, [process.env.STATUS || '=Improving']],
  [/Absence dates/, async (page, main, click, dump) => {
    const ins = main.locator('input'); console.log('date inputs', await ins.evaluateAll(es => es.map(e => e.type + ':' + (e.getAttribute('aria-label') || e.placeholder))));
    const btns = main.getByRole('button', { name: /Pick a date|date/i }); console.log('date buttons', await btns.allInnerTexts());
    await dump('dates-empty');
  }],
]};
