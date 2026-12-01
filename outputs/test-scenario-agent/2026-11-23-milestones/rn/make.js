const path=require('path'),fs=require('fs');const {D}=require('../lib');
const root=path.resolve(__dirname,'../../../..');const G=path.resolve(root,'.gdrive-mcp');
const {google:g}=require(G+'/node_modules/googleapis');const Docs=g.docs('v1');
const RN='1fa5t4qqyexXLfIP6y-6xR1RJk3zuB7BJxNf-0lcXJRE',KI='1lIvhVU03KN0vxMulROAVImy7F3ghqQeFVuRTcetJgKs';
const F={2:'1S0SE9PORBwtB4rfFPtAv1ZtBHTlRzoF1',3:'1FqDKRlk1kCdalO04cSfWo15sgxJi1zP3'};
(async()=>{const out=[];
 for(const n of [2,3]){
  const ex=await D.files.list({q:`'${F[n]}' in parents and trashed=false and (name contains 'Release_Notes' or name contains 'Known_Issues')`,fields:'files(id,name)'});
  if(ex.data.files.length){console.log('M'+n,'already has',ex.data.files);continue}
  const d=await D.files.copy({fileId:RN,requestBody:{name:`EcuraHealth_Release_Notes_M${n}`,parents:[F[n]]},fields:'id,name'});
  const r=await Docs.documents.batchUpdate({documentId:d.data.id,requestBody:{requests:[
   ['Release_Notes_M1',`Release_Notes_M${n}`],['Milestone 1',`Milestone ${n}`]].map(([a,b])=>({replaceAllText:{containsText:{text:a,matchCase:true},replaceText:b}}))}});
  const k=await D.files.copy({fileId:KI,requestBody:{name:'EcuraHealth_Known_Issues',parents:[F[n]]},fields:'id,name'});
  out.push({M:n,doc:d.data.id,sheet:k.data.id,replaced:r.data.replies.map(x=>x.replaceAllText.occurrencesChanged||0)});
 }
 fs.writeFileSync(__dirname+'/created.json',JSON.stringify(out,null,1));console.log(JSON.stringify(out));
})();
