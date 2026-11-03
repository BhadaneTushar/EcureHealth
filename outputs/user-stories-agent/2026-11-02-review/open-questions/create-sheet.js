// Creates the Open Questions native Google Sheet in the given Drive folder, using the local .gdrive-mcp token.
const fs = require('fs');
const path = require('path');
const GDRIVE = path.resolve(__dirname, '../../../../.gdrive-mcp');
const { google: g } = require(GDRIVE + '/node_modules/googleapis');
const keys = JSON.parse(fs.readFileSync(GDRIVE + '/gcp-oauth.keys.json', 'utf8'));
const c = keys.installed || keys.web;
const auth = new g.auth.OAuth2(c.client_id, c.client_secret);
auth.setCredentials(JSON.parse(fs.readFileSync(GDRIVE + '/.gdrive-server-credentials.json', 'utf8')));
g.options({ auth });

const FOLDER = '1V4cY-OJBXdbF-OArrqSythWHekycmDHa';
const TITLE = 'Ecura Health - Open Questions (2026-11-02)';
const HEADER = ['Sr. No', 'Area', 'Priority', 'Question', 'Reference', 'Answer / Decision', 'Status'];

const client = [
  ['Refunds', 'High', 'Who is the "authorized Ecura administrator" who approves refunds? The SRS has no Administrator role and gives refunds to the Physician. Is it Dr. Perez, an owner role or named Staff?', 'DP 52; EPIC-PAY-US-002'],
  ['Refunds', 'High', 'Is a partial refund ever allowed, and when?', 'DP 53; EPIC-PAY-US-002'],
  ['Refunds', 'High', 'What is the "customer support" channel for refund requests: phone, a message topic or email?', 'DP 54; EPIC-PAY-US-011'],
  ['Referral', 'High', 'Do physician-issued referrals use the same In-Person Care Recommendation? If so, is the Physician note left off so the trigger stays hidden?', 'DP 57; EPIC-REF-US-002; EPIC-DEC-US-012'],
  ['Referral', 'High', 'Do the urgent-care search and "your primary care physician" stay on the referral page? They are not in the field list.', 'DP 57; DP 30; EPIC-REF-US-003'],
  ['Referral', 'High', 'Which urgency levels are final? The written answer gives two (Urgent Care, Emergency), the example table adds "OB/GYN or appropriate in-person provider" and "often emergency/ophthalmology", and the SRS has four (Urgent care, Emergency, Primary care, Specialist).', 'DP 58; EPIC-CFG-US-009'],
  ['Referral', 'High', 'What is the urgency for each red flag that is not in the example table?', 'DP 58; EPIC-CFG-US-009'],
  ['Clarification', 'High', 'Who supplies the second reminder template? The SRS has only one reminder (B6) and one closure template (B7).', 'DP 55; EPIC-CLAR-US-001'],
  ['Clarification', 'High', 'Does "Closed – No Patient Response" replace "Expired" everywhere, including unreviewed visits? Which queue tab holds these visits?', 'DP 55; EPIC-PORTAL-US-001'],
  ['Clarification', 'Medium', 'How many clarification rounds are allowed per visit?', 'DP 19; EPIC-MSG-US-005'],
  ['Clarification', 'Medium', 'Is a clarification request sent by SMS or through the portal?', 'EPIC-MSG-US-005'],
  ['Clarification', 'Medium', 'When does an unreviewed visit expire?', 'SRS Open Issue 11'],
  ['Prescriptions', 'High', 'After a sent prescription is corrected, is there any second charge, and is the patient notified again?', 'DP 56; EPIC-ERX-US-010'],
  ['Prescriptions', 'Medium', 'Are off-list medication substitutes allowed?', 'DP 18; EPIC-ERX-US-003'],
  ['Prescriptions', 'Medium', 'Can the dose be edited, or is it a standard guideline where "edit" means removing a medication?', 'EPIC-ERX-US-002'],
  ['Prescriptions', 'Medium', 'Is weight-based dosing kept?', 'DP 17; EPIC-CDS-US-004'],
  ['Prescriptions', 'Medium', 'How long is "too soon" for a duplicate prescription: per condition, global or physician judgement?', 'EPIC-CDS-US-006'],
  ['Prescriptions', 'Medium', 'How is breastfeeding handled: grayed out, red flag or Physician edit?', 'EPIC-CFG-US-011; EPIC-CDS-US-003'],
  ['Prescriptions', 'Medium', 'Should a contraindicated option be grayed out with a reason, or not appear at all? The CIF and Requirements Summary differ.', 'EPIC-MED-US-005'],
  ['Notifications', 'High', 'The patient is to be told the final medication, dosage, instructions and precautions, but SMS and email carry no PHI. Is it right that the message only says to log in and the details are in the portal?', 'DP 59; EPIC-NOTIF-US-005'],
  ['Payment', 'High', 'Is the card charged on approval, or after the pharmacy confirms receipt?', 'SRS Open Issue 2; EPIC-ERX-US-007'],
  ['Payment', 'High', 'If a charge fails, is the prescription held, or sent and collected later?', 'SRS Open Issue 3; EPIC-PAY-US-010'],
  ['Payment', 'Medium', 'Should the portal Payments list hide the condition, as the receipt does?', 'DP 60; EPIC-PAY-US-007'],
  ['Payment', 'Medium', 'Is the price per condition, flat per visit type, or both?', 'DP 22; EPIC-CFG-US-005'],
  ['Scope', 'High', 'Can patients choose only one medication, or combinations? The CIF allows combinations.', 'EPIC-MED-US-002'],
  ['Scope', 'High', 'Are two conditions in one visit included, at what price, and at January launch or later?', 'DP 26; DP 48; EPIC-INTAKE-US-010'],
  ['Scope', 'Medium', 'Is backup or covering physician routing needed at launch? What does "escalate" mean with one physician, and what are the eight reasons?', 'DP 40; DP 51; EPIC-DEC-US-018'],
  ['Scope', 'Medium', 'Can the Physician start a message to a patient, or only reply and request clarification?', 'DP 61; EPIC-MSG-US-001'],
  ['Content to supply', 'High', 'Please share the updated CIF Library, including conditions with no content: Birth Control, Emergency Contraception, ED, Premature Ejaculation, Performance Anxiety, Tickbite Prophylaxis, Work Note and Shingles.', 'DP 50; SRS Open Issue 23'],
  ['Content to supply', 'High', 'What do "flag for physician review", "Soft flag" and "Soft redirect" mean in the CIF?', 'DP 49'],
  ['Content to supply', 'Medium', 'Please share the after-visit summary template.', 'DP 36; EPIC-DEC-US-016'],
  ['Content to supply', 'Medium', 'Please share the pharmacy notes per condition.', 'DP 37; EPIC-ERX-US-008'],
  ['Content to supply', 'High', 'Please share the updated state list.', 'DP 27; EPIC-CFG-US-013'],
  ['Content to supply', 'Medium', 'Please share the return-visit questions and recurrence limits.', 'DP 29; EPIC-RET-US-002; EPIC-RET-US-003'],
  ['Content to supply', 'Medium', 'What is the patient-facing name for "refill"?', 'SRS Open Issue 17; EPIC-WEB-US-009'],
  ['Content to supply', 'Medium', 'What is the rejection SMS wording?', 'EPIC-DEC-US-011'],
  ['Content to supply', 'Medium', 'What is the review time for follow-up messages?', 'SRS Open Issue 10'],
  ['Please confirm', 'Medium', 'Refill limit: rolling 12 months, not calendar year?', 'SRS Open Issue 5; EPIC-RET-US-001'],
  ['Please confirm', 'Medium', 'Bridge supply: 30 days without a lab and 90 days with a BMP? Does this apply to lipid panel and TSH?', 'SRS Open Issue 6; EPIC-INTAKE-US-008'],
  ['Please confirm', 'Medium', 'Bottle-photo labels for HLD and thyroid: same three as HTN?', 'SRS Open Issue 7; EPIC-INTAKE-US-007'],
  ['Please confirm', 'Medium', 'Refills with "No diagnosis" or "Other medication": silent red flag, not an immediate stop?', 'SRS Open Issue 8; EPIC-INTAKE-US-006'],
  ['Please confirm', 'Medium', 'Emergency screen mid-questionnaire: kept for true emergencies only?', 'SRS Open Issue 9; EPIC-INTAKE-US-003'],
  ['Please confirm', 'Medium', 'Unfinished visit drafts expire after 14 days?', 'SRS Open Issue 11; EPIC-PORTAL-US-013'],
  ['Please confirm', 'Medium', 'Patients can cancel a waiting visit before the Physician decides?', 'SRS Open Issue 12; EPIC-PORTAL-US-010'],
  ['Please confirm', 'Medium', 'Work and school notes are in Phase 1, with a note PDF allowed?', 'SRS Open Issue 13; EPIC-INTAKE-US-009'],
  ['Please confirm', 'Medium', 'Add-ons such as Pyridium and Fluconazole are offered as optional extras in the treatment step?', 'SRS Open Issue 14; EPIC-MED-US-007'],
  ['Please confirm', 'Medium', 'New hard-stop types need a release, while state, age and sex rules are configurable?', 'SRS Open Issue 15; EPIC-CFG-US-008'],
  ['Please confirm', 'Medium', 'Review hours apply 7 days a week, with holidays set as closures?', 'SRS Open Issue 16; EPIC-CFG-US-016'],
  ['Please confirm', 'Medium', 'Physician Brief appears on all cases, above the tabs?', 'SRS Open Issue 21; EPIC-CASE-US-010'],
  ['Please confirm', 'Medium', 'ID is re-verified every 12 months, with ID front, back and selfie?', 'SRS Open Issue 22; EPIC-IDV-US-001'],
  ['Please confirm', 'Medium', 'Two-factor sign-in is optional for patients?', 'EPIC-AUTH-US-008'],
  ['Please confirm', 'Medium', 'Home address is collected at account creation?', 'EPIC-AUTH-US-015; EPIC-FUL-US-008'],
  ['Please confirm', 'Medium', 'Messaging opens only on approval, not while the visit is under review?', 'EPIC-MSG-US-007'],
  ['Please confirm', 'Medium', 'Is the 988 self-harm stop logged on the visit like an emergency event?', 'EPIC-MSG-US-012'],
];

