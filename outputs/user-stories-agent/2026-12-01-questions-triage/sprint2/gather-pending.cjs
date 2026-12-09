const fs=require('fs'),path=require('path');const root=path.resolve(__dirname,'../../../..');
for(const l of fs.readFileSync(root+'/.env','utf8').split(/\r?\n/)){const m=l.match(/^([A-Z_]+)=(.*)$/);if(m)process.env[m[1]]=m[2].replace(/^["']|["']$/g,'');}
const base=process.env.JIRA_BASE_URL.replace(/\/$/,'');const H={Authorization:'Basic '+Buffer.from(process.env.JIRA_EMAIL+':'+process.env.JIRA_API_TOKEN).toString('base64'),Accept:'application/json'};
const D=__dirname,Q=Object.fromEntries(require(D+'/questions.json')),done=require(D+'/answers-by-key.json');
const keys=[...new Set(fs.readFileSync(D+'/jira-pending2.txt','utf8').split(/\s+/).filter(Boolean))];
const plain=d=>{const o=[];(function w(n){if(!n)return;if(n.type==='paragraph'||n.type==='heading')o.push((n.type==='heading'?'## ':'')+(function t(x){return x.text||(x.content||[]).map(t).join('')})(n));else(n.content||[]).forEach(w);})(d);return o.join('\n');};
(async()=>{const out=[];for(const k of keys){const j=await (await fetch(`${base}/rest/api/3/issue/${k}?fields=summary,description`,{headers:H})).json();
 out.push({key:k,summary:j.fields.summary,questions:Q[k],answers:done[k],ac:plain(j.fields.description)});}
 fs.writeFileSync(D+'/pending2-input.json',JSON.stringify(out,null,1));console.log(out.length,'stories');})().catch(e=>{console.error(e.message);process.exit(1)});
