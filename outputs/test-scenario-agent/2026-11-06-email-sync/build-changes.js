// Builds scenario-changes.json from live.json (old values read live) + proposals below. Proposals only — no sheet writes.
const fs = require('fs');
const path = require('path');
const live = require('./live.json');
const SHEET = { patient: '1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E', provider: '1KpkVX25emqO0ENOWQB590hhPUjxjHLNUwtqZLOenARw' };
const COL = { A: 0, B: 1, C: 2, D: 3, E: 4, F: 5, G: 6, H: 7, I: 8, J: 9, N: 13 };
const find = (book, id) => {
  for (const t of live[book].tabs) {
    if (/_dash|Dashboard|Summary/.test(t.title)) continue;
    const r = t.rows.find((r) => r.c[0] === id);
    if (r) return { tab: t.title, row: r.row, c: r.c };
  }
  throw new Error('missing ' + book + ' ' + id);
};
const modify = [];
const M = (book, id, col, nv, dec) => {
  const r = find(book, id);
  modify.push({ sheet: SHEET[book], book, tab: r.tab, row: r.row, id, column: col, old: r.c[COL[col]] || '', new: nv, decision: dec });
};
const PRIYA = 'Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187';

// ---------- Patient: refill as a category (E-1102-01), refill price (E-1029-02)
M('patient', 'TS-WEB-019', 'H', 'Refill visit price shown is $39.99 (Dr. Perez email 2026-10-29, E-1029-02); the work or school note price equals its configured price (note price still open — OQ-s1-05).', 'E-1029-02');
M('patient', 'TS-WEB-031', 'D', 'Get Treatment Now shows two options — New Visit and Work or School Note — with no separate Prescription Refill option; chronic refills are reached through the Chronic Medication Refill category', 'E-1102-01');
M('patient', 'TS-WEB-031', 'F', '1. Select Get Treatment Now\n2. Check the options shown\n3. Open each option in turn\n4. In New Visit, find the Chronic Medication Refill category', 'E-1102-01');
M('patient', 'TS-WEB-031', 'H', 'Two options are shown and there is no Prescription Refill option; New Visit lists the condition categories, including Chronic Medication Refill, which behaves like any other condition category; Work or School Note opens the standalone note visit (Dr. Perez email 2026-11-02, E-1102-01).', 'E-1102-01');
M('patient', 'TS-WEB-032', 'D', 'The Chronic Medication Refill category lists Hypertension, Hyperlipidemia and Hypothyroidism, and each opens its refill visit like a condition', 'E-1102-01');
M('patient', 'TS-WEB-032', 'F', '1. Select Get Treatment Now → New Visit (or browse all conditions)\n2. Open the Chronic Medication Refill category\n3. Check the three conditions\n4. Open each refill visit', 'E-1102-01');
M('patient', 'TS-WEB-061', 'D', 'New Visit shows Chronic Medication Refill as one condition category alongside the acute categories, not as a separate refill section', 'E-1102-01');
M('patient', 'TS-WEB-061', 'F', '1. Select Get Treatment Now then New Visit\n2. Scroll the whole list\n3. Note where Chronic Medication Refill and its conditions appear', 'E-1102-01');
M('patient', 'TS-WEB-061', 'H', 'Chronic Medication Refill appears as a condition category within the condition list (no separate refill section); its chronic conditions are listed under that category and are not interleaved with acute conditions (E-1102-01).', 'E-1102-01');
M('patient', 'TS-WEB-062', 'D', 'The chronic refill category is named "Chronic Medication Refill" on the home page, in Get Treatment Now / the condition list and on the category heading', 'E-1102-01');
M('patient', 'TS-WEB-062', 'H', '"Chronic Medication Refill" is used in all three places and "Prescription Refill" appears nowhere (E-1102-01; replaces the open rename, OQ-s1-19).', 'E-1102-01');
M('patient', 'TS-PORTAL-061', 'D', 'New visit in the portal opens the same visit options as Get Treatment Now, with no separate refill option', 'E-1102-01');
M('patient', 'TS-PORTAL-061', 'H', 'The same visit options as Get Treatment Now are shown (New visit, Work or school note), each stating the patient is charged only if approved; chronic refills start from the Chronic Medication Refill category in the condition list, and the portal has no separate refill section (E-1102-01).', 'E-1102-01');

