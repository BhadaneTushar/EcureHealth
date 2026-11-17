// Exhaustive click explorer: for each page, inventory + click every unique control from a fresh load and record the effect.
const { chromium } = require('playwright'); const fs = require('fs');
const BASE = 'https://erica-khaki.vercel.app'; const OUT = process.argv[2]; const MAXC = +(process.argv[3] || 70);
const routes = JSON.parse(fs.readFileSync(OUT + '/routes.json'));
const cases = routes.hrefs.filter(h => h.startsWith('/physician/cases/'));
const P = 'demo=patient';
const pages = (process.env.ONLY ? process.env.ONLY.split(',') : [
  '/', '/conditions', ...['womens','mens','skin','digestive','infections','travel','chronic-refill'].map(c => '/categories/' + c),
  '/conditions/uti', '/conditions/acne', '/conditions/htn-refill', '/conditions/worknote', '/coming-soon', '/physician-credentials',
  '/sign-in', '/sign-in?new-visit=1',
  '/portal?demo=first-visit', '/portal?' + P, '/portal/visit?step=identity&' + P, '/portal/visit?' + P, '/portal/visits?' + P,
  '/portal/visits?visit=EH-20250903-0412&' + P, '/portal/visits?visit=EH-20260618-0733&' + P, '/portal/prescriptions?' + P,
  '/portal/payments?' + P, '/portal/messages?' + P, '/portal/messages?thread=th-1&' + P, '/portal/messages?new=1&' + P, '/portal/account?' + P,
  '/physician', '/physician/dashboard', '/physician/messages', '/physician/patients', '/physician/profile',
  ...['conditions','questionnaires','eligibility','hours','libraries','medications','restrictions','team','audit'].map(h => '/admin#' + h),
  ...cases,
]);
const lines = t => t.split('\n').map(x => x.trim()).filter(Boolean);
const SEL = 'button:visible, [role=tab]:visible, [role=button]:visible, [role=switch]:visible, [role=checkbox]:visible, [role=radio]:visible, [role=combobox]:visible, [role=menuitem]:visible, summary:visible, a[href^="#"]:visible, a[href=""]:visible, a:not([href]):visible';
const chromeDone = new Set();
async function load(p, url) { await p.goto(BASE + url, { waitUntil: 'networkidle', timeout: 45000 }); if (url.includes('#')) await p.waitForTimeout(300); }
async function controls(p) {
  return p.locator(SEL).evaluateAll(es => es.map((e, i) => {
    const txt = (e.innerText || e.getAttribute('aria-label') || e.getAttribute('title') || e.getAttribute('placeholder') || '').trim().replace(/\s+/g, ' ').slice(0, 90);
    const zone = e.closest('header,nav,aside,[data-slot=sidebar]') ? 'chrome' : 'main';
    return { i, txt, role: e.getAttribute('role') || e.tagName.toLowerCase(), zone, disabled: e.disabled || e.getAttribute('aria-disabled') === 'true' };
  }));
}
async function explore(ctx, url) {
  const p = await ctx.newPage(); const rec = { url, clicks: [] };
  try {
    await load(p, url);
    rec.final = p.url().replace(BASE, ''); rec.title = await p.title();
    const body = await p.locator('body').innerText(); rec.text = [...new Set(lines(body))];
    rec.links = await p.$$eval('a[href]', as => [...new Set(as.map(a => a.getAttribute('href') + ' = ' + a.innerText.trim().replace(/\s+/g, ' ').slice(0, 60)))]);
    rec.inputs = await p.locator('input:visible, select:visible, textarea:visible').evaluateAll(es => es.map(e => {
      const id = e.id; const lab = id && document.querySelector(`label[for="${id}"]`);
      return `${e.type || e.tagName}:${(lab && lab.innerText.trim()) || e.name || e.placeholder || e.getAttribute('aria-label') || ''}`; }));
    const ctl = await controls(p); rec.controls = ctl.map(c => `${c.role}:${c.txt}${c.disabled ? ' (disabled)' : ''}`);
    const base = new Set(rec.text); const seenLab = new Set(); let n = 0;
    for (const c of ctl) {
      if (n >= MAXC) { rec.truncated = true; break; }
      const key = c.role + '|' + c.txt; if (seenLab.has(key)) continue; seenLab.add(key);
      if (c.zone === 'chrome') { const ck = url.split('/')[1].split('?')[0] + '|' + key; if (chromeDone.has(ck)) continue; chromeDone.add(ck); }
      if (c.disabled) { rec.clicks.push({ label: key, effect: 'DISABLED' }); continue; }
      n++;
      try {
        await load(p, url);
        const all = await controls(p); const same = all.filter(x => x.role + '|' + x.txt === key);
        const target = same[0]; if (!target) { rec.clicks.push({ label: key, effect: 'NOT FOUND AFTER RELOAD' }); continue; }
        await p.locator(SEL).nth(target.i).click({ timeout: 4000 });
        await p.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(400);
        const u = p.url().replace(BASE, '');
        const pop = (await p.locator('[role=dialog]:visible, [role=alertdialog]:visible, [role=listbox]:visible, [role=menu]:visible, [data-slot=popover-content]:visible, [data-slot=sheet-content]:visible, [data-sonner-toast]').allInnerTexts()).join(' / ');
        const now = lines(await p.locator('body').innerText()); const added = [...new Set(now.filter(x => !base.has(x)))];
        rec.clicks.push({ label: key, url: u !== rec.final ? u : undefined, popup: pop ? [...new Set(lines(pop))].join(' ¦ ').slice(0, 1500) : undefined, added: added.slice(0, 40).join(' ¦ ').slice(0, 1500) || undefined });
      } catch (e) { rec.clicks.push({ label: key, effect: 'ERR ' + e.message.split('\n')[0].slice(0, 120) }); }
    }
  } catch (e) { rec.error = e.message.split('\n')[0]; }
  await p.close(); return rec;
}
(async () => {
  const b = await chromium.launch(); const results = {}; let k = 0; const queue = [...pages];
  const worker = async () => { const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    while (queue.length) { const u = queue.shift(); const r = await explore(ctx, u); results[u] = r; k++;
      console.log(`[${k}/${pages.length}] ${u} controls=${(r.controls || []).length} clicks=${r.clicks.length}${r.error ? ' ERR ' + r.error : ''}`);
      fs.writeFileSync(OUT + '/explore-topup.json', JSON.stringify(results, null, 1)); }
    await ctx.close(); };
  await Promise.all(Array.from({ length: 6 }, worker));
  await b.close(); console.log('DONE');
})();
