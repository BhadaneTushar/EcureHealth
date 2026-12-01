// Row-level milestone classification from 'Milestone Planning Final' (gid 1015799480).
const TAB = {
 patient:{'01 Website Flow':'M1','02 Account & Identity':'M1','03 Location & Pharmacy':'M1','04 Condition & Assessment':'M1','05 Medication Management':'M1',
  '06 Consent & Acknowledgments':'M3','07 Structured Messaging':'M3','08 Payment Processing':'M3','09 Visit Management':'M3','10 Communication & Notifications':'M3'},
 provider:{'14 Provider Onboarding':'M1','11 Condition Catalogue':'M1','10 Intake Form Builder':'M1','13 Rules Configurations':'M1','09 Settings':'M1',
  '02 Patient Queue Management':'M2','05 Visit Actions':'M2','03 Patient Chart Review':'M2','04 Rejection and Referral':'M2','07 Prescription Management':'M2','06 Clinical Decision Support':'M2',
  '12 Payments':'M3','01 Dashboard':'M3','08 Messaging':'M3','15 Audit Logs':'M3','16 Platform & Non-Functional':'All'}};
const SUB = { // sub-module overrides inside split tabs
 'patient|02 Account & Identity':{'ID re-verification':'M3','ID step':'M3','Identity Verification':'M3','Upload rules':'M3','Physician verification':'M3','ID on file':'M3','ID privacy':'M3'},
 'patient|04 Condition & Assessment':{'Standalone note visit':'M2','Note limits':'M2','Add-on note in intake':'M2','Visit outputs':'M2'},
 'provider|05 Visit Actions':{'Declined Card':'M3'},
};
function milestone(book,tab,c){
  if(book==='provider'&&tab==='01 Dashboard'&&c[1]==='Queue Metrics'&&/EPIC-QUEUE/.test(c[13]||''))return 'M2';
  if(book==='patient'&&tab==='02 Account & Identity'&&/^TS-IDV-/.test(c[0]))return 'M3';
  const s=SUB[book+'|'+tab];if(s&&s[c[1]])return s[c[1]];
  return TAB[book][tab];
}
const isModuleTab=(book,t)=>!!TAB[book][t];
module.exports={milestone,isModuleTab,TAB};
if(require.main===module){
 const L=require('./live-2026-11-23.json');const tot={};const lines=[];
 for(const [b,o] of Object.entries(L))for(const t of o.tabs){if(!isModuleTab(b,t.title))continue;const cnt={};
  for(const r of t.rows)if(/^TS-/.test(r.c[0]||'')){const m=milestone(b,t.title,r.c);cnt[m]=(cnt[m]||0)+1;tot[b+' '+m]=(tot[b+' '+m]||0)+1}
  lines.push(`| ${b} | ${t.title} | ${Object.entries(cnt).map(([k,v])=>k+': '+v).join(', ')} |`)}
 console.log(lines.join('\n'));console.log(tot);
}
