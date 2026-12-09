// node remove-para.cjs KEY "<paragraph prefix>" <expectedCount>  -> removes every paragraph (or its list item) starting with prefix
const fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'../../..');
for(const l of fs.readFileSync(root+'/.env','utf8').split(/\r?\n/)){const m=l.match(/^([A-Z_]+)=(.*)$/);if(m)process.env[m[1]]=m[2].replace(/^["']|["']$/g,'');}
const base=process.env.JIRA_BASE_URL.replace(/\/$/,'');const H={Authorization:'Basic '+Buffer.from(process.env.JIRA_EMAIL+':'+process.env.JIRA_API_TOKEN).toString('base64'),Accept:'application/json','Content-Type':'application/json'};
const [key,prefix,exp]=process.argv.slice(2);const txt=n=>n.text||(n.content||[]).map(txt).join('');
(async()=>{const d=(await(await fetch(`${base}/rest/api/3/issue/${key}?fields=description`,{headers:H})).json()).fields.description;let n=0;
(function w(x){if(!x.content)return;x.content=x.content.filter(c=>{const p=c.type==='paragraph'?c:(c.type==='listItem'&&c.content&&c.content.length===1&&c.content[0].type==='paragraph'?c.content[0]:null);if(p&&txt(p).trim().startsWith(prefix)){n++;return false;}return true;});x.content.forEach(w);})(d);
if(n!==+exp)throw new Error('matched '+n+' expected '+exp);
const p=await fetch(`${base}/rest/api/3/issue/${key}?notifyUsers=false`,{method:'PUT',headers:H,body:JSON.stringify({fields:{description:d}})});if(!p.ok)throw new Error('PUT '+p.status+' '+await p.text());
const chk=JSON.stringify((await(await fetch(`${base}/rest/api/3/issue/${key}?fields=description`,{headers:H})).json()).fields.description);console.log(key,'removed',n,'verified:',!chk.includes(prefix));})().catch(e=>{console.error(e.message);process.exit(1)});
