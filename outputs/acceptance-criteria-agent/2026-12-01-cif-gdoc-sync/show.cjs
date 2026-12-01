const fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'../../..');
for(const l of fs.readFileSync(root+'/.env','utf8').split(/\r?\n/)){const m=l.match(/^([A-Z_]+)=(.*)$/);if(m)process.env[m[1]]=m[2].replace(/^["']|["']$/g,'');}
const H={Authorization:'Basic '+Buffer.from(process.env.JIRA_EMAIL+':'+process.env.JIRA_API_TOKEN).toString('base64'),Accept:'application/json'};
const txt=n=>n.text||(n.content||[]).map(txt).join('');
fetch(process.env.JIRA_BASE_URL.replace(/\/$/,'')+`/rest/api/3/issue/${process.argv[2]}?fields=summary,status,description`,{headers:H}).then(r=>r.json()).then(j=>{console.log(j.fields.summary,'|',j.fields.status.name);(function w(n){if(n.type==='paragraph'||n.type==='heading'){const t=txt(n).trim();if(t)console.log(t)}else(n.content||[]).forEach(w)})(j.fields.description)});
