# CIF Library — digest

**Source:** `02-specifications/Updated CIF_Library.docx.pdf` (349 pages, 4,247,623 bytes), from Drive "Ecura Files.zip" (shared by client). Cover (p1): "Phase 1". Title (p2): "Ecura Condition Intake Forms Library".

**How it was read:** The text was extracted with pypdf. A custom content-stream visitor also recorded each word's font colour and any filled highlight rectangle behind it, because the legend (p3) encodes flag type by colour, and plain `pdftotext` loses colour. Every page was read in four ranges (pp. 1–89, 90–161, 162–250, 251–349). Each per-condition section below gives page references.

**Caveats:**

- Questionnaire tables lose their column alignment on extraction. Column assignments in the sections are reconstructions and are marked where ambiguous.
- Colour reading is mechanical. Red font = (0.8, 0, 0). Red highlight = (0.88, 0.4, 0.4). Yellow highlight = several amber/yellow fills. Green = (0.58, 0.77, 0.49) highlight or (0.22, 0.46, 0.11) text.

## Reviewer notes — verified against the PDF (2026-10-27)

**Verified directly against the PDF:**
- The UTI section (pp. 331–336) matches this digest, including the inverted treatment-choice routing ("a) I want my clinician to choose → Follow-up" opens the medication list; "b) I want to choose from recommended options → Confirm" skips it).
- Full-text counts: the state-gate rule appears 44× and the "not currently available in Alaska" warning 44×. The pregnancy stop text "This condition is not treated on Ecura if you are pregnant…" appears 43×.
- ED has no CIF: it appears only in the p2 index and as a side effect on p208.

**Biggest conflict: the CIF vs Dr. Perez's own statements on the 26-Oct-2026 call** (MOM `outputs/mom-agent/date-mom/MOM-2026-10-26-discovery-workflow-confirmation.md`):

| Topic | CIF Library (written) | 26-Oct call (verbal, Dr. Perez) | Visit Flow / PRD |
|---|---|---|---|
| Hard stops inside the questionnaire | Many clinical answers are red-font **Hard Stops** that end the form mid-way. UTI examples: fever/chills/flank pain/N-V → Hard Stop (p332); diabetes, kidney disease, structural abnormality, resistant UTIs, catheter, recent hospitalization → Hard Stop (p332–333) | "The hard stops are the state and age… once they get into the portal we don't do hard stops anymore and we don't tell them which questions they get wrong" [00:10:00]. Fever/chills shown as a **red flag**: the patient continues and gets a referral at submit [01:30:00] | Visit Flow note: "Aug 2026 call: Dr. Perez moved red-flag symptoms from mid-form stops to a referral at the end." PRD keeps the CIF as governing |
| Pregnancy | Hard stop (red font) in 43 places | "I made… red flags for all women who are pregnant", to be relaxed for some dermatologic/topical conditions [01:10:00] | — |
| Sex | Male → "stop" (UTI); female → hard stop (Male Pattern Baldness) | Sex is one of the three website hard stops (UTI, yeast, BV, ED) | — |

Source precedence puts "written instruction from Dr. Perez" above everything, and the CIF above everything else on clinical matters. Her call statements are verbal, so the CIF and her latest intent disagree on the most important mechanism in the build: which answers stop the form and which let the patient finish. **This needs written confirmation from Dr. Perez, per condition, before the triage engine is configured** (also PRD §12.2 Q4).

## Document-level content

### Index (p2)

"All conditions have complete CIFs: Introduction | Questionnaire | Medication Information | End of Visit Summary"

"CONDITION INDEX — 52 Complete CIFs":

1. Angular chelitis
2. Athlete's Foot
3. Bacterial Vaginosis (BV)
4. Birth Control
5. Canker sores/oral sores
6. Cold sores
7. Cold Sore Prevention
8. Dandruff
9. Eczema
10. Emergency Contraception
11. Erectile Dysfunction
12. Eyelash Lengthening
13. Excessive Sweating
14. Facial Acne
15. Facial Wrinkles
16. Flight Anxiety
17. Genital Herpes Treatment
18. Genital Herpes Prevention
19. Halitosis
20. Heartburn
21. Hemorrhoids
22. Influenza Exposure
23. Intertrigo
24. Jock itch
25. Keratosis pilaris
26. Lice
27. Male Pattern Baldness
28. Melasma
29. Menstrual cramp
30. Motion Sickness
31. Nausea/Vomiting
32. Periorificial Dermatitis
33. Premature Ejaculation (Except MN)
34. Poison Ivy
35. Razor bumps
36. Ringworm
37. Rosacea
38. Scabies
39. Seasonal Allergies
40. Shingles
41. Performance Anxiety (8 tablets)
42. Smoking Cessation
43. Sunburn/burn (mild)
44. Swimmer's ear
45. Tinea Versicolor
46. Tickbite Prophylaxis
47. Thrush (Oral Candidiasis)
48. Nail Fungus
49. UTI
50. Vaginal Dryness
51. Work Note
52. Yeast Infection

"REMOVED CONDITIONS:" / "CONFIDENTIAL — ATTORNEY REVIEW REQUIRED BEFORE PLATFORM LAUNCH":

- "✗ Malaria Prophylaxis — REMOVED (too complex for async without travel region/duration data)"
- "✗ Jet Lag — REMOVED (hydroxyzine not appropriate per CDC Yellow Book)"

"POSSIBLE FUTURE CONDITIONS: ➔ COVID-19, influenza, gout" (amber font)

### Index vs content gap (verified by full-text search)

The index promises "52 Complete CIFs", but the PDF contains only **44 CIFs with content**:

- **Shingles** has a heading and nothing else: "Shingles (Herpes Zoster)**" (p300).
- **No CIF at all** for 7 indexed conditions:
  - Birth Control (#4)
  - Emergency Contraception (#10)
  - Erectile Dysfunction (#11)
  - Premature Ejaculation (#33)
  - Performance Anxiety (#41)
  - Tickbite Prophylaxis (#46)
  - Work Note (#51)

These names appear only in the index and in passing mentions.

ED and Work Note do have HTML prototypes (see `prototypes.md`). Birth Control, ED, Premature Ejaculation and Shingles have message templates in the Messaging System Reference §4. Shingles and Premature Ejaculation have rejection templates in the Rejection Response Library.

### Legend (p3), verbatim

1. **HARD STOP (Patient-Facing / Immediate)**
   - Definition: These are "Absolute Contraindications" that make the patient ineligible for asynchronous care. In the Clinical Logic section it is written in red fonts.
   - System Action: As soon as a user selects a response mapped to a Hard Stop, the questionnaire must terminate immediately.
   - UI/UX: The patient is redirected to a "Referral Page" stating they are not a candidate for this specific online service and advising them to seek in-person care. No payment should be processed.
2. **RED FLAG (Clinician-Facing / Automatic Rejection)**
   - Definition: These are clinical reasons for rejection that are not necessarily visible to the patient during the intake but are vital for the clinical record. In the Clinical Logic section it is written in black fonts and red high light.
   - System Action: The user is allowed to finish the form, but the case is automatically marked as "Ineligible" in the backend.
   - Physician Dashboard: These responses must be highlighted in Red. A pre-written clinical note (provided in the CIF) must be auto-populated in the "Internal Physician Notes" section to document exactly why the patient was rejected (e.g., "Patient rejected: High risk of seizure based on history of head injury.")
3. **YELLOW FLAG (Clinician-Facing / Cautionary)**
   - Definition: These are responses that do not disqualify a patient but require extra scrutiny. In the Clinical Logic section it is written in black fonts and yellow-orange highlight.
   - System Action: The patient is allowed to complete the form and proceed to enter payment information.
   - Physician Dashboard: These responses must be highlighted in Yellow. The dashboard should display the corresponding "Clinician Note" to inform the provider of specific concerns (e.g., "Yellow Flag: Patient consumes 3+ alcoholic drinks; review alcohol/medication interaction.")
4. **GREEN FLAG (Safe / Standard)**
   - Definition: These are the expected, normal responses for a healthy candidate for the medication.
   - System Action: No special action required. In Clinical Logic section, it is in black fonts and green highlights.
   - Physician Dashboard: These responses should be displayed in a standard, neutral format (Green highlight (Eligible) next to Black text) to signal a low-complexity review.

### Cross-condition findings (build-relevant)

1. **Red-flag highlighting is almost unused.** The whole PDF has exactly **one** red-highlighted Red Flag outside the legend: Angular cheilitis, pregnancy, p5, "If a → Red Flag". Its patient-facing text is "Pregnancy not eligible", in red font. Every other disqualifier is one of two kinds:
   - a red-font **Hard Stop**;
   - a plain-text "stop" / "Hard Stop" / "Soft flag" / "flag for physician review" with no colour.

   As a result, the legend's red-flag and yellow-flag categories cannot be derived mechanically from colour. Each plain-text rule needs client classification.

2. **Undefined severities.** The legend does not define the terms "Soft flag", "Soft redirect", "soft warning" (amber), "Hard Stop for hormonal options" or "Propranolol should not appear in treatment option". The last is written in red font but works as a medication filter, not a termination. Instances are listed per condition.
3. **State gate is identical in every CIF**, with the same typo. The question is "What state are you currently in?" with "List of 50 states and DC". The gate reads: "AK, AZ, AR, DE, IN, KS,, KY, MN, MS, NM, NY, RI, TN, VT, WV → hard stop" (44 occurrences). The patient-facing text is always: "Service not available in your state … Ecura Health is not currently available in Alaska. Please contact your primary care provider or visit an urgent care clinic." It names Alaska whichever state is chosen.
4. **Age gate is identical in every CIF.** "Are you 18 years of age or older?" b → hard stop, "Age requirement not met": "Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment."
5. **Treatment-choice routing looks inverted in most CIFs.** "I want to choose" goes to Confirm, which skips the medication list; "clinician choose" goes to the medication list. Eyelash (pp. 77–78) is the exception, and Jock Itch has no routing question. Per-condition pages are in the sections.
6. **Returning-patient wording is yellow-highlighted** on the allergy and current-medication questions: "(For returning patients: Please review and update your previously provided allergy information as needed.)", with "Autogenerate selection". This highlight is editorial, not a yellow flag.
7. **End of Visit Summary** carries an amber placeholder "INSERT SELECTED MEDICATION FROM "MEDICATION INFORMATION" HERE" and the promise: "You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care." (44 occurrences).
8. **Recurrence limits are rarely gated.** Examples:
   - Yeast: 4+ in 12 months (see section).
   - UTI: "3 or more UTIs" in 12 months is only a "Soft flag"; "History of multiple resistant UTIs" is a Hard Stop.
   - Genital herpes / cold sore suppression: frequency bands that don't line up with the medication thresholds.
   - Most conditions: "not stated".

## Per-condition summary table (all CIFs in the PDF)

Compiled from the four part digests below. "HL" = highlight, "BF" = breastfeeding, "TTC" = trying to conceive, "RF" = refills. Cells are condensed; the per-condition sections hold the exact wording.

| Condition                                      | Category   | Phase/visit        | Hard stops                                                                                                                                                                  | Red flags                                                                           | Yellow flags                                                                                    | Medications                                                                                                                                                                                          | Pregnancy/allergy                                | State restrictions | Recurrence limits                                                    |
| ---------------------------------------------- | ---------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------------ | -------------------------------------------------------------------- |
| Angular cheilitis (pp. 4–11)                   | not stated | not stated         | State; age<18; no corner-of-mouth sx; severe pain/spreading redness/swelling                                                                                                | Pregnancy/BF/TTC (red HL, no clinician note, patient text "Pregnancy not eligible") | None. Physician-review (no color): intraoral/lip lesions; diabetes/immunocompromised; allergies | Clotrimazole 1%, Nystatin 100,000 U/g (30 g, 2 RF); Hydrocortisone 1%, Triamcinolone 1% (15 g, 1 RF); one or combination                                                                             | Pregnancy = Red Flag; allergies → flag           | 15-state list      | not stated                                                           |
| Athlete's Foot (pp. 12–19)                     | not stated | not stated         | State; age; pregnancy; severe pain/swelling/spreading; open wounds/drainage/infection                                                                                       | None                                                                                | None. PR: diabetes/immune/poor circulation; allergies                                           | Terbinafine, Clotrimazole, Ketoconazole 2%, Butenafine 1%, Ciclopirox 0.77% (30 g, 2 RF); choose one                                                                                                 | Pregnancy stop; allergies → flag                 | 15-state list      | not stated                                                           |
| Bacterial Vaginosis (pp. 20–29)                | not stated | not stated         | State; age; pregnancy; STI concern; green/frothy discharge; "none" sx only; lower abd/pelvic pain/fever                                                                     | None                                                                                | None. Amber "soft warning" (thick white discharge). PR: dysuria/hematuria; allergies            | Oral metronidazole, clindamycin, tinidazole, secnidazole; liquid metronidazole/clindamycin; vaginal metronidazole gel/clindamycin cream; fluconazole add-on; one oral + optional add-ons (ambiguous) | Pregnancy stop; Male unhandled; allergies → flag | 15-state list      | Recurrent BV asked; no limit                                         |
| Canker sores (pp. 30–37)                       | not stated | not stated         | State; age; pregnancy; >2 weeks; fever/fatigue/widespread                                                                                                                   | None                                                                                | None. PR: multiple/large; outer-lip/blisters; vitamin deficiency/frequent recurrence; allergies | Triamcinolone dental paste 1% (15 g, 1 RF); Lidocaine viscous 2% (100 ml, 1 RF); choose one                                                                                                          | Pregnancy stop; allergies → flag                 | 15-state list      | Frequent recurrence = PR flag only                                   |
| Cold sores outbreak (pp. 38–46)                | not stated | episodic treatment | State; age; pregnancy; eye-only location; HIV/chemo/transplant/immunosuppressants/kidney                                                                                    | None                                                                                | None. PR: first episode; intraoral-only; allergies                                              | Valacyclovir 500 mg (28 tabs), Acyclovir 200 mg (35 tabs), Famciclovir 500 mg (21 tabs), Acyclovir 5% cream (5 g), all 2 RF; choose one                                                              | Pregnancy stop; allergies → flag                 | 15-state list      | Frequency asked; no limit                                            |
| Cold Sore Prevention / Suppressive (pp. 47–55) | not stated | prevention (daily) | State; age; pregnancy; wants current-outbreak tx; severe pain/fever/dysphagia/eye; immunocompromise/kidney; kidney disease                                                  | None                                                                                | None. PR: current antivirals; allergies                                                         | Valacyclovir 500 mg daily (90), 500 mg BID or 1 g daily (180), Acyclovir 400 mg BID (180), 3 RF; choose one                                                                                          | Pregnancy stop; allergies → flag                 | 15-state list      | Bands <2/2–5/>5 per yr, no gate; Medication Information uses <10/≥10 |
| Dandruff (pp. 55–63)                           | not stated | not stated         | State; age; pregnancy; none of listed sx; widespread; hair loss/plaques/black dots/pus/ring rash/spreading                                                                  | None                                                                                | None. PR: allergies                                                                             | Ketoconazole 2% (120 ml), Ciclopirox 1% (120 ml), Selenium sulfide 2.25% (180 ml); Fluocinolone 0.01% (60 ml), Betamethasone dip 0.05% lotion (60 ml); 1 RF; one antifungal and/or one steroid       | Pregnancy stop; allergies → flag                 | 15-state list      | not stated                                                           |
| Eczema (pp. 64–73)                             | not stated | not stated         | State; age; pregnancy; no dry/itchy/inflamed skin; yellow crusting/oozing/infection                                                                                         | None                                                                                | None. PR: cracking/bleeding/severe pain; allergies                                              | HC 2.5%, Desonide 0.05%, TAC 0.1%, Mometasone "1%" (30 g); Clobetasol 0.05% (15 g, 0 RF), Betamethasone dip 0.05% (15 g); Pimecrolimus 1%, Tacrolimus 0.1% (30 g); one steroid, cream/ointment       | Pregnancy stop; allergies → flag                 | 15-state list      | not stated                                                           |
| Eyelash Growth (pp. 74–81)                     | not stated | not stated         | State; age; pregnancy; not seeking length/fullness; sudden loss not from extensions; eye sx; glaucoma/IOP; listed eye drops incl. bimatoprost; recent eye infection/surgery | None                                                                                | None. PR: allergies                                                                             | Bimatoprost 0.03% or Latisse 0.03%, 3 ml or 5 ml, 2 RF; choose one plus size                                                                                                                         | Pregnancy stop; allergies → flag                 | 15-state list      | not stated                                                           |
| Excessive Sweating (pp. 82–89)                 | not stated | not stated         | State; age; pregnancy; <6 months; unilateral; only with exercise/heat; fever/weight loss/night sweats/tachycardia/fatigue                                                   | None                                                                                | None. PR: secondary-cause conditions; sweat-causing meds; allergies                             | Aluminum chloride 20% (35 ml, 2 RF); Glycopyrronium wipes (30, 2 RF, no strength); selection rule not stated                                                                                         | Pregnancy stop; allergies → flag                 | 15-state list      | ≥6 months duration required                                          |
| Facial Acne (pp. 90–104)                                       | not stated | not stated                                        | State; age<18; pregnancy; deep painful cysts; severe acne; skin infection/fever/rapid worsening/joint pain/weight change                                                                                                                        | none (0 REDHL) | none highlighted. Plain physician-review: current acne meds, sensitive skin/eczema, allergies. Amber patient warning for non-face acne                                                       | Tretinoin (gel 0.01/0.025/0.05%, microsphere 0.04/0.08/0.1%, cream 0.025/0.05/0.1%); adapalene 0.1% cream/0.3% gel; tazarotene 0.1% gel 30 g/cream 60 g; clindamycin 1% gel/pledget/"cream"; erythromycin 2%; minocycline 4% foam; BPO 2.5/5%; azelaic 20%; Winlevi 1%. Max 2 from different categories. No refills stated. 3 photos | Pregnancy/BF/TTC = hard stop; allergy → flag | 15 states (AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV) | not stated                                                               |
| Facial Wrinkles (pp. 105–113)                                  | not stated | not stated                                        | State; age; pregnancy; open wounds/skin infection                                                                                                                                                                                               | none           | none highlighted. Plain: sensitive skin, allergies. Amber soft warning for deep wrinkles                                                                                                     | Tretinoin cream 0.025/0.05/0.1% (15/45 g); tazarotene 0.1% cream 30/60 g. No refills. 3 photos                                                                                                                                                                                                                                       | Hard stop; allergy flag                      | Same 15                                                                | not stated                                                               |
| Flight Anxiety (pp. 114–121)                                   | not stated | not stated (situational)                          | State; age; pregnancy; severe anxiety/panic; SOB/panic feeling "severe"; uncontrolled/unpredictable panic; severe panic attacks/fainting/chest pain                                                                                             | none           | none highlighted. Plain: asthma/heart/low BP; beta-blocker yes/not sure; anxiety/depression meds (SSRI); BP <90/60 or unknown; HR <60 or unknown; allergies. Red-font rule hides propranolol | Hydroxyzine 25 mg, 25–50 mg 30–60 min pre-flight, q6–8h PRN, #15; Propranolol 10 mg, 10–20 mg pre-flight, #15. Refills not stated. Single select                                                                                                                                                                                     | Hard stop; allergy flag                      | Same 15                                                                | not stated                                                               |
| Acute Genital Herpes / "Genital Herpes Outbreak" (pp. 122–129) | not stated | Recurrent episode treatment                       | State; age; pregnancy; no symptoms; first outbreak or not sure; never diagnosed; worsening/severe; difficulty urinating/severe pain/widespread lesions/fever; immunocompromise (HIV, chemo, transplant, immunosuppressants, long-term steroids) | none           | none highlighted. Plain: current antivirals, allergies. Amber warning for onset >7 days                                                                                                      | Valacyclovir 500 mg BID×3d #35 (5 outbreaks) 2RF; Acyclovir 400 mg TID×5d #45 (3) 2RF; Famciclovir 500 mg, 1,000 mg BID×1d #24 (6) 2RF                                                                                                                                                                                               | Hard stop; allergy flag                      | Same 15                                                                | First outbreak excluded. No per-year cap                                 |
| Genital Herpes Suppressive Therapy (pp. 130–136)               | not stated | Ongoing suppression; confirmed diagnosis required | State; age; pregnancy; not diagnosed/not sure; immunocompromise; kidney disease                                                                                                                                                                 | none           | none highlighted. Plain: current antivirals, allergies. Amber: active outbreak → redirect to Outbreak service                                                                                | Valacyclovir 500 mg daily #90 3RF (<10/yr); Valacyclovir 1000 mg daily #180 3RF (>10/yr); Acyclovir 400 mg BID #180 3RF                                                                                                                                                                                                              | Hard stop; allergy flag                      | Same 15                                                                | Strength by <10 vs >10 outbreaks/yr (exactly 10 not covered). No minimum |
| Halitosis (pp. 137–141)                                        | not stated | not stated                                        | State; age; pregnancy; breath not persistent; dental signs (bleeding gums, loose teeth, sores, mouth pain); fever/severe throat pain/difficulty swallowing; declines treatment                                                                  | none           | none highlighted. Plain: allergies. Amber: no dentist visit in more than a year                                                                                                              | Chlorhexidine 0.12% rinse 15 ml × 30 s BID, 4 wks, 480 ml, 1 RF. No patient choice (proceed or decline)                                                                                                                                                                                                                              | Hard stop; allergy flag                      | Same 15                                                                | 4-week course                                                            |
| Heartburn (pp. 142–152)                                        | not stated | not stated                                        | State; age; pregnancy; no typical symptoms; more than 8 weeks; alarm symptoms (dysphagia, odynophagia, weight loss, hematemesis, melena, persistent vomiting); kidney disease yes/not sure                                                      | none           | none highlighted. Plain: frequency (all options), ulcer/GI bleed, NSAIDs, SSRI yes/not sure, allergies                                                                                       | Famotidine (no strength) 1–2 tabs 1–2×/d PRN #60; cimetidine 200 mg #60; omeprazole 20; esomeprazole 20/40; lansoprazole 30; pantoprazole 40, all QD before first meal, #60, 0 RF. Max 1 H2 + 1 PPI                                                                                                                                  | Hard stop; allergy flag                      | Same 15                                                                | Symptoms >8 wks = stop                                                   |
| Hemorrhoids (pp. 153–161)                                      | not stated | Previously diagnosed patients                     | State; age; pregnancy; not diagnosed/not sure; no symptoms; more than 4 weeks; worsening; heavy bleeding/blood in stool/melena/severe pain/weight loss; liver disease yes/not sure                                                              | none           | none highlighted. Plain: allergies only                                                                                                                                                      | HC suppository 25 mg BID×2 wks #28 0RF; HC 1%/pramoxine 1% cream 3–4× ×2 wks 28 g 0RF; lidocaine 5% oint 1–2 g TID PRN 30 g (RF not stated). Single select                                                                                                                                                                           | Hard stop; allergy flag                      | Same 15                                                                | Symptoms >4 wks = stop                                                   |
| Influenza Exposure (Prophylaxis) pp162-170 | not stated | not stated (prophylaxis only) | State; age <18; pregnancy; no close contact; exposure >5 days; current flu symptoms; kidney/liver disease; antiviral allergy; weight <40 kg (plain)         | none      | Plain flags: brief/unsure exposure; high-risk conditions (rule garbled); weight b/c/d; allergies | Oseltamivir (no strength/days; disp 7); Xofluza 40 mg ×1 (40-79 kg); Xofluza 80 mg ×1 (≥80 kg); weight-based display; clinician choice                                                         | Pregnancy hard stop; antiviral allergy stop; allergies flag    | AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV | not stated                                   |
| Intertrigo pp171-177                       | not stated | not stated                    | State; age; pregnancy; none-of-above location/symptoms (plain); severe pain/open sores/spreading/fever (plain)                                              | none      | Plain flags: >4 wks; worsening/severe; diabetes (no trigger); allergies                          | Ketoconazole 2% + Hydrocortisone 2.5% (30 g each, 0 RF); Lotrisone 45 g 0 RF (≤1 wk groin); clinician choice; 1 photo                                                                          | Pregnancy hard stop; allergies flag                            | same 15                                                    | not stated                                   |
| Jock Itch pp178-184                        | not stated | not stated                    | State; age; pregnancy (×2); none-of-above symptoms; pain/drainage/sores (plain)                                                                             | none      | Plain flags: >4 wks; allergies                                                                   | Clotrimazole 1% 45 g 1 RF; Terbinafine 30 g 1 RF; Ketoconazole 30 g 1 RF; Clotrimazole/Betamethasone 15 g 0 RF ≤2 wks; clinician choice; no preference question; no photo                      | Pregnancy hard stop (duplicate); allergies flag                | same 15                                                    | not stated                                   |
| Keratosis Pilaris pp185-194                | not stated | not stated                    | State; age; pregnancy; painful/draining bumps (plain)                                                                                                       | none      | Plain flag: allergies (yellow HL on prior-treatment rows is editorial)                           | Ammonium lactate 224 g 1 RF; Urea 40% 28.35 g 1 RF; Salicylic 6% 414 ml 1 RF; Tretinoin (9 strength/vehicle combos, no RF); Tazarotene 0.1% 30/60 g (no RF); clinician choice; photos required | Pregnancy hard stop; allergies flag                            | same 15                                                    | not stated                                   |
| Lice pp195-202                             | not stated | not stated                    | State; age; pregnancy; no lice seen; none symptoms; eyelash/other site; open sores; severe scalp condition (plain)                                          | none      | Plain flags: >4 wks; allergies                                                                   | Permethrin 1%; Pyrethrin+PBO shampoo; Ivermectin lotion (no qty/RF for any); clinician choice; no photo                                                                                        | Pregnancy hard stop; allergies flag (no ragweed screen)        | same 15                                                    | not stated (retreat Day 9-10 vs 7-10 days)   |
| Male Pattern Baldness pp203-209            | not stated | not stated                    | State; age; female sex at birth (red); patchy/sudden loss; scalp symptoms; liver disease/hormonal disorder (plain)                                          | none      | Plain flags: trying to conceive; allergies                                                       | Multi-select: Finasteride 1 mg #90 3 RF; Minoxidil 5% 60 ml 3 RF; clinician choice; photos of hairline and crown                                                                               | No pregnancy Q (male only); allergies flag                     | same 15                                                    | not stated                                   |
| Melasma pp210-217                          | not stated | not stated                    | State; age; pregnancy (×2); red rash/none (red); other location; irritation/skin cancer/severe skin condition (plain)                                       | none      | Plain flag: allergies                                                                            | Hydroquinone 4% 28.35 g 1 RF; Tretinoin 0.05%/0.1% cream 20/45 g; Azelaic 20% 30/50 g; no clinician-choice option; 1 photo                                                                     | Pregnancy hard stop (duplicate); allergies flag                | same 15                                                    | not stated (HQ "several months" in med info) |
| Menstrual Cramps pp219-227                 | not stated | not stated (mild-moderate)    | State; age; male sex at birth; pregnancy; not cycle-related; severe pain; chronic pelvic pain; red-flag symptoms a-g; ulcer/GI bleed/kidney; blood thinners | none      | Yellow HL: duration (no trigger); plain: allergies                                               | Ibuprofen 600 mg q8h PRN ×5 d #30 0 RF; Naproxen 500 mg q12h PRN ×5 d #20 0 RF; clinician choice                                                                                               | Pregnancy hard stop; allergies "Autogenerate selection" + flag | same 15                                                    | "Enough for 2 episodes" only                 |
| Motion Sickness pp228-235                  | not stated | not stated                    | State; age; pregnancy (×2); none symptoms; glaucoma/urinary retention/GI obstruction (plain)                                                                | none      | Plain flags: onset before travel; drowsy meds; must stay alert; allergies                        | Scopolamine 1.5 mg patch 4 or 8 patches 0 RF; Meclizine 25 mg #30 0 RF; clinician choice                                                                                                       | Pregnancy hard stop (duplicate); allergies flag                | same 15                                                    | not stated                                   |
| Nail Fungus pp236-241                      | not stated | not stated                    | State; age; pregnancy; no nail changes; severe pain/pus/rapid worsening ("Hard Stop" plain)                                                                 | none      | "Soft flag": >5 nails; >half nail; diabetes/poor circulation; plain: allergies                   | Ciclopirox 8% 6.6 ml 3 RF 48 wks; Efinaconazole 10% 4 ml 3 RF 48 wks; clinician choice; no photo                                                                                               | Pregnancy hard stop; allergies flag                            | same 15                                                    | not stated (48-week course)                  |
| Nausea and Vomiting pp242-250              | not stated | not stated                    | State; age; pregnancy; none symptoms; >3 days; unknown cause; red-flag symptoms a-h; arrhythmia/QT/family history; apomorphine (plain)                      | none      | Plain flags: vomiting >3×/day; allergies; SSRI/SNRI/tramadol/fentanyl → patient warning only     | Ondansetron 4 mg ODT q12h PRN #6 0 RF; Ondansetron 4 mg tab q12h PRN #6 0 RF; clinician choice                                                                                                 | Pregnancy hard stop; allergies flag                            | same 15                                                    | not stated                                   |
| Periorificial Dermatitis (pp. 251-262)     | not stated | not stated  | state, <18, preg/BF (red); no matching symptoms, rash only outside face, severe pain/open sores/fever/spreading/mucosa (plain "stop")                                    | none      | allergies → physician review (plain)                                                                                                                   | Metronidazole 0.75% gel 45 g 0R; Metronidazole 1% cream 30 g 0R; Erythromycin 2% gel 30 g 0R; Azelaic 15% gel 30 g; Azelaic 20% cream 30 g (no refills) | Preg/BF/TTC hard stop; allergy flag     | 15 states (AK…WV)  | not stated                                        |
| Poison Ivy Dermatitis (Mild) (pp. 263-271) | not stated | not stated  | state, <18, preg; >14 days; face/eyes/genital; large/spreading; large blisters; fever/breathing/facial swelling/streaks/pus/severe pain; immunosuppressed/skin infection | none      | allergies → physician review                                                                                                                           | Triamcinolone 1% 30 g 0R; Clobetasol 0.05% 15 g 0R; Hydroxyzine 25 mg #12 0R (1 steroid ± antihistamine)                                                | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Razor Bumps (pp. 272-277)                  | not stated | not stated  | state, <18, preg; no bumps in shaved area; severe pain/spreading/fever/large pus                                                                                         | none      | allergies → physician review                                                                                                                           | Tretinoin 0.025% & 0.05% 30 g 2R; Clindamycin 1% gel 30 g 1R; Hydrocortisone 2.5% 30 g 1R                                                               | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Ringworm (pp. 278-282)                     | not stated | not stated  | state, <18, preg; no ring rash; severe pain/spreading/fever/pus                                                                                                          | none      | Soft redirect scalp; Soft flag large patches, diabetes/immune; allergies flag                                                                          | Terbinafine 1% 30 g 1R; Clotrimazole 1% 30 g 1R; Ketoconazole 2% 30 g 1R                                                                                | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Rosacea (pp. 283-287)                      | not stated | not stated  | state, <18, preg; no redness/bumps; severe pain/open sores/fever/spreading                                                                                               | none      | Soft flag rhinophyma, ocular; allergies flag                                                                                                           | Metronidazole 0.75% gel 45 g 2R; Metronidazole 1% cream 30 g 2R; Azelaic 15% 30 g 2R; Ivermectin 1% 30 g 3R                                             | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Scabies (pp. 288-292)                      | not stated | not stated  | state, <18, preg; no itch/rash; fever or skin infection; weight <15 kg                                                                                                   | none      | Soft flag crusted/widespread, immune; allergies flag                                                                                                   | Permethrin 5% 60 g 1R (household)                                                                                                                       | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Seasonal Allergies (pp. 293-299)           | not stated | not stated  | state, <18, preg; no allergy symptoms; difficulty breathing/wheezing                                                                                                     | none      | Soft redirect fever/discharge/facial pain; Soft flag asthma, current allergy meds; glaucoma/BPH avoid 1st-gen; allergies flag                          | Cetirizine 10 / Loratadine 10 / Fexofenadine 180 #30 3R; Fluticasone & Mometasone 50 mcg 120 doses 3R; Azelastine 0.1% 1 bottle 3R                      | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Shingles (Herpes Zoster)** (p. 300)        | not stated | not stated  | placeholder, no content                                                                                                                                                  | none      | none                                                                                                                                                   | none                                                                                                                                                    | not stated                              | not stated         | not stated                                        |
| Smoking Cessation (pp. 301-306)            | not stated | not stated  | state, <18, preg; already quit                                                                                                                                           | none      | Soft flag not-sure motivation, psych meds; avoid bupropion (seizure/ED/bipolar/liver/MAOI); varenicline dialysis dose adj/psych review; allergies flag | Varenicline titration, #30 starter 3R; Bupropion SR 150 mg #30 2R                                                                                       | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Sunburn (Mild) (pp. 307-312)               | not stated | not stated  | state, <18, preg; not sunburn; severe; blistering; fever/chills/N-V/dizziness                                                                                            | none      | Soft flag >30% BSA; open wounds topical only; NSAID avoid (allergy/kidney/GI); allergies flag                                                          | Triamcinolone 0.1% 30 g 0R; Hydrocortisone 2.5% 30 g 0R; Ibuprofen 400 mg #30 0R                                                                        | Preg hard stop; allergy + NSAID allergy | same 15            | not stated                                        |
| Swimmer's Ear (pp. 313-318)                | not stated | not stated  | state, <18, preg; no ear symptoms; spreading pain/fever/swelling/hearing loss; diabetes or immunocompromise                                                              | none      | Soft flag perforation/tubes (yes/not sure), recent ear surgery; allergies flag                                                                         | Cipro 0.2% otic 15 ml 0R; Ciprodex 7.5 ml 0R; Acetic acid 2% 15 ml 0R                                                                                   | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Thrush (pp. 319-324)                       | not stated | not stated  | state, <18, preg; no white patches; difficulty swallowing ("stop")                                                                                                       | none      | Soft flag HIV/cancer tx/transplant/immunosuppressants; allergies flag                                                                                  | Nystatin 100,000 U/mL 60 mL 0R; Clotrimazole troche 10 mg #35 0R; Miconazole buccal 50 mg #7 0R                                                         | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Tinea Versicolor (pp. 325-330)             | not stated | not stated  | state, <18, preg; no patches; signs of infection                                                                                                                         | none      | allergies flag                                                                                                                                         | Ketoconazole 2% shampoo 120 ml 2R; Selenium sulfide 2.25% 180 ml 1R; Ketoconazole 2% cream 30 g 1R; Clotrimazole 1% 30 g 1R                             | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| UTI (pp. 331-336)                          | not stated | not stated  | state, <18, male (red), preg; no urinary symptoms; fever/flank/N-V; diabetes/kidney/structural/resistant/catheter/hospitalization                                        | none      | Soft flag ≥3 UTIs/12 mo; sulfa allergy avoid TMP-SMX; allergies flag                                                                                   | Macrobid 100 mg BID x5d #10; Bactrim DS BID x3d #6; Fosfomycin 3 g x1; all 0R                                                                           | Preg hard stop; sulfa + allergy flag    | same 15            | ≥3/12 mo soft flag only; resistant UTIs hard stop |
| Vaginal Dryness (pp. 337-342)              | not stated | not stated  | state, <18, preg/BF; no symptoms; "Hard Stop for hormonal options" (BF; breast cancer/bleeding/clots/liver)                                                              | none      | Soft flag systemic HT; allergies flag                                                                                                                  | Estradiol 0.01% cream 42.5 g 3R; Vagifem 10 mcg #24 3R; Hyaluronic acid moisturizer 30 ml 3R                                                            | Preg/BF hard stop; allergy flag         | same 15            | not stated                                        |
| Yeast Infection (pp. 343-348)              | not stated | not stated  | state, <18, preg (x2); no symptoms; pelvic pain/fever/green-yellow discharge                                                                                             | none      | Soft redirect BV; Soft flag first-time, ≥4/yr, diabetes; avoid fluconazole (liver/meds); allergies flag                                                | Fluconazole 150 mg #1 or #2; Miconazole 2% vag 1 kit; Clotrimazole 1% vag 1 kit; all 0R                                                                 | Preg hard stop (twice); allergy flag    | same 15            | ≥4/12 mo soft flag only                           |


---

## CIF Library digest — Part A (CIF pp. 1–89, conditions 1–3, 5–9, 12–13)

Source: Ecura "Condition Intake Forms (CIF) Library", color-annotated text extraction (pp. 1–89). Columns were interleaved by extraction and are reconstructed here. Quotes are verbatim, including the source's typos.

### Front matter and legend (pp. 1–3), for context

- p1 is a title page reading "Phase 1". p2 says "All conditions have complete CIFs: Introduction | Questionnaire | Medication Information | End of Visit Summary" and lists 52 conditions. Index spellings include "1. Angular chelitis" (typo) and "33. Premature Ejaculation (Except MN)", which is outside this range.
- p2 also lists removed conditions: Malaria Prophylaxis and Jet Lag. It carries the note "CONFIDENTIAL — ATTORNEY REVIEW REQUIRED BEFORE PLATFORM LAUNCH". Amber text: "POSSIBLE FUTURE CONDITIONS: ➔ COVID-19, influenza, gout".
- Legend (p3):
  - HARD STOP (red font): the questionnaire terminates immediately, the patient goes to a Referral Page, and no payment is processed.
  - RED FLAG (black font, red highlight): the patient finishes the form, the case is auto-marked "Ineligible", the response is highlighted red, and a pre-written note auto-populates "Internal Physician Notes".
  - YELLOW FLAG (black font, yellow-orange highlight): the patient proceeds to payment, the response is highlighted yellow, and the "Clinician Note" is shown.
  - GREEN FLAG (green highlight): no action.
- The CIF does not state a category for any condition. The only phase indicator is "Phase 1" on p1. The CIFs do not define visit types such as acute, new, or refill. "Returning patient" appears only in the allergy and medication prompts.

### Common elements, identical in all 10 conditions unless the condition section says otherwise

- **State gate** (Single select, "List of 50 states and DC"). Clinical Logic, in red: "AK, AZ, AR, DE, IN, KS,, KY, MN, MS, NM, NY, RI, TN, VT, WV → hard stop". That is 15 states. The text has a double comma after KS.
  - Patient-facing warning (red): "Service not available in your state" / "Ecura Health is not currently available in Alaska. Please contact your primary care provider or visit an urgent care clinic."
  - The warning names Alaska for every blocked state.
- **Age gate**: "Are you 18 years of age or older?" a.Yes / b.No. "b → hard stop". Warning (red): "Age requirement not met" / "Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment."
- **Sex at birth**: a. Male / b. Female, Single select. Logic: "If b (female) → go to follow up question", which is the pregnancy question. This text is green font on yellow highlight, which is routing and not a clinical yellow flag. No condition hard-stops on sex.
- **Pregnancy question** (female only): "Are you pregnant, breastfeeding, or trying to become pregnant?" In most conditions, "If a → stop" (red) with the warning "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
- **Allergies**: "If applicable, please provide allergies to medications:" takes patient-provided information ("Autogenerate selection" or "Free Text"). Logic: "If allergies present → flag for physician review". This is a physician-review flag with no color.
  - Returning-patient wording, on yellow highlight: "(For returning patients: Please review and update your previously provided allergy information as needed.)" The highlight is editorial and not a clinical flag.
- **Current medications**: "If applicable, please provide name of medications you are taking:" takes patient-provided information. No flag logic is attached.
  - Returning-patient wording, on yellow highlight: "(For returning patients: Please review and update your previously provided medication information as needed.)"
- **Confirmation** ("Please confirm before submitting", Multi-select, "Required to select all to move further"):
  - "a) I confirm my answers are accurate"
  - "b) I understand this is not for emergency care"
  - "c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older."
  - "d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings."
  - "d)I understand my clinician may adjust my treatment"
  - The letter "d)" is used twice in every condition.
- **Treatment-selection routing**: "How would you like your treatment selected?" offers clinician-chooses or patient-chooses. In 9 of 10 conditions, the clinician-chooses option is (a) and routes "→ Go to follow up question", which is the medication pick list. The patient-chooses option is (b) and routes to photo upload or to "Please confirm before submitting", skipping the pick list. This looks inverted (see anomalies). Only Eyelash orders the options so the routing makes sense.
- **End-of-visit (EoV) closing**:
  - Placeholder: "INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE". It is amber in most conditions, yellow-highlighted in Canker Sores and Eczema, and absent in Excessive Sweating.
  - "Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed."
  - "You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care."
- Every condition offers a final option: "I prefer my clinician to choose".

---

#### Angular cheilitis (CIF pp. 4–11)

- Category: not stated. Phase / visit type: not stated. The only returning-patient wording is in the allergy and medication prompts.
- Eligibility gates: the common state gate (p4) and age gate (p4). Sex at birth has Male/Female, and Female routes to the pregnancy question (p5).
- Hard stops:
  - "Do you have redness, cracking, or sores at the corners of your mouth?" **b) No** → Hard Stop: "Your symptoms may not be consistent with angular cheilitis." (p5)
  - "Do you have severe pain, spreading redness, or significant swelling?" **a) Yes** → Hard Stop: "These symptoms may require in-person evaluation." (p5)
- Red flags:
  - Pregnancy question **a) Yes**: Clinical Logic "If a → Red Flag", with red highlight. The patient-facing column holds red-font text: "Pregnancy not eligible" (p5).
  - The CIF provides no clinician note for this red flag.
- Physician-review flags (no color):
  - "Do you have sores or lesions inside your mouth or elsewhere on your lips?" **a** → "Flag for physician review". Note: "Presence of sores inside the mouth or elsewhere on the lips may suggest an alternative or additional diagnosis. Review for cold sores, canker sores, thrush, contact dermatitis, or more diffuse lip inflammation before prescribing.." (pp. 5–6)
  - "Do you have any of the following?" a) Diabetes, b) Weakened immune system, c) Recent antibiotic use, d) None. **a or b** → "flag for physician review". Note: "Diabetes or immunocompromised state increases risk of fungal infection and recurrence. Consider antifungal or combination therapy rather than steroid alone." (p6)
  - Allergies present → flag for physician review (p6).
