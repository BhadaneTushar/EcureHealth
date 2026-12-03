# Scenario changes from agreed answers — batch 5 preview (2026-12-03)

**Totals:** 80 cell modifies across 33 scenarios, 15 adds. Provider book: 38 modifies / 10 adds; patient book: 42 modifies / 5 adds.

Scope: the 21 keys in `outputs/user-stories-agent/2026-12-01-questions-triage/scenario-pending-unique.txt` (answers from `answers-by-key.json` there; answers starting "Open:" skipped). Only answers not already reflected in the live text get items; covered ones are listed. Old text is the live text from a fresh `live-snapshot.json` (2026-12-03, after the QA team milestone change to M1/M2/All). New rows take column N from their anchor row. Applier: `apply-live.js` (dry run only; nothing written).

Skipped as "Open:": ECURA-302 Q3 (Eyelash photo required or optional), ECURA-305 Q1 (add-on note price).

## ECURA-59

### Q3. Are there limits on the length of a search term or on the number of search terms per condition?

**Answer:** Each term 2–50 characters; up to 30 terms per condition. Messages: "Search terms can be 2–50 characters." / "A condition can have up to 30 search terms."

- **add** TS-CAT-087 (provider / 11 Condition Catalogue) after TS-CAT-056
  - A: TS-CAT-087
  - B: Search Terms
  - C: Functional
  - D: Verify that a search term must be 2–50 characters and a condition can hold at most 30 search terms
  - E: Signed in as Super Admin; Cold sores has 29 search terms
  - F: 1. In Configuration › Conditions › "Edit Cold sores" › "Search synonyms" add a 1-character term ⏎ 2. Add a 2-character term ⏎ 3. Add a 50-character term ⏎ 4. Add a 51-character term ⏎ 5. With 30 terms saved, add one more and select "Publish"
  - G: Terms: "x" (1), "HS" (2), "tingling blister on the edge of my lip each winter" (50), "tingling blisters on the edge of my lip each winter" (51), "lip sore" (31st term)
  - H: 1. The 1- and 51-character terms show "Search terms can be 2–50 characters." and are not saved ⏎ 2. The 2- and 50-character terms are saved ⏎ 3. The 31st term shows "A condition can have up to 30 search terms." and is not saved; the 30 saved terms stay
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-62

### Q1. What does "Look up by NDC" query (ScriptSure or another source), and which fields does it fill in automatically?

**Answer:** Queries ScriptSure's drug database by NDC; fills drug name, strength, dosage form, route, package/quantity unit and DEA schedule (schedule not editable; feeds the controlled-medication block, ECURA-98). NDCs from Dr. Perez's NDC v7 list.

- **modify** TS-CAT-060 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify what NDC look-up fills in and how a missing or discontinued NDC is handled once confirmed
```
  - new:
```
Verify that NDC look-up fills the drug details from ScriptSure and an NDC not found in ScriptSure blocks the add
```
- **modify** TS-CAT-060 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Open Configuration › Medication library › "Add medication"
2. Enter a valid NDC in the NDC row
3. Enter an unknown NDC
4. Enter a discontinued NDC
```
  - new:
```
1. Open Configuration › Medication library › "Add medication"
2. Enter a valid NDC in the NDC row and look it up
3. Try to change the DEA schedule that was filled in
4. Enter an NDC that ScriptSure does not know and try to add the medication
```
- **modify** TS-CAT-060 (provider / 11 Condition Catalogue) column G
  - old:
```
Three synthetic NDCs
```
  - new:
```
Valid: NDC 00000-0002-30, nitrofurantoin monohydrate/macrocrystals 100 mg capsule (synthetic ScriptSure test record, from the NDC v7 list); unknown: NDC 99999-9999-99
```
- **modify** TS-CAT-060 (provider / 11 Condition Catalogue) column H
  - old:
```
1. Behaviour follows OQ-w4-39
```
  - new:
```
1. Drug name, strength, dosage form, route, package/quantity unit and DEA schedule are filled in from ScriptSure
2. The DEA schedule cannot be edited
3. The unknown NDC shows "NDC not found in ScriptSure." and the medication cannot be added
```

### Q2. How should a missing or discontinued NDC be handled when adding a medication or for an existing one (O12)?

**Answer:** Add: NDC not found shows "NDC not found in ScriptSure." and the medication cannot be added. Existing: an NDC discontinued in ScriptSure is marked "Discontinued", no longer offered in new visits, and the admin is alerted to pick a replacement; prescriptions already sent are unaffected.

- covered already: provider TS-CAT-060 — NDC not found on add (modified under Q1)
- **add** TS-CAT-088 (provider / 11 Condition Catalogue) after TS-CAT-060
  - A: TS-CAT-088
  - B: Medication Library
  - C: Integration
  - D: Verify that a medication whose NDC is discontinued in ScriptSure is marked "Discontinued", is no longer offered in new visits and the admin is alerted, while prescriptions already sent are unaffected
  - E: Cephalexin 500 mg capsule is active for UTI and was prescribed on a sent prescription; its NDC is then marked discontinued in the ScriptSure test environment
  - F: 1. Let the ScriptSure check run ⏎ 2. Open Configuration › Medication library and find cephalexin 500 mg ⏎ 3. Check for the admin alert ⏎ 4. As a patient, start a new UTI visit and open the treatment step ⏎ 5. As the Physician, open the visit with the sent prescription
  - G: Cephalexin 500 mg capsule, NDC 00000-0003-20 (synthetic); Role: Super Admin (project-context Test Credentials); new visit: Clara Whitfield, DOB 1995-08-21, clara.whitfield@example.com; sent prescription: Owen Price, DOB 1987-02-14, owen.price@example.com
  - H: 1. Cephalexin 500 mg shows "Discontinued" in the library ⏎ 2. The admin is alerted to pick a replacement ⏎ 3. The new visit does not offer cephalexin 500 mg ⏎ 4. The sent prescription is unchanged
  - I: P1
  - J: Partially Automatable
  - N: M1

### Q4. Can a deactivated medication be reactivated later, and does it come back with its earlier restrictions and settings?

**Answer:** Yes. Reactivating restores the medication with its earlier strengths, restrictions and condition links; it is offered again only in new visits after publishing.

- **modify** TS-CAT-063 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify the effect of deactivating a medication on submitted visits and whether it can be reactivated once confirmed
```
  - new:
```
Verify that a reactivated medication comes back with its earlier strengths, restrictions and condition links and is offered again only in new visits after publishing
```
- **modify** TS-CAT-063 (provider / 11 Condition Catalogue) column E
  - old:
```
A submitted visit uses the medication
```
  - new:
```
Cephalexin (250 mg and 500 mg) is linked to UTI with a restriction set on a UTI answer option; a submitted visit uses it
```
- **modify** TS-CAT-063 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Deactivate the medication
2. Open the submitted visit as the physician
3. Try to reactivate
```
  - new:
```
1. Deactivate cephalexin and publish
2. Open the submitted visit as the physician
3. Reactivate cephalexin and read its strengths, restriction and condition links
4. Before publishing, start a new UTI visit as a patient
5. Publish and start another new UTI visit
```
- **modify** TS-CAT-063 (provider / 11 Condition Catalogue) column G
  - old:
