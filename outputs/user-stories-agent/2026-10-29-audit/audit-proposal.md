# Audit Log stories: sheet check and proposal (2026-10-29)

Sheet: 1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84, Provider Portal tab, section "Reporting & Audit"
Baseline: baseline.json (read 2026-10-29)

## In the sheet today
- Row 111, EPIC-RPT-US-004, Audit Log / View the audit log, status New, DP 39:
  "As an Administrator, I should be able to view the audit log of PHI access, decisions, prescriptions, and configuration changes, so that the practice can demonstrate HIPAA compliance."
- Row 110, EPIC-RPT-US-003, QA case review. This is the physician QA sample, not the audit log.

## Source evidence
- Requirements Summary §6 (HIPAA infrastructure): "role-based access separating patient, physician, and administrator access, and audit logging of all PHI access"
- PRD §9.7: "The audit log viewer covers PHI access, acknowledgments, decisions, configuration changes and refunds. Reports export to CSV."
- PRD NFR table, Audit row: "Append-only audit log, kept permanently: PHI reads and writes, acknowledgments, decisions, prescriptions, refunds, configuration changes"
- PRD §8.4: "Ticking and resetting are both audit-logged."
- ERICA client vision §7: "All steps logged in audit trail: Patient input. System auto-population. Provider approval/changes."
- project-context.md roles: Administrator handles "Catalogue, users, reports, refunds". The sheet does not use a "Provider" role.
- No source for: login events, permission changes, previous/new value display, or audit display configuration.

## Proposed stories (Provider Portal > Reporting & Audit)
| ID | Capability | Story | Status | Source |
|---|---|---|---|---|
| EPIC-AUDIT-US-001 | Record PHI access | As a System, I should record an audit entry every time a user views, creates, updates or deletes patient information, with the user, role, action, date and time, patient, affected record and outcome, so that all PHI access can be traced. | New | Req Summary §6; PRD Audit row |
| EPIC-AUDIT-US-002 | Record clinical and admin actions | As a System, I should record an audit entry for every acknowledgment tick and reset, visit decision, prescription, refund and configuration change, with the previous and new values, so that every clinical and business decision can be traced. | New | PRD §8.4, §9.7, Audit row |
| EPIC-AUDIT-US-003 | Record access events | As a System, I should record sign-in, failed sign-in, sign-out, MFA and role or permission changes, so that account access can be traced. | New | QA-added (HIPAA audit controls); not in client docs |
| EPIC-AUDIT-US-004 | View and filter audit log | As an Administrator, I should be able to view the audit log and filter it by date range, action type, user, patient and module, so that I can trace who did what and when. | New (replaces EPIC-RPT-US-004) | PRD §9.7 |
| EPIC-AUDIT-US-005 | View change details | As an Administrator, I should be able to open an audit entry and see the previous and new value of each changed field, so that I can see exactly what changed. | New | QA-added; not in client docs |
| EPIC-AUDIT-US-006 | Visit audit trail | As a Physician, I should be able to see a visit's audit trail of patient input, system auto-populated items and my acknowledgment, changes and decision, so that I can confirm how the visit was handled. | New | ERICA vision §7 |
| EPIC-AUDIT-US-007 | Export audit log | As an Administrator, I should be able to export the filtered audit log to CSV, so that I can share it for compliance review. | New | PRD §9.7 ("Reports export to CSV") |
| EPIC-AUDIT-US-008 | Protect audit log | As a System, I should keep audit entries append-only and permanently, block every user (Administrators included) from editing or deleting them, and limit audit log access to permitted roles, so that the audit trail can be trusted. | New | PRD Audit row |
| EPIC-AUDIT-US-009 | Audit display configuration | As an Administrator, I should be able to choose whether audit views show staff names or user IDs, so that the audit view meets the practice's needs. | TBD | No source |
| EPIC-RPT-US-004 | (existing) | unchanged text | Removed; note "Replaced by EPIC-AUDIT-US-004" | — |

## Open questions
1. Can the Physician (practice owner) open the full audit log, or only the Administrator?
2. Is audit display configuration (US-009) in Phase 1?
