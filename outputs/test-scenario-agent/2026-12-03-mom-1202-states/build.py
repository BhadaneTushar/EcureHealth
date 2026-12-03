import json
L=json.load(open('live.json',encoding='utf-8'))
P=L['patient']['id']; V=L['provider']['id']
def find(sid):
  for b in ('patient','provider'):
    for t,rows in L[b]['tabs'].items():
      for r in rows:
        if r and r[0]==sid: return L[b]['id'],t,r
mods=[];adds=[]
def mod(sid,col,new):
  sh,t,r=find(sid);i='ABCDEFGHIJKLMN'.index(col);old=r[i] if i<len(r) else ''
  mods.append(dict(sheet=sh,tab=t,id=sid,column=col,old=old,new=new))
def add(after,v):
  sh,t,_=find(after);adds.append(dict(sheet=sh,tab=t,afterId=after,values=v))
# ---- launch states (provider)
mod('TS-RUL-014','D','Verify that the launch-state list is one list kept separate from the restricted list, and that publishing a change to it changes which states can start a visit')
mod('TS-RUL-014','F','1. Open Configuration › Eligibility\n2. Check that launch states are one list, with no separate marketing-state list\n3. Add Ohio to the launch states and select Publish\n4. Read Async-restricted states\n5. Start eligibility on the website from Ohio\n6. Remove Ohio from the launch states, select Publish, and start eligibility from Ohio again')
mod('TS-RUL-014','G','State: Ohio (not restricted; a physician is licensed in Ohio)')
mod('TS-RUL-014','H','1. There is one launch-state list\n2. The restricted list is unchanged\n3. With Ohio on the launch list, the Ohio visitor passes the state check\n4. After Ohio is removed, a new Ohio visitor is hard-stopped and nothing is stored')
mod('TS-RUL-014','I','P1')
mod('TS-RUL-043','D','Verify that a visitor in a state that is not restricted but where no active physician holds a licence is stopped')
mod('TS-RUL-043','E','Active physicians licensed in OH and MI only; Oregon not restricted and on the launch-state list')
add('TS-RUL-043',dict(A='TS-RUL-077',B='State Lists',C='Functional',
 D='Verify that the Eligibility tab shows the physician licensed states per physician and read-only',
 E='Super Admin signed in; two active physicians: Dr. Nora Whitfield licensed in OH and MI, Dr. Samuel Adeyemi licensed in MI and CT (synthetic)',
 F='1. Open Configuration › Eligibility\n2. Read the physician licensed states section\n3. Try to add or remove a licensed state there',
 G='Dr. Nora Whitfield: OH, MI; Dr. Samuel Adeyemi: MI, CT',
 H='1. Licensed states are listed under each physician\'s name (Whitfield: OH, MI; Adeyemi: MI, CT), not as one combined list\n2. The section cannot be edited on this tab; licences are changed in the physician\'s Profile & licensure',
 I='P2',J='Automatable',N='M1'))
