// Two-milestone plan (2026-12-02): M1 12 Nov–18 Dec 2026, M2 19 Dec 2026–25 Jan 2027. Tab-level, no splits.
const TAB={patient:{'01 Website Flow':'M1','02 Account & Identity':'M1','03 Location & Pharmacy':'M1','04 Condition & Assessment':'M1','05 Medication Management':'M1','06 Consent & Acknowledgments':'M1',
 '07 Structured Messaging':'M2','08 Payment Processing':'M2','09 Visit Management':'M2','10 Communication & Notifications':'M2'},
 provider:{'14 Provider Onboarding':'M1','11 Condition Catalogue':'M1','10 Intake Form Builder':'M1','13 Rules Configurations':'M1','09 Settings':'M1',
 '01 Dashboard':'M2','02 Patient Queue Management':'M2','03 Patient Chart Review':'M2','04 Rejection and Referral':'M2','05 Visit Actions':'M2','06 Clinical Decision Support':'M2','07 Prescription Management':'M2','08 Messaging':'M2','12 Payments':'M2','15 Audit Logs':'M2','16 Platform & Non-Functional':'All'}};
const milestone=(book,tab)=>TAB[book][tab];const isModuleTab=(b,t)=>!!TAB[b][t];
module.exports={milestone,isModuleTab,TAB};
if(require.main===module){const I=require('./inspect.json');
 for(const b of ['patient','provider']){const tot={},chg={};for(const [t,m] of Object.entries(I[b+'|master'].mods)){const nm=milestone(b,t);tot[nm]=(tot[nm]||0)+m.n;
  for(const [old,c] of Object.entries(m.ms))if(old!==nm){chg[t]=(chg[t]||'')+` ${old}→${nm}:${c}`}}
  console.log(b,'totals',JSON.stringify(tot));for(const [t,s] of Object.entries(chg))console.log('  change',t,s)}}
