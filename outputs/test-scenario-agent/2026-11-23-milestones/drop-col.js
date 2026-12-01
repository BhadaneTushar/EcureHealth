// Removes column O "Milestone" from the six milestone COPIES only (never the master workbooks).
const {S,BOOKS}=require('./lib');const {isModuleTab}=require('./classify');
(async()=>{for(const c of require('./copies.json')){
 if(Object.values(BOOKS).includes(c.id))throw new Error('refusing master');
 const m=await S.get({spreadsheetId:c.id,fields:'sheets.properties(title,sheetId)'});
 const tabs=m.data.sheets.map(s=>s.properties).filter(p=>isModuleTab(c.b,p.title));
 const h=await S.values.batchGet({spreadsheetId:c.id,ranges:tabs.map(p=>`'${p.title}'!O1`)});
 const req=[];tabs.forEach((p,i)=>{const v=((h.data.valueRanges[i].values||[[]])[0]||[])[0];
  if(v!=='Milestone')throw new Error(c.name+' / '+p.title+': O1 is '+v);
  req.push({deleteDimension:{range:{sheetId:p.sheetId,dimension:'COLUMNS',startIndex:14,endIndex:15}}})});
 await S.batchUpdate({spreadsheetId:c.id,requestBody:{requests:req}});
 const a=await S.values.batchGet({spreadsheetId:c.id,ranges:tabs.map(p=>`'${p.title}'!A1:P1`).concat(["'QA Dashboard'!B9"])});
 const bad=a.data.valueRanges.slice(0,-1).filter(r=>{const x=r.values[0];return x.length!==14||x[13]!=='User Story'}).length;
 console.log(c.name,'| tabs',tabs.length,'| bad headers',bad,'| dashboard total',a.data.valueRanges.at(-1).values[0][0]);
}})().catch(e=>{console.error('ERROR',e.message);process.exit(1)});
