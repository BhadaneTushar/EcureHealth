# Sprint 2 — A (decided) + B (client source) answers for one approval

| Story | Q | Class | Proposed answer |
|---|---|---|---|
| ECURA-116 | 5 | A | Yes. Same email with a new code; earlier codes stop working. Same as ECURA-227 Q3. |
| ECURA-344 | 3 | A | Name, DOB, phone, email, address, pharmacy, visit status/dates, condition name, admin/support messages and payment status. No questionnaire answers, photos, ID images, prescriptions or clinical notes. Same as ECURA-110 Q2. |
| ECURA-345 | 1 | B | Each flag is shown; the highest severity sets the row highlight. "Where a case carries multiple flags, all of them are shown... no flag is collapsed or hidden behind another." (Requirements Summary) |
| ECURA-345 | 2 | A | Only after the physician uses "Reopen for correction" and the patient resubmits. Otherwise a red-flag visit is saved, flagged and declined at submit and is listed under Referred, not Pending review. |
| ECURA-348 | 2 | A | The Super Admin sees the tab and approves or declines refunds. Staff can see refund requests but not decide them. A Physician who is not Super Admin does not see it. Same as ECURA-110 Q2. |
| ECURA-351 | 2 | A | Not at launch: one physician (Dr. Perez) decides every case and Staff cannot decide visits. Concurrent review comes with multi-physician routing (deferred). |
| ECURA-353 | 2 | B | Charge at approval, then transmit; retry once automatically; if it still fails, the physician resends, changes the pharmacy or cancels, and an unresolved failure is refunded in full. "A full refund of $39.99 should generally be provided for... unresolved prescription transmission failures" (Questions Sheet R5) |
| ECURA-353 | 4 | B | Live updates without reload, with a 30-second polling fallback. "Queue refreshes without page reload (websocket or polling at 30-second intervals)" (Dev Spec §3.1) |
| ECURA-360 | 3 | A | Confirmed: no questionnaire answers, photos, ID images, prescriptions or clinical notes. Staff see name, DOB, phone, email, address, pharmacy, visit status/dates, condition name, admin messages and payment status. Same as ECURA-110 Q2. |
| ECURA-363 | 1 | A | Yes. Staff cannot see questionnaire answers. |
| ECURA-366 | 1 | B | Carried forward: the profile list is shown and confirmed at each visit and updates are saved back. "Stored allergies are pre-loaded into the CIF allergy step... Updates are saved to the profile after submission" (CIF v7) |
| ECURA-369 | 1 | B | Plain language: Treated, Clarification requested, Referred, Not treated, plus In review for an open visit. "outcome (treated / clarification requested / referred). Outcome must be plain language" (Requirements Summary) |
| ECURA-372 | 1 | B | From the CIF row's Clinical Notes column; rows with no note show the answer and flag only. "The dashboard should display the corresponding 'Clinician Note'" (CIF v7 Legend) |
| ECURA-380 | 1 | A | $39.99 for New Visit and Bridge Refill. Same as ECURA-168 Q2. |
| ECURA-380 | 3 | A | No. Staff cannot see prescriptions or take prescribing actions. |
| ECURA-382 | 2 | B | In the Reject dialog, as an editable field pre-filled from the library (design gap). "the applicable message from the Rejection Response Library already populated in an editable field" (Requirements Summary) |
| ECURA-382 | 4 | A | Replace it with "If you have questions, you can send me a message from your patient portal by choosing a message topic." Same as ECURA-89 Q2. |
| ECURA-382 | 5 | B | "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps." It already carries no condition or medication. (Dev Spec §3.4) |
| ECURA-383 | 1 | B | ER, Urgent Care and PCP. No Redirect, OB/GYN or Specialist level; pregnancy uses PCP with "or OB/midwife". "For pregnancy rejections... use PCP and add 'or OB/midwife'... We don't need a separate OB level." (CIF v7 Legend) |
| ECURA-383 | 2 | B | Template B5 for ER and Urgent Care, and B4 wording for PCP, with an optional physician note. "B5. Referred for in-person care... physician selects urgency" (New Auto-Response Templates) |
| ECURA-383 | 3 | B | Template B5 text as the email. (New Auto-Response Templates) |
| ECURA-384 | 1 | B | One checkbox. "A single checkbox the physician must check before any action button is enabled." (Dev Spec §3.2) |
| ECURA-384 | 2 | B | "I have reviewed this patient's responses, allergies, medications, medical history, pregnancy status, state eligibility, and identity verification — and I confirm this visit is appropriate for asynchronous treatment." (Dev Spec §3.2) |
| ECURA-385 | 1 | B | The Clinical Notes text on each CIF v7 red-flag row; rows without a note go to Dr. Perez to fill. "A pre-written clinical note (provided in the CIF) must be auto-populated in the 'Internal Physician Notes' section" (CIF v7 Legend) |
| ECURA-385 | 2 | A | The stored signature image; no per-decision signature pad. |
| ECURA-386 | 5 | A | No. Staff cannot see clinical notes. |
| ECURA-387 | 3 | A | No. The note add-on is charged only when the note is issued. Same as ECURA-305 Q2. |
| ECURA-388 | 2 | A | Yes. The prescription is sent and the note shows "Declined" with the reason; the note add-on is not charged. Same as ECURA-330 Q2 / ECURA-305 Q2. |
| ECURA-390 | 1 | B | No mandatory review. They are saved and flagged for her record in the Referred list. "Please also save the visit and flag it in my dashboard so I have a record" (Dr. Perez, Questions Sheet R40) |
| ECURA-390 | 2 | A | In scope, limited: on any declined red-flag visit the physician may "Reopen for correction"; the patient corrects and resubmits, normal review follows, charged only if approved. She can start it herself after reviewing; a patient request arrives through a structured message topic. Same as ECURA-77 Q2. |
| ECURA-390 | 3 | A | No. They are clinical and Staff do not see clinical messages. |
| ECURA-390 | 4 | A | Yes. A Physician decides visits for assigned patients. At launch Dr. Perez is the only physician. |
| ECURA-391 | 6 | A | No. A Physician has no analytics or ledger access; only the Super Admin sees revenue. |
| ECURA-392 | 1 | A | No. The Dashboard is Super Admin only; the actor changes to Super Admin. |
| ECURA-394 | 1 | A | Through "Reopen for correction" (limited option). Same as ECURA-77 Q2. |
| ECURA-394 | 2 | B | Referred. "The patient sees a clear clinical explanation and a referral, not a system error — and is never charged." (Requirements Summary) |
| ECURA-395 | 3 | B | ER, Urgent Care and PCP, the same as the Refer dialog. Same as ECURA-383 Q1. (CIF v7 Legend) |
| ECURA-398 | 1 | B | From CIF v7, which carries the pregnancy-dependent hidden options per condition. "Pregnancy-dependent rules (rejections and hidden options) re-run on the updated status" (CIF v7) |
| ECURA-398 | 2 | B | Only as written in each condition's CIF; never inferred across conditions. "which is which is defined per condition in the CIF Library" (Requirements Summary) |
| ECURA-399 | 1 | A | No age-specific dosing. Age logic is done as option or flag rules (e.g. ED 65+ sildenafil 25 mg). Same as ECURA-74 Q2. |
| ECURA-400 | 2 | A | A refill red flag works like any red flag: In-Person Care Recommendation at submit, saved and flagged, not charged. Other Dev Spec refill chips reach the physician as yellow flags. |
| ECURA-401 | 1 | A | Both: the system stops a third bridge refill for the same condition at visit start, and the physician can still use template C3 for edge cases. Same as ECURA-287 Q1. |
| ECURA-401 | 2 | A | Bridge refills only; "similar" means the same refill condition. Acute conditions use the CIF v7 recurrence flags instead. Same as ECURA-56 Q2. |
| ECURA-401 | 3 | A | Rolling 12 months from each approved refill; only approved refills count. Same as ECURA-287 Q2/Q3. |
| ECURA-402 | 1 | B | Yes, optional: for hypertension, uploading a BMP image unlocks the 90-day supply; other labs are self-reported. Same as ECURA-285 Q2. (Dr. Perez email 28-Oct) |
| ECURA-404 | 1 | B | Medication, strength (from the Medication Library), directions, quantity, refills and duration. "Before transmission, prescriptions should be directly editable." (Dr. Perez, Questions Sheet R29; Dev Spec: "Physician can edit medication, sig, quantity, refills") |
| ECURA-405 | 1 | B | Optional; the system does not enforce it. "the clinician should be able to request clarification before approving the visit... No additional patient confirmation step should be required" (Dr. Perez, Questions Sheet R30) |
| ECURA-407 | 1 | A | No. No 2FA or re-authentication before approving a prescription. |
| ECURA-407 | 2 | A | Yes. Transmission is blocked when the patient's state has no active licence. Same as ECURA-119 Q1. |
| ECURA-409 | 5 | B | Yes. Charge at approval, then transmit; an unresolved failure is refunded in full. "A full refund... for duplicate charges, unresolved prescription transmission failures" (Questions Sheet R5) |
| ECURA-410 | 1 | B | Editable per condition in Configuration. "editable by Ecura through an admin interface... pharmacy note text per condition" (Requirements Summary §6) |
| ECURA-410 | 2 | A | Super Admin only. |
| ECURA-411 | 4 | B | Yes. SMS: "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details." (client prototype) |
| ECURA-412 | 1 | A | Request by message; no self-service change after submission. Same as ECURA-242 Q1. |
| ECURA-416 | 2 | B | Those the Messaging Reference marks priority, e.g. side effect – rash. "Side effect — rash... ESCALATE (PRIORITY)" (Messaging Reference §1) |
| ECURA-416 | 3 | A | Only admin/support threads (payment, pharmacy, technical), not clinical ones. Same as ECURA-110 Q2. |
| ECURA-418 | 2 | B | Messaging opens at submission; the 7 days count from approval. "After the visit has been approved" (Dr. Perez, call 2026-10-26); "as soon as they submit... they can send you the message" (call 2026-10-29) |
| ECURA-419 | 3 | B | In the portal, with an SMS that carries no details. "I understand my physician may send me follow-up questions through my patient portal" (CIF v7); SMS "Your Ecura Health physician has a follow-up question about your visit. Log in to your portal to respond." (Dev Spec §3.4) |
| ECURA-420 | 2 | B | Day 1–2, or the condition's own branch where given. "Symptoms not improving — Day 1–2 — INTAKE-ROUTED — expected timeline" (Messaging Reference §1) |
| ECURA-420 | 3 | B | Auto-reply (intake-routed) with expected-side-effect education. "Side effect — orange/red urine — Pyridium prescribed — INTAKE-ROUTED" (Messaging Reference §1) |
| ECURA-420 | 4 | A | Only a notification: the pre-written reply is sent, the physician is notified and the thread locks. Only escalate routes go to the physician queue. Same as ECURA-92 Q1. |
| ECURA-421 | 3 | A | Super Admin only. |
| ECURA-422 | 1 | A | Yes. Hard stops create no visit and keep only an audit entry; red-flag visits are saved and flagged. Same as ECURA-141 Q1. |
| ECURA-423 | 1 | A | Notified only; only escalate routes go to the physician queue. Same as ECURA-92 Q1. |
| ECURA-423 | 3 | B | Monthly random sample of intake-routed threads, at least 10% or 20 threads; each marked Correct or Error with a note. "Reviewing a random sample of intake-routed threads monthly (minimum 10% of volume or 20 threads, whichever is greater)" (Messaging Reference §5) |
| ECURA-425 | 1 | A | 7 days a week. Same as ECURA-113 Q2. |
| ECURA-428 | 2 | B | Duplicate charges, unresolved prescription transmission failures, other errors that stop delivery. (Dr. Perez, Questions Sheet R5) |
| ECURA-428 | 4 | A | Super Admin only. Same as ECURA-110 Q2. |
| ECURA-429 | 2 | A | The Super Admin; the story actor changes to Super Admin. |
| ECURA-431 | 2 | A | Yes, the price shown when the visit started. |
| ECURA-432 | 1 | B | Duplicate charge, Unresolved prescription transmission failure, Other error preventing delivery, plus Other with a note. (Dr. Perez, Questions Sheet R5) |
| ECURA-432 | 4 | A | Super Admin only. Same as ECURA-110 Q2. |
| ECURA-436 | 1 | B | Permanent. "Permanent — never purged. Audit log is the legal paper trail." (Dev Spec §7.2) |
| ECURA-440 | 2 | B | Messaging opens at submission; the 7 days count from approval. Same as ECURA-418 Q2. (Dr. Perez, calls 2026-10-26 and 2026-10-29) |
| ECURA-440 | 3 | B | Within 2 hours during review hours. "Reviewing all escalation threads within 2 hours of physician notification during operating hours" (Messaging Reference §5) |
| ECURA-443 | 1 | A | After the questionnaire is accepted: photos > ID > home address > pharmacy > card; the payment step's "Submit visit" is the final submission. Same as ECURA-245 Q1 / ECURA-269 Q1. |
| ECURA-443 | 2 | B | Saved card, no hold; the charge runs on approval. "no pre-authorization hold that reads as a charge to the patient" (Requirements Summary) |
| ECURA-443 | 4 | A | $39.99. Same as ECURA-168 Q2. |
| ECURA-447 | 1 | B | Duplicate charge, unresolved prescription transmission failure, other error that stops delivery; Dr. Perez may add scenarios later. (Dr. Perez, Questions Sheet R5) |
| ECURA-448 | 3 | A | 7am–1am ET, 7 days a week. Same as ECURA-113 Q2. |
| ECURA-449 | 2 | A | No. CIF v7 rows are built as written until Dr. Perez approves them. Same as ECURA-275 Q2/Q3. |
| ECURA-450 | 1 | A | "New Visit", "Bridge Refill" and "Work or School Note". Same as ECURA-149 Q1. |
| ECURA-453 | 1 | A | A maps/places API around the device location; if denied, ask for a ZIP; with no ZIP, show the recommendation without a list. Same as ECURA-150 Q2. |
| ECURA-453 | 2 | B | ER, Urgent Care and PCP; no Specialist. (CIF v7 Legend, Referral urgency) |
| ECURA-453 | 3 | B | No trigger or criteria; only the physician's own note if she adds one. "The document must NOT disclose the specific red flag, questionnaire response, or exclusion criteria" (Dr. Perez, Questions Sheet R33) |
| ECURA-454 | 1 | B | Yes. "there should also be downloadable as a PDF in the portal" (Dr. Perez, Questions Sheet R33, newer and higher) |
| ECURA-455 | 1 | B | Shown and confirmed: allergies, medications, medical conditions, height/weight; from the profile: DOB, sex at birth; asked fresh: pregnancy/breastfeeding. ID reused for 2 years (ECURA-228 Q3); preferred pharmacy and default card pre-selected. (CIF v7 engine rows) |
| ECURA-458 | 2 | B | A structured message topic, with a confirmation step. "Patient selects 'Cancel my visit' before a physician decision." (New Auto-Response Templates D2) |
| ECURA-459 | 1 | B | Messaging opens at submission; the 7 days count from approval. Same as ECURA-418 Q2. (Dr. Perez, calls 2026-10-26 and 2026-10-29) |
| ECURA-460 | 2 | A | The combined total is shown when the note is added; the note part is charged only when the note is issued, the visit fee only on approval. Same as ECURA-330 Q3 / ECURA-305 Q2. |
| ECURA-463 | 2 | B | "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps." (Dev Spec §3.4; it already carries no details) |
| ECURA-464 | 1 | A | $39.99. Same as ECURA-168 Q2. |
| ECURA-464 | 3 | B | Yes, as Dr. Perez's templates do; the no-PHI rule applies to SMS. "Your physician has reviewed your visit for {condition_name}" (New Auto-Response Templates B4) |
| ECURA-464 | 4 | B | Attached to the approval notification and in the portal. "viewable and downloadable from the visit record and attached to the approval notification" (Requirements Summary) |
| ECURA-465 | 1 | B | Yes. "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details." Same as ECURA-411 Q4. (client prototype) |
| ECURA-466 | 1 | A | In notification preferences at account activation (editable in the profile), optional. A patient choosing SMS for 2FA must turn SMS consent on. Same as ECURA-268 Q3. |
| ECURA-467 | 1 | A | 7 days a week. Same as ECURA-113 Q2. |
| ECURA-467 | 3 | B | Yes. Rename it (e.g. `intake_routed`) with the description "Answered by an intake-routed template; physician notified". "'System handled without physician'... PROHIBITED in all patient-facing communications and in all internal documentation" (Messaging Reference §5) |
| ECURA-470 | 2 | B | Allergies, medications, medical conditions, height/weight (confirmed), DOB and sex at birth (from profile); pregnancy never. (CIF v7 engine rows) |
| ECURA-470 | 3 | B | Yes. "shared interaction rules re-run on the confirmed list"; "BMI and weight-based rules re-run on the confirmed weight" (CIF v7) |
| ECURA-471 | 3 | B | Full fee, charged only on approval. "Flat, charged on approval only... no discounted return-visit pricing." (Requirements Summary) |
| ECURA-476 | 2 | B | Yes, as a prior version. "Store in S3 with versioning enabled. Do not allow direct deletion from UI." (Dev Spec §7.2) |
| ECURA-477 | 1 | B | "Encrypted and processed securely. Ecura Health does not store your card number." (client prototype) |
| ECURA-477 | 3 | B | No hold. Same as ECURA-443 Q2. "no pre-authorization hold that reads as a charge to the patient" (Requirements Summary) |
| ECURA-478 | 1 | A | Physician: decides, prescribes and messages for assigned patients; no questionnaire editing, analytics, ledger, configuration or team management. Staff: no questionnaire answers, photos, ID images, prescriptions or clinical notes. Super Admin: everything. Same as ECURA-110 Q1/Q2. |
| ECURA-478 | 2 | A | Only assigned patients. At launch every patient is assigned to Dr. Perez; assignment rules come with multi-physician routing (deferred). |
| ECURA-482 | 1 | B | "Several days (1)" and "More than half the days (2)". (CIF v7 PHQ-2/GAD-2 rows) |
| ECURA-482 | 3 | B | PCP, with 988 if thoughts of self-harm. (CIF v7 PHQ-2/GAD-2 rows, Referral urgency) |
| ECURA-485 | 1 | B | Yes (design gap). "Allergy Flags should be displayed in a dedicated Allergy Review section" (CIF v7 Legend) |
