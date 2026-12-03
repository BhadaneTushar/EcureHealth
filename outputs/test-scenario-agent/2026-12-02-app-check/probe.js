const path=require('path');const A=path.resolve(__dirname,'../../../automation');
const {chromium}=require(A+'/node_modules/playwright');const BASE='https://provider.qa.ecurahealth.com';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({storageState:__dirname+'/.auth-state.json',viewport:{width:1440,height:900}});const p=await ctx.newPage();
 const routes=process.argv.slice(2).map(r=>'/'+r.replace(/^root$/,''));
 p.on('response',r=>{const u=r.url();if(/\/api\/|graphql|amazonaws|\.qa\.ecurahealth\.com\/(?!assets|_next|static)/.test(u)&&r.request().resourceType().match(/fetch|xhr/))console.log('  ',r.status(),r.request().method(),u.replace(/\?.*/,'').slice(0,110));});
 p.on('requestfailed',r=>{if(r.resourceType().match(/fetch|xhr/))console.log('   FAILED',r.url().slice(0,110),r.failure()?.errorText)});
 p.on('console',m=>{if(m.type()==='error')console.log('   console.error:',m.text().slice(0,150))});
 for(const r of routes){console.log('==',r);await p.goto(BASE+r);await p.waitForTimeout(12000);
  console.log('  main text:',(await p.locator('main').innerText().catch(()=>'' )).replace(/\s+/g,' ').slice(0,300));
  await p.screenshot({path:__dirname+'/shots/probe'+r.replace(/\W+/g,'_')+'.png'});}
 await b.close();})();
