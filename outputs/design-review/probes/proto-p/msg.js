const { chromium } = require('playwright');
const fs = require('fs');
const B = 'https://erica-khaki.vercel.app';
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1440, height: 1000 } });
  await pg.goto(B + '/portal/messages?new=1&demo=patient', { waitUntil: 'networkidle' });
  const dlg = () => pg.locator('[role=dialog]').last();
  const dump = async (l) => console.log('### ' + l + '\n' + (await dlg().innerText().catch(()=>'')).replace(/\n+/g, ' | ').slice(0, 1500));
  await dlg().getByText('Urinary tract infection (UTI)').first().click(); await pg.waitForTimeout(300);
  await dlg().getByRole('button', { name: 'Continue' }).click(); await pg.waitForTimeout(600);
  await dump('topic (UTI visit Sep 2025)');
  await dlg().getByText(/side effect/i).first().click().catch(e=>console.log(e.message)); await pg.waitForTimeout(300);
  await dlg().getByRole('button', { name: 'Continue' }).click().catch(()=>{}); await pg.waitForTimeout(600);
  await dump('reason');
  await dlg().getByText("A rash", { exact: true }).first().click().catch(e=>console.log(e.message)); await pg.waitForTimeout(300);
  await dlg().getByRole('button', { name: 'Continue' }).click().catch(()=>{}); await pg.waitForTimeout(600);
  await dump('detail');
  const ta = dlg().locator('textarea'); if (await ta.count()) { console.log('maxlength=' + await ta.first().getAttribute('maxlength')); await ta.first().fill('x'.repeat(400)); await pg.waitForTimeout(300); await dump('after400'); }
  await br.close();
})();
