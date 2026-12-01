// node trim.js <book> <copyId> <M1|M2|M3> [--dry-run] : trims a COPY of a scenario workbook to one milestone.
const {S,BOOKS}=require('./lib');const {milestone,isModuleTab}=require('./classify');
const [book,id,M]=process.argv.slice(2);const dry=process.argv.includes('--dry-run');
if(Object.values(BOOKS).includes(id))throw new Error('refusing to trim a LIVE workbook');
const block=(t)=>`IFERROR(FILTER(HSTACK(IF(LEN('${t}'!A2:A),"${t}"),'${t}'!A2:A,'${t}'!B2:B,'${t}'!C2:C,'${t}'!I2:I,'${t}'!J2:J,IF(LEN(TRIM('${t}'!K2:K)),TRIM('${t}'!K2:K),"Not Run"),'${t}'!D2:D,'${t}'!L2:L),LEN(TRIM('${t}'!A2:A))),"")`;
const PRE='=ARRAYFORMULA(IFERROR(LET(d,IFNA(VSTACK(',POST='),""),FILTER(d,INDEX(d,,1)<>"")),""))';
(async()=>{
 const meta=await S.get({spreadsheetId:id,fields:'properties.title,sheets.properties(title,sheetId)'});
 const all=meta.data.sheets.map(s=>s.properties);const mods=all.filter(p=>isModuleTab(book,p.title));
 const vr=await S.values.batchGet({spreadsheetId:id,ranges:mods.map(p=>`'${p.title}'!A1:O2000`)});
 const keepTabs=[],dropTabs=[],rowDeletes=[];let kept=0;
 mods.forEach((p,i)=>{const rows=vr.data.valueRanges[i].values||[];const del=[];let div=null,divHas=false;let any=0;
  const closeDiv=()=>{if(div!==null&&!divHas)del.push(div)};
  rows.forEach((r,j)=>{if(j===0)return;const isTS=/^TS-/.test(r[0]||'');
   if(!isTS){if((r||[]).some(x=>x)){closeDiv();div=j;divHas=false}return}
   const m=milestone(book,p.title,r);if(m===M||m==='All'){divHas=true;any++}else del.push(j)});
  closeDiv();
  if(!any)dropTabs.push(p);else{keepTabs.push(p);kept+=any;if(del.length)rowDeletes.push({p,del})}});
 // Summary + dashboard
 const sv=await S.values.batchGet({spreadsheetId:id,ranges:["'Summary'!A1:N30","'_dash_calc'!A2","'QA Dashboard'!B2:B3"],valueRenderOption:'FORMULA'});
 const sum=sv.data.valueRanges[0].values;const hdrRow=sum.findIndex(r=>r.includes('Sheet Name'));const nc=sum[hdrRow].indexOf('Sheet Name');
 const dropNames=new Set(dropTabs.map(p=>p.title));const sumDel=[];sum.forEach((r,j)=>{if(j>hdrRow&&dropNames.has(r[nc]))sumDel.push(j)});
 const old=sv.data.valueRanges[1].values[0][0];const oldTabs=[...new Set([...old.matchAll(/IF\(LEN\('([^']+)'!A2:A\)/g)].map(m=>m[1]))];
 if(PRE+oldTabs.map(block).join(',')+POST!==old)throw new Error('dash formula pattern mismatch');
 const dash=PRE+keepTabs.map(p=>p.title).map(block).join(',')+POST;
 const [b2,b3]=sv.data.valueRanges[2].values.map(r=>r[0]);const mn=M.replace('M','Milestone ');
 const nb2=b2.includes(mn)?b2:b2+' – '+mn;const nb3=b3.replace(/Live view of \d+ module tabs/,`Live view of ${keepTabs.length} module tabs (${mn} scope)`);
 console.log(book,M,'keep tabs',keepTabs.map(p=>p.title).join(', '));console.log('  drop tabs',dropTabs.map(p=>p.title).join(', ')||'-');
 console.log('  row deletes',rowDeletes.map(x=>x.p.title+':'+x.del.length).join(', ')||'-','| scenarios kept',kept,'| summary rows del',sumDel.length);
 if(dry)return;
 await S.values.batchUpdate({spreadsheetId:id,requestBody:{valueInputOption:'USER_ENTERED',data:[{range:"'_dash_calc'!A2",values:[[dash]]},{range:"'QA Dashboard'!B2",values:[[nb2]]},{range:"'QA Dashboard'!B3",values:[[nb3]]}]}});
 const sumSid=all.find(p=>p.title==='Summary').sheetId;const req=[];
 const ranges=(sid,idx)=>{const out=[];idx.sort((a,b)=>b-a).forEach(j=>{const l=out[out.length-1];if(l&&l.s===j+1)l.s=j;else out.push({s:j,e:j+1})});return out.map(r=>({deleteDimension:{range:{sheetId:sid,dimension:'ROWS',startIndex:r.s,endIndex:r.e}}}))};
 req.push(...ranges(sumSid,sumDel));
 dropTabs.forEach(p=>req.push({deleteSheet:{sheetId:p.sheetId}}));
 rowDeletes.forEach(({p,del})=>req.push(...ranges(p.sheetId,del)));
 if(req.length)await S.batchUpdate({spreadsheetId:id,requestBody:{requests:req}});
 // verify
 const m2=await S.get({spreadsheetId:id,fields:'sheets.properties.title'});const t2=m2.data.sheets.map(s=>s.properties.title).filter(t=>isModuleTab(book,t));
 const v2=await S.values.batchGet({spreadsheetId:id,ranges:t2.map(t=>`'${t}'!A1:O2000`)});let n=0,bad=0;
 t2.forEach((t,i)=>(v2.data.valueRanges[i].values||[]).forEach(r=>{if(/^TS-/.test(r[0]||'')){n++;if(!(r[14]===M||r[14]==='All'))bad++}}));
 await new Promise(r=>setTimeout(r,3000));
 const d=await S.values.batchGet({spreadsheetId:id,ranges:["'QA Dashboard'!B9","'Summary'!A2:L2"]});
 console.log('  verify: scenarios',n,'off-milestone',bad,'| dashboard total',JSON.stringify(d.data.valueRanges[0].values),'| summary',JSON.stringify(d.data.valueRanges[1].values));
 if(bad||n!==kept)process.exit(1);
})().catch(e=>{console.error('ERROR',e.message);process.exit(1)});
