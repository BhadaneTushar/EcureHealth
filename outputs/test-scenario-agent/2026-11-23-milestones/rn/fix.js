const path=require('path');const {D}=require('../lib');
const G=path.resolve(__dirname,'../../../../.gdrive-mcp');const {google:g}=require(G+'/node_modules/googleapis');const Docs=g.docs('v1');
const C=require('./created.json');
(async()=>{for(const c of C){
 const doc=await Docs.documents.get({documentId:c.doc});
 // find standalone "M1" text runs in tables (Release Name cell)
 const hits=[];const scan=els=>{for(const e of els||[]){if(e.paragraph)for(const r of e.paragraph.elements){const t=r.textRun&&r.textRun.content;if(t&&/\bM1\b/.test(t))hits.push({s:r.startIndex,t})}
  if(e.table)for(const row of e.table.tableRows)for(const cell of row.tableCells)scan(cell.content)}};
 scan(doc.data.body.content);
 const reqs=[];for(const h of hits.sort((a,b)=>b.s-a.s)){let m;const re=/\bM1\b/g;const loc=[];while((m=re.exec(h.t)))loc.push(m.index);
  for(const i of loc.reverse()){reqs.push({deleteContentRange:{range:{startIndex:h.s+i,endIndex:h.s+i+2}}},{insertText:{location:{index:h.s+i},text:'M'+c.M}})}}
 if(reqs.length)await Docs.documents.batchUpdate({documentId:c.doc,requestBody:{requests:reqs}});
 const t=(await D.files.export({fileId:c.doc,mimeType:'text/plain'})).data;
 console.log('M'+c.M,'fixed',hits.length,'| leftover M1/Milestone 1:',(t.match(/\bM1\b|Milestone 1\b/g)||[]).length,'| M'+c.M+' refs:',(t.match(new RegExp('\bM'+c.M+'\b|Milestone '+c.M,'g'))||[]).length);
}})();
