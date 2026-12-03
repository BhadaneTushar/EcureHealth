// Log in to the QA Provider Portal as Super Admin and save storage state. Never prints credentials.
const path=require('path');const A=path.resolve(__dirname,'../../../automation');
require(A+'/node_modules/dotenv').config({path:A+'/.env'});
const {chromium}=require(A+'/node_modules/playwright');
const BASE='https://provider.qa.ecurahealth.com';
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:900}});const p=await ctx.newPage();
 await p.goto(BASE+'/sign-in');
 await p.locator('input[type=email], input[name*=email i]').first().fill(process.env.TEST_ADMIN_EMAIL);
 await p.locator('input[type=password]').first().fill(process.env.TEST_ADMIN_PASSWORD);
 await p.getByRole('button',{name:/sign ?in|log ?in|continue/i}).first().click();
 await p.waitForTimeout(0);
 const otp=p.locator('input[autocomplete=one-time-code], input[inputmode=numeric], input[maxlength="1"], input[maxlength="6"]');
 await otp.first().waitFor({timeout:20000}).catch(()=>{});
 console.log('after password:',p.url(),'| otp inputs:',await otp.count());
 await p.screenshot({path:__dirname+'/shots/00-otp.png'});
 const n=await otp.count(); const code=process.env.TEST_ADMIN_OTP||'123456';
 if(n===1) await otp.first().fill(code); else if(n>1){await otp.first().click();await p.keyboard.type(code);}
 const btn=p.getByRole('button',{name:/verify|continue|sign ?in|submit/i}).first();
 if(await btn.isEnabled().catch(()=>false)) await btn.click().catch(()=>{});
 await p.waitForURL(u=>!/sign-in|verify|otp/.test(u.toString()),{timeout:30000}).catch(()=>{});
 console.log('landed:',p.url());
 await p.screenshot({path:__dirname+'/shots/01-landing.png'});
 await ctx.storageState({path:__dirname+'/.auth-state.json'});
 await b.close();
})().catch(e=>{console.error('ERR',e.message.split('\n')[0]);process.exit(1)});