```
cephalexin on visit V-104620
```
  - new:
```
Cephalexin 250 mg / 500 mg on visit V-104620; new visits: Clara Whitfield, DOB 1995-08-21, clara.whitfield@example.com
```
- **modify** TS-CAT-063 (provider / 11 Condition Catalogue) column H
  - old:
```
1. Behaviour follows OQ-w4-41
```
  - new:
```
1. The submitted visit still shows cephalexin as chosen
2. After reactivation the strengths, the restriction and the UTI link are the same as before deactivation
3. The visit started before publishing does not offer cephalexin
4. After publishing, a new visit offers it again
```

## ECURA-98

### Q1. How does the system know a medication is scheduled: from the ScriptSure record linked by NDC, or a manual flag?

**Answer:** From the ScriptSure record linked by NDC (DEA schedule, not editable); no manual flag. A medication without a linked NDC cannot be added. (Dev Spec §7.4 Ryan Haight Act) Same as ECURA-62 Q1.

- **modify** TS-RUL-022 (provider / 13 Rules Configurations) column F
  - old:
```
1. Open Configuration › Medication library and select Add medication
2. Enter Name, Strength and Form for each Schedule II–V medication and select Add medication
3. Open Configuration › Conditions, select Edit on a condition, and under Medications shown on the website select Add medication and search each
4. Add nitrofurantoin through Add medication
```
  - new:
```
1. Open Configuration › Medication library and select Add medication
2. Look up each Schedule II–V medication by NDC, read the DEA schedule filled in, and select Add medication
3. Open Configuration › Conditions, select Edit on a condition, and under Medications shown on the website select Add medication and search each
4. Look up nitrofurantoin by NDC and add it through Add medication
```
- **modify** TS-RUL-022 (provider / 13 Rules Configurations) column G
  - old:
```
Schedule II oxycodone; III testosterone; IV lorazepam; V pregabalin; control: nitrofurantoin
```
  - new:
```
Schedule II oxycodone; III testosterone; IV lorazepam; V pregabalin (synthetic ScriptSure test NDCs carrying their DEA schedule); control: nitrofurantoin
```
- **modify** TS-RUL-022 (provider / 13 Rules Configurations) column H
  - old:
```
1. Each controlled medication shows "Controlled substances (DEA Schedules II–V) can't be added." and is not saved
2. Nitrofurantoin is added
```
  - new:
```
1. The DEA schedule comes from the ScriptSure record and cannot be edited
2. Each controlled medication shows "Controlled substances (DEA Schedules II–V) can't be added." and is not saved
3. Nitrofurantoin is added
```
- **add** TS-RUL-078 (provider / 13 Rules Configurations) after TS-RUL-022
  - A: TS-RUL-078
  - B: Non-Controlled Only
  - C: Security
  - D: Verify that there is no manual controlled-substance flag and a medication without a linked ScriptSure NDC cannot be added
  - E: Super Admin editing the medication library
  - F: 1. Open Add medication and look for a controlled or schedule switch ⏎ 2. Fill Name, Strength and Form without an NDC and select Add medication ⏎ 3. Send an add request with a schedule value but no NDC directly
  - G: Role: Super Admin (project-context Test Credentials); medication: amoxicillin 500 mg capsule, no NDC entered
  - H: 1. No manual controlled or schedule flag is offered ⏎ 2. The medication cannot be added without a linked NDC ⏎ 3. The direct request is refused and nothing is saved
  - I: P1
  - J: Automatable
  - N: M1

## ECURA-68

### Q4. Which questionnaire steps are built-in and locked, and are the "Allergy checklist" and "Conditional" question types shown in the design wanted?

**Answer:** Built-in, locked steps: eligibility (state, age, sex), allergies, current medications, pregnancy/breastfeeding (where applicable), photos, ID, address, pharmacy, consents, payment (shared reusable questions: Dr. Perez, 23 Nov). No separate "Allergy checklist" type (allergies are the shared step) and no "Conditional" type (any question can carry a show-if rule).

- **modify** TS-FRM-015 (provider / 10 Intake Form Builder) column D
  - old:
```
Verify that built-in shared steps (e.g. eligibility, allergies, pharmacy, payment) are shown in the step list but cannot be edited
```
  - new:
```
Verify that the built-in shared steps (eligibility, allergies, current medications, pregnancy/breastfeeding, photos, ID, address, pharmacy, consents, payment) are shown in the step list and are locked
```
- **modify** TS-FRM-015 (provider / 10 Intake Form Builder) column H
  - old:
```
1. Built-in steps are listed
2. They cannot be edited here
3. Which steps are built-in and locked is TBD — OQ-w3-20
```
  - new:
```
1. The built-in steps are listed: eligibility (state, age, sex), allergies, current medications, pregnancy/breastfeeding (where applicable), photos, ID, address, pharmacy, consents and payment
2. None of them can be edited, moved or deleted here
```
- **modify** TS-FRM-002 (provider / 10 Intake Form Builder) column F
  - old:
```
1. Select "Add question" and fill "Question text", "Help text" and "Short review label"
2. Set "Answer type" to "Single choice" and use "Add option" to add three options
3. Change "Answer type" to "Multiple choice" and delete one option
4. Select "Save draft" and reopen the questionnaire
```
  - new:
```
1. Select "Add question" and fill "Question text", "Help text" and "Short review label"
2. Set "Answer type" to "Single choice" and use "Add option" to add three options
3. Change "Answer type" to "Multiple choice" and delete one option
4. Select "Save draft" and reopen the questionnaire
5. Open the "Answer type" list and read the types offered
```
- **modify** TS-FRM-002 (provider / 10 Intake Form Builder) column H
  - old:
```
1. All fields are saved
2. Single and multiple choice are both available
3. Options can be added and removed
4. Helper text can be left empty
```
  - new:
```
1. All fields are saved
2. Single and multiple choice are both available
3. Options can be added and removed
4. Helper text can be left empty
5. There is no "Allergy checklist" or "Conditional" answer type: allergies are the shared step and any question can carry a show-if rule
```

## ECURA-71

### Q1. Does the preview run the show-if rules and outcomes, or only show the questions?

**Answer:** Questions only: the preview shows the questions in order as patients see them; show-if rules and outcomes are not run (rules are tested on a real test visit). Nothing is saved.

- **modify** TS-FRM-009 (provider / 10 Intake Form Builder) column F
  - old:
```
1. Switch the right panel from "Edit" to "Patient preview"
2. Select each step in the Questions panel and read the preview
```
  - new:
```
1. Switch the right panel from "Edit" to "Patient preview"
2. Select each step in the Questions panel and read the preview
3. In the preview choose an answer that a show-if question depends on and an answer that carries a red-flag outcome
```
- **modify** TS-FRM-009 (provider / 10 Intake Form Builder) column H
  - old:
```
1. The preview shows the draft questions as patients see them
2. Whether show-if rules and outcomes run in the preview is TBD — OQ-w3-24
```
  - new:
```
1. The preview shows the draft questions in order as patients see them
2. Show-if rules and outcomes are not run: the red-flag answer does not end the preview (rules are tested on a real test visit)
```
- covered already: provider TS-FRM-010 — preview creates no visit and stores nothing

