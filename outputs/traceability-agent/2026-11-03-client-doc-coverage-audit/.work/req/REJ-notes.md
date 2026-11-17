# REJ — Rejection Response Library: extraction notes

Group: REJ · Output: `REJ.json` (100 rows, REQ-REJ-001 … REQ-REJ-100) · Date: 2026-11-03

## (a) Inventory

| File | Size / extent | Read status |
| --- | --- | --- |
| `project-docs/client-documents/02-specifications/Ecura_Rejection_Response_Library.docx` (text: `.work/doc-text/client-documents__02-specifications__Ecura_Rejection_Response_Library.docx.txt`) | 55,016 bytes docx; 562 extracted lines / 176 KB; title block, "How to use" + colour legend, 46 condition tables, Document Notes | Read in full (every line of the extracted text). 272 table rows = 271 rejection messages + 1 physician reminder row (Flight Anxiety). Per-row colour coding is **not recoverable** from the text (see d). |
| `project-docs/client-documents/digests/rejection-response-library.md` (navigation aid) | 88 KB | Read key rules, counts, build observations and boilerplate legend; per-condition tables cross-checked against the source text (counts match: 46 conditions, 271 messages). |
| `project-docs/client-documents/digests/00-index.md` conflicts #1, #4, #8, #12, #13, #14 | — | Read for cross-document conflicts; cited in rows. |
| Cross-references read for mapping (not assigned sources): PRD §6.7, §8.6, §9.5; SRS US-11.8, US-11.9, US-14.7; EMR Dev Spec §2 (rejection_codes), §3.4, §7.4; Messaging System Reference §1 (thread locking), U-6; New Auto-Response Templates B4/B5; Questions Sheet §1, §2, §6, §7 and Referral note; MOM 2026-10-26 §7, §16; MOM 2026-10-29 §9; MOM 2026-11-02 §9, §12, §14; CIF digest index/content gap and per-condition table. | — | Read the cited passages only. |

Story dump `.work/stories-live.txt` read in full (346 lines) before mapping.

Row layout: REQ-REJ-001…029 = platform behaviour from the intro/legend/usage notes/Document Notes; 030…054 = rows whose message text implies a behaviour other than a plain rejection; 055…100 = one content row per condition (46), each listing its rejection reasons.

Method: the JSON was produced by a small generator script (scratchpad `build-rej.js`) so the 46 per-condition rows share one schema; the file was then validated with the brief's `node -e "JSON.parse(...)"` command plus a key/coverage-string/evidence check (0 problems).

## (b) Prototype walk log

No prototype was assigned to this group. The live-design facts used (11 generic reject reasons, multi-select, "No charge", "Confirm and release") come from the sheet notes on EPIC-DEC-US-011, not from my own inspection; they are cited as "per sheet note".

## (c) Conflicts found (both sides)

