const { chromium } = require('playwright');
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
const lines = t => [...new Set(t.split('\n').map(x => x.trim()).filter(Boolean))];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://erica-khaki.vercel.app/sign-in?new-visit=1', { waitUntil: 'networkidle' });
  await p.fill('input', '123456'); await p.getByRole('button', { name: 'Verify code' }).click(); await p.waitForTimeout(600);
  const pw = await p.locator('input[type=password]').all(); for (const i of pw) await i.fill('Synth3tic!Pass');
  await p.getByRole('button', { name: /Set password/ }).click(); await p.waitForURL(/portal\/visit/, { timeout: 10000 }).catch(() => {}); await p.waitForTimeout(800);
  for (let k = 0; k < 3; k++) {
    const add = p.locator('main button:visible', { hasText: /^Add$/ }).first(); if (!(await add.count())) { console.log('no Add at', k); break; }
    await add.click(); await p.waitForTimeout(500);
    const pop = (await p.locator('[role=dialog]:visible, [data-slot=popover-content]:visible, [role=menu]:visible').allInnerTexts()).join(' | ');
    const btns = await p.locator('button:visible').allInnerTexts();
    console.log(`after Add #${k}: POP=${pop.slice(0, 300)} BTNS=${btns.map(x => x.trim()).filter(Boolean).join(' | ').slice(0, 400)}`);
    const fileInputs = await p.locator('input[type=file]').count(); console.log('  file inputs:', fileInputs);
    const up = p.locator('button:visible, [role=menuitem]:visible', { hasText: /Upload/ }).first();
    if (await up.count()) { const fc = p.waitForEvent('filechooser', { timeout: 4000 }).catch(() => null); await up.click(); const c = await fc; console.log('  chooser:', !!c); if (c) await c.setFiles({ name: 's.png', mimeType: 'image/png', buffer: PNG }); else for (const fi of await p.locator('input[type=file]').all()) await fi.setInputFiles({ name: 's.png', mimeType: 'image/png', buffer: PNG }).catch(e => console.log('  setInputFiles err', e.message.slice(0, 80))); }
    await p.waitForTimeout(2500);
    console.log('  MAIN:', lines(await p.locator('main').first().innerText()).slice(0, 30).join(' ¦ ').slice(0, 500));
  }
  const cont = p.locator('main button:visible', { hasText: /^Continue/ });
  // try pressing Continue through the remaining steps and log each screen
  for (let k = 0; k < 8; k++) { const c = p.locator('button:visible:not([disabled])', { hasText: /^(Continue|Submit|Submit visit|Pay|Confirm|Skip|No note|Use my current location)/ }).last(); if (!(await c.count())) { console.log('no continue at', k); break; } const nm = (await c.innerText()).trim(); await c.click(); await p.waitForTimeout(1200); console.log('STEP', k, '→', nm, '::', lines(await p.locator('main').first().innerText()).slice(0, 40).join(' ¦ ').slice(0, 900)); const btns = await p.locator('main button:visible, main [role=radio]:visible, main input:visible').evaluateAll(es => [...new Set(es.map(e => (e.innerText || e.placeholder || e.getAttribute('aria-label') || e.type || '').trim().replace(/s+/g, ' ')).filter(Boolean))]); console.log('   CTL', btns.join(' | ').slice(0, 600)); const r = p.locator('main [role=radio]:visible').first(); if (await r.count()) await r.click({ force: true }).catch(() => {}); for (const ta of await p.locator('main input:visible:not([type=radio]):not([type=checkbox]), main textarea:visible').all()) { if (!(await ta.inputValue().catch(() => 'x'))) await ta.fill('06510').catch(() => {}); } } console.log('Continue enabled:', (await cont.count()) && !(await cont.first().isDisabled()));
  await b.close();
})();
