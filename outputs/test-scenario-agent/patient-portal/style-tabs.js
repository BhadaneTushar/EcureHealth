// Restyle the 10 module tabs to match the reference "Provider Portal Test Scenario" workbook module tabs.
const fs=require('fs'),path=require('path');
const G=path.resolve(process.argv[2],'.gdrive-mcp');
const {google:g}=require(G+'/node_modules/googleapis');
const k=JSON.parse(fs.readFileSync(G+'/gcp-oauth.keys.json','utf8'));const c=k.installed||k.web;
const a=new g.auth.OAuth2(c.client_id,c.client_secret);a.setCredentials(JSON.parse(fs.readFileSync(G+'/.gdrive-server-credentials.json','utf8')));g.options({auth:a});
const S=g.sheets('v4').spreadsheets;const ID='1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E';
const rgb=h=>({red:parseInt(h.slice(1,3),16)/255,green:parseInt(h.slice(3,5),16)/255,blue:parseInt(h.slice(5,7),16)/255});
const B={style:'SOLID',color:rgb('#000000')};const borders={top:B,bottom:B,left:B,right:B};
const W=[105,140,133,405,200,467,250,534,70,162,250,120,120,260,260]; // ref widths A-N (+ Sub-Module widened from 76), O = User Story
const CENTER=[0,2,8,9,11];
(async()=>{
const m=await S.get({spreadsheetId:ID,fields:'sheets(properties(title,sheetId),conditionalFormats)'});
const tabs=m.data.sheets.filter(s=>/^\d\d /.test(s.properties.title));
const vals=await S.values.batchGet({spreadsheetId:ID,ranges:tabs.map(s=>`'${s.properties.title}'!A1:B`)});
const req=[];
tabs.forEach((s,ti)=>{const sid=s.properties.sheetId;const rows=vals.data.valueRanges[ti].values||[];const n=rows.length;
 // remove conditional formats added earlier (reference uses dropdown chips only)
 for(let i=(s.conditionalFormats||[]).length-1;i>=0;i--)req.push({deleteConditionalFormatRule:{sheetId:sid,index:i}});
 const R=(r0,r1,c0,c1)=>({sheetId:sid,startRowIndex:r0,endRowIndex:r1,startColumnIndex:c0,endColumnIndex:c1});
 req.push({repeatCell:{range:R(0,n,0,15),cell:{userEnteredFormat:{textFormat:{fontFamily:'Verdana',fontSize:10},verticalAlignment:'MIDDLE',wrapStrategy:'WRAP',horizontalAlignment:'LEFT',borders,backgroundColor:rgb('#ffffff')}},fields:'userEnteredFormat(textFormat,verticalAlignment,wrapStrategy,horizontalAlignment,borders,backgroundColor)'}});
 CENTER.forEach(ci=>req.push({repeatCell:{range:R(0,n,ci,ci+1),cell:{userEnteredFormat:{horizontalAlignment:'CENTER'}},fields:'userEnteredFormat.horizontalAlignment'}}));
 req.push({repeatCell:{range:R(0,1,0,15),cell:{userEnteredFormat:{backgroundColor:rgb('#a4c2f4'),horizontalAlignment:'CENTER',textFormat:{fontFamily:'Verdana',fontSize:10,bold:true,foregroundColor:rgb('#000000')}}},fields:'userEnteredFormat(backgroundColor,horizontalAlignment,textFormat)'}});
 req.push({updateDimensionProperties:{range:{sheetId:sid,dimension:'ROWS',startIndex:0,endIndex:1},properties:{pixelSize:80},fields:'pixelSize'}});
 W.forEach((w,i)=>req.push({updateDimensionProperties:{range:{sheetId:sid,dimension:'COLUMNS',startIndex:i,endIndex:i+1},properties:{pixelSize:w},fields:'pixelSize'}}));
 rows.forEach((r,i)=>{if(i>0&&!r[0]&&r[1])req.push({repeatCell:{range:R(i,i+1,0,15),cell:{userEnteredFormat:{backgroundColor:rgb('#d9e1f2'),horizontalAlignment:'LEFT',textFormat:{fontFamily:'Verdana',fontSize:10,bold:true,foregroundColor:rgb('#1f4e79')}}},fields:'userEnteredFormat(backgroundColor,horizontalAlignment,textFormat)'}})});
 req.push({updateSheetProperties:{properties:{sheetId:sid,gridProperties:{frozenRowCount:1}},fields:'gridProperties.frozenRowCount'}});
});
await S.batchUpdate({spreadsheetId:ID,requestBody:{requests:req}});
console.log('Styled',tabs.length,'tabs;',req.length,'requests');
})().catch(e=>{console.error('ERROR',e.message);process.exit(1)});
