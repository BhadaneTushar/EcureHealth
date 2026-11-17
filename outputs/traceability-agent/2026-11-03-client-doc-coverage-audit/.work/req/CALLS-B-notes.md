# CALLS-B — extraction notes (2026-10-26 discovery / workflow-confirmation call)

Group: CALLS-B · sourceType `call` · rows: 130 (`CALLS-B.json`, validated with `JSON.parse`, IDs sequential, every story ID cited is a live Retained/Modified/New story).

## (a) Inventory

| File | Size | Read status |
|---|---|---|
| `project-docs/transcripts/2026-10-26-discovery-call.txt` | 85 KB, 523 lines, 1 h 43 min | Read in full (lines 1–524). Auto-generated transcript; speaker lines by Erica Perez quoted with line numbers and the nearest `HH:MM:SS` marker. |
| `outputs/mom-agent/date-mom/MOM-2026-10-26-discovery-workflow-confirmation.md` (cross-check only) | 44 KB | Read: Feature Change Tracking (1–23), Key Decisions KD 1–27, Action Items, Open Items O1–O11; keyword-checked the Discussion Summary for transcript details. Not a row source. |
| `outputs/mom-agent/date-mom/MOM-2026-10-29-…` and `MOM-2026-11-02-…` (supersession only) | — | Read: Feature Change Tracking, Key Decisions, Open Items. Used for `superseded` / `conflictsWith`. |
| `.work/doc-text/client-documents__01-governing__Questions Sheet.xlsx.txt` (supersession only) | 9 KB | Read in full. |
| `.work/stories-live.txt` | 112 KB, 347 lines | Read in full before mapping. |

Not extracted (other agent): `project-docs/ba-workflows/Call notes.docx`, `Questions asked in the call.docx`.

## (b) Prototype walk log

No HTML prototype was assigned to this group. The call itself walked three artefacts, cited in `prototype` where a row comes from them:
- Thinkitive demo prototype (Rushabh): website → condition page → state/age hard stops → account → questionnaire → ID → pharmacy → payment → confirm/submit → patient portal → provider queue → messaging (new message: topic, sub-option, 300 chars; provider "Needs reply").
- Thinkitive design prototype (Shubham): branding/logo, light+dark design system; public website; patient stepper (eligibility, health questions, treatment, identity, pharmacy, payment, agree-all, review, submit); patient portal (home with open visits/stage, visits, messages, prescriptions, payments, account, start new visit); provider portal (queue KPIs, sortable table, SLA tabs/sub-tabs, messaging filters/search/templates/reply, patient listing, configuration, profile/licence/sign-out, collapsible nav).
- Client HTML files screen-shared by Dr. Perez: UTI questionnaire (18+, female, pregnancy, fever/chills red flags, allergies; referral screen "your visit requires an in-person evaluation…", urgent cares by geolocation / primary care); `ecura-physician-dashboard.html` (reject visit → reason e.g. drug interaction → confirm rejection → no charge → rejected queue); refill HTML ("phase two refills": hypertension, hyperlipidemia, hypothyroidism; "Clonidine not available — rebound risk"; "PCSK9 inhibitor — specialist required").

## (c) Conflicts found (both sides recorded in the rows)

| Row | Side A (this call) | Side B |
|---|---|---|
| 017 | No data stored for any hard-stopped visitor (L76–80, after correcting L58–59) | MOM 2026-11-02 O4: date of birth now entered/stored — under-18 DOB storage open; 2026-08-23 drop-off capture wish (10-26 O3) |
| 018 | Account = name, DOB, mobile, home address, email, password (L68) | MOM 2026-10-29 KD 4 moved the address to before payment; EPIC-AUTH-US-015 (address at account) vs EPIC-FUL-US-008 (address before card) |
| 022 | No stops inside the questionnaire (L88, L323) | EPIC-INTAKE-US-003 911 screen / EPIC-MSG-US-010 988 stop mid-questionnaire; DP 4 |
| 029 | Referral page lists nearby urgent cares / primary care (L464) | Questions Sheet referral fields 1–8 have no urgent-care search; MOM 10-29 KD 16 "≥2 urgent cares near device location"; DP 30/57 |
| 033 | ID + selfie both mandatory (L107) | Overview tab O4 client comment "any form of verification" (DP 1) |
| 063 | Acute returns "as many times as they want" (L184) | CIF per-condition recurrence limits; EPIC-RET-US-003 / EPIC-CFG-US-022 |
| 082 | Queue KPIs accepted (L281) | MOM 10-29 A11 removes queue KPIs; 2-Nov analytics dashboard; EPIC-QUEUE-US-001 still has KPI cards |
| 099 | Hard-stop/red-flag logic needs a code deployment (Pranali L372–379) | MOM 10-29 FCT 23/O9 design makes it configurable; EPIC-CFG-US-008/009 "without a release"; SRS Open Issue 15; DP 23/46 |
| 106 | "Prescription not sent" has no auto-reply (L416) | MOM 11-02 KD 19 / EPIC-MSG-US-011 note: <4 h auto-reply, >4 h to Dr. Perez |
| 110 | 7-day window counts from approval (L445–447) | MOM 10-29 KD 5/O2: messaging from submission, anchor unconfirmed; DP 31 |
| 112 | Rejection SMS "was not approved" (L475) | Same call L481: generic "please log in for details" for HIPAA — 10-26 O4 still open |
| 124 | Refill red flags = last fill, BP, reactions (L140–144) | EMR Dev Spec §4.2 / EPIC-CDS-US-005 add TSH and overdue labs |
| 096 | Pregnancy red flag relaxed for some (dermatologic) conditions (L359) | CIF Library pregnancy red flags stand until the updated sheet arrives (11-02 A6) |

