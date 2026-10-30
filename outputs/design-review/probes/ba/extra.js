module.exports = async (page, dump, body) => {
  const say = async () => console.log('BUTTONS:', (await page.getByRole('button').allInnerTexts()).filter(b => b.length < 60).join(' | '));
  if (/Verify your identity/.test(body)) {
    for (let k = 0; k < 3; k++) {
      const add = page.getByRole('button', { name: /^Add/ }).first();
      if (!(await add.count())) break;
      await add.click(); await page.waitForTimeout(600); await dump('id-modal'); await say();
      const opt = page.getByRole('dialog').getByRole('button', { name: /sample|camera|take|use|upload|choose/i }).first();
      if (await opt.count()) { console.log('click', await opt.innerText()); await opt.click(); await page.waitForTimeout(800); }
      const done = page.getByRole('dialog').getByRole('button', { name: /use this|done|save|confirm|looks good|continue/i }).first();
      if (await done.count()) { console.log('click', await done.innerText()); await done.click(); await page.waitForTimeout(600); }
      await dump('id-after');
    }
  }
  await say();
};
const prev = module.exports;
module.exports = async (page, dump, body) => {
  await prev(page, dump, body);
  if (/Where should we send your prescription/.test(body)) {
    await page.getByText('Choose a pharmacy…').first().click(); await page.waitForTimeout(600); await dump('pharm-list');
    const opt = page.getByRole('option').first(); if (await opt.count()) await opt.click(); else await page.keyboard.press('Enter');
    await page.waitForTimeout(500); await dump('pharm-picked');
  }
};
