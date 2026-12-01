const {S}=require('./lib');const fs=require('fs');
(async()=>{const id='1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84';
 const map={},dup=[],noKey=[];
 for(const t of ['Provider Portal','Patient Portal','Third party Integrations']){
  const v=await S.values.get({spreadsheetId:id,range:`'${t}'!A1:Z400`});const rows=v.data.values||[];
  const hr=rows.findIndex(r=>r.some(x=>/legacy id/i.test(x||'')));if(hr<0){console.log(t,'no Legacy ID col');continue}
  const lc=rows[hr].findIndex(x=>/legacy id/i.test(x||''));console.log(t,'header row',hr+1,'legacy col',lc,'hdr',rows[hr][0]);
  rows.slice(hr+1).forEach(r=>{const key=(r[0]||'').trim(),leg=(r[lc]||'').trim();if(!leg)return;
   for(const l of leg.split(/[,\s/]+/).filter(x=>/^EPIC-/.test(x))){if(/^ECURA-\d+$/.test(key)){if(map[l]&&map[l]!==key)dup.push(l+':'+map[l]+'/'+key);map[l]=key}else noKey.push(l+'('+key+')')}});
 }
 fs.writeFileSync('legacy-to-jira.json',JSON.stringify(map,null,1));console.log('mapped',Object.keys(map).length,'dups',dup,'legacy w/o jira',noKey.length,noKey.slice(0,40).join(' '));
})().catch(e=>{console.error(e.message);process.exit(1)});
