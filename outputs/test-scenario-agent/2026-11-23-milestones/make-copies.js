const {S,D,BOOKS}=require('./lib');const fs=require('fs');
const PARENT='1_O0Ozuo5e_zzOpfBk7BztKHlPg2uhD8I';
const NAMES={patient:'Patient Portal Test Scenario',provider:'Provider Portal Test Scenario'};
(async()=>{
 const f=await D.files.list({q:`'${PARENT}' in parents and trashed=false and mimeType='application/vnd.google-apps.folder'`,fields:'files(id,name)'});
 const folders={};for(const x of f.data.files)folders[x.name]=x.id;
 if(!folders['Milestone 3']){const r=await D.files.create({requestBody:{name:'Milestone 3',mimeType:'application/vnd.google-apps.folder',parents:[PARENT]},fields:'id'});folders['Milestone 3']=r.data.id;console.log('created Milestone 3 folder',r.data.id)}
 const out=[];
 for(const n of [1,2,3]){const fid=folders['Milestone '+n];
  for(const b of ['patient','provider']){const name=`${NAMES[b]} – Milestone ${n}`;
   const ex=await D.files.list({q:`'${fid}' in parents and trashed=false and name='${name}'`,fields:'files(id)'});
   if(ex.data.files.length)throw new Error('already exists: '+name);
   const c=await D.files.copy({fileId:BOOKS[b],requestBody:{name,parents:[fid]},fields:'id'});out.push({b,M:'M'+n,id:c.data.id,name});console.log('copied',name,c.data.id)}}
 fs.writeFileSync('copies.json',JSON.stringify(out,null,1));
})().catch(e=>{console.error('ERROR',e.message);process.exit(1)});
