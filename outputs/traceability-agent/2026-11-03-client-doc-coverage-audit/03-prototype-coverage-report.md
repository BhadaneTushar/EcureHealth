# 3. Prototype Coverage Report

**Scope:** all 21 client HTML prototypes in `project-docs/client-documents/03-prototypes/` plus the five work/school note PDFs received 2–3 Nov 2026. Every file was read in full (markup, copy, JavaScript data structures and handlers; base64 images and CSS stripped). Interactive behaviour was taken from the code; the Playwright browser could not open `file://` URLs in this session, so no click-through run was made (the static code holds every branch). Screen-by-screen walk logs with element lists: `.work/req/PROTO-PATIENT-notes.md`, `PROTO-QA-notes.md`, `PROTO-QB-notes.md`, `PROTO-PHYS-notes.md`.

**Status rule reminder (00-START-HERE §2):** prototypes rank lowest; they show intended *behaviour*, the written documents govern *architecture*, and the CIF Library governs clinical rules. Where a prototype conflicts with a document or a later client decision, the row is classified against the current position and the conflict is recorded.

## 3.1 Prototype-to-story mapping totals

625 requirement rows were extracted from the prototypes (a further 82 rows from other sources cite a prototype screen as supporting evidence).

| Prototype | Rows | Fully Covered | Partially Covered | Not Covered | Duplicate | Needs Clarification | Not Verifiable | Stories cited |
|---|---|---|---|---|---|---|---|---|
| Cross-cutting intake-engine behaviours (several prototypes) | 118 | 54 | 41 | 10 | 0 | 13 | 0 | 89 |
| ecura-slate.html (landing) | 37 | 21 | 12 | 1 | 0 | 3 | 0 | 28 |
| ecura-conditions.html | 42 | 27 | 11 | 2 | 0 | 1 | 1 | 25 |
| ecura-all-conditions.html | 16 | 6 | 7 | 1 | 0 | 2 | 0 | 16 |
| ecura-intake-placeholder.html | 7 | 2 | 2 | 2 | 0 | 1 | 0 | 6 |
| ecura-patient-portal.html | 33 | 15 | 16 | 0 | 0 | 0 | 2 | 37 |
| ecura-patient-messaging.html | 30 | 15 | 12 | 2 | 0 | 1 | 0 | 17 |
| ecura-uti-questionnaire.html | 17 | 11 | 2 | 0 | 0 | 4 | 0 | 15 |
| ecura-acne-questionnaire.html | 21 | 10 | 4 | 2 | 0 | 5 | 0 | 18 |
| ecura-bv-questionnaire.html | 14 | 6 | 3 | 2 | 0 | 3 | 0 | 11 |
| ecura-yeast-questionnaire.html | 12 | 8 | 1 | 1 | 0 | 2 | 0 | 11 |
| ecura-ed-questionnaire.html | 17 | 9 | 3 | 1 | 0 | 4 | 0 | 17 |
| ecura-melasma-questionnaire.html | 27 | 19 | 7 | 1 | 0 | 0 | 0 | 45 |
| ecura-work-note.html | 49 | 14 | 28 | 5 | 0 | 2 | 0 | 42 |
| ecura-htn-questionnaire.html | 8 | 2 | 5 | 0 | 0 | 1 | 0 | 11 |
| ecura-hld-questionnaire.html | 6 | 0 | 6 | 0 | 0 | 0 | 0 | 8 |
| ecura-thyroid-questionnaire.html | 8 | 0 | 6 | 1 | 0 | 1 | 0 | 13 |
| ecura-physician-dashboard.html | 115 | 57 | 31 | 9 | 2 | 15 | 1 | 84 |
| ecura-message-center.html | 7 | 3 | 1 | 1 | 0 | 2 | 0 | 8 |
| ecura-enhanced-messaging.html | 24 | 14 | 6 | 1 | 0 | 3 | 0 | 12 |
| ecura-ccm-htn.html (Phase 3) | 10 | 0 | 0 | 10 | 0 | 0 | 0 | 1 |
| ecura-phase3-dashboard.html (Phase 3) | 4 | 0 | 0 | 4 | 0 | 0 | 0 | 0 |
| Work/school note PDFs (template fields, 4 samples) | 3 | 1 | 2 | 0 | 0 | 0 | 0 | 5 |
| **Total** | **625** | **294** | **206** | **56** | **2** | **63** | **4** | — |

