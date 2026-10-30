# Remaining-source gap check — 2026-10-29

**Sheet compared:** user-story sheet export `../2026-10-29-emr-gaps/user-stories.md` (after the CIF and EMR Dev Spec updates).
**Sources:**
- CORR — `Corrections to the Auto-Response Template Library (1).pdf` (7 pp, Erica Perez, 27-Oct-2026). New since the last run.
- NEW — `Ecura Health — New Auto-Response Templates.pdf` (12 pp, Erica Perez, 27-Oct-2026). New since the last run.
- RRL — `digests/rejection-response-library.md` read in full (plus .docx cell shading).
- MSG — `digests/messaging-system-reference.md`; PTK — `digests/pharmacy-toolkit.md`.

**Authority:** CORR and NEW are written instruction from Dr. Perez, so they outrank the Messaging System Reference.
**Verified in the main session against the PDF text:** CORR p1 document-wide rules 1–5; NEW review hours, variables, open items, D2 "Cancel my visit" `[only if cancellation is allowed]`, D7 "Send my records" (p12), "No physician action needed" (AUTO-SEND definition); RRL "too soon to prescribe an additional course", "If you need a refill, please contact us and we can process that directly", `[REPLY]` in every message.

## Proposed sheet changes

### Stories
| # | Op | ID | Proposed wording | Source |
|---|---|---|---|---|
| S1 | New | EPIC-MSG-US-012 | As a Physician, I should be able to see every emergency stop a patient reaches in messaging recorded in the visit record and flagged on my dashboard, so that I can follow up at my next review. | CORR p1 #2 |
| S2 | New | EPIC-CFG-US-016 | As a Physician, I should be able to set my review hours and mark days as closed, so that patients are told when their visit or message will be reviewed. | NEW p1–3 (review_hours, A3) |
| S3 | Modify | EPIC-MSG-US-009 | As a Patient, I should be able to reopen an unresolved concern or start a new visit from a closed thread, so that I can still get help in a structured way. | CORR p1 #4 |
| S4 | Modify (notes) | EPIC-MSG-US-004 | Notes: "Superseded in part: patient must be able to reopen an unresolved concern; a holding message does not close a physician-review item (CORR #4)" | CORR p1 #4 |
| S5 | New (TBD) | EPIC-PORTAL-US-010 | As a Patient, I should be able to cancel my visit before the Physician decides, so that I am not charged for care I no longer need. | NEW D2 p9 |
| S6 | New | EPIC-MSG-US-013 | As a Patient, I should be able to ask for my records to be sent to another clinician, so that my other providers have a record of my Ecura care. | NEW D7 p12 |
| S7 | New | EPIC-CDS-US-006 | As a Physician, I should be able to see an alert when the patient has an active or recent Ecura prescription for the same condition, so that I do not issue a duplicate or overlapping prescription. | RRL — 41 duplicate-therapy rows |
| S8 | New | EPIC-CFG-US-017 | As an Administrator, I should be able to add only non-controlled medications to a condition's medication list, so that no controlled substance is ever offered or prescribed. | EMR Dev Spec §7.4; Requirements Summary |
| S9 | Modify (notes) | EPIC-QUEUE-US-004, EPIC-PORTAL-US-002 | Notes: replace the 2 h vs 24 h conflict with "Review time shown as {review_eta} from review hours 7am–1am ET; new visits 2-hour target; follow-up messages TBD (CORR #5)" | CORR p1 #5 |

### Discussion Points (new rows, "To clarify")
| DP | Module | Point to discuss | Source |
|---|---|---|---|
| 52 | Review hours | Which days do the 7am–1am ET review hours apply? | NEW p2 open item |
| 53 | Visit Management | How long does an unreviewed visit wait before it expires? | NEW p2 open item |
| 54 | Visit Management | Can patients cancel a waiting visit (EPIC-PORTAL-US-010)? | NEW p2, D2 |
| 55 | Notifications | Visit-status emails: use the built ones or the Part B wording, and may they name the condition, medication and pharmacy (no-PHI rule)? | NEW p2–6 |
| 56 | Messaging | What review-time target applies to follow-up messages? | CORR #5 "[to be decided]" |
| 57 | Messaging | AUTO-SEND: the new templates say "No physician action needed"; the Messaging Reference says the physician is notified of every determination and can override it. Which applies? | NEW p1 vs MSG §1, §5 |
| 58 | Refills | Refill by message: the Rejection Library says "contact us and we can process that directly" and the Messaging Reference escalates chronic refills, but refills are new visits. Which path? | RRL (10 rows); MSG §1 / U-6 |
| 59 | Rejection and Referral | Which Rejection Library reasons are a Reject and which a Refer, and where does the referral's level of care come from (the library has no such field)? | RRL; EPIC-DEC-US-005 |
| 60 | Clinical Decision Support | Duplicate therapy: what interval counts as "too soon" — per condition, global, or physician judgement? | RRL |
| 61 | Recurrence Limits | Recurrence: a physician rejection (library) or an automatic redirect (EPIC-RET-US-003), and which threshold where the CIF differs (UTI is a Soft flag in the CIF)? | RRL UTI #4, Yeast #2, BV #3 |
| 62 | Rejection and Referral | Missing photos: use a clarification request instead of a rejection? | RRL 10 "Photo required" rows |
| 63 | Visit Actions | Library rows such as Nail Fungus #7 "I am prescribing topical treatment" open with "unable to approve" — is that an approval (charged) or a rejection (no charge)? | RRL |
| 64 | Medication | Flight Anxiety: the Pharmacy Toolkit lists lorazepam and the Rejection Library mentions benzodiazepines, against the non-controlled rule; Influenza "48 hours" (library) vs CIF ">5 days". Update the library and toolkit to match the CIF? | PTK Doc 3; RRL; EMR Dev Spec §7.4 |
| 65 | Prescription Management | Pharmacy note: the Toolkit template names drugs and runs to 213 characters; the Requirements Summary bans drug names and caps notes at 210. Which rule applies? | PTK Doc 3 vs Requirements Summary |
| 66 | Rejection and Referral | Rejection Library: is the attorney review done, will the 6 missing condition sections (header says 50, 46 present) arrive before launch, and who signs off changes? | RRL header |

