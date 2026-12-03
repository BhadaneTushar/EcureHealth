const {S,D}=require('../2026-11-23-milestones/lib');
(async()=>{for(const f of ['1V4cY-OJBXdbF-OArrqSythWHekycmDHa','1xLSjYaDYKIbOPJOavxM0YhUZcu6-MRDp','1S0SE9PORBwtB4rfFPtAv1ZtBHTlRzoF1']){const r=await D.files.list({q:`'${f}' in parents and trashed=false`,fields:'files(name)'});console.log(f.slice(0,6),r.data.files.map(x=>x.name).join(' | '))}
 for(const c of require('./copies.json')){const d=await S.values.batchGet({spreadsheetId:c.id,ranges:["'QA Dashboard'!B2","'QA Dashboard'!B9"]});console.log(c.b,c.M,JSON.stringify(d.data.valueRanges.map(v=>v.values&&v.values[0][0])))}})();
