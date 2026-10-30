const fs=require('fs'),vm=require('vm');
const src=fs.readFileSync(process.argv[2],'utf8'); const ctx={globalThis:{},document:undefined}; ctx.globalThis=ctx; vm.createContext(ctx); vm.runInContext(src,ctx);
const arr=ctx.TURBOPACK[0]; const out={};
for(let k=1;k<arr.length;k+=2){ const id=arr[k],fn=arr[k+1]; if(typeof fn!=='function')continue;
  const exp={}; const e={s:(a)=>{for(let j=0;j<a.length;j+=3)exp[a[j]]=a[j+2];},i:()=>new Proxy({},{get:()=>(()=>undefined)}),r:()=>({})};
  try{fn(e);out[id]=exp;}catch(err){out[id]={error:err.message};} }
fs.writeFileSync(process.argv[3],JSON.stringify(out,(k,v)=>typeof v==='function'?'[fn]':v,1)); console.log(Object.keys(out).map(k=>k+':'+Object.keys(out[k]).join(',')).join('\n'));