// ---------- Patient: treatment step (E-1106-02/07, E-1102-08)
M('patient', 'TS-MED-021', 'D', "Opening an option's Medication information panel shows how to take it, common side effects, important precautions and when to stop and seek care", 'E-1106-07');
M('patient', 'TS-MED-021', 'H', 'The panel shows How to take it (plain words), Common side effects, Important precautions and When to stop and seek care, matching the Medication Master List v7 row for that option and condition (E-1106-07). Rows marked "NEW — needs physician approval" may still change wording.', 'E-1106-07');
M('patient', 'TS-MED-027', 'H', '"No known drug allergies" is not preselected and is mutually exclusive with every reported allergy: selecting one deselects the other, so the two are never saved together (E-1102-08).', 'E-1102-08');
M('patient', 'TS-MED-037', 'H', 'Each sulfa-based option is greyed out, still listed, cannot be selected, and shows the label "Allergy on file" (E-1106-02).', 'E-1106-02');
M('patient', 'TS-MED-039', 'D', 'A pregnant patient whose condition stays treatable does not see pregnancy-unsafe options (hidden), and safe options stay selectable', 'E-1106-02');
M('patient', 'TS-MED-039', 'H', 'Pregnancy-unsafe options are hidden — not listed, not greyed and not counted in the unavailable summary; safe options can be selected. The per-condition rules are the HIDES rules in CIF v7 (E-1106-02).', 'E-1106-02');
M('patient', 'TS-MED-040', 'D', 'A breastfeeding patient does not see breastfeeding-unsafe options (hidden)', 'E-1106-02');
M('patient', 'TS-MED-040', 'H', 'Breastfeeding-unsafe options are hidden (not listed, not greyed), and safe options stay selectable (CIF v7 HIDES rules, E-1106-02).', 'E-1106-02');
M('patient', 'TS-MED-060', 'D', 'Each pregnancy/breastfeeding answer hides the right options on the treatment step (one case per answer class)', 'E-1106-02');
M('patient', 'TS-MED-060', 'F', '1. Answer the pregnancy question with one class below\n2. Continue to Treatment preference and choose "I\'d like to choose my medication"\n3. Record which options are listed and which are hidden\n4. Repeat for each class', 'E-1106-02');
M('patient', 'TS-MED-060', 'H', 'No: nothing hidden for pregnancy. Yes: pregnancy-unsafe options hidden, safe options selectable. Breastfeeding: breastfeeding-unsafe options hidden. Possibly / Trying to conceive: follows the CIF v7 HIDES rule for that answer (mapping to confirm — OQ-PB-23). No pregnancy-related option is ever shown greyed (E-1106-02).', 'E-1106-02');
M('patient', 'TS-MED-042', 'D', 'Decision table: allergy only, pregnancy only, both on the same option and both on different options give the right greyed and hidden sets', 'E-1106-02');
M('patient', 'TS-MED-042', 'H', 'Allergy → option greyed with "Allergy on file"; pregnancy → option hidden; both on the same option → hidden; both on different options → one greyed and one hidden. The unavailable summary counts only greyed options (E-1106-02; "hidden wins" when both apply is inferred — confirm, OQ-s4-17).', 'E-1106-02');
M('patient', 'TS-MED-045', 'D', 'Flight Anxiety: propranolol ruled out by an intake health flag is hidden', 'E-1106-02');
M('patient', 'TS-MED-045', 'H', 'Propranolol is not listed (hidden, not greyed) once the exclusion flag is answered, and can never be selected — a medical-safety rule, so HIDES applies (E-1106-02).', 'E-1106-02');

