# PROTO-QA — extraction notes (five client intake prototypes)

Group: PROTO-QA · Output: `.work/req/PROTO-QA.json` (151 rows, REQ-PROTO-QA-001…151) · Date: 2026-11-03
Method: every file read in full as text (markup + JavaScript) after stripping `<style>`, SVG and base64 images into scratch copies; every question array, flag array, gray-out handler, step map, validator and page section was walked. Not opened in a browser (the Playwright walk was not needed: all behaviour is in inline handlers and the two triage arrays). Cross-checked against `digests/prototypes.md` only for navigation.

## (a) Inventory

| File | Size | Screens (steps + pages) | Read status |
|---|---|---|---|
| ecura-uti-questionnaire.html | 235 KB, 1768 lines | login, Steps 1–11, fulfil (ID/pharmacy/payment), summary, redirect = 15 screens | Read in full |
| ecura-acne-questionnaire.html | 172 KB, 1513 lines | login, Steps 1–15, photos, fulfil, summary, redirect = 20 screens | Read in full |
| ecura-bv-questionnaire.html | 153 KB, 1580 lines | login, Steps 1–14, fulfil, summary, redirect = 18 screens | Read in full |
| ecura-yeast-questionnaire.html | 140 KB, 1375 lines | login, Steps 1–14, fulfil, summary, redirect = 18 screens | Read in full |
| ecura-ed-questionnaire.html | 136 KB, 1399 lines | login, Steps 1–12, fulfil, summary, redirect = 16 screens | Read in full |

Supporting reads: BRIEF.md; stories-live.txt (all 346 lines); MOM 2026-10-26 / 10-29 / 11-02 (Feature Change Tracking, Key Decisions, Action Items, Open Items); Questions Sheet (Dr. Perez) in full; AC-patient-portal-2026-11-03.md (ELIG-001/002/003, REF-001, WEB-008/009); digests/prototypes.md (cross-prototype summary and "Notable" sections for the five files); INDEX.md and 000 READ FIRST.txt.

## (b) Screen-by-screen walk log

Shared skeleton (identical in all five unless noted) — row ids in brackets:

- **login** `#step-login`: Ecura logo, "Sign in to start your <condition> visit", 18+ notice (ED: men 30–65), Continue with Google / Apple, email, password with Show/Hide, Forgot password (no-op), Sign in, "Create one" link, "HIPAA compliant · 256-bit encryption". Every control calls `goTo(1)`; no validation. [001–003]
- **progress** `#progWrap`: label + "Step N of M" + fill % from `PROG`; hidden at 0 %/100 %. [004]
- **Step 1 state** `#stateSel` 50 states → `chkState()`: BLOCKED list → `#stateStop` inline box naming the state + "Return to conditions" (→ ecura-conditions-v2.html, missing file); Continue disabled. [008–010, 013, 150]
- **Step 2 age** (UTI/acne/BV/yeast) yes/no → `#ageStop` on No. ED: "between 30 and 65?" → `#ageStop`. [011, 129]
- **Step 3 sex** (UTI/BV/yeast: Male → stop; ED: Female → stop; acne: no stop). Female (UTI/acne/BV/yeast) reveals inline `#pregSection` with 5 options; `#pregStop` markup exists in UTI/BV/yeast but every option calls `hide('pregStop')` — never shown. [012, 069, 070, 083, 084, 103, 117, 131]
- **Clinical steps**: single-choice `.opt` groups (`pickOpt`) and multi-select grids with exclusive "None of the above"; Continue enabled by per-step handler. Per-file question inventory in rows [074, 087–089, 107, 121, 135–136]. Back button on every step from Step 2 (`goTo(n-1)`), answers retained in `T` and `.sel` classes. [005–007, 147, 148]
- **Allergy step**: condition checklist `#conditionAllergyGrid` + free-text tags `#allergyInput` with `renderSugg` (≥2 chars, 8 hits) + `#noKnownAllergiesBtn`; `refreshAllergyUI` shows "No known drug allergies recorded." or the joined list; every change calls `updateMedicationDisabling()`. [049, 051, 075, 090, 108, 122, 137]
- **Current medications step**: `#medInput` tags + `#noCurrentMedsBtn`; UTI adds a 6-month recent-antibiotic grid on the same step. [050, 076]
- **Treatment preference + consents** (last step): "physician chooses" hides `#medCards`; "choose" shows cards; `selectAbx`/`selectAcneMed`/`selectMed` select; add-on toggles (UTI, BV); size/supply panels (acne, ED); `#medSelectedConfirm`; `#noMedicationWarning`/`#noSafeMedWarning` when all cards disabled (locks differ per file); 4–5 consent checkboxes; Submit enabled by `chkStep12/13/14`. [042–048, 063–065, 077–080, 091–094, 109–112, 123–126, 138–140, 151]
- **submitVisit()**: overlay "Analyzing your responses…" 1800 ms → `triageEvaluate()`: first RED wins → `goTo('redirect')`; else `data-triage` yellow/green → fulfil (acne: photos first). [014–018]
- **redirect** `#step-redirect`: "Your visit requires in-person evaluation" + generic paragraph (+ "Your payment has not been processed" in acne/BV/yeast/ED) + "Recommended care near you" (CityMD, AFC or AAD, PCP) + UTI 911 line + "Return to conditions". No print/download, nothing stored. [019–024]
- **photos** (acne only) `#step-photos`: three slots front/right/left, `handlePhotoUpload`, status "N of 3", Continue when all three. [095–097]
- **fulfil** `#step-fulfill`: header "Your visit has been accepted" (acne: "Photos received"); Identity card (full legal name, DOB → `chkIdDob` 18+ or ED 30–65, ID upload image/PDF 10 MB); Pharmacy card (chains, search `chkPharm` accepts >3 chars, demo results, mail-order list); Payment card (name, number `fmtCard`, MM/YY `fmtExp`, CVC; "card saved… charged $39.99 only if approved… does not store your card number"); `#btnComplete` via `chkFulfill`; charge note "Physician review within 2 hours · SMS notification on decision". [025–036, 141, 144]
- **summary** `#step-summary`: "Visit Submitted Successfully", What Happens Next (4 rows), End of Visit Summary (not ED), Medication Information (`buildSummaryMedInfo`), When to Seek Care (not yeast), tips, portal link + Print/Save (not yeast). [053–058, 081, 099, 114, 127, 142]

