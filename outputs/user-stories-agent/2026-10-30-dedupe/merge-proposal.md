# Merge and ID proposal

Proposal only. Nothing written.

## Merges

| Keep | Tab | Combines | Why | Capability | Merged story | FE / BE |
|---|---|---|---|---|---|---|
| EPIC-ELIG-US-002 | Patient Portal | EPIC-ELIG-US-004, EPIC-ELIG-US-005 | Duplicate: ELIG-002 now covers age and sex stops | Eligibility hard stops | As a Visitor, I should be able to be stopped when I am physically in a restricted, blocked or unlicensed state, am under 18, or my sex at birth does not fit a sex-specific condition, so that I am only offered care that applies to me and is legal where I am. | - / - |
| EPIC-CASE-US-007 | Provider Portal | EPIC-CASE-US-008 | Duplicate | View uploaded photos and files | As a Physician, I should be able to view and zoom every photo and document the patient uploaded for a visit, so that I can assess visible conditions and all clinical media sits with the chart. | 8 / 8 |
| EPIC-WEB-US-001 | Patient Portal | EPIC-WEB-US-005 | Duplicate | Find my condition | As a Visitor, I should be able to find my condition by search, category tiles or browsing all conditions with short descriptions, so that I reach the right care path quickly. | 12 / 12 |
| EPIC-MSG-US-002 | Provider Portal | EPIC-MSG-US-006 | Duplicate: reopened threads already reach this inbox | Structured Inbox | As a Physician, I should be able to work physician-review and reopened threads in a structured inbox with the visit context beside them, so that no patient concern is missed. | 4 / 8 |
| EPIC-ERX-US-002 | Provider Portal | EPIC-DEC-US-010 | Duplicate: same edit before approval | Prescription Editing | As a Physician, I should be able to change the medication, strength, directions, quantity or duration before approval, so that the prescription fits the patient. | 8 / 8 |
| EPIC-WEB-US-006 | Patient Portal | EPIC-WEB-US-002 | SRS US-1.4 | View a condition page | As a Visitor, I should be able to view a condition page with who it is for, the price and the medications offered, without an account, intake or payment, so that I know what Ecura can prescribe before I commit. | 12 / 12 |
| EPIC-FUL-US-001 | Patient Portal | EPIC-FUL-US-002 | SRS US-5.3 | Find a pharmacy | As a Patient, I should be able to see a list and map of pharmacies near my home address and search by name, ZIP or address, so that I can use the pharmacy I want. | 6 / 6 |
| EPIC-INTAKE-US-001 | Patient Portal | EPIC-INTAKE-US-002, EPIC-INTAKE-US-004, EPIC-INTAKE-US-005 | SRS US-4.1 | Condition-specific questionnaire | As a Patient, I should be able to complete a condition-specific questionnaire covering my symptoms, how long I have had them and my relevant medical history, so that the Physician gets the information my condition needs. | 32 / 32 |
| EPIC-MED-US-004 | Patient Portal | EPIC-MED-US-001 | SRS US-4.3 | Record allergies and medications | As a Patient, I should be able to declare my drug allergies and current medications or, as a returning patient, confirm or update them, so that unsafe options are ruled out. | 8 / 8 |
| EPIC-MED-US-002 | Patient Portal | EPIC-MED-US-006 | SRS US-4.4 | Choose my medication | As a Patient, I should be able to choose exactly one medication option, including its form, from my condition's curated list, or let the Physician choose, so that my preference is known. | - / - |
| EPIC-MSG-US-007 | Patient Portal | EPIC-MSG-US-013, EPIC-MSG-US-014 | SRS US-9.1 | Raise an issue in a defined way | As a Patient, I should be able to send a message about a visit within its 7-day messaging window by choosing a topic and reason, such as a records request, with an optional short detail, and be told when the window has closed, so that I get the right help quickly. | - / - |
| EPIC-MSG-US-010 | Patient Portal | EPIC-MSG-US-015 | SRS US-9.3 | Emergency and crisis alerts | As a Patient, I should be able to see a full-screen 911 alert, or the 988 line for thoughts of self-harm, when I select a serious symptom in a message, so that I get help right away instead of waiting for a reply. | - / - |
| EPIC-PAY-US-007 | Patient Portal | EPIC-PAY-US-006 | SRS US-8.8 | Payments and receipts | As a Patient, I should be able to view my payments and receipts, including $0 visits, so that I can see I was charged only for approved care. | 4 / 4 |
| EPIC-PORTAL-US-004 | Patient Portal | EPIC-PORTAL-US-005 | SRS US-8.4 | Receive a summary | As a Patient, I should be able to view and download a condition-specific after-visit summary and read my care instructions and warning signs for each approved visit, so that I understand my treatment plan. | 6 / 6 |
| EPIC-PORTAL-US-001 | Patient Portal | EPIC-PORTAL-US-002 | SRS US-8.1 | My visit status (pending review, approved, declined) | As a Patient, I should be able to see my visit status (submitted, under review, clarification requested, approved, referred, not approved, expired) and expected review time in real time, so that I know where my visit stands. | 10 / 10 |
| EPIC-DEC-US-011 | Provider Portal | EPIC-DEC-US-001, EPIC-DEC-US-002, EPIC-DEC-US-003 | SRS US-11.9 | Reject a visit | As a Physician, I should be able to reject a visit with one or more reasons, using a pre-filled Rejection Response Library message I can edit, so that the visit moves to Declined, the patient is not charged and they are told in the portal that it was not approved. | 14 / 14 |
| EPIC-DEC-US-012 | Provider Portal | EPIC-DEC-US-005, EPIC-DEC-US-006, EPIC-DEC-US-007 | SRS US-11.8 | Refer to in-person care | As a Physician, I should be able to refer a patient to in-person care at a chosen level, using a pre-filled message and note I can edit, and release it to the portal with an SMS and email that only say to log in, so that the patient gets the right next step securely. | 16 / 20 |
| EPIC-DEC-US-014 | Provider Portal | EPIC-DEC-US-015 | SRS US-11.5 | Complete the chart note | As a Physician, I should be able to have the chart note drafted from the intake answers and my decision, with the CIF internal note for each red-flag answer, and sign it when I decide, so that the visit record is complete and locked. | 8 / 8 |
| EPIC-CFG-US-009 | Provider Portal | EPIC-CFG-US-010 | SRS US-14.3 | Red and yellow flag rules | As a Physician, I should be able to define red and yellow flag rules for each condition, with the physician note and linked rejection message, without a release, so that clinical logic evolves with real cases. | 8 / 8 |
| EPIC-CFG-US-013 | Provider Portal | EPIC-CFG-US-012 | SRS US-14.4 | Manage state lists | As a Physician, I should be able to maintain the restricted-state list, per-condition blocks and launch-state list, so that hard stops and marketing reach are managed independently. | 4 / 4 |
| EPIC-CFG-US-003 | Provider Portal | EPIC-CFG-US-002 | SRS US-14.3 | Preview and publish questionnaires | As a Physician, I should be able to preview a questionnaire, publish a new version and see its version history, so that in-progress visits finish on the version they started. | 16 / 12 |
| EPIC-AUTH-US-002 | Provider Portal | EPIC-AUTH-US-013 | Matches patient story EPIC-AUTH-US-005 | Sign in and sign out | As a Physician or Staff, I should be able to sign in to the Provider Portal with my email and password and log out when I finish, so that I can reach my work securely. | - / - |
| EPIC-AUDIT-US-001 | Provider Portal | EPIC-AUDIT-US-002, EPIC-AUDIT-US-003 | SRS US-15.3 | Record all audit events | As a System, I should record an audit entry for every view or change of patient data, clinical decision, prescription, charge, refund, sign-in and configuration change, so that all activity can be traced. | - / - |
| EPIC-AUDIT-US-004 | Provider Portal | EPIC-AUDIT-US-005, EPIC-AUDIT-US-007 | SRS US-15.3 | View and export audit log | As a Physician, I should be able to view, filter and export the audit log and see the previous and new value of each change, so that I can trace who did what and share it for compliance review. | - / - |