## ECURA-92

### Q6. Does the system block a note that names a drug, dosage or quantity, or is this only a writing guideline?

**Answer:** A writing guideline only, not a hard block (substitution notes in the Pharmacy Toolkit name drugs); the 210-character limit stays enforced.

- **modify** TS-ERX-021 (provider / 07 Prescription Management) column D
  - old:
```
Verify how a pharmacy note that names a drug, dose or quantity is handled
```
  - new:
```
Verify that a pharmacy note that names a drug, dose or quantity is saved (writing guideline, not a block) and the 210-character limit still applies
```
- **modify** TS-ERX-021 (provider / 07 Prescription Management) column F
  - old:
```
1. Enter a note naming a drug, a dose and a quantity
2. Try to save
```
  - new:
```
1. Enter a note naming a drug, a dose and a quantity
2. Save it
3. Approve a visit for that condition and read the note on the prescription
4. Enter a 211-character note naming a drug and try to save
```
- **modify** TS-ERX-021 (provider / 07 Prescription Management) column G
  - old:
```
Note: "Dispense 14 tablets of 100 mg"
```
  - new:
```
Note: "If out of stock, nitrofurantoin macrocrystals 100 mg may be substituted. Dispense 14 capsules."; 211-character note (synthetic)
```
- **modify** TS-ERX-021 (provider / 07 Prescription Management) column H
  - old:
```
1. The note follows the agreed rule: blocked, or allowed as an editor guideline (TBD — OQ-w3-15)
2. The rule that the note must never contain a drug name, dosage or quantity is shown to the editor
```
  - new:
```
1. The note naming a drug, dose and quantity is saved and is not blocked
2. The prescription carries the note as saved
3. The 211-character note is not accepted (210-character limit)
```

## ECURA-101

### Q4. Which file types and maximum file size are accepted for the signature image?

**Answer:** PNG or JPG, up to 2 MB (PNG with transparent background recommended); previewed before saving.

- **modify** TS-SET-031 (provider / 09 Settings) column D
  - old:
```
Verify how the signature upload handles an unsupported file type and an oversized image
```
  - new:
```
Verify that the signature upload accepts PNG or JPG up to 2 MB with a preview before saving and refuses other types and larger files
```
- **modify** TS-SET-031 (provider / 09 Settings) column F
  - old:
```
1. Upload a PDF as the signature
2. Upload a very large image
3. Upload a zero-byte file
4. Read the result each time
```
  - new:
```
1. Upload a PNG signature with a transparent background and read the preview before saving
2. Upload a JPG of exactly 2 MB
3. Upload a PDF
4. Upload a JPG just over 2 MB
5. Upload a zero-byte file
```
- **modify** TS-SET-031 (provider / 09 Settings) column G
  - old:
```
Files: signature.pdf, signature-25mb.png, empty.png
```
  - new:
```
Files: signature.png (transparent, 180 KB), signature-2mb.jpg (2.0 MB), signature.pdf, signature-2.1mb.jpg, empty.png
```
- **modify** TS-SET-031 (provider / 09 Settings) column H
  - old:
```
1. Each result is recorded against the agreed file rules (types and size TBD — OQ-w5-02)
2. A rejected file does not replace the stored signature
3. No note is issued with a broken signature image
```
  - new:
```
1. The PNG and the 2 MB JPG are accepted and previewed before saving
2. The PDF, the 2.1 MB JPG and the zero-byte file are refused with the rule shown (PNG or JPG, up to 2 MB)
3. A refused file does not replace the stored signature
```

### Q5. When a clinician's profile changes, do documents already issued keep the details they were issued with, and is the change recorded in the audit log under Configuration?

**Answer:** Yes. Documents already issued keep the details they were issued with; every profile change is recorded in the audit log under Configuration (who, when, old and new values).

- covered already: provider TS-SET-002 — documents issued after the change use the new details
- **add** TS-SET-088 (provider / 09 Settings) after TS-SET-002
  - A: TS-SET-088
  - B: My Profile
  - C: Security
  - D: Verify that each profile change is recorded in the audit log under Configuration with who, when and the old and new values, and documents issued before the change keep their details
  - E: Physician signed in; a work/school note was issued before the change
  - F: 1. Change credentials and upload a new signature image; save ⏎ 2. As Super Admin, open the audit log filtered to Configuration and open the entries ⏎ 3. Download the note issued before the change
  - G: Role: Physician (project-context Test Credentials); credentials MD → MD, FAAFP; signature-a.png → signature-b.png; earlier note for Leo Martins
  - H: 1. The changes are recorded under Configuration with the physician and the time ⏎ 2. The entries show the old and new values (MD → MD, FAAFP; signature replaced) ⏎ 3. The earlier note still shows MD and the earlier signature
  - I: P1
  - J: Partially Automatable
  - N: M1

## ECURA-107

### Q4. Can a disabled user be re-enabled, and if so do they get their earlier role back?

**Answer:** Yes. The Super Admin can re-enable a disabled user, who returns with the same role, licences and settings and signs in again (with 2FA); recorded in the audit log. Users are never deleted.

- **add** TS-SET-089 (provider / 09 Settings) after TS-SET-009
  - A: TS-SET-089
  - B: Team & Access
  - C: Functional
  - D: Verify that a re-enabled user returns with the same role, licences and settings and signs in again with two-factor authentication
  - E: Physician Dr. Samuel Brandt is disabled; before that he had role Physician and licences in Ohio and Michigan
  - F: 1. As Super Admin, open Team & access and re-enable Dr. Brandt ⏎ 2. Read his role, licences and settings ⏎ 3. Sign in as Dr. Brandt with his password ⏎ 4. Look for a delete action on the user
  - G: Role: Super Admin (project-context Test Credentials); Physician: Dr. Samuel Brandt, samuel.brandt@example.com; licences OH, MI
  - H: 1. Status returns to Active with role Physician, licences Ohio and Michigan and his settings unchanged ⏎ 2. He is signed in only after the second-factor code ⏎ 3. The re-enable is recorded in the audit log ⏎ 4. Users cannot be deleted; no delete action is offered
  - I: P1
  - J: Partially Automatable
  - N: M1

### Q5. Are user invites, role changes and disables recorded in the audit log under the Configuration category?

**Answer:** Yes. Invites, resent invites, role changes, disables and re-enables are recorded in the audit log under Configuration (who, when, old and new values).

- **add** TS-SET-090 (provider / 09 Settings) after TS-SET-042
  - A: TS-SET-090
  - B: Team & Access
  - C: Security
  - D: Verify that invites, resent invites, role changes, disables and re-enables are recorded in the audit log under Configuration with who, when and the old and new values
  - E: Super Admin signed in; audit log available
  - F: 1. Invite a Staff user ⏎ 2. Resend her invite ⏎ 3. Change Marcus Bell's role from Staff to Physician ⏎ 4. Disable and then re-enable Rosa Delgado ⏎ 5. Open the audit log filtered to Configuration
  - G: Role: Super Admin (project-context Test Credentials); Staff invite: Tessa Morgan, tessa.morgan@example.com; Marcus Bell (Staff → Physician); Rosa Delgado
  - H: 1. There is one entry for each action under Configuration ⏎ 2. Each entry names the Super Admin and the time ⏎ 3. The role change shows Staff → Physician and the disable and re-enable show Active → Disabled → Active
  - I: P2
  - J: Partially Automatable
  - N: M1