const internal = [
  ['Design', 'High', 'Approve works with no checklist and with identity unverified. How is this raised with the design team?', 'K12; EPIC-DEC-US-009; EPIC-DEC-US-013'],
  ['Design', 'High', 'The hard-stop dialog offers "Change my answer" and has no care advice. How is this corrected?', 'K11; EPIC-REF-US-001'],
  ['Design', 'Medium', 'Physician Brief labels differ from the requirements: header "Condition", decision "Patient requested", no "Rules cannot assess".', 'K1; EPIC-CASE-US-010'],
  ['Design', 'Medium', 'Design launch states (CA, CT, FL, IA, IL, ME, MI, NC, PA, WI) differ from the PRD list.', 'K8; EPIC-CFG-US-013'],
  ['Design', 'Medium', 'Which of the 311 failed design findings go to the design team, and who owns them?', 'outputs/design-review/ALL-FINDINGS.md'],
  ['Documents', 'High', 'Update the SRS to match Dr. Perez\'s answers: refund role, "Closed – No Patient Response", two reminders, referral fields, prescription correction, and US-2.5 urgent care. Who owns this?', 'Questions Sheet; SRS US-2.5, US-8.6, US-12.5, US-4.7'],
  ['Documents', 'Medium', 'Update the Dev Spec and Visit Flow for the same decisions. Who owns this?', 'Questions Sheet'],
  ['Vendors', 'High', 'E-prescribing vendor: DrFirst Rcopia or DoseSpot, and who holds the contract?', 'DP 41; SRS Open Issue 4'],
  ['Vendors', 'High', 'Does the chosen vendor support prescription cancellation, pickup status, and allergy and interaction data?', 'DP 56; DP 41; DP 17; EPIC-ERX-US-010; EPIC-ERX-US-006'],
  ['Vendors', 'Medium', 'Which maps and urgent-care location service will we use?', 'DP 42; EPIC-INT-US-006'],
  ['Vendors', 'High', 'Are BAAs in place with every vendor?', 'DP 44'],
  ['Prescriptions', 'Medium', 'Does correcting a sent prescription need a chart addendum after the note is signed?', 'DP 56; EPIC-DEC-US-017; EPIC-ERX-US-010'],
  ['Permissions and data', 'Medium', 'How much clinical data can Staff see, and can Staff issue refunds?', 'EPIC-CASE-US-002; EPIC-PAY-US-002'],
  ['Permissions and data', 'Medium', 'Who can view the full audit log?', 'EPIC-AUDIT-US-004'],
  ['Permissions and data', 'Medium', 'What are the consent and storage rules for emails captured on Coming soon pages?', 'EPIC-WEB-US-007'],
  ['Sheet housekeeping', 'Medium', 'Who changed EPIC-WEB-US-005 Required to No, and who deleted EPIC-ELIG-US-001 by hand? Should the sheet be restricted during runs?', 'User story sheet'],
  ['Sheet housekeeping', 'Medium', 'Older Discussion Points have no client comment, though many were settled by the SRS or calls (for example DP 28 still says $49.99). Who does a pass to close them?', 'Discussion Points tab'],
  ['Sheet housekeeping', 'High', 'The sheet has no acceptance criteria column. Where will AC live before /acceptance-criteria-agent runs?', 'User story sheet'],
];

