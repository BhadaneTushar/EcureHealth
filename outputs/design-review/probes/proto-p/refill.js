const { chromium } = require('playwright');
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage();
  for (const c of ['htn-refill','lip-refill','thy-refill']) {
    await pg.goto('https://erica-khaki.vercel.app/conditions/' + c, { waitUntil: 'networkidle' });
    for (const b of await pg.locator('button[aria-expanded="false"]').all()) await b.click().catch(()=>{});
    await pg.waitForTimeout(400);
    console.log('### ' + c + '\n' + (await pg.evaluate(() => document.querySelector('main')?.innerText || document.body.innerText)).replace(/\n+/g,' | ').slice(0, 2200));
  }
  await br.close();
})();