// ---------- Patient: refill supply, flow order, progress bar
M('patient', 'TS-INTAKE-079', 'H', 'Supply is chosen and shown on the review step; the 90-day option is offered only when a BMP report is uploaded (E-1029-04). Whether 60 days is also offered is still open — OQ-s3-28.', 'E-1029-04');
M('patient', 'TS-INTAKE-134', 'H', 'On the hypertension refill the BMP upload is optional: the patient can continue without it, and uploading it unlocks the 90-day supply option (E-1029-04). The rule for hyperlipidemia and hypothyroidism follows CIF v7.', 'E-1029-04');
M('patient', 'TS-FUL-036', 'H', 'The consent step appears after the questions and before "Submit questionnaire"; screening runs on submit, and payment plus the final submission to the physician come only after screening passes (E-1028-10).', 'E-1028-10');
{
  const r = find('patient', 'TS-INTAKE-007');
  M('patient', 'TS-INTAKE-007', 'H', (r.c[7] || '') + ' The progress bar is horizontal at the top of the screen, showing the current step and overall progress; there is no left-side vertical step navigation (E-1102-09).', 'E-1102-09');
}

// ---------- Provider
M('provider', 'TS-ERX-003', 'H', '1. Edit Rx lists the condition\'s alternative medications with directions and quantity; the patient\'s choice is marked "Original selection"\n2. The chosen medication replaces the order\n3. Strength, form, dose and quantity can be changed at approval in every case (E-1106-03); field limits still TBD — OQ-w3-03', 'E-1106-03');
M('provider', 'TS-ERX-032', 'D', 'Verify that a controlled medication can never be chosen as a replacement, and an off-list medication only through the formulary with a reason, including by changing the request', 'E-1106-06');
M('provider', 'TS-ERX-032', 'F', '1. Review the medications offered in Edit Rx and the formulary search\n2. Try to submit a controlled medication through the request (API, endpoint TBD)\n3. Try to submit an off-list medication through the request without a reason\n4. Read each result', 'E-1106-06');
M('provider', 'TS-ERX-032', 'H', '1. Edit Rx offers the condition\'s list and a searchable formulary; no controlled medication is offered\n2. A controlled medication sent through the request is refused and the order is unchanged\n3. An off-list medication sent without a reason is refused and the order is unchanged (E-1106-06)', 'E-1106-06');

// ---------- Adds
const add = [];
const A = (book, tab, afterId, v, dec) => { if (!add.some((a) => a.values.A === afterId)) find(book, afterId); add.push({ sheet: SHEET[book], book, tab, afterId, decision: dec, values: v }); };
const pm = (A_, B, C, D, E, F, G, H, I, J, N) => ({ A: A_, B, C, D, E, F, G, H, I, J, N });

A('patient', '05 Medication Management', 'TS-MED-043', pm('TS-MED-061', 'Greyed-Out Options', 'Functional',
  'A returning patient sees an option that caused side effects before greyed out with the label "Caused side effects before"',
  'Returning patient whose earlier visit recorded side effects from one option of the same condition',
  '1. Start a new visit for the same condition as a returning patient\n2. Reach Treatment preference and choose "I\'d like to choose my medication"\n3. Find the option that caused side effects\n4. Try to select it',
  'Hannah Kowalski (synthetic, returning patient), DOB 1995-01-09, female, currently in Illinois, hannah.kowalski@example.com, (312) 555-0119 — earlier UTI visit: side effects reported with Bactrim',
  'The option is listed, greyed out, shows "Caused side effects before" and cannot be selected; other options stay selectable (E-1106-02).',
  'P2', 'Automatable', 'EPIC-MED-US-005 · AC-EPIC-MED-US-005.1'), 'E-1106-02');
A('patient', '05 Medication Management', 'TS-MED-061', pm('TS-MED-062', 'Greyed-Out Options', 'Functional',
  'For a returning patient, an option that worked before is listed first and one that did not help is listed last',
  'Returning patient with one earlier option that worked and one that did not help, same condition',
  '1. Start a new visit for the same condition\n2. Reach Treatment preference and choose "I\'d like to choose my medication"\n3. Read the order of the options',
  'Hannah Kowalski (synthetic, returning patient), DOB 1995-01-09 — earlier visits: Macrobid capsule worked; cephalexin did not help',
  'Macrobid capsule is first, cephalexin is last, and the remaining options keep their configured order (E-1106-02).',
  'P3', 'Automatable', 'EPIC-MED-US-005 · AC-EPIC-MED-US-005.1'), 'E-1106-02');