## ECURA-110

### Q4. Refunds are approved by the Super Admin only: does a Physician who is not the Super Admin still see refund requests for their assigned patients in the visit queue?

**Answer:** Yes, view only: a Physician sees refund requests and their status on assigned patients' visits but cannot approve or refuse them (Super Admin only).

- covered already: provider TS-QUE-064 — no Refunds tab for a Physician who is not Super Admin (unchanged: the view-only access is on the visit)
- **add** TS-PAY-045 (provider / 12 Payments) after TS-PAY-044
  - A: TS-PAY-045
  - B: Refund Review
  - C: Security
  - D: Verify that a Physician who is not Super Admin sees refund requests and their status on assigned patients' visits, view only
  - E: Physician (not Super Admin) assigned to both visits; one refund requested and one refunded
  - F: 1. As the Physician, open Owen Castillo's visit and read the refund section ⏎ 2. Look for Approve, Decline or Refund ⏎ 3. Open Grace Huang's visit
  - G: Role: Physician (project-context Test Credentials) ⏎ Requested: Owen Castillo, $39.99, "Duplicate charge"; refunded: Grace Huang, $39.99
  - H: 1. The refund request and its status are shown on the visit ⏎ 2. No approve, decline or refund action is offered (Super Admin only) ⏎ 3. The refunded status is shown on Grace Huang's visit
  - I: P2
  - J: Automatable
  - N: M2

### Q5. Are permissions fixed per role, or set per user with the five switches shown in the design (design only)?

**Answer:** Fixed per role (Super Admin, Physician, Staff) as defined in Q1–Q2; the design's five per-user switches are not used.

- **modify** TS-SET-080 (provider / 09 Settings) column D
  - old:
```
Verify that the Add user Permissions checkboxes can be set per user and the invited member's Access column shows them
```
  - new:
```
Verify that the Add user dialog has no per-user permission switches and the invited member's access follows the fixed role
```
- **modify** TS-SET-080 (provider / 09 Settings) column F
  - old:
```
1. Choose User type "Staff" and fill Contact details
2. Under Permissions tick "Message patients" and "View patient records" only
3. Select "Send invite"
4. Read the new member's Access column
```
  - new:
```
1. Choose User type "Staff" and fill Contact details
2. Look for a Permissions section
3. Select "Send invite"
4. After activation, sign in as the member and compare access with another Staff user
```
- **modify** TS-SET-080 (provider / 09 Settings) column H
  - old:
```
1. The five permissions are listed: Review & decide visits, Message patients, View patient records, Edit catalogue & questionnaires, Manage team & billing
2. Only the ticked permissions are saved
3. The Access column shows the granted permissions instead of "—"
```
  - new:
```
1. No per-user permission switches are offered (no Review & decide visits, Message patients, View patient records, Edit catalogue & questionnaires or Manage team & billing checkboxes)
2. The member gets the fixed Staff access
3. Both Staff users have the same access
```
- **modify** TS-SET-068 (provider / 09 Settings) column D
  - old:
```
Verify that a role with every permission removed and a role with every permission granted both behave correctly
```
  - new:
```
Verify that permissions are fixed per role (Super Admin, Physician, Staff) and cannot be changed on screen or by a direct request
```
- **modify** TS-SET-068 (provider / 09 Settings) column E
  - old:
```
Super admin signed in with the role permissions page open
```
  - new:
```
Super Admin signed in
```
- **modify** TS-SET-068 (provider / 09 Settings) column F
  - old:
```
1. Remove every permission from a test role and save
2. Sign in as a user with that role and note what is reachable
3. Grant every permission to the role and save
4. Sign in again and confirm what is reachable
```
  - new:
```
1. Look in Configuration for a role permissions page or per-role permission switches
2. Send a request to change the Staff role's permissions directly
3. Sign in as Staff and compare access with the agreed Staff permissions
```
- **modify** TS-SET-068 (provider / 09 Settings) column G
  - old:
```
A test role with all permissions off, then all on
```
  - new:
```
Roles: Super Admin, Physician, Staff (project-context Test Credentials)
```
- **modify** TS-SET-068 (provider / 09 Settings) column H
  - old:
```
1. With no permissions the user can sign in but reaches nothing beyond a clear no-permission message, with no blank or broken screens
2. With every permission the user reaches everything the role allows
3. Neither state leaves the account unusable or over-privileged by accident
```
  - new:
```
1. No role permissions page or switches exist
2. The direct change request is refused
3. Staff access matches the fixed Staff permissions
```

## ECURA-119

### Q4. Is the per-licence "Public" switch ("show on the public credentials page") in the design wanted, or are all valid licensed states shown automatically?

**Answer:** No switch. All valid licensed states are shown automatically on the public credentials page; expired states disappear automatically (same as ECURA-158).

- covered already: patient TS-WEB-030, TS-WEB-071 — valid licensed states shown automatically; expired states removed automatically
- **add** TS-SET-091 (provider / 09 Settings) after TS-SET-023
  - A: TS-SET-091
  - B: Licences
  - C: Functional
  - D: Verify that a licence has no Public switch and every valid licensed state shows on the public credentials page automatically
  - E: Super Admin signed in; Dr. Nadia Okafor has a valid Ohio licence and a Texas licence that expired yesterday
  - F: 1. Open Dr. Okafor's licences in Configuration › Eligibility and in Profile & licensure and look for a Public or show-on-credentials switch ⏎ 2. Add a valid Michigan licence and select "Publish" ⏎ 3. Open the public Physician Credentials page
  - G: Role: Super Admin (project-context Test Credentials); Dr. Nadia Okafor, nadia.okafor@example.com; Ohio (valid), Texas (expired), Michigan 4301098765 expires 2028-06-30
  - H: 1. No Public switch is offered on any licence ⏎ 2. Ohio and Michigan show under Dr. Okafor with no extra step ⏎ 3. Texas is not shown
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-122

### Q4. What are the allowed minimum and maximum values for each configurable limit and timer?

**Answer:** Clarification reply window 24 h–168 h; first reminder from 1 h and before the final reminder; final reminder after the first and before the window ends; message window 1–30 days; unreviewed-visit expiry 24 h–7 days. Values outside the range cannot be saved; each field shows its range.

- **modify** TS-SET-027 (provider / 09 Settings) column H
  - old:
```
1. Each value is handled per the agreed allowed range (TBD — OQ-w5-28)
2. A refused value leaves the stored value unchanged
```
  - new:
```
1. 0, -1, abc and 99999 cannot be saved; the allowed range is 24–168 hours
2. The field shows its range and a refused value leaves the stored value unchanged
```
- **modify** TS-SET-063 (provider / 09 Settings) column D
  - old:
```
Verify that the clarification window setting accepts its lowest and highest allowed values
```
  - new:
```
Verify that the clarification reply window accepts 24 and 168 hours and refuses 23 and 169 hours
```
- **modify** TS-SET-063 (provider / 09 Settings) column G
  - old:
