const {D}=require('./lib');
(async()=>{
 for(const q of ["name contains 'Milestone'","name contains 'Release Note'","name contains 'Known Bug'","name contains 'Known bug'"]){
  const r=await D.files.list({q:q+" and trashed=false",fields:'files(id,name,mimeType,parents,modifiedTime,lastModifyingUser(displayName))',pageSize:50});
  console.log('==',q);for(const x of r.data.files)console.log('  ',x.name,'|',x.id,'|',x.mimeType.split('.').pop(),'| parent',x.parents,'|',x.modifiedTime,'|',x.lastModifyingUser&&x.lastModifyingUser.displayName)}
})();