- Yellow flags: none.
- Questions with no logic attached:
  - Symptoms (multi-select a–e)
  - "frequent lip licking, drooling, or irritation from masks or saliva?"
  - "Do you wear dentures or have dental appliances?"
- Medications ("Select your preferred treatment: You may choose one treatment or a combination", Multi-select; pp. 7–8):
  - Antifungal cream:
    - a) "Clotrimazole 1% cream, Apply a thin layer to affected lip commissures twice a day for 2 weeks. 30 grams. 2 refills."
    - b) "Nystatin cream 100,000 U/g, Apply a thin layer to affected lip commissures twice a day for 2 weeks. 30 grams. 2 refills."
  - Steroid cream:
    - a) "Hydrocortisone 1% cream. Apply a thin layer to affected lip commissures twice a day for 1 week. 15 grams. 1 refill."
    - b) "Triamcinolone 1%cream. Apply a thin layer to affected lip commissures twice a day for 2 weeks. 15 gram. 1 refill."
  - e) "I prefer my clinician to choose"
  - Clinical note: "Your clinician will review your information before finalizing treatment."
  - Medication Information page (pp. 9–10):
    - Clotrimazole is "preferred first line".
    - Nystatin is ideal for azole allergy or intolerance.
    - Hydrocortisone is the "preferred steroid", short course, combined with an antifungal.
    - Triamcinolone is "not the first line", for severe cases only, short duration, always combined with an antifungal.
- Pregnancy / breastfeeding: Red Flag, not a hard stop (see Red flags). Allergy and current-medication handling: common.
- Recurrence / frequency limits: not stated.
- Photo requirements: Required, 4 photos (pp. 8–9):
  1. Front view, mouth closed
  2. Front view, mouth slightly open (~1 inch)
  3. Close-up of right corner at 6–8 inches
  4. Close-up of left corner at 6–8 inches
- EoV summary (p11):
  - "Improvement typically begins within several days"
  - "Full healing may take one to two weeks"
  - "If no improvement after two weeks, please follow up with your in-person physician"
  - Amber placeholder: "INSERT SELECTED MEDICATION…"
  - 2-hour review promise.
- Anomalies:
  - The index spells the condition "Angular chelitis" (p2).
  - The pregnancy row is a Red Flag by highlight but carries red-font patient-facing text "Pregnancy not eligible" (p5). A Red Flag is meant to be clinician-facing only, and every other condition in this range hard-stops on pregnancy. No clinician note is supplied for auto-populating "Internal Physician Notes".
  - This is the only condition with no "How would you like your treatment selected?" question. The medication list is shown directly.
  - The Question Type column on the medication row reads "Multi-select". The choice rule "one treatment or a combination" sits in the question text, and the option letters run a, b, a, b, e.
  - "Triamcinolone 1%cream" (p7) is missing a space and states a 1% strength. The clinical team should verify this strength.
  - "15 gram" (p8) is singular.
  - The recent-antibiotic-use answer (c) has no logic (p6).
  - "before prescribing.." has a double period (p6).
  - The confirmation list uses "d)" twice (p9).
  - The EoV says "Your clinician will review your information and select the most appropriate treatment", even when the patient chose the medication (p11).

#### Athlete's Foot (CIF pp. 12–19)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: the common state gate (p12) and age gate (pp. 12–13). Sex at birth (p13).
- Hard stops:
  - Pregnancy **a** → "If a → stop": "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant." (p13)
  - "Do you have severe pain, swelling, or rapidly spreading redness?" **a** → Hard Stop: "These symptoms may require in-person evaluation." (p13)
  - "Do you have open wounds, drainage, or signs of infection?" **a** → Hard Stop: "Open wounds, drainage, or signs of infection may indicate a more serious condition that requires in person evaluation. This condition cannot be treated on Ecura. Please seek in person care." (pp. 13–14)
- Red flags: none.
- Physician-review flags (no color):
  - "Do you have any of the following?" a) Diabetes, b) Weakened immune system, c) Poor circulation, d) None. **a, b, or c** → "for physician review". Note: "Diabetes, poor circulation, or immunocompromised state increases risk of complications and delayed healing. Confirm mild, uncomplicated infection before treating." (p14)
  - Allergies present → flag (p14).
- Yellow flags: none.
- Questions with no logic attached:
  - Location (multi-select: between toes / bottom / sides / heel)
  - Symptoms (multi-select a–f)
  - "Have you had this condition before?"
  - "Have you tried any treatments already?" (OTC antifungal / Rx antifungal / home remedies / none)
- Medications ("Select your preferred treatment. Please select one antifungal treatment.", Single-select; pp. 15–16):
  - a) "Terbinafine cream, Apply thin layer to affected area of foot once daily for two weeks, 30 g. 2 refills"
  - b) "Clotrimazole cream. Apply a thin layer to the affected area of foot twice daily for two weeks, 30 g. 2 refills."
  - c) "Ketoconazole 2% cream. Apply a thin layer to the affected area of foot once daily for 4 weeks, 30 g. 2 refills."
  - d) "Butenafine 1% cream. Apply a thin layer to the affected area of foot once daily for two weeks, 30 g. 2 refills."
  - e) "Ciclopirox 0.77% cream. Apply a thin layer to the affected area of foot twice daily for four weeks, 30 g. 2 refills."
  - f) "I prefer my clinician to choose"
  - The Medication Information page (p18) labels terbinafine "1% cream", the preferred first line, and clotrimazole "1% cream".
- Pregnancy: hard stop. Allergy and current-medication handling: common.
- Recurrence / frequency limits: not stated. The prior-episode and prior-treatment questions have no logic.
- Photo requirements: Required, 6 photos (pp. 16–17):
  1. Both feet together, top (dorsal)
  2. Both feet together, bottom (plantar)
  3. Sole of affected foot
  4. Top of affected foot
  5. Toe web spaces
  6. Side view, lateral and medial
- EoV summary (p19): "Full resolution may take one to four weeks". Amber placeholder. 2-hour promise.
- Anomalies:
  - Routing (p15): "If a [I want my clinician to choose] -> Go to follow-up question; If b [I want to choose from recommended options] -> Go to photo upload". This looks inverted.
  - The medication options omit the strength for terbinafine and clotrimazole, which only the Medication Information page gives as 1%.
  - Durations differ between the option text and the Medication Information page: terbinafine "two weeks" vs "1 to 2 weeks", and ketoconazole "4 weeks" vs "2 to 4 weeks". This is minor.
  - "Multiselect" and "Multi-select" both appear on the prior-treatment row (p14).
  - "treatmen t." is split in the clinical note (p15).
  - The confirmation list uses "d)" twice (p17).
  - The EoV final line has no period (p19).

#### Bacterial Vaginosis (BV) (CIF pp. 20–29; p26 blank)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates:
  - The common state gate (p20) and age gate (pp. 20–21).
  - Sex at birth is still a. Male / b. Female with no logic for Male (p21). A male patient is not stopped, even though this is a vaginal condition.
- Hard stops:
  - Pregnancy **a** → "If a → stop": "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant." (pp. 21)
  - "Do you have concerns about a sexually transmitted infection (STI) such as trichomonas, chlamydia or gonorrhea?" **a** → stop: "Your symptoms may be related to a sexually transmitted infection, which requires testing and in person evaluation for proper diagnosis and treatment." (p21)
  - Symptoms question (multi-select):
    - a) "Thin gray or white discharge"
    - b) "Fishy odor (especially after intercourse)"
    - c) "itching or mild irritation"
    - d) "thick white discharge or clumpy discharge"
    - e) "green, frothy or bubbly discharge"
    - f) "none"
    - **e** → stop (p21–22): "Green or frothy discharge is not typical for bacterial vaginosis and may indicate another condition that requires testing. This condition cannot be treated on Ecura. Please seek in person evaluation for proper diagnosis and care."
    - **f only** → stop: "Symptoms are not consistent with bacterial vaginosis. An in-person evaluation is recommended."
  - "Do you have lower abdominal pain, green discharge, fever, or pelvic pain?" **a** → Hard Stop: "Lower abdominal pain, green discharge, fever, or pelvic pain may indicate a more serious infection that requires testing and in person evaluation. This condition cannot be treated on Ecura. Please seek in person care.." (p22)
- "Soft warning" (amber, not a legend category): on the symptoms question, **d** → "If d → soft warning". Warning: "Your symptoms may be more consistent with a yeast infection and treatment for BV will not be effective." (p21)
- Red flags: none.
- Physician-review flags (no color):
  - "Do you have pain with urination or blood in your urine?" **a** → "flag for physician review". Note: "Dysuria or hematuria is not typical for BV. Consider co-infection with UTI." (pp. 22–23)
  - Allergies present → flag (p23).
- Yellow flags: none.
- Questions with no logic attached:
  - "Have you been diagnosed with BV before?" (a. Yes, once / b. Yes, multiple times (recurrent BV) / c. No / d. Unsure) (p21)
  - "Do you have any of the following?" (recent antibiotic use / new or multiple sexual partners / vaginal products or douching / none) (p23)
- Medications (pp. 24–25):
  - Main question: "Select your preferred treatment. Please select one oral treatment. You may also add a topical yeast infection treatment if preferred. If you have a history of yeast infections with antibiotic use, you may choose to add treatment to help prevent this."
  - Clinical Logic: "Patients can select one oral antibiotic therapy with option of adding topical antibiotic therapy And can add yeast infection treatment".
  - The Question Type cell is empty.
  - Oral therapy:
    - a) "Metronidazole 500 mg. Take one tablet by mouth twice a day for 7 days. 0 refills"
    - b) "Clindamycin 300mg. Take 1 capsule by mouth twice a day for 7 days. 0 refills"
    - c) "Tinidazole 500 mg. Take two tablets by mouth once a day for 5 days. 0 refills"
    - d) "Secnidazole (Solosec). Take a single 2-gram packet of granules by mouth once as a single dose. 0 refills"
  - Liquid:
    - e) "Metronidazole 500 mg/5 mL. Take 5 ml by mouth twice a day for 7 days. 70 ml. 0 refills."
    - f) "Clindamycin 75 mg/5ml. Take 20 ml by mouth twice a day for 7 days. 0 refills."
  - Topical therapy:
    - a) "Vaginal metronidazole 0.75% gel. Apply one full applicator (5 gram) in vaginal at bedtime for 5 days. 0 refills"
    - b) "Vaginal clindamycin 2% cream. Apply one full applicator (5 gram) in vagina at bedtime for 7 days. 0 refills"
  - Optional Add-on, "Yeast Infection relief from antibiotics": "Fluconazole 150 mg. Take one tablet by mouth for one day. 1 tablet. 0 refills"
  - g) "I prefer my clinician to choose"
  - Medication Information page (pp. 27–28):
    - Metronidazole oral is first-line, with alcohol avoidance during treatment plus 24 h.
    - Clindamycin is second-line: "Do not use if you’ve had C. diff infection in the past."
    - Tinidazole is second-line, with alcohol avoidance plus 72 h.
    - Secnidazole has "No alcohol restriction".
    - Metronidazole gel is first-line topical, with "Alcohol restriction recommended".
    - Clindamycin cream "may weaken latex condoms".
    - Fluconazole "is not used to treat BV".
- Pregnancy: hard stop. Allergy and current-medication handling: common.
- Recurrence / frequency limits: not stated. The recurrent-BV answer is collected with no logic.
- Photo requirements: none. The patient-chooses route goes straight to "Please confirm before submitting".
- EoV summary (p29): "BV is not considered a sexually transmitted infection", "Recurrent infections" listed under seek care. Amber placeholder. 2-hour promise.
- Anomalies:
  - Male sex at birth is not handled (p21).
  - "Soft warning" is an amber, undefined fourth severity that the legend does not cover (p21). The legend defines no patient-facing non-blocking warning.
  - Warning labels are mis-keyed: the d warning is prefixed "c.", the e warning "d.", and the f warning "f." (pp. 21–22).
  - "If f only → stop" uses "only" semantics that need a build decision.
  - The oral metronidazole tablet and oral clindamycin capsule and liquid options state no dispense quantity. Liquid clindamycin has no volume.
  - Option letters restart: oral a–d, liquid e–f, topical a–b, then g.
  - The choice rule contradicts itself. The main question says the patient may "add a topical yeast infection treatment", while the logic says "adding topical antibiotic therapy" plus a yeast add-on (p24). It is unclear whether oral plus topical antibiotic together is allowed.
  - "in vaginal" (p24) is a typo.
  - The Medication Information page has C. diff and alcohol contraindications with no corresponding intake question.
  - p26 is blank.
  - "care.." has a double period (p22).

#### Canker sores (CIF pp. 30–37)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: the common state gate (p30) and age gate (pp. 30–31). Sex at birth (p31).
- Hard stops:
  - Pregnancy **a** → stop with the standard warning (p31).
  - "Have your sores lasted longer than 2 weeks?" **a** → Stop: "Sores lasting longer than 2 weeks may indicate a more serious condition and require further evaluation. This condition cannot be treated on Ecura. Please seek in person care." (p32)
  - "Do you have fever, fatigue, or widespread sores in your mouth?" **a** → Stop: "These symptoms require in-person evaluation." (p32)
- Red flags: none.
- Physician-review flags (no color):
  - "Do you have multiple sores or very large sores?" **a** → Flag for physician review. Note: "Multiple or large oral ulcers may suggest more severe aphthous ulcers or alternative diagnosis such as herpes or other inflammatory conditions. Assess image for severity and consider need for alternative treatment or escalation of care." (pp. 31–32)
  - "Do you have sores on the outside of your lips or fluid-filled blisters?" **a** → flag. Note: "Lesions on outer lips or fluid filled blisters suggest herpes simplex rather than aphthous ulcers. Possible co-infection. Review image to determine diagnosis" (p32)
  - "Do you have any of the following?" a) Vitamin deficiency, b) Frequent recurrence of sores, c) Recent illness, d) None. **a or b** → flag. Note: "Vitamin deficiency or frequent recurrence suggests underlying or chronic aphthous stomatitis." (p33)
  - Allergies present → flag (p33).
- Yellow flags: none.
- Questions with no logic attached: location, symptoms, "Have you had canker sores before?", and "recently had stress, mouth injury, or irritation".
- Medications ("Select your preferred treatment. Please select one treatment option.", Single-select; pp. 33–34):
  - a) "Triamcinolone dental paste 1%. Apply to your ulcer 4 times daily for 2 weeks or until ulcers heal. 15 grams. 1 refill."
  - b) "Lidocaine viscous 2%. 15 mL undiluted, swished around the mouth and then spit out four times a day for two weeks or until ulcer heals. Can also spot-apply directly to ulcer with cotton-tipped applicator four times a day for two weeks or until ulcer heals. 100 ml. 1 refill."
  - d) "I prefer my clinician to choose"
  - The Medication Information page (p36) gives triamcinolone "2 to 4 times daily", while the option says 4 times daily.
- Pregnancy: hard stop. Allergy and current-medication handling: common.
- Recurrence / frequency limits: "Frequent recurrence of sores" is a physician-review flag only. No numeric limit.
- Photo requirements: Required, 2 photos (p34): "1.Take a close up photo of the canker sore" and "2. Take a wider photo of the canker sore with the surrounding area".
- EoV summary (pp. 36–37): complete healing "1 to 2 weeks". It recommends OTC protective pastes. The placeholder is yellow-highlighted, not amber. 2-hour promise.
- Anomalies:
  - Option letters skip c (a, b, d) (p34).
  - Lidocaine quantity is short. 15 mL four times a day for two weeks is about 840 mL, but 100 ml is dispensed (p34).
  - "Triamcinolone dental paste 1%" is stated on both the option and the Medication Information page. The clinical team should verify this strength.
  - Frequency differs between the option (4×/day) and the Medication Information page (2–4×/day).
  - The placeholder is yellow-highlighted, which looks like a yellow flag, instead of amber (p37).
  - Routing is inverted (p33).
  - The confirmation list uses "d)" twice (p35).

#### Cold sores outbreak (CIF pp. 38–46)

The page title is "Cold sores outbreak". The introduction reads "Cold Sores (Herpes Simplex Virus Type 1)".

- Category: not stated. Phase / visit type: not stated. This is the episodic outbreak treatment, distinct from prevention.
- Eligibility gates: the common state gate (p38) and age gate (pp. 38–39). Sex at birth (p39).
- Hard stops:
  - Pregnancy **a** → stop with the standard warning (p39).
  - "Where are the sores located?" offers a) Outside lips, b) Border of lips, c) Around mouth, d) Inside mouth (gums, tongue, or cheeks), e) Near or around the nose, f) Near or around the eye. **f only** → "stop" (pp. 39–40): "Cold sore treatment through this platform is intended for sores on or around the lips and mouth. Sores near or around the eye require in person evaluation to ensure safe and appropriate care. Please seek medical attention promptly."
  - "Do you have any of the following conditions?":
    - a. HIV/AIDS
    - b. Cancer or currently receiving chemotherapy
    - c. Organ transplant recipient
    - d. Taking immunosuppressive medications (steroids, "bioClinical Logics", etc.)
    - e. Kidney disease or reduced kidney function
    - f. Autoimmune disease
    - g. Eczema or atopic dermatitis
    - h. None
    - **a, b, c, d, e** → Stop (pp. 40–41): "Your medical condition may increase your risk for complications or require a different treatment approach. This platform may not be appropriate for your care. Please seek evaluation with a healthcare provider for safe and appropriate treatment."
- Red flags: none.
- Physician-review flags (no color):
  - "Is this your first cold sore outbreak?" **a** → flag for physician review (p39). Note, verbatim: "First episode of suspected HSV-1. It can be managed here if mild, localized single lesion instead if it is herpetic gingivostomatitis, which requires escalation." If b, the follow-up question asks about frequency.
  - Location **d only** → flag for physician review (p39). Note: "Lesions limited to intraoral surfaces. Atypical for HSV-1. Consider aphthous ulcers or alternative diagnosis. Confirm before prescribing antivirals."
  - Allergies present → flag (p41).
- Yellow flags: none. The yellow highlight on "If b → Follow up question" is routing only.
- Questions with no logic attached:
  - "How many cold sore outbreaks do you typically have per year?" (1–2 / 3–5 / 6 or more)
  - Symptoms
  - Systemic symptoms (fever, swollen lymph nodes, headache, fatigue, difficulty eating/drinking, none). This row has no Question Type.
  - Duration (<48 h / 2–5 days / >5 days)
  - Triggers
  - Conditions f) Autoimmune and g) Eczema
- Medications ("Please select one treatment option.", Single-select; p42):
  - a) "Valacyclovir 500mg. Take 2 tablets by mouth twice a day (total 4 tablets in one day). 28 tablets (Enough to treat 7 outbreaks). 2 refills."
  - b) "Acyclovir 200mg. Take 1 tablet five times a day for five days. 35 tablets (enough to treat 7 outbreaks). 2 refills."
  - c) "Famciclovir 500mg. Take 3 tablets by mouth once. 21 tablets (Enough to treat 7 outbreaks) 2 refills."
  - d) "Acyclovir 5% cream. Apply 5 times a day for 4 days. 5 grams. 2 refills."
  - e) "I prefer my clinician to choose"
  - The Medication Information page (p44) calls valacyclovir "the preferred first line option".
- Pregnancy: hard stop. Allergy and current-medication handling: common.
- Recurrence / frequency limits: frequency is collected with no logic. No limit is stated.
- Photo requirements: Required, 1 photo (pp. 42–43). Pre-instruction: "Remove lipstick, lip balm, or any topical products from your lips - show clean, untreated skin." Photo 1: "Close-up of affected area - photograph the lesion(s) from 4-6 inches away".
- EoV summary (pp. 45–46): healing "within 7 to 10 days", seek care if no improvement "within 10 days", and "Eye redness, pain, or vision changes". Amber placeholder. 2-hour promise.
- Anomalies:
  - "bioClinical Logics" (p41) is a find/replace artifact for "biologics". The same artifact appears as "neuroClinical Logical" on p84.
  - Eye involvement stops only for "f only" (p39). A patient who selects eye plus lips passes.
  - Acyclovir 200 mg five times a day for five days is 25 tablets per outbreak, so 35 tablets cannot be "enough to treat 7 outbreaks" (p42).
  - Valacyclovir 500mg × 2 tablets twice a day gives 1 g BID (2 g/day). The clinical team should verify this dose.
  - Autoimmune disease and eczema are collected but have no logic, a possible eczema herpeticum gap (p41). Kidney disease is a hard stop here.
  - Systemic symptoms such as fever have no logic (p40).
  - Routing is inverted (p42).
  - "pregnant ." has stray punctuation (p39).
  - The confirmation list uses "d)" twice (p43).

#### Cold Sore Suppressive Therapy, "Cold Sore Prevention (Herpes Labialis)" (CIF pp. 47–55)

