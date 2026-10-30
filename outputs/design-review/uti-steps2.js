// Steps for the UTI portal intake. ANSWERS maps a question title fragment to option labels to click.
// Red-flag path: fever + flank pain, to see whether the patient is stopped or continues. Never pays.
const ANSWERS = [
  [/symptoms are you experiencing/i, ['Burning or pain when urinating', 'Pink, red, or brown urine']],
  [/experiencing any of the following/i, ['Fever (temperature above', 'Back pain, flank pain']],
  [/symptoms start/i, ['1 to 3 days ago']],
  [/diagnosed with a UTI before/i, ['=Yes']],
  [/Do any of the following apply/i, ['Recent antibiotic use']],
  [/pregnant/i, ['=No']],
];
module.exports = async (page, dump) => {
  await page.waitForURL(/\/portal\//, { timeout: 30000 }).catch(() => {});
  await page.waitForLoadState('networkidle');
  for (let i = 0; i < 25; i++) {
    const body = await page.locator('main').first().innerText().catch(() => '');
    await dump('step');
    if (/Pay for your visit|Card number|Verify your identity/i.test(body)) { console.log('stop at payment/identity'); break; }
    const hit = ANSWERS.find(([re]) => re.test(body));
    if (hit) for (const lbl of hit[1]) await page.locator('main').getByText(lbl.replace(/^=/, ''), { exact: lbl.startsWith('=') }).first().click().catch((e) => console.log('miss', lbl));
    if (hit) await dump('answered');
    if (/Treatment preference/.test(body) && !process.env.CHOOSE) await page.getByText('Let my physician choose').first().click();
    if (/Drug allergies/.test(body) && !hit && process.env.ALLERGY) { await page.locator('main').getByText(process.env.ALLERGY).first().click(); await dump('allergy'); } else
    if (/Drug allergies/.test(body) && !hit) await page.getByText(/No known (drug )?allergies/i).first().click().catch(() => console.log('miss nkda'));
    if (/Medication history/.test(body) && !hit) {
      await page.getByText('None of the above', { exact: true }).first().click().catch(() => console.log('miss none'));
      await page.getByText(/No current medications/i).first().click().catch(() => console.log('miss nocur'));
    }
    if (/Treatment preference/.test(body) && process.env.CHOOSE) {
      await page.getByText("I'd like to choose my medication").first().click().catch(() => console.log('miss choose'));
      await dump('treatment-choose');
      const cb = page.getByRole('combobox').first();
      if (await cb.count()) { await cb.click().catch(() => {}); await dump('treatment-list'); await page.keyboard.press('Escape'); }
      break;
    }
    if (/Review & confirm|Review and confirm|I consent/.test(body)) { console.log('reached consents; stop'); break; }
    const next = page.getByRole('button', { name: /^(Continue|Next|Save and continue)/i }).first();
    if (!(await next.count()) || !(await next.isEnabled())) { console.log('no enabled next at', i); break; }
    const before = await page.locator('main h1, main h2, main legend, main label').allInnerTexts().catch(() => []);
    await next.click();
    await page.waitForFunction((b) => {
      const now = [...document.querySelectorAll('main h1, main h2, main legend, main label')].map((e) => e.innerText).join('|');
      return now !== b;
    }, before.join('|'), { timeout: 10000 }).catch(() => console.log('no change after continue'));
    await page.waitForLoadState('networkidle');
  }
};
