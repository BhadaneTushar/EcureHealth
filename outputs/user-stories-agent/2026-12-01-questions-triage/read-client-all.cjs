const fs=require('fs'),path=require('path');
const GD=path.resolve(__dirname,'../../../.gdrive-mcp');const {google:g}=require(GD+'/node_modules/googleapis');const k=JSON.parse(fs.readFileSync(GD+'/gcp-oauth.keys.json'));const c=k.installed||k.web;const auth=new g.auth.OAuth2(c.client_id,c.client_secret);auth.setCredentials(JSON.parse(fs.readFileSync(GD+'/.gdrive-server-credentials.json')));
const sh=g.sheets({version:'v4',auth}),ID='1CL2nt8cN8SGHpnaktleZG3-kWHKFn1BSGiaGJGjTNWw';
(async()=>{const m=await sh.spreadsheets.get({spreadsheetId:ID,fields:'sheets.properties'});console.log(m.data.sheets.map(s=>s.properties.title+' gid='+s.properties.sheetId).join(' | '));
const t=m.data.sheets.find(s=>s.properties.sheetId===245542543).properties.title;
const rows=(await sh.spreadsheets.values.get({spreadsheetId:ID,range:`'${t}'`})).data.values||[];
fs.writeFileSync(__dirname+'/client-tab-latest.json',JSON.stringify(rows,null,1));
console.log('rows',rows.length);rows.forEach((r,i)=>console.log('R'+(i+1)+' '+r.map(x=>x.replace(/\n/g,' / ')).join(' || ')))})().catch(e=>{console.error(e.message);process.exit(1)});
