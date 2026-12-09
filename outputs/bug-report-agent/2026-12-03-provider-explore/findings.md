# Provider Portal exploratory test — 2026-12-03

- **Environment:** QA — https://provider.qa.ecurahealth.com · role Super Admin (`TEST_ADMIN_*`)
- **Test data source:** Complete CIF v7 (2026-12-01) → *Angular cheilitis* (Introduction, Questionnaire, Medications)
- **Screenshots:** `shots/`

## Data added to QA

| Area | What was added |
|---|---|
| Conditions | **Angular cheilitis** in new category **Skin & Mouth Care** · $39.99 · Coming soon · **Published** · photos required (4 CIF views) · CIF intro as description · synonyms: cracked mouth corners, perleche, sores at corners of mouth · 6 CIF medications attached |
| Medication library | Clotrimazole 1% cream · Nystatin 100,000 units/g cream · Hydrocortisone 1% cream · Triamcinolone 0.025% cream · Mupirocin 2% ointment · Nystatin / triamcinolone (Mycolog-II) cream. Test rows **deactivated**: `clotrimazole` (duplicate), `Alprazolam` (controlled-substance test) |
| Questionnaire (draft v0.1, not published) | 6 CIF health questions with flags: corner symptoms (None → Red, exclusive), severe signs (spreading redness / swelling → Red), other sores (→ Yellow), lip licking, dentures, risk factors (Diabetes / Weakened immune system → hide Hydrocortisone, Triamcinolone, Mycolog-II) |
| Rejection library | Angular cheilitis: *Inconsistent symptoms* (Clinical judgment, Primary care) · *Severe symptoms* (Safety concern, Urgent care) |

## Bugs

| # | Severity | Title | Steps | Expected | Actual | Evidence |
|---|---|---|---|---|---|---|
| B1 | **High** | Controlled-substance block is UI-only; the API accepts scheduled drugs | 1. As Super Admin, POST `/api/v1/config/medications` with `{"name":"Alprazolam","strength":"0.5 mg","form":"Tablet",…}` 2. Open Conditions › Angular cheilitis › Add medication 3. Pick Alprazolam › Save draft | API rejects scheduled drugs (II–V) as the UI does ("Controlled substances can't be added to the catalogue"); condition cannot carry them ("Scheduled drugs (Schedules II–V) are blocked in every phase") | API returns **201**; Alprazolam appears in the library and in the condition's medication picker; condition draft saves (PUT 200) with Alprazolam attached | uuid `5b494398-…` (now deactivated) |
| B2 | Medium | Duplicate medication accepted in the Medication library | Medication library › Add medication › Name `clotrimazole`, Strength `1%`, Form Cream (Clotrimazole 1% Cream already exists) › Add | "already exists" error (as Conditions and Categories do, case-insensitive) | Saved (201). Two identical "Clotrimazole 1% · Cream" rows, both offered in the condition picker | `shots/05-cond-addmed.png` |
| B3 | Medium | Restrict medication shows "No medications on this condition yet" for an unpublished condition that has medications | 1. Attach 6 medications to a condition, Save draft (do not publish) 2. Questionnaires › condition › question › Restrict medication › Select medication | Draft medications are listed (or a message: "Publish the condition to restrict its medications") | "No medications on this condition yet"; save fails with "Select a medication". Works only after the condition is published | `shots/10-invalid.png` |
| B4 | Medium | Red-flag outcome does not match CIF v7 / client decision | Questionnaire editor › any answer option › outcome dropdown | Red flag = automatic rejection; the patient goes to the referral screen and is not charged (CIF v7 Legend §2; Dr. Perez 2026-11-23) | Red flag described as "Proceeds; flagged for priority physician review" | `shots/08-after-save.png` |
| B5 | Medium | Clinical photos switched on, but the questionnaire has no photo step | Conditions › Angular cheilitis › switch on Clinical photos required › add 4 photos › Save/Publish › open the questionnaire | Photo step listed ("Adds the photo step, with per-view instructions, to the intake"); CIF puts it after "Analyze questionnaire" | No photo step among the 12–18 steps (draft and after publish) | `shots/07-qeditor.png` |
| B6 | Low | Questions count on the category list doesn't match the editor | Questionnaires › Skin & Mouth Care | Built-in count matches the editor (11 built-in + 1 default) | "0 + 5 built-in", while the editor shows 12 steps (11 built-in) | — |
| B7 | Low | Duplicate restriction accepted | Restrict medication › add Hydrocortisone twice on the same option › Save draft | Medication already restricted for this option is disabled, or validation error | Saved silently | — |
| B8 | Low | Form list doesn't match the agreed forms catalogue | Medication library › Add medication › Form | 27 forms in 3 groups (By mouth / On the skin / Other), admin can add (Dr. Perez 2026-11-23) | 40 ungrouped forms, overlapping (Patch / Transdermal patch; Suppository / Rectal / Vaginal suppository; "Cream or ointment"; "Gel or cream"; Oral granules / packet); no "add form" | — |
| B9 | Low | No upper limit on condition price | Condition edit › Price `99999999` | Validation of a sensible maximum | Accepted, no error | — |
| B10 | Low | Misleading recurrence-limit error | Condition edit › Recurrence limit `-2` visits in `0` months | "Enter a whole number greater than 0" | "Enter the number of visits and the months, or leave both empty" while both are filled | — |
| B11 | Low (a11y) | Divider exposed as an empty option | Add condition › Category dropdown | Divider not announced (`role="separator"` / `presentation`) | `<hr role="option">` → empty option read by screen readers | — |
| B12 | Low (a11y) | Profile menu items have no menu roles | Header › profile button | Account / Team & users / Sign out exposed as `menuitem` | No role, so not announced as menu items | — |
| B13 | Low (to recheck) | Medication status not refreshed after deactivate | Medication library › Deactivate two rows in a row | Row shows Inactive immediately | Second row still "Active" until page reload (PUT status 200) | — |

## Gaps vs CIF v7 (no UI to configure — likely not built yet, confirm before raising)

- No follow-up / show-if logic (e.g. pregnancy question for Female, denture follow-ups, pain rating after "Severe pain").
- No 0–10 pain-scale, free-text, date or file-upload answer types.
- No per-option referral urgency (ER / Urgent Care / PCP / **Redirect**); Rejection library uses ED / Urgent care / Primary care / Specialist / **OB/GYN** (CIF says no separate OB level, needs Redirect).
- Answer options can't link to a rejection reason, clinical note, patient-facing warning, or End-of-Visit-Summary note.
- No Allergy flag outcome (CIF Legend §5).
- Deactivate medication has no confirmation.

## Works as expected (checked)

Required-field and whitespace validation (Add condition, Add medication) · duplicate condition / category names blocked case-insensitively (409) · synonyms de-duplicated case-insensitively · price rejects 0, negative, text, 3 decimals · refills limited to 0–11 (UI and API) · controlled-substance blocklist in the UI (Alprazolam, Xanax, Zolpidem, Ambien, Tramadol, Phentermine, Pregabalin, Modafinil) · condition draft/publish with confirmation and audit-log toast · exclusive "None of the above" clears other boxes in Patient preview · questionnaire draft persists after reload · Hide / Gray out restrictions save after publish.
