# Scenario changes from agreed answers — preview 3 (2026-12-02)

**Totals:** 130 cell modifies across 49 scenarios, 8 adds. Provider book: 9 modifies / 0 adds; patient book: 121 modifies / 8 adds.

Scope: the 19 keys in `outputs/user-stories-agent/2026-12-01-questions-triage/scenario-pending-unique.txt` plus ECURA-44. Answers already reflected by the previous batch (`scenario-changes.full.json`) and answers starting "Open:" are left out. Old text is the live text from `live-snapshot.json` (fresh snapshot). Applier: `apply-live.js` (dry run only; nothing written).

Not changed: ECURA-143 Q1 and ECURA-153 Q3 (Open); ECURA-268 Q1 (legal consent forms dropped). All other questions of these keys were covered by the previous batch.

## ECURA-143

### Q2. Which contact details are shown on the Contact page (phone, email, address, hours, contact form)?

**Answer:** Support phone, support email, business address and review hours (7am–1am ET), read from the practice profile (ECURA-104). No contact form (avoids health details in a free-text public form; patients use portal messaging). Values from Dr. Perez.

- **modify** TS-WEB-023 (patient / 01 Website Flow) column F
  - old:
```
1. Open Contact from the footer
2. Check the contact details shown
```
  - new:
```
1. Open Contact from the footer
2. Check the contact details shown
3. Compare them with the practice profile
4. Look for a contact form or free-text field
```
- **modify** TS-WEB-023 (patient / 01 Website Flow) column G
  - old:
```
Expected details per OQ-s1-18
```
  - new:
```
Practice profile test values: support phone (614) 555-0100, support email support@ecura-test.example, business address 250 Civic Center Dr, Columbus, OH 43215, review hours 7am–1am ET
```
- **modify** TS-WEB-023 (patient / 01 Website Flow) column H
  - old:
```
Practice contact details shown as confirmed.
```
  - new:
```
Support phone, support email, business address and review hours (7am–1am ET) are shown and match the practice profile; no contact form or free-text field is offered (practice profile, ECURA-104).
```

## ECURA-149

### Q1. What are the visit-type label values shown to the patient (OQ-s5-08)?

**Answer:** "New Visit" (acute), "Bridge Refill" (refill) and "Work or School Note" (standalone note). (Bridge Refills naming: Dr. Perez, Questions Sheet R42)

- **modify** TS-PORTAL-038 (patient / 09 Visit Management) column E
  - old:
```
Patient has acute and refill visits
```
  - new:
```
Patient has New Visit, Bridge Refill and Work or School Note visits
```
- **modify** TS-PORTAL-038 (patient / 09 Visit Management) column G
  - old:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; UTI acute (Approved), HTN refill (Approved), acne acute (Not approved)
```
  - new:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; UTI New Visit (Approved), HTN Bridge Refill (Approved), Work or School Note (Approved), acne New Visit (Not approved)
```
- **modify** TS-PORTAL-038 (patient / 09 Visit Management) column H
  - old:
```
Each row shows condition, date, visit type (Acute or Refill) and outcome (type values pending OQ-s5-08)
```
  - new:
```
Each row shows condition, date, visit type and outcome; the visit type reads exactly "New Visit", "Bridge Refill" or "Work or School Note" (Dr. Perez, Questions Sheet R42).
```

### Q2. Is the New Visit / Work or School Note choice shown to signed-in patients in the portal as well as on the website?

**Answer:** Yes. Signed-in patients get the same New Visit / Work or School Note choice when they start a visit in the portal.

- **add** TS-WEB-069 (patient / 01 Website Flow) after TS-WEB-062
  - A: TS-WEB-069
  - B: Visit Type Choice
  - C: Functional
  - D: A signed-in patient starting a visit in the portal gets the same New Visit / Work or School Note choice as on the website
  - E: Activated patient signed in to the Patient Portal
  - F: 1. From portal home select Start new visit ⏎ 2. Check the options shown ⏎ 3. Open New Visit and find Bridge Refills under "Separate services" ⏎ 4. Go back and open Work or School Note
  - G: Hannah Albright (returning patient, Patient role per project-context Test Credentials), stored DOB 1988-03-17, stored sex female, home address 2148 Linden Ave, Columbus, OH 43215
  - H: The portal shows the same two options with the same labels as the website, New Visit and Work or School Note; New Visit lists the condition categories with Bridge Refills under "Separate services"; Work or School Note opens the standalone note visit.
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-150

### Q2. What is the source of nearby urgent care locations (API/provider)? What is shown when location access is denied (O10)?

**Answer:** A maps/places API (e.g. Google Places, urgent-care type) around the device location; show the 2–3 nearest within 25 miles with name, address, distance and directions link. Location denied: ask for a ZIP and search around it; no ZIP: show the recommendation without a list and "Search for an urgent care near you." (current location: Dr. Perez, call 2026-10-29)

- **modify** TS-REF-028 (patient / 09 Visit Management) column D
  - old:
```
Referral page lists primary care plus at least two urgent cares near the device location
```
  - new:
```
Referral page lists the 2–3 nearest urgent cares within 25 miles of the device location, each with name, address, distance and a directions link
```
- **modify** TS-REF-028 (patient / 09 Visit Management) column F
  - old:
```
1. Allow location
2. Open the referral page
3. Count and check the listed facilities
```
  - new:
```
1. Allow location
2. Open the referral page
3. Count the listed urgent cares
4. Check each entry's name, address, distance and directions link
```
- **modify** TS-REF-028 (patient / 09 Visit Management) column G
  - old:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; device location Columbus, OH (39.9612, -82.9988)
```
  - new:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; device location Columbus, OH (39.9612, -82.9988); urgent cares in the places test data at 2, 6, 11 and 31 miles
```
- **modify** TS-REF-028 (patient / 09 Visit Management) column H
  - old:
```
Primary care plus at least two urgent cares are listed and they are near Columbus (data source pending OQ-s5-16)
```
  - new:
```
The 2–3 nearest urgent cares within 25 miles are listed and the one at 31 miles never is; each shows name, address, distance and a working directions link (maps/places API around the device location; Dr. Perez, call 2026-10-29).
```
- **modify** TS-REF-029 (patient / 09 Visit Management) column D
  - old:
```
Referral page when the patient denies location access
```
  - new:
```
Referral page when the patient denies location access: search by ZIP, and no list when no ZIP is given
```
- **modify** TS-REF-029 (patient / 09 Visit Management) column F
  - old:
```
1. Deny location
2. Open the referral page
```
  - new:
```
1. Deny location
2. Open the referral page
3. Enter ZIP 43215 and search
4. Open the page again with location denied and leave the ZIP empty
```
- **modify** TS-REF-029 (patient / 09 Visit Management) column G
  - old:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187
```
  - new:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; location denied; ZIP 43215
```
- **modify** TS-REF-029 (patient / 09 Visit Management) column H
  - old:
```
Page still loads with $0 and the next step; the facility listing follows the confirmed fallback (OQ-s5-16)
```
  - new:
```
The page loads with $0 and the next step in both cases; after denial it asks for a ZIP and lists the 2–3 nearest urgent cares within 25 miles of 43215; with no ZIP the recommendation shows without a list and reads "Search for an urgent care near you."
```

## ECURA-153

### Q2. The design says "no account needed", but an account is created at eligibility. What is the correct copy?