```
Window values one below the minimum, at the minimum, at the maximum and one above
```
  - new:
```
Window values 23, 24, 168 and 169 hours
```
- **modify** TS-SET-063 (provider / 09 Settings) column H
  - old:
```
1. Values inside and at the range save and are applied to new clarification requests
2. Values outside are refused with the allowed range shown
3. The window actually applied to a visit matches the saved setting
```
  - new:
```
1. 24 and 168 hours save and are applied to new clarification requests
2. 23 and 169 hours cannot be saved and the field shows its range (24–168 hours)
3. The window applied to a visit matches the saved setting
```
- **add** TS-SET-092 (provider / 09 Settings) after TS-SET-063
  - A: TS-SET-092
  - B: Limits & Timers
  - C: Functional
  - D: Verify the message window (1–30 days) and unreviewed-visit expiry (24 hours–7 days) boundaries
  - E: Super Admin signed in with limits and timers open
  - F: 1. Set the message window to 0, 1, 30 and 31 days, saving each ⏎ 2. Set the unreviewed-visit expiry to 23 hours, 24 hours, 7 days and 7 days + 1 hour, saving each ⏎ 3. Read the range shown with each field
  - G: Role: Super Admin (project-context Test Credentials); message window 0 / 1 / 30 / 31 days; expiry 23 h / 24 h / 168 h / 169 h
  - H: 1. 1 and 30 days save; 0 and 31 days cannot be saved ⏎ 2. 24 hours and 7 days save; 23 hours and 7 days + 1 hour cannot be saved ⏎ 3. Each field shows its range and a refused value leaves the stored value unchanged
  - I: P2
  - J: Automatable
  - N: M1
- **add** TS-SET-093 (provider / 09 Settings) after TS-SET-063
  - A: TS-SET-093
  - B: Limits & Timers
  - C: Functional
  - D: Verify that the first reminder is at least 1 hour and before the final reminder, and the final reminder is after the first and before the reply window ends
  - E: Super Admin signed in; clarification reply window 72 hours with reminders at 24 and 48 hours
  - F: 1. Set the first reminder to 0 hours and save, then 1 hour and save ⏎ 2. Set the first reminder to 48 hours (same as the final) and save ⏎ 3. Set the final reminder to 72 hours (the end of the window) and save ⏎ 4. Set the first reminder to 12 hours and the final to 60 hours and save
  - G: Role: Super Admin (project-context Test Credentials); window 72 h; reminder values 0, 1, 12, 48, 60 and 72 h
  - H: 1. 0 hours cannot be saved; 1 hour saves ⏎ 2. A first reminder that is not before the final reminder cannot be saved ⏎ 3. A final reminder that is not before the end of the window cannot be saved ⏎ 4. 12 and 60 hours save and apply to new clarification requests
  - I: P2
  - J: Automatable
  - N: M1

### Q5. Should the audit entry for a limit or timer change also hold the old and new values?

**Answer:** Yes. The audit entry records who, when, and the old and new values.

- covered already: provider TS-SET-061 — audit entry shows the user, time and old and new value

## ECURA-128

### Q4. Which suggestion chips are shown with the search box?

**Answer:** The 6 most-visited Live conditions (auto-updated) plus "Browse all conditions". Starting set at launch: UTI, Yeast infection, Cold sores, Erectile dysfunction, Acne, Seasonal allergies. Only Live conditions appear.

- **modify** TS-WEB-001 (patient / 01 Website Flow) column H
  - old:
```
Entry shows the question "What brings you in today?", a prominent search bar and suggestion chips; the entry is not a list of condition names.
```
  - new:
```
Entry shows the question "What brings you in today?", a prominent search bar and six suggestion chips plus "Browse all conditions"; the entry is not a list of condition names.
```
- **modify** TS-WEB-004 (patient / 01 Website Flow) column G
  - old:
```
Every chip displayed (chip list TBD — OQ-s1-01)
```
  - new:
```
Launch chips: UTI, Yeast infection, Cold sores, Erectile dysfunction, Acne, Seasonal allergies, plus "Browse all conditions"
```
- **modify** TS-WEB-004 (patient / 01 Website Flow) column H
  - old:
```
Each chip shows its matching condition; no chip leads to an empty or unrelated result.
```
  - new:
```
Each of the six chips shows its matching condition and "Browse all conditions" opens the full list; no chip leads to an empty or unrelated result.
```
- **add** TS-WEB-073 (patient / 01 Website Flow) after TS-WEB-004
  - A: TS-WEB-073
  - B: Search Entry
  - C: Functional
  - D: Suggestion chips show the 6 most-visited Live conditions, update automatically, and never show a condition that is not Live
  - E: Test environment with visit counts that can be seeded; administrator access to take a condition off Live
  - F: 1. Open the home page and read the chips ⏎ 2. Seed visits so Pink eye has more visits than Cold sores and wait for the chips to update ⏎ 3. Take UTI off Live ⏎ 4. Reload the home page ⏎ 5. Restore UTI
  - G: Visitor (no account); conditions UTI, Cold sores, Pink eye
  - H: The launch chips are UTI, Yeast infection, Cold sores, Erectile dysfunction, Acne and Seasonal allergies plus "Browse all conditions"; Pink eye replaces Cold sores without a release; while UTI is not Live it is not a chip and the next most-visited Live condition takes its place.
  - I: P2
  - J: Partially Automatable
  - N: M1

## ECURA-227

### Q4. How does a patient who typed a wrong email at sign-up correct it, given the activation code goes to that email?

**Answer:** The code screen has a "Wrong email? Change it" link: the patient enters the correct email, a new code is sent there and the old code stops working. If they already left, they sign up again with the correct email; an unactivated account expires after 7 days.

- **modify** TS-AUTH-064 (patient / 02 Account & Identity) column H
  - old:
```
The screen says "If an account is waiting for activation, we've sent a new code."; a new code arrives and earlier codes stop working; the new code opens the password step and the patient completes activation unaided. A patient who typed a wrong email repeats the request with the right one.
```
  - new:
```
The screen says "If an account is waiting for activation, we've sent a new code."; a new code arrives and earlier codes stop working; the new code opens the password step and the patient completes activation unaided. A patient who typed a wrong email at sign-up and already left signs up again with the correct email; the unactivated account expires after 7 days.
```
- **add** TS-AUTH-086 (patient / 02 Account & Identity) after TS-AUTH-050
  - A: TS-AUTH-086
  - B: Activation
  - C: Functional
  - D: "Wrong email? Change it" on the code screen sends a new code to the corrected email and the old code stops working
  - E: Account just created with a mistyped email; activation code screen open
  - F: 1. Select "Wrong email? Change it" ⏎ 2. Enter the correct email and submit ⏎ 3. Enter the code sent to the mistyped address ⏎ 4. Enter the new code from the correct inbox
  - G: Daniel Okafor, DOB 1985-09-30, currently in Texas, mobile (512) 555-0187; typed daniel.okafor@exmaple.net, corrected to daniel.okafor@example.net
  - H: A new code is sent to the corrected email; the code sent to the mistyped address is refused; the new code opens the password step and the account uses the corrected email.
  - I: P2
  - J: Automatable
  - N: M1
