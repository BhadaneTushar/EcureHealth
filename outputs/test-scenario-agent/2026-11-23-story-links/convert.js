const JL=require('./jira-legacy.json'); // legacy -> [ECURA keys] (from Jira AC IDs)
const keyOf=id=>(JL[id]||[])[0]||null;
function convert(n){ // replace story tokens not preceded by "AC-"
  const unmapped=[];const out=n.replace(/(AC-)?(EPIC-[A-Z]+-US-\d+)/g,(m,ac,id)=>{if(ac)return m;const k=keyOf(id);if(!k){unmapped.push(id);return id}return k});
  const runs=[];const re=/ECURA-\d+/g;let x;let last=0;
  while((x=re.exec(out))){if(x.index>last||runs.length===0&&x.index>0)runs.push({startIndex:last,format:{}});
    runs.push({startIndex:x.index,format:{link:{uri:'https://thinkitive-ecura.atlassian.net/browse/'+x[0]}}});last=x.index+x[0].length}
  if(runs.length&&last<out.length)runs.push({startIndex:last,format:{}});
  if(runs[0]&&runs[0].startIndex!==0)runs.unshift({startIndex:0,format:{}});
  return {out,runs,unmapped};
}
module.exports={convert};
if(require.main===module){const L=require('./live.json');let tot=0,noLink=[],un={};
 const ex=[];for(const [b,o] of Object.entries(L))for(const t of o.tabs)for(const r of t.rows){if(!/^TS-/.test(r.c[0]||''))continue;tot++;const c=convert(r.c[13]);
  c.unmapped.forEach(u=>un[u]=(un[u]||0)+1);if(!/ECURA-/.test(c.out))noLink.push(b+' '+t.title+' '+r.c[0]+' '+r.c[13]);if(ex.length<4&&/,/.test(r.c[13]))ex.push(r.c[13]+'\n   → '+c.out)}
 console.log('rows',tot,'unmapped tokens',un);console.log('rows with no Jira link:',noLink.length);noLink.filter(x=>!/NFR/.test(x)).forEach(x=>console.log('  ',x));
 console.log('NFR-only rows:',noLink.filter(x=>/NFR/.test(x)).length);ex.forEach(e=>console.log(e));}
