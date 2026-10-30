# Rejection Response Library: digest

**Source:** `02-specifications/Ecura_Rejection_Response_Library.docx` (55,016 bytes). Every row was read and is reproduced below, with the boilerplate factored out.

**Title block:** "ECURA HEALTH — PHYSICIAN REJECTION RESPONSE LIBRARY" / "Physician Quick-Pick Rejection Responses — All Conditions Dr. Erica Perez, DO · Ecura Health LLC · CONFIDENTIAL 50 conditions · Select the appropriate reason and edit the message as needed before sending · All messages are addressed to the patient"

## Key rules

- **How to use (verbatim):** "1. Find the condition by name (conditions are alphabetical within this document). 2. Select the rejection reason that best matches the clinical situation. 3. Copy the message from the right column into the patient messaging field. 4. Edit as needed — add specific details (medication names, test results, referral destinations) before sending. 5. The messages are written in first person from Dr. Perez and are ready to send with minimal editing."
- **Colour coding (verbatim):** "Red = Hard stop / serious safety concern Amber = Clinical/prescribing limitation Blue = Clinical judgment / alternative recommended Green = Informational Grey = Administrative". The colours are not visible in the extracted text, so the per-row colour is **not captured** in this digest.
- **Closing note (verbatim):** "CONFIDENTIAL — ATTORNEY REVIEW REQUIRED BEFORE PLATFORM LAUNCH These rejection messages are templates. Dr. Perez should review and customize each message before sending to ensure it accurately reflects the specific clinical situation and includes any relevant patient-specific details. All rejection messages should be sent through the HIPAA-compliant Ecura Health secure messaging system. Do not send these messages via personal email or unencrypted channels. © 2025 Ecura Health LLC · Dr. Erica Perez, DO"

## Counts

- **Condition count mismatch:** the header says "50 conditions", but the library has **46** condition sections and 271 rejection rows. There is also one non-rejection reminder row, under Flight Anxiety.
- **No sections** for the following: Birth Control, Emergency Contraception, Erectile Dysfunction, Performance Anxiety, Tickbite Prophylaxis and Work Note.
- **Sections without a CIF:** the library covers Shingles and Premature Ejaculation, which have no CIF content.
- **Categories:** each section carries a category label, for example "Skin / Fungal", "Women's Health" or "Infections & Outbreaks". This is the only document that assigns categories per condition. The CIF Library states none.

## Build-relevant observations

1. **Every message invites a free-text reply.** All 271 messages say "If you have questions, you may reply to this message and I will respond as promptly as possible." This conflicts with the Messaging System Reference §1: structured intake form only, "Thread locked after delivery", no free-text chat. It also conflicts with the project rule "No free-text patient-to-physician messaging".
2. **Rejections are physician-editable and physician-sent.** They are not automatic. This matches 26-Oct Key Decision #20 (specific portal message, reason in chart). The CIF legend, by contrast, has red flags auto-populate "Internal Physician Notes" and auto-mark "Ineligible", and it supplies no patient message.
3. **Some "rejection" rows actually approve or adjust treatment.** Examples:
   - Genital Herpes Acute: "I can treat you today"
   - Nail Fungus: "I am prescribing topical treatment"
   - Perioral Dermatitis: "I am prescribing treatment but please discontinue any facial steroid"
   - Poison Ivy: "I am prescribing a topical corticosteroid"
   - Thrush/dentures: "I will prescribe treatment"
   - KP facial: "I am adjusting your prescription"
   - Vaginal Dryness: "Non-hormonal option selected"
   - Flight Anxiety: reminder row, "Do not send this as a rejection."

   These rows need a decision-type other than "reject".
4. **Controlled substances:** Flight Anxiety mentions "benzodiazepine or other controlled medications". This conflicts with EMR Dev Spec §7.4 ("non-controlled substances only") and with the CIF Flight Anxiety medications (hydroxyzine, propranolol).
5. **Refill path conflicts.** Several rows say "If you need a refill, please contact us and we can process that directly". Examples are Cold Sore Prevention, Eyelash, Facial Wrinkles, Genital Herpes Suppressive, Motion Sickness, Smoking Cessation and Vaginal Dryness. This conflicts with:
   - Messaging Reference U-6 ("please start a new visit");
   - Pharmacy Toolkit ("they must submit a new visit").
6. **Thresholds stated here and not in the CIF:**
   - Suppressive therapy "six or more outbreaks per year" (Cold Sore Prevention, Genital Herpes Suppressive).
   - UTI "three or more UTIs in the past 12 months" (the CIF treats this as a Soft flag only).
   - Yeast "four or more yeast infections in the past 12 months".
   - Influenza "within 48 hours of exposure". The Part C digest records the CIF hard stop as exposure ">5 days".
   - Shingles "within 72 hours of rash onset".
   - Vaginal Dryness "breastfeeding an infant under 6 months".
7. **Under-18 rows exist** (Canker Sores, Eyelash, Facial Wrinkles, Premature Ejaculation). Age is a hard stop in every CIF, so these cases should never reach the physician.

## Boilerplate legend

Each message is assembled from the tokens below plus the condition-specific text. The tokens stand for the following exact text:
- **[OPEN]** = "Thank you for your visit with Ecura Health. After carefully reviewing your intake form, I am unable to approve your visit request at this time."
- **[PCP/UC]** = "I encourage you to follow up with your primary care physician or an urgent care provider who can evaluate you in person."
- **[911]** = "If you believe you are experiencing a medical emergency, please call 911 or go to your nearest emergency room immediately."
- **[REPLY]** = "If you have questions, you may reply to this message and I will respond as promptly as possible."
- **[CLOSE]** = "Thank you for choosing Ecura Health. — Dr. Perez, DO"

## Per-condition reasons and messages

### Angular Cheilitis Skin / Fungal

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Symptoms too severe | [OPEN] The cracking, bleeding, or swelling you described is more extensive than what can be safely managed without a physical examination. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Spread or secondary infection | [OPEN] Your description of spreading redness, significant swelling, or pus suggests a possible secondary bacterial infection that may require in-person evaluation and culture before treatment. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy | [OPEN] Our records show you were recently prescribed treatment for this same condition. It is too soon to prescribe an additional course. If your symptoms have not improved after completing your prior treatment, please contact us and we can reassess. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — no substitution | [OPEN] Based on your current medications, I am unable to prescribe the antifungal or steroid options appropriate for angular cheilitis without a significant risk of interaction. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Immunocompromised / complex history | [OPEN] Your history of diabetes or a weakened immune system means that this condition may be more complicated than an uncomplicated case and requires in-person evaluation to determine the underlying cause and the safest treatment approach. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Symptoms inconsistent with diagnosis | [OPEN] Based on your responses, your symptoms are not fully consistent with angular cheilitis. An in-person evaluation is recommended to determine the correct diagnosis. [PCP/UC] [REPLY] [CLOSE] |

### Athlete's Foot (Tinea Pedis) Fungal Infections

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Symptoms too severe — possible cellulitis | [OPEN] The redness, warmth, and swelling you described extends beyond the typical appearance of athlete's foot and may indicate a bacterial skin infection (cellulitis). This requires in-person evaluation and treatment. [PCP/UC] [911] [REPLY] [CLOSE] |
| 2 | Nail involvement requiring systemic therapy | [OPEN] Your symptoms suggest significant nail involvement (onychomycosis) in addition to the skin infection. This requires oral antifungal therapy, which requires lab work to monitor liver function before prescribing. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy | [OPEN] You have recently been prescribed antifungal treatment for this condition. It is too soon to prescribe an additional course. Please complete your current treatment and contact us if symptoms persist after completing the full course. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — no substitution | [OPEN] Based on your current medications, I am unable to safely prescribe the antifungal options available for this condition. Oral antifungals interact significantly with several of your current medications. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Diabetic foot concern | [OPEN] Given your history of diabetes, foot infections require in-person evaluation to rule out deeper tissue involvement. Diabetic patients are at higher risk of serious complications from foot infections, including cellulitis and osteomyelitis. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Symptoms inconsistent with diagnosis | [OPEN] Your symptoms are not fully consistent with a fungal skin infection. The pattern you describe may represent contact dermatitis, psoriasis, or another skin condition that requires in-person examination. [PCP/UC] [REPLY] [CLOSE] |

