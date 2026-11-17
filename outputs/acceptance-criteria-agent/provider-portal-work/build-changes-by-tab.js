// node build-changes-by-tab.js <AC md> <sheet.json> <outDir> — one changes-<tab>.json per tab, cell text from each story's "### C." block.
const fs=require('fs');const [md,sheet,out]=process.argv.slice(2);const d=require(sheet);
const tabOf={};for(const t of d.tabs)for(const r of t.rows)if(r.type==='story'&&r.values.storyId)tabOf[r.values.storyId]=t.name;
const sets={};
for(const part of fs.readFileSync(md,'utf8').split(/^## Story: /m).slice(1)){const storyId=part.split(/\s/)[0];
 const c=part.match(/### C\. Acceptance Criteria\n([\s\S]*?)\n### G\./);if(!c)continue;const tab=tabOf[storyId];
 if(!sets[tab])sets[tab]=[{op:'addColumn',tab,key:'acceptanceCriteria',header:'Acceptance Criteria'}];
 sets[tab].push({op:'modify',tab,match:{storyId},set:{acceptanceCriteria:c[1].trim().replace(/^#### /gm,'').replace(/\n{3,}/g,'\n\n')}});}
for(const[tab,ch]of Object.entries(sets)){const f=out+'/changes-'+tab.replace(/\W+/g,'-').toLowerCase()+'.json';fs.writeFileSync(f,JSON.stringify({changes:ch},null,2));
 console.log(tab,':',ch.length-1,'cells, max',Math.max(...ch.slice(1).map(x=>x.set.acceptanceCriteria.length)),'chars ->',f);}
