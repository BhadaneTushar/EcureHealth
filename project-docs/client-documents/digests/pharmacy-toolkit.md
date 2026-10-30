# Pharmacy Operations Toolkit: digest

**Source:** `02-specifications/Ecura_Pharmacy_Toolkit.docx` (21,450 bytes). Read in full. Subtitle: "Pharmacy Operations Toolkit Three documents for eliminating pharmacy friction at zero cost Dr. Erica Perez, DO · Ecura Health LLC · Connecticut".

This is an **operational guide for the physician**, not a software specification. It contains three documents:
- Doc 1: Prescriber Introduction Packet, faxed to pharmacies.
- Doc 2: Google Voice voicemail script.
- Doc 3: Drug Substitution Quick-Reference Card.

The platform impact is limited to three things:
- the e-prescribe callback number;
- a per-prescription "pharmacy note" field;
- the refill and prior-authorization (PA) policies stated to pharmacies.

## Key rules and statements

- **Practice model (Doc 1):** "Ecura Health is a cash-pay, asynchronous telemedicine practice… All prescriptions are sent through Surescripts. Patients pay a flat fee at time of visit — they are not using insurance for their Ecura visit". "Asynchronous telemedicine — Connecticut licensed, multi-state credentialed".
  - "Pay a flat fee at time of visit" conflicts with charge-on-approval: Dev Spec §6.2 and the project rules.
- **Prior authorization (Doc 1 and Doc 2):** "Ecura Health does not complete prior authorization requests… Our patients are informed of this policy at registration."
  - Build implication: the registration flow needs PA-policy disclosure text. No other document specifies it. The wording is not stated.
- **Stock substitution (Doc 1):** "please substitute within the same therapeutic class and dispense the nearest available generic… You will find a specific substitution note in the pharmacy notes field of every prescription I send."
- **Refill policy (Doc 1 and Doc 2):** "Refills are included in the original prescription at the time of prescribing. If a patient needs a new prescription after their refills are exhausted, they must submit a new visit through ecurahealth.com." "We do not accept refill requests by phone or voicemail."
- **Callback SLA:** "I will respond within 4 business hours" and "I will return your call within 4 business hours during the week". Introduction packet requests are sent "within 24 hours". Voicemail is checked "twice daily" (8am and 6pm).
- **Pharmacy-note template (Doc 3, verbatim):** "If [drug name] is not in stock, may substitute with [alternative] — patient has been counseled on both options. Please dispense nearest therapeutic equivalent. Call only if no in-class substitution is available." It is to be saved "as a template in DoseSpot or DrFirst".
  - Build implication: the e-Rx payload needs a notes field. Per-medication note templates are implied.
- **Condition count:** "all 45 Ecura conditions" / "your 45 conditions". Other documents give different counts: Dev Spec says 46, the CIF index says 52, the Messaging Reference says 51 and the Rejection Library says 50 (46 actual).
- **Placeholders left unfilled:** [YOUR NPI NUMBER], [YOUR DEA NUMBER — if applicable], [CT LICENSE NUMBER], [YOUR GOOGLE VOICE NUMBER], [YOUR FAX NUMBER — if available], [Insert date].

## Conflicts visible in this document

1. **Flight Anxiety first-line is "Lorazepam 0.5mg"**, with substitutions "Alprazolam 0.25mg Diazepam 5mg" and "Sub within benzodiazepine class". Benzodiazepines are Schedule IV controlled substances. This conflicts with:
   - EMR Dev Spec §7.4: "the platform is designed for non-controlled substances only. No Schedule II–V controlled substances";
   - the CIF Flight Anxiety medication list: Hydroxyzine 25 mg and Propranolol 10 mg (CIF pp. 118–119);
   - the CIF introduction: "non-controlled medications such as hydroxyzine" (p114).
2. **Scope differences from the CIF Library.** The card covers several products the CIF does not:
   - "Psoriasis/Eczema (scalp)", which is not a CIF condition;
   - Birth Control (Combined OCP, mini-pill, patch);
   - ED (Sildenafil, Tadalafil daily);
   - Premature Ejaculation (lidocaine topical);
   - Shingles.

   Of these, Birth Control, ED and PE are indexed in the CIF but have no CIF content, and Shingles is a placeholder only.
3. **First-line medications differ from the CIF medication lists for some conditions.** Examples:
   - Influenza: "Oseltamivir 75mg daily × 10 days" here, while the CIF entry has no strength or day count (pp. 165–167).
   - Smoking Cessation lists varenicline, bupropion SR and NRT.

   The clinical source for which medication is offered is the CIF, per the project precedence rule.

## Document 3: Drug Substitution Quick-Reference Card (verbatim)

