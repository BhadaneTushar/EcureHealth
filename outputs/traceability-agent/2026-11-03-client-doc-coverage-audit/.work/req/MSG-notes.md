# MSG group — extraction notes (messaging sources)

Output: `.work/req/MSG.json` — 222 rows, REQ-MSG-001 … REQ-MSG-222. Generated from a script, validated with `JSON.parse`, every cited story ID checked against `stories-live.txt` (no Removed/Covered story is cited).

## (a) Inventory

| # | File | Size / pages | Read status |
|---|------|--------------|-------------|
| 1 | `project-docs/client-documents/02-specifications/Ecura_Messaging_System_Reference.docx` (text: 1,762 lines) | 60 KB docx; §1–§5, 14 universal + 74 condition templates, 25 branching tables | Read in full. Digest `digests/messaging-system-reference.md` used for navigation only. 162 rows. |
| 2 | `project-docs/client-documents/02-specifications/Ecura_Autoresponder_Templates.docx.pdf` (text: 1,322 lines) | 29 pp, 2025 "Developer Reference" | Read in full. Superseded by #1 (its §1 says so). Identical templates were folded into the #1 rows (reference column lists both). Only 5 rows carry this file as `sourceFile` (label semantics, storage note, template limits, two escalation templates that #1 lists as a trigger but gives no text for: Shingles rash spreading, Hemorrhoids day 5+). PDF text has no page numbers; referenced by Part/template heading. |
| 3 | `project-docs/client-documents/Ecura Health — New Auto-Response Templates.pdf` (text: 385 lines; odd character in the txt name, matched by glob) | 12 pp, Dr. Perez 27-Oct-2026, templates A1–A3, B1–B7, C1–C3, D1–D7 | Read in full. 28 rows (one per template, plus variables, review hours, type semantics, open items, named sub-options). |
| 4 | `project-docs/client-documents/Corrections to the Auto-Response Template Library (1).pdf` (text: 297 lines) | 7 pp, Dr. Perez 27-Oct-2026 | Read in full. 25 rows (5 document-wide changes, U-3 rewrite, U-5 four versions, U-8/U-9 rewrite, {review_eta} insertions, 7 condition corrections). Text columns are interleaved by the PDF extractor (Problem/Change columns); wording was reconstructed carefully — the Flight-anxiety and Hemorrhoids rows are interleaved on p7 but unambiguous. |
| — | MOMs 2026-10-26 / 10-29 / 11-02 (Key Decisions, Feature Change Tracking, Open Items on messaging) | — | Read the messaging sections via grep; 2 rows carry the 10-26 MOM as source (7-day window; customizable replies). Other MOM decisions recorded in `conflictsWith` / `superseded`. |
| — | `stories-live.txt` (346 lines) | — | Read in full before mapping. |

