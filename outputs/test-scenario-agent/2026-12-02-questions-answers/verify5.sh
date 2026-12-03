sleep 75
cd "c:/Users/TTPL-LNVE16-0430/Desktop/Projects/EcuraHealth/outputs/test-scenario-agent/2026-12-02-questions-answers"
node snapshot.cjs >/dev/null && node -e "
const s=require('./live-snapshot.json'),ch=require('./scenario-changes.batch5.json');const ci=c=>c.charCodeAt(0)-65;const book=id=>id===s.patient.id?'patient':'provider';
let m=0,bad=[];for(const x of ch.modify){const r=s[book(x.sheet)].tabs[x.tab].find(r=>r[0]===x.id);if(r&&(r[ci(x.column)]||'')===x.new)m++;else bad.push(x.id+x.column);}
const cnt={};for(const b in s)for(const t in s[b].tabs)s[b].tabs[t].forEach(r=>{if(r[0]&&/^TS-/.test(r[0])){const k=b+'|'+r[0];cnt[k]=(cnt[k]||0)+1;}});
const a=ch.add.filter(x=>cnt[book(x.sheet)+'|'+x.values.A]).length;const dup=Object.entries(cnt).filter(([k,v])=>v>1).map(([k])=>k);
console.log('modifies',m,'/',ch.modify.length,bad.slice(0,5).join(' '),'| adds',a,'/',ch.add.length,'| dup IDs',dup.length,dup.join(' '));
process.exit(m===ch.modify.length&&a===ch.add.length&&!dup.length?0:3);" || exit 3
sleep 30
cd ../../user-stories-agent/2026-12-01-questions-triage
cat jira-pending-unique.txt >> jira-done-2026-12-02.txt; echo NONE > jira-pending.txt
node cleanup2.cjs --apply
sleep 20
node sprint2/answer.cjs ECURA-344 "1. Name, email and phone match any part, case-insensitive (phone ignores spaces and dashes); date of birth must be a full date in MM/DD/YYYY." "2. From the Visit History tab: each row opens that visit's case read-only."
echo ECURA-344 >> sprint2/jira-pending2.txt