- **add** TS-AUTH-087 (patient / 02 Account & Identity) after TS-AUTH-064
  - A: TS-AUTH-087
  - B: Activation
  - C: Functional
  - D: An account not activated within 7 days expires
  - E: Two accounts created and left Pending activation; test clock can be advanced
  - F: 1. For the first account, advance the clock to 6 days 23 hours after sign-up, use "Resend activation code" and activate ⏎ 2. For the second account, advance past 7 days and try "Resend activation code" and the last code ⏎ 3. Sign up again with the second account's email
  - G: Jonah Whitaker, DOB 1993-02-11, currently in Ohio, mobile (614) 555-0175, jonah.whitaker@example.com; Leah Brennan, DOB 1990-06-25, currently in Ohio, mobile (614) 555-0168, leah.brennan@example.com (both Pending activation)
  - H: Before 7 days the account can still be activated; after 7 days it has expired: no code activates it and signing up again with the same email starts a new account.
  - I: P2
  - J: Partially Automatable
  - N: M1

## ECURA-228

### Q5. Which file types, maximum size and ID types are accepted: JPG/PNG/HEIC up to 10 MB with driver's licence, passport or state ID (SRS), or JPG/PNG/PDF up to 10 MB with "other reliable forms of ID" (prototypes/design)?

**Answer:** Driver's licence, state ID or passport; JPG, PNG, PDF (and HEIC for phone photos), up to 10 MB. (Dr. Perez's v7 pages: licence, state ID or passport; JPG/PNG/PDF up to 10 MB)

- **modify** TS-IDV-007 (patient / 02 Account & Identity) column D
  - old:
```
ID upload accepts JPG and PNG and enforces the 10 MB size boundary
```
  - new:
```
ID upload accepts a driver's licence, state ID or passport as JPG, PNG, PDF or HEIC and enforces the 10 MB size boundary
```
- **modify** TS-IDV-007 (patient / 02 Account & Identity) column F
  - old:
```
1. Upload a JPG and a PNG
2. Upload images of 9.9 MB, 10.0 MB and 10.1 MB
```
  - new:
```
1. Upload a driver's licence JPG, a state ID PNG, a passport PDF and a HEIC phone photo
2. Upload images of 9.9 MB, 10.0 MB and 10.1 MB
```
- **modify** TS-IDV-007 (patient / 02 Account & Identity) column G
  - old:
```
Synthetic images of the listed sizes
```
  - new:
```
Synthetic driver's licence (JPG), state ID (PNG), passport photo page (PDF), phone photo (HEIC); images of the listed sizes
```
- **modify** TS-IDV-007 (patient / 02 Account & Identity) column H
  - old:
```
JPG and PNG accepted; 9.9 and 10.0 MB accepted; 10.1 MB refused (types/size agreed by SRS and prototypes but still to confirm — OQ-s2-15; HEIC/PDF open).
```
  - new:
```
JPG, PNG, PDF and HEIC are accepted for each ID type; 9.9 and 10.0 MB accepted; 10.1 MB refused.
```
- **modify** TS-IDV-020 (patient / 02 Account & Identity) column G
  - old:
```
Files: notes.pdf, setup.exe, photo.heic and id-front.jpg
```
  - new:
```
Files: notes.docx, setup.exe, photo.gif and id-front.pdf
```
- **modify** TS-IDV-020 (patient / 02 Account & Identity) column H
  - old:
```
Each unsupported file is refused and the allowed types are named on screen. Only the supported image is accepted, so nothing unreadable reaches the Physician in place of an ID.
```
  - new:
```
Each unsupported file is refused and the allowed types (JPG, PNG, PDF, HEIC) are named on screen. Only the supported file is accepted, so nothing unreadable reaches the Physician in place of an ID.
```

## ECURA-250

### Q2. What should be shown if a listed medication's NDC is missing or discontinued in ScriptSure (O12)?

**Answer:** Same as ECURA-62 Q2: a discontinued NDC marks the option "Discontinued" and it is no longer offered in new visits; the admin is alerted to pick a replacement.

- **modify** TS-MED-010 (patient / 05 Medication Management) column D
  - old:
```
A configured medication with no NDC, or discontinued in ScriptSure, is handled on the treatment step
```
  - new:
```
A medication discontinued in ScriptSure is not offered on the treatment step for new visits
```
- **modify** TS-MED-010 (patient / 05 Medication Management) column E
  - old:
```
A CIF medication for a condition has no NDC mapping, or is marked discontinued
```
  - new:
```
A CIF medication for the condition is marked "Discontinued" in the Medication library (its NDC was discontinued in ScriptSure)
```
- **modify** TS-MED-010 (patient / 05 Medication Management) column F
  - old:
```
1. Open the treatment step for that condition
2. Check whether and how the affected medication is shown
```
  - new:
```
1. Start a new visit for that condition and open the treatment step
2. Check whether the discontinued medication is shown
```
- **modify** TS-MED-010 (patient / 05 Medication Management) column G
  - old:
```
Elena Vasquez (synthetic), DOB 1986-07-21, female, currently in Florida, elena.vasquez@example.com, (305) 555-0164 — condition Vaginal yeast infection
```
  - new:
```
Elena Vasquez (synthetic), DOB 1986-07-21, female, currently in Florida, elena.vasquez@example.com, (305) 555-0164 — condition Vaginal yeast infection; fluconazole 150 mg tablet marked Discontinued
```
- **modify** TS-MED-010 (patient / 05 Medication Management) column H
  - old:
```
The behaviour follows the rule Dr. Perez confirms: hidden, greyed or shown (TBD — OQ-s4-02). The patient cannot select a medication that cannot be e-prescribed.
```
  - new:
```
The discontinued medication is not offered and the other options are shown as usual. A medication without an NDC cannot be added to the library, so it never appears. The patient cannot select a medication that cannot be e-prescribed.
```

## ECURA-275

### Q6. Is the National Library of Medicine Clinical Tables conditions lookup approved as the third-party source for condition suggestions?

**Answer:** No. Condition suggestions come only from Ecura's own condition list and search terms (ECURA-59, ECURA-128); no third-party lookup.

- **modify** TS-INTAKE-161 (patient / 04 Condition & Assessment) column H
  - old:
```
Suggestions appear at 2 or more letters, not at 1; a picked suggestion and an own entry (on Enter) are both added; Continue is blocked with no condition and no "No medical conditions"; "No medical conditions" is accepted. The "Medical history" card sits below Current medications.
```
  - new:
```
Suggestions appear at 2 or more letters, not at 1; a picked suggestion and an own entry (on Enter) are both added; Continue is blocked with no condition and no "No medical conditions"; "No medical conditions" is accepted. The "Medical history" card sits below Current medications. Suggestions come only from Ecura's own condition list and search terms; no third-party lookup is called.
```

### Q7. Are the SRS additions "Question n of N", saving answers on each Continue and "None of the above" clearing other choices confirmed? (Resume of an unfinished visit is settled: ECURA-217 Q2.)

**Answer:** Yes, with a progress bar instead of "Question n of N" (show-if rules change the total). Answers are saved on each Continue; "None of the above" clears other choices and vice versa.

