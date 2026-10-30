const { chromium } = require('playwright');
const fs = require('fs'); const path = require('path');
const DIR = 'C:/Users/TTPL-LNVE16-0430/Desktop/Projects/EcuraHealth/project-docs/client-documents/03-prototypes/';
const OUT = __dirname + '/proto'; fs.mkdirSync(OUT, { recursive: true });
const files = ['ecura-slate','ecura-conditions','ecura-all-conditions','ecura-patient-portal','ecura-patient-messaging','ecura-physician-dashboard','ecura-message-center'];
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1440, height: 1000 } });
  pg.on('dialog', d => d.dismiss());
  for (const f of files) {
    await pg.goto('file:///' + DIR + f + '.html', { waitUntil: 'load' }).catch(e=>console.log(f, e.message));
    await pg.waitForTimeout(800);
    // textContent includes hidden screens; innerText = visible only
    const t = await pg.evaluate(() => document.body.innerText);
    const all = await pg.evaluate(() => { const c=document.body.cloneNode(true); c.querySelectorAll('script,style').forEach(e=>e.remove()); return c.textContent.replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n'); });
    fs.writeFileSync(path.join(OUT, f + '.visible.txt'), t);
    fs.writeFileSync(path.join(OUT, f + '.all.txt'), all);
  }
  await br.close();
})();
