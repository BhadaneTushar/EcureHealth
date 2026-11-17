# PROTO-PHYS — extraction notes

Group: PROTO-PHYS (physician-side prototypes). Output: `PROTO-PHYS.json` (158 rows, REQ-PROTO-PHYS-001…158). Method: full read of each HTML/JS file (every string, handler and seed array); no browser session was needed because the files have no external data and all branches are visible in the JS. Stories dump `stories-live.txt` read in full before mapping. Later decisions taken from MOM 2026-10-26 / 10-29 / 11-02 (Discussion, Feature Change Tracking, Key Decisions Recap, Open Items), Questions Sheet (Dr. Perez), Messaging System Reference §1.

## (a) Inventory

| File | Size / lines | Screens | Read status |
|---|---|---|---|
| `project-docs/client-documents/03-prototypes/ecura-physician-dashboard.html` | 137 KB / 1,324 lines | 7 screens (Visit Queue + case review with 4 tabs and 5 decision sub-panels, Messages, Patients, Ledger, Analytics, Triage Log + modal, Settings) | Read in full (lines 1–1325, incl. CSS, TLOG_DATA, TMPLS, showComp config) |
| `project-docs/client-documents/03-prototypes/ecura-message-center.html` | 38 KB / 593 lines | 1 screen: inbox list, 4 thread details (2 needs-reply, 1 not-improving, 1 auto-resolved), patient sidebar, TEMPLATES (10) | Read in full |
| `project-docs/client-documents/03-prototypes/ecura-enhanced-messaging.html` | 63 KB / 886 lines | patient structured-message flow: 5 condition demos × topics, Step 2 builders, urgency screen, auto-response panel, Step 3 branches, submitted screen; AUTO_RESPONSES (7) + 6 inline auto texts | Read in full |
| `project-docs/client-documents/digests/prototypes.md` (sections for the 3 files) | navigation aid only | — | Used for section locations; not cited as source |

## (b) Screen-by-screen walk log

