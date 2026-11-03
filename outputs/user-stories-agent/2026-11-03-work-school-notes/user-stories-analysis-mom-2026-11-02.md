# User Story Analysis — Ecura Health — MOM 2026-11-02 (incremental, 2026-11-03)

Sheet: Deviation_Telemedicine Feature list -Erica. Baseline: `baseline.json` (read 2026-11-03, before the work-note update; none of the rows below were touched by that update).
Source: `outputs/mom-agent/date-mom/MOM-2026-11-02-design-updates-and-discovery-closure.md`, read in full (Discussion 1–15, Feature Change Tracking, Decisions, Action Items, Open Items).

## 1. Coverage of the 2-Nov decisions

| # | Decision (MOM §, timestamp) | Coverage | Story |
|---|---|---|---|
| 1 | Patient requests refund in portal; provider approves/declines with message; full amount; 48 h after approval; reasons duplicate visit / Rx not received (§3, 00:05–00:10) | **Conflicting**: stories say "through customer support" and "administrator" | EPIC-PAY-US-011, EPIC-PAY-US-002 |
| 2 | Failed payment → no Rx, patient alert; recovery: provider charges updated card, or patient pays in portal and provider is notified (§4, 00:15) | **Partially covered** | EPIC-PAY-US-010; provider recovery **Missing** |
| 3 | No printable prescription; pharmacy change only before Erica submits, then pharmacy transfer (§5, 00:15) | Covered (rule) | EPIC-FUL-US-004, EPIC-PORTAL-US-007 (notes) |
| 4 | Work/school note asked during intake, charge shown, date range, added to total (§6, 00:15) | **Conflicting**: story says "at the end of my visit" | EPIC-INTAKE-US-011 |
| 5 | Analytics dashboard: date range, submitted, revenue, approval and outcome rates, revenue by visit type, top conditions, by state, message stats (§7, 00:20) | **Partially covered** | EPIC-RPT-US-002 |
| 6 | Visit-queue KPIs removed (10-29 A11, carried as A22); metrics now on the analytics dashboard | **Conflicting**: EPIC-QUEUE-US-001 still Retained | EPIC-QUEUE-US-001 |
| 7 | Audit log categories: all, case actions, billing & refund, configuration, record access (§7) | Covered | EPIC-AUDIT-US-004 (note) |
| 8 | Queue badges e.g. "clarification received" (§7) | Covered | EPIC-QUEUE-US-007 (note) |
| 9 | After-hours warning when a visit starts outside review hours (§8, 00:25) | **Missing** | none |
| 10 | Red flag auto-declines; visit stays visible to provider (§9) | Covered | EPIC-REF-US-003, EPIC-DEC-US-004 |
| 11 | Date of birth replaces the under-18 yes/no; stored, not re-asked; only state re-asked (§9, 00:30) | **Conflicting**: stories say "age" / "under 18" | EPIC-ELIG-US-001, EPIC-ELIG-US-002 (EPIC-ELIG-US-003 already matches) |
| 12 | Pharmacies: ScriptSure-registered, near current location, home-address fallback, ~5–10 mi, other address, mail order (§11, 00:35–00:40) | **Conflicting**: story says "near my home address" | EPIC-FUL-US-001 |
| 13 | Medication list = Erica's CIF list, linked to ScriptSure by NDC ID; no controlled meds (§12) | **Partially covered** (no NDC) | EPIC-CFG-US-020; EPIC-CFG-US-017 covered |
| 14 | User management in Phase 1; roles Super Admin (Erica), Physician, Staff; physician cannot edit questionnaires or see analytics/ledger (§13) | **Partially covered**: actor "Physician (Owner)" | EPIC-USR-US-003, EPIC-RPT-US-002 |
| 15 | Auto-replies with variables per Erica's templates; <4 h auto, >4 h to Erica; side effects to Erica (§14) | Covered (routing) | EPIC-MSG-US-011 (note) |
| 16 | Clarification: preset or custom questions; patient answers in a new stepper step (§2) | Covered | EPIC-MSG-US-005 (note) |
| 17 | Card layouts, single-choice pill/liquid (§1) | Covered (design detail) | EPIC-MED-US-002 |

