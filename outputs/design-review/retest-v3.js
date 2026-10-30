// Read-only retest of headline findings against the current build. Never confirms a decision, payment or send.
const { chromium } = require('playwright');
const fs = require('fs');
const B = 'https://erica-khaki.vercel.app';
const out = 'capture-v3-physician/';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const text = () => p.evaluate(() => document.body.innerText);
  const dump = async n => { fs.writeFileSync(out + n + '.txt', await text()); await p.screenshot({ path: out + n + '.png', fullPage: true }); };
  const r = {};
  const ack = async () => { await p.getByText(/I have reviewed this patient/).first().click(); await p.waitForTimeout(300); };

  await p.goto(B + '/physician/cases/EH-Q-1001', { waitUntil: 'networkidle' });
  await dump('1001_top');
  r.buttonsBeforeAck = await p.$$eval('button', bs => bs.filter(x => /Reject|Approve|Edit Rx|Clarif|Refer|Escalate|More/.test(x.innerText)).map(x => x.innerText.trim() + ' disabled=' + x.disabled));
  await ack();
  r.buttonsAfterAck = await p.$$eval('button', bs => bs.filter(x => /Reject|Approve|Edit Rx|Clarif|Refer|Escalate|More/.test(x.innerText)).map(x => x.innerText.trim() + ' disabled=' + x.disabled));
  await p.locator('button:has-text("Reject Visit")').first().click(); await p.waitForTimeout(600); await dump('1001_reject');
  r.rejectFields = await p.evaluate(() => [...document.querySelectorAll('[role=dialog] textarea, [role=dialog] input[type=text]')].map(e => (e.placeholder || '') + ' VALUE=' + e.value));
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);

  for (const [id, n] of [['EH-Q-1030', 'RI restricted'], ['EH-Q-1023', 'ID pending']]) {
    await p.goto(B + '/physician/cases/' + id, { waitUntil: 'networkidle' });
    await dump(id + '_top'); await ack();
    r[id] = await p.$$eval('button', bs => bs.filter(x => /Approve/.test(x.innerText)).map(x => x.innerText.trim() + ' disabled=' + x.disabled));
    await p.locator('button:has-text("Approve & Prescribe")').first().click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(600); await dump(id + '_approve');
    r[id + '_dialog'] = (await text()).match(/Approve & transmit prescription|re-?enter|password|verification code/gi);
  }

  await p.goto(B + '/visit/uti', { waitUntil: 'networkidle' });
  r.utiInputs = await p.$$eval('input', i => i.length);

  await p.goto(B + '/conditions', { waitUntil: 'networkidle' });
  fs.writeFileSync(out + 'conditions_inputs.json', JSON.stringify(await p.$$eval('input', i => i.map(e => ({ ph: e.placeholder, aria: e.getAttribute('aria-label'), type: e.type }))), null, 1));
  fs.writeFileSync(out + 'retest.json', JSON.stringify(r, null, 1));
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();