In-call corrections handled as one row with the final position: under-18 data (058→076), questionnaire location (L84→L327→L351), portal access timing (L30→L341), 2-per-year limit scope (L182→L184), rejection SMS wording (L475→L481), "seven weeks" slip (L441), cap of three vs two conditions (L212–215).

## (d) Items not verifiable / not extracted

- L311: Erica answered "Oh yes yes yes" to what she heard as "should I be able to see the patient's credit card detail". The question was about *entering* card details; the mis-hearing was not treated as a requirement to display card data (EPIC-PAY-US-008 uses secure fields). Flag for the PCI/AC discussion.
- L192 "rest of the flow same as acute": Rushabh's statement; Erica's "Correct. Correct." precedes it (row 119, attribution weak — MOM A11).
- L202/L210/L222: Thinkitive commitments (feasibility checks) — not requirements; not extracted.
- L493–515: scheduling of the next call (Thu 2026-10-29, 9:00 AM ET) — not a requirement.
- Transcript lines L151, L401, L404, L415, L418 are garbled cross-talk; nothing extracted from them.
- No AC exists for any Provider Portal story or non-Website-Flow Patient story; "no AC exists" is stated in gaps rather than per-requirement AC findings.

## (e) Coverage counts

| Class | Rows |
|---|---|
| Fully Covered | 92 |
| Partially Covered | 19 |
| Needs Clarification | 7 |
| Not Covered | 12 (of which 4 are Phase 3 out-of-scope: 071–074; 3 are design/tech decisions with no story: 076, 077, 118; 4 are the two-condition feature: 066–069; 1 NFR: 075) |
| Duplicate Coverage | 0 |
| Not Verifiable | 0 |
| **Total** | **130** |

Actions: Add 2 (059 follow-up questionnaire for returning acute patients; 075 Phase-3-ready architecture NFR), Update 16, Clarify 14 (incl. 3 Fully Covered rows with an open conflict: 017, 112; and 016), No action / out of scope 98.

## MOM cross-check (MOM-2026-10-26 vs transcript)

**MOM decisions not found in the transcript:** none — KD 1–27 all trace to transcript lines. Weak attributions the MOM already flags and that I confirm: KD 9 "rest as acute" (L191–192, Erica's "Correct" precedes the question); KD 19 "seven weeks" slip (L441).

**MOM Feature Change Tracking / Open Items — all 23 rows and O1–O11 have transcript support.** FCT 2 cites the 2026-08-23 drop-off wish from an earlier call (not in this transcript — correct, it is an earlier source).

**Transcript statements the MOM did not record (or recorded only in passing):**
1. L50 — a hard-stopped visitor "in the future can create an account" when in an eligible state (row 015).
2. L30 — Erica first described portal access as "for patients who have completed and gotten approved" before settling on account creation (row 020; the MOM O1 covers the questionnaire-location contradiction, not this one).
3. L154–155 — clonidine excluded because "it requires very close monitoring and we don't do that with this platform" (row 054; MOM §6 names clonidine/rebound only).
4. L161–162 — BP in the refill questionnaire is self-reported and she "won't fault them" (row 130).
5. L182 — the exact patient message at the first repeat refill ("you've received one refill… one more… then see your primary care doctor") — the MOM quotes it in §7 but has no decision/action for the count message (row 064).
6. L311 — the mis-heard "see the patient's credit card detail — oh yes" exchange (section d).
7. L321 — sex mismatch applies in both directions (row 120).
8. L461–462 — "one is the minimum" red flag triggers the referral (row 027; MOM §4 mentions it, no KD).
9. L269 — light **and dark** theme presented; MOM records it under branding but there is no decision on whether a dark theme is in scope (row 077).
10. L281–282 — sortable queue table and SLA sub-tabs accepted (rows 083–084; MOM §10 lists them, no KD; later 10-29 KD 19).
