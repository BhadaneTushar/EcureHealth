// Builds jira-ops/<KEY>.json for the Dr. Perez Questions Sheet answers of 2026-12-07 (dry-run input for ../apply-ac.cjs)
const fs=require('fs'),path=require('path');
const C='[Confirmed — Dr. Perez, Questions Sheet 2026-12-07]';
const C72='[Confirmed — Dr. Perez, Questions Sheet 2026-12-07; CIF v7.2]';
const ER='"Based on your responses, we are unable to treat your condition through Ecura Health. We recommend going to the nearest emergency room now. If this is an emergency, call 911. Your payment has not been processed, and you owe nothing for this visit."';
const UC='"Based on your responses, we are unable to treat your condition through Ecura Health. We recommend going to an urgent care clinic today for an in-person evaluation. Your payment has not been processed, and you owe nothing for this visit."';
const PCP='"Based on your responses, we are unable to treat your condition through Ecura Health. We recommend making an appointment with your primary care provider within 1 to 3 days for an in-person evaluation. Your payment has not been processed, and you owe nothing for this visit."';
const HS='Hard stops end the visit immediately and are used only for: unapproved state, age less than 18, certain gender-related conditions, suicidal-ideation questions, Motion Sickness when the patient is greater than 65 years of age, and no prescription left to select because all are hidden by the patient\'s responses.';
const NOMID='There is no emergency (911) screen during the questionnaire, for new visits and Bridge Refills alike: red flags, including ER-level ones, are shown only after Submit.';
const PRICE='The work or school note add-on costs $14.99.';
const R=(match,...w)=>({op:'replace',match,with:w}), A=(match,...w)=>({op:'insertAfter',match,with:w}), DEL=m=>({op:'replace',match:m,with:[]});
const ops={
'ECURA-276':[
 {op:'summary',with:'As a Patient, I should be able to see the "Emergency room now" referral, including when to call 911, as soon as I submit answers that indicate I need emergency care, so that I seek urgent help immediately.'},
 R('[Needs Clarification — Dr. Perez (10-26) wants every red-flag answer hidden',`${NOMID} ${C}`),
 R('The screen is shown only for answers configured as emergency-level','Only ER-level red flags lead to the "Emergency room now" referral at Submit; Urgent Care and PCP red flags and yellow flags never do.'),
 R('The screen tells the patient to call 911',`An ER-level red flag shows the "Emergency room now" message at Submit: ${ER} ${C72}`),
 DEL('The screen does not offer a way to continue the questionnaire.'),
 DEL('[Needs Clarification — exact screen wording; the client prototypes use'),
],
'ECURA-321':[
 R('[Needs Clarification — the Refill CIF marks HTN chest pain',`Bridge Refills follow the same rule as acute visits: red flags, including ER-level ones such as HTN chest pain, are shown only after Submit; there is no 911 screen during the refill questionnaire. ${C}`),
 R('[Needs Clarification — the SRS makes thyroid palpitations a yellow flag',`Palpitations on thyroid medication are a red flag with the referral "Primary care provider within 1 to 3 days". ${C}`),
],
'ECURA-320':[
 {op:'summary',with:'As a Patient, I should be able to confirm that I still take my medication, when it was last filled at the pharmacy and how much I have left, so that the Physician never restarts a stopped medication.'},
 R('The refill visit asks whether the patient is currently taking the medication, when it was last prescribed','The refill visit asks whether the patient is currently taking the medication, the date of the last pharmacy fill, and how many days of medication are left.'),
 R('A future last-prescribed date shows','A future last-fill date shows "Enter a date in the past."'),
 R('A patient who has been off the medication too long, or whose last fill was too long ago',`Refill history is based on the last pharmacy fill date, not on when the patient says they last took the medication. ${C}`,`A last pharmacy fill more than 6 months ago is a red flag: the patient can still finish the questionnaire and gets the referral at submit (EPIC-REF-US-003). ${C}`,`A recently reported dose with a last fill more than 6 months ago is noncompliance and is still the same red flag. ${C}`),
 DEL('[Needs Clarification — Dr. Perez to confirm the thresholds; proposed'),
],
'ECURA-400':[
 A('Symptoms and history: STATIN_MUSCLE_SX',`Palpitations on thyroid medication: red flag, referral "Primary care provider within 1 to 3 days". ${C}`),
 R('A refill case shows the last-prescribed date','A refill case shows the last pharmacy fill date from the patient\'s proof of current use.'),
 R('[Needs Clarification — pending from Dr. Perez: how long since the last fill',`A last pharmacy fill more than 6 months ago is a red flag (referral), including when the patient reports a recent dose; a recent dose with an old fill date is noncompliance. ${C}`),
],
'ECURA-167':[
 A('Before the questionnaire starts, the visitor sees the exclusions',`Methimazole and PTU are not available for hypothyroidism because they treat hyperthyroidism; they are not in the hypothyroidism medication list. ${C}`),
],
'ECURA-278':[
 R('[Needs Clarification — the SRS also excludes methimazole/PTU',`Methimazole and PTU are excluded for hypothyroidism because they treat hyperthyroidism; they are shown as not available and are not in the hypothyroidism medication list. ${C}`),
],
'ECURA-473':[
 R('[Needs Clarification — methimazole and PTU are named in the story',`Methimazole and PTU are excluded for hypothyroidism because they treat hyperthyroidism; they are not in the hypothyroidism medication list. ${C}`),
],
'ECURA-275':[
 R('[Needs Clarification — CIF v7 says "No hint text appears under any question"',
   `Guidance text appears only under the physician-note box. Hint text appears only where it helps the patient answer correctly: photo uploads (how to take the photo: good lighting, close-up, no filters); lab values, for example hemoglobin A1c (where to find the number, and to choose "I don't know" if they don't have it); kidney disease stage ("If you're not sure of your stage, choose I don't know"); height, weight and date fields (the format expected); and the physician-note box. ${C}`,
   `No hint text appears anywhere else; a new hint needs Dr. Perez's approval first. ${C}`),
 R('What the pain score does is set per condition in the CIF','What the pain score does is set per condition in the CIF (typically 9–10 rejects and 7–8 is a Yellow Flag where pain is a warning sign; 9–10 is a Yellow Flag where pain is expected; information only for gout). Pain that points to a different diagnosis still rejects without a rating. The per-condition pain rows are approved in CIF v7.2. '+C72),
 R('Questions marked "System" in the CIF are answered automatically','Questions marked "System" in the CIF are answered automatically from the patient\'s Ecura record and are not shown (for example a prior Ecura visit for the same condition in the past 3 months gives a Yellow Flag). All cross-visit rules, including those marked "NEW — needs physician approval", are approved in CIF v7.2. '+C72),
 R('No screen, message or count during the questionnaire tells the patient',`No screen, message or count during the questionnaire tells the patient that an answer is a red or yellow flag; the patient continues to the end of the form. ${NOMID} ${C}`),
 R('[Needs Clarification — CIF v7 still ends the visit mid-form beyond state, age and sex',
   `Answers that CIF v7 marked STOP NOW or "I do not want treatment" (Cold Sore Prevention, Male Pattern Baldness, Nausea/Vomiting, Period Delay, Halitosis, Tick Bite) are red flags: the patient continues the visit and receives the referral after submitting the questionnaire. ${C72}`,
   `${HS} ${C72}`),
],
'ECURA-302':[
 R('[Needs Clarification — the Eyelash CIF calls the photo optional',`Eyelash Thinning: the eyelash photos (both eyes open, looking straight ahead; both eyes closed) are required. ${C}`),
],
'ECURA-47':[ R('[Needs Clarification — the work/school note add-on price',`${PRICE} ${C}`) ],
'ECURA-132':[ R('[Needs Clarification — the work or school note add-on price]',`${PRICE} ${C}`) ],
'ECURA-305':[ R('[Needs Clarification — the add-on note price is still to be set',`The work note and school note add-on each cost $14.99. ${C}`) ],
'ECURA-168':[ R('[Needs Clarification — the work/school note add-on price (ECURA-47)]',`${PRICE} ${C}`) ],
'ECURA-380':[ R('[Needs Clarification — the add-on note amount',`The work or school note add-on amount is $14.99 (see EPIC-DEC-US-019). ${C}`) ],
'ECURA-387':[ R('[Needs Clarification — the add-on note price, to be set by Dr. Perez',`The note add-on price is $14.99. ${C}`) ],
'ECURA-460':[ R('[Needs Clarification — the note fee: the add-on price is not set',`The note add-on fee is $14.99. ${C}`) ],
'ECURA-153':[
 R('[Needs Clarification — client approval of the other comparison figures]',`The comparison figures from the client website prototype are approved: urgent care "Typical cost $150 to $250" and "Wait time 1 to 3 hours", and the typical telemedicine rows. ${C}`),
 A('"Which states are you available in?" answers',`The FAQ includes the prior-authorization policy (Ecura Health does not process insurance prior authorizations). ${C}`),
],
'ECURA-89':[
 R('[Needs Clarification — the library header says 50 conditions but has 46 sections',`No condition-specific rejection messages are needed for Birth Control, Emergency Contraception, Erectile Dysfunction, Performance Anxiety, Tick Bite Prophylaxis or Work Note: as of CIF v7.2 every red flag uses one of three generic messages (EPIC-REF-US-003 / ECURA-311). ${C}`),
],
'ECURA-263':[
 A('The patient cannot submit the visit.',`Having no prescription left to select because every option is hidden by the patient's responses is a hard stop. ${C72}`),
],
'ECURA-311':[
 R('The page and document contain: Ecura Health logo','The page and document contain: Ecura Health logo and business name; the title "In-Person Care Recommendation"; the patient\'s full name; the date of submission; the condition selected; the generic message for the recommended level of care (AC-EPIC-REF-US-003.3); and a statement that no consultation fee was charged.'),
 R('For a PCP-level referral, the page tells the patient','For a PCP-level referral, the page tells the patient to make an appointment with their primary care provider within 1 to 3 days and lists no urgent cares; non-urgent exclusions never generate an urgent-care referral or list. '+C),
 R('Each red flag has one urgency, set in the CIF v7 Referral Urgency column',
   'Each red flag has one urgency, set in the CIF Referral Urgency column: ER (Emergency room now), Urgent Care (Urgent care today), PCP (Primary care provider within 1 to 3 days) or Redirect (start a different Ecura visit instead, e.g. Cold Sores). [Confirmed — Questions Sheet R33; CIF v7 Legend "Referral Urgency"; Dr. Perez, Questions Sheet 2026-12-07]',
   `Every red flag uses one of three generic messages; there are no condition-specific referral messages. ${C72}`,
   `Emergency room now: ${ER} ${C72}`,
   `Urgent care today: ${UC} ${C72}`,
   `Primary care provider within 1 to 3 days: ${PCP} ${C72}`),
 R('Non-urgent red flags use the PCP level',`Non-urgent red flags use the PCP level (primary care provider within 1 to 3 days); non-urgent eligibility exclusions do not automatically generate an urgent-care referral. Hard stops (EPIC-ELIG-US-001; the clinical hard stops in EPIC-INTAKE-US-001) stay on the hard-stop referral page. [Confirmed — CIF v7 Legend "Referral Urgency"; Questions Sheet R33, Dr. Perez; Dr. Perez, Questions Sheet 2026-12-07]`),
],
'ECURA-454':[
 R('The PDF shows the standardized message','The PDF shows the generic message for the recommended level of care (EPIC-REF-US-003.3).'),
 R('The PDF shows the recommended level of care from the CIF v7 Referral Urgency column','The PDF shows the recommended level of care from the CIF Referral Urgency column: ER (Emergency room now), Urgent Care (Urgent care today) or PCP (Primary care provider within 1 to 3 days; for pregnancy "or OB/midwife"), and states that no consultation fee was charged. [Confirmed — Questions Sheet R33; CIF v7 Legend "Referral Urgency"; Dr. Perez, Questions Sheet 2026-12-07]'),
],
'ECURA-77':[
 R('Each red-flag rule has one referral urgency','Each red-flag rule has one referral urgency, starting from the Referral Urgency column in the CIF: ER (go to the emergency room now), Urgent Care (go to an urgent care clinic today), PCP (see your primary care provider within 1 to 3 days) or Redirect (start a different Ecura visit instead, e.g. Cold Sores). Each level uses its one generic patient message (EPIC-REF-US-003). [Confirmed — E-1106-11, Dr. Perez email; CIF v7 Legend "Referral Urgency"; Dr. Perez, Questions Sheet 2026-12-07]'),
],
'ECURA-482':[
 R('A total of 3 or more on either screen is a Red Flag',`A total of 3 or more on either screen is a Red Flag: the patient finishes the questionnaire and at Submit sees the generic message for the flag's care level; there is no anxiety- or depression-specific message. ${C72}`),
 DEL('[Needs Clarification — the wording of the anxiety and depression rejection messages'),
],
'ECURA-268':[
 R('[Needs Clarification — the prior-authorization policy must be disclosed',`The consent step of every visit shows a reminder of the prior-authorization policy (Ecura Health does not complete prior authorization requests). ${C}`,`The policy is also listed in the FAQ (ECURA-153) and accepted with a required checkbox at account creation (EPIC-AUTH-US-015 / ECURA-226). ${C}`),
],
'ECURA-226':[
 A('The home address is not asked at account creation',`Account creation has a required checkbox acknowledging the prior-authorization policy (Ecura Health does not complete prior authorization requests); the account cannot be created until it is ticked. ${C}`),
],
'ECURA-32':[
 R('The invitation email is sent from "Ecura Health"',`The invitation email is sent from no-reply@ecurahealth.com with the sender name "Ecura Health". ${C}`,`Subject: "You're invited to the Ecura Health Provider Portal". The body names the inviter and the role, has a Set password button and says the link expires in 24 hours.`),
 R('[Needs Clarification — the sender email address',`A reply to the invitation goes to support@ecurahealth.com, so replies are not lost. ${C}`),
],
'ECURA-74':[
 R('The age hard stop is 18+ only',`The age hard stop is under 18 for every condition; Motion Sickness also hard-stops a patient greater than 65 years of age. Other age logic is done as option or flag rules using age (e.g. ED 65+ sildenafil 25 mg). ${C72}`),
],
'ECURA-140':[
 R('The age hard stop is 18+ only',`The age hard stop is under 18 for every condition; Motion Sickness also hard-stops a patient greater than 65 years of age. Other age logic is done as option or flag rules using age. ${C72}`),
],
'ECURA-68':[
 R('The answer outcomes are Hard stop (state, age, sex)','The answer outcomes are Hard stop, Red flag, Yellow flag, Green flag and Allergy flag. Each red flag carries a referral urgency: ER, Urgent Care, PCP or Redirect. Each answer option carries its own green, yellow or red flag. [Confirmed — CIF v7 Legend; Questions Sheet R41, Dr. Perez]',
   `${HS} Every other clinical exclusion is a red flag shown after Submit. ${C72}`),
],
'ECURA-251':[
 R('Dr. Perez supplies the medication information for all 252 options',`Dr. Perez supplies the medication information for all 252 options; the rows marked "NEW — needs physician approval" are approved in CIF v7.2. ${C72}`),
],
'ECURA-449':[
 R('Personalized Notes are shown as written in CIF v7',`Personalized Notes are shown as written in CIF v7.2; the rows marked "NEW — needs physician approval" are approved in v7.2. ${C72}`),
],
'ECURA-285':[
 R('[Needs Clarification — numeric ranges, the "elevated" threshold',`A blood pressure red flag, including an ER-level one, is shown only after Submit; there is no 911 screen during the refill questionnaire. ${C}`,
   '[Needs Clarification — numeric ranges, the "elevated" threshold and the "severely elevated" threshold; Dr. Perez (10-26) gave "very high (e.g., 200/150)" as a red flag with referral at the end; the PRD and client prototype use 180/110; the SRS adds 150/95 = yellow.]'),
],
};
const dir=path.join(__dirname,'jira-ops');fs.mkdirSync(dir,{recursive:true});
for(const [k,v] of Object.entries(ops))fs.writeFileSync(path.join(dir,k+'.json'),JSON.stringify(v,null,1));
console.log(Object.keys(ops).length,'stories,',Object.values(ops).reduce((a,v)=>a+v.length,0),'ops');