| Condition | First-Line (prescribe) | Acceptable Substitutions | Pharmacy Note |
|---|---|---|---|
| **Women's Health** | | | |
| UTI | Nitrofurantoin 100mg (Macrobid) | Trimethoprim-sulfamethoxazole DS (Bactrim DS) Fosfomycin 3g (single dose) | Sub within antibiotic class — patient counseled on all three options |
| BV | Metronidazole 500mg oral 7 days | Metronidazole 0.75% vaginal gel Clindamycin 2% vaginal cream | May substitute topical for oral or vice versa — patient counseled |
| Yeast Infection | Fluconazole 150mg (single dose) | Clotrimazole 7-day vaginal cream Miconazole 7-day vaginal suppository | May substitute oral for topical — patient counseled on both |
| Menstrual Cramps | Naproxen sodium 550mg | Ibuprofen 800mg Mefenamic acid 500mg | Sub within NSAID class — same mechanism |
| Vaginal Dryness | Estradiol vaginal cream 0.01% | Estradiol vaginal insert (Vagifem 10mcg) Ospemifene 60mg oral (non-hormonal) | Sub within local estrogen class — patient counseled |
| **Skin Conditions** | | | |
| Facial Acne | Tretinoin 0.025% cream | Tretinoin 0.05% cream Adapalene 0.1% gel (Differin Rx) Tazarotene 0.045% lotion | Sub within retinoid class — patient counseled on all strengths |
| Facial Acne (oral) | Doxycycline 100mg | Minocycline 100mg Tetracycline 500mg | Sub within tetracycline class |
| Eczema | Triamcinolone 0.1% cream | Hydrocortisone 2.5% cream (face/mild) Betamethasone 0.05% cream (body/moderate) | Sub by potency class — check body location before substituting strength |
| Rosacea | Metronidazole 0.75% cream | Metronidazole 1% gel Azelaic acid 15% gel (Finacea) | Sub within rosacea topical class |
| Melasma | Hydroquinone 4% cream | Hydroquinone 3% cream Azelaic acid 20% cream | Sub within lightening agent class — note % difference to patient |
| Psoriasis/Eczema (scalp) | Clobetasol 0.05% shampoo | Fluocinonide 0.05% solution Betamethasone valerate 0.1% lotion | Sub within high-potency topical steroid class |
| Perioral Dermatitis | Metronidazole 1% gel | Metronidazole 0.75% cream Clindamycin 1% gel | Sub within antibiotic topical class |
| Keratosis Pilaris | Urea 40% cream | Ammonium lactate 12% lotion Tretinoin 0.025% cream | Sub within keratolytic class |
| Intertrigo | Nystatin/triamcinolone cream | Clotrimazole/betamethasone cream Miconazole 2% cream + hydrocortisone 1% | Sub within antifungal/steroid combo class |
| Razor Bumps | Tretinoin 0.025% cream | Adapalene 0.1% gel Clindamycin 1% + benzoyl peroxide 5% gel | Sub within retinoid or topical antibiotic class |
| **Fungal Infections** | | | |
| Athlete's Foot / Jock Itch / Ringworm | Clotrimazole 1% cream | Miconazole 2% cream Terbinafine 1% cream (OTC strength) | Sub within azole antifungal topical class |
| Nail Fungus (oral) | Terbinafine 250mg | Itraconazole 200mg (pulse dosing) Fluconazole 150mg weekly | Sub within oral antifungal class — note different dosing schedules |
| Dandruff | Ketoconazole 2% shampoo | Ciclopirox 1% shampoo Selenium sulfide 2.5% shampoo | Sub within antifungal shampoo class |
| Thrush | Nystatin 100,000 units oral suspension | Fluconazole 100mg oral 7–14 days Clotrimazole 10mg troches | Sub within antifungal class — topical to systemic step-up if needed |
| Angular Cheilitis | Clotrimazole 1% cream | Nystatin cream Clotrimazole 1% + hydrocortisone 1% | Sub within antifungal topical class |
| **Infections & Outbreaks** | | | |
| Cold Sores / Genital Herpes (acute) | Valacyclovir 1g (cold sore) or 500mg (genital) | Acyclovir 400mg TID × 5 days Famciclovir 1g BID × 1 day (cold sore) | Sub within antiviral class — valacyclovir preferred for dosing simplicity |
| Herpes Suppression | Valacyclovir 500mg daily | Acyclovir 400mg BID Famciclovir 250mg BID | Sub within antiviral suppression class |
| Cold Sore Prevention | Valacyclovir 500mg daily | Acyclovir 400mg BID | Sub within antiviral class — same indication |
| Shingles | Valacyclovir 1g TID × 7 days | Acyclovir 800mg 5× daily × 7 days Famciclovir 500mg TID × 7 days | Sub within antiviral class — all effective for shingles |
| Swimmer's Ear | Ciprofloxacin/dexamethasone otic drops | Ofloxacin 0.3% otic drops Ciprofloxacin 0.2%/hydrocortisone 1% otic | Sub within quinolone otic antibiotic class |
| Lice | Permethrin 5% cream (prescription) | Spinosad 0.9% topical (Natroba) Ivermectin 0.5% lotion (Sklice) | Sub within prescription topical lice class |
| Scabies | Permethrin 5% cream | Ivermectin oral 200mcg/kg × 2 doses | Topical to oral sub acceptable — patient counseled |
| **Digestive & GI** | | | |
| Heartburn / GERD | Omeprazole 20mg | Pantoprazole 40mg Lansoprazole 30mg Esomeprazole 40mg | Sub within PPI class — all equivalent for GERD |
| Nausea / Vomiting | Ondansetron 4mg ODT | Promethazine 25mg Prochlorperazine 10mg | Sub within antiemetic class — note sedation profile differs |
| Hemorrhoids | Hydrocortisone 2.5% rectal cream | Hydrocortisone/pramoxine cream Lidocaine ointment 5% | Sub within topical rectal anti-inflammatory class |
| **Allergy & Respiratory** | | | |
| Seasonal Allergies | Fluticasone nasal spray | Mometasone nasal spray Budesonide nasal spray Triamcinolone nasal spray | Sub within intranasal corticosteroid class — all equivalent |
| Seasonal Allergies (oral) | Cetirizine 10mg | Loratadine 10mg Fexofenadine 180mg | Sub within non-sedating antihistamine class |
| Smoking Cessation | Varenicline (Chantix) 0.5mg/1mg | Bupropion SR 150mg NRT patch (21mg/14mg/7mg) | Sub within smoking cessation class — note different mechanisms |
| **Men's Health** | | | |
| Male Pattern Baldness | Finasteride 1mg | No therapeutic substitution — finasteride is the only oral 5-alpha reductase inhibitor for AGA | No sub available — call only if completely unavailable |
| Male Pattern Baldness (topical) | Minoxidil 5% solution | Minoxidil 5% foam | Sub between solution and foam — equivalent efficacy |
| ED | Sildenafil 50mg | Sildenafil 100mg Tadalafil 10mg or 20mg Vardenafil 10mg | Sub within PDE5 inhibitor class — patient counseled on alternatives |
| ED (daily) | Tadalafil 5mg daily | No direct substitution — daily tadalafil is the only once-daily PDE5 inhibitor | No sub for daily dosing — call only if tadalafil 5mg unavailable entirely |
| Premature Ejaculation | Lidocaine 4% topical spray/cream | Prilocaine/lidocaine cream (EMLA) Lidocaine 2.5%/prilocaine 2.5% | Sub within topical anesthetic class |
| **Travel Health** | | | |
| Motion Sickness | Scopolamine 1.5mg patch (Transderm Scop) | Promethazine 25mg oral Meclizine 25mg oral | Sub within anticholinergic/antihistamine motion sickness class — note patch vs oral |
| Flight Anxiety | Lorazepam 0.5mg | Alprazolam 0.25mg Diazepam 5mg | Sub within benzodiazepine class — note onset differences |
| Influenza Prophylaxis | Oseltamivir 75mg daily × 10 days | Baloxavir 40mg or 80mg (weight-based) single dose | Sub within antiviral class — note dosing schedule differs significantly |
| **Cosmetic & Wellness** | | | |
| Facial Wrinkles | Tretinoin 0.025% cream | Tretinoin 0.05% cream Adapalene 0.3% gel | Sub within retinoid class — start lower strength if not specified |
| Eyelash Growth | Bimatoprost 0.03% solution (Latisse) | No generic available — Latisse is the only FDA-approved eyelash growth product | No sub available — call only if Latisse completely unavailable |
| Excessive Sweating | Aluminum chloride 20% solution (Drysol) | Glycopyrronium cloth 2.4% (Qbrexza) Aluminum chloride 15% solution | Sub within antiperspirant class — strength may differ |
| **Birth Control** | | | |
| Combined OCP | Sprintec (norgestimate/EE 0.25/35) | Levora (levonorgestrel/EE 0.15/30) Junel Fe 1/20 Any monophasic generic COC | Sub within combined monophasic OCP class — patient counseled on alternatives |
| Mini-pill (progestin-only) | Norethindrone 0.35mg (Camila) | Errin 0.35mg Heather 0.35mg Any norethindrone 0.35mg generic | Sub within progestin-only pill class — DO NOT sub for combined pill |
| Contraceptive patch | Xulane patch | No generic available — Xulane is the only available combination patch in the US | No sub available — call only if Xulane completely unavailable |