A('patient', '05 Medication Management', 'TS-MED-062', pm('TS-MED-063', 'Hidden Options', 'Functional',
  'An option ruled out by a medical-safety rule other than pregnancy (interacting current medication, age, health condition) is hidden, not greyed',
  'Condition with a HIDES rule for an interacting medication, an age band and a health condition (CIF v7)',
  "1. Enter a current medication that interacts with one option and reach the treatment step\n2. Repeat with a DOB outside the option's age rule\n3. Repeat with the health condition that rules the option out\n4. In each case read the option list and the unavailable summary",
  'Priya Raman (synthetic), DOB 1990-03-14 — trigger values taken from the CIF v7 HIDES rules for the chosen condition',
  'In each case the ruled-out option is not listed, is not counted in the unavailable summary and cannot be submitted through the request; other options stay selectable (E-1106-02).',
  'P1', 'Automatable', 'EPIC-MED-US-005 · AC-EPIC-MED-US-005.3'), 'E-1106-02');
A('patient', '05 Medication Management', 'TS-MED-063', pm('TS-MED-064', 'Allergies', 'Functional',
  'Decision table: a drug-class allergy from the allergy buttons or the free-text field greys out every option in that class',
  'Conditions whose options include sulfa, penicillin, cephalosporin, tetracycline and azole medicines',
  '1. Rule 1: select "Sulfa" → check Bactrim\n2. Rule 2: select penicillin → check amoxicillin-clavulanate\n3. Rule 3: type "cephalosporin" in Other allergies → check cephalexin and cefdinir\n4. Rule 4: type "tetracycline" → check doxycycline and minocycline\n5. Rule 5: type an azole by name (e.g. "fluconazole") → check that option',
  'Priya Raman (synthetic), DOB 1990-03-14 — one visit per rule on a condition offering that class',
  'Every option in the matched class is greyed with "Allergy on file" for both the button and the typed keyword; options outside the class stay selectable (E-1106-05).',
  'P1', 'Automatable', 'EPIC-MED-US-005 · AC-EPIC-MED-US-005.1'), 'E-1106-05');
A('patient', '05 Medication Management', 'TS-MED-064', pm('TS-MED-065', 'Allergies', 'Functional',
  'A penicillin allergy greys out cephalosporins only when the patient reports a severe reaction',
  'Condition offering a penicillin and a cephalosporin option; penicillin allergy declared',
  '1. Declare a penicillin allergy with reaction "rash" and reach the treatment step\n2. Repeat with "anaphylaxis", then "swelling", then "serious skin reaction"\n3. Check the cephalosporin options each time',
  'Priya Raman (synthetic), DOB 1990-03-14 — penicillin allergy with each reaction type',
  'Non-severe reaction: the penicillin-class option is greyed and cephalosporins stay selectable. Anaphylaxis, swelling or a serious skin reaction: cephalosporins are also greyed with "Allergy on file" (E-1106-05).',
  'P1', 'Automatable', 'EPIC-MED-US-005 · AC-EPIC-MED-US-005.1'), 'E-1106-05');
A('patient', '05 Medication Management', 'TS-MED-065', pm('TS-MED-066', 'Treatment Selection', 'Functional',
  'An option whose strength or form the patient chooses has a required dropdown, and the patient cannot continue without choosing',
  'Condition with a patient-chosen option (Facial Acne tretinoin; eczema cream vs ointment)',
  '1. Select the tretinoin option\n2. Try to continue without choosing form and strength\n3. Choose gel and a strength, then continue\n4. Check the saved preference',
  'Priya Raman (synthetic), DOB 1990-03-14 — condition Facial Acne, option tretinoin (Medication Master List v7, "Strength or form chosen by" = Patient)',
  'Continue is blocked until form and strength are chosen; the chosen values are saved with the preference and shown to the physician, who can still change them at approval (E-1106-03).',
  'P2', 'Automatable', 'EPIC-MED-US-002 · AC-EPIC-MED-US-002.1'), 'E-1106-03');
