const {execFileSync}=require('child_process'),path=require('path');const D=path.resolve(__dirname,'..');
const a=require('./sheet-answers-final.json');
const set=(key,q,ans)=>{const x=a.find(y=>y.key===key&&y.q==q);x.answer=ans;};
const q1=a.find(y=>y.key==='ECURA-275'&&y.q==1).answer;
set('ECURA-275',1,'1. Open: the outcome when a Halitosis or Tick Bite Prophylaxis patient chooses "I do not want treatment" is pending Dr. Perez. Settled per CIF v7.2: '+q1.replace(/^1\. Updated per CIF v7\.2 \(v7\.2 is followed where it differs from the sheet answer\): /,'').replace(/ Open: the outcome when[^]*?pending Dr\. Perez\./,''));
set('ECURA-473',1,'1. Open: the full exclusion lists for hypertension and hyperlipidemia are pending Dr. Perez. Settled: Methimazole and PTU are excluded from hypothyroidism since they treat hyperthyroidism. (Dr. Perez, Questions Sheet 2026-12-07)');
a.push({tab:'Sprint 2',key:'ECURA-470',q:1,answer:'1. Episodic conditions: an Ecura visit for the same condition in the past 12 months. Refill conditions: an active Ecura prescription for the condition, or one that ended within the past 3 months. One-time events: always a New Visit for each new event, with the profile pre-filled. (CIF v7.2)'});
a.push({tab:'Sprint 2',key:'ECURA-454',q:3,answer:'3. Not applicable: CIF v7.2 has no Redirect level. Every red flag carries one of three care levels (Emergency room now, Urgent care today, Primary care provider within 1 to 3 days). (CIF v7.2)'});
a.push({tab:'Sprint 2',key:'ECURA-422',q:2,answer:'2. The intake self-harm (988) stop is a hard stop: no visit is created, the 988 message is shown, there is no charge and only an audit entry is kept, so nothing appears in the queue. (CIF v7.2)'});
a.push({tab:'Sprint 2',key:'ECURA-400',q:3,answer:'3. Open: Dr. Perez to mark the remaining refill flags red or yellow. Settled: last pharmacy fill more than 6 months ago and palpitations on thyroid medication are red flags. (Dr. Perez, Questions Sheet 2026-12-07) Tied to ECURA-285 Q1.'});
const by={};for(const x of a){(by[x.tab+'|'+x.key]=by[x.tab+'|'+x.key]||[]).push(x.answer);}
require('fs').writeFileSync(path.join(__dirname,'sheet-answers-written.json'),JSON.stringify(a,null,1));
(async()=>{for(const [k,items] of Object.entries(by)){const [tab,key]=k.split('|');const script=tab==='Sprint 1'?'answer.cjs':'sprint2/answer.cjs';
 let out;try{out=execFileSync('node',[path.join(D,script),key,...items],{cwd:D}).toString().trim();}catch(e){out='ERR '+(e.stderr||e.message).toString().trim();}
 console.log(tab,'|',out);await new Promise(r=>setTimeout(r,3500));}})();
