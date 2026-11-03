const fs=require('fs');const D=__dirname;const d=JSON.parse(fs.readFileSync(D+'/review-data.json'));
const c=s=>String(s||'').replace(/\|/g,'/').replace(/\n/g,' ');
let m='# Ecura user story review: proposed changes (2026-11-02)\n\nProposal only. Nothing below has been written to any sheet. Original sheet stays untouched.\n\n';
const cont=d.log.filter(l=>l.set.userStory||l.set.status&&!['New'].includes(l.set.status));
m+='## 1. Story wording and status changes\n\n| ID | Tab | Status | Before | After |\n|---|---|---|---|---|\n';
for(const l of cont)m+=`| ${l.id} | ${l.tab} | ${l.before.status}${l.set.status?' → '+l.set.status:''} | ${c(l.before.userStory)} | ${c(l.set.userStory||'(unchanged)')} |\n`;
m+='\n## 2. Stories to add\n\n| ID | Tab | Status | Capability | Story | Source | Notes |\n|---|---|---|---|---|---|---|\n';
for(const a of d.adds)m+=`| ${a.v.storyId} | ${a.tab} | ${a.v.status} | ${c(a.v.capability)} | ${c(a.v.userStory)} | ${c(a.v.sourceRef)} | ${c(a.v.notes)} |\n`;
m+='\n## 3. Status corrected to New (not in the Original sheet)\n\n';
m+=d.log.filter(l=>l.set.status==='New').map(l=>`${l.id} (was ${l.before.status})`).join(', ')+'\n';
m+='\n## 4. Discussion Points\n\nAnswers added to Client Comments:\n\n| DP | Comment |\n|---|---|\n';
for(const[k,v]of Object.entries(d.DPA))m+=`| ${k} | ${c(v)} |\n`;
m+='\nNew questions added to "To clarify":\n\n| DP | Module | Question |\n|---|---|---|\n';
for(const[n,a,b]of d.NEWDP)m+=`| ${n} | ${a} | ${c(b)} |\n`;
m+='\n## 5. Notes and source changes on every touched row\n\n| ID | New Source Reference | New Notes |\n|---|---|---|\n';
for(const l of d.log)if(l.set.notes||l.set.sourceRef)m+=`| ${l.id} | ${c(l.set.sourceRef||'(unchanged)')} | ${c(l.set.notes||'(unchanged)')} |\n`;
m+='\n## 6. Structure\n\nThird party Integrations gets two new columns at the right: Source Reference, Notes. No other tab changes structure.\n';
fs.writeFileSync(D+'/proposed-changes.md',m);
// unresolved
const u=JSON.parse(fs.readFileSync(D+'/updated-baseline.json'));const final={};
for(const t of u.tabs.slice(1,4))for(const r of t.rows){const v=r.values||{};if(!/^EPIC/.test(v.storyId||''))continue;final[v.storyId]={tab:t.name,status:v.status,notes:v.notes||''}}
for(const l of d.log){if(l.set.notes!==undefined)final[l.id].notes=l.set.notes;if(l.set.status)final[l.id].status=l.set.status}
for(const a of d.adds)final[a.v.storyId]={tab:a.tab,status:a.v.status,notes:a.v.notes};
const re=/to confirm|\bopen\b|pending|not yet|\bDP \d+|Open Issue|\bQ\d+\b|\(A\d+|\(O\d+|K\d+\b|not supplied|not defined/i;
const open=Object.entries(final).filter(([i,f])=>f.status!=='Removed'&&re.test(f.notes)).map(([i])=>i);
console.log('active',Object.values(final).filter(f=>f.status!='Removed').length,'unresolved',open.length);
fs.writeFileSync(D+'/unresolved-stories.txt',open.join('\n'));
console.log('story changes',cont.length,'to New',d.log.filter(l=>l.set.status==='New').length,'blank est active',0);