### ecura-physician-dashboard.html
- **Topbar / sidebar**: Ecura Health "Physician Portal", Dr. [Your Name], MD avatar. Sidebar: Clinical → UC Visit Queue (badge 7), Messages (badge 4), Patients; Phase 3 → CCM Panel (badge 12, navigates to ecura-phase3-dashboard.html); Finance → Ledger, Analytics; System → Triage Log, Settings; bottom Sign out (alert). Responsive rule hides sidebar < 860px.
- **Visit Queue**: header "Saturday Apr 11, 2026 · 7 visits pending review", buttons Sort: Oldest first, Batch review (no handler). KPI strip: Pending 7 / Flagged 2 / Approved today 23 / Rejected today 3 (clickable → Triage Log modal) / Revenue today $1,036 / Avg review time 1h 12m. Filter chips All(7) New(4) Photo(2) Urgent(1) (visual only, `chipOn`). 7 seed cards (UTI first visit CT; Shingles URGENT+PHOTO; Facial Acne NEW+PHOTO MA; Male Hair Loss; Birth Control refill RETURNING; BV; Genital Herpes). `selV()` selects card, removes unread dot, `hideAll()`, `resetAck()`.
- **Case tabs** (`switchTab`): Intake Form / Visit History / Photos / Chart Note. Only Sarah M.'s case is rendered regardless of selected card.
- **Intake Form tab**: patient header (initials, name, DOB/age/sex/city-state, visit ID EH-20260411-SM-001, tags FIRST VISIT, CT — ELIGIBLE, ID VERIFIED, SULFA ALLERGY, PCN ALLERGY, submitted time, "9 min in queue"). Sections: Chief Complaint & Symptoms (5 rows), Medical History & Safety (8 rows incl. BACTRIM CONTRAINDICATED), Medication & Pharmacy (3 rows incl. Pyridium add-on), Identity & Consents (7 rows). Acknowledgment panel: single checkbox (`ackToggle`), warning text, CSS comment "All 8 must be checked" (stale).
- **Decision panel**: 6 buttons disabled until ack. Sub-panels: Approve (Rx lines, pharmacy, "$39.99 on approval", SMS preview, Cancel / Approve & transmit → `showComp('approve')` modal with 6 ordered side-effects); Edit Rx (5 alternatives with safety badges, `selectAlt` → preview + SMS, Confirm → `confirmEditRx` modal with cancel-original protocol); Reject (10 reasons multi-select, internal note, SMS preview, "Confirm rejection — no charge to patient" → `confirmReject` modal; zero reasons allowed); Request Clarification (guidance box, 4 quick prompts via `fillCl`, textarea, SMS preview, Send → `showComp('clarify')` modal: Paused, $0 held, 72 h, auto-close); Refer — In-Person (no sub-panel; straight to `showComp('refer')` modal: Referred — closed, $0, SMS); Escalate / Flag (8 reasons, internal notes, Confirm → alert). All modals: Close / "Done — next visit" (reset).
- **Visit History tab**: visits table (Date, Condition, Prescription issued, Outcome, Notes; 3 rows), Allergy & Medication Record (4 rows), Message History (Date, Type, Subject, Resolution; 2 rows both AUTO-RESOLVED incl. a side effect).
- **Photos tab**: amber notice (no photos for UTI), Identity Document panel (thumbnail → alert viewer; ID type, Name MATCHES, DOB MATCHES, "verified at intake"), Photo Requirements by Condition table (8 rows, "Developer reference"), Photo Quality Standards (5 rows, "Enforced at patient upload").
- **Chart Note tab**: auto-populated note (11 sections) "Editable before finalizing"; Edit note / Save to chart (alerts); Prior Chart Notes accordion (2); Prescription Record table (2 rows PENDING).
- **Messages screen**: header counts, 4 stat tiles, Inbox chips All / Needs reply / Auto (visual), 4 threads, one thread view (header, Mark resolved, Reply, template bar of 4 → `fillReply`, bubble, reply textarea, Clear, Send reply → alert). TMPLS texts recorded.
- **Patients screen**: "Patient Database 47 total · 12 active", Export CSV (alert), + New patient, search box, condition select + Filter, table 5 rows (Patient+ID, Last visit, Condition, Visits, Status, Pharmacy, View); row click → alert "Open chart".
- **Ledger screen**: month selector, CSV/XLSX/PDF Statement (alerts), side nav Transaction Log / Monthly Summary / Pending / Tax-Expenses (no handlers), 4 KPI cards, 10-row table + total row.
- **Analytics screen**: 30-day selector, Export (no handler), 4 KPI cards, Top conditions bars, Visit outcomes bars + 4 counters, Daily volume bars (`data[]` of 11 days, hover title), Message resolution bars.
- **Triage Log screen**: header, Export CSV (`exportTriageLog` builds 8-column CSV), 5 stat tiles, chips All conditions / UTI / BV / Shingles / Other (`filterTlog`), count text, table rendered from `TLOG_DATA` (7 rows: fever, male sex, pregnant BV, rash near eye → 911, catheter, age 16, flank pain).
- **Triage Log modal** (from KPI): "Triage Log — Rejected Today", date, badges, 3 static rows, Export / View full log / Close.
- **Settings screen**: Save changes (alert); Physician profile (4 inputs), Notifications (5 toggles), Review & billing (SLA select, charge-on-approval toggle, Visit fee, Stripe payout select), Autoresponder controls (5 toggles, two fixed). All `.tog` elements toggle on click.

### ecura-message-center.html
- Topnav "Physician Dashboard", Dr. [Your Name]. Sidebar: Pending Visits (7), Messages (4, active), Completed, Referred; Admin: Templates, Settings (alerts).
- Stats row (Unread 4, Needs reply 2, Side effect 1, Auto-resolved 18, Auto-resolve rate 94%). Filter tabs All / Needs reply / Auto-resolved (`filterMsgs` by `data-cat`). 7 list items (3 needs-reply unread with dot, 4 auto-resolved).
- Thread details: Sarah (side effect: 4 templates, Mark resolved, Reply), James (refill: 3 templates), Linda (auto-resolved: green banner, auto bubble, patient follow-up reply, View chart, no reply box), Diane (not improving: Flag urgent, Reply, 3 templates). Tom/Amy/Mike have no detail panel (click shows nothing). Patient sidebar only for Sarah.
- JS: TEMPLATES (10 texts), `useTemplate`, `sendReply` (blocks empty; alert: deliver, log, Resolved), `markResolved` (alert), `showMsg`, `filterMsgs`.