- Category: not stated. Phase / visit type: prevention/suppressive (daily therapy). Visit type otherwise not stated.
- Eligibility gates: the common state gate (p47) and age gate (pp. 47–48). Sex at birth (p48).
- Hard stops:
  - Pregnancy **a** → stop with the standard warning (p48).
  - Active cold sore, follow-up: "You indicated you have an active cold sore. Preventive treatment does not treat current outbreaks. Are you still seeking preventive therapy at this time?" **b) "No, I would like treatment for my current cold sore"** → stop: "You may benefit from treatment for your current cold sore. Please return to the main menu and select the Cold Sore Treatment option for appropriate care." (p48)
  - "Do you have any of the following symptoms?" a) Severe pain, b) Fever, c) Difficulty swallowing, d) Eye involvement, e) None. **a, b, c, or d** → stop (p49): "Severe pain, fever, difficulty swallowing, or eye involvement may indicate a more serious condition. This condition cannot be treated on Ecura. Please seek in person or urgent care."
  - Conditions list (same a–h as Cold Sores). **a, b, c, d, e** → Stop (p49): "A weakened immune system may increase the risk of complications and require closer evaluation. This condition cannot be treated on Ecura. Please seek in person care."
  - "Do you have kidney disease or problems with your kidneys?" **a** → hard stop (p50): "Kidney disease may affect how this medication is processed and may require dose adjustments and monitoring. This condition cannot be treated on Ecura. Please seek in person evaluation."
- Red flags: none.
- Physician-review flags (no color):
  - "Are you currently taking antiviral medications?" **a** → Flag for physician review (p50). Note: "Patient currently taking antiviral therapy. Fixed dosing protocol may not be appropriate. Do not duplicate therapy. Approve only if appropriate within standard regimen, otherwise refer for in person evaluation."
  - Allergies present → flag (p50).
- Yellow flags: none. The "If a → Follow up question" routing on p51 is yellow-highlighted without green text; it is routing.
- Questions with no logic attached:
  - "How often do you get cold sores?" (a) Less than 2 times per year, b) 2 to 5 times per year, c) More than 5 times per year)
  - "Are your outbreaks triggered by predictable events?"
- Medications ("Please select one treatment option.", Single-select; p51):
  - a) "Valacyclovir 500mg. Take 1 tablet by mouth once a day. 90 tablets 3 refills."
  - b) "Valacyclovir 500mg. Take 1 tablet by mouth twice a day or two tablets once daily. 180 tablets 3 refills."
  - c) "Acyclovir 400mg. Take 1 tablet twice a day. 180 tablets. 3 refills"
  - e) "I prefer my clinician to choose"
  - Medication Information page (p53):
    - "Valacyclovir 500 mg once daily (suppression for <10 outbreaks per year)"
    - "Valacyclovir 1000 mg daily (or 500 mg twice daily) (suppression for ≥ 10 outbreaks per year)"
    - Acyclovir "taken multiple times per day for prevention".
- Pregnancy: hard stop. Allergies: free text plus flag. Current medications: free text. Antivirals are flagged separately.
- Recurrence / frequency limits: frequency is collected (top band "More than 5 times per year") with no eligibility logic. The Medication Information page splits dosing at <10 vs ≥10 outbreaks per year.
- Photo requirements: none. The patient-chooses route goes to "Please confirm before submitting".
- EoV summary (pp. 53–55): "It may take several weeks to notice a decrease". Amber placeholder. The 2-hour promise uses a period instead of an em dash: "within 2 hours. No waiting rooms…"
- Anomalies:
  - The intake frequency bands (<2, 2–5, >5/yr) cannot map to the Medication Information thresholds (<10 vs ≥10/yr) (pp. 48 vs 53).
  - No minimum frequency qualifies a patient for suppression.
  - Option letters skip d (a, b, c, e) (p51).
  - Kidney disease is asked twice: as option e in the conditions list and as its own question, both hard stops.
  - "bioClinical Logics" (p49).
  - The page title "Cold Sore Suppressive Therapy" differs from the index name "Cold Sore Prevention".
  - The stop message refers to a "Cold Sore Treatment option", but the other CIF is titled "Cold sores outbreak".
  - Acyclovir is described as "multiple times per day" on the Medication Information page vs twice a day in the option.
  - The confirmation list uses "d)" twice (pp. 51–52).

#### Dandruff (CIF pp. 55–63)

- Category: not stated. Phase / visit type: not stated. Scope: "This form is intended for mild to moderate dandruff."
- Eligibility gates: the common state gate (p55) and age gate (p56). Sex at birth (p56).
- Hard stops:
  - Pregnancy **a** → stop with the standard warning (p56).
  - "Which of the following symptoms do you have?" offers a) Itching of the scalp, b) Redness or greasy patches on scalp or face, c) Thick yellow scales, crusting, or oozing, d) Fine, dry, white flakes, e) None of the above. **e** → stop (p56): "If you are not experiencing any of these symptoms, this condition may not be consistent with dandruff. This condition cannot be treated on Ecura. Please seek appropriate evaluation."
  - "Where are your symptoms located?" offers a) Scalp only, b) Scalp and eyebrows, c) Scalp and face (around nose, ears), d) Widespread. **d** → stop (p57): "Widespread symptoms may indicate a more severe condition that requires in person evaluation. This condition cannot be treated on Ecura. Please seek in person care."
  - "Do you have any of the following symptoms?":
    - a) Hair loss or bald patches
    - b) Thick, well defined plaques with silvery scale
    - c) Areas with broken hairs or black dots
    - d) Painful bumps, pus, or swelling on the scalp
    - e) Ring shaped or circular rashes
    - f) Rash spreading beyond the scalp, face, or chest
    - g) None
    - **a–f** → stop (p57): "These symptoms may indicate a different or more serious condition that requires in person evaluation. This condition cannot be treated on Ecura. Please seek in person care."
- Red flags: none.
- Physician-review flags (no color): allergies present → flag (p58).
- Yellow flags: none.
- Questions with no logic attached:
  - Duration (<2 wk / 2–6 wk / >6 wk)
  - "Have you tried over the counter dandruff treatments?" (No / Yes, resolved / Yes, improved but not fully resolved)
  - Symptom c) "Thick yellow scales, crusting, or oozing"
- Medications (pp. 58–60):
  - Main question: "Select your preferred treatment. You may select one antifungal treatment and/or one anti inflammatory treatment depending on your symptoms."
  - Logic: "Patients can select one antifungal treatment and/or one steroid treatment."
  - The Question Type cell reads "Continue" and gives no single or multi type.
  - Antifungal Treatment:
    - a) "Ketoconazole 2% shampoo. Apply 1-2 tsp daily to scalp, leave on for 5 minutes before rinsing. As symptoms improve, reduce to 2-3 times weekly for maintenance. 120 ml. (~12 washes). 1 refill."
    - b) "Ciclopriox 1%. Apply 1-2 tsp daily to scalp, leave on for 5 minutes before rinsing. As symptoms improve, reduce to 2-3 times weekly for maintenance. 120 ml (~12 washes). 1 refill."
    - c) "Selenium Sulfide 2.25% shampoo. Apply 1-2 tsp daily to scalp, leave on for 5 minutes before rinsing. As symptoms improve, reduce to 2-3 times weekly for maintenance. 180 ml (~18 washes). 1 refill."
  - Topical Steroid Treatment:
    - d) "Fluocinolone acetonide 0.01% solution. Apply a thin film to the affected scalp area 1-2 times a day for one week. 60 ml ( 4 week supply). 1 refill"
    - e) "betamethasone dipropionate 0.05% lotion. Apply a few drops to the affected scalp area and massage lightly until it disappears, twice daily. 60 ml (4 week supply). 1 refill."
  - f) "I prefer my clinician to choose"
  - Medication Information page (pp. 61–62): ketoconazole is "preferred first line", fluocinolone is "low potency", and betamethasone is "high potency".
- Pregnancy: hard stop. Allergy and current-medication handling: common.
- Recurrence / frequency limits: not stated. The EoV notes it is "a recurring condition, and maintenance treatment may be needed".
- Photo requirements: Required, 2 photos (p60): "a) Take at least one close up photo of your scalp" and "b) Take one wider photo of the scalp".
- EoV summary (pp. 62–63): improvement "within 1 to 2 weeks". Amber placeholder. 2-hour promise.
- Anomalies:
  - "Ciclopriox 1%" (p58) is misspelled and lacks the "shampoo" form.
  - Fluocinolone is "for one week" but dispensed as "60 ml ( 4 week supply)" (p59).
  - Betamethasone has no duration.
  - Symptom c (yellow scales, crusting, oozing) suggests infection but has no logic (p56).
  - The selection row has no Question Type ("Continue").
  - The routing row is green and yellow; routing is inverted (p58).
  - The confirmation list uses "d)" twice (p60).
  - Inconsistent terms: "anti inflammatory" in the question vs "steroid" in the logic.

#### Eczema (CIF pp. 64–73)

- Category: not stated. Phase / visit type: not stated. Scope: "This form is intended for mild to moderate eczema."
- Eligibility gates:
  - The common state gate (p64) with Clinical Note "Wrong state". The age gate (pp. 64–65) with Clinical Note "Age under 18".
  - Sex at birth (p65). This routing is green text with no yellow highlight, unlike the other conditions.
- Hard stops:
  - Pregnancy **a** → stop with the standard warning (p65).
  - "Are you experiencing dry, itchy, or inflamed skin?" **b** → Hard Stop: "Symptoms may not be consistent with eczema. Please seek an in-person evaluation." (p65)
  - "Do you have yellow crusting, oozing, or signs of infection?" **a** → Hard Stop (p66): "Yellow crusting, oozing, or signs of infection may indicate a skin infection that requires in person evaluation and possibly oral medication. This condition is not appropriate for treatment through this platform."
- Red flags: none.
- Physician-review flags (no color):
  - "Do you have cracking, bleeding, or severe pain in the affected area?" **a** → Flag for physician review (pp. 65–66). Note: "Cracking, bleeding, or severe pain suggests more severe eczema or possible secondary infection. Confirm no signs of infection and assess if condition remains appropriate for topical therapy."
  - Allergies present → flag (p66).
- Yellow flags: none. The "If a → Go to follow-up question" routing on p67 is yellow-highlighted only.
- Questions with no logic attached:
  - "Have you been diagnosed with eczema before?" ("Continue")
  - Location (arms or legs / hands or feet / face or neck / multiple areas)
  - Duration
  - "Are your symptoms worsening or spreading?"
  - OTC treatments tried
  - "history of asthma or seasonal allergies?"
- Medications (pp. 67–68):
  - Main question: "Select your preferred treatment. Please select one treatment option. Only one topical steroid can be selected." Single select.
  - Logic: "(Can choose one steroid treatment and if needed choose either cream or ointment)".
  - Each steroid has a "● Cream ● Ointment" sub-choice.
  - a) "hydrocortisone 2.5%. Apply thin layer to affected area 1-2x daily. 30 grams. 1 refill."
  - b) "Desonide 0.05%. Apply thin layer to affected area 1-2x daily. 30 grams. 1 refill"
  - c) "triamcinolone 0.1%. Apply thin layer to affected area once daily. 30 grams. 1 refill"
  - d) "mometasone cream 1%. Apply thin layer to affected area once daily. 30 grams. 1 refill" (it still offers Cream/Ointment)
  - e) "Clobetasol 0.05% Apply thin layer to affected area once daily 15 grams. 0 refills"
  - f) "betamethasone dipropionate 0.05%. Apply thin layer to affected area once daily. 15 grams. 1 refill."
  - e) "Pimecrolimus 1% cream. Apply thin layer to affected area twice daily. 30 grams. 1 refills"
  - f) "Tacrolimus 0.1%Ointment. Apply thin layer to affected area twice daily. 30 grams. 1 refills"
  - g) "I prefer my clinician to choose"
  - Medication Information page (pp. 70–72):
    - Triamcinolone, mometasone, betamethasone, and clobetasol each say "Do NOT use on: Face, Armpits, Groin".
    - Pimecrolimus and tacrolimus carry a "Black box warning: Rare cases of lymphoma and skin cancer have been reported…"
- Pregnancy: hard stop. Allergies and current medications: free text, common.
- Recurrence / frequency limits: not stated.
- Photo requirements: Required, 2 photos (pp. 68–69). Pre-instruction: "Remove creams, ointments, or makeup before taking the photo if possible". Photos: "Capture a close up view of the affected area" and "Capture a wider view of the affected area".
- EoV summary (pp. 72–73): there is no "What to Expect" section. The placeholder is yellow-highlighted. 2-hour promise.
- Anomalies:
  - Option letters are duplicated: e), f), e), f) (p68).
  - "mometasone cream 1%" (p67) should be verified by the clinical team (likely 0.1%), and it offers an Ointment choice under a "cream" label.
  - Clobetasol has 0 refills and missing punctuation.
  - "1 refills" appears twice.
  - "Tacrolimus 0.1%Ointment" is missing a space.
  - Location does not gate potency. A patient with "Face or neck" can pick triamcinolone, mometasone, clobetasol, or betamethasone, which the Medication Information page says not to use on the face (pp. 65 vs 70–71). This is build-relevant.
  - It is unclear whether a calcineurin inhibitor may be combined with a steroid. The rule says "Only one topical steroid" while the type is single select.
  - "Primcrolimus" (p72) is misspelled.
  - The Clobetasol cream/ointment text is duplicated (pp. 71–72).
  - Mometasone and Pimecrolimus lack the cream/ointment text.
  - The EoV is missing "What to Expect".
  - Routing is inverted (p67).
  - The confirmation list uses "d)" twice (p69).

#### Eyelash Growth (CIF pp. 74–81)

The page title is "Eyelash Growth". The section headers read "Introduction — Eyelash" and the index calls it "Eyelash Lengthening".

- Category: not stated. Phase / visit type: not stated. Scope: "mild to moderate eyelash thinning".
- Eligibility gates:
  - The common state gate (p74) with Clinical Note "Wrong state". RI sits on the next line, but the list is the same 15 states.
  - The age gate (pp. 74–75) with "Age under 18". Sex at birth (p75).
- Hard stops:
  - Pregnancy **a** → stop with the standard warning (p75).
  - "Are you looking to improve the length or fullness of your eyelashes?" **b** → stop (p75): "This treatment is intended for individuals seeking to improve eyelash length or fullness. Based on your response, treatment through this platform is not appropriate at this time."
  - "If your eyelash loss was not gradual, was it related to recent use of eyelash extensions?" "If Yes → Continue". **"If No → Hard Stop"** (pp. 75–76): "Sudden eyelash loss not related to eyelash extensions may be due to an underlying medical condition. This requires further evaluation and is not appropriate for treatment through this platform. Please seek care with a healthcare provider.."
  - "Do you have any symptoms involving your eyes?" a) Redness, b) Pain, c) Swelling, d) Discharge, e) None. **a, b, c, or d** → Stop (p76): "Eye symptoms such as pain, swelling, or discharge require in-person evaluation."
  - "Have you been diagnosed with glaucoma, elevated eye pressure or abnormal intraocular pressure?" **a** → Hard Stop (p76): "For your safety, these conditions require close physician supervision when using Latisse and must be evaluated in person."
  - "Are you currently using any of the following eye drops":
    - a) Latanoprost
    - b) Travoprost
    - c) Tafluprost
    - d) Bimatoprost
    - e) Timolol
    - f) Brimonidine
    - g) Dorzolamide
    - h) Acetazolamide
    - i) Steroid eye drops (Prednisolone, Dexamethasone)
    - j) None
    - **a–i** → Stop (p76): "For your safety, this combination requires in-person evaluation and cannot be treated through this platform."
  - "Have you had any recent eye infections or eye surgery?" **a** → Hard Stop (p77): "Recent eye infection or eye surgery may increase the risk of complications with this treatment. You should be evaluated in person before using this medication, and this condition may not be appropriate for treatment through this platform."
- Red flags: none.
- Physician-review flags (no color): allergies present → flag (p77). The current-medications row has Clinical Logic "Optional".
- Yellow flags: none. The yellow-highlighted logic is routing only:
  - "Are you experiencing thinning or loss of your eyelashes?" "If b → Follow Up question"
  - "Have you noticed gradual thinning over time?" "If b → follow up question"
  - Treatment-selection "If a → follow-up question"
- Questions with no logic attached: "Do you wear contact lenses?" ("Continue").
- Medications (pp. 78–79; Single select; logic "Patient chooses one size of the medication"):
  - a) "Bimatoprost ophthalmic solution 0.03%. Apply one drop to each upper eyelid margin once nightly using a sterile applicator. Do not apply to the lower eyelid. Blot any excess solution. Use a new applicator for each eye."
    - "⃞ 3 ml (~8-10 week supply). 2 refills"
    - "⃞ 5ml (~12-16 week supply). 2 refill"
  - a) "Latisse ophthalmic solution 0.03%." with the same sig and the same 3 ml / 5 ml choices and refills.
  - c) "I prefer my clinician to choose"
  - The Medication Information page (p80) describes bimatoprost as the generic, "equally effective", and Latisse as the brand, "more expensive without added clinical benefit".
- Pregnancy: hard stop. Allergies: free text plus flag. Current medications: free text, "Optional".
- Recurrence / frequency limits: not stated.
- Photo requirements: File Upload "Required", 2 photos (p79). Main question: "Please upload a photo of your eyelashes if you would like the clinician to review". Instruction: "Take the photo in good lighting without makeup or mascara." Photos: "a.Upload photo of both eyes open, looking straight ahead" and "b.Upload photo of both eyes closed".
- EoV summary (p81): there is no "What to Expect" section. Amber placeholder. 2-hour promise.
- Anomalies:
  - Two options are lettered "a)" (bimatoprost and Latisse), followed by "c)" (p78).
  - "2 refill" is singular.
  - The photo is described as optional ("if you would like the clinician to review") but marked "Required" (p79).
  - The "experiencing thinning" No path routes to an undefined "Follow Up question" with no stop (p75). A patient answering No is not stopped.
  - The extension follow-up uses Yes/No logic with no Question Type (p75).
  - The eye-drop stop includes d) Bimatoprost, so an existing bimatoprost/Latisse user is hard-stopped. This matters for refills of this same drug.
  - This is the only condition where the treatment-selection options are ordered so the routing is logical: a = patient chooses → pick list, b = clinician → photo (pp. 77–78).
  - "provider.." has a double period (p76).
  - The confirmation list uses "d)" twice (p79).

#### Excessive Sweating (Hyperhidrosis) (CIF pp. 82–89)

- Category: not stated. Phase / visit type: not stated. Scope: "mild to moderate excessive sweating".
- Eligibility gates: the common state gate (p82, "Wrong state") and age gate (p82, "Age under 18"). Sex at birth (p83).
- Hard stops:
  - Pregnancy **a** → stop with the standard warning (p83).
  - "How long have you been experiencing excessive sweating?" a) Less than 6 months / b) More than 6 months. **a** → stop (p83): "Excessive sweating that started recently may be related to an underlying medical condition and should be evaluated in person. This treatment is intended for long standing symptoms and may not be appropriate for new onset sweating."
  - "Do you experience sweating on both sides of your body?" **b** → stop (p83): "Sweating that occurs on only one side of the body may be caused by an underlying medical condition and should be evaluated in person."
  - "Does the sweating occur even when you are not exercising or overheated?" **b** → Stop (p84): "Sweating that only occurs with exercise or heat is typically normal and may not require medical treatment. This treatment is intended for excessive sweating that occurs even at rest and may not be appropriate for situational sweating."
  - "Do you have any of the following symptoms?" a) Fever, b) Unintentional weight loss, c) Night sweats, d) Rapid heartbeat, e) Fatigue or weakness, f) None. **a–e** → stop (p84): "These symptoms may be signs of an underlying medical condition that requires in person evaluation. This treatment is intended for primary excessive sweating and may not be appropriate if these symptoms are present."
- Red flags: none.
- Physician-review flags (no color):
  - "Do you have any of the following conditions?" (pp. 84–85):
    - a. Diabetes
    - b. Thyroid disorder
    - c. Parkinson's disease or other "neuroClinical Logical" condition
    - d. Cancer or history of cancer
    - e. HIV/AIDS
    - f. Tuberculosis or other chronic infection
    - g. Pheochromocytoma or adrenal disorder
    - h. Menopause or perimenopause
    - "e." None
    - **a–g** → Flag for physician review. Note: "Listed conditions may cause secondary hyperhidrosis."
  - "Are you taking the following medications?" a) Antidepressants (e.g Prozac, Effexor, amitriptyline), b) Opioid pain medications, c) Cholinesterase inhibitors (e.g., donepezil), d) Hormone therapy or hormonal medications, e) None. **a–d** → Flag for physician review (p85). Note: "Medications listed may cause or worsen sweating. Consider medication induced hyperhidrosis."
  - Allergies present → flag (p85).
- Yellow flags: none.
- Questions with no logic attached:
  - Location (underarms / hands / feet / face-scalp / chest-back / whole body)
  - "Have you tried over-the-counter antiperspirants without improvement?"
  - Conditions h) Menopause
- Medications ("Select your preferred treatment"; no Question Type or logic; pp. 86–87):
  - a) "Aluminum Chloride 20% Solution. Apply a thin layer to completely dry skin of the affected area once nightly at bedtime. Wash off in the morning. Once sweating is controlled, reduce application to 1 to 2 times per week as needed. 35 ml bottle. 2 refills."
  - b) "Glycopyrronium Wipes. Apply one cloth to clean, dry skin of the affected area once daily. Wash hands immediately after use and avoid contact with eyes. 30 wipes. 2 refills."
  - c) "I prefer my clinician to choose"
  - The Medication Information page (p88) calls aluminum chloride "first line" and says "Do not apply immediately after shaving". Glycopyrronium is "most commonly used for underarm sweating".
- Pregnancy: hard stop. Allergies and current medications: free text, common.
- Recurrence / frequency limits: not stated. A duration of more than 6 months is required, via the hard stop on less than 6 months.
- Photo requirements: none. There is no photo row, and the patient-chooses route goes to "Please confirm before submitting".
- EoV summary (pp. 88–89): it has "What to Expect". It has no "Medication Information" section and no "INSERT SELECTED MEDICATION" placeholder, and no pharmacy-send sentence. 2-hour promise.
- Anomalies:
  - The EoV is missing the medication placeholder and pharmacy line (p89).
  - Glycopyrronium wipes have no strength (p86).
  - The selection row has no Question Type and no single/multi rule (p86).
  - "neuroClinical Logical" (p84) is a find/replace artifact.
  - The conditions list letters "e." twice (HIV/AIDS and None).
  - Menopause (h) is collected with no logic.
  - Location "Whole body" or "Face/scalp" has no logic. Glycopyrronium is for underarm only per the Medication Information page, but nothing gates it.
  - Routing is inverted (p86).
  - The confirmation list uses "d)" twice (p87).

---

### Cross-condition anomalies (build-relevant)

1. **State list and warning.** All 10 conditions use the identical 15-state hard-stop list: AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV. Every warning hardcodes "not currently available in Alaska" (pp. 4, 12, 20, 30, 38, 47, 55, 64, 74, 82), so the warning should be state-parameterized. "KS,," is a typo in every list.
2. **Red Flag usage.** The only Red Flag highlight in this range is the Angular Cheilitis pregnancy row (p5), and it has patient-facing red text and no clinician note. All other conditions hard-stop on pregnancy.
3. **Severities outside the legend.** BV uses an undefined amber "soft warning" (p21). There are no true Yellow Flags in this range. Yellow highlight appears only on routing text, returning-patient prompts, and the Canker Sores and Eczema placeholders.
4. **Inverted routing.** "How would you like your treatment selected?" routes clinician-chooses to the pick list and patient-chooses past it in 9 of 10 conditions. Only Eyelash is logical.
5. **Male patients.** BV has no handling for a Male sex at birth (p21).
6. **Dose and quantity math.**
   - Acyclovir 35 tablets is not 7 outbreaks (p42).
   - Lidocaine 100 ml is short for 2 weeks (p34).
   - Fluocinolone "one week" vs a "4 week supply" (p59).
   - Strengths to verify: triamcinolone 1% (pp. 7, 33), mometasone 1% (p67), valacyclovir 1 g BID (p42).
7. **Option lettering.** Duplicate or skipped letters appear in Canker Sores, Cold Sore Prevention, Eczema, Eyelash, and Excessive Sweating. The confirmation list uses "d)" twice in all 10.
8. **Placeholder.** "INSERT SELECTED MEDICATION…" is the EoV placeholder (amber or yellow) and is missing in Excessive Sweating. Eczema and Eyelash lack "What to Expect".
9. **"Only" semantics.** These need a build decision: Cold Sores "f only" (eye) and "d only", and BV "f only".
10. **Recurrence and frequency.** These questions are collected with no logic in BV, Cold Sores, and Cold Sore Prevention. Prevention's bands do not match its Medication Information thresholds (<10 / ≥10 per year).

### Summary rows

| Condition                                      | Category   | Phase/visit        | Hard stops                                                                                                                                                                  | Red flags                                                                           | Yellow flags                                                                                    | Medications                                                                                                                                                                                          | Pregnancy/allergy                                | State restrictions | Recurrence limits                                                    |
| ---------------------------------------------- | ---------- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------------ | -------------------------------------------------------------------- |
| Angular cheilitis (pp. 4–11)                   | not stated | not stated         | State; age<18; no corner-of-mouth sx; severe pain/spreading redness/swelling                                                                                                | Pregnancy/BF/TTC (red HL, no clinician note, patient text "Pregnancy not eligible") | None. Physician-review (no color): intraoral/lip lesions; diabetes/immunocompromised; allergies | Clotrimazole 1%, Nystatin 100,000 U/g (30 g, 2 RF); Hydrocortisone 1%, Triamcinolone 1% (15 g, 1 RF); one or combination                                                                             | Pregnancy = Red Flag; allergies → flag           | 15-state list      | not stated                                                           |
| Athlete's Foot (pp. 12–19)                     | not stated | not stated         | State; age; pregnancy; severe pain/swelling/spreading; open wounds/drainage/infection                                                                                       | None                                                                                | None. PR: diabetes/immune/poor circulation; allergies                                           | Terbinafine, Clotrimazole, Ketoconazole 2%, Butenafine 1%, Ciclopirox 0.77% (30 g, 2 RF); choose one                                                                                                 | Pregnancy stop; allergies → flag                 | 15-state list      | not stated                                                           |
| Bacterial Vaginosis (pp. 20–29)                | not stated | not stated         | State; age; pregnancy; STI concern; green/frothy discharge; "none" sx only; lower abd/pelvic pain/fever                                                                     | None                                                                                | None. Amber "soft warning" (thick white discharge). PR: dysuria/hematuria; allergies            | Oral metronidazole, clindamycin, tinidazole, secnidazole; liquid metronidazole/clindamycin; vaginal metronidazole gel/clindamycin cream; fluconazole add-on; one oral + optional add-ons (ambiguous) | Pregnancy stop; Male unhandled; allergies → flag | 15-state list      | Recurrent BV asked; no limit                                         |
| Canker sores (pp. 30–37)                       | not stated | not stated         | State; age; pregnancy; >2 weeks; fever/fatigue/widespread                                                                                                                   | None                                                                                | None. PR: multiple/large; outer-lip/blisters; vitamin deficiency/frequent recurrence; allergies | Triamcinolone dental paste 1% (15 g, 1 RF); Lidocaine viscous 2% (100 ml, 1 RF); choose one                                                                                                          | Pregnancy stop; allergies → flag                 | 15-state list      | Frequent recurrence = PR flag only                                   |
| Cold sores outbreak (pp. 38–46)                | not stated | episodic treatment | State; age; pregnancy; eye-only location; HIV/chemo/transplant/immunosuppressants/kidney                                                                                    | None                                                                                | None. PR: first episode; intraoral-only; allergies                                              | Valacyclovir 500 mg (28 tabs), Acyclovir 200 mg (35 tabs), Famciclovir 500 mg (21 tabs), Acyclovir 5% cream (5 g), all 2 RF; choose one                                                              | Pregnancy stop; allergies → flag                 | 15-state list      | Frequency asked; no limit                                            |
| Cold Sore Prevention / Suppressive (pp. 47–55) | not stated | prevention (daily) | State; age; pregnancy; wants current-outbreak tx; severe pain/fever/dysphagia/eye; immunocompromise/kidney; kidney disease                                                  | None                                                                                | None. PR: current antivirals; allergies                                                         | Valacyclovir 500 mg daily (90), 500 mg BID or 1 g daily (180), Acyclovir 400 mg BID (180), 3 RF; choose one                                                                                          | Pregnancy stop; allergies → flag                 | 15-state list      | Bands <2/2–5/>5 per yr, no gate; Medication Information uses <10/≥10 |
| Dandruff (pp. 55–63)                           | not stated | not stated         | State; age; pregnancy; none of listed sx; widespread; hair loss/plaques/black dots/pus/ring rash/spreading                                                                  | None                                                                                | None. PR: allergies                                                                             | Ketoconazole 2% (120 ml), Ciclopirox 1% (120 ml), Selenium sulfide 2.25% (180 ml); Fluocinolone 0.01% (60 ml), Betamethasone dip 0.05% lotion (60 ml); 1 RF; one antifungal and/or one steroid       | Pregnancy stop; allergies → flag                 | 15-state list      | not stated                                                           |
| Eczema (pp. 64–73)                             | not stated | not stated         | State; age; pregnancy; no dry/itchy/inflamed skin; yellow crusting/oozing/infection                                                                                         | None                                                                                | None. PR: cracking/bleeding/severe pain; allergies                                              | HC 2.5%, Desonide 0.05%, TAC 0.1%, Mometasone "1%" (30 g); Clobetasol 0.05% (15 g, 0 RF), Betamethasone dip 0.05% (15 g); Pimecrolimus 1%, Tacrolimus 0.1% (30 g); one steroid, cream/ointment       | Pregnancy stop; allergies → flag                 | 15-state list      | not stated                                                           |
| Eyelash Growth (pp. 74–81)                     | not stated | not stated         | State; age; pregnancy; not seeking length/fullness; sudden loss not from extensions; eye sx; glaucoma/IOP; listed eye drops incl. bimatoprost; recent eye infection/surgery | None                                                                                | None. PR: allergies                                                                             | Bimatoprost 0.03% or Latisse 0.03%, 3 ml or 5 ml, 2 RF; choose one plus size                                                                                                                         | Pregnancy stop; allergies → flag                 | 15-state list      | not stated                                                           |
| Excessive Sweating (pp. 82–89)                 | not stated | not stated         | State; age; pregnancy; <6 months; unilateral; only with exercise/heat; fever/weight loss/night sweats/tachycardia/fatigue                                                   | None                                                                                | None. PR: secondary-cause conditions; sweat-causing meds; allergies                             | Aluminum chloride 20% (35 ml, 2 RF); Glycopyrronium wipes (30, 2 RF, no strength); selection rule not stated                                                                                         | Pregnancy stop; allergies → flag                 | 15-state list      | ≥6 months duration required                                          |


---

## CIF Library — Part B (Facial Acne → Hemorrhoids, CIF pp. 90–161)

Source: Ecura "Condition Intake Forms Library" (cover p1 reads "Phase 1"; index p2 lists 52 CIFs; legend p3). Range read: extracted lines 1–97 and 3891–6937.

**Legend recap (p3):** HARD STOP = red font, patient-facing, questionnaire terminates, referral page, no payment. RED FLAG = black font with red highlight, form completes, case auto-marked "Ineligible", pre-written note auto-populates "Internal Physician Notes". YELLOW FLAG = black font with yellow-orange highlight, form completes and proceeds to payment, dashboard shows the "Clinician Note". GREEN FLAG = black font with green highlight, "Eligible".