**Answer:** "No account needed to check if you're eligible." The account is created after the eligibility questions pass (ECURA-226).

- **add** TS-WEB-070 (patient / 01 Website Flow) after TS-WEB-058
  - A: TS-WEB-070
  - B: Home Page
  - C: UI
  - D: Website copy says "No account needed to check if you're eligible." and the account is created only after the eligibility questions pass
  - E: Signed out, fresh browser
  - F: 1. Read the home page and How it works copy about accounts ⏎ 2. Start a visit and answer the eligibility questions ⏎ 3. Check whether any account step appears before the result ⏎ 4. Pass eligibility and check the inbox
  - G: Grace Whitfield, DOB 1989-05-22, female, currently in Ohio, grace.whitfield@example.com, (614) 555-0133; condition UTI
  - H: The copy reads exactly "No account needed to check if you're eligible." and no unqualified "no account needed" text appears; no account step comes before the eligibility result; the account is created and the activation email sent only after eligibility passes (ECURA-226).
  - I: P3
  - J: Automatable
  - N: M1

## ECURA-158

### Q1. Are licence numbers, NPI, licence expiry dates and launch-state badges shown on the credentials page?

**Answer:** Show name, board certification, NPI and "Licensed in" state badges. Do not show licence numbers or expiry dates.

- **modify** TS-WEB-029 (patient / 01 Website Flow) column D
  - old:
```
Physician Credentials page (from the footer) shows the physician's name, title, specialty and bio
```
  - new:
```
Physician Credentials page shows the physician's name, board certification, NPI and "Licensed in" state badges, and no licence numbers or expiry dates
```
- **modify** TS-WEB-029 (patient / 01 Website Flow) column F
  - old:
```
1. Open Physician Credentials from the footer
2. Check name, title, specialty and bio
```
  - new:
```
1. Open Physician Credentials from the footer
2. Check name, board certification, NPI and the "Licensed in" badges
3. Look for licence numbers and expiry dates on the page and in its page source
```
- **modify** TS-WEB-029 (patient / 01 Website Flow) column G
  - old:
```
Physician profile as configured
```
  - new:
```
Physician profile as configured: test NPI 1234567893; licences in Ohio, Texas and Florida, each with a licence number and expiry date on file
```
- **modify** TS-WEB-029 (patient / 01 Website Flow) column H
  - old:
```
All four items are shown.
```
  - new:
```
Name, board certification, NPI and one "Licensed in" badge per licensed state are shown; no licence number or expiry date appears on the page or in its page source.
```

### Q2. Are expired licences hidden from the public page automatically?

**Answer:** Yes. A state whose licence has expired is removed from the public page automatically (same rule as ECURA-119 Q1).

- **add** TS-WEB-071 (patient / 01 Website Flow) after TS-WEB-030
  - A: TS-WEB-071
  - B: Physician Credentials
  - C: Integration
  - D: A state whose licence has expired is removed from the public credentials page automatically
  - E: Administrator access to licence states; test licences with known expiry dates
  - F: 1. Set the Texas licence expiry to yesterday and the Florida licence expiry to tomorrow ⏎ 2. Open Physician Credentials as a visitor ⏎ 3. Check the "Licensed in" badges and Find your state ⏎ 4. Renew the Texas licence date and reload
  - G: Texas licence expired 2026-12-01; Florida licence expires 2026-12-03; Ohio valid; test date 2026-12-02
  - H: Texas is not shown as a badge or in Find your state, with no manual change; Ohio and Florida are still shown; Texas is shown again once its licence date is renewed (same rule as ECURA-119 Q1).
  - I: P2
  - J: Partially Automatable
  - N: M1

## ECURA-159

### Q2. What does a visitor see when opening the URL of a Coming soon or Archived condition directly?

**Answer:** Only Live conditions are shown on the website; Coming soon and Archived conditions are not displayed anywhere. Opening their URL directly shows "This condition is not available." with a link to Browse all conditions.

- **modify** TS-WEB-040 (patient / 01 Website Flow) column D
  - old:
```
A direct link to a non-live or non-existent condition does not show a startable condition page
```
  - new:
```
A direct link to a Coming soon, Archived or non-existent condition shows no condition page and no Start visit
```
- **modify** TS-WEB-040 (patient / 01 Website Flow) column F
  - old:
```
1. Open a direct link to a removed condition
2. Open a link to a made-up condition
3. Check the page shown
```
  - new:
```
1. Open the direct link of a Coming soon condition
2. Open the direct link of an Archived condition
3. Open a link to a made-up condition
4. On the message, select Browse all conditions
```
- **modify** TS-WEB-040 (patient / 01 Website Flow) column G
  - old:
```
Removed: "Motion Sickness" (after w-cat-remove); made-up: "dragon-pox"
```
  - new:
```
Coming soon: "Motion Sickness" (test config); Archived: "Cold Sores" (test config); made-up: "dragon-pox"
```
- **modify** TS-WEB-040 (patient / 01 Website Flow) column H
  - old:
```
No Start visit is possible; a not-found or equivalent page is shown (text — OQ-s1-32).
```
  - new:
```
For the Coming soon and Archived conditions the page shows "This condition is not available." with a link to Browse all conditions, which opens the full list; no condition details, price or Start visit are shown. The made-up link shows a not-found page with no Start visit.
```
- **modify** TS-WEB-011 (patient / 01 Website Flow) column H
  - old:
```
The removed condition is not offered anywhere on the website; restoring it shows it again without a release. (Direct-link behaviour: OQ-s1-32.)
```
  - new:
```
The removed condition is not offered anywhere on the website; its direct link shows "This condition is not available." with a link to Browse all conditions; restoring it shows it again without a release.
```
- **modify** TS-WEB-021 (patient / 01 Website Flow) column F
  - old:
```
1. Open home, Browse all conditions, a category page, a condition page, Physician Credentials and the Coming soon page
2. On each page, find the footer
3. Select Privacy, Terms, HIPAA Notice, Physician Credentials and Contact
4. Check each opens its own page with content
```
  - new:
```
1. Open home, Browse all conditions, a category page, a condition page and Physician Credentials
2. On each page, find the footer
3. Select Privacy, Terms, HIPAA Notice, Physician Credentials and Contact
4. Check each opens its own page with content
```
- **modify** TS-WEB-021 (patient / 01 Website Flow) column G
  - old:
```
Pages: home, Browse all conditions, "Women's Health", "UTI", Physician Credentials, Coming soon. Design 2026-11-06: no footer on Browse all conditions or condition pages, and Privacy / Terms / HIPAA Notice / Contact jump to in-page anchors (OQ-PA-04, OQ-PA-05)
```
  - new:
```
Pages: home, Browse all conditions, "Women's Health", "UTI", Physician Credentials (no Coming soon page exists). Design 2026-11-06: no footer on Browse all conditions or condition pages, and Privacy / Terms / HIPAA Notice / Contact jump to in-page anchors (OQ-PA-04, OQ-PA-05)
```

## ECURA-161

### Q2. Does a category index page exist?

**Answer:** Yes. Each category has its own page listing its subcategories and their Live conditions (target of the category tile); subcategories with no Live condition are not shown. "Browse all conditions" stays as the flat list. (Requirements Summary navigation)

- covered already: TS-WEB-007, TS-WEB-041 — category tile opens its own category page with sub-categories and conditions
- **modify** TS-WEB-043 (patient / 01 Website Flow) column D
  - old:
```
A category or sub-category with no live conditions is displayed by a defined rule
```
  - new:
```
A sub-category with no Live condition is not shown on its category page
```
- **modify** TS-WEB-043 (patient / 01 Website Flow) column F
  - old:
```
1. Take all conditions of a sub-category off the live catalogue
2. Open the category page
3. Restore
```
  - new:
```
1. Take all conditions of a sub-category off the live catalogue
2. Open the category page
3. Set one of its conditions Live again
4. Open the category page again
```
- **modify** TS-WEB-043 (patient / 01 Website Flow) column H
  - old:
```
Behaviour per OQ-s1-38; no broken links or empty Start visit.
```
  - new:
```
With no Live condition the sub-category is not shown and leaves no empty heading, broken link or empty Start visit; once one condition is Live again the sub-category is shown with it; Browse all conditions stays a flat list (Requirements Summary navigation).
```

## ECURA-168

### Q1. What is the exact placement and wording of the after-hours warning (OQ-PA-09, OQ-s3-13)?

**Answer:** A notice at the start of the questionnaire, before the first question, shown only outside 7am–1am ET; the patient can continue: "You are starting this visit outside our review hours (7am–1am ET). You can complete it now; a physician will review it when we open at 7am ET." Same text as ECURA-315. (Dr. Perez email 1-Nov; demo text approved, call 2026-11-02)

- **modify** TS-ELIG-049 (patient / 01 Website Flow) column D
  - old:
```
A visit started outside review hours warns the visitor and states the review time; boundary minutes around opening and closing are classified correctly
```
  - new:
```
A visit started outside review hours shows no after-hours warning on the eligibility step or the eligible screen; the notice appears at the start of the questionnaire
```
- **modify** TS-ELIG-049 (patient / 01 Website Flow) column E
  - old:
```
Review hours configured (TBD); ability to run at or simulate times
```
  - new:
```
Review hours 7am–1am ET; ability to run at or simulate times
```
- **modify** TS-ELIG-049 (patient / 01 Website Flow) column F
  - old:
```
1. Start a visit outside review hours
2. Read the warning on the eligibility step
3. Pass eligibility and read the warning on the eligible screen
4. Repeat at the last minute before closing and the first minute after, and around opening
```
  - new:
```
1. Start a visit at 3:00 am ET
2. Check the eligibility step and the eligible screen for an after-hours warning
3. Activate and open the questionnaire
4. Read the notice before the first question and continue
```
- **modify** TS-ELIG-049 (patient / 01 Website Flow) column G
  - old:
```
Design 2026-11-06 states review hours 7am–1am ET, 7 days a week (to confirm — OQ-PA-09): 6:59 am ET, 7:00 am ET, 12:59 am ET, 1:00 am ET
```
  - new:
```
Maya Thornton, DOB 1991-04-12, female, currently in Ohio, mobile (614) 555-0142, maya.thornton@example.com; start time 03:00 ET
```
- **modify** TS-ELIG-049 (patient / 01 Website Flow) column H
  - old:
```
Outside hours → warning plus review time; inside hours → no warning.
```
  - new:
```
No after-hours warning on the eligibility step or the eligible screen; the questionnaire opens with "You are starting this visit outside our review hours (7am–1am ET). You can complete it now; a physician will review it when we open at 7am ET." before the first question, and the patient can continue (Dr. Perez email 1-Nov; boundary minutes in TS-INTAKE-032).
```
- **modify** TS-INTAKE-031 (patient / 04 Condition & Assessment) column H
  - old:
```
Notice reads "You are starting this visit outside our review hours (7am-1am ET). You can complete it now; a physician will review it when we open at 7am ET." (Dr. Perez, call 2026-11-02).
```
  - new:
```
The notice is shown at the start of the questionnaire, before the first question, and reads "You are starting this visit outside our review hours (7am–1am ET). You can complete it now; a physician will review it when we open at 7am ET."; the patient can continue (Dr. Perez email 1-Nov; call 2026-11-02).
```

## ECURA-211

### Q2. Do saved changes apply only to the next visit or also to an open visit (design says "Changes apply to your next visit.")?

**Answer:** Next visit only: a visit already submitted keeps the details captured when it started (matches the design "Changes apply to your next visit."). Pharmacy changes on a waiting visit follow ECURA-242 (request by message).

- **modify** TS-AUTH-024 (patient / 02 Account & Identity) column H
  - old:
```
New values are saved and shown after reload (whether they apply to an open visit — OQ-s2-08).
```
  - new:
```
New values are saved and shown after reload; the screen states "Changes apply to your next visit."
```
- **add** TS-AUTH-082 (patient / 02 Account & Identity) after TS-AUTH-024
  - A: TS-AUTH-082
  - B: Profile
  - C: Functional
  - D: Profile changes apply to the next visit only; a visit already submitted keeps the details captured when it started
  - E: Signed in; one submitted visit waiting for review
  - F: 1. Note the address and mobile on the submitted visit ⏎ 2. In Account › Profile change the home address and mobile, save ⏎ 3. Reopen the submitted visit and, as Physician, open its case ⏎ 4. Start a new visit and check the details it uses
  - G: Maya Thornton, DOB 1991-04-12, maya.thornton@example.com; old "2148 Linden Ave, Columbus, OH 43215", (614) 555-0142 → new "77 Riverbend Rd, Dublin, OH 43017", (614) 555-0199; UTI visit submitted
  - H: The submitted visit and its case still show 2148 Linden Ave and (614) 555-0142; the new visit uses 77 Riverbend Rd and (614) 555-0199; a pharmacy change on the waiting visit is only by message (ECURA-242).
  - I: P2
  - J: Partially Automatable
  - N: M1

## ECURA-226

### Q2. Is the duplicate-email message approved?

**Answer:** "An account with this email already exists. Sign in or reset your password." (with Sign in and Reset password links)

- **modify** TS-AUTH-047 (patient / 02 Account & Identity) column F
  - old:
```
1. Start a new visit from the website as a visitor
2. Enter the existing email and pass all checks
3. Submit
```
  - new:
```
1. Start a new visit from the website as a visitor
2. Enter the existing email and pass all checks
3. Submit
4. Select Sign in, then go back and select Reset password
```
- **modify** TS-AUTH-047 (patient / 02 Account & Identity) column H
  - old:
```
"An account with this email already exists. Sign in instead." shows; no second account or visit is created (email case/whitespace handling — OQ-s2-12).
```
  - new:
```
"An account with this email already exists. Sign in or reset your password." shows with Sign in and Reset password links; Sign in opens the sign-in page and Reset password opens the password reset; no second account or visit is created (email case/whitespace handling — OQ-s2-12).
```
- **modify** TS-ELIG-018 (patient / 01 Website Flow) column H
  - old:
```
No duplicate account and no change to the existing account's stored data; the visitor-facing outcome follows OQ-s1-33.
```
  - new:
```
No duplicate account and no change to the existing account's stored data; the visitor sees "An account with this email already exists. Sign in or reset your password." with Sign in and Reset password links.
```
- **modify** TS-AUTH-076 (patient / 02 Account & Identity) column D
  - old:
```
Signing up with an email that already has an account gives a neutral message that does not reveal whether the account exists
```
  - new:
```
Signing up with an email that already has an account shows only the approved duplicate-email message and reveals no other account details
```
- **modify** TS-AUTH-076 (patient / 02 Account & Identity) column F
  - old:
```
1. Start account creation with an email that already has an account
2. Submit and read the message
3. Repeat with an email that has no account
4. Compare the two messages word for word
5. Check both mailboxes
```
  - new:
```
1. Start account creation with an email that already has an account
2. Submit and read the message
3. Repeat with an email that has no account
4. Check both mailboxes
```
- **modify** TS-AUTH-076 (patient / 02 Account & Identity) column H
  - old:
```
Both attempts show the same neutral message, so nobody can learn which email addresses have Ecura accounts. Only the address that genuinely has no account proceeds to create one.
```
  - new:
```
The existing email shows "An account with this email already exists. Sign in or reset your password." with Sign in and Reset password links and no name, visit or other account detail; the unused address goes on to create an account and receives the activation email.
```

## ECURA-227

### Q2. Does a resent code make the earlier code invalid? Is there a limit on resends?

**Answer:** Yes. A resent code makes the earlier code invalid. Resend is available 60 seconds after the last code, up to 5 times per hour.

- **modify** TS-AUTH-049 (patient / 02 Account & Identity) column D
  - old:
```
Resend code is disabled until 30 seconds after the last code was sent
```
  - new:
```
Resend code is disabled until 60 seconds after the last code was sent
```
- **modify** TS-AUTH-049 (patient / 02 Account & Identity) column F
  - old:
```
1. On the activation code screen, read the Resend code button right after the code was sent
2. Watch the countdown at about 29 s
3. Check the button when the countdown reaches 0 (30 s)
```
  - new:
```
1. On the activation code screen, read the Resend code button right after the code was sent
2. Watch the countdown at about 59 s
3. Check the button when the countdown reaches 0 (60 s)
```
- **modify** TS-AUTH-049 (patient / 02 Account & Identity) column H
  - old:
```
Resend code is disabled and shows a countdown ("Resend code in 30s", then 29s …) until 30 s have passed; it is enabled at 30 s (BVA 29/30 s).
```
  - new:
```
Resend code is disabled and shows a countdown ("Resend code in 60s", then 59s …) until 60 s have passed; it is enabled at 60 s (BVA 59/60 s).
```
- **modify** TS-AUTH-050 (patient / 02 Account & Identity) column E
  - old:
```
Code screen open; 30 s passed
```
  - new:
```
Code screen open; 60 s passed
```
- **modify** TS-AUTH-050 (patient / 02 Account & Identity) column F
  - old:
```
1. Select Resend code
2. Open the new email
3. Enter the new code
```
  - new:
```
1. Select Resend code
2. Open the new email
3. Enter the earlier code
4. Enter the new code
```
- **modify** TS-AUTH-050 (patient / 02 Account & Identity) column H
  - old:
```
A new email with a different 6-digit code arrives; the new code opens the password step (whether the earlier code still works and any resend limit — OQ-s2-14).
```
  - new:
```
A new email with a different 6-digit code arrives; the earlier code is refused; the new code opens the password step.
```
- **add** TS-AUTH-083 (patient / 02 Account & Identity) after TS-AUTH-050
  - A: TS-AUTH-083
  - B: Resend code
  - C: Functional
  - D: Resend code works up to 5 times per hour; a 6th request within the hour sends no code
  - E: Code screen open for an account pending activation
  - F: 1. Select Resend code 5 times, waiting 60 s between requests ⏎ 2. Wait 60 s and select Resend code a 6th time within the same hour ⏎ 3. Check the mailbox ⏎ 4. After an hour from the first resend, select Resend code again
  - G: Daniel Okafor, DOB 1985-09-30, currently in Texas, mobile (512) 555-0187, daniel.okafor@example.net
  - H: Resends 1–5 each send a new code and only the latest works; the 6th within the hour sends no email and shows a clear message; once the hour has passed Resend code sends a new code again.
  - I: P2
  - J: Partially Automatable
  - N: M1

### Q3. Can Staff also resend the activation (EPIC-USR-US-004)? Does it send the same email?

**Answer:** Yes. Staff can resend the activation from the patient record; it sends the same email with a new code (earlier codes stop working).

- **modify** TS-AUTH-065 (patient / 02 Account & Identity) column F
  - old:
```
1. Sign in to the Provider Portal as Staff
2. Open the pending patient and resend the activation
3. Open the patient mailbox
4. Activate with the code received
```
  - new:
```
1. Sign in to the Provider Portal as Staff
2. Open the pending patient and resend the activation
3. Open the patient mailbox
4. Try the earlier code, then activate with the new code
```
- **modify** TS-AUTH-065 (patient / 02 Account & Identity) column H
  - old:
```
The patient receives the activation email, its code completes activation, and the email matches the one sent from the portal flow (whether Staff resend is in scope — open).
```
  - new:
```
The patient receives the same activation email with a new code; the earlier code is refused and the new code completes activation.
```
- **modify** TS-SET-019 (provider / 09 Settings) column H
  - old:
```
1. The activation email is sent to the patient address
2. The patient can activate with it
```
  - new:
```
1. The activation email is sent to the patient address with a new code
2. The patient can activate with the new code
3. Codes sent earlier no longer work
```

## ECURA-238

### Q1. The home address is collected before payment. If the pharmacy step comes first, a first-visit patient who denies location has no address. What is the fallback and the screen order?

**Answer:** Order: photos > ID > home address > pharmacy > card (same as ECURA-245). Pharmacy search defaults to device location, falls back to the home-address ZIP when location is denied, and the patient can always type a ZIP.

- covered already: TS-FUL-019 — order photos → ID → home address → pharmacy → card already in place
- **modify** TS-FUL-003 (patient / 03 Location & Pharmacy) column H
  - old:
```
Results are near the home address (no-address first-visit case — OQ-s2-20).
```
  - new:
```
Results are near the home-address ZIP 43215, which the patient entered at the home address step just before the pharmacy step; the patient can still type another ZIP.
```
- **modify** TS-FUL-067 (patient / 03 Location & Pharmacy) column D
  - old:
```
A first-visit patient who denies location and has no home address yet still reaches a usable pharmacy list
```
  - new:
```
A first-visit patient who denies location gets results around the home-address ZIP entered at the step before, and can always type a ZIP
```
- **modify** TS-FUL-067 (patient / 03 Location & Pharmacy) column E
  - old:
```
First visit, no home address on record, location denied
```
  - new:
```
First visit; home address entered at the address step; location denied
```
- **modify** TS-FUL-067 (patient / 03 Location & Pharmacy) column F
  - old:
```
1. Reach the pharmacy step on a first visit
2. Deny the location permission
3. Observe what is offered
4. Search by ZIP and select a pharmacy
```
  - new:
```
1. Enter the home address after the ID step
2. Reach the pharmacy step and deny the location permission
3. Check the area of the results
4. Type another ZIP, search and select a pharmacy
```
- **modify** TS-FUL-067 (patient / 03 Location & Pharmacy) column G
  - old:
```
No stored address; location denied; ZIP 43215
```
  - new:
```
Home address 2148 Linden Ave, Columbus, OH 43215; typed ZIP 43017
```
- **modify** TS-FUL-067 (patient / 03 Location & Pharmacy) column H
  - old:
```
The patient is given a usable fallback such as a ZIP search rather than an empty list or an error, and can select a pharmacy and continue (screen order means no address may exist yet — open).
```
  - new:
```
The home address step comes before the pharmacy step (photos → ID → home address → pharmacy → card), so results are around 43215 with no empty list or error; the typed ZIP 43017 refreshes the results and the patient can select a pharmacy and continue.
```

### Q2. Is the physician flagged when the pharmacy is in a different state from the patient's current state? Is a pharmacy in a state the physician cannot prescribe into blocked?

**Answer:** No block and no filter (Dr. Perez, call 2026-10-29: no filtering). The physician sees a "Pharmacy outside patient's current state" flag on review.

- **modify** TS-FUL-068 (patient / 03 Location & Pharmacy) column D
  - old:
```
A pharmacy in a different state from the patient's current state is flagged or blocked per the confirmed rule
```
  - new:
```
A pharmacy in a different state from the patient's current state can be selected and is flagged to the Physician, not blocked
```
- **modify** TS-FUL-068 (patient / 03 Location & Pharmacy) column F
  - old:
```
1. Set the current state to Florida during eligibility
2. On the pharmacy step search for and select a pharmacy in Georgia
3. Submit and open the case in the Provider Portal
```
  - new:
```
1. Set the current state to Florida during eligibility
2. On the pharmacy step search ZIP 31601
3. Select a Georgia pharmacy and submit
4. Open the case in the Provider Portal
```
- **modify** TS-FUL-068 (patient / 03 Location & Pharmacy) column G
  - old:
```
Current state Florida; pharmacy in Georgia
```
  - new:
```
Current state Florida; pharmacy search ZIP 31601 (Valdosta, GA)
```
- **modify** TS-FUL-068 (patient / 03 Location & Pharmacy) column H
  - old:
```
The cross-state pharmacy is flagged to the Physician, or blocked at selection, per the confirmed rule; a pharmacy in a state the Physician cannot prescribe into is never silently accepted (open).
```
  - new:
```
Georgia pharmacies are listed with no state filter and the selection is not blocked; the Physician sees "Pharmacy outside patient's current state" on review (Dr. Perez, call 2026-10-29: no filtering).
```
- **modify** TS-FUL-008 (patient / 03 Location & Pharmacy) column H
  - old:
```
Only pharmacy B is on the visit, the case and the prescription (state-mismatch flag — OQ-s2-21).
```
  - new:
```
Only pharmacy B is on the visit, the case and the prescription (cross-state flag in TS-FUL-068).
```
- **modify** TS-ERX-039 (provider / 07 Prescription Management) column H
  - old:
```
1. The in-state pharmacy has no flag
2. The out-of-state pharmacy is flagged
```
  - new:
```
1. The in-state pharmacy has no flag
2. The out-of-state pharmacy shows "Pharmacy outside patient's current state"
3. The flag does not block approval or sending (no state filter — Dr. Perez, call 2026-10-29)
```

### Q3. What is the search radius (5 or 10 miles) and the sort order of results?

**Answer:** 10 miles, sorted nearest first; the patient can search another ZIP. (nearest preferred: Dr. Perez, call 2026-10-29)

- **modify** TS-FUL-001 (patient / 03 Location & Pharmacy) column H
  - old:
```
List and map show ScriptSure-registered pharmacies near Columbus; each shows name, address and distance (radius and sort — OQ-s2-19).
```
  - new:
```
List and map show ScriptSure-registered pharmacies within 10 miles of Columbus, nearest first; each shows name, address and distance.
```
- **modify** TS-FUL-066 (patient / 03 Location & Pharmacy) column D
  - old:
```
Nearby results fall within the confirmed search radius and are listed in the confirmed order
```
  - new:
```
Nearby results fall within 10 miles and are listed nearest first, also for a searched ZIP
```
- **modify** TS-FUL-066 (patient / 03 Location & Pharmacy) column F
  - old:
```
1. Load the nearby results
2. Note the distance of the first and last result
3. Check the ordering across the full list
```
  - new:
```
1. Load the nearby results
2. Note the distance of the first and last result
3. Check the ordering across the full list
4. Search ZIP 43017 and check the same rules
```
- **modify** TS-FUL-066 (patient / 03 Location & Pharmacy) column G
  - old:
```
Device location Columbus, OH 43215
```
  - new:
```
Device location Columbus, OH 43215; searched ZIP 43017
```
- **modify** TS-FUL-066 (patient / 03 Location & Pharmacy) column H
  - old:
```
Every result falls within the confirmed radius and the list follows the confirmed sort order, consistently on repeat (radius quoted as 5 to 10 miles on 2026-11-02; sort order — open).
```
  - new:
```
Every result is within 10 miles and the list is sorted by distance, nearest first, for the device location and for the searched ZIP, consistently on repeat (Dr. Perez, call 2026-10-29).
```
- **modify** TS-FUL-079 (patient / 03 Location & Pharmacy) column G
  - old:
```
A ZIP code with pharmacies just inside, exactly at and just beyond the stated radius
```
  - new:
```
A ZIP code with pharmacies at 9.9, 10.0 and 10.1 miles
```
- **modify** TS-FUL-079 (patient / 03 Location & Pharmacy) column H
  - old:
```
Pharmacies inside and exactly at the radius are listed, and one beyond it is not, so the patient is never offered a pharmacy further away than the rule allows. Exact radius to be confirmed with the client.
```
  - new:
```
The pharmacies at 9.9 and 10.0 miles are listed and the one at 10.1 miles is not, so the patient is never offered a pharmacy beyond the 10-mile radius.
```

## ECURA-239

### Q1. Is the pharmacy saved as preferred when the option is not ticked (e.g. on a first visit)?

**Answer:** Only when ticked. Exception: on a first visit, with no preferred pharmacy yet, the chosen pharmacy is saved as preferred.

- **modify** TS-FUL-009 (patient / 03 Location & Pharmacy) column H
  - old:
```
Account > Pharmacy shows Linden Drug as preferred (unticked behaviour — OQ-s2-22).
```
  - new:
```
Account > Pharmacy shows Linden Drug as preferred.
```
- **modify** TS-FUL-011 (patient / 03 Location & Pharmacy) column H
  - old:
```
The visit uses Riverside Pharmacy (whether the preferred pharmacy also changes — OQ-s2-22).
```
  - new:
```
The visit uses Riverside Pharmacy; Linden Drug stays the preferred pharmacy because the save option was not ticked.
```
- **modify** TS-FUL-069 (patient / 03 Location & Pharmacy) column D
  - old:
```
A pharmacy chosen without ticking "Save as my preferred pharmacy" is stored as preferred, or not, per the confirmed rule
```
  - new:
```
A pharmacy chosen without ticking "Save as my preferred pharmacy" is saved as preferred only on a first visit with no preferred pharmacy yet
```
- **modify** TS-FUL-069 (patient / 03 Location & Pharmacy) column E
  - old:
```
First-visit patient at the pharmacy step
```
  - new:
```
A first-visit patient with no preferred pharmacy and a returning patient with a preferred pharmacy
```
- **modify** TS-FUL-069 (patient / 03 Location & Pharmacy) column F
  - old:
```
1. Select a pharmacy and leave the save option unticked
2. Continue and submit the visit
3. Open Account > Pharmacy and read the preferred pharmacy
```
  - new:
```
1. As the first-visit patient select a pharmacy, leave the save option unticked and submit
2. Open Account > Pharmacy
3. As the returning patient select a different pharmacy, leave the option unticked and submit
4. Open Account > Pharmacy
```
- **modify** TS-FUL-069 (patient / 03 Location & Pharmacy) column G
  - old:
```
Save option left unticked
```
  - new:
```
First visit: Grace Whitfield, grace.whitfield@example.com, Linden Drug; returning: Hannah Albright, preferred Riverside Pharmacy, visit pharmacy Linden Drug
```
- **modify** TS-FUL-069 (patient / 03 Location & Pharmacy) column H
  - old:
```
Account > Pharmacy reflects the confirmed rule, and the behaviour is the same on a first visit as on a later one (open).
```
  - new:
```
Grace Whitfield's preferred pharmacy is Linden Drug (first visit, none saved before); Hannah Albright's preferred pharmacy stays Riverside Pharmacy because the option was not ticked.
```

### Q2. What happens if the preferred pharmacy is no longer active in ScriptSure?

**Answer:** Show "Your preferred pharmacy is no longer available. Please choose another." and require a new choice; the old preferred pharmacy is cleared.

- **add** TS-FUL-095 (patient / 03 Location & Pharmacy) after TS-FUL-010
  - A: TS-FUL-095
  - B: Preferred pharmacy
  - C: Integration
  - D: A preferred pharmacy that is no longer active in ScriptSure is not preselected; the patient must choose another and the old one is cleared
  - E: Preferred pharmacy saved; that pharmacy deactivated in the ScriptSure test directory
  - F: 1. Start a new visit and reach the pharmacy step ⏎ 2. Read the message ⏎ 3. Try to continue without choosing ⏎ 4. Choose another pharmacy and continue ⏎ 5. Open Account > Pharmacy
  - G: Hannah Albright, preferred Linden Drug (deactivated); new choice Riverside Pharmacy
  - H: "Your preferred pharmacy is no longer available. Please choose another." shows; Continue needs a new choice; Linden Drug is no longer shown as the preferred pharmacy in Account > Pharmacy.
  - I: P2
  - J: Partially Automatable
  - N: M1

## ECURA-242

### Q2. Is the physician notified when the patient changes the pharmacy on a waiting visit?

**Answer:** No notification. The change request appears in the visit's messages, which the physician sees when reviewing the visit; she updates the pharmacy before sending.

- **modify** TS-FUL-070 (patient / 03 Location & Pharmacy) column D
  - old:
```
Changing the pharmacy on a waiting visit is a self-service change or a request to the Physician per the confirmed rule
```
  - new:
```
A pharmacy change on a waiting visit is requested by message; the Physician gets no separate notification and sees it in the visit's messages on review
```
- **modify** TS-FUL-070 (patient / 03 Location & Pharmacy) column F
  - old:
```
1. Open the waiting visit and select the pharmacy change
2. Choose a different pharmacy and confirm
3. Open the case in the Provider Portal and read the pharmacy and any pending request
```
  - new:
```
1. Open the waiting visit and look for a pharmacy change control
2. Send a message asking to change to pharmacy B
3. As Physician, check notifications and alerts
4. Open the case and its messages, change the pharmacy and approve
```
- **modify** TS-FUL-070 (patient / 03 Location & Pharmacy) column H
  - old:
```
The change applies immediately to the visit and case, or is raised as a request the Physician honours before transmitting, per the confirmed rule; the visit and case never disagree on the pharmacy (SRS and design say self-service, 2026-11-02 says request — open).
```
  - new:
```
No self-service change is offered; no notification or alert goes to the Physician for the request; the request shows in the visit's messages when she reviews the visit; after she changes it, the visit and case both show pharmacy B and the prescription goes there (Dr. Perez, call 2026-10-29).
```

## ECURA-245

### Q2. Do returning patients with an address on file skip this step or confirm it?

**Answer:** Confirm: the address on file is shown prefilled with Edit; one tap to continue.

- **modify** TS-FUL-072 (patient / 03 Location & Pharmacy) column D
  - old:
```
A returning patient with an address on record skips or confirms the address step per the confirmed rule
```
  - new:
```
A returning patient with an address on record confirms the prefilled address with one tap
```
- **modify** TS-FUL-072 (patient / 03 Location & Pharmacy) column F
  - old:
```
1. Sign in as a returning patient with an address on record
2. Start a new visit and work through every step
3. Note whether the address step appears and whether the saved value is pre-filled
```
  - new:
```
1. Sign in as a returning patient with an address on record
2. Start a new visit and reach the address step
3. Check the prefilled address and the Edit option
4. Continue with one tap
```
- **modify** TS-FUL-072 (patient / 03 Location & Pharmacy) column G
  - old:
```
Returning patient; address on record
```
  - new:
```
Hannah Albright, address on record 2148 Linden Ave, Columbus, OH 43215
```
- **modify** TS-FUL-072 (patient / 03 Location & Pharmacy) column H
  - old:
```
The step is skipped or shown pre-filled for confirmation per the confirmed rule, and the patient never retypes an address already held (open).
```
  - new:
```
The address step shows the address on file prefilled with Edit; one tap continues to the pharmacy step without retyping, and the address on record is unchanged.
```

## ECURA-260

### Q2. If the physician declines the add-on but approves the main medication, is the patient notified?

**Answer:** Yes. The approval notice lists the final prescribed medication and shows the add-on as "Not prescribed"; no separate message. (Dr. Perez, Questions Sheet R30: patient told the final prescribed medication)

- **add** TS-MED-086 (patient / 05 Medication Management) after TS-MED-051
  - A: TS-MED-086
  - B: Additional Therapy
  - C: Integration
  - D: When the Physician approves the main medication and declines the add-on, the approval notice lists the final medication and shows the add-on as "Not prescribed"
  - E: UTI visit with Macrobid capsule and Pyridium selected
  - F: 1. As Physician, approve Macrobid capsule and do not prescribe Pyridium ⏎ 2. As the patient, open the approval notice on the visit ⏎ 3. Check Messages for any separate notice about the add-on
  - G: Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI; Physician role (project-context Test Credentials)
  - H: The approval notice lists Macrobid capsule as prescribed and Pyridium as "Not prescribed"; no separate message about the add-on is sent; only the Macrobid prescription goes to the pharmacy (Dr. Perez, Questions Sheet R30).
  - I: P2
  - J: Partially Automatable
  - N: M1

## ECURA-263

### Q2. Is the draft visit record kept when no safe option is left (OQ-s4-22)?

**Answer:** Yes. The patient sees the no-safe-option message and cannot continue to payment; the visit is saved and flagged "No safe option" on the physician dashboard and not charged (same as red flags, Questions Sheet R40). (Dr. Perez email 6-Nov; CIF v7 "Reject (no safe option)")

- **modify** TS-MED-054 (patient / 05 Medication Management) column D
  - old:
```
With no safe option, the patient is not charged, no card is collected, and no visit is submitted to the Physician queue
```
  - new:
```
With no safe option, the patient cannot continue to payment and is not charged; the visit is saved and flagged "No safe option" on the Physician dashboard
```
- **modify** TS-MED-054 (patient / 05 Medication Management) column F
  - old:
```
1. Trigger the no-safe-option message
2. Try to reach the ID, pharmacy or payment steps by navigation or URL
3. As Physician, check the queue
```
  - new:
```
1. Trigger the no-safe-option message
2. Try to reach the ID, pharmacy or payment steps by navigation or URL
3. As Physician, open the dashboard and find the visit
4. Check the payment processor
```
- **modify** TS-MED-054 (patient / 05 Medication Management) column H
  - old:
```
No card is taken, no charge is made, and no case appears in the queue (whether a draft visit record is retained is TBD — OQ-s4-22).
```
  - new:
```
No ID, pharmacy or card step can be reached, no card is taken and no charge is made; the visit is saved and shows on the Physician dashboard flagged "No safe option" (Dr. Perez email 6-Nov; CIF v7 "Reject (no safe option)").
```
- **modify** TS-CDS-044 (provider / 06 Clinical Decision Support) column D
  - old:
```
Verify that when every option for the condition is unsafe the case does not reach the physician
```
  - new:
```
Verify that when every option for the condition is unsafe the visit stops before payment and is flagged "No safe option" for the physician
```
- **modify** TS-CDS-044 (provider / 06 Clinical Decision Support) column F
  - old:
```
1. Submit the intake as the patient
2. Check the patient outcome
3. Check the physician queue
```
  - new:
```
1. Submit the intake as the patient
2. Check the patient outcome
3. Open the physician dashboard and find the visit
```
- **modify** TS-CDS-044 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. The finding is a hard stop at intake
2. No case appears in the physician queue
```
  - new:
```
1. The patient sees the no-safe-option message and cannot continue to payment
2. The visit is saved and flagged "No safe option" on the physician dashboard
3. No charge is made
```

## ECURA-268

### Q2. Is a single "agree to all" control allowed (10-26 stepper) when the CIF says "Required to select all"?

**Answer:** No. Each statement has its own required checkbox; Continue is enabled only when all are ticked. (CIF v7 "Required to select all")

- **modify** TS-FUL-039 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
An "agree to all" control, if offered, ticks only the visible consents and keeps each one recorded separately
```
  - new:
```
There is no "agree to all" control: each required statement has its own checkbox and Submit is enabled only when all are ticked
```
- **modify** TS-FUL-039 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Look for an agree-to-all control
2. If present, use it and check each checkbox
3. Submit and check the stored consents
```
  - new:
```
1. Look for an agree-to-all control on the consent step
2. Tick the statements one by one, checking Submit after each
3. Submit and check the stored consents
```
- **modify** TS-FUL-039 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
Whether a single agree-to-all control is allowed is TBD (OQ-s4-25). If it is, each consent is still stored separately.
```
  - new:
```
No agree-to-all control is offered; each statement is ticked on its own; Submit is enabled only after the last one is ticked; each acceptance is stored separately (CIF v7 "Required to select all").
```
- **modify** TS-FUL-039 (patient / 06 Consent & Acknowledgments) column J
  - old:
```
Manual
```
  - new:
```
Automatable
```

### Q3. Where is the optional SMS consent collected: on this step, or elsewhere (EPIC-NOTIF-US-006)?

**Answer:** In notification preferences at account activation (editable later in the profile), not on the visit consent step; optional. A patient choosing SMS for 2FA codes must turn SMS consent on; otherwise only email codes are offered. (Dev Spec: sms_consent on the patient)

- **modify** TS-FUL-041 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
The optional SMS consent is unticked by default, and the patient can continue without it
```
  - new:
```
The optional SMS consent is collected in notification preferences at account activation (editable later in the profile), unticked by default, and not on the visit consent step
```
- **modify** TS-FUL-041 (patient / 06 Consent & Acknowledgments) column E
  - old:
```
Signed in as patient; on the step that collects SMS consent
```
  - new:
```
Account pending activation; code and password steps done
```
- **modify** TS-FUL-041 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Check the default state of the SMS consent
2. Leave it unticked and continue
```
  - new:
```
1. At activation, open notification preferences and check the SMS consent
2. Leave it unticked and continue
3. Later, on the visit consent step, look for an SMS consent
4. In Account › Profile turn SMS consent on and save
```
- **modify** TS-FUL-041 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
The SMS consent is unticked by default and continuing is not blocked.
```
  - new:
```
The SMS consent is unticked by default and continuing is not blocked; the visit consent step has no SMS consent; the profile setting can be turned on later and is saved (Dev Spec: sms_consent on the patient).
```
- **modify** TS-WEB-054 (patient / 02 Account & Identity) column E
  - old:
```
Account Pending activation; condition UTI chosen on website
```
  - new:
```
Account Pending activation; condition UTI chosen on website; SMS consent turned on in notification preferences
```
- **modify** TS-WEB-054 (patient / 02 Account & Identity) column H
  - old:
```
The second-factor step follows the password step and offers email or SMS; after the code is entered the account is Active, the patient is signed in and the UTI questionnaire opens without selecting the condition again.
```
  - new:
```
The second-factor step follows the password step and offers email, and SMS because SMS consent is on; after the code is entered the account is Active, the patient is signed in and the UTI questionnaire opens without selecting the condition again.
```
- **add** TS-AUTH-084 (patient / 02 Account & Identity) after TS-WEB-054
  - A: TS-AUTH-084
  - B: Activation
  - C: Functional
  - D: SMS sign-in codes are offered only when SMS consent is on; without it only email codes are offered
  - E: Account pending activation; password set
  - F: 1. Leave SMS consent off in notification preferences ⏎ 2. On the second-factor step check the code options ⏎ 3. Turn SMS consent on ⏎ 4. Check the code options again and choose SMS
  - G: Maya Thornton, DOB 1991-04-12, currently in Ohio, mobile (614) 555-0142, maya.thornton@example.com
  - H: With SMS consent off only email codes are offered; with it on SMS is offered and the code arrives at (614) 555-0142; the account becomes Active after the code is entered (Dev Spec: sms_consent on the patient).
  - I: P1
  - J: Partially Automatable
  - N: M1

## ECURA-269

### Q1. Is a separate review screen shown before final submission, or does the payment step submit the visit (OQ-PB-16)?

**Answer:** No separate review screen. The payment step shows a short summary (condition, medication, pharmacy, total) and its "Submit visit" button is the final submission. (Dr. Perez email 28-Oct: payment and submission as one step)

- **modify** TS-FUL-047 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
The review screen shows the condition, chosen medication, pharmacy, card (last 4 digits) and the $39.99 price charged only if approved
```
  - new:
```
There is no separate review screen: the payment step shows a short summary (condition, medication, pharmacy, total) and its "Submit visit" button is the final submission
```
- **modify** TS-FUL-047 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Complete every step up to review
2. Check each summary item
```
  - new:
```
1. Complete every step up to the payment step
2. Check the summary items
3. Enter the card and look for a separate review screen
4. Select Submit visit
```
- **modify** TS-FUL-047 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
Condition UTI, Macrobid capsule, the selected pharmacy, card ending 4242 and $39.99 (charged only if the Physician approves) are all shown.
```
  - new:
```
The payment step shows Condition UTI, Macrobid capsule, the selected pharmacy and the $39.99 total (charged only if the Physician approves), with Edit links for the pharmacy and card; no review screen follows; Submit visit sends the visit to the Physician (Dr. Perez email 28-Oct).
```
- **modify** TS-FUL-048 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
The review screen shows "Let my physician choose" as the treatment preference when that was chosen
```
  - new:
```
The payment-step summary shows "Let my physician choose" as the treatment preference when that was chosen
```
- **modify** TS-FUL-048 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Reach the review screen
2. Check the treatment preference
```
  - new:
