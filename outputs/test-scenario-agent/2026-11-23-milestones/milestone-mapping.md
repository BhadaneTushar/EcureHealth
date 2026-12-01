# Scenario → Milestone mapping (2026-11-23)

Source: "Deviation_Telemedicine Feature list -Erica" → tab **Milestone Planning Final** (gid 1015799480).
M1 19 Nov–17 Dec 2026 · M2 18 Dec–15 Jan · M3 16 Jan–13 Feb (sheet prints the M2 end / M3 dates as 2026 — likely 2027).

## Tab-level mapping and counts

| Workbook | Tab | Milestone (scenarios) |
|---|---|---|
| patient | 01 Website Flow | M1: 125 |
| patient | 02 Account & Identity | M1: 87, M3: 28 |
| patient | 03 Location & Pharmacy | M1: 41 |
| patient | 04 Condition & Assessment | M1: 153, M2: 34 |
| patient | 05 Medication Management | M1: 80 |
| patient | 06 Consent & Acknowledgments | M3: 39 |
| patient | 07 Structured Messaging | M3: 59 |
| patient | 08 Payment Processing | M3: 77 |
| patient | 09 Visit Management | M3: 186 |
| patient | 10 Communication & Notifications | M3: 44 |
| provider | 01 Dashboard | M2: 4, M3: 28 |
| provider | 02 Patient Queue Management | M2: 60 |
| provider | 03 Patient Chart Review | M2: 51 |
| provider | 04 Rejection and Referral | M2: 19 |
| provider | 05 Visit Actions | M2: 92, M3: 8 |
| provider | 06 Clinical Decision Support | M2: 46 |
| provider | 07 Prescription Management | M2: 65 |
| provider | 08 Messaging | M3: 114 |
| provider | 09 Settings | M1: 70 |
| provider | 10 Intake Form Builder | M1: 31 |
| provider | 11 Condition Catalogue | M1: 76 |
| provider | 12 Payments | M3: 40 |
| provider | 13 Rules Configurations | M1: 65 |
| provider | 14 Provider Onboarding | M1: 45 |
| provider | 15 Audit Logs | M3: 39 |
| provider | 16 Platform & Non-Functional | All: 51 |

Totals — Patient: M1 486 · M2 34 · M3 433 (953). Provider: M1 287 · M2 337 · M3 229 · All 51 (904).

## Split-tab rules (row level, by Sub-Module)

- Patient 02 Account & Identity → M1, except Identity Verification rows (TS-IDV-*, "ID re-verification") → M3 *(Identity Verification)*
- Patient 04 Condition & Assessment → M1, except "Standalone note visit", "Note limits", "Add-on note in intake", "Visit outputs" → M2 *(Condition Selection – Work note)*
- Provider 01 Dashboard → M3, except "Queue Metrics" rows on EPIC-QUEUE-US-001 → M2 *(Patient Queue Management)*
- Provider 05 Visit Actions → M2, except "Declined Card" (EPIC-PAY-US-014) → M3 *(Payments – Charge on approval)*
- Provider 16 Platform & Non-Functional → All (included in every milestone, per user)

## Notes
- Patient 10 Communication & Notifications is M3 per the plan's Patient Portal column, even though SES (M1) and Twilio (M2) integrations land earlier.
- Patient 09 "Work / School Note" (portal view/download) stays M3 under "Visit Management – … work note".