Phase 3 prototypes are "do not build" (00-START-HERE §3): their 14 rows are recorded as *Not Covered – out of scope*, except the Phase-1 schema extension points they imply (recommended as ARCH-04 in report 8). Row-level mapping for every prototype element is in `04-traceability-matrix.md` (filter the Prototype column) and `02-consolidated-requirements.md` (groups PROTO-*).

## 3.2 What each prototype demonstrates and where the stories fall short

| Prototype | Screens / branches inspected | Covered by stories | Gaps and conflicts (row ids) |
|---|---|---|---|
| ecura-slate.html | Hero, how-it-works, pricing, condition teaser, trust claims, footer, CTA targets | Discovery, pricing, legal pages, credentials (EPIC-WEB-US-001/003/008/010/011) | "Under 2 hours" and "24/7" claims superseded by review-hours decision; condition count 50+/52; "LLC" vs "PLLC"; intake time 1–3 min; eight embedded images not viewed (REQ-PROTO-PATIENT-001…037) |
| ecura-conditions.html | Search with chips, seven category tiles, sub-category drill-down, phase descriptions (dead code), coming-soon routing | EPIC-WEB-US-001/006/012/013 | Category sets differ from Requirements Summary and from all-conditions; rule "every live condition reachable from a category" not stated; links to a missing `ecura-conditions-v2.html` (REQ-PROTO-PATIENT-038…079) |
| ecura-all-conditions.html | Flat list, phase badges, Phase 3 pricing text | EPIC-WEB-US-005 (Covered by 001) | Phase 2/3 labelling and $99/$299 pricing conflict with Phase 1 refill scope (REQ-PROTO-PATIENT-080…095) |
| ecura-intake-placeholder.html | URL params condition/ID/phase, notify-me email capture | EPIC-CFG-US-004 (admin status only) | No patient-facing coming-soon story; notify-me capture conflicts with "nothing stored before account" and with Dr. Perez's instruction not to label conditions coming soon (REQ-PROTO-PATIENT-096…102; NS-23) |
| ecura-patient-portal.html | Dashboard, visits, prescriptions ("Refills: 2 remaining"), payments, AVS, account, messaging stub; script does not parse | EPIC-PORTAL-US-001…013, EPIC-PAY-US-007 | Free edit of name/DOB vs re-verification; "Refills remaining" on acute prescriptions; AVS shows "Assessment"/clinical condition (DP 10); submitted-answers summary while under review not a story (REQ-PROTO-PATIENT-103…135) |
| ecura-patient-messaging.html | Topic → sub-option → free text (500 chars, 10-min window), auto-replies, escalation, 911 | EPIC-MSG-US-007/009/010/014 | 500 vs 300 characters; "within 24 hours" promise; message attachments and escalation after an auto-reply have no story; topic list differs from the client's (REQ-PROTO-PATIENT-136…165) |
| ecura-uti-questionnaire.html (reference) | State, age and sex gates; 14 steps; pregnancy branch; silent red/yellow flags; allergy-driven graying; add-ons; ID; pharmacy; card; four consents; review; submit; referral page | EPIC-ELIG-*, EPIC-INTAKE-001/003/012, EPIC-MED-002/004/005, EPIC-FUL-*, EPIC-REF-003 | In-form gates superseded (moved to website); "No safe medication" dead end with Back disabled (NS-02); "Visit accepted" and "reviewed within 2 hours" wording; mandatory SMS consent vs optional (REQ-PROTO-QA-001…070 cross-cutting, 071…087 UTI) |
| ecura-acne-questionnaire.html | Photo upload (two views), up to two treatments from different categories, sex asked of everyone, pregnancy/breastfeeding graying of retinoids | EPIC-FUL-US-007, EPIC-MED-US-002/005 | Max-2-per-category rule not supported by "exactly one" (NS-03); sex question conflicts with AC-ELIG-001; pregnancy relaxation pending (REQ-PROTO-QA-088…108) |
| ecura-bv-questionnaire.html | Pregnancy as silent red flag (INDEX says hard stop), oral + topical path, Back enabled on no-safe-option | EPIC-INTAKE-US-012, EPIC-MED-US-002 | Oral + topical independent selection; Questions Sheet maps pregnant BV to "OB/GYN" level (DP 58) (REQ-PROTO-QA-109…122) |
| ecura-yeast-questionnaire.html | Oral and vaginal paths independent; allergy/pregnancy graying; all buttons disabled on no-safe-option | EPIC-MED-US-002/005 | Dual path not supported by "exactly one"; breastfeeding grays nothing (inconsistent across files) (REQ-PROTO-QA-123…134) |
| ecura-ed-questionnaire.html | Age 30–65, extra state restriction (South Carolina), nitrate interaction, patient-chosen supply with "2 refills", four consents | EPIC-ELIG-US-002, EPIC-CFG-US-013, EPIC-CDS-US-001 | ED has no CIF (DP 50); age band vs 18+; "2 refills" on an acute visit vs no acute refills; 16-state list (REQ-PROTO-QA-135…151) |
| ecura-melasma-questionnaire.html | 9 red / 4 yellow flags, photos after screening (count self-contradicts), five consents, redirect page | EPIC-INTAKE-US-012, EPIC-FUL-US-007, EPIC-REF-US-003 | No-safe-medication dead end; redirect page lacks the eight Questions Sheet fields; INDEX's "periodic reassessment" has no mechanism in the file (REQ-PROTO-QB-057…074) |
| ecura-work-note.html | Note type, dates (no backdating, max 5 days), nine conditions with symptom sets (min two), symptom status gate, limits 1/month, 3 per 6 months, 6/year, review, submit | EPIC-INTAKE-US-009/011/017/018, EPIC-DEC-US-019 | 3-day backdating decision (29-Oct) contradicts the prototype; improving/resolved rule and worsening stop have no story; no ID/selfie/card/state step; note template supersedes dates and fixed text (REQ-PROTO-QB-083…115; NS-09, NS-10) |
| ecura-htn / hld / thyroid questionnaires | Exclusion banners (clonidine, PCSK9, methimazole/PTU), dropdown medication/dose/frequency, one optional bottle photo, BP readings with inline 911, lab currency, 2 refills per 12 months, supply choice, $39.99 | EPIC-INTAKE-US-006/008/014/015/016, EPIC-RET-US-001, EPIC-CDS-US-005 | Pre-questionnaire exclusion notices have no story (NS-01); inline 911 stop vs silent flags (DP 4); one optional photo vs three required (26-Oct); "Other (not listed)" vs dropdown-only; price $39.99 vs $49.99 (DP 22) (REQ-PROTO-QB-001…056) |
| ecura-ccm-htn.html, ecura-phase3-dashboard.html | Enrollment, quarterly check-in, panel view, Phase 3 prices | None (out of scope) | Recorded only; schema extension points → ARCH-04 (REQ-PROTO-QB-131…145) |
| ecura-physician-dashboard.html | Queue (tabs, filters, KPIs, batch review), case review (intake, flags, Triage Log, photos, history), acknowledgment checklist, six decision sub-panels (approve, edit, clarify, refer, reject, flag), SMS previews, templates, ledger/analytics, settings | EPIC-QUEUE-*, EPIC-CASE-*, EPIC-DEC-*, EPIC-ERX-*, EPIC-CLAR-*, EPIC-PAY-003 | Decision model vs Treat/Clarify/Refer (DP 14); Triage Log vs Referred tab and "nothing stored" (DP 6, 13); redirect levels beyond Urgent Care/Emergency (DP 58); ID "verified at intake" without selfie; batch review, post-decision "Done — next visit" (NS-19), CSV export, ledger tax/expenses, payout schedule, photo blur checks, "Physician on call" have no story (REQ-PROTO-PHYS-001…125) |
| ecura-message-center.html | Inbox views, ten templates, free-text reply, resolve/lock | EPIC-MSG-US-002/003/004 | Free text ≥ 15 characters with no 300-char cap; "No physician review required" label vs Messaging Reference CDSS rule; "Flag urgent" has no story (REQ-PROTO-PHYS-126…132) |
| ecura-enhanced-messaging.html | Structured intake applied to messages: Step-2 builders, auto-response and urgency branches, side-effect routing | EPIC-MSG-US-007/011/012 | Side-effect routing contradicts the Messaging Reference and Dr. Perez (2-Nov: "I answer those"); auto-resolved threads read-only (REQ-PROTO-PHYS-133…158) |
| Work/school note PDFs | Template fields (Note ID, dates, condition, symptoms, status, licence, NPI, signature) and four samples (General/Clinical × Work/School) | EPIC-DEC-US-019, EPIC-INTAKE-US-009/018, EPIC-USR-US-001 | Fixed "Erica Perez, DO" vs covering physician; issued date = approval date; sequential Note ID format in no story text (REQ-PROTO-QB-104, 116…130; the three rows in the table above are the ones sourced from the PDFs alone, the rest also cite the work-note prototype) |