1. **Reply channel (REQ-REJ-013).** Library: 271/271 messages say "you may reply to this message and I will respond as promptly as possible." Messaging System Reference §1: intake-routed threads are "permanently locked against patient reply after delivery", structured options only. Stories: EPIC-MSG-US-007 window per visit; EPIC-MSG-US-014 closes it "7 days after approval" — a declined visit is never approved. Index conflict #1; DP 20, DP 31.
2. **Which "not approved" text the patient gets (REQ-REJ-018).** Library: physician-edited, first-person, signed "— Dr. Perez, DO". New Auto-Response Templates (Dr. Perez, 27-Oct-2026) B4 "Visit not approved": AUTO-SEND, signed "Ecura Health", "physician may add a note". Index conflict #14.
3. **Red-flag visits (REQ-REJ-012).** PRD §8.6 / SRS US-11.9: library message pre-filled for red-flagged cases, physician releases. Questions Sheet (Referral Flow Clarification) + MOM 2026-11-02 §9 KD 13: red flag auto-declines at submit, generic In-Person Care Recommendation, no physician release. EPIC-CFG-US-009 still links a "rejection message" to each flag. DP 6.
4. **Emergency rows filed as rejections (REQ-REJ-017).** 20 rows carry the 911 sentence, 13 of them with no primary-care sentence. Platform splits Reject (B4: "no referral to urgent or emergency care") from Refer (B5, level). DP 57, DP 58.
5. **Levels of care (REQ-REJ-016).** Library destinations: PCP, OB/GYN/midwife, dermatologist, ophthalmologist, dentist, allergist, GI/colorectal, mental health, urology, oncologist, gynecologist, pediatrician. EPIC-CFG-US-009: Urgent Care or Emergency only. SRS US-11.8: four levels. DP 58.
6. **Refills "contact us and we can process that directly" (REQ-REJ-033).** 10 rows (Cold Sore Prevention, Eyelash, Facial Wrinkles, GH Suppressive, MPB, Motion Sickness, Premature Ejaculation, Seasonal Allergies, Smoking Cessation, Vaginal Dryness). Messaging Ref U-6 and Pharmacy Toolkit: new visit. MOM 2026-10-29 §9 KD 9: no refills for acute conditions; bridge refills only HTN/HLD/hypothyroidism, 2 per 12 months. Index conflict #13; DP 28. Row marked `superseded` by KD 9 but kept Needs Clarification because the maintenance therapies named are neither bridge conditions nor one-off acute courses.
7. **Rows that prescribe/adjust instead of rejecting (REQ-REJ-034, 036).** GH Acute L168, KP L262, Lice L269, Melasma L296, Nail Fungus L335, Perioral L360, Poison Ivy L371–372, Thrush L502, Vaginal Dryness L541, plus the Flight Anxiety reminder row L161. Each still opens "I am unable to approve your visit request". Index conflict #14.
8. **Controlled substances (REQ-REJ-037).** Flight Anxiety L156–157 mention benzodiazepines/"other controlled medications". Dev Spec §7.4 non-controlled only; CIF Flight Anxiety hydroxyzine/propranolol; Pharmacy Toolkit lorazepam; MOM 2026-11-02 §12 KD 17 "no controlled medications" (superseding). Index conflict #8.
9. **Pregnancy (REQ-REJ-039).** 17 conditions have pregnancy/breastfeeding rejection rows (case reaches the physician). CIF: pregnancy hard stop almost everywhere. MOM 2026-10-26 KD 24 / A7: relax for dermatologic conditions, client sheet pending. Stories gray out medications (EPIC-CFG-US-011, EPIC-MED-US-005). Index conflict #12.
10. **Under-18 and male-UTI rows (REQ-REJ-038, 040).** Unreachable under the website hard stops (EPIC-ELIG-US-002, DOB stored per MOM 2026-11-02 §9). Kept as fallback reasons; marked Fully Covered by the hard stop.
11. **Condition set and count (REQ-REJ-021, 022, 023).** Header "50 conditions" vs 46 tables. Library ⊃ CIF content: all 44 CIF conditions have a section; Shingles (CIF heading only) and Premature Ejaculation (no CIF) have sections with no CIF. No section for Birth Control, Emergency Contraception, ED, Performance Anxiety, Tickbite Prophylaxis, Work Note (nor CIF). Influenza row L227 redirects to a non-existent "influenza treatment" visit (REQ-REJ-045). Index conflict #4; DP 50.
12. **Clinical thresholds (REQ-REJ-047).** Library states ≥6 outbreaks/yr (suppressive), ≥3 UTIs/12 mo, ≥4 yeast/12 mo, BV third episode, influenza 48 h exposure window, shingles 72 h, cold sores 48–72 h, GH 72 h, breastfeeding infant <6 months. CIF differs or is silent (e.g. influenza exposure hard stop ">5 days"; recurrent UTI a Soft flag). CIF wins on clinical matters; DP 49.
13. **Reason model (REQ-REJ-002, 025).** One message per reason in the library; EPIC-DEC-US-011 / SRS US-11.9 / Dev Spec allow multi-select; design reportedly shows 11 generic reasons.
14. **Signature (REQ-REJ-006).** Fixed "— Dr. Perez, DO" vs EPIC-DEC-US-018 covering physician. DP 40.

## (d) Items I could not verify

- Per-row colour (Red/Amber/Blue/Green/Grey) — not present in the extracted text; REQ-REJ-009 marked Not Verifiable. This also blocks deciding which "counselling" rows (REQ-REJ-036) are informational vs declines.
- The live design's reject dialog (11 reasons, multi-select) — taken from the sheet note on EPIC-DEC-US-011, not inspected.
- Requirements Summary §2/§5 wording on the referral page sourcing — the Requirements Summary PDF is not in `.work/doc-text/` (deleted in the working tree per git status); PRD §6.7 and SRS US-11.8 were used instead for the "referral page uses the library text" link.
- Whether Dr. Perez's pending condition sheet (A7) changes any reason list.

## (e) Counts per coverage class (100 rows)

| Coverage | Rows |
| --- | --- |
| Fully Covered | 63 (44 per-condition content rows + 19 behaviour rows) |
| Partially Covered | 14 |
| Not Covered | 6 |
| Needs Clarification | 16 (incl. Shingles and Premature Ejaculation content rows) |
| Not Verifiable | 1 |
| Duplicate Coverage | 0 |

Actions: Add 3 (decline a work/school note; resubmission vs recurrence limit; all options excluded by allergy), Update 9, Clarify 24, No action 62, No action (out of scope) 2.

Stories most cited: EPIC-CFG-US-015 (all 46 content rows + 10 behaviour rows), EPIC-DEC-US-011, EPIC-REF-US-002, EPIC-CFG-US-004, EPIC-CDS-US-006, EPIC-PORTAL-US-006, EPIC-MSG-US-007, EPIC-CFG-US-009, EPIC-DEC-US-012.

No patient data appears in the source or in these outputs; all message text is template content.
