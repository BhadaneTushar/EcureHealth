const { chromium } = require('playwright'); const fs=require('fs');
const B='https://erica-khaki.vercel.app'; const out=__dirname+'/out/';
const [state,age,tag]=process.argv.slice(2);
(async()=>{ const b=await chromium.launch(); const page=await b.newPage({viewport:{width:1440,height:1000}});
  await page.goto(`${B}/visit/uti`, { waitUntil: 'networkidle' });
  await page.getByLabel('Legal first name').fill('Maria');
  await page.getByLabel('Legal last name').fill('Delgado');
  await page.getByLabel('Email address').fill('maria.delgado@example.com');
  await page.getByLabel('Mobile number').fill('(203) 555-0164');
  await page.getByText('Choose a state…').click();
  await page.getByRole('option', { name: state }).click();
  await page.getByText('Select…').first().click();
  await page.getByRole('option', { name: new RegExp('^'+age) }).click();
  if (await page.getByText('Select…').count()) { await page.getByText('Select…').first().click(); await page.getByRole('option', { name: 'Female' }).click(); }
  fs.writeFileSync(out+`hs_${tag}_pre.txt`,await page.locator('main').innerText().catch(()=>page.locator('body').innerText()));
  const btn=page.getByRole('button', { name: 'Check eligibility' }); console.log('btn disabled?', await btn.isDisabled());
  if(!(await btn.isDisabled())){ await btn.click(); await page.waitForLoadState('networkidle'); await page.waitForTimeout(800);}
  fs.writeFileSync(out+`hs_${tag}.txt`,page.url()+'\n'+await page.locator('body').innerText()); await page.screenshot({path:out+`hs_${tag}.png`,fullPage:true});
  await page.emulateMedia({media:'print'}); await page.screenshot({path:out+`hs_${tag}_print.png`,fullPage:true});
 await b.close(); })();
