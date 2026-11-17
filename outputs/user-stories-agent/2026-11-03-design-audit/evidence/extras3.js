const { chromium } = require('playwright');
const lines = t => [...new Set(t.split('\n').map(x => x.trim()).filter(Boolean))];
const DLG = '[role=dialog]:visible, [role=alertdialog]:visible, [data-sonner-toast]';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const run = async (label, url, btn, second) => {
    await p.goto('https://erica-khaki.vercel.app' + url, { waitUntil: 'networkidle' }); const before = lines(await p.locator('body').innerText());
    await p.locator('button:visible', { hasText: new RegExp('^' + btn + '$') }).first().click({ timeout: 4000 }).catch(e => console.log('  click fail', btn)); await p.waitForTimeout(800);
    let pop = (await p.locator(DLG).allInnerTexts()).join(' ¦ '); let ctl = await p.locator('[role=dialog]:visible button:visible, [role=dialog]:visible [role=radio]:visible, [role=dialog]:visible textarea:visible').allInnerTexts();
    console.log(`\n## ${label} → ${btn}\nPOPUP: ${lines(pop).join(' ¦ ').slice(0, 1200)}\nCTL: ${ctl.map(x => x.trim()).filter(Boolean).join(' | ')}\nADDED: ${lines(await p.locator('body').innerText()).filter(x => !new Set(before).has(x)).join(' ¦ ').slice(0, 600)}`);
    if (second) { for (const ta of await p.locator('[role=dialog]:visible textarea:visible').all()) await ta.fill('Synthetic note'); await p.locator('[role=dialog]:visible button:visible', { hasText: second }).last().click({ timeout: 3000 }).catch(() => console.log('  second fail')); await p.waitForTimeout(3500); pop = (await p.locator(DLG).allInnerTexts()).join(' ¦ '); console.log(`   → ${second}: POPUP ${lines(pop).join(' ¦ ').slice(0, 600)} | ADDED ${lines(await p.locator('body').innerText()).filter(x => !new Set(before).has(x)).join(' ¦ ').slice(0, 500)}`); }
  };
  await run('EH-Q-1014 emergency-reported', '/physician/cases/EH-Q-1014', 'Send prescription', /^(Send|Confirm|Approve)/);
  await run('EH-Q-1009 clarification received', '/physician/cases/EH-Q-1009', 'View clarification');
  await run('EH-Q-1036 refund-requested case', '/physician/cases/EH-Q-1036', 'Correct prescription', /^Cancel & send replacement/);
  await run('EH-Q-1013 Issue refund from case', '/physician/cases/EH-Q-1013', 'Issue refund');
  await run('EH-Q-1010 awaiting clarification', '/physician/cases/EH-Q-1010', 'Next case');
  // patient: resume dialog + "Continue your visit"
  await p.goto('https://erica-khaki.vercel.app/portal?demo=patient', { waitUntil: 'networkidle' }); await p.getByRole('button', { name: 'Finish your visit' }).click({ timeout: 4000 }).catch(() => {}); await p.waitForTimeout(800);
  console.log('\n## portal Finish your visit → ' + lines((await p.locator(DLG).allInnerTexts()).join('\n')).join(' ¦ ').slice(0, 800));
  await p.goto('https://erica-khaki.vercel.app/portal?new-visit=uti&demo=patient', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  console.log('\n## portal?new-visit=uti dialog → ' + lines((await p.locator(DLG).allInnerTexts()).join('\n')).join(' ¦ ').slice(0, 800) + '\nBTN: ' + (await p.locator('[role=dialog]:visible button:visible, [role=dialog]:visible a:visible').allInnerTexts()).map(x => x.trim()).filter(Boolean).join(' | '));
  await b.close();
})();
