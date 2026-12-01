const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../../..');const G=path.resolve(root,'.gdrive-mcp');
const {google:g}=require(G+'/node_modules/googleapis');
const k=JSON.parse(fs.readFileSync(G+'/gcp-oauth.keys.json','utf8'));const c=k.installed||k.web;
const auth=new g.auth.OAuth2(c.client_id,c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(G+'/.gdrive-server-credentials.json','utf8')));g.options({auth});
module.exports={S:g.sheets('v4').spreadsheets,D:g.drive('v3'),BOOKS:{patient:'1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E',provider:'1KpkVX25emqO0ENOWQB590hhPUjxjHLNUwtqZLOenARw'}};
