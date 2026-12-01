// Deletes column N "User Story" from every module tab of the 2 masters + 6 milestone copies. Backs up values first.
const {S,BOOKS}=require('./lib');const fs=require('fs');const {isModuleTab}=require('../2026-11-23-milestones/classify');
const copies=require('../2026-11-23-milestones/copies.json');
const targets=[{b:'patient',id:BOOKS.patient,name:'Patient master'},{b:'provider',id:BOOKS.provider,name:'Provider master'},...copies.map(c=>({b:c.b,id:c.id,name:c.name}))];
const dry=process.argv.includes('--dry-run');
(async()=>{const backup={};
 for(const t of targets){const m=await S.get({spreadsheetId:t.id,fields:'sheets.properties(title,sheetId)'});
  const tabs=m.data.sheets.map(s=>s.properties).filter(p=>isModuleTab(t.b,p.title));
  const v=await S.values.batchGet({spreadsheetId:t.id,ranges:tabs.map(p=>`'${p.title}'!A1:N2000`)});const req=[];backup[t.name]={};
  tabs.forEach((p,i)=>{const rows=v.data.valueRanges[i].values||[];if(rows[0][13]!=='User Story')throw new Error(t.name+' / '+p.title+': N1 = '+rows[0][13]);
   backup[t.name][p.title]=rows.filter(r=>/^TS-/.test(r[0]||'')).map(r=>[r[0],r[13]||'']);
   req.push({deleteDimension:{range:{sheetId:p.sheetId,dimension:'COLUMNS',startIndex:13,endIndex:14}}})});
  if(!dry){await S.batchUpdate({spreadsheetId:t.id,requestBody:{requests:req}});
   const a=await S.values.batchGet({spreadsheetId:t.id,ranges:tabs.map(p=>`'${p.title}'!A1:P1`).concat(["'QA Dashboard'!B9"])});
   const hdrs=a.data.valueRanges.slice(0,-1).map(r=>r.values[0]);const bad=hdrs.filter(h=>h.includes('User Story')).length;
   console.log(t.name,'| tabs',tabs.length,'| still has User Story',bad,'| last col',hdrs[0].at(-1),'| dashboard',a.data.valueRanges.at(-1).values[0][0]);}
  else console.log(t.name,'tabs',tabs.length,'ok');
  if(t.name.endsWith('master'))fs.writeFileSync('user-story-column-backup-2026-11-23.json',JSON.stringify(backup,null,1));
 }})().catch(e=>{console.error('ERROR',e.message);process.exit(1)});