Combined rows stay on the sheet with Status = Removed and a "Merged into" note.

## ID changes (one prefix per section)

| Section tab | Old ID | New ID | Capability |
|---|---|---|---|
| Provider Portal | EPIC-NOTIF-US-001 | EPIC-QUEUE-US-008 | Notifications |
| Provider Portal | EPIC-IDV-US-002 | EPIC-CASE-US-011 | Verify patient identity |
| Provider Portal | EPIC-INTAKE-US-012 | EPIC-CASE-US-012 | Silent flag capture |
| Provider Portal | EPIC-CFG-US-016 | EPIC-USR-US-005 | Review hours and closed days |
| Provider Portal | EPIC-CFG-US-018 | EPIC-USR-US-006 | Manage physician licences |
| Patient Portal | EPIC-ELIG-US-002 | EPIC-WEB-US-014 | Eligibility hard stops |
| Patient Portal | EPIC-ELIG-US-003 | EPIC-WEB-US-015 | Confirm state on return |
| Patient Portal | EPIC-ELIG-US-006 | EPIC-WEB-US-016 | See I am eligible |
| Patient Portal | EPIC-REF-US-001 | EPIC-WEB-US-017 | See why I cannot be treated |
| Patient Portal | EPIC-WEB-US-004 | EPIC-AUTH-US-016 | Activate my account |
| Patient Portal | EPIC-RET-US-001 | EPIC-INTAKE-US-019 | Refill limit |
| Patient Portal | EPIC-RET-US-002 | EPIC-INTAKE-US-020 | Shorter return questionnaire |
| Patient Portal | EPIC-RET-US-003 | EPIC-INTAKE-US-021 | Recurrence redirect |
| Patient Portal | EPIC-FUL-US-007 | EPIC-INTAKE-US-022 | Upload condition photos |
| Patient Portal | EPIC-REF-US-003 | EPIC-INTAKE-US-023 | Referral at submit |
| Patient Portal | EPIC-CLAR-US-001 | EPIC-PORTAL-US-014 | Answer a clarification |
| Patient Portal | EPIC-REF-US-002 | EPIC-PORTAL-US-015 | View my referral |
| Patient Portal | EPIC-INTAKE-US-018 | EPIC-PORTAL-US-016 | Download my note |

## Applied 2026-10-30

24 merges applied; kept stories set to Modified. Combined rows: Status = New deleted (7), Retained or Modified set to Removed (27). Verified by re-read: 51 of 51 updates match, 7 deleted, no other row changed. The ID changes above were not applied.
