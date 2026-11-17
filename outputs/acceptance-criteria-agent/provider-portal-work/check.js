// node check.js <sheet.json> <md...> — every active story has exactly one AC block; skipped ones none; IDs exist.
const fs=require('fs');const [sheet,...mds]=process.argv.slice(2);const d=require(sheet);
const want={};for(const n of ['Provider Portal','Third party Integrations'])for(const r of d.tabs.find(t=>t.name===n).rows.filter(r=>r.type==='story'))want[r.values.storyId]={tab:n,row:r.row,status:r.values.status};
const seen={};let acs=0,nc=0;
for(const md of mds){const txt=fs.readFileSync(md,'utf8');for(const part of txt.split(/^## Story: /m).slice(1)){const id=part.split(/\s/)[0];const c=part.match(/### C\. Acceptance Criteria\n([\s\S]*?)\n### G\./);
 if(seen[id])console.log('DUP',id);seen[id]={hasAC:!!c,file:md.split('/').pop()};if(c){acs+=(c[1].match(/^#### AC-/gm)||[]).length;nc+=(c[1].match(/Needs Clarification/g)||[]).length;
 for(const h of c[1].match(/^#### AC-\S+/gm)||[]){if(!h.startsWith('#### AC-'+id+'.'))console.log('BAD AC ID',id,h);}}}}
for(const[id,w]of Object.entries(want)){const s=seen[id];const skip=['Removed','Covered'].includes(w.status);
 if(!s)console.log('MISSING',id,w.status);else if(skip&&s.hasAC)console.log('AC ON SKIPPED',id);else if(!skip&&!s.hasAC)console.log('NO AC',id,w.status,s.file);}
for(const id of Object.keys(seen))if(!want[id])console.log('NOT IN SHEET',id);
console.log('stories in md',Object.keys(seen).length,'| with AC',Object.values(seen).filter(s=>s.hasAC).length,'| AC sections',acs,'| NC mentions',nc);
