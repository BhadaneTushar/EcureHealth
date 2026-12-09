// Batch 3 (2026-12-02): scenario changes for the 19 keys in scenario-pending-unique.txt + ECURA-44.
//   node build-changes-3.js   -> scenario-changes.json (this batch only) + scenario-preview-3.md
// "old" is taken verbatim from live-snapshot.json (run snapshot.cjs first); new IDs = workbook-wide max per prefix + 1.
// scenario-changes.full.json (previous batch) is not touched.
const fs = require('fs');
const path = require('path');
const snap = require('./live-snapshot.json');
const COL = 'ABCDEFGHIJKLMN';
const SKIP = ['QA Dashboard', 'Summary', '_dash_calc', '_dropdowns'];

function find(book, id) {
  const hits = [];
  for (const [tab, rows] of Object.entries(snap[book].tabs)) {
    if (SKIP.includes(tab)) continue;
    for (const r of rows) if (r[0] === id) hits.push({ tab, row: r });
  }
  if (hits.length !== 1) throw new Error(`${book} ${id}: ${hits.length} rows`);
  return hits[0];
}
const maxN = {};
for (const book of ['patient', 'provider']) {
  maxN[book] = {};
  for (const [tab, rows] of Object.entries(snap[book].tabs)) {
    if (SKIP.includes(tab)) continue;
    for (const r of rows) {
      const m = (r[0] || '').match(/^(TS-[A-Z]+)-(\d+)$/);
      if (m) maxN[book][m[1]] = Math.max(maxN[book][m[1]] || 0, +m[2]);
    }
  }
}

const P = 'provider', T = 'patient';
const M = (book, id, column, nw) => ({ t: 'modify', book, id, column, new: nw });
const A = (book, afterId, prefix, v) => ({ t: 'add', book, afterId, prefix, v });
const C = (ids, note) => ({ t: 'covered', ids, note });

const MAYA = 'Maya Thornton, DOB 1991-04-12, currently in Ohio, mobile (614) 555-0142, maya.thornton@example.com';
const PRIYA = 'Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI';
const HANNAH = 'Hannah Albright (returning patient, Patient role per project-context Test Credentials), stored DOB 1988-03-17, stored sex female, home address 2148 Linden Ave, Columbus, OH 43215';
const NOT_AVAILABLE = '"This condition is not available." with a link to Browse all conditions';

