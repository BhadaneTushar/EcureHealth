// After sign-in, try to open the seeded approved UTI visit AVS (EH-20250903-0412) via the demo screen link.
module.exports = async (page, dump) => {
  await page.waitForURL(/\/portal\//, { timeout: 30000 }).catch(() => {});
  for (const href of ['/portal/visits?visit=EH-20250903-0412', '/portal/visits']) {
    await page.goto('https://erica-khaki.vercel.app' + href, { waitUntil: 'networkidle' });
    await dump('avs');
  }
  // Demo navigator ("Visit questionnaires" style menu) may switch to the seeded patient.
  const nav = page.getByRole('button', { name: /Patient portal/ }).first();
  if (await nav.count()) {
    await nav.click();
    await dump('nav-menu');
    const link = page.getByText('Approved visit & AVS').first();
    if (await link.count()) { await link.click(); await page.waitForLoadState('networkidle'); await dump('avs-via-nav'); }
  }
};