### Bacterial Vaginosis (BV) Women's Health

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Symptoms too severe / possible PID | [OPEN] The symptoms you described — including pelvic pain, fever, or significant odor with discharge — may suggest pelvic inflammatory disease (PID) or another condition that requires urgent in-person evaluation. [PCP/UC] [911] [REPLY] [CLOSE] |
| 2 | Pregnant patient | [OPEN] Bacterial vaginosis during pregnancy requires in-person evaluation and management by your OB/GYN or midwife, as the treatment approach may differ and monitoring is important for fetal wellbeing. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — recurrent BV | [OPEN] This is your third or more episode of BV within a short period. Recurrent BV may require a longer treatment course, different antibiotic regimen, or evaluation for underlying causes. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — no substitution | [OPEN] Based on your current medications, I am unable to safely prescribe the standard antibiotic options for BV. Metronidazole interacts with several medications you are currently taking, and there is no safe alternative I can prescribe through this platform. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Allergy to all available agents | [OPEN] Based on your reported allergies, you are allergic to metronidazole and clindamycin — the two antibiotic options available for BV treatment through this platform. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Symptoms inconsistent with BV | [OPEN] Your symptoms are not fully consistent with bacterial vaginosis. The presentation may be more consistent with a yeast infection, STI, or another vaginal condition that requires in-person examination and testing. [PCP/UC] [REPLY] [CLOSE] |
| 7 | STI risk — testing required first | [OPEN] Based on your history, testing for sexually transmitted infections should be completed before starting antibiotic treatment. Masking an untreated STI with antibiotics can complicate diagnosis and treatment. [PCP/UC] [REPLY] [CLOSE] |

### Canker Sores (Oral Ulcers) Oral / Infections

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Symptoms too severe — possible systemic disease | [OPEN] The number, size, or frequency of ulcers you described may be associated with an underlying systemic condition such as Crohn's disease, celiac disease, or Behçet's disease. I recommend in-person evaluation with your primary care physician. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Lesions inconsistent with canker sores | [OPEN] Based on your description, the lesions may not be typical canker sores. Lesions that do not heal within two to three weeks, bleed easily, or appear on the hard palate or gums require in-person evaluation to rule out other conditions. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy | [OPEN] You were recently prescribed treatment for oral ulcers. It is too soon to prescribe again. If your sores are not healing after your prior treatment, please contact us and we can reassess or refer you for in-person evaluation. [REPLY] [CLOSE] |
| 4 | Immunocompromised — complex presentation | [OPEN] Given your immune status, oral ulcers may have a different cause than typical canker sores and require in-person evaluation before treatment is initiated. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Patient under 18 | [OPEN] Ecura Health services are available to individuals 18 years of age and older. I am unable to prescribe treatment for patients under 18. Please seek in-person care with a pediatrician or family medicine physician. [REPLY] [CLOSE] |

### Cold Sores — Acute (Herpes Labialis) Infections & Outbreaks

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Lesion healed — treatment window closed | [OPEN] Antiviral treatment for cold sores is most effective within the first 48 to 72 hours of symptom onset, ideally at the first sign of tingling. Based on your intake form, your lesion has already healed or is beyond the treatment window. Treatment at this stage is unlikely to provide meaningful benefit. [REPLY] [CLOSE] |
| 2 | Symptoms too severe / possible ocular involvement | [OPEN] You described involvement near or around the eye. Herpes simplex involving the eye (ocular herpes) is a sight-threatening emergency that requires urgent evaluation by an ophthalmologist or emergency physician. [911] [REPLY] [CLOSE] |
| 3 | Immunocompromised — requires higher level of care | [OPEN] Given your immune status, cold sore outbreaks may be more severe, longer-lasting, or resistant to standard doses and require in-person management. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Duplicate therapy — too soon to retreat | [OPEN] You were recently prescribed antiviral treatment for this condition. I am unable to prescribe an additional course so soon. Please complete your current treatment. If outbreaks are occurring more frequently than expected, consider discussing suppressive therapy. [REPLY] [CLOSE] |
| 5 | Drug-drug interaction — no substitution | [OPEN] Based on your current medications and kidney function history, I am unable to safely prescribe valacyclovir or acyclovir without dose adjustment that requires in-person evaluation and blood work. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Consider suppressive therapy | [OPEN] You have had frequent cold sore outbreaks. Rather than treating each outbreak individually, you may benefit from daily suppressive therapy to reduce outbreak frequency. Please submit a visit requesting cold sore prevention and I can evaluate you for a daily preventive prescription. [REPLY] [CLOSE] |

### Cold Sore Prevention (Suppressive Therapy) Infections & Outbreaks

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Insufficient outbreak history | [OPEN] Suppressive antiviral therapy is typically recommended for patients with six or more outbreaks per year. Based on your intake form, your outbreak frequency does not yet meet this threshold. I recommend treating individual outbreaks as they occur and resubmitting if frequency increases. [REPLY] [CLOSE] |
| 2 | Drug-drug interaction — no substitution | [OPEN] Based on your current medications and kidney function, I am unable to safely prescribe daily antiviral therapy without in-person evaluation and blood work to confirm safe dosing. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — already on suppression | [OPEN] Our records indicate you are already on a daily suppressive antiviral regimen. I am unable to prescribe an additional or overlapping prescription. If you need a refill, please contact us and we can process that directly. [REPLY] [CLOSE] |
| 4 | Kidney disease — dose adjustment required | [OPEN] Your history of kidney disease means that standard doses of valacyclovir require adjustment based on your current kidney function. This requires in-person evaluation and recent blood work. [PCP/UC] [REPLY] [CLOSE] |
| 5 | No confirmed HSV-1 history | [OPEN] Suppressive therapy for cold sore prevention requires a confirmed history of recurrent herpes labialis. Based on your responses, I am not able to confirm this history. [PCP/UC] [REPLY] [CLOSE] |

### Dandruff (Seborrheic Dermatitis) Skin / Fungal

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Symptoms too severe / possible psoriasis | [OPEN] The scalp changes you described — including thick plaques, significant flaking extending to the face and chest, or involvement of multiple body areas — are more consistent with psoriasis or a more complex form of seborrheic dermatitis that requires in-person evaluation. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Hair loss associated with scalp condition | [OPEN] Significant hair loss occurring alongside your scalp condition may indicate a separate or related dermatological condition that requires in-person evaluation by a dermatologist. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy | [OPEN] You were recently prescribed prescription antifungal treatment for this condition. It is too soon to prescribe again. Please complete your current treatment and contact us if symptoms do not improve. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — no substitution | [OPEN] Based on your current medications, I am unable to safely prescribe the antifungal shampoo formulations available for this condition without a risk of significant interaction. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Symptoms inconsistent with diagnosis | [OPEN] Your description of the scalp condition is not fully consistent with typical seborrheic dermatitis. I recommend in-person evaluation to confirm the diagnosis before treatment. [PCP/UC] [REPLY] [CLOSE] |

### Eczema (Atopic Dermatitis) Skin Conditions

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Symptoms too severe / infected eczema | [OPEN] The extent or severity of the eczema flare you described — including widespread involvement, possible skin infection (warmth, crusting, pus, or fever) — is beyond what can be safely managed through an asynchronous platform. [PCP/UC] [911] [REPLY] [CLOSE] |
| 2 | Systemic treatment required | [OPEN] Based on your symptom severity and prior treatment history, you may need systemic therapy (oral steroids, biologics such as dupilumab, or immunosuppressants) that requires in-person evaluation and monitoring. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — too soon | [OPEN] You were recently prescribed treatment for eczema. It is too soon to prescribe an additional course of steroids. Long-term or frequent use of topical corticosteroids requires monitoring. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — no safe substitution | [OPEN] Based on your current medications and medical history, I am unable to prescribe the topical steroid or non-steroidal options available for eczema without risk of complications. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Photo required for treatment selection | [OPEN] I was unable to complete a full clinical assessment of your eczema without a clear photo of the affected area. Please resubmit your visit with photos and I will complete my review. [REPLY] [CLOSE] |
| 6 | Facial involvement — requires careful assessment | [OPEN] Eczema involving the face, especially near the eyes, requires careful selection of treatment strength to avoid skin thinning and other complications. I recommend an in-person evaluation to determine the safest treatment option for this area. [PCP/UC] [REPLY] [CLOSE] |

### Eyelash Growth (Bimatoprost) Cosmetic & Wellness

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Active eye condition / recent eye surgery | [OPEN] Bimatoprost is not appropriate for patients with active eye infections, inflammation, or recent ocular surgery. Based on your intake form, I am unable to safely prescribe this treatment at this time. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Pregnant or breastfeeding | [OPEN] Bimatoprost is not recommended during pregnancy or breastfeeding due to insufficient safety data. I am unable to prescribe this treatment at this time. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy | [OPEN] You were recently prescribed bimatoprost. Your current prescription should still be active. If you need a refill, please contact us and we can process that. I am unable to issue a new prescription at this time. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — glaucoma medications | [OPEN] You are currently using prescription eye drops for glaucoma or another eye condition. Adding bimatoprost may alter intraocular pressure in an unpredictable way. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Patient under 18 | [OPEN] Eyelash growth treatment is available only to individuals 18 years of age and older. I am unable to prescribe this treatment. [REPLY] [CLOSE] |

