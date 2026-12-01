// Adds column O "Milestone" (dropdown M1/M2/M3/All) to every module tab of a workbook. Writes ONLY column O.
const {S,BOOKS}=require('./lib');const {milestone,isModuleTab}=require('./classify');
const book=process.argv[2];const a3=process.argv[3];const id=(a3&&!a3.startsWith('--'))?a3:BOOKS[book];const dry=process.argv.includes('--dry-run');
(async()=>{
 const meta=await S.get({spreadsheetId:id,fields:'sheets.properties(title,sheetId,gridProperties)'});
 const tabs=meta.data.sheets.map(s=>s.properties).filter(p=>isModuleTab(book,p.title));
 const vr=await S.values.batchGet({spreadsheetId:id,ranges:tabs.map(p=>`'${p.title}'!A1:O2000`)});
 const req=[],data=[];const counts={};
 tabs.forEach((p,i)=>{const rows=vr.data.valueRanges[i].values||[];
  if((rows[0]||[])[0]!=='Scenario ID')throw new Error(p.title+': unexpected header');
  if(rows[0][14]&&rows[0][14]!=='Milestone')throw new Error(p.title+': column O already used: '+rows[0][14]);
  const sid=p.sheetId,n=rows.length;
  if(p.gridProperties.columnCount<15)req.push({appendDimension:{sheetId:sid,dimension:'COLUMNS',length:15-p.gridProperties.columnCount}});
  req.push({copyPaste:{source:{sheetId:sid,startRowIndex:0,endRowIndex:n,startColumnIndex:13,endColumnIndex:14},destination:{sheetId:sid,startRowIndex:0,endRowIndex:n,startColumnIndex:14,endColumnIndex:15},pasteType:'PASTE_FORMAT'}});
  req.push({updateDimensionProperties:{range:{sheetId:sid,dimension:'COLUMNS',startIndex:14,endIndex:15},properties:{pixelSize:100},fields:'pixelSize'}});
  data.push({range:`'${p.title}'!O1`,values:[['Milestone']]});
  rows.forEach((r,j)=>{if(!/^TS-/.test(r[0]||''))return;const m=milestone(book,p.title,r);if(!m)throw new Error('unmapped '+r[0]);
   counts[m]=(counts[m]||0)+1;data.push({range:`'${p.title}'!O${j+1}`,values:[[m]]});
   req.push({setDataValidation:{range:{sheetId:sid,startRowIndex:j,endRowIndex:j+1,startColumnIndex:14,endColumnIndex:15},rule:{condition:{type:'ONE_OF_LIST',values:['M1','M2','M3','All'].map(v=>({userEnteredValue:v}))},strict:true,showCustomUi:true}}});
   req.push({repeatCell:{range:{sheetId:sid,startRowIndex:j,endRowIndex:j+1,startColumnIndex:14,endColumnIndex:15},cell:{userEnteredFormat:{horizontalAlignment:'CENTER'}},fields:'userEnteredFormat.horizontalAlignment'}});
  });});
 console.log(book,id,'tabs',tabs.length,'counts',counts,'requests',req.length,'cells',data.length);
 if(dry)return;
 await S.batchUpdate({spreadsheetId:id,requestBody:{requests:req}});
 await S.values.batchUpdate({spreadsheetId:id,requestBody:{valueInputOption:'RAW',data}});
 // verify
 const v2=await S.values.batchGet({spreadsheetId:id,ranges:tabs.map(p=>`'${p.title}'!A1:O2000`)});let bad=0;const c2={};
 tabs.forEach((p,i)=>(v2.data.valueRanges[i].values||[]).forEach(r=>{if(/^TS-/.test(r[0]||'')){const m=milestone(book,p.title,r);if(r[14]!==m)bad++;c2[r[14]]=(c2[r[14]]||0)+1}}));
 console.log('verify',c2,'mismatches',bad);if(bad)process.exit(1);
})().catch(e=>{console.error('ERROR',e.message);process.exit(1)});
