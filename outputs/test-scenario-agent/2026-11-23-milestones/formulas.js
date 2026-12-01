const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'../../..');const G=path.resolve(root,'.gdrive-mcp');
const {google:g}=require(G+'/node_modules/googleapis');
const k=JSON.parse(fs.readFileSync(G+'/gcp-oauth.keys.json','utf8'));const c=k.installed||k.web;
const auth=new g.auth.OAuth2(c.client_id,c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(G+'/.gdrive-server-credentials.json','utf8')));g.options({auth});
const S=g.sheets('v4').spreadsheets;
(async()=>{const id='1KpkVX25emqO0ENOWQB590hhPUjxjHLNUwtqZLOenARw';
for(const r of ["'_dash_calc'!A1:P3","'QA Dashboard'!A1:N20","'Summary'!A1:L5"]){
 const v=await S.values.get({spreadsheetId:id,range:r,valueRenderOption:'FORMULA'});console.log('==',r);(v.data.values||[]).forEach((x,i)=>x.forEach((y,j)=>{if(String(y).startsWith('='))console.log(i+1,j,String(y).slice(0,400))}))}
const m=await S.get({spreadsheetId:id,fields:'sheets(properties(title,sheetId,hidden,gridProperties),dataValidations,conditionalFormats,charts,protectedRanges,basicFilter)'});
for(const s of m.data.sheets)console.log(s.properties.title,s.properties.hidden?'HIDDEN':'',JSON.stringify(s.properties.gridProperties),'cf',(s.conditionalFormats||[]).length,'charts',(s.charts||[]).length,'filter',!!s.basicFilter);
})().catch(e=>{console.error(e.message);process.exit(1)});
