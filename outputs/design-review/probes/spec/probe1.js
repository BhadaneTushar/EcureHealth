// Read-only probe for SPEC review. Never clicks final confirm/send/approve/save.
const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const OUT = path.join(__dirname, 'out'); const BASE = 'https://erica-khaki.vercel.app';
const save = (n, t) => fs.writeFileSync(path.join(OUT, n + '.txt'), t);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const dump = async (name) => {
    const t = await p.evaluate(() => {
      const dl = [...document.querySelectorAll('[role=dialog],[role=alertdialog],[role=menu]')].map(d => '\n--- DIALOG/MENU ---\n' + d.innerText).join('');
      const btns = [...document.querySelectorAll('button')].filter(x => x.innerText.trim()).map(x => x.innerText.trim().replace(/\s+/g, ' ') + (x.disabled || x.getAttribute('aria-disabled') === 'true' ? ' [DISABLED]' : '')).join(' | ');
      const cbs = [...document.querySelectorAll('[role=checkbox],input[type=checkbox]')].map(x => (x.getAttribute('aria-label') || x.id || '') + '=' + (x.getAttribute('aria-checked') ?? x.checked)).join(' | ');
      return 'URL: ' + location.href + '\nTITLE: ' + document.title + '\n\n' + document.body.innerText + dl + '\n\n--- BUTTONS ---\n' + btns + '\n--- CHECKBOXES ---\n' + cbs;
    });
    save(name, t); await p.screenshot({ path: path.join(OUT, name + '.png'), fullPage: false });
  };
  const go = async (u) => { await p.goto(BASE + u, { waitUntil: 'networkidle' }); await p.waitForTimeout(600); };
  const tryStep = async (label, fn) => { try { await fn(); } catch (e) { save('ERR_' + label, String(e)); } };

  // Physician case, green-flag
  await go('/physician/cases/EH-Q-1003'); await dump('case1003_before_ack');
  await tryStep('ack', async () => { await p.getByText(/I have reviewed this patient/).first().click(); await p.waitForTimeout(400); await dump('case1003_after_ack'); });
  await tryStep('approve', async () => { await p.getByRole('button', { name: /Approve & Prescribe/ }).first().click(); await p.waitForTimeout(800); await dump('case1003_approve_panel'); await p.keyboard.press('Escape'); await p.waitForTimeout(400); });
  await tryStep('editrx', async () => { await p.getByRole('button', { name: /Edit Rx/ }).first().click(); await p.waitForTimeout(800); await dump('case1003_editrx'); await p.keyboard.press('Escape'); await p.waitForTimeout(400); });
  for (const [k, re] of [['clarify', /Request Clarification/], ['refer', /Refer — In-Person/], ['escalate', /Escalate/]]) {
    await tryStep(k, async () => {
      // open more-actions menu: find button with aria-haspopup near decision buttons
      const more = p.locator('button[aria-haspopup="menu"]');
      const n = await more.count(); let opened = false;
      for (let i = 0; i < n && !opened; i++) { await more.nth(i).click().catch(() => {}); await p.waitForTimeout(300); if (await p.getByRole('menuitem', { name: re }).count()) opened = true; else await p.keyboard.press('Escape'); }
      if (k === 'clarify') await dump('case1003_more_menu');
      await p.getByRole('menuitem', { name: re }).first().click(); await p.waitForTimeout(700); await dump('case1003_' + k + '_dialog'); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    });
  }
  for (const tab of ['Photos', 'Visit History']) await tryStep('tab' + tab, async () => { await p.getByRole('tab', { name: new RegExp(tab) }).first().click(); await p.waitForTimeout(500); await dump('case1003_tab_' + tab.replace(' ', '')); });
  await go('/physician/cases/EH-20261029-0951'); 
  for (const tab of ['Photos', 'Visit History', 'Chart Note']) await tryStep('t0951' + tab, async () => { await p.getByRole('tab', { name: new RegExp(tab) }).first().click(); await p.waitForTimeout(500); await dump('case0951_tab_' + tab.replace(' ', '')); });
  await go('/physician/cases/EH-Q-1010'); await dump('case1010');
  // Queue tabs
  await go('/physician');
  for (const t of ['Awaiting clarification', 'Referral issued', 'Declined', 'Completed']) await tryStep('q' + t, async () => { await p.getByText(t, { exact: true }).first().click(); await p.waitForTimeout(500); await dump('queue_' + t.replace(/ /g, '_')); });
  await go('/physician/messages'); await dump('phys_messages');
  await tryStep('audit', async () => { await p.getByRole('tab', { name: /audit/i }).first().click(); await p.waitForTimeout(500); await dump('phys_messages_audit'); });
  await go('/physician/patients'); await dump('phys_patients');
  await go('/physician/profile'); await dump('phys_profile');
  // Portal
  for (const u of ['/portal', '/portal/account', '/portal/payments', '/portal/prescriptions', '/portal/visits?visit=EH-20260618-0733', '/portal/visits?visit=EH-20260112-0218', '/portal/visit?step=identity', '/portal/messages?new=1']) {
    await tryStep('portal' + u, async () => { await go(u + (u.includes('?') ? '&' : '?') + 'demo=patient'); await dump('portal_' + u.replace(/[\/?=&]+/g, '_')); });
  }
  await b.close();
})();