Per-file specifics walked:

- **UTI**: Steps 4 prior dx (3) · 5 symptoms (7+none, ≥1 required, none exclusive) · 6 severe (4+none) · 7 onset (4) · 8 history (8+none) · 9 allergies (8 + other + NKDA) · 10 recent abx (6+none) + current meds · 11 preference (6 oral + 3 liquid, single-select; Pyridium/Fluconazole add-ons) + 4 consents. RED_FLAGS 6 (`sex_male` dead), YELLOW 8. Breastfeeding grays nitrofurantoin/bactrim/fosfomycin/pyridium (tooltip reason); cephalosporin class rule. Progress map 11 steps + fulfil 97 % + summary/redirect 100 %. No "payment not processed" line on redirect; 911 line present. Summary mentions "breastfeeding status".
- **Acne**: Steps 4 duration · 5 location (11, no none) · 6 type (6) · 7 severity (3) · 8 prior tx (6+none) with generated per-treatment outcome groups (`renderPriorTxFollowup`, 4 outcomes, all required) · 9 current acne meds (6+none) · 10 skin conditions (4+none) · 11 contributors (4+none) · 12 systemic (5+none) · 13 allergies (9) · 14 current meds · 15 preference: 4 categories/19 cards, up to 2 from different categories, counter, "Clear medication selections", size panel per card (`ACNE_SIZE_OPTIONS`), EMR preview; 5 consents. RED 9, YELLOW 8. Breastfeeding grays retinoids; retinoid class rule; `window.alert` on physician path when no safe meds; Back disabled with title. Step counters "of 14" (1–12) vs "of 15". Dead validators `chkStep4/9/10/11`. Photos step then fulfil; redirect lists AAD dermatologist finder; `ecuraAddCardHeaders()` injects card headers on DOMContentLoaded.
- **BV**: Steps 4 prior BV (4) · 5 similarity (4) · 6 STI concern (2) · 7 symptoms (5+none) · 8 additional (7+none) · 9 onset (4) · 10 conditions (5+none) · 11 risk factors (3+none) · 12 allergies (5) · 13 meds · 14 preference: 4 oral + 2 liquid (single) + 2 topical (single, toggle) + fluconazole add-on; 5 consents; `updateNoSafeMedState` disables Submit only (Back stays). RED 15 (incl. three answer-combination rules), YELLOW 8. Breastfeeding grays clindamycin/tinidazole/secnidazole orals while the yellow note calls clindamycin acceptable. Badge "Unavailable". Allergy cards carry the consent subtitle.
- **Yeast**: Steps 4 similarity (3) · 5 STI (2) · 6 symptoms (5+none) · 7 other (4+none) · 8 duration (4) · 9 recurrences (3) · 10 conditions (5+none) · 11 antibiotics (2) · 12 allergies (4) · 13 meds · 14 preference: 2 oral fluconazole cards (same allergy key) + 3 vaginal creams, oral and vaginal independent; 5 consents; `updateNoSafeMedWarning` disables every Step 14 button. RED 11, YELLOW 9. No breastfeeding/pregnancy graying. Summary has no portal link, print or seek-care list. Function names off by one (`chkStep13` for Step 14).
- **ED**: Steps 4 SBP (3) · 5 DBP (3) · 6 cardiac (5+none) · 7 safety flags (5+none) · 8 three dropdowns + risks (4+none) · 9 severity (3) · 10 allergies (4; vardenafil/avanafil have no cards) · 11 meds (suggestions seeded with nitrates/alpha blockers) · 12 preference: 4 cards (sildenafil 25/50, tadalafil 5 daily/10 PRN) each with 30/90-day supply buttons (quantity, refills); 4 consents; `absoluteBlock` on nitrates/riociguat (ticked or typed) grays all cards and disables Back/Submit. RED 8 (incl. severe ED, BP 180+/110+), YELLOW 6 (incl. alpha blocker regex). BLOCKED adds South Carolina. ID DOB check 30–65 with calendar-accurate age. Step counters "of 11" (1–9) vs "of 12".

