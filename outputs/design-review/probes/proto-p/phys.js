const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const OUT = __dirname + '/out'; fs.mkdirSync(OUT, { recursive: true });
const B = 'https://erica-khaki.vercel.app';
const w = (n, t) => fs.writeFileSync(path.join(OUT, n + '.txt'), t);
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1440, height: 1000 } });
  // Home FAQ
  await pg.goto(B + '/', { waitUntil: 'networkidle' });
  const showAll = pg.getByRole('button', { name: /Show all/ }); if (await showAll.count()) await showAll.first().click();
  await pg.waitForTimeout(500);
  const faqs = pg.locator('button[aria-expanded="false"]');
  const n = await faqs.count();
  for (let i = 0; i < n; i++) { try { await faqs.nth(0).click({ timeout: 1000 }); } catch {} }
  await pg.waitForTimeout(500);
  w('home_faq', await pg.evaluate(() => document.body.innerText));
  // Physician queue tabs
  await pg.goto(B + '/physician', { waitUntil: 'networkidle' });
  for (const tab of ['Awaiting clarification', 'Referral issued', 'Declined', 'Completed']) {
    try { await pg.getByRole('tab', { name: new RegExp(tab) }).first().click({ timeout: 3000 }); }
    catch { await pg.getByText(tab, { exact: true }).first().click().catch(()=>{}); }
    await pg.waitForTimeout(800);
    w('queue_' + tab.replace(/\W+/g, '_'), await pg.evaluate(() => document.querySelector('main')?.innerText || document.body.innerText));
  }
  // Column header sort click test
  await pg.goto(B + '/physician', { waitUntil: 'networkidle' });
  const hdr = await pg.evaluate(() => [...document.querySelectorAll('th, [role=columnheader]')].map(e => e.innerText + ' | aria-sort=' + e.getAttribute('aria-sort') + ' | btn=' + !!e.querySelector('button')).join('\n'));
  w('queue_headers', hdr);
  // KPI tiles clickable?
  // Case More actions
  await pg.goto(B + '/physician/cases/EH-Q-1021', { waitUntil: 'networkidle' });
  w('case1021_brief', await pg.evaluate(() => document.body.innerText));
  const more = pg.getByRole('button', { name: 'More actions' });
  w('case1021_more_disabled', String(await more.isDisabled().catch(()=> 'n/a')) + ' / approve disabled=' + await pg.getByRole('button', { name: /Approve & Prescribe/ }).first().isDisabled().catch(()=> 'n/a'));
  const ack = pg.getByRole('checkbox').first(); await ack.check().catch(()=>{});
  await pg.waitForTimeout(300);
  for (const item of ['Request Clarification', 'Refer — In-Person', 'Escalate / Flag']) {
    await more.click().catch(()=>{}); await pg.waitForTimeout(300);
    await pg.getByRole('menuitem', { name: item }).click().catch(e=>console.log(item, e.message));
    await pg.waitForTimeout(600);
    w('case1021_dialog_' + item.replace(/\W+/g, '_'), await pg.evaluate(() => [...document.querySelectorAll('[role=dialog]')].map(d=>d.innerText).join('\n----\n')));
    await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);
  }
  await pg.getByRole('button', { name: /Approve & Prescribe/ }).first().click().catch(()=>{});
  await pg.waitForTimeout(600);
  w('case1021_dialog_approve', await pg.evaluate(() => [...document.querySelectorAll('[role=dialog],[role=alertdialog]')].map(d=>d.innerText).join('\n----\n')));
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);
  await pg.getByRole('button', { name: /Edit Rx/ }).first().click().catch(()=>{});
  await pg.waitForTimeout(600);
  w('case1021_dialog_editrx', await pg.evaluate(() => [...document.querySelectorAll('[role=dialog],[role=alertdialog]')].map(d=>d.innerText).join('\n----\n')));
  await pg.keyboard.press('Escape');
  for (const tab of ['Visit History', 'Photos', 'Chart Note']) {
    await pg.getByRole('tab', { name: new RegExp(tab) }).first().click().catch(()=>{}); await pg.waitForTimeout(600);
    w('case1021_tab_' + tab.replace(/\W+/g, '_'), await pg.evaluate(() => document.querySelector('main')?.innerText || document.body.innerText));
  }
  await pg.screenshot({ path: path.join(OUT, 'case1021.png'), fullPage: true });
  await br.close();
})();