**Range-wide color facts (verified by counting annotations, lines 3891–6937):** REDTXT 663, YELLOWHL 130, GREENTXT+YELLOWHL 41, GREENTXT 20, AMBERTXT 58, and **REDHL 0**. So no condition in this range has a legend-compliant Red Flag. Every "flag for physician review" is plain black text with no highlight. YELLOWHL appears only on editorial or routing text (returning-patient notes, the sex-at-birth routing, the treatment-choice routing, and one placeholder), never on a clinical flag.

**Common blocks repeated in all 8 conditions (cited per condition below as "standard"):**

- **State gate (hard stop, red font):** Single select, "List of 50 states and DC". Logic: "AK, AZ, AR, DE, IN, KS,, KY, MN, MS, NM, NY, RI, TN, VT, WV → hard stop" (15 states). Patient-facing: "Service not available in your state" / "Ecura Health is not currently available in Alaska. Please contact your primary care provider or visit an urgent care clinic." Clinical note: "Wrong state".
- **Age gate (hard stop):** "Are you 18 years of age or older?" a.Yes / b.No. "b → hard stop". Patient-facing: "Age requirement not met" / "Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment." Clinical note: "Age under 18".
- **Sex at birth:** a. Male / b. Female. "If b (female) → go to follow up question" (green font + yellow highlight). No sex restriction on eligibility.
- **Pregnancy follow-up (female only):** "Are you pregnant, breastfeeding, or trying to become pregnant?" a. Yes / b. No. "If a → stop". Patient-facing: "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
- **Allergies:** "If applicable, please provide allergies to medications:" Free text. "If allergies present → flag for physician review" (plain). Plus the yellow-highlighted line "(For returning patients: Please review and update your previously provided allergy information as needed.)"
- **Current medications:** "If applicable, please provide name of medications you are taking:" Free text, no logic. Plus the yellow-highlighted line "(For returning patients: Please review and update your previously provided medication information as needed.)"
- **Confirmation:** "Please confirm before submitting", Multi select, "Required to select all to move further". Options: a) "I confirm my answers are accurate"; b) "I understand this is not for emergency care"; c) "I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older."; d) "I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings."; d) "I understand my clinician may adjust my treatment". The letter "d)" is used twice in every condition.
- **End of Visit closing:** "Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed." / "You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care." / "Thank you for choosing Ecura Health." The Medication Information slot holds the placeholder "INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE".

---

#### Facial Acne (CIF pp. 90–104)

- **Category:** not stated. **Phase / visit type:** not stated (document cover "Phase 1"). Returning patients are mentioned only in the allergy and medication notes.
- **Eligibility gates:** standard state gate (15 states, p90). Age 18+ (pp. 90–91). Sex at birth: both sexes, female goes to the pregnancy question (p91).
- **Hard stops (red font):**
  - Pregnancy: "If a → stop", standard pregnancy text (p91).
  - "What type of acne are you experiencing?" (Multi select: a. Whiteheads, b. Blackheads, c. Red inflamed bumps, d. Pustules, e. Deep painful cysts, f. Dark spots or scarring). "If e → Hard stop": "Deep, painful cysts may indicate more severe acne that requires in person evaluation and possibly oral medications. This condition may not be appropriate for treatment through this platform." (pp. 91–92)
  - "How would you describe the severity of your acne?" (a. Mild, b. Moderate, c. Severe). "If c → Stop": "Severe acne may require in person evaluation and more advanced treatments, including oral medications. This condition may not be appropriate for treatment through this platform." (p92)
  - "Are you experiencing any of the following symptoms?" (Multi select: a. Severe redness, b. Skin infection, c. Fever, d. Rapid worsening, e. Joint pain, f. Significant weight changes, g. None of the above). "If b, c, d, e or f → stop": "These symptoms may indicate a more serious condition or skin infection that requires in person evaluation. This condition may not be appropriate for treatment through this platform." (p93)
- **Soft warning (amber font, not in the legend):** "Where is your acne located?" (Multi select: a. Forehead, b. Cheeks, c. Chin, d. Jawline, e. Nose, f. Entire face, g. Chest, h. Back, i. Scalp, j. Arms, k. Legs). "If g, h, i, j, k → Warning to Patient": "Treatment through this platform is designed for acne affecting the face and may not be appropriate or as effective for acne on other areas of the body." (p91)
- **Red flags (red highlight):** none.
- **Physician-review flags (no color):**
  - "Are you currently using any acne medications?" "If a → flag for physician review". Note: "Review for duplication" (p92).
  - "Do you have sensitive skin or eczema?" "If a → Flag for physician review". Note: "Avoid strong retinoids in sensitive skin or eczema" (p92).
  - Allergies present → flag (p93).
- **Other questions without logic:** "How long have you been experiencing acne?" (a. Less than 2 weeks, b. 2 to 6 weeks, c. More than 6 weeks, d. Chronic or recurring) (p91). "Which treatments have you tried in the past that helped improve your acne?" (multi select: a. Over-the-counter products (benzoyl peroxide, salicylic acid), b. Prescription topical medications (retinoids, antibiotics), c. Oral antibiotics (doxycycline, minocycline), d. Birth control pills for acne, e. Spironolactone, f. Isotretinoin (Accutane), g. None) (p92).
- **Treatment choice routing (yellow highlight, p93):** "How would you like your treatment selected?" a. "I want the clinician to choose the best option for me" → "If a → Go to follow up question". b. "I want to choose from available treatment options" → "If b → Go to photo upload".
- **Patient choice rule (p94):** "Can select a maximum of 2 treatments from different categories. Cannot choose any one form the same category. Can choose one from retinoid, antibiotic, antibacterial, or antihormone."
- **Medications (pp. 94–98).** No refills are stated for any acne medication.
  - **Retinoids:**
    - a) Tretinoin. "Apply a pea sized amount to the entire face once nightly. Start every other night for the first 1 to 2 weeks, then increase to nightly as tolerated. Apply to clean, dry skin and avoid the eyes, lips, and corners of the nose. Use moisturizer after application. Use sunscreen daily." Forms:
      - 0.01% gel: 15 g tube, 45 g tube
      - 0.025% gel: 15 g tube, 45 g tube
      - 0.05% gel: 45 g tube
      - 0.04% gel microsphere: 20 g tube, 45 g tube, 50 g pump
      - 0.08% gel microsphere: 50 g pump
      - 0.1% gel "mirosphere": 20 g tube, 45 g tube, 50 g pump
      - 0.025% cream: 15 g, 45 g tube
      - 0.05% cream: 15 g, 45 g tube
      - 0.1% cream: 15 g, 45 g tube
    - c) Adapalene. "Apply a pea sized amount to the entire face once daily, preferably at night. Can be started nightly or every other night if sensitive. Apply to clean, dry skin and avoid sensitive areas. Use moisturizer and sunscreen daily." Forms: 0.1% cream, 45 g tube; 0.3% gel, 45 g tube.
    - d) Tazarotene 0.1%. "Apply a pea sized amount to the entire face once nightly. Start every other night and increase to nightly as tolerated. Apply to dry skin and avoid sensitive areas. Use moisturizer and sunscreen daily. This medication may be more irritating than other retinoids." Forms: 0.1% gel, 30 gram; 0.1% cream, 60 gram.
  - **Topical Antibiotics:**
    - e) Clindamycin 1%:
      - Gel: "Apply a thin layer to affected areas of face twice daily." 30 gram, 60 gram.
      - Pledget: "Apply one pledget to the affected area once or twice daily as directed." 60 single use pledgets.
      - Cream: "Shake well immediately before using; apply a thin film twice daily." 60 ml bottle.
    - f) Erythromycin 2% gel. "Apply a thin layer to affected areas twice daily." 30 gram, 60 gram.
    - g) Minocycline 4% foam. "Apply a thin layer to affected areas once daily, usually at night. Shake well before use. Apply to clean, dry skin." 30 gram.
  - **Antibacterial Agents:**
    - h) Benzoyl Peroxide. "Apply a thin layer to affected areas once daily, then increase to twice daily as tolerated. Avoid contact with fabrics as it may cause bleaching." 2.5% gel, 5% gel, 2.5% cream, 5% cream, each 30 gram or 60 gram.
    - i) Azelaic Acid 20% cream. "Apply a thin layer to affected areas twice daily, morning and evening. Can be used on the entire face. Follow with moisturizer if needed." 30 gram, 50 gram.
  - **Antihormone agent:** j) Winlevi (clascoterone) 1% cream. "Apply a thin layer to affected areas twice daily, morning and evening. Apply to clean, dry skin. Use consistently for best results." 60 gram.
  - k) "I prefer my clinician to choose".
- **Pregnancy / breastfeeding:** hard stop (p91). **Allergy:** standard flag (p93). **Current meds:** standard free text, plus the acne-med duplication flag (pp. 92–93).
- **Recurrence / frequency limits:** not stated. Prior treatments are captured but have no logic.
- **Photos (p99):** "Upload a photo of your entire frontal face. Remove makeup, face masks, or any topical products". File upload, Required. Three photos:
  1. "Full face, front view - looking directly at camera, neutral expression, hair pulled back"
  2. "Right side profile - turn head 90 degrees to the right"
  3. "Left side profile - turn head 90 degrees to the left"
- **End of visit (pp. 103–104):** standard closing with the 2-hour review promise. The medication placeholder is in amber font (p104).
- **Anomalies:**
  - The state warning text names "Alaska" for every blocked state, and the list contains "KS,," (p90).
  - The routing looks inverted. Choosing "clinician to choose" (a) goes to the "follow up question", which is the treatment picker. Choosing "choose from options" (b) skips to photo upload (p93).
  - The retinoid options are lettered a), c), d), with no b) (pp. 94–95).
  - Typo "mirosphere" (p95). Typo "Cannot choose any one form the same category" (p94).
  - Medication Information covers tretinoin strengths 0.025/0.05/0.1% only. The options also offer 0.01%, 0.04% and 0.08% (p100 vs p94).
  - The clindamycin option is labeled "Cream: Shake well … 60 ml bottle", but Medication Information says "Gel vs Lotion vs Pledgets" (p97 vs p101).
  - No refills are stated for any option.
  - The "Select your preferred treatment" row has no Question Type column. Only the selection rule is given.
  - The body-location warning is in amber font, which the legend does not define (p91).
  - "Severe redness" (a) and "Rapid worsening" are listed, but only b–f stop. Severe redness is neither flagged nor stopped (p93).

#### Facial Wrinkles (CIF pp. 105–113)

- **Category:** not stated. **Phase / visit type:** not stated.
- **Eligibility gates:** standard state gate (p105). Age 18+ (pp. 105–106). Sex at birth: female goes to the pregnancy question (p106).
- **Hard stops:**
  - Pregnancy: "If a → stop" with standard text (p106).
  - "Are you experiencing any of the following on the face?" (Multi select: a. Severe irritation, b. Open wounds, c. Skin infection, d. Rapid skin changes). "If b or c → stop": "Open wounds or signs of skin infection require in person evaluation and are not appropriate for treatment through this platform. Please seek care with a healthcare provider." (p107)
- **Soft warning (amber font):** "What concerns you most about your skin?" (a. Fine lines, b. Deep wrinkles, c. Uneven skin texture, d. Dull skin, e. Sun damage). "If b → soft warning": "Deep wrinkles may require more advanced or in person treatments for optimal results. Treatment through this platform may provide limited improvement." (p106)
- **Red flags:** none.
- **Physician-review flags (no color):**
  - "Do you have sensitive skin?" "If a → flag for physician review". Note: "Sensitive skin increases risk of irritation with retinoids. Consider lower strength" (p107).
  - Allergies present → flag (p107).
- **Questions without logic:**
  - Wrinkle location (a. Forehead, b. Around eyes, c. Around mouth, d. Cheeks, e. Entire face).
  - Duration (a. Less than 3 months, b. 3 to 12 months, c. More than 1 year).
  - Past treatments (a. None, b. Over the counter skincare products, c. Prescription creams (such as tretinoin), d. Procedures (such as Botox or fillers)) (p106).
- **Treatment choice routing (yellow highlight, p107):** identical to Acne. "If a → Go to follow up question", "If b → Go to photo upload".
- **Medications (pp. 108–109).** No refills or selection rule are stated.
  - a) Tretinoin. Same sig as Acne. Forms: 0.025% cream (15 g, 45 g tube), 0.05% cream (15 g, 45 g tube), 0.1% cream (15 g, 45 g tube).
  - b) Tazarotene 0.1%. Same sig as Acne. Forms: "0.1% cream. 30 gram" and "0.1% cream. 60 gram".
  - c) "I prefer my clinician to choose".
- **Pregnancy:** hard stop. **Allergy:** standard flag. **Current meds:** standard, with no wrinkle-specific duplication question.
- **Recurrence limits:** not stated.
- **Photos (p109):** the same 3 photos as Acne (full face front, right profile 90°, left profile 90°). Required.
- **End of visit (pp. 112–113):** standard closing with the 2-hour promise. The placeholder here has a yellow highlight (p112).
- **Anomalies:**
  - The routing inversion from Acne is repeated (p107).
  - The "any of the following on the face" question has no "None" option, so a patient with no symptoms cannot answer it (p107).
  - "Severe irritation" and "Rapid skin changes" have no logic (p107).
  - The placeholder is highlighted yellow here but amber in other conditions (p112).
  - p110 is nearly blank, holding only the overflow "adjust my treatment".
  - Typo "breastfeedin g" from a line wrap (p106).
  - The tazarotene options list two cream sizes (30 g and 60 g), while the Acne CIF lists a 30 g gel and a 60 g cream.

#### Flight Anxiety (CIF pp. 114–121)

- **Category:** not stated. **Phase / visit type:** not stated (situational).
- **Eligibility gates:** standard state gate (p114). Age 18+ (pp. 114–115). Sex at birth: female goes to the pregnancy question (p115).
- **Hard stops:**
  - Pregnancy: "If a → stop" with standard text (p115).
  - "How would you describe your anxiety related to flying?" (a. Mild nervousness, b. Moderate anxiety, c. Severe anxiety or panic). "If c → Hard Stop": "Severe anxiety or panic related to flying require a more comprehensive evaluation and treatment approach. This condition is not appropriate for treatment through this platform." (p115)
  - "What symptoms do you experience?" (Multi: a. Racing thoughts, b. Sweating, c. Rapid heartbeat, d. Shortness of breath, e. Panic feeling). "If d or e severe → Hard Stop": "Severe symptoms related to flying require a more comprehensive evaluation and treatment approach. This condition is not appropriate for treatment through this platform." (p115)
  - The follow-up to "Do you have any history of anxiety or panic disorders?" ("If a → follow up question", green+yellow) is "Are your anxiety or panic symptoms well controlled and mainly limited to flying or specific situations?". Options: a) "Yes, they are well controlled and mostly occur with flying or specific triggers"; b) "No, I experience frequent or unpredictable anxiety or panic symptoms". "If a → Continue" (green). "If b → Hard Stop": "Your symptoms require ongoing care and are not appropriate for treatment through this platform. Please seek in person evaluation." (p116)
  - "Are you experiencing any of the following?" (a. Severe panic attacks, b. Fainting episodes, c. Chest pain, d. None). "If a, b, or c → stop": "Your symptoms may indicate a more serious condition that requires in person evaluation. This platform is not appropriate for severe panic attacks, fainting, or chest pain. Please seek urgent medical care or contact a healthcare provider as soon as possible." (pp. 117–118)
- **Medication-exclusion rules (red font, but not hard stops):** "Propranolol should not appear in treatment option" applies when any of the following is selected:
  - Conditions a/b/c: Asthma, Heart conditions, Low blood pressure (p116).
  - Beta blocker use a/c: Yes, Not sure (p116).
  - BP a/e: "Less than 90/60", "Not sure" (p117).
  - Heart rate a/d: "Less than 60 beats per minute", "Not sure" (p117).
- **Red flags:** none.
- **Physician-review flags (no color):**
  - "Do you have any of the following medical conditions?" (a. Asthma, b. Heart conditions, c. Low blood pressure, d. None). "If a, b or c → Flag for physician review". Note: "Asthma, cardiac conditions, or low blood pressure may increase risk with beta blocker use. Avoid propranolol." (p116)
  - "Are you currently taking a beta blocker medication (such as propranolol, metoprolol, or atenolol)?" (a. Yes, b. No, c. Not sure). "If a or c → Flag for physician review". Note: "Patient may already be on beta blocker. Avoid duplicate therapy." (p116)
  - "Are you currently taking any medications for anxiety or depression (such as an SSRI)?" (a. Yes, b. No, c. Not sure). "If a → flag for physician review". Note: "Caution with hydroxyzine or propranolol use. Use with hydroxyzine may increase drowsiness. Certain SSRIs—particularly fluoxetine, paroxetine, and fluvoxamine—are potent CYP2D6 inhibitors that can increase propranolol plasma concentrations, potentially leading to enhanced beta-blockade effects. (ok to use propranolol 10-20mg)" (pp. 116–117)
  - "What was your most recent blood pressure reading?" (a) Less than 90/60, b) 90/60 to 119/79, c) 120/80 to 139/89, d) 140/90 or higher, e) Not sure). "If a or e → Flag for physician review". Note: "Low or unknown blood pressure. Increased risk of hypotension with beta blocker use. Do not prescribe propranolol. Refer if needed." (p117)
  - "What is your usual resting heart rate?" (a) Less than 60, b) 60 to 100, c) Greater than 100 beats per minute, d) Not sure). "If a or d → Flag for physician review". Note: "Low or unknown resting heart rate. Increased risk of bradycardia with beta blocker use. Do not prescribe propranolol. Refer if needed." (p117)
  - Allergies present → flag (p118).
- **Questions without logic:** "When do your symptoms typically occur?" (a. Before the flight, b. During takeoff, c. During turbulence, d. Throughout the flight) (p115). "Have you used any treatments for anxiety in the past?" (a. No, b. Over the counter options, c. Prescription medications) (p116).
- **Treatment choice routing (green+yellow, p118):** "If a → Go to follow up question". "If b → “Please Confirm before submitting”".
- **Medications (pp. 118–119).** Single select. Rule: "(If patient selected to have asthma, low blood pressure, heart condition or take betablockers, then do not make propranolol an option to select.)"
  - a) Hydroxyzine 25 mg tablet. "Take 25 to 50 mg by mouth 30 to 60 minutes before your flight. May repeat every 6 to 8 hours as needed. Avoid alcohol and activities requiring alertness after taking. Dispense 15 tablets." Refills not stated.
  - b) Propranolol 10 mg tablet. "Take 10 to 20 mg by mouth 30 to 60 minutes before your flight. May adjust dose based on response. Avoid if you have certain heart or lung conditions unless cleared by a clinician. Dispense 15 tablets." Refills not stated.
  - c) "I prefer my clinician to choose".
- **Pregnancy:** hard stop. **Allergy:** standard flag. **Current meds:** standard, plus the beta-blocker and SSRI questions.
- **Recurrence limits:** not stated.
- **Photos:** none.
- **End of visit (p121):** standard closing with the 2-hour promise. The placeholder has a yellow highlight.
- **Anomalies:**
  - Routing inversion: b ("choose from options") goes to Confirm, which skips the treatment picker (p118).
  - The propranolol-exclusion note on the select row omits low heart rate and "Not sure" BP/HR, though the logic rows say those exclude propranolol (p119 vs p117).
  - "If d or e severe → Hard Stop" is ambiguous. The question has no severity input for individual symptoms (p115).
  - The red-font "should not appear in treatment option" rules use hard-stop color but are filter rules, not terminations (pp. 116–117).
  - The SSRI note "(ok to use propranolol 10-20mg)" conflicts with "Caution" (p117).
  - BP "d) 140/90 or higher" and HR "c) Greater than 100" have no logic.
  - Typos: "betablockers"; "multiselect" (p116).

#### Acute Genital Herpes, titled "Genital Herpes Outbreak" (CIF pp. 122–129)

- **Category:** not stated. **Phase / visit type:** episodic treatment of a recurrent outbreak. The form says it is "intended for recurrent episodes" (p124). The index p2 calls it "Genital Herpes Treatment".
- **Eligibility gates:** standard state gate (p122). Age 18+ (pp. 122–123). Sex at birth: female goes to the pregnancy question (p123).
- **Hard stops:**
  - Pregnancy: "If a → stop" with standard text (p123).
  - "What symptoms are you experiencing?" (a. Painful blisters or sores, b. Burning or tingling, c. Itching, d. Pain with urination, e. Flu like symptoms, f. None of the above). "If f → stop": "Your symptoms do not appear consistent with this condition. Treatment through this platform may not be appropriate. Please seek care with a healthcare provider for further evaluation." (p123)
  - "Is this your first outbreak?" (a. Yes, b. No, c. Not sure). "If a, c → Stop": "If this is your first outbreak or you are unsure, an in person evaluation is recommended to confirm the diagnosis and ensure appropriate treatment. This platform is intended for recurrent episodes." (p124)
  - "Have you been diagnosed with genital herpes before?" (a. Yes, b. No, c. Not sure). "If b → Stop": "Genital herpes cannot be diagnosed for the first time through this platform. An in person evaluation is required before treatment." (p124)
  - "Are your symptoms worsening or severe?" "If a → stop": "Worsening or severe symptoms require in person evaluation and are not appropriate for treatment through this platform. Please seek care with a healthcare provider." (p124)
  - "Are you experiencing any of the following?" (a. Difficulty urinating, b. Severe pain, c. Widespread lesions, d. Fever, e. None). "If a, b, c, or d → stop": "Your symptoms may indicate a more severe or complicated condition that requires in person evaluation. This platform is not appropriate for your care. Please seek medical attention." (pp. 124–125)
  - "Which of the following apply to you? (select all that apply)" (a. HIV or AIDS, b. Cancer treatment (chemotherapy), c. Organ transplant, d. Taking medications that suppress your immune system, e. Long term steroid use (such as prednisone), f. None of the above). "If a, b, c, d,e → Stop": "You reported a condition that may weaken your immune system. Genital herpes can be more severe and may require closer monitoring or different treatment. For your safety, this condition requires in person evaluation and cannot be treated through this platform." (p125)
- **Soft warning (amber font):** "When did your symptoms start?" (a. Within the past 72 hours, b. 3 to 7 days ago, c. More than 7 days ago). "If c → warning": "Treatment is most effective when started early. Since your symptoms began more than 7 days ago, this treatment may be less effective." (pp. 123–124)
- **Red flags:** none.
- **Physician-review flags (no color):**
  - "Are you currently taking antiviral medications?" "If a → Flag for review". Note: "Patient reports current antiviral use. Assess for duplicate therapy, confirm indication and dosing, and determine if treatment through this platform is appropriate given fixed regimen limitations." (p125)
  - Allergies present → flag (p125).
- **Treatment choice routing (green+yellow, p126):** "If a → Go to follow up question". "If b → “Please confirm before submitting”".
- **Medications (pp. 126).** Single select.
  - a. Valacyclovir. "Take 500 mg twice daily for 3 days. 35 tablets (Treats 5 outbreaks) 2 refills."
  - b. Acyclovir. "Take 400 mg three times daily for 5 days. 45 tablets (Treats 3 outbreaks). 2 refills."
  - c. Famciclovir 500mg. "Take 1,000 mg (2 tablets) twice daily for 1 day. 24 tablets. (treats 6 outbreaks). 2 refills."
  - d) "I prefer my clinician to choose".
- **Pregnancy:** hard stop. **Allergy:** standard flag. **Current meds:** standard, plus the antiviral flag.
- **Recurrence limits:** first outbreak or unsure is a hard stop. A prior diagnosis is required ("No" stops it). Quantity covers 3–6 outbreaks per fill with 2 refills. No episodes-per-year limit is stated.
- **Photos:** none.
- **End of visit (p129):** standard closing with the 2-hour promise. The placeholder is in amber.
- **Anomalies:**
  - The condition has three names: "Genital Herpes Outbreak" (heading p122), "Acute Genital Herpes" (sections), and "Genital Herpes Treatment" (index p2).
  - Valacyclovir 500 mg BID × 3 days is 6 tablets per outbreak, so 5 outbreaks is 30 tablets. The form says 35 (p126).
  - "Have you been diagnosed … before?" stops only on b. "Not sure" (c) passes, but "Not sure" on the first-outbreak question stops (p124).
  - The immune question is labeled "Single select" but says "(select all that apply)" (p125).
  - The antiviral flag reads "Flag for review", not "for physician review" (p125).
  - Routing inversion: b skips to Confirm (p126).
  - No kidney-disease question, unlike Suppressive Therapy (p132).

#### Genital Herpes Suppressive Therapy (CIF pp. 130–136)

- **Category:** not stated. **Phase / visit type:** ongoing daily suppression for patients with a known diagnosis. Index p2 calls it "Genital Herpes Prevention".
- **Eligibility gates:** standard state gate (p130). Age 18+ (p130). Sex at birth: female goes to the pregnancy question (p131).
- **Hard stops:**
  - Pregnancy: "If a → stop" with standard text (p131).
  - "Have you been diagnosed with genital herpes by a healthcare provider?" (a. Yes, b. No, c. Not sure). "If b or c → stop": "A confirmed diagnosis is needed before treatment can be provided. This platform is intended for individuals with a known history of genital herpes. Please seek evaluation with a healthcare provider." (p131)
  - Immunocompromise question with the same options as Acute: "If a, b, c, d,e → Hard Stop". Same text as Acute ("You reported a condition that may weaken your immune system. … cannot be treated through this platform.") (p132)
  - "Do you have kidney disease or problems with your kidneys?" a) Yes / b) No. "If a → hard stop": "Kidney disease may affect how this medication is processed and may require dose adjustments and monitoring. This condition cannot be treated on Ecura. Please seek in person evaluation." (p132)
- **Soft warning (amber font):** "Are you currently having an active outbreak?" "If a → warning": "If you are looking for active outbreak treatment, please cancel and go to our Genital Herpes Outbreak service. You can proceed if you are also looking for suppressive therapy" (p131)
- **Red flags:** none.
- **Physician-review flags (no color):**
  - "Are you currently taking antiviral medications?" "If a → Flag for physician review". Note: "Patient currently taking antiviral therapy. Fixed dosing protocol may not be appropriate. Do not duplicate therapy. Approve only if appropriate within standard regimen, otherwise refer for in person evaluation." (p132)
  - Allergies present → flag (p132).
- **Questions without logic:** "How often do you have outbreaks?" (a. Less than 3 per year, b. 3 to 9 per year, c. 10 or more per year). "When was your last outbreak?" (a. Within the past month, b. 1 to 6 months ago, c. More than 6 months ago) (p131).
- **Treatment choice:** "How would you like your treatment selected?" has no logic. The routing "If a → Go to follow up question / If b → “Please Confirm before submitting”" (green font) sits on the "Select your preferred treatment" row (p133).
- **Medications (pp. 133–134).** Single select.
  - a. Valacyclovir 500mg. "Take 500 mg by mouth once daily for suppression. Dispense 90 tablets. 3 refills. For less than 10 outbreaks/year"
  - b. Valacyclovir 500mg. "Take 1000 mg (2 tablets) by mouth once daily for suppression. Dispense 180 tablets. 3 refills. For greater than 10 outbreaks/year"
  - c. Acyclovir 400mg. "Take 400 mg by mouth twice daily for ongoing suppression. 180 tablets. 3 refills."
  - d. "I prefer my clinician to choose".
- **Pregnancy:** hard stop. **Allergy:** standard flag. **Current meds:** standard, plus the antiviral flag.
- **Recurrence / frequency:** valacyclovir strength is tied to frequency ("less than 10" vs "greater than 10 outbreaks/year"). There is no minimum outbreak frequency; "Less than 3 per year" has no logic.
- **Photos:** none.
- **End of visit (p136):** standard closing with the 2-hour promise. The placeholder is in amber (p135–136).
- **Anomalies:**
  - Exactly 10 outbreaks/year is not covered: "less than 10" vs "greater than 10" (p133). The frequency question uses "10 or more" (p131), and Medication Information uses "fewer than 10" / "10 or more" (p135).
  - Medication Information lists "Valacyclovir 1,000 mg daily (or 500 mg twice daily)", but the options offer no 500 mg BID regimen (p135).
  - The routing logic is placed on the wrong row (p133).
  - The amber "active outbreak" warning tells the patient to cancel but does not stop the form.
  - "KS,," typo in the state list. The state list wraps so that "WV → hard stop" is split (p130).
  - Kidney-disease hard stop exists here but not in Acute Genital Herpes.
  - The confirmation text says "Required to select all" without "to move further" (p134).

#### Halitosis (Bad Breath) (CIF pp. 137–141)

- **Category:** not stated. **Phase / visit type:** not stated.
- **Eligibility gates:** standard state gate (p137). Age 18+ (p137). Sex at birth: female goes to the pregnancy question (pp. 137–138).
- **Hard stops:**
  - Pregnancy: "If a → stop" with standard text (p138).
  - "Have you or others noticed persistent bad breath that does not improve with regular brushing and mouthwash?" a) Yes / b) No. "If b → stop" (red). The patient-facing text is in black font: "Based on your response, your symptoms may not require prescription treatment at this time." (p138)
  - "Do you have any of the following? (Select all that apply)" (a) Bleeding gums or gum disease, b) Loose teeth or dental pain, c) Mouth sores or unusual lesions, d) Mouth pain, e) Difficulty swallowing, e) None of the above). "If a, b, c, or d → stop": "These symptoms indicate a dental condition requiring in person evaluation." (pp. 138–139)
  - "Are you experiencing any of the following?" (a) Fever, b) Severe throat pain, c) Difficulty swallowing, d) None). "If a, b, or c → Stop": "These symptoms may indicate a more serious condition. Please seek care." Clinical note (plain): "Infection risk" (p139)
  - Treatment acceptance: b) "I do not want treatment at this time" → "If b → stop (return to main page)" (p140).
- **Soft warning (amber font):** "Have you seen a dentist recently for a cleaning or checkup?" (a) Yes, within the past year, b) No, it has been more than a year, c) No, I haven't seen a dentist). "If b or c → warning": "A professional dental cleaning is an important part of treating halitosis." (p139)
- **Red flags:** none.
- **Physician-review flags (no color):** allergies present → flag (p139).
- **Informational clinical note without logic:** "Do you have any of the following conditions?" (a) Chronic sinus issues, b) Acid reflux, c) Tonsil stones, d) None of the above). Note: "Extraoral cause of halitosis" (p139).
- **Other questions without logic:**
  - Duration (a) Less than 2 weeks, b) 2 to 8 weeks, c) More than 8 weeks).
  - Frequency (a) Constant or nearly constant, b) Most of the day, c) Mainly in the morning only).
  - Contributing factors (a) Infrequent brushing or flossing … g) None that I am aware of) (p138).
- **Medications (pp. 139–140).** There is no patient choice and no "How would you like your treatment selected?" question.
  - "Review the treatment for halitosis:" Chlorhexidine gluconate 0.12% oral rinse. "rinse with 15 ml undiluted for 30 seconds twice daily (morning and evening). Do not swallow. Continue for 4 weeks. 480 ml bottle. 1 refill."
  - Options: a) "Proceed with recommended treatment" → "If a → Continue" (green), with the warning "Your clinician will review your information before finalizing treatment." b) "I do not want treatment at this time" → stop.
