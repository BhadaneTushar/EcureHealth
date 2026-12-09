const fs=require('fs'),path=require('path');
const GD=path.resolve(__dirname,'../../../.gdrive-mcp');const {google:g}=require(GD+'/node_modules/googleapis');const k=JSON.parse(fs.readFileSync(GD+'/gcp-oauth.keys.json'));const c=k.installed||k.web;const auth=new g.auth.OAuth2(c.client_id,c.client_secret);auth.setCredentials(JSON.parse(fs.readFileSync(GD+'/.gdrive-server-credentials.json')));
const sh=g.sheets({version:'v4',auth}),ID='1_f84ywG77nxDPNBlXyrcqcAyKoe8jM6EQLn1Ykufse0';
(async()=>{const m=await sh.spreadsheets.get({spreadsheetId:ID,fields:'sheets.properties'});const out={};
for(const s of m.data.sheets){const p=s.properties;const rows=(await sh.spreadsheets.values.get({spreadsheetId:ID,range:`'${p.title}'!A1:Z400`})).data.values||[];out[p.title]={sheetId:p.sheetId,rows};
console.log('## '+p.title,p.sheetId,'rows',rows.length-1,'header',JSON.stringify(rows[0]),'maxCols',Math.max(...rows.map(r=>r.length)));
if(process.argv[2])rows.slice(1).forEach(r=>console.log(r[0]+' | '+(r[1]||'').split('\n').length+'q | '+(r[2]||'').replace(/\n/g,' // ').slice(0,150)));}
fs.writeFileSync(__dirname+'/tabs-backup-before-merge.json',JSON.stringify(out,null,1));})().catch(e=>{console.error(e.message);process.exit(1)});