### Excessive Sweating (Hyperhidrosis) Cosmetic & Wellness

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Symptoms suggest secondary hyperhidrosis | [OPEN] Excessive sweating that is generalized (affects the whole body), occurs primarily at night, or has developed recently may be a symptom of an underlying condition such as thyroid disease, diabetes, infection, or malignancy. I recommend in-person evaluation to rule out a secondary cause before treating. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Skin breakdown or infection at treatment site | [OPEN] Based on your intake form, there is skin breakdown, rash, or possible infection in the area where prescription antiperspirant would be applied. Treatment cannot proceed until the skin has healed. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — too soon | [OPEN] You were recently prescribed prescription-strength antiperspirant for this condition. It is too soon to prescribe again. Please continue using your current prescription as directed and allow 4 to 6 weeks for full effect before reassessing. [REPLY] [CLOSE] |
| 4 | Botulinum toxin or iontophoresis indicated | [OPEN] Based on the severity and location of your hyperhidrosis and your prior treatment history, you may benefit from botulinum toxin injections or iontophoresis — treatments that are not available through this platform and require in-person administration. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Symptoms inconsistent with primary hyperhidrosis | [OPEN] Your description of sweating pattern does not fully match primary focal hyperhidrosis. [PCP/UC] [REPLY] [CLOSE] |

### Facial Acne Skin Conditions

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Isotretinoin indicated — beyond platform scope | [OPEN] Based on your description of severe, nodular, or cystic acne, or a history of significant scarring, you may be a candidate for isotretinoin (Accutane). This medication requires enrollment in a federal monitoring program (iPLEDGE), monthly blood work, and in-person oversight that is not available through this platform. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Pregnant or planning pregnancy — isotretinoin risk | [OPEN] Retinoid medications — including topical tretinoin — carry teratogenic risk. If you are pregnant, breastfeeding, or may become pregnant, I am unable to prescribe these medications safely. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — too soon | [OPEN] You were recently prescribed acne treatment. It is too soon to issue a new or additional prescription. Topical retinoids and antibiotics take 8 to 12 weeks to show full effect. Please continue your current regimen and resubmit if you have not seen improvement after 3 months. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — oral antibiotic contraindicated | [OPEN] Based on your current medications, I am unable to safely add an oral antibiotic for acne treatment without a risk of interaction or adverse effect. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Allergy to all available agents | [OPEN] You have reported allergies to tetracyclines, clindamycin, and sulfa medications — the antibiotic options available for acne through this platform. Topical treatment only may not be sufficient. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Photo required for assessment | [OPEN] I was not able to complete my assessment without a clear photo of the affected skin. Please resubmit with photos and I will complete my review. [REPLY] [CLOSE] |
| 7 | Hormonal acne — additional evaluation needed | [OPEN] Your acne pattern — including distribution, cycle-related flares, and other symptoms — suggests a hormonal component that may benefit from evaluation by your gynecologist or primary care physician before or alongside topical treatment. [PCP/UC] [REPLY] [CLOSE] |

### Facial Wrinkles (Retinoids) Cosmetic & Wellness

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Pregnant or breastfeeding | [OPEN] Topical retinoids are contraindicated during pregnancy and breastfeeding. I am unable to prescribe this treatment at this time. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Severe skin sensitivity / rosacea overlap | [OPEN] Your skin history — including significant sensitivity, rosacea, or active inflammation — means that retinoid treatment must be introduced very carefully and may need to be managed in person with a dermatologist. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — too soon | [OPEN] You were recently prescribed a topical retinoid. This prescription should still be active. Retinoids take 3 to 6 months to show visible results. Please continue using your current prescription as directed. If you need a refill, contact us directly. [REPLY] [CLOSE] |
| 4 | Patient under 18 | [OPEN] Anti-aging retinoid therapy is available to individuals 18 years of age and older only. [REPLY] [CLOSE] |
| 5 | No medical indication — cosmetic concern only | [OPEN] At this time I am not able to prescribe treatment through this visit. [PCP/UC] [REPLY] [CLOSE] |

### Flight Anxiety Travel Health / Mental Health

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | History of significant psychiatric condition | [OPEN] Based on your history of a serious psychiatric condition, prescribing anxiolytic medications for situational anxiety requires in-person evaluation by your mental health provider to ensure safe and appropriate treatment. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Drug-drug interaction — no safe substitution | [OPEN] Based on your current medications — including opioids, other benzodiazepines, CNS depressants, or MAO inhibitors — I am unable to safely prescribe anxiolytic medication for flight anxiety. The combination poses a significant risk of respiratory depression. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Substance use history | [OPEN] Given your history of substance use or dependence, I am unable to prescribe benzodiazepine or other controlled medications for flight anxiety through this platform. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Duplicate therapy — active prescription | [OPEN] You have an active prescription for anxiety medication. I am unable to prescribe an additional or overlapping prescription. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Pregnancy or breastfeeding | [OPEN] Medications used for flight anxiety are not safe during pregnancy or breastfeeding. I am unable to prescribe them at this time. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Severe phobia — behavioral therapy indicated | [OPEN] The level of flight anxiety you described may benefit most from cognitive behavioral therapy (CBT) or exposure therapy in addition to or instead of medication. I recommend discussing this with a mental health provider. [PCP/UC] [REPLY] [CLOSE] |
| 7 | First flight in over 12 months — single dose appropriate — approved | NOTE TO PHYSICIAN: This row is a reminder, not a rejection. Single-dose anxiolytic for infrequent flyers is appropriate. Do not send this as a rejection. |

### Genital Herpes — Acute Treatment Infections & Outbreaks

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | First outbreak — in-person evaluation strongly preferred | [OPEN] If this is your first herpes outbreak, I strongly recommend in-person evaluation. A swab of the active lesion provides the most accurate diagnosis and allows for type confirmation (HSV-1 vs. HSV-2), which guides long-term management. I can treat you today, but please follow up in person when possible. [REPLY] [CLOSE] |
| 2 | Symptoms too severe / systemic involvement | [OPEN] You described symptoms beyond a typical genital herpes outbreak — including fever, difficulty urinating, or severe neurological symptoms. This may represent a primary outbreak with systemic involvement or another serious condition requiring urgent in-person care. [911] [REPLY] [CLOSE] |
| 3 | Treatment window closed — lesions healed | [OPEN] Antiviral treatment is most effective within the first 72 hours of lesion onset. Based on your intake form, your lesions have already healed. Treatment at this stage is unlikely to provide meaningful benefit. If outbreaks are frequent, consider suppressive therapy. [REPLY] [CLOSE] |
| 4 | Duplicate therapy — too soon | [OPEN] You were recently prescribed antiviral treatment for a herpes outbreak. It is too soon to prescribe another course. If outbreaks are occurring more frequently than expected, please consider suppressive therapy by submitting a genital herpes prevention visit. [REPLY] [CLOSE] |
| 5 | Drug-drug interaction / kidney disease | [OPEN] Based on your kidney function history, standard doses of valacyclovir or acyclovir require adjustment that I cannot safely determine without recent laboratory values. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Suppressive therapy more appropriate | [OPEN] Given your outbreak frequency, daily suppressive therapy would provide better control than treating individual outbreaks. Please submit a visit for genital herpes suppressive therapy and I will evaluate you for a daily preventive prescription. [REPLY] [CLOSE] |

### Genital Herpes — Suppressive Therapy Infections & Outbreaks

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | No confirmed HSV diagnosis | [OPEN] Suppressive antiviral therapy requires a confirmed diagnosis of genital herpes, ideally with a positive HSV-2 blood test or a positive swab from a lesion. Based on your intake form, I am unable to confirm this history. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Drug-drug interaction / kidney disease | [OPEN] Based on your kidney function history or current medications, I am unable to safely prescribe daily antiviral therapy without recent blood work and an in-person evaluation to confirm appropriate dosing. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — already on suppression | [OPEN] You are already on a daily suppressive antiviral regimen. I cannot issue an overlapping prescription. If you need a refill, please contact us directly. [REPLY] [CLOSE] |
| 4 | Insufficient outbreak frequency | [OPEN] Daily suppressive therapy is typically recommended for patients with six or more outbreaks per year, or for those with an HIV-negative partner. Based on your history, your outbreak frequency may not yet meet this threshold. I recommend treating individual outbreaks for now and resubmitting if frequency increases. [REPLY] [CLOSE] |
| 5 | Pregnancy — specialist care required | [OPEN] Herpes suppressive therapy during pregnancy requires management by your OB/GYN, as dosing and timing are specifically guided by your gestational age and delivery plan. [PCP/UC] [REPLY] [CLOSE] |

