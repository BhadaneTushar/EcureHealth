# CALLS-C — extraction notes (29-Oct and 2-Nov discovery calls)

Group: CALLS-C · sourceType: `call` · output `CALLS-C.json` (150 rows, REQ-CALLS-C-001 … 150, validated with `JSON.parse`).
Row count is below the 200–300 estimate because the same requirement stated in both calls (or restated by the MOM) was merged into one row with all references, and pure process items (scheduling, deliverable lists, "re-email the link") were not given rows (see §f).

## (a) Inventory

| File | Size | Read status |
|---|---|---|
| `project-docs/transcripts/2026-10-29 Discovery Call.txt` | 57 KB, 728 lines | Read in full (primary source for 97 rows) |
| `project-docs/transcripts/2026-11-02 Discovery Call.txt` | 52 KB, 365 lines (added by the coordinator mid-task) | Read in full (primary source for 53 rows; MOM 2-Nov used as cross-check only) |
| `outputs/mom-agent/date-mom/MOM-2026-10-29-integrations-and-design-flow-review.md` | 47 KB, 426 lines | Read in full — cross-check (all 24 Key Decisions located in the transcript, see §g) |
| `outputs/mom-agent/date-mom/MOM-2026-11-02-design-updates-and-discovery-closure.md` | 48 KB, 467 lines | Read in full — cross-check (see §g for MOM↔transcript differences) |
| `outputs/user-stories-agent/2026-11-03-work-school-notes/line-check-2026-11-03.md` | 4 KB | Read in full — each finding confirmed/refuted in §h |
| `.work/doc-text/client-documents__01-governing__Questions Sheet.xlsx.txt` | 9 KB | Read in full — written answers recorded in `conflictsWith` wherever a spoken statement differs |
| `.work/stories-live.txt` | 112 KB, 347 lines | Read in full (all tabs incl. Overview, Discussion Points) |

## (b) Prototype walk log

No prototype file was assigned to this group. Both calls were screen-shares of the live prototype (erica-khaki.vercel.app), which is not in `project-docs/`. Every screen the presenter named is recorded in the `prototype` field of the row it belongs to (website header, Get Treatment Now popup, condition page, eligibility hard-stop popup, check-your-email / activation, questionnaire, medication step, T&C, ID + selfie, pharmacy, card, what-happens-next, portal home, prescription modal, new message, top navigation, visit card, account sections (profile, pharmacy, cards, notifications, password, 2FA toggle, consents), refill label photos, hypertension refill, provider queue KPIs and tabs, case header/tabs, chart note, actions, approve confirmation, provider messages, patient listing, Conditions config, draft/publish, categories, questionnaire builder, eligibility, review hours, content libraries, roles & permissions; 2-Nov: progress bars, drug/allergy cards, treatment preference radios, clarification step, request-clarification dialog, refund request modal, refund queue section, payment-declined modal, work/school note intake question, $54.99 total, queue badges, analytics dashboard, audit log, after-hours warning screenshot, demo-only "preview outcome" control). The demo-only control is row 149.

## (c) Conflicts found (both sides recorded in `conflictsWith`)

