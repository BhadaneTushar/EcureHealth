// Builds scenario-changes.json from Dr. Perez's 23-Nov-2026 config-screen answers (Questions Sheet §8).
// "old" values are taken from the live snapshot (live-before.json) so apply-live.js can verify them.
const fs = require('fs');
const path = require('path');
const live = require('./live-before.json');
const PROV = '1KpkVX25emqO0ENOWQB590hhPUjxjHLNUwtqZLOenARw';
const COL = 'ABCDEFGHIJKLMN';
const SRC = 'Dr. Perez answer 23-Nov-2026';

const find = (id) => {
  for (const t of live.provider.tabs) for (const r of t.rows) if (r.c[0] === id) return { tab: t.title, row: r.row, c: r.c };
  throw new Error('not found ' + id);
};
const modify = [];
const mod = (id, column, nw, decision) => {
  const f = find(id);
  const old = f.c[COL.indexOf(column)] || '';
  if (typeof nw === 'function') nw = nw(old);
  modify.push({ sheet: PROV, book: 'provider', tab: f.tab, row: f.row, id, column, old, new: nw, decision });
};

// ---- Out of scope: count-based tick rules (Q5)
const OOS = '[OUT OF SCOPE — ' + SRC + ' (Q5): no count-based rules; each answer option carries its own flag] ';
for (const id of ['TS-RUL-007', 'TS-RUL-034', 'TS-RUL-035', 'TS-RUL-036', 'TS-RUL-037', 'TS-RUL-058'])
  mod(id, 'D', (o) => OOS + o, 'Q5');

// ---- Medication Library: strengths & dosing (Q1)
mod('TS-CAT-016', 'D', 'Verify that the user can add a medication by NDC with its form and every available strength, linked to the ScriptSure medication', 'Q1');
mod('TS-CAT-016', 'F', '1. Add a medication by NDC\n2. Select the form and add each available strength\n3. Save\n4. Open it in the library', 'Q1');
mod('TS-CAT-016', 'G', 'NDC 00000-0000-00 (synthetic); valacyclovir tablet; strengths 500 mg and 1 g', 'Q1');
mod('TS-CAT-016', 'H', '1. The form and both strengths save on the one medication\n2. It is linked to the ScriptSure medication by NDC\n3. Dosing instructions are set per condition, not in the library', 'Q1');
mod('TS-CAT-067', 'F', '1. Select Add medication\n2. Select a form, add a strength and leave Name empty\n3. Try to save\n4. Enter the name and save', 'Q1');
mod('TS-CAT-067', 'G', 'Name: Fluconazole; form tablet; strength 150 mg', 'Q1');
mod('TS-CAT-017', 'D', "Verify that the user can edit a condition's dosing instructions for a medication and change the order of the condition's medications", 'Q1');
mod('TS-CAT-017', 'F', "1. Edit the dosing instructions for one of the condition's medications and save\n2. Reorder the condition's medications\n3. Start a visit for the condition", 'Q1');

// ---- Categories (Q6)
mod('TS-CAT-021', 'D', 'Verify that the user can add a subcategory under a category and assign conditions to it', 'Q6');
mod('TS-CAT-021', 'E', 'Category Skin & Hair exists', 'Q6');
mod('TS-CAT-021', 'F', '1. Add a subcategory under it\n2. Assign conditions to the subcategory\n3. Check website navigation', 'Q6');
mod('TS-CAT-021', 'G', 'Skin & Hair → Rashes & irritation: eczema, poison ivy, keratosis pilaris, razor bumps', 'Q6');
mod('TS-CAT-021', 'H', "1. The subcategory saves with its conditions\n2. Navigation shows the subcategory under Skin & Hair with its conditions\n3. Dr. Perez's list has one subcategory level; whether a second level is needed is open", 'Q6');
mod('TS-CAT-064', 'G', 'Cold sores: Infections & Allergies → Mouth, Digestion & GI (Mouth & lips)', 'Q6');

