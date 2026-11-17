# PROTO-QB — extraction notes

Group: PROTO-QB (melasma, work/school note, HTN/HLD/thyroid refill prototypes, Phase 3 context files, work/school note client documents). Rows: `PROTO-QB.json` (151 rows, REQ-PROTO-QB-001 … 151). Read method: every HTML file was dumped in full (body + script, CSS skipped, inline base64 images truncated) and read line by line; the Playwright MCP was not needed because all branching is in plain `onclick` handlers and small JS functions that were read directly.

## (a) Inventory

| # | File | Size / screens | Read status |
|---|---|---|---|
| 1 | `03-prototypes/ecura-melasma-questionnaire.html` | 154 KB, 1637 lines; login + 12 numbered steps + current-meds + triage overlay + photos / redirect + fulfil + summary (17 screens) | Read in full (L371–1636; CSS L8–370 skipped; one base64 logo truncated) |
| 2 | `03-prototypes/ecura-work-note.html` | 72 KB, 1130 lines; login + 8 steps + summary (10 screens) | Read in full (L169–1129) |
| 3 | `03-prototypes/ecura-htn-questionnaire.html` | 60 KB, 1020 lines; login + 9 steps + pharmacy + summary (12 screens) | Read in full (L174–1018) |
| 4 | `03-prototypes/ecura-hld-questionnaire.html` | 65 KB, 1158 lines; login + 9 steps + pharmacy + summary (12 screens) | Read in full (L188–1156) |
| 5 | `03-prototypes/ecura-thyroid-questionnaire.html` | 75 KB, 1247 lines; login + 10 steps + pharmacy + summary (13 screens) | Read in full (L197–1245) |
| 6 | `03-prototypes/ecura-ccm-htn.html` (Phase 3) | 74 KB, 1257 lines; login + 10 steps + summary (12 screens) | Read in full (L214–1255) — context only |
| 7 | `03-prototypes/ecura-phase3-dashboard.html` (Phase 3) | 69 KB, 710 lines; 5 screens (panel, labs, outreach, analytics, renewals) + patient detail overlay (9 patient records) | Read in full (L234–708) — context only |
| 8 | `Ecura-Work-School-Note-Template-Fields.pdf` (text) | 1 page | Read in full |
| 9 | `Ecura-Sample-Work-Note-General.pdf` (text) | 1 page, EH-2026-0001 | Read in full |
| 10 | `Ecura-Sample-Work-Note-Clinical.pdf` (text) | 1 page, EH-2026-0002 | Read in full |
| 11 | `Ecura-Sample-School-Note-General.pdf` (text) | 1 page, EH-2026-0003 | Read in full |
| 12 | `Ecura-Sample-School-Note-Clinical.pdf` (text) | 1 page, EH-2026-0004 | Read in full |
| — | Supporting: `ba-workflows__Deviation sheet.docx.txt` (Work Note, add-on, Clinical Photo, Refill config sections); MOM 2026-10-26 §6, §7, §9; MOM 2026-10-29 §9, §10, §11, §13, decisions/open items; MOM 2026-11-02 §1, §6, §9, A2/O6; Questions Sheet (all); `00-START-HERE.md` §3–4; Requirements Summary L60–99 (Phase 1 refill + Phase 3 extension points); `digests/prototypes.md` melasma/HTN/HLD/thyroid/work-note/ccm/phase3 sections (navigation only); `stories-live.txt` (all 347 lines); AC file (refill/note mentions only) | — | Read as listed |

## (b) Screen-by-screen walk log

