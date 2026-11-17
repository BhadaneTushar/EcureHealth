# Screen check VA: Provider tabs 01–06 (design captured 2026-11-06)

**Counts:** 13 screens checked · 2 updates · 6 adds (NEW-VA-01…06) · 12 OQs (OQ-VA-01…12) · 6 design-only items.

## Screen → element checklist

| Route | Elements checked | Covered by | Gap fixed | Conflict / note |
|---|---|---|---|---|
| /physician: KPI tiles | Pending, Flagged, Approved today, Rejected today, Revenue today | TS-DSH-001/002/003/016 | | |
| /physician: Pending review | Rows: name, age/sex, First visit/Returning, condition + summary, allergies, pharmacy, type, state, submitted, flag; sort by 6 columns; page size 10/25/50/100; search "Patient, condition or visit ID" | TS-QUE-001/002/027/028/029/030/011 | | OQ-VA-03 (type label "Work or school note") |
| /physician: Awaiting clarification | Expires in ("42 h left"), Question sent ("Asked 1 day ago" + text) | TS-QUE-039/040 | NEW-VA-02 (time-left BVA) | OQ-VA-11 |
| /physician: Referral issued | Decided, Referred to (level), "Screened at intake", flag | TS-QUE-041, TS-REF-001/006/007 | | |
| /physician: Declined | Decided, Reason ("Recurrence limit"), flag | TS-QUE-042, TS-VIS-092 | | |
| /physician: Completed | Decided, Outcome, Prescription; "Payment failed · Waiting for approval"; "Refunded"; "Emergency reported" | TS-QUE-044/047 | | |
| /physician: Refunds | Request ID, patient, visit, charged, reason, time, status | TS-QUE-018 | | Design-only (filters and actions belong to VB tab 12) |
| /physician: badges | "Clarification received" Q/A popup; "Card details updated" brand ·· last 4 · amount | TS-QUE-045/046 | | |
| Header ⌘K search | Placeholder "Search by name, date of birth, email or phone" | TS-QUE-033 | | Design-only (prototype error page) |
| /physician/dashboard | Today/7/30/90; Visits submitted, Revenue, Approval rate (pts); trend This/Previous period; Outcomes; Revenue by visit type + Refunds; Top conditions (Visits/Revenue switch); States (Launch/Other); message stats + Open messages | TS-DSH-004…026 | NEW-VA-01 (period BVA) | OQ-VA-01 (Physician sees Dashboard), OQ-VA-02 (Referral rate), OQ-VA-12 |
| /physician/patients | Columns Patient (age/sex, email · phone), DOB, State, Latest visit (· N earlier visits), Status; sort; paging (Previous disabled on page 1, "26–31 of 31"); search; row → latest case | TS-QUE-005/006/008/032/034 | | |
| Case header | Case ID, initials, First visit/Returning, "CT — Eligible", ID verified, DOB, age, sex, city/state, visit ID | TS-CHT-001/002/003/031/032 | NEW-VA-03 (note-visit header) | OQ-VA-09 |
| Case: Physician Brief | Patient-reported condition + View in intake, Treatment selected by patient, Open items (red/yellow lists), Resolved "N checks passed" (expandable), Rules cannot assess, Reopen requested (Reopen visit / Decline) | TS-CHT-022/023/024/025/044, TS-VIS-029, TS-REF-014 | | |
| Case: Intake Form (count) | Groups, status chips, BP readings with time, yellow flag | TS-CHT-007/036/037/041, TS-CDS-011/045 | | |
| Case: Visit History | Visit count, current visit, allergy & medication record, Medications prescribed via Ecura, Medication changes since last visit, message history | TS-CHT-011/012/014, TS-CDS-047 | TS-CDS-047 updated; NEW-VA-06 (12-month BVA) | OQ-VA-10 |
| Case: Photos (count) | Identity document Verified, Government ID, Selfie, Name on ID Matches, DOB on ID, Verification status; clinical photos + Zoom | TS-CHT-018/019/043 | | Design-only ("Verify identity" action) |
| Case: Chart Note | Auto-populated, Edit note, Save to chart → "Chart note saved" | TS-VIS-018/074 | | |
| Acknowledgment | All 6 buttons disabled until ticked (Approve & Issue Note on note visits) | TS-VIS-015/071 | | |
| Approve & Prescribe | Red-flag override dialog; Confirm & approve (Rx, pharmacy, note 199/210, note preview); "Confirm it's you" re-auth | TS-VIS-001/031/094/080 | TS-VIS-001 updated; NEW-VA-04 (re-auth) | OQ-VA-07 |
| Request Clarification | Templates with answer options, own questions, Send disabled until a question is chosen; result panel "Expires in about 72 hours…" | TS-QUE-051, TS-VIS-087 | NEW-VA-02 | Template content belongs to VB (EPIC-MSG-US-005) |
| Refer — In-Person | Levels (Urgent Care / Emergency / Emergency — call 911 / OB/GYN), "$0.00 — no charge", "Referred — closed"; result panel | TS-VIS-012/067/069, TS-QUE-051 | | OQ-VA-04 (confirm without level), OQ-VA-05 (no message) |
| Escalate / Flag | 8 reasons, internal notes, Confirm disabled until a reason is chosen, "Escalated and flagged." | none before this check | NEW-VA-05 | OQ-VA-08 |
| Reject Visit | 10 reasons, internal chart note, "Confirm rejection — no charge to patient"; result panel | TS-VIS-008/010/061/062, TS-QUE-051 | | OQ-VA-06 (no patient message); design-only (care level on a rejection) |
| Decision panel (after decision) | Back to queue / Next case, Decision, Care level, Payment, Chart "Signed and locked · addenda only" | TS-QUE-022, TS-VIS-069 | | |

## Updates
- **TS-VIS-001:** the expected result now says that the "Confirm it's you" step is tested separately and is not re-entry of the prescription (OQ-VA-07).
- **TS-CDS-047:** the steps now read the Brief's Resolved checks and Visit History. The expected result notes that the design labels the count "this year" (OQ-VA-10).

## Adds
| Temp ID | Tab | Title (short) | Technique |
|---|---|---|---|
| NEW-VA-01 | 01 Dashboard | Period inclusion edges for Today / 7 / 30 / 90 days | BVA |
| NEW-VA-02 | 02 Queue | Clarification time-left at send, mid, near expiry, expiry | BVA |
| NEW-VA-03 | 03 Chart Review | Note-visit header shows sex and ID state | EP |
| NEW-VA-04 | 05 Visit Actions | Re-authentication after Approve & transmit | ST, EP |
| NEW-VA-05 | 05 Visit Actions | Escalate / Flag needs a reason and decides nothing | EX, EP |
| NEW-VA-06 | 06 CDS | 12-month window edge for the bridge refill count | BVA |

## Open questions
OQ-VA-01 to OQ-VA-12 are listed in VA.json `oq`.

## Design-only elements (no story)
- ⌘K search error page (prototype defect)
- "Decline card on approval" demo toggle
- "Verify identity" action
- Care level shown on a rejection
- Pharmacy Change and the out-of-state pharmacy flag (VB, tab 07)
- Refunds filters and actions (VB, tab 12)