const rows = (list) => [HEADER, ...list.map(([a, p, q, r], i) => [String(i + 1), a, p, q, r, '', 'Open'])];

(async () => {
  const drive = g.drive('v3'), sheets = g.sheets('v4');
  const folder = await drive.files.get({ fileId: FOLDER, fields: 'name,capabilities/canAddChildren', supportsAllDrives: true });
  if (!folder.data.capabilities.canAddChildren) throw Error('No write access to folder ' + folder.data.name);
  const existing = await drive.files.list({ q: `'${FOLDER}' in parents and name='${TITLE}' and trashed=false`, fields: 'files(id)', supportsAllDrives: true, includeItemsFromAllDrives: true });
  if (existing.data.files.length) throw Error('Sheet already exists: ' + existing.data.files[0].id);
  const file = await drive.files.create({ requestBody: { name: TITLE, mimeType: 'application/vnd.google-apps.spreadsheet', parents: [FOLDER] }, fields: 'id,webViewLink', supportsAllDrives: true });
  const id = file.data.id;
  const meta = await sheets.spreadsheets.get({ spreadsheetId: id });
  const first = meta.data.sheets[0].properties.sheetId;
  const add = await sheets.spreadsheets.batchUpdate({ spreadsheetId: id, requestBody: { requests: [
    { updateSheetProperties: { properties: { sheetId: first, title: 'Client Questions' }, fields: 'title' } },
    { addSheet: { properties: { title: 'Internal Discussion' } } },
  ] } });
  const second = add.data.replies[1].addSheet.properties.sheetId;
  await sheets.spreadsheets.values.batchUpdate({ spreadsheetId: id, requestBody: { valueInputOption: 'RAW', data: [
    { range: "'Client Questions'!A1", values: rows(client) },
    { range: "'Internal Discussion'!A1", values: rows(internal) },
  ] } });
  const widths = [60, 150, 80, 520, 240, 320, 90];
  const reqs = [];
  for (const [sid, n] of [[first, client.length], [second, internal.length]]) {
    reqs.push(
      { updateSheetProperties: { properties: { sheetId: sid, gridProperties: { frozenRowCount: 1 } }, fields: 'gridProperties.frozenRowCount' } },
      { repeatCell: { range: { sheetId: sid, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: 7 }, cell: { userEnteredFormat: { backgroundColor: { red: 0.22, green: 0.27, blue: 0.35 }, textFormat: { bold: true, foregroundColor: { red: 1, green: 1, blue: 1 } }, verticalAlignment: 'MIDDLE', wrapStrategy: 'WRAP' } }, fields: 'userEnteredFormat(backgroundColor,textFormat,verticalAlignment,wrapStrategy)' } },
      { repeatCell: { range: { sheetId: sid, startRowIndex: 1, endRowIndex: n + 1, startColumnIndex: 0, endColumnIndex: 7 }, cell: { userEnteredFormat: { verticalAlignment: 'TOP', wrapStrategy: 'WRAP' } }, fields: 'userEnteredFormat(verticalAlignment,wrapStrategy)' } },
      { setDataValidation: { range: { sheetId: sid, startRowIndex: 1, endRowIndex: n + 1, startColumnIndex: 2, endColumnIndex: 3 }, rule: { condition: { type: 'ONE_OF_LIST', values: ['High', 'Medium', 'Low'].map((userEnteredValue) => ({ userEnteredValue })) }, showCustomUi: true, strict: true } } },
      { setDataValidation: { range: { sheetId: sid, startRowIndex: 1, endRowIndex: n + 1, startColumnIndex: 6, endColumnIndex: 7 }, rule: { condition: { type: 'ONE_OF_LIST', values: ['Open', 'Answered', 'Closed'].map((userEnteredValue) => ({ userEnteredValue })) }, showCustomUi: true, strict: true } } },
      { setBasicFilter: { filter: { range: { sheetId: sid, startRowIndex: 0, endRowIndex: n + 1, startColumnIndex: 0, endColumnIndex: 7 } } } },
      ...widths.map((pixelSize, i) => ({ updateDimensionProperties: { range: { sheetId: sid, dimension: 'COLUMNS', startIndex: i, endIndex: i + 1 }, properties: { pixelSize }, fields: 'pixelSize' } })),
    );
  }
  await sheets.spreadsheets.batchUpdate({ spreadsheetId: id, requestBody: { requests: reqs } });
  console.log(JSON.stringify({ folder: folder.data.name, id, url: file.data.webViewLink, client: client.length, internal: internal.length }));
})().catch((e) => { console.error(e.message); process.exit(1); });