### ecura-work-note.html
- **Login** (L186–206): email/password, Sign in → Step 1; links to `ecura-register.html`, `ecura-reset.html`; 18+/not-for-FMLA notice.
- **Step 1 Note usage and limits** (L210–262): three meters (0 of 1 month, 1 of 3 per 6 months, 1 of 6 per year), hidden `limitOk` "Note limit reached" box (never triggered), limits line "1 per month · 3 per 6 months · 6 per year · Maximum 5 consecutive days · No backdating", "not appropriate for" list (5 items). Continue always enabled.
- **Step 2 Note type** (L266–292): Work Note / School Note cards; Continue after pick.
- **Step 3 Condition** (L296–331 + `SYMPTOM_MAP` L817–827): 9 conditions; symptom grid 6–8 items; 0 selected → disabled, 1 → warning, ≥2 → "Symptoms confirmed".
- **Step 4 Symptom status** (L335–376): Improving / Resolved / Worsening (→ `worsStop` warn box, Continue disabled). Optional fever card: No / Yes (→ temperature 97–106 °F) / did not take.
- **Step 5 Absence dates** (L380–430 + `chkDates()` L874–917): start min=today; errors backdate (red), return ≤ start, range >5 days (warn); success "<start> through <return> (n days)".
- **Step 6 Note details** (L434–465): legal name, DOB (<18 → `dobStop`), employer/school (optional), supervisor (optional); Continue needs name + DOB ≥18.
- **Step 7 Note format** (L469–515 + `buildReceipt()`): General / Clinical cards; HIPAA privacy notice; "Your note request summary" receipt (type, patient, condition, dates, format, employer).
- **Step 8 Review and submit** (L519–550): 5 attestations ca1–ca5 all required; request summary with "Charge $39.99 on physician approval"; Submit → `submitNote()`.
- **Summary** (L554–627): "Request Submitted … within 2 hours"; What happens next rows; locked-note reminder; `renderHomecare()` tips per condition (`HOMECARE` L631–739); developer-only sample note (Note ID EH-YYYY-random, issued today, title by type, patient/DOB, employer/attn rows hidden if blank, certify text by format, clinical block, disclosure, scope limitation, signature "NPI: [Pending approval] · License: [Pending approval]", footer); portal link; Print.
- No state step, no ID/selfie, no pharmacy, no card, no physician screen.

### ecura-htn-questionnaire.html
- **Login** (L189–208): sign in / guest / create; 18+ existing-diagnosis notice.
- **Step 1 State** (L210–245, `BLOCKED` L766): 15 blocked states → `stateStop` + "Choose another state".
- **Step 2 Diagnosis** (L247–272): Yes/No; No → `diagStop` "In-person visit required".
- **Step 3 Medication** (L274–402): clonidine notice; `medName` 38 options / 7 optgroups; `HTN_DOSES` per med (L800–839); tablets ½/1/1½/2; frequency 4 options; `rxSummary`; hidden `clonStop`; bottle photo upload (optional, JPG/PNG 10 MB); eligible-medication note.
- **Step 4 Blood pressure** (L404–449, `chkBP()` L899–913): two readings + dates, all required; max ≥180/≥110 → `bpStop` (Call 911, blocked); >150/>95 → `bpWarn` (continue).
- **Step 5 Symptoms** (L452–486): single-select; none / warn (5) / critical (chest pain, SOB at rest → `sympStopBox`, blocked).
- **Step 6 Labs** (L488–513): BMP 12 months Yes (optional month) / No (overdue notice) / Not sure.
- **Step 7 Meds & allergies** (L515–546, `chk7()`): new Rx Y/N (+textarea), supplements Y/N (+textarea), allergies text required.
- **Step 8 Adherence** (L548–577): missed doses (3), days remaining (3), refill policy box.
- **Step 9 Identity & consents** (L579–618, `chk9()`): name, DOB (<18 → `ageStop`), ID upload (optional in code), c1–c3 required.
- **Pharmacy** (L620–659): chain tiles, search (>3 chars), 3 hard-coded New Haven results, mail-order list; Submit.
- **Summary** (L661–712): What happens next; refill policy reminder; PCP box; 5 home-care sections; "When to seek immediate care" (6); portal link; print.

### ecura-hld-questionnaire.html
- Login, Step 1 State, Step 2 Diagnosis (fasting lipid panel stop) as HTN.
- **Step 3 Medication** (L292–395): PCSK9 notice; 17 options / 4 optgroups; `HLD_DOSES` L931–949; `pcsk9Stop` on name match (Repatha/Praluent/evolocumab/alirocumab, none in list); tablets ½/1/2; frequency 5 options; bottle photo.
- **Step 4 Statin side effects** (L398–464, `sym4Toggle()` L1022–1041): multi-select 7 + None; dark urine → red stop + Call 911 (blocked); muscle/weakness → warn; jaundice/RUQ → in-person warn (continue); nausea/memory → none.
- **Step 5 Lipid panel** (L467–536, `chkLDL()`): Yes → LDL/TC/HDL/TG + month, LDL bands <70/<100/<130/≥130; No → "required for refill approval … short bridge supply" notice; Not sure.
- **Step 6 Grapefruit & supplements** (L539–589): grapefruit (warn), red yeast rice (warn box), CoQ10 (info); all three required.
- **Step 7 Medications & allergies** (L592–632): new Rx, antifungal/antibiotic (warn), allergies; all required.
- **Step 8 Adherence** (L635–667), **Step 9 Identity** (L670–712), **Pharmacy** (L715–754), **Summary** (L757–846: 4 home-care sections, "When to seek care promptly" 5 items) as HTN.