- **Pregnancy:** hard stop. **Allergy:** standard flag. **Current meds:** free text. Its Clinical Logic column reads "None".
- **Recurrence limits:** not stated. The course is limited to 4 weeks. Medication Information says: "It is used for a limited course of 4 weeks as long-term use can cause tooth staining." (p140)
- **Photos:** none.
- **End of visit (p141):** standard closing. The wording here is "within 2 hours — no waiting rooms…" with an em dash. The placeholder is in amber.
- **Anomalies:**
  - The letter "e)" is used twice (Difficulty swallowing and None of the above), and "Difficulty swallowing" has no logic in that question but stops in the next one (pp. 138–139).
  - The "If b → stop" patient text is in black font, not red (p138).
  - Gum disease or bleeding gums is a contributing-factor option with no logic but is a hard stop in the next question (p138).
  - The sig says "(morning and evening)" while Medication Information says "twice daily after brushing" (pp. 139–140).
  - The table headers use em dashes and differ in format from other CIFs.

#### Heartburn (CIF pp. 142–152)

- **Category:** not stated. **Phase / visit type:** not stated.
- **Eligibility gates:** standard state gate (p142). Age 18+ (pp. 142–143). Sex at birth: female goes to the pregnancy question (p143).
- **Hard stops:**
  - Pregnancy: "If a → stop" with standard text (p143).
  - "What symptoms are you experiencing?" (a. Burning chest discomfort, b. Sour or acidic taste, c. Regurgitation of food or liquid, d. Bloating, e. None of the above). "If e → stop": "Symptoms may not be consistent with heartburn. Please follow up with an in-person provider for further evaluation" (p143)
  - "How long have you had these symptoms?" (a. Less than 2 weeks, b. 2 to 8 weeks, c. More than 8 weeks). "If c → stop": "Persistent symptoms require further evaluation. Please follow up with an in-person provider for further evaluation" (p143)
  - "Are you experiencing any of the following?" (a. Difficulty swallowing, b. Pain with swallowing, c. Unintentional weight loss, d. Vomiting blood, e. Black or tarry stools, f. Persistent vomiting, g. None). "If a, b, c, d, e, or f → stop". The patient-facing text is in black font: "These symptoms require urgent in person evaluation" (p144)
  - "Do you have kidney disease?" (a. Yes, b. No, c. Not sure). "If a,c → Hard Stop": "Kidney disease may affect which medications are safe for you. Treatment through this platform is not appropriate at this time. Please seek care with a healthcare provider for further evaluation." (p145)
- **Red flags:** none.
- **Physician-review flags (no color):**
  - "How often do your symptoms occur?" (a. Occasional (less than 2 times per week), b. Frequent (2 or more times per week), c. Daily). "If a,b, or c → flag for physician review". Note: "Occasional symptoms are appropriate for H2 blocker therapy. Frequent or daily symptoms may require proton pump inhibitor therapy" (p143)
  - "Do you have a history of stomach ulcers or gastrointestinal bleeding?" (a. Yes, b. No, c. Not sure). "If a → Flag for physician review". Note: "History of peptic ulcer disease or GI bleeding. Consider PPI over H2 blocker." (pp. 144–145)
  - "Are you currently taking NSAIDs (such as ibuprofen or naproxen)?" "If a → Flag for physician review". Note: "Current NSAID use. Increased risk of GERD symptoms, gastritis, or ulcer disease. Consider PPI over H2 blocker" (p145)
  - "Are you currently taking a selective serotonin reuptake inhibitor (SSRI) medication (such as Sertraline or Fluoxetine)?" (a) Yes, b) No, c) Not sure). "If a or c → Flag for physician review". Note: "SSRI use reported or uncertain. Assess for potential drug interactions, particularly with cimetidine" (p145)
  - Allergies present → flag (p145).
- **Questions without logic:**
  - "Do your symptoms worsen after eating or lying down?" (p144)
  - "Have you tried any treatments for heartburn?" (Multi-select: a. No; b–d. over-the-counter did not help / resolved / partially resolved; e–g. prescription did not help / resolved / partially resolved) (p144)
- **Treatment choice routing (green+yellow, p146):** "If a → Go to follow up question". "If b → “Please Confirm before submitting”".
- **Patient choice rule (p146):** "Patient can choose either one treatment or at most two treatment (one H2 blocker and one proton pump inhibitor)".
- **Medications (pp. 146–147):**
  - **H2 blockers:**
    - a) famotidine. "Take 1-2 tablets by mouth 1-2 times daily as needed for symptoms of heartburn. Dispense 60 tablets. 0 refills"
    - b) cimetidine 200mg. "Take 1-2 tablets by mouth up to twice daily as needed for heartburn symptoms. Dispense 60 tablets. 0 refills"
  - **Proton Pump Inhibitors:**
    - c) omeprazole 20 mg. "Take 20 mg by mouth once daily, 30 to 60 minutes before the first meal of the day. Dispense 60 tablets. 0 refills"
    - d) esomeprazole 20 mg. "Take 20 mg by mouth once daily, 30 to 60 minutes before the first meal of the day. Dispense 60 tablets. 0 refills"
    - e) esomeprazole 40mg. "Take 40 mg by mouth once daily, 30 to 60 minutes before the first meal of the day.Dispense 60 tablets. 0 refills"
    - f) lansoprazole 30mg. "Take 30 mg by mouth once daily, 30 to 60 minutes before the first meal of the day. Dispense 60 tablets. 0 refills"
    - g) pantoprazole 40mg. "Take 40 mg by mouth once daily, 30 to 60 minutes before the first meal of the day.Dispense 60 tablets. 0 refills"
  - h) "I prefer my clinician to choose"
- **Pregnancy:** hard stop. **Allergy:** standard flag. **Current meds:** standard, plus the NSAID and SSRI flags.
- **Recurrence / duration limits:** symptoms lasting more than 8 weeks are a hard stop. No refills are given on any medication.
- **Photos:** none.
- **End of visit (p152):** standard closing with the 2-hour promise. The placeholder is in amber.
- **Anomalies:**
  - Famotidine has no strength (p146).
  - The frequency flag fires on every option (a, b and c), so every heartburn case is flagged (p143).
  - The alarm-symptom stop warning is in black font, not red (p144).
  - The ulcer flag ignores "Not sure" (c), while kidney "Not sure" stops and SSRI "Not sure" flags (p145).
  - Routing inversion: b skips to Confirm (p146).
  - "at most two treatment" (grammar) (p146).
  - The PPIs are dispensed as 60 tablets of a once-daily dose (60-day supply) with 0 refills, while H2 blockers are PRN.
  - The confirmation reads "Required" only (p148).
  - p151 holds only the end of the pantoprazole text.

#### Hemorrhoids (CIF pp. 153–161)

- **Category:** not stated. **Phase / visit type:** for previously diagnosed patients. The intro says: "If your symptoms sound consistent with hemorrhoids and you have been previously diagnosed…" (p153)
- **Eligibility gates:** standard state gate (p153). Age 18+ (pp. 153–154). Sex at birth: female goes to the pregnancy question (p154).
- **Hard stops:**
  - Pregnancy: "If a → stop" (red). The patient-facing text is in black font: "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant." (p154)
  - "Have you been diagnosed with hemorrhoids by a healthcare provider?" (a. Yes, b. No, c. Not sure). "If b or c → stop": "A prior diagnosis is required before treatment on this platform. Please have an in-person evaluation." (p154)
  - "What symptoms are you experiencing?" (a. Itching, b. Pain or discomfort, c. Swelling, d. Mild bleeding with bowel movements, e. None of the above). "If e → stop": "Symptoms may not be consistent with hemorrhoids. Please have an in-person evaluation." (p154)
  - "How long have you had these symptoms?" (a. Less than 1 week, b. 1 to 4 weeks, c. More than 4 weeks). "If c → stop": "Persistent symptoms require evaluation. Please have an in-person evaluation." (p154)
  - "Are your symptoms getting worse?" "If a → stop": "Worsening symptoms may indicate a more serious condition that requires in person evaluation. This platform is not appropriate for your care. Please seek care with a healthcare provider." (p155)
  - "Are you experiencing any of the following?" (a. Heavy bleeding, b. Blood mixed in stool, c. Black or tarry stools, d. Severe pain, e. Unintentional weight loss, f. None). "If a, b, c, d, or e → stop": "These symptoms require urgent in person evaluation. Please have an in-person evaluation." (p155)
  - "Do you have a history of liver disease?" (a. Yes, b. No, c. Not sure). "If a or c → stop": "You reported a history of liver disease. For your safety, this condition requires in person evaluation and cannot be treated through this platform." (p156)
- **Red flags:** none.
- **Physician-review flags (no color):** allergies present → flag (p156) only.
- **Questions without logic:**
  - "Have you tried any treatments for hemorrhoids?" (same 7 OTC/prescription options as Heartburn) (pp. 155–156)
  - "Do you have constipation or strain during bowel movements?" (p156)
- **Treatment choice routing (green+yellow, p157):** "If a → Continue to follow up question". "If b → Go to “Select your preferred treatment”".
- **Medications (p157).** Single select.
  - a. Hydrocortisone suppository 25mg. "Insert 1 suppository rectally twice daily for two weeks. Dispense 28 suppositories. 0 refills."
  - b) Hydrocortisone 1%/Pramoxine 1% cream. "Apply thin film 3-4 times to the affected area of anus for two weeks. Dispense 28 gram. 0 refills."
  - c. Lidocaine 5% ointment. "Apply 1-2 g to anal area 3 times a day as needed for pain. Dispense 30 grams." Refills not stated.
  - d. "I prefer my clinician to choose"
- **Pregnancy:** hard stop. **Allergy:** standard flag. **Current meds:** standard free text, with no flag.
- **Recurrence / duration limits:** symptoms lasting more than 4 weeks are a hard stop. A prior diagnosis is required.
- **Photos:** none.
- **End of visit (pp. 160–161):** standard closing with the 2-hour promise. The placeholder is in amber.
- **Anomalies:**
  - The pregnancy stop warning is in black font, not red (p154).
  - Both routing branches lead to the treatment selection. Option a ("clinician to choose") still says "Continue to follow up question" (p157).
  - The hydrocortisone/pramoxine sig "3-4 times" is missing "daily" (p157).
  - Lidocaine has no refill count (p157).
  - The option lettering mixes "a." / "b)" / "c." (p157).
  - "Multi selec" is truncated (p155).
  - The confirmation reads "Required to select all." (p158)
  - "Mild bleeding with bowel movements" is an accepted symptom, but "Blood mixed in stool" stops. This distinction needs clear UI wording.

---

### Summary rows

| Condition                                                      | Category   | Phase/visit                                       | Hard stops                                                                                                                                                                                                                                      | Red flags      | Yellow flags                                                                                                                                                                                 | Medications                                                                                                                                                                                                                                                                                                                          | Pregnancy/allergy                            | State restrictions                                                     | Recurrence limits                                                        |
| -------------------------------------------------------------- | ---------- | ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Facial Acne (pp. 90–104)                                       | not stated | not stated                                        | State; age<18; pregnancy; deep painful cysts; severe acne; skin infection/fever/rapid worsening/joint pain/weight change                                                                                                                        | none (0 REDHL) | none highlighted. Plain physician-review: current acne meds, sensitive skin/eczema, allergies. Amber patient warning for non-face acne                                                       | Tretinoin (gel 0.01/0.025/0.05%, microsphere 0.04/0.08/0.1%, cream 0.025/0.05/0.1%); adapalene 0.1% cream/0.3% gel; tazarotene 0.1% gel 30 g/cream 60 g; clindamycin 1% gel/pledget/"cream"; erythromycin 2%; minocycline 4% foam; BPO 2.5/5%; azelaic 20%; Winlevi 1%. Max 2 from different categories. No refills stated. 3 photos | Pregnancy/BF/TTC = hard stop; allergy → flag | 15 states (AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV) | not stated                                                               |
| Facial Wrinkles (pp. 105–113)                                  | not stated | not stated                                        | State; age; pregnancy; open wounds/skin infection                                                                                                                                                                                               | none           | none highlighted. Plain: sensitive skin, allergies. Amber soft warning for deep wrinkles                                                                                                     | Tretinoin cream 0.025/0.05/0.1% (15/45 g); tazarotene 0.1% cream 30/60 g. No refills. 3 photos                                                                                                                                                                                                                                       | Hard stop; allergy flag                      | Same 15                                                                | not stated                                                               |
| Flight Anxiety (pp. 114–121)                                   | not stated | not stated (situational)                          | State; age; pregnancy; severe anxiety/panic; SOB/panic feeling "severe"; uncontrolled/unpredictable panic; severe panic attacks/fainting/chest pain                                                                                             | none           | none highlighted. Plain: asthma/heart/low BP; beta-blocker yes/not sure; anxiety/depression meds (SSRI); BP <90/60 or unknown; HR <60 or unknown; allergies. Red-font rule hides propranolol | Hydroxyzine 25 mg, 25–50 mg 30–60 min pre-flight, q6–8h PRN, #15; Propranolol 10 mg, 10–20 mg pre-flight, #15. Refills not stated. Single select                                                                                                                                                                                     | Hard stop; allergy flag                      | Same 15                                                                | not stated                                                               |
| Acute Genital Herpes / "Genital Herpes Outbreak" (pp. 122–129) | not stated | Recurrent episode treatment                       | State; age; pregnancy; no symptoms; first outbreak or not sure; never diagnosed; worsening/severe; difficulty urinating/severe pain/widespread lesions/fever; immunocompromise (HIV, chemo, transplant, immunosuppressants, long-term steroids) | none           | none highlighted. Plain: current antivirals, allergies. Amber warning for onset >7 days                                                                                                      | Valacyclovir 500 mg BID×3d #35 (5 outbreaks) 2RF; Acyclovir 400 mg TID×5d #45 (3) 2RF; Famciclovir 500 mg, 1,000 mg BID×1d #24 (6) 2RF                                                                                                                                                                                               | Hard stop; allergy flag                      | Same 15                                                                | First outbreak excluded. No per-year cap                                 |
| Genital Herpes Suppressive Therapy (pp. 130–136)               | not stated | Ongoing suppression; confirmed diagnosis required | State; age; pregnancy; not diagnosed/not sure; immunocompromise; kidney disease                                                                                                                                                                 | none           | none highlighted. Plain: current antivirals, allergies. Amber: active outbreak → redirect to Outbreak service                                                                                | Valacyclovir 500 mg daily #90 3RF (<10/yr); Valacyclovir 1000 mg daily #180 3RF (>10/yr); Acyclovir 400 mg BID #180 3RF                                                                                                                                                                                                              | Hard stop; allergy flag                      | Same 15                                                                | Strength by <10 vs >10 outbreaks/yr (exactly 10 not covered). No minimum |
| Halitosis (pp. 137–141)                                        | not stated | not stated                                        | State; age; pregnancy; breath not persistent; dental signs (bleeding gums, loose teeth, sores, mouth pain); fever/severe throat pain/difficulty swallowing; declines treatment                                                                  | none           | none highlighted. Plain: allergies. Amber: no dentist visit in more than a year                                                                                                              | Chlorhexidine 0.12% rinse 15 ml × 30 s BID, 4 wks, 480 ml, 1 RF. No patient choice (proceed or decline)                                                                                                                                                                                                                              | Hard stop; allergy flag                      | Same 15                                                                | 4-week course                                                            |
| Heartburn (pp. 142–152)                                        | not stated | not stated                                        | State; age; pregnancy; no typical symptoms; more than 8 weeks; alarm symptoms (dysphagia, odynophagia, weight loss, hematemesis, melena, persistent vomiting); kidney disease yes/not sure                                                      | none           | none highlighted. Plain: frequency (all options), ulcer/GI bleed, NSAIDs, SSRI yes/not sure, allergies                                                                                       | Famotidine (no strength) 1–2 tabs 1–2×/d PRN #60; cimetidine 200 mg #60; omeprazole 20; esomeprazole 20/40; lansoprazole 30; pantoprazole 40, all QD before first meal, #60, 0 RF. Max 1 H2 + 1 PPI                                                                                                                                  | Hard stop; allergy flag                      | Same 15                                                                | Symptoms >8 wks = stop                                                   |
| Hemorrhoids (pp. 153–161)                                      | not stated | Previously diagnosed patients                     | State; age; pregnancy; not diagnosed/not sure; no symptoms; more than 4 weeks; worsening; heavy bleeding/blood in stool/melena/severe pain/weight loss; liver disease yes/not sure                                                              | none           | none highlighted. Plain: allergies only                                                                                                                                                      | HC suppository 25 mg BID×2 wks #28 0RF; HC 1%/pramoxine 1% cream 3–4× ×2 wks 28 g 0RF; lidocaine 5% oint 1–2 g TID PRN 30 g (RF not stated). Single select                                                                                                                                                                           | Hard stop; allergy flag                      | Same 15                                                                | Symptoms >4 wks = stop                                                   |


---

## CIF Library digest, Part C (CIF pp. 162-250)

Source: Ecura "Condition Intake Forms Library" (cover p1 reads "Phase 1"; index p2 lists 52 complete CIFs). The extracted text interleaves table columns, so column assignments below are reconstructions. Where a cell's column is ambiguous, the entry says so.

Color basis follows the legend (p3). A **Hard stop** is red font: the questionnaire terminates, the patient sees a referral page, and no payment is taken. A **Red flag** is red highlight: auto-reject, the case is marked "Ineligible", and a note goes to "Internal Physician Notes". A **Yellow flag** is yellow-orange highlight: cautionary, shown with a clinician note. **Plain-text "stop" / "flag"** entries carry no color. They are reported as plain "stop" or as "physician-review flag (no color)".

**Note:** None of the 11 conditions in this range uses a red-highlight (RED FLAG) entry. Every rejection is a "stop" (hard stop), either red font or plain text.

### Common blocks (repeated verbatim in every condition in this range)

- **State gate (red font, hard stop)**, in Clinical Logic: "AK, AZ, AR, DE, IN, KS,, KY, MN, MS, NM, NY, RI, TN, VT, WV → hard stop". Patient-facing warning: "Service not available in your state". The red text also contains "Ecura Health is not currently available in Alaska. Please contact your primary care provider or visit an urgent care clinic." Clinical note: "Wrong state". Options: "List of 50 states and DC", single select.
- **Age gate (red font, hard stop)**: "Are you 18 years of age or older?" a. Yes / b. No. "b → hard stop". Warning: "Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment." Clinical note: "Age under 18".
- **Allergies**: free text, "If allergies present → flag for physician review" (no color). The yellow-highlighted, patient-facing helper text reads "(For returning patients: Please review and update your previously provided allergy information as needed.)". The yellow highlight here is editorial, not a yellow flag.
- **Current medications**: free text. No flag logic is stated (except Nail Fungus, which says "None"). The yellow-highlighted helper reads "(For returning patients: Please review and update your previously provided medication information as needed.)".
- **"Please confirm before submitting"**: multi select, "Required" (some CIFs say "Required to select all to continue/move further/proceed"). Options:
  - a) "I confirm my answers are accurate"
  - b) "I understand this is not for emergency care"
  - c) "I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older."
  - d) "I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings."
  - d) "I understand my clinician may adjust my treatment"

  The letter **d is used twice** in every CIF in this range.

- **End-of-visit closing**: "You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care." and "Thank you for choosing Ecura Health." Most CIFs also carry the placeholder "INSERT SELECTED MEDICATION FROM "MEDICATION INFORMATION" HERE" (its color varies; see each condition).
- **Treatment-selection routing (systemic anomaly)**: almost every CIF says "If a [I want the clinician to choose] → Go to follow up question" and "If b [I want to choose from available options] → Go to 'Please confirm before submitting'" (or "→ Photo upload").
  - This routing appears **inverted**. The patient who wants to choose is sent past the "Select your preferred treatment" question.
  - That select question is marked "Follow up only" and itself contains an "I prefer my clinician to choose" option.
- **Category**: not stated for any condition in this range.
- **Phase / visit type**: not stated per condition. Only the document cover (p1) says "Phase 1".
- **Recurrence / frequency limits**: none stated in any condition in this range, apart from the supply notes recorded under each condition.

---

#### Influenza Exposure (Prophylaxis) (CIF pp. 162-170)

- **Category:** not stated.
- **Phase / visit type:** not stated. The intro says the form "is for prevention only and does not treat patients who are currently experiencing flu symptoms."
- **Eligibility gates:**
  - Standard state and age gates (see Common).
  - **There is no sex-at-birth question.** The pregnancy question is asked of everyone.
- **Hard stops (red font):**
  - **Pregnancy.** "Are you pregnant, breastfeeding, or trying to become pregnant?" If a (Yes) → stop. Warning: "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
  - **No close contact.** "Have you been in close contact with someone diagnosed with influenza?" (a Yes / b No / c Not sure). If b → stop. Warning: "This visit is intended for individuals with known or suspected exposure to influenza. Based on your response, treatment through this platform is not appropriate at this time. Please seek care with a healthcare provider if you have concerns."
  - **Exposure too long ago.** "When was your exposure?" (a Within the past 48 hours / b 2 to 5 days ago / c More than 5 days ago). If c → stop. Warning: "Preventive treatment is most effective when started soon after exposure. Since your exposure occurred more than 5 days ago, this treatment may not be effective. This platform is not appropriate at this time. Please seek care with a healthcare provider if needed."
  - **Current symptoms.** "Are you currently experiencing flu-like symptoms?" If a → stop. Warning: "If you are currently experiencing flu-like symptoms, you may need evaluation and treatment for an active infection rather than prevention. This platform is not appropriate for your care at this time. Please seek care with a healthcare provider."
  - **Kidney or liver disease.** In the conditions multiselect, "If d → stop" (d = Kidney or liver disease). Red warning: "Dose adjustment and monitoring required. Please follow up with an in-person provider."
  - **Antiviral allergy.** "Are you allergic to antiviral medications?" (a Yes / b No / c Not sure). If a → stop. Warning: "Medication may not be safe. Please follow up with an in-person provider."
- **Stop in plain text (not red):**
  - **Weight under 40 kg.** "What is your weight?" (a Less than 40 kg (88 lbs) / b 40 to 79 kg (88 to 174 lbs) / c 80 kg (176 lbs) or more / d Not sure). If a → stop. Warning: "Based on your weight, treatment on this platform is not recommended. Please follow up with an in-person provider."
- **Red flags:** none.
- **Physician-review flags (no color):**
  - **Exposure type.** "What type of exposure did you have?" (a Household contact / b Close contact (same room for extended time) / c Brief contact / d Not sure). "If c or d → flag for physician review." Clinical note: "Higher risk exposure includes household or prolonged close contact, which increases likelihood of transmission and supports consideration for prophylaxis. Brief or uncertain exposure may represent lower risk and may not warrant treatment."
  - **Underlying conditions.** "Do you have any of the following conditions? Select all that apply." Options:
    - a) Asthma or chronic lung disease
    - b) Heart disease
    - c) Diabetes
    - d) Kidney or liver disease
    - e) Weakened immune system (HIV, cancer, transplant, or immunosuppressive medications)
    - f) "NeuroClinical Logic condition (such as seizure disorder or neuromuscular disease)"
    - g) Age 65 or older
    - h) None of the above

    Logic reads "If a, b, c, e, f, … or h → Flag for physician review" and "If h → Continue" (green font). Clinical note: "High risk condition present. Increased risk for influenza complications. Consider early antiviral therapy and assess need for closer monitoring or in person evaluation."

  - **Weight.** "If b,c,d → flag for review."
  - **Allergies.** Free text → flag.
- **Weight-based backend logic (described twice: weight row on pp165-166 and treatment row on p167):**
  - "If weight = 40 to 79 kg → Xofluza 40 mg (single dose) option is seen and not 80mg."
  - "If weight = 80 kg or more → Xofluza 80 mg (single dose) is seen and not 40mg option."
  - "If weight unknown. Do not show Xofluza as option."
  - Clinical notes: "If no weight provided, Patient is unable to select Xofluza. Can take Tamiflu."
- **Medications:** single select.
  - a. "Oseltamivir (Tamiflu). Take1 tablet by mouth once a day for days. Dispense 7 tablets." No strength, no day count and no refills are stated.
  - b. "Xofluza 40mg. Take one tablet by mouth once. Dispense 1 tablet. 0 refills."
  - c. "Xofluza 80mg. Take one tablet by mouth once. Dispense 1 tablet. 0 refills."
  - d. "I prefer my clinician to choose".
  - Routing: "How would you like your treatment selected?" (green font with yellow highlight). "If a → Go to follow up question"; "If b → Go to 'Please confirm before submitting'". This is inverted (see Common).
- **Medication info (p169):**
  - Oseltamivir: "First line (preferred)", "Best for: Recent exposure within 48 hours, especially high risk individuals".
  - Baloxavir marboxil (Xofluza) 40 mg: "First line alternative", 40 to 79 kg.
  - Xofluza 80 mg: "First line alternative", 80 kg (176 lbs) or more.
- **Pregnancy/breastfeeding:** hard stop (red).
- **Allergy:** antiviral allergy Yes → hard stop. Free-text allergies → flag. Returning-patient wording as in Common.
- **Current medications:** free text, no logic stated.
- **Recurrence limits:** not stated.
- **Photos:** none.
- **End-of-visit summary:**
  - Standard "within 2 hours" promise.
  - What to Expect includes "Best results when started within 48 hours of exposure".
  - Placeholder "INSERT SELECTED MEDICATION…" is in **amber font**.
- **Anomalies:**
  - p165: option f reads "NeuroClinical Logic condition". This looks like a find/replace corruption of "Neurological".
  - p165: the flag rule includes h ("None of the above") and apparently omits g ("Age 65 or older"). This contradicts "If h → Continue".
  - p165: "If d → stop" makes Kidney/liver disease a hard stop, but d is also listed among the flag triggers.
  - p165: the weight "If a → stop" is plain text, not red, so its hard-stop status is unclear.
  - pp165-166: response options are garbled ("d. Please follow up" interleaved).
  - p166: there is a 79-80 kg gap; "40 to 79 kg (88 to 174 lbs)" is followed by "80 kg (176 lbs)". Behavior for 79.1-79.9 kg / 175 lbs is undefined.
  - p166: every weight band (b, c, d) is flagged, so every case is flagged.
  - p167: the Oseltamivir sig is missing its strength (75 mg is not stated) and its duration ("once a day for days"). No refills are stated. "Take1" typo.
  - p163: "Not sure" (c) is unhandled for close contact.
  - p165: "Not sure" (c) is unhandled for antiviral allergy.
  - p164: exposure 2-5 days ago proceeds with no flag, while the medication info says "Best for: Recent exposure within 48 hours".
  - p162: state list has the "KS,," typo. The warning names only "Alaska" while 15 states are listed. This affects every CIF.
  - p170: placeholder present.

#### Intertrigo (CIF pp. 171-177)

- **Category:** not stated.
- **Phase / visit type:** not stated.
- **Eligibility gates:**
  - Standard state and age gates.
  - Sex at birth: a Male / b Female. "If b (female) → go to follow up question" (green font with yellow highlight), i.e. the pregnancy question.
- **Hard stops:**
  - **Pregnancy (red font logic, plain-text warning).** Pregnant / breastfeeding / trying: If a → stop. Warning: "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
- **Stops in plain text (not red):**
  - **Rash location.** "Where is the rash located?" (multi: a Under breasts, b Groin, c Between thighs, d Abdomen folds, e Other skin folds, f None of the above). If f → stop. "Symptoms may not be consistent with this condition".
  - **Symptoms.** "What symptoms are you experiencing?" (multi: a Redness, b Itching, c Burning, d Moist or weeping skin, e Odor, f None of the above). If f → stop. "Symptoms may not be consistent with this condition and requires an in-person evaluation."
  - **Severe features.** "Are you experiencing any of the following?" (multi: a Severe pain, b Open sores, c Spreading rapidly, d Fever, e None). "If a, b, c, or d → stop". "These symptoms require in-person evaluation".
- **Red flags:** none.
- **Physician-review flags (no color):**
  - **Duration.** "How long have you had these symptoms?" (a <1 week, b 1-4 weeks, c >4 weeks). If c → flag. Text: "Persistent symptoms require an in-person evaluation". It is unclear whether this is a patient warning or a clinical note.
  - **Worsening.** "Are your symptoms worsening or severe?" If a → flag. No note.
  - **Diabetes.** "Do you have diabetes or high blood sugar?" (Yes / No / Not sure). The logic is just "Flag", with no trigger answer given. Note: "May increase risk of fungal infection".
  - **Allergies.** Free text → flag.
  - **No logic:** "Have you tried any treatments for this rash?" and "Do you have a weakened immune system?" (Yes / No / Not sure).
- **Medications:** single select, "Follow up only".
  - a. Ketoconazole cream and hydrocortisone cream:
    - "-Ketoconazole 2% cream. Apply a thin layer to cover the affected area and immediate surrounding skin once daily for 1-2 weeks. 30gram. 0 refills"
    - "-Hydrocortisone 2.5%cream. Apply a thin film to the affected area once daily. Max 2 weeks. Dispense 30gram. 0 refills."
    - Clinical note: "Option a. is two separate creams, which are ordered together."
  - b. "Clotrimazole 1%/betamethasone dipropionate 0.05% cream (Lotrisone): Apply thin film once a day for 1-2 weeks (No more than one week for armpit or groin area) 45 grams. 0 refills."
  - c. "I prefer my clinician to choose".
  - Routing: "If a → Go to follow up question; If b → Go to Photo upload" (inverted).
- **Medication info (p176):** Ketoconazole/Hydrocortisone is "First line (preferred)". Clotrimazole/Betamethasone is "Alternative therapy".
- **Pregnancy/breastfeeding:** hard stop.
- **Allergy / current medications:** as in Common.
- **Recurrence limits:** not stated.
- **Photos:** 1 required upload, "Please upload photo of the affected area" (File upload, Required).
- **End-of-visit summary:** standard 2-hour promise. Placeholder in **yellow highlight**.
- **Anomalies:**
  - p172: the pregnancy warning is in black text while the logic is red.
  - p172: the location and symptom "stop" entries are plain text.
  - p172: "requires" grammar error.
  - p172: a duration of more than 4 weeks is only a "flag", yet the text says it "require[s] an in-person evaluation".
  - p173: the diabetes "Flag" names no trigger answer.
  - p173: options "d. Fever e. None" are merged.
  - pp174-175: Lotrisone is limited to "No more than one week for armpit or groin area", while the CIF's own locations include Groin and Between thighs. The duration range "1-2 weeks" conflicts with that limit.
  - pp174-175 vs p182: the same product carries different limits and quantities in Jock Itch (45 g here; 15 g and "No more than 2 weeks" in Jock Itch).
  - p177: the placeholder is yellow-highlighted, but amber in Influenza.

#### Jock Itch (CIF pp. 178-184)

(Titled "Jock itch" / "Introduction – Jock Itch (Tinea Cruris)".)

- **Category:** not stated.
- **Phase / visit type:** not stated.
- **Eligibility gates:**
  - Standard state and age gates.
  - Sex at birth: "If b (female) → go to follow up question" (**amber font**).
- **Hard stops:**
  - **Pregnancy, first instance (p179).** Red-font logic, black warning. If a → stop. "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
- **Stops in plain text:**
  - **Pregnancy, second instance (p180).** "Are you pregnant, breastfeeding, or trying to become pregnant?" If a → stop. "Pregnancy is not treated on this platform".
  - **Symptoms.** "What symptoms are you experiencing in the groin area?" (multi: a Itching, b Redness, c Rash with defined border, d Burning or irritation, e None of the above). If e → stop. "Symptoms may not be consistent with jock itch. Please follow up with an in-person provider."
  - **Pain or drainage.** "Do you have pain, drainage, open sores, or swelling in the area?" If a → stop. "These symptoms may indicate a more serious condition. Please follow up with an in-person provider."