| Row | Topic | Side A | Side B |
|---|---|---|---|
| 003 | Email vendor | Overview O32 "sendgrid" | 29-Oct: AWS SES |
| 004 | eRx vendor | Vendors column "Surescript"; DP 41 DrFirst/DoseSpot | 29-Oct: ScriptSure (conditional) |
| 005 | Payment vendor | Stripe (Thinkitive) | Erica's telemedicine concern; final choice still with Erica (2-Nov) |
| 006 / 137 | Roles | 29-Oct KD 3/22: one physician, no roles | 2-Nov KD 18: Super Admin / Physician / Staff in Phase 1 (supersedes) |
| 013 | Hard-stop popup "change the answer" | Prototype offers it | Questions Sheet discourages re-answering (written for red flags) |
| 015 | Home address | EPIC-AUTH-US-015 (at account creation) | 29-Oct KD 4: before payment, after verification |
| 020 | ID capture | Story: front and back; prototype: front only | Overview O4: any verification method acceptable (DP 1) |
| 022 / 110 | Card-capture point | 29-Oct "payment link"; 2-Nov "payment option removed" | MOM v1.1 card-only; 2-Nov work-note flow still enters card before waiting screen (O3) |
| 027 | Messaging window anchor | 10-26 and MSG-US-014: 7 days after approval | 29-Oct: from submission (O2); Pranali: after completion |
| 040 / 079 | Returning acute patients | 29-Oct "same thing again" | CFG-US-022 shorter return questionnaire; DP 29 |
| 045 / 127 | Age on return | ELIG-US-003 "age"; ELIG-US-001 "nothing stored if stopped" | 2-Nov: DOB stored and evaluated (O4) |
| 051 | Patient 2FA | Thinkitive: mandatory | Client silent; no live story (AUTH-US-008 cited by line-check is not in the dump) |
| 056 | Work-note add-on price | "like $15" example; $54.99 example | No price set (O6) |
| 057 | Backdating | HTML/design "no backdating" | 29-Oct: ≤ 3 days (supersedes) |
| 058 | 5-day rule | Request window 5 days from submission (Pranali, Erica agreed) | Design "max 5 days" duration |
| 062 / 064 / 065 | Referral page | 29-Oct: primary care + ≥ 2 urgent cares near current device location | Questions Sheet: 8 standard fields, levels Urgent Care / Emergency, no locations (DP 30, 57, 58) |
| 068 | Queue KPIs | 29-Oct A11: remove | EPIC-QUEUE-US-001 Retained; design still shows them |
| 085 | Configurable flag logic | 10-26 Pranali: code change | 29-Oct design: configurable (A12 open; DP 23/46) |
| 086 | Green flag | Builder offers it | Not defined in CIF legend or any story (DP 49) |
| 089–090 | Charge/transmit | ERX-US-005 "when I approve" | Charge at approval, Rx only after payment succeeds (29-Oct KD 23, 2-Nov KD 7) |
| 095 | Contact patient after pharmacy issue | MSG-US-001 Removed (no physician-started message) | 29-Oct: "contact the patient… second choice" (DP 61) |
| 096 / 103 / 104 | Refund initiator / channel / approver | Questions Sheet §1: patients via customer support; "authorized Ecura administrator" approves | 29-Oct: provider one-click; 2-Nov: portal button + provider review (DP 52, 54) |
| 109 | Refund reasons | Questions Sheet: duplicate charges, unresolved transmission failures, other errors | 2-Nov: duplicate visit, not received at pharmacy |
| 115 | Pharmacy change cut-off | FUL-US-004 "until approval" | 2-Nov "before I submit it" (transmission) |
| 125 | Red-flag outcome wording | Erica: "declined/rejected", automatic | Stories/QS: referred at triage, Referred tab; Declined tab = physician rejection |
| 126 | Red-flag override | QS: red flag → referral, no treatment | 2-Nov: possible limited provider override (O2) |
| 128 | Pharmacy filtering | 29-Oct "don't filter" | 2-Nov: ScriptSure-registered only (Thinkitive constraint; Erica did not object) |
| 135 | Controlled substances | 2-Nov: none | Pharmacy Toolkit lorazepam; Rejection Library benzodiazepines (C8) |
| 139 | Staff access | 2-Nov: no questionnaire access | CASE-US-002 gives Staff the facesheet incl. visits/prescriptions |
| 140 | Second physician | 2-Nov: cannot edit questionnaires / see analytics or ledger | CFG-* and PAY-US-003 written "As a Provider" |
| 146 | Auto-replied messages | 2-Nov line 274: > 4 h → physician | 2-Nov line 279: every auto-replied message still escalated; MSG-US-002 inbox scope (O7) |

## (d) Not verifiable

- Row 035 consent forms (lawyers; placeholders), 074 updated condition sheet (states, pregnancy gray-out, NDC), 118 work/school note sample PDF, 141 roles & permissions write-up, 148 autoresponder template document — all pending from Dr. Perez; none is in `project-docs/` as of this run. The 27-Oct auto-response PDFs exist and must be compared with what she sends.
- Erica's email with "image one" (bottle label layout) and her design-feedback email (referenced 2-Nov lines 7, 132) are not in `project-docs/`; the label capability itself is covered (row 066).
- The live prototype is not archived; `prototype` fields cite the presenter's description.
- EPIC-AUTH-US-008 and EPIC-RET-US-002, cited by the line-check, are not in `stories-live.txt` (no live or removed row), so rows 051 and 040 could not cite them.

## (e) Counts

| Coverage | Rows |
|---|---|
| Fully Covered | 81 |
| Partially Covered | 45 |
| Needs Clarification | 14 |
| Not Verifiable | 5 |
| Not Covered | 5 (060 negative rule, 092 rejected idea, 094 fax-into-chart, 149 demo control, 150 discovery closure) |
| Duplicate Coverage | 0 |

Actions: No action 88 (incl. 3 out-of-scope), Update 38, Clarify 24. Sources: 29-Oct 97 rows, 2-Nov 53 rows. 134 distinct story IDs cited; all exist in the live dump; none Removed/Covered.

## (f) Process items deliberately not given rows