## 2. Proposed changes

### 2.1 New

| Tab | ID | Category | Capability | User Story | Source | Placement |
|---|---|---|---|---|---|---|
| Patient Portal | EPIC-INTAKE-US-019 | (as EPIC-INTAKE-US-013) | See after-hours notice | As a Patient, I should be able to see a notice when I start a visit outside review hours that tells me when the physician will review it, so that I know when to expect a decision. | MOM 2026-11-02 §8 [00:25:00] | after EPIC-INTAKE-US-013 |
| Provider Portal | EPIC-PAY-US-012 | (as EPIC-PAY-US-008) | Charge an updated card | As a Physician, I should be able to charge a patient's updated card after a failed payment and then send the prescription, so that the visit completes without the patient starting again. | MOM 2026-11-02 §4 [00:15:00] | after EPIC-PAY-US-008 |

### 2.2 Modified (story text)

| ID | Proposed User Story | Note added |
|---|---|---|
| EPIC-PAY-US-011 | As a Patient, I should be able to request a full refund from my visit in the portal within 48 hours of approval, choosing a reason such as a duplicate visit or a prescription not received at the pharmacy, so that I am not charged for care I did not receive. | Replaces "through customer support" (closes DP 54). Unhappy with the medication = message, not refund. Partial refunds and more reasons pending Dr. Perez (A11) |
| EPIC-PAY-US-002 | As a Physician, I should be able to review refund requests in the visit queue's Refund section and approve a full refund or decline it with a message to the patient, so that the patient does not pay for a service they did not receive. | Was administrator-issued; now patient request + provider review (closes DP 52, DP 53 for now). Billing permissions per role pending (A9) |
| EPIC-PAY-US-010 | As a Patient, I should be able to be told when my payment fails that my prescription was not sent, and update my card or pay from my portal, so that my care is not blocked by a card problem. | No prescription on failed payment; provider is notified when the patient pays (EPIC-PAY-US-012 for provider charging) |
| EPIC-INTAKE-US-011 | As a Patient, I should be able to add a work or school note when my intake asks whether I need one, choosing the note type and dates, with its charge added to my visit total, so that I do not have to complete a separate visit. | Was "at the end of my visit". Add-on price still open (O6; $54.99 total is a design example) |
| EPIC-ELIG-US-001 | …with my contact details, current state, **date of birth** and sex (for sex-specific conditions)… | DOB replaces the age question; stored and not re-asked (MOM 2-Nov §9). Conflict: "nothing is stored if I am stopped" vs DOB stored (O4) |
| EPIC-ELIG-US-002 | …**my date of birth shows I am under 18**… | System works out 18+ from DOB |
| EPIC-FUL-US-001 | As a Patient, I should be able to see a list and map of pharmacies near my current location, or my home address when location is not available, and search by name, ZIP or another address, so that I can use the pharmacy I want. | ScriptSure-registered pharmacies only, ~5–10 miles, Google Maps; no partner pharmacies. Closes the "To confirm" on home vs current location |
| EPIC-RPT-US-002 | As a Super Admin, I should be able to view an analytics dashboard of visits submitted, revenue, approval and outcome rates, revenue by visit type, top conditions, visits by state, message statistics and screening statistics for a chosen date range, so that I can track the practice and tune my questionnaires. | Accepted as shown 2-Nov §7. Role: Physicians cannot see analytics (§13) |
| EPIC-USR-US-003 | As a Super Admin, I should be able to invite, edit and disable Physician and Staff users and set their role, so that access matches the practice team. | In Phase 1 again (2-Nov §13, reverses 29-Oct). Roles Super Admin, Physician, Staff; permissions per Erica's write-up (A9) |
| EPIC-CFG-US-020 | …including form, directions, **the NDC ID that links it to the e-prescribing catalogue** and the default prescription… | List is Erica's CIF list, not the ScriptSure catalogue; NDC IDs from Erica (A6). Missing/discontinued NDC handling open (O12) |