```
1. Reach the payment step
2. Check the treatment preference in the summary
```
- **modify** TS-FUL-049 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
The full card number is never shown on the review screen or in its page source or responses
```
  - new:
```
The full card number is never shown on the payment step or in its page source or responses
```
- **modify** TS-FUL-049 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Open the review screen
2. Inspect the page and the network responses for card data
```
  - new:
```
1. Enter the card on the payment step
2. Inspect the summary, the page and the network responses for card data
```
- **modify** TS-FUL-050 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
Choosing a work or school note add-on adds its charge to the total shown on review
```
  - new:
```
Choosing a work or school note add-on adds its charge to the total in the payment-step summary
```
- **modify** TS-FUL-050 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Choose the work or school note add-on in the intake
2. Reach the review screen
3. Check the total
```
  - new:
```
1. Choose the work or school note add-on in the intake
2. Reach the payment step
3. Check the total in the summary
```
- **modify** TS-FUL-051 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
The refill visit shows the confirmed refill price on review
```
  - new:
```
The refill visit shows the confirmed refill price in the payment-step summary
```
- **modify** TS-FUL-051 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Complete a refill intake
2. Reach the review screen
3. Check the price
```
  - new:
```
1. Complete a refill intake
2. Reach the payment step
3. Check the total in the summary
```
- **modify** TS-FUL-051 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
The review screen shows $39.99, the same fee as a New Visit (Dr. Perez email 28-Oct; Questions Sheet R5).
```
  - new:
```
The payment-step summary shows a $39.99 total, the same fee as a New Visit (Dr. Perez email 28-Oct; Questions Sheet R5).
```
- **modify** TS-FUL-052 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
Health answers cannot be edited from the review screen once the questionnaire was submitted
```
  - new:
```
Health answers cannot be edited from the payment-step summary once the questionnaire was submitted
```
- **modify** TS-FUL-052 (patient / 06 Consent & Acknowledgments) column E
  - old:
```
Questionnaire submitted; on the review screen
```
  - new:
```
Questionnaire submitted; on the payment step
```
- **modify** TS-FUL-052 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Look for edit controls on the health answers
2. Try to reach a questionnaire step by URL
```
  - new:
```
1. Look for edit controls on the health answers in the summary (Edit links exist only for pharmacy and card)
2. Try to reach a questionnaire step by URL
```
- **modify** TS-FUL-059 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
A session that expires on the review screen does not submit the visit or create a partial case; after signing in again the visit can be finished once
```
  - new:
```
A session that expires on the payment step does not submit the visit or create a partial case; after signing in again the visit can be finished once
```
- **modify** TS-FUL-059 (patient / 06 Consent & Acknowledgments) column E
  - old:
```
On the review screen
```
  - new:
```
On the payment step with the summary shown
```
- **modify** TS-FUL-059 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Let the session expire
2. Press submit
3. Sign in again
4. Return to the visit and submit
```
  - new:
```
1. Let the session expire
2. Select Submit visit
3. Sign in again
4. Return to the visit and select Submit visit
```
- **modify** TS-FUL-064 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Sign in as patient A
2. Open the review screen with patient B's visit ID
3. Replay submit with patient B's visit ID
```
  - new:
```
1. Sign in as patient A
2. Open the payment step with patient B's visit ID
3. Replay Submit visit with patient B's visit ID
```

### Q2. Can the patient go back from review to change the pharmacy or card?

**Answer:** Yes. Edit links on the summary open the pharmacy or card step and return to Submit.

- **modify** TS-FUL-053 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
From the review screen, the patient can (or cannot) go back to change the pharmacy or card, as confirmed
```
  - new:
```
Edit links on the payment-step summary open the pharmacy or card step and return to Submit visit
```
- **modify** TS-FUL-053 (patient / 06 Consent & Acknowledgments) column E
  - old:
```
On the review screen
```
  - new:
```
On the payment step with the summary shown
```
- **modify** TS-FUL-053 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Try to change the pharmacy from review
2. Try to change the card from review
```
  - new:
```
1. Select Edit on the pharmacy, choose another pharmacy and continue
2. Select Edit on the card, enter another test card and continue
3. Check the summary and select Submit visit
```
- **modify** TS-FUL-053 (patient / 06 Consent & Acknowledgments) column G
  - old:
```
Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI
```
  - new:
```
Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — condition UTI; pharmacy Linden Drug → Riverside Pharmacy; test card ending 4242 → 5556
```
- **modify** TS-FUL-053 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
The behaviour matches the confirmed screen order (OQ-s4-29).
```
  - new:
```
Each Edit link opens its step and returns to the payment step; the summary shows Riverside Pharmacy and the card ending 5556; Submit visit submits with these values.
```
- **modify** TS-FUL-053 (patient / 06 Consent & Acknowledgments) column J
  - old:
```
Manual
```
  - new:
```
Automatable
```

### Q3. Are the blocking-message wording and step names approved?

**Answer:** Use them as written. System messages and step names don't need Dr. Perez's sign-off; clinical and legal text does.

- **modify** TS-FUL-054 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. For each case, reach review with one step incomplete
2. Press submit
3. Check the message
```
  - new:
```
1. For each case, reach the payment step with one step incomplete
2. Select Submit visit
3. Check the message
```
- **modify** TS-FUL-054 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
Submit is blocked and the message names the unfinished step (wording and step names TBD — OQ-s4-30).
```
  - new:
```
Submit is blocked and the message names the unfinished step, using the step names as written in the story (ID, pharmacy, card, consents); this system text needs no client sign-off.
```

## ECURA-44

### Extra. Only Live conditions appear on the website; Coming soon and Archived are never displayed (also ECURA-159 Q2)

**Answer:** Only Live conditions are shown on the website; Coming soon and Archived conditions are not displayed anywhere. Opening their URL directly shows "This condition is not available." with a link to Browse all conditions. No notify-me page.

- **modify** TS-CAT-028 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify that a Coming soon condition shows a notify-me page and cannot be started, including by direct request
```
  - new:
```
Verify that a Coming soon condition is not displayed anywhere on the website and cannot be started, including by direct link or request
```
- **modify** TS-CAT-028 (provider / 11 Condition Catalogue) column F
  - old:
```
1. As a visitor, open the condition
2. Look for Start visit
3. Try to start it by direct link or request
```
  - new:
```
1. As a visitor, look for the condition on the home page, in search, on its category page and in Browse all conditions
2. Open its page link directly
3. Try to start a visit by direct link or request
```
- **modify** TS-CAT-028 (provider / 11 Condition Catalogue) column H
  - old:
```
1. A notify-me page is shown (design only)
2. No visit can be started by any route
```
  - new:
```
1. The condition is in no tile, listing, search result or category page; there is no Coming soon label and no notify-me page
2. Its direct link shows "This condition is not available." with a link to Browse all conditions
3. No visit can be started by any route
```
- **modify** TS-CAT-029 (provider / 11 Condition Catalogue) column H
  - old:
```
1. It does not appear in listings or search
2. Its page is not offered to patients
```
  - new:
```
1. It does not appear in listings or search
2. Its old page link shows "This condition is not available." with a link to Browse all conditions; no condition details are shown
```