const stories = [
  { key: 'ECURA-143', qs: [
    { q: 2, items: [
      M(T, 'TS-WEB-023', 'F', '1. Open Contact from the footer\n2. Check the contact details shown\n3. Compare them with the practice profile\n4. Look for a contact form or free-text field'),
      M(T, 'TS-WEB-023', 'G', 'Practice profile test values: support phone (614) 555-0100, support email support@ecura-test.example, business address 250 Civic Center Dr, Columbus, OH 43215, review hours 7am–1am ET'),
      M(T, 'TS-WEB-023', 'H', 'Support phone, support email, business address and review hours (7am–1am ET) are shown and match the practice profile; no contact form or free-text field is offered (practice profile, ECURA-104).'),
    ] },
  ] },
  { key: 'ECURA-149', qs: [
    { q: 1, items: [
      M(T, 'TS-PORTAL-038', 'E', 'Patient has New Visit, Bridge Refill and Work or School Note visits'),
      M(T, 'TS-PORTAL-038', 'G', 'Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; UTI New Visit (Approved), HTN Bridge Refill (Approved), Work or School Note (Approved), acne New Visit (Not approved)'),
      M(T, 'TS-PORTAL-038', 'H', 'Each row shows condition, date, visit type and outcome; the visit type reads exactly "New Visit", "Bridge Refill" or "Work or School Note" (Dr. Perez, Questions Sheet R42).'),
    ] },
    { q: 2, items: [
      A(T, 'TS-WEB-062', 'TS-WEB', {
        B: 'Visit Type Choice', C: 'Functional',
        D: 'A signed-in patient starting a visit in the portal gets the same New Visit / Work or School Note choice as on the website',
        E: 'Activated patient signed in to the Patient Portal',
        F: '1. From portal home select Start new visit\n2. Check the options shown\n3. Open New Visit and find Bridge Refills under "Separate services"\n4. Go back and open Work or School Note',
        G: HANNAH,
        H: 'The portal shows the same two options with the same labels as the website, New Visit and Work or School Note; New Visit lists the condition categories with Bridge Refills under "Separate services"; Work or School Note opens the standalone note visit.',
        I: 'P2', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-150', qs: [
    { q: 2, items: [
      M(T, 'TS-REF-028', 'D', 'Referral page lists the 2–3 nearest urgent cares within 25 miles of the device location, each with name, address, distance and a directions link'),
      M(T, 'TS-REF-028', 'F', '1. Allow location\n2. Open the referral page\n3. Count the listed urgent cares\n4. Check each entry\'s name, address, distance and directions link'),
      M(T, 'TS-REF-028', 'G', 'Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; device location Columbus, OH (39.9612, -82.9988); urgent cares in the places test data at 2, 6, 11 and 31 miles'),
      M(T, 'TS-REF-028', 'H', 'The 2–3 nearest urgent cares within 25 miles are listed and the one at 31 miles never is; each shows name, address, distance and a working directions link (maps/places API around the device location; Dr. Perez, call 2026-10-29).'),
      M(T, 'TS-REF-029', 'D', 'Referral page when the patient denies location access: search by ZIP, and no list when no ZIP is given'),
      M(T, 'TS-REF-029', 'F', '1. Deny location\n2. Open the referral page\n3. Enter ZIP 43215 and search\n4. Open the page again with location denied and leave the ZIP empty'),
      M(T, 'TS-REF-029', 'G', 'Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; location denied; ZIP 43215'),
      M(T, 'TS-REF-029', 'H', 'The page loads with $0 and the next step in both cases; after denial it asks for a ZIP and lists the 2–3 nearest urgent cares within 25 miles of 43215; with no ZIP the recommendation shows without a list and reads "Search for an urgent care near you."'),
    ] },
  ] },
  { key: 'ECURA-153', qs: [
    { q: 2, items: [
      A(T, 'TS-WEB-058', 'TS-WEB', {
        B: 'Home Page', C: 'UI',
        D: 'Website copy says "No account needed to check if you\'re eligible." and the account is created only after the eligibility questions pass',
        E: 'Signed out, fresh browser',
        F: '1. Read the home page and How it works copy about accounts\n2. Start a visit and answer the eligibility questions\n3. Check whether any account step appears before the result\n4. Pass eligibility and check the inbox',
        G: 'Grace Whitfield, DOB 1989-05-22, female, currently in Ohio, grace.whitfield@example.com, (614) 555-0133; condition UTI',
        H: 'The copy reads exactly "No account needed to check if you\'re eligible." and no unqualified "no account needed" text appears; no account step comes before the eligibility result; the account is created and the activation email sent only after eligibility passes (ECURA-226).',
        I: 'P3', J: 'Automatable' }),
    ] },
  ] },
  { key: 'ECURA-158', qs: [
    { q: 1, items: [
      M(T, 'TS-WEB-029', 'D', 'Physician Credentials page shows the physician\'s name, board certification, NPI and "Licensed in" state badges, and no licence numbers or expiry dates'),
      M(T, 'TS-WEB-029', 'F', '1. Open Physician Credentials from the footer\n2. Check name, board certification, NPI and the "Licensed in" badges\n3. Look for licence numbers and expiry dates on the page and in its page source'),
      M(T, 'TS-WEB-029', 'G', 'Physician profile as configured: test NPI 1234567893; licences in Ohio, Texas and Florida, each with a licence number and expiry date on file'),
      M(T, 'TS-WEB-029', 'H', 'Name, board certification, NPI and one "Licensed in" badge per licensed state are shown; no licence number or expiry date appears on the page or in its page source.'),
    ] },
    { q: 2, items: [
      A(T, 'TS-WEB-030', 'TS-WEB', {
        B: 'Physician Credentials', C: 'Integration',
        D: 'A state whose licence has expired is removed from the public credentials page automatically',
        E: 'Administrator access to licence states; test licences with known expiry dates',
        F: '1. Set the Texas licence expiry to yesterday and the Florida licence expiry to tomorrow\n2. Open Physician Credentials as a visitor\n3. Check the "Licensed in" badges and Find your state\n4. Renew the Texas licence date and reload',
        G: 'Texas licence expired 2026-12-01; Florida licence expires 2026-12-03; Ohio valid; test date 2026-12-02',
        H: 'Texas is not shown as a badge or in Find your state, with no manual change; Ohio and Florida are still shown; Texas is shown again once its licence date is renewed (same rule as ECURA-119 Q1).',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-159', qs: [
    { q: 2, items: [
      M(T, 'TS-WEB-040', 'D', 'A direct link to a Coming soon, Archived or non-existent condition shows no condition page and no Start visit'),
      M(T, 'TS-WEB-040', 'F', '1. Open the direct link of a Coming soon condition\n2. Open the direct link of an Archived condition\n3. Open a link to a made-up condition\n4. On the message, select Browse all conditions'),
      M(T, 'TS-WEB-040', 'G', 'Coming soon: "Motion Sickness" (test config); Archived: "Cold Sores" (test config); made-up: "dragon-pox"'),
      M(T, 'TS-WEB-040', 'H', `For the Coming soon and Archived conditions the page shows ${NOT_AVAILABLE}, which opens the full list; no condition details, price or Start visit are shown. The made-up link shows a not-found page with no Start visit.`),
      M(T, 'TS-WEB-011', 'H', `The removed condition is not offered anywhere on the website; its direct link shows ${NOT_AVAILABLE}; restoring it shows it again without a release.`),
      M(T, 'TS-WEB-021', 'F', '1. Open home, Browse all conditions, a category page, a condition page and Physician Credentials\n2. On each page, find the footer\n3. Select Privacy, Terms, HIPAA Notice, Physician Credentials and Contact\n4. Check each opens its own page with content'),
      M(T, 'TS-WEB-021', 'G', 'Pages: home, Browse all conditions, "Women\'s Health", "UTI", Physician Credentials (no Coming soon page exists). Design 2026-11-06: no footer on Browse all conditions or condition pages, and Privacy / Terms / HIPAA Notice / Contact jump to in-page anchors (OQ-PA-04, OQ-PA-05)'),
    ] },
  ] },
  { key: 'ECURA-161', qs: [
    { q: 2, items: [
      C(['TS-WEB-007', 'TS-WEB-041'], 'category tile opens its own category page with sub-categories and conditions'),
      M(T, 'TS-WEB-043', 'D', 'A sub-category with no Live condition is not shown on its category page'),
      M(T, 'TS-WEB-043', 'F', '1. Take all conditions of a sub-category off the live catalogue\n2. Open the category page\n3. Set one of its conditions Live again\n4. Open the category page again'),
      M(T, 'TS-WEB-043', 'H', 'With no Live condition the sub-category is not shown and leaves no empty heading, broken link or empty Start visit; once one condition is Live again the sub-category is shown with it; Browse all conditions stays a flat list (Requirements Summary navigation).'),
    ] },
  ] },
  { key: 'ECURA-168', qs: [
    { q: 1, items: [
      M(T, 'TS-ELIG-049', 'D', 'A visit started outside review hours shows no after-hours warning on the eligibility step or the eligible screen; the notice appears at the start of the questionnaire'),
      M(T, 'TS-ELIG-049', 'E', 'Review hours 7am–1am ET; ability to run at or simulate times'),
      M(T, 'TS-ELIG-049', 'F', '1. Start a visit at 3:00 am ET\n2. Check the eligibility step and the eligible screen for an after-hours warning\n3. Activate and open the questionnaire\n4. Read the notice before the first question and continue'),
      M(T, 'TS-ELIG-049', 'G', 'Maya Thornton, DOB 1991-04-12, female, currently in Ohio, mobile (614) 555-0142, maya.thornton@example.com; start time 03:00 ET'),
      M(T, 'TS-ELIG-049', 'H', 'No after-hours warning on the eligibility step or the eligible screen; the questionnaire opens with "You are starting this visit outside our review hours (7am–1am ET). You can complete it now; a physician will review it when we open at 7am ET." before the first question, and the patient can continue (Dr. Perez email 1-Nov; boundary minutes in TS-INTAKE-032).'),
      M(T, 'TS-INTAKE-031', 'H', 'The notice is shown at the start of the questionnaire, before the first question, and reads "You are starting this visit outside our review hours (7am–1am ET). You can complete it now; a physician will review it when we open at 7am ET."; the patient can continue (Dr. Perez email 1-Nov; call 2026-11-02).'),
    ] },
  ] },
  { key: 'ECURA-211', qs: [
    { q: 2, items: [
      M(T, 'TS-AUTH-024', 'H', 'New values are saved and shown after reload; the screen states "Changes apply to your next visit."'),
      A(T, 'TS-AUTH-024', 'TS-AUTH', {
        B: 'Profile', C: 'Functional',
        D: 'Profile changes apply to the next visit only; a visit already submitted keeps the details captured when it started',
        E: 'Signed in; one submitted visit waiting for review',
        F: '1. Note the address and mobile on the submitted visit\n2. In Account › Profile change the home address and mobile, save\n3. Reopen the submitted visit and, as Physician, open its case\n4. Start a new visit and check the details it uses',
        G: 'Maya Thornton, DOB 1991-04-12, maya.thornton@example.com; old "2148 Linden Ave, Columbus, OH 43215", (614) 555-0142 → new "77 Riverbend Rd, Dublin, OH 43017", (614) 555-0199; UTI visit submitted',
        H: 'The submitted visit and its case still show 2148 Linden Ave and (614) 555-0142; the new visit uses 77 Riverbend Rd and (614) 555-0199; a pharmacy change on the waiting visit is only by message (ECURA-242).',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-226', qs: [
    { q: 2, items: [
      M(T, 'TS-AUTH-047', 'F', '1. Start a new visit from the website as a visitor\n2. Enter the existing email and pass all checks\n3. Submit\n4. Select Sign in, then go back and select Reset password'),
      M(T, 'TS-AUTH-047', 'H', '"An account with this email already exists. Sign in or reset your password." shows with Sign in and Reset password links; Sign in opens the sign-in page and Reset password opens the password reset; no second account or visit is created (email case/whitespace handling — OQ-s2-12).'),
      M(T, 'TS-ELIG-018', 'H', 'No duplicate account and no change to the existing account\'s stored data; the visitor sees "An account with this email already exists. Sign in or reset your password." with Sign in and Reset password links.'),
      M(T, 'TS-AUTH-076', 'D', 'Signing up with an email that already has an account shows only the approved duplicate-email message and reveals no other account details'),
      M(T, 'TS-AUTH-076', 'F', '1. Start account creation with an email that already has an account\n2. Submit and read the message\n3. Repeat with an email that has no account\n4. Check both mailboxes'),
      M(T, 'TS-AUTH-076', 'H', 'The existing email shows "An account with this email already exists. Sign in or reset your password." with Sign in and Reset password links and no name, visit or other account detail; the unused address goes on to create an account and receives the activation email.'),
    ] },
  ] },
  { key: 'ECURA-227', qs: [
    { q: 2, items: [
      M(T, 'TS-AUTH-049', 'D', 'Resend code is disabled until 60 seconds after the last code was sent'),
      M(T, 'TS-AUTH-049', 'F', '1. On the activation code screen, read the Resend code button right after the code was sent\n2. Watch the countdown at about 59 s\n3. Check the button when the countdown reaches 0 (60 s)'),
      M(T, 'TS-AUTH-049', 'H', 'Resend code is disabled and shows a countdown ("Resend code in 60s", then 59s …) until 60 s have passed; it is enabled at 60 s (BVA 59/60 s).'),
      M(T, 'TS-AUTH-050', 'E', 'Code screen open; 60 s passed'),
      M(T, 'TS-AUTH-050', 'F', '1. Select Resend code\n2. Open the new email\n3. Enter the earlier code\n4. Enter the new code'),
      M(T, 'TS-AUTH-050', 'H', 'A new email with a different 6-digit code arrives; the earlier code is refused; the new code opens the password step.'),
      A(T, 'TS-AUTH-050', 'TS-AUTH', {
        B: 'Resend code', C: 'Functional',
        D: 'Resend code works up to 5 times per hour; a 6th request within the hour sends no code',
        E: 'Code screen open for an account pending activation',
        F: '1. Select Resend code 5 times, waiting 60 s between requests\n2. Wait 60 s and select Resend code a 6th time within the same hour\n3. Check the mailbox\n4. After an hour from the first resend, select Resend code again',
        G: 'Daniel Okafor, DOB 1985-09-30, currently in Texas, mobile (512) 555-0187, daniel.okafor@example.net',
        H: 'Resends 1–5 each send a new code and only the latest works; the 6th within the hour sends no email and shows a clear message; once the hour has passed Resend code sends a new code again.',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
    { q: 3, items: [
      M(T, 'TS-AUTH-065', 'F', '1. Sign in to the Provider Portal as Staff\n2. Open the pending patient and resend the activation\n3. Open the patient mailbox\n4. Try the earlier code, then activate with the new code'),
      M(T, 'TS-AUTH-065', 'H', 'The patient receives the same activation email with a new code; the earlier code is refused and the new code completes activation.'),
      M(P, 'TS-SET-019', 'H', '1. The activation email is sent to the patient address with a new code\n2. The patient can activate with the new code\n3. Codes sent earlier no longer work'),
    ] },
  ] },
  { key: 'ECURA-238', qs: [
    { q: 1, items: [
      C(['TS-FUL-019'], 'order photos → ID → home address → pharmacy → card already in place'),
      M(T, 'TS-FUL-003', 'H', 'Results are near the home-address ZIP 43215, which the patient entered at the home address step just before the pharmacy step; the patient can still type another ZIP.'),
      M(T, 'TS-FUL-067', 'D', 'A first-visit patient who denies location gets results around the home-address ZIP entered at the step before, and can always type a ZIP'),
      M(T, 'TS-FUL-067', 'E', 'First visit; home address entered at the address step; location denied'),
      M(T, 'TS-FUL-067', 'F', '1. Enter the home address after the ID step\n2. Reach the pharmacy step and deny the location permission\n3. Check the area of the results\n4. Type another ZIP, search and select a pharmacy'),
      M(T, 'TS-FUL-067', 'G', 'Home address 2148 Linden Ave, Columbus, OH 43215; typed ZIP 43017'),
      M(T, 'TS-FUL-067', 'H', 'The home address step comes before the pharmacy step (photos → ID → home address → pharmacy → card), so results are around 43215 with no empty list or error; the typed ZIP 43017 refreshes the results and the patient can select a pharmacy and continue.'),
    ] },
    { q: 2, items: [
      M(T, 'TS-FUL-068', 'D', 'A pharmacy in a different state from the patient\'s current state can be selected and is flagged to the Physician, not blocked'),
      M(T, 'TS-FUL-068', 'F', '1. Set the current state to Florida during eligibility\n2. On the pharmacy step search ZIP 31601\n3. Select a Georgia pharmacy and submit\n4. Open the case in the Provider Portal'),
      M(T, 'TS-FUL-068', 'G', 'Current state Florida; pharmacy search ZIP 31601 (Valdosta, GA)'),
      M(T, 'TS-FUL-068', 'H', 'Georgia pharmacies are listed with no state filter and the selection is not blocked; the Physician sees "Pharmacy outside patient\'s current state" on review (Dr. Perez, call 2026-10-29: no filtering).'),
      M(T, 'TS-FUL-008', 'H', 'Only pharmacy B is on the visit, the case and the prescription (cross-state flag in TS-FUL-068).'),
      M(P, 'TS-ERX-039', 'H', '1. The in-state pharmacy has no flag\n2. The out-of-state pharmacy shows "Pharmacy outside patient\'s current state"\n3. The flag does not block approval or sending (no state filter — Dr. Perez, call 2026-10-29)'),
    ] },
    { q: 3, items: [
      M(T, 'TS-FUL-001', 'H', 'List and map show ScriptSure-registered pharmacies within 10 miles of Columbus, nearest first; each shows name, address and distance.'),
      M(T, 'TS-FUL-066', 'D', 'Nearby results fall within 10 miles and are listed nearest first, also for a searched ZIP'),
      M(T, 'TS-FUL-066', 'F', '1. Load the nearby results\n2. Note the distance of the first and last result\n3. Check the ordering across the full list\n4. Search ZIP 43017 and check the same rules'),
      M(T, 'TS-FUL-066', 'G', 'Device location Columbus, OH 43215; searched ZIP 43017'),
      M(T, 'TS-FUL-066', 'H', 'Every result is within 10 miles and the list is sorted by distance, nearest first, for the device location and for the searched ZIP, consistently on repeat (Dr. Perez, call 2026-10-29).'),
      M(T, 'TS-FUL-079', 'G', 'A ZIP code with pharmacies at 9.9, 10.0 and 10.1 miles'),
      M(T, 'TS-FUL-079', 'H', 'The pharmacies at 9.9 and 10.0 miles are listed and the one at 10.1 miles is not, so the patient is never offered a pharmacy beyond the 10-mile radius.'),
    ] },
  ] },
  { key: 'ECURA-239', qs: [
    { q: 1, items: [
      M(T, 'TS-FUL-009', 'H', 'Account > Pharmacy shows Linden Drug as preferred.'),
      M(T, 'TS-FUL-011', 'H', 'The visit uses Riverside Pharmacy; Linden Drug stays the preferred pharmacy because the save option was not ticked.'),
      M(T, 'TS-FUL-069', 'D', 'A pharmacy chosen without ticking "Save as my preferred pharmacy" is saved as preferred only on a first visit with no preferred pharmacy yet'),
      M(T, 'TS-FUL-069', 'E', 'A first-visit patient with no preferred pharmacy and a returning patient with a preferred pharmacy'),
      M(T, 'TS-FUL-069', 'F', '1. As the first-visit patient select a pharmacy, leave the save option unticked and submit\n2. Open Account > Pharmacy\n3. As the returning patient select a different pharmacy, leave the option unticked and submit\n4. Open Account > Pharmacy'),
      M(T, 'TS-FUL-069', 'G', 'First visit: Grace Whitfield, grace.whitfield@example.com, Linden Drug; returning: Hannah Albright, preferred Riverside Pharmacy, visit pharmacy Linden Drug'),
      M(T, 'TS-FUL-069', 'H', 'Grace Whitfield\'s preferred pharmacy is Linden Drug (first visit, none saved before); Hannah Albright\'s preferred pharmacy stays Riverside Pharmacy because the option was not ticked.'),
    ] },
    { q: 2, items: [
      A(T, 'TS-FUL-010', 'TS-FUL', {
        B: 'Preferred pharmacy', C: 'Integration',
        D: 'A preferred pharmacy that is no longer active in ScriptSure is not preselected; the patient must choose another and the old one is cleared',
        E: 'Preferred pharmacy saved; that pharmacy deactivated in the ScriptSure test directory',
        F: '1. Start a new visit and reach the pharmacy step\n2. Read the message\n3. Try to continue without choosing\n4. Choose another pharmacy and continue\n5. Open Account > Pharmacy',
        G: 'Hannah Albright, preferred Linden Drug (deactivated); new choice Riverside Pharmacy',
        H: '"Your preferred pharmacy is no longer available. Please choose another." shows; Continue needs a new choice; Linden Drug is no longer shown as the preferred pharmacy in Account > Pharmacy.',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-242', qs: [
    { q: 2, items: [
      M(T, 'TS-FUL-070', 'D', 'A pharmacy change on a waiting visit is requested by message; the Physician gets no separate notification and sees it in the visit\'s messages on review'),
      M(T, 'TS-FUL-070', 'F', '1. Open the waiting visit and look for a pharmacy change control\n2. Send a message asking to change to pharmacy B\n3. As Physician, check notifications and alerts\n4. Open the case and its messages, change the pharmacy and approve'),
      M(T, 'TS-FUL-070', 'H', 'No self-service change is offered; no notification or alert goes to the Physician for the request; the request shows in the visit\'s messages when she reviews the visit; after she changes it, the visit and case both show pharmacy B and the prescription goes there (Dr. Perez, call 2026-10-29).'),
    ] },
  ] },
  { key: 'ECURA-245', qs: [
    { q: 2, items: [
      M(T, 'TS-FUL-072', 'D', 'A returning patient with an address on record confirms the prefilled address with one tap'),
      M(T, 'TS-FUL-072', 'F', '1. Sign in as a returning patient with an address on record\n2. Start a new visit and reach the address step\n3. Check the prefilled address and the Edit option\n4. Continue with one tap'),
      M(T, 'TS-FUL-072', 'G', 'Hannah Albright, address on record 2148 Linden Ave, Columbus, OH 43215'),
      M(T, 'TS-FUL-072', 'H', 'The address step shows the address on file prefilled with Edit; one tap continues to the pharmacy step without retyping, and the address on record is unchanged.'),
    ] },
  ] },
  { key: 'ECURA-260', qs: [
    { q: 2, items: [
      A(T, 'TS-MED-051', 'TS-MED', {
        B: 'Additional Therapy', C: 'Integration',
        D: 'When the Physician approves the main medication and declines the add-on, the approval notice lists the final medication and shows the add-on as "Not prescribed"',
        E: 'UTI visit with Macrobid capsule and Pyridium selected',
        F: '1. As Physician, approve Macrobid capsule and do not prescribe Pyridium\n2. As the patient, open the approval notice on the visit\n3. Check Messages for any separate notice about the add-on',
        G: `${PRIYA}; Physician role (project-context Test Credentials)`,
        H: 'The approval notice lists Macrobid capsule as prescribed and Pyridium as "Not prescribed"; no separate message about the add-on is sent; only the Macrobid prescription goes to the pharmacy (Dr. Perez, Questions Sheet R30).',
        I: 'P2', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-263', qs: [
    { q: 2, items: [
      M(T, 'TS-MED-054', 'D', 'With no safe option, the patient cannot continue to payment and is not charged; the visit is saved and flagged "No safe option" on the Physician dashboard'),
      M(T, 'TS-MED-054', 'F', '1. Trigger the no-safe-option message\n2. Try to reach the ID, pharmacy or payment steps by navigation or URL\n3. As Physician, open the dashboard and find the visit\n4. Check the payment processor'),
      M(T, 'TS-MED-054', 'H', 'No ID, pharmacy or card step can be reached, no card is taken and no charge is made; the visit is saved and shows on the Physician dashboard flagged "No safe option" (Dr. Perez email 6-Nov; CIF v7 "Reject (no safe option)").'),
      M(P, 'TS-CDS-044', 'D', 'Verify that when every option for the condition is unsafe the visit stops before payment and is flagged "No safe option" for the physician'),
      M(P, 'TS-CDS-044', 'F', '1. Submit the intake as the patient\n2. Check the patient outcome\n3. Open the physician dashboard and find the visit'),
      M(P, 'TS-CDS-044', 'H', '1. The patient sees the no-safe-option message and cannot continue to payment\n2. The visit is saved and flagged "No safe option" on the physician dashboard\n3. No charge is made'),
    ] },
  ] },
  { key: 'ECURA-268', qs: [
    { q: 2, items: [
      M(T, 'TS-FUL-039', 'D', 'There is no "agree to all" control: each required statement has its own checkbox and Submit is enabled only when all are ticked'),
      M(T, 'TS-FUL-039', 'F', '1. Look for an agree-to-all control on the consent step\n2. Tick the statements one by one, checking Submit after each\n3. Submit and check the stored consents'),
      M(T, 'TS-FUL-039', 'H', 'No agree-to-all control is offered; each statement is ticked on its own; Submit is enabled only after the last one is ticked; each acceptance is stored separately (CIF v7 "Required to select all").'),
      M(T, 'TS-FUL-039', 'J', 'Automatable'),
    ] },
    { q: 3, items: [
      M(T, 'TS-FUL-041', 'D', 'The optional SMS consent is collected in notification preferences at account activation (editable later in the profile), unticked by default, and not on the visit consent step'),
      M(T, 'TS-FUL-041', 'E', 'Account pending activation; code and password steps done'),
      M(T, 'TS-FUL-041', 'F', '1. At activation, open notification preferences and check the SMS consent\n2. Leave it unticked and continue\n3. Later, on the visit consent step, look for an SMS consent\n4. In Account › Profile turn SMS consent on and save'),
      M(T, 'TS-FUL-041', 'H', 'The SMS consent is unticked by default and continuing is not blocked; the visit consent step has no SMS consent; the profile setting can be turned on later and is saved (Dev Spec: sms_consent on the patient).'),
      M(T, 'TS-WEB-054', 'E', 'Account Pending activation; condition UTI chosen on website; SMS consent turned on in notification preferences'),
      M(T, 'TS-WEB-054', 'H', 'The second-factor step follows the password step and offers email, and SMS because SMS consent is on; after the code is entered the account is Active, the patient is signed in and the UTI questionnaire opens without selecting the condition again.'),
      A(T, 'TS-WEB-054', 'TS-AUTH', {
        B: 'Activation', C: 'Functional',
        D: 'SMS sign-in codes are offered only when SMS consent is on; without it only email codes are offered',
        E: 'Account pending activation; password set',
        F: '1. Leave SMS consent off in notification preferences\n2. On the second-factor step check the code options\n3. Turn SMS consent on\n4. Check the code options again and choose SMS',
        G: MAYA,
        H: 'With SMS consent off only email codes are offered; with it on SMS is offered and the code arrives at (614) 555-0142; the account becomes Active after the code is entered (Dev Spec: sms_consent on the patient).',
        I: 'P1', J: 'Partially Automatable' }),
    ] },
  ] },
  { key: 'ECURA-269', qs: [
    { q: 1, items: [
      M(T, 'TS-FUL-047', 'D', 'There is no separate review screen: the payment step shows a short summary (condition, medication, pharmacy, total) and its "Submit visit" button is the final submission'),
      M(T, 'TS-FUL-047', 'F', '1. Complete every step up to the payment step\n2. Check the summary items\n3. Enter the card and look for a separate review screen\n4. Select Submit visit'),
      M(T, 'TS-FUL-047', 'H', 'The payment step shows Condition UTI, Macrobid capsule, the selected pharmacy and the $39.99 total (charged only if the Physician approves), with Edit links for the pharmacy and card; no review screen follows; Submit visit sends the visit to the Physician (Dr. Perez email 28-Oct).'),
      M(T, 'TS-FUL-048', 'D', 'The payment-step summary shows "Let my physician choose" as the treatment preference when that was chosen'),
      M(T, 'TS-FUL-048', 'F', '1. Reach the payment step\n2. Check the treatment preference in the summary'),
      M(T, 'TS-FUL-049', 'D', 'The full card number is never shown on the payment step or in its page source or responses'),
      M(T, 'TS-FUL-049', 'F', '1. Enter the card on the payment step\n2. Inspect the summary, the page and the network responses for card data'),
      M(T, 'TS-FUL-050', 'D', 'Choosing a work or school note add-on adds its charge to the total in the payment-step summary'),
      M(T, 'TS-FUL-050', 'F', '1. Choose the work or school note add-on in the intake\n2. Reach the payment step\n3. Check the total in the summary'),
      M(T, 'TS-FUL-051', 'D', 'The refill visit shows the confirmed refill price in the payment-step summary'),
      M(T, 'TS-FUL-051', 'F', '1. Complete a refill intake\n2. Reach the payment step\n3. Check the total in the summary'),
      M(T, 'TS-FUL-051', 'H', 'The payment-step summary shows a $39.99 total, the same fee as a New Visit (Dr. Perez email 28-Oct; Questions Sheet R5).'),
      M(T, 'TS-FUL-052', 'D', 'Health answers cannot be edited from the payment-step summary once the questionnaire was submitted'),
      M(T, 'TS-FUL-052', 'E', 'Questionnaire submitted; on the payment step'),
      M(T, 'TS-FUL-052', 'F', '1. Look for edit controls on the health answers in the summary (Edit links exist only for pharmacy and card)\n2. Try to reach a questionnaire step by URL'),
      M(T, 'TS-FUL-059', 'D', 'A session that expires on the payment step does not submit the visit or create a partial case; after signing in again the visit can be finished once'),
      M(T, 'TS-FUL-059', 'E', 'On the payment step with the summary shown'),
      M(T, 'TS-FUL-059', 'F', '1. Let the session expire\n2. Select Submit visit\n3. Sign in again\n4. Return to the visit and select Submit visit'),
      M(T, 'TS-FUL-064', 'F', '1. Sign in as patient A\n2. Open the payment step with patient B\'s visit ID\n3. Replay Submit visit with patient B\'s visit ID'),
    ] },
    { q: 2, items: [
      M(T, 'TS-FUL-053', 'D', 'Edit links on the payment-step summary open the pharmacy or card step and return to Submit visit'),
      M(T, 'TS-FUL-053', 'E', 'On the payment step with the summary shown'),
      M(T, 'TS-FUL-053', 'F', '1. Select Edit on the pharmacy, choose another pharmacy and continue\n2. Select Edit on the card, enter another test card and continue\n3. Check the summary and select Submit visit'),
      M(T, 'TS-FUL-053', 'G', `${PRIYA}; pharmacy Linden Drug → Riverside Pharmacy; test card ending 4242 → 5556`),
      M(T, 'TS-FUL-053', 'H', 'Each Edit link opens its step and returns to the payment step; the summary shows Riverside Pharmacy and the card ending 5556; Submit visit submits with these values.'),
      M(T, 'TS-FUL-053', 'J', 'Automatable'),
    ] },
    { q: 3, items: [
      M(T, 'TS-FUL-054', 'F', '1. For each case, reach the payment step with one step incomplete\n2. Select Submit visit\n3. Check the message'),
      M(T, 'TS-FUL-054', 'H', 'Submit is blocked and the message names the unfinished step, using the step names as written in the story (ID, pharmacy, card, consents); this system text needs no client sign-off.'),
    ] },
  ] },
  { key: 'ECURA-44', qs: [
    { q: 'extra', qtext: 'Only Live conditions appear on the website; Coming soon and Archived are never displayed (also ECURA-159 Q2)', atext: 'Only Live conditions are shown on the website; Coming soon and Archived conditions are not displayed anywhere. Opening their URL directly shows "This condition is not available." with a link to Browse all conditions. No notify-me page.', items: [
      M(P, 'TS-CAT-028', 'D', 'Verify that a Coming soon condition is not displayed anywhere on the website and cannot be started, including by direct link or request'),
      M(P, 'TS-CAT-028', 'F', '1. As a visitor, look for the condition on the home page, in search, on its category page and in Browse all conditions\n2. Open its page link directly\n3. Try to start a visit by direct link or request'),
      M(P, 'TS-CAT-028', 'H', `1. The condition is in no tile, listing, search result or category page; there is no Coming soon label and no notify-me page\n2. Its direct link shows ${NOT_AVAILABLE}\n3. No visit can be started by any route`),
      M(P, 'TS-CAT-029', 'H', `1. It does not appear in listings or search\n2. Its old page link shows ${NOT_AVAILABLE}; no condition details are shown`),
    ] },
  ] },
];

// ---------------------------------------------------------------- build
const answers = require('../../user-stories-agent/2026-12-01-questions-triage/answers-by-key.json');
const questions = Object.fromEntries(require('../../user-stories-agent/2026-12-01-questions-triage/questions.json'));
const out = { modify: [], add: [] };
const counter = JSON.parse(JSON.stringify(maxN));
const seen = new Set();
for (const s of stories) for (const q of s.qs) for (const it of q.items) {
  if (it.t === 'modify') {
    const { tab, row } = find(it.book, it.id);
    const k = it.book + it.id + it.column;
    if (seen.has(k)) throw new Error('duplicate modify ' + k);
    if ('KLM'.includes(it.column)) throw new Error('K/L/M not allowed ' + k);
    seen.add(k);
    it.tab = tab; it.old = row[COL.indexOf(it.column)] || '';
    if (it.old === it.new) throw new Error('no-op modify ' + k);
    out.modify.push({ sheet: snap[it.book].id, tab, id: it.id, column: it.column, old: it.old, new: it.new });
  } else if (it.t === 'add') {
    const { tab, row } = find(it.book, it.afterId);
    const n = ++counter[it.book][it.prefix];
    const id = `${it.prefix}-${String(n).padStart(3, '0')}`;
    for (const c of 'BCDEFGHIJ') if (!it.v[c]) throw new Error(`${id} missing ${c}`);
    it.tab = tab;
    it.values = { A: id, ...it.v, N: row[13] || '' };
    out.add.push({ sheet: snap[it.book].id, tab, afterId: it.afterId, values: it.values });
  }
}
fs.writeFileSync(path.join(__dirname, 'scenario-changes.json'), JSON.stringify(out, null, 1));

// ---------------------------------------------------------------- preview
const L = [];
const parse = (t) => Object.fromEntries((t || '').split('\n').map((l) => { const m = l.match(/^(\d+)\.\s*(.*)$/); return m ? [m[1], m[2]] : null; }).filter(Boolean));
L.push('# Scenario changes from agreed answers — preview 3 (2026-12-02)', '');
L.push('Scope: the 19 keys in `outputs/user-stories-agent/2026-12-01-questions-triage/scenario-pending-unique.txt` plus ECURA-44. Answers already reflected by the previous batch (`scenario-changes.full.json`) and answers starting "Open:" are left out. Old text is the live text from `live-snapshot.json` (fresh snapshot). Applier: `apply-live.js` (dry run only; nothing written).', '');
L.push('Not changed: ECURA-143 Q1 and ECURA-153 Q3 (Open); ECURA-268 Q1 (legal consent forms dropped). All other questions of these keys were covered by the previous batch.', '');
for (const s of stories) {
  L.push(`## ${s.key}`, '');
  const ans = parse(answers[s.key]), qtext = parse(questions[s.key]);
  for (const q of s.qs) {
    L.push(`### ${q.q === 'extra' ? 'Extra' : 'Q' + q.q}. ${q.qtext || qtext[q.q] || ''}`, '', `**Answer:** ${q.atext || ans[q.q] || ''}`, '');
    for (const it of q.items) {
      if (it.t === 'covered') L.push(`- covered already: ${it.ids.join(', ')} — ${it.note}`);
      else if (it.t === 'modify') L.push(`- **modify** ${it.id} (${it.book} / ${it.tab}) column ${it.column}`, '  - old:', '```', it.old, '```', '  - new:', '```', it.new, '```');
      else {
        L.push(`- **add** ${it.values.A} (${it.book} / ${it.tab}) after ${it.afterId}`);
        for (const c of 'ABCDEFGHIJN') L.push(`  - ${c}: ${String(it.values[c] || '').replace(/\n/g, ' ⏎ ')}`);
      }
    }
    L.push('');
  }
}
const cells = out.modify.length, scen = new Set(out.modify.map((m) => m.sheet + m.id)).size;
const pv = snap.provider.id;
L.splice(2, 0, `**Totals:** ${cells} cell modifies across ${scen} scenarios, ${out.add.length} adds. Provider book: ${out.modify.filter((m) => m.sheet === pv).length} modifies / ${out.add.filter((m) => m.sheet === pv).length} adds; patient book: ${out.modify.filter((m) => m.sheet !== pv).length} modifies / ${out.add.filter((m) => m.sheet !== pv).length} adds.`, '');
fs.writeFileSync(path.join(__dirname, 'scenario-preview-3.md'), L.join('\n'));
console.log(`modifies ${cells} (${scen} scenarios), adds ${out.add.length}`);
console.log(out.add.map((a) => `${a.values.A} after ${a.afterId} [${a.tab}] N=${a.values.N}`).join('\n'));