### ecura-enhanced-messaging.html
- Nav: logo → ecura-conditions.html, "Physician on call" pulse. Condition tabs (Genital Herpes, Shingles, Birth Control, ED / PE, Facial Acne) switch the visit card and reset the form.
- Step 1: info notice (pharmacist name injected), 4 topics, Continue gated.
- Step 2 (`buildStep2`): herpes not_improving (4 groups) / med_question (4 options, 2 auto); shingles not_improving (4 groups, 2 urgent triggers); bc not_improving|side_effect (4 issues) / med_question (3, 2 auto); ed not_improving (3 groups) / med_question (4, 3 auto); acne not_improving (3 groups); fallback textarea (≥15 chars). `setA`/`setAGrid` single-select, urgent → `showUrgency`.
- Urgency bar: title, trigger message (URGENCY_MSGS or generic), Call 911 now (tel:911), go-back (`hideUrgency` deselects, deletes answers, disables Continue).
- Step 3 (`goStep3`): acne purge auto (weeks 1–3, or 4–7 + worse_first); bc missed pills → count question → `missedPillResolve` (3 texts); bc bleeding → months → early auto / established → review with hint; bc nausea auto; ed with_food → ed_timing auto; else `buildReviewStep3` (summary rows, optional detail textarea without limit, 24 h hint). `submitMessage` → submitted screen with MSG-<8 digits> reference.
- Auto panel: title, "Sent to your portal", text, note. AUTO_RESPONSES: herpes_suppressive, herpes_longterm, bc_timing, bc_interaction, ed_timing, ed_alcohol, ed_dose.

## (c) Conflicts found (both sides recorded in `conflictsWith` / `superseded`)