- **modify** TS-INTAKE-007 (patient / 04 Condition & Assessment) column H
  - old:
```
Both progress indicators are present and advance with the patient; the step count matches the selected condition (meaning of "changes with condition" TBD — OQ-s3-03). The step count stays consistent when a conditional question is added or removed (the total rises when the calibration question is added and falls when it is removed); whether the total may change mid-form is TBD (OQ-PC-01). The progress bar is horizontal at the top of the screen, showing the current step and overall progress; there is no left-side vertical step navigation (E-1102-09).
```
  - new:
```
Both progress indicators are present and advance with the patient; questionnaire progress is a bar, not "Question n of N", because show-if rules change the total. The progress stays consistent when a conditional question is added or removed (the total rises when the calibration question is added and falls when it is removed). The progress bar is horizontal at the top of the screen, showing the current step and overall progress; there is no left-side vertical step navigation (E-1102-09).
```
- **modify** TS-INTAKE-129 (patient / 04 Condition & Assessment) column H
  - old:
```
The none option and symptom options are mutually exclusive in both directions and can never be submitted together (behaviour from SRS only — open).
```
  - new:
```
The none option and symptom options are mutually exclusive in both directions and can never be submitted together.
```
- covered already: patient TS-PORTAL-109 — answers saved on each Continue and restored (also ECURA-217 Q2)

### Q8. Until Dr. Perez designs the shorter follow-up questionnaire for returning acute patients (O6, A32), do they answer the full CIF again?

**Answer:** No. Returning patients get the v7 Returning Visit questionnaire (all 52 conditions) within 12 months for episodic conditions and within 3 months after the last prescription ends for refills; the full CIF after that. (Dr. Perez, v7 Returning Visit doc, 6 Nov)

- **modify** TS-RET-016 (patient / 04 Condition & Assessment) column D
  - old:
```
Returning patient with a prior visit for the same condition inside the look-back period gets the shorter follow-up questionnaire with allergies and medications pre-filled for confirmation
```
  - new:
```
Returning patient with a prior visit for the same episodic condition within 12 months gets the v7 Returning Visit questionnaire with allergies and medications pre-filled for confirmation
```
- **modify** TS-RET-016 (patient / 04 Condition & Assessment) column E
  - old:
```
Prior UTI visit 2 months ago; look-back configured (value TBD)
```
  - new:
```
Prior UTI visit 2 months ago
```
- **modify** TS-RET-016 (patient / 04 Condition & Assessment) column H
  - old:
```
Shorter questionnaire; allergies, medications, medical conditions and height/weight are pre-filled for confirmation, DOB and sex at birth come from the profile, and pregnancy is never pre-filled.
```
  - new:
```
The v7 Returning Visit questionnaire for UTI is shown instead of the full CIF; allergies, medications, medical conditions and height/weight are pre-filled for confirmation, DOB and sex at birth come from the profile, and pregnancy is never pre-filled.
```
- **modify** TS-RET-017 (patient / 04 Condition & Assessment) column D
  - old:
```
Look-back boundary: prior visit just inside vs just outside the configured period
```
  - new:
```
Returning Visit boundary for an episodic condition: prior visit just inside vs just outside 12 months
```
- **modify** TS-RET-017 (patient / 04 Condition & Assessment) column E
  - old:
```
Look-back set to a test value (e.g. 90 days)
```
  - new:
```
Two patients with a prior UTI visit 12 months − 1 day and 12 months + 1 day ago
```
- **modify** TS-RET-017 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Start a visit with prior visit 89 days ago
2. Start a visit with prior visit 91 days ago
```
  - new:
```
1. Start a UTI visit for the patient whose prior visit was 12 months − 1 day ago
2. Start a UTI visit for the patient whose prior visit was 12 months + 1 day ago
```
- **modify** TS-RET-017 (patient / 04 Condition & Assessment) column G
  - old:
```
Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142
```
  - new:
```
Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142; Clara Whitfield, DOB 1995-08-21, sex at birth Female, currently in Ohio, clara.whitfield@example.com, (614) 555-0193
```
- **modify** TS-RET-017 (patient / 04 Condition & Assessment) column H
  - old:
```
Inside → short questionnaire; outside → full intake. Exact day-90 behaviour TBD — OQ-s3-35.
```
  - new:
```
Inside 12 months → v7 Returning Visit questionnaire; outside → full CIF.
```
- **add** TS-RET-024 (patient / 04 Condition & Assessment) after TS-RET-017
  - A: TS-RET-024
  - B: Recurrence & return visits
  - C: Functional
  - D: Refill condition: the v7 Returning Visit questionnaire is used within 3 months after the last prescription ends, and the full CIF after that
  - E: Two HTN patients whose last Ecura prescription ended 3 months − 1 day and 3 months + 1 day ago; neither at the refill limit
  - F: 1. Start an HTN refill for the patient whose prescription ended 3 months − 1 day ago ⏎ 2. Start an HTN refill for the patient whose prescription ended 3 months + 1 day ago
  - G: Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily (and a clone with the later end date)
  - H: Inside 3 months → v7 Returning Visit questionnaire for hypertension; outside → full CIF.
  - I: P2
  - J: Partially Automatable
  - N: M1

## ECURA-287

### Q4. Is the refill-limit message one per condition (HTN: "your primary care physician"; HLD/thyroid: "your prescribing physician (or endocrinologist)"), and is a visit record created when the limit stops a visit?

**Answer:** One message per condition, from the client prototypes (HTN: "your primary care physician"; HLD/thyroid: "your prescribing physician (or endocrinologist)"), editable per condition. No visit record is created (the check runs at visit start); only an audit entry (date, condition, "refill limit reached"), same as ECURA-141.

- **modify** TS-RET-005 (patient / 04 Condition & Assessment) column H
  - old:
```
Message states the two-per-12-months maximum and directs to the right physician (per-condition text TBD — OQ-s3-31).
```
  - new:
```
Each condition shows its own message stating the two-per-12-months maximum: HTN directs to "your primary care physician"; HLD and hypothyroid direct to "your prescribing physician (or endocrinologist)". The text is editable per condition.
```
- **modify** TS-RET-006 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Start the refill
2. Check for any later step and any payment record
```
  - new:
```
1. Start the refill
2. Check for any later step and any payment record
3. Check the patient's visit list and, as Super Admin, the audit log
```
- **modify** TS-RET-006 (patient / 04 Condition & Assessment) column H
  - old:
```
No charge, no ID/pharmacy/payment step (visit record creation TBD — OQ-s3-31).
```
  - new:
```
No charge and no ID/pharmacy/payment step; no visit record is created (the visit list is unchanged); only an audit entry with the date, the condition and "refill limit reached" is kept.
```

## ECURA-302

### Q2. Which file rules apply: PRD (JPEG/PNG, 10 MB, min 1080 px, blur rejection) or SRS (JPG/PNG/HEIC, 10 MB)?

**Answer:** Same as ECURA-284 Q3: JPG, PNG or HEIC, max 10 MB, with the CIF v7 too-dark/blurry retake check; no minimum pixel size.

