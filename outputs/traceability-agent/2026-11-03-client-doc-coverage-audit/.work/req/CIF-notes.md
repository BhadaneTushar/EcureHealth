# CIF group — extraction notes (2026-11-03)

Output: `.work/req/CIF.json` (204 rows, REQ-CIF-001 … REQ-CIF-204). Mapping target: `.work/stories-live.txt` (read in full: Overview, Provider Portal 118, Patient Portal 93, Integrations 6, DP 1–61).

## (a) Source inventory

| File | Size / pages | Read status |
|---|---|---|
| `project-docs/client-documents/02-specifications/Updated CIF_Library.docx.pdf` (text: `.work/doc-text/…Updated CIF_Library.docx.pdf.txt`, 15,678 lines) | 349 pages, 44 CIFs with content | Read in full via the digest `project-docs/client-documents/digests/cif-library.md` (2,305 lines, all four parts and the summary table) plus the source text for pp. 1–4 (cover, index, legend, first questionnaire) in full. Every per-condition page range was then verified against the source text by scripted counts (see (d)). Table columns are interleaved in the extraction, so multi-word phrases were counted on a line-joined copy. |
| `project-docs/client-documents/02-specifications/Ecura_Refill_CIF.docx.pdf` (text: `…Ecura_Refill_CIF.docx.pdf.txt`, 623 lines) | 14 pages (3 forms + Physician Decision Guide) | Read in full (no digest exists). |
| `project-docs/client-documents/digests/00-index.md` §Conflicts and gaps (#1–#15, other gaps, MOM open items) | — | Read for conflict citations. |
| Supporting: `outputs/mom-agent/date-mom/MOM-2026-10-26…`, `MOM-2026-10-29…`, `MOM-2026-11-02…` (intake/refill decisions via grep), Questions Sheet text (red-flag logic, Referral Flow Clarification), `outputs/acceptance-criteria-agent/AC-patient-portal-2026-11-03.md` (ELIG/INTAKE AC references) | — | Partly: only the sections that decide or supersede CIF rules. |

## (b) Prototypes
None assigned to this group. The `prototype` field is empty on every row.

## (c) Conflicts recorded (both sides in `conflictsWith`)

1. **Hard stop vs red flag (CIF legend p3 vs Dr. Perez 26-Oct / 2-Nov).** CIF: any red-font clinical answer terminates the form mid-way, referral page, no payment. Client: only state/age/sex are hard stops; clinical disqualifiers are red flags, the patient finishes, referral at submit, visit auto-declined. UTI fever/chills is the demonstrated example (CIF p332 Hard Stop vs MOM [01:30:00] red flag). Rows REQ-CIF-007, 012, 074, 132 (UTI), 203. 00-index.md #2, #10; DP 4, 5, 6, 13.
2. **"Ineligible" status.** Legend marks the case Ineligible; stories use Referred (EPIC-DEC-US-004) and MOM 11-02 says "declined"; provider override floated (MOM 11-02 O2). REQ-CIF-012.
3. **Flag classes undefined.** "flag for physician review" (plain, in every CIF), "Soft flag" (19×), "Soft redirect" (4×), amber "soft warning"/"Warning to Patient", "Hard Stop for hormonal options", red-font propranolol filter; only ONE red-highlighted Red Flag in 349 pages (Angular cheilitis pregnancy, p5). Refill CIF adds nine more labels (Escalate, Escalate/911, physician review, review if multiple, note, Seek in-person care today, OB/GYN coordination). REQ-CIF-018 … 024, 190. 00-index.md #3; DP 49.
4. **Pregnancy.** CIF hard stop ×43 (Angular cheilitis red flag with patient-visible text); MOM KD 24 relax for dermatologic conditions (A7 pending); prototypes red flag at submit; stories gray out (EPIC-CFG-US-011 / MED-US-005); Refill CIF thyroid: coordination flag, not a stop. REQ-CIF-039–042. 00-index.md #12.
5. **Sex gate list.** MOM: UTI, yeast, BV, ED. CIF: male stop only in UTI; female stop in Male Pattern Baldness; male stop in Menstrual Cramps; no gate in BV, Vaginal Dryness, Yeast. REQ-CIF-036, 080, 112, 115, 134, 135. DP 24.
6. **State warning names Alaska for all 15 states; "KS,," typo; design launch list (K8) and ED prototype (SC) differ; updated list pending (A7).** REQ-CIF-031, 032. 00-index.md #11; DP 27.
7. **Selection model.** EPIC-MED-US-002 "exactly one medication option, including its form" vs CIF: Angular "one or a combination"; BV oral + topical + add-on; Dandruff and Seasonal "and/or"; Acne max 2 from different categories; Heartburn 1 H2 + 1 PPI; MPB multi-select; Eczema cream/ointment, Eyelash size, Motion Sickness pack, tretinoin strength/vehicle/size sub-choices; Halitosis single fixed treatment accept/decline. REQ-CIF-078, 081, 086, 088, 092, 101, 103, 113. 00-index.md #15 (inverted routing: REQ-CIF-049).
8. **Gray-out vs clinician-side avoidance.** CIF leaves Bactrim (sulfa), ear drops (perforation), fluconazole (liver) selectable; stories gray out. REQ-CIF-071.
9. **2-hour promise** (CIF EoV 44×) vs review-hours-bounded target (Dr. Perez 27-Oct) vs Messaging 24 h. REQ-CIF-063. DP 15.
10. **Returning patient / recurrence.** CIF has no shortened questionnaire and no recurrence caps; EPIC-CFG-US-022 and EPIC-RET-US-003 assume both exist; MOM "two times a year" scope unclear. REQ-CIF-067, 068, 137. DP 29.
11. **Refill CIF vs spoken refill rules (DP 28).** CIF has no proof-of-prescription photos, no 6-month off-medication rule, no 2-per-12-months cap, no PCSK9 exclusion, no "bridge" wording, free-text medication/dose (MOM: dropdowns), fixed pharmacy/mail-order dropdowns (stories: map/search). REQ-CIF-155, 162, 191–195. Cover badge "Same physician every visit" vs covering-provider story (REQ-CIF-142, DP 40).
12. **Per-stop wording vs standardized referral.** CIF gives a reason-naming warning per stop; Questions Sheet requires one standardized In-Person Care Recommendation that never discloses the trigger, with non-urgent exclusions "handled separately". REQ-CIF-197. DP 5, 57.
13. **Controlled substances (Flight Anxiety).** CIF hydroxyzine/propranolol vs Pharmacy Toolkit lorazepam / Rejection Library benzodiazepines vs Dev Spec §7.4. REQ-CIF-094. 00-index.md #8.
14. **Lotrisone limits** differ between Intertrigo (45 g, ≤1 week groin) and Jock Itch (15 g, ≤2 weeks); metronidazole refills differ between Rosacea (2) and Periorificial (0). REQ-CIF-107, 109, 123.

## (d) Verification of the digest against the source text

Scripted per-page counts (`Ecura Health - N` footers used as page markers; 348 footers found) over each digest page range, pattern counts on text joined to one line:

- Global phrases: "What state are" 44; "Alaska" 44; "KS,," 44; "Wrong state" 37; "Age under 18" 37; "within 2 hours" 44; "board-certified physician will review" 43; "INSERT SELECTED MEDICATION" 41 (absent in Excessive Sweating, Lice, Poison Ivy); "preferred pharmacy" / "message you if any additional" 42; "Ineligible" 1 and "Internal Physician" 1 and "Referral Page" 1 and "No payment" 1 (legend only); "Red Flag" 2 (legend + Angular p5); "Soft flag" 19; "redirect" 4; "hormonal options" 2; "Propranolol/propranolol" 16 (all in pp. 114–121); "Autogenerate" 16; "Do NOT use on" 5; "File upload" 20; "upload" 74; "Multi select/Multi-select" 158; "Single select" 290; "trying to become pregnant" 11 (phrase splits across columns; the digest reviewer's own count of the pregnancy stop text is 43, accepted).
- Per condition (hard stop / stop / Soft flag / Flag / upload): every range returned counts consistent with the digest, e.g. Flight Anxiety 3 "hard stop" + 10 "Flag" + 0 upload; Nail Fungus 3 "Soft flag"; Ringworm/Rosacea/Seasonal/Yeast 2 "Soft flag"; Thrush/UTI/Vaginal Dryness/Sunburn/Scabies/Swimmer's Ear 1 "Soft flag" (two flags sharing one cell in Scabies and Swimmer's Ear — the digest lists both; accepted); Shingles p300 all zeros (placeholder confirmed); "upload" present in exactly the 20 conditions the digest lists as having photos and absent in the 24 it lists without.
- Medication names present in the text with plausible counts: Latisse 8, Xofluza 18, Winlevi 4, Fosfomycin 3, Vagifem 4, Varenicline 3, Scopolamine 2, Efinaconazole 3, Permethrin 7, Chlorhexidine 3, Secnidazole 3, Glycopyrronium 2, Ondansetron 4, Ciprodex 3, Estradiol 5, Fluconazole 8, Finasteride 2, Hydroxyzine 5, Oseltamivir 3, Ivermectin 6, Bimatoprost 4, Lotrisone 1, Hydroquinone 1, Bupropion 3, Nystatin 6, Macrobid 2, Bactrim 2, Meclizine 2, Famotidine 2, Lidocaine 6, Clobetasol 4, Tacrolimus 3, Pimecrolimus 2.
- Refill CIF greps: "clonidine" 4, "12 months" 9, "label" 1 (exact label name), "photo" 0, "bottle" 0, "bridge" 0, "6 month" 0 (only "dose changed in the past 6 months"), "PCSK9" 0, "Same physician" 1, no price.

Not verified line-by-line: colour attributions (red font vs highlight) rely on the digest's colour-aware extraction; the plain-text extraction carries no colour. Column assignments inside tables are the digest's reconstruction.

## (e) Items that could not be verified / out of reach
- 8 indexed conditions with no CIF content (Birth Control, Emergency Contraception, ED, Premature Ejaculation, Performance Anxiety, Tickbite Prophylaxis, Work Note; Shingles heading only) — rows marked Not Verifiable (REQ-CIF-002, 126). ED age range 30–65 therefore has no CIF source.
- Per-condition hard-stop/flag content is summarised in one row per condition (44 rows) as instructed; the individual question texts are in the digest per-condition sections and were not split into one row each.
- Pregnancy gray-out list, NDC IDs and the updated condition sheet (MOM 11-02 A6, 10-26 A7) have not been received, so the current CIF is treated as the written position.

## (f) Counts per coverage class (204 rows)

| Class | Rows |
|---|---|
| Fully Covered | 51 |
| Partially Covered | 100 |
| Not Covered | 18 |
| Needs Clarification | 33 |
| Not Verifiable | 2 |
| Duplicate Coverage | 0 |

By source: CIF Library 149 rows; Refill CIF 55 rows. Stories cited (all live, none Removed/Covered): 63 distinct IDs across ELIG, INTAKE, MED, FUL, REF, RET, CFG, CASE, CDS, DEC, ERX, PORTAL, PAY, QUEUE, MSG, RPT, WEB.

Recommended new stories (Not Covered rows): patient-facing advisory warning on an answer (continue, no flag); switch to a related condition from an answer (soft redirect); accept/decline a single recommended treatment; per-condition selection rules (max N, one per category, bundled options); answer-driven option recommendation/dose (outbreak frequency, weight band); count-based ("if multiple symptoms") flag rules; clonidine/PCSK9 exclusion notice; brand preference on thyroid refill; in-form educational notices; overdue-lab single-cycle allowance; non-clinical exit from a questionnaire; attorney-review launch gate.
