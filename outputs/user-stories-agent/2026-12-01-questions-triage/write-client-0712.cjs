const fs=require('fs'),path=require('path');
const GD=path.resolve(__dirname,'../../../.gdrive-mcp');const {google:g}=require(GD+'/node_modules/googleapis');const k=JSON.parse(fs.readFileSync(GD+'/gcp-oauth.keys.json'));const c=k.installed||k.web;const auth=new g.auth.OAuth2(c.client_id,c.client_secret);auth.setCredentials(JSON.parse(fs.readFileSync(GD+'/.gdrive-server-credentials.json')));
const sh=g.sheets({version:'v4',auth}),ID='1CL2nt8cN8SGHpnaktleZG3-kWHKFn1BSGiaGJGjTNWw',SRC=245542543,DST=185800494,T="'07-12-2026'";
(async()=>{
 const cur=(await sh.spreadsheets.values.get({spreadsheetId:ID,range:T})).data.values||[];
 if(cur.length)throw new Error('tab is no longer empty: '+cur.length+' rows; nothing written');
 const rows=[['','Questions for Dr. Perez','Answers from Dr. Perez','Comments'],['']];const kind=['head','blank'];
 for(const [sec,qs] of require('./client-questions-0712.cjs')){rows.push([sec],['']);kind.push('sec','blank');qs.forEach((q,i)=>{rows.push([i+1,q]);kind.push('q')});rows.push(['']);kind.push('blank');}
 const meta=await sh.spreadsheets.get({spreadsheetId:ID,ranges:["'02-12-2026'!A1:D26"],fields:'sheets(properties,data(columnMetadata.pixelSize),merges)'});
 const widths=(meta.data.sheets[0].data[0].columnMetadata||[]).slice(0,4);
 const from={head:0,blank:1,sec:2,q:4};const rg=(id,r)=>({sheetId:id,startRowIndex:r,endRowIndex:r+1,startColumnIndex:0,endColumnIndex:4});
 const reqs=[...widths.map((w,i)=>({updateDimensionProperties:{range:{sheetId:DST,dimension:'COLUMNS',startIndex:i,endIndex:i+1},properties:{pixelSize:w.pixelSize},fields:'pixelSize'}})),
  ...kind.map((t,r)=>({copyPaste:{source:rg(SRC,from[t]),destination:rg(DST,r),pasteType:'PASTE_FORMAT'}}))];
 await sh.spreadsheets.batchUpdate({spreadsheetId:ID,requestBody:{requests:reqs}});
 await sh.spreadsheets.values.update({spreadsheetId:ID,range:T+'!A1',valueInputOption:'RAW',requestBody:{values:rows}});
 const qRows=kind.map((t,r)=>t==='q'?r:-1).filter(r=>r>=0);
 await sh.spreadsheets.batchUpdate({spreadsheetId:ID,requestBody:{requests:[
  {repeatCell:{range:{sheetId:DST,startRowIndex:0,endRowIndex:rows.length,startColumnIndex:1,endColumnIndex:4},cell:{userEnteredFormat:{wrapStrategy:'WRAP',verticalAlignment:'TOP'}},fields:'userEnteredFormat(wrapStrategy,verticalAlignment)'}},
  {autoResizeDimensions:{dimensions:{sheetId:DST,dimension:'ROWS',startIndex:0,endIndex:rows.length}}}]}});
 const back=(await sh.spreadsheets.values.get({spreadsheetId:ID,range:T})).data.values;
 const norm=a=>JSON.stringify(a.map(r=>r.map(String).join('|').replace(/\|+$/,'')));
 const want=rows.slice(0,back.length);
 console.log('questions',qRows.length,'| rows',back.length,'| verified',norm(back)===norm(want)&&rows.slice(back.length).every(r=>!r.join('')));
})().catch(e=>{console.error(e.message);process.exit(1)});
