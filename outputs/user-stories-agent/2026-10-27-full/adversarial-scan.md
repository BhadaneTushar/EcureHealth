# Adversarial Scan - user-stories-analysis.md (2026-10-27 full run)

Scope: `user-stories-analysis.md` (389 lines) against the checklist/agent rules, with the cited sources spot-checked. The analysis file was not edited.

Verdict: no High issues. REVIEW NEEDED only for the Medium items below; the arithmetic and citations are largely clean.

## Findings

| # | Severity | Location (ID or section) | Issue | Suggested fix |
|---|----------|--------------------------|-------|---------------|
| 1 | Med | EPIC-FUL-US-007 (Patient Portal, Condition Selection & Assessment) | Epic mismatch. "Upload condition photos" is clinical-questionnaire content, but it takes the FUL (pharmacy/fulfilment) epic. All 6 existing FUL stories are pharmacy search/consent. Every other new Condition Selection story is INTAKE or MED. | Renumber as EPIC-INTAKE-US-011 (next free INTAKE number). Update the §2 epic table (FUL Missing 1 to 0, INTAKE Missing 3 to 4) and the Source Reference "MOM 2026-08-22 (T2 l.117)" row. |
| 2 | Med | §0 S4, §3(3), §3(4), §6 item 3 | The Retained and TBD rows keep "As a provider" (PP r65 "provider Admin"). The rewrite to real roles is "optional - approve separately", so if the user declines S4 the sheet keeps the never-"provider" role rule broken on 60+ rows. | State the consequence in S4 and recommend approving it. Otherwise list the unrewritten rows as a known exception. Also give the TBD rows (e.g. EPIC-MSG-US-001) a proposed role wording. |
| 3 | Med | §3(3) EPIC-MSG-US-008 | The "Evidence" cell is empty (`\| ... \| \| Physician story on ...`). Every other TBD row cites evidence. The row is proposed as a TBD/duplicate but is untraceable. | Fill the cell, e.g. "Baseline PtP r39; duplicates PP r58-r60 (§3.3)". |
| 4 | Med | §3(1) Notes column: EPIC-DEC-US-011 (Modified story text), EPIC-CDS-US-005 (none), Notes of EPIC-ERX-US-008, INTAKE-US-008, RPT-US-003, CLAR-US-001 | AC-style detail leaks in. DEC-011 story text says "the patient is not charged, and the patient receives a specific portal message" (outcome clauses beyond a benefit). Notes carry thresholds and rules ("210 characters; never drug, dose or quantity", "Labs older than 365 days raise a flag", "greater of 10% or 20 threads", "Expires after 72 h"). The agent rules say no AC. | Trim DEC-011 to one benefit clause. Move the thresholds to "for AC" notes or drop them, as §3(4) already labels items "- for AC". |
| 5 | Med | §3(1) EPIC-CASE-US-010 vs EPIC-CASE-US-002; EPIC-CFG-US-015 vs EPIC-DEC-US-001 | Possible duplicate capability. Physician Brief "summary of patient data" overlaps the Facesheet overview, which this same run modifies to cite "Physician Brief labels". "Maintain rejection library" overlaps the Overview r17 "Manage standardized rejection responses" / PP r26. §3.3 lists neither. | Add both pairs to §3.3 with a rationale (Brief = decision-support panel with unassessed items, not the Facesheet). Or fold CFG-015 into the existing CFG content-management story (r74). |
| 6 | Low | Header line 3 | "scale **Enterprise**" is a stale residue. The scale system was removed in commit 0ff1805. | Delete the scale reference. |
| 7 | Low | Source Reference cells, e.g. EPIC-INTAKE-US-006, EPIC-FUL-US-007, EPIC-RET-US-001 | Shorthand filenames do not exist: "ecura-htn/hld/thyroid-questionnaire.html", "ecura-acne/melasma-questionnaire.html". The real files are `ecura-htn-questionnaire.html`, `ecura-hld-questionnaire.html`, `ecura-thyroid-questionnaire.html`, `ecura-acne-questionnaire.html`, `ecura-melasma-questionnaire.html`. | Write the full filenames. |
| 8 | Low | Source Reference cells, e.g. "MOM 2026-08-18 (T1 l.225-227)", "MOM 2026-08-23 (T3 l.632)" | The label says MOM but the line numbers are transcript lines (`project-docs/transcripts/01..04`). The lines themselves check out. §1 also admits "years partly unconfirmed" while the cells assert 2026. | Relabel as "Transcript T1 l.225-227" (or cite the MOM section). Confirm the year or drop it. |
| 9 | Low | §3 headings | Structure. Sections are labelled (1)-(4), then jump to "### 3.3 Potential Duplicates" with no 3.1/3.2 and no blank line before it (line 294). | Renumber 3.1-3.4 and add the blank line. |
| 10 | Low | §2 | "Covered" and "Partially covered" are used as classifications while "Covered" is also a Status value. In §2 it means proposed Retained, so a reader could set Status = Covered. | Rename the classifications, or note that they are not Status values. |

## Checks that passed (no action)

- Counts reconcile. PP 73 + PtP 40 + TPI 4 = 117 existing. Retained 83, Modified 23 (14/8/1), TBD 11, New rows 40 (30 New / 10 TBD). The per-epic table sums match.
- IDs are unique, follow EPIC-MODULE-US-NNN, have no gaps, and new rows are numbered after the existing ones, apart from the epic issue in #1.
- Every New and Modified non-Integration story reads "As a [role], I should be able to ..., so that ...". Roles are valid (Visitor, Patient, Physician, Coverage Physician, Administrator, Clinic staff, and "Physician or Administrator"). There are no estimates or priorities on new rows, and statuses are all in the allowed set.
- No Modified row is wording-only. Each adds a material change.
- Citations spot-checked and accurate:
  - Requirements Summary: §4 AVS via Puppeteer (supports INT-US-005); §4 optional two-factor; §4 visit history and referral page; §6 admin backend (users, reporting, QA); §7 launch state list, bundles, coverage physician; §5 refund line.
  - MOM 2026-10-26: KD 3, 5, 6, 8, 9, 11, 14, 17, 18, 19, 20 map to the cited §2, 4, 4, 5, 6, 9, 11, 14, 15, 15, 16. KD 26 and A12 are under §4. O2, O4, O5, O7-O11 and A3, A4, A7, A13, A14 match.
  - PRD: §6.7 (REFILL / WORK NOTE blocks sit under 6.7 Referral Page), §7.1, §7.5 (SMS no PHI), §8.3 (refill flags), §8.4 (re-auth and acknowledgment), §8.5 (210-character pharmacy notes), §8.8 (10% or 20), §12.1-6, §12.2-6/8/11/13/14.
  - Transcripts: T1 l.223, T2 l.117, T3 l.166-168, T3 l.632, T3 l.638-644, T4 l.85.