- **Red flags:** none.
- **Physician-review flags (no color):**
  - **Duration.** "How long have you had these symptoms?" "Flag if c" (more than 4 weeks). No note.
  - **Allergies.** Free text → flag.
  - **No logic:**
    - "Where is the rash located?" ("Mutli-select": a Groin or inner thighs, b Buttocks, c Scrotum/genital area)
    - "Has the rash been spreading or worsening?"
    - "Do you have any of the following?" (a Diabetes, b Weakened immune system, c Recurrent skin infections, d None)
    - "Have you tried any treatments?" (If a → free-text follow-up "What treatments have you used?")
- **Medications:** single select, "Follow up only".
  - a. "Clotrimazole 1% cream . Apply 1-2 grams to the affected area of groin twice daily for 2 to 4 weeks. Continue for 1 week after symptoms improve. Dispense 45 grams. 1 refill."
  - b. "Terbinafine cream. Apply 1-2 grams to the affected area on the groin once daily for 2-4 weeks. Dispense 30 gram. 1 refill."
  - c. "Ketoconazole cream. Apply 1-2 grams to the affected area of groin once daily for 2-4 weeks. Dispense 30 grams. 1 refill."
  - d. "Clotrimazole / Betamethasone. Apply 1 gram to affected area of groin twice daily for up to 1 to 2 weeks. No more than 2 weeks. 15 gram. 0 refills."
  - e. "I prefer my clinician to choose".
- **Medication info (p183):** Clotrimazole, Terbinafine and Ketoconazole are each "First line". Clotrimazole/Betamethasone is "Alternative (short term only)".
- **Pregnancy/breastfeeding:** hard stop, asked twice.
- **Allergy / current medications:** as in Common.
- **Recurrence limits:** not stated.
- **Photos:** **none** (no upload question).
- **End-of-visit summary:** standard 2-hour promise. Placeholder in yellow highlight.
- **Anomalies:**
  - p181: **there is no "How would you like your treatment selected?" question**, yet the select question is marked "Follow up only", so there is no parent question.
  - pp179-180: the pregnancy question is duplicated with different warning text (red font on p179, plain on p180).
  - p181: Terbinafine and Ketoconazole strengths are missing.
  - p182: the Clotrimazole/Betamethasone strength is missing. Its "up to 1 to 2 weeks. No more than 2 weeks" (groin) conflicts with Intertrigo's "No more than one week for armpit or groin area" (p175).
  - p179: "Mutli-select" typo.
  - Buttocks and Scrotum/genital locations have no logic, and there is no "None" option.
  - p179: the sex-at-birth logic is amber, but green in Intertrigo, Melasma and Menstrual Cramps.
  - Unlike Intertrigo, there is no photo requirement for a rash condition.

#### Keratosis Pilaris (CIF pp. 185-194)

- **Category:** not stated.
- **Phase / visit type:** not stated.
- **Eligibility gates:**
  - Standard state and age gates.
  - Sex at birth: "If b (female) → go to follow up question" (amber font).
- **Hard stops:**
  - **Pregnancy.** Red-font logic, black warning. If a → stop. "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
- **Stops in plain text:**
  - **Painful bumps.** "Are the bumps painful, draining, or forming sores?" If a → stop. "These symptoms are not typical and require further evaluation".
- **Red flags:** none.
- **Physician-review flags (no color):**
  - **Allergies.** Free text → flag.
  - **No logic:**
    - Symptoms (multi: a Small rough bumps, b Dry skin, c Mild redness, d Mild itching; no "none" option)
    - Location ("Single select": a Upper arms, b Thighs, c Cheeks, d Buttocks, e Torso)
    - Duration (a <1 month, b 1-6 months, c >6 months)
    - Skin conditions (multi: a Severe eczema, b Psoriasis, c Frequent skin infections, d None)
  - **Yellow highlight (editorial, not a flag):** the whole "Have you tried any treatments? … If a → Go to follow up question" row, plus the free-text "What treatments have you used?" row (pp186-187), is yellow-highlighted with no clinician note. It reads as an editorial marker, not a yellow flag.
- **Medications:** single select.
  - **Keratolytic Agents:**
    - a. "Ammonium lactate lotion. Apply 1-2 grams to affected areas and rub in thoroughly, twice daily. Dispense 224grams. 1 refill."
    - b. "Urea cream 40%. Apply 1-2 grams once or twice daily to affected areas; rub in completely. Ongoing treatment. Improvement seen by day 14. Dispense 28.35 grams. 1 refills."
    - b. [duplicate letter] "Salicylic acid lotion 6%. Apply 1-2 grams once or twice daily to affected areas for 4 weeks. Dispense 414ml bottle. 1 refill."
  - **Retinoids:**
    - c) "Tretinoin. Apply a pea sized amount to the affected area once nightly. Start every other night for the first 1 to 2 weeks, then increase to nightly as tolerated. Use moisturizer after application. Use sunscreen daily." Sizes:
      - 0.01% gel: 15 g tube, 45 g tube
      - 0.05% gel: 45 g tube
      - 0.025% gel: 15 g tube, 45 g tube
      - 0.04% gel microsphere: 20 g tube, 45 g tube, 50 g pump
      - 0.08% gel microsphere: 50 g pump
      - 0.1% gel microsphere: 20 g tube, 45 g tube, 50 g pump
      - 0.025% cream: 15 g tube, 45 g tube
      - 0.05% cream: 15 g tube, 45 g tube
      - 0.1% cream: 15 g tube, 45 g tube
      - No refills are stated.
    - d. "Tazarotene 0.1% Apply a pea sized amount to the affected area once nightly. Start every other night and increase to nightly as tolerated. Apply to dry skin. Use moisturizer and sunscreen daily. This medication may be more irritating than other retinoids." Sizes: 0.1% gel 30 gram; 0.1% cream 30 gram; 0.1% cream 60 gram. No refills are stated.
  - e. "I prefer my clinician to choose".
  - Routing: "If a → Go to follow up question; If b → 'Please confirm before submitting'" (inverted).
- **Medication info (pp192-193):**
  - Ammonium lactate, Urea and Salicylic acid are each "First line (preferred)". Tretinoin and Tazarotene are "Alternative therapy".
  - Tretinoin carries "Cream vs Gel vs microsphere gel" and "Strength selection" guidance (0.025%, 0.05%, 0.1% only).
- **Pregnancy/breastfeeding:** hard stop.
- **Allergy / current medications:** as in Common.
- **Recurrence limits:** not stated.
- **Photos:** required upload, "Please upload photos of the affected area." (plural). The number is not stated.
- **End-of-visit summary:** standard 2-hour promise. Placeholder in yellow highlight.
- **Anomalies:**
  - p188: duplicate option letter "b." (Urea and Salicylic acid). Options switch between "a./b." and "c)" styles.
  - p188: "1 refills".
  - Ammonium lactate strength is missing.
  - pp188-190: no UI mechanism is defined for choosing the tretinoin strength/vehicle/size (9 strength-vehicle combos) or the tazarotene form/size.
  - pp188-190: tretinoin and tazarotene have no refills stated.
  - p193: the strength guidance covers only 0.025/0.05/0.1% and says "mild acne", which looks copied from the acne CIF. The 0.01%, 0.04% and 0.08% options listed on pp188-189 are not explained.
  - p186: Location is single select although bumps may be in several places.
  - The symptoms question has no "None" option.
  - pp186-187: the yellow highlight on the prior-treatment rows has no flag meaning.
  - p192: Ammonium lactate photosensitivity appears only in the medication info.

#### Lice (CIF pp. 195-202)

(Titled "Lice" / "Introduction – Lice (Head Lice)".)

- **Category:** not stated.
- **Phase / visit type:** not stated.
- **Eligibility gates:**
  - Standard state and age gates.
  - Sex at birth: "If b (female) → go to follow up question" (amber).
- **Hard stops:**
  - **Pregnancy.** Red logic, black warning. If a → stop. "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
- **Stops in plain text.** The warning for each is "Based on your response, an in-person evaluation is recommended."
  - "Have you seen live lice or nits (eggs) in the hair?" If b (No) → stop.
  - "What symptoms are you experiencing?" (multi: a Scalp itching, b Visible lice, c Visible eggs (nits), d None of the above). If d → stop.
  - "Where is the lice located?" (single: a Scalp or hair, b Eyelashes or eyebrows, c Other area). If b or c → stop.
  - "Do you have any open sores, infection, or swelling on the scalp?" If a → stop.
  - "Do you have a severe skin condition of the scalp?" (Yes / No, typed "Multi select"). If a → stop.
- **Red flags:** none.
- **Physician-review flags (no color):**
  - **Duration.** "How long have you had symptoms?" "Flag if c" (more than 4 weeks). No note.
  - **Allergies.** Free text → flag.
  - **No logic:** "Have you tried any treatments?" (If a → free-text follow-up).
- **Medications:** single select, "Follow up only". **No strength (except permethrin), quantity or refills are given for any option.**
  - a) "Permethrin 1% lotion. Wash hair with non-conditioning shampoo, towel dry. Apply to damp hair, saturating scalp and working to hair ends. Leave on for 10 minutes, then rinse. Do not shampoo hair for 24-48 hours after application. Retreatment: Day 9-10 if live lice seen"
  - b) "Pyrethrin + piperonyl butoxide shampoo. Sig: Apply to dry hair, saturating scalp and working to hair ends. Leave on for 10 minutes, then rinse. Do not shampoo for 24-48 hours. Retreatment: Day 9-10 if live lice seen"
  - c) "Ivermectin lotion: Sig: Apply to dry hair, saturating scalp and working to hair ends. Leave on for 10 minutes, then rinse. Retreatment: Single use typically sufficient"
  - d) "I prefer my clinician to choose".
  - Routing: inverted, as in Common.
- **Medication info (pp200-201):**
  - Permethrin 1% is "First line (preferred)", with "Repeat treatment in 7 to 10 days".
  - Pyrethrin + PBO is "First line alternative", with "Avoid use if you have an allergy to ragweed or chrysanthemums." and "Repeat treatment in 7 to 10 days".
  - Ivermectin 0.5% is "Alternative therapy".
- **Pregnancy/breastfeeding:** hard stop.
- **Allergy / current medications:** as in Common. There is no question about ragweed or chrysanthemum allergy.
- **Recurrence limits:** not stated.
- **Photos:** none.
- **End-of-visit summary:**
  - Standard 2-hour promise.
  - **There is no "Medication Information" section or placeholder.** It is the only CIF in this range without one.
  - "Close contacts may also need evaluation".
- **Anomalies:**
  - pp198-199: the medications have no quantities or refills. The ivermectin strength is missing in the sig (0.5% appears only in the med info).
  - pp198-201: the retreatment timing in the sig ("Day 9-10 if live lice seen") contradicts the med info ("Repeat treatment in 7 to 10 days", "A second application is important").
  - p197: a Yes/No question is typed "Multi select".
  - p196: "Where is the lice located?" grammar.
  - p202: the EoV medication placeholder is missing.
  - p200: the ragweed/chrysanthemum contraindication is not screened in the questionnaire.

#### Male Pattern Baldness (CIF pp. 203-209)

- **Category:** not stated.
- **Phase / visit type:** not stated.
- **Eligibility gates:**
  - Standard state and age gates.
  - **Sex at birth: male only.** "If b (female) → stop" (red font). Warning (black): "This treatment is intended for patients assigned male at birth. Please seek appropriate care to ensure safe and effective treatment."
  - There is no pregnancy question.
- **Hard stops:** the sex-at-birth stop above.
- **Stops in plain text.** The warning for each is "Based on your response, an in-person evaluation is recommended."
  - "What type of hair loss are you experiencing?" (a Gradual thinning at crown, b Receding hairline, c a and b, d Patchy hair loss, e Sudden hair loss). If d or e → stop.
  - "Do you have scalp redness, itching, pain, or flaking?" If a → stop.
  - "Do you have any of the following?" (multi: a Liver disease, b History of prostate cancer, c Hormonal disorders, d None). If a or c → stop.
- **Red flags:** none.
- **Physician-review flags (no color):**
  - **Fertility.** "Are you trying to conceive or planning to have children soon?" If a → Flag. Text (likely the patient-facing warning): "Please be aware that treatment for hair loss may affect sperm count and fertility".
  - **Allergies.** Free text → flag.
  - **No logic:** duration (a <6 months, b 6-12 months, c >1 year) and "Has your hair loss been gradually worsening over time?"
  - **Yellow highlight (editorial):** the "Have you used any treatments for hair loss in the past?" and "What treatments have you used?" rows (p205), with no clinician note.
- **Medications:** **Multi select.**
  - a. "Finasteride 1mg tablet. Take one tablet by mouth once a day. Dispense 90 tablets. 3 refills."
  - b. "Minoxidil 5% solution. Apply 1 ml to the affected area of the scalp twice a day. Dispense 60ml. 3 refills."
  - c. "I prefer my clinician to choose".
  - Routing: "If a → Go to follow up question; If b → Photo upload" (inverted).
- **Medication info (p208):**
  - Finasteride is "First line (preferred)". Its side effects include "increased male breast cancer and/or prostate cancer risk … depression, suicidal ideation and behavior".
  - Minoxidil is "First line".
- **Pregnancy/breastfeeding:** not applicable (male only). No question.
- **Allergy / current medications:** as in Common.
- **Recurrence limits:** not stated.
- **Photos:** required upload, "Please upload photos of your hairline and crown." Two views are implied; the count is not stated.
- **End-of-visit summary:** standard 2-hour promise. Placeholder in yellow highlight. "Results take 3 to 6 months to become noticeable".
- **Anomalies:**
  - p205: "History of prostate cancer" (b) has no logic, while finasteride lists prostate-cancer risk.
  - p206: the multi-select treatment list includes "I prefer my clinician to choose", which can be combined with a drug.
  - p206: supply mismatch. Finasteride is 90 tablets with 3 refills (about 1 year). Minoxidil 60 ml at 2 ml/day is about 30 days with 3 refills.
  - p204: the sex-at-birth stop is red-font logic with a black warning.
  - p205: the fertility flag text sits in the warning column with no clinician note.

#### Melasma (CIF pp. 210-217)

(p218 is blank.)

- **Category:** not stated.
- **Phase / visit type:** not stated.
- **Eligibility gates:**
  - Standard state and age gates.
  - Sex at birth: "If b (female) → go to follow up question" (green font).
- **Hard stops (red font):**
  - **Pregnancy, first instance (p211).** If a → stop. Black warning: "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
  - **Skin change type.** "What type of skin changes are you experiencing?" (a Dark patches on face, b Uneven skin tone, c Both, d Red or inflamed rash, e None of the above). If d or e → stop. Black warning: "Symptoms may not be consistent with melasma".
- **Stops in plain text:**
  - **Location.** "Where are the dark patches located?" (single: a Cheeks, b Forehead, c Upper lip, d Chin, e Other area). If e → stop. "This may not be typical for melasma".
  - **Skin conditions.** "Do you have any of the following?" (multi: a Skin irritation or open sores, b History of skin cancer in the area, c Severe skin condition, d None). If a, b, or c → stop. "Based on your response, an in-person evaluation is recommended."
  - **Pregnancy, second instance (p212).** If a → stop. "Based on your response, an in-person evaluation is recommended."
- **Red flags:** none.
- **Physician-review flags (no color):**
  - **Allergies.** Free text → flag.
  - **No logic:**
    - Duration
    - "Have you noticed worsening with sun exposure?"
    - Prior treatments (free-text follow-up)
    - "Are you currently using hormonal medications (such as birth control)?"
- **Medications:** single select, "Follow up only".
  - a. "Hydroquinone 4% . Apply thin layer to affected areas twice daily (morning and evening); use with SPF 30+ sunscreen; avoid sun exposure. Dispense 28.35 grams. (6 week supply) 1 refill."
  - b. "Tretinoin. Apply a pea sized amount to the entire face once nightly. Start every other night for the first 1 to 2 weeks, then increase to nightly as tolerated. Apply to clean, dry skin and avoid the eyes, lips, and corners of the nose. Use moisturizer after application. Use sunscreen daily." Sizes: 0.05% cream 20 g or 45 g tube; 0.1% cream 20 g or 45 g tube. No refills are stated.
  - c. "Azelaic Acid 20% cream Apply a thin layer to affected areas twice daily, morning and evening. Can be used on the entire face. Follow with moisturizer if needed." Sizes: 30 gram, 50 gram. No refills are stated.
  - **There is no "I prefer my clinician to choose" option.**
  - Routing: "If a → follow up; If b → Photo upload" (inverted).
- **Medication info (p216):**
  - Hydroquinone is "First line (preferred)", with "Important note: Use is typically limited to several months at a time".
  - Tretinoin is "First line adjunct", with 0.05% vs 0.1% guidance.
  - Azelaic acid is "First line alternative".
- **Pregnancy/breastfeeding:** hard stop, asked twice.
- **Allergy / current medications:** as in Common.
- **Recurrence limits:** not stated. Hydroquinone is "typically limited to several months" in the med info only.
- **Photos:** required upload, "Please upload photo of the affected area". One photo.
- **End-of-visit summary:** standard 2-hour promise. Placeholder in yellow highlight. Includes "Be aware that hormonal medications such as birth control can trigger or worsen melasma."
- **Anomalies:**
  - pp211-212: pregnancy is asked twice with different warnings.
  - pp213-215: the "clinician choose" option is missing from the selection list, though routing option a exists.
  - pp214-215: tretinoin and azelaic acid have no refills; no UI for choosing size is defined.
  - p212: the hormonal-medication question has no logic or flag, although the EoV warns about it.
  - p211: Location is single select.
  - p216: typo "Choose 0.1% for severe or melasma".
  - p211: some stops are red font and others plain.
  - p218: blank page.

#### Menstrual Cramps (Dysmenorrhea) (CIF pp. 219-227)

(Titled "Menstrual Cramp".)

- **Category:** not stated.
- **Phase / visit type:** not stated. The intro says "This form is intended for mild to moderate menstrual cramps."
- **Eligibility gates:**
  - Standard state and age gates.
  - **Sex at birth: female only.** "If a → stop" (red). Black warning: "a. This condition is only treated on Ecura for patients assigned female at birth." "If b → go to follow up question" (green).
- **Hard stops (red-font logic, black warnings):**
  - **Pregnancy.** If a → stop. "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
  - **Not cycle-related.** "Are your symptoms associated with your menstrual cycle?" If b → stop. "Symptoms not related to your menstrual cycle may require further evaluation."
  - **Severe pain.** "How severe is your pain?" (a Mild, b Moderate, c Severe). If c → stop. "Severe pain may require in person evaluation."
  - **Chronic pelvic pain.** "Which additional symptoms are you experiencing?" Multiselect:
    - a Nausea or vomiting
    - b Diarrhea
    - c Headache
    - d Fatigue
    - e Heavy menstrual bleeding
    - f Irregular periods
    - g Pain with bowel movements during period
    - h Pain with urination during period
    - i Pain with intercourse
    - j Chronic pelvic pain (lasting 6+ months)
    - k None of the above

    "If j → stop". **No warning text is given.**

  - **Red-flag symptoms.** "Do you have any of the following?" Options:
    - a Fever
    - b Heavy bleeding soaking pads every hour
    - c Pain between periods
    - d Pain with intercourse
    - "E.abnormal vaginal bleeding"
    - "F. Abnormal vaginal discharge"
    - g Pain worsening over time despite treatment
    - "e. None"

    "If a, b, c, d, e, f, g → stop". "These symptoms may indicate a more serious condition requiring in person evaluation."

  - **GI / kidney history.** "Do you have a history of stomach ulcers, gastrointestinal bleeding, or kidney disease?" If a → stop. "NSAIDs may not be safe if you have a history of ulcers, bleeding, or kidney disease."
  - **Bleeding risk.** "Are you currently taking blood thinners, aspirin or other medications that may increase bleeding risk?" If a → Stop. "If you are currently taking a blood thinner, this treatment may not be safe due to increased risk of bleeding. This condition cannot be treated on Ecura. Please seek in person evaluation."
- **Red flags:** none.
- **Yellow flag (yellow highlight):** "How long have you had these symptoms?" (a <3 months, b 3-12 months, c >12 months). Logic is "Flag for physician review" with **no trigger answer**. The clinical note is just ".".
- **Physician-review flags (no color):** allergies → flag.
- **Green "Continue":** "When do your symptoms occur?" (Before / During / Both).
- **Prior treatments:** "Have you tried any treatments in the past?" with follow-up "If yes, what treatments have you used and did they help?" Multi-select: a No, b Over-the-counter pain medication (ibuprofen, naproxen), c Prescription pain medication, d Birth control pills, e Other hormonal contraception, f Heat therapy, g Exercise. No logic.
- **Medications:** single select.
  - a. "Ibuprofen 600mg tablet.. Take 1 tablet by mouth every 8 hours as needed for pain for five days. Dispense 30 tablets (Enough for 2 episodes). 0 refills."
  - b. "Naproxen 500mg tablet. Take 1 tablet by mouth every 12 hours as needed for pain for five days. Dispense 20 tablets (Enough for 2 episodes). 0 refills."
  - c) "I prefer my clinician to choose".
  - Routing: "a. Let the clinician choose the best option → Go to follow up question"; "b. I will select my preferred treatment → 'Please confirm before submitting'" (green; inverted).
- **Medication info (p226):** "Ibuprofen 600 mg" and "Naproxen sodium 500 mg". Both say "Important: Avoid if you have kidney disease, stomach ulcers, or are taking blood thinners."
- **Pregnancy/breastfeeding:** hard stop.
- **Allergy:**
  - Allergy and current-medication fields are typed "**Autogenerate selection**", not free text. The allergy field keeps "If allergies present → flag for physician review". Returning-patient wording is as in Common.
  - There is no NSAID/aspirin-allergy or asthma question.
- **Current medications:** bleeding-risk medications → hard stop.
- **Recurrence limits:** not stated beyond "Enough for 2 episodes".
- **Photos:** none.
- **End-of-visit summary:**
  - What to Expect includes "Your case will be reviewed within 2 hours", plus the standard 2-hour closing.
  - Placeholder in **amber font with yellow highlight**.
  - Unlike the other CIFs, there is no "Based on your responses…" sentence.
- **Anomalies:**
  - p226: the medication info is **copied from a PMS CIF** ("physical symptoms of PMS", "luteal phase", "PMS-related pain").
  - p222: the red-flag option lettering is broken. "E." and "F." are capitalized and "e. None" duplicates e, so "If a…g → stop" is ambiguous about whether "None" stops.
  - pp221-222: "Pain with intercourse" is a hard stop in one question (d, p222) but only a non-stopping option (i, p221) in the previous one.
  - p221: the "If j → stop" hard stop has no warning text.
  - pp221-222: the duration yellow flag names no trigger answer and has an empty note.
  - p223: the Yes/No-style "a. No" option sits inside a multi-select.
  - pp223-224: "Autogenerate selection" type differs from the other CIFs.
  - p224 vs p226: "Naproxen 500mg tablet" vs "Naproxen sodium 500 mg".
  - p224: "tablet.." typo.

#### Motion Sickness (CIF pp. 228-235)

- **Category:** not stated.
- **Phase / visit type:** not stated.
- **Eligibility gates:**
  - Standard state and age gates.
  - Sex at birth: "If b (female) → go to follow up question" (amber).
- **Hard stops:**
  - **Pregnancy, first instance (p229).** Red logic, black warning. If a → stop. "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
- **Stops in plain text:**
  - **Symptoms.** "What symptoms do you experience during travel?" (multi: a Nausea, b Vomiting, c Dizziness, d Sweating, e None of the above). If e → stop. "Symptoms may not be consistent with motion sickness".
  - **Contraindicated conditions.** "Do you have any of the following?" (multi: a Glaucoma, b Urinary retention or prostate issues, c Gastrointestinal obstruction, d none). If a, b, c → stop. "Based on your response, an in-person evaluation is recommended."
  - **Pregnancy, second instance (p231).** If a → stop. "This condition is not treated on Ecura if you are pregnant or breastfeeding".
- **Red flags:** none.
- **Physician-review flags (no color):**
  - **Symptom onset.** "When do symptoms usually start?" (a Before travel, b During travel, c After travel). If a → flag. Text: "Based on your response, an in-person evaluation is recommended."
  - **Sedating medications.** "Are you currently taking medications that cause drowsiness?" If a → "Flag for provider review". No note.
  - **Need to stay alert.** "Do you need to remain alert during travel (for example driving)?" If a → "Flag for provider review". Note: "Sedating medications may not be appropriate".
  - **Allergies.** Free text → flag.
  - **No logic:** travel type (multi: Car, Boat, Plane) and frequency (Occasionally, Frequently, Almost every time I travel).
  - **Yellow highlight (editorial):** the prior-treatment rows (p230).
- **Medications:** single select, "Follow up only".
  - a. "Scopolamine 1.5mg patch. Apply 1 patch to a hairless area behind one ear at least 4 hours before travel (ideally the evening before) Replace every 72 hours if needed." Pack options: "4 patches (12 day supply). 0 refills" or "8 patches (24 day supply). 0 refills."
  - b. "Meclizine 25mg tablet. Take 1-2 tablets by mouth 1 hour before travel. May repeat once daily as needed for motion sickness. 30 tablets (15-30 day supply). 0 refills."
  - c. "I prefer my clinician to choose".
  - Routing: inverted, as in Common.
- **Medication info (pp233-234):** Scopolamine is "First line (preferred for longer travel)". Meclizine is "First line".
- **Pregnancy/breastfeeding:** hard stop, asked twice with different wording.
- **Allergy / current medications:** as in Common.
- **Recurrence limits:** not stated.
- **Photos:** none.
- **End-of-visit summary:** standard 2-hour promise. Placeholder in yellow highlight.
- **Anomalies:**
  - p230: "Before travel" onset is flagged with a patient-facing "in-person evaluation is recommended" message, yet it is only a flag, not a stop. The "After travel" option has no logic.
  - pp229/231: pregnancy is asked twice. The second wording omits "trying to become pregnant".
  - p232: no UI is defined for choosing the scopolamine pack size (4 vs 8).
  - p230: the drowsy-medication flag has no clinician note.

#### Nail Fungus (Onychomycosis) (CIF pp. 236-241)

- **Category:** not stated.
- **Phase / visit type:** not stated.
- **Eligibility gates:**
  - Standard state and age gates.
  - Sex at birth: "If b (female) → go to follow up question" (amber).
- **Hard stops:**
  - **Pregnancy.** Red logic, black warning. If a → stop. "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
- **"Hard Stop" in plain text (not red):**
  - **No nail symptoms.** "Do you have discolored, thickened, or brittle nails?" If b → Hard Stop. "Your symptoms may not be consistent with nail fungus. Please seek an in-person evaluation."
  - **Severe features.** "Do you have any of the following?" (multi: a Severe pain in the nail, b Pus or significant drainage, c Rapidly worsening symptoms, d None of the above). If a, b, or c → Hard Stop. "These symptoms require in-person evaluation to rule out other conditions."
- **Red flags:** none.
- **"Soft flag" (plain text; the term is not in the legend):**
  - **Number of nails.** "How many nails are affected?" (a 1-2 nails, b 3-5 nails, c More than 5 nails). If c → Soft flag. "Extensive nail involvement may respond better to oral antifungal treatment. Your clinician will review."
  - **Extent.** "Is more than half of the nail affected?" If a → Soft flag. "More extensive nail involvement may respond better to oral antifungal treatment."
  - **Diabetes or circulation.** "Do you have diabetes or poor circulation?" If a → Soft flag. "Nail fungus can be more difficult to treat in patients with diabetes or poor circulation."
- **Physician-review flags (no color):** allergies → flag.
- **Logic "None":**
  - Which nails (Toenails only / Fingernails only / Both)
  - Symptoms (multi: Yellow, white, or brown discoloration; Thickened nails; Brittle or crumbling nails; Nail separating from the nail bed; Debris under the nail; Mild odor). There is no "None" option.
  - Duration (Less than 3 months / 3-12 months / More than 1 year)
  - Tried treatments (Yes/No, no follow-up)
  - Current medications (logic "None")
- **Medications:** single select, "Follow up only". Note: "Your clinician will review your information before finalizing treatment."
  - a) "Ciclopirox 8% nail lacquer — apply to the affected nail(s) and surrounding skin once daily at bedtime. Remove weekly with alcohol. Treatment lasts 48 weeks. 6.6 ml. 3 refills."
  - b) "Efinaconazole 10% solution — apply to the entire nail surface once daily for 48 weeks. 4 ml. 3 refills."
  - c) "I prefer my clinician to choose".
  - Routing: "a) I want my clinician to choose / b) I want to choose from recommended options". "If a → Follow-up; If b → Confirm" (inverted).
- **Medication info (p240):**
  - Ciclopirox: "Why choose: First-line topical option".
  - Efinaconazole (Jublia): "Why preferred: Higher cure rates than ciclopirox".
- **Pregnancy/breastfeeding:** hard stop.
- **Allergy / current medications:** as in Common. The medications field explicitly has logic "None".
- **Recurrence limits:** not stated. The treatment course is 48 weeks.
- **Photos:** **none** (no upload question).
- **End-of-visit summary:**
  - Different wording: "Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking."
  - Placeholder in amber font.
  - "within 2 hours — no waiting rooms…" (em-dash variant).
  - "Topical nail treatments require 48 weeks (approximately 12 months)".
- **Anomalies:**
  - pp237-238: "Soft flag" is a term not defined in the legend.
  - pp237-238: "Hard Stop" appears in plain text rather than red.
  - p239 vs p240: which drug is first-line is ambiguous (the ciclopirox sig is option a, while the med info calls efinaconazole "preferred").
  - p239: ciclopirox is applied "once daily at bedtime … Remove weekly"; the med info adds "trim or file the nail".
  - p239: supply versus the 48-week course is not reconciled (4 ml × 4 fills of efinaconazole for 48 weeks). Confirm with the clinical team.
  - The symptoms multi-select has no "None" option.
  - Prior treatments get no follow-up.
  - **There is no photo requirement**, although extent of nail involvement drives the flags.
  - pp236-241: the formatting differs from the other CIFs (hyphenated headers, em-dashes, "a) … b)" option style).
  - p241: the EoV says "48 weeks (approximately 12 months)", but 48 weeks is about 11 months.

#### Nausea and Vomiting (CIF pp. 242-250)

(Titled "Nausea/Vomiting".)

- **Category:** not stated.
- **Phase / visit type:** not stated.
- **Eligibility gates:**
  - Standard state and age gates.
  - Sex at birth: "If b (female) → go to follow up question" (amber).
- **Hard stops:**
  - **Pregnancy.** Red logic, black warning. If a → stop. "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