1. **Queue KPIs** — prototype 6 KPIs incl. Revenue today / Avg review time vs MOM 2026-10-29 §13 "KPIs to be removed" and MOM 2026-11-02 §7 analytics dashboard; EPIC-QUEUE-US-001 still retained with a different KPI set.
2. **Decision model** — prototype 6 buttons (Approve, Edit Rx, Reject, Clarify, Refer, Escalate) vs Requirements Summary §5 / DEC-013 note three outcomes (Treat / Clarify / Refer). DP 14.
3. **Red flags** — prototype offers "Red flag symptoms present" as a physician rejection reason and a Triage Log "for audit only" vs MOM 2026-10-26 §4 (referral at submit, shown to provider), MOM 2026-11-02 §9 KD 13 (system auto-declines, limited override pending O2), DEC-004 (Referred tab). DP 6, 13.
4. **Hard stops logged with identity** — TLOG_DATA has "sex: male" and "age: 16" rows with names/visit IDs vs MOM 2026-10-26 KD 4 / ELIG-001 (nothing stored). DP 24, 25.
5. **Redirect levels** — urgent care / primary care / OB / urologist / pediatric / ER vs Questions Sheet two levels (Urgent Care, Emergency). DP 58. "Nearby urgent cares displayed" vs Questions Sheet field list. DP 30, 57.
6. **Identity verification** — "verified at intake", no selfie vs MOM 2026-10-26 KD 8 (ID AND selfie) and IDV-002 (physician marks verified; Approve disabled until then). DP 1.
7. **Referral** — prototype Refer has no level-of-care choice, note or editable message vs DEC-012 / Questions Sheet referral fields. Referral SMS says "recommends an in-person evaluation" vs "only say to log in".
8. **Rejection** — prototype shows raw reason labels to the patient, no library message, allows zero reasons, "Rejected queue" vs DEC-011 (library message, ≥1 reason, Declined tab); rejection SMS wording still open (MOM 2026-10-26 O4).
9. **Edit Rx** — list-only substitution and immediate transmit from Edit Rx vs ERX-002 free edits before transmission / Questions Sheet §7 and ERX-010 cancel-and-replace; contraindicated option selectable vs CFG-011 gray-out. DP 18, 56.
10. **Clarification preset** "current state of residence" vs current physical location (MOM 2026-10-26 KD 3, DP 11). 72 h shown without the 24/48 h reminders (Questions Sheet §6). DP 19, 55.
11. **Refunds** — absent in prototype vs MOM 2026-11-02 §3 Refund section in the queue (PAY-002). Ledger shows condition per transaction vs Questions Sheet receipt rule (DP 60).
12. **Roles** — Ledger/Analytics in the physician nav vs MOM 2026-11-02 §13 (Super Admin only); MOM 2026-10-29 "no roles" superseded 2-Nov.
13. **Messaging** — Settings "Side effects always escalate" vs the same file's auto-resolved side-effect history row and Messaging Reference (orange urine INTAKE-ROUTED) vs MOM 2026-11-02 KD 19 (side effects to physician). Auto-resolved threads read-only / "No physician review required" vs Messaging Reference CDSS clause and MSG-016. Patient free reply after auto-response and no reopen options vs Thread Locking Policy. Free-text fallback ≥15 chars / no cap vs 300-char limit. 24 h response promise vs 27-Oct correction removing fixed promises. Topic list differs across Overview O12 / MOM 10-26 / Messaging Reference / MSG-007. Urgency "go back" vs hard stop. BC missed-2-pills rule ignores pack week (Messaging Reference distinguishes week 3). Auto replies labelled "Ecura Health (automated)" vs MSG-016 note (physician's name).
14. **Navigation inconsistency between prototypes** — dashboard sidebar vs message-center sidebar (Completed/Referred/Templates); four ID formats (visit, patient, ledger, Rx reference).
15. **Refill in queue** — Birth Control refill card vs MOM 2026-10-29 KD 9 (bridge refills HTN/HLD/hypothyroidism only).
16. **Pricing** — single Visit fee setting vs PAY-004 (per visit type) and CFG-005 (per condition): Duplicate Coverage, DP 22. Photo requirements: CFG-001 and CFG-022 both cover — Duplicate Coverage.

## (d) Items not verifiable / not extracted

- SMS sender number "+1 (888) 000-0000" is a placeholder (row marked Not Verifiable).
- "Batch review", ledger sub-views (Monthly Summary, Pending, Tax / Expenses), Analytics Export, Patients Export CSV, "+ New patient", nav alerts in message-center have no implemented behaviour; rows record the control only.
- Only one case (Sarah M.) is rendered whatever card is selected; other cards' detail content cannot be inspected. Message-center items Tom/Amy/Mike have no detail panel.
- Prototype typo "Amoxiillin" and stale CSS comment "All 8 must be checked" noted, not requirements.
- Seed/demo artefacts not turned into rows: condition demo tabs in enhanced-messaging, hover titles, colour palette, fonts, the empty-state CSS block (unused), `.ndot` positioning.
- EMR Dev Spec §3.2 checklist content and Requirements Summary §5 text were not re-read here (Requirements Summary PDF is deleted in the working tree); references to them rely on story notes and the brief.

## (e) Counts per coverage class

| Class | Rows |
|---|---|
| Fully Covered | 79 |
| Partially Covered | 41 |
| Needs Clarification | 23 |
| Not Covered | 12 |
| Duplicate Coverage | 2 |
| Not Verifiable | 1 |
| **Total** | **158** |

By source: physician-dashboard 117 (+8 shared with message-center); message-center 7 (+2 shared with enhanced-messaging); enhanced-messaging 24. By module: MSG 42, DEC 28, QUEUE 17, CASE 16, PAY 10, RPT 9, ERX 8, NOTIF 7, CLAR 7, USR 4, CFG 4, CDS 3, IDV 2, REF 1.
