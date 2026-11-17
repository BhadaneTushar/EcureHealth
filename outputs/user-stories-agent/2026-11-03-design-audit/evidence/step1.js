const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://erica-khaki.vercel.app/visit/uti', { waitUntil: 'networkidle' });
  const html = await p.locator('main, form').first().evaluate(e => e.outerHTML.replace(/class="[^"]*"/g, '').replace(/<svg.*?<\/svg>/gs, '').replace(/\s+/g, ' '));
  console.log(html.slice(0, 5000));
  await p.getByText('Choose a state…').click(); await p.waitForTimeout(500);
  console.log('\nAFTER STATE CLICK:', (await p.locator('[role=listbox], [role=dialog], [role=menu]').allInnerTexts()).join('|').slice(0, 400));
  console.log((await p.locator('[role=option]').count()), 'options');
  await b.close();
})();
