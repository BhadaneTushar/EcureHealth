# SPEC group — extraction notes

Group: SPEC. Output: `SPEC.json` (205 rows, REQ-SPEC-001 … REQ-SPEC-205). Stories mapped against `.work/stories-live.txt` (read in full, 346 lines; Removed/Covered stories never cited as coverage — validated by script).

## (a) Inventory

| File | Size / extent | Read status |
|---|---|---|
| `project-docs/client-documents/02-specifications/Ecura_EMR_Dev_Spec.docx` | 43,935 bytes; text export 463 lines incl. 26 tables (§1–§8 + closing) | Read in full from `.work/doc-text/…Ecura_EMR_Dev_Spec.docx.txt`; digest `digests/emr-dev-spec.md` used for navigation only. 182 rows. |
| `project-docs/client-documents/02-specifications/Ecura_Pharmacy_Toolkit.docx` | 21,450 bytes; text export 141 lines (Doc 1 fax packet, Doc 2 voicemail script, Doc 3 substitution card with 48 condition rows) | Read in full from `.work/doc-text/…Ecura_Pharmacy_Toolkit.docx.txt`; digest `digests/pharmacy-toolkit.md` for navigation. 23 rows. |
| Supporting (read for superseding decisions, not extracted) | Questions Sheet text (19 lines), MOM 2026-10-26 / 10-29 / 11-02 (Key Decisions, Feature Change Tracking, Open Items), `digests/00-index.md` conflicts #6–#10, `01-governing/00-START-HERE.md` line 134 (Phase 2 → Phase 1 refill visits) | Read |

Both documents have no comments in the `[COMMENTS]` block.

## (b) Prototype walk log

No prototypes assigned to this group. `prototype` is empty on every row.

## (c) Conflicts found (both sides recorded in `conflictsWith`; not resolved)

1. **Controlled substances** — Toolkit Doc 3 Flight Anxiety "Lorazepam 0.5mg … Sub within benzodiazepine class" vs Dev Spec §7.4 "non-controlled substances only", CIF Flight Anxiety (hydroxyzine, propranolol), MOM 2026-11-02 KD 17 "no control medications". Digest 00-index conflict #8. Rows REQ-SPEC-163, -199, -203.
2. **Charge timing / failure handling** — Dev Spec §3.3 and §6.1: charge after e-Rx, "Patient is NOT charged" if transmission fails; MOM 2026-10-29 KD 23: charge at approval, Rx sent only after payment succeeds; Questions Sheet §1: unresolved transmission failure is a refund case. Rows REQ-SPEC-080, -130, -131. Toolkit "flat fee at time of visit" vs charge on approval: REQ-SPEC-185.
3. **State check point and basis** — Dev Spec §7.3 "check at CIF submission, not at account creation", residence; MOM 2026-10-26 KD 2/3: website hard stop before account, current physical location, re-asked each visit. Rows REQ-SPEC-017, -160.
4. **Age check every visit** — Dev Spec §2 `date_of_birth` "at every visit" vs MOM 2026-11-02 KD 14 "only state re-asked on return"; under-18 DOB storage open (MOM 11-02 O4). REQ-SPEC-014.
5. **Visit status set** — Dev Spec `escalated`, `expired` vs sheet statuses (no escalated; "closed – no patient response" per Questions Sheet §6; DP 55). REQ-SPEC-031, -066.
6. **Queue urgency ordering** — Dev Spec "urgent flags surfaced to the top" vs EPIC-QUEUE-US-005 highlight only; DP 13. REQ-SPEC-064. Condition filter: Dev Spec §3.1 vs Overview O15 client comment "does not need to be filtered by conditions". REQ-SPEC-067. Empty-state KPIs vs MOM 2026-10-29 A11 (remove queue KPIs). REQ-SPEC-070.
7. **Session timeout** — Dev Spec 4 h physician / 2 h patient vs sheet note "30 minutes idle; replaces 4 hours" with no cited source. REQ-SPEC-150, -151.
8. **Audit retention** — Dev Spec "permanent — never purged" vs EPIC-AUDIT-US-008 "at least 6 years". REQ-SPEC-156.
9. **ID re-verification** — Dev Spec 2 years vs SRS Open Issue 22 (12 months). REQ-SPEC-144. ID method: Dev Spec ID only vs MOM KD 8 ID + selfie vs Overview O4 "any method". REQ-SPEC-140, -141.
10. **Single physician / patient scoping** — Dev Spec "same physician always", "one primary physician at launch", "physicians can only access patients assigned to them" vs MOM 2026-11-02 KD 18 (Super Admin, Physician, Staff), covering physician EPIC-DEC-US-018, DP 40. REQ-SPEC-008, -030, -147, -170.
11. **Refill flag semantics** — Dev Spec §4.2 refill flags "informational, not blocking" with amber/red chips vs MOM 2026-10-26 §6 refill red flags → referral letter at end, and MOM 2026-11-02 KD 13 "red flag auto-declines". REQ-SPEC-104, -108, -117. Clonidine: Dev Spec server-side block at submission vs MOM exclusion notice before the questionnaire (+ PCSK9 not in Dev Spec). REQ-SPEC-115.
12. **Configurability** — Dev Spec §7.3 code constant, §8.2 "1–2 days of development per condition" vs sheet/Requirements Summary configurable without release; MOM 2026-10-29 O9/A12 still open. REQ-SPEC-159, -167, -168.
13. **Condition count** — 45 (Toolkit) / 46 (Dev Spec) / 50 / 51 / 52 (other sources); DP 50. REQ-SPEC-006, -200, -201.
14. **Messaging scope** — Dev Spec MESSAGES allows general (non-visit) messages and 5 topics; MOM KD 18 visit-specific, 300 chars; Overview O12 lists different topics. REQ-SPEC-047, -049.
15. **Tech stack** — Dev Spec §8.4 Node/Python vs MOM 2026-10-26 KD 21 Java + Spring Boot (decided). REQ-SPEC-165, -177.
16. **Amendments** — Dev Spec §7.4 "future feature" vs EPIC-DEC-US-017 Retained in Phase 1. REQ-SPEC-164.
17. **Rejection SMS wording** — Dev Spec §3.4 fixed text vs MOM 2026-10-26 O4/KD 25 open. REQ-SPEC-090.

