// Batch 7 (2026-12-07): story items for the 46 stories in
// outputs/user-stories-agent/2026-12-01-questions-triage/client-answers-2026-12-07/final-preview.md
// (AC updated from Dr. Perez's Questions Sheet answers of 2026-12-07 and CIF v7.2).
// Used by build-changes-7.js. Old text comes from live-snapshot.json (refreshed 2026-12-07).
// M = rewrite one cell; R = find-and-replace inside the live text of one cell (throws when the text is not found);
// A = add a row after an anchor; C = already covered / no change (preview only).
// Still open for Dr. Perez, so not changed: Halitosis / Tick Bite "I do not want treatment" outcome, blood-pressure
// thresholds, wording of the prior-authorization checkbox and reminder, no-safe-option message before Submit,
// number and source of nearby primary care options.
module.exports = ({ M, A, C, P, T, cell, rowsOf, COL }) => {
const R = (book, id, column, pairs) => {
  let t = cell(book, id, column);
  for (const [from, to] of pairs) {
    if (!t.includes(from)) throw new Error(`R ${book} ${id} ${column}: text not found: ${from}`);
    t = t.split(from).join(to);
  }
  return M(book, id, column, t);
};
// every cell (B, D–H) of a workbook that matches re gets the replacement; cells listed in skip are left to explicit items
const SWEEP = (book, re, to, skip = []) => {
  const out = [];
  for (const r of rowsOf(book)) for (const c of 'BDEFGH') {
    const t = r[COL.indexOf(c)] || '';
    if (skip.includes(`${r[0]}.${c}`)) continue;
    if (re.test(t)) out.push(M(book, r[0], c, t.replace(re, to)));
  }
  return out;
};

// ---- exact CIF v7.2 texts
const BASE = 'Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation.';
const ER_MSG = `"${BASE} Please go to the emergency room now. If this is an emergency, call 911."`;
const UC_MSG = `"${BASE} Please go to an urgent care clinic today."`;
const PCP_MSG = `"${BASE} Please make an appointment with your primary care provider within 1 to 3 days."`;
const OWE = '"Your payment has not been processed. You owe nothing for this visit."';
const STATE_MSG = (s) => `"Not available in your state. Ecura Health does not currently offer asynchronous telemedicine services in ${s}. Please contact your primary care provider or visit an urgent care clinic."`;
const SEX_MSG = (c, s) => `"Service not applicable. This visit is intended for ${c} symptoms in patients assigned ${s} at birth. Please seek in-person evaluation for appropriate care."`;
const SELF_HARM_MSG = '"If you are thinking about hurting yourself, call or text 988 (Suicide & Crisis Lifeline) or call 911. You are not alone. We are not able to continue this visit. You have not been charged."';
const MOTION_MSG = '"For your safety, we can’t prescribe motion sickness medicine for adults 65 and older because of a higher risk of confusion and falls. Please talk with your primary care provider. You have not been charged."';
const COLD_MSG = '"You may benefit from treatment for your current cold sore. Please return to the main menu and select the Cold Sores visit for appropriate care."';
const MPB_MSG = '"Based on your response, treatment on this platform is not appropriate for you. Please follow up with an in-person provider."';
const NV_MSG = '"Based on your response, we are unable to safely treat you on this platform. Please follow up with an in-person provider."';
const FEMALE_ONLY = 'Bacterial Vaginosis, Birth Control, Emergency Contraception, Menstrual Cramps, Period Delay, Urinary Tract Infection (UTI), Vaginal Dryness and Yeast Infection';
const MALE_ONLY = 'Erectile Dysfunction, Male Pattern Baldness and Premature Ejaculation';

const MAYA = 'Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142';
const ELENA = 'Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187';
const HANNAH_O = 'Hannah Okafor (synthetic), DOB 1994-06-21, female, currently in Ohio, hannah.okafor@example.com, (614) 555-0129';
const ER_SUB = 'Emergency room now referral';

return [
  // ================================================================== A. Questions Sheet stories
  { key: 'ECURA-32', title: 'Provider invitation email sender and reply address', qs: [
    { q: 'Invitation is sent from no-reply@ecurahealth.com; replies go to support@ecurahealth.com', items: [
      M(P, 'TS-AUT-009', 'F', '1. As the Super Admin, open Configuration › Team & access and select "Add user"\n2. Choose User type "Provider", fill First name, Last name, Work email, Mobile, Role "Physician (MD/DO)", Credentials, NPI and Licensed states, then select "Send invite"\n3. Open the invitation email, read the sender, and select Reply to read the address the reply goes to (do not send)\n4. Select the link in the invitation\n5. Set and confirm a password, then set up the second factor\n6. Check the Status column for the user in Configuration › Team & access\n7. Sign in with the new password'),
      R(P, 'TS-AUT-009', 'H', [
        ['1. The invitation email arrives from "Ecura Health" with the subject', '1. The invitation email arrives from no-reply@ecurahealth.com with the sender name "Ecura Health" and the subject'],
        ["5. The sender address is a no-reply address on Ecura's domain (exact address to be provided)", '5. A reply to the invitation is addressed to support@ecurahealth.com, not to the no-reply address'],
      ]),
      C(['provider TS-AUT-032'], 'the resent invitation is the same email; sender and reply address are checked in TS-AUT-009'),
    ] },
  ] },

  { key: 'ECURA-47', title: 'Work or school note add-on price', qs: [
    { q: 'The work or school note add-on costs $14.99 (standalone note visit stays $39.99)', items: [
      M(T, 'TS-WEB-019', 'G', 'Refill: $39.99; standalone work or school note visit: $39.99; note add-on: $14.99'),
      R(T, 'TS-WEB-019', 'H', [['the work or school note price equals its configured price (note price still open — OQ-s1-05).', 'the standalone work or school note visit shows $39.99 and the note add-on shows $14.99 (Dr. Perez, Questions Sheet 2026-12-07).']]),
      M(P, 'TS-CAT-038', 'D', 'Verify that the Bridge Refill price is $39.99 and the work/school note add-on price is $14.99'),
      R(P, 'TS-CAT-038', 'H', [['2. The work/school note add-on price matches its configured value (amount still open — ECURA-47 Q1)', '2. The work/school note add-on price is $14.99; the standalone note visit stays $39.99']]),
      C(['patient TS-INTAKE-083', 'provider TS-VIS-023'], 'the standalone note visit is already $39.99'),
    ] },
  ] },

  { key: 'ECURA-68', title: 'Questionnaire editor: answer outcomes', qs: [
    { q: 'Outcomes are Hard stop, Red flag (with a care level), Yellow flag, Hides / Greys and Information only; no Green flag, Allergy flag or Redirect', items: [
      M(P, 'TS-FRM-004', 'G', 'Outcomes: Hard stop, Red flag (Emergency room now / Urgent care today / Primary care provider within 1 to 3 days), Yellow flag, Hides / Greys, Information only'),
      R(P, 'TS-FRM-004', 'H', [['3. The outcomes offered are Hard stop (state, age, sex), Red flag with a referral urgency (ER, Urgent Care, PCP or Redirect), Yellow flag, Green flag and Allergy flag; there is no advisory or exit outcome', '3. The outcomes offered are Hard stop, Red flag with one care level (Emergency room now, Urgent care today or Primary care provider within 1 to 3 days), Yellow flag, Hides / Greys and Information only; there is no Green flag, Allergy flag or Redirect, and no advisory or exit outcome (CIF v7.2 "Rule types")']]),
      R(P, 'TS-FRM-018', 'F', [['1. Set every answer option of every editable question to "Green, no flag"', '1. Leave every answer option of every editable question with no Red flag, Yellow flag or Hard stop outcome']]),
      R(P, 'TS-RUL-032', 'F', [['3. Confirm every answer option outcome is "Green, no flag"', '3. Confirm no answer option has a Red flag, Yellow flag or Hard stop outcome']]),
    ] },
    { q: 'The most urgent care level decides the referral; hard stops show their own message instead', items: [
      M(P, 'TS-FRM-016', 'D', 'Verify that the most urgent care level decides the referral when several red-flag outcomes are triggered'),
      M(P, 'TS-FRM-016', 'E', 'Five options configured as red flags: A = Urgent care today, B = Emergency room now, C = Urgent care today, D = Primary care provider within 1 to 3 days, E = Primary care provider within 1 to 3 days'),
      M(P, 'TS-FRM-016', 'H', '1. A only → Urgent care today 2. A and C → Urgent care today 3. A and B → Emergency room now 4. A and D → Urgent care today 5. D and E → Primary care provider within 1 to 3 days. Only one level is shown each time, in the order Emergency room now, Urgent care today, Primary care provider within 1 to 3 days'),
      M(P, 'TS-FRM-005', 'F', '1. As a patient, pick the hard-stop answer\n2. Read the message shown and the buttons on that screen\n3. Try Continue'),
      M(P, 'TS-FRM-005', 'H', '1. The configured message is shown in place on that screen with a "Return to conditions" button\n2. Continue is disabled and no charge is made\n3. The message does not name the answer or rule that triggered it'),
    ] },
    { q: 'No Green flag in the queue either: an unflagged visit has no flag marker', items: [
      M(P, 'TS-QUE-011', 'D', 'Verify that red-flagged cases are red, yellow-flagged cases yellow, unflagged cases unhighlighted, and each flagged row shows its flag marker'),
      M(P, 'TS-QUE-011', 'E', 'A yellow-flagged and an unflagged case in Pending review; a red-flagged case in Referral issued'),
      M(P, 'TS-QUE-011', 'G', 'Yellow: UTI with recurrent symptoms; no flag: acne; red: UTI with flank pain'),
      R(P, 'TS-QUE-011', 'H', [['2. Green case has no highlighting and a Green flag marker', '2. The unflagged case has no highlighting and no flag marker (there is no Green flag)']]),
      M(P, 'TS-QUE-014', 'E', 'Mixed unflagged and yellow-flagged cases in Pending review'),
      M(P, 'TS-QUE-014', 'G', '2 yellow-flagged, 3 unflagged cases'),
      M(P, 'TS-QUE-014', 'H', '1. Yellow-flagged cases are grouped together, ahead of unflagged cases when sorted by severity'),
    ] },
    { q: 'Not changed', items: [
      C(['provider TS-FRM-002'], 'the editor keeps the optional "Help text" field per question (left as an editor capability in the AC, final-preview section 4); the patient side shows no hint text (patient TS-INTAKE-164)'),
    ] },
  ] },

  { key: 'ECURA-74', title: 'Hard-stop rules per condition', qs: [
    { q: 'Sex hard stop applies to 11 conditions', items: [
      M(P, 'TS-RUL-025', 'D', 'Verify that the sex hard stop applies female-only to the eight female-only conditions and male-only to the three male-only conditions of CIF v7.2'),
      M(P, 'TS-RUL-025', 'F', '1. Start a visit for each female-only condition with sex at birth Male\n2. Start the same visits with Female\n3. Start a visit for each male-only condition with Female, then Male\n4. Start an Acne visit with each sex'),
      M(P, 'TS-RUL-025', 'G', `Visitors: Adam Novak (Male), Sara Lindqvist (Female)\nFemale only: ${FEMALE_ONLY}\nMale only: ${MALE_ONLY}`),
      M(P, 'TS-RUL-025', 'H', '1. Each female-only condition + Male: stopped\n2. Each female-only condition + Female: pass\n3. Each male-only condition + Female: stopped; + Male: pass\n4. Acne passes for both; no other condition has a sex hard stop'),
    ] },
    { q: 'Age hard stop: under 18 for every condition; Motion Sickness also stops at 65 or older', items: [
      R(T, 'TS-ELIG-029', 'H', [['only the 18+ hard stop applies at eligibility; other age logic runs later as option or flag rules (CIF v7).', 'only the under-18 hard stop applies to Erectile Dysfunction (Motion Sickness is the one condition that also stops at 65 or older); other age logic runs later as option or flag rules (CIF v7.2).']]),
      A(T, 'TS-ELIG-029', 'TS-ELIG', {
        B: 'Motion Sickness 65 or older', C: 'Functional',
        D: 'Motion Sickness is hard-stopped for a patient aged 65 or older, checked from the date of birth when Motion Sickness is selected, with its own message',
        E: 'Motion Sickness live; dates computed relative to the test-run date (examples for 2026-12-07)',
        F: '1. Start a Motion Sickness visit with each date of birth\n2. Read the screen shown after the date of birth is given\n3. Try Continue, then select "Return to conditions"\n4. Start a Seasonal Allergies visit with the 65-today date of birth',
        G: 'Walter Hughes, sex at birth Male, currently in Ohio, walter.hughes@example.com, (614) 555-0158; DOB 1961-12-08 (64 years 364 days) · 1961-12-07 (65 today) · 1956-03-02 (70)',
        H: `1961-12-08 passes the age check. 1961-12-07 and 1956-03-02 stop on that screen with ${MOTION_MSG}; Continue is disabled, "Return to conditions" opens the condition list, and no visit or charge is created. The same 65-year-old passes the age check for Seasonal Allergies.`,
        I: 'P1', J: 'Automatable' }),
      M(T, 'TS-ELIG-055', 'D', 'On a return visit the age is calculated from the stored date of birth on the new visit\'s date, not the age at account creation, at the Motion Sickness 65-or-older boundary'),
      M(T, 'TS-ELIG-055', 'E', 'Returning patient whose account was created at age 64 through another condition; Motion Sickness live'),
      M(T, 'TS-ELIG-055', 'F', '1. Sign in as the returning patient\n2. Select Motion Sickness the day before the 65th birthday\n3. Repeat on the birthday and the day after'),
      M(T, 'TS-ELIG-055', 'G', 'Raymond Feld (returning patient), stored DOB 1961-12-08, sex at birth Male, currently in Ohio, raymond.feld@example.com: visit dates 2026-12-07 (64 years 364 days), 2026-12-08 (65), 2026-12-09'),
      M(T, 'TS-ELIG-055', 'H', `No date of birth is asked; the age on the visit date is taken from the stored DOB: 2026-12-07 → Motion Sickness continues; 2026-12-08 and 2026-12-09 → hard stop when Motion Sickness is selected, with ${MOTION_MSG}`),
    ] },
    { q: 'State message uses the CIF v7.2 text and names the visitor\'s state', items: [
      M(T, 'TS-ELIG-022', 'H', `The message reads ${STATE_MSG('Tennessee')} in the first run and the same text naming Vermont in the second; "Alaska" never appears.`),
      R(T, 'TS-REF-001', 'H', [['"Ecura Health is not currently available in New York. Please contact your primary care provider or visit an urgent care clinic."', STATE_MSG('New York')]]),
      C(['provider TS-RUL-027', 'provider TS-RUL-002', 'patient TS-ELIG-028'], 'the state message naming the actual state, the editable message per stop and the under-18 text ("Ecura Health services are available to patients 18 years of age and older only…") already match CIF v7.2'),
    ] },
    { q: 'Answer-level hard stops are set as answer outcomes, with no release', items: [
      C(['provider TS-FRM-004, TS-FRM-005 (updated under ECURA-68)', 'provider TS-CAT-077 (updated under ECURA-44)'], 'Hard stop is an answer outcome in the questionnaire editor and is published without a release'),
    ] },
  ] },

  { key: 'ECURA-77', title: 'Red and yellow flag rules', qs: [
    { q: 'Each red flag has one care level: Emergency room now, Urgent care today or Primary care provider within 1 to 3 days; no Redirect', items: [
      M(P, 'TS-FRM-033', 'D', 'Verify that a red-flag answer\'s care level offers exactly Emergency room now, Urgent care today and Primary care provider within 1 to 3 days'),
      M(P, 'TS-FRM-033', 'F', '1. Mark an answer as a red flag 2. Open the care level choice 3. Read the options'),
      M(P, 'TS-FRM-033', 'H', 'Exactly three levels: Emergency room now, Urgent care today, Primary care provider within 1 to 3 days; no Redirect or OB/GYN level and no design-only outcome such as Recommended care or Emergency screen (CIF v7.2 "Rule types")'),
      M(P, 'TS-RUL-004', 'D', 'Verify that the user can mark an answer option as a red flag with a physician note, a care level of Emergency room now, Urgent care today or Primary care provider within 1 to 3 days, and a linked rejection message'),
      R(P, 'TS-RUL-004', 'F', [['3. Set urgency Urgent Care, then Emergency', '3. Set the care level to Urgent care today, then Emergency room now, then Primary care provider within 1 to 3 days']]),
      M(P, 'TS-RUL-004', 'H', '1. The option is saved as a red flag\n2. The note, care level and linked message are saved\n3. The care level offers only Emergency room now, Urgent care today and Primary care provider within 1 to 3 days'),
      M(P, 'TS-RUL-008', 'E', 'Rules that can fire an Urgent care today and an Emergency room now red flag and a yellow flag'),
      R(P, 'TS-RUL-008', 'H', [['1. The patient sees the Emergency level', '1. The patient sees only the "Emergency room now" referral, the most urgent level']]),
    ] },
    { q: 'Other per-answer outcomes; pregnancy red flags; no Green or Allergy flag', items: [
      C(['provider TS-FRM-004, TS-FRM-016, TS-FRM-018, TS-RUL-032 (updated under ECURA-68)'], 'outcome list, precedence and "no Green flag" are covered there'),
      C(['patient TS-REF-050 (updated under ECURA-311)'], 'pregnancy red flags: PCP within 1 to 3 days or Urgent care today, same wording, no "or OB/midwife"'),
      C(['provider TS-REF-024'], 'the linked rejection message kept on the flagged visit for the physician is unchanged in the AC'),
    ] },
  ] },

  { key: 'ECURA-89', title: 'Rejection message library', qs: [
    { q: 'No condition-specific rejection messages are needed for the six conditions: every red flag uses one of three generic messages', items: [
      C(['patient TS-REF-012, TS-REF-043', 'patient TS-REF-014 (updated under ECURA-311)'], 'wording identical across conditions is already checked; the three generic messages are checked word for word in TS-REF-014'),
      C([], 'left unchanged: provider TS-RUL-070 (Rejection library "Level of care" list from the live design) — the physician decline library is not changed by this answer; attorney review of the library (ECURA-89 Q4) is still open'),
    ] },
  ] },

  { key: 'ECURA-132', title: 'Visit total with a note add-on', qs: [
    { q: 'The add-on note is $14.99', items: [
      R(T, 'TS-PORTAL-033', 'G', [['(note price TBD — OQ-s5-33)', '(note add-on $14.99)']]),
      M(T, 'TS-PORTAL-033', 'H', 'With the note, the visit total lists the $39.99 visit fee and the $14.99 note, $54.98 in all; without it, no note line is shown and the total is $39.99'),
    ] },
  ] },

  { key: 'ECURA-140', title: 'Eligibility hard stops', qs: [
    { q: 'A hard stop shows its own message in place on that screen with "Return to conditions"; Continue is disabled; it is not the In-Person Care Recommendation', items: [
      R(T, 'TS-ELIG-035', 'D', [['"Return to Condition"', '"Return to conditions"']]),
      R(T, 'TS-ELIG-035', 'F', [['Select Return to Condition', 'Select Return to conditions']]),
      R(T, 'TS-ELIG-035', 'H', [['the patient-facing warning is shown with a "Return to Condition" button, and nothing from the stopped attempt is stored (CIF v7).', 'the stop message is shown in place on that screen with a "Return to conditions" button, no charge is made and nothing from the stopped attempt is stored (CIF v7.2).']]),
      R(T, 'TS-ELIG-013', 'F', [['2. Check the referral page appears', '2. Check the stop message appears in place on the same screen']]),
      R(T, 'TS-ELIG-014', 'F', [['2. Check the referral page', '2. Check the stop message']]),
      R(T, 'TS-ELIG-014', 'H', [['only the referral page is shown', 'only the under-18 stop message is shown on that screen']]),
      R(T, 'TS-ELIG-020', 'D', [['and sees the referral page', 'and sees the state stop message on that screen']]),
      R(T, 'TS-ELIG-020', 'H', [['referral page shown;', 'the state message is shown in place with "Return to conditions";']]),
      R(T, 'TS-ELIG-023', 'H', [['hard stop with referral page', 'hard stop with the stop message on that screen']]),
      R(T, 'TS-ELIG-024', 'H', [['Hard stop with referral page naming Kentucky', 'Hard stop with the state message naming Kentucky, shown on that screen']]),
      R(T, 'TS-ELIG-025', 'H', [['Hard stop with referral page;', 'Hard stop with the stop message on that screen;']]),
      R(T, 'TS-ELIG-064', 'H', [['Hard stop with the referral page;', 'Hard stop with the stop message on that screen;']]),
      R(T, 'TS-ELIG-033', 'D', [['gets one stop, the referral page and no charge', 'gets one stop message on that screen and no charge']]),
      R(T, 'TS-ELIG-033', 'H', [['Single hard stop and referral page, no charge', 'Single hard stop with its message on that screen, no charge']]),
      R(T, 'TS-ELIG-041', 'H', [['Both attempts hard-stop with the referral page', 'Both attempts hard-stop with the stop message on that screen']]),
      R(T, 'TS-PORTAL-066', 'H', [['Hard stop with the referral page naming New York', 'Hard stop with the state message naming New York, shown on that screen']]),
    ] },
    { q: 'Sex hard stop: 11 conditions, with the "Service not applicable" message', items: [
      M(T, 'TS-ELIG-030', 'G', `DT rules, one run per condition: ${FEMALE_ONLY} + male · ${MALE_ONLY} + female; Daniel Okafor, DOB 1985-09-30, male, currently in Florida, daniel.okafor@example.com; Maya Thornton, DOB 1991-04-12, female, currently in Ohio, maya.thornton@example.com`),
      M(T, 'TS-ELIG-030', 'H', `Each non-fitting combination is a hard stop on that screen with the message naming the condition and the sex it is for, e.g. ${SEX_MSG('Urinary Tract Infection (UTI)', 'female')}; Continue is disabled and "Return to conditions" is offered.`),
      M(T, 'TS-ELIG-031', 'G', `DT rules, one run per condition: ${FEMALE_ONLY} + female · ${MALE_ONLY} + male; Maya Thornton, DOB 1991-04-12, female, currently in Ohio, mobile (614) 555-0142, maya.thornton@example.com; Daniel Okafor, DOB 1985-09-30, male, currently in Florida, daniel.okafor@example.com`),
    ] },
    { q: 'Age hard stop: under 18; Motion Sickness 65 or older', items: [
      C(['patient new TS-ELIG scenario and TS-ELIG-029, TS-ELIG-055 (under ECURA-74)', 'patient TS-ELIG-026, TS-ELIG-028'], 'under-18 boundary and message are already covered; the Motion Sickness stop is added under ECURA-74'),
    ] },
    { q: 'Not changed', items: [
      C([], 'left unchanged: patient TS-ELIG-064 keeps "The stop message wording is pending" for a state that is not a launch state (CIF v7.2 has one state message; the AC does not say it is used for non-launch states)'),
    ] },
  ] },

  { key: 'ECURA-153', title: 'Website comparison figures and FAQ', qs: [
    { q: 'Comparison figures from the website prototype are approved', items: [
      R(T, 'TS-WEB-025', 'G', [['(figures per OQ-s1-23)', '(urgent care: "Typical cost $150 to $250", "Wait time 1 to 3 hours")']]),
      R(T, 'TS-WEB-025', 'H', [['shown with client-approved figures.', 'shown with the approved figures: urgent care "Typical cost $150 to $250" and "Wait time 1 to 3 hours", and the typical telemedicine rows as in the website prototype (Dr. Perez, Questions Sheet 2026-12-07).']]),
    ] },
    { q: 'The FAQ includes the prior-authorization policy', items: [
      A(T, 'TS-WEB-026', 'TS-WEB', {
        B: 'Common Questions', C: 'Functional',
        D: 'The FAQ lists the prior-authorization policy: Ecura Health does not process insurance prior authorizations',
        E: '—',
        F: '1. Open the FAQ section on the home page\n2. Select "Show all" and find the question about insurance prior authorization\n3. Select it and read the answer',
        G: 'FAQ entry on prior authorization (question and answer wording per the published FAQ; remaining FAQ wording is still open — ECURA-153 Q4)',
        H: 'A prior-authorization question is listed; its answer states that Ecura Health does not process (complete) insurance prior authorization requests; the answer is not empty.',
        I: 'P2', J: 'Automatable' }),
    ] },
  ] },

  { key: 'ECURA-167', title: 'Hypothyroidism refill: Methimazole and PTU', qs: [
    { q: 'Methimazole and PTU are not in the hypothyroidism medication list', items: [
      C(['patient TS-INTAKE-039 (updated under ECURA-278)'], 'the hypothyroidism list and its "not available" entries are checked there'),
      C(['patient TS-WEB-034'], 'the website exclusions scenario covers Hypertension and Hyperlipidemia only; it is not contradicted'),
    ] },
  ] },

  { key: 'ECURA-168', title: 'Payment-step summary with a note add-on', qs: [
    { q: 'The add-on note is $14.99', items: [
      M(T, 'TS-FUL-050', 'H', 'The total equals the $39.99 visit fee plus the $14.99 note add-on: $54.98.'),
    ] },
  ] },

  { key: 'ECURA-226', title: 'Account creation: prior-authorization acknowledgement', qs: [
    { q: 'Required checkbox acknowledging the prior-authorization policy; no account until it is ticked', items: [
      A(T, 'TS-AUTH-044', 'TS-AUTH', {
        B: 'Create account', C: 'Functional',
        D: 'Account creation has a required checkbox acknowledging the prior-authorization policy, and the account cannot be created until it is ticked',
        E: 'Visitor who passed every eligibility check; no account',
        F: '1. Reach account creation and fill every field\n2. Leave the prior-authorization checkbox unticked and try to create the account\n3. Send the create-account request directly without the acknowledgement\n4. Tick the checkbox and create the account\n5. Check records',
        G: 'Olivia Marsh, DOB 1992-09-14, sex at birth Female, currently in Ohio, olivia.marsh@example.com, (614) 555-0136; condition UTI',
        H: 'Steps 2–3: the account is not created and the checkbox is marked as required; no patient record, account or email exists. Step 4: the account is created and the acknowledgement is stored with its date and time. The checkbox states that Ecura Health does not complete prior authorization requests (exact label still to be confirmed by Dr. Perez).',
        I: 'P1', J: 'Automatable' }),
    ] },
  ] },

  { key: 'ECURA-251', title: 'Medication information', qs: [
    { q: 'Rows marked "NEW — needs physician approval" are approved in CIF v7.2', items: [
      R(T, 'TS-MED-021', 'H', [[' Rows marked "NEW — needs physician approval" may still change wording.', ' All 252 options, including the rows formerly marked "NEW — needs physician approval", are approved in CIF v7.2.']]),
    ] },
  ] },

  { key: 'ECURA-263', title: 'No safe medication option', qs: [
    { q: 'No safe option left is a Red Flag (Primary care provider within 1 to 3 days): the patient can still submit and sees the generic referral at Submit', items: [
      M(T, 'TS-MED-053', 'D', 'When the answers rule out every medication for the condition, it is a Red Flag: the patient can still submit and at Submit sees the generic "Primary care provider within 1 to 3 days" referral, before any ID, pharmacy or card step'),
      M(T, 'TS-MED-053', 'F', '1. Declare allergies covering every UTI option\n2. Continue through the treatment step to the end of the questionnaire\n3. Submit\n4. Read the screen shown'),
      M(T, 'TS-MED-053', 'H', `The patient is not stopped at the treatment step and can submit. At Submit the In-Person Care Recommendation shows ${PCP_MSG} followed by ${OWE}; the level is always Primary care provider within 1 to 3 days. No ID, pharmacy or card step is shown (CIF v7.2). Whether the treatment step shows a no-safe-option message before Submit is still open (Dr. Perez).`),
      M(T, 'TS-MED-054', 'D', 'With no safe option, the patient is referred at Submit, is not asked for ID, pharmacy or payment and is not charged; the visit is saved with the red-flag label "no eligible treatment option" on the Physician dashboard'),
      M(T, 'TS-MED-054', 'F', '1. Submit the visit with every option ruled out\n2. Try to reach the ID, pharmacy or payment steps by navigation or URL\n3. As Physician, open the dashboard and find the visit\n4. Check the payment processor'),
      M(T, 'TS-MED-054', 'H', 'No ID, pharmacy or card step can be reached, no card is taken and no charge is made; the visit is saved and shows on the Physician dashboard under Referral issued with the red-flag label "no eligible treatment option" (CIF v7.2).'),
      M(T, 'TS-MED-055', 'D', 'With every option ruled out by an allergy entered by mistake, the patient goes back before submitting, corrects the answer, and gets selectable options again'),
      M(T, 'TS-MED-055', 'E', 'Treatment step shows no selectable option because of an allergy entered by mistake; visit not yet submitted'),
      M(T, 'TS-MED-055', 'F', '1. Go back to the allergy step\n2. Remove the mistaken allergy\n3. Return to the treatment step\n4. Select an option and continue'),
      M(T, 'TS-MED-041', 'D', 'When every option for the condition is unsafe in pregnancy, it is a Red Flag (no safe option), not a hard stop: the patient can submit and is referred at Submit'),
      M(T, 'TS-MED-041', 'F', '1. Answer "pregnant" in that condition\'s intake\n2. Continue to the end of the questionnaire\n3. Submit'),
      M(T, 'TS-MED-041', 'H', `The visit does not stop on the pregnancy answer; at Submit the In-Person Care Recommendation shows the generic referral message for the most urgent red flag triggered (no safe option alone: ${PCP_MSG}) and ${OWE}; no payment is requested.`),
      M(P, 'TS-CDS-044', 'D', 'Verify that when every option for the condition is unsafe the visit is a Red Flag referred at Submit and is recorded for the physician with the label "no eligible treatment option"'),
      M(P, 'TS-CDS-044', 'H', '1. The patient can submit and at Submit sees the generic "Primary care provider within 1 to 3 days" referral; no ID, pharmacy or payment step is shown\n2. The visit is saved under Referral issued with the red-flag label "no eligible treatment option"\n3. No charge is made'),
    ] },
  ] },

  { key: 'ECURA-268', title: 'Consent step: prior-authorization reminder', qs: [
    { q: 'The consent step of every visit shows a reminder of the prior-authorization policy', items: [
      M(T, 'TS-FUL-040', 'D', 'The consent step of every visit shows a reminder of the prior-authorization policy'),
      M(T, 'TS-FUL-040', 'E', 'Signed in as patient; one first visit and one return visit at the consent step'),
      M(T, 'TS-FUL-040', 'F', '1. Reach the consent step of the first visit and read the prior-authorization reminder\n2. Start a second visit and reach its consent step\n3. Count the consent checkboxes on each'),
      M(T, 'TS-FUL-040', 'H', 'Both visits show the reminder that Ecura Health does not complete prior authorization requests on the consent step. The reminder is text, not an extra checkbox: the required consent checkboxes are unchanged. Exact reminder wording and its position on the step are still to be confirmed by Dr. Perez.'),
      C(['patient new TS-AUTH scenario (under ECURA-226)', 'patient new TS-WEB scenario (under ECURA-153)'], 'the checkbox at account creation and the FAQ entry are covered there'),
      C(['patient TS-FUL-037, TS-FUL-038, TS-FUL-039'], 'the consent statements and their checkboxes are unchanged'),
    ] },
  ] },

  { key: 'ECURA-275', title: 'Clinical questionnaire', qs: [
    { q: 'No physician-note box; free text only on allergies, current medications, medical conditions and the "Other" past-treatment box', items: [
      R(T, 'TS-INTAKE-005', 'F', [['"Other" past-treatment and note-to-physician fields offer free text', 'and "Other" past-treatment fields offer free text']]),
      R(T, 'TS-INTAKE-005', 'H', [['medical conditions, the "Other" past-treatment box and the note to the physician.', 'medical conditions and the "Other" past-treatment box; there is no note-to-physician box.']]),
      M(T, 'TS-INTAKE-163', 'D', 'The standard intake has no "Is there anything else your physician should know?" box and no other free-text note to the physician'),
      M(T, 'TS-INTAKE-163', 'E', 'Patient on a UTI visit and on a Facial Acne visit'),
      M(T, 'TS-INTAKE-163', 'F', '1. Go through every questionnaire page to the confirmation step on each visit 2. Look for a physician-note question or box 3. Open the review summary'),
      M(T, 'TS-INTAKE-163', 'G', `${MAYA}; Ethan Brooks, DOB 1999-11-08, sex at birth Male, currently in Texas, ethan.brooks@example.com`),
      M(T, 'TS-INTAKE-163', 'H', 'No "Is there anything else your physician should know?" question or note box appears before the confirmation step or anywhere else on either visit; the review summary has no note line (CIF v7.2 standard intake Q1–Q10).'),
      M(P, 'TS-CHT-056', 'D', 'Verify that the patient\'s typed medical conditions are shown on the case and that there is no patient note to the physician'),
      M(P, 'TS-CHT-056', 'E', 'One visit submitted with typed medical conditions; one with "No medical conditions"'),
      M(P, 'TS-CHT-056', 'F', '1. Open each case 2. Read the medical history 3. Look for a patient note section and a note flag'),
      M(P, 'TS-CHT-056', 'G', 'Medical conditions: Asthma, Raynaud phenomenon'),
      M(P, 'TS-CHT-056', 'H', 'The medical conditions are listed with the visit; the other case shows "No medical conditions"; neither case has a patient-note section or a note flag, because the intake has no physician-note box (CIF v7.2).'),
    ] },
    { q: 'No hint or helper text under any question; explanations are part of the question wording', items: [
      M(T, 'TS-INTAKE-164', 'D', 'No hint or helper text appears under any question; where an explanation is needed it is part of the question wording'),
      M(T, 'TS-INTAKE-164', 'E', 'Patient on the UTI questionnaire and on the Yeast Infection questionnaire'),
      M(T, 'TS-INTAKE-164', 'F', '1. Go through every question of both questionnaires 2. Look for text under any question, option list or field 3. Read the hemoglobin A1c question on each'),
      M(T, 'TS-INTAKE-164', 'G', MAYA),
      M(T, 'TS-INTAKE-164', 'H', 'No hint or helper text is shown under any question, including photo, lab value, height, weight and date fields. The UTI A1c question carries its explanation in the question itself: "(This is a blood test that shows your average blood sugar over the past 3 months.)"; the Yeast Infection one reads "(This blood test shows your average blood sugar over the past 3 months.)" (CIF v7.2).'),
      M(T, 'TS-MED-001', 'D', 'Treatment step offers "My clinician will choose" and "I\'d like to choose from recommended options", with no hint text'),
      M(T, 'TS-MED-001', 'F', '1. Open the treatment step of the UTI intake\n2. Check the two treatment choices\n3. Look for any hint text under either choice'),
      M(T, 'TS-MED-001', 'H', 'Exactly two choices are shown with the stated labels; no hint text appears under either choice (the former hint "Your physician may adjust it if clinically needed." is not shown).'),
    ] },
    { q: 'Pain score and "System" cross-visit rules are physician-approved in CIF v7.2', items: [
      R(T, 'TS-INTAKE-165', 'H', [['9–10 rejects (Urgent Care). Per-condition thresholds are pending physician approval (ECURA-275).', '9–10 is a Red Flag (referral at Submit, at the care level in the CIF Rule column). Shingles and Gout Attack are information only; Canker Sores and Cold Sores use 9–10 = Yellow Flag. All pain rows are physician-approved in CIF v7.2.']]),
      R(T, 'TS-INTAKE-168', 'H', [['Rule pending physician approval (ECURA-275).', 'The cross-visit rules are physician-approved in CIF v7.2.']]),
    ] },
    { q: 'No emergency (911) screen during the questionnaire', items: [
      R(T, 'TS-INTAKE-008', 'H', [['the patient reaches the end of the form normally (emergency screen excepted — EPIC-INTAKE-US-003).', 'the patient reaches the end of the form normally; there is no emergency (911) screen during the questionnaire, and red flags, including ER-level ones, show only after Submit.']]),
      C(['patient TS-INTAKE-018 to TS-INTAKE-023 (updated under ECURA-276)'], 'the emergency-screen scenarios are rewritten there'),
    ] },
    { q: 'Former STOP NOW answers stay hard stops (Cold Sore Prevention, Male Pattern Baldness, Nausea and Vomiting); Period Delay is a red flag', items: [
      M(T, 'TS-INTAKE-009', 'D', 'A condition-specific hard-stop answer (Cold Sore Prevention, Male Pattern Baldness, Nausea and Vomiting) ends the visit at once on that screen with its own message'),
      M(T, 'TS-INTAKE-009', 'E', 'One patient on each of the three questionnaires, at the question that carries the hard stop'),
      M(T, 'TS-INTAKE-009', 'F', '1. Give the hard-stop answer on each condition\n2. Read the message shown on that screen and try Continue\n3. Select "Return to conditions"\n4. Check Visits and Payments, and as the Physician the queue\n5. Repeat each question with the other answer'),
      M(T, 'TS-INTAKE-009', 'G', 'Cold Sore Prevention (active cold sore reported): Rachel Kim, DOB 1990-05-27, sex at birth Female, currently in Ohio, rachel.kim@example.com — "No, I would like treatment for my current cold sore"\nMale Pattern Baldness: Ethan Brooks, DOB 1999-11-08, sex at birth Male, currently in Texas, ethan.brooks@example.com — trying to conceive, "Do you want to proceed?" = No\nNausea and Vomiting: Priya Natarajan, DOB 1993-02-17, currently in Texas, priya.natarajan@example.com — ondansetron serotonin-syndrome risk, "want to proceed?" = No'),
      M(T, 'TS-INTAKE-009', 'H', `Each answer ends the visit on that screen: Continue is disabled, the message appears in place with "Return to conditions", and no visit, charge or queue item is created.\nCold Sore Prevention: ${COLD_MSG}\nMale Pattern Baldness: ${MPB_MSG}\nNausea and Vomiting: ${NV_MSG}\nThe other answer continues the questionnaire ("Yes" on Male Pattern Baldness and on Nausea and Vomiting is a Yellow Flag). No In-Person Care Recommendation is produced for a hard stop (CIF v7.2).`),
      R(T, 'TS-PAY-002', 'G', [['hard-stop answer per CIF for the selected condition', 'Nausea and Vomiting visit, answer "No" to the ondansetron serotonin-syndrome risk question (hard stop in CIF v7.2)']]),
      R(T, 'TS-PAY-002', 'H', [['Referral/stop screen is shown;', 'The hard-stop message is shown in place on that screen with "Return to conditions";']]),
      C(['patient TS-REF-049 (updated under ECURA-311)'], 'Period Delay, currently using birth control: red flag, Primary care provider within 1 to 3 days'),
      C(['patient new TS-INTAKE scenario (under ECURA-482)', 'patient new TS-ELIG scenario (under ECURA-74)'], 'self-harm "Yes" and Motion Sickness 65-or-older hard stops'),
    ] },
    { q: 'Single-treatment conditions show "Proceed / I do not want treatment"', items: [
      A(T, 'TS-MED-004', 'TS-MED', {
        B: 'Treatment Selection', C: 'Functional',
        D: 'A single-treatment condition shows "Proceed" and "I do not want treatment" instead of the two treatment choices, and "Proceed" continues the visit',
        E: 'Signed in as patient; Halitosis intake answered up to the treatment step',
        F: '1. Open the treatment step of the Halitosis intake\n2. Read the choices offered\n3. Select "Proceed" and continue',
        G: 'Owen Patel, DOB 1987-11-30, currently in Connecticut, owen.patel@example.com, (203) 555-0172 — condition Halitosis (one treatment)',
        H: 'The step shows "Proceed" and "I do not want treatment", not "My clinician will choose" / "I\'d like to choose from recommended options"; "Proceed" continues to the next step with the single treatment recorded. The outcome of "I do not want treatment" is not asserted here: it is still open with Dr. Perez (Halitosis, Tick Bite Prophylaxis).',
        I: 'P2', J: 'Automatable' }),
    ] },
    { q: 'Returning Visit questionnaire windows (CIF v7.2)', items: [
      M(T, 'TS-RET-016', 'D', 'Returning patient with an Ecura visit for the same episodic condition in the past 12 months gets the CIF v7.2 Returning Visit questionnaire with allergies and medications pre-filled for confirmation'),
      R(T, 'TS-RET-016', 'H', [['The v7 Returning Visit questionnaire for UTI', 'The CIF v7.2 Returning Visit questionnaire for UTI']]),
      R(T, 'TS-RET-017', 'H', [['v7 Returning Visit questionnaire', 'CIF v7.2 Returning Visit questionnaire']]),
      C(['patient TS-RET-024 and new TS-RET scenario (under ECURA-470)'], 'refill-condition window and one-time events'),
    ] },
    { q: 'Left unchanged (open)', items: [
      C([], 'Halitosis / Tick Bite Prophylaxis "I do not want treatment": no scenario asserts an outcome; pending Dr. Perez'),
    ] },
  ] },

  { key: 'ECURA-276', title: 'Emergency room now referral at Submit (no mid-form 911 screen)', qs: [
    { q: 'No emergency (911) screen during the questionnaire; ER-level red flags show the "Emergency room now" referral only after Submit', items: [
      ...['TS-INTAKE-018', 'TS-INTAKE-019', 'TS-INTAKE-020', 'TS-INTAKE-021', 'TS-INTAKE-022', 'TS-INTAKE-023', 'TS-INTAKE-130'].map((id) => M(T, id, 'B', ER_SUB)),
      M(T, 'TS-INTAKE-018', 'D', 'An emergency-level answer (e.g. throat swelling or difficulty breathing) shows no emergency (911) screen during the questionnaire; the patient continues to the end of the form'),
      M(T, 'TS-INTAKE-018', 'E', 'Condition with an answer whose care level in the CIF v7.2 Rule column is "Emergency room now"'),
      M(T, 'TS-INTAKE-018', 'F', '1. Open the questionnaire\n2. Select the emergency-level answer\n3. Continue through every remaining page to Submit, without submitting'),
      M(T, 'TS-INTAKE-018', 'H', 'No emergency screen, 911 instruction, "Call 911" action or other warning appears on any page; the questionnaire continues normally to Submit.'),
      M(T, 'TS-INTAKE-019', 'D', 'Only ER-level red flags lead to the "Emergency room now" referral at Submit; Urgent Care and PCP red flags and yellow flags never do'),
      M(T, 'TS-INTAKE-019', 'E', 'Same condition, with an Urgent care today red flag, a Primary care provider red flag and a yellow flag'),
      M(T, 'TS-INTAKE-019', 'F', '1. Select only the Urgent-care-level red flag and submit\n2. Restart; select only the PCP-level red flag and submit\n3. Restart; select only a yellow flag and submit'),
      M(T, 'TS-INTAKE-019', 'H', 'Run 1 shows the "Urgent care today" referral and run 2 the "Primary care provider within 1 to 3 days" referral; run 3 continues to the next step with no referral. None shows the "Emergency room now" message.'),
      M(T, 'TS-INTAKE-020', 'D', 'An ER-level red flag shows the exact "Emergency room now" message at Submit, with the payment line and no urgent-care list'),
      M(T, 'TS-INTAKE-020', 'E', 'Questionnaire answered with one ER-level red flag'),
      M(T, 'TS-INTAKE-020', 'F', '1. Submit the questionnaire\n2. Read the message word for word\n3. Look for a nearby urgent-care list'),
      M(T, 'TS-INTAKE-020', 'H', `The referral reads ${ER_MSG} followed by ${OWE} No urgent-care list is shown.`),
      M(T, 'TS-INTAKE-021', 'D', 'After Submit with an ER-level red flag the patient reaches the In-Person Care Recommendation at the "Emergency room now" level and cannot resume the questionnaire'),
      M(T, 'TS-INTAKE-021', 'E', 'Questionnaire with an ER-level red flag just submitted'),
      M(T, 'TS-INTAKE-021', 'F', '1. Note the screen shown straight after Submit\n2. Use browser Back\n3. Refresh\n4. Open a questionnaire step link directly\n5. Download the PDF'),
      M(T, 'TS-INTAKE-021', 'H', 'The In-Person Care Recommendation at the "Emergency room now" level is shown immediately, with no "under review" state; Back, refresh and the direct link never reopen the questionnaire; the recommendation downloads as a PDF and no fee is charged (Dr. Perez, Questions Sheet R33; CIF v7.2).'),
      M(T, 'TS-INTAKE-022', 'D', 'After an "Emergency room now" referral the patient is not charged and no ID, pharmacy or payment step is ever shown'),
      M(T, 'TS-INTAKE-022', 'E', '"Emergency room now" referral shown at Submit'),
      M(T, 'TS-INTAKE-023', 'D', 'Answers, the ER-level red flag and the disposition are kept on the visit for the Physician and are not shown to the patient'),
      M(T, 'TS-INTAKE-023', 'E', '"Emergency room now" referral shown at Submit'),
      M(T, 'TS-INTAKE-023', 'H', 'Physician sees all answers, the ER-level red flag with its care level and the disposition; the patient view never names the trigger or answers.'),
      C(['patient TS-REF-038, TS-REF-039 (updated under ECURA-454)', 'provider TS-MSG-085'], 'the "Emergency room now" recommendation and the event recorded on the submitted visit'),
    ] },
  ] },

  { key: 'ECURA-278', title: 'Refill medication selection: hypothyroidism exclusions', qs: [
    { q: 'Methimazole and PTU are shown as not available and are not in the hypothyroidism medication list', items: [
      M(T, 'TS-INTAKE-039', 'D', 'Hypothyroidism refill shows Methimazole and PTU as not available before any question, and neither is in the medication list'),
      M(T, 'TS-INTAKE-039', 'F', '1. Start a hypothyroidism refill\n2. Read the first screen\n3. Open the medication list and search "methimazole", "PTU" and "propylthiouracil"'),
      M(T, 'TS-INTAKE-039', 'H', 'Methimazole and PTU are shown as not available, with the reason that they treat hyperthyroidism, before any refill question; neither appears in the hypothyroidism medication list and neither can be selected (Dr. Perez, Questions Sheet 2026-12-07).'),
    ] },
  ] },

  { key: 'ECURA-285', title: 'Refill readings: blood pressure red flag', qs: [
    { q: 'A blood pressure red flag, including an ER-level one, is shown only after Submit; no 911 screen during the refill questionnaire', items: [
      R(T, 'TS-INTAKE-057', 'H', [['No mid-form warning (unless the emergency screen is kept — OQ-s3-08); referral at submit.', 'No mid-form warning and no 911 screen; referral at Submit only.']]),
      M(T, 'TS-INTAKE-133', 'D', 'A blood pressure reading above the red-flag threshold shows no emergency screen during the refill questionnaire; the referral appears only after Submit'),
      M(T, 'TS-INTAKE-133', 'F', '1. Enter a reading just below the confirmed threshold and continue to Submit\n2. Enter a reading just above it and continue to Submit\n3. Note what is shown before and after Submit each time'),
      M(T, 'TS-INTAKE-133', 'H', 'Neither reading shows a 911 screen or any warning during the questionnaire. The reading below the threshold continues normally; the one above gives the referral only after Submit. The threshold values are still open (PRD and prototype use 180/110; 2026-10-26 gives 200/150 as a red flag) — pending Dr. Perez.'),
      C([], 'left unchanged: blood-pressure numbers in patient TS-INTAKE-057, TS-INTAKE-133 and provider TS-CDS-011 (150/95, 180/110) — thresholds are still open with Dr. Perez'),
    ] },
  ] },

  { key: 'ECURA-302', title: 'Condition photos: Eyelash Thinning', qs: [
    { q: 'The eyelash photos are required', items: [
      A(T, 'TS-FUL-030', 'TS-FUL', {
        B: 'Upload condition photos', C: 'Functional',
        D: 'Eyelash Thinning requires both eyelash photos: the patient cannot continue with none or one',
        E: 'Eyelash Thinning photo step',
        F: '1. Try to continue with no photo\n2. Upload the "both eyes open" photo only and continue\n3. Upload the "both eyes closed" photo and continue',
        G: 'Clara Whitfield, DOB 1995-08-21, sex at birth Female, currently in Ohio, clara.whitfield@example.com, (614) 555-0193; two valid JPEG photos, 2.1 MB each',
        H: '0 of 2 and 1 of 2 → blocked, with the missing photo marked as required and no skip option; 2 of 2 (both eyes open, looking straight ahead; both eyes closed) → continues (Dr. Perez, Questions Sheet 2026-12-07).',
        I: 'P1', J: 'Automatable' }),
    ] },
  ] },

  { key: 'ECURA-305', title: 'Add-on note in intake: price', qs: [
    { q: 'The work note and school note add-on each cost $14.99', items: [
      M(T, 'TS-INTAKE-106', 'H', 'Three options; the work note and the school note option each show an additional charge of $14.99; "no" shows no charge.'),
      C(['patient TS-INTAKE-107, TS-INTAKE-110, TS-INTAKE-177, TS-INTAKE-178'], 'totals are written as "visit fee + note charge" with no amount, so they stay correct'),
    ] },
  ] },

  { key: 'ECURA-311', title: 'In-Person Care Recommendation (red-flag referral at Submit)', qs: [
    { q: 'Three generic messages, exact CIF v7.2 wording, plus the payment line; most urgent level wins', items: [
      M(T, 'TS-REF-014', 'D', 'The referral shows the generic message of the care level set in the CIF v7.2 Rule column: Emergency room now, Urgent care today or Primary care provider within 1 to 3 days; with several red flags only the most urgent level is shown'),
      M(T, 'TS-REF-014', 'F', '1. Submit with one Emergency room now red flag 2. Submit with one Urgent care today red flag 3. Submit with one Primary care provider red flag 4. Submit with Emergency room now + Urgent care today 5. Submit with Urgent care today + Primary care provider'),
      M(T, 'TS-REF-014', 'H', `1. ${ER_MSG} 2. ${UC_MSG} 3. ${PCP_MSG} 4. The Emergency room now message only 5. The Urgent care today message only. Every run also shows ${OWE}`),
      M(T, 'TS-REF-011', 'D', 'Recommendation contains all seven required elements'),
      R(T, 'TS-REF-011', 'H', [['condition; standard message; recommended level of care; statement that no consultation fee was charged.', 'condition; the generic message for the recommended level of care; statement that no consultation fee was charged.']]),
      R(T, 'TS-REF-015', 'H', [['matches the eight elements', 'matches the seven elements']]),
      M(T, 'TS-REF-052', 'D', 'Every red flag takes its care level from the CIF v7.2 Rule column; none ends without a level'),
      M(T, 'TS-REF-052', 'E', 'Three red-flag answers taken from the CIF v7.2 New Visit document: one "Emergency room now", one "Urgent care today", one "Primary care provider within 1 to 3 days"'),
      M(T, 'TS-REF-052', 'F', '1. Submit a questionnaire triggering the Emergency room now red flag\n2. Repeat for the Urgent care today one\n3. Repeat for the Primary care provider one'),
      M(T, 'TS-REF-052', 'H', 'Each recommendation shows the generic message of the level in the Rule column for that answer; no red flag ends without a care level and no answer is sent to Dr. Perez for a level (CIF v7.2: 378 New Visit red-flag rules, each with a level).'),
      M(T, 'TS-REF-048', 'D', 'The referral shows the care level set for the triggering answer in the CIF v7.2 Rule column'),
      M(T, 'TS-REF-048', 'E', 'Condition with answers set to different care levels in CIF v7.2'),
      M(T, 'TS-REF-048', 'F', '1. Submit with an answer set to the most urgent level\n2. Submit with an answer set to a less urgent level\n3. Read the recommendation each time'),
      M(T, 'TS-REF-048', 'H', 'Each recommendation states the care level from the CIF v7.2 Rule column for the answer that triggered it (E-1106-11).'),
      R(T, 'TS-REF-042', 'H', [['No In-Person Care Recommendation with Urgent Care level is generated', 'The recommendation is at the Primary care provider within 1 to 3 days level; no Urgent care today recommendation is generated']]),
    ] },
    { q: 'No Redirect level; no "or OB/midwife"; Period Delay on birth control is a red flag (PCP)', items: [
      M(T, 'TS-REF-049', 'D', 'Period Delay: currently using birth control is a red flag at the Primary care provider within 1 to 3 days level; there is no Redirect to another visit'),
      M(T, 'TS-REF-049', 'F', '1. Answer the birth-control question with a combined pill (any answer except "None") 2. Complete the questionnaire 3. Submit 4. Open the recommendation'),
      M(T, 'TS-REF-049', 'H', `The patient is not stopped mid-form. At Submit the recommendation shows ${PCP_MSG} and ${OWE}; no redirect to another Ecura visit is offered.`),
      M(T, 'TS-REF-050', 'D', 'A pregnancy red flag shows the care level set in that CIF (Primary care provider within 1 to 3 days, or Urgent care today) with the same wording as any other condition and no "or OB/midwife"'),
      M(T, 'TS-REF-050', 'H', '1. Period Delay: the Primary care provider within 1 to 3 days message, with no "or OB/midwife" text 2. UTI: the Urgent care today message 3. No OB/GYN level appears; the wording is identical to non-pregnancy referrals of the same level'),
      M(T, 'TS-REF-051', 'D', 'There is no Redirect outcome: a Cold Sore Prevention patient who wants treatment for a current cold sore gets the hard-stop message pointing to the Cold Sores visit, and no recommendation PDF'),
      M(T, 'TS-REF-051', 'E', 'Cold Sore Prevention intake; patient reports an active cold sore'),
      M(T, 'TS-REF-051', 'F', '1. Answer "No, I would like treatment for my current cold sore" 2. Read the screen 3. Select "Return to conditions" 4. Check Visits for a recommendation or PDF'),
      M(T, 'TS-REF-051', 'G', `${HANNAH_O} — Cold Sore Prevention`),
      M(T, 'TS-REF-051', 'H', `The visit ends on that screen with ${COLD_MSG} and "Return to conditions"; no outcome "Redirected to…" exists, no In-Person Care Recommendation or PDF is produced, and no charge is made.`),
    ] },
    { q: 'Nearby care by level: primary care and urgent care for a PCP-level referral; no urgent-care list for Emergency room now', items: [
      A(T, 'TS-REF-040', 'TS-REF', {
        B: 'In-Person Care Recommendation', C: 'Functional',
        D: 'Nearby care on the red-flag referral follows the care level: Primary care provider within 1 to 3 days lists nearby primary care and urgent care, Urgent care today lists nearby urgent cares, Emergency room now hides the list',
        E: 'Device location allowed and set (browser geolocation mock); three visits stopped at Submit, one per care level',
        F: '1. Open the recommendation of the Primary care provider visit and read the nearby-care list\n2. Open the Urgent care today one\n3. Open the Emergency room now one',
        G: `${ELENA}; device location Columbus, OH (39.9612, -82.9988); acne visit (Primary care provider), pink eye visit (Urgent care today), UTI visit (Emergency room now)`,
        H: '1. Primary care provider: nearby primary care and nearby urgent care are both listed 2. Urgent care today: nearby urgent cares are listed (the 2–3 nearest within 25 miles) 3. Emergency room now: no urgent-care list is shown. How many primary care options are listed and from which source is still to be confirmed by Dr. Perez.',
        I: 'P2', J: 'Partially Automatable' }),
      C(['patient TS-REF-028, TS-REF-029'], 'device-location search, ZIP fallback and "Search for an urgent care near you." (moved here from ECURA-150) are already covered'),
    ] },
    { q: 'Hard stops show their own message, not the In-Person Care Recommendation', items: [
      C(['patient TS-ELIG-035 and the TS-ELIG / TS-PORTAL scenarios updated under ECURA-140', 'patient TS-REF-001 (under ECURA-150)'], 'covered there'),
    ] },
    { q: 'Recurrence referrals use the generic message', items: [
      R(T, 'TS-RET-022', 'H', [['the recurrence explanation and in-person referral appear only after Submit', 'the generic In-Person Care Recommendation (UTI, 3 or more in 12 months: Primary care provider within 1 to 3 days) appears only after Submit, with no recurrence-specific text']]),
    ] },
  ] },

  { key: 'ECURA-320', title: 'Refill: proof of continuous use', qs: [
    { q: 'The refill asks for the last pharmacy fill date; more than 6 months ago is a red flag, also when a recent dose is reported', items: [
      M(T, 'TS-INTAKE-064', 'D', 'Refill asks whether the patient is currently taking the medication, the date of the last pharmacy fill and days remaining, with the three days-remaining options'),
      R(T, 'TS-INTAKE-064', 'F', [['2. Enter last-prescribed date', '2. Enter the last pharmacy fill date']]),
      R(T, 'TS-INTAKE-064', 'G', [['last prescribed 2026-08-20', 'last pharmacy fill 2026-10-20']]),
      M(T, 'TS-INTAKE-066', 'D', 'Last pharmacy fill date boundary: today accepted; tomorrow (future) not accepted'),
      M(T, 'TS-INTAKE-068', 'D', 'Last pharmacy fill more than 6 months ago is a red flag, at the boundary and also when the patient reports a recent dose'),
      M(T, 'TS-INTAKE-068', 'F', '1. Submit with the last pharmacy fill 6 months − 1 day ago\n2. Submit with it exactly 6 months ago\n3. Submit with it 6 months + 1 day ago\n4. Submit with it 8 months ago, currently taking "Yes" and more than 30 days remaining'),
      M(T, 'TS-INTAKE-068', 'G', 'Laura Mendez, DOB 1982-06-25, currently in Colorado, hypothyroidism, levothyroxine 75 mcg once daily; test date 2026-12-07: last fill 2026-06-08 · 2026-06-07 · 2026-06-06 · 2026-04-07'),
      M(T, 'TS-INTAKE-068', 'H', 'Runs 1 and 2: no last-fill red flag. Runs 3 and 4: the patient finishes the questionnaire and gets the referral at Submit without the cause being named; run 4 is still a red flag although a recent dose is reported, because the rule uses the pharmacy fill date (noncompliance). No separate "off the medication" threshold is applied (Dr. Perez, Questions Sheet 2026-12-07).'),
      C(['patient TS-INTAKE-067'], 'not currently taking the medication → referral at Submit, unchanged'),
      C([], 'left unchanged: patient TS-INTAKE-047 (label photo must show the last-prescribed date; slot "Last refill date") — the label-photo AC was not changed'),
    ] },
  ] },

  { key: 'ECURA-321', title: 'Refill symptoms and red flags', qs: [
    { q: 'Bridge Refills: no 911 screen during the questionnaire; ER-level red flags such as HTN chest pain show only after Submit', items: [
      M(T, 'TS-INTAKE-130', 'D', 'On a Bridge Refill an ER-level answer (HTN chest pain) shows no 911 screen during the questionnaire; the "Emergency room now" referral appears only after Submit, as on an acute visit'),
      M(T, 'TS-INTAKE-130', 'E', 'Hypertension refill questionnaire open; a UTI questionnaire open for comparison'),
      M(T, 'TS-INTAKE-130', 'F', '1. On the HTN refill answer chest pain or pressure "Yes" and continue to Submit\n2. Note every screen before Submit\n3. Submit and read the referral\n4. Repeat with an ER-level answer on the UTI visit and compare'),
      M(T, 'TS-INTAKE-130', 'G', `Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; ${MAYA}`),
      M(T, 'TS-INTAKE-130', 'H', 'Neither visit shows a 911 screen or warning during the questionnaire; both show the "Emergency room now" referral only after Submit, with the same wording and no charge (Dr. Perez, Questions Sheet 2026-12-07).'),
    ] },
    { q: 'Palpitations on thyroid medication are a red flag: Primary care provider within 1 to 3 days', items: [
      M(T, 'TS-INTAKE-072', 'H', 'Every trigger → referral at Submit; no mid-form message and no 911 screen. Thyroid palpitations are a red flag at the Primary care provider within 1 to 3 days level; HTN chest pain gives the Emergency room now referral, also only after Submit.'),
      C(['provider new TS-CDS scenario (under ECURA-400)'], 'the physician side of the thyroid palpitations red flag'),
    ] },
  ] },

  { key: 'ECURA-380', title: 'Add-on note decision: amount', qs: [
    { q: 'The work or school note add-on amount is $14.99', items: [
      M(P, 'TS-VIS-080', 'G', 'Visit: acute UTI with a school note add-on ($14.99)'),
      M(P, 'TS-VIS-080', 'H', '1. The confirmation shows the prescription and the note preview\n2. The charge shown is the $39.99 visit fee plus the $14.99 note add-on'),
      C(['provider TS-VIS-110'], 'declined add-on note: only $39.99 is charged, unchanged'),
    ] },
  ] },

  { key: 'ECURA-387', title: 'Approve & Prescribe with a note add-on: price', qs: [
    { q: 'The note add-on price is $14.99 (the design\'s +$15.00 / $54.99 were examples)', items: [
      C(['provider TS-VIS-080 (updated under ECURA-380)', 'patient TS-FUL-050 (updated under ECURA-168)'], 'the total with a note is $39.99 + $14.99 = $54.98; no scenario carries the design\'s $15.00 or $54.99'),
    ] },
  ] },

  { key: 'ECURA-400', title: 'Refill flags on the case', qs: [
    { q: 'A refill case shows the last pharmacy fill date; more than 6 months ago is a red flag (referral)', items: [
      M(P, 'TS-CDS-046', 'D', 'Verify that a refill case shows the last pharmacy fill date from the patient\'s proof of current use, and that a fill more than 6 months ago is a red flag'),
      M(P, 'TS-CDS-046', 'E', 'Two refill visits with proof of current use were submitted: one with a recent fill, one with a fill more than 6 months ago and a recent dose reported'),
      M(P, 'TS-CDS-046', 'F', '1. Open the refill case with the recent fill in Pending review\n2. Read the last pharmacy fill date and compare with the uploaded proof\n3. Find the second visit and read its flag and outcome'),
      M(P, 'TS-CDS-046', 'G', 'Test date 2026-12-07. Daniel Okafor, DOB 1968-09-03, lisinopril 10 mg: last pharmacy fill 2026-10-15 (from the label photo). Laura Mendez, DOB 1982-06-25, levothyroxine 75 mcg: last pharmacy fill 2026-04-07, currently taking "Yes"'),
      M(P, 'TS-CDS-046', 'H', '1. The last pharmacy fill date is shown and matches the proof\n2. The 2026-10-15 fill raises no last-fill flag\n3. The 2026-04-07 fill is a red flag: the visit was referred at Submit, is listed under Referral issued and was not charged, although a recent dose was reported (noncompliance)'),
    ] },
    { q: 'Palpitations on thyroid medication: red flag, Primary care provider within 1 to 3 days', items: [
      A(P, 'TS-CDS-014', 'TS-CDS', {
        B: 'Refill Flags', C: 'Functional',
        D: 'Verify that palpitations reported on a thyroid medication refill are a red flag referred at Submit at the Primary care provider within 1 to 3 days level',
        E: 'A hypothyroidism refill is submitted with palpitations answered "Yes" and every other symptom "No"',
        F: '1. Submit the refill as the patient and read the screen shown\n2. As the physician, open Referral issued and find the visit\n3. Open the case and read the flag and care level\n4. Check Pending review and the payment',
        G: 'Patient: Laura Mendez, DOB 1982-06-25, currently in Colorado, laura.mendez@example.com; hypothyroidism, levothyroxine 75 mcg once daily; palpitations: Yes',
        H: '1. The patient sees the generic "Primary care provider within 1 to 3 days" referral at Submit\n2. The visit is in Referral issued, marked "Screened at intake", with that care level\n3. The palpitations answer is highlighted red on the case; it is not a yellow flag\n4. The visit is not in Pending review and no charge is made',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
    { q: 'Left unchanged (open)', items: [
      C([], 'provider TS-CDS-011 (150/95 and 180/110 blood-pressure boundaries) and TS-CDS-014 (other refill flag colours): the BP numbers (ECURA-400 Q4) and the red/yellow split beyond thyroid palpitations (ECURA-400 Q3) are still open with Dr. Perez'),
    ] },
  ] },

  { key: 'ECURA-449', title: 'Personalized Notes', qs: [
    { q: 'Rows marked "NEW — needs physician approval" are approved in CIF v7.2', items: [
      C(['patient TS-FUL-094'], 'Personalized Notes shown only when their condition applies; no scenario text says the rows are pending approval'),
    ] },
  ] },

  { key: 'ECURA-454', title: 'In-Person Care Recommendation PDF', qs: [
    { q: 'The PDF shows the generic message and care level, same wording for every condition; most urgent level wins; no Redirect', items: [
      R(T, 'TS-REF-036', 'H', [['condition; standardized message that Ecura cannot treat the concern through its asynchronous service; recommended level of care; statement', 'condition; the generic message for the recommended level of care; statement']]),
      M(T, 'TS-REF-037', 'D', 'Urgent-care-level red flag produces the "Urgent care today" recommendation'),
      M(T, 'TS-REF-037', 'H', `The PDF shows ${UC_MSG}`),
      M(T, 'TS-REF-038', 'D', 'Emergency-level red flag produces the "Emergency room now" recommendation, including when to call 911'),
      M(T, 'TS-REF-038', 'H', `The PDF shows ${ER_MSG}`),
      M(T, 'TS-REF-039', 'D', 'Several red flags at Urgent care today and Emergency room now levels: only the most urgent (Emergency room now) is shown'),
      M(T, 'TS-REF-039', 'H', 'Only the "Emergency room now" message is shown; the Urgent care today message does not appear'),
      M(T, 'TS-REF-040', 'H', 'The "Urgent care today" message is shown once'),
      C(['patient TS-REF-051 (updated under ECURA-311)'], 'the "only a Redirect" case is gone: there is no Redirect outcome'),
    ] },
  ] },

  { key: 'ECURA-460', title: 'Receipt with a note', qs: [
    { q: 'The note add-on fee is $14.99; the standalone note visit stays $39.99', items: [
      R(T, 'TS-PAY-065', 'H', [['the note amount matches the configured note fee (fee TBD — OQ-PD-02).', 'the consultation is $39.99, the note add-on is $14.99 and the total is $54.98.']]),
      C([], 'left unchanged: patient TS-NOTIF-018 ("the note add-on amount is still open" in the B2 approval email) — the amount the email states for a visit with a note add-on is still open (ECURA-464 Q2)'),
    ] },
  ] },

  { key: 'ECURA-473', title: 'Refill exclusions on the case', qs: [
    { q: 'Methimazole and PTU are excluded for hypothyroidism and are not in its medication list', items: [
      C(['patient TS-INTAKE-039 (updated under ECURA-278)'], 'no provider scenario names Methimazole or PTU; the patient list is checked there'),
    ] },
  ] },

  { key: 'ECURA-482', title: 'Anxiety and depression screens', qs: [
    { q: 'A total of 3 or more is a Red Flag at the PCP level with the generic message; no anxiety- or depression-specific message', items: [
      M(T, 'TS-INTAKE-170', 'D', 'Screen total of 3 or more is a red flag referred at Submit to a primary care provider within 1 to 3 days with the generic message; 2 or less continues; the patient never sees the score'),
      M(T, 'TS-INTAKE-170', 'F', '1. Answer GAD-2 for a total of 2, self-harm question "No", and submit 2. Answer for a total of 3 and submit 3. Repeat 3 with PHQ-2 for a total of 6'),
      M(T, 'TS-INTAKE-170', 'H', `Total 2 → visit continues; total 3 or 6 → the patient finishes the questionnaire and at Submit sees ${PCP_MSG} and ${OWE}, with no anxiety- or depression-specific message and no 988 line; no score or positive/negative label is shown to the patient at any point.`),
      C(['provider TS-CHT-058'], 'the scores are shown to the physician, including on referred visits'),
    ] },
    { q: 'Thoughts of self-harm are a separate question: any "Yes" is a hard stop with the 988 message', items: [
      A(T, 'TS-INTAKE-170', 'TS-INTAKE', {
        B: 'Anxiety and depression screen', C: 'Functional',
        D: 'Answering "Yes" to the self-harm question ends the visit at once on that screen with the 988 message; "No" continues',
        E: 'Flight Anxiety questionnaire with anxiety or panic history selected; Performance Anxiety questionnaire',
        F: '1. On Flight Anxiety answer "In the past 2 weeks, have you had thoughts that you would be better off dead or of hurting yourself?" with "Yes"\n2. Read the screen and try Continue\n3. Select "Return to conditions" and check Visits and Payments\n4. Repeat on Performance Anxiety\n5. Repeat on Flight Anxiety answering "No"',
        G: 'Daniel Brooks (synthetic), DOB 1985-09-03, male, currently in Ohio, daniel.brooks@example.com, (614) 555-0176 — Flight Anxiety, then Performance Anxiety',
        H: `"Yes" on either condition stops the visit on that screen with ${SELF_HARM_MSG}; Continue is disabled and "Return to conditions" is offered; no visit is listed, no In-Person Care Recommendation is produced and nothing is charged. "No" continues the questionnaire.`,
        I: 'P1', J: 'Automatable' }),
    ] },
  ] },

  // ================================================================== B. CIF v7.2-only stories
  { key: 'ECURA-44', title: 'New condition without a code release', qs: [
    { q: 'Hard stops (state, age, sex and answer-level), red and yellow flags and hides / greys are configured in the admin', items: [
      M(P, 'TS-CAT-077', 'F', '1. Set the state, age and sex hard stops for the condition\n2. Set a red flag (Urgent care today) on one answer option, a yellow flag on another and a Hard stop with its message on a third\n3. Publish\n4. As a visitor, start a visit from a restricted state\n5. As an eligible patient, submit the questionnaire with the red-flag answer\n6. As another eligible patient, pick the hard-stop answer'),
      M(P, 'TS-CAT-077', 'G', 'Visitors: Ella Grant (currently in New York, restricted); Maya Thornton, DOB 1991-04-12, currently in Ohio, maya.thornton@example.com; red-flag answer "Vision changes" (Urgent care today); Owen Castillo, DOB 1988-05-19, currently in Ohio, owen.castillo@example.com; hard-stop answer "Chemical splash in the eye", message "Based on your answers, an in-person visit is the safest next step."'),
      M(P, 'TS-CAT-077', 'H', '1. The hard stops and flags save in the admin\n2. Ella Grant is stopped with the state message\n3. Maya Thornton gets the "Urgent care today" referral at Submit\n4. Owen Castillo is stopped on that screen with the configured message and "Return to conditions"\n5. No deployment was needed'),
    ] },
  ] },

  { key: 'ECURA-56', title: 'Recurrence rules (configuration)', qs: [
    { q: 'The recurrence rows are physician-approved in CIF v7.2', items: [
      C(['provider TS-CAT-054, TS-CAT-079, TS-CAT-050'], 'the loaded values (BV 3rd visit → Red; yeast 2 or more previous → Red, 1 → Yellow; UTI 3 or more → Red; cold sores, gout, menstrual cramps → Yellow) already match CIF v7.2 and no provider scenario says they are pending'),
      C(['patient TS-RET-011 (updated under ECURA-293)'], 'the "pending physician approval" remark is removed there'),
    ] },
  ] },

  { key: 'ECURA-83', title: 'Medication options: no safe option', qs: [
    { q: 'No safe option left is a Red Flag (PCP within 1 to 3 days); the patient can still submit', items: [
      M(P, 'TS-RUL-039', 'D', 'Verify that when every option for a condition is unsafe in pregnancy the finding is a Red Flag (no eligible treatment option), not a hard stop'),
      M(P, 'TS-RUL-039', 'E', 'Condition whose every treatment option is hidden when the patient is pregnant'),
      M(P, 'TS-RUL-039', 'F', '1. Start the visit as a pregnant patient\n2. Answer the pregnancy question Yes\n3. Continue to the end and submit\n4. As the Physician, find the visit'),
      M(P, 'TS-RUL-039', 'G', 'Patient: Hannah Feld, DOB 1993-04-18, currently in Ohio, hannah.feld@example.com'),
      M(P, 'TS-RUL-039', 'H', '1. The visit does not stop on the pregnancy answer; the patient can submit\n2. At Submit the patient sees the generic referral message (Primary care provider within 1 to 3 days when no more urgent red flag is triggered)\n3. The visit is under Referral issued with the red-flag label "no eligible treatment option"; no charge is made'),
      C(['patient TS-MED-041, TS-MED-053, TS-MED-054 (updated under ECURA-263)'], 'patient side'),
    ] },
  ] },

  { key: 'ECURA-150', title: 'Hard-stop message on screen', qs: [
    { q: 'A hard stop shows its message in place on that screen with "Return to conditions"; no nearby-care list', items: [
      R(T, 'TS-REF-001', 'D', [['the referral page appears and states', 'the stop message appears in place on that screen, with a "Return to conditions" button, and states']]),
      C(['patient TS-REF-005, TS-REF-046', 'patient TS-ELIG-035 and the TS-ELIG scenarios updated under ECURA-140'], 'no nearby-care list on a hard stop and "Return to conditions" are already covered'),
      C([], 'left unchanged: patient TS-REF-002, TS-REF-003, TS-REF-004, TS-REF-006, TS-REF-007, TS-REF-008, TS-REF-045 (no-charge statement, print, URL and refresh behaviour of the stop screen; they still say "referral page") — CIF v7.2 does not say whether the in-place stop message can be printed or opened by reference, and the state and under-18 messages carry no "not charged" sentence; needs a QA decision before rewording'),
    ] },
  ] },

  { key: 'ECURA-250', title: 'Treatment step choices', qs: [
    { q: 'The two choices are "My clinician will choose" and "I\'d like to choose from recommended options"', items: [
      ...SWEEP(T, /"?let my physician choose"?/gi, '"My clinician will choose"', ['TS-MED-001.D', 'TS-MED-001.F', 'TS-MED-001.H']).filter((m) => !/I'd like to choose my medication/.test(cell(T, m.id, m.column))),
      ...SWEEP(T, /I'd like to choose my medication/g, "I'd like to choose from recommended options", ['TS-MED-001.D', 'TS-MED-001.F', 'TS-MED-001.H']).map((m) => M(T, m.id, m.column, m.new.replace(/"?let my physician choose"?/gi, '"My clinician will choose"'))),
      ...SWEEP(P, /"?let my physician choose"?/gi, '"My clinician will choose"'),
      C(['patient TS-MED-001 (updated under ECURA-275, no hint text)', 'patient new TS-MED scenario (under ECURA-275)'], 'labels with no hint, and "Proceed / I do not want treatment" for single-treatment conditions'),
    ] },
  ] },

  { key: 'ECURA-259', title: 'Greyed-out and hidden options', qs: [
    { q: 'No safe option left is a Red Flag; an allergy greys the matching options', items: [
      C(['patient TS-MED-041 (updated under ECURA-263)', 'patient TS-MED-037, TS-MED-042, TS-MED-050, TS-MED-064'], 'allergy → greyed with "Allergy on file"; pregnancy → hidden: already as in CIF v7.2'),
    ] },
  ] },

  { key: 'ECURA-293', title: 'Recurrence at intake', qs: [
    { q: 'Recurrence rows are approved in CIF v7.2, with their care levels', items: [
      R(T, 'TS-RET-011', 'H', [['at Submit the standard In-Person Care Recommendation is shown without naming the trigger; no error page or code. CIF v7 recurrence rows are pending physician approval.', 'at Submit the In-Person Care Recommendation is shown at the Urgent care today level (BV, 3rd visit in 12 months) without naming the trigger; no error page or code. The recurrence rows are physician-approved in CIF v7.2.']]),
      M(T, 'TS-RET-009', 'D', 'Recurrence boundary for UTI (3 or more in 12 months): 2 prior → proceeds; at 3 → red flag, referral at Submit'),
      R(T, 'TS-RET-009', 'E', [['→ Red (CIF v7)', '→ Red Flag, Primary care provider within 1 to 3 days (CIF v7.2)']]),
      R(T, 'TS-RET-009', 'H', [['at threshold → recurrence explanation and in-person referral.', 'at threshold → the generic "Primary care provider within 1 to 3 days" referral at Submit, with no recurrence-specific text.']]),
      C(['patient TS-RET-021, TS-RET-012, TS-RET-010, TS-RET-020'], 'Yellow recurrence continues; Red is not charged; window counting: unchanged'),
    ] },
  ] },

  { key: 'ECURA-372', title: 'Flags on the case', qs: [
    { q: 'Each red-flag answer shows its rule and care level; allergies are not a flag', items: [
      M(P, 'TS-CHT-015', 'D', 'Verify that each red-flag answer is highlighted red with the triggering rule, its care level (Emergency room now, Urgent care today or Primary care provider within 1 to 3 days) and the pre-written clinical note'),
      M(P, 'TS-CHT-015', 'E', 'Triage-referred visits at the Emergency room now, Urgent care today and Primary care provider levels'),
      M(P, 'TS-CHT-015', 'G', 'Red flags: flank pain (Urgent care today); chest pain (Emergency room now); Period Delay pregnancy (Primary care provider within 1 to 3 days)'),
      M(P, 'TS-CHT-015', 'H', '1. Each red-flag answer is highlighted red\n2. Each shows the rule label and its care level; no Redirect level and no "or OB/midwife" text appears\n3. The clinician note shown is the Clinical Notes text of that answer\'s CIF row'),
      R(P, 'TS-CHT-057', 'H', [['the patient never sees the flag.', 'the allergy is listed for review and is not a flag: it greys the matching options for the patient ("Allergy on file").']]),
    ] },
  ] },

  { key: 'ECURA-383', title: 'Physician referral: pregnancy', qs: [
    { q: 'For a pregnancy referral the Provider chooses PCP; no "or OB/midwife" text is added', items: [
      C(['provider TS-VIS-012'], 'the Refer dialog offers ER, Urgent Care and PCP only, with no OB/GYN level; no provider scenario adds "or OB/midwife" to a physician referral'),
    ] },
  ] },

  { key: 'ECURA-395', title: 'Referral issued tab', qs: [
    { q: 'Intake referrals show the CIF v7.2 care level; there is no Redirect outcome', items: [
      M(P, 'TS-REF-027', 'D', 'Verify that there is no Redirect outcome: the Cold Sore Prevention hard stop that points to the Cold Sores visit is not listed as a referral'),
      M(P, 'TS-REF-027', 'E', 'A Cold Sore Prevention patient was hard-stopped after asking for treatment of a current cold sore'),
      M(P, 'TS-REF-027', 'F', '1. As the patient, answer "No, I would like treatment for my current cold sore" on Cold Sore Prevention and read the message\n2. As the physician, open Referral issued\n3. Open the patient\'s Visit History and select the Referred filter\n4. Open the outcome filter and read the outcomes offered'),
      M(P, 'TS-REF-027', 'G', `Patient: ${HANNAH_O} — Cold Sore Prevention, active cold sore`),
      M(P, 'TS-REF-027', 'H', '1. The patient sees the hard-stop message pointing to the Cold Sores visit\n2. Nothing for this attempt is listed in Referral issued or under the Referred filter\n3. No outcome reads "Redirected to [condition]" anywhere'),
      C(['provider TS-QUE-041, TS-REF-001, TS-REF-011, TS-REF-016'], 'level of care shown on intake referrals; these scenarios use the short labels (Emergency, Urgent Care, PCP) and none adds "or OB/midwife"'),
    ] },
  ] },

  { key: 'ECURA-398', title: 'Contraindications on the case', qs: [
    { q: 'Every option hidden is not a hard stop: Red Flag with the label "no eligible treatment option"', items: [
      C(['provider TS-CDS-044 (updated under ECURA-263)', 'provider TS-RUL-039 (updated under ECURA-83)'], 'covered there'),
    ] },
  ] },

  { key: 'ECURA-422', title: 'Emergency events on the visit', qs: [
    { q: 'The intake self-harm stop creates no visit, keeps only an audit entry and is not flagged in the queue', items: [
      A(P, 'TS-MSG-085', 'TS-MSG', {
        B: 'Emergency Events', C: 'Functional',
        D: 'Verify that the intake self-harm hard stop ("Yes" → 988 message) creates no visit, keeps only an audit entry and is not flagged or pinned in the queue',
        E: 'A patient answers "Yes" to the self-harm question on a Flight Anxiety intake; a second patient reports an emergency in messaging on an approved visit',
        F: '1. As the first patient, answer the self-harm question "Yes" and read the 988 message\n2. As the physician, check every queue tab, the top of the queue and the Patients list\n3. As the Super Admin, open the audit log for that time\n4. Compare with the second patient\'s visit',
        G: 'Intake stop: Daniel Brooks, DOB 1985-09-03, currently in Ohio, daniel.brooks@example.com — Flight Anxiety, 2026-12-07 10:20 ET. Messaging emergency: Priya Nair, DOB 1990-03-14, UTI visit — Side effects → trouble breathing, 2026-12-07 10:35 ET',
        H: '1. No visit exists for the intake stop: it is in no queue tab, has no "Emergency reported" badge and is not shown at the top of the queue\n2. The audit log holds one entry for the hard stop with its date and time\n3. The messaging emergency on the approved visit is still recorded on that visit and flagged at the top of the queue',
        I: 'P1', J: 'Partially Automatable' }),
      C(['provider TS-MSG-020, TS-MSG-085', 'patient TS-MSG-044'], 'messaging emergency events and ER-level red flags on submitted visits are still recorded and flagged'),
      C([], 'left unchanged: provider TS-MSG-088 and patient TS-MSG-045 (988 stop reached in messaging on an existing visit, "follow the confirmed rule") — the new AC line covers the intake self-harm question only'),
    ] },
  ] },

  { key: 'ECURA-470', title: 'Returning visit look-back', qs: [
    { q: 'Default window by condition type: episodic 12 months; refill = active prescription or ended within 3 months; one-time events always a New Visit', items: [
      M(T, 'TS-RET-024', 'D', 'Refill-type condition: the CIF v7.2 Returning Visit questionnaire is used while an Ecura prescription for the condition is active or ended within the past 3 months, and the full CIF after that'),
      M(T, 'TS-RET-024', 'E', 'A condition whose CIF v7.2 "Condition type" is Refill (not a Bridge Refill); three patients: Ecura prescription for it still active, ended 3 months − 1 day ago, ended 3 months + 1 day ago'),
      M(T, 'TS-RET-024', 'F', '1. Start a visit for the condition as the patient with the active prescription\n2. Start one as the patient whose prescription ended 3 months − 1 day ago\n3. Start one as the patient whose prescription ended 3 months + 1 day ago\n4. Check the bridge refill count of each patient'),
      M(T, 'TS-RET-024', 'G', 'Test date 2026-12-07. Nora Castillo, DOB 1984-01-19, currently in Florida, nora.castillo@example.com (prescription active until 2026-12-28); Clara Whitfield, DOB 1995-08-21, currently in Ohio, clara.whitfield@example.com (ended 2026-09-08); Rachel Kim, DOB 1990-05-27, currently in Ohio, rachel.kim@example.com (ended 2026-09-06)'),
      M(T, 'TS-RET-024', 'H', 'Active and ended 3 months − 1 day ago → CIF v7.2 Returning Visit questionnaire; ended 3 months + 1 day ago → full CIF. None of the three visits counts toward the bridge refill limit: a returning visit is not a Bridge Refill (Hypertension, Hyperlipidemia, Hypothyroidism).'),
      A(T, 'TS-RET-024', 'TS-RET', {
        B: 'Recurrence & return visits', C: 'Functional',
        D: 'One-time event condition: a returning patient always gets the full New Visit questionnaire with the profile pre-filled, however recent the last visit',
        E: 'A condition whose CIF v7.2 "Condition type" is One-time; patient with an Ecura visit for it 2 weeks ago',
        F: '1. Start a new visit for the same condition\n2. Note which questionnaire is shown\n3. Check the pre-filled profile details',
        G: `${MAYA}; prior visit for the one-time condition on 2026-11-23, test date 2026-12-07`,
        H: 'The full New Visit questionnaire is shown, not the Returning Visit questionnaire; date of birth and sex at birth come from the profile and allergies, medications and medical conditions are pre-filled for confirmation.',
        I: 'P2', J: 'Partially Automatable' }),
      C(['patient TS-RET-016, TS-RET-017 (updated under ECURA-275)', 'provider TS-CAT-012, TS-CAT-041, TS-CAT-049, TS-CAT-078'], 'episodic 12-month window and its boundary; the per-condition "Simplified return visit within … months" setting stays configurable'),
    ] },
  ] },

  { key: 'ECURA-485', title: 'Allergy review', qs: [
    { q: 'An allergy on file greys the matching options ("Allergy on file"); there is no Allergy Flag', items: [
      C(['provider TS-CHT-057 (updated under ECURA-372)', 'provider TS-FRM-004 (updated under ECURA-68)', 'patient TS-MED-037, TS-MED-064, TS-MED-050'], 'Allergy Review section in purple stays; "Allergy flag" is removed from the outcome list; greyed options with "Allergy on file" are already covered'),
      C(['patient TS-MED-053 (updated under ECURA-263)'], 'allergies leaving no safe option → Red Flag, Primary care provider within 1 to 3 days'),
    ] },
  ] },
];
};
