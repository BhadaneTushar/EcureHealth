const { chromium } = require('playwright');
const clean = t => [...new Set(t.split('\n').map(x => x.trim()).filter(Boolean))].join(' ¦ ').slice(0, 1500);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  for (const u of process.argv.slice(2)) {
    await p.goto('https://erica-khaki.vercel.app' + u, { waitUntil: 'networkidle' });
    const btn = await p.locator('button:visible, a:visible, [role=tab]:visible').evaluateAll(es => [...new Set(es.map(e => e.innerText.trim().replace(/\s+/g, ' ')).filter(Boolean))]);
    const inp = await p.locator('input:visible, select:visible, textarea:visible').evaluateAll(es => es.map(e => `${e.type || e.tagName}:${e.name || e.placeholder || e.getAttribute('aria-label') || ''}`));
    console.log('##', u, '->', p.url(), '\nTXT', clean(await p.locator('body').innerText()), '\nBTN', btn.join(' | ').slice(0, 900), '\nIN', inp.join(' | '), '\n');
  }
  await b.close();
})();