## Acceptance-criteria items (no sheet change; for the AC agent)
- MSG-011: labels AUTO-SEND / PHYSICIAN REVIEW / EMERGENCY; routing order emergency → physician review → education; auto-send only when condition, medication and formulation, start date and absence of warning symptoms all match; missing or conflicting answers go to physician review; never show an unfilled {variable}; prohibited wording ("Automatically resolved", "No physician review required", …) (CORR #1, #3; MSG §2, §5).
- MSG-006 / MSG-004: a holding message does not resolve the physician-review item (CORR #4); escalations carry a category tag (rash = priority; varenicline mood = "FDA black box warning") and an ESC- reference (MSG §1, §2).
- MSG-007: 300-character detail with counter; Step 2 structured questions for 25 enhanced conditions; emergency selection sends no message and shows the 911 screen; new sub-options from NEW (Update my medications, Billing problem, Cancel my visit, pharmacy cost/stock, Need a different medication, pregnancy/breastfeeding, new condition, Send my records); A1 after-hours and A3 closed-day messages.
- MSG-009: four-option reason selector, no free text; options 1–3 escalate with ESC- reference, option 4 starts a new intake (MSG §1).
- NOTIF-003 / PORTAL-008: A2, B1, B2, B4, B5, B7 status messages; "You won't be charged unless your physician approves your visit".
- CLAR-001 / PORTAL-001: B3 {physician_question}; B6 expiring-soon notice; expired also covers "didn't complete required steps".
- PORTAL-004 / DEC-016: summary holds expected-improvement time and "signs to watch for"; "download or print it".
- RET-001 / INTAKE-006: C1 another prescriber; C2 not on refill list; C3 limit reached or in-person check-up needed.
- MSG-011 / ERX-002: {course_type} 4 versions of U-5; acne pre-send check; MPB, flight-anxiety, lice, scabies wording; Shingles eye warning kept "exactly as is". ERX-002: the Physician sets refills in the order (PTK Doc 1).
- FUL-004: post-approval pharmacy change goes through the pharmacy-transfer topic (U-13).
- WEB-003: patient told before paying that Ecura does not complete prior authorization requests (PTK Doc 1/2).
- CFG-015 / DEC-001: each reason stores condition, category, label, severity colour and message; shared blocks [OPEN] [PCP/UC] [911] [REPLY] [CLOSE] maintained once; sign-off uses the deciding physician's name; free-text reason when no library reason fits; several selected reasons combine into one message.
- DEC-003: rejection message shown only in the portal; SMS/email say to log in.
- PORTAL-006: from a not-approved visit the patient can start a new visit (same or named condition), charged only if approved.

## Lower-priority items (not proposed for the sheet)
- Rejection Library colour: 110 Red, 92 Amber, 32 Blue, 38 Grey; Grey holds clinical rows. Is Red acted on or display-only?
- Library category labels ("Skin / Fungal" vs "Fungal Infections") as a seed for website tiles.
- Dev Spec field `auto_resolved` uses wording the Messaging Reference bans.
- ED emergency-screen text not provided (MSG §4 #7).
- Does emergency-stop logging also cover the 988 self-harm stop? {course_type} per prescription or per medication? Who fulfils "Send my records"? Is a bridge supply allowed?
- CORR defect: Day 1 and Day 2 replacement texts are identical.
- Refill price $39.99 (NEW p4, p9) vs $49.99 — already logged on EPIC-INTAKE-US-006 notes.
