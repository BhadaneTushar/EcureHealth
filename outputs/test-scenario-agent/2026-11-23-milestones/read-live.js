// read-only dump of both scenario workbooks (live)
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../../..');const G=path.resolve(root,'.gdrive-mcp');
const {google:g}=require(G+'/node_modules/googleapis');
const k=JSON.parse(fs.readFileSync(G+'/gcp-oauth.keys.json','utf8'));const c=k.installed||k.web;
const auth=new g.auth.OAuth2(c.client_id,c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(G+'/.gdrive-server-credentials.json','utf8')));g.options({auth});
const S=g.sheets('v4').spreadsheets;
const BOOKS={patient:'1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E',provider:'1KpkVX25emqO0ENOWQB590hhPUjxjHLNUwtqZLOenARw'};
(async()=>{const out={};
for(const [b,id] of Object.entries(BOOKS)){const m=await S.get({spreadsheetId:id,fields:'sheets.properties(title,sheetId)'});
 out[b]={id,tabs:[]};
 for(const s of m.data.sheets){const t=s.properties.title;
  const v=await S.values.get({spreadsheetId:id,range:`'${t}'!A1:N2000`});
  out[b].tabs.push({title:t,sheetId:s.properties.sheetId,rows:(v.data.values||[]).map((r,i)=>({row:i+1,c:r}))});}}
fs.writeFileSync(path.join(__dirname,'live-2026-11-23.json'),JSON.stringify(out));
for(const [b,o] of Object.entries(out))for(const t of o.tabs)console.log(b,'|',t.title,'|',t.rows.length);
})().catch(e=>{console.error(e.message);process.exit(1)});