- **Stops in plain text:**
  - **Symptoms.** "What symptoms are you experiencing?" (multi: a Nausea, b Vomiting, c Both, d None of the above). If d → stop. "Based on your response, an in-person evaluation is recommended."
  - **Duration.** "How long have you had symptoms?" (a Less than 24 hours, b 1 to 3 days, c More than 3 days). If c → stop. "Symptoms lasting longer may need in person evaluation".
  - **Suspected cause.** "What do you think is causing your nausea/vomiting? (Select all that apply)" (a Stomach bug / food poisoning, b Motion sickness / travel, c Migraine headache, d Medication side effect, e None of the above). If e → stop. "Based on your response, an in-person evaluation is recommended."
  - **Red-flag symptoms.** "Do you have any of the following symptoms?" Multi:
    - a Severe abdominal pain
    - b Blood in vomit or stool
    - c Fever > 101°F (38.3°C)
    - d Severe headache or stiff neck
    - e Signs of dehydration (dizziness, dark urine, no urination for 8+ hours)
    - f Confusion or altered mental status
    - g Recent abdominal surgery
    - h Recent head injury
    - "e. None"

    "If a, b, c, d, e,f,g ,h → stop". "Based on your response, an in-person evaluation is recommended."

  - **Cardiac / QT history.** "Do you have any of the following?" (multi: a Liver disease, b Irregular heartbeat (arrhythmia), c History of prolonged QT interval, d Family history of sudden cardiac death or Long QT syndrome, E. None). If b, c, d → stop. "Certain medications may not be safe".
  - **Interacting medications.** "Are you currently taking any of the following medications? (Select all that apply)", typed "Single select". Options: a Antidepressants (SSRIs, SNRIs) – e.g., sertraline, fluoxetine, venlafaxine, duloxetine; b Tramadol or fentanyl; c Apomorphine; d None of the above.
    - "If a or b → Patient facing warning. Can continue to next question". Warning: "a.Ondansetron may interact with certain medications (such as antidepressants) and increase the risk of serotonin syndrome, a rare but serious condition causing symptoms like agitation, sweating, rapid heart rate, and confusion".
    - "If c → stop". "c.Based on your response, an in-person evaluation is recommended."
- **Red flags:** none.
- **Physician-review flags (no color):**
  - **Vomiting frequency.** "How often are you vomiting?" (a Not vomiting, b 1 to 3 times per day, c More than 3 times per day). If c → flag. No note.
  - **Allergies.** Free text → flag.
  - The SSRI/SNRI or tramadol/fentanyl answers produce a warning only; no clinician flag is stated.
- **Medications:** single select.
  - a. "Ondansetron 4mg ODT. Place one tablet on the tongue and allow it to dissolve completely, then swallow every 12 hours as needed for nausea . Dispense 6 tablets. 0 refills"
  - b. "Ondansetron 4mg tablet. Take 1 tablet by mouth with water every 12 hours as needed for nausea. Dispense 6 tablets. 0 refills."
  - c. "I prefer my clinician to choose".
  - Routing: inverted, as in Common.
- **Medication info (p249):** both ODT and tablet are labeled "First line (preferred)".
- **Pregnancy/breastfeeding:** hard stop.
- **Allergy:** as in Common.
- **Current medications:** apomorphine → stop. SSRIs/SNRIs/tramadol/fentanyl → patient warning, then continue.
- **Recurrence limits:** not stated.
- **Photos:** none.
- **End-of-visit summary:**
  - "Your clinician will send your prescription to your preferred pharmacy…" appears **before** What to Expect.
  - The usual "Your clinician will review your responses and determine whether this can be treated…" sentence is **missing**, so the text implies a prescription is guaranteed.
  - Includes a serotonin-syndrome warning.
  - Placeholder in yellow highlight. Standard 2-hour promise.
- **Anomalies:**
  - p244: the "What do you think is causing…" row has **no Question Type**.
  - p244: answering "None of the above" (unknown cause) hard-stops the patient.
  - p244: "e" is used twice in the red-flag symptom list (dehydration and None), so "If … e … → stop" is ambiguous and could stop patients who answer None.
  - p245: Liver disease (a) has no logic.
  - p245: the medication-interaction question says "Select all that apply" but is typed "Single select".
  - p243: "c. Both" is redundant in a multi-select.
  - p249: both drugs are labeled "preferred".
  - p250: the EoV order and wording differ from the other CIFs.
  - p248: nearly blank page.

---

### Summary rows

| Condition                                  | Category   | Phase/visit                   | Hard stops                                                                                                                                                  | Red flags | Yellow flags                                                                                     | Medications                                                                                                                                                                                    | Pregnancy/allergy                                              | State restrictions                                         | Recurrence limits                            |
| ------------------------------------------ | ---------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------- |
| Influenza Exposure (Prophylaxis) pp162-170 | not stated | not stated (prophylaxis only) | State; age <18; pregnancy; no close contact; exposure >5 days; current flu symptoms; kidney/liver disease; antiviral allergy; weight <40 kg (plain)         | none      | Plain flags: brief/unsure exposure; high-risk conditions (rule garbled); weight b/c/d; allergies | Oseltamivir (no strength/days; disp 7); Xofluza 40 mg ×1 (40-79 kg); Xofluza 80 mg ×1 (≥80 kg); weight-based display; clinician choice                                                         | Pregnancy hard stop; antiviral allergy stop; allergies flag    | AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV | not stated                                   |
| Intertrigo pp171-177                       | not stated | not stated                    | State; age; pregnancy; none-of-above location/symptoms (plain); severe pain/open sores/spreading/fever (plain)                                              | none      | Plain flags: >4 wks; worsening/severe; diabetes (no trigger); allergies                          | Ketoconazole 2% + Hydrocortisone 2.5% (30 g each, 0 RF); Lotrisone 45 g 0 RF (≤1 wk groin); clinician choice; 1 photo                                                                          | Pregnancy hard stop; allergies flag                            | same 15                                                    | not stated                                   |
| Jock Itch pp178-184                        | not stated | not stated                    | State; age; pregnancy (×2); none-of-above symptoms; pain/drainage/sores (plain)                                                                             | none      | Plain flags: >4 wks; allergies                                                                   | Clotrimazole 1% 45 g 1 RF; Terbinafine 30 g 1 RF; Ketoconazole 30 g 1 RF; Clotrimazole/Betamethasone 15 g 0 RF ≤2 wks; clinician choice; no preference question; no photo                      | Pregnancy hard stop (duplicate); allergies flag                | same 15                                                    | not stated                                   |
| Keratosis Pilaris pp185-194                | not stated | not stated                    | State; age; pregnancy; painful/draining bumps (plain)                                                                                                       | none      | Plain flag: allergies (yellow HL on prior-treatment rows is editorial)                           | Ammonium lactate 224 g 1 RF; Urea 40% 28.35 g 1 RF; Salicylic 6% 414 ml 1 RF; Tretinoin (9 strength/vehicle combos, no RF); Tazarotene 0.1% 30/60 g (no RF); clinician choice; photos required | Pregnancy hard stop; allergies flag                            | same 15                                                    | not stated                                   |
| Lice pp195-202                             | not stated | not stated                    | State; age; pregnancy; no lice seen; none symptoms; eyelash/other site; open sores; severe scalp condition (plain)                                          | none      | Plain flags: >4 wks; allergies                                                                   | Permethrin 1%; Pyrethrin+PBO shampoo; Ivermectin lotion (no qty/RF for any); clinician choice; no photo                                                                                        | Pregnancy hard stop; allergies flag (no ragweed screen)        | same 15                                                    | not stated (retreat Day 9-10 vs 7-10 days)   |
| Male Pattern Baldness pp203-209            | not stated | not stated                    | State; age; female sex at birth (red); patchy/sudden loss; scalp symptoms; liver disease/hormonal disorder (plain)                                          | none      | Plain flags: trying to conceive; allergies                                                       | Multi-select: Finasteride 1 mg #90 3 RF; Minoxidil 5% 60 ml 3 RF; clinician choice; photos of hairline and crown                                                                               | No pregnancy Q (male only); allergies flag                     | same 15                                                    | not stated                                   |
| Melasma pp210-217                          | not stated | not stated                    | State; age; pregnancy (×2); red rash/none (red); other location; irritation/skin cancer/severe skin condition (plain)                                       | none      | Plain flag: allergies                                                                            | Hydroquinone 4% 28.35 g 1 RF; Tretinoin 0.05%/0.1% cream 20/45 g; Azelaic 20% 30/50 g; no clinician-choice option; 1 photo                                                                     | Pregnancy hard stop (duplicate); allergies flag                | same 15                                                    | not stated (HQ "several months" in med info) |
| Menstrual Cramps pp219-227                 | not stated | not stated (mild-moderate)    | State; age; male sex at birth; pregnancy; not cycle-related; severe pain; chronic pelvic pain; red-flag symptoms a-g; ulcer/GI bleed/kidney; blood thinners | none      | Yellow HL: duration (no trigger); plain: allergies                                               | Ibuprofen 600 mg q8h PRN ×5 d #30 0 RF; Naproxen 500 mg q12h PRN ×5 d #20 0 RF; clinician choice                                                                                               | Pregnancy hard stop; allergies "Autogenerate selection" + flag | same 15                                                    | "Enough for 2 episodes" only                 |
| Motion Sickness pp228-235                  | not stated | not stated                    | State; age; pregnancy (×2); none symptoms; glaucoma/urinary retention/GI obstruction (plain)                                                                | none      | Plain flags: onset before travel; drowsy meds; must stay alert; allergies                        | Scopolamine 1.5 mg patch 4 or 8 patches 0 RF; Meclizine 25 mg #30 0 RF; clinician choice                                                                                                       | Pregnancy hard stop (duplicate); allergies flag                | same 15                                                    | not stated                                   |
| Nail Fungus pp236-241                      | not stated | not stated                    | State; age; pregnancy; no nail changes; severe pain/pus/rapid worsening ("Hard Stop" plain)                                                                 | none      | "Soft flag": >5 nails; >half nail; diabetes/poor circulation; plain: allergies                   | Ciclopirox 8% 6.6 ml 3 RF 48 wks; Efinaconazole 10% 4 ml 3 RF 48 wks; clinician choice; no photo                                                                                               | Pregnancy hard stop; allergies flag                            | same 15                                                    | not stated (48-week course)                  |
| Nausea and Vomiting pp242-250              | not stated | not stated                    | State; age; pregnancy; none symptoms; >3 days; unknown cause; red-flag symptoms a-h; arrhythmia/QT/family history; apomorphine (plain)                      | none      | Plain flags: vomiting >3×/day; allergies; SSRI/SNRI/tramadol/fentanyl → patient warning only     | Ondansetron 4 mg ODT q12h PRN #6 0 RF; Ondansetron 4 mg tab q12h PRN #6 0 RF; clinician choice                                                                                                 | Pregnancy hard stop; allergies flag                            | same 15                                                    | not stated                                   |

State list (all 11): AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV. The doc's typo "KS,," appears in every CIF, and every warning text names only "Alaska".


---

## CIF Library digest, Part D (pp. 251-349): Periorificial Dermatitis through Yeast Infection

Source: `CIF-ann.txt` lines 1-97 (front matter, legend) and 10628-15006. Page numbers are the PDF page markers (`=== pN ===`).

### Context from front matter (pp. 1-3)

- p1 cover says "Phase 1" for the whole document. No condition in this range states its own phase, visit type or category.
- p2 index: "CONDITION INDEX — 52 Complete CIFs" and "All conditions have complete CIFs: Introduction | Questionnaire | Medication Information | End of Visit Summary". Index entries in this range: 32 Periorificial Dermatitis, 34 Poison Ivy, 35 Razor bumps, 36 Ringworm, 37 Rosacea, 38 Scabies, 39 Seasonal Allergies, 40 Shingles, 42 Smoking Cessation, 43 Sunburn/burn (mild), 44 Swimmer's ear, 45 Tinea Versicolor, 47 Thrush (Oral Candidiasis), 49 UTI, 50 Vaginal Dryness, 52 Yeast Infection.
- p3 legend: HARD STOP = red font in Clinical Logic, terminates the questionnaire, goes to a Referral Page, no payment. RED FLAG = black font with red highlight, case auto-marked "Ineligible", pre-written note goes into "Internal Physician Notes". YELLOW FLAG = black font with yellow-orange highlight, the patient may pay, and the dashboard shows the "Clinician Note". GREEN = standard.

### Patterns shared by every condition in this range (stated once here, cited per condition)

- **State gate** (red font, hard stop): Clinical Logic "AK, AZ, AR, DE, IN, KS,, KY, MN, MS, NM, NY, RI, TN, VT, WV → hard stop". Warning: "Service not available in your state Ecura Health is not currently available in Alaska. Please contact your primary care provider or visit an urgent care clinic." Clinical Notes: "Wrong state". Options: "List of 50 states and DC".
- **Age gate** (red font): "Are you 18 years of age or older?" b (No) → hard stop. Warning: "Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment." Notes: "Age under 18".
- **Sex at birth**: amber font "If b (female) → go to follow up question". There is no male branch except in UTI.
- **Pregnancy**: "Are you pregnant, breastfeeding, or trying to become pregnant?" Logic "If a → stop" is in red font. The warning is in plain black font: "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant."
- **Allergies**: "If applicable, please provide allergies to medications:" (Free text, or "Autogenerate selection" in Poison Ivy). Logic is "If allergies present → flag for physician review" in plain text: a **physician-review flag (no color)**. A yellow-highlighted line follows: "(For returning patients: Please review and update your previously provided allergy information as needed.)". This is an editorial or returning-patient UI note, not a yellow flag.
- **Current medications**: "If applicable, please provide name of medications you are taking:" (Free text). No logic. Yellow-highlighted "(For returning patients: Please review and update your previously provided medication information as needed.)"
- **Attestation** ("Please confirm before submitting", Multi-select, "Required — select all to proceed"): a) "I confirm my answers are accurate" b) "I understand this is not for emergency care" c) "I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older." d) "I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings." d) "I understand my clinician may adjust my treatment". The letter **d) is used twice in every condition**.
- **End of Visit Summary closing**: "Medication Information" followed by the placeholder "INSERT SELECTED MEDICATION FROM "MEDICATION INFORMATION" HERE" (amber font, but yellow highlight in Periorificial), then "Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed. You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care. Thank you for choosing Ecura Health."
- **Color usage in this range**: there are **no red-highlight (RED FLAG) and no yellow-highlight clinical flags** in pp. 251-349, and no green. Only state, age, pregnancy and the UTI male gate use red font. All other stops are written in plain text as "Hard Stop" or "stop". Cautions are written in plain text as "Soft flag" or "Soft redirect". Neither term is defined in the p3 legend.

---

#### Periorificial Dermatitis (CIF pp. 251-262)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state list and age ≥18 hard stop (p251). Sex at birth: female → follow-up (amber), no male restriction (p252).
- Hard stops:
  - State, age (red font, p251). Pregnant/breastfeeding/trying: "If a → stop" (red font). Warning: "This condition is not treated on Ecura if you are pregnant, breastfeeding, or trying to become pregnant." (p252)
  - Symptoms "None of the above" (f): "If f → stop", plain text. Text: "Symptoms may not be consistent with perioral dermatitis" (p252)
  - Rash location "f. Areas outside of face": "If f only → stop", plain text. Text: "This may not be typical for perioral dermatitis. Based on your response, an in-person evaluation is recommended." (pp. 252-253)
  - "Do you have any of the following?": a Severe pain or swelling, b Open sores or drainage, c Fever or systemic symptoms, d Rapidly spreading rash, e Involvement of mucous membranes (inside mouth, eyes). "If a, b, c,d,e → stop". Text: "You may need in person evaluation" (p253)
- Red flags: none.
- Yellow / physician-review flags: allergies present → flag for physician review (plain text, p255). No logic on prior topical steroids or inhaled/nasal corticosteroid use (p254) or on diagnoses such as rosacea or lupus (pp. 254-255).
- Medications (p256-257), "How would you like your treatment selected?": "If a → Go to follow up question; If b → photo upload" (p255). Options (Single select):
  - a) "Metronidazole 0.75% gel. Apply thin film to affected areas on face twice daily (morning and evening) after cleansing. Dispense:45 grams, duration: 4-8 weeks. 0 refills"
  - b) "Metronidazole 1% cream, Apply thin film to affected areas on face once daily after cleansing.Dispense: 30 grams, duration: 4-8 weeks. 0 refills."
  - c) "Erythromycin 2% gel. Apply sparingly as a thin film to the affected area of face once or twice daily after cleansing. Dispense: 30 grams, duration: 4-8 weeks. 0 refills"
  - b) "Azelaic acid 15% gel, Apply a thin film to affected areas of the face twice daily. 30 grams, Duration 4-6 weeks" (no refills stated)
  - c) "Azelaic acid 20% cream, Apply a thin film to affected areas of the face twice daily. Dispense:30 grams, Duration 4-6 weeks" (no refills stated)
  - d) "I prefer my clinician to choose"
  - Medication info roles (pp. 259-261): metronidazole gel and cream "First line (preferred)", erythromycin "Alternative therapy (Ideal for patients who cannot tolerate or allergic to metronidazole)", azelaic acid gel and cream "Alternative therapy".
- Pregnancy: hard stop. Allergy: physician-review flag. Current meds: free text with no logic, plus the returning-patient wording.
- Recurrence/frequency limits: not stated. "Have you had perioral dermatitis before?" has no logic (p252).
- Photos: 1, "Please upload a clear photo of the affected area." Required (p257).
- End of Visit (pp. 261-262): improvement in 3-4 weeks, and the skin may worsen for 1-2 weeks. The placeholder "INSERT SELECTED MEDICATION…" is **yellow highlight** here (p262, amber elsewhere). Review promise: "within 2 hours".
- Anomalies:
  - The title says "Periorificial", but the intro, questions and med info say "perioral dermatitis" (pp. 251-261).
  - The intro names only "metronidazole gel and azelaic acid gel/cream". Erythromycin and metronidazole cream are offered but not mentioned (p251).
  - Option letters repeat: a, b, c, b, c, d (pp. 256-257). The steroid-exposure question also repeats letters "d.Nasal…", "e None" after f (p254).
  - Azelaic acid options have no refills stated, and 15% gel lacks "Dispense:" (p257).
  - The treatment-selection routing looks inverted. a ("I want the clinician to choose") goes to the drug list, and b ("I want to choose") goes to photo upload (p255).
  - The non-state hard stops (symptoms, location, severity) are plain text, not red font (pp. 252-253).
  - The state warning names only "Alaska" for 15 states (p251).
  - The state list has a typo, "KS,," (p251).
  - Some rows are missing columns. The symptoms and location stops have no Clinical Notes, and the warning/notes split is ambiguous.
  - The pregnancy warning is in black font while its logic is in red.
  - The prior-diagnosis question (lupus/autoimmune) has no logic (pp. 254-255).

#### Poison Ivy Dermatitis (Mild) (CIF pp. 263-271)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (pp. 263-264). Sex: female → follow-up (amber), no male restriction.
- Hard stops (all plain-text "stop" except the shared red ones):
  - Pregnancy (red font logic, plain warning, as shared) (p264)
  - Duration c "More than 14 days" → stop. "Symptoms lasting more than 2 weeks may require further evaluation." (p264)
  - Location d Face / e Around eyes / f Genital → stop. "Rashes involving the face or genitals require in person evaluation due to higher risk of complications." (p264)
  - Extent c "Large or spreading rapidly" → stop. "Extensive or rapidly spreading rashes require oral treatment and in person care." (p265)
  - Symptoms e "large blisters" → stop. "Based on your response, an in-person evaluation is recommended." (p265)
  - Systemic: a Fever, b Difficulty breathing or swallowing, c Facial swelling, d Spreading redness with warmth or red streaks, e Pus or yellow/green discharge from the rash, f Severe pain at the rash site → "a,b,c,d,e,f → stop". **No warning text** (p265).
  - Conditions: b "Immune system disorder or taking immunosuppressive medications", c "Skin infections (bacterial, fungal, or viral)" → stop. "Based on your response, an in-person evaluation is recommended." a Diabetes has no logic (p266).
- Red flags: none. Yellow / physician-review flags: allergies → flag for physician review (plain text, p267).
- Medications (pp. 267-268). Selection: "If a → Go to follow up question / If b → Go to Photo upload". Clinical Logic: "May select one steroid. Optional: May add antihistamine." Notes: "Follow up only".
  - Topical Steroid a. "Triamcinolone 1% cream. Apply thin layer to affected area twice a day for two weeks. Do not apply on face, armpit or groin. Dispense 30 grams. 0 refills."
  - B. "clobetasol 0.05% cream. Apply a thin layer to affected areas twice daily for two weeks. Do not apply on face, armpit or groin. Dispense:15 grams. 0 refills."
  - Antihistamine c. "Hydroxyzine 25mg tablets. Take 1 tablet by mouth four times a day as needed for itching. Dispense 12 tablets. 0 refills."
  - d) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: flag, question type "Autogenerate selection" (p267). Current meds: "Autogenerate selection", no logic, returning-patient wording.
- Recurrence limits: not stated. The "diagnosed with poison ivy… before?" question has no logic (p264).
- Photos: "Please upload photos of the affected area." File upload, Required. Number not stated (p268).
- End of Visit Summary: **missing**. p270 ends with medication info, p271 is blank, and Razor Bumps starts on p272.
- Anomalies:
  - The **End of Visit Summary is missing** (pp. 270-271), which contradicts the p2 claim that all CIFs are complete.
  - The intro says "small areas of mild to moderate poison ivy", then "mild, localized rashes only" (p263).
  - The med info calls clobetasol "Reserved for severe localized cases" (p269), but this is a mild-only form.
  - Triamcinolone "1%" (p267) is listed as "medium strength". Compare Sunburn's triamcinolone 0.1% (p309).
  - The question type for "Select your preferred treatment" is missing. The rule allows a steroid plus hydroxyzine, but single vs multi select is not defined (pp. 267-268).
  - Option letter case is inconsistent ("B.clobetasol"), and option d) is mixed with a., c.
  - The systemic-symptom stop has no patient warning (p265).
  - Routing is inverted in the same way as Periorificial (p267).
  - Hydroxyzine 12 tablets at QID = 3 days.

#### Razor Bumps (Pseudofolliculitis Barbae) (CIF pp. 272-277)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p272). Sex: female → follow-up (amber), no male restriction.
- Hard stops:
  - Pregnancy (red font logic) (p273)
  - "Do you have small bumps, redness, or irritation in an area you shave?" b → Hard Stop (plain text). "Your symptoms may not be consistent with razor bumps. Please seek an in-person evaluation." (p273)
  - a Severe pain, b Spreading redness or warmth, c Fever, d Large pus-filled areas → Hard Stop (plain). "These symptoms may indicate a more serious skin infection requiring in-person evaluation." (p273)
- Red flags: none. Yellow / physician-review: allergies → flag for physician review (plain, p274).
- Medications (pp. 274-275). Selection: "If a → Follow-up / If b → Photo upload". Warning on the choice row: "Your clinician will review your information before finalizing treatment."
  - Retinoid a) "Tretinoin 0.025% cream — apply thin layer to affected area nightly. 30 g. 2 refills."
  - b) "Tretinoin 0.05% cream — apply thin layer to affected area nightly. 30 g. 2 refills."
  - Topical antibiotic c) "Clindamycin 1% gel — apply thin layer twice daily to affected area. 30 g. 1 refill."
  - Topical steroid d) "Hydrocortisone 2.5% cream — apply thin layer once or twice daily for up to 2 weeks. 30 g. 1 refill."
  - e) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: flag. Current meds: free text, "None" logic, returning-patient wording.
- Recurrence limits: not stated. "Have you tried any treatments?" → follow-up "What have you tried?" with no logic (pp. 273-274).
- Photos: 1, "Please upload a clear photo of the affected area", Required. "Clear photos help your clinician confirm the diagnosis." (p275)
- End of Visit (pp. 276-277): "No improvement after 8 weeks of consistent treatment" → seek care. 2-hour review promise. Amber placeholder.
- Anomalies:
  - The intro lists "glycolic acid", which is not offered (p272).
  - Med info says to apply tretinoin as "a pea-sized amount… Start every other night if sensitive" (p276), while the sig says "thin layer… nightly" (p274).
  - Both "Hard Stop" triggers are plain text, not red font.
  - Selection routing is inverted (p274).
  - The duplicate attestation d) appears again (pp. 275-276).

#### Ringworm (Tinea Corporis) (CIF pp. 278-282)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p278). Sex: female → follow-up (amber), no male restriction.
- Hard stops:
  - Pregnancy (red font logic) (p279)
  - "Do you have a circular, ring-shaped rash with a scaly or red border?" b → Hard Stop (plain). "Your symptoms may not be consistent with ringworm. Please seek an in-person evaluation." (p279)
  - a Severe pain, b Spreading rapidly despite treatment, c Fever, d Pus or drainage → Hard Stop (plain). "These symptoms require in-person evaluation." (p279)
- Soft redirect / soft flags (plain text, not legend colors):
  - Location d Scalp → "Soft redirect". "Scalp ringworm (tinea capitis) typically requires oral antifungal treatment and should be evaluated in person." Option e) is "Groin (see Jock Itch form)" with **no logic** (p279).
  - Size c "Large or multiple patches" → Soft flag. "Large or multiple patches may require evaluation to determine if oral treatment is needed." (p279)
  - Diabetes or weakened immune system a → Soft flag. "Your clinician will consider this in treatment selection." (p280)
  - Allergies → flag for physician review (plain, p280)
- Red flags: none.
- Medications (pp. 280-281). Selection: "If a → Follow-up / If b → Photo upload". Warning: "Your clinician will review your information before finalizing treatment."
  - a) "Terbinafine 1% cream — apply thin layer to affected area and 1 inch beyond once daily for 2 weeks. 30 g. 1 refill."
  - b) "Clotrimazole 1% cream — apply thin layer twice daily for 2-4 weeks. 30 g. 1 refill."
  - c) "Ketoconazole 2% cream — apply thin layer once daily for 2-4 weeks. 30 g. 1 refill."
  - d) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: flag. Current meds: free text with no logic.
- Recurrence limits: not stated.
- Photos: 1, "Please upload a clear photo of the affected area", Required (p281).
- End of Visit (p282): improvement in 1-2 weeks, with a 2-hour review promise and an amber placeholder.
- Anomalies:
  - The "Have you tried any treatments?" / "What have you tried?" rows are entirely **yellow-highlighted** (pp. 279-280). The highlight is probably editorial (a new or changed row), not a clinical yellow flag, but it will be misread.
  - "Soft redirect" for scalp is undefined: is it a stop or a continue? The groin redirect to Jock Itch has no logic (p279).
  - Terbinafine has a fixed "2 weeks", while med info says "Continue for at least 1 week after the rash clears" (p281).
  - Many options are run together in the source ("a) Yesb) No").

#### Rosacea (CIF pp. 283-287)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p283). Sex: female → follow-up (amber), no male restriction.
- Hard stops:
  - Pregnancy (red font logic) (p284)
  - "Do you have persistent facial redness, flushing, or small red bumps on your face?" b → Hard Stop (plain). "Your symptoms may not be consistent with rosacea." (p284)
  - a Severe pain or swelling, b Open sores or drainage, c Fever, d Rapidly spreading redness → Hard Stop (plain). "These symptoms require in-person evaluation." (p284)
- Soft flags (plain): symptoms e "Skin thickening (especially on the nose)" → Soft flag; f "Eye redness or irritation" → Soft flag. Notes: "e: Skin thickening (rhinophyma) may require specialist evaluation. f: Ocular rosacea requires in-person eye evaluation." (p284). Allergies → flag for physician review (plain, p284).
- Red flags: none.
- Medications (p285). Selection: "If a → Follow-up / If b → Photo upload". Warning: "Your clinician will review your information before finalizing treatment."
  - a) "Metronidazole 0.75% gel — apply thin film twice daily to affected areas of face. 45 g. 2 refills."
  - b) "Metronidazole 1% cream — apply thin film once daily to affected areas. 30 g. 2 refills."
  - c) "Azelaic acid 15% gel (Finacea) — apply thin layer twice daily. 30 g. 2 refills."
  - d) "Ivermectin 1% cream (Soolantra) — apply once daily to affected areas. 30 g. 3 refills."
  - e) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: flag. Current meds: free text with no logic.
- Recurrence limits: not stated.
- Photos: 1, "Please upload a clear photo of the affected area", Required (p286).
- End of Visit (p287): improvement in 4-6 weeks, full benefit in 3-4 months, with a 2-hour review promise and an amber placeholder.
- Anomalies:
  - Ocular rosacea "requires in-person eye evaluation" but is only a "Soft flag", not a stop (p284).
  - The same metronidazole products have different refills: 2 refills here, 0 in Periorificial (p256).
  - Ivermectin is described as "Why preferred for long-term use" (p287), but metronidazole is listed first.
  - "Soft flag" is not a legend term.

#### Scabies (CIF pp. 288-292)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p288). Sex: female → follow-up (amber), no male restriction (p289).
- Hard stops:
  - Pregnancy (red font logic) (p289)
  - "Do you have intense itching, especially at night, along with a rash or small bumps?" b → Hard Stop (plain). "Your symptoms may not be consistent with scabies. Please seek an in-person evaluation." (p289)
  - c Fever / d "Signs of skin infection such as pus or spreading redness" → Hard Stop (plain). Text: "Crusted scabies or signs of infection require in-person evaluation." (p289)
  - "Do you weigh less than 15 kg (33 lbs)?" a → Hard Stop. "Permethrin cream is not recommended for very low weight patients. Please seek in-person care." (p290)
- Soft flags (plain):
  - a "Thick, crusted skin patches (may indicate Norwegian/crusted scabies)" / b "Widespread rash over much of the body" → Soft flag (p289)
  - Weakened immune system a → Soft flag. "Your clinician will carefully review your treatment options." (p290)
  - Allergies → flag for physician review (p290)
- Red flags: none.
- Medications (pp. 290-291). Selection: "If a → Follow-up / If b → Confirm".
  - a) "Permethrin 5% cream — apply from neck to toes at bedtime. Leave on for 8-14 hours then rinse off. Repeat in 1 week. 60 g. 1 refill (for household members)."
  - b) "I prefer my clinician to choose"
  - Warning: "Your clinician will review your information before finalizing treatment. All household members and close contacts should be treated simultaneously."
- Pregnancy: hard stop. Allergy: flag. Current meds: free text with no logic.
- Recurrence limits: not stated.
- Photos: **none**. There is no upload row.
- End of Visit (pp. 292): itching may persist 2-4 weeks. Includes "All household members and sexual contacts must be treated at the same time". 2-hour review promise and amber placeholder.
- Anomalies:
  - Crusted scabies is only a "Soft flag", yet its note says it "require[s] in-person evaluation" (p289).
  - The weight <15 kg hard stop is effectively unreachable for an 18+ population (p290).
  - The intro mentions oral ivermectin, which is not offered (p288).
  - The "1 refill (for household members)" implies treating non-patients on one Rx (p290).
  - Scabies has no photo upload, unlike the other skin conditions.
  - The "Breasts (in women)" location option has no logic.

#### Seasonal Allergies (CIF pp. 293-299)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p293). Sex: female → follow-up (amber), no male restriction.
- Hard stops:
  - Pregnancy (red font logic) (p294)
  - "Are you experiencing nasal congestion, sneezing, runny nose, or itchy/watery eyes?" b → Hard Stop (plain). "Your symptoms may not be consistent with seasonal allergies." (p294)
  - d "Difficulty breathing or wheezing" → Hard Stop. "d: Difficulty breathing or wheezing requires in-person evaluation." (pp. 294-295)
