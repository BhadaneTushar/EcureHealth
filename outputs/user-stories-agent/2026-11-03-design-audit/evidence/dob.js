const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://erica-khaki.vercel.app/visit/uti', { waitUntil: 'networkidle' });
  await p.locator('#age-input').click(); await p.waitForTimeout(400);
  const d = p.locator('[role=dialog]:visible, [data-slot=popover-content]:visible').last();
  console.log((await d.evaluate(e => e.outerHTML.replace(/class="[^"]*"/g, '').replace(/<svg.*?<\/svg>/gs, '').replace(/\s+/g, ' '))).slice(0, 3000));
  await p.locator('#sex-input').click({ force: true }).catch(e => console.log('sex', e.message.slice(0, 80)));
  await b.close();
})();
