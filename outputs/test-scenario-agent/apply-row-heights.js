// Apply the user's row heights from Patient Portal '01 Website Flow' (header 33, scenario rows 107, divider rows 60)
// to every module tab ("NN ...") in the Patient Portal and Provider Portal scenario workbooks.
const fs=require('fs'),path=require('path');
const G=path.resolve(process.argv[2],'.gdrive-mcp');
const {google:g}=require(G+'/node_modules/googleapis');
const k=JSON.parse(fs.readFileSync(G+'/gcp-oauth.keys.json','utf8'));const c=k.installed||k.web;
const a=new g.auth.OAuth2(c.client_id,c.client_secret);a.setCredentials(JSON.parse(fs.readFileSync(G+'/.gdrive-server-credentials.json','utf8')));g.options({auth:a});
const S=g.sheets('v4').spreadsheets;
const BOOKS={patient:'1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E',provider:'1KpkVX25emqO0ENOWQB590hhPUjxjHLNUwtqZLOenARw'};
const H={header:33,row:107,divider:60};
(async()=>{for(const [name,ID] of Object.entries(BOOKS)){
 const m=await S.get({spreadsheetId:ID,fields:'sheets.properties(title,sheetId)'});
 const tabs=m.data.sheets.map(s=>s.properties).filter(p=>/^\d\d /.test(p.title));
 const v=await S.values.batchGet({spreadsheetId:ID,ranges:tabs.map(p=>`'${p.title}'!A1:B`)});
 const req=[];
 tabs.forEach((p,i)=>{const rows=v.data.valueRanges[i].values||[];
  const set=(s,e,px)=>req.push({updateDimensionProperties:{range:{sheetId:p.sheetId,dimension:'ROWS',startIndex:s,endIndex:e},properties:{pixelSize:px},fields:'pixelSize'}});
  set(0,1,H.header);
  // runs of same kind to keep request count low
  let s=1;for(let j=1;j<=rows.length;j++){const kind=j<rows.length?(rows[j][0]?'row':'divider'):null;const prev=rows[j-1]&&rows[j-1][0]?'row':'divider';
   if(j===rows.length||kind!==prev){set(s,j,H[prev]);s=j}}
 });
 await S.batchUpdate({spreadsheetId:ID,requestBody:{requests:req}});
 console.log(name,':',tabs.length,'tabs,',req.length,'requests');}
})().catch(e=>{console.error('ERROR',e.message);process.exit(1)});