### Halitosis (Bad Breath) Oral Health

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Systemic cause suspected | [OPEN] Chronic bad breath that does not respond to oral hygiene measures may be caused by an underlying systemic condition including GERD, liver disease, kidney disease, diabetes, or a respiratory condition. I recommend in-person evaluation with your primary care physician. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Dental cause — dental referral required | [OPEN] Based on your responses, the most likely cause of your bad breath is a dental or gum condition such as gum disease, dental decay, or a dental abscess. This requires evaluation by a dentist, not prescription medication. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy | [OPEN] You were recently prescribed treatment for this condition. It is too soon to prescribe again. Please complete your current course of treatment and contact us if symptoms persist. [REPLY] [CLOSE] |
| 4 | Lifestyle and oral hygiene measures first | [OPEN] Based on your responses, your halitosis is likely related to diet, tobacco use, dry mouth, or oral hygiene. I recommend starting with the lifestyle measures discussed in your intake before prescription therapy is initiated. Please resubmit if symptoms persist after 4 weeks of consistent oral hygiene. [REPLY] [CLOSE] |

### Heartburn / GERD Digestive & GI

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Alarm symptoms — requires urgent evaluation | [OPEN] You described symptoms that require urgent in-person evaluation before treatment — including difficulty swallowing, unintentional weight loss, vomiting blood, black or tarry stools, or chest pain. These may indicate a more serious condition. [PCP/UC] [911] [REPLY] [CLOSE] |
| 2 | Symptoms not relieved by appropriate therapy — further workup needed | [OPEN] Your symptoms have persisted despite prior treatment with prescription acid-reducing medications. This pattern requires endoscopic evaluation to rule out Barrett's esophagus, erosive esophagitis, or another condition. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — too soon | [OPEN] You were recently prescribed a proton pump inhibitor or H2 blocker for this condition. It is too soon to prescribe again. If symptoms are not controlled on your current medication, please contact us and we can reassess. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — PPI contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe a proton pump inhibitor or H2 blocker. PPIs interact significantly with clopidogrel and certain other medications. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Lifestyle modification needed first | [OPEN] Based on your intake form, the most effective first step for your heartburn symptoms is lifestyle modification — including avoiding trigger foods, eating smaller meals, not eating within 3 hours of lying down, elevating the head of the bed, and reducing alcohol and caffeine. Please try these measures for 2 weeks and resubmit if symptoms persist. [REPLY] [CLOSE] |
| 6 | Chest pain — rule out cardiac cause first | [OPEN] Chest discomfort or pressure must be evaluated for a cardiac cause before being attributed to GERD. [911] [REPLY] [CLOSE] |

### Hemorrhoids Digestive & GI

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Rectal bleeding — requires evaluation | [OPEN] Rectal bleeding should be evaluated in person to confirm the source before treatment is prescribed. While hemorrhoids are common, rectal bleeding can also be caused by anal fissures, inflammatory bowel disease, or in rare cases colorectal cancer. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Symptoms too severe / prolapsed hemorrhoids | [OPEN] The severity and nature of your symptoms — including prolapse, inability to reduce hemorrhoids manually, or significant bleeding — requires in-person evaluation by a gastroenterologist or colorectal surgeon. Medical management through this platform is unlikely to be sufficient. [PCP/UC] [REPLY] [CLOSE] |
| 3 | No prior diagnosis confirmed | [OPEN] Ecura treats hemorrhoid symptoms in patients who have been previously diagnosed by a physician. Based on your intake form, you have not had a prior confirmed diagnosis. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Duplicate therapy — too soon | [OPEN] You were recently prescribed treatment for hemorrhoids. Please complete your current course and allow adequate time to assess response before requesting a new prescription. [REPLY] [CLOSE] |
| 5 | Steroid contraindicated — diabetes / skin atrophy history | [OPEN] Based on your medical history, I am unable to safely prescribe topical corticosteroid preparations for this condition. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Procedural intervention indicated | [OPEN] Based on the severity of your hemorrhoids, you may benefit from a procedural treatment such as rubber band ligation or sclerotherapy that is not available through this platform. [PCP/UC] [REPLY] [CLOSE] |

### Influenza Exposure Prophylaxis Allergy & Respiratory

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Exposure window exceeded — prophylaxis no longer effective | [OPEN] Antiviral prophylaxis for influenza is most effective when started within 48 hours of exposure. Based on your intake form, the exposure occurred more than 48 hours ago. Prophylaxis at this point is unlikely to be effective. Please monitor for symptoms and contact us if you develop fever, body aches, or respiratory symptoms. [REPLY] [CLOSE] |
| 2 | Drug-drug interaction — no substitution | [OPEN] Based on your current medications, I am unable to safely prescribe oseltamivir (Tamiflu) or baloxavir (Xofluza) for influenza prophylaxis. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Symptoms already present — treatment visit needed | [OPEN] You reported that you are already experiencing influenza symptoms. This is no longer a prophylaxis situation — you need treatment, not prevention. Please resubmit your visit as an influenza treatment request. [REPLY] [CLOSE] |
| 4 | Duplicate therapy — already on prophylaxis | [OPEN] You are currently on an influenza prophylaxis course. I cannot prescribe an overlapping prescription. [REPLY] [CLOSE] |
| 5 | Allergy to all available agents | [OPEN] Based on your reported allergies, I am unable to prescribe any of the available antiviral agents for influenza prophylaxis. [PCP/UC] [REPLY] [CLOSE] |
| 6 | High-risk patient — in-person evaluation preferred | [OPEN] Given your underlying medical conditions, I recommend in-person evaluation with your primary care physician for influenza prophylaxis and monitoring. [PCP/UC] [REPLY] [CLOSE] |

### Intertrigo Skin Conditions

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Symptoms too severe / possible cellulitis | [OPEN] The redness, warmth, and swelling you described has spread beyond a typical skin fold area and may represent a bacterial skin infection (cellulitis) rather than uncomplicated intertrigo. [PCP/UC] [911] [REPLY] [CLOSE] |
| 2 | Candidal intertrigo in diabetic patient — complex | [OPEN] Fungal skin fold infections in patients with diabetes can be more severe and may require closer monitoring and longer treatment courses. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — too soon | [OPEN] You were recently prescribed treatment for intertrigo. It is too soon to prescribe again. Please complete your current treatment and allow 2 to 4 weeks for a full response. [REPLY] [CLOSE] |
| 4 | Photo required | [OPEN] I was unable to fully assess your skin condition without a clear photo of the affected area. Please resubmit with photos and I will complete my review. [REPLY] [CLOSE] |
| 5 | Symptoms inconsistent — possible psoriasis or contact dermatitis | [OPEN] Your description of the rash is not fully consistent with typical intertrigo. The presentation may be more consistent with inverse psoriasis, contact dermatitis, or another skin condition requiring in-person examination. [PCP/UC] [REPLY] [CLOSE] |

### Jock Itch (Tinea Cruris) Fungal Infections

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Symptoms too severe / possible cellulitis | [OPEN] The extent of redness, swelling, or pain you described is beyond typical jock itch and may indicate a secondary bacterial infection or cellulitis. [PCP/UC] [911] [REPLY] [CLOSE] |
| 2 | Duplicate therapy | [OPEN] You were recently prescribed antifungal treatment for this condition. Please complete your current treatment before requesting another prescription. [REPLY] [CLOSE] |
| 3 | Drug-drug interaction — oral antifungal contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe oral antifungal therapy. Oral antifungals have significant interactions with several of your current medications including statins, anticoagulants, and certain heart medications. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Scrotal or penile involvement — requires in-person exam | [OPEN] Fungal infection involving the scrotum or penis requires in-person evaluation to confirm the diagnosis and rule out other conditions. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Symptoms inconsistent — possible psoriasis | [OPEN] Your description is not fully consistent with fungal jock itch. The presentation may represent inverse psoriasis, contact dermatitis, or another condition requiring in-person examination. [PCP/UC] [REPLY] [CLOSE] |

### Keratosis Pilaris Skin Conditions

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Pregnant or breastfeeding — retinoid contraindicated | [OPEN] Topical retinoids are not recommended during pregnancy or breastfeeding. I am unable to prescribe retinoid therapy at this time. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Symptoms inconsistent with KP | [OPEN] Your skin description is not fully consistent with keratosis pilaris. The pattern you describe may represent folliculitis, milia, or another skin condition requiring in-person evaluation. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — too soon | [OPEN] You were recently prescribed treatment for keratosis pilaris. Results from retinoid and exfoliant therapy take 8 to 12 weeks to become visible. Please continue your current regimen before requesting a new prescription. [REPLY] [CLOSE] |
| 4 | Facial application note | [OPEN] Keratosis pilaris on the face (specifically the cheeks) requires careful selection of treatment strength to avoid irritation. If your KP is on the cheeks, I am adjusting your prescription accordingly. [REPLY] [CLOSE] |

