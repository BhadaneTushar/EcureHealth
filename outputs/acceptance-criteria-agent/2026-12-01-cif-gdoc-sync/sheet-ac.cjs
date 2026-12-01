// Build the user-story-sheet AC cell text from a Jira description (ADF JSON file or live issue).
const fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'../../..');
for(const l of fs.readFileSync(root+'/.env','utf8').split(/\r?\n/)){const m=l.match(/^([A-Z_]+)=(.*)$/);if(m)process.env[m[1]]=m[2].replace(/^["']|["']$/g,'');}
const H={Authorization:'Basic '+Buffer.from(process.env.JIRA_EMAIL+':'+process.env.JIRA_API_TOKEN).toString('base64'),Accept:'application/json'};
const txt=n=>n.text||(n.content||[]).map(txt).join('');
module.exports=async function(key){
  const pv=path.join(__dirname,`${key}.preview.json`);let d;
  const af=path.join(__dirname,`${key}.after.json`);if(fs.existsSync(pv)&&(!fs.existsSync(af)||fs.statSync(pv).mtimeMs>fs.statSync(af).mtimeMs))d=JSON.parse(fs.readFileSync(pv,'utf8')).description;
  else d=(await (await fetch(process.env.JIRA_BASE_URL.replace(/\/$/,'')+`/rest/api/3/issue/${key}?fields=description`,{headers:H})).json()).fields.description;
  const lines=[];(function w(n){if(n.type==='paragraph'||n.type==='heading')lines.push(txt(n).trim());else(n.content||[]).forEach(w);})(d);
  const out=[];let on=false,i=0;
  for(const l of lines){if(!l)continue;if(/^Source documents/.test(l)){on=false;continue;}
    if(/^AC-/.test(l)){on=true;if(out.length)out.push('');out.push(l);i=0;continue;}
    if(on)out.push(`${++i}. ${l}`);}
  return out.join('\n');
};
if(require.main===module)module.exports(process.argv[2]).then(t=>console.log(t));
