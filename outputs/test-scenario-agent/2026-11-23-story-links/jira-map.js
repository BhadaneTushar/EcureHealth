const fs=require('fs'),path=require('path');
const env=Object.fromEntries(fs.readFileSync(path.resolve(__dirname,'../../../.env'),'utf8').split(/\r?\n/).filter(l=>/^[A-Z_]+=/.test(l)).map(l=>{const i=l.indexOf('=');return [l.slice(0,i),l.slice(i+1).trim().replace(/^["']|["']$/g,'')]}));
const base=(env.JIRA_BASE_URL||env.JIRA_URL||'https://thinkitive-ecura.atlassian.net').replace(/\/$/,'');
const auth='Basic '+Buffer.from(env.JIRA_EMAIL+':'+env.JIRA_API_TOKEN).toString('base64');
const txt=n=>!n?'':typeof n==='string'?n:(n.text||'')+(n.content||[]).map(txt).join(' ');
(async()=>{let next,all=[];
 do{const r=await fetch(base+'/rest/api/3/search/jql',{method:'POST',headers:{Authorization:auth,'Content-Type':'application/json',Accept:'application/json'},
   body:JSON.stringify({jql:'project=ECURA AND issuetype=Story ORDER BY key',fields:['summary','description','status'],maxResults:100,nextPageToken:next})});
  if(!r.ok)throw new Error(r.status+' '+await r.text());const j=await r.json();all.push(...j.issues);next=j.nextPageToken}while(next);
 const out={};for(const i of all){const d=txt(i.fields.description)+' '+i.fields.summary;const c={};for(const m of d.matchAll(/AC-(EPIC-[A-Z]+-US-\d+)/g))c[m[1]]=(c[m[1]]||0)+1;
  out[i.key]={summary:i.fields.summary.slice(0,90),status:i.fields.status.name,legacy:Object.entries(c).sort((a,b)=>b[1]-a[1]).map(x=>x[0]+':'+x[1])}}
 fs.writeFileSync('jira-raw.json',JSON.stringify(all.map(i=>({key:i.key,t:txt(i.fields.description)+' '+i.fields.summary}))));fs.writeFileSync('jira-stories.json',JSON.stringify(out,null,1));console.log('stories',all.length,'without AC legacy',Object.values(out).filter(x=>!x.legacy.length).length);
})().catch(e=>{console.error('ERROR',e.message);process.exit(1)});
