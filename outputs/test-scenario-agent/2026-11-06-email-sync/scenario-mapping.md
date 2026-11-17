# Email decisions → test scenarios (live workbooks, read 2026-11-06)

Workbooks read live: Patient Portal Test Scenario (1BIIMzz…) and Provider Portal Test Scenario (1KpkVX…); snapshot in live.json, index in index.txt.
Verdicts: COVERED (no change) · PARTIAL (edit proposed in scenario-changes.json `modify`) · GAP (new row proposed in `add`) · SKIP (website copy / design asset / process, no scenario).
Proposals only — nothing written. K/L/M (Status, JIRA, Comments) are never touched; no QA-added rows changed or removed.

**Totals (47 decisions): 20 COVERED · 6 PARTIAL · 4 PARTIAL + GAP · 7 GAP · 10 SKIP** → 36 cell edits on 20 rows, 15 new rows.

| Decision | Verdict | Scenarios | Change |
|---|---|---|---|
| E-1028-01 step 2 image | SKIP | — | Design asset |
| E-1028-02 "typically within 2 hours" | COVERED | P TS-PORTAL-006, 027 | — |
| E-1028-03 "Emergency Contraception" | SKIP | — | Website copy |
| E-1028-04 no 24/7; hours 7am–1am ET 7 days; queue after 1am | COVERED | P TS-ELIG-049, TS-INTAKE-031/033/035/036, TS-PORTAL-007/009; V TS-SET-015/045/046 | — (hours are parametric; boundary values per TS-SET-045) |
| E-1028-05 "PLLC" | SKIP | — | Website copy (OQ-s1-17 partly resolved) |
| E-1028-06 launch-states sentence | SKIP | — | Website copy; state list itself is config (TS-WEB-030, TS-ELIG-037) |
| E-1028-07 Physician Credentials link, self-editable | COVERED | P TS-WEB-020/029/030; V TS-SET-023 | — |
| E-1028-08 "No visit needed" | SKIP | — | Website copy |
| E-1028-09 UTI page simplification; pregnancy manipulation; invite timing | SKIP | — | Copy/design; invite timing is an open question (not in OQ list) |
| E-1028-10 questions + consent → Submit → screening → payment + final submit | PARTIAL | P TS-FUL-036; covered by TS-INTAKE-024/028, TS-PAY-003 | modify TS-FUL-036 H |
| E-1028-11 clinical-hours setting drives site/portal | COVERED | P TS-INTAKE-035; V TS-SET-015/017/052 | — |
| E-1028-12 new + corrected auto-response templates | COVERED | V TS-MSG-014/015/018/079, P TS-FUL-061–063 | Template text checks follow the supplied PDFs (no row change) |
| E-1029-01 one antibiotic option incl. form | COVERED | P TS-MED-009/011/012 | — |
| E-1029-02 refill bridge $39.99 | PARTIAL | P TS-WEB-019 | modify H |
| E-1029-03 multiple label images with guidance | COVERED | P TS-INTAKE-047–052 | — (required vs optional still OQ-s3-20) |
| E-1029-04 BMP optional; 90-day if uploaded | PARTIAL | P TS-INTAKE-079, TS-INTAKE-134 | modify both H |
| E-1029-05 backdate 3 days | COVERED | P TS-INTAKE-099/122; V TS-SET-060 | — |
| E-1030-01 keep Team & Access | COVERED | V TS-SET-037–043 | — |
| E-1102-01 refill = "Chronic Medication Refill" category, no separate section | PARTIAL | P TS-WEB-031/032/061/062, TS-PORTAL-061 | modify D/F/H (11 cells) |
| E-1102-02 auto-charge on approval | COVERED | P TS-PAY-008/033/040, TS-WEB-014 | — |
| E-1102-03 after-hours warning | COVERED | P TS-ELIG-049, TS-INTAKE-031; V TS-SET-051 | — |
| E-1102-04 own autoresponder templates | COVERED | V TS-MSG-005/006 (own templates) | — |
| E-1102-05 queue shows all intake responses | COVERED | P TS-INTAKE-023; V TS-SET-044 | — |
| E-1102-06 analytics in physician dashboard | COVERED (conflict noted) | V TS-DSH-001–027 | No change: TS-DSH-014 says a Physician cannot see the Dashboard; Dr. Perez is physician + owner — see uncertain |
| E-1102-07 medication cards, not dropdown | GAP | — | add P TS-MED-069 |
| E-1102-08 two allergy cards; NKDA not preselected + exclusive | PARTIAL + GAP | P TS-MED-027 | modify TS-MED-027 H; add TS-MED-070 |
| E-1102-09 horizontal progress bar | PARTIAL | P TS-INTAKE-007 | append to H |
| E-1102-10 How it works alternating layout, large step-2 phone | SKIP | P TS-WEB-024 (step content only) | Layout/design check, not asserted |
| E-1102-11 client HTML is the reference | SKIP | — | Process rule |
| E-1102-12 docs supplied | SKIP | — | Source material |
| E-1102-13 note samples generated from responses | COVERED | V TS-VIS-083; P TS-INTAKE-122/126 | — |
| E-1102-14 Stripe, no PHI in Stripe fields | GAP | P TS-PAY-008 (vendor only) | add P TS-PAY-068 |
| E-1104-01 med list, OTC as Rx, NDC check | COVERED | V TS-CAT-016/059, P TS-MED-006 | — (NDC handling still OQ-s4-02) |
| E-1106-01 directions per option per condition; system-generated | GAP | P TS-MED-020 (generic) | add TS-MED-067, TS-MED-068 |
| E-1106-02 hidden (safety) vs greyed (history); ordering; no safe option | PARTIAL + GAP | P TS-MED-037/039/040/042/045/060; TS-MED-053–055 cover no-safe-option | modify 6 rows; add TS-MED-061, 062, 063 |
| E-1106-03 who chooses strength; physician can change at approval | PARTIAL + GAP | V TS-ERX-003 | modify TS-ERX-003 H; add P TS-MED-066 |
| E-1106-04 two-prescription options | GAP | — | add V TS-ERX-056 |
| E-1106-05 class allergies; penicillin→cephalosporin only if severe | GAP | P TS-MED-037/058 (sulfa, penicillin only) | add TS-MED-064, TS-MED-065 |
| E-1106-06 off-list from formulary with reason; patient notified | PARTIAL + GAP | V TS-ERX-032 (contradicts: "only list"); P TS-MED-017 | modify TS-ERX-032 D/F/H; add V TS-ERX-057 |
| E-1106-07 med information for all 252 options | PARTIAL | P TS-MED-021 | modify D/H |
| E-1106-08 CIF missing conditions + bridging refills done | COVERED | P TS-INTAKE-071–081 | — (content per CIF v7) |
| E-1106-09 DOB, age from DOB on submission day | COVERED | P TS-ELIG-004/026/027 | — |
| E-1106-10 "What state are you located in right now?" | COVERED | P TS-ELIG-002 (step 3 checks current-location wording) | — exact text could be added to H if wanted |
| E-1106-11 referral-urgency column | GAP | P TS-REF-014 (two levels only) | add P TS-REF-048 |
| E-1106-12 new Rx from a message within 7-day window | GAP | — | add V TS-MSG-109 (no user story yet) |
| E-1106-13 hero page prototypes | SKIP | — | Design task |
| E-1106-14 NDCs updated | COVERED | V TS-CAT-016 | — |

## Uncertain / not changed
- TS-DSH-014 (Physician cannot see Dashboard) vs E-1102-06: left unchanged; depends on whether Dr. Perez is Super Admin + Physician (OQ-VA-01, OQ-w5-14).
- Provider TS-CDS-006/043 grey pregnancy-unsafe meds in the physician's view; E-1106-02 governs the patient view, so these were left as is.
- TS-CDS-041 (grey option override): off-list prescribing is allowed through the formulary, but a direct override of an allergy-greyed option was not stated.
- TS-MED-042 "hidden wins" when allergy and pregnancy hit the same option is inferred.
- E-1106-06 patient consent "I understand my clinician may adjust my treatment" — TS-FUL-037's five verbatim statements may need this wording; not changed without the full consent text.
