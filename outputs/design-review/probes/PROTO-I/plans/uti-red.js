module.exports = { answers: [
  [/symptoms are you experiencing right now/i, ['Burning or pain when urinating']],
  [/Are you experiencing any of the following/i, ['Fever (temperature above']],
  [/When did your symptoms start/i, ['1 to 3 days ago']],
  [/diagnosed with a UTI before/i, ['=Yes']],
  [/Do any of the following apply to you/i, ['None of the above apply to me']],
  [/pregnant, breastfeeding/i, ['I am breastfeeding']],
  [/Drug allergies/, ['Cephalexin / Keflex', 'Amoxicillin / Augmentin']],
  [/Medication history/, ['=None of the above', 'No current medications']],
  [/Treatment preference/, async (page, main, click, dump) => {
    await click("I'd like to choose my medication"); await page.waitForTimeout(800);
    const cb = main.getByText('Choose medication').first();
    await cb.click().catch(() => console.log('no combo'));
    await page.waitForTimeout(800);
    const lb = page.getByRole('listbox').first();
    const txt = await lb.innerText().catch(() => '(no listbox)');
    require('fs').writeFileSync(require('path').join(__dirname, '..', 'out', 'uti-red', 'listbox.txt'), txt);
    const titles = await page.locator('[role=option][aria-disabled=true], [role=option][data-disabled]').evaluateAll(es => es.map(e => (e.innerText || '').replace(/\n/g, ' / ') + ' || title=' + (e.getAttribute('title') || '') ));
    require('fs').writeFileSync(require('path').join(__dirname, '..', 'out', 'uti-red', 'disabled.txt'), titles.join('\n'));
    await dump('listbox-open');
    const opt = page.locator('[role=option]:not([aria-disabled=true]):not([data-disabled])').first();
    await opt.click().catch(() => console.log('no enabled option'));
    await page.keyboard.press('Escape').catch(() => {});
    await dump('treatment-chosen');
  }],
]};