Next-call scheduling (Mon/Thu cadence, Thu 2026-11-05 9 AM ET), Pranali's deliverables email, re-emailing the prototype link, demo link on Thinkitive's site, ScriptSure demo (A1), "start development after the Tuesday's call" (O11), timeline for lawyers/malpractice insurer (A14). All are in the MOMs' action tables; none is a product requirement.

## (g) MOM ↔ transcript cross-check

**MOM 29-Oct**: all 24 Key Decisions were located in the transcript (KD 1 lines 17–35; KD 2 37–55; KD 3 75–87; KD 4 131–175; KD 5 213–233; KD 6 235–255; KD 7 329–335; KD 8 265–291; KD 9 295–311; KD 10 313–323; KD 11 339–347; KD 12 361–365; KD 13 377–385; KD 14 393–433; KD 15 435–445; KD 16 451–489; KD 17 607–631; KD 18 495–501; KD 19 515–529; KD 20 531–545; KD 21 547–599; KD 22 593; KD 23 633–641; KD 24 687–709). MOM statements not literally in the transcript: (1) "AWS SES", "ScriptSure", "DrFirst", "DoseSpot" are the MOM's readings of the spoken "AWS SCS", "scripture", "doctor first", "do sport"; (2) "the payment step only collects the card" is the MOM v1.1 correction — the transcript says "payment link or payment option" [00:15:00]; (3) the MOM's 5-minute `[HH:MM:SS]` markers are block starts, so row references use transcript line numbers.

**MOM 2-Nov vs transcript** — MOM statements not found in the transcript: none of substance; the MOM writes "portal" where Erica said "through the website" for the pharmacy-change request (line 94). Transcript statements the MOM missed: (1) review hours are shown on the website **hero page** (line 135) — row 124; (2) the demo-only "preview outcome" control (line 41) — row 149; (3) the "only ScriptSure-registered pharmacies" filter is Pranali's statement, to which Erica answered on location, not on the filter (lines 195–200) — noted in row 128; (4) Erica first proposed "two general types of users… clinician… general staff" (line 301–303) before Pranali's three-role proposal (line 318) — folded into row 138; (5) Erica's unfinished "it's probably really like the top two…" about pharmacies (line 235) — not actionable, not extracted.

## (h) Line-check 2026-11-03 — confirm / refute

| Line-check finding | Verdict | Row |
|---|---|---|
| B: ELIG-US-002 is the first-visit website check; returns = ELIG-US-003 | Confirmed | 013, 043 |
| B: WEB-US-007 "Notified?" | Not in CALLS-C sources (no call statement on launch notification) | — |
| B: WEB-US-011 no design for footer link | Partly refuted: the credentials page itself was shown and accepted 29-Oct; only the footer link is a design gap | 009 |
| B: FUL-US-002 "near my current location" | Confirmed | 129 |
| B: RET-US-002 return-visit questionnaire open | Confirmed (RET-US-002 absent from the dump) | 040 |
| C: ELIG-US-003 "age" → "date of birth" | Confirmed | 045, 127 |
| C: AUTH-US-015 drop home address | Confirmed | 015 |
| C: QUEUE-US-006 add refund section | Confirmed | 105 |
| C: ERX-US-005 "charged successfully" | Confirmed | 090 |
| C: INT-US-002 ScriptSure | Confirmed | 004 |
| C: INT-US-003 AWS SES | Confirmed | 003 |
| D: ERX-US-005 / ERX-US-007 stale charge notes | Confirmed | 090 |
| D: DEC-US-014 / QUEUE-US-005 red-flag notes stale | Confirmed, with a wording caveat (declined vs referred at triage) | 125 |
| D: DEC-US-019 "no backdating" conflicts with 3-day decision | Confirmed | 057 |
| D: "no Administrator role" notes superseded | Confirmed | 138 |
| E: MSG-US-014 window anchor open | Confirmed | 027 |
| E: MSG-US-008 locked vs resolve/reopen | Not contradicted by the calls (29-Oct says "lock it"); low priority | 029 |
| E: ELIG-US-001 "nothing stored" vs DOB stored | Confirmed | 045, 127 |
| E: AUTH-US-008 optional 2FA vs mandatory | Confirmed open; AUTH-US-008 not in the dump | 051 |
| E: INT-US-001 Stripe pending | Confirmed | 005 |
| E: QUEUE-US-001 key metrics decision pending | Confirmed | 068 |
| E: "all other stories: no conflict" | Refuted in part — new findings: CFG-*/PAY-US-003 role vs second-physician limits (140); CASE-US-002 Staff clinical access (139); MSG-US-001 Removed vs "contact the patient" (095); referral page vs Questions Sheet fields (062–065); 5-day work-note rule ambiguity (058); green flag undefined (086); refund channel/approver (103–104) | as listed |