### Lice (Pediculosis) Infections & Outbreaks

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Treatment-resistant lice — prescription oral therapy needed | [OPEN] Based on your prior treatment history, you may have lice resistant to standard topical permethrin or pyrethrin products. Treatment-resistant lice require oral ivermectin or prescription malathion lotion, which I can prescribe. However, if two rounds of prescription treatment have failed, in-person evaluation may be needed. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Pregnant / breastfeeding — limited safe options | [OPEN] Most prescription lice treatments are not recommended during pregnancy or breastfeeding. Management requires in-person evaluation with your OB/GYN or midwife to determine the safest treatment. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — active treatment in progress | [OPEN] You are currently within the treatment window for lice. The second treatment application should occur 7 to 10 days after the first. Please complete the full treatment course before requesting a new prescription. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — oral ivermectin contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe oral ivermectin for lice treatment. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Household contacts must also be treated | [OPEN] Effective lice treatment requires that all household contacts and close contacts be treated simultaneously. If household members are not treated, reinfestation is very likely. Please ensure all contacts are treated before resubmitting if symptoms recur. [REPLY] [CLOSE] |

### Male Pattern Baldness Men's Health

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Patchy or sudden hair loss — alopecia areata suspected | [OPEN] The pattern of hair loss you described — patchy, sudden, or involving non-scalp areas — is not consistent with male pattern baldness. This may represent alopecia areata, tinea capitis, or another condition requiring in-person evaluation and possibly blood work. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Prostate cancer — finasteride contraindicated | [OPEN] Finasteride is not appropriate for patients with a history of or active prostate cancer. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Fertility concern — finasteride risk | [OPEN] Finasteride can reduce sperm count and may affect fertility. If you are actively trying to conceive, I am unable to prescribe finasteride at this time. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Liver disease — finasteride contraindicated | [OPEN] Finasteride is metabolized by the liver and is contraindicated in patients with significant liver disease. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Duplicate therapy — active prescriptions | [OPEN] You have active prescriptions for finasteride and/or minoxidil. I am unable to issue a new prescription at this time. Please contact us when a refill is needed. [REPLY] [CLOSE] |
| 6 | Psychiatric side effects reported — counseling needed | [OPEN] You have reported symptoms of depression, anxiety, or sexual dysfunction that may be related to finasteride. I recommend stopping finasteride and discussing these symptoms with your primary care physician or a mental health provider before restarting. [REPLY] [CLOSE] |
| 7 | Hormone disorder — further workup needed | [OPEN] Hair loss in the context of a hormonal disorder (thyroid disease, adrenal conditions, or hypogonadism) requires blood work to identify and address the underlying cause. [PCP/UC] [REPLY] [CLOSE] |

### Melasma Cosmetic & Wellness / Skin

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Pregnant or breastfeeding — hydroquinone / tretinoin contraindicated | [OPEN] Hydroquinone, tretinoin, and azelaic acid at prescription strength are not recommended during pregnancy or breastfeeding. I am unable to prescribe treatment at this time. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Photo required — cannot assess without image | [OPEN] Assessment and treatment selection for melasma requires a photo of the affected area to confirm the diagnosis and assess severity. Please resubmit with clear, well-lit photos of the affected skin. [REPLY] [CLOSE] |
| 3 | Duplicate therapy — too soon | [OPEN] You were recently prescribed melasma treatment. Prescription lightening agents require 8 to 12 weeks of consistent use to show results. Please continue your current regimen before requesting a new prescription. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — tretinoin contraindicated | [OPEN] Based on your skin sensitivity history or current topical regimen, I am adjusting your treatment to avoid the tretinoin component. Resubmit for a revised prescription recommendation. [REPLY] [CLOSE] |
| 5 | Sun protection is essential — treatment cannot work without it | [OPEN] Melasma treatment will not be effective without consistent broad-spectrum sunscreen use (SPF 30 or higher) every day. Based on your intake form, please ensure daily sunscreen use is in place before starting or continuing prescription therapy. [REPLY] [CLOSE] |
| 6 | Diagnosis uncertain — possible post-inflammatory hyperpigmentation | [OPEN] Your skin description may be more consistent with post-inflammatory hyperpigmentation (PIH) than classic melasma. Treatment is similar but the underlying cause affects long-term management. [PCP/UC] [REPLY] [CLOSE] |

### Menstrual Cramps (Dysmenorrhea) Women's Health

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Endometriosis or secondary dysmenorrhea suspected | [OPEN] The severity and pattern of your menstrual pain — including pain outside of your period, pain with intercourse, or significant worsening over time — may suggest endometriosis or another secondary cause of dysmenorrhea that requires in-person evaluation. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Pregnant — NSAIDs contraindicated | [OPEN] NSAIDs are not safe to use during pregnancy. If you are pregnant or may be pregnant, I am unable to prescribe this treatment. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Drug-drug interaction — NSAID contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe prescription NSAID therapy. NSAIDs interact significantly with blood thinners, ACE inhibitors, and certain kidney medications. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Allergy to all NSAID options | [OPEN] Based on your reported NSAID allergy, I am unable to prescribe the standard treatments available for menstrual cramps. [PCP/UC] [REPLY] [CLOSE] |
| 5 | History of peptic ulcer disease / GI bleed | [OPEN] Your history of peptic ulcer disease or GI bleeding means that NSAID therapy requires careful co-prescribing with a stomach-protective agent. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Hormonal contraception may be more appropriate | [OPEN] For severe or recurring menstrual cramps, hormonal contraception (combined pill or IUD) is often the most effective long-term treatment. [PCP/UC] [REPLY] [CLOSE] |

### Motion Sickness Travel Health

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Pregnant — scopolamine patch contraindicated | [OPEN] The scopolamine transdermal patch is not recommended during pregnancy. I am unable to prescribe it at this time. Over-the-counter options such as dimenhydrinate (Dramamine) may be discussed with your OB/GYN. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Drug-drug interaction — anticholinergic overload | [OPEN] Based on your current medications — which include other anticholinergic drugs, sedatives, or antihistamines — I am unable to safely add scopolamine or promethazine without a significant risk of excessive sedation or anticholinergic toxicity. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — active prescription | [OPEN] You have an active prescription for motion sickness medication. I cannot issue an overlapping prescription. Contact us if you need a refill. [REPLY] [CLOSE] |
| 4 | Narrow-angle glaucoma — anticholinergics contraindicated | [OPEN] Anticholinergic medications such as scopolamine are contraindicated in patients with narrow-angle glaucoma. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Urinary retention history — anticholinergics contraindicated | [OPEN] Your history of urinary retention means I am unable to safely prescribe anticholinergic medications for motion sickness. [PCP/UC] [REPLY] [CLOSE] |
| 6 | OTC therapy recommended first | [OPEN] Based on your description, over-the-counter dimenhydrinate (Dramamine) or meclizine may adequately control your motion sickness symptoms. I recommend trying an OTC option first. If symptoms persist or are severe enough to require prescription therapy, please resubmit. [REPLY] [CLOSE] |

### Nail Fungus (Onychomycosis) Fungal Infections

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Liver disease — oral antifungal contraindicated | [OPEN] Oral antifungal medications for nail fungus (terbinafine, itraconazole) are metabolized by the liver and are contraindicated in patients with active liver disease. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Drug-drug interaction — terbinafine contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe terbinafine. It significantly inhibits liver enzymes and interacts with several of your current medications including antidepressants and antiarrhythmics. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Drug-drug interaction — itraconazole contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe itraconazole. It interacts significantly with statins, calcium channel blockers, and several other medications. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Lab work required before prescribing | [OPEN] Oral antifungal therapy for nail fungus requires a baseline liver function test before starting treatment. I am unable to prescribe without confirmation of normal liver function. Please have blood work done with your primary care provider and resubmit with results. [REPLY] [CLOSE] |
| 5 | Duplicate therapy — active treatment | [OPEN] You are currently within a treatment course for nail fungus. Oral antifungal treatment for nails requires 6 weeks (fingernails) to 12 weeks (toenails) to complete. Please finish your current course. [REPLY] [CLOSE] |
| 6 | Photo required for assessment | [OPEN] Assessment of nail fungus requires a clear photo of the affected nail. Please resubmit with photos. [REPLY] [CLOSE] |
| 7 | Mild / single nail — topical therapy more appropriate | [OPEN] Based on the mild severity and limited nail involvement you described, a topical antifungal (ciclopirox or efinaconazole nail lacquer) may be more appropriate than systemic therapy. I am prescribing topical treatment. Please note that topical therapy is slower — 48 weeks for full nail regrowth. [REPLY] [CLOSE] |

