# usage: bash sprint2/w.sh KEY "n. answer" ...  — writes answers, records pending, restores batch answers locally, shows next
cd "$(dirname "$0")/.."
node sprint2/answer.cjs "$@" && echo "$1" >> sprint2/jira-pending2.txt
node -e "
const fs=require('fs');const f='sprint2/answers-by-key.json';const j=JSON.parse(fs.readFileSync(f));const ab=require('./sprint2/batch-AB.json').concat(require('./client-answers-2026-12-07/sheet-answers-written.json').filter(x=>x.tab==='Sprint 2').map(x=>({k:x.key,q:x.q,answer:x.answer})));const split=t=>{const m={};let cur=null;for(const l of (t||'').split('\n')){const r=l.match(/^(\d+)\.\s/);if(r){cur=+r[1];m[cur]=l;}else if(cur)m[cur]+='\n'+l;}return m;};
for(const x of ab){const m=split(j[x.k]);if(!m[x.q]){m[x.q]=x.q+'. '+x.answer.replace(/^\d+\.\s*/,'');j[x.k]=Object.keys(m).map(Number).sort((a,b)=>a-b).map(k=>m[k]).join('\n');}}fs.writeFileSync(f,JSON.stringify(j,null,1));"
node sprint2/next.cjs
