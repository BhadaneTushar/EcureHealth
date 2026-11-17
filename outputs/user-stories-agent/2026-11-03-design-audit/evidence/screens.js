const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://erica-khaki.vercel.app/design-system/screens', { waitUntil: 'networkidle' });
  const links = await p.$$eval('a[href]', as => as.map(a => [a.getAttribute('href'), a.innerText.trim().replace(/\s+/g, ' ')]));
  const main = (await p.locator('main').first().innerText()).split('\n').map(x => x.trim()).filter(Boolean);
  fs.writeFileSync(process.argv[2] + '/screens-index.json', JSON.stringify({ links, main }, null, 1));
  console.log(main.join(' ¦ ').slice(0, 6000));
  console.log('\nLINKS', links.filter(([h]) => h && !h.startsWith('/design-system/components')).map(l => l.join(' = ')).join('\n').slice(0, 8000));
  await b.close();
})();
