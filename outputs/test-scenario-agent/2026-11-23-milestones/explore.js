const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../../..');const G=path.resolve(root,'.gdrive-mcp');
const {google:g}=require(G+'/node_modules/googleapis');
const k=JSON.parse(fs.readFileSync(G+'/gcp-oauth.keys.json','utf8'));const c=k.installed||k.web;
const auth=new g.auth.OAuth2(c.client_id,c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(G+'/.gdrive-server-credentials.json','utf8')));g.options({auth});
(async()=>{
 const D=g.drive('v3');
 const f=await D.files.list({q:"'1_O0Ozuo5e_zzOpfBk7BztKHlPg2uhD8I' in parents and trashed=false",fields:'files(id,name,mimeType,modifiedTime)',supportsAllDrives:true,includeItemsFromAllDrives:true});
 console.log('FOLDER:');for(const x of f.data.files)console.log(' ',x.id,x.mimeType.split('.').pop(),x.name,x.modifiedTime);
 const S=g.sheets('v4').spreadsheets;const id='1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
 const m=await S.get({spreadsheetId:id,fields:'properties.title,sheets.properties(title,sheetId)'});
 console.log('MILESTONE BOOK:',m.data.properties.title);
 const out={};
 for(const s of m.data.sheets){const t=s.properties.title;const v=await S.values.get({spreadsheetId:id,range:`'${t}'!A1:Z1000`});out[t]=v.data.values||[];console.log(' tab',s.properties.sheetId,t,out[t].length)}
 fs.writeFileSync('milestone-book.json',JSON.stringify(out,null,1));
})().catch(e=>{console.error(e.message);process.exit(1)});
