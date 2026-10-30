// Read-only probe 2 for SPEC review.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const OUT = path.join(__dirname, 'out'); const BASE = 'https://erica-khaki.vercel.app';
const save = (n, t) => fs.writeFileSync(path.join(OUT, n + '.txt'), t);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const dump = async (name) => {
    const t = await p.evaluate(() => {
      const dl = [...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu]')].map(d => '\n--- DIALOG/MENU ---\n' + d.innerText).join('');
      const btns = [...document.querySelectorAll('button,a[role=button]')].map(x => ((x.innerText || '').trim().replace(/\s+/g, ' ') || ('{aria:' + (x.getAttribute('aria-label') || '') + ' haspopup:' + (x.getAttribute('aria-haspopup') || '') + '}')) + (x.disabled || x.getAttribute('aria-disabled') === 'true' ? ' [DISABLED]' : '')).join(' | ');
      const links = [...document.querySelectorAll('a[href]')].map(a => (a.innerText.trim().replace(/\s+/g,' ') || a.getAttribute('aria-label') || '') + '->' + a.getAttribute('href')).join(' | ');
      const inputs = [...document.querySelectorAll('input,textarea,select')].map(i => i.type + ':' + (i.name || i.id) + ':' + (i.placeholder || '') + ':' + (i.getAttribute('aria-label') || '')).join(' | ');
      return 'URL: ' + location.href + '\nTITLE: ' + document.title + '\n\n' + document.body.innerText + dl + '\n\n--- BUTTONS ---\n' + btns + '\n--- LINKS ---\n' + links + '\n--- INPUTS ---\n' + inputs;
    });
    save(name, t); await p.screenshot({ path: path.join(OUT, name + '.png') });
  };
  const go = async (u) => { await p.goto(BASE + u, { waitUntil: 'networkidle' }); await p.waitForTimeout(700); };
  const tryStep = async (label, fn) => { try { await fn(); } catch (e) { save('ERR2_' + label, String(e).slice(0, 500)); } };
  await go('/physician'); await dump('p2_queue_pending');
  await go('/sign-in'); await dump('p2_signin');
  await go('/physician/cases/EH-Q-1001'); await dump('p2_case1001_beforeack');
  await tryStep('photos1001', async () => { await p.getByRole('tab', { name: /Photos/ }).first().click(); await p.waitForTimeout(500); await dump('p2_case1001_photos'); });
  for (const id of ['EH-Q-1030', 'EH-Q-1006', 'EH-Q-1023']) {
    await go('/physician/cases/' + id); 
    await tryStep('ack' + id, async () => { await p.getByText(/I have reviewed this patient/).first().click(); await p.waitForTimeout(400); });
    await dump('p2_case_' + id);
    await tryStep('appr' + id, async () => { await p.getByRole('button', { name: /Approve & Prescribe/ }).first().click({ timeout: 4000 }); await p.waitForTimeout(700); await dump('p2_case_' + id + '_approve'); await p.keyboard.press('Escape'); });
  }
  await go('/physician/cases/EH-Q-1013'); await dump('p2_case1013');
  await tryStep('cn1013', async () => { await p.getByRole('tab', { name: /Chart Note/ }).first().click(); await p.waitForTimeout(500); await dump('p2_case1013_chartnote'); });
  await go('/physician/cases/EH-Q-1012'); await dump('p2_case1012_rejected');
  // Portal account tabs
  await go('/portal/account?demo=patient');
  for (const t of ['Pharmacy', 'Cards', 'Notifications', 'Sign-in', 'Consents']) await tryStep('acct' + t, async () => { await p.getByRole('tab', { name: new RegExp(t) }).first().click({ timeout: 5000 }).catch(async () => { await p.getByText(new RegExp('^' + t)).first().click({ timeout: 5000 }); }); await p.waitForTimeout(500); await dump('p2_account_' + t.replace(/\W/g, '')); });
  // Payments actions
  await go('/portal/payments?demo=patient'); await dump('p2_payments');
  await tryStep('payact', async () => { const m = p.locator('table button'); const n = await m.count(); save('p2_payments_nbtn', String(n)); if (n) { await m.last().click(); await p.waitForTimeout(600); await dump('p2_payments_action_last'); await p.keyboard.press('Escape'); } });
  await go('/portal/visits?visit=EH-20260618-0733&demo=patient'); await dump('p2_visit_referred');
  await tryStep('refdoc', async () => { await p.getByRole('button', { name: /referral|summary|Print|letter/i }).first().click({ timeout: 5000 }); await p.waitForTimeout(800); await dump('p2_visit_referred_doc'); });
  await go('/portal/visits?visit=EH-20250903-0412&demo=patient');
  await tryStep('avsdoc', async () => { await p.getByRole('button', { name: /After-visit summary/ }).first().click({ timeout: 5000 }); await p.waitForTimeout(800); await dump('p2_avs_doc'); });
  await go('/portal/visits?visit=EH-20261029-0951&demo=patient'); await dump('p2_visit_submitted');
  await go('/portal/visit?step=identity&demo=patient'); await dump('p2_identity');
  await b.close();
})();
