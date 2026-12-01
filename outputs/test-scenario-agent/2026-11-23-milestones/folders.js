const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../../..');const G=path.resolve(root,'.gdrive-mcp');
const {google:g}=require(G+'/node_modules/googleapis');
const k=JSON.parse(fs.readFileSync(G+'/gcp-oauth.keys.json','utf8'));const c=k.installed||k.web;
const auth=new g.auth.OAuth2(c.client_id,c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(G+'/.gdrive-server-credentials.json','utf8')));g.options({auth});
(async()=>{const D=g.drive('v3');
for(const id of ['1xLSjYaDYKIbOPJOavxM0YhUZcu6-MRDp','1S0SE9PORBwtB4rfFPtAv1ZtBHTlRzoF1']){
 const f=await D.files.list({q:`'${id}' in parents and trashed=false`,fields:'files(id,name,mimeType)'});console.log(id,JSON.stringify(f.data.files))}})();