- Soft redirect / soft flags (plain):
  - a "Fever above 101°F", b "Thick yellow or green nasal discharge", c "Facial pain or pressure (may suggest sinus infection)" → "Soft redirect". "a-c: These symptoms may suggest a sinus infection rather than allergies. Your clinician will review." (pp. 294-295)
  - Asthma a → Soft flag. "Seasonal allergies can worsen asthma. Your clinician will review carefully." (p295)
  - Currently taking allergy/nasal meds a → Soft flag. "Your clinician will review to avoid duplication." (p295)
  - a Glaucoma / b "Urinary retention or enlarged prostate" → "avoid first-generation antihistamines (clinician will select appropriate option)". "Your clinician will consider this in treatment selection." c Kidney disease has no logic (p295).
  - Allergies → flag for physician review (p295)
- Red flags: none.
- Medications (p296). Selection: "If a → Follow-up / If b → Confirm". Notes: "Patients can select one oral antihistamine and/or one nasal spray." Question type: Single-select.
  - Non-drowsy oral antihistamine: a) "Cetirizine 10 mg — take 1 tablet once daily. 30 tablets. 3 refills." b) "Loratadine 10 mg — take 1 tablet once daily. 30 tablets. 3 refills." c) "Fexofenadine 180 mg — take 1 tablet once daily. 30 tablets. 3 refills."
  - Nasal corticosteroid spray (preferred for nasal congestion): d) "Fluticasone propionate 50 mcg nasal spray — 2 sprays in each nostril once daily. 1 bottle (120 doses). 3 refills." e) "Mometasone furoate 50 mcg nasal spray — 2 sprays in each nostril once daily. 1 bottle (120 doses). 3 refills."
  - Antihistamine nasal spray: f) "Azelastine 0.1% nasal spray — 1-2 sprays per nostril twice daily. 1 bottle. 3 refills."
  - g) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: flag. Current meds: free text with no logic, plus a separate allergy-med Soft flag.
- Recurrence limits: not stated.
- Photos: none.
- End of Visit (p299): "Difficulty breathing or wheezing — seek emergency care". 2-hour review promise and amber placeholder.
- Anomalies:
  - The question is **"Single-select" but the notes allow "one oral antihistamine and/or one nasal spray"** (p296).
  - The "avoid first-generation antihistamines" logic references drugs that are not offered (p295).
  - Kidney disease is an option with no logic.
  - Fever >101°F is only a "Soft redirect" (p294).
  - The azelastine quantity "1 bottle" has no volume.
  - "Soft redirect" is undefined.

#### Shingles (Herpes Zoster)** (CIF p. 300)

- The page contains only the heading "Shingles (Herpes Zoster)**" and the footer. There is no introduction, questionnaire, medications or End of Visit Summary.
- Category, phase, gates, stops, flags, medications, pregnancy/allergy handling, recurrence, photos and EoV: all not stated.
- Anomalies: this is a **placeholder page**. The trailing "**" has no footnote. It contradicts the p2 claim of "52 Complete CIFs" (index item 40 "Shingles").

#### Smoking Cessation (CIF pp. 301-306)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p301). Sex: female → follow-up (amber), no male restriction.
- Hard stops:
  - Pregnancy (red font logic) (p302)
  - "Are you currently smoking cigarettes or using tobacco products?" b "No — I have already quit" → Hard Stop (plain). "It looks like you have already quit. If you are looking for support to stay quit, please speak with your in-person provider." (p302)
- Soft flags / clinician logic (plain):
  - Motivation c "Not sure" → Soft flag. "Your clinician will discuss options and provide support." (p302)
  - a "History of seizures or seizure disorder", b "Eating disorder (anorexia or bulimia)", c "Bipolar disorder or psychosis", d "Severe liver disease", e "Currently taking MAO inhibitors" → "avoid bupropion (clinician will select appropriate option)". "Your clinician will select the safest option based on your history." (p302)
  - a "Severe kidney disease (on dialysis)" → "dose adjustment needed for varenicline". b "History of serious psychiatric illness with varenicline concerns" → "clinician review required". "Your clinician will review carefully before finalizing treatment." (pp. 302-303)
  - Taking meds for depression, anxiety or psychiatric conditions a → Soft flag. "Your clinician will review for potential interactions." (pp. 302-303)
  - Allergies → flag for physician review (p303)
- Red flags: none.
- Medications (pp. 303-304). Selection: "If a → Follow-up / If b → Confirm". Warning: "Your clinician will review your information before finalizing treatment."
  - a) "Varenicline (Chantix) — Start 1 week before quit date. Week 1-3: 0.5 mg once daily for 3 days, then 0.5 mg twice daily for 4 days. Week 4+: 1 mg twice daily. Total treatment 12 weeks. 30 tablets (starter pack). 3 refills."
  - b) "Bupropion SR 150 mg — Start 1-2 weeks before quit date. Week 1: 150 mg once daily. Week 2+: 150 mg twice daily. Continue for 7-12 weeks. 30 tablets. 2 refills."
  - c) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: flag. Current meds: free text with no logic.
- Recurrence limits: not stated. Cigarettes/day, time to first cigarette and prior quit attempts have no logic.
- Photos: none.
- End of Visit (pp. 305-306): "Call 1-800-QUIT-NOW". 2-hour review promise and amber placeholder.
- Anomalies:
  - The varenicline titration text "Week 1-3: … for 3 days, then … for 4 days" is garbled. It reads like days 1-3 / days 4-7.
  - Varenicline "30 tablets (starter pack). 3 refills" (120 tablets) does not cover 12 weeks at 1 mg BID (p303-304).
  - Bupropion 30 tablets plus 2 refills (90) does not cover 7-12 weeks at BID (p304).
  - The intro offers "nicotine replacement therapies", but none are offered (p301).
  - Serious psychiatric history is only "clinician review required".

#### Sunburn (Mild) (CIF pp. 307-312)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p307). Sex: female → follow-up (amber), no male restriction.
- Hard stops (plain text except pregnancy):
  - Pregnancy (red font logic) (p308)
  - "Do you have redness, warmth, and pain on sun-exposed skin consistent with sunburn?" b → Hard Stop. "Your symptoms may not be consistent with sunburn." (p308)
  - Severity c "Severe — blistering, extensive area, or very severe pain" → Hard Stop. "Severe sunburn with blistering requires in-person evaluation." (p308)
  - "Do you have any blistering of the skin?" a → Hard Stop. "Blistering sunburn requires in-person evaluation and is not appropriate for this platform." (p308)
  - a "Fever above 101°F", b Chills, c "Nausea or vomiting", d "Dizziness or confusion" → Hard Stop. "These symptoms may indicate sun poisoning or heatstroke requiring urgent in-person evaluation." (p308)
- Soft flags / clinician logic (plain):
  - Area c "Large (more than 30% of body surface)" → Soft flag. "Large sunburn may require in-person evaluation." (p308)
  - a "Open wounds or skin breakdown" → "topical options only". b "Known allergy to NSAIDs or ibuprofen", c "Kidney disease", d "History of stomach ulcers or GI bleeding" → "avoid NSAIDs". "Clinician treats accordingly". "Your clinician will consider this in treatment selection." (p309)
  - Allergies → flag for physician review (p309)
- Red flags: none.
- Medications (pp. 309-310). Selection: "If a → Follow-up / If b → Confirm". Single-select.
  - Topical steroid a) "Triamcinolone 0.1% cream — apply thin layer to affected area twice daily for up to 1 week. Do not apply to face. 30 g. 0 refills."
  - b) "Hydrocortisone 2.5% cream — apply thin layer to affected area including face twice daily for up to 1 week. 30 g. 0 refills."
  - Oral NSAID c) "Ibuprofen 400 mg — take 1-2 tablets every 6-8 hours with food as needed. 30 tablets. 0 refills."
  - d) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: flag plus an NSAID-specific question. Current meds: free text with no logic.
- Recurrence limits: not stated.
- Photos: none.
- End of Visit (pp. 311-312): 2-hour review promise and amber placeholder.
- Anomalies:
  - The intro promises "topical anesthetics such as lidocaine", which are not offered (p307).
  - The form is "mild sunburns only", yet severity b "Moderate — intense redness and significant pain" has no logic (p308).
  - Open wounds → "topical options only" is counterintuitive (p309).
  - Single-select blocks a steroid + NSAID combination.
  - The index title is "Sunburn/burn (mild)", but the CIF has no burn content.

#### Swimmer's Ear (Otitis Externa) (CIF pp. 313-318)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p313). Sex: female → follow-up (amber), no male restriction.
- Hard stops (plain except pregnancy):
  - Pregnancy (red font logic) (p314)
  - "Do you have ear pain, itching, or discharge from one or both ears?" b → Hard Stop. "Your symptoms may not be consistent with swimmer's ear. Please seek an in-person evaluation." (p314)
  - a "Severe pain that is spreading to the jaw, neck, or side of the face", b Fever, c "Swelling of the ear or surrounding area", d "Complete hearing loss in the affected ear" → Hard Stop. "These symptoms may indicate a more serious ear infection (malignant otitis externa) requiring urgent in-person evaluation." (p314)
  - "Do you have diabetes or a weakened immune system?" a → Hard Stop. "Diabetes and immune compromise increase the risk of serious ear infection (malignant otitis externa) requiring in-person evaluation." (p315)
- Soft flags (plain):
  - "Do you have a hole in your eardrum (perforated eardrum) or ear tubes?" a or c (Not sure) → Soft flag. "Certain ear drops are not safe if your eardrum is perforated. Your clinician will select the safest option." (pp. 314-315)
  - Recent ear surgery/procedures a → Soft flag. "Your clinician will review before prescribing ear drops." (p315)
  - Allergies → flag for physician review (p315)
- Red flags: none.
- Medications (p316). Selection: "If a → Follow-up / If b → Confirm".
  - a) "Ciprofloxacin 0.2% otic solution — instill 4 drops in the affected ear twice daily for 7 days. 1 bottle (15 ml). 0 refills."
  - b) "Ciprofloxacin 0.3%/Dexamethasone 0.1% otic suspension (Ciprodex) — instill 4 drops in the affected ear twice daily for 7 days. 1 bottle (7.5 ml). 0 refills."
  - c) "Acetic acid 2% otic solution — instill 4-6 drops in affected ear 3-4 times daily for 7 days. 1 bottle (15 ml). 0 refills."
  - d) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: flag. Current meds: free text with no logic.
- Recurrence limits: not stated.
- Photos: none.
- End of Visit (pp. 317-318): 2-hour review promise and amber placeholder.
- Anomalies:
  - Perforated eardrum is only a "Soft flag", but med info says Ciprodex is "Not recommended if the eardrum is perforated" and acetic acid is "Not appropriate if the eardrum is perforated" (p317). Patient self-selection could still pick them.
  - Diabetes is a hard stop here but only a soft flag in Ringworm (p280) and Yeast (p345). This is inconsistent across conditions, though it may be clinically intended.

#### Thrush (Oral Candidiasis) (CIF pp. 319-324)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p319). Sex: female → follow-up (amber), no male restriction (p320).
- Hard stops:
  - Pregnancy (red font logic) (p320)
  - "Do you have white or creamy patches inside your mouth, on your tongue, or on the roof of your mouth?" b → Hard Stop (plain). "Your symptoms may not be consistent with oral thrush. Please seek an in-person evaluation." (p320)
  - Symptom d "Difficulty swallowing" → "stop" (plain). "Difficulty swallowing may suggest the infection has spread to the throat or esophagus and requires clinician review." (p320)
- Soft flags (plain):
  - a "HIV or AIDS", b "Cancer treatment (chemotherapy or radiation to head/neck)", c "Organ transplant", e "Taking medications that suppress the immune system" → Soft flag. "Your clinician will carefully review your history as immune-compromised patients may require more intensive treatment." d Diabetes has no logic (p321).
  - Allergies → flag for physician review (p321)
- Red flags: none. Inhaled steroid, antibiotic and denture questions have no logic (pp. 320-321).
- Medications (pp. 321-322). Selection: "If a → Follow-up / If b → Photo upload".
  - a) "Nystatin oral suspension 100,000 U/mL — swish 4-6 mL (400,000-600,000 units) around the mouth four times daily for 7-14 days and swallow. 60 mL. 0 refills."
  - b) "clotrimazole troches 10 mg five times daily for seven days. 35 troches. 0 refills"
  - c) "miconazole mucoadhesive buccal 50 mg tablet applied once daily for 7 days. 7 tablets. 0 refills."
  - c) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: flag. Current meds: free text with no logic.
- Recurrence limits: not stated. "Have you had oral thrush before?" has no logic.
- Photos: 3, File upload ("Upload image of the affected area"): "1.Photo of tongue (stick tongue out)", "2.Photo of inside of cheeks", "3.Photo of roof of mouth". "Required" is **not stated** (p322).
- End of Visit (pp. 323-324): 2-hour review promise and amber placeholder.
- Anomalies:
  - The **medication info for "Clotrimazole Troches" and "Miconazole tablet" is empty**, with headings only (p323).
  - Difficulty swallowing → "stop", but the text says it "requires clinician review". Stop or flag is ambiguous (p320).
  - Nystatin 60 mL does not cover 4-6 mL QID for 7-14 days (112-336 mL) (p322).
  - Option letter c) is duplicated (p322).
  - Photo requiredness is not stated.

#### Tinea Versicolor (CIF pp. 325-330)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p325). Sex: female → follow-up (amber), no male restriction (p326).
- Hard stops:
  - Pregnancy (red font logic) (p326)
  - "Do you have patches of skin that are lighter or darker than your normal skin tone, usually on your chest, back, or shoulders?" b → Hard Stop (plain). "Your symptoms may not be consistent with tinea versicolor." (p326)
  - c "Signs of infection (pus, spreading redness, fever)" → Hard Stop. "Signs of infection require in-person evaluation." a "Severe itching or pain" and b "Spreading rapidly" have no logic (p326).
- Physician-review flag: allergies → flag for physician review (plain, p326). Red/yellow flags: none.
- Medications (pp. 327-328). Selection: "If a → Follow-up / If b → Photo upload". Warning: "Your clinician will review before finalizing."
  - Body wash (leave-on treatment — most convenient): a) "Ketoconazole 2% shampoo — apply to affected areas, lather and leave on for 5 minutes before rinsing. Use daily for 3-5 days initially, then once weekly for maintenance. 120 ml. 2 refills." b) "Selenium sulfide 2.25% lotion — apply to affected and surrounding areas, leave on for 10 minutes before rinsing. Use daily for 7 days. 180 ml. 1 refill."
  - Topical cream (for smaller or localized areas): c) "Ketoconazole 2% cream — apply thin layer to affected areas once daily for 2-4 weeks. 30 g. 1 refill." d) "Clotrimazole 1% cream — apply thin layer twice daily for 2-4 weeks. 30 g. 1 refill."
  - e) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: flag. Current meds: free text with no logic.
- Recurrence limits: not stated. The EoV says "Recurrence is common", with maintenance once or twice weekly.
- Photos: 1, "Please upload a clear photo of the affected area", Required (p328).
- End of Visit (pp. 329-330): 2-hour review promise and amber placeholder.
- Anomalies:
  - The table header says "Clinical Review" instead of "Clinical Notes" (p325).
  - "leave-on treatment" conflicts with "before rinsing" (p327).
  - The face location has no logic.

#### Urinary Tract Infection (UTI) (CIF pp. 331-336)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p331). **Sex at birth: "If a (male) → stop" (red font)**. Warning: "This treatment is intended for patients assigned female at birth. Please seek appropriate care to ensure safe and effective treatment". "If b (female) → go to follow up question" (amber) (pp. 331-332). The intro scope is "uncomplicated UTIs in non-pregnant, non-diabetic women without structural urinary abnormalities" (p331).
- Hard stops:
  - Male (red, above). Pregnancy (red font logic) (p332)
  - "Are you experiencing burning or pain with urination, frequent urination, or urgency?" b → Hard Stop (plain). "Your symptoms may not be consistent with a UTI. Please seek an in-person evaluation." (p332)
  - a "Fever or chills", b "Back or flank pain (side or back pain below the ribs)", c "Nausea or vomiting" → Hard Stop. "These symptoms may indicate a kidney infection (pyelonephritis) which requires in-person evaluation and more extensive treatment." (p332)
  - a Diabetes, b "Kidney disease or history of kidney problems", c "Structural urinary tract abnormalities", d "History of multiple resistant UTIs", e "Urinary catheter", f "Recent hospitalization" → Hard Stop. "Complicated UTIs require in-person evaluation." (pp. 332-333)
- Soft flags / clinician logic (plain):
  - UTIs in past 12 months: a "This is my first", b "1-2 previous UTIs", c "3 or more UTIs" → Soft flag. "Recurrent UTIs may require further workup. Your clinician will review carefully." (p333)
  - "Are you allergic to sulfa drugs (like TMP-SMX/Bactrim)?" a → "avoid TMP-SMX (clinician selects alternative)". c "Not sure" has no logic (p333).
  - Allergies → flag for physician review (p333)
- Red flags: none.
- Medications (pp. 333-334). Selection: "If a → Follow-up / If b → Confirm".
  - a) "Nitrofurantoin monohydrate macrocrystals (Macrobid) 100 mg — take 1 capsule by mouth twice daily with food for 5 days. 10 capsules. 0 refills."
  - b) "Trimethoprim-sulfamethoxazole DS (TMP-SMX, Bactrim DS) 160/800 mg — take 1 tablet by mouth twice daily for 3 days. 6 tablets. 0 refills."
  - c) "Fosfomycin 3 g — mix one packet in 90-120 ml of water and drink as a single dose. 1 packet. 0 refills."
  - d) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: sulfa question plus general flag. Current meds: free text with no logic.
- **Recurrence/frequency: 3 or more UTIs in the past 12 months → Soft flag only, with no hard cap** (p333). "History of multiple resistant UTIs" → Hard Stop.
- Photos: none.
- End of Visit (pp. 335-336): 2-hour review promise and amber placeholder.
- Anomalies:
  - A sulfa-allergic patient can still self-select Bactrim DS. The avoidance is clinician-side only, and "Not sure" is unhandled (p333).
  - Symptom "f) Blood in urine" has no logic (pp. 332-333).
  - No upper age limit is stated.
  - UTI is the only CIF in this range with a male stop. Vaginal Dryness and Yeast lack one.

#### Vaginal Dryness (CIF pp. 337-342)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p337). Sex: amber "If b (female) → go to follow up question" only. **No male stop** (pp. 337-338).
- Hard stops:
  - Pregnancy/breastfeeding/trying (red font logic) (p338)
  - "Are you experiencing vaginal dryness, itching, burning, or discomfort?" b → Hard Stop (plain). "Your symptoms may not be consistent with vaginal dryness." (p338)
  - "Are your symptoms associated with any of the following?" b Breastfeeding → "Hard Stop for hormonal options". "Vaginal estrogen is not appropriate while breastfeeding. Your clinician will discuss non-hormonal options." (p338)
  - a "History of breast cancer or hormone-sensitive cancer", b "Unexplained vaginal bleeding", c "History of blood clots", d "Active liver disease" → "Hard Stop for hormonal options". "Hormone-containing products require careful consideration in patients with these conditions. Your clinician will discuss appropriate options." (pp. 338-339)
- Soft flags (plain):
  - "Are you currently on any systemic hormone therapy?" a → Soft flag. "Your clinician will review to determine if local vaginal estrogen can be safely added." (p339)
  - Allergies → flag for physician review (p339)
- Red flags: none. The OTC moisturizer question has no logic.
- Medications (pp. 339-340). Selection: "If a → Follow-up / If b → Confirm".
  - Low-dose vaginal estrogen (local — minimal systemic absorption): a) "Estradiol vaginal cream 0.01% (Estrace) — insert 2-4 g intravaginally daily for 2 weeks, then 1 g twice weekly for maintenance. 42.5 g tube. 3 refills." b) "Estradiol vaginal insert 10 mcg (Vagifem) — insert 1 tablet vaginally once daily for 2 weeks, then 1 tablet twice weekly. 24 tablets. 3 refills."
  - Non-hormonal option: c) "Hyaluronic acid vaginal moisturizer — insert once daily for 3 days, then twice weekly for maintenance. 30 ml. 3 refills."
  - d) "I prefer my clinician to choose"
- Pregnancy: hard stop. Allergy: flag. Current meds: free text, plus the systemic HT soft flag.
- Recurrence limits: not stated.
- Photos: none.
- End of Visit (pp. 341-342): "Unexpected vaginal bleeding — seek prompt in-person evaluation". 2-hour review promise and amber placeholder.
- Anomalies:
  - The breastfeeding "Hard Stop for hormonal options" (p338) is **unreachable**, because the earlier pregnancy/breastfeeding question already terminates (p338). The intro also lists breastfeeding as a cause (p337).
  - "Hard Stop for hormonal options" is a partial stop that the legend does not define. The patient can still self-select estradiol.
  - Unexplained vaginal bleeding is not a full stop.
  - There is no male gate.
  - The intro lists "estradiol vaginal ring" and "lubricants", which are not offered (p337).
  - The "Avoid douching" tip is merged into the previous bullet (p342).

#### Yeast Infection (Vaginal Candidiasis) (CIF pp. 343-348)

- Category: not stated. Phase / visit type: not stated.
- Eligibility gates: shared state and age gates (p343). Sex: amber "If b (female) → go to follow up question" only. **No male stop** (pp. 343-344).
- Hard stops:
  - Pregnancy (red font logic, p344). **Asked a second time** on p345: "Are you pregnant, breastfeeding, or trying to become pregnant?" a → Hard Stop (plain). "This condition is not treated through this platform during pregnancy."
  - "Are you experiencing itching, burning, or a thick white discharge?" b → Hard Stop (plain). "Your symptoms may not be consistent with a yeast infection." (p344)
  - b "Lower abdominal or pelvic pain", c "Fever or chills", d "Green or yellow discharge" → Hard Stop. "These symptoms may indicate a different condition requiring in-person evaluation." (p344)
- Soft redirect / soft flags (plain):
  - a "Thin, gray, or watery discharge with a fishy odor (may suggest BV)" → "Soft redirect to BV form" (p344)
  - Prior yeast infection b "No, this is my first time" / c "I'm not sure" → Soft flag. "First-time yeast infection should ideally be confirmed with a clinician." (p344)
  - Past 12 months: a "This is my first", b "1-3", c "4 or more" → Soft flag. "Recurrent yeast infections (4 or more per year) may require a longer treatment course and evaluation for underlying causes." (pp. 344-345)
  - Diabetes a → Soft flag. "Diabetes can contribute to recurrent yeast infections. Your clinician will consider this." (p345)
  - "Do you have any liver disease or are you taking medications affected by fluconazole?" a or c (Not sure) → "avoid fluconazole (clinician selects vaginal option)" (p345)
  - Allergies → flag for physician review (p345)
- Red flags: none. "Currently taking antibiotics?" has no logic.
- Medications (p346). Selection: "If a → Follow-up / If b → Confirm".
  - Oral antifungal (convenient single or two-dose treatment): a) "Fluconazole 150 mg — take 1 tablet by mouth as a single dose for uncomplicated infection. 1 tablet. 0 refills." b) "Fluconazole 150 mg (2-dose) — take 1 tablet by mouth on day 1, then another tablet 72 hours later for more severe infection. 2 tablets. 0 refills."
  - Vaginal antifungal (local treatment): c) "Miconazole 2% vaginal cream — insert 1 full applicator (5 g) vaginally at bedtime for 7 days. 1 kit. 0 refills." d) "Clotrimazole 1% vaginal cream — insert 1 full applicator (5 g) vaginally at bedtime for 7 days. 1 kit. 0 refills."
  - e) "I prefer my clinician to choose"
- Pregnancy: hard stop (twice). Allergy: flag. Fluconazole contraindication: clinician-side avoidance. Current meds: free text with no logic.
- **Recurrence: 4 or more in 12 months → Soft flag only, with no cap** (pp. 344-345).
- Photos: none.
- End of Visit (p348): 2-hour review promise and amber placeholder.
- Anomalies:
  - The duplicate pregnancy question has different styling (red vs plain) and different warning text (pp. 344-345).
  - There is no male gate.
  - The fluconazole-avoidance patient can still self-select fluconazole.
  - "Soft redirect to BV form" has undefined UX.

---

### Summary rows

| Condition                                  | Category   | Phase/visit | Hard stops                                                                                                                                                               | Red flags | Yellow flags                                                                                                                                           | Medications                                                                                                                                             | Pregnancy/allergy                       | State restrictions | Recurrence limits                                 |
| ------------------------------------------ | ---------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- | ------------------ | ------------------------------------------------- |
| Periorificial Dermatitis (pp. 251-262)     | not stated | not stated  | state, <18, preg/BF (red); no matching symptoms, rash only outside face, severe pain/open sores/fever/spreading/mucosa (plain "stop")                                    | none      | allergies → physician review (plain)                                                                                                                   | Metronidazole 0.75% gel 45 g 0R; Metronidazole 1% cream 30 g 0R; Erythromycin 2% gel 30 g 0R; Azelaic 15% gel 30 g; Azelaic 20% cream 30 g (no refills) | Preg/BF/TTC hard stop; allergy flag     | 15 states (AK…WV)  | not stated                                        |
| Poison Ivy Dermatitis (Mild) (pp. 263-271) | not stated | not stated  | state, <18, preg; >14 days; face/eyes/genital; large/spreading; large blisters; fever/breathing/facial swelling/streaks/pus/severe pain; immunosuppressed/skin infection | none      | allergies → physician review                                                                                                                           | Triamcinolone 1% 30 g 0R; Clobetasol 0.05% 15 g 0R; Hydroxyzine 25 mg #12 0R (1 steroid ± antihistamine)                                                | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Razor Bumps (pp. 272-277)                  | not stated | not stated  | state, <18, preg; no bumps in shaved area; severe pain/spreading/fever/large pus                                                                                         | none      | allergies → physician review                                                                                                                           | Tretinoin 0.025% & 0.05% 30 g 2R; Clindamycin 1% gel 30 g 1R; Hydrocortisone 2.5% 30 g 1R                                                               | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Ringworm (pp. 278-282)                     | not stated | not stated  | state, <18, preg; no ring rash; severe pain/spreading/fever/pus                                                                                                          | none      | Soft redirect scalp; Soft flag large patches, diabetes/immune; allergies flag                                                                          | Terbinafine 1% 30 g 1R; Clotrimazole 1% 30 g 1R; Ketoconazole 2% 30 g 1R                                                                                | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Rosacea (pp. 283-287)                      | not stated | not stated  | state, <18, preg; no redness/bumps; severe pain/open sores/fever/spreading                                                                                               | none      | Soft flag rhinophyma, ocular; allergies flag                                                                                                           | Metronidazole 0.75% gel 45 g 2R; Metronidazole 1% cream 30 g 2R; Azelaic 15% 30 g 2R; Ivermectin 1% 30 g 3R                                             | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Scabies (pp. 288-292)                      | not stated | not stated  | state, <18, preg; no itch/rash; fever or skin infection; weight <15 kg                                                                                                   | none      | Soft flag crusted/widespread, immune; allergies flag                                                                                                   | Permethrin 5% 60 g 1R (household)                                                                                                                       | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Seasonal Allergies (pp. 293-299)           | not stated | not stated  | state, <18, preg; no allergy symptoms; difficulty breathing/wheezing                                                                                                     | none      | Soft redirect fever/discharge/facial pain; Soft flag asthma, current allergy meds; glaucoma/BPH avoid 1st-gen; allergies flag                          | Cetirizine 10 / Loratadine 10 / Fexofenadine 180 #30 3R; Fluticasone & Mometasone 50 mcg 120 doses 3R; Azelastine 0.1% 1 bottle 3R                      | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Shingles (Herpes Zoster)** (p. 300)        | not stated | not stated  | placeholder, no content                                                                                                                                                  | none      | none                                                                                                                                                   | none                                                                                                                                                    | not stated                              | not stated         | not stated                                        |
| Smoking Cessation (pp. 301-306)            | not stated | not stated  | state, <18, preg; already quit                                                                                                                                           | none      | Soft flag not-sure motivation, psych meds; avoid bupropion (seizure/ED/bipolar/liver/MAOI); varenicline dialysis dose adj/psych review; allergies flag | Varenicline titration, #30 starter 3R; Bupropion SR 150 mg #30 2R                                                                                       | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Sunburn (Mild) (pp. 307-312)               | not stated | not stated  | state, <18, preg; not sunburn; severe; blistering; fever/chills/N-V/dizziness                                                                                            | none      | Soft flag >30% BSA; open wounds topical only; NSAID avoid (allergy/kidney/GI); allergies flag                                                          | Triamcinolone 0.1% 30 g 0R; Hydrocortisone 2.5% 30 g 0R; Ibuprofen 400 mg #30 0R                                                                        | Preg hard stop; allergy + NSAID allergy | same 15            | not stated                                        |
| Swimmer's Ear (pp. 313-318)                | not stated | not stated  | state, <18, preg; no ear symptoms; spreading pain/fever/swelling/hearing loss; diabetes or immunocompromise                                                              | none      | Soft flag perforation/tubes (yes/not sure), recent ear surgery; allergies flag                                                                         | Cipro 0.2% otic 15 ml 0R; Ciprodex 7.5 ml 0R; Acetic acid 2% 15 ml 0R                                                                                   | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Thrush (pp. 319-324)                       | not stated | not stated  | state, <18, preg; no white patches; difficulty swallowing ("stop")                                                                                                       | none      | Soft flag HIV/cancer tx/transplant/immunosuppressants; allergies flag                                                                                  | Nystatin 100,000 U/mL 60 mL 0R; Clotrimazole troche 10 mg #35 0R; Miconazole buccal 50 mg #7 0R                                                         | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| Tinea Versicolor (pp. 325-330)             | not stated | not stated  | state, <18, preg; no patches; signs of infection                                                                                                                         | none      | allergies flag                                                                                                                                         | Ketoconazole 2% shampoo 120 ml 2R; Selenium sulfide 2.25% 180 ml 1R; Ketoconazole 2% cream 30 g 1R; Clotrimazole 1% 30 g 1R                             | Preg hard stop; allergy flag            | same 15            | not stated                                        |
| UTI (pp. 331-336)                          | not stated | not stated  | state, <18, male (red), preg; no urinary symptoms; fever/flank/N-V; diabetes/kidney/structural/resistant/catheter/hospitalization                                        | none      | Soft flag ≥3 UTIs/12 mo; sulfa allergy avoid TMP-SMX; allergies flag                                                                                   | Macrobid 100 mg BID x5d #10; Bactrim DS BID x3d #6; Fosfomycin 3 g x1; all 0R                                                                           | Preg hard stop; sulfa + allergy flag    | same 15            | ≥3/12 mo soft flag only; resistant UTIs hard stop |
| Vaginal Dryness (pp. 337-342)              | not stated | not stated  | state, <18, preg/BF; no symptoms; "Hard Stop for hormonal options" (BF; breast cancer/bleeding/clots/liver)                                                              | none      | Soft flag systemic HT; allergies flag                                                                                                                  | Estradiol 0.01% cream 42.5 g 3R; Vagifem 10 mcg #24 3R; Hyaluronic acid moisturizer 30 ml 3R                                                            | Preg/BF hard stop; allergy flag         | same 15            | not stated                                        |
| Yeast Infection (pp. 343-348)              | not stated | not stated  | state, <18, preg (x2); no symptoms; pelvic pain/fever/green-yellow discharge                                                                                             | none      | Soft redirect BV; Soft flag first-time, ≥4/yr, diabetes; avoid fluconazole (liver/meds); allergies flag                                                | Fluconazole 150 mg #1 or #2; Miconazole 2% vag 1 kit; Clotrimazole 1% vag 1 kit; all 0R                                                                 | Preg hard stop (twice); allergy flag    | same 15            | ≥4/12 mo soft flag only                           |

