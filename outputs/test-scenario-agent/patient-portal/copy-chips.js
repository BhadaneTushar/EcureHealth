// Copy the user's chip dropdowns from '03 Location & Pharmacy' row 3 (C, I, J, L) to every scenario row
// (and trailing blank rows) of all 10 module tabs. Divider rows get no dropdowns.
const fs=require('fs'),path=require('path');
const G=path.resolve(process.argv[2],'.gdrive-mcp');
const {google:g}=require(G+'/node_modules/googleapis');
const k=JSON.parse(fs.readFileSync(G+'/gcp-oauth.keys.json','utf8'));const c=k.installed||k.web;
const a=new g.auth.OAuth2(c.client_id,c.client_secret);a.setCredentials(JSON.parse(fs.readFileSync(G+'/.gdrive-server-credentials.json','utf8')));g.options({auth:a});
const S=g.sheets('v4').spreadsheets;const ID='1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E';
const SRC_TAB='03 Location & Pharmacy',SRC_ROW=2; // 0-based row index of sheet row 3
const COLS=[2,8,9,11];
(async()=>{
const m=await S.get({spreadsheetId:ID,fields:'sheets.properties(title,sheetId,gridProperties.rowCount)'});
const tabs=m.data.sheets.map(s=>s.properties).filter(p=>/^\d\d /.test(p.title));
const src=tabs.find(p=>p.title===SRC_TAB).sheetId;
const v=await S.values.batchGet({spreadsheetId:ID,ranges:tabs.map(p=>`'${p.title}'!A1:B`)});
const req=[];let cells=0;
tabs.forEach((p,ti)=>{const rows=v.data.valueRanges[ti].values||[];const total=p.gridProperties.rowCount;
 const isDiv=i=>{const r=rows[i]||[];return !r[0]&&r[1]};
 // runs of non-divider rows from row index 1 to grid end
 let start=null;const runs=[];
 for(let i=1;i<=total;i++){const ok=i<total&&!isDiv(i);if(ok&&start===null)start=i;if(!ok&&start!==null){runs.push([start,i]);start=null}}
 // clear validation on divider rows
 rows.forEach((r,i)=>{if(i>0&&isDiv(i))req.push({setDataValidation:{range:{sheetId:p.sheetId,startRowIndex:i,endRowIndex:i+1,startColumnIndex:0,endColumnIndex:15}}})});
 for(const [s,e] of runs)for(const col of COLS){cells+=e-s;req.push({copyPaste:{
  source:{sheetId:src,startRowIndex:SRC_ROW,endRowIndex:SRC_ROW+1,startColumnIndex:col,endColumnIndex:col+1},
  destination:{sheetId:p.sheetId,startRowIndex:s,endRowIndex:e,startColumnIndex:col,endColumnIndex:col+1},
  pasteType:'PASTE_DATA_VALIDATION'}})}
});
await S.batchUpdate({spreadsheetId:ID,requestBody:{requests:req}});
console.log('Applied to',tabs.length,'tabs,',cells,'cells,',req.length,'requests');
})().catch(e=>{console.error('ERROR',e.message);process.exit(1)});
