const { chromium } = require('playwright');
const B = 'https://erica-khaki.vercel.app';
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1440, height: 1000 } });
  for (const tab of ['Pharmacy','Cards','Notifications','Sign-in & security','Consents']) {
    await pg.goto(B + '/portal/account?demo=patient', { waitUntil: 'networkidle' });
    const t = pg.getByRole('tab', { name: tab }).or(pg.getByRole('link', { name: tab })).or(pg.getByRole('button', { name: tab }));
    await t.first().click().catch(e=>console.log(tab, e.message.slice(0,80))); await pg.waitForTimeout(700);
    const txt = await pg.evaluate(() => document.querySelector('main')?.innerText || document.body.innerText);
    console.log('### ' + tab + '\n' + txt.replace(/\n+/g,' | ').slice(0, 1400));
  }
  await pg.goto(B + '/portal/prescriptions?demo=patient', { waitUntil: 'networkidle' }); await pg.waitForTimeout(1000);
  await pg.mouse.wheel(0, 3000); await pg.waitForTimeout(800);
  console.log('### RX\n' + (await pg.evaluate(() => document.body.innerText)).replace(/\n+/g,' | ').slice(0, 2500));
  await br.close();
})();
