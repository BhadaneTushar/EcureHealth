// node make-preview.cjs <dir of story text dumps> -> preview-stories.md (per-story Removed/Added/Summary/driver)
const fs=require('fs'),path=require('path');const dump=process.argv[2];
const drv={'ECURA-276':'Clinical 1 (no 911 screen mid-questionnaire); Pricing 3 (ER message text)','ECURA-321':'Clinical 1; Clinical 3','ECURA-285':'Clinical 1','ECURA-320':'Clinical 2','ECURA-400':'Clinical 2; Clinical 3','ECURA-167':'Clinical 4','ECURA-278':'Clinical 4','ECURA-473':'Clinical 4','ECURA-275':'Clinical 1, 5, 6, 7','ECURA-68':'Clinical 5','ECURA-74':'Clinical 5','ECURA-140':'Clinical 5','ECURA-263':'Clinical 5 (no prescription left = hard stop)','ECURA-251':'Clinical 6','ECURA-449':'Clinical 6','ECURA-302':'Clinical 8','ECURA-47':'Pricing 1','ECURA-132':'Pricing 1','ECURA-305':'Pricing 1','ECURA-168':'Pricing 1','ECURA-380':'Pricing 1','ECURA-387':'Pricing 1','ECURA-460':'Pricing 1','ECURA-153':'Pricing 2; Legal 1 (FAQ)','ECURA-89':'Pricing 3','ECURA-311':'Pricing 3; Clinical 5 (hard stops)','ECURA-454':'Pricing 3','ECURA-77':'Pricing 3','ECURA-482':'Pricing 3','ECURA-268':'Legal 1','ECURA-226':'Legal 1','ECURA-32':'Operations 1'};
const out=[];
for(const f of fs.readdirSync(path.join(__dirname,'jira-ops')).sort((a,b)=>parseInt(a.slice(6))-parseInt(b.slice(6)))){
 const k=f.replace('.json','');const ops=JSON.parse(fs.readFileSync(path.join(__dirname,'jira-ops',f)));
 const lines=fs.readFileSync(path.join(dump,k+'.txt'),'utf8').split('\n');const head=lines[0];
 const find=m=>(lines.find(l=>l.trim().startsWith(m))||'??').trim();
 out.push(`### ${head.replace(/^(\S+ \[[^\]]+\]) .*/,'$1')} — driven by ${drv[k]}`);
 const rem=[],add=[];let sum=null;
 for(const o of ops){if(o.op==='summary'){sum=o.with;continue;}
  if(o.op==='replace')rem.push(find(o.match));else add.push(`*(inserted after: "${o.match.slice(0,60)}…")*`);
  add.push(...o.with);}
 if(sum)out.push(`**Summary change:** "${head.replace(/^\S+ \[[^\]]+\] /,'')}" → "${sum}"`);
 out.push('**Removed:**',...(rem.length?rem.map(x=>'- '+x):['- (none)']),'**Added:**',...add.map(x=>x.startsWith('*(')?'- '+x:'- '+x),'');
}
fs.writeFileSync(path.join(__dirname,'preview-stories.md'),out.join('\n'));console.log('ok');