### 2.3 Notes only (no story text change)

| ID | Note added |
|---|---|
| EPIC-FUL-US-004 | After Erica submits the prescription the patient asks the pharmacy to transfer it (2-Nov §5) |
| EPIC-PORTAL-US-007 | Patients cannot print or download the prescription itself; e-prescription only (2-Nov §5) |
| EPIC-AUDIT-US-004 | Categories: all, case actions, billing & refund, configuration, record access (2-Nov §7) |
| EPIC-QUEUE-US-007 | Badges such as "clarification received" (2-Nov §7) |
| EPIC-MSG-US-011 | Variable-filled auto-replies per Erica's templates: prescription not at pharmacy <4 h auto, >4 h to Erica; not better <24 h auto; side effects to Erica. Whether every auto-replied message also reaches Erica is open (O7) |
| EPIC-MSG-US-005 | Preset or custom questions; patient answers in a new stepper step (accepted 2-Nov §2) |

### 2.4 Status change (separate approval)

| ID | Before | After | Reason |
|---|---|---|---|
| EPIC-QUEUE-US-001 Key metrics | Retained | Covered by EPIC-RPT-US-002 | Visit-queue KPIs removed (29-Oct A11, carried 2-Nov A22); metrics now on the analytics dashboard |

## 3. Conflicts & questions (not decided by the MOM)

1. **Role names across the Provider Portal.** 79 stories say "As a Physician". Configuration, analytics and billing now belong to the Super Admin, and another Physician cannot edit questionnaires or see analytics or the ledger. Rename those stories now, or wait for Erica's permissions write-up (A9)?
2. Red-flag override after a genuine-mistake message — "very limited", to be considered (O2).
3. Under-18 DOB storage vs "nothing stored if I am stopped" (O4).
4. Refund window start (approval?) and whether duplicate-visit refunds also have 48 h (O5).
5. Whether every auto-replied message also goes to Erica (O7).
6. Card capture point — what was "removed" from the payment step (O3).
7. Payment vendor — Stripe first choice (O1).

## 4. INVEST

| ID | Result |
|---|---|
| EPIC-INTAKE-US-019 | ✓ all; depends on EPIC-CFG-US-016 (review hours) |
| EPIC-PAY-US-012 | ✓ all; depends on EPIC-PAY-US-010 |
| EPIC-PAY-US-011 | ✓ all |
| EPIC-PAY-US-002 | ✓ all; depends on EPIC-PAY-US-011 |
| EPIC-RPT-US-002 | S ⚠ many KPIs, but one dashboard and one capability; no split proposed |
| Others | ✓ all |

## 5. Update summary

Applied 2026-11-03 via `gsheet.js apply` (dry run first); every verification line OK (`apply-mom.log`).

- Added (2): EPIC-INTAKE-US-019, EPIC-PAY-US-012
- Modified story text (10): EPIC-PAY-US-011, EPIC-PAY-US-002, EPIC-PAY-US-010, EPIC-INTAKE-US-011, EPIC-ELIG-US-001, EPIC-ELIG-US-002, EPIC-FUL-US-001, EPIC-RPT-US-002, EPIC-USR-US-003, EPIC-CFG-US-020
- Notes and source only (6): EPIC-FUL-US-004, EPIC-PORTAL-US-007, EPIC-AUDIT-US-004, EPIC-QUEUE-US-007, EPIC-MSG-US-011, EPIC-MSG-US-005
- Not applied (awaiting decision): EPIC-QUEUE-US-001 status (§2.4); role rename (§3 Q1)
- Statuses unchanged on every modified row. `user-stories.md` regenerated from the sheet.
