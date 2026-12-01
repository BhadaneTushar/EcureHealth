const {D}=require('./lib');
async function walk(id,ind){const r=await D.files.list({q:`'${id}' in parents and trashed=false`,fields:'files(id,name,mimeType,modifiedTime,lastModifyingUser(displayName))',pageSize:100});
 for(const x of r.data.files){console.log(ind+x.name,'|',x.id,'|',x.mimeType.split('.').pop(),'|',x.modifiedTime,'|',x.lastModifyingUser&&x.lastModifyingUser.displayName);
  if(x.mimeType.includes('folder'))await walk(x.id,ind+'   ')}}
(async()=>{const p=await D.files.get({fileId:'1V4cY-OJBXdbF-OArrqSythWHekycmDHa',fields:'name,parents'});console.log('PARENT',p.data.name);await walk('1V4cY-OJBXdbF-OArrqSythWHekycmDHa','')})();