## (d) Items not verifiable / caveats

- The brief lists "210-character pharmacy note constraint, geofenced state statute injection, universal footer" under the Pharmacy Toolkit. **None of these appear in the Toolkit text**; they come from the Requirements Summary (§5/§6, another group's source). The Toolkit only gives the per-medication note template (REQ-SPEC-189). Recorded in the `gap` of REQ-SPEC-189 rather than invented as Toolkit rows.
- Escalate/Flag "eight reason options" are not listed anywhere in the Dev Spec (DP 51) — REQ-SPEC-087.
- Rejection "preset grid" contents are not in the Dev Spec — REQ-SPEC-083.
- Toolkit placeholders ([YOUR NPI NUMBER], [YOUR DEA NUMBER], [CT LICENSE NUMBER], [YOUR GOOGLE VOICE NUMBER], [YOUR FAX NUMBER], [Insert date]) are unfilled; no row depends on them.
- Phase 3 sections (§5, §6.2 P3, §6.4 automated labs, §8.2 futures) were extracted at section/feature granularity (one row per lifecycle/panel/queue block) rather than per field, since every item is out of scope (MOM 2026-10-26 KD 12). Per-field expansion is available on request.
- Fax packet and voicemail script are classified as off-platform (REQ-SPEC-193, -195); the only platform touches are the callback number on the e-Rx (REQ-SPEC-183), the pharmacy-usage view (REQ-SPEC-194, implied) and stock-out intake (REQ-SPEC-196, undecided per MOM 2026-10-29 O8).
- No acceptance criteria exist for any story cited here (AC exist only for the Patient Portal Website Flow section), so wording/threshold gaps are recorded once per row as "not stated; no AC exists" without separate missing-AC findings.
- Unnumbered Provider Portal row P40 (declined card at approval) has no story ID and was referenced by name only (REQ-SPEC-131).

## (e) Counts per coverage class

| Class | Rows |
|---|---|
| Fully Covered | 76 |
| Partially Covered | 67 |
| Not Covered | 46 (of which 24 are "No action (out of scope: …)" — Phase 3, MVP-excluded, off-platform or pure technical guidance) |
| Needs Clarification | 16 |
| Duplicate Coverage | 0 |
| Not Verifiable | 0 |
| **Total** | **205** (Dev Spec 182, Pharmacy Toolkit 23) |

Actions: Add 21 · Update 52 · Clarify 25 · No action 82 · No action (out of scope) 25. (Counts from the final JSON; REQ-SPEC-067 carries a combined action string, counted under its first action.)

Validation: `node -e "JSON.parse(...)"` passed; IDs sequential 001–205; all `storyIds` exist in the live dump and none is Removed/Covered.
