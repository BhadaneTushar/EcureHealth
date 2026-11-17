// Writes oq-resolutions.md: open questions answered (fully/partly) by Dr. Perez's emails. Question text read from the OQ JSON.
const fs = require('fs');
const path = require('path');
const oq = require('../open-questions-2026-11-06.json');
const byId = Object.fromEntries(oq.map((o) => [o.id, o]));
const R = 'Resolved', P = 'Partly resolved';
const rows = [
  // refill as category / naming / price / supply
  ['OQ-s1-19', 'E-1102-01', R, 'No separate refill option or section; refills sit in the condition list as the "Chronic Medication Refill" category, treated like a condition.'],
  ['OQ-PA-06', 'E-1102-01', R, 'Design is correct: no Prescription Refill option in the visit-type chooser; refills are reached through the Chronic Medication Refill category.'],
  ['OQ-PA-02', 'E-1102-01', P, '"Chronic Medication Refill" is a category. Musculoskeletal & Joints is not addressed.'],
  ['OQ-s5-24', 'E-1102-01', P, 'No separate refill section in the patient portal; whether Prescriptions may link to a refill visit is still open.'],
  ['OQ-s5-08', 'E-1102-01', P, 'Refill is treated like a condition (category); the visit-type label values are still open.'],
  ['OQ-s4-28', 'E-1029-02', R, 'Refill bridge price is $39.99.'],
  ['OQ-s1-05', 'E-1029-02, E-1029-04', P, 'Refill price $39.99; 90-day supply only with a BMP upload. Note add-on price and exclusion placement still open.'],
  ['OQ-s6-05', 'E-1029-02', P, 'Refill price $39.99; note add-on amount still open.'],
  ['OQ-w2-01', 'E-1029-02', P, 'Refill price $39.99; add-on note amount and charge rule still open.'],
  ['OQ-w4-31', 'E-1029-02', P, 'Refill price $39.99; note add-on price still open.'],
  ['OQ-s3-28', 'E-1029-04', P, '90-day supply is offered when a BMP is uploaded; whether 60 days is offered is still open.'],
  ['OQ-PC-09', 'E-1029-04', P, '90 days is conditional on a BMP upload; 30/60 base options still open.'],
  ['OQ-w2-38', 'E-1029-04', R, 'Lab (BMP) upload is in Phase 1 for HTN refills and is optional; uploading unlocks the 90-day option.'],
  ['OQ-s3-20', 'E-1029-03', P, 'Multiple label images with guided slots (1 name on label, 2 dose/directions, 3 last refill — "an example"); required vs optional not stated.'],
  ['OQ-s3-19', 'E-1029-03', P, 'Example slot labels: patient name on label; dose and directions; last refill. Per-condition labels not stated.'],
  ['OQ-PC-07', 'E-1029-03', P, 'Slot labels match the client example; required vs "Strongly recommended" still open.'],
  // review hours
  ['OQ-s4-31', 'E-1028-04', R, 'Review hours 7am–1am ET, 7 days a week.'],
  ['OQ-s5-02', 'E-1028-04', R, 'Review hours 7am–1am ET, 7 days a week.'],
  ['OQ-w5-18', 'E-1028-04', R, 'The 7am–1am ET hours apply 7 days a week.'],
  ['OQ-s1-28', 'E-1028-02, E-1028-04', R, 'Wording "typically within 2 hours"; hours 7am–1am ET, 7 days.'],
  ['OQ-s3-14', 'E-1028-04', P, 'Hours and days confirmed (7am–1am ET, 7 days); boundary inclusivity and closed days still open.'],
  ['OQ-w4-24', 'E-1028-04', P, 'Days confirmed (7 days); whether 1am and 7am are inclusive still open.'],
  ['OQ-PA-09', 'E-1028-04, E-1102-03', P, 'Hours confirmed; Dr. Perez wants a warning when a patient starts the questionnaire after hours (exact placement still open).'],
  ['OQ-s3-13', 'E-1028-04', P, 'Client FAQ text: "If you submit after 1am, your visit waits in line and is reviewed when we open at 7am. Visits are reviewed in the order they were submitted." Notice wording itself not given.'],
  ['OQ-s1-24', 'E-1028-04, E-1028-06', P, 'Client supplied the review-hours FAQ and the states sentence (10 launch states, "with additional states to follow"); legal/other FAQ wording still open.'],
  ['OQ-PA-15', 'E-1028-06', P, 'Answer text supplied: "Ecura Health plans to offer care in California, Connecticut, Florida, Pennsylvania, Illinois, Iowa, Maine, Michigan, North Carolina, and Wisconsin, with additional states to follow as we expand."'],
  ['OQ-s1-17', 'E-1028-05', P, 'Entity is "Ecura Health PLLC"; legal text from the lawyers still open.'],
  // flow order, payments
  ['OQ-s4-24', 'E-1028-10', R, 'Consent comes with the questions, before "Submit questionnaire"; payment and final submission follow only if screening passes.'],
  ['OQ-s6-35', 'E-1028-10, E-1102-02', R, 'Card is captured after questionnaire submit and screening, before the final submission; the card is charged automatically on approval.'],
  ['OQ-PB-16', 'E-1028-10', P, 'Payment + final submission sends the visit to the physician (matches design); whether a separate review screen is needed is still open.'],
  ['OQ-s6-04', 'E-1102-14', R, 'Payment vendor is Stripe (fallback Square). No PHI in any Stripe field.'],
  ['OQ-w3-33', 'E-1102-14', P, 'Vendor is Stripe; post-save card view and validation still open.'],
  // treatment step
  ['OQ-s4-16', 'E-1106-02', R, 'Neither grey-out nor red flag: pregnancy-unsafe options are HIDDEN (medical-safety rule).'],
  ['OQ-s4-15', 'E-1106-02', R, 'Per-condition pregnancy rules are the HIDES rules listed under each question in CIF v7.'],
  ['OQ-w2-31', 'E-1106-02', R, 'Pregnancy/lactation rules per condition are the CIF v7 HIDES rules.'],
  ['OQ-s4-19', 'E-1106-02', R, 'Health-condition / medical-safety flags hide the option (propranolol, Vaginal Dryness flags → hidden).'],
  ['OQ-w5-41', 'E-1106-02', P, 'Grey vs hide answered (safety → hidden; allergy / side-effect history → greyed). Snapshot and edit-role parts still open.'],
  ['OQ-PB-23', 'E-1106-02', P, 'Pregnancy answers drive HIDES rules in CIF v7; the mapping for "Possibly" / "Trying to conceive" must be read from v7.'],
  ['OQ-PB-22', 'E-1106-02', P, 'Grey-out is intended for allergies, with the label "Allergy on file" (and "Caused side effects before"). Design must add it.'],
  ['OQ-s4-13', 'E-1106-02', P, 'Labels: "Allergy on file", "Caused side effects before". Summary wording still open.'],
  ['OQ-s4-17', 'E-1106-02', P, 'Pregnancy hides the option, so no grey reason applies when both trigger (inferred — confirm).'],
  ['OQ-s4-22', 'E-1106-02', P, 'No safe option → message and the patient cannot submit. Draft retention still open.'],
  ['OQ-s4-07', 'E-1106-07', R, 'Source is the Medication Master List v7 / CIF v7 "Medication information": how to take it, common side effects, important precautions, when to stop and seek care, for all 252 options.'],
  ['OQ-PB-21', 'E-1102-07, E-1106-07', P, 'Cards must show name, strength, dosage instructions, duration, formulation and extra info, plus the Medication information panel. Design must change.'],
  ['OQ-s4-10', 'E-1102-08', R, '"No known drug allergies" is not preselected and is mutually exclusive with all reported allergies.'],
  ['OQ-PB-24', 'E-1102-08', R, 'Contradiction must not be allowed: NKDA is mutually exclusive with any allergy.'],
  ['OQ-PC-03', 'E-1102-08', P, 'NKDA + typed allergy must be blocked; the "No current medications" combination is not addressed.'],
  ['OQ-s3-03', 'E-1102-09', P, 'A horizontal progress bar at the top shows the current step and overall progress (no left vertical nav). Step-count behaviour still open.'],
  ['OQ-s4-05', 'E-1106-06', P, 'Consent at submission: "I understand my clinician may adjust my treatment". Treatment-step acknowledgement wording not restated.'],
  ['OQ-PB-20', 'E-1106-06', P, 'Consent statement wording supplied (see OQ-s4-05); visibility/Submit defect still to be retested.'],
  // provider prescribing
  ['OQ-w3-04', 'E-1106-06', R, 'Yes: at approval the physician can choose any medication from a searchable formulary; off-list needs a short reason, recorded on the visit, patient notified, End of Visit Summary updated.'],
  ['OQ-w3-03', 'E-1106-03, E-1106-06', P, 'Strength, form, dose and quantity are editable at approval in every case; limits still open.'],
  ['OQ-w2-30', 'E-1106-06', P, 'Physician may prescribe outside the patient-visible list through the formulary with a reason; whether a greyed (allergy) option can be overridden directly is not stated.'],
  ['OQ-w3-02', 'E-1104-01, E-1106-14', P, 'NDCs supplied (v7 list, changes marked); handling of a missing or discontinued NDC still open.'],
  ['OQ-VB-12', 'E-1104-01', P, 'OTC medicines are still sent as prescriptions (labelled directions); other fields not addressed.'],
  // roles / dashboard / templates / referral
  ['OQ-w5-14', 'E-1102-06, E-1030-01', P, 'Dr. Perez (the physician) wants Analytics in her dashboard and keeps Team & Access, so she holds both clinician and admin rights; role model for future physicians still open.'],
  ['OQ-VA-01', 'E-1102-06', P, 'Dr. Perez asked for analytics in the physician dashboard, so the design showing Dashboard to her is intended; confirm as Super Admin + Physician.'],
  ['OQ-w1-41', 'E-1102-06', P, 'The physician owner sees business analytics (incl. revenue); flag definitions still open.'],
  ['OQ-w5-48', 'E-1028-12, E-1102-12', P, 'Starting template set = client Autoresponder Templates + corrections PDFs; escalation and variants still open.'],
  ['OQ-s3-38', 'E-1106-11', P, 'CIF v7 has a referral-urgency column per answer; final level names still to be read from v7.'],
  ['OQ-s5-20', 'E-1106-11', P, 'Levels come from the CIF v7 referral-urgency column.'],
];
const missing = rows.filter((r) => !byId[r[0]]).map((r) => r[0]);
if (missing.length) { console.error('Unknown OQ ids:', missing.join(', ')); process.exit(1); }
const res = rows.filter((r) => r[2] === R), part = rows.filter((r) => r[2] === P);
let md = `# Open questions answered by Dr. Perez's emails (2026-11-06)\n\nSource: outputs/user-stories-agent/2026-11-06-email-sync/email-decisions.md (decision IDs E-…). List: outputs/test-scenario-agent/open-questions-2026-11-06.md (604 OQs).\n\n**${rows.length} OQs touched: ${res.length} Resolved · ${part.length} Partly resolved.** Not written to any sheet.\n\n`;
for (const [title, set] of [['Resolved', res], ['Partly resolved', part]]) {
  md += `## ${title} (${set.length})\n\n| OQ | Portal | Question (short) | Decision | Answer to record | Blocks |\n|---|---|---|---|---|---|\n`;
  for (const [id, dec, , ans] of set) {
    const o = byId[id];
    const q = o.q.replace(/\|/g, '/').replace(/\s+/g, ' ');
    md += `| ${id} | ${o.portal} | ${q.length > 140 ? q.slice(0, 137) + '…' : q} | ${dec} | ${ans.replace(/\|/g, '/')} | ${(o.blocks || '').replace(/\|/g, '/')} |\n`;
  }
  md += '\n';
}
md += `## Decisions with no matching OQ\n\nE-1029-01 (one antibiotic option incl. form — already asserted by TS-MED-009/011/012), E-1029-05 (backdate 3 days — already confirmed), E-1030-01 (keep Team & Access — already in scenarios), E-1102-02 (auto-charge on approval — already asserted), E-1102-05, E-1102-10/11, E-1102-13, E-1106-01/03/04/05 (no OQ asked; new scenarios proposed), E-1106-08/09/10 (DOB and current-state wording already asserted by TS-ELIG-002/004), E-1106-12 (new Rx from a message — new scenario proposed), E-1106-13 (hero prototypes — design task), website copy items E-1028-01/02/03/07/08.\n`;
fs.writeFileSync(path.join(__dirname, 'oq-resolutions.md'), md);
console.log('resolved', res.length, res.map((r) => r[0]).join(','));
console.log('partly', part.length, part.map((r) => r[0]).join(','));