Elements looked for and not found in any of the five files: messaging UI, notify-me / waitlist, work-note question, after-hours notice, clarification step, home address, selfie, review-your-answers screen, print/download on the referral page, URL/query-parameter handling, server calls. [067]

## (c) Conflicts found (both sides recorded; none resolved)

1. **Gate location** — prototypes: sign-in → state/age/sex inside the questionnaire; MOM 2026-10-26 KD 2/15 and 2026-10-29 KD 13: hard stops on the website before account creation, questionnaire in the portal. Rows 001, 008, 011, 012, 028 marked superseded.
2. **Age question** — prototypes: yes/no self-attestation (ED: 30–65 yes/no); MOM 2026-11-02 KD 14: date of birth evaluated by the system. Rows 011, 028, 141.
3. **ED age band 30–65** — prototype; EPIC-ELIG-US-002 stops under-18 only; AC-ELIG-002.2.3 open; no ED CIF (DP 50). Row 129.
4. **Sex question for acne** — prototype asks every visitor (to branch pregnancy); AC-ELIG-001.1.3: sex only for UTI/yeast/BV/ED. Row 083.
5. **Pregnancy** — UTI/BV/yeast/acne: silent red flag at submit (inline `#pregStop` dead); INDEX.md says BV uses pregnancy as a hard stop; Questions Sheet r33 table maps pregnant UTI → Urgent Care, pregnant yeast/BV → "OB/GYN or appropriate in-person provider" (a level outside Urgent Care/Emergency, DP 58); MOM 2026-10-26 KD 24 / A7 and 2026-11-02 A6: pregnancy relaxed for some (dermatologic) conditions, sheet pending. Rows 070, 084, 103, 117.
6. **Breastfeeding** — UTI grays 4 drugs (no yellow), acne grays retinoids + yellow, BV grays 3 orals + yellow (note says clindamycin acceptable), yeast grays nothing + yellow; Q5 (gray vs flag vs physician edit) open on EPIC-CFG-US-011/CDS-US-003; INDEX.md claims yeast has pregnancy graying. Rows 079, 094, 111, 125, 149.
7. **Medication count** — EPIC-MED-US-002 "exactly one"; acne up to 2 (different categories), BV oral + topical, yeast oral + vaginal; MOM 2026-11-02 KD 1 "single-choice treatment preference". Rows 092, 110, 124.
8. **Add-ons** — UTI two add-ons at selection, BV one; DP 8 "after approval, max one". Row 063.
9. **Patient-chosen supply/refills** — ED 30-day supply "2 refills" on an acute visit vs MOM 2026-10-29 KD 9 (no acute refills); acne tube size. Row 064.
10. **Identity** — prototypes: one ID image (PDF allowed), name, DOB, no selfie; MOM 2026-10-26 KD 8 and EPIC-IDV-US-001: ID (front and back) AND selfie. Rows 027, 029, 144.
11. **Referral page content** — prototypes: generic text + CityMD/AFC/AAD/PCP links, no fields, no print/download; Questions Sheet r33: 8 standard fields, downloadable PDF in portal, no urgent-care search in the list; MOM 2026-10-29 KD 16: primary care + ≥2 urgent cares near device location. DP 30, 57, 58. Rows 020–022, 098.
12. **911 vs referral** — UTI puts a "call 911" line on the referral page; EPIC-INTAKE-US-003 expects a 911 screen for emergency answers; DP 4. Row 024.
13. **Nothing stored on red flag** — prototypes return to conditions with no record; Questions Sheet r33 / MOM 2026-10-26 KD 27 / EPIC-DEC-US-004: retain answers, flags and disposition. Row 023.
14. **"Visit accepted" wording** before physician review (prototype) — no decision; row 025.
15. **Screen order after screening** — prototype: ID → pharmacy → card on one page, no address, no review screen; MOM 2026-10-29 KD 4 (address before card), 2026-11-02 O3 (order open), EPIC-FUL-US-006 (review then submit). Rows 026, 035, 036, 151.
16. **Pharmacy source** — prototype chains + free-text acceptance; MOM 2026-11-02 KD 15: ScriptSure-registered pharmacies via Google Maps, 5–10 miles, no partners. Rows 030, 031.
17. **Consent texts** — three different consent sets across the five files; legal forms pending from Dr. Perez's lawyers (MOM 2026-10-29 A6, 2026-11-02 A20); UTI consent promises review "within 2 hours" unconditionally while the 27-Oct corrections tie the 2-hour target to review hours. Rows 038–041, 053.
18. **Card copy** — "Your card will be saved securely" vs "Ecura Health does not store your card number" in the same card. Row 034.
19. **Configurability** — everything hard-coded; MOM 2026-10-29 KD 21 (configurable) vs 2026-10-26 KD 17 (flag logic needs code); SRS Open Issue 15; BV combination rules (row 106). Row 060.
20. **No-symptom handling** — UTI accepts "None of the above" symptoms without a flag; BV and yeast red-flag it. Row 073.
21. **No-safe-medication lock** — UTI/acne/yeast/ED disable Back (patient cannot correct an allergy), BV keeps Back; ED nitrates lock the medication step although the same answer is a red flag that should reach the referral page. Rows 047, 100, 113, 126, 140, 143.
22. **Prototype defects noted (not requirements)**: step counters "of 14/15" (acne) and "of 11/12" (ED); `sex_male` red flag dead (UTI); invalid `Ὀ9` escape in the UTI summary; dead validators in acne; `ecura-conditions-v2.html` link target missing; JS header comments list fewer flags than the code (BV); off-by-one function names (yeast, acne); "Allergy on file" badge used for breastfeeding/nitrate exclusions.

