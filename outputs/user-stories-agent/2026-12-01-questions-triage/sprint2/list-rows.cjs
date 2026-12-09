const fs=require('fs'),path=require('path');
const GD=path.resolve(__dirname,'../../../../.gdrive-mcp');const {google:g}=require(GD+'/node_modules/googleapis');const k=JSON.parse(fs.readFileSync(GD+'/gcp-oauth.keys.json'));const c=k.installed||k.web;const auth=new g.auth.OAuth2(c.client_id,c.client_secret);auth.setCredentials(JSON.parse(fs.readFileSync(GD+'/.gdrive-server-credentials.json')));
const sh=g.sheets({version:'v4',auth}),ID='1_f84ywG77nxDPNBlXyrcqcAyKoe8jM6EQLn1Ykufse0';
(async()=>{const rows=(await sh.spreadsheets.values.get({spreadsheetId:ID,range:"'Sprint 2'!A1:C400"})).data.values;
fs.writeFileSync(__dirname+'/sprint2-tab-2026-12-07-b.json',JSON.stringify(rows,null,1));
const pend=new Set(fs.readFileSync(__dirname+'/jira-pending2.txt','utf8').split(/\s+/));
console.log('rows',rows.length-1);console.log('NOT in pending:',rows.slice(1).filter(r=>!pend.has(r[0])).map(r=>{const a=(r[2]||'').split('\n').filter(l=>/^\d+\./.test(l));return r[0]+'(answered '+a.filter(l=>!/^\d+\.\s*Open:/.test(l)).length+', open '+a.filter(l=>/^\d+\.\s*Open:/.test(l)).length+', q '+(r[1]||'').split('\n').filter(l=>/^\d+\./.test(l)).length+')'}).join(' '));
console.log('pending not in sheet:',[...pend].filter(x=>x&&!rows.some(r=>r[0]===x)).join(' '));})();
