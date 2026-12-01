const L=require('./live.json');const map=require('./legacy-to-jira.json');const rows=require('./story-rows.json');
const split={'EPIC-INTAKE-US-001':1,'EPIC-INTAKE-US-006':1,'EPIC-RET-US-003':1,'EPIC-INTAKE-US-009':1};
const st={};rows.forEach(r=>{if(/^EPIC-/.test(r.key))st[r.key]=r.status});
const tok={};let cells=0,empty=0;const fmt={};
for(const [b,o] of Object.entries(L))for(const t of o.tabs)for(const r of t.rows){if(!/^TS-/.test(r.c[0]||''))continue;const n=r.c[13]||'';if(!n){empty++;continue}cells++;
 fmt[n.replace(/EPIC-[A-Z]+-US-\d+/g,'S').replace(/\.\d+/g,'').slice(0,40)]=(fmt[n.replace(/EPIC-[A-Z]+-US-\d+/g,'S').replace(/\.\d+/g,'').slice(0,40)]||0)+1;
 for(const m of n.matchAll(/(AC-)?(EPIC-[A-Z]+-US-\d+)/g)){if(m[1])continue;const id=m[2];
  const cls=split[id]?'SPLIT':map[id]?'jira':st[id]?st[id]:'UNKNOWN';tok[cls]=tok[cls]||{};tok[cls][id]=(tok[cls][id]||0)+1}}
console.log('cells',cells,'empty',empty);for(const [k,v] of Object.entries(tok))console.log(k,Object.keys(v).length,'ids',k==='jira'?'':JSON.stringify(v));
console.log(Object.entries(fmt).sort((a,b)=>b[1]-a[1]).slice(0,8));