### Nausea / Vomiting Digestive & GI

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Severe dehydration / unable to keep fluids down | [OPEN] Based on your description of persistent vomiting, inability to keep fluids down, or signs of dehydration, you require in-person or emergency evaluation. Oral antiemetics may not be effective if you cannot keep them down, and IV hydration may be needed. [911] [REPLY] [CLOSE] |
| 2 | Alarm symptoms — possible bowel obstruction or appendicitis | [OPEN] The combination of severe abdominal pain and vomiting you described requires urgent in-person evaluation to rule out a bowel obstruction, appendicitis, or other surgical emergency. [911] [REPLY] [CLOSE] |
| 3 | Pregnant — antiemetics require OB guidance | [OPEN] Nausea and vomiting in pregnancy (morning sickness) requires management with guidance from your OB/GYN, as medication choice and dosing are specific to pregnancy. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — promethazine / ondansetron contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe the standard antiemetic options. [PCP/UC] [REPLY] [CLOSE] |
| 5 | QT prolongation risk — ondansetron contraindicated | [OPEN] Based on your cardiac history or current medications that affect heart rhythm, ondansetron is contraindicated due to the risk of QT interval prolongation. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Cause unclear — further evaluation needed | [OPEN] Persistent or recurrent nausea and vomiting without an obvious cause requires in-person evaluation to identify the underlying condition before initiating antiemetic therapy. [PCP/UC] [REPLY] [CLOSE] |

### Perioral Dermatitis (Periorificial Dermatitis) Skin Conditions

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Pregnant — tetracycline antibiotics contraindicated | [OPEN] Oral tetracycline antibiotics (doxycycline, minocycline) are contraindicated during pregnancy. I am unable to prescribe them at this time. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Symptoms too severe / scarring concern | [OPEN] The severity of your perioral dermatitis — including papules that are extensive, painful, or leaving marks — may benefit from in-person dermatology evaluation for stronger or combined therapy. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — too soon | [OPEN] You were recently prescribed treatment for perioral dermatitis. Results typically take 8 to 12 weeks. Please continue your current regimen. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — tetracycline contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe oral tetracycline antibiotics for this condition. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Allergy to both antibiotic options | [OPEN] Based on your reported allergies to tetracycline and metronidazole, I am unable to prescribe the standard antibiotic treatment options for perioral dermatitis. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Photo required | [OPEN] I was unable to confirm the diagnosis without a photo of the affected area. Please resubmit with a clear photo of the rash around your mouth, nose, or eyes. [REPLY] [CLOSE] |
| 7 | Topical steroid rebound — stop steroids first | [OPEN] Perioral dermatitis is commonly caused or worsened by topical steroid use. If you are currently using any topical steroid on your face, it must be stopped before treatment can be effective. I am prescribing treatment but please discontinue any facial steroid immediately. [REPLY] [CLOSE] |

### Poison Ivy (Contact Dermatitis) Skin Conditions

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Severe reaction — systemic involvement | [OPEN] The widespread rash, significant facial or genital involvement, or breathing difficulty you described indicates a severe allergic reaction requiring urgent in-person or emergency evaluation. Oral steroids alone may not be sufficient. [911] [REPLY] [CLOSE] |
| 2 | Eye involvement — ophthalmology referral needed | [OPEN] Poison ivy exposure involving the eyes requires urgent evaluation by an ophthalmologist to prevent corneal damage. [911] [REPLY] [CLOSE] |
| 3 | Secondary skin infection | [OPEN] Based on your description of warmth, pus, crusting, or fever, the affected area may have developed a secondary bacterial infection that requires in-person evaluation and targeted antibiotic treatment. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — systemic steroids contraindicated | [OPEN] Based on your medical history, I am unable to safely prescribe oral corticosteroids for your reaction. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Diabetes — steroid-induced hyperglycemia risk | [OPEN] Oral corticosteroids can significantly raise blood sugar levels in diabetic patients. I will prescribe treatment with this in mind and recommend close blood sugar monitoring. If you are unable to monitor your blood sugar, please see your physician in person. [REPLY] [CLOSE] |
| 6 | Reaction mild — topical steroids only, no systemic therapy needed | [OPEN] Based on your description, your poison ivy reaction appears mild and localized. I am prescribing a topical corticosteroid rather than oral steroids. If your rash worsens or spreads significantly over the next 48 hours, please resubmit or seek in-person care. [REPLY] [CLOSE] |

### Premature Ejaculation Men's Health

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Drug-drug interaction — SSRI / serotonin syndrome risk | [OPEN] Based on your current antidepressant or other serotonergic medications, I am unable to safely prescribe additional serotonergic therapy for premature ejaculation without risk of serotonin syndrome. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Cardiovascular contraindication — lidocaine topical | [OPEN] Based on your cardiac history, I am unable to safely prescribe topical lidocaine for this condition. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy | [OPEN] You have an active prescription for this condition. I am unable to issue an overlapping prescription. Contact us when a refill is needed. [REPLY] [CLOSE] |
| 4 | Psychological component significant — counseling indicated | [OPEN] Based on your intake form, a significant psychological or relationship component appears to be contributing to premature ejaculation. Medication alone may have limited effectiveness. I recommend speaking with a sex therapist or mental health provider alongside or before medication therapy. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Patient under 18 | [OPEN] Ecura Health services are available to individuals 18 years of age and older. I am unable to prescribe treatment for patients under 18. [REPLY] [CLOSE] |

### Razor Bumps (Pseudofolliculitis Barbae) Skin Conditions

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Active infection / folliculitis | [OPEN] Based on your description of pus-filled bumps, warmth, and spreading redness, your skin may have developed a bacterial folliculitis rather than simple razor bumps. This requires in-person evaluation and targeted antibiotic treatment. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Pregnant — tretinoin contraindicated | [OPEN] Topical retinoids are contraindicated during pregnancy. I am unable to prescribe this treatment at this time. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — too soon | [OPEN] You were recently prescribed treatment for razor bumps. Results from retinoid and anti-inflammatory therapy take 8 to 12 weeks. Please continue your current regimen before requesting a new prescription. [REPLY] [CLOSE] |
| 4 | Photo required | [OPEN] I was unable to complete my assessment without a photo of the affected area. Please resubmit with clear, well-lit photos. [REPLY] [CLOSE] |
| 5 | Shaving technique modification essential | [OPEN] Effective treatment of razor bumps requires changes to shaving technique in addition to prescription therapy — including shaving in the direction of hair growth, using a single-blade razor, moisturizing beforehand, and considering hair removal alternatives. Prescription treatment without these changes will have limited effect. [REPLY] [CLOSE] |

### Ringworm (Tinea Corporis) Fungal Infections

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Extensive involvement — systemic therapy needed | [OPEN] The widespread or severely extensive ringworm you described is beyond what topical antifungal therapy alone can effectively treat. Oral antifungal therapy is needed, and this requires consideration of drug interactions and liver function. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Tinea capitis (scalp) — requires oral therapy | [OPEN] Ringworm of the scalp (tinea capitis) cannot be treated effectively with topical antifungals alone. Oral therapy is required, along with antifungal shampoo. This requires in-person evaluation, especially in younger patients. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy | [OPEN] You were recently prescribed antifungal treatment for this condition. Please complete your current course before requesting a new prescription. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — oral antifungal contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe oral antifungal therapy for this condition. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Photo required | [OPEN] I need a photo of the affected area to confirm the diagnosis and select the appropriate treatment. Please resubmit with a clear photo. [REPLY] [CLOSE] |
| 6 | Diagnosis uncertain — possible psoriasis or eczema | [OPEN] Your description of the rash is not fully consistent with ringworm. A ring-shaped rash can also represent eczema, psoriasis, granuloma annulare, or other conditions. [PCP/UC] [REPLY] [CLOSE] |

### Rosacea Skin Conditions

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Ocular rosacea — ophthalmology referral needed | [OPEN] You described eye redness, irritation, or vision changes associated with your rosacea. Ocular rosacea requires evaluation by an ophthalmologist. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Rhinophyma — requires procedural treatment | [OPEN] The nasal skin thickening you described (rhinophyma) is a form of rosacea that does not respond to topical or oral medications and requires procedural treatment by a dermatologist. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — too soon | [OPEN] You were recently prescribed rosacea treatment. Results from topical and oral therapy take 8 to 12 weeks. Please continue your current regimen. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — tetracycline contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe doxycycline or other oral tetracycline antibiotics for rosacea. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Photo required | [OPEN] A photo of the affected area is needed to assess the type and severity of your rosacea and select the most appropriate treatment. Please resubmit with photos. [REPLY] [CLOSE] |
| 6 | Symptoms inconsistent — possible seborrheic dermatitis or lupus | [OPEN] Your description of facial redness and rash is not fully consistent with typical rosacea. The malar (butterfly) pattern may suggest lupus, or the presentation may represent seborrheic dermatitis. [PCP/UC] [REPLY] [CLOSE] |