## (d) Items not verifiable

- Runtime rendering of CSS-dependent states (badge visibility on `.abx-disabled`, `.no-med-locked`) was inferred from class names, not observed in a browser.
- `ecura-conditions-v2.html` (every "Return to conditions" target) is not in the folder; cannot confirm what the visitor lands on.
- The CIF Library was not re-read for this group; clinical content rows (question sets, flag sets, medication lists) are marked Fully Covered on the engine mechanism and annotated "CIF Library governs" — the CIF-vs-prototype content diff belongs to the CIF extraction group.
- Whether the client's later HTML revisions (Rushabh's updates after 26-Oct, A2/A18/A26) exist elsewhere: the folder copy is dated 2026-10-27 and predates the 29-Oct and 2-Nov decisions.

## (e) Counts per coverage class (151 rows)

| Class | Rows |
|---|---|
| Fully Covered | 83 |
| Partially Covered | 32 |
| Not Covered | 13 |
| Needs Clarification | 23 |
| Duplicate Coverage | 0 |
| Not Verifiable | 0 |

By source: cross-cutting (2–5 files) 70 · UTI 17 · acne 21 · BV 14 · yeast 12 · ED 17.

Not Covered highlights (action Add/Update/Clarify): no-safe-medication stop (047 + per-file 100/113/126/143), progress indicator (004), in-form Back navigation (005), social sign-in (002), compliance claims copy (003), typeahead vocabulary source (051), free-text pharmacy (031, out of scope per KD 15), card-header pattern (101, no action), BV copy defect (115, no action).
