sleep 75
cd "c:/Users/TTPL-LNVE16-0430/Desktop/Projects/EcuraHealth/outputs/test-scenario-agent/2026-12-02-questions-answers"
node snapshot.cjs >/dev/null && node -e "
const s=require('./live-snapshot.json'),ch=require('./scenario-changes.batch3.json');const ci=c=>c.charCodeAt(0)-65;const book=id=>id===s.patient.id?'patient':'provider';
let m=0,bad=[];for(const x of ch.modify){const r=s[book(x.sheet)].tabs[x.tab].find(r=>r[0]===x.id);if(r&&(r[ci(x.column)]||'')===x.new)m++;else bad.push(x.id+x.column);}
const cnt={};for(const b in s)for(const t in s[b].tabs)s[b].tabs[t].forEach(r=>{if(r[0]&&/^TS-/.test(r[0])){const k=b+'|'+r[0];cnt[k]=(cnt[k]||0)+1;}});
const a=ch.add.filter(x=>cnt[book(x.sheet)+'|'+x.values.A]).length;const dup=Object.entries(cnt).filter(([k,v])=>v>1).map(([k])=>k);
console.log('modifies',m,'/',ch.modify.length,bad.slice(0,5).join(' '),'| adds',a,'/',ch.add.length,'| dup IDs',dup.length,dup.join(' '));"
cd ../../user-stories-agent/2026-12-01-questions-triage
node answer.cjs ECURA-315 "2. At the start of the portal questionnaire, before the first question (same as ECURA-168). (Dr. Perez email 1-Nov; call 2026-11-02)"
echo ECURA-315 >> jira-pending.txt; echo ECURA-315 >> scenario-pending.txt