## 3.3 Prototype behaviours superseded by later client decisions (classified against the current position)

| Prototype behaviour | Current position | Decision |
|---|---|---|
| State, age and sex gates inside the questionnaire; age as yes/no | Hard stops on the website before account creation; date of birth instead of an age question | MOM 26-Oct KD 2, 4; MOM 2-Nov KD 14 |
| Mid-form hard stops and inline 911 screens for clinical answers | No stops after the account; silent red flags with a referral at submit; red-flag visits auto-decline (override pending) | MOM 26-Oct KD 5–7; MOM 2-Nov KD 13 |
| ID upload only (one image, PDF allowed) | Government ID front and back plus selfie, mandatory | MOM 26-Oct KD 8 (O5 may revise) |
| Chain / free-text pharmacy choice | Pharmacy list from the e-prescribing network (ScriptSure) by current location, plus mail order | MOM 29-Oct KD 16; MOM 2-Nov KD 15 |
| Charge, then e-prescribe | Charge at approval; prescription released only after payment succeeds | MOM 29-Oct KD 23; MOM 2-Nov KD 7 |
| Thread locked after reply; "within 24 hours" | Resolve and reopen within a 7-day window; `{review_eta}` replaces time promises | Corrections 27-Oct; MOM 26-Oct KD 18–19 |
| Queue KPIs; Ledger and Analytics under the physician menu | KPIs removed (29-Oct); analytics for Super Admin only (2-Nov) | MOM 29-Oct A11; MOM 2-Nov §7, KD 18 |
| Work note: no backdating | Backdating up to 3 days; 5-day maximum; no proof | MOM 29-Oct §11 / KD 14 |
| Refill price $39.99 on refill prototypes | Unresolved against the Requirements Summary $49.99 | DP 22 |
| Birth Control refill card | Bridge refills limited to hypertension, hyperlipidemia, hypothyroidism | MOM 29-Oct KD 9 |

