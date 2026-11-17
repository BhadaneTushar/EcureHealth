// Delete hidden column K (Automation Notes) and trailing blank rows on the 10 module tabs,
// then retarget Summary INDIRECT formulas (Status L:L -> K:K) and the QA Dashboard subtitle.
const fs=require('fs'),path=require('path');
const G=path.resolve(process.argv[2],'.gdrive-mcp');
const {google:g}=require(G+'/node_modules/googleapis');
const k=JSON.parse(fs.readFileSync(G+'/gcp-oauth.keys.json','utf8'));const c=k.installed||k.web;
const a=new g.auth.OAuth2(c.client_id,c.client_secret);a.setCredentials(JSON.parse(fs.readFileSync(G+'/.gdrive-server-credentials.json','utf8')));g.options({auth:a});
const S=g.sheets('v4').spreadsheets;const ID='1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E';
(async()=>{
const before=await S.values.batchGet({spreadsheetId:ID,ranges:["'Summary'!A2:AG2","'Summary'!A4:AG13","'QA Dashboard'!B3"],valueRenderOption:'FORMULA'});
const beforeVals=await S.values.get({spreadsheetId:ID,range:"'Summary'!A2:AG2"});
const m=await S.get({spreadsheetId:ID,fields:'sheets.properties(title,sheetId,gridProperties)'});
const tabs=m.data.sheets.map(s=>s.properties).filter(p=>/^\d\d /.test(p.title));
const hdr=await S.values.batchGet({spreadsheetId:ID,ranges:tabs.map(p=>`'${p.title}'!A1:O1`)});
const v=await S.values.batchGet({spreadsheetId:ID,ranges:tabs.map(p=>`'${p.title}'!A1:O`)});
const req=[];
tabs.forEach((p,i)=>{
 if((hdr.data.valueRanges[i].values[0]||[])[10]!=='Automation Notes')throw new Error(p.title+': column K is not Automation Notes');
 const used=(v.data.valueRanges[i].values||[]).length; // last non-empty row
 if(p.gridProperties.rowCount>used)req.push({deleteDimension:{range:{sheetId:p.sheetId,dimension:'ROWS',startIndex:used,endIndex:p.gridProperties.rowCount}}});
 req.push({deleteDimension:{range:{sheetId:p.sheetId,dimension:'COLUMNS',startIndex:10,endIndex:11}}});
 console.log(p.title.padEnd(36),'rows',p.gridProperties.rowCount,'->',used,' cols 15 -> 14');
});
await S.batchUpdate({spreadsheetId:ID,requestBody:{requests:req}});
const fix=f=>typeof f==='string'?f.split("'!L:L\"").join("'!K:K\""):f;
const rows=before.data.valueRanges[1].values.map(r=>r.map(fix));
const sub=(before.data.valueRanges[2].values||[['']])[0][0].replace('Status read from column L','Status read from column K');
await S.values.batchUpdate({spreadsheetId:ID,requestBody:{valueInputOption:'USER_ENTERED',data:[{range:"'Summary'!A4",values:rows},{range:"'QA Dashboard'!B3",values:[[sub]]}]}});
const after=await S.values.batchGet({spreadsheetId:ID,ranges:["'Summary'!A2:AG2","'QA Dashboard'!B9:P9"]});
console.log('Summary before:',JSON.stringify(beforeVals.data.values[0]));
console.log('Summary after :',JSON.stringify(after.data.valueRanges[0].values[0]));
console.log('Dashboard     :',JSON.stringify(after.data.valueRanges[1].values[0]));
})().catch(e=>{console.error('ERROR',e.message);process.exit(1)});