### ecura-thyroid-questionnaire.html
- Login, Step 1 State, Step 2 Diagnosis (TSH blood work stop) as HTN.
- **Step 3 Medication** (L310–412): methimazole/PTU notice; 12 options / 4 optgroups; `THYROID_DOSES` L1015–1028 (levothyroxine 15 doses; desiccated grains); tablets ½/1/1½/2; frequency 4; hidden `methStop` (unreachable); bottle photo; eligible list.
- **Step 4 Undertreated** (L418–453): 11 symptoms multi-select, ≥3 → warn; never blocked.
- **Step 5 Overtreated** (L459–499): 9 symptoms; palpitations/heart → `sym5Stop` warn box (can submit); ≥2 → warn.
- **Step 6 TSH** (L505–571, `chkTSH()`): Yes → value 0–150 + month, bands >10 / >4.5 / <0.5 / normal; No → overdue notice; Not sure.
- **Step 7 Absorption** (L577–626): calcium (3 options, close-together → warn), iron (3), antacids (Yes → text); all required.
- **Step 8 Meds, pregnancy, allergies** (L632–675): new Rx, pregnant/TTC (Yes → `pregStop` warn, continue), breastfeeding Y/N, allergies; all required.
- **Step 9 Adherence** (L681–712), **Step 10 Identity** (L718–760, "one-time requirement"), **Pharmacy** (L766–813), **Summary** (L819–923: 5 home-care sections incl. dental/procedure; 5 warning items) as HTN.

### ecura-melasma-questionnaire.html
- **Login** (L392–424): Google / Apple / email+password (Show toggle broken id), Forgot, Create; all → Step 1.
- **Step 1 State** (L430–457): 15 blocked → `hardstop-box` + "Return to conditions".
- **Step 2 Age** (L460–473): Yes / No (→ age stop).
- **Step 3 Sex + pregnancy** (L476–495): Male / Female → 5-option pregnancy question.
- **Step 4 Skin changes** (L498–509): 5 single-select.
- **Step 5 Location** (L512–524): 6 multi-select, ≥1.
- **Step 6 Duration** (L527–536): 3 options. **Step 7 Sun** (L539–548): 3 options.
- **Step 8 Skin history** (L551–561): 3 + exclusive None. **Step 9 Hormonal meds** (L564–575): 4 + exclusive None.
- **Step 10 Prior treatments** (L578–640): No / Yes → 7 multi-select; per-Rx follow-up blocks (HQ, tretinoin, azelaic) with 4 results each; `chkStep10()` requires results.
- **Step 11 Allergies** (L643–666): 3 condition buttons; tag input + suggestions; NKDA toggle; `chkStep11()`.
- **Current medications** (L669–683): tag input + suggestions; "No current medications" toggle.
- **Step 12 Treatment + consents** (L689–803): physician-chooses / choose → 4 cards (HQ 4% 28.35 g 1 refill; tretinoin 0.05% 20/45/60 g; tretinoin 0.1% second-line; azelaic 20% 30/50 g), tube buttons → EMR output preview; Clear selection; `noSafeMedWarning` (Submit + Back disabled); 5 consents; Submit → `submitVisit()`.
- **Triage overlay** (L373–377; `triageEvaluate()` L1525–1532): RED_FLAGS (9, first wins) → redirect; YELLOW_FLAGS (4) → body attributes; → photos.
- **Photos** (L809–848): two slots (front required, close-up); code requires both; "1 of 2 … you may … continue" text contradicts.
- **Redirect** (L852–863): in-person text, "payment has not been processed", AAD / CityMD / PCP cards, Return to conditions.
- **Fulfil** (L868–935): name, DOB (age ok/stop notice), ID upload (required by `chkFulfill`), pharmacy (chains/search/2 results/mail order), card fields with formatting; Complete visit.
- **Summary** (L940–987): What happens next; End of Visit Summary — Melasma; Medication Information (`buildSummaryMedInfo()`); What to Expect; When to Seek Care; Education; portal; print.

### ecura-ccm-htn.html (Phase 3, context)
- Login (subscription badge) → Step 1 State → Step 2 Eligibility (dx / 6-month stability with "Go to Refill Visit instead" → htn file / hospitalization) → Step 3 Plans ($99 quarterly, $299 annual) → Step 4 Baseline medication (same HTN dropdowns, clonidine Clear button, bottle photo) → Step 5 Baseline BP (same thresholds) → Step 6 Lab requirements (table, 4-step ordering timeline, optional BMP upload) → Step 7 Check-in agreement (5 agree cards; 30/7/0-day reminders; pause after 30 days) → Step 8 Meds & allergies → Step 9 Identity + 4 consents (recurring charge) → Step 10 Default pharmacy → Summary (plan, first charge on approval, check-in in 90 days, how it works, pause policy, not covered list, 911 list).

