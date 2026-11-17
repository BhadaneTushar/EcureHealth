# Screen check — worker VB (Provider tabs 07–16)

Updates 3 · Adds 8 · Open questions 12 · Design-only items 8

Evidence: fresh capture 2026-11-06 (admin-explore.log, case-actions.log, msg-matrix.log, inventory.md). The design is UI evidence only; where it differs from an AC, the scenario stays on the AC and an OQ is logged.

## Screen-by-screen checklist

| Route | Checked elements | Covered by | Gap fixed | Conflict / OQ |
|---|---|---|---|---|
| /physician/cases/* Approve & Prescribe | Confirm & approve dialog (medication, pharmacy, note 199/210), Cancel | TS-ERX-009, TS-ERX-051, TS-ERX-022 | NEW-VB-01 | OQ-VB-02 |
| /physician/cases/* re-auth | "Confirm it's you" password + authenticator code before transmit | TS-ERX-048 (updated) | — | OQ-VB-01 |
| /physician/cases/* Edit Rx | Alternatives with directions/qty, "Original selection", confirm disabled until chosen | TS-ERX-003, TS-ERX-031, TS-ERX-005 | — | — |
| /physician/cases/* Change pharmacy | Closest first, name/address/phone/hours/distance, current marked | TS-ERX-010, TS-ERX-040 | — | — |
| /physician/messages | Quick filters, search (patient/ESC-/topic), Templates + variables, Resolve, Send reply (SMS, no health details), Open case, monthly CDS audit | TS-MSG-002/003/031/038, TS-MSG-005/007/043, TS-MSG-001/031/048, TS-MSG-047, TS-MSG-092/093 | — | — |
| /physician/account#profile | Photo, name, credentials, board certification, signature, bio, Save/Cancel | TS-SET-001/003/029/031/032/034 | — | OQ-VB-03 |
| /physician/account#profile licences | Add / Edit / Remove licence, expiring count, public switch | TS-SET-021/022/023/057/058 | — | OQ-VB-08 |
| /physician/account#security | Change password, Authenticator app, Recovery codes | TS-AUT-015/016/017 | — | OQ-VB-10 |
| /admin (Conditions) | Status chips, category filter, search, sort, editor (price, status, photos, return period, recurrence, description, synonyms, medications) | TS-CAT-025/026/011/013/014/015/050–052/017 | — | — |
| /admin#questionnaires | Categories list, Add category, per-category conditions (questions, stops, flags, version) | TS-CAT-020/021, TS-FRM-001/002/012/014/015 | — | — |
| /admin#eligibility | Restricted list, per-condition blocks, launch states, licensed states, Save draft/Publish, version | TS-RUL-012/013/014/041/042/043, TS-SET-057 | NEW-VB-07 | — |
| /admin#hours | Weekly schedule, per-day switches, after-midnight close, patient-facing text, closures | TS-SET-015/016/045–052 | — | OQ-VB-11 |
| /admin#libraries | Library filter, search, New template (title, type, auto-send, applies to, trigger, variables), read-only current wording | TS-RUL-017/018/019/049/050/053 | — | — |
| /admin#routing | Sub-option → outcome (physician review / automatic reply), rules, New sub-option | TS-MSG-017/018/079/081/082/084 | — | — |
| /admin#pharmacy-notes | Universal footer (110 chars), state statutes, condition notes, Edit | TS-ERX-022, TS-RUL-051 | — | OQ-VB-02 |
| /admin#faq | Published version, Preview, Version history, New question, Save draft, Publish | TS-RUL-020/054 | — | — |
| /admin#medications | List columns, search, Add/Edit medication (NDC look-up, Name *), Deactivate | TS-CAT-016/017/018/058/059/060/062 | NEW-VB-08 | OQ-VB-12 |
| /admin#restrictions | Restriction list, Add restriction (name, single/multi), Allergy groups | TS-RUL-009/010/038 | — | OQ-VB-07 |
| /admin#practice | Practice profile form | TS-SET-005 (updated), TS-SET-006/035/036 | — | OQ-VB-04 |
| /admin#team | Filters, search, Add user (type, contact, role, NPI, licensed states, signature, permissions), row actions | TS-SET-007/008/009/010/037–043 | — | OQ-VB-09 |
| /admin#audit | Category chips with counts, period options, search, sort, entry details (entry ID, card brand + last 4) | TS-AUD-005 (updated), TS-AUD-017/019/021/022/024 | NEW-VB-02 | OQ-VB-05, OQ-VB-06 |
| Retention (no screen) | AUDIT-008.2, NFR-003.4, NFR-006.1, NFR-006.3 boundaries | TS-AUD-014, TS-NFR-006/013/034 | NEW-VB-03/04/05/06 | — |

## Updates

- **TS-ERX-048**: /physician/cases/EH-Q-1002: Approve & Prescribe → Approve & transmit, and Edit Rx → Confirm & send, both open "Confirm it's you" (password + authenticator code)
- **TS-AUD-005**: /admin#audit period options: Last 7 days, Last 30 days, Last 90 days, All time
- **TS-SET-005**: /admin#practice now shows a Practice profile form (legal name, website, email, phone, fax, address, city, state, ZIP)

## Adds

- **NEW-VB-01** (07 Prescription Management, after TS-ERX-009, EP, P1): Verify that the Confirm & approve dialog shows the prescription, the pharmacy it will be sent to and the pharmacy note before anything is transmitted
- **NEW-VB-02** (15 Audit Logs, after TS-AUD-005, BVA, P2): Verify the audit-log date-range boundaries for Last 7 days, Last 30 days, Last 90 days and All time
- **NEW-VB-03** (15 Audit Logs, after TS-AUD-014, BVA, P1): Verify the audit retention boundary with seeded entries just inside and at 6 years
- **NEW-VB-04** (16 Platform & Non-Functional, after TS-NFR-006, BVA, P1): Verify the 7-year document retention boundary with seeded documents just inside and at 7 years
- **NEW-VB-05** (16 Platform & Non-Functional, after TS-NFR-034, BVA, ST, P1): Verify the 7-year medical-record retention boundary from the last-contact date, and that a new contact moves that date
- **NEW-VB-06** (16 Platform & Non-Functional, after TS-NFR-013, BVA, P2): Verify the 1-year SMS-log retention boundary with seeded log entries just inside and at 1 year
- **NEW-VB-07** (13 Rules Configurations, after TS-RUL-042, ST, P3): Verify that Eligibility-tab actions stay unavailable until there is something to save or add
- **NEW-VB-08** (11 Condition Catalogue, after TS-CAT-016, EP, P2): Verify that a medication cannot be saved to the library without a name

## Open questions

- **OQ-VB-01** · /physician/cases/* → Approve & Prescribe → Approve & transmit; Edit Rx → Confirm & send · AC-EPIC-AUTH-US-001.2: Design vs AC conflict: the design asks "Confirm it's you" (password + 6-digit authenticator code) before an approved or edited prescription is transmitted. The AC leaves re-authentication before prescribing open. Is it required, and is the method password + authenticator code?
- **OQ-VB-02** · /physician/cases/* → Confirm & approve dialog · AC-EPIC-ERX-US-008.2, AC-EPIC-CFG-US-019.3: The approve dialog counts the whole pharmacy note, including the state statute and the 110-character universal footer, as "199/210". Does the 210-character limit include the auto-added statute and footer? If so, the physician has about 100 characters left.
- **OQ-VB-03** · /physician/account#profile · AC-EPIC-USR-US-001.1: Design vs AC conflict: the profile shows photo, name, credentials, board certification, signature and bio, but no NPI field (NPI is shown only in Team & access). The AC says the clinician edits name, credentials and NPI on the profile. Where is the NPI edited?
- **OQ-VB-04** · /admin#practice · AC-EPIC-USR-US-002.1, AC-EPIC-USR-US-002.2: The design now has a Practice profile screen (legal name, website, email, phone, fax, street address, city, state, ZIP). Confirm these are the fields, and that the prescription's practice contact and fax come from here.
- **OQ-VB-05** · /admin#audit · AC-EPIC-AUDIT-US-004.2: Do Last 7 / 30 / 90 days count calendar days (from midnight) or a rolling window from now, and in which timezone?
- **OQ-VB-06** · /admin#audit · AC-EPIC-AUDIT-US-004.4: Not yet in design: no Export control was found on the Audit log tab, but the AC requires exporting the current filter. Where is export offered?
- **OQ-VB-07** · /admin#restrictions · AC-EPIC-CFG-US-011.1: Design vs AC conflict: the design lists restriction types not in the AC (Trying to conceive, Age 65+, BMI, Medical condition, Current medication), and Add restriction has only Name and Answer type, with no patient-facing short reason (AC item 5). Confirm the types, and where the reason is set.
- **OQ-VB-08** · /physician/account#profile (Medical licences) · AC-EPIC-CFG-US-018.4: Each licence has a "Show on the public credentials page" switch. The AC says the public page lists the licensed states from the record. May a licensed state be hidden from the public page?
- **OQ-VB-09** · /admin#team · AC-EPIC-USR-US-003.2, AC-EPIC-USR-US-003.4: Invited users have Resend invite, Open invite email and Cancel invite actions. The roles shown include Owner, Practice admin and (in the audit log) Nurse practitioner. Confirm the invite actions and the role names against Super Admin / Physician / Staff.
- **OQ-VB-10** · /physician/account#security · AC-EPIC-AUTH-US-001.1: Sign-in & security shows Authenticator app (On / Set up again) and Recovery codes. Confirm the second-factor method is an authenticator app, and whether recovery codes are in scope (no story covers them).
- **OQ-VB-11** · /admin#hours · AC-EPIC-CFG-US-016.1, AC-EPIC-CFG-US-016.2: The closure calendar disables past dates, and hours are chosen in 30-minute steps with an on/off switch per day. Confirm that a closure cannot start in the past, and confirm the 30-minute granularity.
- **OQ-VB-12** · /admin#medications · AC-EPIC-CFG-US-020.2: Add medication also has Variant, Labeler, Sent with, OTC, Brand only and Notes, which are not in the AC. Confirm these fields and what they do.

## Design-only elements (no story or no AC)

- /physician (user menu): "Decline card on approval" toggle (Demo control in the prototype; not a product feature)
- /physician/account#security: Recovery codes (View new codes) (No story; see OQ-VB-10)
- /physician/account#profile: Upload photo, Board certification, Bio (Not in AC-EPIC-USR-US-001.1; they may feed the public credentials page (EPIC-WEB-US-011, Patient Portal tab))
- /admin#team: Rows per page (10 / 25 / 50 / 100) and pagination (No AC)
- /admin#medications: Variant, Labeler, Sent with, OTC, Brand only, Notes (See OQ-VB-12)
- /admin#restrictions: Restriction types Trying to conceive, Age, BMI, Medical condition, Current medication (See OQ-VB-07)
- /admin#team → Add user: Per-user permission switches ("4 of 5") (Already open in AC-EPIC-USR-US-005.4 item 2)
- /physician (header) → Search patients ⌘K: Opens "This page couldn't load" (Design defect; it belongs to EPIC-QUEUE-US-003 (tab 02, worker VA))