### Scabies Infections & Outbreaks

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Crusted (Norwegian) scabies suspected — high-risk | [OPEN] Based on your description of widespread, thick, crusted rash with intense itching, you may have crusted scabies — a highly contagious and more severe form that requires in-person evaluation and oral ivermectin along with topical therapy. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Infant or very young child — pediatric care required | [OPEN] Treatment of scabies in young children requires pediatric supervision. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — within treatment window | [OPEN] You are within the treatment window for scabies. The full treatment cycle — including re-treatment at 7 to 14 days — must be completed before reassessing. Please contact us if you are still having symptoms 2 weeks after completing the second application. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — ivermectin contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe oral ivermectin for scabies treatment. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Household contacts MUST be treated simultaneously | [OPEN] Effective scabies treatment requires that all household members and close contacts be treated at the same time — even if they do not have symptoms. Failure to treat all contacts simultaneously will result in reinfestation. Please ensure all contacts are treated with the same regimen. [REPLY] [CLOSE] |
| 6 | Diagnosis uncertain — possible eczema or contact dermatitis | [OPEN] Your description of the rash is not fully consistent with typical scabies. [PCP/UC] [REPLY] [CLOSE] |

### Seasonal Allergies (Allergic Rhinitis) Allergy & Respiratory

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Possible anaphylaxis history — allergy specialist required | [OPEN] Given your history of severe allergic reactions or anaphylaxis, allergy management requires in-person evaluation with an allergist/immunologist. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Symptoms suggest asthma or lower respiratory involvement | [OPEN] You described symptoms including wheezing, chest tightness, or shortness of breath along with nasal symptoms. This may indicate allergic asthma or another respiratory condition requiring in-person pulmonary evaluation. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — active prescriptions | [OPEN] You have active prescriptions for allergy medications. I am unable to issue overlapping prescriptions. If you need a refill, please contact us directly. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — antihistamine / sedative risk | [OPEN] Based on your current medications including benzodiazepines, opioids, or other CNS depressants, I am unable to safely add a sedating antihistamine. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Immunotherapy indicated — allergist referral | [OPEN] Based on your severe or year-round allergy symptoms and limited response to medications, allergen immunotherapy (allergy shots or sublingual drops) may provide better long-term control. I recommend evaluation with an allergist. [PCP/UC] [REPLY] [CLOSE] |
| 6 | OTC therapy not yet tried | [OPEN] Based on your intake form, you have not yet tried over-the-counter options such as loratadine, cetirizine, or fluticasone nasal spray. I recommend starting with these and resubmitting if they do not provide adequate relief. [REPLY] [CLOSE] |

### Shingles (Herpes Zoster) Infections & Outbreaks

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Treatment window exceeded — antivirals no longer effective | [OPEN] Antiviral treatment for shingles is most effective when started within 72 hours of rash onset. Based on your intake form, more than 72 hours have passed since your rash first appeared. Treatment at this stage may not meaningfully reduce symptom duration. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Eye involvement — ophthalmology emergency | [OPEN] Shingles involving the eye, forehead, or tip of the nose (herpes zoster ophthalmicus) is an ophthalmological emergency that can cause vision loss. [911] [REPLY] [CLOSE] |
| 3 | Ear involvement — Ramsay Hunt syndrome | [OPEN] Shingles involving the ear canal, ear pain with facial weakness, or facial drooping may represent Ramsay Hunt syndrome — a serious complication requiring immediate in-person evaluation. [911] [REPLY] [CLOSE] |
| 4 | Disseminated shingles — immunocompromised | [OPEN] Widespread shingles rash extending beyond a single dermatome in an immunocompromised patient requires in-person or hospital evaluation for IV antiviral therapy. [911] [REPLY] [CLOSE] |
| 5 | Drug-drug interaction / kidney disease | [OPEN] Based on your kidney function or current medications, I am unable to safely prescribe standard doses of valacyclovir without recent laboratory values and dose adjustment. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Post-herpetic neuralgia — pain management needed | [OPEN] Based on your symptom timeline and severity, you may be developing or already have post-herpetic neuralgia (persistent nerve pain after shingles). This requires a separate evaluation and pain management approach beyond antiviral therapy. [PCP/UC] [REPLY] [CLOSE] |

### Smoking Cessation Allergy & Respiratory / Wellness

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Severe psychiatric history — varenicline requires caution | [OPEN] Varenicline (Chantix) carries a warning regarding neuropsychiatric events in patients with serious psychiatric conditions. Given your psychiatric history, I am unable to prescribe varenicline through this platform. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Seizure history — bupropion contraindicated | [OPEN] Bupropion is contraindicated in patients with a history of seizures. I am unable to prescribe it for smoking cessation. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Eating disorder history — bupropion contraindicated | [OPEN] Bupropion is contraindicated in patients with a current or past eating disorder (anorexia or bulimia) due to increased seizure risk. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — bupropion / MAO inhibitor | [OPEN] Based on your current medications, I am unable to safely prescribe bupropion due to the risk of a serious interaction. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Duplicate therapy — active prescription | [OPEN] You have an active smoking cessation prescription. I am unable to issue an overlapping prescription. Contact us when a refill is needed. [REPLY] [CLOSE] |
| 6 | Pregnancy — NRT preferred, varenicline / bupropion contraindicated | [OPEN] Varenicline and bupropion are not recommended during pregnancy. Nicotine replacement therapy may be discussed with your OB/GYN. [PCP/UC] [REPLY] [CLOSE] |
| 7 | NRT recommended as first step | [OPEN] Based on your smoking history and preferences, I recommend starting with nicotine replacement therapy (patch, gum, or lozenge) available over the counter before adding prescription medication. Please resubmit if you would like to discuss adding prescription therapy alongside NRT. [REPLY] [CLOSE] |

### Sunburn / Mild Burn Skin Conditions

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Severe burn — second degree or extensive | [OPEN] The burn you described — including blistering, significant swelling, white or leathery skin, or burns covering a large body surface area — requires in-person or emergency evaluation. [911] [REPLY] [CLOSE] |
| 2 | Facial or hand burns — high-risk location | [OPEN] Burns involving the face, hands, feet, or genitals require in-person evaluation regardless of severity due to the risk of functional impairment and the need for close monitoring. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Signs of sunstroke / heat stroke | [OPEN] You described symptoms including confusion, absence of sweating, loss of consciousness, or a body temperature above 104°F — these are signs of heat stroke, which is a medical emergency. [911] [REPLY] [CLOSE] |
| 4 | Steroid contraindicated in infected burn | [OPEN] Based on your description of possible infection at the burn site (pus, increasing warmth, fever), I am unable to prescribe corticosteroid therapy until the infection has been evaluated and treated. [PCP/UC] [REPLY] [CLOSE] |
| 5 | OTC therapy appropriate — prescription not needed | [OPEN] Based on your description of a mild, localized sunburn without blistering, prescription treatment is unlikely to provide meaningful additional benefit over over-the-counter options such as aloe vera gel and ibuprofen. I recommend OTC care and sun avoidance during healing. [REPLY] [CLOSE] |

### Swimmer's Ear (Otitis Externa) ENT / Infections

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Perforated eardrum — ototoxic drops contraindicated | [OPEN] Certain antibiotic ear drops are contraindicated if you have a perforated eardrum due to the risk of inner ear damage. Based on your history of eardrum perforation or tympanostomy tubes, I am unable to prescribe standard ear drop therapy without specifying a safe non-ototoxic option. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Symptoms too severe — malignant otitis externa suspected | [OPEN] The severity of your ear pain — especially if accompanied by facial numbness, jaw pain, or visible soft tissue swelling — may indicate malignant otitis externa, a serious deep-tissue infection that requires in-person evaluation and IV antibiotics. This is especially concerning in diabetic patients. [PCP/UC] [911] [REPLY] [CLOSE] |
| 3 | Middle ear infection (otitis media) — different treatment required | [OPEN] Based on your symptoms, including ear fullness, hearing loss, or fever, you may have a middle ear infection rather than swimmer's ear. Middle ear infections require different treatment and evaluation. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Duplicate therapy | [OPEN] You were recently prescribed ear drops for this condition. Please complete your current course before requesting a new prescription. [REPLY] [CLOSE] |
| 5 | Drug-drug interaction / allergy to quinolone drops | [OPEN] Based on your reported antibiotic allergies, I am unable to safely prescribe the standard ciprofloxacin ear drops. [PCP/UC] [REPLY] [CLOSE] |
| 6 | OTC acidifying drops appropriate for mild case | [OPEN] Based on the mild severity of your symptoms, over-the-counter acidifying ear drops (Domeboro otic or white vinegar solution) may be an appropriate first step. Resubmit if symptoms do not improve within 48 hours or worsen. [REPLY] [CLOSE] |

