// Read-only probe 3: identity step for a returning (ID-verified) demo patient; never submits.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const OUT = path.join(__dirname, 'out'); const BASE = 'https://erica-khaki.vercel.app';
const save = (n, t) => fs.writeFileSync(path.join(OUT, n + '.txt'), t);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const dump = async (name) => { const t = await p.evaluate(() => 'URL: ' + location.href + '\n' + document.body.innerText + [...document.querySelectorAll('[role=dialog]')].map(d => '\n--- DIALOG ---\n' + d.innerText).join('') + '\n--- BUTTONS ---\n' + [...document.querySelectorAll('button')].map(x => (x.innerText.trim().replace(/\s+/g,' ') || '{' + (x.getAttribute('aria-label')||'') + '}') + (x.disabled ? '[DISABLED]' : '')).join(' | ')); save(name, t); await p.screenshot({ path: path.join(OUT, name + '.png'), fullPage: true }); };
  await p.goto(BASE + '/portal/visit?step=identity&demo=patient', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  await dump('p3_identity_initial');
  for (const re of [/Continue/i, /Finish your visit/i, /Resume/i]) { const l = p.getByRole('button', { name: re }); if (await l.count()) { await l.first().click(); await p.waitForTimeout(1200); await dump('p3_identity_after_' + re.source.replace(/\W/g,'')); break; } }
  await b.close();
})();