## 3.4 Prototype items that could not be verified

- `ecura-conditions-v2.html` is the "Return to conditions" target in the questionnaires but is not in the folder.
- `ecura-patient-portal.html`: the single script block does not parse (unescaped apostrophe and raw newlines in the message seed data), so its interactive behaviour was read from code only.
- Embedded images: 10 in the landing page, one per condition page and questionnaire; not viewed (alt text only).
- Placeholder values: SMS sender "+1 (888) 000-0000", demo patient and case data (synthetic).
- CSS-driven states (hover, disabled styling) inferred from class names.

## 3.5 Prototype interactions with no story (candidate decisions)

Progress indicator and in-form Back navigation · social sign-in and the "HIPAA compliant · 256-bit encryption" claim · submitted-answers summary while a visit is under review · print/save of the submission confirmation · escalation path after an automatic reply · "Automatic response" labelling in threads · priority flag for rash/allergy messages · photo attachments on side-effect messages · batch review, CSV export, "+ New patient", ledger tax/expenses, Stripe payout schedule, "Flag urgent", "Physician on call" indicator, SMS delivery status. Each is listed with its row id in `05-missing-requirements-report.md` (Not Covered) or `07-conflicting-requirements-report.md` (Needs Clarification); none should be built without a client decision because the prototypes rank lowest in precedence.