### Thrush (Oral Candidiasis) Fungal Infections

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Esophageal involvement suspected | [OPEN] Pain or difficulty swallowing accompanying oral thrush may indicate the infection has spread to the esophagus (esophageal candidiasis). This requires in-person evaluation and systemic antifungal therapy rather than topical treatment. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Immunocompromised — requires higher-level evaluation | [OPEN] Given your immune status, oral thrush may be a sign of a more significant immune problem that requires in-person evaluation and workup. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — active treatment | [OPEN] You were recently prescribed antifungal treatment for oral thrush. Please complete your current course. [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — azole antifungal contraindicated | [OPEN] Based on your current medications, systemic azole antifungals interact significantly with several medications you are taking. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Underlying cause must be addressed | [OPEN] Recurrent oral thrush is often caused by an underlying condition such as poorly controlled diabetes, inhaled steroid use, dry mouth, or a weakened immune system. Treating each episode without addressing the underlying cause will lead to recurrence. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Denture-related — denture hygiene intervention needed | [OPEN] Thrush in denture wearers (denture stomatitis) requires antifungal treatment AND thorough denture cleaning and overnight soaking. Treatment without addressing denture hygiene will not resolve the infection. I will prescribe treatment but please soak your dentures in a dilute bleach or antifungal solution overnight as directed. [REPLY] [CLOSE] |

### Tinea Versicolor Fungal Infections

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Extensive involvement — systemic therapy needed | [OPEN] The widespread nature of your tinea versicolor makes topical therapy alone impractical. Oral fluconazole or itraconazole is more appropriate, but this requires consideration of drug interactions and liver function. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Drug-drug interaction — azole antifungal contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe oral azole antifungal therapy for this condition. Azoles interact significantly with several of your medications. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Duplicate therapy — maintenance therapy discussion | [OPEN] You were recently treated for tinea versicolor. Note that skin discoloration from tinea versicolor often takes months to fully resolve after the infection is cleared — the fungus may be gone even if the color changes remain. Contact us if you are unsure whether your current symptoms represent active infection or residual discoloration. [REPLY] [CLOSE] |
| 4 | Photo required | [OPEN] A photo of the affected area is helpful to confirm the diagnosis. Please resubmit with photos if available. [REPLY] [CLOSE] |
| 5 | Recurrence prevention counseling | [OPEN] Tinea versicolor commonly recurs, especially in hot or humid climates. After your treatment course is complete, monthly use of selenium sulfide or ketoconazole shampoo as a body wash may help prevent recurrence. [REPLY] [CLOSE] |

### Urinary Tract Infection (UTI) Women's Health

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Systemic symptoms — possible kidney infection (pyelonephritis) | [OPEN] You described symptoms including fever, chills, back or flank pain, nausea, or vomiting alongside your urinary symptoms. These may indicate the infection has spread to the kidneys. Kidney infections require in-person evaluation and may require intravenous antibiotics. [911] [REPLY] [CLOSE] |
| 2 | Pregnant patient | [OPEN] UTIs during pregnancy require in-person management with your OB/GYN. Treatment choice, duration, and monitoring are different during pregnancy, and untreated or inappropriately treated UTIs carry serious risks. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Male patient — requires urology evaluation | [OPEN] UTIs in male patients are considered complicated infections and require in-person evaluation to rule out prostatitis, structural abnormalities, or other underlying conditions. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Recurrent UTIs — beyond threshold for async treatment | [OPEN] You have reported three or more UTIs in the past 12 months. Recurrent UTIs require in-person evaluation to identify underlying causes, culture guidance, and discussion of prophylactic therapy strategies. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Complex medical history — requires evaluation | [OPEN] Your history of diabetes, kidney disease, structural urinary abnormalities, or immunosuppression means this UTI is considered complicated and requires in-person evaluation. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Antibiotic allergy — no available substitution | [OPEN] Based on your reported allergies to sulfa drugs, nitrofurantoin, and fluoroquinolones, there is no antibiotic option available through this platform that I can safely prescribe. [PCP/UC] [REPLY] [CLOSE] |
| 7 | Drug-drug interaction — nitrofurantoin contraindicated | [OPEN] Based on your current medications or kidney function, I am unable to safely prescribe nitrofurantoin. [PCP/UC] [REPLY] [CLOSE] |
| 8 | Drug-drug interaction — TMP-SMX contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe trimethoprim-sulfamethoxazole. It interacts significantly with blood thinners, potassium-raising medications, and several other drugs. [PCP/UC] [REPLY] [CLOSE] |
| 9 | Duplicate therapy — too soon | [OPEN] You were recently prescribed antibiotic treatment for a UTI. It is too soon to prescribe again. If your symptoms persisted or returned after completing your prior antibiotic course, you may have a resistant infection or another condition. [PCP/UC] [REPLY] [CLOSE] |
| 10 | Symptoms inconsistent with UTI | [OPEN] Your symptoms — including absence of burning, frequency, or urgency, or the presence of vaginal symptoms — may not be consistent with an uncomplicated UTI. [PCP/UC] [REPLY] [CLOSE] |

### Vaginal Dryness Women's Health

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Unexplained vaginal bleeding — must be evaluated first | [OPEN] Vaginal bleeding that has not been evaluated by a physician should be investigated before starting hormonal therapy. Vaginal estrogen is not appropriate until the cause of bleeding has been determined. [PCP/UC] [REPLY] [CLOSE] |
| 2 | History of estrogen-sensitive cancer | [OPEN] Vaginal estrogen is contraindicated in patients with a history of hormone-receptor-positive breast cancer or other estrogen-sensitive cancers without explicit clearance from your oncologist. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Breastfeeding — estrogen contraindicated | [OPEN] Vaginal estrogen is not appropriate while breastfeeding an infant under 6 months. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Duplicate therapy — active prescription | [OPEN] You have an active prescription for vaginal estrogen therapy. I am unable to issue an overlapping prescription. Contact us when a refill is needed. [REPLY] [CLOSE] |
| 5 | History of blood clots — estrogen requires caution | [OPEN] Your history of blood clots requires careful consideration before prescribing any estrogen-containing product. Although local vaginal estrogen has minimal systemic absorption, your history requires in-person evaluation with your gynecologist before I can prescribe this therapy. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Non-hormonal option selected | [OPEN] Based on your preference or contraindications to hormonal therapy, I am prescribing a non-hormonal vaginal moisturizer or lubricant option. While less potent than estrogen, consistent use 2 to 3 times per week can significantly improve symptoms over time. [REPLY] [CLOSE] |
| 7 | Symptoms inconsistent — possible infection | [OPEN] Vaginal dryness accompanied by unusual discharge, odor, or significant irritation may indicate a vaginal infection rather than hormonal dryness. [PCP/UC] [REPLY] [CLOSE] |

### Yeast Infection (Vaginal Candidiasis) Women's Health

| # | Rejection reason | Message (condition-specific text; boilerplate tokens per legend) |
|---|---|---|
| 1 | Pregnant patient | [OPEN] Vaginal yeast infections during pregnancy require management with your OB/GYN, as treatment choice and safety considerations differ during pregnancy. [PCP/UC] [REPLY] [CLOSE] |
| 2 | Recurrent yeast infections — beyond threshold | [OPEN] You have reported four or more yeast infections in the past 12 months. Recurrent yeast infections require in-person evaluation to confirm the diagnosis by culture, rule out resistant species (such as Candida glabrata), and discuss long-term suppressive therapy. [PCP/UC] [REPLY] [CLOSE] |
| 3 | Symptoms inconsistent — possible BV or STI | [OPEN] The symptoms you described — including thin discharge, fishy odor, or lack of typical yeast symptoms — are not fully consistent with a yeast infection. You may have bacterial vaginosis or a sexually transmitted infection. [PCP/UC] [REPLY] [CLOSE] |
| 4 | Drug-drug interaction — oral fluconazole contraindicated | [OPEN] Based on your current medications, I am unable to safely prescribe oral fluconazole. It interacts significantly with blood thinners (warfarin), certain heart medications, and several other drugs. [PCP/UC] [REPLY] [CLOSE] |
| 5 | Drug-drug interaction — oral fluconazole / QT prolongation | [OPEN] Based on your cardiac history or QT-prolonging medications, I am unable to safely prescribe fluconazole due to the risk of cardiac arrhythmia. [PCP/UC] [REPLY] [CLOSE] |
| 6 | Duplicate therapy — too soon | [OPEN] You were recently prescribed treatment for a yeast infection. It is too soon to prescribe again. If symptoms persisted or returned shortly after treatment, you may have a resistant infection or another diagnosis. [PCP/UC] [REPLY] [CLOSE] |
| 7 | Allergy to azole antifungals | [OPEN] Based on your reported allergy to azole antifungals (fluconazole, miconazole, clotrimazole), I am unable to prescribe the standard antifungal options for this condition. [PCP/UC] [REPLY] [CLOSE] |
| 8 | OTC therapy not yet tried | [OPEN] Based on your intake form, you have not yet tried over-the-counter antifungal treatment. I recommend trying a 7-day OTC clotrimazole or miconazole cream first. Resubmit if OTC treatment does not resolve your symptoms. [REPLY] [CLOSE] |
