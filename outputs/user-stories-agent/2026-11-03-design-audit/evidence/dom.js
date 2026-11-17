const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://erica-khaki.vercel.app/portal?new-visit=uti&demo=patient', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500); console.log('BTNS', (await p.locator('button:visible').allInnerTexts()).join(' | ').slice(0,300)); await p.getByText('Start a new visit', { exact: true }).last().click({ timeout: 3000 }).catch(() => {});
  await p.getByRole('button', { name: /^Start (visit|refill visit)$/ }).first().click({ timeout: 8000 }).catch(e => console.log('start visit:', e.message.slice(0, 60))); await p.waitForTimeout(500);
  const d = p.locator('[role=dialog]:visible').last();
  await d.locator('[role=combobox]').first().click(); await p.locator('[role=option]', { hasText: /^Connecticut$/ }).click(); await p.waitForTimeout(300);
  await d.getByRole('button', { name: 'Continue' }).click(); await p.waitForTimeout(600);
  const html = await d.evaluate(e => e.outerHTML.replace(/class="[^"]*"/g, '').replace(/<svg.*?<\/svg>/gs, '').replace(/<path[^>]*>/g, '').replace(/\s+/g, ' '));
  const i = html.indexOf('Have you been'); console.log(html.slice(Math.max(0, i - 400), i + 2200));
  await b.close();
})();
