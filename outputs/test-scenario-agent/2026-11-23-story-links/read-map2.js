const {S}=require('./lib');const fs=require('fs');
(async()=>{const id='1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';const all=[];
 for(const t of ['Provider Portal','Patient Portal']){const v=await S.values.get({spreadsheetId:id,range:`'${t}'!A3:N400`});
  (v.data.values||[]).forEach((r,i)=>{if(r[0])all.push({tab:t,row:i+3,key:r[0],cap:r[2]||'',story:(r[3]||'').slice(0,110),status:r[4]||'',legacy:r[13]||''})})}
 fs.writeFileSync('story-rows.json',JSON.stringify(all,null,1));
 const show=k=>all.filter(x=>x.key===k||x.legacy.includes(k));
 for(const l of ['EPIC-INTAKE-US-001','EPIC-INTAKE-US-006','EPIC-RET-US-003','EPIC-INTAKE-US-009'])show(l).forEach(x=>console.log(l,'|',x.key,'|',x.cap,'|',x.story));
 console.log('--- rows whose ID is not a Jira key:');all.filter(x=>!/^ECURA-/.test(x.key)&&/^EPIC-/.test(x.key)).forEach(x=>console.log(x.tab,x.key,x.status,'|',x.cap));
})().catch(e=>{console.error(e.message);process.exit(1)});
