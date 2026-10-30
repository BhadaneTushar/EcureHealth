const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const BASE = 'https://erica-khaki.vercel.app';
const out = path.join(__dirname, 'capture');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const routes = new Set(['/','/conditions','/conditions?type=refill','/categories','/coming-soon?condition=ed','/physician-credentials','/sign-in','/visit','/visit/uti','/visit/htn-refill','/visit/worknote','/conditions/worknote','/portal','/portal/account','/portal/messages','/portal/messages?new=1','/portal/messages?thread=th-1','/portal/payments','/portal/prescriptions','/portal/visit?step=identity','/portal/visits','/portal/visits?visit=EH-20250903-0412','/portal/visits?visit=EH-20260618-0733','/physician','/physician/cases/EH-Q-1001','/physician/cases/EH-Q-1010','/physician/messages','/physician/patients','/admin']);
  await p.goto(BASE + '/');
  for (const h of await p.$$eval('a', as => as.map(a => a.getAttribute('href')))) if (h && h.startsWith('/') && !h.includes('#')) routes.add(h);
  const idx = [];
  for (const r of routes) {
    const name = (r === '/' ? 'home' : r.slice(1)).replace(/[\/?=&]/g, '_');
    try {
      const res = await p.goto(BASE + r, { waitUntil: 'networkidle' });
      const text = await p.evaluate(() => document.body.innerText);
      const title = await p.title();
      const extra = await p.evaluate(() => ({
        inputs: [...document.querySelectorAll('input,select,textarea')].map(e => `${e.tagName} type=${e.type||''} name=${e.name||''} placeholder=${e.placeholder||''} required=${e.required} aria-label=${e.getAttribute('aria-label')||''}`),
        buttons: [...document.querySelectorAll('button')].map(e => e.innerText.trim() || e.getAttribute('aria-label') || '').filter(Boolean),
        links: [...document.querySelectorAll('a')].map(a => `${a.innerText.trim().replace(/\s+/g,' ')} -> ${a.getAttribute('href')}`)
      }));
      fs.writeFileSync(path.join(out, name + '.txt'), `URL: ${p.url()}\nSTATUS: ${res && res.status()}\nTITLE: ${title}\n\n${text}\n\n--- INPUTS ---\n${extra.inputs.join('\n')}\n--- BUTTONS ---\n${[...new Set(extra.buttons)].join('\n')}\n--- LINKS ---\n${[...new Set(extra.links)].join('\n')}\n`);
      await p.screenshot({ path: path.join(out, name + '.png'), fullPage: true });
      idx.push(`${r}\t${res && res.status()}\t${p.url().replace(BASE,'')}\t${name}`);
    } catch (e) { idx.push(`${r}\tERROR ${e.message.split('\n')[0]}`); }
  }
  fs.writeFileSync(path.join(out, '_index.tsv'), idx.join('\n'));
  await b.close();
})();