- **modify** TS-FUL-031 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Upload each invalid file
```
  - new:
```
1. Upload each invalid file
2. Upload the two control files
```
- **modify** TS-FUL-031 (patient / 04 Condition & Assessment) column G
  - old:
```
Ethan Brooks, DOB 1999-11-08, sex at birth Male, currently in Texas, ethan.brooks@example.com; Design file hint for condition photos: "JPEG, PNG or HEIC · Max 10 MB · At least 1080 px on the shortest side" (rules pending AC-EPIC-FUL-US-007.3 item 4) — also test 10 MB vs 10 MB + 1 KB and 1080 px vs 1079 px on the shortest side
```
  - new:
```
Ethan Brooks, DOB 1999-11-08, sex at birth Male, currently in Texas, ethan.brooks@example.com; invalid: notes.pdf, empty.jpg (0 bytes), acne-big.jpg (10 MB + 1 KB), setup.exe renamed acne.jpg; control: acne-10mb.png (exactly 10 MB), acne-small.heic (1079 px on the shortest side)
```
- **modify** TS-FUL-031 (patient / 04 Condition & Assessment) column H
  - old:
```
Refused with a message, slot stays empty. Exact file rules TBD — OQ-s3-21.
```
  - new:
```
Each invalid file is refused with a message and the slot stays empty; the 10 MB PNG and the 1079 px HEIC are accepted (JPG, PNG or HEIC up to 10 MB; no minimum pixel size).
```
- **modify** TS-INTAKE-151 (patient / 04 Condition & Assessment) column G
  - old:
```
Files: notes.pdf, setup.exe, photo.heic and rash.jpg
```
  - new:
```
Files: notes.pdf, setup.exe, photo.gif and rash.heic
```
- **modify** TS-INTAKE-151 (patient / 04 Condition & Assessment) column H
  - old:
```
Each unsupported file is refused and the allowed types are named on screen. Only the supported image is accepted, so no unopenable attachment reaches the Physician in place of a clinical photo.
```
  - new:
```
Each unsupported file is refused and the allowed types (JPG, PNG, HEIC) are named on screen. The HEIC image is accepted, so no unopenable attachment reaches the Physician in place of a clinical photo.
```
- covered already: patient TS-FUL-092 — too-dark / blurry photo asks for a retake

## ECURA-305

### Q4. Do the General / Clinical format choice and the note template (EPIC-INTAKE-US-009) also apply to an add-on note?

**Answer:** Yes. Same General/Clinical choice, template and date rule as the standalone note (ECURA-303); for an add-on note the condition is taken from the visit automatically.

- **modify** TS-INTAKE-108 (patient / 04 Condition & Assessment) column D
  - old:
```
When a note is chosen, only the date range requested off is asked
```
  - new:
```
When a note is chosen, the absence dates and the General/Clinical format are asked as for a standalone note, and the condition is taken from the visit
```
- **modify** TS-INTAKE-108 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Fill the note step
```
  - new:
```
1. Fill the note step
2. Approve the visit with the note as the Physician and open the note PDF
```
- **modify** TS-INTAKE-108 (patient / 04 Condition & Assessment) column H
  - old:
```
Only the absence dates are asked (format choice — OQ-s3-46).
```
  - new:
```
The note step asks the absence dates (same date rule as the standalone note) and the same General/Clinical choice; the condition is not asked; a Clinical note shows the visit's condition (UTI) and uses the standalone note template.
```

## ECURA-311

### Q2. 117 of 325 red-flag rows in CIF v7 have no Referral Urgency. Which level do they get?

**Answer:** Use the care level from Dr. Perez's v7 New Visit document (6 Nov), which gives a level for every red flag; the 117 blank rows in the Google Doc column are mapped from it. Any row that cannot be matched goes to Dr. Perez as a short list.

- **modify** TS-REF-014 (patient / 04 Condition & Assessment) column H
  - old:
```
1. ER wording (immediate emergency evaluation, including calling 911 when appropriate) 2. Urgent Care wording (nearest urgent care facility, today or within 24 hours) 3. PCP wording (see your primary care provider within 1–2 weeks) 4. ER 5. Urgent Care. (Red flags with no urgency in CIF v7 — open, ECURA-311.)
```
  - new:
```
1. ER wording (immediate emergency evaluation, including calling 911 when appropriate) 2. Urgent Care wording (nearest urgent care facility, today or within 24 hours) 3. PCP wording (see your primary care provider within 1–2 weeks) 4. ER 5. Urgent Care.
```
- **add** TS-REF-052 (patient / 04 Condition & Assessment) after TS-REF-014
  - A: TS-REF-052
  - B: In-Person Care Recommendation
  - C: Functional
  - D: A red flag with no Referral Urgency in the CIF v7 Google Doc uses the care level from Dr. Perez's v7 New Visit document
  - E: Red flags whose Referral Urgency is blank in the CIF v7 Google Doc, taken from the mapped list (one mapped to ER, one to Urgent Care, one to PCP)
  - F: 1. Submit a questionnaire triggering the red flag mapped to ER ⏎ 2. Repeat for the one mapped to Urgent Care ⏎ 3. Repeat for the one mapped to PCP
  - G: Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142
  - H: Each recommendation shows the wording of the level given in the v7 New Visit document (ER, Urgent Care or PCP); no red flag ends without a care level.
  - I: P1
  - J: Manual
  - N: M1

## ECURA-312

### Q3. Where does the consents step sit in the order photos > ID > home address > pharmacy > card?

**Answer:** Photos > ID > home address > pharmacy > consents > card. Consents come just before payment; the payment step summary with "Submit visit" ends the flow (ECURA-269). SMS consent stays in notification preferences (ECURA-268).

- **modify** TS-FUL-019 (patient / 03 Location & Pharmacy) column H
  - old:
```
Home address is asked once, in the order photos → ID → home address → pharmacy → card (Dr. Perez email 28-Oct; CIF v7).
```
  - new:
```
Home address is asked once, in the order photos → ID → home address → pharmacy → consents → card (Dr. Perez email 28-Oct; CIF v7).
```
- **modify** TS-INTAKE-026 (patient / 04 Condition & Assessment) column H
  - old:
```
Acne: photos → ID → home address → pharmacy → card. UTI: ID → home address → pharmacy → card (no photo step). Placement of consents TBD — OQ-s3-11.
```
  - new:
```
Acne: photos → ID → home address → pharmacy → consents → card. UTI: ID → home address → pharmacy → consents → card (no photo step).
```
- **modify** TS-FUL-036 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
The consent step appears after the questions and before "Submit questionnaire"; screening runs on submit, and payment plus the final submission to the physician come only after screening passes (E-1028-10).
```
  - new:
```
The consent step comes after the pharmacy step and just before the card step; the payment step summary with "Submit visit" ends the flow. SMS consent is not on this step (notification preferences).
```
- **modify** TS-PAY-062 (patient / 08 Payment Processing) column H
  - old:
```
On both visit types the order is photos (where required) > ID > home address > pharmacy > card, after the questionnaire is accepted; "Submit visit" on the payment step is the final submission and no card is asked for before screening passes.
```
  - new:
```
On both visit types the order is photos (where required) > ID > home address > pharmacy > consents > card, after the questionnaire is accepted; "Submit visit" on the payment step is the final submission and no card is asked for before screening passes.
```
