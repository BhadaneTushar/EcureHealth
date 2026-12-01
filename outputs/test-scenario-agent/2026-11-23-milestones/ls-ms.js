const {D}=require('./lib');
(async()=>{
 const sub=await D.files.list({q:`'1_O0Ozuo5e_zzOpfBk7BztKHlPg2uhD8I' in parents and trashed=false`,fields:'files(id,name,mimeType)'});
 for(const f of sub.data.files){console.log('#',f.name,f.id,f.mimeType);
  if(f.mimeType.includes('folder')){const r=await D.files.list({q:`'${f.id}' in parents and trashed=false`,fields:'files(id,name,mimeType,modifiedTime,lastModifyingUser(displayName))'});
   for(const x of r.data.files)console.log('   ',x.name,'|',x.id,'|',x.mimeType.split('.').pop(),'|',x.modifiedTime,'|',x.lastModifyingUser&&x.lastModifyingUser.displayName)}}
})();