mod('TS-SET-057','D','Verify that each physician\'s licence list is one record shown in their Profile & licensure and under their name in Configuration → Eligibility, and a profile change shows in Eligibility')
mod('TS-SET-057','E','Two active physicians with licences; Eligibility tab available')
mod('TS-SET-057','F','1. Add a licence in Dr. Whitfield\'s Profile & licensure\n2. Open Configuration → Eligibility (physician licensed states)\n3. Remove a licence in Dr. Whitfield\'s Profile & licensure\n4. Reopen Configuration → Eligibility')
mod('TS-SET-057','G','Dr. Nora Whitfield (synthetic): Michigan added, Ohio removed; Dr. Samuel Adeyemi (synthetic): licensed in Ohio, unchanged')
mod('TS-SET-057','H','1. Michigan shows under Dr. Whitfield in Eligibility, not under Dr. Adeyemi\n2. Ohio no longer shows under Dr. Whitfield but still shows under Dr. Adeyemi\n3. Eligibility lists the states per physician, not as one combined list')
# ---- patient website
mod('TS-ELIG-021','D','A visitor currently in a launch state that is not restricted and where a physician is licensed passes the state check')
mod('TS-ELIG-021','E','Launch states and licence states configured')
mod('TS-ELIG-021','F','1. Start a visit\n2. Select each launch state that is licensed\n3. Check the outcome')
mod('TS-ELIG-021','G','EP valid class representatives: California, Florida, Michigan (launch states, licensed in test config); Daniel Okafor, DOB 1985-09-30, male, currently in Florida, mobile (512) 555-0187, daniel.okafor@example.com')
mod('TS-ELIG-025','D','A visitor in a state that is not restricted but where no active physician is licensed is hard-stopped (not queued with a licensure alert)')
mod('TS-ELIG-025','E','No active physician licensed in the test state; test state on the launch-state list')
mod('TS-ELIG-025','F','1. Confirm the state is not restricted, is a launch state, and no active physician is licensed there\n2. Start a visit from that state\n3. Check the outcome and the Provider Portal queue')
mod('TS-ELIG-025','G','Oregon (unlicensed for every physician and added to the launch states in test config); Olivia Grant, DOB 1993-12-01, female, currently in Oregon, olivia.grant@example.com')
add('TS-ELIG-025',dict(A='TS-ELIG-064',B='Not a Launch State',C='Functional',
 D='A visitor in a state that is not restricted and where a physician is licensed, but which is not a launch state, is hard-stopped',
 E='Alabama not restricted and licensed in test config, and not on the launch-state list',
 F='1. Confirm Alabama is not restricted, is licensed and is not a launch state\n2. Start a visit from Alabama\n3. Check the outcome, the stored data and the Provider Portal queue',
 G='Marcus Hale (synthetic), DOB 1987-04-22, male, currently in Alabama, marcus.hale@example.com, (205) 555-0143',
 H='Hard stop with the referral page; no visitor data, account or visit is stored and nothing reaches the physician queue. The stop message wording is pending (Needs Clarification in ECURA-140).',
 I='P1',J='Automatable',N='M1'))
mod('TS-ELIG-037','D','Changing a physician\'s licence states applies to new eligibility checks and to that physician\'s entry on the Physician Credentials page')
mod('TS-ELIG-037','F','1. Remove a licensed state from the physician\'s licences\n2. Run an eligibility check from that state\n3. Open Physician Credentials\n4. Restore the configuration')
mod('TS-ELIG-037','G','Licence state removed: Texas (no other active physician licensed in Texas; Texas on the launch list in test config); Daniel Okafor, DOB 1985-09-30, male, currently in Texas, mobile (512) 555-0187, daniel.okafor@example.com')
mod('TS-ELIG-039','D','Only an Administrator can change the restricted list, per-condition state rules, the launch-state list and licence states; a Visitor or Patient session cannot (UI or API)')
mod('TS-WEB-029','D','Physician Credentials page shows each physician\'s name, board certification, NPI and "Licensed in" state badges, and no licence numbers or expiry dates')
mod('TS-WEB-029','H','For each physician, the name, board certification, NPI and one "Licensed in" badge per licensed state are shown; no licence number or expiry date appears on the page or in its page source.')
mod('TS-WEB-030','D','Credentials page lists each physician\'s configured licence states with the exact licensure disclaimer, and a configuration change appears without a code release')
mod('TS-WEB-030','F','1. Compare each physician\'s listed states with their configuration\n2. Read the disclaimer\n3. Add a licence state to one physician in configuration, reload, then revert')
mod('TS-WEB-030','H','Each physician\'s states match their configuration before and after the change, and the added state shows only under that physician; disclaimer reads exactly "Physician licensure does not indicate that Ecura Health currently offers services in every listed state."')
add('TS-WEB-030',dict(A='TS-WEB-072',B='Physician Credentials',C='Functional',
 D='With two active physicians, the Physician Credentials page shows each physician\'s licensed states separately',
 E='Two active physicians: Dr. Nora Whitfield licensed in OH and MI, Dr. Samuel Adeyemi licensed in MI and CT (synthetic)',
 F='1. Open Physician Credentials from the footer\n2. Read each physician\'s "Licensed in" badges',
 G='Dr. Nora Whitfield: OH, MI; Dr. Samuel Adeyemi: MI, CT',
 H='Each physician shows only their own states (Whitfield: OH, MI; Adeyemi: MI, CT); a state held by both appears under both. The page layout for several physicians is pending (Needs Clarification in ECURA-158).',
 I='P2',J='Automatable',N='M1'))
mod('TS-PORTAL-067','D','Returning patient now in a state no active physician is licensed in is hard-stopped on the new visit')
json.dump(dict(modify=mods,add=adds),open('scenario-changes.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(len(mods),'modifies',len(adds),'adds; rows:',sorted({m['id'] for m in mods}))