Also consulted: `digests/00-index.md` (conflict #1 cited, not re-litigated), Questions Sheet text (clarification timer §6, edit-Rx §7).

## (b) Prototype walk log

No prototypes assigned to this group. Where the live design is cited (Content libraries Auto-send / Physician review / Emergency; inbox "Auto" filter) it comes from story source refs, not from a walk.

## (c) Conflicts found (both sides recorded in the rows)

1. **Lock vs window vs reopen** — Messaging Ref §1 "permanently locked after delivery" + 4-option selector · Corrections #4 "patient must be able to reopen" · MOM 10-26 KD19 7 days from approval · MOM 10-29 §7 from submission, one-week lock + in-person disclaimer (carried forward as A19 on 11-02). Stories (MSG-US-004/007/009) follow the reopen-within-window position; start event still open (10-29 O2). Rows 005, 008, 009, 010, 219, 221. Digest 00-index conflict #1 cited.
2. **Labels / "no physician needed"** — 2025 library "AUTO-RESOLVE, No physician needed"; Messaging Ref "Physician notified" on every template; Corrections #1 → AUTO-SEND / PHYSICIAN REVIEW / EMERGENCY; New Templates p1 "AUTO-SEND: No physician action needed"; MOM 11-02 O7 ("still gets escalated" vs "<4 h auto, >4 h to me"); EMR Dev Spec `auto_resolved`. Rows 033, 048, 161, 195.
3. **Time promises** — U-2 "within a few hours", U-11 "within 24 hours", U-10 "shortly", Shingles "as a priority" vs Corrections #5 {review_eta}; Messaging Ref §5 2-hour escalation review vs Corrections #5 "follow-up message timing [to be decided]". Rows 043, 044, 165, 176.
4. **Refill routing** — §1 chronic maintenance → ESCALATE vs U-6 every refill → new visit vs New Templates C1–C3 (auto-send to refill visit / not refillable / limit reached) vs MOM 10-26 ("we don't do refills"). Rows 024, 039, 208–211.
5. **Side-effect auto-sends** — Messaging Ref auto-sends Pyridium urine colour, Macrobid nausea etc.; Dr. Perez on 11-02 said side effects get no auto-reply, she answers from her template. Rows 018, 063.
6. **Emergency hard stop notification** — 2025 library "No physician notification required" vs Messaging Ref "Physician notified" vs Corrections #2 (log + dashboard flag, not a page). Rows 045, 170, 171, 187.
7. **Condition-specific trigger changes by Corrections** — Lice (second treatment vs 8–12 h), Scabies (4 weeks vs right away), Acne (pre-send irritation check), MPB shedding wording, Flight anxiety sedation wording, Shingles eye/ear (old library ESCALATE vs Ref HARD STOP). Rows 057, 124–128, 129–131, 093, 101–102, 154, 188–192.
8. **PHI in email** — New Templates B2/B4/B5/A2 name condition, medication, pharmacy and urgency level in the email body; EPIC-DEC-US-012 and DP 59 say SMS/email only say to log in. Rows 200, 203, 205, 206.
9. **Price hardcoded** — B2 and D1 say "$39.99" while EPIC-PAY-US-004 makes the price configurable. Rows 203, 212.
10. **Clarification reminders** — B6 single reminder vs Questions Sheet §6 reminders at 24 h and 48 h (DP 55); B7 "expired" vs "Closed – No Patient Response"; B3 "reply through your portal" vs 11-02 stepper-step design. Rows 204, 207, 208.
11. **Internal wording** — §4 condition intros use "auto-resolve"/"auto-resolvable", prohibited by §5. Row 159.
12. **Flight anxiety medication** — template mentions "an anxiolytic"; CIF lists hydroxyzine/propranolol; Pharmacy Toolkit lorazepam (00-index C8). Row 153.

## (d) Items that could not be verified

- ED "chest pain or vision change" URGENT HARD STOP: trigger listed, no screen text (row 083).
- Escalation/auto-send outcomes listed in branching tables with no template text: PE (2), MPB (2), Smoking-cessation nausea, Seasonal allergies 14+ days, GERD (2), Lice (2), Motion sickness (2), Flight anxiety bradycardia (rows 090, 103, 107, 118, 123, 127, 152, 156).
- The four "This did not answer my question" reason options are not listed in any source (row 010).
- `EPIC-RPT-US-005` (monthly 10% message sample) is referenced in the note of EPIC-MSG-US-016 and EPIC-RPT-US-003 but does not exist in the live sheet; treated as Not Covered → Add (row 163).
- New Templates bracketed placeholders ("[days]", "[and lab work]", "[only if cancellation is allowed]", "[including controlled substances]", urgency wording in B5) remain unfilled by the client.
- Review-hours days and unreviewed-visit expiry remain client open items (New Templates p2).

## (e) Counts per coverage class

| Class | Rows |
|-------|------|
| Fully Covered | 8 |
| Partially Covered | 179 |
| Not Covered | 10 |
| Needs Clarification | 16 |
| Not Verifiable | 9 |
| Duplicate Coverage | 0 |
| **Total** | **222** |

By source: Messaging System Reference 162 · New Auto-Response Templates 28 · Corrections 25 · Autoresponder Templates (2025) 5 · MOM 2026-10-26 2.

Method notes: template rows (type `content`) are mapped to EPIC-CFG-US-019 (library maintenance) and EPIC-MSG-US-011 (auto-routing) as Partially Covered because the stories give the capability but no story or AC names the template, trigger or wording; the recommended action is to seed the library (Update EPIC-CFG-US-019) rather than one story per template. Per-condition branching tables (25 rows) all recommend one new story: "Configure per-condition message sub-options and routing outcomes (Step 2 branching)". Where Corrections (Dr. Perez written instruction, highest precedence) changes a template, the Messaging Ref row is kept and `superseded` names the correction.
