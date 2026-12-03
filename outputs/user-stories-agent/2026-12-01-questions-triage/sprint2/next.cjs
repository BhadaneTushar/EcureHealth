const fs=require('fs'),path=require('path');const D=__dirname;
const p=require(D+'/preanswers.json'),Q=require(D+'/questions.json');const done=fs.existsSync(D+'/answers-by-key.json')?require(D+'/answers-by-key.json'):{};
const PARK=fs.existsSync(D+'/parked.json')?require(D+'/parked.json'):{};
const split=t=>{const m={};let cur=null;for(const l of (t||'').split('\n')){const r=l.match(/^(\d+)\.\s/);if(r){cur=+r[1];m[cur]=l;}else if(cur)m[cur]+='\n'+l;}return m;};
let rem=0;for(const [k] of Q){if(!p[k])continue;const a=split(done[k]);rem+=p[k].filter(e=>!a[e.q]&&!(PARK[k]||[]).includes(e.q)).length;}
const md=fs.readFileSync(D+'/preanswers.md','utf8');
for(const [k,q] of Q){if(!p[k])continue;const a=split(done[k]);const left=p[k].filter(e=>!a[e.q]&&!(PARK[k]||[]).includes(e.q));if(!left.length)continue;
 console.log('REMAINING ITEMS:',rem,'\n'+k+'\nQUESTIONS:\n'+q+'\nPROPOSED:');left.forEach(e=>console.log(' Q'+e.q,'['+e.cls+']',e.answer));
 const sec=md.split(/\n## /).find(s=>s.startsWith(k+' ')||s.startsWith(k+'\n')||s.startsWith(k+' —'));if(sec)console.log('WHY:\n'+sec.split('\n').filter(l=>/why:/i.test(l)).map(l=>l.replace(/.*\(why:/i,'(why:')).join('\n'));break;}