### ecura-phase3-dashboard.html (Phase 3, context)
- Topbar (back to physician dashboard, Phase 3 badge, notifications) · Sidebar: Patient Panel (3), Lab Tracking (2), Outreach Queue (5), Analytics, Renewals (4), Sign out.
- Patient Panel: 6 stat tiles, condition tabs (HTN 14, HLD 11, THY 9, DM2 7, ANX 5), 9 rows (flagged / needs review / stable), Export CSV, Enroll patient.
- Lab Tracking: 4 tiles, 8-row table, Send reminder buttons, Send lab reminders, Export overdue list.
- Outreach Queue: 4 tiles, 5 items with actions (urgent outreach, flag for referral, lab follow-up, hold refill, request lipid panel, SMS/portal message, proactive lab reminder), Send all pending.
- Analytics: enrollment by condition, plan mix / MRR, control rates, engagement; Export report.
- Renewals: 4 tiles, 5-row table (Contact patient / Review before renewing / Hold / Auto-renew).
- Detail overlay (`PATIENTS` 9 records): metrics, trend bars, check-in timeline, physician actions (Flag & message, Refer, Approve refill, Auto-approve, Hold, Request BMP, Send portal message), clinical note; Escape closes.

## (c) Conflicts found (both sides recorded in `conflictsWith` / `superseded`)

