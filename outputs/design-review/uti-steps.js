// Steps for uti-probe2.js: portal sign-in with the demo inbox code, then walk the UTI intake. Stops before payment.
// Synthetic data only. Password is a throwaway for the public prototype's demo account.
module.exports = async (page, dump) => {
  const code = new URL(page.url()).searchParams.get('code');
  await page.getByRole('link', { name: 'Open patient portal' }).or(page.getByRole('button', { name: 'Open patient portal' })).first().click();
  await page.waitForLoadState('networkidle');
  await dump('portal-open');
  const codeInput = page.locator('input').first();
  await codeInput.click();
  await page.keyboard.type(code);
  await page.getByRole('button', { name: /Verify code/ }).click();
  await page.waitForLoadState('networkidle');
  await dump('after-code');
  const pw = page.locator('input[type=password]');
  if (await pw.count()) {
    for (let i = 0; i < await pw.count(); i++) await pw.nth(i).fill('Synthetic-Demo-2026!');
    await page.getByRole('button').filter({ hasText: /password|continue|save|create/i }).first().click();
    await page.waitForLoadState('networkidle');
    await dump('after-password');
  }
  if (process.env.STEPS2) await require(process.env.STEPS2)(page, dump);
};
