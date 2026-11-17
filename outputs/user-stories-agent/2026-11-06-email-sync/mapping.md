# Email decisions → user story sheet (snapshot 2026-11-06, sheet 1AKTvbah…)

Verdicts: COVERED · PARTIAL (modify proposed in changes.json) · GAP (add proposed) · DESIGN (design/copy only, no story change) · NONE (reference/process, no story change).
Status rule: modifying a Retained story → Modified; New/Modified stories keep their status.

| ID | Verdict | Story | Evidence / proposed change |
|---|---|---|---|
| E-1028-01 | DESIGN | WEB-US-010 | Step 2 image swap — design asset. |
| E-1028-02 | DESIGN | ELIG-US-006 | "typically within 2 hours" — copy. |
| E-1028-03 | DESIGN | CFG-US-004 | "Emergency Contraception" condition name — copy. |
| E-1028-04 | COVERED | CFG-US-016, INTAKE-US-019, WEB-US-010, QUEUE-US-002 | "set my review hours…"; "notice when I start a visit outside review hours"; FAQ; "oldest first". 7am–1am ET is AC. |
| E-1028-05 | DESIGN | USR-US-002 | "PLLC" — practice profile text. |
| E-1028-06 | COVERED | CFG-US-013 | "maintain the … launch-state list, so that … marketing reach". Ten-state text is copy. |
| E-1028-07 | COVERED | WEB-US-008, WEB-US-011, CFG-US-018 | Footer "Physician Credentials"; "keep my licences … so that … my credentials page stay correct". |
| E-1028-08 | DESIGN | WEB-US-010 | "No visit needed" — comparison table copy. |
| E-1028-09 | DESIGN | WEB-US-006 | UTI page simplification = copy. Open: portal invite timing. Pregnancy-manipulation concern relates to INTAKE-US-012 "Silent flag capture", which is **Removed** — not re-proposed (see notes). |
| E-1028-10 | COVERED | INTAKE-US-013, REF-US-003, FUL-US-006 | "submit my questionnaire and immediately learn whether I can continue online, so that I do not give ID or a card…". |
| E-1028-11 | PARTIAL | CFG-US-016 | Add: hours "shown on the website, in the Patient Portal and in automatic messages update without a release". |
| E-1028-12 | COVERED | CFG-US-019 | "add and edit auto-response templates…". Template content is AC. |
| E-1029-01 | COVERED | MED-US-002 | "choose my medication option, including its form…". |
| E-1029-02 | COVERED | CFG-US-005 | Price per condition configurable; $39.99 is AC. |
| E-1029-03 | COVERED | INTAKE-US-007 | "upload three guided photos of my prescription label". |
| E-1029-04 | COVERED | INTAKE-US-008, INTAKE-US-016 | Labs + "choose my supply"; BMP-optional → 90-day is AC. |
| E-1029-05 | COVERED | INTAKE-US-023 | "starting up to 3 days before today". |
| E-1030-01 | COVERED | USR-US-003 | "Manage team and access". |
| E-1102-01 | PARTIAL | WEB-US-009, WEB-US-013 | Remove "prescription refill" visit type / "bridge refill section"; refills = conditions in "Chronic Medication Refill" category, no separate section on website or portal. |
| E-1102-02 | COVERED | ERX-US-005, PAY-US-005 | "send … when I approve and the visit fee is charged"; "charged only if the Physician approves". |
| E-1102-03 | COVERED | INTAKE-US-019 | After-hours notice. |
| E-1102-04 | COVERED | CFG-US-019 | Provider adds/edits auto-response templates. |
| E-1102-05 | COVERED | CASE-US-003 | "read all of the patient's intake answers". |
| E-1102-06 | COVERED | RPT-US-002, RPT-US-003 | Headline numbers + breakdowns. |
| E-1102-07 | DESIGN | MED-US-002, MED-US-003, MED-US-007 | Card layout is design; function covered. |
| E-1102-08 | COVERED | MED-US-004 | Declare allergies; two-card layout = design; NKDA not preselected + mutually exclusive = AC. |
| E-1102-09 | DESIGN | INTAKE-US-001 | Horizontal progress bar. |
| E-1102-10 | DESIGN | WEB-US-010 | Alternating layout, Step 2 phone. |
| E-1102-11 | NONE | — | Process rule (client HTML = design reference). |
| E-1102-12 | NONE | — | Reference docs supplied. |
| E-1102-13 | COVERED | DEC-US-019, INTAKE-US-009 | Note built from standard template; general vs clinical. |
| E-1102-14 | PARTIAL | INT-US-001 | Add no-PHI rule for charges/receipts/metadata; vendors "Stripe (Square as fallback)". Retained → Modified. |
| E-1104-01 | COVERED | CFG-US-020, CFG-US-017 | NDC lookup, library. OTC-sent-as-Rx = AC. |
| E-1106-01 | PARTIAL | CFG-US-020 | Directions per condition, or worked out from answers. |
| E-1106-02 | PARTIAL | MED-US-005, CFG-US-011 | Contradiction: story greys pregnancy-ruled options; client says medical-safety rules HIDE, history (allergy on file, prior side effects) GREYS; ordering worked-before first. |
| E-1106-03 | COVERED | MED-US-002, ERX-US-002 | Selection rule per condition; physician changes strength/form/qty. Patterns = AC. |
| E-1106-04 | GAP | new ERX-US-012 | Two-prescription options sent together with pharmacy note on continuation. |
| E-1106-05 | COVERED (+PARTIAL via CFG-US-011) | CFG-US-011, MED-US-005 | Allergy by drug class added to CFG-US-011 wording; severe-penicillin rule = AC. |
| E-1106-06 | PARTIAL | ERX-US-003 | Add searchable formulary for off-list meds, reason recorded, patient notified. Consent wording = AC (FUL-US-005). |
| E-1106-07 | PARTIAL | MED-US-003 | Add how to take, precautions, when to stop/seek care. Retained → Modified. |
| E-1106-08 | NONE | — | CIF completed (input doc). |
| E-1106-09 | COVERED | ELIG-US-001, ELIG-US-002 | "date of birth"; "my date of birth shows I am under 18". |
| E-1106-10 | COVERED | ELIG-US-001 | "current state" — wording is AC. |
| E-1106-11 | COVERED | CFG-US-009, REF-US-003 | "urgency of Urgent Care or Emergency"; "recommended level of care". |
| E-1106-12 | GAP | new MSG-US-022 | New prescription from a message within the 7-day window. |
| E-1106-13 | DESIGN | — | Alternative hero prototypes. |
| E-1106-14 | NONE | — | NDC data update. |
| T4 items | NONE | — | Unanswered questions to client; no story change. |