A('patient', '05 Medication Management', 'TS-MED-066', pm('TS-MED-067', 'Medication Information', 'Functional',
  "System-set strengths and directions are calculated from the patient's answers (nicotine strength, ivermectin tablets by weight, oseltamivir stop date)",
  'Smoking cessation, scabies and flu-exposure conditions configured from CIF v7',
  '1. Smoking cessation: answer the cigarettes-per-day question and read the nicotine strength\n2. Scabies: enter a body weight and read the ivermectin tablet count\n3. Flu exposure: enter the last exposure date and read the oseltamivir stop date',
  'Daniel Reyes (synthetic), DOB 1986-09-03, currently in Ohio — values per the CIF v7 rules for each condition',
  'Each strength, tablet count or stop date matches the CIF v7 rule (oseltamivir stops 7 days after the last exposure); the patient cannot edit a system-set value (E-1106-01, E-1106-03).',
  'P1', 'Automatable', 'EPIC-MED-US-003 · AC-EPIC-MED-US-003.1'), 'E-1106-01');
A('patient', '05 Medication Management', 'TS-MED-067', pm('TS-MED-068', 'Medication Information', 'Functional',
  'The same medicine shows the directions and quantity for the condition being treated',
  'Tretinoin configured for Facial Acne and for wrinkles with different directions',
  '1. Open the tretinoin option on a Facial Acne visit and read How to take it and Quantity / refills\n2. Repeat on a wrinkles visit',
  'Priya Raman (synthetic), DOB 1990-03-14',
  'Each visit shows the directions and quantity from the Medication Master List v7 row for its own condition, and the two differ (E-1106-01).',
  'P2', 'Automatable', 'EPIC-MED-US-003 · AC-EPIC-MED-US-003.1'), 'E-1106-01');
A('patient', '05 Medication Management', 'TS-MED-068', pm('TS-MED-069', 'Treatment Selection', 'UI',
  'Treatment options are shown as individual selectable cards, not a dropdown, with the preferred option highlighted',
  'Signed in as patient; on the UTI treatment step; client HTML design as the reference',
  '1. Choose "I\'d like to choose my medication"\n2. Read the option layout\n3. Compare each card with the client HTML',
  PRIYA + ' — condition UTI',
  'Each option is its own card showing name, strength, dosage instructions, duration, formulation and extra information; oral and liquid forms are separate cards; the preferred option is visually marked; the optional additional-therapy section appears below; no collapsed dropdown is used (E-1102-07).',
  'P2', 'Partially Automatable', 'EPIC-MED-US-002 · AC-EPIC-MED-US-002.1'), 'E-1102-07');
A('patient', '05 Medication Management', 'TS-MED-069', pm('TS-MED-070', 'Allergies', 'UI',
  'The Drug allergies step shows two separate bordered cards: treatment-option allergies, and other allergies with "No known drug allergies"',
  'Signed in as patient; at the Drug allergies step',
  '1. Open the Drug allergies step\n2. Read the layout and the first state of every control',
  PRIYA + ' — condition UTI',
  'Card 1 holds the condition\'s medications as multi-select allergy options; Card 2 holds the free-text field and "No known drug allergies"; each card has its own border; "No known drug allergies" is not preselected (E-1102-08).',
  'P2', 'Partially Automatable', 'EPIC-MED-US-004 · AC-EPIC-MED-US-004.1'), 'E-1102-08');
A('patient', '08 Payment Processing', 'TS-PAY-008', pm('TS-PAY-068', 'Charge on approval', 'Security',
  'The Stripe charge carries no health information in its description, receipt or metadata',
  'Visit approved and charged; access to the Stripe test dashboard',
  '1. Approve a UTI visit with Macrobid as the Physician\n2. In the Stripe test dashboard open the charge\n3. Read the description, statement descriptor, receipt and metadata\n4. Repeat for a work or school note charge',
  'Daniel Reyes, DOB 1986-09-03, currently in Ohio, daniel.reyes@example.com; Visa test card ending 4242, exp 08/2029; acute UTI visit',
  'The charge reads "Ecura Health visit" (or "Ecura Health work note"); no condition, medication or symptom appears in any Stripe field, including the receipt and metadata (E-1102-14).',
  'P1', 'Partially Automatable', 'EPIC-PAY-US-005 · AC-EPIC-PAY-US-005.2'), 'E-1102-14');