// ---- FAQ (Q3)
mod('TS-RUL-020', 'D', 'Verify that FAQ questions can be added, edited and deleted, edits stay in draft until Publish, and only the published version shows on the website', 'Q3');
mod('TS-RUL-020', 'F', '1. Open the FAQ and read its published version and last change\n2. Add a question, edit an answer and delete a question\n3. Open the website FAQ\n4. Publish and reopen the website FAQ\n5. Open the archived questions', 'Q3');
mod('TS-RUL-020', 'G', 'New question "Can I use Ecura while travelling?"; one answer edit; one question deleted (synthetic)', 'Q3');
mod('TS-RUL-020', 'H', '1. The current published version and last change are shown\n2. Before Publish: the website still shows the published FAQ\n3. After Publish: the website shows the added and edited questions and not the deleted one\n4. The deleted question is archived, not erased', 'Q3');
mod('TS-RUL-054', 'D', 'Verify that the FAQ can be previewed before publishing, version history lists each published version with who and when, and a previous version can be restored', 'Q3');
mod('TS-RUL-054', 'F', '1. Edit and open preview\n2. Publish\n3. Open version history\n4. Restore an earlier published version', 'Q3');
mod('TS-RUL-054', 'H', '1. The preview shows the FAQ as a patient sees it\n2. Version history lists each published version with publisher and time\n3. The earlier published version is restored', 'Q3');

// ---- Red flag at Submit (Q4)
mod('TS-RUL-006', 'D', 'Verify that a red flag sends the patient straight to the In-Person Care Recommendation at Submit, and the visit is saved, flagged for the provider and not charged', 'Q4');
mod('TS-RUL-006', 'F', "1. Submit a visit with only the yellow answer\n2. Submit a visit with the red answer\n3. Open both as the Physician and check the dashboard\n4. Check the red-flag patient's payment record", 'Q4');
mod('TS-RUL-006', 'H', '1. Yellow: the visit continues to the provider for review\n2. Red: the patient goes straight to the In-Person Care Recommendation at Submit\n3. The red-flag visit is saved and shows as flagged on the provider dashboard\n4. The red-flag patient is not charged', 'Q4');

// ---- Restrictions now added in the Questionnaire tab (design approved)
mod('TS-RUL-009', 'E', 'Super Admin; UTI questionnaire draft with an allergy question', 'R');
mod('TS-RUL-009', 'F', (o) => o.replace(/^1\. Add restriction Penicillins:/, "1. In the UTI Questionnaire tab, on the allergy question's Penicillin answer, add restriction Penicillins:"), 'R');

