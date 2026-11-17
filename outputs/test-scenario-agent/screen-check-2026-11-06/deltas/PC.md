# Screen check PC — Patient tab "04 Condition & Assessment" (2026-11-06)

Evidence: fresh capture of https://erica-khaki.vercel.app on 2026-11-06:
- `capture/qwalks.log` and `qwalk-*.json`: UTI ×5, HTN refill ×3, work note ×2, acne ×1
- `capture/notestep.log`
- the new-visit chooser in `capture/extras.log`

The AC wins over the design. Conflicts are logged as OQ-PC-NN; no scenario's expected result was changed to the design.

**Counts:** 11 updates · 8 adds (NEW-PC-01…08) · 15 OQs · 4 design-only items · 6 screen groups checked.

**Walk limitations:**
- The "uti-ny" walk selected Alabama: the state argument was split by the shell. Restricted-state behaviour is therefore not evidenced here; worker PA covers it with `hardstop.log`.
- HTN "flag" and "last" both stopped at the diagnosis question, so HTN red-flag answers further in the form were not walked.

## Screen-by-screen checklist

| Route / step | Elements checked | Covered by | Gap fixed | Conflict |
|---|---|---|---|---|
| UTI step 1 (state) + after-hours banner | state combobox, "not available in all states", banner "7am–1am ET, 7 days a week" | TS-INTAKE-031..036 | TS-INTAKE-032 test data (hours boundary) | state step → design-only (tab 01) |
| UTI steps 2–6 (history, symptoms, systemic, onset, risk factors) | radio/multi-select, "None of the above", step "n of 10" | TS-INTAKE-001, 003, 005, 006, 007 | NEW-PC-01 (None of the above exclusivity) | OQ-PC-02 |
| UTI step 7 (pregnancy) | conditional pregnancy question | TS-INTAKE-003 | — | — |
| UTI step 8 / Acne step 3 (drug allergies) | drug checkboxes, "No known drug allergies", free text | TS-INTAKE-011, 014 | NEW-PC-02 (contradictory answers) | OQ-PC-03 |
| UTI step 9 / Acne step 4 (medication history) | antibiotics in 6 months, "No current medications", free text | TS-INTAKE-011 | NEW-PC-02 | OQ-PC-03 |
| UTI step 10 (treatment preference) | choose medication / let physician choose | tab 05 (MED); not in scope | — | — |
| UTI submit → In-Person Care Recommendation | header, patient, date, condition row, level of care, no fee | TS-REF-009..014, TS-INTAKE-024 | — | OQ-PC-15 (condition not named); OQ-PC-14 (no 911 screen) |
| Every step: Close (x), Back | exit mid-form, back navigation | TS-INTAKE-016 (browser back/refresh) | NEW-PC-03 (Back + hidden conditional), NEW-PC-04 (Close → resume) | — |
| HTN step 2 (diagnosed?) "No" | immediate stop screen, "Return to conditions", "Change my answer" | TS-INTAKE-040, 041 | TS-INTAKE-041 updated | OQ-PC-04 |
| HTN step 3 (medication) | medication + dose dropdowns, tablets per dose, frequency radios, 3 label photos, "Strongly recommended", "JPG or PNG · Max 10 MB" | TS-INTAKE-042..052 | NEW-PC-05; TS-INTAKE-047, 049, 051 updated | OQ-PC-07, OQ-PC-13 |
| HTN step 4 (BP readings) | systolic/diastolic, mmHg, date + time, "At least 1 minute later", CVS/Walgreens hint | TS-INTAKE-054..056 | — | — |
| HTN steps 5–6 (location, calibration) | 4 locations; calibration only for home; step total 21→22 | TS-INTAKE-058, 007 | TS-INTAKE-007 updated; NEW-PC-03 | OQ-PC-01 |
| HTN step 7 (symptoms) | single checklist + None of the above | TS-INTAKE-069, 072 | — | OQ-PC-10 |
| HTN steps 8–9 (BMP) | "BMP in the past 12 months?" Yes/No/Not sure, optional upload, 4 result options | TS-INTAKE-059, 062 | — | OQ-PC-12 |
| HTN steps 10–21 | pregnancy, new meds/supplements, allergies + changed, missed doses, ran out in 3 months, days left, home monitoring, <130/80, PCP/cardiologist, last in-person date | TS-INTAKE-064, 065, 074, 077 | — | OQ-PC-11 (questions in no AC) |
| HTN step 22 (supply) | 30-day / 90-day | TS-INTAKE-079 | TS-INTAKE-079 test data | OQ-PC-09 |
| Acne step 2 | "Do your symptoms match the description?" | TS-INTAKE-002 | — | design-only |
| Acne step 7 (photos) | 2 slots (Affected area, Close-up), "Add the previous photo first", file hint, privacy line, submit inside the questionnaire | TS-FUL-026..031 | NEW-PC-06; TS-FUL-031 test data | OQ-PC-08 |
| Pharmacy & payment after submit (acne, HTN) | ZIP search, add-on note question, payment | tabs 03 / 08 / 04 (TS-INTAKE-106..110) | — | — |
| Add-on note (notestep.log) | +$15.00, total $54.99, first/last day calendars | TS-INTAKE-106..110 | TS-INTAKE-109 test data | OQ-PC-06; price → design-only |
| Note chooser + intro | New visit / Work or school note, $39.99, General/Clinical note | TS-INTAKE-082, 083, 092 | — | design-only (timings) |
| Note step 2 (limits) | acknowledgement checkbox | TS-INTAKE-098..100 | NEW-PC-08 | AC-017.2 item 2 (open) |
| Note step 3–4 (type, condition, symptoms) | Work/School; 9 conditions; 7 symptoms | TS-INTAKE-084, 085 | NEW-PC-07 | — |
| Note step 5 (status) Worsening | stop screen with "Change my answer" | TS-INTAKE-086, 087 | TS-INTAKE-087 updated | OQ-PC-04 |
| Note step 6 (dates) same day | First/Last day labels; Continue disabled | TS-INTAKE-088, 089 | TS-INTAKE-089 updated | OQ-PC-05 |