A('patient', '04 Condition & Assessment', 'TS-REF-014', pm('TS-REF-048', 'In-Person Care Recommendation', 'Functional',
  'The referral shows the urgency level set for the triggering answer in the CIF v7 referral-urgency column',
  'Condition with answers mapped to different referral urgency levels in CIF v7',
  '1. Submit with an answer mapped to the highest urgency\n2. Submit with an answer mapped to a lower urgency\n3. Read the recommendation each time',
  'Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142',
  'Each recommendation states the urgency level from the CIF v7 referral-urgency column for the answer that triggered it (E-1106-11).',
  'P1', 'Automatable', 'EPIC-REF-US-003 · AC-EPIC-REF-US-003.3'), 'E-1106-11');
A('provider', '07 Prescription Management', 'TS-ERX-055', pm('TS-ERX-056', 'Approve & Transmit', 'Integration',
  'Verify that a two-prescription option is sent as two separate prescriptions at approval, with a continuation note on the second',
  'Pending visits for Vagifem, varenicline and Intertrigo options',
  '1. Approve the Vagifem visit\n2. Read both prescriptions and their pharmacy notes\n3. Repeat for varenicline and Intertrigo',
  'Vagifem 18 inserts 0 refills + 8 inserts monthly 3 refills; varenicline 0.5 mg ×11 + 1 mg ×56, 2 refills; ketoconazole 2% cream 30 g + hydrocortisone 2.5% cream 30 g\nPharmacy: Riverside Pharmacy, 1420 High St, Columbus, OH 43215, (614) 555-0110',
  '1. Each approval sends two prescriptions together\n2. Quantities and refills match the Medication Master List v7\n3. The continuation prescription (Vagifem monthly, varenicline 1 mg) carries a pharmacy note so it is not filled as a duplicate (E-1106-04)',
  'P1', 'Partially Automatable', 'EPIC-ERX-US-004 · AC-EPIC-ERX-US-004.1'), 'E-1106-04');
A('provider', '07 Prescription Management', 'TS-ERX-003', pm('TS-ERX-057', 'Edit Order', 'Functional',
  'Verify that prescribing an off-list medication from the formulary requires a reason, records it on the visit and notifies the patient',
  'A pending UTI visit; Edit Rx open',
  "1. Search the formulary and choose a medication not on the UTI list\n2. Try to approve without a reason\n3. Enter a short reason and approve\n4. Open the visit record, the patient's notifications and the End of Visit Summary",
  'Patient: Priya Nair, DOB 1990-03-14, UTI visit, current state Ohio; reason: "Patient reports prior treatment failure"',
  "1. Approval is blocked without a reason\n2. The reason is stored on the visit\n3. The patient is notified of the change\n4. The End of Visit Summary shows the off-list medication's information (E-1106-06)",
  'P1', 'Partially Automatable', 'EPIC-ERX-US-002 · AC-EPIC-ERX-US-002.2'), 'E-1106-06');
A('provider', '08 Messaging', 'TS-MSG-006', pm('TS-MSG-109', 'Reply Templates', 'Functional',
  'Verify that the physician can send a new prescription from a patient message while the 7-day message window is open',
  'Approved visit; patient message "the medication is not working" inside the 7-day window',
  '1. Open the thread\n2. Start a new prescription from the thread\n3. Approve it\n4. Repeat on a thread whose window has closed',
  'Visit V-104582, UTI, decided 2026-11-04; message on 2026-11-06; pharmacy: Riverside Pharmacy, Columbus OH',
  '1. A new prescription can be sent from the open-window thread and is linked to the visit\n2. No new prescription can be started once the window is closed (E-1106-12)',
  'P1', 'Partially Automatable', 'TBD — no story yet (E-1106-12)'), 'E-1106-12');

fs.writeFileSync(path.join(__dirname, 'scenario-changes.json'), JSON.stringify({
  generated: '2026-11-06', source: 'outputs/user-stories-agent/2026-11-06-email-sync/email-decisions.md',
  note: 'Proposals only — not applied. Never touches K/L/M. New IDs from the live max per book (patient TS-MED 60, TS-REF 47, TS-PAY 67; provider TS-ERX 55, TS-MSG 108).',
  modify, add,
}, null, 1));
console.log('modify', modify.length, 'cells on', new Set(modify.map((m) => m.id)).size, 'rows; add', add.length);
