const {S,D}=require('../lib');const fs=require('fs');
(async()=>{
 const t=await D.files.export({fileId:'1fa5t4qqyexXLfIP6y-6xR1RJk3zuB7BJxNf-0lcXJRE',mimeType:'text/plain'});
 fs.writeFileSync(__dirname+'/m1-release-notes.txt',t.data);
 const s=await S.get({spreadsheetId:'1lIvhVU03KN0vxMulROAVImy7F3ghqQeFVuRTcetJgKs',fields:'sheets(properties(title,sheetId,gridProperties))'});
 const out={};for(const sh of s.data.sheets){const v=await S.values.get({spreadsheetId:'1lIvhVU03KN0vxMulROAVImy7F3ghqQeFVuRTcetJgKs',range:`'${sh.properties.title}'`});out[sh.properties.title]={props:sh.properties,values:v.data.values}}
 fs.writeFileSync(__dirname+'/m1-known-issues.json',JSON.stringify(out,null,1));
 console.log(Object.keys(out).map(k=>k+': '+(out[k].values||[]).length+' rows').join('\n'));
})();