1. **Work note backdating** — prototype L385/L407 "No backdating — the start date cannot be before today" (and attestation ca5 "not requesting documentation for dates in the past") vs MOM 2026-10-29 §11 [00:35:00] KD 14 / Deviation sheet: backdating allowed up to 3 days, longer blocked. Later decision wins; no live story states the 3-day rule (REQ-PROTO-QB-085, 092, 097).
2. **Work note 5-day limit** — prototype: max 5 consecutive days per note vs MOM 2026-10-29 §11: "up to 5 days from the visit submission date" (O6 asks to confirm both limits) vs Deviation sheet: excused period 5 days maximum (REQ-PROTO-QB-093).
3. **Work note identity/card** — prototype has no ID, selfie or card step; MOM 2026-10-29 KD 15 and Deviation sheet require ID + selfie, consent and a saved card (REQ-PROTO-QB-099, 115).
4. **Work note dates on the PDF** — prototype collects start + return date and prints "for the period of <start> through <return>"; template (received 2–3 Nov) prints Start Date, Last Day of Absence and Return Date; samples show through = last day, return = next day (REQ-PROTO-QB-091, 106, 118, 127).
5. **Note ID / issued date** — prototype random `EH-YYYY-NNNN` and issued = today; samples sequential 0001–0004; template Issued = [Approval Date], body cites [Submission Date] (REQ-PROTO-QB-105, 116, 128, 130).
6. **Note authoring** — template "all unmarked text is fixed and identical on every note" vs MOM 2026-11-02 A2 "view request, write note" (REQ-PROTO-QB-124, 109).
7. **Template physician name fixed** ("Erica Perez, DO") vs covering physician story EPIC-DEC-US-018 (REQ-PROTO-QB-122).
8. **Bottle photos** — refill prototypes: one optional photo vs MOM 2026-10-26 §6 KD 9: ~3 required label photos; story EPIC-INTAKE-US-007 follows the MOM (REQ-PROTO-QB-007).
9. **"Other (not listed)" medication with Custom dose** vs MOM 2026-10-26 §6: only dropdown medications can be refilled (REQ-PROTO-QB-005).
10. **Refill red flags** — prototypes stop inline with Call 911 (BP ≥180/110; chest pain/SOB; dark urine) and let the patient go back and change the answer; MOM 2026-10-26 §6: refill red flags are not hard stops, referral at the end; MOM 2026-11-02 §9: red flag auto-declines; EPIC-INTAKE-US-012: silent capture of answer changes (REQ-PROTO-QB-029, 038, 040, 044).
11. **Patient-visible flag text** ("will be flagged for your physician") vs silent, clinician-facing flags (MOM 2026-10-26 §4 KD 6) (REQ-PROTO-QB-039).
12. **Refill price** — prototypes $39.99 vs Requirements Summary L67 $49.99; sheet note on EPIC-PAY-US-004 says $39.99 replaces $49.99; not decided on a call (REQ-PROTO-QB-022; DP 22/28).
13. **Login/guest-first order and 15 hard-coded blocked states** vs website eligibility first (MOM 2026-10-26 §2/§12) and launch-state list (K8, DP 27) (REQ-PROTO-QB-001, 002, 056).
14. **SMS consent mandatory** in refill prototypes vs optional text updates (MOM 2026-10-29 §10) (REQ-PROTO-QB-017).
15. **ID step** — no selfie, upload optional, age re-asked vs ID + selfie (DP 1) and stored DOB (MOM 2026-11-02 §9); thyroid "one-time requirement" vs 12-month re-verification (SRS OI 22) (REQ-PROTO-QB-016, 054).
16. **Fixed "within 2 hours"** promises vs review-hours model (Corrections p1 #5; EPIC-INTAKE-US-019) (REQ-PROTO-QB-023, 102).
17. **Melasma photos** — "Both photos required" (L842, `chkPhotos`) vs "1 required, 1 optional" (L1001) and "you may add a close-up or continue" (L1559) (REQ-PROTO-QB-076).
18. **Melasma redirect page** lacks the Questions Sheet referral fields and urgency level (DP 57/58) and uses external links instead of urgent-care search (DP 30) (REQ-PROTO-QB-075).
19. **Melasma sex/age questions** inside the questionnaire vs website hard stops not re-asked (REQ-PROTO-QB-058, 059).
20. **Medication graying** — melasma "Not available" badge without a reason vs EPIC-MED-US-005 "with a short reason" (REQ-PROTO-QB-069).
21. **Free-text "Other" pharmacy** vs ScriptSure network lookup (MOM 2026-11-02 §11) (REQ-PROTO-QB-019); refill-prototype "Choose another state" retry vs melasma "Return to conditions" and no-data-stored rule (REQ-PROTO-QB-148).
22. **Card not captured before submit** in refill prototypes vs card saved before the waiting screen (MOM 2026-10-26 §5; 2-Nov O3) (REQ-PROTO-QB-021).
23. **HLD/Thyroid copy** "lab … required for refill approval" vs flow that proceeds without it (REQ-PROTO-QB-031).
24. **Pregnancy** asked on thyroid refill only, not HTN/HLD; awaiting client pregnancy sheet (A7) (REQ-PROTO-QB-053, 151).
25. **Phase numbering** — HLD "Phase 2 refill visits", CCM "Phase 2 Refill Visit" vs 00-START-HERE (read Phase 2 as Phase 1 refill) (REQ-PROTO-QB-010, 132).
26. **Add-on placement** — Deviation sheet "at the end of the questionnaire" vs 2-Nov design "during intake"; add-on price undecided (REQ-PROTO-QB-110, 111).
27. **INDEX.md "periodic reassessment"** for melasma — no such mechanism in the file; only the hydroquinone 3-month course note (REQ-PROTO-QB-068).

## (d) Items not verifiable

- **Phase 3 extension-point costing** (Requirements Summary L99) — open question for Thinkitive; no answer in any source read.
- **Refill CIF (`Ecura_Refill_CIF.docx.pdf`) and CIF Library** govern refill clinical rules but are not in this group's assigned sources; rows were classified against prototypes + MOMs only. Threshold values (180/110, 150/95, TSH bands, LDL bands, symptom severities) should be cross-checked by the group holding the Refill CIF.
- **Work-note add-on price** (~$15) and **refill section name** — pending client (MOM 2026-11-02 A21, A27).
- **Provider-side note flow** — not in any prototype and not shown on 2-Nov (A2); rows for the physician review/decline of a note are inferred from the patient-side prototype only.
- **Consent texts** — pending from the client; prototype consent wording treated as placeholder.
- **Melasma clinical content** — CIF Library wins on clinical matters; red/yellow flag rows (REQ-PROTO-QB-073, 074) record what the prototype shows, not the CIF.
- Playwright click-through was not performed (all logic read statically); no runtime behaviour such as the melasma Show-password null error was executed.

## (e) Counts

| Coverage | Rows |
|---|---|
| Fully Covered | 46 |
| Partially Covered | 73 |
| Not Covered | 23 (14 of them Phase 3 out-of-scope rows + 1 Phase 3 extension-point NFR) |
| Needs Clarification | 9 |
| Duplicate Coverage | 0 |
| Not Verifiable | 0 |
| **Total** | **151** |

Actions: No action 62 · Update 45 · Clarify 22 · No action (out of scope: 00-START-HERE §3) 14 · Add 8. Rows with a recorded conflict: 64; rows marked superseded by a later decision: 35. Distinct live stories cited: 94.

Recommended new stories (Add): pre-questionnaire exclusion notice per refill condition (clonidine / PCSK9 / methimazole–PTU); no-safe-medication outcome; worsening-symptoms stop on note requests; 3-day backdating + 5-day maximum note rule (configurable); Phase 1 schema extension-point NFR.
