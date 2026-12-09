// Turns scenarios-section2.json into scenario-changes.json for apply-live.js, using live cell text as "old".
const fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'../../..');const G=root+'/.gdrive-mcp';
const {google:g}=require(G+'/node_modules/googleapis');const k=JSON.parse(fs.readFileSync(G+'/gcp-oauth.keys.json','utf8'));const c=k.installed||k.web;
const auth=new g.auth.OAuth2(c.client_id,c.client_secret);auth.setCredentials(JSON.parse(fs.readFileSync(G+'/.gdrive-server-credentials.json','utf8')));g.options({auth});
const S=g.sheets('v4').spreadsheets;const IDS={patient:'1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E',provider:'1KpkVX25emqO0ENOWQB590hhPUjxjHLNUwtqZLOenARw'};
const plan=require(process.argv[2]||'./scenarios-section2.json');
(async()=>{const out={modify:[],add:[]};
 for(const wb of Object.keys(IDS)){for(const u of plan[wb].updates){const rows=(await S.values.get({spreadsheetId:IDS[wb],range:`'${u.tab}'!A1:N`})).data.values;const i=rows.findIndex(r=>r[0]===u.id);if(i<0)throw new Error('missing '+u.id);
   for(const [col,nv] of Object.entries(u.set)){const old=rows[i]['ABCDEFGHIJKLMN'.indexOf(col)]||'';if(old!==nv)out.modify.push({sheet:IDS[wb],tab:u.tab,id:u.id,column:col,old,new:nv});}}
  const ms={};for(const a of plan[wb].inserts){if(!a.row.N){if(ms[a.after])a.row.N=ms[a.after];else{const rows=(await S.values.get({spreadsheetId:IDS[wb],range:`'${a.tab}'!A1:N`})).data.values;const r=rows.find(x=>x[0]===a.after);if(!r)throw new Error('anchor '+a.after);a.row.N=r[13]||'';}}ms[a.row.A]=a.row.N;out.add.push({sheet:IDS[wb],tab:a.tab,afterId:a.after,values:a.row});}}
 fs.writeFileSync(path.join(__dirname,'scenario-changes.json'),JSON.stringify(out,null,1));console.log(out.modify.length,'cell modifies,',out.add.length,'adds');})().catch(e=>{console.log('ERR',e.message);process.exit(1);});