## Adds (temporary IDs; final IDs are assigned at apply)
| Temp ID | After | Scenario |
|---|---|---|
| NEW-PC-01 | TS-INTAKE-006 | "None of the above" is never stored together with a symptom |
| NEW-PC-02 | NEW-PC-01 | Contradictory allergy / medication answers are not silently stored as "none" (P1) |
| NEW-PC-03 | TS-INTAKE-016 | Back keeps answers; a hidden conditional question drops its answer |
| NEW-PC-04 | NEW-PC-03 | Close mid-questionnaire → unfinished visit → resume at the same step |
| NEW-PC-05 | TS-INTAKE-042 | Tablets-per-dose and frequency options reach the Physician |
| NEW-PC-06 | TS-FUL-030 | Photo slots fill in order; deleting an earlier photo blocks submit |
| NEW-PC-07 | TS-INTAKE-085 | Each absence condition and symptom can be selected |
| NEW-PC-08 | TS-INTAKE-100 | Limits acknowledgement gates Continue (if kept) |

## Open questions
See `PC.json` → `oq` (OQ-PC-01 … OQ-PC-15). The main ones:
- Mid-form stop screens with "Change my answer" (OQ-PC-04).
- Label photos optional in the design vs required in the AC (OQ-PC-07).
- Acne shows 2 photo slots vs 3 (OQ-PC-08).
- HTN questions that are in no AC (OQ-PC-11).
- The add-on note calendar accepts dates weeks in the future (OQ-PC-06).
- No 911 screen anywhere (OQ-PC-14).

## Design-only elements (no scenario)
See `PC.json` → `designOnly`:
- the state question as step 1 (tab 01 / PA)
- the acne description-match question
- the note intro timing copy
- the add-on note price

## Post-run note (2026-11-06)
- NEW-PC-01 dropped: duplicate of TS-INTAKE-129 (QA sheet review row, "None of the above" exclusivity, AC-EPIC-INTAKE-US-001.2). TS-INTAKE-129 survives.