// ---- Adds (new IDs from live max: CAT 76, FRM 32)
const add = [];
const ad = (tab, afterId, decision, v) => add.push({ sheet: PROV, book: 'provider', tab, afterId, decision, values: v });
ad('11 Condition Catalogue', 'TS-CAT-016', 'Q1', {
  A: 'TS-CAT-077', B: 'Medication Library', C: 'Functional',
  D: 'Verify that a condition offers only the library strengths selected for it, with its own dosing instructions',
  E: 'Valacyclovir in the library with 500 mg and 1 g; conditions Cold sores and Cold sore prevention',
  F: '1. In Cold sores, add valacyclovir, select 1 g only and enter dosing instructions\n2. In Cold sore prevention, add valacyclovir, select 500 mg and 1 g and enter different dosing instructions\n3. Start a visit for each condition and reach medication selection',
  G: 'Dosing text A (Cold sores) and dosing text B (Cold sore prevention), synthetic',
  H: "1. Strengths are picked from the library's strengths, not typed\n2. Cold sores offers 1 g only; Cold sore prevention offers both\n3. Each condition shows its own dosing instructions",
  I: 'P1', J: 'Partially Automatable', N: 'EPIC-CFG-US-020 · ' + SRC + ' (Q1)',
});
ad('11 Condition Catalogue', 'TS-CAT-067', 'Q2', {
  A: 'TS-CAT-078', B: 'Medication Library', C: 'Functional',
  D: 'Verify that the medication form list holds the agreed forms and the admin can add a new form',
  E: 'Super Admin on Configuration › Medication library',
  F: '1. Open the form list when adding a medication\n2. Check the forms offered\n3. Add a new form\n4. Try to add a form that already exists',
  G: 'New form: "film" (synthetic); duplicate: "cream"',
  H: '1. The list holds the 27 agreed forms, grouped By mouth, On the skin and Other\n2. The new form saves and can be picked for a medication\n3. The duplicate is not added (message wording TBD)',
  I: 'P2', J: 'Automatable', N: 'EPIC-CFG-US-020 · ' + SRC + ' (Q2)',
});
ad('11 Condition Catalogue', 'TS-CAT-059', 'R', {
  A: 'TS-CAT-079', B: 'Medication Library', C: 'Integration',
  D: 'Verify that a restriction set on a medication in the Medication Library applies to every condition that uses it',
  E: 'Finasteride linked to at least two conditions',
  F: '1. On finasteride in the Medication Library, add a Pregnant restriction with a reason and publish\n2. As a patient reporting pregnancy, reach medication selection in each linked condition\n3. Repeat as a patient not reporting pregnancy',
  G: 'Patients: Nadia Rahman (pregnant), Clara Jensen (not pregnant)',
  H: '1. Finasteride shows greyed out with the reason in every linked condition\n2. No restriction was added in any questionnaire\n3. The patient not reporting pregnancy can select finasteride\n4. Which reason shows when a questionnaire restriction also applies is open',
  I: 'P1', J: 'Partially Automatable', N: 'EPIC-CFG-US-011 · ' + SRC + ' (restrictions)',
});
ad('11 Condition Catalogue', 'TS-CAT-021', 'Q6', {
  A: 'TS-CAT-080', B: 'Categories', C: 'Functional',
  D: 'Verify that the categories, subcategories and conditions match the agreed catalogue list',
  E: 'Catalogue loaded',
  F: '1. Open Categories\n2. Compare each category, subcategory and condition with the list\n3. Check website navigation',
  G: "Dr. Perez list (23-Nov-2026): 7 categories, 19 subcategories, 51 conditions; Bridge Refills and Work & School Notes as separate services",
  H: '1. Every category, subcategory and condition matches the list\n2. Bridge Refills and Work & School Notes are not under any category\n3. Website navigation shows the same structure',
  I: 'P2', J: 'Automatable', N: 'EPIC-CFG-US-014 · ' + SRC + ' (Q6)',
});
ad('10 Intake Form Builder', 'TS-FRM-002', 'R', {
  A: 'TS-FRM-033', B: 'Build Questionnaire', C: 'Integration',
  D: 'Verify that a shared question is written once, reused across conditions, and its restriction applies in every condition that uses it',
  E: 'Super Admin; two condition questionnaires in draft',
  F: "1. Create a shared question with a restriction on one medication and publish\n2. Add it to both questionnaires\n3. Edit the shared question's wording and publish\n4. Start a visit in each condition",
  G: 'Shared question: "Are you pregnant or breastfeeding?"; conditions UTI and Yeast infection',
  H: '1. The question appears in both questionnaires without being re-created\n2. Its restriction applies in both conditions\n3. The wording change shows in both (whether it needs each questionnaire republished is open)',
  I: 'P1', J: 'Partially Automatable', N: 'EPIC-CFG-US-001 · ' + SRC + ' (restrictions)',
});
ad('10 Intake Form Builder', 'TS-FRM-018', 'Q5', {
  A: 'TS-FRM-034', B: 'Answer Outcomes', C: 'Integration',
  D: 'Verify that each box of a multi-select question carries its own flag and one red box sends the patient to referral however many boxes are ticked',
  E: 'Seasonal allergies asthma-symptoms question published with one box flagged red, two yellow and the rest green',
  F: '1. Submit ticking only the red box\n2. Submit ticking the two yellow boxes\n3. Submit ticking only green boxes\n4. Open the question in the builder',
  G: 'Patients: Arjun Mehta, Sofia Lindqvist, Tom Okafor',
  H: '1. Red box: straight to the In-Person Care Recommendation at Submit\n2. Yellow boxes: the patient continues and the visit comes to the provider for review\n3. Green only: no flag\n4. No count-based setting is offered',
  I: 'P1', J: 'Partially Automatable', N: 'EPIC-CFG-US-001 · AC-EPIC-CFG-US-001.3 · ' + SRC + ' (Q5)',
});

fs.writeFileSync(path.join(__dirname, 'scenario-changes.json'), JSON.stringify({
  generated: '2026-11-23', source: 'Questions Sheet §8 (Dr. Perez email 23-Nov-2026)',
  note: 'Provider workbook only. Never touches K/L/M. New IDs from live max (CAT 76, FRM 32).', modify, add }, null, 1));
console.log('modify cells:', modify.length, '| rows:', new Set(modify.map((m) => m.id)).size, '| adds:', add.length);
