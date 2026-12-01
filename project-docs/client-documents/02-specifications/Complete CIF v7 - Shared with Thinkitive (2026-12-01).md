<!-- Source: Google Doc 'Complete CIF v7 - Shared with Thinkitive' (owner: ecurahealth)
     https://docs.google.com/document/d/11GHkPWaA_-28PbSY8c92d2eArxavmxl7ufRci9feHQY
     Text snapshot taken 2026-12-01 via Docs API; doc last modified 2026-12-01T07:15Z.
     Owner has disabled download/copy for viewers: internal reference only, do not redistribute. -->

<!-- tab: Tab 1 -->
Phase 1
# Ecura Condition Intake Forms Library
Version 6 — Adaptive Interview Edition · November 2026
Each condition listed has a complete CIF in this document: Introduction | Questionnaire | Medication Information | End of Visit Summary


CONDITION INDEX — 52 Complete CIFs
- Angular chelitis
-  Athlete’s Foot
-  Bacterial Vaginosis (BV)
-  Birth Control
-  Canker sores/oral sores
-  Cold sores
-  Cold Sore Prevention
-  Dandruff
-  Eczema
-  Emergency Contraception
-  Erectile Dysfunction
-  Eyelash Lengthening
-  Excessive Sweating
-  Facial Acne
-  Facial Wrinkles
-  Flight Anxiety
-  Genital Herpes Treatment
-  Genital Herpes Prevention
-  Gout
-  Halitosis
-  Heartburn
-  Hemorrhoids
-  Influenza Exposure 
-  Intertrigo
-  Jock itch
-  Keratosis pilaris
-  Lice
-  Male Pattern Baldness
-  Melasma
-  Menstrual cramp
-  Motion Sickness
-  Nail Fungus
-  Nausea/Vomiting
-  Periorificial Dermatitis
-  Premature Ejaculation (Except MN)
-  Poison Ivy
-  Razor bumps
-  Ringworm
-  Rosacea
-  Scabies
-  Seasonal Allergies
-  Shingles
- Performance Anxiety 
- Period Delay
-  Smoking Cessation
-  Swimmer’s ear
-  Tinea Versicolor
-  Tickbite Prophylaxis
-  Thrush (Oral Candidiasis)
-  UTI
-  Vaginal Dryness
- Work Note (separate form — see Work/School Note HTML)
-  Yeast Infection
- Chronic Medication Refills (separate CIF document)
  - Hypertension
  - Hypercholestolemia
  - Hypothyroidism

POSSIBLE FUTURE CONDITIONS: 
- COVID-19, influenza
# Legend
1. HARD STOP (Patient-Facing / Immediate)
- Definition: These are "Absolute Contraindications" that make the patient ineligible for asynchronous care. In the Clinical Logic section it is written in red fonts. Disable “continue” button, display patient facing warning, “Return to Condition” button presents. 
- System Action: As soon as a user selects a response mapped to a HARD STOP, the questionnaire must terminate immediately.
- UI/UX: The patient is redirected to a "Referral Page" stating they are not a candidate for this specific online service and advising them to seek in-person care. No payment should be processed.
2. Red Flags(Clinician-Facing / Automatic Rejection)
- Definition: These are clinical reasons for rejection that are not necessarily visible to the patient during the intake but are vital for the clinical record. In the Clinical Logic section it is written in light red fonts and amber highlight
- System Action: The user is allowed to finish the form, but the case is automatically marked as "Ineligible" in the backend.
- Physician Dashboard: These responses must be highlighted in Red. A pre-written clinical note (provided in the CIF) must be auto-populated in the "Internal Physician Notes" section to document exactly why the patient was rejected (e.g., "Patient rejected: High risk of seizure based on history of head injury.")
- RED FLAGS HAVE REFERRAL URGENCY COLUMN
3. Yellow Flags (Clinician-Facing / Cautionary)
- Definition: These are responses that do not disqualify a patient but require extra scrutiny. In the Clinical Logic section it is written in gold fonts and yellow-orange highlight
- System Action: The patient is allowed to complete the form and proceed to enter payment information.
- Physician Dashboard: These responses must be highlighted in Yellow. The dashboard should display the corresponding "Clinician Note" to inform the provider of specific concerns (e.g., "Yellow Flag: Patient consumes 3+ alcoholic drinks; review alcohol/medication interaction.")
4. GREEN FLAG (Safe / Standard)
- Definition: These are the expected, normal responses for a healthy candidate for the medication.
- System Action: No special action required. In Clinical Logic section, it is in black fonts and green highlights
- Physician Dashboard: These responses should be displayed in a standard, neutral format (Green highlight (Eligible) to signal a low-complexity review
5. Allergy Flag (Clinician Facing / High Priority Review)
- Definition: These are responses regarding allergies or possible allergies to medications, ingredients, or related drug classes that may affect treatment selection. In the Clinical Logic section, Allergy Flags should be written in dark purple font with a light purple highlight 
- System Action:  The patient is allowed to continue the questionnaire and proceed to payment unless the allergy removes all safe treatment options. If no safe medication option remains, the system should display: “No safe medication option available. Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in person care or contact your primary care physician.”
- Physician Dashboard:  Allergy Flags should be displayed in a dedicated Allergy Review section using dark purple text with light purple highlighting. The dashboard should clearly show the medication or drug class allergy reported, the affected treatment options



Hard stops, red flags, and yellow flags should be tracked separately to maintain clarity in both clinical decision making and operational analytics.


Hard Stops represent automatic exclusions based on non-clinical eligibility criteria such as state, age, or sex mismatch. These should be tallied to identify access or intake issues. 
Hard stop🛑 
- Wrong state
- Wrong age
- Wrong sex


Red Flags represent clinical reasons for visit rejection. Each red flag should be tallied to track rejection patterns and inform protocol refinement. A brief clinical rationale may be added when needed for documentation clarity. 

Red Flags⚠️ 
- Pregnancy
- Medication Contraindication (BF)
- Inconsistent symptoms
- Severe symptoms
- Severe conditions
- STI concerns
- No prior dx
- OOS (out of scope)
Referral Urgency column
Referral Urgency (Red Flags). Each rejecting response carries one urgency level. When a patient triggers more than one, the system shows the referral for the highest level only.
- ER: Go to the emergency room now.
- Urgent Care: Be seen today or within 24 hours.
- PCP: See your primary care provider within 1–2 weeks.
- Redirect: Start a different Ecura visit instead (for example, Cold Sores).
A Redirect should never outrank a real referral. If a patient has blisters and a fever, the fever’s Urgent Care referral wins. 
For pregnancy rejections in CIFs (the ones staying as Reject), use PCP and add “or OB/midwife” to the warning text. We don’t need a separate OB level. 

Yellow Flags represent cautionary factors that do not require rejection but may impact treatment selection or require clinical awareness. These should not trigger rejection but may be optionally tallied to identify trends and optimize treatment pathways. 

Yellow Flags
- Modification 
- Coinfection
- Review image
- Review Rx
# Adaptive Interview Engine (applies to every CIF)
Every CIF runs as an adaptive interview. Follow-up questions appear on the same screen as the answer that triggers them and must be answered before Continue is enabled. Rows added in Version 6 are marked in the Clinical Note column: “NEW — needs physician approval” adds a rule that was not in Version 5; “Automates an existing v5 rule” uses the patient record or a clarifying question without changing the outcome. The “Shown” note tells the developer when the row appears.
The rows below apply to every CIF and are not repeated in each table. Pregnancy, breastfeeding, and trying-to-conceive status are never pre-filled and are asked fresh at every visit; when a patient answers “Possibly — I could be pregnant,” the last-period follow-up below decides how the CIF treats her. No hint text appears under any question, and hidden options are never explained to the patient. The physician dashboard features Ask for Clarification and the 7-day message window are specified in the Physician Dashboard document, not in the CIFs.
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral urgency |
| System — returning patient date of birth (display only) |  | Shows: “Date of birth on file: [date]” | Display | Shown only to returning patients with a verified date of birth; no patient answer Age is calculated from the verified date of birth on the day of submission | Under 18 → HARD STOP (existing rule) Corrections only through Ecura support with ID verification |  | Engine standard (all CIFs) Shown: Replaces the v5 age row for returning patients |  |
| System — sex assigned at birth (returning patients) |  | Not shown; value comes from the verified profile | Skipped | Women go directly to the pregnancy question Men skip the screen entirely | CIF sex rules apply to the stored value Corrections only through Ecura support with ID verification |  | Engine standard (all CIFs) Shown: Replaces the v5 sex row for returning patients |  |
| System — pregnancy, breastfeeding, trying to conceive |  | Asked fresh at every visit using the v5 question | Rule | Never pre-filled | No stored answer is shown or reused |  | Engine standard (all CIFs) Shown: v5 pregnancy row, unchanged |  |
|  | When did your last menstrual period start? | a. Within the past 4 weeks b. More than 4 weeks ago c. Not sure d. I don’t get periods | Single select | If a → next follow-up question If b, c or d → treated as “Possibly pregnant” (the CIF’s existing v5 handling applies) | Pregnancy-dependent rules (rejections and hidden options) re-run on the updated status Stored with the visit; never pre-filled at a later visit |  | Engine standard (all CIFs) Shown: Follow-up when “Possibly — I could be pregnant” is selected, in every CIF where “Possibly” rejects or hides options |  |
|  | Have you had sex without a condom or other birth control since your last period started? | a. No b. Yes c. Not sure | Single select | If a → treated as “No — not pregnant” for every rule in this CIF If b or c → treated as “Possibly pregnant” (the CIF’s existing v5 handling applies) | Pregnancy-dependent rules (rejections and hidden options) re-run on the updated status Based on CDC criteria for being reasonably certain a patient is not pregnant |  | Engine standard (all CIFs) Shown: Follow-up when the last period started within the past 4 weeks (after “Possibly — I could be pregnant”) |  |
|  | Which treatment did you use? | List of the CIF’s treatment options plus common over-the-counter products for the condition Other — opens a short text box to type the name (the only free-text entry) | Multi select | Informational No free-text entry unless “Other” is selected | A product already tried without benefit is shown last in the treatment step A product that caused side effects is greyed out (treated like an allergy for this visit) |  | Engine standard (all CIFs) Shown: Replaces every v5 free-text “What treatments have you used?” follow-up |  |
|  | How did [treatment] work for you? | a. It cleared my symptoms b. It helped partly c. No change d. It caused side effects | Single select | Informational | Feeds the ordering and greying rules above |  | Engine standard (all CIFs) Shown: Asked for each treatment selected above |  |
| System — photo quality check |  | Runs automatically on each uploaded photo | System check | Photos are requested only after the questionnaire is accepted (after “Analyze questionnaire for acceptance or rejection”), before identity verification, pharmacy, and payment; rejected patients are never asked for photos If the photo is too dark, blurry, or does not show skin or the requested area → patient is asked to retake it | Patient cannot continue until an acceptable photo is uploaded or they confirm they cannot take a better one (then Yellow Flag) |  | Engine standard (all CIFs) Shown: Photo step shown after acceptance (every CIF with photos) |  |
| System — allergies on file |  | Shows: “Your profile lists these allergies: [list]. Is this still accurate?” a. Yes b. I need to update my allergies | Single select | If b → allergy list opens for editing | Stored allergies are pre-loaded into the CIF allergy step; ALLERGY rule greys matching options Updates are saved to the profile after submission |  | Engine standard (all CIFs) Shown: Top of the v5 allergy step |  |
| System — medications on file |  | Shows: “Your profile lists these medications: [list]. Is this still accurate?” a. Yes b. I need to update my medications | Single select | If b → medication list opens for editing | Stored medications are pre-loaded; shared interaction rules re-run on the confirmed list Updates are saved to the profile after submission |  | Engine standard (all CIFs) Shown: Top of the v5 medication step |  |
| What medical conditions have you been diagnosed with? |  | Free text with suggestions: as the patient types (2+ letters), matching condition names are suggested; the patient taps one or types their own and presses Enter Button: “No medical conditions” | Free text with suggestions (multi) | Required: at least one condition, or “No medical conditions” Shown on the same page as current medications, below the medication list | Saved to the profile after submission and shown on the physician dashboard with the visit Suggestion source in production: National Library of Medicine Clinical Tables conditions lookup (free) Free text never makes a clinical decision on its own |  | Engine standard (all CIFs) Shown: Medications step, in its own “Medical history” card below the Current medications card |  |
| System — medical history on file |  | Shows: “Your profile lists these medical conditions: [list]. Is this still accurate?” Patient removes or adds conditions in the same list | Single select | Returning patients only; “No medical conditions” is pre-selected if the profile has none | Updates saved to the profile after submission |  | Engine standard (all CIFs) Shown: Top of the medical history section |  |
|  | You listed [condition]. Is this correct? | a. Yes b. No | Single select | Shown when a listed condition matches a condition this CIF checks for and the patient did not already select it on the CIF checklist If a → the matching checklist answer is treated as selected and the CIF’s rule applies If b → no change | Each CIF’s matching terms are listed under “Medical history consistency checks” below If a confirmed answer opens a follow-up question on an earlier page, Continue takes the patient back to that page with the note “Based on the medical history you entered, we need one more answer here.” Some checks use condition-specific wording (for example, Birth Control diabetes asks about 20+ years or complications) |  | Engine standard (all CIFs) Shown: Below the medical history list |  |
| How would you rate your pain? |  | 0 (no pain) through 10 (worst pain imaginable), shown as a row of 11 number buttons | Single select (0–10 scale) | Shown whenever a patient reports pain on any question Each CIF sets what the score does: 9–10 reject and 7–8 Yellow Flag where pain is a warning sign; 9–10 Yellow Flag where pain is expected; information only for gout | Questions that combine pain with other signs are split into checklists so each sign keeps its own rule Pain that points to a different diagnosis (for example pelvic pain with BV, chest pain) still rejects without a rating |  | Engine standard (all CIFs) Shown: Directly below the question where pain is reported |  |
| Screening scores shown to the physician |  | Automatic — no patient question | System calculation | Whenever a PHQ-2 or GAD-2 is answered, the system calculates the total (0–6) and marks it positive (3 or more) or negative | Physician dashboard shows, for every screen asked: tool name, total out of 6, positive/negative, and each question with the patient’s answer and points Scores are shown for every outcome, including rejected visits Scores are never shown to the patient Saved in the visit record (data-scores) and in the interview path |  | Engine standard (all CIFs) Shown: Runs at submission |  |
| GAD-2 anxiety screen |  | Two questions about the last 2 weeks: feeling nervous, anxious, or on edge; not being able to stop or control worrying Each scored 0 (not at all) to 3 (nearly every day) | Single select ×2 | Shown whenever a CIF asks about a history of anxiety or panic disorder and the patient selects it Total score 3 or more → Red Flag (reject with the anxiety message and 988) | Total below 3 → continue; the CIF’s own anxiety rules (for example “well controlled?”) still apply If depression is also selected, the PHQ-2 is asked too; either screen at 3 or more rejects |  | Engine standard (all CIFs) Shown: Directly below the anxiety or panic question |  |
| PHQ-2 depression screen |  | Two questions about the last 2 weeks: little interest or pleasure in doing things; feeling down, depressed, or hopeless Each scored 0 (not at all) to 3 (nearly every day) | Single select ×2 | Shown whenever a CIF asks about depression (history of depression, treatment for depression, or antidepressant use) and the answer is yes Total score 3 or more → Red Flag (reject with the depression message and 988) | Total below 3 → continue; the CIF’s own depression rule (for example a Yellow Flag) still applies |  | Engine standard (all CIFs) Shown: Directly below the depression question |  |
| System — height and weight on file |  | Shows: “Height on file: [x]” with an “Update height” link Shows: “We have your weight as [y] lb from [date]. Is this still accurate?” a. Yes b. I need to update my weight | Single select | Shown only in CIFs that ask height or weight Height is shown, not asked; the patient can update it directly (no support request) and the change is saved to the profile Weight older than 6 months is not shown; patient enters a new weight | BMI and weight-based rules re-run on the confirmed weight |  | Engine standard (all CIFs) Shown: Replaces the v5 height/weight row for returning patients |  |
| System — interacting medication confirmation |  | Shows: “You listed [drug]. Are you currently taking it?” a. Yes b. No, I’ve stopped it | Single select | Triggered when a medication on the confirmed list matches a keyword in the CIF’s shared rules (WARFARIN, QT, POTASSIUM, ESTROGEN, NSAID, SEDATION) | If a → the matching shared rule applies If b → drug removed from the active list for this visit |  | Engine standard (all CIFs) Shown: End of the medication step |  |
| Is there anything else your physician should know? |  | Free text, optional, up to 250 characters Text shown under the box: “Use this space for health information your physician should know. The medications, doses, and quantities shown are the options available through this visit — requests for different medications, doses, or refills can’t be accommodated here.” | Free text (optional) | If filled in → Yellow Flag (physician reads before approving) | Never used to build a prescription |  | Engine standard (all CIFs) Shown: Just before the confirmation step |  |
| Please confirm before submitting — added statement |  | I understand my physician may send me follow-up questions through my patient portal, and that my visit will be paused until I respond. | Required checkbox | Required with the existing confirmation statements |  |  | Engine standard (all CIFs) Shown: Confirmation step |  |



# Angular cheilitis
Introduction — Angular Cheilitis
Angular cheilitis is a common condition that causes redness, cracking, and irritation at the corners of the mouth. It is often caused by a combination of factors such as moisture, fungal overgrowth, and sometimes bacteria.
Treatment typically involves topical medications such as antifungal creams like clotrimazole or nystatin, and steroid creams such as hydrocortisone or triamcinolone to reduce inflammation.
If your symptoms sound consistent with angular cheilitis and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire —Angular Cheilitis
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Single select | If less than 18→ HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Green Flag (eligible; no pregnant / possibly pregnant restriction) If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | If e → add to End of Visit Summary: “Do not apply to the nipple or areola; wash hands before nursing.” |  |  |  |
| Which of these do you have at the corners of your mouth? (Select all that apply) |  | a. Cracking or splitting b. Redness or irritation c. Sores d. Pain or burning e. Crusting or mild drainage f. Dry or peeling skin g. None of the above | Multi-select | If g → Red Flag | Red Flags → Reject |  | Inconsistent symptoms (replaces the earlier yes/no question) | PCP |
| Do you have any of the following? (Select all that apply) |  | a. Severe pain b. Spreading redness c. Significant swelling d. None of the above | Multi select | If b or c → Red Flag If a → pain rating (0–10) | Red Flags→ Reject |  | Severe symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue |  | NEW — needs physician approval Shown: Follow-up when “Severe pain” is selected | Urgent Care |
| Do you have sores or lesions in either of these places? (Select all that apply) |  | a. Inside your mouth b. Elsewhere on your lips c. None of the above | Multi select | If a or b → Yellow Flag (review image) |  |  | Review image |  |
| Have you recently had frequent lip licking, drooling, or irritation from masks or saliva? |  | a) Yes b) No | Single-select |  |  |  |  |  |
| Do you wear dentures or have dental appliances? |  | a) Yes b) No | Single-select | If a → follow up question |  |  |  |  |
|  | Do your dentures fit well? | a. Yes b. No | Single select | If b → End of Visit Summary adds: see your dentist about the fit (not a rejection) | Informational — does not reject or flag |  | NEW — needs physician approval Shown: Follow-up when dentures = Yes |  |
|  | Do you take your dentures out at night? | a. Yes b. No | Single select | If b → End of Visit Summary adds: take dentures out at night and clean them daily (not a rejection) | Informational — does not reject or flag |  | NEW — needs physician approval Shown: Follow-up when dentures = Yes |  |
| Do you have any of the following? |  | a) Diabetes b) Weakened immune system c) Recent antibiotic use d) None of the above | Multi-select |  | a,b → hide steroid treatments (hydrocortisone, triamcinolone, nystatin/triamcinolone) |  |  |  |
| System — prior Ecura angular cheilitis visit in past 3 months (cross-visit) |  | Automatic from the record | System check | Yellow Flag | End of Visit Summary suggests checking for diabetes, low iron, or low B vitamins |  | NEW — needs physician approval Shown: Runs at submission |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provide information) | Autogenerate selection | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provide information) | Autogenerate selection |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
| Select your preferred treatment:You may choose one treatment or a combination. Antifungal creams help treat yeast that can cause this condition, while a short course of a mild steroid can help reduce redness and irritation. |  | Antifungal cream a) Clotrimazole 1%  cream, Apply a thin layer to affected lip commissures twice a day for 2 weeks. 30 grams. 2 refills.   b)Nystatin cream 100,000 U/g, Apply a thin layer to affected lip commissures twice a day for 2 weeks. 30 grams. 2 refills.    Steroid cream c) Hydrocortisone 1% cream. Apply a thin layer to affected lip commissures twice a day for 1 week. 15 grams. 1 refill.   d) Triamcinolone 0.025% cream. Apply a thin layer to affected lip commissures twice a day for 2 weeks. 15 gram. 1 refill.   Antibacterial / combination e) Mupirocin 2% ointment. Apply a thin layer to the corners of the mouth 3 times daily for up to 10 days. 22 grams. 0 refills. f) Nystatin 100,000 units/g / triamcinolone 0.1% cream (generic Mycolog-II). Apply a thin layer to the corners of the mouth twice daily for up to 7 days. 15 grams. 0 refills. g) I prefer my clinician to choose | Multi-select |  |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select Required to select all to move further. |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload a clear photo of the affected area |  | Upload photo: 1.Front view with mouth closed - looking directly at camera, lips gently closed in a neutral position, showing both corners of the mouth  2.Front view with mouth slightly open - open your mouth approximately 1 inch to show the corners more clearly  3.Close-up of right corner - turn head slightly left and photograph the right corner of your mouth at 6-8 inches distance  4.Close-up of left corner - turn head slightly right and photograph the left corner of your mouth at 6-8 inches distance | File Upload Required |  |  |  |  |  |


Medications —Angular Cheilitis
| Medication | Medication Information |
| Clotrimazole 1% cream | What it is: An antifungal cream that treats fungal and yeast skin infections. How it works: Damages the outer wall of the fungus so it can no longer grow, letting the skin heal. Common side effects: Mild burning, stinging, redness, or itching where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Also seek care if there is no improvement after 2 weeks. |
| Nystatin 100,000 units/g cream | What it is: An antifungal that targets yeast (Candida). How it works: Binds to the yeast’s outer membrane and makes it leak, killing the yeast. It isn’t absorbed into the body. Common side effects: Mild irritation or redness where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Hydrocortisone 1% cream | What it is: A mild (low-potency) steroid that calms redness, itching, and swelling. How it works: Reduces the immune activity in the skin that causes inflammation. Common side effects: Mild burning or stinging; skin thinning or lightening with long-term use. When to seek care: Skin thinning, stretch marks, worsening rash, or signs of infection; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Triamcinolone 0.025% cream | What it is: A stronger steroid that calms significant redness, itching, and swelling. How it works: Reduces the immune activity in the skin that causes inflammation; stronger than hydrocortisone. Common side effects: Burning, dryness, skin thinning, or lightening with prolonged use. When to seek care: Skin thinning, stretch marks, acne-like bumps, worsening rash, or signs of infection; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Mupirocin 2% ointment | What it is: An antibiotic ointment that treats bacteria (staph) on the skin, especially with crusting or honey-colored scabs. How it works: Stops bacteria from making the proteins they need to survive. Common side effects: Mild burning, stinging, or itching where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Also seek care for spreading redness, warmth, or fever. |
| Nystatin / triamcinolone cream (Mycolog-II) | What it is: A combination cream with an antifungal (nystatin) and a steroid (triamcinolone). How it works: Nystatin kills yeast while triamcinolone calms redness and swelling. Common side effects: Burning, itching, or skin thinning with prolonged use; do not use longer than 7 days on the face. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |




End of Visit Summary — Angular Cheilitis
Thank you for taking a moment to share your health information with us.
Based on your answers, your symptoms are consistent with angular cheilitis, a condition that affects the corners of the mouth and is often caused by irritation or yeast overgrowth.
Your clinician will review your information and select the most appropriate treatment.
Personalized Notes (shown only when they apply)
- Because your dentures don’t fit well, please see your dentist. Loose dentures can deepen the folds at the corners of your mouth and keep them irritated, which makes angular cheilitis more likely to come back.
- [Developer: Shown only when the patient answers “No” to “Do your dentures fit well?”]
- Take your dentures out at night and clean them daily. Wearing them overnight can let yeast grow on the denture and keep re-infecting the corners of your mouth.
- [Developer: Shown only when the patient answers “No” to “Do you take your dentures out at night?”]
- Because angular cheilitis has come back within 3 months, ask your primary care provider about checking for diabetes, low iron, or low B vitamins.
- [Developer: Shown only when the patient had an Ecura angular cheilitis visit in the past 3 months]
- Do not apply to the nipple or areola, and wash your hands before nursing.
- [Developer: Shown only when the patient is breastfeeding]
What to Expect
- Improvement typically begins within several days
-  Full healing may take one to two weeks
-  Keeping the area dry is important for recovery
- If no improvement after two weeks, please follow up with your in-person physician
When to Seek Care
Seek medical care if you experience:
- Worsening pain or spreading redness
-  Significant swelling
-  No improvement after treatment
-  Signs of infection such as pus or fever
General Education and Prevention Tips
- Avoid frequent lip licking
-  Keep corners of mouth dry
-  Use barrier ointments if needed
-  Address dental or denture related issues
-  Maintain good skin care and hygiene
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Athlete’s Foot
Introduction — Athlete’s Foot
Athlete’s foot is a common fungal skin infection that affects the feet, often causing itching, redness, peeling, or cracking skin, especially between the toes. It thrives in warm, moist environments such as sweaty shoes or locker rooms.
Treatment typically includes topical antifungal medications such as terbinafine, clotrimazole, ketoconazole, butenafine, or ciclopirox, which help eliminate the fungus and relieve symptoms.
If your symptoms sound consistent with athlete’s foot and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire —Athlete’s Foot
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend logic | Patient-Facing Warning | Clinical Note | Referral urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Green Flag (eligible; no pregnant / possibly pregnant restriction) If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). |  |  |  |  |
| Where are your symptoms located? |  | a) Between the toes b) Bottom of the foot c) Sides of the foot d) Heel | Multi-select |  |  |  |  |  |
| Which symptoms are you experiencing? |  | a) Itching b) Burning or stinging c) Peeling or flaking skin d) Cracking or fissures e) Redness f) Odor | Multi-select |  |  |  |  |  |
| Do you have any of the following? (Select all that apply) |  | a. Severe pain b. Swelling c. Rapidly spreading redness d. None of the above | Multi select | If b or c → Red Flag If a → pain rating (0–10) | Red Flags→ Reject |  | Severe symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue |  | NEW — needs physician approval Shown: Follow-up when “Severe pain” is selected | Urgent Care |
| Do you have open wounds, drainage, or signs of infection? |  | a) Yes b) No | Single-select | If a → follow-up questions (fever, drainage, spreading redness, warmth or swelling) | Reject only if a follow-up shows signs of infection; otherwise continue with a Yellow Flag |  | Severe symptoms |  |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Yes” to open wounds, drainage, or signs of infection | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or watery c. Yellow, green, cloudy, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) |  | NEW — needs physician approval Shown: Follow-up when “Yes” to open wounds, drainage, or signs of infection | Urgent Care |
|  | Is there redness spreading up the foot or leg, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Yes” to open wounds, drainage, or signs of infection | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring (patient select “no” for all → Yellow Flag (open wound or drainage without signs of infection; review photos) | Red Flags → Reject; otherwise continue |  | NEW — needs physician approval Shown: Follow-up when “Yes” to open wounds, drainage, or signs of infection | Urgent Care |
| Have you had this condition before? |  | a) Yes b) No | Single-select |  |  |  |  |  |
| Have you tried any treatments already? |  | a) Over-the-counter antifungal b) Prescription antifungal c) Home remedies d) None of the above | Multiselect |  |  |  |  |  |
|  | Which treatment did you use? | a. Terbinafine (Lamisil) b. Clotrimazole (Lotrimin) c. Miconazole (Micatin) d. Tolnaftate (Tinactin) e. Butenafine (Lotrimin Ultra) f. Ketoconazole g. Ciclopirox h. Econazole i. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected (cleared / helped partly / no change / side effects) | No change or helped partly → that option is shown last Side effects → that option is greyed out (“Side effects reported”) |  | Engine standard (all CIFs) Shown: Follow-up when “Over-the-counter antifungal” or “Prescription antifungal” is selected |  |
| Do you have any of the following? |  | a) Diabetes b) Weakened immune system c) Poor circulation d) None of the above | Multi-select | If a  →  follow up question |  |  |  |  |
|  | Do you have numbness or tingling in your feet? | a. Yes b. No | Single select | If a → Yellow Flag | Physician review: higher risk of foot wounds |  | Shown: Follow-up when Diabetes or Poor circulation is selected |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provide information) | Autogenerate selection | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provide information) | Autogenerate selection |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
| Select your preferred treatment. Please select one antifungal treatment. |  | a) Terbinafine cream, Apply thin layer to affected area of foot once daily for two weeks, 30 g. 2 refills    b) Clotrimazole cream. Apply a thin layer  to the affected area of foot twice daily for two weeks, 30 g. 2 refills.    c) Ketoconazole 2% cream. Apply a thin layer  to the affected area of foot once daily for 4 weeks, 30 g. 2 refills.   d)Butenafine 1% cream. Apply a thin layer  to the affected area of foot once daily for two weeks, 30 g. 2 refills.   e)Ciclopirox 0.77% cream. Apply a thin layer  to the affected area of foot twice daily for four weeks, 30 g. 2 refills.   f) Econazole nitrate 1% cream. Apply a thin layer to the affected area of foot once daily for 4 weeks, 30 g. 1 refill. g) I prefer my clinician to choose | Single-select |  |  | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select Required to select all to move further. |  |  |  |  |  |
| Analyze questionnaire for rejection or acceptance |  |  |  |  |  |  |  |  |
| Please upload a clear photo of the affected area. Clear photos help your clinician confirm the diagnosis. |  | Upload photo:   1.Both feet together, top view (dorsal) - overview showing the tops of both feet for comparison  2.Both feet together, bottom view (plantar) - overview showing the soles of both feet  3.Sole of affected foot - bottom of foot showing the entire sole from heel to toes  4.Top of affected foot - dorsal surface showing any involvement on the top of the foot  5.Toe web spaces - gently spread your toes apart and photograph the spaces between all toes (this is the most common location for athlete's foot)   6.Side view of affected foot - lateral and medial views showing the sides of the foot | File Upload Required |  |  |  |  |  |



Medication — Athlete’s Foot
| Medication | Medication Information |
| Terbinafine 1% cream | What it is: An antifungal cream that kills the fungus causing the infection. How it works: Blocks a step the fungus needs to build its cell wall, killing it rather than just stopping growth, so it often works faster. Common side effects: Mild burning, redness, itching, or dryness where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Also seek care if there is no improvement after 2 weeks. |
| Butenafine 1% cream | What it is: An antifungal cream that kills the fungus causing the infection. How it works: Blocks a step the fungus needs to build its cell wall, killing it rather than just stopping growth, so it often works faster. Common side effects: Mild burning, redness, itching, or dryness where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Also seek care if there is no improvement after 2 weeks. |
| Clotrimazole 1% cream | What it is: An antifungal cream that treats fungal and yeast skin infections. How it works: Damages the outer wall of the fungus so it can no longer grow, letting the skin heal. Common side effects: Mild burning, stinging, redness, or itching where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Also seek care if there is no improvement after 2 weeks. |
| Ketoconazole 2% cream | What it is: An antifungal cream that treats fungal and yeast skin infections. How it works: Damages the outer wall of the fungus so it can no longer grow, letting the skin heal. Common side effects: Mild burning, stinging, redness, or itching where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Also seek care if there is no improvement after 2 weeks. |
| Econazole nitrate 1% cream | What it is: An antifungal cream that treats fungal and yeast skin infections. How it works: Damages the outer wall of the fungus so it can no longer grow, letting the skin heal. Common side effects: Mild burning, stinging, redness, or itching where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Also seek care if there is no improvement after 2 weeks. |
| Ciclopirox 0.77% cream | What it is: A broad antifungal for fungal skin infections that haven’t cleared with other treatments. How it works: Interferes with the fungus’s ability to use iron and nutrients, a different way of working from other antifungals. Common side effects: Mild burning, itching, or redness where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary — Athlete’s Foot
Thank you for taking a moment to share your health information with us.
Your symptoms are consistent with athlete’s foot, a common fungal infection of the skin.
Your clinician will review your responses and select the most appropriate treatment for you.
Personalized Notes (shown only when they apply)
- Because you have diabetes or poor circulation, check your feet daily for cuts, sores, or color changes, and see your doctor promptly if you find any.
- [Developer: Shown only when diabetes or poor circulation is selected]

What to Expect
- Improvement may begin within a few days
-  Full resolution may take one to four weeks
-  Consistent treatment is important
-  Keeping the feet clean and dry helps speed recovery
When to Seek Care
Seek medical care if you experience:
- Worsening redness or swelling
- Severe pain
- Spreading infection
- No improvement after treatment
- Signs of bacterial infection such as drainage or fever
General Education and Prevention Tips
- Keep feet clean and dry
-  Change socks regularly
-  Avoid walking barefoot in public areas
-  Use antifungal powders if prone to recurrence
-  Allow shoes to fully dry between uses
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health

# Bacterial Vaginosis (BV)
Introduction — Bacterial Vaginosis (BV)
Bacterial vaginosis is a common vaginal condition caused by an imbalance of the normal bacteria in the vagina. It may cause symptoms such as thin discharge, odor, or irritation, although some individuals may have no symptoms.
Treatment typically includes antibiotics such as metronidazole or clindamycin, available in oral or topical forms. Alternative options such as tinidazole or secnidazole may also be used in certain cases.
If your symptoms sound consistent with bacterial vaginosis and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire — Bacterial Vaginosis
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend logic | Patient-Facing Warning | Clinical Notes | Referral urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | a→ HARD STOP If b (female) → go to follow up question | Terminate questionnaire. No payment processed. | Service not applicable  This visit is intended for bacterial vaginosis symptoms in patients assigned female at birth. Please seek in-person evaluation for appropriate care. | Wrong sex |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Yellow Flag (e) → hide: tinidazole, secnidazole (Solosec) If every treatment option is hidden → Reject (no safe option) |  |  | b or c: PCP (OB/midwife) |
| Have you been diagnosed with BV before? |  | a.Yes, once b.Yes, multiple times (recurrent BV) c.No d.Unsure | Single-select |  |  |  |  |  |
| Do you have concerns about a sexually transmitted infection (STI) such as trichomonas, chlamydia or gonorrhea? |  | a. Yes  b. No | Single-select | If a → Red flag | Red Flags→ Reject |  | STI concern |  |
| Which symptoms are you experiencing? |  | a) Thin gray or white discharge b) Fishy odor (especially after intercourse) c)itching or mild irritation d)thick white discharge or clumpy discharge e)green, frothy or bubbly discharge f)none | Multi-select | If d → yellow flag If e → red flag If f only → red flag | Red Flags→ Reject |  | d.Coinfection   e, f → Inconsistent symptoms |  |
| Do you have any of the following? (Select all that apply) |  | a. Lower abdominal pain b. Pelvic pain c. Fever (temperature of 100.4°F or greater) d. Green discharge e. None of the above | Multi select | If a, b, c, or d → Red Flag (pain here points to a possible pelvic infection, so no pain rating) | Red Flags→ Reject |  | If a →severe symptoms |  |
| Do you have pain with urination or blood in your urine? |  | a) Yes b) No | Single-select | If a → yellow flag |  |  | Coinfection |  |
| Do you have any of the following? |  | a) Recent antibiotic use b) New or multiple sexual partners c) Use of vaginal products or douching d) None of the above | Multi-select |  |  |  |  |  |
| System — prior Ecura BV visits (cross-visit) |  | Automatic from the record | System check | If this is the 3rd BV visit in 12 months → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Runs at submission Recurrent BV (CDC suppression regimen is not offered at Ecura) | PCP |
| System — warfarin |  | Interacting medication confirmation (universal row) | System check | If confirmed → Yellow Flag | Hide oral and liquid metronidazole, tinidazole, secnidazole, and the fluconazole add-on Vaginal metronidazole gel stays available (low absorption); physician review |  | NEW — needs physician approval Shown: Medication step |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provide information) | Autogenerate selection | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provide information) | Autogenerate selection |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment. Please select one treatment (oral, liquid, or vaginal). If you have a history of yeast infections with antibiotic use, you may choose to add treatment to help prevent this. | Oral therapy: a) Metronidazole 500 mg. Take one tablet by mouth twice a day for 7 days. Dispense 14 tablets. 0 refills  b) Clindamycin 300mg. Take 1 capsule by mouth twice a day for 7 days. Dispense 14 capsules. 0 refills  c) Tinidazole 500 mg. Take two tablets by mouth once a day for 5 days. 10 tablets. 0 refills  d)Secnidazole (Solosec). Take a single 2-gram packet of granules by mouth once as a single dose. Dispense 1 packet. 0 refills  Liquid:  e)Metronidazole 500 mg/5 mL.  Take 5 ml by mouth twice a day for 7 days. 70 ml. 0 refills.  f) Clindamycin 75 mg/5ml. Take 20 ml  by mouth twice a day for 7 days. 280 ml. 0 refills.    Topical therapy:  g) Vaginal metronidazole 0.75% gel. Apply one full applicator (5 gram) vaginally at bedtime for 5 days.Dispense 1 tube (70 g) with 5 applicators. 0 refills  h) Vaginal clindamycin 2% cream. Apply one full applicator (5 gram) in vagina at bedtime for 7 days. Dispense 1 tube (40 g) with 7 applicators.  0 refills i) Vaginal clindamycin 100 mg ovules. Insert 1 ovule vaginally at bedtime for 3 nights. Dispense 3 ovules. 0 refills. May weaken latex condoms and diaphragms for 72 hours.  Optional Add-on: Yeast Infection relief from antibiotics  Fluconazole 150 mg. Take one tablet by mouth for one day. 1 tablet. 0 refills   j) I prefer my clinician to choose | One BV antibiotic — oral, liquid, or vaginal (CDC lists these as alternatives, not combinations); optional fluconazole add-on |  |  | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select Required to select all to move further. |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication Options — Bacterial Vaginosis (BV)
| Medication | Medication Information |
| Metronidazole 500 mg     Metronidazole 500 mg/5 mL liquid | What it is: An antibiotic that treats bacterial vaginosis (BV). How it works: Kills the bacteria that overgrow in BV, letting healthy vaginal bacteria return. Common side effects: Nausea, metallic taste, stomach upset, headache. When to seek care: Severe abdominal pain, numbness or tingling, seizures, or a severe rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Clindamycin 300 mg    Clindamycin 75 mg/5 mL liquid | What it is: An antibiotic that treats bacterial vaginosis (BV). How it works: Stops the BV-causing bacteria from making the proteins they need to grow. Common side effects: Diarrhea, nausea, stomach discomfort, yeast infection. When to seek care: Severe or watery diarrhea (can be C. diff), abdominal cramps, or fever; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Tinidazole 500 mg | What it is: An antibiotic, related to metronidazole, that treats BV. How it works: Kills the bacteria that overgrow in BV. Common side effects: Nausea, metallic taste, tiredness, loss of appetite. When to seek care: Numbness or tingling, seizures, severe rash, or yellowing of the skin or eyes; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Secnidazole (Solosec) 2 g | What it is: A single-dose antibiotic, related to metronidazole, that treats BV. How it works: Kills the bacteria that overgrow in BV. Common side effects: Headache, nausea, diarrhea, vaginal yeast infection. When to seek care: Severe rash or abdominal pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Metronidazole 0.75% vaginal gel | What it is: A vaginal gel form of metronidazole that treats BV. How it works: Kills BV-causing bacteria directly in the vagina, with less of the medicine reaching the rest of the body. Common side effects: Vaginal irritation or discharge, yeast infection; less nausea than pills. When to seek care: Severe burning, rash, or abdominal pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Clindamycin 2% vaginal cream | What it is: A vaginal cream form of clindamycin that treats BV. How it works: Stops BV-causing bacteria from growing, applied directly in the vagina. Common side effects: Vaginal irritation, itching, yeast infection. May weaken latex condoms. When to seek care: Severe diarrhea, abdominal pain, or rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Clindamycin 100 mg vaginal ovules | What it is: A 3-night vaginal suppository form of clindamycin that treats BV. How it works: Stops BV-causing bacteria from growing, applied directly in the vagina. Common side effects: Vaginal irritation, itching, yeast infection. Oil-based; may weaken latex condoms for 72 hours. When to seek care: Severe diarrhea, abdominal pain, or rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Fluconazole 150 mg | What it is: An antifungal pill used here to prevent or treat a yeast infection after antibiotics (it does not treat BV). How it works: Stops yeast from building its cell membrane. Common side effects: Headache, nausea, stomach pain. When to seek care: Yellowing of the skin or eyes, severe rash, or irregular heartbeat; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |



End of Visit Summary — Bacterial Vaginosis (BV)
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms are consistent with bacterial vaginosis (BV), a common vaginal infection caused by an imbalance of the normal bacteria in the vagina. BV is not considered a sexually transmitted infection, but it can be associated with sexual activity and certain hygiene products that disrupt the natural vaginal pH.
Your clinician will review your information carefully and select the safest and most effective medication for you based on your medical history, allergies, and any medications you take.
What to Expect
- Symptoms often improve within a few days of starting treatment
-  Complete the full course of medication
-  Recurrence can happen, but treatment is effective
When to Seek Care
Seek medical care if you experience:
-  Fever or pelvic pain
-  New or worsening symptoms
-  Bloody, green, or frothy discharge
-  Severe itching, irritation or rash
-  No improvement after treatment
-  Recurrent infections
General Education and Prevention Tips
- Avoid douching, vaginal deodorants, or perfumed soap
- Use unscented, gentle cleansers and wear cotton underwear
- Change out of wet clothes promptly
- Practice safe sex and consider using condoms, which may lower recurrence
- Complete prescribed treatment fully
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health

# Birth Control
Introduction – Birth Control
Birth control pills, the patch, and the vaginal ring are safe, effective, and reversible ways to prevent pregnancy. When used exactly as directed, they are more than 99% effective; with typical use, about 93% effective.
At Ecura, we prescribe combined birth control pills (containing estrogen and progestin), the birth control patch, the vaginal ring, and progestin-only pills (the “mini pill”). Your answers help your clinician choose a method that is safe for you, because some health conditions make estrogen-containing methods unsafe.
If you are interested in starting or continuing birth control, answer a few questions to see if treatment is right for you.

Questionnaire – Birth Control
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If a (male) → HARD STOP | Terminate questionnaire. No payment processed. | Service not applicable This visit is intended for patients assigned female at birth. Please seek in-person evaluation for appropriate care. | Wrong sex |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Red Flag If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b, c or d) → Reject Yellow Flag (e) → hide all estrogen-containing options (combined pills, patch and ring); progestin-only pills remain | b or c: Birth control can’t be started if you may be pregnant. Please take a pregnancy test and see your primary care provider or OB/midwife. d: Birth control isn’t needed while you are trying to conceive. Please talk to your OB/midwife about preconception care. | Pregnancy OOS (trying to conceive) Modification (BF: estrogen-containing pills hidden) | b, c or d: PCP (OB/midwife) |
| Have you given birth in the past 6 weeks? |  | a. Yes b. No | Single select | If a → Red Flag | Red Flags→ Reject | Birth control after a recent delivery should be started with your OB/midwife at your postpartum visit. | OOS (postpartum <6 weeks; VTE risk with estrogen) | PCP (OB/midwife) |
| System — prior Ecura birth control prescription (cross-visit) |  | Shows: “Are you still taking [product]?” a. Yes, and I want to continue it b. Yes, but I want to switch c. No, I stopped it | Single select | If a → continue option pre-selected with that product (skips pill search) If b or c → normal method question | Product, NDC, and pack size carried from the prior prescription |  | NEW — needs physician approval Shown: Replaces the current-method question for returning patients with an Ecura birth control prescription |  |
| Are you currently using birth control pills, the patch, or the ring? |  | a. Yes, a birth control pill, and I want to continue the same pill b. Yes, the patch or ring, and I want to continue it c. Yes, but I want to switch d. No, I want to start birth control | Single select | If a → follow-up questions (pill search and substitution) If b → no search; patch and ring options shown in treatment selection as usual | If a → show option “Continue my current pill” in treatment selection |  | Continuation vs switch vs new start (continuation search is for pills only) |  |
|  | Which birth control pill are you currently taking? Start typing the name on your pack and select it from the list. | Searchable list of birth control pills only (oral contraceptives) from the e-prescribing drug database — patient types the name and selects the exact pill and strength “I can’t find my pill” → no free-text entry; patient continues the visit and chooses from Ecura’s birth control options | Search and select | If product selected → Green Flag If “I can’t find my pill” → Green Flag (handled as a switch) | Store the selected product with its NDC, ingredients, estrogen content, and pack size so the prescription is fully prepared for physician sign-off If the pill contains estrogen (combined pill) and any estrogen safety rule applies → hide option j (Continue my current pill) If “I can’t find my pill” → skip the generic question; hide option j; patient chooses from options a–i (or clinician choice) | I can’t find my pill: No problem — you’ll be able to choose from Ecura’s birth control options at the end of this visit. | No free-text entry: every prescription must be fully prepared for physician sign-off |  |
|  | Is it okay if your pharmacy gives you an equivalent generic version of this pill? | a. Yes, an equivalent generic is fine b. No, I need this exact pill | Single select | If b → Yellow Flag | If b → send prescription as Dispense as Written (no substitution) | b: We’ll ask your pharmacy not to substitute. Your pharmacy may need to order this product, and a specific brand may cost more. Please call your pharmacy to confirm they can fill it. | Modification (Dispense as Written) |  |
| When did your last menstrual period start? |  | a. Within the past 4 weeks b. More than 4 weeks ago c. I don’t get periods (for example, because of my current birth control) d. Not sure | Single select | If b or d → Red Flag If c → follow-up question | Red Flags→ Reject | b or d: Please take a home pregnancy test first. If it is negative, you are welcome to start a new visit. | Pregnancy (possible) | b or d: PCP |
|  | Why don’t you get periods? | a. My current birth control (pill, patch, ring, IUD, implant, or shot) stops or lightens my periods b. I had a hysterectomy (my uterus was removed) c. I had an endometrial ablation d. I have PCOS or irregular, infrequent periods e. Menopause (no period for 12 months or more) f. Other or not sure | Single select | If a or c → Green Flag If d → Yellow Flag If b, e or f → Red Flag | If d → add home pregnancy test instruction to End of Visit Summary (take a test before starting) If b, e or f → Reject | b or e: Birth control isn’t needed because pregnancy isn’t possible. Ecura’s birth control visit is for preventing pregnancy only. For other concerns, please talk with your primary care provider or gynecologist. f: Please take a home pregnancy test first. If it is negative, you are welcome to start a new visit. | a, c: Absent periods explained; continue (pregnancy is still possible after ablation, so contraception is appropriate) d: PCOS does not exclude the patient; pregnancy is less likely but possible — pregnancy test before starting b, e: OOS (contraception not needed; visit is for pregnancy prevention only) f: Pregnancy (possible) | b, e or f: PCP |
| Have you had unprotected sex since your last period? |  | a. Yes, within the past 5 days b. Yes, more than 5 days ago c. No | Single select | If a → Yellow Flag If b → Yellow Flag | If a → show Emergency Contraception message If b → add pregnancy test instruction to End of Visit Summary | a: Birth control pills do not prevent pregnancy from sex that has already happened. If you had unprotected sex in the past 5 days, you may want emergency contraception — you can start an Emergency Contraception visit. b: Please take a home pregnancy test 3 weeks after your most recent unprotected sex, even after starting the pill. | Modification (quick start; pregnancy test in 3 weeks) |  |
| Do you smoke cigarettes or use nicotine (including vaping)? |  | a. Yes b. No | Single select | If a AND age ≥35 → Yellow Flag If a AND age <35 → Green Flag | If a AND age ≥35 → hide all estrogen-containing options (combined pills, patch and ring) |  | Modification (USMEC category 4: combined pills, smoker ≥35) |  |
|  | Our records show you smoke or vape. Has that changed? | a. Yes, I still smoke or vape b. No, I quit | Single select (consistency check) | If a → smoking answer updated to Yes; ESTROGEN rule re-runs | Log answer in interview path |  | Automates an existing v5 rule Shown: Follow-up when “No” is selected for smoking and the record shows smoking |  |
| What was your most recent blood pressure reading (within the past 12 months)? |  | a. Less than 140/90 b. 140/90 to 159/99 c. 160/100 or higher d. Not sure / not checked in the past year | Single select | If b or d → Yellow Flag If c → Red Flag | If b or d → hide all estrogen-containing options (combined pills, patch and ring) If c → Reject | c: Your blood pressure needs to be evaluated before starting birth control. Please see your primary care provider within 1–2 weeks. | Modification (USMEC: BP ≥140/90 cat 3, unknown BP — no estrogen) Severe condition (BP ≥160/100) | c: PCP |
| System — blood pressure reading age |  | Shows the stored reading and date | System check | If the stored reading is older than 12 months → treated as “Not sure” | ESTROGEN rule applies (estrogen options hidden) unless a new reading is entered |  | Automates an existing v5 rule Shown: Blood pressure question |  |
| What is your height and weight? |  | Height (feet and inches) Weight (pounds) | Numeric entry | System calculates BMI from height and weight If weight ≥198 lb (90 kg) OR BMI ≥30 → Yellow Flag | If weight ≥198 lb (90 kg) OR BMI ≥30 → hide patch |  | Modification (patch label: may be less effective at ≥198 lb; higher estrogen exposure than pills — VTE risk with BMI ≥30) |  |
| Do you have any of the following? Select all that apply |  | a. Migraine headaches with aura (seeing flashing lights, zigzag lines or blind spots before the headache) b. History of a blood clot in the leg or lung (DVT or PE), or a known clotting disorder c. Diabetes for more than 20 years, or diabetes with eye, kidney or nerve damage d. Lupus e. Gallbladder disease that is currently causing symptoms f. Weight-loss surgery that bypasses part of the intestine (gastric bypass or similar) g. High blood pressure, even if controlled with medication h. None of the above | Multi select | If a, b, c, d, e or g → Yellow Flag If f → Yellow Flag | If a, b, c, d, e or g → hide all estrogen-containing options (combined pills, patch and ring) If f → hide all pills (combined and progestin-only); patch and ring remain If every option is hidden → Reject (no safe option) | If no options remain: Due to your responses, there are no birth control options that can be safely prescribed through this visit. Please see your primary care provider or OB/midwife. | Modification (US MEC 2024: category 3–4 for estrogen-containing methods, including adequately controlled hypertension) f: Malabsorptive bariatric surgery — oral contraceptive absorption may be reduced (US MEC category 3); non-oral methods unaffected | No safe option remaining: PCP (OB/midwife) |
| Have you ever had any of the following? Select all that apply |  | a. Breast cancer b. Stroke c. Heart attack or heart disease d. Liver tumor, cirrhosis, or active hepatitis e. Unexplained vaginal bleeding (between periods or after sex) that has not been evaluated f. None of the above | Multi select | If a, b, c, d or e → Red Flag | Red Flags→ Reject | Based on your answers, birth control should be started in person. Please see your primary care provider or OB/midwife within 1–2 weeks. | Severe conditions (USMEC category 4 / requires evaluation) | PCP (OB/midwife) |
| Are you taking any of the following medications? Select all that apply |  | a. Rifampin or rifabutin b. Seizure medications: carbamazepine, oxcarbazepine, phenytoin, phenobarbital, primidone, or topiramate (200 mg or more daily) c. Lamotrigine d. HIV medications e. St. John’s Wort f. None of the above | Multi select | If a or b → Red Flag If c → Yellow Flag If d or e → Yellow Flag | If a or b → Reject If c → hide all estrogen-containing options (combined pills, patch and ring) If d or e → Review Rx | a or b: This medication makes birth control pills, the patch, and the ring less effective. An IUD or the birth control injection works better with these medications. Please see your primary care provider or OB/midwife within 1–2 weeks. | Medication contraindication (enzyme inducers reduce efficacy of all Ecura hormonal options — US MEC category 3) c: Modification (US MEC category 3 for estrogen with lamotrigine monotherapy) d, e: Review Rx (effect varies by drug) | a or b: PCP (OB/midwife) |
| Do any of the following apply to you? Select all that apply |  | a. Kidney disease b. Adrenal insufficiency (Addison’s disease) c. Taking an ACE inhibitor or ARB (such as lisinopril or losartan) d. Taking spironolactone, eplerenone, another potassium-sparing diuretic, or potassium supplements e. Taking an NSAID (such as ibuprofen or naproxen) every day long-term f. Taking heparin g. None of the above | Multi select | If any of a–f → Yellow Flag | If a–f → hide all drospirenone options (d, e, g) and option j if the current pill contains drospirenone If every option is hidden → Reject (no safe option) |  | Modification (FDA label: drospirenone contraindicated in renal impairment and adrenal insufficiency; hyperkalemia risk with potassium-raising drugs) |  |
| Do you have any of the following? Select all that apply |  | a. Acne b. Painful periods or severe cramping c. Heavy periods d. Irregular periods e. PMS or PMDD (severe premenstrual mood symptoms) f. Endometriosis (diagnosed by a clinician) g. PCOS (diagnosed by a clinician) h. I would like fewer or no periods i. None of the above | Multi select | Informational — Green Flag | Display selected concerns on the physician dashboard next to the treatment options Does not hide or change any options |  | Helps the physician choose a method that also addresses these concerns (for example, generic Yaz for acne or PMDD; continuous use of a combined pill or ring to skip periods) |  |
|  | On your heaviest day, how often do you change a pad or tampon? | a. Every 1 to 2 hours b. Every 3 hours or more | Single select | If a → Yellow Flag | Physician review: consider anemia; heavy bleeding concern shown on dashboard |  | NEW — needs physician approval Shown: Follow-up when “Heavy periods” is selected in the other-concerns question |  |
|  | Do you pass clots larger than a quarter? | a. Yes b. No | Single select | If a → Yellow Flag | Physician review |  | NEW — needs physician approval Shown: Follow-up when “Heavy periods” is selected |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | Combined pills (estrogen + progestin): a) Norgestimate 0.25 mg / ethinyl estradiol 35 mcg (generic Sprintec). Take 1 tablet by mouth once daily. Dispense 3 packs (84 tablets). 3 refills. b) Levonorgestrel 0.15 mg / ethinyl estradiol 30 mcg (generic Levora / Portia). Take 1 tablet by mouth once daily. Dispense 3 packs (84 tablets). 3 refills. c) Norethindrone acetate 1 mg / ethinyl estradiol 20 mcg with iron (generic Junel Fe 1/20). Take 1 tablet by mouth once daily. Dispense 3 packs (84 tablets). 3 refills. d) Drospirenone 3 mg / ethinyl estradiol 0.02 mg (generic Yaz, such as Loryna). 24 active + 4 inactive tablets. Take 1 tablet by mouth once daily. Dispense 3 packs (84 tablets). 3 refills. e) Drospirenone 3 mg / ethinyl estradiol 0.03 mg (generic Yasmin, such as Syeda). 21 active + 7 inactive tablets. Take 1 tablet by mouth once daily. Dispense 3 packs (84 tablets). 3 refills. Progestin-only pills (no estrogen): f) Norethindrone 0.35 mg (“mini pill”). Take 1 tablet by mouth at the same time every day (within 3 hours). No placebo week. Dispense 3 packs (84 tablets). 3 refills. g) Drospirenone 4 mg (Slynd). 24 active + 4 inactive tablets. Take 1 tablet by mouth at the same time every day. If a tablet is more than 24 hours late, use a backup method for 7 days. Dispense 3 packs (84 tablets). 3 refills. Brand only. Patch (estrogen + progestin): h) Norelgestromin / ethinyl estradiol transdermal patch (generic Xulane). Apply 1 new patch once weekly on the same day for 3 weeks, then no patch for 1 week. Dispense 9 patches (3 months). 3 refills. Vaginal ring (estrogen + progestin): i) Etonogestrel / ethinyl estradiol vaginal ring (generic NuvaRing). Insert 1 ring and leave in place for 3 weeks, then remove for 1 week. Insert a new ring after the ring-free week. Dispense 3 rings (3 months). 3 refills. j) Continue my current pill (as selected above). Take 1 tablet by mouth once daily as directed on the package. Dispense a 3-month supply (3 cycles; number of packs based on the product’s pack size). 3 refills. k) I prefer my clinician to choose | Single select |  | Age 50 or older (from date of birth) → hide all estrogen-containing options (combined pills, patch, ring, and option j if the current pill contains estrogen); progestin-only pills remain Option j shown only if the patient chose to continue their current pill (pills only — patch and ring users choose options h or i) Option j: prescribe the exact pill selected by the patient from the e-prescribing drug database; send as Dispense as Written if the patient requested no substitution Option j sig: “Take 1 tablet by mouth once daily as directed on the package.” System calculates the number of packs for a 3-month supply from the selected product’s pack size (e.g., 3 × 28-day packs, 1 × 91-day pack) Hidden options are removed silently: the patient is not told that options were hidden or why If the current pill contains estrogen and any estrogen safety rule applies, hide option j |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required to select all to move further |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Birth Control
| Medication | Medication Information |
| Norgestimate / ethinyl estradiol (Sprintec) / Levonorgestrel / ethinyl estradiol (Levora, Portia) / Norethindrone acetate / ethinyl estradiol with iron (Junel Fe 1/20) / Drospirenone / ethinyl estradiol (generic Yaz) / Drospirenone / ethinyl estradiol (generic Yasmin) / Norelgestromin / ethinyl estradiol patch (Xulane) / Etonogestrel / ethinyl estradiol vaginal ring (NuvaRing) | What it is: Combined birth control that prevents pregnancy. How it works: The estrogen and progestin stop ovulation and thicken cervical mucus so sperm can’t reach an egg. Common side effects: Nausea, breast tenderness, headache, spotting between periods (usually improves after 3 months). When to seek care: Leg pain or swelling, chest pain, shortness of breath, sudden severe headache, vision changes, or numbness — call 911 or go to the ER. |
| Norethindrone 0.35 mg (“mini pill”) / Drospirenone 4 mg (Slynd) | What it is: Progestin-only birth control (no estrogen). How it works: Thickens cervical mucus and thins the uterine lining; some types also stop ovulation. Common side effects: Irregular bleeding or spotting, headache, breast tenderness. When to seek care: Severe abdominal pain, heavy bleeding, or a positive pregnancy test; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Continue my current pill | What it is: Your current birth control pill. How it works: Prevents pregnancy as it does now. Common side effects: The same as you experience now. When to seek care: Leg pain or swelling, chest pain, shortness of breath, sudden severe headache, or vision changes — call 911 or go to the ER. |



End of Visit Summary – Birth Control
Thank you for taking a moment to share your health information with us.
Based on your responses, hormonal birth control may be a safe option for you. Your clinician will review your answers to choose a method that fits your health history.
Your clinician will review your responses and determine whether this can be treated through this platform or if in-person evaluation is recommended. If appropriate, a medication will be selected based on your symptoms and medical history.
Personalized Notes (shown only when they apply)
• You had unprotected sex in the past 5 days. Birth control won’t prevent pregnancy from that encounter. Consider starting an Emergency Contraception visit.
[Developer: Shown only when unprotected sex in the past 5 days is reported]
• Please take a home pregnancy test 3 weeks after your most recent unprotected sex, even after starting birth control.
[Developer: Shown only when unprotected sex more than 5 days ago is reported]
• Because your periods are irregular or infrequent, please take a home pregnancy test before you start your birth control.
[Developer: Shown only when “I have PCOS or irregular, infrequent periods” is selected]
• We’ll ask your pharmacy to fill your exact pill without substitution. Please call your pharmacy to confirm they can fill it.
[Developer: Shown only when the patient asks for the exact pill (Dispense as Written)]
What to Expect
• Starting today (“quick start”): use condoms or avoid sex for the first 7 days on a combined pill, patch or ring, or the first 2 days on the progestin-only pill
• Spotting or irregular bleeding is common in the first 3 months and usually improves
• Take your pill at the same time every day
• If you had unprotected sex before starting, take a home pregnancy test 3 weeks later
When to Seek Care
• Leg pain or swelling, chest pain, or shortness of breath — call 911 or go to the ER
• Sudden severe headache, vision changes, numbness or weakness — call 911
• Heavy bleeding or bleeding that lasts more than 7 days
• A positive pregnancy test
General Education and Prevention Tips
• Set a reminder for your daily pill, weekly patch change, or monthly ring change
• If you miss a pill, follow the instructions in your pill pack or contact us
• Birth control pills do not protect against STIs — use condoms for STI protection
• Get your blood pressure checked at least once a year
• Vomiting or severe diarrhea within 3–4 hours of a pill can make it less effective

Medication Information INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.

# Canker sores
Introduction — Canker Sores (Oral Ulcers)
Canker sores are small, painful ulcers that develop inside the mouth, often on the cheeks, lips, or tongue. They can be triggered by stress, minor injury, certain foods, or underlying irritation.
Treatment focuses on reducing pain and promoting healing using medications such as triamcinolone dental paste, or topical numbing agents like lidocaine viscous.
If your symptoms sound consistent with canker sores and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire — Canker Sores
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Green Flag (eligible; no pregnant / possibly pregnant restriction) If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). |  |  |  |  |
| Where is the sore located? |  | a) Inside of lips b) Inside of cheeks c) Tongue d) Gums e) Other | Multi-select |  |  |  |  |  |
| Which symptoms are you experiencing? |  | a) Pain or tenderness b) Small round or oval sore c) White or yellow center with red border d) Burning or tingling before sore appears e) Difficulty eating or drinking | Multi-select | If e → Yellow Flag | Physician review: does not reject (lidocaine helps eating; severe cases are rejected by the fever/widespread sores question) |  | NEW — needs physician approval e: Difficulty eating or drinking |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Yellow Flag | 9–10 → physician review; otherwise continue |  | NEW — needs physician approval Shown: Follow-up when “Pain or tenderness” is selected |  |
| Do you have multiple sores or very large sores? |  | a) Yes b) No | Single-select | If a → yellow flag |  |  | Review image |  |
| Have your sores lasted longer than 2 weeks? |  | a) Yes b) No | Single-select | If a →  Red flag | Red Flags→ Reject |  | Severe symptoms |  |
| Do you have any of the following? (Select all that apply) |  | a. Fever (temperature of 100.4°F or greater) b. Fatigue c. Widespread sores in your mouth d. None of the above | Multi select | If any of a–c → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| Do you have sores on the outside of your lips or fluid-filled blisters? |  | a) Yes b) No | Single-select | If a → yellow flag |  |  | Review image/coinfection |  |
| Have you had canker sores before? |  | a) Yes b) No | Single-select |  |  |  |  |  |
| Have you recently had stress, mouth injury, or irritation (such as biting your cheek or dental work)? |  | a) Yes b) No | Single-select |  |  |  |  |  |
| Do you have any of the following? |  | a) Vitamin deficiency b) Frequent recurrence of sores c) Recent illness d) None of the above | Multi-select |  |  |  |  |  |
| About how many times a year do you get canker sores? |  | a. 1 to 3 times a year b. 4 to 11 times a year c. Monthly or more | Single select | If c → Yellow Flag | End of Visit Summary suggests a primary care evaluation |  | NEW — needs physician approval Shown: Follow-up when “Frequent recurrence of sores” is selected |  |
|  | Do you also have any of the following? | a. Diarrhea b. Weight loss c. Eye redness d. Genital sores e. None of the above | Multi select | If any of a–d → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when recurrence is 4 or more times a year | PCP |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provide information) | Autogenerate selection | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provide information) | Autogenerate selection |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment. Please select one treatment option. | a)Triamcinolone dental paste 0.1%. Apply to ulcer 4 times daily for 2 weeks or until ulcers heal. 15 grams. 1 refill.   b)Lidocaine viscous 2%. 5 mL undiluted, swished around the mouth and then spit out (do not swallow), up to 4 times daily as needed until the ulcer heals. Can also spot-apply directly to ulcer with cotton-tipped applicator up to 4 times daily as needed until the ulcer heals. 100 ml. 1 refill.    c) Dexamethasone 0.5 mg/5 mL oral solution — swish and spit. Swish 5 mL in the mouth for 2 minutes, then spit out; do not swallow. Use up to 4 times daily for up to 7 days. 100 mL. 0 refills. d) I prefer my clinician to choose | Single-select |  |  | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select  Required to select all to move further |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload a clear photo of the affected area. Clear photos help your clinician confirm the diagnosis. |  | Upload photo of the following:  1.Take a close up photo of the canker sore 2. Take a wider photo of the canker sore with the surrounding area | File Upload Required |  |  |  |  |  |




Medication Information — Canker Sores
| Medication | Medication Information |
| Triamcinolone 0.1% dental paste | What it is: A steroid paste for mouth sores. How it works: Reduces inflammation and forms a protective coating over the sore so it hurts less and heals faster. Common side effects: Mild irritation or burning; oral thrush with repeated use. When to seek care: White patches in the mouth, sores lasting more than 2 weeks, or signs of infection; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Lidocaine viscous 2% | What it is: A numbing liquid for painful mouth sores. How it works: Temporarily blocks pain signals from the nerves in the area. Common side effects: Temporary numbness, mild irritation. When to seek care: Trouble swallowing, numbness that doesn’t wear off, irregular heartbeat, or confusion (from swallowing too much); Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Dexamethasone 0.5 mg/5 mL (swish and spit) | What it is: A steroid mouth rinse for several sores or sores at the back of the mouth. How it works: Reduces inflammation in the mouth lining when swished and spit out. Common side effects: Mild irritation; oral thrush with repeated use. When to seek care: White patches in the mouth, sores lasting more than 2 weeks; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary — Canker Sores
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms are consistent with canker sores, also known as oral ulcers. These are common, non contagious sores that develop inside the mouth and are often triggered by minor injury, irritation, stress, or certain foods. Unlike cold sores, canker sores do not occur on the outside of the lips and are not caused by a viral infection.
Your clinician will review your information carefully and select the most appropriate treatment. Treatment is focused on reducing pain, protecting the area, and helping the sore heal more quickly.
Over the counter options such as protective pastes, barrier gels, or oral pain relief products may also help reduce discomfort and protect the sore while it heals. These can be used as supportive care in addition to your prescribed treatment.
Personalized Notes (shown only when they apply)
Because you get canker sores often, please see your primary care provider. Frequent sores can sometimes be linked to low iron, vitamin B12, or folate, or to another condition that can be treated.
[Developer: Shown only when the patient gets canker sores monthly or more]
What to Expect
You can expect gradual improvement after starting treatment. Many patients begin to notice pain relief within a few days, although complete healing may take 1 to 2 weeks.
It is normal for the sore to remain sensitive during the healing process. Avoiding irritation from certain foods and maintaining good oral hygiene can help speed recovery.  Consistent use of your treatment as directed will help improve symptoms and promote healing.
When to Seek Care
Seek medical care if you experience:
- Sores that last longer than 2 weeks
- Severe or worsening pain
-  Difficulty eating or drinking
- Fever or widespread sores in the mouth
-  Frequent or recurring sores
If you are unsure, it is always appropriate to seek further evaluation.
General Education and Prevention Tips
To help prevent recurrence and support healing:
- Avoid spicy, acidic, or irritating foods
-  Maintain good oral hygiene using a soft toothbrush
-  Avoid biting or injuring the inside of your mouth
-  Manage stress when possible
-  Identify and avoid triggers if sores occur frequently
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health
 

# Cold sores outbreak
Introduction — Cold Sores (Herpes Simplex Virus Type 1)
Cold sores are caused by the herpes simplex virus and typically appear as painful blisters or sores around the lips. They may be preceded by tingling, burning, or itching and can be triggered by stress, illness, or sun exposure.
Treatment typically includes antiviral medications such as oral or topical acyclovir, oral valacyclovir, or oral famciclovir, which are most effective when started at the first sign of symptoms.
If your symptoms sound consistent with cold sores and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire — Cold Sores
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: famciclovir Yellow Flag (e) → hide: famciclovir If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “If you have a sore on your breast, don’t nurse or feed pumped milk from that side until it has healed. Cover other sores and wash your hands before handling your baby.” |  | Modification | No safe option remaining: PCP (OB/midwife) |
| Is this your first cold sore outbreak? |  | a) Yes b) No | Single-select | If b → Follow up question If a → Yellow Flag (confirm diagnosis from photo) | If a → show only first-episode valacyclovir (1 g twice daily × 7 days); hide recurrent options a–d |  | First episode of suspected HSV-1. It can be managed here if mild, localized single lesion instead if it is herpetic gingivostomatitis, which requires escalation. |  |
|  | How many cold sore outbreaks do you typically have per year? | a.1–2 per year b.3–5 per year c.6 or more per year | Single-select |  |  |  |  |  |
| Where are the sores located? |  | a) Outside lips b) Border of lips c) Around mouth d) Inside mouth (gums, tongue, or cheeks) e)Near or around the nose f)Near or around the eye | Multi-select | If d only → yellow flag   If f only → Red flag and follo up question | Red Flags→ Reject |  | Review image Inconsistent symptoms |  |
|  | Do you have any of these eye symptoms? | a. Eye pain b. Eye redness c. Light sensitivity d. Blurred vision e. None of the above | Multi select | If any of a–d → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Near or around the eye” is selected with any other location | ER / same-day eye care |
| Which symptoms are you experiencing? (Select all that apply) |  | a) Tingling or burning before sores appear b) Small fluid filled blisters c) Crusting or scabbing lesions d) Pain or tenderness e) Swelling around lips | Multi-select |  |  |  |  |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Yellow Flag | 9–10 → physician review; otherwise continue |  | NEW — needs physician approval Shown: Follow-up when “Pain or tenderness” is selected |  |
| Are you experiencing any of the following? (Select all that apply) |  | a.Fever (temperature of 100.4°F or greater) b.Swollen lymph nodes (neck or jaw) c.Headache d.Fatigue or malaise e.Difficulty eating or drinking due to pain f.None of the above |  | If e → Red Flag If a or b AND this is the first outbreak → Yellow Flag | Red Flags → Reject Yellow → physician review (possible primary herpes infection) |  | e: Severe symptoms (dehydration risk; herpetic gingivostomatitis) a, b with first outbreak: possible primary infection | e: Urgent Care |
| How long have your symptoms been present? |  | a) Less than 48 hours b) 2 to 5 days c) More than 5 days | Single-select | If c → Yellow Flag | Physician review: antivirals work best within 48–72 hours; does not reject (patients may also be requesting medication for future outbreaks) |  | Timing |  |
| What typically triggers your cold sores? (Select all that apply) |  | a.Sun exposure b.Stress c.Illness or fever d.Menstrual period e.Fatigue or lack of sleep f.Unknown g.Not applicable (first outbreak) | multiselect |  |  |  |  |  |
| Do you have any of the following conditions? (Select all that apply) |  | a.HIV/AIDS  b.Cancer or currently receiving chemotherapy  c.Organ transplant recipient  d.Taking immunosuppressive medications (steroids, bioClinical Logics, etc.)  e.Kidney disease or reduced kidney function  f.Autoimmune disease  g.Eczema or atopic dermatitis   h.None of the above | multi-select | If a,b,c,d,e → Red flags | Red Flags→ Reject |  | Severe Conditions |  |
| Are there clusters of painful sores spreading on your skin beyond your lips? |  | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Eczema or atopic dermatitis” is selected in the conditions question | ER |
| System — prior Ecura cold sore visits (cross-visit) |  | Automatic from the record | System check | If this is the 3rd cold sore visit in 12 months → Yellow Flag | End of Visit Summary suggests a Cold Sore Prevention visit |  | NEW — needs physician approval Shown: Runs at submission |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provide information) | Autogenerate selection | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provide information) | Autogenerate selection |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment. Please select one treatment option. | a) Valacyclovir 1000 mg. Take 2 tablets by mouth twice a day, 12 hours apart, for 1 day, starting at the first sign of tingling (total 4 tablets in one day). 28 tablets (Enough to treat 7 outbreaks). 2 refills.   b) Acyclovir 400mg. Take 1 tablet five times a day for five days. 25 tablets. 2 refills.   c) Famciclovir 500mg. Take 3 tablets by mouth once. 21 tablets (Enough to treat 7 outbreaks) 2 refills.   d) Acyclovir 5% cream. Apply 5 times a day for 4 days. 5 grams. 2 refills.  e) First outbreak only: Valacyclovir 1,000 mg. Take 1 tablet by mouth twice a day for 7 days. 14 tablets. 0 refills. f) I prefer my clinician to choose | Single-select |  | If first outbreak → show only option e; if not first outbreak → hide option e (options a–d are for recurrent outbreaks) | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select Required to select all to move further |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload a clear photo of the affected area. Clear photos help confirm the diagnosis. |  | Remove lipstick, lip balm, or any topical products from your lips - show clean, untreated skin. Upload photo:  1.Close-up of affected area - photograph the lesion(s) from 4-6 inches away, ensuring vesicles, crusting, or ulceration are clearly visible | File Upload Required |  |  |  |  |  |


Medication Information — Cold Sores
| Medication | Medication Information |
| Valacyclovir 1,000 mg (first outbreak) / Valacyclovir 1,000 mg | What it is: An antiviral medicine for herpes infections (cold sores and genital herpes). How it works: Turns into acyclovir in the body and stops the herpes virus from copying itself, which shortens outbreaks and speeds healing. Common side effects: Headache, nausea, stomach pain, dizziness. When to seek care: Confusion, severe rash, decreased urination, or unusual bruising; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Acyclovir 400 mg | What it is: An antiviral medicine for herpes infections. How it works: Stops the herpes virus from copying itself, which shortens outbreaks and speeds healing. Common side effects: Nausea, diarrhea, headache. When to seek care: Confusion, severe rash, decreased urination; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Famciclovir 500 mg | What it is: An antiviral medicine for herpes infections. How it works: Turns into penciclovir in the body and stops the herpes virus from copying itself. Common side effects: Headache, nausea, diarrhea, tiredness. When to seek care: Confusion, severe rash, decreased urination; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Acyclovir 5% cream | What it is: An antiviral cream for mild cold sores. How it works: Stops the herpes virus from copying itself in the skin where it is applied. Common side effects: Mild burning, stinging, or dryness. When to seek care: Sores spreading or not healing after 10 days, or eye pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary — Cold Sores
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms are consistent with cold sores, which are caused by the herpes simplex virus. Cold sores commonly appear as small, painful blisters around the lips or mouth and may begin with tingling, burning, or itching before the sore becomes visible. These outbreaks are common and can be triggered by stress, illness, sun exposure, or fatigue.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are currently taking. Treatment works best when started early and can help reduce the severity and shorten the duration of your symptoms.
For best results, treatment should be started at the first sign of symptoms, such as tingling, burning, or itching.
Personalized Notes (shown only when they apply)
If you have a sore on your breast, don’t nurse or feed pumped milk from that side until it has healed. Cover other sores and wash your hands before handling your baby.
[Developer: Shown only when the patient is breastfeeding]
Because you’ve had several cold sore outbreaks this year, a Cold Sore Prevention visit may help. Daily medication can reduce how often outbreaks happen.
[Developer: Shown only for a 3rd cold sore visit at Ecura in 12 months]

What to Expect
Cold sores typically heal within 7 to 10 days, even without treatment. With medication, symptoms may improve faster and the outbreak may be less severe.
You may notice:
-  Pain, burning, or tingling before the sore appears
-  Blistering followed by crusting and healing
-  Mild discomfort while eating or speaking
It is common for cold sores to recur in the same area over time.

When to Seek Care
Seek care if you experience:
- Symptoms that worsen or do not improve within 10 days
-  Severe pain or spreading lesions
-  Frequent or recurrent outbreaks
-  Eye redness, pain, or vision changes
-  Fever or signs of a more serious infection
-  Any new or concerning symptoms
Or signs of a medication reaction such as rash, swelling, or difficulty breathing

General Education and Prevention Tips
Cold sores are contagious, especially when blisters are present.
- Avoid close contact such as kissing while lesions are active
-  Do not share utensils, lip balm, towels, or personal items
-  Wash your hands after touching the affected area
-  Avoid picking or scratching the lesion to reduce risk of spreading or scarring
-  Use lip balm with sunscreen to help prevent sun triggered outbreaks
-  Manage common triggers such as stress, fatigue, or illness when possible
Starting treatment early at the first sign of symptoms can significantly improve outcomes and may help shorten future outbreaks.
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health

# Cold Sore Suppressive Therapy
Introduction — Cold Sore Prevention (Herpes Labialis)
Cold sores are caused by the herpes simplex virus and can recur due to triggers such as stress, illness, or sun exposure. For individuals who experience frequent outbreaks, preventive treatment can help reduce how often cold sores occur and lessen their severity.
Preventive treatment typically involves daily antiviral medications such as oral acyclovir or oral  valacyclovir, which work by suppressing the virus and lowering the risk of future outbreaks.
If your symptoms sound consistent with cold sores and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire — Cold Sore Prevention (Herpes Labialis)
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject If e → add to End of Visit Summary: “If you have a sore on your breast, don’t nurse or feed pumped milk from that side until it has healed. Cover other sores and wash your hands before handling your baby.” | b or c: Treatment through this visit isn’t recommended during pregnancy. Please see your primary care provider or OB/midwife within 1–2 weeks. | Pregnancy | b or c: PCP (OB/midwife) |
| System — Ecura prevention refill (cross-visit) |  | Shows: “How many outbreaks have you had since starting daily medication?” a. None b. 1 c. 2 or more | Single select | If c → Yellow Flag | Physician review of dose |  | NEW — needs physician approval Shown: Start of the CIF for refills |  |
| How often do you get cold sores? |  | a) Fewer than 2 times per yeara) Fewer than 2 times per year b) 2 to 3 times per year c) 4 to 5 times per year d) 6 or more times per year b) 2 to 5 times per year c) 6 to 9 times per year d) 10 or more times per year | Single Select | If a → Yellow Flag (daily prevention may not be needed; the Cold Sores visit may fit better)If a or b → follow-up: “Are your outbreaks severe — lasting more than 10 days, spreading widely, or leaving scars?”   Not severe → Red Flag (episodic treatment preferred — redirect to the Cold Sores visit)   Severe → eligible If c or d (4 or more a year) → eligible If b, c or d → no flag | If a, b or c → hide option b (valacyclovir 1,000 mg daily)One dose level for all eligible patients — the 500 mg vs 1,000 mg split is removed If d → hide option a (valacyclovir 500 mg once daily) Acyclovir is shown for all frequencies | With fewer than 4 cold sores a year, daily prevention usually isn’t needed. Treating each outbreak at the first tingle works well — start a Cold Sores visit to get a treatment you can keep on hand. | Modification (valacyclovir label: 500 mg daily for fewer than 10 recurrences a year; 1,000 mg daily for 10 or more)Evidence (off-label — no FDA-labeled suppression regimen exists for herpes labialis; the previous 10-per-year rule came from GENITAL herpes labeling): Baker & Eisen 2003, valacyclovir 500 mg daily in patients with 4+ recurrences/year; Rooney 1993, acyclovir 400 mg twice daily in patients with 6+ recurrences/year (both 4-month trials) | Not severe and fewer than 4/year: Cold Sores visit (episodic) |
| Are your outbreaks triggered by predictable events? Examples: stress, illness, sun exposure |  | a) Yes  b) No | Single Select |  |  |  |  |  |
| Do you currently have an active cold sore? |  | a) Yes  b) No | Single Select | If a → Follow up question |  |  |  |  |
|  | You indicated you have an active cold sore. Preventive treatment does not treat current outbreaks.  Are you still seeking preventive therapy at this time? | a) Yes, I would like preventive treatment for future outbreaks  b) No, I would like treatment for my current cold sore | Single select. | b→ HARD STOP |  | You may benefit from treatment for your current cold sore. Please return to the main menu and select the Cold Sore Treatment option for appropriate care. | Wrong proceed |  |
| Do you have any of the following symptoms? Select all that apply |  | a) Pain b) Fever (temperature of 100.4°F or greater)  c) Difficulty swallowing  d) Eye involvement e) None of the above | Multi Select | If a, b, c, or d → Red Flag Pain → pain rating (0–10) instead of an immediate Red Flag; 9–10 Red Flag, 7–8 Yellow Flag | Red Flags→ Reject |  | Severe symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue | Pain this severe needs to be checked in person. Please go to an urgent care clinic or see your primary care provider today. | NEW — needs physician approval Shown: Follow-up when “Pain” is selected | Urgent Care |
| Do you have any of the following conditions? (Select all that apply) |  | a.HIV/AIDS  b.Cancer or currently receiving chemotherapy  c.Organ transplant recipient  d.Taking immunosuppressive medications (steroids, bioClinical Logics, etc.)  e.Kidney disease or reduced kidney function  f.Autoimmune disease  g.Eczema or atopic dermatitis   h.None of the above | multi-select | If a,b,c,d,e → Red Flag | Red Flags→ Reject |  | Severe Conditions |  |
| Are you currently taking antiviral medications? |  | a) Yes  b) No | Single Select | If a → yellow flag |  |  | Review rx   Pt currently taking antiviral therapy. Do not duplicate therapy. Approve only if appropriate within standard regimen, otherwise refer for in person evaluation. |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient input) | Free Text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient input) | Free Text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment. Please select one treatment option. | a) Valacyclovir 500 mg. Take 1 tablet by mouth once a day. 90 tablets. 1 refill (reassess at about 6 months). b) Acyclovir 400 mg. Take 1 tablet twice a day. 180 tablets. 1 refill (reassess at about 6 months). c) I prefer my clinician to choose | Single-select | Patient-facing reasons: valacyclovir — convenient once-a-day prevention; acyclovir — effective, lower-cost, twice a day | Physician guidance (NEW — needs physician approval): off-label suppressive therapy for herpes labialis; valacyclovir 1,000 mg option removed; reassess need at about 6 months (trials ran 4 months); 2+ breakthroughs on therapy → review |  |  |  |
| Please confirm before submitting: Select all to confirm |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi Select Required to select all to move further |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |




Medication — Cold Sore Prevention (Herpes Labialis)
| Medication | Medication Information |
| Valacyclovir 500 mg once daily | What it is: An antiviral medicine for herpes infections (cold sores and genital herpes). How it works: Turns into acyclovir in the body and stops the herpes virus from copying itself, which shortens outbreaks and speeds healing. Common side effects: Headache, nausea, stomach pain, dizziness. When to seek care: Confusion, severe rash, decreased urination, or unusual bruising; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Acyclovir 400 mg twice daily | What it is: An antiviral medicine for herpes infections. How it works: Stops the herpes virus from copying itself, which shortens outbreaks and speeds healing. Common side effects: Nausea, diarrhea, headache. When to seek care: Confusion, severe rash, decreased urination; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary – Cold Sore Prevention
Thank you for taking a moment to share your health information with us.
Based on your responses, you may be a candidate for preventive treatment for cold sores, which are commonly caused by the herpes simplex virus type 1. Preventive therapy is used to reduce how often outbreaks occur and to lessen their severity when they do happen. This is especially helpful for individuals who experience frequent or bothersome recurrences.
Your clinician will review your responses and determine whether this can be treated through this platform or if in-person evaluation is recommended. If appropriate, a preventive antiviral medication will be selected based on your medical history, frequency of outbreaks, and current medications.
Personalized Notes (shown only when they apply)
• If you have a sore on your breast, don’t nurse or feed pumped milk from that side until it has healed. Cover other sores and wash your hands before handling your baby.
[Developer: Shown only when the patient is breastfeeding]

What to Expect
• Preventive medication is typically taken daily to reduce how often outbreaks occur
• It may take several weeks to notice a decrease in frequency or severity
• Breakthrough outbreaks can still happen but are often milder and shorter
• Consistent daily use provides the best results

When to Seek Care
• Lesions that do not heal within 10 to 14 days
• Severe pain, spreading sores, or difficulty eating or drinking
• Frequent outbreaks despite preventive therapy
• Signs of a medication reaction such as rash, swelling, dizziness, or difficulty breathing

General Education and Prevention Tips
• Common triggers include stress, illness, sun exposure, and fatigue
• Use lip balm with SPF to help prevent sun-triggered outbreaks
• Avoid kissing or sharing items during active outbreaks to reduce spread
• Start treatment early at the first sign of tingling or burning if outbreaks occur
• Maintain good hydration, sleep, and stress management

Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.
# Dandruff
Introduction — Dandruff
Dandruff is a common scalp condition that causes flaking, itching, and sometimes redness. It can be triggered by excess oil, yeast on the scalp, or sensitivity to hair products. Symptoms may come and go over time.
At Ecura, we treat dandruff using medications such as antifungal shampoos (ketoconazole 2% shampoo, selenium sulfide shampoo, ciclopirox shampoo) and topical anti inflammatory treatments (fluocinolone solution, betamethasone lotion) to reduce flaking, itching, and irritation.
This form is intended for mild to moderate dandruff. More severe symptoms or scalp conditions may require in person evaluation.
If your symptoms sound consistent with dandruff and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire—Dandruff
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend logic | Patient Facing Warning | Clinical note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: betamethasone dipropionate 0.05% lotion, selenium sulfide 2.25% shampoo, clobetasol 0.05% shampoo If every treatment option is hidden → Reject (no safe option) | If no options remain: Due to your responses, there are no medications that can be safely prescribed through this visit. Please contact your primary care provider or OB/midwife. | Modification | No safe option remaining: PCP (OB/midwife) |
| System — prior Ecura dandruff prescription (cross-visit) |  | Shows: “How did [drug] work for you last time?” a. It cleared my symptoms b. It helped partly c. No change d. It caused side effects | Single select | Engine standard outcome rules | No change or helped partly → shown last Side effects → greyed out |  | NEW — needs physician approval Shown: Start of the CIF for returning patients with an Ecura dandruff prescription |  |
| Which of the following symptoms do you have? |  | a) Itching of the scalp b) Redness or greasy patches on scalp or face c) Thick yellow scales, crusting, or oozing d) Fine, dry, white flakes e) None of the above | Multi select | If e → Red Flag If c → Yellow Flag | Red Flags→ Reject If c → physician review of photo (possible infection or other scalp condition) |  | Inconsistent symptoms c: Review image |  |
| How long have you had these symptoms? |  | a) Less than 2 weeks b) 2 to 6 weeks c) More than 6 weeks | Single select |  |  |  |  |  |
| Where are your symptoms located? |  | a) Scalp only b) Scalp and eyebrows c) Scalp and face (around nose, ears) d) Widespread | Single select | If d → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| Have you tried over the counter dandruff treatments? |  | a) Yes b) No | Single select | If a → follow-up questions (which treatment; how did it work) |  |  |  |  |
|  | Which treatment did you use? | a. Ketoconazole 1% shampoo (Nizoral) b. Selenium sulfide shampoo (Selsun Blue) c. Zinc pyrithione shampoo (Head & Shoulders) d. Coal tar shampoo (Neutrogena T/Gel) e. Salicylic acid shampoo f. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → that option is shown last Side effects → that option is greyed out (“Side effects reported”) |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” is selected for over-the-counter treatments |  |
| Do you have any of the following symptoms? Select all that apply |  | a) Hair loss or bald patches   b) Thick, well defined plaques with silvery scale   c) Areas with broken hairs or black dots   d) Painful bumps, pus, or swelling on the scalp   e) Ring shaped or circular rashes   f) Rash spreading beyond the scalp, face, or chest   g) None of the above | Multi select | If a, b, c, d, e, or f → Red Flag | Red Flags→ Reject |  | Severe Symptoms |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provide information) | Autogenerate selection | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provide information) | Autogenerate selection |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment. You may select one antifungal treatment and/or one anti inflammatory treatment depending on your symptoms. | Antifungal Treatment a) Ketoconazole 2% shampoo. Apply 1-2 tsp daily to scalp, leave on for 5 minutes before rinsing. As symptoms improve, reduce to 2-3 times weekly for maintenance. 120 ml. (~12 washes). 1 refill.   b)Ciclopirox 1% shampoo.  Apply about 1 tsp (up to 2 tsp for long hair) to wet scalp, lather, leave on for 3 minutes, then rinse. Use twice weekly for 4 weeks, with at least 3 days between applications (labeled regimen). 120 ml.  1 refill.   c) Selenium Sulfide 2.25% shampoo. Apply 1-2 tsp daily to scalp, leave on for 5 minutes before rinsing. As symptoms improve, reduce to 2-3 times weekly for maintenance. 180 ml  (~18 washes). 1 refill.   Topical Steroid Treatment d) Fluocinolone acetonide 0.01% solution. Apply a thin film to the affected scalp area 1-2 times a day for up to 2 weeks during flares. 60 ml. 1 refill  e)betamethasone dipropionate 0.05% lotion. Apply a few drops to the affected scalp area and massage lightly until it disappears, twice daily. 60 ml (4 week supply). 1 refill.   Facial and Severe Scalp Treatment f) Ketoconazole 2% cream (face). Apply to flaky areas of the face (eyebrows, beside the nose, behind the ears) once or twice daily for 2–4 weeks. 30 grams. 1 refill. g) Clobetasol 0.05% shampoo. Apply to a dry scalp, leave on for 15 minutes, then rinse. Use once daily for up to 4 weeks. 118 ml. 0 refills. h) I prefer my clinician to choose | Patients can select one antifungal treatment and/or one steroid treatment. | Continue | Selection groups: one antifungal shampoo (a–c) at most; one steroid (d, e, or g) at most; face cream (f) optional; at least one treatment required Show option f (ketoconazole cream, face) only when the location is “Scalp and eyebrows” or “Scalp and face” |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select  Required to select all to move further |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Upload a photo of the affected area |  | a)  Take at least one close up photo of your scalp  b) Take  one wider photo of the scalp | File upload  Required |  |  |  |  |  |


Medications - Dandruff
| Medication | Medication Information |
| Ketoconazole 2% shampoo | What it is: An antifungal medicated shampoo for dandruff. How it works: Reduces the yeast (Malassezia) on the scalp that drives flaking and inflammation. Common side effects: Mild dryness, irritation, or change in hair texture. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ciclopirox 1% shampoo | What it is: An antifungal medicated shampoo for persistent dandruff. How it works: Reduces scalp yeast and calms inflammation. Common side effects: Mild itching, burning, or redness. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Selenium sulfide 2.25% shampoo | What it is: A medicated shampoo for dandruff. How it works: Slows skin-cell turnover on the scalp and reduces yeast, decreasing flakes and itching. Common side effects: Mild irritation, dryness, or oily hair; may discolor light or chemically treated hair. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Fluocinolone 0.01% solution | What it is: A mild steroid solution for scalp inflammation. How it works: Calms itching and redness by reducing immune activity in the scalp. Common side effects: Mild burning, dryness, or irritation. When to seek care: Skin thinning, worsening rash, or signs of infection; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Betamethasone dipropionate 0.05% lotion / Clobetasol 0.05% shampoo | What it is: A high-potency steroid for severe or stubborn inflammation, for short-term use only. How it works: Strongly reduces the immune activity in the skin that causes inflammation and thickened skin. Common side effects: Burning, dryness, skin thinning, stretch marks, or lightening; can be absorbed into the body with heavy use. When to seek care: Skin thinning, stretch marks, worsening rash, or signs of infection; use for no longer than directed; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ketoconazole 2% cream (face) | What it is: An antifungal cream for flaking on the face and eyebrows. How it works: Reduces the yeast on the skin that causes flaking and redness. Common side effects: Mild irritation or burning. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |



End of Visit Summary — Dandruff
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms are consistent with dandruff, a common condition that causes flaking and itching of the scalp. It is often related to a natural yeast on the skin and may be worsened by stress, weather changes, or certain hair products.
Your clinician will review your information carefully and select the most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking. Treatment may include medicated shampoos or topical treatments to help reduce flaking, itching, and inflammation.
What to Expect
With treatment, symptoms often improve within 1 to 2 weeks, though some cases may take longer to fully resolve.
- You may notice:
- Reduced flaking and itching
- Improvement in redness or irritation
- Gradual control of symptoms over time
Dandruff can be a recurring condition, and maintenance treatment may be needed.

When to Seek Care
Seek care if you experience:
- Symptoms that worsen or do not improve after several weeks of treatment
- Severe redness, swelling, or pain
- Hair loss or spreading rash
- Signs of infection such as drainage or pus
- Any new or concerning symptoms
- Or signs of a medication reaction such as rash, swelling, or difficulty breathing

General Education and Prevention Tips
- Use medicated shampoos as directed and allow them to sit on the scalp before rinsing
- Avoid harsh hair products that may irritate the scalp
- Wash hair regularly based on your hair type and symptoms
- Manage triggers such as stress and weather changes when possible
- Avoid scratching to reduce irritation and risk of infection
Consistent use of treatment can help control symptoms and reduce recurrence.
An over-the-counter zinc pyrithione shampoo (such as Head & Shoulders) can be used between treatments to keep dandruff under control.
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health

# Eczema
Introduction — Eczema
Eczema is a common skin condition that causes dry, itchy, and inflamed skin. It can come and go over time and may be triggered by irritants, weather changes, stress, or allergies.
At Ecura, we treat eczema using medications such as topical corticosteroids (hydrocortisone, triamcinolone, desonide, mometasone, clobetasol, or betamethasone) or  topical calcineurin inhibitors (pimecrolimus cream or tacrolimus ointment) to reduce inflammation and relieve itching.
This form is intended for mild to moderate eczema. More severe or widespread symptoms may require in person evaluation.
If your symptoms sound consistent with eczema and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Eczema
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend logic | Patient Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Age under 18 |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: clobetasol 0.05%, betamethasone dipropionate 0.05%, pimecrolimus 1%, tacrolimus 0.1%, tacrolimus 0.03%, roflumilast 0.15% (Zoryve) If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “Do not apply to the nipple or areola; wash hands before nursing.” |  | Modification | No safe option remaining: PCP (OB/midwife) |
| Which of these symptoms do you have? (Select all that apply) |  | a. Dry skin b. Itching c. Red or inflamed patches d. Rough, scaly, or thickened patches e. Small bumps or tiny blisters f. None of the above | Multi select | If f → Red Flag | Red Flags→ Reject |  | Inconsisten symptoms |  |
| Where is the affected area located? |  | a) Face b) Eyelids c) Neck d) Arms e) Legs f) Hands g) Feet h) Chest, back, or stomach i) Skin folds (armpits, groin, or under the breasts) | Multi select |  |  |  |  |  |
| How long have you had these symptoms? |  | a) Less than 2 weeks b) 2 to 6 weeks c) More than 6 weeks | Single select |  |  |  |  |  |
| Are your symptoms worsening or spreading? |  | a) Yes b) No | Single select | If a → Yellow Flag | Physician review of photos |  |  |  |
| Do you have any of the following in the affected area? (Select all that apply) |  | a. Cracking b. Bleeding c. Pain d. None of the above | Multi select | If a or b → Yellow Flag If c → pain rating (0–10) |  |  | Review image Cracking, bleeding, or severe pain suggests more severe eczema or possible secondary infection. Confirm no signs of infection and assess if condition remains appropriate for topical therapy. |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue | . | NEW — needs physician approval Shown: Follow-up when “Pain” is selected for the affected area | Urgent Care |
| Do you have yellow crusting, oozing, or signs of infection? |  | a) Yes b) No | Single select | If a → follow-up questions (fever, drainage, spreading redness, warmth or swelling, punched-out sores) | Reject only if a follow-up shows signs of infection; otherwise continue with a Yellow Flag |  | Severe symptoms |  |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Yes” to yellow crusting, oozing, or signs of infection | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or weeping fluid c. Yellow or honey-colored crust, cloudy fluid, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) |  | NEW — needs physician approval Shown: Follow-up when “Yes” to yellow crusting, oozing, or signs of infection | Urgent Care |
|  | Is there redness spreading beyond the area, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Yes” to yellow crusting, oozing, or signs of infection | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring → Yellow Flag (review photos) | Red Flags → Reject; otherwise continue |  | NEW — needs physician approval Shown: Follow-up when “Yes” to yellow crusting, oozing, or signs of infection | Urgent Care |
|  | Do you have painful, clustered, punched-out sores or blisters on your eczema? | a. Yes b. No | Single select | If a → Red Flag (emergency) | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Yellow crusting, oozing, or signs of infection” = Yes (refines urgency) | ER / Urgent Care |
| Have you tried over-the-counter treatments (moisturizers, hydrocortisone)? |  | a) Yes b) No | Single select | If a → follow-up questions (which treatment; how did it work) |  |  |  |  |
|  | Which treatment did you use? | a. Over-the-counter hydrocortisone 1% b. Moisturizers or emollients c. Colloidal oatmeal products d. Antihistamines for itching e. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → that option is shown last (hydrocortisone 1% → hydrocortisone 2.5%) Side effects → that option is greyed out |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” is selected for over-the-counter treatments |  |
| Do you have moderate or severe liver disease (such as cirrhosis)? |  | a. Yes b. No | Single select | If a → Yellow Flag | If a → hide roflumilast |  | Modification (roflumilast label contraindication) |  |
| Do you have a history of asthma or seasonal allergies? |  | a) Yes b) No | Single select |  |  |  |  |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient input) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient input) | Free text |  |  |  |  |  |
| System — prior Ecura steroid prescription (cross-visit) |  | Shows: “In the past month, how many days did you use [steroid] on your face?” a. 0 to 7 days b. 8 to 14 days c. More than 14 days | Single select | If c → Yellow Flag; tacrolimus 0.03% shown first for the face | Physician review: steroid overuse on the face |  | NEW — needs physician approval Shown: Start of the treatment step for returning patients |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment. Please select one treatment option. | a) hydrocortisone 2.5%. Apply thin layer to affected area 1-2x daily. 30 grams. 1 refill.  - Cream - Ointment b) Desonide 0.05%. Apply thin layer to affected area 1-2x daily. 30 grams. 1 refill - Cream - Ointment  c)triamcinolone 0.1%. Apply thin layer to affected area once daily. 30 grams. 1 refill - Cream - Ointment  d)mometasone cream 0.1%. Apply thin layer to affected area once daily. 30 grams. 1 refill - Cream - Ointment  e)Clobetasol 0.05% Apply thin layer to affected area once daily 15 grams for up to 2 weeks; do not apply to face, groin, or armpits, . 0 refills  - Cream - Ointment  f) betamethasone dipropionate 0.05%. Apply thin layer to affected area once daily for up to 2 weeks; do not apply to face, groin, or armpits, . 15 grams. 1 refill.  - Cream - Ointment   g) Pimecrolimus 1% cream.  Apply thin layer to affected area twice daily. 30 grams. 1 refills  h) Tacrolimus 0.1%Ointment. Apply thin layer to affected area twice daily. 30 grams. 1 refills    i) Tacrolimus 0.03% ointment. Apply a thin layer to affected areas twice daily; preferred for the face, eyelids, and skin folds. 30 grams. 1 refill. j) Fluticasone 0.05% cream. Apply a thin layer to affected areas twice daily for up to 2 weeks. Once clear, may apply twice weekly to areas that usually flare to help prevent flares. 30 grams. 1 refill. k) Roflumilast 0.15% cream (Zoryve). Apply a thin layer to affected areas once daily. 60 grams. 1 refill. Brand-name only and may be expensive. l) I prefer my clinician to choose | Single select (Can choose one steroid treatment and if needed choose either cream or ointment) | Continue | Exactly one treatment in total Steroid options a–f: patient must choose cream or ointment (structured choice on the option; no free text) If every location selected is a sensitive area (face, eyelids, neck, skin folds) → hide triamcinolone, mometasone, clobetasol, and betamethasone If sensitive and other areas are selected and a stronger steroid is chosen → End of Visit Summary adds the body-only reminder |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required to select all to move further |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Upload a photo of the affected area (required) |  | Remove creams, ointments, or makeup before taking the photo if possible  •Capture a close up view of the affected area.   •Capture a wider view of the affected area | File Upload | Continue |  |  |  |  |



Medication Information — Eczema
| Medication | Medication Information |
| Hydrocortisone 2.5% / Desonide 0.05% | What it is: A mild (low-potency) steroid that calms redness, itching, and swelling. How it works: Reduces the immune activity in the skin that causes inflammation. Common side effects: Mild burning or stinging; skin thinning or lightening with long-term use. When to seek care: Skin thinning, stretch marks, worsening rash, or signs of infection; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Triamcinolone 0.1% / Mometasone 0.1% / Fluticasone 0.05% cream | What it is: A stronger steroid that calms significant redness, itching, and swelling. How it works: Reduces the immune activity in the skin that causes inflammation; stronger than hydrocortisone. Common side effects: Burning, dryness, skin thinning, or lightening with prolonged use. When to seek care: Skin thinning, stretch marks, acne-like bumps, worsening rash, or signs of infection; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Clobetasol 0.05% / Betamethasone dipropionate 0.05% | What it is: A high-potency steroid for severe or stubborn inflammation, for short-term use only. How it works: Strongly reduces the immune activity in the skin that causes inflammation and thickened skin. Common side effects: Burning, dryness, skin thinning, stretch marks, or lightening; can be absorbed into the body with heavy use. When to seek care: Skin thinning, stretch marks, worsening rash, or signs of infection; use for no longer than directed; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Pimecrolimus 1% cream | What it is: A non-steroid eczema cream, often used on the face and skin folds. How it works: Calms the immune cells in the skin that cause eczema inflammation, without thinning the skin. Common side effects: Burning or warmth when first applied; FDA boxed warning about rare lymphoma and skin cancer reports (a direct cause has not been proven). When to seek care: Skin infection, swollen glands, or worsening rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Tacrolimus 0.1% ointment | What it is: A non-steroid eczema ointment for moderate to severe eczema. How it works: Calms the immune cells in the skin that cause eczema inflammation, without thinning the skin. Common side effects: Burning or warmth when starting, facial flushing with alcohol; FDA boxed warning about rare lymphoma and skin cancer reports (a direct cause has not been proven). When to seek care: Skin infection, swollen glands, or worsening rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Tacrolimus 0.03% ointment | What it is: A lower-strength non-steroid eczema ointment, preferred for the face, eyelids, and skin folds. How it works: Calms the immune cells in the skin that cause eczema inflammation, without thinning the skin. Common side effects: Burning or stinging in the first few days, facial flushing with alcohol; FDA boxed warning about rare lymphoma and skin cancer reports (a direct cause has not been proven). When to seek care: Skin infection, swollen glands, or worsening rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Roflumilast 0.15% cream (Zoryve) | What it is: A once-daily non-steroid eczema cream. How it works: Blocks an enzyme (PDE4) inside skin cells that drives inflammation. Common side effects: Headache, nausea, diarrhea, stinging where applied. When to seek care: Severe diarrhea, mood changes, or worsening rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |



End of Visit Summary — Eczema
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms are consistent with eczema, a common skin condition that causes dry, itchy, and inflamed skin. Eczema can flare due to triggers such as dry weather, irritants, stress, or allergens.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking. Treatment typically focuses on reducing inflammation, relieving itching, and restoring the skin barrier.
Personalized Notes (shown only when they apply)
Use your steroid only on the body. Do not apply it to the face, eyelids, neck, armpits, groin, or under the breasts, because stronger steroids can thin the skin in these areas.
[Developer: Shown only when sensitive and other areas are selected and a stronger steroid (triamcinolone, mometasone, clobetasol, or betamethasone) is chosen]
Do not apply to the nipple or areola, and wash your hands before nursing.
[Developer: Shown only when the patient is breastfeeding]
When to Seek Care
Seek care if you experience:
- Symptoms that worsen or do not improve with treatment
- Severe pain, swelling, or spreading rash
- Signs of infection such as redness, warmth, pus, or fever
- Involvement of sensitive areas that worsen significantly
- Any new or concerning symptoms
- Or signs of a medication reaction such as rash, swelling, or difficulty breathing
General Education and Prevention Tips
-  Keep skin well moisturized using fragrance-free creams or ointments
-  Avoid harsh soaps, fragrances, and irritants
-  Use lukewarm water instead of hot water when bathing
-  Apply moisturizer immediately after bathing
-  Identify and avoid triggers such as stress, allergens, or certain fabrics
-  Avoid scratching to prevent worsening inflammation or infection
Consistent skin care and early treatment of flares can help control symptoms and prevent recurrence.

Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health

# Emergency Contraception
Introduction – Emergency Contraception
Emergency contraception (EC) can lower the chance of pregnancy after unprotected sex or birth control failure, such as a broken condom or missed pills. It works best the sooner it is taken.
At Ecura, we offer levonorgestrel (Plan B One-Step), which works best within 72 hours (3 days), and ulipristal acetate (ella), which works up to 120 hours (5 days) and is more effective for people with a higher body weight. A copper IUD placed within 5 days is the most effective form of emergency contraception and requires an in-person visit.
Emergency contraception does not end an existing pregnancy and does not protect against sexually transmitted infections. If you are interested in emergency contraception, answer a few questions to see if treatment is right for you.

Questionnaire – Emergency Contraception
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If a (male) → HARD STOP | Terminate questionnaire. No payment processed. | Service not applicable This visit is intended for patients assigned female at birth. Please seek in-person evaluation for appropriate care. | Wrong sex |  |
| Is your period more than 7 days late, or have you had a positive pregnancy test since your last period? |  | a. No b. Yes, my period is more than 7 days late c. Yes, I had a positive pregnancy test | Single select | If b or c → Red Flag | Red Flags→ Reject | Emergency contraception will not work if you are already pregnant. Please take a home pregnancy test and see your primary care provider or OB/midwife. | Pregnancy | PCP (OB/midwife) |
| Are you currently breastfeeding, chestfeeding or bottlefeeding with breastmilk? |  | a. Yes b. No | Single select | If a → Yellow Flag | If a → hide ulipristal (ella) |  | Modification (BF) |  |
| Was this sexual contact without your consent? |  | a. Yes b. No c. I prefer not to say | Single select | If a → Red Flag | Red Flags→ Reject |  | Severe symptoms (sexual assault — needs in-person care, HIV PEP within 72 h, forensic exam option) | ER |
| How long ago did the unprotected sex or birth control failure happen? |  | a. Less than 72 hours (3 days) ago b. 72 to 120 hours (3 to 5 days) ago c. More than 120 hours (5 days) ago | Single select | If b → Yellow Flag If c → Red Flag | If b → hide levonorgestrel If c → Reject |  | Modification (timing) OOS (>120 h) | c: PCP (OB/midwife) |
| Have you had any other unprotected sex since your last period (other than this time)? |  | a. Yes, more than 5 days ago b. No | Single select | If a → Yellow Flag | Add pregnancy test instruction to End of Visit Summary |  | Modification (prior exposure — EC still appropriate; pregnancy test advised) |  |
| What is your current weight? |  | a. Less than 165 lb (75 kg) b. 165 to 195 lb (75 to 88 kg) c. More than 195 lb (88 kg) | Single select | If b → Yellow Flag If c → Yellow Flag | If b or c → show ulipristal first with note “recommended for your weight” If c → add copper IUD recommendation to End of Visit Summary |  | Modification (weight/BMI and EC efficacy) |  |
| System — prior Ecura EC prescription (cross-visit) |  | Shows: “You received [product] on [date]. Have you had a period since then?” a. Yes b. No | Single select | If b and prior product was ulipristal → hide ulipristal (not more than once per cycle) If b and prior levonorgestrel within 5 days → hide ulipristal | Pre-fills the v5 question “Have you taken emergency contraception in the past 5 days?” |  | Automates an existing v5 rule Shown: Before the v5 prior-EC question |  |
| Have you taken emergency contraception in the past 5 days? |  | a. Yes, levonorgestrel (Plan B or generic) b. Yes, ulipristal (ella) c. No | Single select | If a → Yellow Flag If b → Yellow Flag | If a → hide ulipristal If b → hide levonorgestrel |  | Modification (LNG and UPA interact) |  |
| Are you currently using hormonal birth control (pills, patch, ring, or shot)? |  | a. Yes, and I plan to keep using it right away b. Yes, but I missed doses (this is why I need EC) c. No | Single select | If a or b → Yellow Flag | If a or b AND less than 72 hours since unprotected sex → hide ulipristal (levonorgestrel lets birth control continue without a pause) If a or b AND 72–120 hours → show ulipristal and add to End of Visit Summary: “Wait 5 days before restarting hormonal birth control, and use condoms until your next period.” |  | Modification (progestin reduces ulipristal efficacy if restarted within 5 days; ulipristal avoided when levonorgestrel is effective) |  |
| Are you taking, or have you taken in the past 4 weeks, any of the following medications? Select all that apply |  | a. Seizure medications: carbamazepine, oxcarbazepine, phenytoin, phenobarbital, primidone, or topiramate b. Rifampin or rifabutin c. St. John’s Wort d. HIV medications (such as efavirenz) e. Bosentan, griseofulvin, or lumacaftor f. None of the above | Multi select | If a, b, c, d or e → Yellow Flag | If a–e → Review Rx; both pill options remain available (US MEC category 2) If a–e → add to End of Visit Summary: “Your medication may make emergency contraception pills less effective. A copper IUD is the most effective option and is not affected by your medication — consider contacting your OB/midwife or a family planning clinic today.” | Your medication may make emergency contraception pills less effective. A copper IUD placed within 5 days is the most effective option. | Review Rx (CDC US MEC: CYP3A4 inducers — Cu-IUD category 1; levonorgestrel and ulipristal category 2, “might reduce the effectiveness of ECPs”; FDA labeling: inducers may reduce efficacy) |  |
| Are you experiencing any of the following? Select all that apply |  | a. Severe lower abdominal or pelvic pain b. Heavy vaginal bleeding c. Fainting or dizziness d. None of the above | Multi select | If a, b or c → Red Flag | Red Flags→ Reject |  | Severe symptoms (r/o ectopic pregnancy) | ER |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Levonorgestrel 1.5 mg (Plan B One-Step or generic). Take 1 tablet by mouth as soon as possible, within 72 hours of unprotected sex. Dispense 1 tablet. 1 refill (to keep at home for future use). b) Ulipristal acetate 30 mg (ella). Take 1 tablet by mouth as soon as possible, within 120 hours of unprotected sex. Dispense 1 tablet. 1 refill (to keep at home for future use). c) I prefer my clinician to choose | Single select |  |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required to select all to move further |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Emergency Contraception
| Medication | Medication Information |
| Ulipristal acetate 30 mg (ella) | What it is: An emergency contraception pill that works up to 5 days (120 hours) after unprotected sex. How it works: Delays or stops ovulation so sperm can’t fertilize an egg. It does not end an existing pregnancy. Common side effects: Headache, nausea, abdominal pain, change in timing of your next period. When to seek care: Severe lower abdominal pain 3–5 weeks later (possible ectopic pregnancy) — go to the ER; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Levonorgestrel 1.5 mg (Plan B One-Step or generic) | What it is: An emergency contraception pill that works best within 3 days (72 hours) after unprotected sex. How it works: Delays or stops ovulation so sperm can’t fertilize an egg. It does not end an existing pregnancy. Common side effects: Nausea, headache, breast tenderness, an earlier or later period. When to seek care: Severe lower abdominal pain 3–5 weeks later (possible ectopic pregnancy) — go to the ER; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |



End of Visit Summary – Emergency Contraception
Thank you for taking a moment to share your health information with us.
Based on your responses, emergency contraception may be appropriate for you. Take it as soon as you receive it — it works best the sooner it is taken.
Your clinician will review your responses and determine whether this can be treated through this platform or if in-person evaluation is recommended. If appropriate, a medication will be selected based on your symptoms and medical history.
Personalized Notes (shown only when they apply)
• Emergency contraception only helps with sex in the past 5 days. Please take a pregnancy test 3 weeks from today.
[Developer: Shown only when other unprotected sex more than 5 days ago is reported]
• Both pills may be less effective above 195 lb. A copper IUD placed within 5 days is the most effective option — please consider an in-person visit with a clinic that can place one today or tomorrow.
[Developer: Shown only when weight is more than 195 lb]
• Your medication may make emergency contraception pills less effective. A copper IUD is the most effective option and is not affected by your medication — consider an in-person visit within 5 days of the unprotected sex.
[Developer: Shown only when an enzyme-inducing medication is selected]
• If you receive ulipristal (ella), wait 5 days before restarting hormonal birth control, and use condoms until your next period.
[Developer: Shown only when the patient uses hormonal birth control and is 72–120 hours out (ulipristal)]
What to Expect
• If you vomit within 3 hours of taking the pill, contact us — you may need another dose
• Your next period may come a few days earlier or later than usual
• Some light spotting can happen in the days after taking the pill
• Take a pregnancy test if your period is more than 7 days late, or 3 weeks after the unprotected sex
When to Seek Care
• Severe lower abdominal pain, especially 3–5 weeks after taking the pill — go to the ER
• Heavy bleeding, fainting or dizziness — go to the ER
• A positive pregnancy test — see your primary care provider or OB/midwife
General Education and Prevention Tips
• Emergency contraception is not as effective as regular birth control — consider starting a regular method (Ecura offers birth control pills)
• A copper IUD placed within 5 days is the most effective emergency contraception and also provides long-term birth control
• Emergency contraception does not protect against STIs — consider STI testing 2 weeks after unprotected sex
• If you received ulipristal (ella), keep your refill at home for future use. Take it within 120 hours (5 days) of unprotected sex. Do not take ella more than once in the same menstrual cycle, and do not take it within 5 days of levonorgestrel
• If you received levonorgestrel, keep your refill at home and take it as soon as possible after any future unprotected sex. If you need it more than once, start a new visit so we can help you find a regular birth control method
• Levonorgestrel is also available over the counter without a prescription

Medication Information INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.

# Erectile Dysfunction
Introduction – Erectile Dysfunction
Erectile dysfunction (ED) is trouble getting or keeping an erection firm enough for sex. It is very common, especially with age, and is often linked to blood flow, stress, medications, or conditions such as diabetes, high blood pressure, and high cholesterol.
At Ecura, we treat ED with prescription medications called PDE5 inhibitors — sildenafil (Viagra) and tadalafil (Cialis) — which improve blood flow to the penis during sexual arousal. Because ED can be an early sign of heart disease, we also encourage regular check-ups with your primary care provider.
If your symptoms sound consistent with erectile dysfunction and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Erectile Dysfunction
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| System — prior Ecura ED prescription (cross-visit) |  | Shows: “How did [drug and dose] work for you?” a. Worked well b. Helped, but not strong enough c. Side effects d. Didn’t work at all | Single select | If b → next dose up moved to the top with “Suggested based on your last visit” (if allowed) If c → Yellow Flag; a lower dose or a different drug moved to the top If d → Yellow Flag | Suggestion skips any option hidden by the age, alpha-blocker, kidney, or QT rules and uses the next allowed choice |  | NEW — needs physician approval Shown: Start of the CIF for returning patients with an Ecura ED prescription |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → HARD STOP | Terminate questionnaire. No payment processed. | Service not applicable This visit is intended for patients assigned male at birth. Please seek in-person evaluation for appropriate care. | Wrong sex |  |
| How long have you had trouble getting or keeping an erection? |  | a. Less than 3 months b. 3 months or longer | Single select | If a → Yellow Flag |  |  | Review: new-onset ED; consider medication or situational cause |  |
| Did your ED start suddenly after an injury to your pelvis, back, or genitals? |  | a. Yes b. No | Single select | If a → Red Flag | Red Flags→ Reject |  | OOS (traumatic ED) | PCP |
| Do you have a painful curve or lump in your penis, or an erection that lasted more than 4 hours in the past? |  | a. Yes, painful curve or lump b. Yes, erection lasting more than 4 hours c. No | Multi select | If a or b → Red Flag | Red Flags→ Reject |  | OOS (Peyronie disease / prior priapism) | PCP |
| Do you take any of the following? Select all that apply |  | a. Nitroglycerin (tablets, spray or patch) b. Isosorbide mononitrate or dinitrate c. Amyl nitrite or other “poppers” d. Riociguat (Adempas) e. Vericiguat (Verquvo) f. Sildenafil or tadalafil for lung blood pressure (Revatio, Adcirca, Alyq) g. None of the above | Multi select | If a, b, c, d, e or f → Red Flag | Red Flags→ Reject |  | Medication contraindication (absolute) | PCP |
|  | You listed [nitrate, riociguat, or vericiguat] in your medications. Are you currently taking it? | a. Yes b. No, I’ve stopped it | Single select (consistency check) | If a → Red Flag | Red Flags → Reject |  | Automates an existing v5 rule Shown: Shown when a nitrate, riociguat, or vericiguat is on the medication list but “None” was selected in the v5 nitrate question | PCP |
| Can you walk up two flights of stairs or walk briskly for 10 minutes without chest pain or getting very short of breath? |  | a. Yes b. No | Single select | If b → Red Flag | Red Flags→ Reject |  | Severe condition (inadequate exercise tolerance — cardiac evaluation first) | PCP |
| Have you had any of the following? Select all that apply |  | a. Heart attack, stroke, or heart surgery in the past 6 months b. Chest pain during sex or exercise c. Heart failure d. Irregular heartbeat that is not controlled e. None of the above | Multi select | If a, b, c or d → Red Flag | Red Flags→ Reject |  | Severe conditions (high cardiac risk — Princeton III) | PCP |
| What was your most recent blood pressure reading (within the past 12 months)? |  | a. Less than 90/50 b. 90/50 to 139/89 c. 140/90 to 169/99 d. 170/100 or higher e. Not sure | Single select | If a or d → Red Flag If c or e → Yellow Flag | If a or d → Reject If c or e → add blood pressure check recommendation to End of Visit Summary |  | Severe condition (hypotension / uncontrolled HTN) Yellow: elevated or unknown BP — recommend PCP follow-up | a or d: PCP |
| Do you have any of the following? Select all that apply |  | a. Sudden vision loss in one or both eyes (now or in the past) b. Retinitis pigmentosa c. Severe liver disease (cirrhosis) d. Kidney disease requiring dialysis e. Sickle cell disease f. Kidney disease (not on dialysis) g. Diabetes h. Congenital long QT syndrome i. None of the above | Multi select | If a, b, c, d or e → Red Flag If f → Yellow Flag If g → Yellow Flag | If a, b, c, d or e → Reject If f → hide all tadalafil options and sildenafil 100 mg (label dose limits with reduced kidney function); sildenafil 25 mg and 50 mg remain If h → hide vardenafil |  | Severe conditions (NAION history, RP, severe hepatic/renal impairment, sickle cell — priapism risk) f: Modification (kidney disease — tadalafil and high-dose sildenafil limited by label) g: Diabetes — counsel; ED may respond better to higher dose | a–e: PCP |
| Are you taking any of the following medications? Select all that apply |  | a. Alpha blockers for prostate or blood pressure (tamsulosin, alfuzosin, doxazosin, terazosin, prazosin) b. HIV medications (such as ritonavir or cobicistat) c. Antifungals ketoconazole or itraconazole d. Antibiotic clarithromycin e. Another ED medication f. Amiodarone, sotalol, or another heart rhythm medication g. None of the above | Multi select | If a → Yellow Flag If b, c or d → Red Flag If e → Yellow Flag If f → Yellow Flag | If a → show sildenafil 25 mg and vardenafil 5 mg; hide sildenafil 100 mg, tadalafil 20 mg, and vardenafil 10 mg If b, c or d → Reject If e → Review Rx If f → hide vardenafil (QT prolongation) |  | Modification (alpha blocker — start lowest dose; separate doses) Medication contraindication (strong CYP3A4 inhibitor) Review Rx (duplicate PDE5 inhibitor) | b, c or d: PCP |
| Have you taken an ED medication before? |  | a. Yes b. No | Single select | If a → follow-up questions |  |  | Restructured in v6: drug and result asked separately |  |
|  | Which one? | a. Sildenafil (Viagra) b. Tadalafil (Cialis) c. Vardenafil (Levitra) d. Avanafil (Stendra) e. Another ED medication | Multi select | If any → “How did it work?” for each one selected |  |  |  |  |
|  | How did [medication] work for you? (asked for each medication selected) | a. Worked well b. Helped, but not strong enough c. Side effects d. Didn’t work at all | Single select | If c → Yellow Flag | All answers shown to the physician to guide dose selection |  | Review: b usually means the dose was too low; c — review side effects before prescribing |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | As-needed: a) Sildenafil 25 mg (shown only for age 65+ or alpha-blocker use). Take 1 tablet by mouth about 1 hour before sexual activity. Do not take more than once in 24 hours. Dispense 10 tablets. 3 refills. b) Sildenafil 50 mg. Take 1 tablet by mouth about 1 hour before sexual activity. Do not take more than once in 24 hours. Dispense 10 tablets. 3 refills. c) Sildenafil 100 mg. Take 1 tablet by mouth about 1 hour before sexual activity. Do not take more than once in 24 hours. Dispense 10 tablets. 3 refills. d) Tadalafil 10 mg. Take 1 tablet by mouth 30 minutes to 2 hours before sexual activity. Do not take more than once in 24 hours. Dispense 10 tablets. 3 refills. e) Tadalafil 20 mg. Take 1 tablet by mouth 30 minutes to 2 hours before sexual activity. Do not take more than once in 24 hours. Dispense 10 tablets. 3 refills. f) Vardenafil 5 mg (shown only for age 65+ or alpha-blocker use). Take 1 tablet by mouth about 1 hour before sexual activity. Do not take more than once in 24 hours. Dispense 10 tablets. 3 refills. g) Vardenafil 10 mg. Take 1 tablet by mouth about 1 hour before sexual activity. Do not take more than once in 24 hours. Dispense 10 tablets. 3 refills. Daily: h) Tadalafil 5 mg. Take 1 tablet by mouth once daily at the same time each day. Dispense 30 tablets. 3 refills. i) I prefer my clinician to choose | Single select |  | Sildenafil 25 mg (option a) shown only for age ≥65 or alpha-blocker use (label starting dose) Age ≥65 → hide sildenafil 100 mg and tadalafil 20 mg Alpha blocker → hide sildenafil 100 mg and tadalafil 20 mg Kidney disease (not dialysis) → hide all tadalafil options and sildenafil 100 mg Vardenafil 5 mg shown only for age ≥65 or alpha-blocker use; those patients do not see vardenafil 10 mg Antiarrhythmics (amiodarone, sotalol, quinidine, procainamide) or congenital long QT syndrome → hide vardenafil 5 and 10 mg Age under 35 → hide sildenafil 100 mg and tadalafil 20 mg (vardenafil 10 mg stays available) |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required to select all to move further |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Erectile Dysfunction
| Medication | Medication Information |
| Sildenafil 25 mg / Sildenafil 50 mg / Sildenafil 100 mg | What it is: A medicine for erectile dysfunction, taken about 1 hour before sex; lasts about 4–5 hours. How it works: Relaxes blood vessels in the penis and increases blood flow during sexual arousal (it does not cause an erection without arousal). Common side effects: Headache, flushing, stuffy nose, upset stomach, back or muscle aches. When to seek care: An erection lasting more than 4 hours, sudden vision or hearing loss, chest pain, or fainting — go to the ER; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Tadalafil 10 mg / Tadalafil 20 mg | What it is: A medicine for erectile dysfunction that lasts up to 36 hours. How it works: Relaxes blood vessels in the penis and increases blood flow during sexual arousal (it does not cause an erection without arousal). Common side effects: Headache, flushing, stuffy nose, upset stomach, back or muscle aches. When to seek care: An erection lasting more than 4 hours, sudden vision or hearing loss, chest pain, or fainting — go to the ER; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Vardenafil 5 mg / Vardenafil 10 mg | What it is: A medicine for erectile dysfunction, taken about 1 hour before sex. How it works: Relaxes blood vessels in the penis and increases blood flow during sexual arousal (it does not cause an erection without arousal). Common side effects: Headache, flushing, stuffy nose, upset stomach, back or muscle aches. When to seek care: An erection lasting more than 4 hours, sudden vision or hearing loss, chest pain, or fainting — go to the ER; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Tadalafil 5 mg daily | What it is: A low daily dose of tadalafil for erectile dysfunction, so sex can happen any time without planning a dose. How it works: Relaxes blood vessels in the penis and increases blood flow during sexual arousal (it does not cause an erection without arousal). Common side effects: Headache, flushing, stuffy nose, upset stomach, back or muscle aches. When to seek care: An erection lasting more than 4 hours, sudden vision or hearing loss, chest pain, or fainting — go to the ER; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |



End of Visit Summary – Erectile Dysfunction
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with erectile dysfunction, a common and very treatable condition. Treatment focuses on improving blood flow so you can get and keep an erection with sexual arousal.
Your clinician will review your responses and determine whether this can be treated through this platform or if in-person evaluation is recommended. If appropriate, a medication will be selected based on your symptoms and medical history.
Personalized Notes (shown only when they apply)
• Please have your blood pressure checked by your primary care provider or at a pharmacy within the next few weeks. High blood pressure is a common cause of ED and is important to treat.
[Developer: Shown only when blood pressure is 140/90–169/99 or unknown]
What to Expect
• Sexual arousal is still needed for the medication to work
• It may take a few tries to find the dose that works best
• Sildenafil works best on an empty stomach; tadalafil can be taken with or without food
• Mild headache, flushing, or a stuffy nose are common and usually fade
When to Seek Care
• An erection lasting more than 4 hours — go to the ER
• Chest pain, dizziness, or fainting during or after sex — call 911 and tell them you took an ED medication
• Sudden loss of vision or hearing
General Education and Prevention Tips
• Never take ED medication with nitrates or “poppers” — this can cause a dangerous drop in blood pressure
• Avoid heavy alcohol use, which can worsen ED and increase dizziness
• ED can be an early warning sign of heart disease, diabetes, or high cholesterol — see your primary care provider for a check-up
• Regular exercise, a healthy weight, and not smoking can improve erections
• Do not take more than one dose in 24 hours
• Avoid drinking large amounts of grapefruit juice, which can raise medication levels
• Do not use “natural” or herbal ED supplements — the FDA has found many contain hidden sildenafil or tadalafil, which could double your dose

Medication Information INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.

# Eyelash Growth
Introduction — Eyelash 
Eyelash thinning or loss can occur due to genetics, aging, overuse of cosmetics, or medical conditions. Treatment options are available to help improve eyelash length, thickness, and fullness over time.
We treat mild to moderate eyelash thinning through this platform using prescription treatment options such as bimatoprost (Latisse).
If your symptoms sound consistent with eyelash thinning and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire — Eyelash
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend logic | Patient Facing Warning | Clinical Notes | Referral urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Red Flag If e → Red Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Red Flag (d) → Reject Red Flag (e) → Reject |  | Pregnancy Pregnancy (trying to conceive) Medication contraindication (BF) | b or c: PCP (OB/midwife) d: PCP (OB/midwife) e: PCP (OB/midwife) |
| System — Ecura bimatoprost refill (cross-visit) |  | Shows: “Since starting, have you had eye redness, eye pain, vision change, or darkening of the eyelid skin?” a. No b. Eyelid darkening only c. Redness or irritation d. Eye pain or vision change | Single select | If b or c → Yellow Flag If d → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Start of the CIF for refills | Eye doctor |
| Are you experiencing thinning or loss of your eyelashes? |  | a) Yes  b) No | Single Select | If b→ Follow Up question |  |  |  |  |
|  | Are you looking to improve the length or fullness of your eyelashes? | a) Yes  b) No | Single Select | If b → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| Have you noticed gradual thinning over time? |  | a) Yes  b) No | Single Select | If b → follow up question |  |  |  |  |
|  | If your eyelash loss was not gradual, was it related to recent use of eyelash extensions? | a) Yes  b) No |  | If Yes → Continue If No → Red flag |  |  | Inconsistent symptoms |  |
| Do you have any symptoms involving your eyes? Select all that apply |  | a) Redness  b) Pain  c) Swelling  d) Discharge  e) None of the above | Multi Select | If a, b, c, or d → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| Have you been diagnosed with glaucoma, elevated eye pressure or abnormal intraocular pressure? |  | a) Yes  b) No | Single Select | If a → Red flag | Red Flags→ Reject |  | Severe Condition |  |
| Are you currently using any of the following eye drops: |  | a) Latanoprost b) Travoprost c) Tafluprost d) Bimatoprost e) Timolol f) Brimonidine g) Dorzolamide h) Acetazolamide i) Steroid eye drops (Examples: Prednisolone eye drops, Dexamethasone eye drops) j) None of the above | Multi Select | a, b, c, d, e, f, g, h, i -> Stop | Red Flags→ Reject |  | Medication contraindication |  |
| Do you wear contact lenses? |  | a) Yes  b) No | Single Select | Continue |  |  |  |  |
|  |  | Information shown: remove contact lenses before applying and wait 15 minutes before putting them back | Information | Informational |  |  | NEW — needs physician approval Shown: Follow-up when contact lenses = Yes |  |
| Have you had any recent eye infections or eye surgery? |  | a) Yes  b) No | Single Select | If a → Red flag | Red Flags→ Reject |  | Severe condition |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient input) | Free Text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient input) | Free Text | Optional |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a)Bimatoprost ophthalmic solution 0.03%. Apply one drop to each upper eyelid margin once nightly using a sterile applicator. Do not apply to the lower eyelid. Blot any excess solution. Use a new applicator for each eye. Pharmacy: please dispense with sterile single-use applicators (2 per night, 1 per eye).    ⃞ 3 ml (~8-10 week supply). 2 refills    ⃞   5ml (~12-16 week supply). 2 refills  b) Latisse ophthalmic solution 0.03%. Apply one drop to each upper eyelid margin once nightly using a sterile applicator. Do not apply to lower eyelid. Blot any excess solution. Use a new applicator for each eye.    ⃞ 3 ml (~8-10 week supply). 2 refills    ⃞   5ml (~12-16 week supply). 2 refills  c) I prefer my clinician to choose | Single select. Patient chooses one size of the medication |  |  |  |  |  |
| Please confirm before submitting: | Select all to confirm | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi Select Required to select all to move further |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload a photo of your eyelashes if you would like the clinician to review: |  | Take the photo in good lighting without makeup or mascara.   a.Upload photo of both eyes open, looking straight ahead  b.Upload photo of both eyes closed | File Upload Required |  |  |  |  |  |



Medication — Eyelash Growth
| Medication | Medication Information |
| Bimatoprost 0.03% solution (generic) | Bimatoprost is the generic version of Latisse and is used to improve eyelash length, thickness, and darkness. It is applied once daily to the upper eyelid margin using a sterile applicator. Why choose: same active ingredient as Latisse and generally provides the same effectiveness when used correctly. Often preferred due to lower cost. What to expect: improvement may begin within 4 to 8 weeks, with full results typically seen after 12 to 16 weeks of consistent use. Common side effects: eye redness, itching, dryness, darkening of the eyelid skin, and possible increased brown pigmentation of the iris, which may be permanent. When to seek care: stop use and seek care if you develop eye pain, vision changes, severe redness, swelling, or signs of allergic reaction such as rash or difficulty breathing. Cost and effectiveness: the generic version is considered equally effective as the brand name and is usually more affordable. |
| Latisse (brand name bimatoprost 0.03%) | Latisse is the brand name version of bimatoprost and is FDA approved specifically for eyelash growth. It is applied once daily to the upper eyelid margin using a sterile applicator. Why choose: FDA approved for eyelash growth with strong clinical evidence and brand recognition. What to expect: similar timeline to generic bimatoprost, with improvement starting in several weeks and full results in about 12 to 16 weeks. Common side effects: eye redness, itching, dryness, eyelid darkening, and possible permanent iris color change. When to seek care: stop use and seek care if you develop eye pain, vision changes, significant irritation, or signs of allergic reaction. Cost and effectiveness: Latisse and generic bimatoprost contain the same active ingredient and are expected to work the same. The brand name is typically more expensive without added clinical benefit. |



End of Visit Summary — Eyelash Growth
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms are consistent with eyelash thinning, which is commonly related to genetics, aging, cosmetic use, or other non-serious causes. Prescription treatment may help improve eyelash growth over time.
Your clinician will review your responses and determine whether this can be treated through this platform or if in-person evaluation is recommended.
If appropriate, treatment such as bimatoprost may be prescribed to help improve eyelash length and fullness.
When to Seek Care
Seek medical attention if you develop:
- Eye pain or vision changes
-  Severe redness or swelling of the eye
-  Signs of infection such as discharge or worsening irritation
-  Allergic reaction including rash, swelling, or difficulty breathing
General Education and Prevention Tips
- Avoid excessive rubbing or pulling of eyelashes
-  Remove eye makeup gently and completely
-  Avoid expired or contaminated eye products
-  Maintain good eyelid hygiene
-  Use medications exactly as prescribed
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health

# Excessive Sweating
Introduction — Excessive Sweating (Hyperhidrosis)
Excessive sweating, also known as hyperhidrosis, is a condition where the body produces more sweat than needed for temperature regulation. It commonly affects the underarms, hands, feet, or face and can interfere with daily activities and confidence.
We treat mild to moderate excessive sweating through this platform using safe and effective prescription treatments such as topical antiperspirants such as aluminum chloride (Xerac AC), Qbrexza (glycopyrronium wipes), or Sofdra (sofpironium gel).
If your symptoms sound consistent with excessive sweating and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Excessive Sweating (Hyperhidrosis)
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend logic | Patient Facing Warning | Clinical notes | Referral urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: Qbrexza (glycopyrronium 2.4%), Sofdra (sofpironium 12.45%) Yellow Flag (e) → hide: Qbrexza (glycopyrronium 2.4%), Sofdra (sofpironium 12.45%) If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “Do not apply to the nipple or areola; wash hands before nursing.” |  | Modification | No safe option remaining: PCP (OB/midwife) |
| Where are you experiencing excessive sweating?  Select all that apply |  | a) Underarms  b) Hands  c) Feet  d) Face/scalp e) Chest/back f) Whole body | Multi Select |  |  |  |  |  |
| How long have you been experiencing excessive sweating? |  | a) Less than 6 months   b) More than 6 months | Single Select | If a → Red Flag | Red Flags→ Reject |  | Inconsistent Symptoms |  |
| Do you experience sweating on both sides of your body? |  | a) Yes  b) No | Single Select | If b → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| Does the sweating occur even when you are not exercising or overheated? |  | a) Yes b) No | Single Select | If b → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| Do you have any of the following symptoms? Select all that apply |  | a) Fever (temperature of 100.4°F or greater)  b) Unintentional weight loss  c) Night sweats  d) Rapid heartbeat  e) Fatigue or weakness f) None of the above | Multi Select | If a, b, c, d or e → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| Do you have any of the following conditions? |  | a.Diabetes  b.Thyroid disorder (hyperthyroidism or hypothyroidism)  c.Parkinson's disease or other neuroClinical Logical condition  d.Cancer or history of cancer  e.HIV/AIDS  f.Tuberculosis or other chronic infection  g.Pheochromocytoma or adrenal disorder  h. Menopause or perimenopause  e.None of the above | Multi select |  |  |  | Listed conditions may cause secondary hyperhidrosis. |  |
| Are you taking the following medications?  Select all that apply |  | a.Antidepressants (e.g Prozac, Effexor, amitriptyline)  b.Opioid pain medications  c.Cholinesterase inhibitors (e.g., donepezil)  d.Hormone therapy or hormonal medications  e.None of the above | Multiselect | If a → follow up question (depression screen)  If a, b, c, d, → follow up question #3 |  |  | Medications listed may cause or worsen sweating. Consider medication induced hyperhidrosis. |  |
|  | Over the last 2 weeks, how often have you been bothered by having little interest or pleasure in doing things? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | Scored 0–3; added to the next question |  |  | NEW — needs physician approval Shown: Follow-up when “Antidepressants” is selected |  |
|  | Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | If the two PHQ-2 scores add up to 3 or more → Red Flag | Red Flags → Reject System totals the two answers (0–6) and shows the score in the physician dashboard: tool, total, positive/negative, and each answer with its points; the score is also saved in the visit record and interview path |  | NEW — needs physician approval Shown: Follow-up when “Antidepressants” is selected | PCP (988 if thoughts of self-harm) |
| #3 | Did the sweating start after you began one of these medications? | a. Yes b. No | Single select | If a → Yellow Flag | Physician review |  | NEW — needs physician approval Shown: Follow-up when any medication is selected in the v5 sweating-medication question |  |
| Have you tried antiperspirants for your sweating? |  | a) Yes b) No | Single Select | If a → follow up question |  |  |  |  |
|  | Which antiperspirant did you use? | a. Certain Dri b. A clinical-strength antiperspirant (such as Dove or Degree Clinical) c. Drysol (aluminum chloride 20%) d. Xerac AC e. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | Side effects with Drysol or Xerac AC → Xerac AC greyed out (same drug family) No change → that option shown last |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” is selected for antiperspirants |  |
| Do you have any of the following conditions? Select all that apply |  | a. Glaucoma b. Myasthenia gravis c. Trouble emptying your bladder or an enlarged prostate d. Bowel blockage or severe constipation e. Severe ulcerative colitis f. Sjögren’s syndrome g. None of the above | Multi select | If a, b, c, d, e or f → Yellow Flag | If a–f → hide Qbrexza and Sofdra (anticholinergics); Xerac AC remains |  | Modification (anticholinergic contraindications per Qbrexza/Sofdra labeling) |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient input) | Free Text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient input) | Free Text |  |  |  |  |  |
|  | Do you work or exercise outdoors in hot weather? | a. Yes b. No | Single select | If a → Yellow Flag | Physician review: anticholinergic options reduce sweating and raise heat-illness risk |  | NEW — needs physician approval Shown: Shown when Qbrexza or Sofdra may be offered |  |
| How would you like your treatment selected? |  | a) Clinician selects the best option   b) I prefer to choose from available options | Single Select | If a → Go to follow up question   If b → consent |  |  |  |  |
|  | Select your preferred treatment | a)Aluminum chloride hexahydrate 6.25% solution (Xerac AC). Apply a thin layer to completely dry skin of the affected area once nightly at bedtime. Wash off in the morning. Once sweating is controlled, reduce application to 1 to 2 times per week as needed. 35 ml bottle. 2 refills.   b)Qbrexza (Glycopyrronium  Wipe) 2.4%. Apply one cloth to clean, dry skin of both underarms once daily. Wash hands immediately after use and avoid contact with eyes. 30 wipes. 2 refills.  c) Sofdra (sofpironium 12.45% gel). Apply 1 pump to each underarm once daily at bedtime to clean, dry skin. Let dry 5 minutes before dressing. Do not shower or wash underarms for 8 hours after applying. Wash hands immediately after use and avoid contact with eyes. Dispense 1 bottle (50 mL, 30-day supply). 2 refills.  d) I prefer my clinician to choose |  |  |  |  |  |  |
| Please confirm before submitting: | Select all to confirm | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi Select  Required to select all to move further |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |




Medication — Excessive Sweating (Hyperhidrosis)
| Medication | Medication Information |
| Aluminum chloride 6.25% solution (Xerac AC) | What it is: A prescription-strength antiperspirant. How it works: Forms plugs in the sweat ducts that block sweat from reaching the skin. Common side effects: Irritation, itching, or mild burning, especially on damp or freshly shaved skin. When to seek care: Severe irritation, blistering, or rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Qbrexza (glycopyrronium 2.4% wipes) | What it is: A medicated underarm wipe for excessive underarm sweating. How it works: Blocks the nerve signals (acetylcholine) that switch on sweat glands. Common side effects: Dry mouth, blurred vision or enlarged pupils if it gets in the eyes, underarm irritation. When to seek care: Vision changes, trouble urinating, severe dryness, or overheating in hot weather; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Sofdra (sofpironium 12.45% gel) | What it is: A once-daily underarm gel for excessive underarm sweating. How it works: Blocks the nerve signals (acetylcholine) that switch on sweat glands. Common side effects: Dry mouth, blurred vision, enlarged pupils, underarm redness or itching. When to seek care: Vision changes, trouble urinating, severe dryness, or overheating in hot weather; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary — Excessive Sweating (Hyperhidrosis)
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms are consistent with hyperhidrosis, a condition that causes excessive sweating beyond what is needed for normal temperature regulation. This condition is common and can often be managed with topical treatments.
Your clinician will review your responses and determine whether this can be treated through this platform or if in-person evaluation is recommended.
If appropriate, treatment such as prescription strength antiperspirants or topical medications may be recommended to help reduce sweating.

What to Expect
- Improvement may be seen within a few days to a few weeks
-  Consistent use is important for best results
-  Maintenance treatment may be needed to control symptoms
-  Some trial and adjustment may be needed to find the best regimen

When to Seek Care
Seek medical attention if you develop:
- Severe or sudden onset sweating
- Night sweats with fever or weight loss
- Chest pain or rapid heartbeat
- Signs of medication reaction such as rash, swelling, or difficulty breathing

General Education and Prevention Tips
- Use antiperspirants regularly, especially at night
- Wear breathable clothing
- Manage stress, which can trigger sweating
- Avoid triggers such as spicy foods or caffeine if they worsen symptoms
- Maintain good hygiene and skin care

Medication Information:
INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE

You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health

# Facial Acne
Introduction – Facial Acne
Facial acne is a common skin condition that can present as whiteheads, blackheads, inflamed bumps, or cysts. It is caused by a combination of excess oil production, clogged pores, bacteria, and inflammation. Acne can vary in severity and may be influenced by hormones, stress, skincare products, or genetics.
Treatment options include topical retinoids such as tretinoin, adapalene, and tazarotene; topical antibiotics like clindamycin and erythromycin; anti inflammatory and antibacterial treatments such as benzoyl peroxide and azelaic acid; targeted therapy like Winlevi (clascoterone) for hormonal acne; and additional options like minocycline foam.
If your symptoms sound consistent with facial acne and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Facial Acne
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Yellow Flag If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: tretinoin, adapalene, tazarotene, minocycline 4% foam, Winlevi (clascoterone), adapalene/benzoyl peroxide gel, oral doxycycline Yellow Flag (d) → hide: tretinoin, adapalene, tazarotene, minocycline 4% foam, Winlevi (clascoterone), adapalene/benzoyl peroxide gel, oral doxycycline Yellow Flag (e) → hide: tazarotene, Winlevi (clascoterone), oral doxycycline If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “Do not apply to the nipple or areola; wash hands before nursing.” | If no options remain: Due to your responses, there are no medications that can be safely prescribed through this visit. Please contact your primary care provider or OB/midwife. | Modification | No safe option remaining: PCP (OB/midwife) |
| How long have you been experiencing acne? |  | a. Less than 2 weeks  b. 2 to 6 weeks  c. More than 6 weeks  d. Chronic or recurring | Single select |  |  |  |  |  |
| Where is your acne located? Select all that apply |  | a. Forehead b. Cheeks  c. Chin  d. Jawline  e. Nose | Multi select |  |  |  |  |  |
| What type of acne are you experiencing? Select all that apply |  | a. Whiteheads  b. Blackheads  c. Red inflamed bumps  d. Pustules  e. Deep painful cysts  f. Dark spots or scarring | Multi select | If e → Red flag | Red Flags→ Reject |  | Severe symptoms |  |
| How would you describe the severity of your acne? |  | a. Mild  b. Moderate  c. Severe | Single select |  |  |  |  |  |
| Do you have irregular periods or new hair growth on your face or body? |  | a. Irregular periods b. New hair growth on the face, chest, or back c. Both d. Neither | Single select | If a, b or c → Yellow Flag | End of Visit Summary suggests evaluation for PCOS |  | NEW — needs physician approval Shown: Shown to female patients |  |
| Which treatments have you tried in the past that helped improve your acne? |  | a.Over-the-counter products (benzoyl peroxide, salicylic acid)  b.Prescription topical medications (retinoids, antibiotics)  c.Oral antibiotics (doxycycline, minocycline)  d.Birth control pills for acne  e.Spironolactone  f.Isotretinoin (Accutane)  g.None | multi select |  |  |  |  |  |
| Are you currently using any acne medications? |  | a. Yes  b. No | Single select | If a → yellow flag and follow up question |  |  | Review rx |  |
|  | Which acne medication are you using now? | a. Tretinoin b. Adapalene (Differin) c. Benzoyl peroxide d. Clindamycin e. Salicylic acid f. Other — type the name | Multi select | Engine standard: “How is [medication] working for you?” is asked for each one selected | No change or helped partly → that option is shown last Side effects → that option is greyed out (“Side effects reported”) |  | Engine standard (all CIFs) Shown: Follow-up when “currently using acne medications” = Yes |  |
| Do you have sensitive skin or eczema? |  | a. Yes  b. No | Single select | If a → yellow flag |  |  | Modification  Avoid strong retinoids in sensitive skin or eczema |  |
| Are you experiencing any of the following symptoms? Select all that apply |  | a. Severe redness  b. Signs of skin infection (oozing, crusting, or tender swelling)  c. Fever (temperature of 100.4°F or greater)  d. Rapid worsening e. Joint pain f. Significant weight changes g. None of the above | Multi select | If b, c, d, e or f → Red Flag b → follow-up questions instead of an immediate Red Flag; reject only if a follow-up shows signs of infection | Red Flags→ Reject |  | Severe Symptoms |  |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | Fever, pus, spreading redness, or warm, swollen skin can be signs of a skin infection that needs to be checked in person today. Please go to an urgent care clinic or see your primary care provider. | NEW — needs physician approval Shown: Follow-up when “Signs of skin infection” is selected | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or watery c. Yellow, green, cloudy, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) | Same message as above | NEW — needs physician approval Shown: Follow-up when “Signs of skin infection” is selected | Urgent Care |
|  | Is there redness spreading beyond the area, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | Same message as above | NEW — needs physician approval Shown: Follow-up when “Signs of skin infection” is selected | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring → Yellow Flag (review photos) | Red Flags → Reject; otherwise continue | Same message as above | NEW — needs physician approval Shown: Follow-up when “Signs of skin infection” is selected | Urgent Care |
| Are you taking, or have you taken in the past month, any of the following? |  | a. Isotretinoin (Accutane, Absorica, Claravis) b. Warfarin (Coumadin) c. None of the above | Multi select | If a → Red Flag If b → Yellow Flag | If a → Reject If b → hide oral doxycycline | a: Acne treated with isotretinoin should be managed by the prescribing dermatologist. Please contact them. | Medication contraindication (isotretinoin + tetracyclines: intracranial hypertension) Modification (warfarin interaction) | a: PCP |
| Have you taken an oral antibiotic for acne in the past 6 months? |  | a. Yes b. No | Single select | If a → Yellow Flag | If a → hide oral doxycycline |  | Modification (antibiotic stewardship: AAD limits courses to about 3 months) |  |
| System — Ecura oral antibiotic in past 6 months |  | Pre-fills the v5 oral-antibiotic question | System pre-fill | PRIOR-RX (existing) | Doxycycline hidden |  | Automates an existing v5 rule Shown: v5 oral-antibiotic question |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | All options below: 2 refills. Retinoids a)Tretinoin. Apply a pea sized amount to the entire face once nightly. Start every other night for the first 1 to 2 weeks, then increase to nightly as tolerated. Apply to clean, dry skin and avoid the eyes, lips, and corners of the nose. Use moisturizer after application. Use sunscreen daily.  0.01% gel	 -   15 g tube -  45 g tube 0.025%	gel -   15 g tube -   45 g tube 0.05% gel    - 45 g tube   0.04% gel microsphere         - 20 g tube - 45 g tube - 50 g pump  0.08% gel microsphere	 - 50 g pump  0.1% gel mirosphere        - 20 g tube, - 45 g tube, - 50 g pump  0.025%cream -   15 g tube -   45 g tube  0.05% cream -   15 g tube -   45 g tube  0.1% cream -   15 g tube -   45 g tube  b) Adapalene  Apply a pea sized amount to the entire face once daily, preferably at night. Can be started nightly or every other night if sensitive. Apply to clean, dry skin and avoid sensitive areas. Use moisturizer and sunscreen daily.  - 0.1% cream.  45 g tube - 0.3% gel.  45 g tube   c) Tazarotene 0.1% Apply a pea sized amount to the entire face once nightly. Start every other night and increase to nightly as tolerated. Apply to dry skin and avoid sensitive areas. Use moisturizer and sunscreen daily. This medication may be more irritating than other retinoids.  - 0.1% gel. 30 gram -  0.1% cream. 60 gram  Topical Antibiotics  d) Clindamycin 1% Use together with a benzoyl peroxide wash or gel (for example, over-the-counter 2.5–5% benzoyl peroxide) to prevent antibiotic resistance.  Gel: Apply a thin layer to affected areas of face twice daily.  - 30 gram - 60 gram  Pledget: Apply one pledget to the affected area once or twice daily as directed.   - 60 single use pledgets.   Lotion: Shake well immediately before using; apply a thin film twice daily. -  60 ml bottle.    e) Erythromycin  2% gel Use together with a benzoyl peroxide wash or gel (for example, over-the-counter 2.5–5% benzoyl peroxide) to prevent antibiotic resistance. Apply a thin layer to affected areas twice daily.  - 30 gram - 60gram   f) Minocycline 4% foam Apply a thin layer to affected areas once daily, usually at night. Shake well before use. Apply to clean, dry skin. - 30 gram    Antibacterial Agents  g) Benzoyl Peroxide Apply a thin layer to affected areas once daily, then increase to twice daily as tolerated. Avoid contact with fabrics as it may cause bleaching. 2.5% gel - 30 gram - 60gram 5% gel - 30 gram - 60gram   h) Azelaic Acid 20% cream Apply a thin layer to affected areas twice daily, morning and evening. Can be used on the entire face. Follow with moisturizer if needed. - 30 gram - 50gram Antihormone agent i) Winlevi (clascoterone) 1% cream Apply a thin layer to affected areas twice daily, morning and evening. Apply to clean, dry skin. Use consistently for best results. - 60gram  Combination gels j) Clindamycin 1% / benzoyl peroxide 5% gel (generic BenzaClin or Duac). Apply a thin layer to the affected areas once daily in the evening. Dispense 50 g. 2 refills. k) Adapalene 0.1% / benzoyl peroxide 2.5% gel (generic Epiduo). Apply a thin layer to the entire affected area once daily in the evening. Dispense 45 g. 2 refills. Oral antibiotic (must be used with a topical retinoid or benzoyl peroxide product above) l) Doxycycline hyclate 100 mg tablet. Take 1 tablet by mouth once daily with a full glass of water; stay upright for 30 minutes. Dispense 30 tablets. 2 refills (3-month maximum course). m) I prefer my clinician to choose | Can select a maximum of 2 treatments from different categories. Cannot choose any one form the same category. Can choose one from retinoid, antibiotic, antibacterial, or antihormone. |  | Option l (oral doxycycline) can only be selected together with a topical retinoid or benzoyl peroxide-containing option (a, b, c, g, j, or k) Oral doxycycline: 3-month maximum; no further Ecura course until 6 months after the last course (otherwise in-person care) |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select  Required to select all to move further |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Upload a photo of your entire frontal face. Remove makeup, face masks, or any topical products |  | 1.Full face, front view - looking directly at camera, neutral expression, hair pulled back  2.Right side profile - turn head 90 degrees to the right  3.Left side profile - turn head 90 degrees to the left | File upload  Required |  |  |  |  |  |



Medication – Facial Acne
| Medication | Medication Information |
| Tretinoin / Adapalene / Tazarotene 0.1% | What it is: A vitamin A–based retinoid that renews the skin. How it works: Speeds up skin-cell turnover, unclogs pores, and stimulates collagen, which smooths texture and reduces breakouts and fine lines over time. Common side effects: Dryness, peeling, redness, stinging, and increased sun sensitivity, especially in the first weeks. When to seek care: Severe redness, swelling, blistering, or crusting; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Do not use if you become pregnant. |
| Clindamycin 1% | What it is: A topical antibiotic for red, inflamed acne. How it works: Reduces acne bacteria (C. acnes) and calms inflammation. Common side effects: Dryness, peeling, mild irritation. When to seek care: Severe or watery diarrhea, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Erythromycin 2% gel | What it is: A topical antibiotic for inflamed acne. How it works: Reduces acne bacteria and calms inflammation. Common side effects: Dryness, peeling, mild irritation. When to seek care: Severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Minocycline 4% foam | What it is: A topical antibiotic foam for moderate inflammatory acne. How it works: Reduces acne bacteria and calms inflammation, with little reaching the rest of the body. Common side effects: Mild irritation, headache. When to seek care: Severe irritation or skin discoloration; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Do not use if you become pregnant. |
| Benzoyl peroxide | What it is: An antibacterial acne medicine. How it works: Kills acne bacteria and helps unclog pores; bacteria cannot become resistant to it. Common side effects: Dryness, peeling, redness; bleaches fabrics and hair. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Azelaic acid 20% cream | What it is: A gentle acne cream that also fades dark spots. How it works: Reduces acne bacteria, unclogs pores, and slows pigment production. Common side effects: Mild burning, tingling, or dryness. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Winlevi (clascoterone) 1% cream | What it is: A cream for hormonal acne. How it works: Blocks androgen hormones in the skin’s oil glands, reducing oil and breakouts. Common side effects: Redness, dryness, itching, stinging. When to seek care: Severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Do not use if you become pregnant. |
| Clindamycin 1% / benzoyl peroxide 5% gel | What it is: A combination gel with an antibiotic and benzoyl peroxide. How it works: Kills acne bacteria two ways, and the benzoyl peroxide prevents antibiotic resistance. Common side effects: Dryness, peeling, redness; bleaches fabrics. When to seek care: Severe or watery diarrhea, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Adapalene 0.1% / benzoyl peroxide 2.5% gel | What it is: A combination gel with a retinoid and benzoyl peroxide. How it works: Unclogs pores and kills acne bacteria in one product. Common side effects: Dryness, redness, stinging in the first weeks; bleaches fabrics. When to seek care: Severe redness, swelling, or blistering; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Do not use if you become pregnant. |
| Doxycycline hyclate 100 mg | What it is: An oral antibiotic for moderate inflammatory acne, used for up to 3 months with a topical. How it works: Reduces acne bacteria and calms inflammation from inside the body. Common side effects: Upset stomach, sun sensitivity (sunburn easily), heartburn if taken lying down. When to seek care: Severe headache with blurred or double vision, severe diarrhea, trouble swallowing, or severe sunburn; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary – Facial Acne
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with acne, a common condition caused by clogged pores, bacteria, and inflammation. Acne can range from mild to more persistent forms and often requires consistent treatment over time for best results.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended. If appropriate, a treatment plan will be selected based on your skin type, acne severity, and prior treatments.
Personalized Notes (shown only when they apply)
• Acne together with irregular periods or new hair growth can be a sign of polycystic ovary syndrome (PCOS). Please ask your primary care provider or gynecologist about an evaluation.
[Developer: Shown only when irregular periods or new hair growth is reported]
• Use your topical antibiotic together with an over-the-counter benzoyl peroxide wash or gel (2.5–5%) to help prevent antibiotic resistance.
[Developer: Shown only when a topical antibiotic is chosen without a benzoyl peroxide product]
• Do not apply to the nipple or areola, and wash your hands before nursing.
[Developer: Shown only when the patient is breastfeeding]
What to Expect
• Improvement may take several weeks, especially with retinoids• Some irritation, dryness, or peeling is common early in treatment• Consistency is key for best results• Combination therapy is often used for better control
When to Seek Care
• Severe or worsening acne despite treatment• Painful cysts or nodules• Signs of skin infection such as spreading redness or drainage• Signs of medication reaction such as severe irritation, swelling, or rash
General Education and Prevention Tips
• Use gentle cleansers and avoid over washing• Avoid picking or squeezing lesions to prevent scarring• Use non comedogenic skincare and sunscreen• Apply medications as directed and allow time for improvement• Hormonal, stress, and diet factors may influence acne
Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.

# Facial Wrinkles
Introduction – Facial Wrinkles
Facial wrinkles are a common skin concern caused by natural aging, sun exposure, and repeated facial movements. Over time, the skin loses collagen and elasticity, leading to fine lines and deeper wrinkles.
Treatment options include topical retinoids such as tretinoin cream or tazarotene cream, which help improve skin texture and reduce the appearance of fine lines by increasing skin cell turnover and stimulating collagen production.
If your symptoms sound consistent with facial wrinkles and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Facial Wrinkles
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Red Flag If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Red Flag (d) → Reject Yellow Flag (e) → hide: tazarotene If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “Do not apply to the nipple or areola; wash hands before nursing.” | b or c: This treatment isn’t recommended during pregnancy. You’re welcome to start a new visit after your pregnancy, or talk to your OB/midwife. d: This treatment isn’t recommended while trying to conceive. Please talk to your primary care provider or OB/midwife. If no options remain: Due to your responses, there are no medications that can be safely prescribed through this visit. Please contact your primary care provider or OB/midwife. | Pregnancy Pregnancy (trying to conceive) Modification | b or c: PCP (OB/midwife) d: PCP (OB/midwife) |
| What concerns you most about your skin? Select all that apply |  | a. Fine lines b. Deep wrinkles c. Uneven skin texture  d. Dull skin  e. Sun damage | Multi select |  |  |  |  |  |
| Where are your wrinkles located? Select all that apply |  | a. Forehead  b. Around eyes  c. Around mouth  d. Cheeks  e. Entire face | Multi select |  |  |  |  |  |
| How long have you noticed these changes? |  | a. Less than 3 months  b. 3 to 12 months c. More than 1 year | Single select |  |  |  |  |  |
| What treatments have you used for your wrinkles in the past? |  | a. None b. Over the counter skincare products c. Prescription creams (such as tretinoin) d. Procedures (such as Botox or fillers) | Multi select |  |  |  |  |  |
|  | Which prescription cream did you use? | a. Tretinoin b. Tazarotene c. Adapalene (Differin) d. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → that option is shown last Side effects → that option is greyed out (“Side effects reported”) |  | Engine standard (all CIFs) Shown: Follow-up when “Prescription creams” is selected for past treatments |  |
| Do you have sensitive skin? |  | a. Yes b. No | Single select | If a → flag for physician review |  |  | Modification Sensitive skin increases risk of irritation with retinoids. Consider lowest strength retinoid |  |
| Are you experiencing any of the following on the face? Select all that apply |  | a. Severe irritation  b. Open wounds c. Skin infection  d. Rapid skin changes | Multi select | If b or c → Red Flag If a → Yellow Flag b or c → follow-up questions instead of an immediate Red Flag; reject only if a follow-up shows signs of infection | Red Flags→ Reject a: physician review — starting a retinoid on irritated skin may worsen it |  | Severe Symptoms |  |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Open wounds” or “Skin infection” is selected | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or watery c. Yellow, green, cloudy, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) |  | NEW — needs physician approval Shown: Follow-up when “Open wounds” or “Skin infection” is selected | Urgent Care |
|  | Is there redness spreading beyond the area, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Open wounds” or “Skin infection” is selected | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring → Yellow Flag (review photos) | Red Flags → Reject; otherwise continue |  | NEW — needs physician approval Shown: Follow-up when “Open wounds” or “Skin infection” is selected | Urgent Care |
|  | Is there a spot that is any of the following? | a. New b. Changing c. Bleeding d. Not healing e. None of the above | Multi select | If any of a–d → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Rapid skin changes” is selected | Dermatology |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | All options below: 2 refills. a)Tretinoin. Apply a pea sized amount to the entire face once nightly. Start every other night for the first 1 to 2 weeks, then increase to nightly as tolerated. Apply to clean, dry skin and avoid the eyes, lips, and corners of the nose. Use moisturizer after application. Use sunscreen daily.  0.025% cream -   15 g tube -   45 g tube  0.05% cream -   15 g tube -   45 g tube  0.1% cream -   15 g tube -   45 g tube   b)Tazarotene 0.1% Apply a pea sized amount to the entire face once nightly. Start every other night and increase to nightly as tolerated. Apply to dry skin and avoid sensitive areas. Use moisturizer and sunscreen daily. This medication may be more irritating than other retinoids.   - 0.1% cream. 30 gram -  0.1% cream. 60 gram c)I prefer my clinician to choose |  |  |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select Required to select all to move further |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Upload a photo of your entire frontal face. Remove makeup, face masks, or any topical products |  | 1.Full face, front view - looking directly at camera, neutral expression, hair pulled back  2.Right side profile - turn head 90 degrees to the right  3.Left side profile - turn head 90 degrees to the left | File upload Required |  |  |  |  |  |



Medication – Facial Wrinkles

| Medication | Medication Information |
| Tretinoin (cream) | What it is: A retinoid, a vitamin A based medication that helps your skin renew itself  How it works: Stimulates collagen production, smooths skin texture, and reduces fine lines over time  Use: First line (preferred)  Best for: Fine lines and early wrinkles  Best skin type: Dry or sensitive skin  Why choose: Well studied, effective, and commonly used for long term skin improvement  Strength selection: 0.025% for beginners or sensitive skin 0.05% for moderate skin changes 0.1% for more experienced users or resistant cases  Common side effects: Dryness, redness, peeling, increased sun sensitivity  When to seek care: Severe irritation, swelling, blistering, or signs of allergic reaction |
| Tazarotene (cream) | What it is: A retinoid, a stronger vitamin A based medication that increases skin turnover  How it works: Promotes faster skin renewal and improves deeper wrinkles and skin texture  Use: Not first line, stronger option  Best for: More pronounced wrinkles or patients who did not respond to tretinoin  Best skin type: Normal to oily skin  Why choose: More potent option for greater improvement in resistant cases  Common side effects: More noticeable dryness, redness, peeling, irritation  When to seek care: Severe irritation, cracking, swelling, or allergic reaction |



End of Visit Summary – Facial Wrinkles
Thank you for taking a moment to share your health information with us.
Based on your responses, your concerns may be consistent with facial wrinkles, which develop over time due to natural aging, sun exposure, and loss of collagen. Treatment focuses on improving skin texture and reducing the appearance of fine lines over time.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended. If appropriate, a treatment plan will be selected based on your skin type and goals.
What to Expect
• Results develop gradually over several weeks to months
• Skin may feel dry or irritated early in treatment
• Consistent use is key for best results
• Improvements include smoother skin and reduced fine lines

When to Seek Care
• Severe skin irritation or peeling
• Swelling, blistering, or persistent redness
• Signs of medication reaction such as rash or difficulty breathing

General Education and Prevention Tips
• Use sunscreen daily to prevent further skin damage
• Moisturize regularly to reduce irritation
• Avoid harsh skincare products while using treatment
• Maintain a consistent skincare routine
• Healthy lifestyle and hydration support skin health

Medication Information INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.

# Flight Anxiety
Introduction – Flight Anxiety
Flight anxiety is a common condition that can cause nervousness, restlessness, or fear before or during air travel. Symptoms may include racing thoughts, sweating, difficulty sleeping, or a sense of panic related to flying.
Treatment options may include non-controlled medications such as hydroxyzine, which helps reduce anxiety and promote relaxation, and in some cases medications like propranolol, which can help control physical symptoms such as a rapid heart rate.
If your symptoms sound consistent with flight anxiety and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Flight Anxiety
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Yellow Flag If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Yellow Flag (d) → hide: hydroxyzine Yellow Flag (e) → hide: hydroxyzine If every treatment option is hidden → Reject (no safe option) |  | Pregnancy Modification | b or c: PCP (OB/midwife) |
| How would you describe your anxiety related to flying? |  | a. Mild nervousness  b. Moderate anxiety  c. Severe anxiety or panic | Single select | If c → Red flag | Red Flags→ Reject |  | Severe symptoms |  |
| When do your symptoms typically occur? Select all that apply |  | a. Before the flight  b. During takeoff  c. During turbulence  d. Throughout the flight | Multi select |  |  |  |  |  |
| What symptoms do you experience? Select all that apply |  | a. Racing thoughts  b. Sweating  c. Rapid heartbeat  d. Shortness of breath e. Panic feeling | Multi select | If d or e → Red flag | Red Flags→ Reject |  | Severe symptoms |  |
| Have you used any treatments for anxiety in the past? |  | a. No b. Over the counter options  c. Prescription medications | multiselect | If b,c →  follow up |  |  |  |  |
|  | Which treatment did you use? | a. Hydroxyzine b. Propranolol c. A benzodiazepine (such as lorazepam or alprazolam) d. An antidepressant (such as an SSRI) e. An over-the-counter sleep aid (such as diphenhydramine) f. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → that option is shown last Side effects → that option is greyed out (“Side effects reported”) |  | Engine standard (all CIFs) Shown: Follow-up when “Over the counter options” or “Prescription medications” is selected for past anxiety treatments |  |
| Do you have a history of either of the following? (Select all that apply) |  | a. Anxiety disorder b. Panic disorder c. None of the above | Multi select | If a or b → follow-up questions (thoughts of self-harm; well controlled?) If a or b → GAD-2 anxiety screen (3 or more → Red Flag) |  |  |  |  |
|  | Over the last 2 weeks, how often have you been bothered by feeling nervous, anxious, or on edge? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | Scored 0–3; added to the next question |  |  | NEW — needs physician approval Shown: Follow-up when “Anxiety disorder” or “Panic disorder” is selected |  |
|  | Over the last 2 weeks, how often have you been bothered by not being able to stop or control worrying? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | If the two GAD-2 scores add up to 3 or more → Red Flag | Red Flags → Reject System totals the two answers (0–6) and shows the score in the physician dashboard: tool, total, positive/negative, and each answer with its points; the score is also saved in the visit record and interview path |  | NEW — needs physician approval Shown: Follow-up when “Anxiety disorder” or “Panic disorder” is selected | PCP (988 if thoughts of self-harm) |
|  | In the past 2 weeks, have you had thoughts that you would be better off dead or of hurting yourself? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Yes” to history of anxiety or panic disorders | PCP (988 if thoughts of self-harm) |
|  | Are your anxiety or panic symptoms well controlled and mainly limited to flying or specific situations? | a) Yes, they are well controlled and mostly occur with flying or specific triggers  b) No, I experience frequent or unpredictable anxiety or panic symptoms |  | If a → Continue  If b → Red flag | Red Flags→ Reject |  | Severe Symptoms |  |
| Do you have any of the following medical conditions? Select all that apply |  | a. Asthma  b. Heart conditions  c. Low blood pressure  d. None | Multi select | If a, b or c → yellow flag | If a, b or c →Propranolol should not appear in treatment option |  | Modification |  |
| Are you currently taking a beta blocker medication (such as propranolol, metoprolol, or atenolol)? |  | a. Yes  b. No  c. Not sure | Single select | If a or c → yellow flag | If a, b or c →Propranolol should not appear in treatment option |  | Modification |  |
| Are you currently taking any medications for anxiety or depression (such as an SSRI)? |  | a. Yes  b. No  c. Not sure | Single select | If a → flag Yellow flag |  |  | Modification Caution with hydroxyzine or propranolol use  Use with hydroxyzine may increase drowsiness  Certain SSRIs—particularly fluoxetine, paroxetine, and fluvoxamine—are potent CYP2D6 inhibitors that can increase propranolol plasma concentrations, potentially leading to enhanced beta-blockade effects. (ok to use propranolol 10-20mg) |  |
|  | Over the last 2 weeks, how often have you been bothered by having little interest or pleasure in doing things? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | Scored 0–3; added to the next question |  |  | NEW — needs physician approval Shown: Follow-up when “Yes” to medications for anxiety or depression |  |
|  | Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | If the two PHQ-2 scores add up to 3 or more → Red Flag | Red Flags → Reject System totals the two answers (0–6) and shows the score in the physician dashboard: tool, total, positive/negative, and each answer with its points; the score is also saved in the visit record and interview path |  | NEW — needs physician approval Shown: Follow-up when “Yes” to medications for anxiety or depression | PCP (988 if thoughts of self-harm) |
| What was your most recent blood pressure reading? |  | a) Less than 90/60 b) 90/60 to 119/79 c) 120/80 to 139/89 d) 140/90 or higher e) Not sure | Single select | If a or e → Yellow flag | If a or e →Propranolol should not appear in treatment option |  | Modification  Low or unknown blood pressure. Increased risk of hypotension with beta blocker use. Do not prescribe propranolol. Refer if needed. |  |
| What is your usual resting heart rate? |  | a) Less than 60 beats per minute b) 60 to 100 beats per minute c) Greater than 100 beats per minute d) Not sure | Single select | If a or d → yellow flag | If a or d →Propranolol should not appear in treatment option |  | Modification  Low or unknown resting heart rate. Increased risk of bradycardia with beta blocker use. Do not prescribe propranolol. Refer if needed. |  |
| Are you experiencing any of the following? Select all that apply |  | a. Severe panic attacks  b. Fainting episodes  c. Chest pain d. None | Multi select | If a, b, or c → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a)Hydroxyzine hydrochloride 25 mg tablet.  Take 25 to 50 mg by mouth 30 to 60 minutes before your flight. May repeat every 6 to 8 hours as needed. Avoid alcohol and activities requiring alertness after taking. Dispense 8 tablets. 0 refills.  b)Propranolol 10 mg tablet.  Take 10 to 20 mg by mouth 30 to 60 minutes before your flight. May adjust dose based on response. Avoid if you have certain heart or lung conditions unless cleared by a clinician. Dispense 8 tablets. 0 refills.   c) I prefer my clinician to choose | Single select. (If patient selected to have asthma, low blood pressure, heart condition or take betablockers, then do not make propranolol an option to select.) |  |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required to select all to move further |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Flight Anxiety
| Medication | Medication Information |
| Hydroxyzine hydrochloride 25 mg | What it is: An antihistamine with calming effects, used short term for situations like flying. How it works: Blocks histamine in the brain, which reduces anxiety and causes relaxation and drowsiness. Common side effects: Drowsiness, dry mouth, dizziness. When to seek care: Severe drowsiness, confusion, fainting, or a fast or irregular heartbeat; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Propranolol 10 mg | What it is: A beta blocker that controls the physical symptoms of anxiety. How it works: Blocks adrenaline’s effect on the heart and body, slowing a racing heart and reducing shaking and sweating. Common side effects: Tiredness, dizziness, cold hands, slow heart rate, low blood pressure. When to seek care: Fainting, a very slow heartbeat, wheezing or shortness of breath; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |



End of Visit Summary – Flight Anxiety
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with flight anxiety, a common condition that can cause both mental and physical symptoms before or during air travel. Treatment focuses on helping you stay calm and comfortable during your flight.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended. If appropriate, a medication will be selected based on your symptoms and medical history.
Personalized Notes (shown only when they apply)
• Because your last medication made you too drowsy, try your dose at home on a day you don’t need to drive, before your flight.
[Developer: Shown only when the last Ecura prescription made the patient too drowsy]
What to Expect
• Medication is typically taken before your flight • You may feel calmer, more relaxed, or less physically anxious • Some medications may cause drowsiness • Effects vary depending on the medication and individual response
When to Seek Care
• Severe or worsening anxiety despite treatment • Chest pain, fainting, or difficulty breathing • Excessive drowsiness or confusion after medication • Signs of medication reaction such as rash or swelling
General Education and Prevention Tips
• Plan ahead and arrive early to reduce stress • Practice deep breathing or relaxation techniques • Avoid caffeine before flying if it worsens anxiety • Choose seats that feel more comfortable, such as near the wings • Distraction such as music, movies, or reading can help

Medication Information INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Genital Herpes Outbreak
Introduction – Acute Genital Herpes
Genital herpes is a common viral infection caused by the herpes simplex virus. It can cause painful blisters or sores in the genital area, often accompanied by burning, itching, or discomfort. Some people may also experience flu-like symptoms during their first outbreak.
Treatment typically includes oral antiviral medications such as acyclovir, valacyclovir, or famciclovir, which help reduce the severity and duration of symptoms. These medications work best when started as early as possible after symptoms begin.
If your symptoms sound consistent with genital herpes and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Acute Genital Herpes
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Yellow Flag (e) → hide: famciclovir If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “If you have a sore on your breast, don’t nurse or feed pumped milk from that side until it has healed. Cover other sores and wash your hands before handling your baby.” | b or c: Treatment through this visit isn’t recommended during pregnancy. Please be seen today or within 24 hours at urgent care or by your OB/midwife. If no options remain: Due to your responses, there are no medications that can be safely prescribed through this visit. Please contact your primary care provider or OB/midwife. | Pregnancy Modification | b or c: Urgent Care |
|  |  |  |  |  |  |  |  |  |
| What symptoms are you experiencing? Select all that apply |  | a. Painful blisters or sores  b. Burning or tingling  c. Itching  d. Pain with urination  e. Flu like symptoms  f. None of the above | Multi select | If f → red flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
|  | Are you able to urinate normally? | a. Yes b. No | Single select | If b → Red Flag | Red Flags → Reject | Trouble urinating during an outbreak needs to be checked today. Please go to an urgent care clinic. | Automates an existing v5 rule Shown: Follow-up when “Pain with urination” is selected (confirms urinary retention) | Urgent Care |
| When did your symptoms start? |  | a. Within the past 72 hours  b. 3 to 7 days ago  c. More than 7 days ago | Single select | If c → yellow flag (patient will receive a warning) |  | Treatment is most effective when started early. Since your symptoms began more than 7 days ago, this treatment may be less effective. |  |  |
| Is this your first outbreak? |  | a. Yes  b. No  c. Not sure | Single select | If a, c→ red flag | Red Flags→ Reject |  | Severe symptoms |  |
| Have you been diagnosed with genital herpes before? |  | a. Yes  b. No  c. Not sure | Single select | If b → red flag | Red Flags→ Reject |  | No prior dx |  |
| Are your symptoms worsening or severe? |  | a. Yes  b. No | Single select | If a → red flag | Red Flags→ Reject |  | Severe symptoms |  |
| Are you experiencing any of the following? Select all that apply |  | a. Difficulty urinating  b. Pain  c. Widespread lesions  d. Fever (temperature of 100.4°F or greater)  e. None | Multi select | If a, b, c, or d → red flag Pain → pain rating (0–10) instead of an immediate Red Flag; 9–10 Red Flag, 7–8 Yellow Flag | Red Flags→ Reject |  | Severe symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue | Pain this severe needs to be checked in person. Please go to an urgent care clinic or see your primary care provider today. | NEW — needs physician approval Shown: Follow-up when “Pain” is selected | Urgent Care |
|  | Do you have a severe headache or a stiff neck? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | A severe headache or stiff neck with an outbreak needs emergency care. Please go to the emergency room now. | NEW — needs physician approval Shown: Follow-up when “Flu-like symptoms” or “Fever” is selected | ER |
| Which of the following apply to you? (select all that apply) |  | a. HIV or AIDS b. Cancer treatment (chemotherapy) c. Organ transplant d. Taking medications that suppress your immune system e. Long term steroid use (such as prednisone) f.None of the above. | Single select |  |  |  |  |  |
| Are you currently taking antiviral medications? |  | a. Yes  b. No | Single select | If a → yellow flag |  |  | Review rx  Patient reports current antiviral use. Assess for duplicate therapy, confirm indication and dosing, and determine if treatment through this platform is appropriate given fixed regimen limitations. |  |
|  |  |  |  |  |  |  |  |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment: | a.Valacyclovir 500 mg tablets. Take 500 mg twice daily for 3 days. 12 tablets (treats 2 outbreaks). 2 refills.   b.Acyclovir 400mg tablets.  Take 400 mg three times daily for 5 days. 30 tablets (treats 2 outbreaks). 2 refills.   c.Famciclovir 500mg tablets.  Take 1,000 mg (2 tablets)  twice daily for 1 day. 8 tablets (treats 2 outbreaks). 2 refills.   d) I prefer my clinician to choose | Single select |  |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select  Required to select all to move further |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Acute Genital Herpes
| Medication | Medication Information |
| Valacyclovir 500 mg | What it is: An antiviral medicine for herpes infections (cold sores and genital herpes). How it works: Turns into acyclovir in the body and stops the herpes virus from copying itself, which shortens outbreaks and speeds healing. Common side effects: Headache, nausea, stomach pain, dizziness. When to seek care: Confusion, severe rash, decreased urination, or unusual bruising; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Acyclovir 400 mg | What it is: An antiviral medicine for herpes infections. How it works: Stops the herpes virus from copying itself, which shortens outbreaks and speeds healing. Common side effects: Nausea, diarrhea, headache. When to seek care: Confusion, severe rash, decreased urination; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Famciclovir 500 mg | What it is: An antiviral medicine for herpes infections. How it works: Turns into penciclovir in the body and stops the herpes virus from copying itself. Common side effects: Headache, nausea, diarrhea, tiredness. When to seek care: Confusion, severe rash, decreased urination; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary – Acute Genital Herpes
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with genital herpes, a common viral infection that can cause painful sores and discomfort. Treatment focuses on reducing symptoms and helping the sores heal more quickly.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended. If appropriate, an antiviral medication will be selected based on your symptoms and medical history.
Personalized Notes (shown only when they apply)
• If you have a sore on your breast, don’t nurse or feed pumped milk from that side until it has healed. Cover other sores and wash your hands before handling your baby.
[Developer: Shown only when the patient is breastfeeding]
• Because you’ve had several outbreaks this year, a Genital Herpes Suppressive Therapy visit may help. Daily medication can reduce how often outbreaks happen and lower the chance of passing herpes to a partner.
[Developer: Shown only for the 4th outbreak visit at Ecura in 12 months]
What to Expect
• Symptoms typically improve within a few days of starting treatment• Sores may take 1 to 2 weeks to fully heal• Early treatment leads to faster symptom relief• Future outbreaks may occur but are often milder
When to Seek Care
• Severe pain or worsening symptoms• Difficulty urinating• Widespread lesions or high fever• Signs of medication reaction such as rash, swelling, or difficulty breathing
General Education and Prevention Tips
• Avoid sexual contact during active outbreaks• Use protection to reduce transmission risk• Wash hands after touching affected areas• Triggers such as stress or illness may cause recurrences• Early treatment at first symptoms can shorten outbreaks

Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.

# Genital Herpes Suppressive Therapy
Introduction – Genital Herpes Suppressive Therapy
Genital herpes is a common viral infection that can cause recurrent outbreaks of sores or blisters in the genital area. For individuals with frequent outbreaks, daily suppressive therapy can help reduce how often outbreaks occur and lower the risk of transmission to others.
Treatment includes oral antiviral medications such as acyclovir or valacyclovir, taken daily to keep the virus under control. Suppressive therapy is typically recommended for patients with recurrent outbreaks or those who want to reduce transmission risk.
If you have a history of genital herpes and are interested in suppressive therapy, answer a few questions to see if treatment is right for you.
Questionnaire – Genital Herpes Suppressive Therapy
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject If e → add to End of Visit Summary: “If you have a sore on your breast, don’t nurse or feed pumped milk from that side until it has healed. Cover other sores and wash your hands before handling your baby.” |  | Pregnancy | b or c: PCP (OB/midwife) |
| System — Ecura suppressive therapy refill (cross-visit) |  | Shows: “How many outbreaks have you had since starting daily medication?” a. None b. 1 c. 2 or more | Single select | If c → Yellow Flag | Physician review of dose |  | NEW — needs physician approval Shown: Start of the CIF for refills |  |
| Have you been diagnosed with genital herpes by a healthcare provider? |  | a. Yes  b. No  c. Not sure | Single select | If b or c → Red Flag | Red Flags→ Reject |  | No prior dx |  |
| How often do you have outbreaks? |  | a. Less than 3 per year  b. 3 to 9 per year  c. 10 or more per year | Single select | No flag for any frequency (suppression also lowers the risk of passing herpes to a partner) | If a or b → hide valacyclovir 1,000 mg daily If c → hide valacyclovir 500 mg daily |  | Modification |  |
| When was your last outbreak? |  | a. Within the past month  b. 1 to 6 months ago  c. More than 6 months ago | Single select |  |  |  |  |  |
| Are you currently having an active outbreak? |  | a. Yes  b. No | Single select | If a → warning If a → Yellow Flag (may also need outbreak treatment) |  | If you are looking for treatment for active outbreak treatment, please cancel and go to our Genital Herpes Outbreak service. You can proceed if you are also looking for suppressive therapy |  |  |
| Which of the following apply to you? (select all that apply) |  | a. HIV or AIDS b. Cancer treatment (chemotherapy) c. Organ transplant d. Taking medications that suppress your immune system e. Long term steroid use (such as prednisone) f.None of the above. | Multi select | If a, b, c, d,e→ Red flag | Red Flags→ Reject |  | Severe condition  Genital herpes can be more severe and may require closer monitoring or different treatment. |  |
| Do you have kidney disease or problems with your kidneys? |  | a) Yes  b) No | Single Select | If a → Red flag | Red Flags→ Reject |  | Severe condition Kidney disease may affect how this medication is processed and may require dose adjustments and monitoring |  |
| Are you currently taking antiviral medications? |  | a) Yes  b) No | Single Select | If a → Yellow flag |  |  | Review rx Patient currently taking antiviral therapy. Fixed dosing protocol may not be appropriate. Do not duplicate therapy. Approve only if appropriate within standard regimen, otherwise refer for in person evaluation. |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment. | a.Valacyclovir 500mg Take 500 mg by mouth once daily for suppression. Dispense 90 tablets. 3 refills. For less than 10 outbreaks/year  b.Valacyclovir 500mg Take 1000 mg (2 tablets) by mouth once daily for suppression. Dispense 180 tablets. 3 refills. For greater than 10 outbreaks/year  c.Acyclovir 400mg.  Take 400 mg by mouth twice daily for ongoing suppression. 180 tablets. 3 refills.   d. I prefer my clinician to choose | Single select | If a → Go to follow up question   If b → “Please Confirm before submitting” |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required to select all |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Genital Herpes Suppressive Therapy
| Medication | Medication Information |
| Valacyclovir 500 mg once daily / Valacyclovir 1,000 mg daily | What it is: An antiviral medicine for herpes infections (cold sores and genital herpes). How it works: Turns into acyclovir in the body and stops the herpes virus from copying itself, which shortens outbreaks and speeds healing. Common side effects: Headache, nausea, stomach pain, dizziness. When to seek care: Confusion, severe rash, decreased urination, or unusual bruising; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Acyclovir 400 mg twice daily | What it is: An antiviral medicine for herpes infections. How it works: Stops the herpes virus from copying itself, which shortens outbreaks and speeds healing. Common side effects: Nausea, diarrhea, headache. When to seek care: Confusion, severe rash, decreased urination; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |






End of Visit Summary – Genital Herpes Suppressive Therapy
Thank you for taking a moment to share your health information.
Based on your responses, suppressive therapy may be appropriate to help reduce the frequency of genital herpes outbreaks and lower the risk of transmission.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• If you have a sore on your breast, don’t nurse or feed pumped milk from that side until it has healed. Cover other sores and wash your hands before handling your baby.
[Developer: Shown only when the patient is breastfeeding]

What to Expect
• Daily medication helps reduce how often outbreaks occur
• Some patients may have no outbreaks while on therapy
• Medication also helps lower the risk of transmitting herpes to partners
• Benefits are seen with consistent daily use

When to Seek Care
• New or worsening symptoms despite treatment
• Severe or prolonged outbreaks
• Signs of medication reaction such as rash, swelling, or difficulty breathing
• Any new or unusual symptoms

General Education and Prevention Tips
• Take medication consistently for best results
• Avoid sexual contact during outbreaks
• Use protection to reduce transmission risk
• Stress, illness, or fatigue may trigger outbreaks
• Early treatment of breakthrough outbreaks can help shorten duration

Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Gout Attack
Introduction – Gout Attack
Gout is a type of arthritis caused by uric acid crystals building up in a joint. A gout attack (flare) causes sudden, intense pain, swelling, warmth, and redness — most often in the big toe, but also in the foot, ankle, or knee.
At Ecura, we treat gout flares in patients who have previously been diagnosed with gout by a healthcare provider, using colchicine or anti-inflammatory medications (NSAIDs) such as ibuprofen, naproxen, indomethacin, diclofenac, celecoxib, or meloxicam. Treatment works best when started within the first 24 hours of a flare.
If you have been diagnosed with gout before and are having a flare, answer a few questions to see if treatment is right for you.

Questionnaire – Gout Attack
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject |  | Pregnancy | b or c: PCP (OB/midwife) |
| Have you been diagnosed with gout by a healthcare provider? |  | a. Yes b. No c. Not sure | Single select | If b or c → Red Flag | Red Flags→ Reject |  | No prior dx | Urgent Care |
| Does this flare feel like your previous gout attacks? |  | a. Yes b. No | Single select | If b → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms | Urgent Care |
| How would you rate your gout pain right now? |  | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | Information only (no flag) — gout flares are often rated 8–10 |  |  | NEW — needs physician approval |  |
| Which joint is affected? |  | a. Big toe b. Other part of the foot c. Ankle d. Knee e. Wrist, hand or elbow f. More than one joint | Single select | If f → Red Flag | Red Flags→ Reject |  | Severe symptoms (polyarticular) | Urgent Care |
| When did this flare start? |  | a. Within the past 24 hours b. 1 to 3 days ago c. 4 to 7 days ago d. More than 7 days ago | Single select | If c → Yellow Flag If d → Red Flag | If d → Reject |  | Modification (late start) OOS (>7 days) | d: PCP |
| Are you experiencing any of the following? Select all that apply |  | a. Fever (temperature of 100.4°F or greater) or chills b. Red streaks spreading from the joint, or an open wound or drainage near the joint c. The joint was recently injured d. The affected joint has been replaced (artificial joint) e. You cannot put any weight on the leg or move the joint at all f. None of the above | Multi select | If a, b, c, d or e → Red Flag | Red Flags→ Reject |  | Severe symptoms (r/o septic arthritis, fracture, prosthetic joint infection) | Urgent Care |
| Have you taken medication for a gout flare before? |  | a. Yes b. No | Single select | If a → follow-up questions |  |  | Restructured in v6: medication and result asked separately |  |
|  | Which medication did you take? | a. Colchicine b. Ibuprofen c. Naproxen d. Indomethacin e. Diclofenac f. Celecoxib g. Meloxicam h. Prednisone or another steroid pill i. A steroid injection j. Other — type the name | Multi select | If any → “How did it work?” for each one selected |  |  |  |  |
|  | How did [medication] work for you? (asked for each medication selected) | a. It cleared my symptoms b. It helped partly c. No change d. It caused side effects | Single select |  | No change or helped partly → that option is shown last Side effects → that option is greyed out (“Side effects reported”) |  |  |  |
| Are you currently taking a daily medication to lower uric acid? |  | a. Yes, allopurinol b. Yes, febuxostat c. Yes, probenecid d. No | Single select | If a, b or c → Green Flag | If a, b or c → add to End of Visit Summary: “Keep taking your uric acid medication during the flare.” |  | Continue ULT during flare |  |
|  | You listed [allopurinol or febuxostat]. Are you still taking it? | a. Yes, I’m still taking it b. No, I stopped it | Single select (consistency check) | If a → End of Visit Summary: keep taking it during the attack | Informational |  | NEW — needs physician approval Shown: Shown when a uric-acid medication is on the list or selected |  |
| System — prior Ecura gout visits (cross-visit) |  | Automatic from the record | System check | If 2nd Ecura gout visit in 12 months → Yellow Flag (pre-fills the v5 flare-count answer) | End of Visit Summary recommends primary care for long-term uric acid treatment |  | Automates an existing v5 rule Shown: Pre-fills “How many gout flares in the past 12 months?” |  |
| How many gout flares have you had in the past 12 months (including this one)? |  | a. 1 b. 2 or more | Single select | If b → Yellow Flag | If b → add urate-lowering therapy recommendation to End of Visit Summary |  | ACR: ≥2 flares/year — strong indication for urate-lowering therapy (PCP) |  |
| Do you have either of the following? Select all that apply |  | a. Lumps under the skin near joints, ears, or fingers (tophi) b. History of kidney stones c. None of the above | Multi select | If a or b → Yellow Flag | If a or b → add to End of Visit Summary: “Because of your answers, a daily medication to lower uric acid is strongly recommended. Please see your primary care provider within 1–2 weeks to discuss it.” |  | ACR: tophi or urolithiasis — strong indication for urate-lowering therapy; treat flare and refer to PCP |  |
| Do you have any of the following? Select all that apply |  | a. Kidney disease b. Liver disease c. Stomach ulcer or stomach bleeding (now or in the past) d. Heart failure e. Heart attack or stroke f. Asthma or wheezing triggered by aspirin, ibuprofen, or naproxen g. Allergy to sulfa drugs h. None of the above | Multi select | If a → Yellow Flag If b → Yellow Flag If c, d, e or f → Yellow Flag If g → Yellow Flag | If a → hide colchicine and all NSAIDs (ibuprofen, naproxen, indomethacin, diclofenac, celecoxib, meloxicam) If b → hide colchicine If c, d, e or f → hide all NSAIDs (ibuprofen, naproxen, indomethacin, diclofenac, celecoxib, meloxicam) If g → hide celecoxib If every treatment option is hidden → Reject (no safe option) | If no options remain: Due to your responses, there are no medications that can be safely prescribed through this visit. Please see your primary care provider. | Modification | No safe option remaining: PCP |
| Are you taking any of the following medications? Select all that apply |  | a. Blood thinners (warfarin, apixaban, rivaroxaban, dabigatran, clopidogrel) b. Clarithromycin, erythromycin, ketoconazole, itraconazole c. HIV medications (ritonavir, cobicistat) d. Cyclosporine e. Diltiazem or verapamil f. A statin (atorvastatin, simvastatin, rosuvastatin, etc.) g. None of the above | Multi select | If a → Yellow Flag If b, c, d or e → Yellow Flag If f → Yellow Flag | If a → hide all NSAIDs (ibuprofen, naproxen, indomethacin, diclofenac, celecoxib, meloxicam) If b, c, d or e → hide colchicine If f → Review Rx (colchicine + statin: muscle toxicity risk) |  | Modification (NSAID + anticoagulant bleeding risk; colchicine + strong CYP3A4/P-gp inhibitor contraindicated) |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Colchicine 0.6 mg. Take 2 tablets (1.2 mg) by mouth at the first sign of a flare, then 1 tablet (0.6 mg) 1 hour later. Do not take more than 3 tablets in 1 hour. Wait at least 3 days before repeating. Dispense 6 tablets. 1 refill. Anti-inflammatory (NSAID) — take with food; choose one only: b) Ibuprofen 600 mg. Take 1 tablet by mouth three times daily with food until the flare resolves, up to 7 days. Dispense 21 tablets. 0 refills. c) Naproxen 500 mg. Take 1 tablet by mouth twice daily with food until the flare resolves, up to 7 days. Dispense 14 tablets. 0 refills. d) Indomethacin 50 mg. Take 1 capsule by mouth three times daily with food until the flare resolves, up to 7 days. Dispense 21 capsules. 0 refills. e) Diclofenac potassium 50 mg. Take 1 tablet by mouth three times daily with food until the flare resolves, up to 7 days. Dispense 21 tablets. 0 refills. f) Celecoxib 200 mg. Take 1 capsule by mouth twice daily with food until the flare resolves, up to 7 days. Dispense 14 capsules. 0 refills. g) Meloxicam 15 mg. Take 1 tablet by mouth once daily with food until the flare resolves, up to 7 days. Dispense 7 tablets. 0 refills. h) I prefer my clinician to choose | Single select |  | Age 65 or older → hide indomethacin (Beers Criteria: avoid in older adults) Selection: colchicine, one NSAID, or colchicine plus one NSAID (at most one NSAID) |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required to select all to move further |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Gout Attack
| Medication | Medication Information |
| Colchicine 0.6 mg | What it is: A medicine that reduces the inflammation caused by uric acid crystals in a joint. How it works: Calms the white blood cells that attack the crystals; works best started within 12–24 hours of a flare. Common side effects: Diarrhea, nausea, stomach cramps. When to seek care: Severe diarrhea or vomiting, muscle pain or weakness, numbness or tingling, or unusual bleeding or bruising; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ibuprofen 600 mg / Naproxen 500 mg / Diclofenac potassium 50 mg / Meloxicam 15 mg | What it is: An anti-inflammatory medicine (NSAID) for gout flares. How it works: Blocks the enzymes (COX) that make inflammatory chemicals, reducing pain, swelling, and redness in the joint. Common side effects: Stomach upset, heartburn, headache, dizziness. Take with food. When to seek care: Black or bloody stools, vomiting blood, chest pain, shortness of breath, leg swelling, or much less urine; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Indomethacin 50 mg | What it is: A strong anti-inflammatory medicine (NSAID) long used for gout flares. How it works: Blocks the enzymes (COX) that make inflammatory chemicals, reducing pain, swelling, and redness in the joint. Common side effects: Headache, dizziness, stomach upset. Take with food. When to seek care: Black or bloody stools, vomiting blood, chest pain, shortness of breath, leg swelling, or much less urine; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Celecoxib 200 mg | What it is: An anti-inflammatory medicine (NSAID) that is gentler on the stomach. How it works: Blocks mainly the COX-2 enzyme, reducing inflammation with less stomach irritation than other NSAIDs. Common side effects: Stomach upset, headache. Do not take if allergic to sulfa drugs. When to seek care: Black or bloody stools, vomiting blood, chest pain, shortness of breath, leg swelling, or much less urine; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |



End of Visit Summary – Gout Attack
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with a gout flare. Treatment focuses on reducing pain and inflammation so the flare resolves as quickly as possible.
Your clinician will review your responses and determine whether this can be treated through this platform or if in-person evaluation is recommended. If appropriate, a medication will be selected based on your symptoms and medical history.
Personalized Notes (shown only when they apply)
• Keep taking your uric acid medication during the flare.
[Developer: Shown only when the patient takes a daily uric acid medication]
• Because you’ve had more than one flare this year, please see your primary care provider about a daily medication to lower uric acid and prevent future flares.
[Developer: Shown only when 2 or more flares in 12 months are reported (or a prior Ecura gout visit in 12 months)]
• Because of your answers, a daily medication to lower uric acid is strongly recommended. Please see your primary care provider within 1–2 weeks to discuss it.
[Developer: Shown only when tophi or kidney stones are reported]
What to Expect
• Pain usually starts to improve within 24–48 hours of starting treatment
• Most flares resolve within 1 to 2 weeks
• Rest, ice, and raising the affected joint can help
• Keep taking any daily uric acid medication (such as allopurinol) during the flare
When to Seek Care
• Fever, chills, or red streaks spreading from the joint — go to urgent care today
• Pain or swelling that gets worse after 2–3 days of treatment
• Pain spreading to other joints
• Severe diarrhea, black stools, or signs of a medication reaction
General Education and Prevention Tips
• Drink plenty of water
• Limit alcohol (especially beer), red meat, organ meats, shellfish, and sugary drinks with high-fructose corn syrup
• If you have 2 or more flares a year, see your primary care provider about a daily medication to lower uric acid
• Keep a flare plan with your clinician so you can start treatment at the first sign of a flare
• Do not take other anti-inflammatory medicines (such as over-the-counter ibuprofen, naproxen, or aspirin for pain) while taking a prescribed NSAID
• Some medications, such as water pills (hydrochlorothiazide, furosemide) and low-dose aspirin, can raise uric acid. Don’t stop them on your own — ask your primary care provider whether any changes make sense

Medication Information INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.

# Halitosis (Bad Breath)
Introduction — Halitosis (Bad Breath)
Halitosis, or persistent bad breath, is a common condition that can significantly affect confidence and social interactions. Most cases originate in the mouth and are related to bacteria, gum disease, dry mouth, or poor oral hygiene. In some cases, halitosis may be related to tonsil stones, sinus conditions, or gastrointestinal issues.
Treatment through Ecura focuses on prescription-strength antibacterial oral rinses such as chlorhexidine gluconate 0.12%, which targets oral bacteria that contribute to bad breath. 
If your symptoms sound consistent with halitosis and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Halitosis (Bad Breath)
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single-select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Green Flag (eligible; no pregnant / possibly pregnant restriction) If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). |  |  |  |  |
| System — prior Ecura halitosis visit (cross-visit) |  | Shows: “Have you seen a dentist since your last visit?” a. Yes b. No | Single select | If b → End of Visit Summary repeats the dentist recommendation | Informational |  | NEW — needs physician approval Shown: Start of the CIF for returning patients |  |
| Have you or others noticed persistent bad breath that does not improve with regular brushing and mouthwash? |  | a) Yes b) No | Single-select | If b → red flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| How long have you been experiencing this? |  | a) Less than 2 weeks b) 2 to 8 weeks c) More than 8 weeks | Single-select |  |  |  |  |  |
| How often does the bad breath occur? |  | a) Constant or nearly constant b) Most of the day c) Mainly in the morning only | Single-select |  |  |  |  |  |
| Which of the following may be contributing? (Select all that apply) |  | a) Infrequent brushing or flossing b) Gum disease or bleeding gums c) Dry mouth d) Tonsil stones e) Sinus congestion or post-nasal drip f) Acid reflux g) None that I am aware of | Multi-select |  |  |  |  |  |
| Do you have any of the following? (Select all that apply) |  | a) Bleeding gums or gum disease b) Loose teeth or dental pain c) Mouth sores or unusual lesions d) Mouth pain e) Difficulty swallowing f) None of the above | Multi-select | If a, b, c, d, or e → Red Flag | Red Flags→ Reject |  | Severe symptoms  Symptoms indicate a dental condition requiring in person evaluation. |  |
| Do you have any of the following conditions? (Select all that apply) |  | a) Chronic sinus issues  b) Acid reflux  c) Tonsil stones  d) None of the above | Multi-select |  |  |  | Extraoral cause of halitosis |  |
| Are you experiencing any of the following? (Select all that apply) |  | a) Fever (temperature of 100.4°F or greater)  b) Severe throat pain c) Difficulty swallowing  d) None | Multi-select | If a, b, or c → red flag | Red Flags→ Reject |  | Severe symptoms  Infection risk |  |
| Have you noticed any of the following? Select all that apply |  | a. Fruity or sweet-smelling breath b. Ammonia, urine-like, or fishy-smelling breath c. Excessive thirst or frequent urination d. Unexplained weight loss e. Known kidney or liver disease with a new change in breath odor f. None of the above | Multi select | If a, b, c, d or e → Red Flag | Red Flags → Reject | These symptoms can be a sign of a medical condition such as uncontrolled diabetes or kidney or liver problems. Please see your primary care provider within 1–2 weeks, or sooner if you feel unwell. | Severe conditions (systemic causes of halitosis: diabetic ketosis, uremia, hepatic disease) | PCP |
| Have you seen a dentist recently for a cleaning or checkup? |  | a) Yes, within the past year b) No, it has been more than a year c) No, I haven't seen a dentist | Single-select |  |  |  |  |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| Review the treatment for halitosis: |  | Chlorhexidine gluconate 0.12% oral rinse — rinse with 15 ml undiluted for 30 seconds twice daily (morning and evening). Do not swallow. Continue for 4 weeks. 480 ml bottle. 1 refill.  a) Proceed with recommended treatment  b) I do not want treatment at this time | Single-select | If a → Continue   If b → Hard stop.  (return to main page) | Single treatment shown with its medication information; “Proceed” selects it; “I do not want treatment” ends the visit with no charge | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select Required — select all to proceed |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |

Medications — Halitosis
| Medication | Medication Information |
| Chlorhexidine gluconate 0.12% oral rinse | What it is: A prescription-strength antibacterial mouth rinse for bad breath caused by mouth bacteria. How it works: Kills the bacteria on the teeth, gums, and tongue that produce bad-smelling sulfur compounds; much stronger than over-the-counter mouthwash. Common side effects: Temporary brown staining of teeth and tongue (removed at a dental cleaning), altered taste, mild mouth irritation. When to seek care: Mouth sores, significant irritation, or swelling of the mouth; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary — Halitosis
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with halitosis related to oral bacteria. Treatment with prescription antimicrobial rinse combined with excellent oral hygiene can significantly improve your symptoms.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- Please schedule a dental cleaning and checkup. Plaque and tartar buildup are a major cause of bad breath, and a dentist can check for gum disease.
- [Developer: Shown only when the patient has not seen a dentist in over a year (or since the last visit)]
- Because you have sinus congestion or post-nasal drip, an Ecura Seasonal Allergies visit may help, since mucus draining down the throat can cause bad breath.
- [Developer: Shown only when sinus congestion or post-nasal drip is reported]
- Because you have acid reflux, an Ecura Heartburn visit may help, since reflux can cause bad breath.
- [Developer: Shown only when acid reflux is reported]
What to Expect
- Improvement in breath odor typically becomes noticeable within 1-2 weeks of consistent use
- The full 4-week course provides the best results
- Tooth staining from chlorhexidine is temporary and can be removed with a professional dental cleaning
When to Seek Care
- No improvement after 4 weeks of treatment — may suggest a non-oral cause such as sinus or GI condition
- Development of mouth sores or significant oral irritation
- Signs of allergic reaction such as rash or swelling
General Education and Prevention Tips
- Brush your teeth twice daily using proper technique — brush for 2 minutes each time
- Floss daily to remove bacteria from between teeth
- Clean your tongue daily with a tongue scraper or toothbrush
- Stay well-hydrated to prevent dry mouth
- Avoid smoking or tobacco products which contribute significantly to bad breath
- Schedule a professional dental cleaning — plaque and tartar buildup is a major cause of chronic bad breath
- Chewing sugar-free gum stimulates saliva flow which reduces bad breath between brushings
- After finishing chlorhexidine, an over-the-counter cetylpyridinium chloride (CPC) mouthwash, such as Crest Pro-Health, can be used daily to help keep breath fresh without staining
- If you have sinus congestion or post-nasal drip, an Ecura Seasonal Allergies visit may help, since mucus draining down the throat can cause bad breath
- If you have heartburn or acid reflux, an Ecura Heartburn visit may help, since reflux can cause bad breath
Medication Information
INSERT SELECTED MEDICATION FROM "MEDICATION INFORMATION" HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Heartburn
Introduction – Heartburn
Heartburn is a common condition caused by acid reflux, where stomach acid flows back into the esophagus. This can cause a burning sensation in the chest, sour taste in the mouth, or discomfort after eating or lying down.
Treatment includes medications such as famotidine, cimetidine, omeprazole, esomeprazole, lansoprazole, pantoprazole, which reduce stomach acid and help relieve symptoms. These medications are effective for short term relief and prevention when used appropriately.
If your symptoms sound consistent with heartburn and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Heartburn
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Yellow Flag (e) → hide: cimetidine If every treatment option is hidden → Reject (no safe option) | b or c: Treatment through this visit isn’t recommended during pregnancy. Please see your primary care provider or OB/midwife within 1–2 weeks. If no options remain: Due to your responses, there are no medications that can be safely prescribed through this visit. Please contact your primary care provider or OB/midwife. | Pregnancy Modification | b or c: PCP (OB/midwife) |
| What symptoms are you experiencing? Select all that apply |  | a. Burning chest discomfort  b. Sour or acidic taste  c. Regurgitation of food or liquid  d. Bloating  e. None of the above | Multi select | If e → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| Do you have either of the following? |  | a. Chest pain or pressure with exercise b. Pain that spreads to your arm, neck, or jaw c. None of the above | Single select | If a or b → Red Flag (ER) | Red Flags → Reject | Chest pain with exercise or pain spreading to your arm or jaw can be a heart problem. Please go to the emergency room or call 911. | NEW — needs physician approval Shown: After the symptoms question | ER |
| How long have you had these symptoms? |  | a. Less than 2 weeks  b. 2 to 8 weeks  c. More than 8 weeks | Single select | If c → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| Have you had heartburn like this before, or is this new for you? |  | a. I have had heartburn like this before b. This is new for me | Single select | If b and over 60 years of age → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up for patients age 60 or older when symptoms are 8 weeks or less | PCP |
| How often do your symptoms occur? |  | a. Occasional (less than 2 times per week)  b. Frequent (2 or more times per week)  c. Daily | Single select |  |  |  | Occasional symptoms are appropriate for H2 blocker therapy. Frequent or daily symptoms may require proton pump inhibitor therapy |  |
| Do your symptoms worsen after eating or lying down? |  | a. Yes  b. No | Single select |  |  |  |  |  |
| Have you tried any treatments for heartburn? |  | a. Yes b. No | Single select | If a → follow-up questions (which treatment; how did it work) |  |  |  |  |
|  | Which treatment did you use? | a. Famotidine (Pepcid) b. Cimetidine (Tagamet) c. Omeprazole (Prilosec) d. Esomeprazole (Nexium) e. Lansoprazole (Prevacid) f. Pantoprazole (Protonix) g. Rabeprazole (Aciphex) h. Antacids (Tums, Rolaids, Maalox) i. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → that drug (all strengths) shown last Side effects → that drug (all strengths) greyed out A standard-dose acid reducer that helped partly or not at all → higher-dose options shown |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” to past heartburn treatments |  |
| Are you experiencing any of the following? Select all that apply |  | a. Difficulty swallowing  b. Pain with swallowing  c. Unintentional weight loss  d. Vomiting blood  e. Black or tarry stools  f. Persistent vomiting  g. None | Multi select | If a, b, c, d, e, or f → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| Do you have a history of stomach ulcers or gastrointestinal bleeding? |  | a. Yes  b. No  c. Not sure | Single select | If a →yellow flag |  |  | Modification History of peptic ulcer disease or GI bleeding. Consider PPI over H2 blocker. |  |
| Are you currently taking NSAIDs (such as ibuprofen or naproxen)? |  | a. Yes  b. No | Single select | If a →yellow flag |  |  | Modification Current NSAID use. Increased risk of GERD symptoms, gastritis, or ulcer disease. Consider PPI over H2 blocker |  |
| Are you currently taking a selective serotonin reuptake inhibitor (SSRI) medication (such as Sertraline or Fluoxetine)? |  | a) Yes b) No c) Not sure | Single-select | If a or c → yellow flag | If a or c hide cimetidine |  | Modification SSRI use reported or uncertain. Assess for potential drug interactions, particularly with cimetidine |  |
| Do you have kidney disease? |  | a. Yes  b. No  c. Not sure | Single select | If a,c → Red flag | Red Flags→ Reject |  | Severe condition |  |
| System — continuous Ecura acid-reducer prescriptions (cross-visit) |  | Automatic from the record | System check | If Ecura prescriptions cover more than 8 weeks in a row → Yellow Flag | End of Visit Summary recommends a primary care follow-up |  | NEW — needs physician approval Shown: Runs at submission |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment: | H2 blockers a)famotidine 20 mg. Take 1-2 tablets by mouth 1-2 times daily as needed for symptoms of heartburn. Dispense 60 tablets. 0 refills  b)cimetidine 200mg. Take 1-2 tablets by mouth up to twice daily as needed for heartburn symptoms. Dispense 60 tablets. 0 refills   Proton Pump Inhibitors c)omeprazole 20 mg. Take 20 mg by mouth once daily, 30 to 60 minutes before the first meal of the day. Dispense 60 delayed-release capsules. 0 refills   d)esomeprazole 20 mg. Take 20 mg by mouth once daily, 30 to 60 minutes before the first meal of the day. Dispense 60 delayed-release capsules. 0 refills   e)esomeprazole 40mg. Take 40 mg by mouth once daily, 30 to 60 minutes before the first meal of the day.Dispense 60 delayed-release capsules. 0 refills   f)lansoprazole 30mg. Take 30 mg by mouth once daily, 30 to 60 minutes before the first meal of the day. Dispense 60 delayed-release capsules. 0 refills   g)pantoprazole 40mg. Take 40 mg by mouth once daily, 30 to 60 minutes before the first meal of the day.Dispense 60 tablets. 0 refills  h)omeprazole 40 mg. Take 40 mg by mouth once daily, 30 to 60 minutes before the first meal of the day. Dispense 60 delayed-release capsules. 0 refills i)rabeprazole 20 mg. Take 20 mg by mouth once daily, 30 to 60 minutes before the first meal of the day. Dispense 60 delayed-release tablets. 0 refills j)famotidine 40 mg. Take 1 tablet by mouth twice daily. Dispense 60 tablets. 0 refills k) I prefer my clinician to choose | Patient can choose either one treatment or at most two treatment (one H2 blocker and one proton pump inhibitor) |  | Higher-dose options (famotidine 40 mg, omeprazole 40 mg, esomeprazole 40 mg) shown only for daily symptoms, or when a standard-dose acid reducer helped partly or not at all “Recommended for your symptoms” label: H2 blockers for occasional symptoms; PPIs for frequent or daily symptoms (label only; nothing hidden) |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Heartburn
| Medication | Medication Information |
| Famotidine 20 mg / Famotidine 40 mg | What it is: An H2 blocker that lowers stomach acid for heartburn relief. How it works: Blocks histamine signals in the stomach lining that turn on acid production; works within 1–2 hours. Common side effects: Headache, dizziness, constipation or diarrhea. When to seek care: Confusion (especially in older adults), a fast or irregular heartbeat, or yellowing of the skin or eyes; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Cimetidine 200 mg | What it is: An H2 blocker that lowers stomach acid; similar to famotidine but with more medication interactions. How it works: Blocks histamine signals in the stomach lining that turn on acid production; works within 1–2 hours. Common side effects: Headache, dizziness, constipation or diarrhea. When to seek care: Confusion (especially in older adults), a fast or irregular heartbeat, or yellowing of the skin or eyes; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Omeprazole 20 mg / Esomeprazole 20 mg / Lansoprazole 30 mg / Pantoprazole 40 mg / Rabeprazole 20 mg / Omeprazole 40 mg / Esomeprazole 40 mg | What it is: A proton pump inhibitor (PPI) that strongly reduces stomach acid. How it works: Shuts down the acid pumps in the stomach lining; full effect builds over 1–4 days. Take 30–60 minutes before your first meal. Common side effects: Headache, nausea, stomach pain, diarrhea. When to seek care: Severe or watery diarrhea, symptoms that don’t improve, black stools, or trouble swallowing; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |





End of Visit Summary – Heartburn
Thank you for taking a moment to share your health information.
Based on your responses, your symptoms may be consistent with heartburn caused by acid reflux. Treatment focuses on reducing stomach acid and improving symptoms.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
- Because you’ve needed acid-reducing medication for more than 8 weeks, please see your primary care provider to look for the cause and decide on longer-term treatment.
- [Developer: Shown only when there was a prior Ecura acid-reducer prescription within the last 8 weeks]
- Anti-inflammatory pain relievers such as ibuprofen and naproxen can worsen heartburn and irritate the stomach. If you can, use acetaminophen (Tylenol) instead, and ask your primary care provider before stopping a prescribed medication.
- [Developer: Shown only when the patient takes NSAIDs]
What to Expect
-  Symptoms often improve within a few days of starting medication
-   Full relief may take up to 1 to 2 weeks
-   Lifestyle changes can significantly improve symptoms
-   Some patients may need short term or intermittent treatment
When to Seek Care
-  Difficulty swallowing or pain with swallowing
-  Unintentional weight loss
-  Vomiting blood or black stools
-  Symptoms that persist despite treatment
-  Signs of medication reaction such as rash or swelling
General Education and Prevention Tips
- Avoid large meals and do not eat within 2 to 3 hours before bedtime
- Limit trigger foods such as spicy, fatty, or acidic foods, as well as chocolate and peppermint
- Reduce alcohol, caffeine, and carbonated drinks
- Elevate the head of your bed if symptoms occur at night
- Maintain a healthy weight if overweight
- Avoid smoking
- Try not to lie down right after eating and avoid sleeping on your right side if symptoms worsen

Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.

# Hemorrhoids
Introduction – Hemorrhoids
Hemorrhoids are swollen veins in the rectal area that can cause itching, discomfort, pain, or mild bleeding, especially during bowel movements. Symptoms can come and go and are often triggered by constipation, straining, or prolonged sitting.
Treatment includes medications such as hydrocortisone suppository, hydrocortisone/pramoxine cream  or lidocaine ointment, which help reduce inflammation, swelling, and discomfort. Supportive care such as stool softening and hygiene changes are also important.
If your symptoms sound consistent with hemorrhoids and you have been previously diagnosed, answer a few questions to see if treatment is right for you.

Questionnaire – Hemorrhoids
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Green Flag (eligible; no pregnant / possibly pregnant restriction) If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). |  |  |  |  |
| Have you been diagnosed with hemorrhoids by a healthcare provider? |  | a. Yes  b. No  c. Not sure | Single select | If b or c → Red Flag | Red Flags→ Reject |  | No prior dx |  |
| What symptoms are you experiencing? Select all that apply |  | a. Itching  b. Pain or discomfort  c. Swelling  d. Mild bleeding with bowel movements  e. None of the above | Multi select | If e → Red Flag If b → pain rating (0–10) | Red Flags→ Reject |  |  |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue | Pain this severe needs to be checked in person. Please go to an urgent care clinic or see your primary care provider today. | NEW — needs physician approval Shown: Follow-up when “Pain or discomfort” is selected | Urgent Care |
| System — age 45 or older with bleeding |  | Automatic from date of birth and the bleeding answer | System check | Yellow Flag | End of Visit Summary recommends colon cancer screening if not up to date |  | NEW — needs physician approval Shown: Runs when “Mild bleeding with bowel movements” is selected |  |
|  | Do you have a hard, very painful lump at the anus? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | A very painful hard lump may need to be drained. Please go to an urgent care clinic within 24 to 48 hours. | NEW — needs physician approval Shown: Follow-up when “Pain or discomfort” or “Swelling” is selected | Urgent Care |
| How long have you had these symptoms? |  | a. Less than 1 week  b. 1 to 4 weeks  c. More than 4 weeks | Single select | If c → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| Are your symptoms getting worse? |  | a. Yes  b. No | Single select | If a → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| Are you experiencing any of the following? Select all that apply |  | a. Heavy bleeding b. Blood mixed in stool c. Black or tarry stools d. Unintentional weight loss e. None | Multi select | If a, b, c, or d → Red Flag (Severe pain now uses the 0–10 rating on the symptoms question) | Red Flags→ Reject |  | Severe symptoms |  |
| Have you tried any treatments for hemorrhoids? |  | a. Yes b. No | Single select | If a → follow-up questions (which treatment; how did it work) |  |  |  |  |
|  | Which treatment did you use? | a. Preparation H (ointment or cream) b. Over-the-counter hydrocortisone 1% cream c. Witch hazel pads (Tucks) d. Over-the-counter lidocaine cream e. A hydrocortisone suppository f. Analpram HC g. Anusol-HC h. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” to past hemorrhoid treatments |  |
| Do you have constipation or strain during bowel movements? |  | a. Yes  b. No | Single select |  |  |  |  |  |
| Do you have a history of liver disease? |  | a. Yes  b. No  c. Not sure | Single select | If a or c→ Red Flag | Red Flags→ Reject |  | Severe condition |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a. Hydrocortisone suppository 25mg. Insert 1 suppository rectally twice daily for two weeks. Dispense 28 suppositories. 0 refills.   b)Hydrocortisone 1%/Pramoxine 1% cream.  Apply thin film 3-4 times to the affected area of anus for two weeks.  Dispense 28 gram. 0 refills.   c. Lidocaine 5% ointment. Apply 1-2 g to anal area 3 times a day as needed for pain. Dispense 30 grams. 0 refills.    d. Hydrocortisone 2.5% / pramoxine 1% cream (Analpram HC 2.5%). Apply a thin film to the affected anal area 3–4 times daily for up to 2 weeks. Dispense 30 grams. 0 refills. e. Hydrocortisone 2.5% cream (Anusol-HC). Apply a thin film to the affected anal area 3–4 times daily for up to 2 weeks. Dispense 30 grams. 0 refills. f. I prefer my clinician to choose | Single select |  |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select  Required to select all. |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Hemorrhoids
| Medication | Medication Information |
| Hydrocortisone 25 mg suppository | What it is: A steroid suppository for internal hemorrhoids. How it works: Delivers hydrocortisone inside the rectum, where creams can’t reach, to reduce swelling and irritation. Common side effects: Mild burning, irritation, or dryness where applied; skin thinning with use longer than 2 weeks. When to seek care: Heavy bleeding, black stools, a very painful hard lump, fever, or no improvement after 1 week; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Hydrocortisone 1% / pramoxine 1% cream | What it is: A steroid cream combined with a numbing agent for external hemorrhoids. How it works: Hydrocortisone reduces swelling and itching while pramoxine numbs the area. Common side effects: Mild burning, irritation, or dryness where applied; skin thinning with use longer than 2 weeks. When to seek care: Heavy bleeding, black stools, a very painful hard lump, fever, or no improvement after 1 week; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Hydrocortisone 2.5% / pramoxine 1% cream (Analpram HC 2.5%) | What it is: A prescription-strength steroid cream with a numbing agent. How it works: Hydrocortisone 2.5% reduces swelling and itching while pramoxine numbs the area. Common side effects: Mild burning, irritation, or dryness where applied; skin thinning with use longer than 2 weeks. When to seek care: Heavy bleeding, black stools, a very painful hard lump, fever, or no improvement after 1 week; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Hydrocortisone 2.5% cream (Anusol-HC) | What it is: A steroid that calms hemorrhoid swelling, itching, and irritation. How it works: Reduces inflammation in the swollen veins and skin around the anus. Common side effects: Mild burning, irritation, or dryness where applied; skin thinning with use longer than 2 weeks. When to seek care: Heavy bleeding, black stools, a very painful hard lump, fever, or no improvement after 1 week; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Lidocaine 5% ointment | What it is: A numbing ointment for hemorrhoid pain. How it works: Temporarily blocks pain signals from the nerves in the area. Common side effects: Mild burning or irritation where applied. When to seek care: Heavy bleeding, black stools, a very painful hard lump, fever, or no improvement after 1 week; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary – Hemorrhoids
Thank you for taking a moment to share your health information.
Based on your responses, your symptoms may be consistent with hemorrhoids. Treatment focuses on reducing inflammation, relieving discomfort, and addressing contributing factors such as constipation or straining.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• Because you are 45 or older and have had bleeding, please make sure your colon cancer screening (such as a colonoscopy) is up to date. Talk with your primary care provider if you aren’t sure.
[Developer: Shown only for age 45 or older with bleeding]
• Because you have constipation or strain, aim for 25–30 grams of fiber a day (or a fiber supplement such as psyllium), drink plenty of water, and consider an over-the-counter stool softener such as docusate. Softer stools help hemorrhoids heal and prevent flares.
[Developer: Shown only when constipation or straining is reported]
What to Expect
• Symptoms often improve within a few days of treatment • Full relief may take up to 1 to 2 weeks • Recurrence is common if contributing factors are not addressed • Consistent use of medication improves symptom control
When to Seek Care
• Heavy or persistent bleeding • Severe or worsening pain • Black or tarry stools • Symptoms that do not improve with treatment • Signs of medication reaction such as rash or swelling
General Education and Prevention Tips
• Avoid straining during bowel movements • Increase fiber and fluid intake • Do not sit on the toilet for prolonged periods • Maintain good hygiene in the affected area • Use stool softening strategies if needed
• Over-the-counter witch hazel pads (such as Tucks) and phenylephrine ointment (such as Preparation H) can provide additional relief.
Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.

# Influenza Exposure
Introduction – Influenza Exposure (Prophylaxis)
Influenza, or the flu, is a contagious viral infection that spreads through respiratory droplets. If you have been recently exposed to someone with the flu, preventive treatment may help reduce your risk of developing symptoms.
Preventive treatment includes antiviral medications such as oseltamivir or Xofluza, which can lower the chance of getting sick when started soon after exposure. This is typically recommended for individuals at higher risk or those with close contact exposure.
This form is for prevention only and does not treat patients who are currently experiencing flu symptoms. If you are already having symptoms such as fever, cough, or body aches, you may need evaluation for treatment instead.
If you have been exposed to the flu and are interested in preventive treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Influenza Exposure (Prophylaxis)
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: Xofluza (baloxavir) 40 mg, Xofluza (baloxavir) 80 mg Yellow Flag (e) → hide: Xofluza (baloxavir) 40 mg, Xofluza (baloxavir) 80 mg If every treatment option is hidden → Reject (no safe option) Yellow Flag (b or c) → add to End of Visit Summary: “Please let your OB/midwife know you were exposed to the flu and started preventive treatment.” | If no options remain: Due to your responses, there are no medications that can be safely prescribed through this visit. Please contact your primary care provider or OB/midwife. | Modification | No safe option remaining: PCP (OB/midwife) |
| Have you been in close contact with someone diagnosed with influenza? |  | a. Yes  b. No  c. Not sure | Single select | If b → Red Flag | Red Flags→ Reject |  | Severe Symptoms |  |
| Are you still in close contact with the sick person — for example, you live with them and they are still sick? |  | a. Yes b. No | Single select | If a → eligible (last exposure is ongoing); oseltamivir 10 capsules: daily during contact and for 7 days after the last contact (label: at least 10 days for household contacts) If b → most-recent-contact timing question |  |  | NEW — needs physician approval Shown: Before the exposure-timing question |  |
| When was your most recent contact with the sick person? |  | a) Within the past 24 hours b) 24 to 48 hours ago c) More than 48 hours ago | Single select | Asked only when exposure is not ongoing If c → Red Flag (routine post-exposure prophylaxis should start within 48 hours of the last exposure) Oseltamivir duration: 7 days after this exposure — the card shows the stop date (not counted from submission) | Red Flags→ Reject | Preventive antiviral medicine works only when started within 48 hours of your last contact with the sick person, so it isn’t recommended now. Watch for fever, cough, sore throat, or body aches over the next week — if they start, begin a flu treatment visit right away, since treatment works best within 48 hours of symptoms. | Inconsistent symptoms  Preventive treatment is most effective when started soon after exposure. Since your exposure occurred more than 5 days ago, this treatment may not be effective |  |
| Do you have any of these symptoms right now? (Select all that apply) |  | a. Fever (temperature of 100.4°F or greater) or chills b. Cough c. Sore throat d. Body aches e. Runny or stuffy nose f. Unusual tiredness g. None of the above | Multi select | If any of a–f → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms.   Platform is for preventative of flu not treatment of flu |  |
| What type of exposure did you have? |  | a. Household contact  b. Close contact (same room for extended time)  c. Brief contact  d. Not sure | Single select | If c or d → Red Flag | Red flag → Reject |  | OOS Higher risk exposure includes household or prolonged close contact, which increases likelihood of transmission and supports consideration for prophylaxis. Brief or uncertain exposure may represent lower risk and may not warrant treatment. |  |
|  | Does anyone in your home have a high risk of flu complications (age 65 or older, pregnant, under 5, or a long-term medical condition)? | a. Yes b. No | Single select | If a → Yellow Flag | Physician review; higher priority for prophylaxis |  | NEW — needs physician approval Shown: Follow-up when “Household contact” is selected |  |
|  | Have you had a flu vaccine this season? | a. Yes, within the past year b. No c. Not sure | Single select | Informational | End of Visit Summary adds vaccination reminder if b or c |  | NEW — needs physician approval Shown: After the exposure questions |  |
| Do you have any of the following conditions? Select all that apply |  | a) Asthma or chronic lung disease b) Heart disease c) Diabetes d) Kidney or liver disease e) Weakened immune system (HIV, cancer, transplant, or immunosuppressive medications) f) NeuroClinical Logic condition (such as seizure disorder or neuromuscular disease) g) Age 65 or older h) None of the above | Multiselect | If d → Red Flag If e → Yellow Flag Other answers: no flag (they support preventive treatment) | d → Reject e → hide Xofluza (baloxavir) 40 mg and 80 mg (CDC: avoid in people with weakened immune systems because of resistance risk) | Kidney or liver disease can change the dose of these medications. Please contact your primary care provider for preventive treatment. | . d.Severe condition | d: PCP |
| Are you allergic to antiviral medications? |  | a. Yes  b. No  c. Not sure | Single select | If a → Red Flag | Red Flags→ Reject |  | Medication contraindication |  |
| What is your weight? |  | a. Less than 40 kg (88 lbs)   b. 40 to 79 kg (88 to 174 lbs)   c. 80 kg (176 lbs) or more   d. Not sure |  | If a → Red Flag b, c, or d → dose selection only (no flag) | Red Flags→ Reject  If b, then : weight = 40 to 79 kg → Xofluza 40 mg (single dose) option is seen and not 80mg.   If c, weight = 80 kg or more → Xofluza 80 mg (single dose) is seen and not 40mg option. •If weight unknown. Do not show Xofluza as option  Oseltamivir remains options despite b or c. | a. Based on your weight, treatment on this platform is not recommended. Please follow up with an in-person provider. | OOS  Modification  If no weight provided, Patient is unable to select Xofluza. Can take Tamiflu  If weight = 40 to 79 kg → Xofluza 40 mg or Tamiflu  If weight = 80 kg or more → Xofluza 80 mg or Tamiflu |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a. Oseltamivir 75mg capsule (Tamiflu). Take 1 capsule by mouth once a day for 7 days. Dispense 7 capsules. 0 refills.   b.Xofluza 40mg. Take one tablet by mouth once. Dispense 1 tablet. 0 refills.   c.Xofluza 80mg. Take one tablet by mouth once. Dispense 1 tablet. 0 refills.   d. I prefer my clinician to choose | Single select | Backend Auto Selection Clinical Logic  Re: Xofluza • If weight = 40 to 79 kg → Xofluza 40 mg (single dose) option is seen and not 80mg.  • If weight = 80 kg or more → Xofluza 80 mg (single dose) is seen and not 40mg option. •If weight is unknown. Do not show Xofluza as option |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select  Required to select all to continue |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Influenza Exposure (Prophylaxis)
| Medication | Medication Information |
| Oseltamivir 75 mg (Tamiflu) | What it is: An antiviral medicine that helps prevent the flu after you’ve been exposed. How it works: Blocks an enzyme (neuraminidase) the flu virus needs to spread from cell to cell; taken daily for 7 days. Common side effects: Nausea, vomiting, headache. Taking it with food helps. When to seek care: Flu symptoms (fever, cough, body aches), trouble breathing, confusion or unusual behavior, or a severe rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Baloxavir 40 mg (Xofluza) / Baloxavir 80 mg (Xofluza) | What it is: A single-dose antiviral medicine that helps prevent the flu after exposure. How it works: Blocks an enzyme the flu virus needs to copy its genetic material, stopping it early. Common side effects: Diarrhea, nausea, headache. When to seek care: Flu symptoms (fever, cough, body aches), trouble breathing, or a rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Don’t take it with dairy, antacids, or calcium, iron, or zinc supplements. |



End of Visit Summary – Influenza Exposure (Prophylaxis)
Thank you for taking a moment to share your health information.
Based on your responses, you may be eligible for preventive treatment following exposure to influenza. Preventive therapy can help reduce your risk of developing flu symptoms when started early.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• Please let your OB/midwife know you were exposed to the flu and started preventive treatment.
[Developer: Shown only when the patient is pregnant or possibly pregnant]
• Consider getting a flu vaccine this season once you’re feeling well — it’s the best long-term protection, and pharmacies offer it without an appointment.
[Developer: Shown only when the patient has not had a flu vaccine this season (or is not sure)]

What to Expect
• Medication helps reduce the risk of developing flu symptoms
• Best results when started within 48 hours of exposure
• Continue monitoring for symptoms even while on medication
• Protection is not guaranteed but risk is reduced

When to Seek Care
• Development of flu symptoms such as fever, cough, or body aches
• Difficulty breathing or chest pain
• Severe weakness or dehydration
• Signs of medication reaction such as rash or confusion

General Education and Prevention Tips
• Wash hands frequently
• Avoid close contact with sick individuals
• Wear a mask in high risk settings
• Get vaccinated annually for influenza prevention
• Disinfect commonly touched surfaces

Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Intertrigo
Introduction – Intertrigo
Intertrigo is a skin condition that occurs in areas where skin rubs together, such as under the breasts, in the groin, or between skin folds. It often appears as redness, irritation, itching, or a burning sensation and may be worsened by moisture and friction.
Treatment includes medications such as topical antifungals (like clotrimazole or ketoconazole) combined with topical steroids (such as hydrocortisone or betamethasone) to reduce inflammation and treat underlying yeast or fungal involvement.
If your symptoms sound consistent with intertrigo and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Intertrigo
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: clotrimazole/betamethasone (Lotrisone) If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “Do not apply to the nipple or areola; wash hands before nursing.” | If no options remain: Due to your responses, there are no medications that can be safely prescribed through this visit. Please contact your primary care provider or OB/midwife. | Modification | No safe option remaining: PCP (OB/midwife) |
| System — prior Ecura intertrigo visit in past 3 months (cross-visit) |  | Shows: “Did the treatment from your last visit ([drug], [date]) clear it?” a. Yes, it cleared and came back b. It helped but didn’t clear c. No improvement | Single select | If b or c → the previous drug is hidden If this is the second failed course → Red Flag | Red Flags → Reject | Because two treatments haven’t cleared this, you need an in-person evaluation, possibly with a skin scraping. Please see a dermatologist or your primary care provider. | NEW — needs physician approval Shown: Start of the CIF for returning patients | PCP / Dermatology |
| Where is the rash located? Select all that apply |  | a. Under breasts  b. Groin  c. Between thighs  d. Abdomen folds  e. Other skin folds f. None of the above | Multi select | If f → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| What symptoms are you experiencing? Select all that apply |  | a. Redness  b. Itching  c. Burning  d. Moist or weeping skin  e. Odor  f. None of the above | Multi select | If f → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
|  | Is there a strong odor, yellow crusting, or oozing? | a. Yes b. No | Single select | If a → follow-up questions (fever, drainage, spreading redness, warmth or swelling) If all follow-ups are reassuring → Yellow Flag (possible bacterial involvement) | Physician review: possible bacterial infection |  | NEW — needs physician approval Shown: Follow-up when “Moist or weeping skin” or “Odor” is selected |  |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | Fever, pus, spreading redness, or warm, swollen skin can be signs of a skin infection that needs to be checked in person today. Please go to an urgent care clinic or see your primary care provider. | NEW — needs physician approval Shown: Follow-up when “Yes” to strong odor, yellow crusting, or oozing | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or watery c. Yellow, green, cloudy, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) | Same message as above | NEW — needs physician approval Shown: Follow-up when “Yes” to strong odor, yellow crusting, or oozing | Urgent Care |
|  | Is there redness spreading beyond the area, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | Same message as above | NEW — needs physician approval Shown: Follow-up when “Yes” to strong odor, yellow crusting, or oozing | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring → Yellow Flag (review photos) | Red Flags → Reject; otherwise continue | Same message as above | NEW — needs physician approval Shown: Follow-up when “Yes” to strong odor, yellow crusting, or oozing | Urgent Care |
| How long have you had these symptoms? |  | a. Less than 1 week  b. 1 to 4 weeks  c. More than 4 weeks | Single select | If c → red flag | Red Flags→ Reject |  | Severe symptoms |  |
| Are your symptoms worsening or severe? |  | a. Yes  b. No | Single select | If a → yellow flag |  |  | Review image |  |
| Are you experiencing any of the following? Select all that apply |  | a. Pain  b. Open sores  c. Spreading rapidly  d. Fever (temperature of 100.4°F or greater) e. None | Multi select | If b, c, or d → Red Flag If a → pain rating (0–10): 9–10 Red Flag, 7–8 Yellow Flag | Red Flags→ Reject |  | Severe symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue | Pain this severe needs to be checked in person. Please go to an urgent care clinic or see your primary care provider today. | NEW — needs physician approval Shown: Follow-up when “Pain” is selected in warning signs | Urgent Care |
| Have you tried any treatments for this rash? |  | a. Yes  b. No | Single select | If a → follow-up questions (which treatment; how did it work) |  |  |  |  |
|  | Which treatment did you use? | a. Over-the-counter clotrimazole cream (Lotrimin) b. Over-the-counter hydrocortisone cream c. Nystatin d. Miconazole powder (Zeasorb AF) e. Zinc oxide barrier cream f. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” to past treatments for this rash |  |
| Do you have diabetes or high blood sugar? |  | a. Yes  b. No  c. Not sure | Single select |  |  |  |  |  |
|  | Is your blood sugar usually well controlled? | a. Yes, it’s usually in range b. No, it’s often high c. I don’t check it | Single select | If b → Yellow Flag | Physician review |  | NEW — needs physician approval Shown: Follow-up when Diabetes = Yes |  |
| Do you have a weakened immune system? |  | a. Yes  b. No  c. Not sure | Single select |  |  |  |  |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a.Ketoconazole cream and hydrocortisone cream  -Ketoconazole 2% cream. Apply a thin layer to cover the affected area and immediate surrounding skin once daily for 1-2 weeks. 30gram. 0 refills -Hydrocortisone 2.5%cream. Apply a thin film to the affected area once daily. Max 2 weeks. Dispense 30gram. 0 refills.   b.Clotrimazole 1%/betamethasone dipropionate 0.05% cream (Lotrisone): Apply a thin film twice daily for up to 1 week. Do not use longer than 1 week. 15 grams. 0 refills.   c. Nystatin 100,000 units/g topical powder. Apply to the affected skin folds 2–3 times daily until healed, up to 2 weeks. Dispense 30 grams. 1 refill. d. Miconazole 2% topical powder. Apply to the affected skin folds 2–3 times daily until healed, up to 2 weeks. Dispense 71 grams. 1 refill. e. I prefer my clinician to choose | Single select   Option a. is two separate creams, which are ordered together. | Follow up only |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload photo of the affected area |  | Upload image | File upload | Required |  |  |  |  |


Medication – Intertrigo
| Medication | Medication Information |
| Ketoconazole 2% cream + hydrocortisone 2.5% cream | What it is: Two creams used together: an antifungal (ketoconazole) and a mild steroid (hydrocortisone). How it works: Ketoconazole clears the yeast or fungus in the skin fold while hydrocortisone calms redness and itching. Common side effects: Mild burning or irritation; skin thinning if the steroid is used longer than 2 weeks. When to seek care: Spreading redness, pus, fever, open sores, or no improvement after 2 weeks; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Clotrimazole 1% / betamethasone 0.05% cream (Lotrisone) | What it is: A combination cream with an antifungal (clotrimazole) and a strong steroid (betamethasone). How it works: Clotrimazole clears the fungal infection while betamethasone strongly reduces redness, swelling, and itching. Common side effects: Burning, irritation; skin thinning or stretch marks if used longer than 1 week in skin folds. When to seek care: Spreading redness, pus, fever, open sores, or no improvement after 1 week; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Nystatin 100,000 units/g powder | What it is: An antifungal powder for yeast in skin folds. How it works: Kills yeast (Candida) and absorbs moisture to keep the fold dry. Common side effects: Rare mild irritation. When to seek care: Spreading redness, pus, fever, open sores, or no improvement after 2 weeks; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Miconazole 2% powder | What it is: An antifungal powder for yeast and fungus in skin folds. How it works: Damages the outer wall of yeast and fungus and absorbs moisture to keep the fold dry. Common side effects: Rare mild irritation or burning. When to seek care: Spreading redness, pus, fever, open sores, or no improvement after 2 weeks; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary – Intertrigo
Thank you for taking a moment to share your health information.
Based on your responses, your symptoms may be consistent with intertrigo, a common skin condition caused by moisture, friction, and sometimes fungal overgrowth.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• Do not apply to the nipple or areola, and wash your hands before nursing.
[Developer: Shown only when the patient is breastfeeding]
• High blood sugar makes skin-fold yeast infections more likely and slower to heal. Please follow up with your primary care provider about your blood sugar control.
[Developer: Shown only when blood sugar is often high or not checked]

What to Expect
• Symptoms often improve within a few days of treatment
• Full resolution may take 1 to 2 weeks or longer
• Keeping the area dry is important for healing
• Recurrence can occur if moisture and friction persist

When to Seek Care
• Worsening redness, pain, or spreading rash
• Development of open sores or drainage
• Fever or systemic symptoms
• Signs of medication reaction such as rash or swelling

General Education and Prevention Tips
• Keep affected areas clean and dry
• Use loose fitting clothing
• Reduce moisture with absorbent powders if needed
• Avoid friction between skin folds
• Manage underlying conditions such as diabetes if present
• Applying a zinc oxide barrier cream (over the counter) to skin folds can protect against moisture and friction and help prevent intertrigo from returning.

Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Jock itch
Introduction – Jock Itch (Tinea Cruris)
Jock itch is a common fungal skin infection that affects the groin and inner thigh area. It often causes itching, redness, and a rash that may have a defined border. It is more common in warm, moist environments and can spread through skin contact or shared items.
Treatment includes antifungal medications such as clotrimazole, terbinafine, and combination antifungal and anti-inflammatory creams that help clear the infection and relieve symptoms.
If your symptoms sound consistent with jock itch and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Jock Itch
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: clotrimazole 1%/betamethasone 0.05% If every treatment option is hidden → Reject (no safe option) | If no options remain: Due to your responses, there are no medications that can be safely prescribed through this visit. Please contact your primary care provider or OB/midwife. | Modification | No safe option remaining: PCP (OB/midwife) |
| System — prior Ecura jock itch visit in past 3 months (cross-visit) |  | Shows: “Did the treatment from your last visit ([drug], [date]) clear it?” a. Yes, it cleared and came back b. It helped but didn’t clear c. No improvement | Single select | If b or c → the previous drug is hidden If this is the second failed course → Red Flag | Red Flags → Reject | Because two treatments haven’t cleared this, you need an in-person evaluation, possibly with a skin scraping. Please see a dermatologist or your primary care provider. | NEW — needs physician approval Shown: Start of the CIF for returning patients | PCP / Dermatology |
| What symptoms are you experiencing in the groin area?  Select all that apply |  | a. Itching  b. Redness  c. Rash with defined border  d. Burning or irritation  e. None of the above | Multi select | If e → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| Where is the rash located? Select all that apply |  | a. Groin or inner thighs b. Buttocks c. Scrotum /genital area | Mutli-select |  |  |  |  |  |
|  | Do you have any of the following? | a. Blisters on the genitals b. Open sores on the genitals c. Discharge from the penis or vagina d. None of the above | Multi select | If any of a–c → Red Flag | Red Flags → Reject | Sores or blisters on the genitals need testing for a sexually transmitted infection. Please see your primary care provider or an urgent care clinic. | NEW — needs physician approval Shown: Follow-up when “Scrotum / genital area” is selected | PCP / Urgent Care |
| How long have you had these symptoms? |  | a. Less than 1 week  b. 1 to 4 weeks  c. More than 4 weeks | Single select | If c → Yellow Flag |  |  |  |  |
| Has the rash been spreading or worsening? |  | a. Yes  b. No | Single select |  |  |  |  |  |
| Have you tried any treatments? |  | a. Yes  b. No | Single select | If a → Go to follow up question |  |  |  |  |
|  | Which treatment did you use? | a. Clotrimazole cream (Lotrimin) b. Terbinafine cream (Lamisil) c. Tolnaftate (Tinactin) d. Miconazole cream (Micatin) e. A steroid cream such as hydrocortisone f. An antifungal powder g. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” for each one selected If e → Yellow Flag (steroids can make a fungal rash spread); replaces the separate steroid-cream question | No change or helped partly → matching option shown last; side effects → greyed out |  |  |  |
| Do you have any of the following? Select all that apply |  | a. Diabetes  b. Weakened immune system  c. Recurrent skin infections  d. None | Multi select |  |  |  |  |  |
| Do you have any of the following in the area? (Select all that apply) |  | a. Pain b. Drainage or oozing c. Open sores d. Swelling e. None of the above | Multi select | If c → Red Flag If a → pain rating (0–10) If b or d → infection follow-up questions (reject only if a follow-up is concerning; otherwise Yellow Flag) | Red Flags→ Reject |  | Severe symptoms |  |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | Fever, pus, spreading redness, or warm, swollen skin can be signs of a skin infection that needs to be checked in person today. Please go to an urgent care clinic or see your primary care provider. | NEW — needs physician approval Shown: Follow-up when “Drainage or oozing” or “Swelling” is selected | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or watery c. Yellow, green, cloudy, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) | Same message as above | NEW — needs physician approval Shown: Follow-up when “Drainage or oozing” or “Swelling” is selected | Urgent Care |
|  | Is there redness spreading beyond the area, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | Same message as above | NEW — needs physician approval Shown: Follow-up when “Drainage or oozing” or “Swelling” is selected | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring → Yellow Flag (review photos) | Red Flags → Reject; otherwise continue | Same message as above | NEW — needs physician approval Shown: Follow-up when “Drainage or oozing” or “Swelling” is selected | Urgent Care |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue | Pain this severe needs to be checked in person. Please go to an urgent care clinic or see your primary care provider today. | NEW — needs physician approval Shown: Follow-up when “Pain” is selected | Urgent Care |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
| Select your preferred treatment |  | a. Clotrimazole 1% cream . Apply 1-2 grams to the affected area of groin twice daily for 2 to 4 weeks. Continue for 1 week after symptoms improve. Dispense 45 grams. 1 refill.   b. Terbinafine 1% cream. Apply 1-2 grams to the affected area on the groin once daily for 2-4 weeks. Dispense 30 gram. 1 refill.    c. Ketoconazole cream 2%. Apply 1-2 grams to the affected area of groin once daily for 2-4 weeks. Dispense 30 grams. 1 refill.   d. Clotrimazole 1% / Betamethasone 0.05%. Apply 1 gram to affected area of groin twice daily for up to 1 week. 15 gram. 0 refills.   e. Econazole nitrate 1% cream. Apply to the affected area of groin once daily for 2 weeks. Dispense 30 grams. 1 refill. f. I prefer my clinician to choose | Single select | Follow up only |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |


Medication – Jock Itch
| Medication | Medication Information |
| Clotrimazole 1% cream / Ketoconazole 2% cream | What it is: An antifungal cream that treats fungal and yeast skin infections. How it works: Damages the outer wall of the fungus so it can no longer grow, letting the skin heal. Common side effects: Mild burning, stinging, redness, or itching where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Also seek care if there is no improvement after 2 weeks. |
| Terbinafine 1% cream | What it is: An antifungal cream that kills the fungus causing the infection. How it works: Blocks a step the fungus needs to build its cell wall, killing it rather than just stopping growth, so it often works faster. Common side effects: Mild burning, redness, itching, or dryness where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Also seek care if there is no improvement after 2 weeks. |
| Econazole nitrate 1% cream | What it is: An antifungal cream that also works against some bacteria. How it works: Damages the outer wall of the fungus; its added antibacterial effect helps when skin is raw or cracked. Common side effects: Burning, itching, or redness where applied. When to seek care: Severe burning, blistering, swelling, or a rash that spreads; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Also seek care if there is no improvement after 2 weeks. |
| Clotrimazole 1% / betamethasone 0.05% cream (Lotrisone) | What it is: A combination cream with an antifungal (clotrimazole) and a strong steroid (betamethasone), for short-term use. How it works: Clotrimazole clears the fungus while betamethasone quickly calms redness and itching. Common side effects: Burning; skin thinning or stretch marks if used longer than 1 week in the groin. When to seek care: Rash that worsens or returns after stopping, skin thinning, or signs of infection; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary – Jock Itch
Thank you for taking a moment to share your health information.
Based on your responses, your symptoms may be consistent with jock itch, a common fungal skin infection affecting the groin area.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• Stop using steroid creams such as hydrocortisone on this rash unless your clinician prescribes one — on their own, they can make a fungal rash spread.
[Developer: Shown only when a steroid cream was used on the rash]
What to Expect

• Symptoms usually improve within 1 to 2 weeks
• Complete treatment is important to prevent recurrence
• Keeping the area dry helps healing

When to Seek Care

• No improvement after treatment
• Worsening rash or spread
• Pain, swelling, or drainage
• Signs of medication reaction such as rash or irritation

General Education and Prevention Tips

• Keep the area clean and dry
• Change underwear daily
• Avoid tight clothing
• Do not share towels or clothing
• Use antifungal powder if prone to recurrence

Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.



# Keratosis pilaris
Introduction – Keratosis Pilaris
Keratosis pilaris is a common and harmless skin condition that causes small, rough bumps on the skin, often on the arms, thighs, cheeks, or buttocks. It occurs when keratin builds up and blocks hair follicles, giving the skin a “rough” or “sandpaper-like” texture.
Treatment includes topical medications such as lactic acid, urea, salicylic acid, and sometimes retinoids like tretinoin, which help smooth the skin by gently exfoliating and unclogging pores.
If your symptoms sound consistent with keratosis pilaris and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Keratosis Pilaris
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Yellow Flag If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: tretinoin, tazarotene Yellow Flag (d) → hide: tretinoin, tazarotene Yellow Flag (e) → hide: tazarotene If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “Do not apply to the nipple or areola; wash hands before nursing.” | If no options remain: Due to your responses, there are no medications that can be safely prescribed through this visit. Please contact your primary care provider or OB/midwife. | Modification | No safe option remaining: PCP (OB/midwife) |
| System — prior Ecura KP prescription (cross-visit) |  | Shows: “How did [drug] work for you?” a. It cleared my symptoms b. It helped partly c. No change d. It caused side effects | Single select | If a → that option shown first (“Worked for you last time”) If b or c → shown last If d → greyed out | Shown to physician |  | NEW — needs physician approval Shown: Start of the CIF for returning patients |  |
| What symptoms are you experiencing? Select all that apply |  | a. Small rough bumps  b. Dry skin  c. Mild redness  d. Mild itching e. None of the above | Multi select | If e → Red Flag | Red Flags → Reject | Your answers don’t match keratosis pilaris, so we can’t treat it through this visit. If you have concerns, please see your primary care provider or a dermatologist. |  |  |
| Where are the bumps located? (Select all that apply) |  | a. Upper arms  b. Thighs  c. Cheeks  d. Buttocks  e. Torso | Multi select |  |  |  |  |  |
| How long have you had these symptoms? |  | a. Less than 1 month  b. 1 to 6 months  c. More than 6 months | Single select |  |  |  |  |  |
| Are any of the bumps doing the following? (Select all that apply) |  | a. Painful b. Draining c. Forming sores d. None of the above | Multi select | If c → Red Flag If a → pain rating (0–10) If b → infection follow-up questions (reject only if concerning; otherwise Yellow Flag) | Red Flags→ Reject |  | Inconsistent symptoms |  |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | Fever, pus, spreading redness, or warm, swollen skin can be signs of a skin infection that needs to be checked in person today. Please go to an urgent care clinic or see your primary care provider. | NEW — needs physician approval Shown: Follow-up when “Draining” is selected | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or watery c. Yellow, green, cloudy, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) | Same message as above | NEW — needs physician approval Shown: Follow-up when “Draining” is selected | Urgent Care |
|  | Is there redness spreading beyond the area, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | Same message as above | NEW — needs physician approval Shown: Follow-up when “Draining” is selected | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring → Yellow Flag (review photos) | Red Flags → Reject; otherwise continue | Same message as above | NEW — needs physician approval Shown: Follow-up when “Draining” is selected | Urgent Care |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue | Pain this severe needs to be checked in person. Please go to an urgent care clinic or see your primary care provider today. | NEW — needs physician approval Shown: Follow-up when “Painful” is selected | Urgent Care |
| Have you tried any treatments? |  | a. Yes  b. No | Single select | If a → Go to follow up question |  |  |  |  |
|  | What treatments have you used? | Patient provide information | Replaced by the structured list below |  |  |  |  |  |
|  | Which treatment did you use? | a. AmLactin (ammonium lactate) b. An over-the-counter urea cream c. A salicylic acid lotion (such as CeraVe SA) d. Adapalene (Differin) e. A glycolic acid product f. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Replaces the free-text “What treatments have you used?” follow-up |  |
| Do you have any of the following skin conditions? Select all that apply |  | a. Severe eczema  b. Psoriasis  c. Frequent skin infections  d. None | Multi select |  |  |  |  |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | Keratolytic Agents: a.Ammonium lactate  lotion 12%. Apply 1-2 grams to affected areas and rub in thoroughly, twice daily. Dispense 225 grams. 1 refill.  b.Urea cream 40%. Apply 1-2 grams once or twice daily to affected areas; rub in completely. Ongoing treatment. Improvement seen by day 14. Dispense 28.35 grams. 1 refills.   Retinoids:  Retinoid options below: 1 refill. c)Tretinoin. Apply a pea sized amount to the affected area once nightly. Start every other night for the first 1 to 2 weeks, then increase to nightly as tolerated. Use moisturizer after application. Use sunscreen daily.  0.01% gel	 -   15 g tube -  45 g tube  0.05% gel    - 45 g tube  0.025%	gel -   15 g tube -   45 g tube  0.04% gel microsphere         - 20 g tube - 45 g tube, - 50 g pump  0.08% gel microsphere	 - 50 g pump  0.1% gel microsphere        - 20 g tube, - 45 g tube, - 50 g pump  0.025%cream -   15 g tube -   45 g tube  0.05% cream -   15 g tube -   45 g tube  0.1% cream -   15 g tube -   45 g tube   d. Tazarotene 0.1% Apply a pea sized amount to the affected area once nightly. Start every other night and increase to nightly as tolerated. Apply to dry skin. Use moisturizer and sunscreen daily. This medication may be more irritating than other retinoids.  0.1% gel. 30 gram  0.1% cream. 30 gram   0.1% cream. 60 gram  e. I prefer my clinician to choose | Single select |  | Tretinoin: form and strength chosen on the option (structured; no free text), one fixed size — 45 g tube (microsphere gel 50 g pump). Tazarotene: gel or cream, 30 g |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload photos of the affected area. |  | Upload Photo | File upload | Required |  |  |  |  |



Medication – Keratosis Pilaris
| Medication | Medication Information |
| Ammonium lactate 12% lotion | What it is: An exfoliating moisturizer (lactic acid) for rough, dry skin. How it works: Gently loosens dead skin cells while drawing moisture into the skin, smoothing rough bumps. Common side effects: Mild stinging or burning, especially on irritated skin; more sun sensitivity on treated areas. When to seek care: Severe irritation, blistering, or no improvement after 4–6 weeks; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Urea 40% cream | What it is: A strong moisturizing and exfoliating cream for thick, rough skin. How it works: Breaks down built-up keratin and pulls moisture into the skin. Common side effects: Mild stinging or irritation. When to seek care: Severe irritation, blistering, or no improvement after 4–6 weeks; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Tretinoin | What it is: A vitamin A–based retinoid that renews the skin. How it works: Speeds up skin-cell turnover so keratin doesn’t plug the hair follicles, smoothing bumps over time. Common side effects: Dryness, peeling, redness, stinging, and increased sun sensitivity, especially in the first weeks. When to seek care: Severe redness, swelling, blistering, or crusting; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Do not use if you become pregnant. |
| Tazarotene 0.1% | What it is: A stronger vitamin A–based retinoid for resistant bumps. How it works: Speeds up skin-cell turnover more strongly to clear keratin plugs. Common side effects: Dryness, peeling, redness, stinging, and increased sun sensitivity, especially in the first weeks. When to seek care: Severe redness, swelling, blistering, or crusting; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Do not use if you become pregnant. |


End of Visit Summary – Keratosis Pilaris
Thank you for taking a moment to share your health information.
Based on your responses, your symptoms may be consistent with keratosis pilaris, a common and harmless skin condition that causes rough, small bumps on the skin.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• Do not apply to the nipple or areola, and wash your hands before nursing.
[Developer: Shown only when the patient is breastfeeding]
What to Expect
• Skin texture improves gradually over weeks• Consistent use of treatment is important• Condition may return if treatment is stopped
When to Seek Care
• Pain, swelling, or drainage• No improvement after consistent treatment• Severe irritation from medication• Unclear or worsening skin changes
General Education and Prevention Tips
• Moisturize regularly• Avoid harsh scrubbing• Use gentle cleansers• Take shorter, lukewarm showers• Stay consistent with treatment
Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Lice
Introduction – Lice (Head Lice)
Head lice are small insects that live on the scalp and feed on blood. They commonly cause itching and can spread through close contact or sharing personal items such as combs, hats, or bedding.
At Ecura, we treat uncomplicated cases of head lice with safe, effective options such as permethrin 1% lotion, pyrethrin shampoo, and ivermectin lotion when appropriate.
If your symptoms sound consistent with head lice and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Lice
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: ivermectin 0.5% lotion, spinosad 0.9% suspension Yellow Flag (e) → hide: spinosad 0.9% suspension If every treatment option is hidden → Reject (no safe option) | If no options remain: Due to your responses, there are no medications that can be safely prescribed through this visit. Please contact your primary care provider or OB/midwife. | Modification | No safe option remaining: PCP (OB/midwife) |
| Have you seen live lice or nits (eggs) in the hair? |  | a. Yes  b. No | Single select | If b → Red Flag | Red Flags→ Reject |  | OOS |  |
| What symptoms are you experiencing? Select all that apply |  | a. Scalp itching  b. Visible lice  c. Visible eggs (nits)  d. None of the above | Multi select | If d → Red Flag | Red Flags→ Reject |  | OOS |  |
|  | Does anyone else in your home have lice or an itchy scalp? | a. Yes b. No | Single select | Informational | End of Visit Summary: each household member with lice needs their own visit; wash bedding and hats in hot water |  | NEW — needs physician approval Shown: After the symptoms question |  |
| Where is the lice located? |  | a. Scalp or hair  b. Eyelashes or eyebrows  c. Other area | Single select | If b or c → Red Flag | Red Flags→ Reject |  | OOS |  |
| How long have you had symptoms? |  | a. Less than 1 week  b. 1 to 4 weeks  c. More than 4 weeks | Single select | If c → Red Flag | Red Flags→ Reject |  |  |  |
| Have you tried any treatments? |  | a. Yes  b. No | Single select | If a → Go to follow up question |  |  |  |  |
|  | What treatments have you used? | Patient provide information | Replaced by the structured list below | Follow up only |  |  |  |  |
|  | Which treatment did you use? | a. Permethrin (Nix) b. Pyrethrins (RID) c. Ivermectin lotion (Sklice) d. Spinosad (Natroba) e. A home remedy (oils, mayonnaise, or similar) f. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Replaces the free-text “What treatments have you used?” follow-up |  |
|  | Did you use Nix or RID in the past 2 weeks? | a. Yes b. No | Single select | If a → Yellow Flag | If a → hide permethrin 1% and pyrethrins (likely resistance after recent use) |  | NEW — needs physician approval Shown: Follow-up when Nix or RID is selected in “Which treatment did you use?” |  |
| Do you have any of the following on your scalp? (Select all that apply) |  | a. Open sores b. Swelling c. Signs of infection (oozing, crusting, or tender areas) d. None of the above | Multi select | If a → Red Flag If b or c → infection follow-up questions (reject only if concerning; otherwise Yellow Flag) | Red Flags→ Reject | Based on your response, an in-person evaluation is recommended. |  |  |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | Fever, pus, spreading redness, or warm, swollen skin can be signs of a skin infection that needs to be checked in person today. Please go to an urgent care clinic or see your primary care provider. | NEW — needs physician approval Shown: Follow-up when “Swelling” or “Signs of infection” is selected on the scalp | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or watery c. Yellow, green, cloudy, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) | Same message as above | NEW — needs physician approval Shown: Follow-up when “Swelling” or “Signs of infection” is selected on the scalp | Urgent Care |
|  | Is there redness spreading beyond the area, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject | Same message as above | NEW — needs physician approval Shown: Follow-up when “Swelling” or “Signs of infection” is selected on the scalp | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring → Yellow Flag (review photos) | Red Flags → Reject; otherwise continue | Same message as above | NEW — needs physician approval Shown: Follow-up when “Swelling” or “Signs of infection” is selected on the scalp | Urgent Care |
| Do you have a severe skin condition of the scalp? |  | a. Yes b.No | Multi select | If a → Red Flag | Red Flags→ Reject | Based on your response, an in-person evaluation is recommended. |  |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
| Select your preferred treatment |  | a) Permethrin 1% lotion. Wash hair with non-conditioning shampoo, towel dry. Apply to damp hair, saturating scalp and working to hair ends. Leave on for 10 minutes, then rinse. Do not shampoo hair for 24-48 hours after application. Retreatment: Day 9-10 if live lice are seen. 2 bottles (59 ml each), 0 refills.   b) Pyrethrin 0.33%+ piperonyl butoxide 4% shampoo. Sig: Apply to dry hair, using enough to completely soak the scalp and hair to the ends. Leave on for 10 minutes, then add a small amount of warm water, lather, and rinse thoroughly. Comb with a fine-tooth nit comb to remove lice and eggs. Do not use conditioner before treatment, and do not wash hair for 1–2 days afterward. Repeat on day 9–10. Do not use if allergic to chrysanthemums or ragweed. 1 bottle (118 mL). 1 refill.   c) Ivermectin 0.5% lotion: Sig: Apply to dry hair, saturating scalp and working to hair ends. Leave on for 10 minutes, then rinse with water only. Do not shampoo for 24 hours. Retreatment: Single use. Discard any unused lotion. 117 g. 0 refills d) Spinosad 0.9% topical suspension. Shake well. Apply to dry scalp, then to dry hair, using enough to fully cover the scalp and hair (up to 1 full bottle for long or thick hair). Leave on for 10 minutes, then rinse thoroughly with warm water. Repeat only if live lice are seen 7 days after the first treatment. Wash hands after use. Avoid contact with eyes. Dispense 1 bottle (120 mL). 1 refill.  e) I prefer my clinician to choose | Single select | Follow up only | Allergy to ragweed or chrysanthemums (allergy step) → pyrethrin shampoo greyed out |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |


Medication – Lice
| Medication | Medication Information |
| Permethrin 1% lotion | What it is: A lice treatment lotion (permethrin). How it works: Paralyzes and kills live lice by affecting their nervous system; a second treatment kills newly hatched lice. Common side effects: Mild scalp itching, redness, or burning. When to seek care: Lice still alive after the second treatment, scalp redness, swelling, or drainage, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Pyrethrins 0.33% / piperonyl butoxide 4% shampoo | What it is: A lice treatment shampoo (pyrethrins with piperonyl butoxide). How it works: Pyrethrins kill live lice by affecting their nervous system; piperonyl butoxide stops lice from breaking the medicine down. Common side effects: Mild itching, redness, or scalp irritation. Not for people allergic to ragweed or chrysanthemums. When to seek care: Lice still alive after the second treatment, scalp redness, swelling, or drainage, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ivermectin 0.5% lotion | What it is: A prescription lice lotion (ivermectin) used once. How it works: Paralyzes lice and keeps newly hatched lice from surviving, so one treatment is usually enough. Common side effects: Mild scalp irritation, dryness, burning, or eye irritation if it gets in the eyes. When to seek care: Lice still alive after the second treatment, scalp redness, swelling, or drainage, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Spinosad 0.9% suspension | What it is: A prescription lice treatment (spinosad). How it works: Kills live lice and their eggs by over-stimulating their nervous system, so nit combing usually isn’t needed. Common side effects: Scalp or eye redness or irritation. When to seek care: Lice still alive after the second treatment, scalp redness, swelling, or drainage, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary – Lice
Thank you for taking a moment to share your health information.
Based on your responses, your symptoms may be consistent with head lice, a common and treatable condition.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• Each person in your home who has lice needs their own treatment (and their own visit). Wash bedding, hats, and towels in hot water, and soak combs and brushes in hot water for 10 minutes.
[Developer: Shown only when someone else in the home has lice or an itchy scalp]
What to Expect
• Lice should be eliminated after proper treatment• Itching may continue for a few days after treatment• Close contacts may also need evaluation
When to Seek Care
• Live lice persist after treatment• Signs of scalp infection such as redness, swelling, or drainage• Severe itching or irritation• Signs of medication reaction
General Education and Prevention Tips
• Avoid sharing combs, hats, or bedding• Wash bedding and clothing in hot water• Use a fine tooth comb to remove nits• Check close contacts• Clean personal items
Medication Information
INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE

Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.



# Male Pattern Baldness
Introduction – Male Pattern Baldness
Male pattern baldness is a common condition that causes gradual thinning of hair, typically at the temples or crown. It is caused by sensitivity to a hormone called dihydrotestosterone, which can shrink hair follicles over time.
Treatment includes medications such as oral finasteride and topical minoxidil, which can help slow hair loss and promote regrowth. These treatments are most effective when started early and used consistently.
If your symptoms sound consistent with male pattern baldness and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire – Male Pattern Baldness
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| System — Ecura finasteride refill (cross-visit) |  | Shows: “Since starting finasteride, have you had any sexual side effects or changes in mood?” a. No b. Sexual side effects c. Mood changes or depression | Single select | If b → Yellow Flag If c → Red Flag | Red Flags → Reject; Yellow → physician review | Please stop finasteride and talk with your primary care provider about your mood. If you are having thoughts of harming yourself, call or text 988 now. | NEW — needs physician approval Shown: Start of the CIF for patients refilling Ecura finasteride | PCP |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → Red Flag | Terminate questionnaire. No payment processed. | This treatment is intended for patients assigned male at birth. Please seek appropriate care to ensure safe and effective treatment. | Wrong sex |  |
| What type of hair loss are you experiencing? |  | a. Gradual thinning at crown  b. Receding hairline  c. a and b d. Patchy hair loss  e. Sudden hair loss | Single select | If d or e → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| How long have you noticed hair loss? |  | a. Less than 6 months  b. 6 to 12 months  c. More than 1 year | Single select |  |  |  |  |  |
| Has your hair loss been gradually worsening over time? |  | a. Yes  b. No | Single select |  |  |  |  |  |
| Do you have any of the following on your scalp? (Select all that apply) |  | a. Redness b. Itching c. Pain d. Flaking e. None of the above | Multi select | If a, b, or d → Red Flag If c → pain rating (0–10) | Red Flags→ Reject |  | Severe symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue |  | NEW — needs physician approval Shown: Follow-up when “Pain” is selected on the scalp | Urgent Care |
| Have you used any treatments for hair loss in the past? |  | a. Yes  b. No | Single select | If a → Go to follow up question |  |  |  |  |
|  | What treatments have you used? | Patient provide information | Replaced by the structured list below | Follow up only |  |  |  |  |
|  | Which treatment did you use? | a. Minoxidil (Rogaine) b. Finasteride (Propecia) c. Ketoconazole shampoo d. Biotin or hair supplements e. Laser or PRP treatments f. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Replaces the free-text “What treatments have you used?” follow-up |  |
| Do you have any of the following? Select all that apply |  | a. Liver disease  b. History of prostate cancer  c. Hormonal disorders  d. None | Multi select | If a or c → Red Flag | Red Flags→ Reject |  | Severe condition |  |
| Have you ever been treated for depression? |  | a. Yes b. No | Single select | If a → Yellow Flag | Physician review before finasteride (label warns of mood changes) |  | NEW — needs physician approval Shown: After the v5 medical-history question |  |
|  | Over the last 2 weeks, how often have you been bothered by having little interest or pleasure in doing things? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | Scored 0–3; added to the next question |  |  | NEW — needs physician approval Shown: Follow-up when “Yes” to “Have you ever been treated for depression?” |  |
|  | Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | If the two PHQ-2 scores add up to 3 or more → Red Flag | Red Flags → Reject System totals the two answers (0–6) and shows the score in the physician dashboard: tool, total, positive/negative, and each answer with its points; the score is also saved in the visit record and interview path | Your answers suggest you may be experiencing depression. Please talk with your primary care provider or a mental health professional before starting this treatment. If you are having thoughts of harming yourself, call or text 988 now. | NEW — needs physician approval Shown: Follow-up when “Yes” to “Have you ever been treated for depression?” | PCP (988 if thoughts of self-harm) |
| Are you trying to conceive or planning to have children soon? |  | a. Yes  b. No | Single select | If a → go to follow up question |  |  |  |  |
|  | If you are trying to conceive, the treatment here may affect sperm count and fertility. Do you want to proceed? | a.Yes b.No |  | b→ HARD STOP | HARD STOP→ | Based on your response, treatment on this platform is not appropriate for you. Please follow up with an in-person provider. | Wrong proceed |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
| Select your preferred treatment. |  | a. Finasteride 1mg tablet. Take one tablet by mouth once a day. Dispense 90 tablets. 3 refills.   b. Minoxidil 5% solution. Apply 1 ml to the affected area of the scalp twice a day. Dispense 60ml. 3 refills.  c. I prefer my clinician to choose | Multi select |  |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload photos of your hairline and crown. |  | Upload photo | File upload | Required |  |  |  |  |



Medication – Male Pattern Baldness
| Medication | Medication Information |
| Finasteride 1 mg tablet | What it is: A daily pill that slows male pattern hair loss. How it works: Lowers DHT, the hormone that shrinks hair follicles, so hair loss slows and some hair may regrow. Common side effects: Decreased sex drive, erection problems, less semen, breast tenderness or enlargement, mood changes or depression (uncommon). When to seek care: Breast lumps or nipple discharge, depression or thoughts of self-harm (call or text 988), or sexual side effects that don’t go away; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Minoxidil 5% solution | What it is: A topical solution that helps hair regrow. How it works: Widens blood vessels around hair follicles and lengthens the hair growth phase. Common side effects: Scalp itching or flaking; increased shedding in the first 2–8 weeks (a sign it’s working); unwanted facial hair if it spreads. When to seek care: Chest pain, a fast heartbeat, dizziness or fainting, sudden weight gain or swelling of the hands or feet; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |



End of Visit Summary – Male Pattern Baldness
Thank you for taking a moment to share your health information.
Based on your responses, your symptoms may be consistent with male pattern baldness, a common condition that can be effectively managed with treatment.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• Finasteride lowers PSA (a prostate blood test) by about half. If you have a PSA test, tell your doctor you take finasteride so the result is read correctly.
[Developer: Shown only when finasteride is chosen or the clinician chooses (NEW — needs physician approval)]
What to Expect
• Results take 3 to 6 months to become noticeable• Continued use is required to maintain results• Early treatment leads to better outcomes
When to Seek Care
• Sudden or patchy hair loss• Scalp pain, redness, or irritation• Persistent side effects from medication• Breast tenderness or changes
General Education and Prevention Tips
• Be consistent with treatment• Avoid harsh hair treatments• Manage stress• Maintain a healthy diet
Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.



# Melasma
Introduction – Melasma
Melasma is a common skin condition that causes dark patches or discoloration, usually on the face. It is often triggered by sun exposure and hormonal changes and may appear on the cheeks, forehead, upper lip, or chin.
Treatment includes medications such as hydroquinone cream, tretinoin cream, or azelaic acid cream  that help lighten dark spots and improve skin tone. Daily sun protection is an essential part of treatment.
If your symptoms sound consistent with melasma and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire – Melasma
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Yellow Flag If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Yellow Flag (d) → hide: hydroquinone 4%, tretinoin, Tri-Luma Yellow Flag (e) → hide: hydroquinone 4%, Tri-Luma If every treatment option is hidden → Reject (no safe option) |  | Pregnancy Modification | b or c: PCP (OB/midwife) |
| What type of skin changes are you experiencing? (Select all that apply) |  | a. Dark patches on face  b. Uneven skin tone  c. Red or inflamed rash  d. None of the above | Multi select | If d → Red Flag (corrected: there is no option e) | Red Flags→ Reject |  | Inconsistent symptoms |  |
| Where are the dark patches located? (Select all that apply) |  | a. Cheeks  b. Forehead  c. Upper lip  d. Chin  e. Other area | Multi select |  |  |  |  |  |
|  | Is any dark patch doing the following? | a. Raised b. Changing in shape or color c. Itchy d. Bleeding e. None of the above | Multi select | If any of a–d → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: After the location question | Dermatology |
| How long have you had these changes? |  | a. Less than 1 month  b. 1 to 6 months  c. More than 6 months | Single select |  |  |  |  |  |
| Have you noticed worsening with sun exposure? |  | a. Yes  b. No | Single select |  |  |  |  |  |
| Have you used any treatments for this condition? |  | a. Yes b. No | Single select | If a → Go to follow up question |  |  |  |  |
|  |  | Patient provide information | Replaced by the structured list below | Follow up only |  |  |  |  |
|  | Which treatment did you use? | a. Over-the-counter hydroquinone 2% b. Azelaic acid 10% (over the counter) c. Vitamin C serum d. Retinol or adapalene (Differin) e. Niacinamide f. Chemical peels or laser g. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Replaces the free-text “What treatments have you used?” follow-up |  |
| Are you currently using hormonal medications (such as birth control)? |  | a. Yes  b. No | Single select |  |  |  |  |  |
| Do you have any of the following? | Select all that apply | a. Skin irritation or open sores  b. History of skin cancer in the area  c. Severe skin condition  d. None | Multi select | If a, b, or c → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| System — prior Ecura hydroquinone or Tri-Luma prescription (cross-visit) |  | Shows: “How many months in a row have you used it?” a. Less than 4 months b. 4 months or more | Single select | If b → Yellow Flag; hydroquinone and Tri-Luma shown last | Physician review: hydroquinone needs breaks |  | NEW — needs physician approval Shown: Start of the treatment step for returning patients |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
| Select your preferred treatment |  | a. Hydroquinone 4%. Apply thin layer to affected areas twice daily (morning and evening); use with SPF 30+ sunscreen; avoid sun exposure. Dispense 28.35 grams. (6 week supply) 1 refill.   Tretinoin and azelaic acid options below: 1 refill. b. Tretinoin.  Apply a pea sized amount to the entire face once nightly. Start every other night for the first 1 to 2 weeks, then increase to nightly as tolerated. Apply to clean, dry skin and avoid the eyes, lips, and corners of the nose. Use moisturizer after application. Use sunscreen daily. 0.05% cream -   20 g tube -   45 g tube  0.1% cream -   20 g tube -   45 g tube c. Azelaic Acid 20% cream d. Fluocinolone 0.01% / hydroquinone 4% / tretinoin 0.05% cream (Tri-Luma). Apply a thin layer to dark patches once nightly for up to 8 weeks. Use sunscreen daily. Dispense 30 grams. 0 refills. Brand-name only. Apply a thin layer to affected areas twice daily, morning and evening. Can be used on the entire face. Follow with moisturizer if needed. - 30 gram - 50gram | Single select | Follow up only | Tretinoin: 0.05% or 0.1% cream chosen on the option, one fixed size (45 g). Azelaic acid 20% cream: thin layer twice daily, 50 g, 1 refill |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select Required to select all |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload photo of the affected area |  | Upload photo | File upload required |  |  |  |  |  |


Medication – Melasma
| Medication | Medication Information |
| Hydroquinone 4% cream | What it is: A skin-lightening cream for dark patches. How it works: Blocks tyrosinase, the enzyme skin uses to make pigment (melanin), so dark patches fade. Common side effects: Mild irritation, redness, or dryness. When to seek care: Darkening or blue-black discoloration of the treated skin, blistering, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Use for no more than 4 months in a row without a break. |
| Tretinoin cream | What it is: A vitamin A–based retinoid that helps fade pigment. How it works: Speeds up skin-cell turnover so pigmented cells shed faster and other treatments penetrate better. Common side effects: Dryness, peeling, redness, stinging, and increased sun sensitivity, especially in the first weeks. When to seek care: Severe redness, swelling, blistering, or crusting; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Do not use if you become pregnant. |
| Azelaic acid 20% cream | What it is: A gentle cream that fades dark spots. How it works: Slows down overactive pigment-producing cells and calms inflammation. Common side effects: Mild burning, tingling, or itching. When to seek care: Severe irritation or worsening skin changes; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Tri-Luma (fluocinolone 0.01% / hydroquinone 4% / tretinoin 0.05%) cream | What it is: A triple-combination cream for melasma (hydroquinone, tretinoin, and a mild steroid). How it works: Hydroquinone lightens pigment, tretinoin speeds skin turnover, and fluocinolone calms irritation. Common side effects: Redness, peeling, dryness, burning; skin thinning if used longer than 8 weeks. When to seek care: Darkening of the treated skin, blistering, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Not for use during pregnancy or breastfeeding. |


End of Visit Summary – Melasma
Thank you for taking a moment to share your health information.
Based on your responses, your symptoms may be consistent with melasma, a common condition that causes dark patches on the skin.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• Do not apply to the nipple or areola, and wash your hands before nursing.
[Developer: Shown only when the patient is breastfeeding]
• Hormonal medications such as birth control can trigger or worsen melasma. Don’t stop them on your own — if your melasma doesn’t improve, talk with your prescriber about options.
[Developer: Shown only when the patient uses hormonal medications]
What to Expect
• Improvement occurs gradually over weeks to months• Consistent use of medication is important• Sun protection is essential to prevent worsening
When to Seek Care
• No improvement after treatment• Worsening pigmentation• Severe irritation from medication• New or changing skin lesions
General Education and Prevention Tips
• Use sunscreen daily• Avoid prolonged sun exposure• Wear hats or protective clothing• Use gentle skincare products• Stay consistent with treatment
• Be aware that hormonal medications such as birth control can trigger or worsen melasma. 

Medication Information
INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE

Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.



# Menstrual Cramp 
Introduction – Menstrual Cramps (Dysmenorrhea)
Menstrual cramps are common and can cause lower abdominal pain, back pain, and discomfort during your menstrual cycle. Symptoms are usually mild to moderate and occur around the time of your period.
At Ecura, we treat menstrual cramps using medications such as nonsteroidal anti-inflammatory drugs (NSAIDs) like ibuprofen or naproxen, which help reduce pain and inflammation.
This form is intended for mild to moderate menstrual cramps. Severe or unusual symptoms may require in person evaluation.
If your symptoms sound consistent with menstrual cramps and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire –Menstrual Cramps (Dysmenorrhea)
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male  b. Female | Single select | If a → HARD STOP  If b → go to follow up question | Terminate questionnaire. No payment processed. | Service not applicable  This visit is intended for menstrual cramps in patients assigned female at birth. Please seek in-person evaluation for appropriate care. | Wrong sex |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Yellow Flag (e) → hide: ketoprofen, meclofenamate, meloxicam If every treatment option is hidden → Reject (no safe option) |  | Pregnancy Modification | b or c: Urgent Care |
| Are your symptoms associated with your menstrual cycle? |  | a. Yes  b. No | Single select | If b → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| How would you rate your cramp pain at its worst? (0 = no pain, 10 = worst pain imaginable) |  | 0 through 10 — 11 number buttons (engine pain scale) | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | Red Flags→ Reject |  | Severe symptoms |  |
|  | Have your cramps changed in either of these ways? | a. Different from usual b. Getting worse each cycle c. None of the above | Multi select | If a or b → Yellow Flag | End of Visit Summary adds gynecology evaluation recommendation |  | NEW — needs physician approval Shown: After the pain-severity question |  |
| When do your symptoms occur? |  | a. Before period  b. During period  c. Both | Single select |  |  |  |  |  |
| Which additional symptoms are you experiencing? |  | a.Nausea or vomiting b.Diarrhea c.Headache d.Fatigue e. Heavy menstrual bleeding f.Irregular periods g.Pain with bowel movements during period h.Pain with urination during period i.Pain with intercourse j.Chronic pelvic pain (lasting 6+ months) k.None of the above | Multiselect | If j → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| How long have you had these symptoms? |  | a. Less than 3 months  b. 3 to 12 months  c. More than 12 months | Single select | No flag — long-standing cramps are typical (concerning patterns are caught by other questions) | Continue | . | Severe symptoms |  |
| Do you have any of the following? | Select all that apply | a. Fever (temperature of 100.4°F or greater)a. Fever (temperature of 100.4°F or greater) b. Heavy bleeding soaking a pad every hour c. Pain between periods d. Pain with intercourse e. Abnormal vaginal bleeding f. Abnormal vaginal discharge g. Pain worsening over time despite treatment h. None | Multi select | If a, b, c, d, e, f, or g → Red Flag (options re-lettered) | Red Flags→ Reject | These symptoms may indicate a more serious condition requiring in person evaluation. |  |  |
| Do you have a history of any of the following? (Select all that apply) |  | a. Stomach ulcers b. Gastrointestinal bleeding c. Kidney disease d. None of the above | Multi select | If any of a–c → Yellow Flag (all NSAIDs hidden; acetaminophen remains) | If a -c → hide all NSAIDs (ibuprofen, naproxen, diclofenac, mefenamic acid, ketoprofen, meclofenamate, indomethacin, meloxicam); acetaminophen remains If every option is hidden → Reject (no safe option) |  | Modification (NSAID contraindication) |  |
| Are you currently taking any of the following? (Select all that apply) |  | a. Blood thinners b. Aspirin c. Other medications that may increase bleeding risk d. None of the above | Multi select | If any of a–c → Yellow Flag (all NSAIDs hidden; acetaminophen remains) | If a -c → hide all NSAIDs (ibuprofen, naproxen, diclofenac, mefenamic acid, ketoprofen, meclofenamate, indomethacin, meloxicam); acetaminophen remains If every option is hidden → Reject (no safe option) |  | Modification (NSAID contraindication) |  |
| Do you have any of the following? Select all that apply |  | a. Liver disease b. Drink 3 or more alcoholic drinks most days c. Asthma or wheezing triggered by aspirin, ibuprofen, or naproxen d. Heart attack, stroke, or heart failure e. None of the above | Multi select | If a or b → Yellow Flag If c or d → Yellow Flag | If a or b → hide acetaminophen If c or d → hide all NSAIDs (ibuprofen, naproxen, diclofenac, mefenamic acid, ketoprofen, meclofenamate, indomethacin, meloxicam) Age 65 or older → hide indomethacin If every option is hidden → Reject (no safe option) |  | Modification (acetaminophen: liver disease/heavy alcohol; NSAIDs: NSAID-exacerbated respiratory disease, cardiovascular disease) | No safe option remaining: PCP |
| Have you tried any treatments in the past? | (Replaced by the structured follow-up below) | a. Yes b. No | Single select | If a → follow-up questions (which treatment; how did it work) |  |  |  |  |
|  | Which treatment did you use? | a. Ibuprofen (Advil, Motrin) b. Naproxen (Aleve) c. Acetaminophen (Tylenol) d. A prescription pain medication e. Birth control f. Heat therapy g. Exercise h. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” to past treatments |  |
| System — prior Ecura cramp visits (cross-visit) |  | Automatic from the record | System check | If this is the 3rd visit in 6 months → Yellow Flag | End of Visit Summary adds gynecology evaluation recommendation |  | NEW — needs physician approval Shown: Runs at submission |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Autogenerate selection | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Autogenerate selection |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a. Ibuprofen 600mg tablet.. Take 1 tablet by mouth every 8 hours as needed for pain for five days. Dispense 30 tablets (Enough for 2 episodes). 0 refills.   b. Naproxen 500mg tablet. Take 1 tablet by mouth every 12 hours as needed for pain for five days. Dispense 20 tablets (Enough for 2 episodes). 0 refills.  c. Diclofenac potassium 50 mg tablet. Take 1 tablet by mouth every 8 hours as needed for pain for up to 5 days. Dispense 30 tablets (enough for 2 episodes). 0 refills. d. Mefenamic acid 250 mg capsule. Take 2 capsules (500 mg) by mouth at the start of pain, then 1 capsule every 6 hours as needed for up to 3 days. Dispense 30 capsules (enough for 2 episodes). 0 refills. e. Ketoprofen 50 mg capsule. Take 1 capsule by mouth every 6 to 8 hours as needed for pain for up to 5 days. Do not take more than 4 capsules in 24 hours. Dispense 30 capsules (enough for 2 episodes). 0 refills. f. Meclofenamate 100 mg capsule. Take 1 capsule by mouth 3 times daily as needed for pain for up to 5 days. Dispense 30 capsules (enough for 2 episodes). 0 refills. g. Indomethacin 25 mg capsule. Take 1 capsule by mouth 3 times daily with food as needed for pain for up to 5 days. Dispense 30 capsules (enough for 2 episodes). 0 refills. h. Meloxicam 15 mg tablet. Take 1 tablet by mouth once daily with food as needed for pain for up to 5 days. Dispense 10 tablets (enough for 2 episodes). 0 refills. i. Acetaminophen 500 mg tablet. Take 2 tablets (1,000 mg) by mouth every 6 hours as needed for pain. Do not take more than 6 tablets (3,000 mg) in 24 hours. Dispense 60 tablets (enough for 2 episodes). 0 refills.  j) I prefer my clinician to choose | Single select |  |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate  b) I understand this is not for emergency care  c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older.  d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings.  d)I understand my clinician may adjust my treatment | Multi select | Required to select all to move further |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |


Medications — Menstrual Cramps (Dysmenorrhea)
| Medication | Medication Information |
| Ibuprofen 600 mg / Naproxen 500 mg / Diclofenac potassium 50 mg / Ketoprofen 50 mg / Indomethacin 25 mg / Meloxicam 15 mg | What it is: An anti-inflammatory pain reliever (NSAID) for menstrual cramps. How it works: Lowers prostaglandins, the chemicals that make the uterus cramp; works best started at the first sign of cramps. Common side effects: Stomach upset, heartburn, nausea, headache. Take with food. When to seek care: Black or bloody stools, vomiting blood, severe stomach pain, much less urine, or chest pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Mefenamic acid 250 mg | What it is: An NSAID labeled specifically for menstrual cramps. How it works: Lowers prostaglandins, the chemicals that make the uterus cramp; works best started at the first sign of cramps. Common side effects: Stomach upset, diarrhea, dizziness. When to seek care: Severe diarrhea, rash, black stools, or severe stomach pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Meclofenamate 100 mg | What it is: An NSAID for menstrual cramps that can also lighten heavy periods. How it works: Blocks prostaglandins, which reduces both cramping and menstrual flow. Common side effects: Diarrhea, stomach upset, nausea. When to seek care: Black or bloody stools, vomiting blood, severe stomach pain, much less urine, or chest pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Acetaminophen 500 mg | What it is: A pain reliever that is not an NSAID. How it works: Reduces pain signals in the brain; doesn’t affect the stomach lining or bleeding. Common side effects: Usually well tolerated at recommended doses. When to seek care: Yellowing of the skin or eyes, dark urine, or upper-right belly pain; never take more than 3,000 mg in 24 hours and check other medicines for hidden acetaminophen; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Menstrual Cramps (Dysmenorrhea)
Thank you for taking a moment to share your health information.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• Because your cramps have changed, are getting worse, or keep coming back, please see a gynecologist. Conditions such as endometriosis or fibroids can cause cramps like these and have other treatment options.
[Developer: Shown only when cramps are different from usual or worsening, or for the 3rd Ecura cramp visit in 6 months]
What to Expect
• Your case will be reviewed within 2 hours• If appropriate, treatment will be prescribed• Symptoms should improve with medication
General Education and Prevention Tips
• Start medication at the onset of symptoms• Use heat therapy such as heating pads• Regular exercise may help reduce symptoms• Maintain hydration
When to Seek Care
• Severe or worsening pain• Heavy bleeding or passing large clots• Symptoms outside of menstrual cycle• Signs of medication reaction such as rash, swelling, or difficulty breathing
Medication Information
INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.



# Motion Sickness
Introduction – Motion Sickness
Motion sickness occurs when there is a mismatch between what your eyes see and what your body senses during travel. It can cause symptoms such as nausea, dizziness, and vomiting, especially during car, boat, or air travel.
Treatment includes medications such as scopolamine patches and meclizine tablets, which help prevent and reduce symptoms during travel. These medications are typically taken before travel begins.
If your symptoms sound consistent with motion sickness and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Motion Sickness
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject |  | Pregnancy | b or c: PCP (OB/midwife) |
| System — prior Ecura motion-sickness prescription (cross-visit) |  | Shows: “How did [medication] work on your last trip?” a. It worked well b. It didn’t help c. It caused side effects | Single select | If b → that option shown last If c → that option greyed out (the other option shown first) | Shown to physician |  | NEW — needs physician approval Shown: Start of the CIF for returning patients |  |
| What symptoms do you experience during travel? Select all that apply |  | a. Nausea  b. Vomiting  c. Dizziness  d. Sweating  e. None of the above | Multi select | If e → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| What type of travel causes your symptoms? |  | a. Car  b. Boat  c. Plane | Multi select |  |  |  |  |  |
| How often do you experience motion sickness? |  | a. Occasionally  b. Frequently  c. Almost every time I travel | Single select |  |  |  |  |  |
| When do symptoms usually start? |  | a. Before travel  b. During travel  c. After travel | Single select | If a → Yellow Flag (possible anticipatory nausea or anxiety) | Physician review; End of Visit Summary mentions anxiety-related nausea |  | Inconsistent symptoms |  |
| Have you used any treatments before? |  | a. Yes  b. No | Single select | If a → Go to follow up question |  |  |  |  |
|  | What treatments have you used? | Patient provide information | Replaced by the structured list below | Follow up only |  |  |  |  |
|  | Which treatment did you use? | a. Dimenhydrinate (Dramamine) b. Meclizine (Bonine, Dramamine Less Drowsy) c. A scopolamine patch d. Ginger e. Acupressure wristbands f. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Replaces the free-text “What treatments have you used?” follow-up |  |
| Are you currently taking medications that cause drowsiness? |  | a. Yes  b. No | Single select | If a →Flag for provider review |  |  |  |  |
| Do you have any of the following? Select all that apply |  | a. Glaucoma  b. Urinary retention or prostate issues  c. Gastrointestinal obstruction d.none | Multi select | If a, b , c→ Red Flag | Red Flags→ Reject |  | Severe condition |  |
| Do you need to remain alert during travel (for example driving)? |  | a. Yes  b. No | Single select | If a →yellow flag | If a → hide meclizine; scopolamine stays available with a Yellow Flag End of Visit Summary adds a driving caution for scopolamine (drowsiness, blurred vision) |  | Modification Sedating medications may not be appropriate |  |
| System — age 65 or older |  | Automatic from date of birth | System check | Yellow Flag | Physician review: scopolamine can cause confusion in older adults |  | NEW — needs physician approval Shown: Runs at submission |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
| Select your preferred treatment |  | a. Scopolamine transdermal patch 1 mg/3 days. Apply 1 patch to a hairless area behind one ear at least 4 hours before travel (ideally the evening before) Replace every 72 hours if needed.  4 patches (12 day supply). 0 refills  8 patches (24 day supply).  0 refills. b. Meclizine 25mg tablet. Take 1-2 tablets by mouth 1 hour before travel. May repeat once daily as needed for motion sickness. 30 tablets (15-30 day supply). 0 refills.  c.  I prefer my clinician to choose | Single select | Follow up only | Scopolamine quantity chosen on the option: 4 patches (12-day supply) or 8 patches (24-day supply) |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Motion Sickness
| Medication | Medication Information |
| Scopolamine 1 mg/3 days patch | What it is: A skin patch that prevents motion sickness for up to 3 days. How it works: Blocks acetylcholine signals between the inner ear and the brain’s vomiting center. Common side effects: Dry mouth, drowsiness, blurred vision, dilated pupils (wash hands after touching the patch and keep it away from your eyes). When to seek care: Confusion, hallucinations, eye pain, trouble urinating, or a fast heartbeat — remove the patch; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Meclizine 25 mg tablet | What it is: An antihistamine tablet that prevents and relieves motion sickness. How it works: Calms the inner-ear balance signals that trigger nausea and dizziness. Common side effects: Drowsiness, dry mouth, mild headache. When to seek care: Extreme drowsiness, confusion, or trouble urinating; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Avoid alcohol and driving if drowsy. |


End of Visit Summary – Motion Sickness
Thank you for taking a moment to share your health information.
Based on your responses, your symptoms may be consistent with motion sickness, a common condition that can be effectively prevented and treated with medication.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• Scopolamine can cause drowsiness and blurred vision. Try the patch before a trip where you need to drive, and don’t drive or operate machinery if you feel drowsy or your vision is blurry.
[Developer: Shown only when the patient needs to stay alert during travel]
• Nausea that starts before a trip is sometimes caused by worry about the trip. If that sounds familiar, a Flight Anxiety visit or relaxation techniques may also help.
[Developer: Shown only when symptoms start before travel]
What to Expect
• Medication works best when taken before travel• Symptoms should improve during travel• Some drowsiness may occur with treatment
When to Seek Care
• Persistent vomiting or dehydration• Severe dizziness or confusion• Signs of medication reaction such as rash, swelling, blistering, skin irritation, shortness of breath. • Symptoms not improving with treatment
General Education and Prevention Tips
• Sit in areas with less motion (front seat or center of plane)• Look at a fixed point on the horizon• Avoid heavy meals before travel• Stay hydrated• Get fresh air when possible
Medication Information
INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE

Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.

# Nail Fungus (Onychomycosis)
Introduction — Nail Fungus
Nail fungus (onychomycosis) is a common infection that causes the nails to become discolored, thickened, and brittle. It most commonly affects the toenails but can affect fingernails as well. Nail fungus is caused by dermatophytes, the same fungi that cause athlete's foot, and spreads in warm, moist environments.
Treatment includes topical antifungal nail treatments such as ciclopirox 8% nail lacquer or efinaconazole 10% solution. These treatments require months of consistent use and are most effective for mild to moderate cases without nail matrix involvement.
If your symptoms sound consistent with nail fungus and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Nail Fungus
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: efinaconazole 10% (Jublia) If every treatment option is hidden → Reject (no safe option) |  | Modification | No safe option remaining: PCP (OB/midwife) |
| Which nails are affected? |  | a) Toenails only b) Fingernails only c) Both toenails and fingernails | Single-select | None |  |  |  |  |
| Which of these do you have in the affected nails? (Select all that apply) |  | a) Yellow, white, or brown discoloration b) Thickened nails c) Brittle or crumbling nails d) Nail separating from the nail bed e) Debris under the nail f) Mild odor g) None of the above | Multi-select | If g → Red Flag (replaces the separate yes/no question) | Red Flags → Reject |  |  |  |
|  | Is there a dark brown or black streak running the length of the nail? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Yellow, white, or brown discoloration” is selected and 1–2 nails are affected | Dermatology |
| How many nails are affected? |  | a) 1-2 nails b) 3-5 nails c) More than 5 nails | Single-select |  |  |  |  |  |
| How long have you had these symptoms? |  | a) Less than 3 months b) 3-12 months c) More than 1 year | Single-select | None |  |  |  |  |
| Is more than half of the nail affected? |  | a) Yes b) No | Single-select |  |  |  |  |  |
| Do you have any of the following? (Select all that apply) |  | a) Pain in the nail b) Pus or drainage c) Rapidly worsening symptoms d) None of the above | Multi-select | If c → Red Flag If a → pain rating (0–10) If b → infection follow-up questions (reject only if concerning; otherwise Yellow Flag) | Red Flags→ Reject |  | Severe symptoms |  |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Pus or drainage” is selected | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or watery c. Yellow, green, cloudy, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) |  | NEW — needs physician approval Shown: Follow-up when “Pus or drainage” is selected | Urgent Care |
|  | Is there redness spreading beyond the area, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Pus or drainage” is selected | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring → Yellow Flag (review photos) | Red Flags → Reject; otherwise continue |  | NEW — needs physician approval Shown: Follow-up when “Pus or drainage” is selected | Urgent Care |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue |  | NEW — needs physician approval Shown: Follow-up when “Pain in the nail” is selected | Urgent Care |
| Do you have diabetes or poor circulation? |  | a) Yesb) No | Single-select |  |  |  |  |  |
|  | Do you have any of the following on your feet? | a. Sores b. Ulcers c. Cracks that bleed d. None of the above | Multi select | If any of a–c → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Diabetes or poor circulation” = Yes | PCP / Podiatry |
| Have you tried any treatments before? |  | a) Yesb) No | Single-select | If a → follow-up questions (which treatment; how did it work) |  |  |  |  |
|  | Which treatment did you use? | a. An over-the-counter nail treatment (such as Kerasal) b. Tea tree oil c. Ciclopirox nail lacquer (Penlac) d. Efinaconazole (Jublia) e. Oral terbinafine (Lamisil tablets) f. Laser treatment g. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” to past treatments |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Ciclopirox 8% nail lacquer — apply to the affected nail(s) and surrounding skin once daily at bedtime. Remove weekly with alcohol. Treatment lasts 48 weeks. 6.6 ml. 3 refills.b) Efinaconazole 10% solution — apply to the entire nail surface once daily for 48 weeks. 4 ml. 3 refills.c) I prefer my clinician to choose | Single-select | Follow-up only |  | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| photo |  |  |  |  |  |  |  |  |


Medications — Nail Fungus
| Medication | Medication Information |
| Ciclopirox 8% nail lacquer | What it is: An antifungal nail lacquer you paint on like nail polish. How it works: Soaks through the nail to kill the fungus underneath; healthy nail grows out over months. Common side effects: Mild redness, itching, or irritation of the skin around the nail. When to seek care: Significant pain, pus, or spreading redness around the nail, or a severe rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Efinaconazole 10% solution (Jublia) | What it is: A prescription antifungal solution for nail fungus. How it works: Passes through the nail plate to stop the fungus from building its cell membrane. Common side effects: Mild irritation, redness, or an ingrown toenail. When to seek care: Significant pain, pus, or spreading redness around the nail, or a severe rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Nail Fungus
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with nail fungus (onychomycosis), a common and treatable fungal infection.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- Because you have diabetes or poor circulation, check your feet daily for cuts, sores, or color changes, and see your doctor promptly if you find any.
- [Developer: Shown only when the patient has diabetes or poor circulation]
What to Expect
- Topical nail treatments require 48 weeks (approximately 12 months) of consistent use
- Improvement is gradual — new healthy nail must grow out to replace the infected nail
- Do not expect visible improvement for several months — this is normal
- Keep nails trimmed short and clean throughout treatment
When to Seek Care
- Significant pain, pus, or drainage from the nail — may indicate bacterial infection
- No improvement after several months of consistent treatment — oral antifungal may be needed
- Signs of medication reaction such as severe irritation or rash
General Education and Prevention Tips
- Keep feet clean and dry
- Change socks daily and use moisture-wicking materials
- Wear shower shoes in public showers and around pools
- Do not share nail clippers or files
- Keep nails trimmed short and filed smooth
- Treat athlete's foot promptly to prevent spread to nails
- Use antifungal powder in shoes if prone to sweaty feet
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Performance Anxiety
Introduction – Performance Anxiety
Performance anxiety is a common type of situational anxiety that happens before or during events such as public speaking, presentations, job interviews, or musical performances. Symptoms may include a racing heart, shaky hands or voice, sweating, and nervousness.
At Ecura, we treat situational performance anxiety with propranolol, a non-controlled medication that blocks the physical effects of adrenaline — like a racing heart and trembling — without causing drowsiness.
If your symptoms sound consistent with performance anxiety and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Performance Anxiety
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject |  | Pregnancy | b or c: PCP (OB/midwife) |
| What situations cause your anxiety? Select all that apply |  | a. Public speaking or presentationsa. Public speaking or presentations b. Job interviews c. Musical or theatrical performances d. Sports competitions e. Tests or exams f. Sexual activity g. Other specific event b. Job interviews c. Musical or theatrical performances d. Sports competitions e. Tests or exams f. Other specific event | Multi select | If d → Yellow FlagIf d → Yellow Flag (anti-doping warning) If f is the only answer → Red Flag (sexual performance anxiety is not covered by this visit) If f with any other answer → Yellow Flag (End of Visit Summary: propranolol is for the listed events) | If d → show warning |  | Sports: beta blockers prohibited in-competition in certain sports (WADA) |  |
| How often do these events happen? |  | a. Occasionally (a few times a month or less) b. Several times a week c. Daily | Single select | If c → Red Flag | Red Flags→ Reject |  | OOS (not situational) | PCP |
| What symptoms do you experience? Select all that apply |  | a. Racing or pounding hearta. Racing or pounding heart b. Shaking hands or voice c. Sweating d. Nervousness or racing thoughts e. Shortness of breath f. Chest pain g. Panic attacks h. Fainting b. Shaking hands or voice c. Sweating d. Nervousness or racing thoughts e. Shortness of breath or chest pain f. Panic attacks or fainting | Multi select | If e or f → Red FlagIf e, f, g, or h → Red Flag (options split from two combined choices) | Red Flags→ Reject |  | Severe symptoms | PCP |
| Do you have any history of anxiety, panic disorder, or depression?Do you have a history of any of the following? (Select all that apply) |  | a. Yesa. Anxiety b. Panic disorder c. Depression d. None of the above b. No | Single selectMulti select | If a → follow-up questionIf a, b, or c → follow-up question (well controlled?) If a or b → GAD-2 anxiety screen (3 or more → Red Flag) If c → PHQ-2 depression screen (3 or more → Red Flag) |  |  |  |  |
|  | Over the last 2 weeks, how often have you been bothered by feeling nervous, anxious, or on edge? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | Scored 0–3; added to the next question |  |  | NEW — needs physician approval Shown: Follow-up when “Anxiety” or “Panic disorder” is selected in mental health history |  |
|  | Over the last 2 weeks, how often have you been bothered by not being able to stop or control worrying? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | If the two GAD-2 scores add up to 3 or more → Red Flag | Red Flags → Reject System totals the two answers (0–6) and shows the score in the physician dashboard: tool, total, positive/negative, and each answer with its points; the score is also saved in the visit record and interview path |  | NEW — needs physician approval Shown: Follow-up when “Anxiety” or “Panic disorder” is selected in mental health history | PCP (988 if thoughts of self-harm) |
|  | Over the last 2 weeks, how often have you been bothered by having little interest or pleasure in doing things? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | Scored 0–3; added to the next question |  |  | NEW — needs physician approval Shown: Follow-up directly under the history question when “Depression” is selected; if depression is not selected but “Medications for anxiety or depression” is, the PHQ-2 is asked on the medication question instead |  |
|  | Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | If the two PHQ-2 scores add up to 3 or more → Red Flag | Red Flags → Reject System totals the two answers (0–6) and shows the score in the physician dashboard: tool, total, positive/negative, and each answer with its points; the score is also saved in the visit record and interview path |  | NEW — needs physician approval Shown: Follow-up directly under the history question when “Depression” is selected; if depression is not selected but “Medications for anxiety or depression” is, the PHQ-2 is asked on the medication question instead | PCP (988 if thoughts of self-harm) |
|  | Are your symptoms well controlled and mainly limited to specific events? | a) Yes, they are well controlled and mostly occur with specific events b) No, I have frequent or ongoing symptoms | Single select | If b → Red Flag | Red Flags→ Reject |  | Severe symptoms | PCP |
| In the past 2 weeks, have you had thoughts that you would be better off dead or of hurting yourself? |  | a. Yes b. No | Single select | If a → Red Flag | Red Flags→ Reject |  | Severe symptoms (suicidal ideation) | ER |
| Do you have any of the following medical conditions? Select all that apply |  | a. Asthma or COPD b. Heart conditions (slow heart rate, heart block, heart failure) c. Low blood pressure d. Diabetes treated with insulin or sulfonylureas e. Raynaud’s (fingers turning white or blue in the cold) f. Overactive thyroid (hyperthyroidism) that is not currently treated g. None of the above | Multi select | If a, b, c, d or f → Red Flag If e → Yellow Flag | If a, b, c, d or f → Reject If e → Review Rx |  | Medication contraindication (beta blocker) f: Severe condition (untreated hyperthyroidism mimics anxiety; beta blocker would mask it) e: Review — beta blockers may worsen Raynaud’s | a–d or f: PCP |
|  | You listed [inhaler]. Do you have asthma or COPD? | a. Yes b. No | Single select (consistency check) | If a → Red Flag | Red Flags → Reject (existing asthma/COPD stop) |  | NEW — needs physician approval Shown: Shown when an inhaler (albuterol, fluticasone-salmeterol, tiotropium, etc.) is on the medication list but asthma or COPD was not selected | PCP |
| Are you currently taking a beta blocker medication (such as propranolol, metoprolol, or atenolol)? |  | a. Yes b. No c. Not sure | Single select | If a or c → Red Flag | Red Flags→ Reject |  | Review Rx (duplicate beta blocker) | PCP |
| Are you taking any of the following? Select all that apply |  | a. Verapamil or diltiazem b. Clonidine c. Amiodarone, digoxin, or other heart rhythm medications d. Medications for anxiety or depression (such as an SSRI) e. None of the above | Multi select | If a, b or c → Red Flag If d → Yellow Flag If d → PHQ-2 depression screen (3 or more → Red Flag) | If a, b or c → Reject |  | Medication contraindication (a, c: bradycardia/heart block; b: rebound hypertension if clonidine is stopped while on a beta blocker) d: Review Rx (fluoxetine/paroxetine raise propranolol levels) | a–c: PCP |
| Have you ever had a severe allergic reaction that needed epinephrine, or do you carry an epinephrine auto-injector (such as an EpiPen)? |  | a. Yes b. No | Single select | If a → Red Flag | Red Flags→ Reject |  | Medication contraindication (beta blockade — more severe anaphylaxis, epinephrine resistance) | PCP |
| What was your most recent blood pressure reading? |  | a) Less than 90/60 b) 90/60 to 119/79 c) 120/80 to 139/89 d) 140/90 or higher e) Not sure | Single select | If a or e → Red Flag | Red Flags→ Reject |  | Low or unknown blood pressure — hypotension risk with beta blocker | PCP |
| What is your usual resting heart rate? |  | a) Less than 60 beats per minute b) 60 to 100 beats per minute c) Greater than 100 beats per minute d) Not sure | Single select | If a or d → Red Flag If c → Yellow Flag | If a or d → Reject |  | Low or unknown heart rate — bradycardia risk c: Review — resting tachycardia; consider PCP evaluation | a or d: PCP |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| System — prior Ecura propranolol prescription (cross-visit) |  | Shows: “How did your test dose and event go?” a. Worked well b. Dizzy or tired c. Didn’t help enough | Single select | If b → 10 mg shown first If c → Yellow Flag If c and the last prescription was 10 mg → 20 mg shown first (“Higher dose suggested”) | Shown to physician |  | NEW — needs physician approval Shown: Start of the treatment step for returning patients |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Propranolol 10 mg tablet. Take 1 to 2 tablets (10 to 20 mg) by mouth 30 to 60 minutes before the event. Do not take more than 2 doses in 24 hours. Dispense 10 tablets. 2 refills. b) Propranolol 20 mg tablet. Take 1 tablet by mouth 30 to 60 minutes before the event. Do not take more than 2 doses in 24 hours. Dispense 10 tablets. 2 refills. c) I prefer my clinician to choose | Single select | Patient-facing reasons on each option: 10 mg — first time taking propranolol, sensitive to medications, or a previous dose caused dizziness or tiredness; start with 1 tablet and take 2 only if needed 20 mg — took propranolol before without side effects and a lower dose did not help enough; one tablet, no adjusting | Physician selection guidance (NEW — needs physician approval): Choose 10 mg by default for new patients, and when resting heart rate is 60–70, blood pressure is at the low end of normal (90/60–100/70), or there was prior dizziness or fatigue Choose 20 mg when prior propranolol was tolerated but not effective enough, with resting heart rate over 70 and normal blood pressure |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required to select all to move further |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Performance Anxiety
| Medication | Medication Information |
| Propranolol 10 mg | What it is: A beta blocker that calms the physical symptoms of performance anxiety (lower, adjustable dose). How it works: Blocks adrenaline’s effect on the heart and body, slowing a racing heart and reducing trembling, a shaky voice, and sweating — without causing drowsiness or affecting thinking. Common side effects: Tiredness, lightheadedness, cold hands, vivid dreams. When to seek care: Fainting, a very slow heartbeat, wheezing or trouble breathing, or swelling of the face or throat; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Propranolol 20 mg | What it is: A beta blocker that calms the physical symptoms of performance anxiety (standard single-tablet dose). How it works: Blocks adrenaline’s effect on the heart and body, slowing a racing heart and reducing trembling, a shaky voice, and sweating — without causing drowsiness or affecting thinking. Common side effects: Tiredness, lightheadedness, cold hands, vivid dreams. When to seek care: Fainting, a very slow heartbeat, wheezing or trouble breathing, or swelling of the face or throat; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |



End of Visit Summary – Performance Anxiety
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with situational performance anxiety. Treatment focuses on calming the physical symptoms of anxiety so you can perform with confidence.
Your clinician will review your responses and determine whether this can be treated through this platform or if in-person evaluation is recommended. If appropriate, a medication will be selected based on your symptoms and medical history.
Personalized Notes (shown only when they apply)
• This medication is prescribed for the events you listed, such as presentations or performances. For anxiety about sexual performance, please talk with your primary care provider, or start an Erectile Dysfunction or Premature Ejaculation visit if those apply.
[Developer: Shown only when sexual activity is selected along with another event]
What to Expect
• Take your dose 30 to 60 minutes before the event
• Try a test dose at home on a day without an event to see how you feel
• You may notice a calmer heart rate and steadier hands; your thinking stays clear
• Effects last about 4 to 6 hours
When to Seek Care
• Fainting, dizziness, or a very slow heartbeat
• Wheezing or trouble breathing
• Chest pain — call 911
• Anxiety that is getting worse or happening most days
General Education and Prevention Tips
• Prepare and rehearse ahead of time
• Practice slow breathing: in for 4 seconds, out for 6 seconds
• Limit caffeine on event days
• Do not stop a daily beta blocker suddenly (this medication is for as-needed use only)
• If you compete in sports, check anti-doping rules — beta blockers are banned in some sports
• Limit alcohol on the day you take propranolol — together they can lower your blood pressure
• Stand up slowly if you feel lightheaded

Medication Information INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Period Delay
Introduction – Period Delay
Period delay medication lets you postpone your period for a vacation, wedding, athletic event, or other special occasion. Norethindrone acetate is a progestin taken three times a day, starting three days before your period is due, for as long as you want to delay it (up to 7 days through Ecura). Your period usually starts 2–3 days after you stop.
Using norethindrone acetate to delay a period is an off-label use in the United States, meaning it is not listed on the FDA label for this purpose, though it is a common and established practice. It does not prevent pregnancy. If you already use a combined birth control pill, patch, or ring, you may be able to delay your period without a new medication.
If you would like to delay your period, answer a few questions to see if treatment is right for you.

Questionnaire – Period Delay
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Note | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If a (male) → HARD STOP | Terminate questionnaire. No payment processed. | Service not applicable This visit is intended for patients assigned female at birth. Please seek in-person evaluation for appropriate care. | Wrong sex |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Red Flag If e → Red Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b, c, d or e) → Reject |  | Pregnancy Pregnancy (trying to conceive) Medication contraindication (BF) | b–e: PCP (OB/midwife) |
| Are you currently using any of these birth control methods? |  | a. Combined birth control pill (with estrogen) b. Birth control patch or vaginal ring c. Progestin-only pill (“mini pill”) d. IUD, implant, or birth control shot e. None | Single select | If a or b → Red Flag If d → Yellow Flag | If a or b → Reject (no new medication needed) If d → Review Rx |  | OOS — redirect: continuous use of current combined method avoids adding a second hormone d: Review — irregular bleeding pattern on LARC/injection; delay may be less predictable | a or b: Redirect (instructions; no visit needed) |
|  | Because you use a combined pill, patch, or ring, you can delay your period by skipping the hormone-free week. Would you like instructions? | a. Yes, send me the skip-the-placebo instructions b. No, I’d still like a prescription | Single select | If a → visit ends with instructions (no prescription, no charge) If b → Red Flag (existing v5 stop for combined methods) | Combined-method users do not need period-delay tablets |  | NEW — needs physician approval Shown: Follow-up when “Combined pill” or “Patch or ring” is selected Ends the visit with free instructions instead of a rejection |  |
| Are your periods regular (coming every 21 to 35 days)? |  | a. Yes b. No c. Not sure | Single select | If b or c → Yellow Flag | If b or c → add to End of Visit Summary: “Because your cycle varies, start the tablets 3 days before the EARLIEST day your period could start.” |  | Review: timing less reliable with irregular cycles; persistent irregular cycles warrant PCP evaluation |  |
| When do you expect your next period to start? |  | Date entry | Date | If fewer than 3 days from today, or period has already started → Red Flag | System calculates start date = 3 days before expected period If fewer than 3 days away or already started → Reject |  | OOS (timing) |  |
| Have you had sex without a condom or other birth control since your last period? |  | a. Yes b. No | Single select | If a → Red Flag | Red Flags→ Reject |  | Pregnancy (possible) | PCP (OB/midwife) |
| How many days do you want to delay your period? |  | a. 1 to 3 days b. 4 to 7 days c. More than 7 days | Single select | If c → Red Flag | a → dispense 18 tablets (up to a 3-day delay) b → dispense 30 tablets (up to a 7-day delay) If c → Reject |  | Quantity matched to requested delay OOS (>7 days) | c: PCP |
| System — prior Ecura period-delay prescription (cross-visit) |  | Automatic from the record | System check | If within the past 4 months → answers the v5 question “Have you used period delay tablets in the past 4 months?” as Yes → Red Flag | Red Flags → Reject |  | Automates an existing v5 rule Shown: Pre-fills the v5 prior-use question | PCP |
| Have you used period delay tablets in the past 4 months? |  | a. Yes b. No | Single select | If a → Red Flag | Red Flags→ Reject |  | OOS (frequency limit) | PCP |
| What is your height and weight? |  | Height (feet and inches) Weight (pounds) | Numeric entry | System calculates BMI If BMI ≥35 → Red Flag If BMI 30–34.9 → Yellow Flag | If BMI ≥35 → Reject If BMI 30–34.9 → Review Rx |  | Severe condition (VTE risk factor) BMI 30–34.9: Review — added VTE risk; weigh with other risk factors | BMI ≥35: PCP |
| Do you smoke cigarettes or use nicotine (including vaping)? |  | a. Yes b. No | Single select | If a AND age ≥35 → Red Flag If a AND age <35 → Yellow Flag | If a AND age ≥35 → Reject If a AND age <35 → Review Rx |  | Severe condition (VTE/arterial risk) | If rejected: PCP |
| Have you ever had any of the following? Select all that apply |  | a. A blood clot in the leg or lung (DVT or PE), or a known clotting disorder b. Stroke, heart attack, or heart disease c. Migraine headaches with aura (flashing lights, zigzag lines, or blind spots before the headache) d. Breast cancer e. Liver disease or a liver tumor f. Lupus g. Surgery in the past 4 weeks, or a leg cast or being bedbound now h. Vaginal bleeding between periods or after sex that has not been checked i. None of the above | Multi select | If a–h → Red Flag | Red Flags→ Reject |  | Severe conditions (VTE/arterial risk, hormone-sensitive cancer, unevaluated bleeding) | PCP (OB/midwife) |
| Are you taking any of the following medications? Select all that apply |  | a. Seizure medications: carbamazepine, oxcarbazepine, phenytoin, phenobarbital, primidone, or topiramate b. Rifampin or rifabutin c. HIV medications d. St. John’s Wort e. None of the above | Multi select | If a, b, c or d → Yellow Flag | Review Rx |  | Review Rx (enzyme inducers may reduce effect) |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Norethindrone acetate 5 mg. Take 1 tablet by mouth three times daily, starting 3 days before your period is due. Continue until you want your period to start (maximum 7 days of delay). Your period should start 2–3 days after stopping. Dispense 18 tablets (up to a 3-day delay) or 30 tablets (up to a 7-day delay), based on the requested delay. 0 refills. b) I prefer my clinician to choose | Single select |  | Age 50 or older (from date of birth) → Reject (PCP) Dispense quantity set by the delay-length question |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required to select all to move further |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Period Delay
| Medication | Medication Information |
| Norethindrone acetate 5 mg — up to a 3-day delay / Norethindrone acetate 5 mg — up to a 7-day delay | What it is: A progestin (a form of the hormone progesterone) used short term to postpone a period. How it works: Keeps the lining of the uterus stable so it doesn’t shed while you take it; your period starts 2–3 days after you stop. Common side effects: Bloating, breast tenderness, nausea, headache, mood changes, light spotting. When to seek care: Pain, swelling, or warmth in one leg, chest pain, or sudden shortness of breath — go to the ER; sudden severe headache, vision changes, or weakness on one side — call 911. It does not prevent pregnancy. |



End of Visit Summary – Period Delay
Thank you for taking a moment to share your health information with us.
Based on your responses, period delay medication may be appropriate for you. Start the tablets 3 days before your period is due and take them three times a day.
Your clinician will review your responses and determine whether this can be treated through this platform or if in-person evaluation is recommended. If appropriate, a medication will be selected based on your symptoms and medical history.
Personalized Notes (shown only when they apply)
• Because your cycle varies, start the tablets 3 days before the EARLIEST day your period could start.
[Developer: Shown only when cycles are irregular or the patient is not sure]
What to Expect
• Your period should stay away while you take the tablets
• Your period usually starts 2–3 days after your last tablet
• Some people have light spotting, bloating, or breast tenderness
• Do not take for more than 7 days of delay
When to Seek Care
• Pain, swelling, or warmth in one leg; chest pain; or sudden shortness of breath — go to the ER
• Sudden severe headache, vision changes, or weakness on one side — call 911
• Your period has not started within 7 days after stopping — take a pregnancy test and contact your primary care provider
General Education and Prevention Tips
• This medication does not prevent pregnancy — use condoms
• On flights longer than 4 hours, walk around, stretch your legs, stay hydrated, and consider compression stockings
• Take tablets at evenly spaced times (for example, with meals)
• Period delay is for occasional use — no more than once every 4 months

Medication Information INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Nausea/Vomiting
Introduction – Nausea and Vomiting
Nausea and vomiting are common symptoms that can be caused by viral illness, food related issues, or other temporary conditions. Most cases are mild and improve with supportive care and medication.
Treatment includes medications such as ondansetron ODT or tablets, which help reduce nausea and prevent vomiting. These are typically used short term.
If your symptoms sound consistent with nausea and vomiting and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire – Nausea and Vomiting
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject |  | Pregnancy | b or c: PCP (OB/midwife) |
| What symptoms are you experiencing? (Select all that apply) |  | a. Nausea b. Vomiting c. None of the above | Multi select | If c → Red Flag If b → vomiting questions (frequency, keeping sips down, last urination) | Red Flags→ Reject |  | Severe symptoms |  |
| How long have you had symptoms? |  | a. Less than 24 hours  b. 1 to 3 days  c. More than 3 days | Single select | If c → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| How often are you vomiting? |  | a. 1 to 3 times per day b. More than 3 times per day | Single select | If b → Red Flag (Shown only when Vomiting is selected; “Not vomiting” removed) | Red Flags→ Reject |  | Severe symptoms |  |
|  | Can you keep small sips of water down? | a. Yes b. No | Single select | If b → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when vomiting 1 to 3 times per day or more | Urgent Care |
|  | When did you last urinate? | a. Within the past 8 hours b. More than 8 hours ago | Single select | If b → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when vomiting is selected | Urgent Care |
| What do you think is causing your nausea/vomiting? (Select all that apply) |  | a. Stomach bug / food poisoning b. Motion sickness / travel c. Migraine headache d. Medication side effect e. None of the above | Multiselect | If  e→ Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| Do you have any of the following symptoms? Select all that apply |  | a. Severe abdominal pain b. Blood in vomit or stool c. Fever (temperature of 100.4°F or greater) d. Severe headache or stiff neck e. Signs of dehydration (dizziness, dark urine, no urination for 8+ hours) f. Confusion or altered mental status g. Recent abdominal surgery h. Recent head injury i. None  c. Fever (temperature of 100.4°F or greater) | Multi select | If any of a–h → Red Flag (options re-lettered; severe abdominal pain rejects without a pain rating) | Red Flags→ Reject |  | Severe symptom |  |
| Do you have any of the following? Select all that apply |  | a. Liver disease  b. Irregular heartbeat (arrhythmia) c. History of prolonged QT interval  d. Family history of sudden cardiac death or Long QT syndrome E. None | Multi select | If b, c , d→ Red Flag | Red Flags→ Reject |  | Severe conditions |  |
| Are you currently taking any of the following medications? (Select all that apply) |  | a. Antidepressants (SSRIs, SNRIs) – e.g., sertraline, fluoxetine, venlafaxine, duloxetine b.Tramadol or fentanyl c.Apomorphine d.None of the above | Multi select | If a or b → serotonin-syndrome risk question If a → PHQ-2 depression screen (3 or more → Red Flag) If c → Red Flag | Red Flags→ Reject | a. | Medication contraindication |  |
|  | Over the last 2 weeks, how often have you been bothered by having little interest or pleasure in doing things? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | Scored 0–3; added to the next question |  |  | NEW — needs physician approval Shown: Follow-up when “Antidepressants” is selected |  |
|  | Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | If the two PHQ-2 scores add up to 3 or more → Red Flag | Red Flags → Reject System totals the two answers (0–6) and shows the score in the physician dashboard: tool, total, positive/negative, and each answer with its points; the score is also saved in the visit record and interview path |  | NEW — needs physician approval Shown: Follow-up when “Antidepressants” is selected | PCP (988 if thoughts of self-harm) |
| System — QT medications |  | Interacting medication confirmation (universal row) for QT-prolonging drugs | System check | If confirmed → QT rule | Ondansetron hidden |  | NEW — needs physician approval Shown: Medication step |  |
|  | Ondansetron can interact with these medications and rarely cause serotonin syndrome (agitation, sweating, a rapid heartbeat, and confusion). Do you understand this risk and want to proceed? | a.Yes b.No | Single select | If b→ HARD STOP Shown when antidepressants or tramadol/fentanyl are selected; if a → Yellow Flag | HARD STOP, END VISIT |  | Wrong proceed  Ondansetron may interact with certain medications (such as antidepressants) and increase the risk of serotonin syndrome, a rare but serious condition causing symptoms like agitation, sweating, rapid heart rate, and confusion |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
| Select your preferred treatment |  | a. Ondansetron 4mg ODT.  Place one tablet on the tongue and allow it to dissolve completely, then swallow every 12 hours as needed for nausea . Dispense 6 tablets. 0 refills b.Ondansetron 4mg tablet. Take 1 tablet by mouth with water every 12 hours as needed for nausea. Dispense 6 tablets. 0 refills.  c. I prefer my clinician to choose | Single select |  |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medication – Nausea and Vomiting
| Medication | Medication Information |
| Ondansetron 4 mg ODT (dissolving tablet) | What it is: A dissolving anti-nausea tablet (ondansetron) — no water needed. How it works: Blocks serotonin signals in the gut and brain that trigger nausea and vomiting. Common side effects: Headache, constipation, tiredness. When to seek care: A fast or irregular heartbeat, fainting, agitation with sweating and confusion (serotonin syndrome), or vomiting that continues; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ondansetron 4 mg tablet | What it is: An anti-nausea medicine (ondansetron). How it works: Blocks serotonin signals in the gut and brain that trigger nausea and vomiting. Common side effects: Headache, constipation, tiredness. When to seek care: A fast or irregular heartbeat, fainting, agitation with sweating and confusion (serotonin syndrome), or vomiting that continues; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary – Nausea and Vomiting
Thank you for taking a moment to share your health information.
Based on your responses, your symptoms may be consistent with a short term cause of nausea and vomiting that can often be managed with medication and supportive care.
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
Personalized Notes (shown only when they apply)
• Ondansetron may interact with your medication (such as an antidepressant, tramadol, or fentanyl) and rarely cause serotonin syndrome — agitation, sweating, a rapid heartbeat, and confusion. If you develop these symptoms, stop ondansetron and seek care right away.
[Developer: Shown only when the patient takes an antidepressant, tramadol, or fentanyl]
• If your nausea is mainly from travel, a Motion Sickness visit can provide medication you take before your next trip.
[Developer: Shown only when motion sickness or travel is selected as a cause]
What to Expect
• Symptoms often improve within a few days• Medication can help reduce nausea and prevent vomiting• Staying hydrated is important
When to Seek Care
• Inability to keep fluids down• Signs of dehydration such as dizziness or decreased urination• Severe abdominal pain or worsening symptoms• Signs of medication reaction such as rash or swelling
• Ondansetron may interact with certain medications (such as antidepressant, tramadol, fentanyl) and increase the risk of serotonin syndrome, a rare but serious condition causing symptoms like agitation, sweating, rapid heart rate, and confusion. If you develop these symptoms, please follow up with an in-person provider. 
General Education and Prevention Tips
• Take small sips of fluids frequently• Eat bland foods as tolerated• Avoid heavy or greasy foods• Rest and avoid strong smells

Medication InformationINSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.



# Periorificial Dermatitis
Introduction – Periorificial Dermatitis
Periorificial dermatitis is a common skin condition that causes small red bumps, irritation, or a rash around the mouth, nose, or eyes. It can be triggered by topical steroids, skincare products, or irritation to the skin.
At Ecura Health, we treat mild cases of perioral dermatitis with safe, evidence based options such as metronidazole gel and azelaic acid gel/cream.
If your symptoms sound consistent with perioral dermatitis and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Periorificial Dermatitis
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Green Flag (eligible; no pregnant / possibly pregnant restriction) If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). |  |  |  |  |
| Have you had perioral dermatitis before? |  | a.Yes b.No |  |  |  |  |  |  |
| What symptoms are you experiencing? Select all that apply |  | a. Small red bumps around mouth  b. Dry or flaky skin  c. Burning or irritation  d. Rash around nose or eyes  e.Itching f. None of the above | Multi select | If f → Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| Where is the rash located? Select all that apply |  | a. Around mouth  b. Around nose  c. Around eyes  d. Chin e.Nasolabial folds (creases from nose to mouth) f. Areas outside of face | Multi select | If f only→ Red Flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| How long have you had these symptoms? |  | a. Less than 2 weeks  b. 2 to 8 weeks  c. More than 8 weeks | Single select |  |  |  |  |  |
| Do you have any of the following? Select all that apply |  | a. Pain b. Swelling c. Open sores d. Drainage e. Fever (temperature of 100.4°F or greater) or feeling sick all over f. Rapidly spreading rash g. Involvement inside the mouth or eyes h. None  c. Fever (temperature of 100.4°F or greater) | Multi select | If b, c, e, f, or g → Red Flag If a → pain rating (0–10) If d → infection follow-up questions (reject only if concerning; otherwise Yellow Flag) | Red Flags→ Reject |  | Severe symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue |  | NEW — needs physician approval Shown: Follow-up when “Pain” is selected | Urgent Care |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Drainage” is selected | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or watery c. Yellow, green, cloudy, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) |  | NEW — needs physician approval Shown: Follow-up when “Drainage” is selected | Urgent Care |
|  | Is there redness spreading beyond the area, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Drainage” is selected | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring → Yellow Flag (review photos) | Red Flags → Reject; otherwise continue |  | NEW — needs physician approval Shown: Follow-up when “Drainage” is selected | Urgent Care |
| Have you used any of the following on your face recently? (Select all that apply) |  | a. Prescription or over-the-counter topical steroid b. Heavy moisturizers or occlusive creams c. Fluoride toothpaste d. Physical sunscreens (zinc oxide, titanium dioxide) e. New cosmetics or skincare products f. Inhaled corticosteroids (for asthma) g. Nasal corticosteroid sprays h. None of the above | Multi select | If a → follow-up (still using the steroid?) — options re-lettered |  |  |  |  |
|  | Are you still using the steroid cream on your face? | a. Yes b. No | Single select | If a → End of Visit Summary: stop the steroid; the rash may flare for 1 to 2 weeks before improving | Informational |  | NEW — needs physician approval Shown: Follow-up when a topical steroid is selected in the v5 facial-products question |  |
| Have you been diagnosed with any of the following? (Select all that apply) |  | a.Rosacea b. Atopic dermatitis (eczema) c. Seborrheic dermatitis d. Acne vulgaris e. Lupus or other autoimmune conditions f. None of the above |  |  |  |  |  |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Free text |  |  |  |  |  |
| System — prior Ecura periorificial visit (cross-visit) |  | Shows: “Did the treatment from your last visit help?” | Single select | If no → previous drug shown last; Yellow Flag | Physician review |  | NEW — needs physician approval Shown: Start of the treatment step |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Metronidazole 0.75% gel. Apply thin film to affected areas on face twice daily (morning and evening) after cleansing. Dispense:45 grams, duration: 4-8 weeks. 0 refills b) Metronidazole 1% cream, Apply thin film to affected areas on face once daily after cleansing.Dispense: 30 grams, duration: 4-8 weeks. 0 refills.  c)Erythromycin 2% gel. Apply sparingly as a thin film to the affected area of face once or twice daily after cleansing. Dispense: 30 grams, duration: 4-8 weeks. 0 refills d) Azelaic acid 15% gel, Apply a thin film to affected areas of the face twice daily. Dispense 30 grams. Duration 4-6 weeks. 0 refills. e) Azelaic acid 20% cream, Apply a thin film to affected areas of the face twice daily. Dispense: 30 grams. Duration 4-6 weeks. 0 refills. f) I prefer my clinician to choose | Single select | Patient-facing reasons on each option: Metronidazole 0.75% gel — normal to oily or acne-prone skin; preferred first choice Metronidazole 1% cream — normal to dry or sensitive skin; once daily Erythromycin 2% gel — can’t use metronidazole (allergy, irritation, or it didn’t work) Azelaic acid 15% gel — prefers a non-antibiotic option; normal to oily skin Azelaic acid 20% cream — prefers a non-antibiotic option; normal to dry or sensitive skin |  |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload a clear photo of the affected area. |  | Upload Photo | File upload | Required |  |  |  |  |




Medication—Periorificial Dermatitis
| Medication | Medication Information |  |  |
| Metronidazole 0.75% gel | What it is: A topical antibiotic gel for periorificial dermatitis. How it works: Calms inflammation and reduces skin bacteria around the mouth, nose, and eyes. Common side effects: Mild dryness, redness, burning, or stinging. When to seek care: Severe irritation, swelling, pus, or a rash that spreads, or no improvement after 8 weeks; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |  |  |
| Metronidazole 1% cream | What it is: A topical antibiotic cream for periorificial dermatitis (more moisturizing). How it works: Calms inflammation and reduces skin bacteria around the mouth, nose, and eyes. Common side effects: Mild dryness, redness, burning, or stinging. When to seek care: Severe irritation, swelling, pus, or a rash that spreads, or no improvement after 8 weeks; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |  |  |
| Erythromycin 2% gel | What it is: A topical antibiotic gel (erythromycin). How it works: Reduces bacteria and inflammation in the affected skin. Common side effects: Dryness, peeling, burning, or redness. When to seek care: Severe irritation, swelling, pus, or a rash that spreads, or no improvement after 8 weeks; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |  |  |
| Azelaic acid 15% gel | What it is: A non-antibiotic gel that calms inflammation (azelaic acid). How it works: Reduces inflammation and bacteria and helps normalize skin cell turnover. Common side effects: Tingling or stinging when starting, dryness, redness, peeling (usually temporary). When to seek care: Severe irritation, swelling, pus, or a rash that spreads, or no improvement after 8 weeks; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |  |  |
| Azelaic acid 20% cream | What it is: A non-antibiotic cream that calms inflammation (azelaic acid). How it works: Reduces inflammation and bacteria and helps normalize skin cell turnover. Common side effects: Tingling or stinging when starting, dryness, redness, peeling (usually temporary). When to seek care: Severe irritation, swelling, pus, or a rash that spreads, or no improvement after 8 weeks; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |  |  |



End of Visit Summary – Periorificial Dermatitis
Thank you for taking a moment to share your health information.
Based on your responses, your symptoms may be consistent with periorificial dermatitis, a common inflammatory skin condition that can be effectively treated.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Personalized Notes (shown only when they apply)
• Stop using the steroid cream on your face. The rash may flare for 1 to 2 weeks after stopping before it improves — this is expected, so keep using your prescribed treatment.
[Developer: Shown only when the patient is still using a steroid cream on the face]
What to Expect
• Improvement may take 3–4 weeks to become noticeable
• Avoiding triggers is important for recovery• Skin may temporarily worsen before improving for first 1-2 weeks
When to Seek Care
• No improvement after treatment• Worsening redness, swelling, or pain• Signs of medication reaction such as rash or swelling• Development of new or unusual skin changes
General Education and Prevention Tips
• Avoid triggers: Heavy cosmetics, fluorinated toothpaste, topical steroids
• Use gentle skincare products• Avoid heavy creams or irritants• Simplify skincare routine• Protect skin from excessive irritation

Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE


Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.









# Premature Ejaculation
Introduction — Premature Ejaculation
Premature ejaculation is a common condition where ejaculation occurs sooner than desired during sexual activity, often causing distress or frustration. It is often related to increased sensitivity.
At Ecura, we treat premature ejaculation using topical anesthetics such as lidocaine-based creams or sprays, which help reduce sensitivity and improve control.
This form is intended for ongoing, mild to moderate symptoms. Certain cases may require in-person evaluation.
Questionnaire — Premature Ejaculation
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical logic | Backend logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → Red Flag | Terminate questionnaire. No payment processed. | This treatment is intended for patients assigned male at birth. Please seek appropriate care to ensure safe and effective treatment. | Wrong sex |  |
| Have you been diagnosed with premature ejaculation or experienced this consistently for at least 3 months? |  | a) Yes b) No | Single-select | If b → Red Flag (was “Hard Stop”) | Red Flags → Reject |  | No prior dx | PCP |
| How often does this occur? |  | a) Almost always b) Often c) Occasionally | Single-select |  |  |  |  |  |
| How long after penetration does ejaculation typically occur? |  | a) Within 1 minute b) 1 to 2 minutes c) More than 2 minutes | Single-select | If c → Red flag | Red Flags→ Reject |  | Inconsistent symptoms  Erection lasting over 2 minutes is not PE and medication is not needed. |  |
| Are your symptoms causing distress or affecting your relationship? |  | a) Yes b) No | Single-select |  |  |  |  |  |
| Do you have any of the following? (Select all that apply) |  | a) Numbness of the penis b) Decreased sensation c) Erectile dysfunction (trouble getting or keeping an erection) d) None of the above | Multi select | If a, b, or c → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| Have you ever had an allergic reaction to numbing medications such as lidocaine? |  | a) Yesb) No | Single-select | If a → red flag | Red Flags→ Reject |  | OOS |  |
| Do you have liver disease? |  | a) Yesb) No | Single-select | If a → Red Flag (was “Hard Stop”) | Red Flags → Reject |  | Severe conditions  Lidocaine is processed by the liver and may not be safe in patients with liver disease. | PCP |
| System — prior Ecura PE prescription (cross-visit) |  | Shows: “How did [product] work?” a. Worked well b. Too much numbness c. Not enough effect | Single select | If b or c → the other product shown first | Shown to physician |  | NEW — needs physician approval Shown: Replaces the v5 treatment-history question for returning patients with an Ecura PE prescription |  |
| Have you tried any treatments in the past? |  | a) Yes b) No | Single-select | If a → follow-up questions (which treatment; how did it work) |  |  |  |  |
|  | Which treatment did you use? | a. A lidocaine spray (such as Promescent) b. EMLA (lidocaine/prilocaine) cream c. Benzocaine wipes or “delay” condoms d. Stop-start or squeeze techniques e. An SSRI such as sertraline or paroxetine f. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” to past treatments |  |
| Is your partner pregnant or trying to become pregnant? |  | a. Yes b. No | Single select | If a → Yellow Flag | End of Visit Summary adds: use a condom with the numbing product |  | NEW — needs physician approval Shown: After the treatment-history question |  |
| If applicable, please provide allergies to medications: |  | (Patient provides information) | Free text | None |  |  |  |  |
| If applicable, please provide name of medications you are taking: |  | (Patient provides information) | Free text | None |  |  |  |  |
| How would you like your treatment selected? |  | a) I want my clinician to chooseb) I want to choose from recommended options | Single-select | If a → Follow-upIf b → Confirm |  |  |  |  |
|  | Select your preferred treatment | a) Lidocaine 2.5%/Prilocaine 2.5% cream (EMLA). Apply a thin layer to the head of the penis 20-30 minutes before intercourse. Wipe off before sex to prevent partner numbness. 30 g. 2 refills. b) Lidocaine 10% spray (Promescent; about 10 mg per spray). Shake gently. Apply 3 sprays to the head and shaft of the penis 10 minutes before intercourse; may increase to no more than 10 sprays. Rub in until absorbed. Wash off after intercourse. Dispense 1 bottle (60 sprays). 2 refills. | Single-select | Patient-facing reasons on each option: EMLA cream — planned intimacy and the strongest evidence; apply 20–30 minutes ahead, then wipe off Lidocaine spray — quicker onset (about 10 minutes) and an adjustable dose by number of sprays; or if a cream caused too much numbness | Physician selection guidance (NEW — needs physician approval): Choose EMLA by default (most studied) Choose the spray when faster onset or dose adjustment is wanted, or EMLA caused too much numbness or loss of erection |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select | Required |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |



Medications — Premature Ejaculation
| Medication | Medication Information |
| Lidocaine 2.5% / prilocaine 2.5% cream (EMLA) | What it is: A numbing cream (lidocaine and prilocaine) that reduces penile sensitivity to delay ejaculation. How it works: Blocks nerve signals in the skin for 1–2 hours, so sensation builds more slowly. Common side effects: Temporary numbness, mild burning or redness; partner numbness if not wiped off; loss of erection if too much is used. When to seek care: Severe skin irritation or rash, or signs of too much absorbed (dizziness, confusion, a rapid heartbeat, or blue-gray lips or skin); Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Lidocaine 10% spray (Promescent) | What it is: A lidocaine numbing spray that reduces penile sensitivity to delay ejaculation. How it works: Absorbs into the skin and blocks nerve signals; the dose is adjustable by the number of sprays. Common side effects: Numbness, mild irritation; loss of erection if too much is used. Flammable — keep away from heat or flame. When to seek care: Severe skin irritation or rash, or signs of too much absorbed (dizziness, confusion, a rapid heartbeat, or blue-gray lips or skin); Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Premature Ejaculation
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms are consistent with premature ejaculation. Treatment focuses on reducing sensitivity to help delay ejaculation.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- Because your partner is pregnant or trying to become pregnant, use a condom with the numbing product (or wash it off completely before sex) so it isn’t transferred to your partner.
- [Developer: Shown only when the partner is pregnant or trying to become pregnant]
What to Expect
- Medication takes effect 15-30 minutes after application
- Results may vary and some trial and adjustment may be needed
- Wiping off excess medication before intercourse helps prevent partner numbness
- Behavioral techniques used alongside medication may improve results
When to Seek Care
- Severe skin irritation or rash
- Signs of systemic reaction such as dizziness, confusion, or rapid heartbeat
- No improvement after consistent use
- New symptoms such as erectile dysfunction
General Education and Prevention Tips
- Apply medication consistently as directed
- Combine with behavioral techniques such as the pause-squeeze or stop-start method if helpful
- Avoid applying more than the recommended amount
- Store medication at room temperature and away from moisture
- Discuss any concerns with your clinician
Medication Information
INSERT SELECTED MEDICATION FROM “MEDICATION INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Poison Ivy Dermatitis (Mild)
Introduction – Poison Ivy Dermatitis (Mild)
Poison ivy is a skin reaction caused by contact with plant oils, leading to itching, redness, and sometimes blistering. Mild cases can often be treated with topical medications to reduce inflammation and relieve symptoms.
At Ecura, we treat small areas of mild to moderate poison ivy using medications such as topical corticosteroids (triamcinolone or clobetasol) and anti itch treatments with oral hydroxyzine.
This form is intended for mild, localized rashes only. More severe cases may require in person care.
If your symptoms sound consistent with poison ivy and you are interested in treatment, answer a few questions to see if treatment is right for you.

Questionnaire —Poison Ivy Dermatitis (Mild)
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Yellow Flag If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: clobetasol 0.05% cream, fluocinonide 0.05% cream, hydroxyzine Yellow Flag (d) → hide: hydroxyzine Yellow Flag (e) → hide: hydroxyzine If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “Do not apply to the nipple or areola; wash hands before nursing.” |  | Modification | No safe option remaining: PCP (OB/midwife) |
| Have you been diagnosed with poison ivy or had a similar rash after plant exposure before? |  | a. Yes  b. No | Single select |  |  |  |  |  |
| How long have you had symptoms? |  | a. Less than 7 days  b. 7 to 14 days  c. More than 14 days | Single select | If c → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| Where is the rash located? |  | a.Arms/hands b.Legs/feet c.Trunk (chest, back, abdomen) d.Face e.Around eyes f.Genital | Multi select | If d,e, or f → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| How widespread is the rash? |  | a. Small, localized area  b. Multiple areas but limited  c. Large or spreading rapidly | Single select | If c → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| What symptoms are you experiencing? Select all that apply |  | a. Itching b. Redness c. Small bumps d. Small blisters e. Large blisters f. None of the above | Multi select | If e or f → Red Flag | Red Flags→ Reject |  | Severe symptoms |  |
| Do you have any of the following symptoms? (Select all that apply) |  | a.Fever (temperature of 100.4°F or greater)a. Fever (temperature of 100.4°F or greater) b. Difficulty breathing c. Difficulty swallowing d. Facial swelling e. Spreading redness with warmth, or red streaks f. Pus or yellow-green discharge from the rash g. Pain at the rash site h. None of the above | Multi select | If a–f → Red Flag (b, c, d → ER) If g → pain rating (0–10) | Red Flags→ Reject |  | Severe symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue |  | NEW — needs physician approval Shown: Follow-up when “Pain at the rash site” is selected | Urgent Care |
| Have you tried any treatments for this rash? (Select all that apply) |  | a. Yes b. No | Single select | If a → follow-up questions (which treatment; how did it work) |  |  |  |  |
|  | Which treatment did you use? | a. Washing with soap and water b. Over-the-counter hydrocortisone cream c. Calamine lotion d. Oatmeal baths e. Cool compresses f. An oral antihistamine such as Benadryl g. A prescription steroid cream h. Oral steroids (such as prednisone) i. A steroid injection j. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out (Benadryl side effects → hydroxyzine greyed) |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” to past treatments (replaces the long checklist) |  |
| Do you have any of the following conditions? |  | a. Diabetes  b.Immune system disorder or taking immunosuppressive medications  c.Skin infections (bacterial, fungal, or viral)  d.none of the above | Multiselect | If c → Red Flag | Red Flags→ Reject |  | Severe condition |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | Patient provide information | Autogenerate selection | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | Patient provide information | Autogenerate selection |  |  |  |  |  |
|  | Will you need to drive or operate machinery in the next few days? | a. Yes b. No | Single select | If a → hydroxyzine shown last; SEDATION counseling | Informational |  | NEW — needs physician approval Shown: Shown when hydroxyzine may be offered |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
| Select your preferred treatment |  | Topical Steroid a.Triamcinolone 0.1% cream. Apply thin layer to affected area twice a day for two weeks. Do not apply on face, armpit or groin. Dispense 30 grams. 0 refills.   b. Clobetasol 0.05% cream. Apply a thin layer to affected areas twice daily for two weeks. Do not apply on face, armpit or groin. Dispense:15 grams. 0 refills.  c. Fluocinonide 0.05% cream. Apply a thin layer to affected areas twice daily for up to 2 weeks. Do not apply on face, armpit or groin. Dispense 30 grams. 0 refills.  Antihistamine d. Hydroxyzine 25mg tablets. Take 1 tablet by mouth four times a day as needed for itching. Dispense 12 tablets. 0 refills.      e) I prefer my clinician to choose | May select one steroid. Optional: May add antihistamine. | Patient-facing reasons on each option: Triamcinolone 0.1% (medium strength) — mild to moderate rash; the usual first choice Fluocinonide 0.05% (high strength) — more inflamed or blistered areas on the arms, legs, or trunk Clobetasol 0.05% (very strong) — thick, very inflamed patches such as on the hands or feet Hydroxyzine (optional add-on) — itching that keeps you up at night; causes drowsiness | Physician selection guidance (NEW — needs physician approval): Triamcinolone by default Fluocinonide for prominent inflammation or small blisters Clobetasol for severe localized rash on thick skin, or when medium strength is not enough Add hydroxyzine when itch disrupts sleep |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi select Required to select all to move further |  |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload photos of the affected area. |  | Photo upload | File upload. Required |  |  |  |  |  |




Medication – Poison Ivy Dermatitis (Mild)
| Medication | Medication Information |
| Triamcinolone 0.1% cream | What it is: A medium-strength steroid cream. How it works: Calms the skin’s allergic reaction to the plant oil, reducing redness, swelling, and itching. Common side effects: Mild irritation; skin thinning with use longer than 2 weeks. When to seek care: Pus, spreading redness or warmth, fever, a rash spreading to the face or eyes, or no improvement after several days; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Fluocinonide 0.05% cream | What it is: A high-strength steroid cream. How it works: Strongly calms the allergic reaction, reducing itching, redness, and blistering. Common side effects: Burning or irritation; skin thinning or color change with use longer than 2 weeks. When to seek care: Pus, spreading redness or warmth, fever, a rash spreading to the face or eyes, or no improvement after several days; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Do not use on the face, armpits, or groin. |
| Clobetasol 0.05% cream | What it is: A very strong steroid cream for thick, very inflamed patches. How it works: Rapidly suppresses intense inflammation and itching. Common side effects: Skin thinning, stretch marks, or color change with prolonged use. When to seek care: Pus, spreading redness or warmth, fever, a rash spreading to the face or eyes, or no improvement after several days; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Do not use on the face, armpits, or groin, or for more than 2 weeks. |
| Hydroxyzine 25 mg tablet | What it is: An antihistamine tablet for itching. How it works: Blocks histamine, the chemical that drives itching; also helps with sleep. Common side effects: Drowsiness, dry mouth. When to seek care: Excessive drowsiness, confusion, a fast or irregular heartbeat, or trouble urinating; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Avoid alcohol and driving if drowsy. |





End of Visit Summary – Poison Ivy Dermatitis
Thank you for taking a moment to share your health information.
Your symptoms are consistent with mild to moderate poison ivy dermatitis, a skin reaction caused by contact with plants such as poison ivy, oak, or sumac. This condition can lead to itching, redness, swelling, and sometimes blistering.
Personalized Notes (shown only when they apply)
- If you take hydroxyzine, it can make you drowsy. Don’t drive or operate machinery until you know how it affects you — taking it at bedtime may work best.
- [Developer: Shown only when the patient needs to drive or operate machinery]
- Do not apply to the nipple or areola, and wash your hands before nursing.
- [Developer: Shown only when the patient is breastfeeding]
What to Expect
- With treatment, symptoms typically begin to improve within a few days. 
- Itching and redness should gradually decrease, and the rash will resolve over time. 
- Avoid scratching the area to prevent irritation or infection.
When to Seek Care
Seek medical care if you experience: 
-  Worsening redness, swelling, or pain
-  Signs of infection such as pus or increased warmth
-  Rash spreading to the face or eyes
-  Severe blistering or widespread rash
-  Fever or new symptoms
General Education and Prevention tips
- Caused by contact with plant oil from poison ivy, oak, or sumac
- Rash is not contagious, but the plant oil can spread on skin or objects
- Symptoms may appear hours to days after exposure
- Scratching can worsen irritation and increase risk of infection
- Wash skin with soap and water as soon as possible after exposure
- Clean clothing, shoes, and any objects that may have touched the plant
- Avoid scratching to reduce risk of infection
- Learn to identify and avoid poison ivy, oak, and sumac plants
- Use protective clothing when in wooded or grassy areas 
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.
# Razor Bumps (Pseudofolliculitis Barbae)
Introduction — Razor Bumps
Razor bumps, also known as pseudofolliculitis barbae, are small inflamed bumps that occur after shaving when hairs curl back and grow into the skin. They most commonly affect the face, neck, and bikini area and are more prevalent in individuals with curly or coarse hair.
Treatment includes topical medications such as tretinoin, glycolic acid, clindamycin, or low-potency topical steroids to reduce inflammation and prevent new bumps from forming.
If your symptoms sound consistent with razor bumps and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Razor Bumps
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Yellow Flag If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: tretinoin Yellow Flag (d) → hide: tretinoin If every treatment option is hidden → Reject (no safe option) |  | Modification | No safe option remaining: PCP (OB/midwife) |
| System — prior Ecura razor-bump prescription (cross-visit) |  | Shows: “How did [treatment] work for you?” a. It cleared my symptoms b. It helped partly c. No change d. It caused side effects | Single select | If a → that option shown first (“Worked for you last time”) If b or c → shown last If d → greyed out (all strengths) | Shown to physician |  | NEW — needs physician approval Shown: Start of the CIF for returning patients |  |
| Where are the bumps located? |  | a) Face or neck b) Bikini area or groin c) Underarms d) Legs e) Other | Multi-select |  |  |  |  |  |
| Which of these do you have in an area you shave? (Select all that apply) |  | a) Small red or dark bumps b) Ingrown hairs (hair trapped under the skin) c) Itching d) Burning or irritation e) Small pus-filled bumps f) None of the above | Multi-select | If f → Red Flag (replaces the separate yes/no question) | Red Flags → Reject |  |  |  |
| How long have you had these symptoms? |  | a) Less than 2 weeks b) 2 to 8 weeks c) More than 8 weeks | Single-select |  |  |  |  |  |
| Do you have any of the following? (Select all that apply) |  | a) Pain b) Spreading redness or warmth c) Fever (temperature of 100.4°F or greater) d) Large pus-filled areas e) None of the above  c) Fever (temperature of 100.4°F or greater) | Multi-select | If b, c, or d → Red Flag If a → pain rating (0–10) | Red Flags→ Reject |  | Severe symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue |  | NEW — needs physician approval Shown: Follow-up when “Pain” is selected | Urgent Care |
| Have you tried any treatments? |  | a) Yes b) No | Single-select | If a → follow-up question |  |  |  |  |
|  | Which treatment did you use? | a) Changed my shaving technique b) An over-the-counter exfoliant (such as Tend Skin or a glycolic or salicylic product) c) Benzoyl peroxide d) Hydrocortisone cream e) Tretinoin f) Clindamycin g) Laser hair removal h) Other — type the name | Multi-select | Engine standard: “How did [treatment] work for you?” for each one selected | No change or helped partly → matching option shown last; side effects → greyed out (tretinoin: both strengths) |  |  |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | Retinoid (prevents ingrown hairs and promotes skin renewal):  a) Tretinoin 0.025% cream — apply thin layer to affected area nightly. 30 g. 2 refills.  b) Tretinoin 0.05% cream — apply thin layer to affected area nightly. 30 g. 2 refills.  Topical antibiotic (reduces inflammation and bacteria):  c) Clindamycin 1% gel — apply thin layer twice daily to affected area. 30 g. 1 refill.Topical steroid (reduces inflammation):  d) Hydrocortisone 2.5% cream — apply thin layer once or twice daily for up to 2 weeks. 30 g. 1 refill.  e) I prefer my clinician to choose | Single-select | Patient-facing reasons on each option: Tretinoin 0.025% — preventing new ingrown hairs and fading dark spots; first retinoid or sensitive skin Tretinoin 0.05% — persistent bumps, or already used 0.025% without enough improvement Clindamycin 1% gel — red, inflamed bumps or small pus-filled bumps Hydrocortisone 2.5% — quick, short-term relief of red, irritated bumps (2 weeks max) | Physician selection guidance (NEW — needs physician approval): Tretinoin 0.025% by default for prevention Tretinoin 0.05% when 0.025% was tolerated but not effective enough Clindamycin for active pustules Hydrocortisone for short-term flare control | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload a clear photo of the affected area |  | Upload | File Upload | Required |  | Clear photos help your clinician confirm the diagnosis. |  |  |

Medications — Razor Bumps
| Medication | Medication Information |
| Tretinoin 0.025% cream | What it is: A vitamin A–based retinoid cream (gentle strength). How it works: Speeds up skin-cell turnover so dead skin doesn’t trap hairs, and fades dark spots over time. Common side effects: Dryness, peeling, redness, more sun sensitivity — use sunscreen. When to seek care: Spreading redness, warmth, pus, or fever, or severe irritation or blistering; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Tretinoin 0.05% cream | What it is: A vitamin A–based retinoid cream (stronger strength). How it works: Speeds up skin-cell turnover so dead skin doesn’t trap hairs, and fades dark spots over time. Common side effects: Dryness, peeling, redness, more sun sensitivity — use sunscreen. When to seek care: Spreading redness, warmth, pus, or fever, or severe irritation or blistering; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Clindamycin 1% gel | What it is: A topical antibiotic gel. How it works: Reduces bacteria and inflammation in red, inflamed bumps. Common side effects: Mild dryness, irritation, or redness. When to seek care: Severe or watery diarrhea (rare C. diff risk), or a worsening infection; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Hydrocortisone 2.5% cream | What it is: A low-strength steroid cream for short-term use. How it works: Quickly calms redness and inflammation in irritated bumps. Common side effects: Mild burning; skin thinning if used longer than 2 weeks. When to seek care: Spreading redness, warmth, pus, or fever, or severe irritation or blistering; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Do not use on open skin or for more than 2 weeks. |

End of Visit Summary — Razor Bumps
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with razor bumps (pseudofolliculitis barbae). Treatment focuses on reducing inflammation, preventing new ingrown hairs, and improving skin texture.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
What to Expect
- Retinoids take 4-8 weeks to show significant improvement
- Anti-inflammatory treatments may provide faster short-term relief
- Improving your shaving technique is an essential part of treatment
- Consistent use of medication gives the best results
When to Seek Care
- Spreading redness, warmth, or pus — may indicate infection
- Fever or systemic symptoms
- No improvement after 8 weeks of consistent treatment
- Signs of medication reaction such as rash or swelling
General Education and Prevention Tips
- Use a single-blade or electric razor to reduce irritation
- Shave in the direction of hair growth
- Do not shave too closely or stretch the skin while shaving
- Apply a warm, moist cloth to the area before shaving to soften hairs
- Use a gentle cleanser and keep the area moisturized
- Consider longer intervals between shaving sessions
Medication Information
INSERT SELECTED MEDICATION FROM "MEDICATION INFORMATION" HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Ringworm (Tinea Corporis)
Introduction — Ringworm
Ringworm, despite its name, is not caused by a worm. It is a common fungal skin infection that typically appears as a circular, ring-shaped rash with clear skin in the center and a scaly, red border. It can affect the body, scalp, or other skin areas and spreads through direct contact.
Treatment includes topical antifungal medications such as terbinafine, clotrimazole, or ketoconazole creams that eliminate the fungal infection.
If your symptoms sound consistent with ringworm and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Ringworm
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Green Flag (eligible; no pregnant / possibly pregnant restriction) If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | If e → add to End of Visit Summary: “Do not apply to the nipple or areola; wash hands before nursing.” |  |  |  |
| System — prior Ecura ringworm visit in past 3 months (cross-visit) |  | Shows: “Did the treatment from your last visit ([drug], [date]) clear it?” a. Yes, it cleared and came back b. It helped but didn’t clear c. No improvement | Single select | If b or c → the previous drug is hidden If this is the second failed course → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Start of the CIF for returning patients | PCP / Dermatology |
| Do you have a circular, ring-shaped rash with a scaly or red border? |  | a) Yesb) No | Single-select | If b → Red flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
| Where is the rash located? |  | a) Trunk (chest, back, abdomen) b) Arms or legs c) Neck or face d) Scalp e) Groin | Multi-select | If d → Red Flag If e is the only location → Red Flag (start a Jock Itch visit instead) If e with other locations → continue; End of Visit Summary notes the cream can be used on the groin | Red Flags→ Reject |  | Severe symptoms  Scalp ringworm (tinea capitis) typically requires oral antifungal treatment and should be evaluated in person |  |
| How long have you had this rash? |  | a) Less than 1 weekb) 1 to 4 weeksc) More than 4 weeks | Single-select | None |  |  |  |  |
| How large is the affected area? |  | a) Small (less than 2 inches)b) Moderate (2-4 inches)c) Large or multiple patches | Single-select | If c → Yellow Flag (was “Soft flag”) | Physician review — may need oral treatment |  |  |  |
| Do you have any of the following? (Select all that apply) |  | a) Pain b) Spreading rapidly despite treatment c) Fever (temperature of 100.4°F or greater) d) Pus or drainage e) None of the above  c) Fever (temperature of 100.4°F or greater) | Multi-select | If b or c → Red Flag If a → pain rating (0–10) If d → infection follow-up questions (reject only if concerning; otherwise Yellow Flag) | Red Flags→ Reject |  | Severe symptoms |  |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Pus or drainage” is selected | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or watery c. Yellow, green, cloudy, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) |  | NEW — needs physician approval Shown: Follow-up when “Pus or drainage” is selected | Urgent Care |
|  | Is there redness spreading beyond the area, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Pus or drainage” is selected | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring → Yellow Flag (review photos) | Red Flags → Reject; otherwise continue |  | NEW — needs physician approval Shown: Follow-up when “Pus or drainage” is selected | Urgent Care |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue |  | NEW — needs physician approval Shown: Follow-up when “Pain” is selected | Urgent Care |
| Have you been in contact with a person or animal with ringworm? |  | a) A person b) An animal (such as a pet) c) Neither d) Not sure | Multi select | If b → follow-up (does the animal have patches of hair loss?) |  |  |  |  |
|  | Does the animal have patches of hair loss? | a. Yes b. No | Single select | Informational | End of Visit Summary adds: the pet should be seen by a veterinarian |  | NEW — needs physician approval Shown: Follow-up when contact with an animal with ringworm = Yes |  |
| Have you tried any treatments? |  | a) Yesb) No | Single-select | If a → follow-up |  |  |  |  |
|  | Which treatment did you use? | a) Clotrimazole cream (Lotrimin) b) Terbinafine cream (Lamisil) c) Tolnaftate (Tinactin) d) Miconazole cream (Micatin) e) A steroid cream such as hydrocortisone f) A prescription antifungal cream g) Home remedies h) Other — type the name | Multi-select | Engine standard: “How did [treatment] work for you?” for each one selected If e → Yellow Flag (steroids can make ringworm spread); replaces the separate steroid-cream question | No change or helped partly → matching option shown last; side effects → greyed out |  |  |  |
| Do you have either of the following? (Select all that apply) |  | a) Diabetes b) A weakened immune system c) None of the above | Multi select |  |  |  |  |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Terbinafine 1% cream — apply thin layer to affected area and 1 inch beyond once daily for 2 weeks. 30 g. 1 refill.b) Clotrimazole 1% cream — apply thin layer twice daily for 2-4 weeks. 30 g. 1 refill.c) Ketoconazole 2% cream — apply thin layer once daily for 2-4 weeks. 30 g. 1 refill.d) Econazole nitrate 1% cream — apply thin layer to affected area and 1 inch beyond once daily for 2 weeks. 30 g. 1 refill. e) Ciclopirox 0.77% cream — apply thin layer to affected area and 1 inch beyond twice daily for 2–4 weeks. 30 g. 1 refill. f) Naftifine 1% cream — apply thin layer to affected area and 1 inch beyond once daily for 2 weeks. 30 g. 1 refill. g) Oxiconazole 1% cream — apply thin layer to affected area and 1 inch beyond once or twice daily for 2 weeks. 30 g. 1 refill. h) I prefer my clinician to choose | Single-select | Patient-facing reasons on each option: Terbinafine 1% — fastest results with a short course; the usual first choice Clotrimazole 1% — reliable, lower-cost alternative (takes a little longer) Naftifine 1% — works like terbinafine; good if terbinafine irritated the skin Econazole 1% — raw or cracked skin (also works against some bacteria) Ketoconazole 2% — if another antifungal didn’t clear the rash Oxiconazole 1% — once-daily alternative if another antifungal didn’t clear the rash Ciclopirox 0.77% — broad coverage if other creams haven’t worked | Physician selection guidance (NEW — needs physician approval): Terbinafine by default Clotrimazole for cost or if terbinafine is unavailable Naftifine for terbinafine irritation Econazole for cracked or macerated skin Ketoconazole, oxiconazole, or ciclopirox as second-line after a failed course | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload a clear photo of the affected area |  | Upload | File Upload | Required |  | Clear photos help your clinician confirm the diagnosis. |  |  |

Medications — Ringworm
| Medication | Medication Information |
| Terbinafine 1% cream | What it is: An antifungal cream (allylamine) — the usual first choice for ringworm. How it works: Kills the fungus directly by blocking a step it needs to build its cell wall. Common side effects: Mild irritation, redness, or burning. When to seek care: No improvement after 2 weeks, a rash spreading despite treatment, or pus, swelling, or fever; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Clotrimazole 1% cream / Ketoconazole 2% cream | What it is: A broad-spectrum azole antifungal cream. How it works: Damages the outer membrane of the fungus so it can’t grow. Common side effects: Mild burning, itching, or redness where applied. When to seek care: No improvement after 2 weeks, a rash spreading despite treatment, or pus, swelling, or fever; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Naftifine 1% cream | What it is: An antifungal cream similar to terbinafine. How it works: Kills the fungus directly by blocking a step it needs to build its cell wall. Common side effects: Mild burning, dryness, or redness. When to seek care: No improvement after 2 weeks, a rash spreading despite treatment, or pus, swelling, or fever; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Econazole nitrate 1% cream | What it is: An azole antifungal cream that also works against some bacteria. How it works: Damages the outer membrane of the fungus so it can’t grow. Common side effects: Mild burning, itching, or redness where applied. When to seek care: No improvement after 2 weeks, a rash spreading despite treatment, or pus, swelling, or fever; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Oxiconazole 1% cream | What it is: An azole antifungal cream. How it works: Damages the outer membrane of the fungus so it can’t grow. Common side effects: Mild burning, itching, or redness where applied. When to seek care: No improvement after 2 weeks, a rash spreading despite treatment, or pus, swelling, or fever; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ciclopirox 0.77% cream | What it is: A broad-spectrum antifungal cream. How it works: Disrupts the fungus’s ability to take in nutrients and grow. Common side effects: Mild burning, itching, or redness. When to seek care: No improvement after 2 weeks, a rash spreading despite treatment, or pus, swelling, or fever; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Ringworm
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with ringworm, a common and treatable fungal skin infection.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- Your pet should be seen by a veterinarian — ringworm can keep coming back if an animal source isn’t treated.
- [Developer: Shown only when the animal has patches of hair loss]
- Stop using steroid creams such as hydrocortisone on this rash unless your clinician prescribes one — on their own, they can make ringworm spread.
- [Developer: Shown only when a steroid cream was used on the rash]
- Your antifungal cream can also be used on the groin. If the groin rash doesn’t improve, a Jock Itch visit can help.
- [Developer: Shown only when the groin is one of several locations]
- Do not apply to the nipple or areola, and wash your hands before nursing.
- [Developer: Shown only when the patient is breastfeeding]
What to Expect
- Improvement is typically seen within 1-2 weeks of starting treatment
- Complete the full course of treatment even if the rash appears to clear early
- Keep the affected area clean and dry to support healing
When to Seek Care
- No improvement after 2 weeks of treatment
- Rash spreading or worsening despite treatment
- Signs of skin infection such as pus, swelling, or fever
- Signs of medication reaction such as rash or swelling
General Education and Prevention Tips
- Avoid sharing towels, clothing, or personal items
- Wash bedding and clothing that contacted the rash
- Keep the skin clean and dry
- Treat pets if they may be the source of the infection
- Avoid scratching the rash to prevent spreading
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.
# Rosacea
Introduction — Rosacea
Rosacea is a common chronic skin condition that causes redness, flushing, and sometimes small red bumps on the face, most commonly on the cheeks, nose, forehead, and chin. It may also cause eye symptoms (ocular rosacea) and visible blood vessels. Triggers include sun exposure, heat, spicy foods, alcohol, stress, and certain skin products.
At Ecura, we treat mild to moderate papulopustular rosacea using topical medications such as metronidazole gel/cream, azelaic acid, and ivermectin 1% cream (Soolantra).
If your symptoms sound consistent with rosacea and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Rosacea
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Age under 18 |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Yellow Flag If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: ivermectin 1% cream (Soolantra), doxycycline 40 mg Yellow Flag (d) → hide: doxycycline 40 mg Yellow Flag (e) → hide: doxycycline 40 mg If every treatment option is hidden → Reject (no safe option) |  | Modification | No safe option remaining: PCP (OB/midwife) |
| Which of these do you have on your face? (Select all that apply) — single symptom question (replaces the yes/no question and the second symptom checklist) |  | a) Redness or flushing b) Small red or pus-filled bumps c) Burning or stinging d) Visible blood vessels (spider veins) e) Skin thickening, especially on the nose f) Eye symptoms (dry, gritty, red, or burning eyes) g) None of the above | Multi-select | If g → Red Flag If f → Red Flag (ocular rosacea — eye exam) If e → Yellow Flag + End of Visit Summary dermatology referral (resolves the “Soft flag” vs “Reject” conflict) If b → bump-severity follow-up | g, f → Reject; e → physician review |  | Severe symptoms e: Skin thickening (rhinophyma) require specialist evaluation. f.ocular rosacea requires in-person eye evaluation. |  |
| Where is the redness or rash located? |  | a) Cheeks b) Nose c) Forehead d) Chin e) Other areas of face | Multi-select | None |  |  |  |  |
| How long have you had these symptoms? |  | a) Less than 1 month b) 1-6 months c) More than 6 months | Single-select | None |  |  |  |  |
| Do you have any of the following? (Select all that apply) |  | c) Fever (temperature of 100.4°F or greater) a) Pain b) Swelling c) Open sores d) Drainage e) Fever (temperature of 100.4°F or greater) f) Rapidly spreading redness g) None of the above | Multi-select | If b, c, e, or f → Red Flag If a → pain rating (0–10) If d → infection follow-up questions (reject only if concerning; otherwise Yellow Flag) | Red Flags→ Reject |  | Severe symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue |  | NEW — needs physician approval Shown: Follow-up when “Pain” is selected | Urgent Care |
|  | Do you have a fever (temperature of 100.4°F or greater) or chills? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Drainage” is selected | Urgent Care |
|  | If there is drainage, what does it look like? | a. No drainage b. Clear or watery c. Yellow, green, cloudy, or pus | Single select | If c → Red Flag | Red Flags → Reject (a or b: continue) |  | NEW — needs physician approval Shown: Follow-up when “Drainage” is selected | Urgent Care |
|  | Is there redness spreading beyond the area, or red streaks? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Drainage” is selected | Urgent Care |
|  | Is the area warm, swollen, or more and more painful? | a. Yes b. No | Single select | If a → Red Flag If all four follow-ups are reassuring → Yellow Flag (review photos) | Red Flags → Reject; otherwise continue |  | NEW — needs physician approval Shown: Follow-up when “Drainage” is selected | Urgent Care |
| Have you tried any treatments for rosacea? |  | a. Yes b. No | Single select | If a → follow-up questions (which treatment; how did it work) |  |  | NEW — needs physician approval (engine standard) Shown: After the warning-signs question |  |
|  | Which treatment did you use? | a. Metronidazole gel or cream (MetroGel) b. Azelaic acid (Finacea) c. Ivermectin cream (Soolantra) d. A redness gel (brimonidine/Mirvaso or oxymetazoline/Rhofade) e. An oral antibiotic (doxycycline or minocycline) f. An over-the-counter redness-relief product g. Laser or light (IPL) treatment h. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out (metronidazole: both forms) |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” to past treatments |  |
|  | How would you describe your bumps or pimples? | a. Mild (a few) b. Moderate or severe (many, or over a large area) c. Mild, but they did not improve after 8–12 weeks of a topical treatment | Single select | If b or c → Green Flag (doxycycline 40 mg eligible) | If a → hide doxycycline 40 mg |  | Doxycycline 40 mg eligibility | Now shown when “Small red or pus-filled bumps” is selected in the single symptom question |
| Do any of the following apply to you? Select all that apply |  | a. Taking warfarin (Coumadin) b. Depression c. Heart disease d. Raynaud’s (fingers turning white or blue in the cold) e. None of the above | Multi select | If a → Yellow Flag If b, c or d → Yellow Flag If b → PHQ-2 depression screen (3 or more → Red Flag) | If a → hide doxycycline 40 mgIf a → hide doxycycline 40 mg If b, c, or d → hide brimonidine (label cautions: may worsen depression, heart disease, and Raynaud’s) If b, c or d → Review Rx (brimonidine label cautions) |  | Modification |  |
|  | Over the last 2 weeks, how often have you been bothered by having little interest or pleasure in doing things? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | Scored 0–3; added to the next question |  |  | NEW — needs physician approval Shown: Follow-up when “Depression” is selected in “Do any of the following apply to you?” |  |
|  | Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | If the two PHQ-2 scores add up to 3 or more → Red Flag | Red Flags → Reject System totals the two answers (0–6) and shows the score in the physician dashboard: tool, total, positive/negative, and each answer with its points; the score is also saved in the visit record and interview path |  | NEW — needs physician approval Shown: Follow-up when “Depression” is selected in “Do any of the following apply to you?” | PCP (988 if thoughts of self-harm) |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| System — Ecura doxycycline 40 mg course (cross-visit) |  | Automatic from the record | System check | If a course was prescribed in the past 12 weeks → doxycycline 40 mg hidden | New course needs a new visit after the 12-week course ends |  | Automates an existing v5 rule Shown: Treatment step |  |
| System — Ecura brimonidine refill (cross-visit) |  | Shows: “Does your redness come back worse when the gel wears off?” a. No b. Yes | Single select | If b → brimonidine shown last; Yellow Flag | Physician review |  | NEW — needs physician approval Shown: Start of the treatment step for returning patients |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Metronidazole 0.75% gel — apply thin film twice daily to affected areas of face. 45 g. 2 refills.b) Metronidazole 1% cream — apply thin film once daily to affected areas. 30 g. 2 refills.c) Azelaic acid 15% gel (Finacea) — apply thin layer twice daily. 30 g. 2 refills.d) Ivermectin 1% cream (Soolantra) — apply once daily to affected areas. 30 g. 3 refills.e) Brimonidine 0.33% gel (Mirvaso) — for facial redness. Apply a pea-sized amount to the face once daily. 30 g. 2 refills. f) Doxycycline 40 mg modified-release capsule (generic Oracea) — for bumps and pimples; take with a topical option above. Take 1 capsule by mouth once daily on an empty stomach with a full glass of water. 30 capsules. 2 refills (12-week course). g) I prefer my clinician to choose | Single-select | Patient-facing reasons on each option: Metronidazole 0.75% gel — red bumps and pimples with normal to oily skin; the most widely used first choice Metronidazole 1% cream — red bumps with dry or sensitive skin; once daily Azelaic acid 15% gel — redness and bumps, non-antibiotic; also helps dark spots Ivermectin 1% cream — bumps; once daily with the lowest relapse rate (brand pricing may apply) Brimonidine 0.33% gel — persistent redness without many bumps; temporary, can rebound Doxycycline 40 mg (add-on) — moderate or severe bumps, or bumps not improved by a topical; always with a topical, 12-week course | Physician selection guidance (NEW — needs physician approval): Metronidazole gel (oily skin) or cream (dry or sensitive skin) by default for bumps Ivermectin for bump-predominant rosacea or relapse after metronidazole Azelaic acid when a non-antibiotic option is preferred or there is discoloration Brimonidine for persistent erythema without bumps; avoid with rebound history (hidden with depression, heart disease, or Raynaud’s) Add doxycycline 40 mg for moderate/severe bumps or topical failure (not with warfarin, pregnancy, TTC, or breastfeeding) Option f (doxycycline 40 mg) shown only if the patient reports bumps or pimples AND (moderate/severe OR a topical did not work); must be selected together with a topical (a–d) Doxycycline 40 mg: 12-week course; repeat courses require a new visit Brimonidine: Review Rx if depression, heart disease, or Raynaud’s is reported | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload a clear photo of the affected area |  | Upload | File Upload | Required |  | Clear photos help your clinician confirm the diagnosis. |  |  |

Medications — Rosacea
| Medication | Medication Information |
| Metronidazole 0.75% gel | What it is: A topical antibiotic and anti-inflammatory gel for rosacea bumps. How it works: Calms inflammation and reduces the red bumps and pustules of rosacea. Common side effects: Mild dryness, redness, or irritation. When to seek care: Worsening redness, swelling, or pain, eye pain or vision changes, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Metronidazole 1% cream | What it is: A topical antibiotic and anti-inflammatory cream for rosacea bumps (more moisturizing). How it works: Calms inflammation and reduces the red bumps and pustules of rosacea. Common side effects: Mild dryness or irritation. When to seek care: Worsening redness, swelling, or pain, eye pain or vision changes, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Azelaic acid 15% gel (Finacea) | What it is: A non-antibiotic gel that treats rosacea redness and bumps. How it works: Reduces inflammation and bacteria and helps even skin tone. Common side effects: Burning or stinging when starting, dryness. When to seek care: Worsening redness, swelling, or pain, eye pain or vision changes, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ivermectin 1% cream (Soolantra) | What it is: A cream that treats rosacea bumps by targeting skin mites (Demodex). How it works: Reduces Demodex mites and the inflammation they trigger; once daily with lower relapse rates. Common side effects: Burning, irritation, or dryness. When to seek care: Worsening redness, swelling, or pain, eye pain or vision changes, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Brimonidine 0.33% gel (Mirvaso) | What it is: A gel that temporarily reduces facial redness. How it works: Narrows small blood vessels in the skin; works within about 30 minutes for up to 12 hours. Common side effects: Redness that returns worse as it wears off (rebound), flushing, irritation. When to seek care: Redness that keeps rebounding worse, dizziness or fainting; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Doxycycline 40 mg modified-release capsule | What it is: A low-dose oral doxycycline for rosacea bumps (anti-inflammatory dose). How it works: At this dose it works as an anti-inflammatory rather than as an antibiotic. Common side effects: Nausea, upset stomach, sun sensitivity. When to seek care: Severe headache with blurred or double vision, severe sunburn, trouble swallowing or chest pain after a dose, or severe diarrhea; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Not for use during pregnancy or breastfeeding. |

End of Visit Summary — Rosacea
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with rosacea, a common chronic skin condition. Treatment focuses on reducing redness, bumps, and inflammation.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- Thickening of the skin on the nose (rhinophyma) can be treated with procedures a dermatologist offers. Your prescription can help the redness and bumps, but please also schedule a dermatology visit for the thickening.
- [Developer: Shown only when skin thickening is reported]
- If doxycycline is prescribed: take it with a full glass of water and stay upright for 30 minutes; take it 2 hours apart from antacids, iron, calcium, or dairy; use sunscreen; and seek urgent care for a severe headache with blurred or double vision.
- [Developer: Shown only when doxycycline is selected or available to the clinician]
What to Expect
- Improvement typically begins within 4-6 weeks of consistent treatment
- Full benefit may take 3-4 months
- Rosacea is a chronic condition — long-term maintenance treatment is often needed to prevent flares
- Identifying and avoiding your triggers is an important part of management
When to Seek Care
- Worsening redness, swelling, or pain
- Eye redness, pain, or vision changes — seek prompt evaluation
- No improvement after 8 weeks of consistent treatment
- Signs of medication reaction such as severe irritation or rash
General Education and Prevention Tips
- Identify and avoid your personal triggers (sun, heat, spicy foods, alcohol, wind)
- Use sunscreen SPF 30+ daily — sun exposure is a major rosacea trigger
- Use gentle, fragrance-free skincare products
- Avoid rubbing or scrubbing your face
- In cold or windy weather, protect your face with a scarf
- Use a broad-brimmed hat outdoors
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Scabies
Introduction — Scabies
Scabies is a contagious skin condition caused by a tiny mite that burrows into the skin, causing intense itching and a characteristic rash. The itching is often worse at night. Scabies spreads through prolonged skin-to-skin contact and can affect anyone.
Treatment includes topical medications such as permethrin 5% cream, which is the preferred treatment, or oral ivermectin for cases that do not respond to topical treatment. All close contacts and household members should be treated at the same time to prevent reinfestation.
If your symptoms sound consistent with scabies and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Scabies
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: oral ivermectin, spinosad 0.9% suspension Yellow Flag (e) → hide: oral ivermectin, spinosad 0.9% suspension If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “Do not apply to the nipple or areola; wash hands before nursing.” |  | Modification Permethrin is the preferred treatment in pregnancy. | No safe option remaining: PCP (OB/midwife) |
| System — prior Ecura scabies treatment in past 4 weeks (cross-visit) |  | Shows: “Do you have new burrows or new rash, or only itching?” a. Only itching b. New burrows or rash | Single select | If a → visit ends with advice (itching can last up to 4 weeks after successful treatment); no charge If b → second treatment allowed | Informational |  | NEW — needs physician approval Shown: Start of the CIF for returning patients |  |
| Which of these do you have? (Select all that apply) |  | a) Intense itching b) Itching that is worse at night c) A rash or small bumps d) Thin, wavy lines in the skin (burrows) e) None of the above | Multi select | Red Flag unless the patient has itching (a or b) AND a rash, bumps, or burrows (c or d) | Red Flags→ Reject |  | Inconsistent symptoms |  |
| Where are the rash or bumps located? (Select all that apply) |  | a) Between fingers or toes b) Wrists c) Armpits d) Waist or beltline e) Genitals f) Buttocks g) Breasts (in women) h) Other | Multi-select |  |  |  |  |  |
| How long have you had these symptoms? |  | a) Less than 1 weekb) 1 to 4 weeksc) More than 4 weeks | Single-select |  |  |  |  |  |
| Have you been in close contact with someone diagnosed with scabies? |  | a) Yesb) Noc) Not sure | Single-select |  |  |  |  |  |
|  | Does anyone you live with or are intimate with have itching? | a. Yes b. No | Single select | Informational | End of Visit Summary: everyone in the home should be treated at the same time; each person needs their own visit |  | NEW — needs physician approval Shown: Follow-up when close contact = Yes or Not sure |  |
| Do you have any of the following? (Select all that apply) |  | a) Thick, crusted skin patches (may indicate Norwegian/crusted scabies)  b) Widespread rash over much of the body  c) Fever (temperature of 100.4°F or greater)  d) Signs of skin infection such as pus or spreading rednesse) None of the above | Multi-select | If a,  b,  c or d → Red flag | Red Flags→ Reject |  | Severe symptomsCrusted scabies or signs of infection require in-person evaluation. |  |
| Do you have a weakened immune system? |  | a) Yesb) No | Single-select |  |  |  |  |  |
| What is your current weight? |  | Weight in pounds | Numeric entry | If less than 33 lb (15 kg) → Red Flag If 242 lb (110 kg) or more → Yellow Flag | If less than 33 lb → Reject System sets ivermectin tablets per dose by weight band (shown in option b); dispense = tablets per dose × 2 If 242 lb or more → Review Rx: ivermectin dose = 200 mcg/kg rounded to the nearest 3 mg Ivermectin option shows the patient’s exact tablets per dose and total from these weight bands; weight is captured with the engine height/weight standard |  | Weight needed for ivermectin dosing; safety not established under 15 kg |  |
| Are you taking any of the following? |  | a. Warfarin (Coumadin) b. None of the above | Single select | If a → Yellow Flag | If a → hide ivermectin (may increase warfarin effect) |  | Modification (drug interaction) |  |
| Have you tried any treatments for scabies? |  | a. Yes b. No | Single select | If a → follow-up questions (which treatment; how did it work) |  |  | NEW — needs physician approval (engine standard) Shown: After the warfarin question |  |
|  | Which treatment did you use? | a. Permethrin cream (Elimite) b. Ivermectin tablets c. An over-the-counter product (sulfur, tea tree oil, or similar) d. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” is asked for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” to past treatments |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Permethrin 5% cream — apply from neck to toes at bedtime. Leave on for 8-14 hours then rinse off. Repeat in 1 week. 60 g. 1 refill (for your repeat treatment in 1 week, if needed). Household members need their own visit.b) Ivermectin 3 mg tablets (oral). Take the number of tablets for your weight by mouth with food once, then take the same dose again 7 to 14 days later. Tablets per dose (about 200 mcg/kg): 33–53 lb: 1; 55–77 lb: 2; 79–110 lb: 3; 112–143 lb: 4; 145–174 lb: 5; 176–207 lb: 6; 209–240 lb: 7. Dispense 2 doses (tablets per dose × 2). 0 refills. c) Spinosad 0.9% topical suspension. Shake well. Apply to dry skin from the neck to the soles of the feet, covering all skin. Leave on for at least 6 hours (for example, overnight), then rinse off in the shower. Single application. Dispense 1 bottle (120 mL). 0 refills. d) I prefer my clinician to choose | Single-select | Patient-facing reasons on each option: Permethrin 5% cream — most people; the preferred treatment, including during pregnancy and breastfeeding Ivermectin tablets — a pill instead of a whole-body cream; easier if the rash is widespread or applying cream is hard Spinosad 0.9% — a single overnight application with no repeat; may be expensive | Physician selection guidance (NEW — needs physician approval): Permethrin by default Ivermectin when a topical is impractical (widespread rash, difficulty applying) or permethrin failed Spinosad when a single application is preferred and cost is acceptable | Your clinician will review your information before finalizing treatment. All household members and close contacts should be treated simultaneously. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Photo |  |  |  |  |  |  |  |  |


Medications — Scabies
| Medication | Medication Information |
| Permethrin 5% cream | What it is: A whole-body cream that kills scabies mites — the preferred treatment. How it works: Disrupts the mites’ nervous system, killing mites and eggs; a second application in 1 week catches any that hatch. Common side effects: Mild burning, stinging, or tingling; itching may get worse for 1–2 weeks even when treatment works. When to seek care: Rash spreading or worsening after 2–4 weeks, signs of skin infection (pus, spreading redness, fever), or a severe rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ivermectin 3 mg tablets (oral) | What it is: An oral antiparasitic tablet for scabies (off-label in the U.S.). How it works: Paralyzes and kills scabies mites; a second dose 7–14 days later kills newly hatched mites. Common side effects: Itching may briefly worsen; dizziness, nausea, or diarrhea. When to seek care: Rash spreading or worsening after 2–4 weeks, signs of skin infection (pus, spreading redness, fever), or a severe rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Take with food. |
| Spinosad 0.9% suspension | What it is: A single-application prescription treatment for scabies. How it works: Kills scabies mites by over-stimulating their nervous system. Common side effects: Skin irritation or dryness where applied. When to seek care: Rash spreading or worsening after 2–4 weeks, signs of skin infection (pus, spreading redness, fever), or a severe rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Scabies
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with scabies, a common and very treatable parasitic skin infection. Treatment is effective but requires treating all household members and close contacts at the same time to prevent reinfestation.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- Everyone in your home and any intimate partners should be treated at the same time, even without symptoms, to prevent passing scabies back and forth. Each person needs their own visit.
- [Developer: Shown only when someone at home or an intimate partner has itching]
- Do not apply to the nipple or areola, and wash your hands before nursing.
- [Developer: Shown only when the patient is breastfeeding]
What to Expect
- Itching may continue for 2-4 weeks after successful treatment as the immune system responds to the dead mites — this does not mean treatment failed
- Repeat treatment in 1 week as directed
- Wash all bedding, clothing, and towels used in the past 3 days in hot water
When to Seek Care
- Itching or rash spreading or worsening after 4 weeks of treatment
- Signs of skin infection such as pus, spreading redness, or fever
- Signs of medication reaction such as severe rash or swelling
General Education and Prevention Tips
- All household members and sexual contacts must be treated at the same time
- Wash all bedding, clothing, and towels in hot water and dry on high heat
- Seal unwashable items in plastic bags for at least 72 hours
- Avoid close skin contact until treatment is complete
- Do not use more medication than directed — itching after treatment is normal
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Seasonal Allergies
Introduction — Seasonal Allergies
Seasonal allergies, also known as allergic rhinitis or hay fever, occur when the immune system overreacts to airborne substances such as pollen, mold, or grass. Common symptoms include sneezing, runny nose, nasal congestion, itchy or watery eyes, and itchy throat.
Treatment includes antihistamines such as cetirizine, loratadine, or fexofenadine; nasal corticosteroid sprays such as fluticasone or mometasone; and antihistamine nasal sprays such as azelastine.
If your symptoms sound consistent with seasonal allergies and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Seasonal Allergies
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: fexofenadine, azelastine nasal spray, azelastine eye drops, azelastine/fluticasone nasal spray, levocetirizine, desloratadine If every treatment option is hidden → Reject (no safe option) |  | Modification | No safe option remaining: PCP (OB/midwife) |
| System — prior Ecura allergy prescription (cross-visit) |  | Shows: “How did [medication] work for you?” a. It cleared my symptoms b. It helped partly c. No change d. It caused side effects | Single select | If a → that option shown first (“Worked for you last time”) If b or c → shown last If d → greyed out | Shown to physician |  | NEW — needs physician approval Shown: Start of the CIF for returning patients |  |
| When do your symptoms typically occur? |  | a) During specific seasons (spring, summer, fall)b) Year-roundc) After exposure to specific triggers (grass, pollen, mold)d) I'm not sure | Multi-select |  |  |  |  |  |
| Which symptoms are you experiencing? (Select all that apply) |  | a) Sneezing b) Runny nose (clear or white discharge) c) Nasal congestion d) Itchy nose or throat e) Itchy, watery, or red eyes f) Ear fullness or popping g) Fatigue h) None of the above | Multi-select | If h → Red Flag (replaces the separate yes/no question) | Red Flags → Reject |  |  |  |
| How long have you been experiencing these symptoms? |  | a) This is new (less than 2 weeks)b) A few weeks to monthsc) Recurs every year or most years | Single-select |  |  |  |  |  |
| Do you have any of the following? (Select all that apply) |  | a) Fever (temperature of 100.4°F or greater)a) Fever (temperature of 100.4°F or greater) b) Thick yellow or green nasal discharge c) Facial pain or pressure (may suggest sinus infection) d) Struggling to breathe or speak in full sentences e) None of the above | Multi-select | If a, b, or c → Red Flag (possible sinus infection) If d → Red Flag (ER) Wheezing is now assessed by the asthma questions (asthma) or the wheeze follow-up (no asthma), so a patient with well-controlled asthma isn’t rejected for mild wheeze | Red Flags→ Reject |  | Inconsistent symptoms  a-c: These symptoms may suggest a sinus infection rather than allergies. Your clinician will review  d: Difficulty breathing or wheezing requires in-person evaluation | a–c: PCP d: ER / 911 |
| Have you been diagnosed with asthma? |  | a) Yesb) No | Single-select | If a → asthma-control follow-ups (past 4 weeks; wheezing now; rescue inhaler response) If b → “Do you wheeze or feel short of breath with your allergies?” (Yes → Red Flag) |  |  |  |  |
|  | In the past 4 weeks, have you had any of the following? | a. Asthma symptoms (wheeze, cough, chest tightness, or shortness of breath) more than twice a week b. Waking at night from asthma c. Needing your rescue inhaler more than twice a week (not counting before exercise) d. Asthma limiting your activities e. None of the above | Multi select | Asthma control (GINA): count of a–d 3–4 → Red Flag (uncontrolled asthma) 1–2 → Yellow Flag (partly controlled) + End of Visit Summary asthma follow-up note | 3–4 → Reject (PCP within a few days) |  | NEW — needs physician approval Shown: Follow-up when “Have you been diagnosed with asthma?” = Yes | PCP |
|  | Are you wheezing or short of breath right now? | a. Yes b. No | Single select | If a → rescue-inhaler follow-up |  |  | NEW — needs physician approval Shown: Follow-up when asthma = Yes |  |
|  | Does your rescue inhaler (such as albuterol) relieve it? | a. Yes, fully b. Partly, or only for a short time c. No, or I don’t have a rescue inhaler | Single select | If b or c → Red Flag If a → Yellow Flag | b or c → Reject (urgent care today) |  | NEW — needs physician approval Shown: Follow-up when wheezing or short of breath right now = Yes | Urgent Care (911 if severe) |
|  | Do you wheeze or feel short of breath with your allergies? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Have you been diagnosed with asthma?” = No and cough or chest symptoms are reported | PCP (911 if severe) |
| Do you have any of these eye symptoms? Select all that apply |  | a. Eye pain b. Sensitivity to light c. Changes in vision d. Redness in only one eye e. None of the above | Multi select | If a, b, c or d → Red Flag | Red Flags → Reject |  | Severe symptoms (r/o keratitis, iritis, acute glaucoma) | Urgent Care |
| Are you currently taking, or have you tried, any allergy or nasal medications? |  | a) Yesb) No | Single-select | If a → Yellow Flag (was “Soft flag”) and follow-up questions (which ones; how did they work) |  |  |  |  |
|  | List medications |  | Replaced by the structured list below |  |  |  |  |  |
|  | Which ones? | a. Cetirizine (Zyrtec) b. Loratadine (Claritin) c. Fexofenadine (Allegra) d. Levocetirizine (Xyzal) e. Desloratadine (Clarinex) f. Fluticasone (Flonase) g. Mometasone (Nasonex) h. Triamcinolone (Nasacort) i. Azelastine nasal spray (Astepro) j. Olopatadine eye drops (Pataday) k. Diphenhydramine (Benadryl) l. A decongestant (Sudafed or similar) m. Other — type the name | Multi select | Engine standard: “How did [medication] work for you?” for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out, including combination sprays that contain it (Flonase or Astepro → Dymista) |  | Engine standard (all CIFs) Shown: Replaces the free-text “List medications” follow-up |  |
| Do you have any of the following? (Select all that apply) |  | a) Glaucoma b) Urinary retention or enlarged prostate c) Kidney disease d) None of the above | Multi-select | If a → Yellow Flag; hide ipratropium (can raise eye pressure) If b → Yellow Flag; hide ipratropium (can worsen urinary retention) If c → Yellow Flag; hide levocetirizine (avoid in severe kidney disease); clinician may lower the cetirizine dose | Replaces the previous rule that greyed out all oral antihistamines and steroid sprays — non-drowsy antihistamines and steroid sprays stay available |  | Modification |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | Non-drowsy oral antihistamine:a) Cetirizine 10 mg — take 1 tablet once daily. 30 tablets. 3 refills.b) Loratadine 10 mg — take 1 tablet once daily. 30 tablets. 3 refills.c) Fexofenadine 180 mg — take 1 tablet once daily. 30 tablets. 3 refills.Nasal corticosteroid spray (preferred for nasal congestion):d) Fluticasone propionate 50 mcg nasal spray — 2 sprays in each nostril once daily. 1 bottle (120 doses). 3 refills.e) Mometasone furoate 50 mcg nasal spray — 2 sprays in each nostril once daily. 1 bottle (120 doses). 3 refills.Antihistamine nasal spray:f) Azelastine 0.1% nasal spray — 1-2 sprays per nostril twice daily. 1 bottle. 3 refills.g) Olopatadine 0.2% ophthalmic solution (for itchy, watery eyes) — instill 1 drop in each affected eye once daily. 1 bottle (2.5 mL). 3 refills. h) Azelastine 0.05% ophthalmic solution (itchy eyes) — instill 1 drop in each affected eye twice daily. 1 bottle (6 mL). 3 refills. i) Cromolyn sodium 4% ophthalmic solution (itchy eyes) — instill 1–2 drops in each affected eye 4 times daily. 1 bottle (10 mL). 3 refills. j) Azelastine 137 mcg / fluticasone 50 mcg nasal spray (generic Dymista) — 1 spray in each nostril twice daily. 1 bottle (23 g). 3 refills. k) Ipratropium 0.03% nasal spray (runny nose) — 2 sprays in each nostril 2–3 times daily. 1 bottle (30 mL). 3 refills. l) Levocetirizine 5 mg — take 1 tablet by mouth once daily in the evening. 30 tablets. 3 refills. m) Desloratadine 5 mg — take 1 tablet by mouth once daily. 30 tablets. 3 refills. n) I prefer my clinician to choose | Up to one from each group: oral antihistamine, nasal spray, eye drop | Patient-facing reasons on each option: Cetirizine — strong, fast relief; a few people feel slightly drowsy Loratadine — staying fully alert; rarely drowsy Fexofenadine — sensitive to drowsiness; take with water, not juice Levocetirizine — if cetirizine worked but caused slight drowsiness; taken at night Desloratadine — non-drowsy if loratadine only partly helped Fluticasone — stuffy nose; most effective for congestion with daily use Mometasone — congestion, if fluticasone irritated the nose Azelastine nasal — fast relief of sneezing, itching, runny nose; can be used as needed Azelastine/fluticasone — moderate to severe symptoms; the most effective single spray Ipratropium — constantly dripping, watery nose not controlled by other sprays Olopatadine eye drops — all-day relief with one drop a day Azelastine eye drops — quick relief within minutes Cromolyn eye drops — gentle prevention with regular use; an option in pregnancy | Physician selection guidance (NEW — needs physician approval): Congestion-predominant → steroid spray (fluticasone or mometasone) Sneezing, itch, runny nose → oral antihistamine (loratadine or fexofenadine if alertness matters) Moderate to severe or mixed symptoms → azelastine/fluticasone Watery rhinorrhea not controlled → ipratropium Eye symptoms → olopatadine (cromolyn in pregnancy) | Your clinician will review your information before finalizing treatment. Patients can select one oral antihistamine and/or one nasal spray. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |


Medications — Seasonal Allergies
| Medication | Medication Information |
| Cetirizine 10 mg | What it is: A once-daily antihistamine (cetirizine). How it works: Blocks histamine, the chemical that causes sneezing, itching, and a runny nose. Common side effects: Mild drowsiness in some people, dry mouth, headache. When to seek care: Difficulty breathing or wheezing, fever or facial pain, or a severe reaction; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Loratadine 10 mg | What it is: A once-daily non-drowsy antihistamine (loratadine). How it works: Blocks histamine, the chemical that causes sneezing, itching, and a runny nose. Common side effects: Headache, dry mouth; drowsiness is rare. When to seek care: Difficulty breathing or wheezing, fever or facial pain, or a severe reaction; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Fexofenadine 180 mg | What it is: A once-daily non-drowsy antihistamine (fexofenadine). How it works: Blocks histamine, the chemical that causes sneezing, itching, and a runny nose. Common side effects: Headache, nausea; take with water, not fruit juice. When to seek care: Difficulty breathing or wheezing, fever or facial pain, or a severe reaction; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Levocetirizine 5 mg | What it is: A once-daily antihistamine taken in the evening (levocetirizine). How it works: Blocks histamine, the chemical that causes sneezing, itching, and a runny nose. Common side effects: Mild drowsiness, dry mouth. When to seek care: Difficulty breathing or wheezing, fever or facial pain, or a severe reaction; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Desloratadine 5 mg | What it is: A once-daily non-drowsy antihistamine (desloratadine). How it works: Blocks histamine, the chemical that causes sneezing, itching, and a runny nose. Common side effects: Headache, dry mouth, tiredness. When to seek care: Difficulty breathing or wheezing, fever or facial pain, or a severe reaction; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Fluticasone 50 mcg nasal spray / Mometasone 50 mcg nasal spray | What it is: A steroid nasal spray for allergy congestion. How it works: Calms inflammation inside the nose; works best with daily use for 1–2 weeks. Common side effects: Mild nasal irritation, occasional nosebleed, headache. When to seek care: Frequent nosebleeds, nasal sores, or vision changes; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Azelastine 0.1% nasal spray | What it is: An antihistamine nasal spray. How it works: Blocks histamine directly in the nose; works within minutes. Common side effects: Bitter taste, mild drowsiness, nasal irritation. When to seek care: Difficulty breathing or wheezing, fever or facial pain, or a severe reaction; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Azelastine / fluticasone nasal spray (generic Dymista) | What it is: A combination antihistamine and steroid nasal spray. How it works: Blocks histamine and calms nasal inflammation together, treating congestion, sneezing, and itching. Common side effects: Bitter taste, nosebleeds, headache. When to seek care: Frequent nosebleeds, nasal sores, or vision changes; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ipratropium 0.03% nasal spray | What it is: A nasal spray that dries a runny nose. How it works: Blocks the nerve signals that make the nose produce watery mucus. Common side effects: Nasal dryness, nosebleeds. When to seek care: Eye pain or blurred vision, trouble urinating; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Olopatadine 0.2% eye drops | What it is: An antihistamine eye drop. How it works: Blocks histamine in the eye for up to 24 hours. Common side effects: Mild stinging, headache. Remove contact lenses before use; wait 10 minutes to reinsert. When to seek care: Eye pain, vision changes, or worsening redness; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Azelastine 0.05% eye drops | What it is: An antihistamine eye drop. How it works: Blocks histamine in the eye, relieving itch within minutes. Common side effects: Brief stinging, bitter taste. When to seek care: Eye pain, vision changes, or worsening redness; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Cromolyn 4% eye drops | What it is: A gentle anti-allergy eye drop (mast-cell stabilizer). How it works: Prevents allergy cells in the eye from releasing histamine; works best used regularly. Common side effects: Mild stinging. When to seek care: Eye pain, vision changes, or worsening redness; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary — Seasonal Allergies
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with seasonal allergies (allergic rhinitis). Treatment focuses on relieving nasal symptoms, eye symptoms, and improving your quality of life during allergy season.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- Allergies can make asthma worse. Please follow up with your primary care provider about your asthma control in the next few weeks. A steroid nasal spray can also help allergy-triggered asthma. If your rescue inhaler stops working or you struggle to breathe, call 911.
- [Developer: Shown only when asthma is partly controlled or the patient is wheezing now (relieved by the inhaler) (NEW — needs physician approval)]
What to Expect
- Antihistamines typically begin working within 1-2 hours
- Nasal corticosteroid sprays take 1-2 weeks of daily use to reach full effect — do not stop after a few days
- Using both an antihistamine and a nasal spray together often provides better symptom control than either alone
- Symptoms typically return when medication is stopped during allergy season
When to Seek Care
- Difficulty breathing or wheezing — seek emergency care
- High fever or symptoms suggesting a sinus or ear infection
- Severe or unusual symptoms that are not improving with treatment
- Signs of medication reaction such as rash, swelling, or difficulty breathing
General Education and Prevention Tips
- Stay indoors on high pollen count days when possible
- Keep windows closed during peak pollen season
- Shower after spending time outdoors to remove pollen
- Use air conditioning and air purifiers with HEPA filters
- Change outdoor clothing after coming inside
- Wear sunglasses outdoors to protect your eyes
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Shingles (Herpes Zoster)
Introduction – Shingles
Shingles is a viral infection caused by reactivation of the chickenpox virus. It typically presents as a painful rash or blisters on one side of the body and may be associated with burning, tingling, or sensitivity.
At Ecura Health, we treat mild to moderate shingles using medications such as oral antivirals, such as valacyclovir, which help reduce the severity and duration of symptoms when started early. If your symptoms sound consistent with shingles and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire – Shingles
| Main Question | Follow Up Question | Response Options | Question Type | Clinical Logic | Backend logic | Patient Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow-up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Yellow Flag (e) → hide: famciclovir If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “If you have a sore on your breast, don’t nurse or feed pumped milk from that side until it has healed. Cover other sores and wash your hands before handling your baby.” |  | Pregnancy Modification | b or c: Urgent Care |
| When did your symptoms start? |  | a) Within the past 72 hours  b) 3 to 5 days ago  c) More than 5 days ago | Single select | If c → red flag | Red Flags→ Reject |  | OOS Treatment is most effective when started with 72 hours |  |
|  | When did the rash itself first appear? | a. Within the past 72 hours b. 3 to 5 days ago | Single select | If b → Yellow Flag | Physician review: antivirals work best within 72 hours |  | NEW — needs physician approval Shown: Follow-up when symptoms started 3 to 5 days ago (pain may precede rash) |  |
| Where is the rash located? |  | a) One side of the body b) One side of the face c) Both sides of the body d) No rash yet | Single select | If c or d → Red Flag If b → eye and nose follow-up questions | Red Flags→ Reject |  | Inconsistent symptoms |  |
| What symptoms are you experiencing? |  | a) Pain b) Burning c) Tingling d) Blisters or rash e) Itching f) None of the above | Multi select | If f → Red Flag If a → pain rating (0–10), information only — shingles pain is typically severe | Red Flags→ Reject |  | Inconsistent symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | Information only (no flag) | Shown to the physician |  | NEW — needs physician approval Shown: Follow-up when “Pain” is selected |  |
| Are your symptoms getting worse? |  | a) Yes  b) No | Single select | If a → Red Flag (“severe” removed — pain severity is captured by the 0–10 rating, information only) | Red Flags→ Reject |  | Severe symptoms |  |
| Do you have a rash near or involving your eye? |  | a) Yes b) No | Single select | If a → red flag | Red Flags→ Reject |  | Severe symptoms Herpes zoster ophthalmicus risk | Now shown when “One side of the face” is selected |
|  | Is the rash on the tip or side of your nose? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when the rash is on the face | ER / same-day eye care |
| Do you have any of the following? |  | a) Fever (temperature of 100.4°F or greater)  b) Severe headache  c) Weakness on one side  d) None | Multi select | If a, b, or c → red flag | Red Flags→ Reject |  | Severe symptoms |  |
| Do you have any of the following conditions? |  | a) HIV/AIDS  b) Cancer or chemotherapy  c) Organ transplant  d) Immunosuppressive medications  e) None | Multi select | If a, b, c, or d → red flag | Red Flags→ Reject |  | Severe conditions |  |
| Do you have kidney disease? |  | a. Yes b. No c. Not sure | Single select | If a or c → Yellow Flag | Physician review: antiviral dose may need adjustment for kidney function End of Visit Summary adds hydration and warning signs (confusion, unusual sleepiness, much less urine) |  | NEW — needs physician approval Shown: After the immune-system question |  |
| Have you tried any treatments for this rash? |  | a. Yes b. No | Single select | If a → follow-up questions (which treatment; how did it work) |  |  | NEW — needs physician approval (engine standard) Shown: After the kidney question |  |
|  | Which treatment did you use? | a. Over-the-counter pain relievers (ibuprofen, acetaminophen) b. A lidocaine cream or patch c. Calamine lotion or cool compresses d. Valacyclovir (Valtrex) e. Acyclovir f. Famciclovir (Famvir) g. Other — type the name | Multi select | Engine standard: “How did [treatment] work for you?” for each one selected | No change or helped partly → matching option shown last Side effects → matching option greyed out |  | Engine standard (all CIFs) Shown: Follow-up when “Yes” to past treatments |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a.Valacyclovir 1 gram. Take 1 tablet by mouth three times a day for 7 days. Dispense 21 tablets. 0 refills.  b.Acyclovir 800mg. take 800 mg by mouth five times daily for 7 days. Dispense 35 tablets. 0 refills.  c. Famciclovir 500mg. Take 500 mg by mouth three times daily for 7 days. 21 tablets. 0 refills. | Single select | Patient-facing reasons on each option: Valacyclovir 1 g — most people; the fewest doses (3 a day) and strong results when started early Acyclovir 800 mg — the lowest cost, if taking it 5 times a day works Famciclovir 500 mg — a three-times-a-day alternative if valacyclovir can’t be taken | Physician selection guidance (NEW — needs physician approval): Valacyclovir by default Acyclovir when cost is the priority and 5-times-daily dosing is acceptable Famciclovir as an alternative (not while breastfeeding) Kidney disease → adjust the dose for kidney function |  |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Photo |  |  |  |  |  |  |  |  |










Medication –Shingles
| Medications | Medication Information |
| Valacyclovir 1 g | What it is: An antiviral tablet for shingles (valacyclovir). How it works: Slows the shingles virus from multiplying, reducing pain, rash severity, and duration — best started within 72 hours. Common side effects: Headache, nausea, stomach discomfort. Drink plenty of fluids. When to seek care: Rash spreading near the eye, vision changes, confusion, severe headache, weakness, or much less urine than usual; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Acyclovir 800 mg | What it is: An antiviral tablet for shingles (acyclovir). How it works: Stops the shingles virus from multiplying, reducing symptoms and speeding healing. Common side effects: Nausea, diarrhea, headache. Drink plenty of fluids. When to seek care: Rash spreading near the eye, vision changes, confusion, severe headache, weakness, or much less urine than usual; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Famciclovir 500 mg | What it is: An antiviral tablet for shingles (famciclovir). How it works: Limits the shingles virus from multiplying, reducing symptom severity. Common side effects: Headache, nausea, tiredness. When to seek care: Rash spreading near the eye, vision changes, confusion, severe headache, weakness, or much less urine than usual; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |


End of Visit Summary – Shingles

Thank you for taking a moment to share your health information.

Your symptoms are consistent with mild to moderate shingles, a viral infection caused by reactivation of the chickenpox virus. It typically presents as a painful rash or blisters on one side of the body and may be associated with burning, tingling, or sensitivity.
Personalized Notes (shown only when they apply)
If you have a sore on your breast, don’t nurse or feed pumped milk from that side until it has healed. Cover other sores and wash your hands before handling your baby.
[Developer: Shown only when the patient is breastfeeding]
Because of your kidney health, your clinician may adjust your antiviral dose. Drink plenty of fluids while taking it, and seek care for confusion, unusual sleepiness, or much less urine than usual.
[Developer: Shown only when the patient has kidney disease or is not sure (NEW — needs physician approval)]

What to Expect

With treatment, symptoms typically begin to improve within a few days. The rash may take 2 to 4 weeks to fully heal. Pain and sensitivity may persist even after the rash resolves.

Starting antiviral medication early can help reduce the severity and duration of symptoms.

When to Seek Care

- Seek medical care if you experience:
- Rash near or involving the eyes
- Severe or worsening pain
- New weakness or neurological symptoms
- Spreading or worsening rash
- Fever or signs of infection


General Education
- Keep the affected area clean and dry
- Avoid scratching or picking at the rash
- Wear loose clothing to reduce irritation
- Use cool compresses to help soothe discomfort
- The rash can form blisters that eventually crust over and heal
- Can spread to others as chickenpox if they have not had prior exposure

Prevention Tips
- Avoid direct contact with the rash until it has fully crusted
- Keep the rash covered when possible
- Wash hands frequently
- Avoid contact with pregnant individuals, infants, or those with weakened immune systems
- Consider vaccination with Shingles vaccine if appropriate in the future

Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.







# Smoking Cessation
Introduction — Smoking Cessation
Quitting smoking is one of the most impactful steps you can take for your long-term health. Nicotine dependence makes quitting difficult, but effective prescription medications can significantly increase your chances of success.
Treatment options include nicotine replacement therapies, bupropion (Wellbutrin/Zyban) — a prescription non-nicotine medication — and varenicline (Chantix) — the most effective prescription medication for smoking cessation.
If you are ready to quit smoking and would like prescription support, answer a few questions to see if treatment is right for you.
Questionnaire — Smoking Cessation
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Yellow Flag (e) → hide: varenicline, bupropion SR If every treatment option is hidden → Reject (no safe option) |  | Pregnancy Modification | b or c: PCP (OB/midwife) |
| System — Ecura smoking-cessation refill (cross-visit) |  | Shows: “Have you quit or cut down?” and “Since starting, have you had changes in mood or sleep, or thoughts of harming yourself?” a. No changes b. Mood or sleep changes c. Thoughts of harming myself | Single select | If b → Yellow Flag If c → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Start of the CIF for refills | PCP (988) |
| Do you currently use any tobacco or nicotine products? (Select all that apply) |  | a.Cigarettes  b.Cigars / cigarillos  c.Pipe tobacco  d.Smokeless tobacco (chew, snuff, snus)  e.E-cigarettes / vapes  f.Nicotine pouches  g.None — I am a former user | multi-select | If a→follow up question  If g → Red flag | Red Flags→ Reject |  | OOS The platform treats current smokers. |  |
|  | How many cigarettes do you smoke per day? | a) 1-10 cigarettes b) 11-20 cigarettes c) More than 20 cigarettes | Single-select | Sets the patch strength together with time to first cigarette (see treatment row) |  |  |  |  |
|  | How soon after waking do you smoke your first cigarette or use nicotine? | a) Within 30 minutes b) More than 30 minutes | Single-select | Asked of anyone currently using nicotine (cigarettes, vapes, pouches, and others) Sets gum and lozenge strength: a → 4 mg; b → 2 mg (CDC / product labeling) Also used for patch strength (a → 21 mg) |  |  |  |  |
| How many years have you been smoking or using tobacco regularly? (Select one) |  | a.Less than 1 year  b.1–5 years  c.6–10 years  d.11–20 years  e.More than 20 years | Single select |  |  |  |  |  |
| How motivated are you to quit? |  | a) Ready to quit now b) Thinking about quitting c) Not sure | Single-select | If c → red flag | Red Flags→ Reject |  | OOS |  |
| Have you tried to quit before? |  | a) Yes b) No | Single-select | If a → go to follow up question |  |  |  |  |
|  | Which methods have you used? | a) Nicotine patch b) Nicotine gum or lozenge c) Nicotine nasal spray or inhaler d) Varenicline (Chantix) e) Bupropion (Wellbutrin or Zyban) f) Behavioral counseling or a support group g) A quitline (1-800-QUIT-NOW) h) A mobile app or text program i) Cold turkey (no aids) j) Other — type the name | multiselect | Engine standard: “How did [method] work for you?” for each one selected |  |  |  |  |
|  | How did _______ work for you. | a) It helped me quit b) It helped partly c) No change d) It caused side effects | Single select | Engine standard: no change or helped partly → matching option shown last; side effects → greyed out |  |  |  |  |
| Do you have any of the following? (Select all that apply) |  | a) History of seizures or a seizure disorder b) Eating disorder (anorexia or bulimia) c) Bipolar disorder or psychosis d) Severe liver disease or cirrhosis e) Stage 4 or 5 kidney disease, or on dialysis f) Currently taking an MAO inhibitor g) None of the above | Multi-select | If a, d, or e → Red Flag If b, c, or f → Yellow Flag (bupropion hidden) — options re-lettered | Red flag→reject    Yellow flag→ gray out bupropion |  | Serious conditions     Modification | a, d, e: PCP |
| Have you had serious mood or behavior changes (such as depression, agitation, or thoughts of self-harm) while taking varenicline (Chantix)? |  | a) Yes b) No c) I’ve never taken it | Single select | If a →red flag | Red Flags→ Reject |  | Severe condition |  |
| Are you currently taking medication for any of the following? (Select all that apply) |  | a) Depression b) Anxiety c) Another psychiatric condition d) None of the above | Multi select | If a, b, or c → Yellow Flag (review interactions; was “Soft flag”) If a → PHQ-2; if b → GAD-2 (3 or more → Red Flag) |  |  | Review Rx |  |
|  | Over the last 2 weeks, how often have you been bothered by having little interest or pleasure in doing things? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | Scored 0–3; added to the next question |  |  | NEW — needs physician approval Shown: Follow-up when “Depression” is selected in the mental-health medication question |  |
|  | Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | If the two PHQ-2 scores add up to 3 or more → Red Flag | Red Flags → Reject System totals the two answers (0–6) and shows the score in the physician dashboard: tool, total, positive/negative, and each answer with its points; the score is also saved in the visit record and interview path |  | NEW — needs physician approval Shown: Follow-up when “Depression” is selected in the mental-health medication question | PCP (988 if thoughts of self-harm) |
|  | Over the last 2 weeks, how often have you been bothered by feeling nervous, anxious, or on edge? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | Scored 0–3; added to the next question |  |  | NEW — needs physician approval Shown: Follow-up when “Anxiety” is selected in the mental-health medication question |  |
|  | Over the last 2 weeks, how often have you been bothered by not being able to stop or control worrying? | a. Not at all (0) b. Several days (1) c. More than half the days (2) d. Nearly every day (3) | Single select | If the two GAD-2 scores add up to 3 or more → Red Flag | Red Flags → Reject System totals the two answers (0–6) and shows the score in the physician dashboard: tool, total, positive/negative, and each answer with its points; the score is also saved in the visit record and interview path |  | NEW — needs physician approval Shown: Follow-up when “Anxiety” is selected in the mental-health medication question | PCP (988 if thoughts of self-harm) |
|  | You listed bupropion (Wellbutrin). Are you currently taking it? | a. Yes b. No | Single select (consistency check) | If a → hide bupropion SR | Duplicate bupropion is not prescribed |  | NEW — needs physician approval Shown: Shown when bupropion is on the medication list |  |
| Do you have a heart attack, unstable angina, or serious heart rhythm problem in the past 2 weeks |  | a.yes b.no | Single select | If a→red flag | Red flag→reject |  | Serious Condition A recent acute coronary event within 2 weeks signals hemodynamic instability.These patients need active cardiology management and should not begin pharmacotherapy through an asynchronous platform |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text |  |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Varenicline 0.5 mg tablet. Days 1–3: 1 tablet once daily. Days 4–7: 1 tablet twice daily. Dispense 11 tablets. 0 refills. Varenicline 1 mg tablet. Starting day 8: 1 tablet twice daily. Dispense 56 tablets. 2 refills.  b) Bupropion SR 150 mg — Start 1-2 weeks before quit date. Week 1: 150 mg once daily. Week 2+: 150 mg twice daily. Continue for 7-12 weeks. 30 tablets. 2 refills.  c.Nicotine transdermal patch (various strengths: 7 mg, 14 mg, 21 mg) Sig: Apply 1 patch to clean, dry skin once daily. Rotate application sites. Remove after 24 hours. Dispense: 28 patches Refills: 0   d.Nicotine polacrilex gum (2 mg or 4 mg) Sig: Chew 1 piece every 1 to 2 hours as needed for cravings using chew-and-park method. Max 24 pieces per day. Dispense: 100 pieces Refills: 0 e.Nicotine lozenge (2 mg or 4 mg) Sig: Dissolve 1 lozenge in mouth every 1 to 2 hours as needed. Do not chew or swallow. Max 20 lozenges per day. Dispense: 100 lozenges Refills: 0    f) I prefer my clinician to choose | Single-select | Strength set automatically (NEW — needs physician approval): Gum and lozenge: first cigarette or nicotine within 30 minutes of waking → 4 mg; otherwise → 2 mg (CDC / product labeling; replaces the cigarettes-per-day rule for gum) Patch: more than 10 cigarettes a day, or first cigarette within 30 minutes of waking → 21 mg; otherwise → 14 mg (patch labeling; 7 mg is the final taper step, replacing the previous 1–10 → 7 mg rule) Patient-facing reasons: varenicline — highest chance of quitting; bupropion — non-nicotine, helpful with depression; patch — steady all-day control; gum — sudden or breakthrough cravings; lozenge — discreet as-needed option | Physician selection guidance (NEW — needs physician approval): Varenicline by default if no contraindication Bupropion when varenicline isn’t suitable or with co-existing depression (not with seizures, eating disorder, bipolar/psychosis, MAO inhibitors) Nicotine replacement when prescription medication isn’t suitable, or by preference         Varenicline is sent as 2 separate prescriptions (0.5 mg tablets and 1 mg tablets). | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |

Medications — Smoking Cessation
| Medication | Medication Information |
| Varenicline (Chantix) | What it is: A non-nicotine prescription medication — the most effective quit-smoking medicine. How it works: Partly activates the brain’s nicotine receptors to ease cravings and withdrawal, and blocks the reward from smoking. Common side effects: Nausea (take with food and water), vivid dreams, trouble sleeping, headache. When to seek care: Mood changes, agitation, unusual behavior, or thoughts of self-harm (call or text 988); seizures; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Bupropion SR 150 mg | What it is: A non-nicotine prescription medication (bupropion) that also treats depression. How it works: Affects brain chemicals involved in nicotine craving and withdrawal. Common side effects: Dry mouth, trouble sleeping (take the second dose by mid-afternoon), headache, agitation. When to seek care: Seizures, severe agitation, mood changes, or thoughts of self-harm (call or text 988); Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Nicotine patch | What it is: A skin patch that releases a steady dose of nicotine all day. How it works: Lowers withdrawal symptoms and cravings by replacing some of the nicotine from cigarettes, without the smoke. Common side effects: Skin irritation, redness, or itching where applied; vivid dreams (remove at bedtime if needed). When to seek care: Do not smoke while using it; seek care for a fast or irregular heartbeat, severe dizziness, or signs of too much nicotine (nausea, vomiting, sweating); Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Nicotine gum | What it is: A nicotine gum used as needed for cravings. How it works: Lowers withdrawal symptoms and cravings by replacing some of the nicotine from cigarettes, without the smoke. Chew until it tingles, then park it between cheek and gum. Common side effects: Mouth irritation, hiccups, jaw discomfort. Don’t eat or drink 15 minutes before or during use. When to seek care: Do not smoke while using it; seek care for a fast or irregular heartbeat, severe dizziness, or signs of too much nicotine (nausea, vomiting, sweating); Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Nicotine lozenge | What it is: A nicotine lozenge used as needed for cravings. How it works: Lowers withdrawal symptoms and cravings by replacing some of the nicotine from cigarettes, without the smoke. Let it dissolve slowly; don’t chew or swallow it. Common side effects: Throat irritation, nausea, hiccups. Don’t eat or drink 15 minutes before or during use. When to seek care: Do not smoke while using it; seek care for a fast or irregular heartbeat, severe dizziness, or signs of too much nicotine (nausea, vomiting, sweating); Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Smoking Cessation
Thank you for taking a moment to share your health information with us.
Based on your responses, you may be a good candidate for prescription smoking cessation treatment. Quitting smoking is one of the most important steps you can take for your long-term health.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- Since you’re still deciding, pick a quit date within the next 2–4 weeks and start your medication as directed before that date. Free coaching at 1-800-QUIT-NOW can help you prepare.
- [Developer: Shown only when the patient is thinking about quitting (NEW — needs physician approval)]
What to Expect
- Medication significantly increases your chances of quitting
- Cravings typically peak in the first 1-2 weeks and gradually decrease
- Combining medication with behavioral support improves success rates
- If you slip and smoke, do not give up — many people need multiple attempts before quitting permanently
When to Seek Care
- Significant mood changes, agitation, or thoughts of self-harm
- Seizures (do not take bupropion if you have a seizure disorder)
- Severe allergic reaction such as rash, swelling, or difficulty breathing
- Severe nausea preventing medication use
General Education and Prevention Tips
- Set a firm quit date and stick to it
- Tell friends and family you are quitting so they can support you
- Identify your smoking triggers and make a plan for each one
- Keep your hands busy with alternatives such as sugarless gum, straws, or fidget tools
- Call 1-800-QUIT-NOW for free telephone counseling to support your quit attempt
- Download a quit-tracking app to celebrate milestones
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.
# Swimmer's Ear (Otitis Externa)
Introduction — Swimmer's Ear
Swimmer's ear is an infection of the outer ear canal, typically caused by bacteria that thrive in a warm, moist environment. Despite its name, swimmer's ear can occur without swimming and may result from excessive ear cleaning, hearing aid use, or minor injuries to the ear canal.
Treatment includes prescription ear drops containing ciprofloxacin (antibiotic), ciprofloxacin/dexamethasone (antibiotic + steroid combination), or ofloxacin (antibiotic) which are applied directly into the ear canal.
If your symptoms sound consistent with swimmer's ear and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Swimmer's Ear
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Green Flag (eligible; no pregnant / possibly pregnant restriction) If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). |  |  |  |  |
| Which ear is affected? (Select one) |  | a.Left ear  b.Right ear  c.Both ears | Single select. |  |  |  |  |  |
| Which symptoms are you experiencing? (Select all that apply) |  | a) Ear pain (especially when pulling on the outer ear or pushing the ear canal)  b) Itching inside the ear canal  c) Discharge or drainage  d) Feeling of fullness in the ear  e) Mild hearing loss  f) Redness of the outer ear  g)none of the above | Multi-select | If g → Red flag | Red Flags→ Reject |  | Inconsistent symptoms |  |
|  | How would you rate your pain? (0 = no pain, 10 = worst pain imaginable) | 0 (no pain) through 10 (worst pain imaginable) — 11 number buttons | Single select (0–10 scale) | If 9 or 10 → Red Flag If 7 or 8 → Yellow Flag | 9–10 → Reject; 7–8 → physician review; 0–6 → continue |  | NEW — needs physician approval Shown: Follow-up when “Ear pain” is selected (replaces the mild/moderate/severe pain question) | Urgent Care |
|  | Is fluid or pus draining from your ear? | a. Yes b. No | Single select | If a → Yellow Flag (possible eardrum hole — physician review) | All offered ear drops (fluoroquinolones) are safe with a possible perforation |  | NEW — needs physician approval Shown: Follow-up when “Discharge or drainage” is selected |  |
| When did your symptoms start? (Select one) |  | a.Within the past 48 hours  b.3–7 days ago  c.1–2 weeks ago  d.2–3 weeks ago  e.More than 3 weeks ago |  | If e → Red flag | Red Flags→ Reject |  | Severe symptoms |  |
| Are your symptoms getting better, staying the same, or getting worse? (Select one) |  | a.Getting better  b.Staying the same  c.Getting worse despite home care or treatment | Single select | If c → Red Flag (corrected from “If g”) | Red Flags→ Reject |  | Severe symptoms |  |
| Have you had any of the following exposures in the past 2 weeks? |  | Swimming or water sports  Use of cotton swabs, bobby pins, or other objects in the ear  Use of hearing aids or earbuds  Recent ear irrigation or ear cleaning procedure  Recent air travel  None of the above |  |  |  |  |  |  |
| Have you had any recent ear procedures or surgery? (Select one) |  | Yes — ear tubes (tympanostomy tubes) currently in place   Yes — other ear surgery in the past 6 months   No |  | If a,b→ Red flag | Red Flags→ Reject |  | Severe condition |  |
| Have you already tried any treatment for this episode? (Select all that apply) |  | a) Yes b) No | Single select | If a → which treatment (OTC ear drops, prior prescription drops, oral antibiotics, pain medication, home remedies, other) → how did it work (engine standard) |  |  |  |  |
| Do you have any of the following conditions? (Select all that apply) |  | Diabetes mellitus (type 1 or type 2)  HIV/AIDS  Currently receiving chemotherapy or immunosuppressive therapy  Organ transplant recipient on anti-rejection medications  History of radiation therapy to the head or neck  Chronic kidney disease  None of the above |  | If a, b, c, d, e, f → Red flag | Red Flags→ Reject |  | Severe Symptoms  Diabetes and immune compromise increase the risk of serious ear infection (malignant otitis externa) requiring in-person evaluation. |  |
| Do you have any of the following? (Select all that apply) |  | a) Severe pain that is spreading to the jaw, neck, or side of the face  b) Fever (temperature of 100.4°F or greater)  c) Swelling of the ear or surrounding area  d) Complete hearing loss in the affected ear  e)pus or foul-smelling discharge  f) None of the above | Multi-select | If a, b, c, d, e → Red flag | Red Flags→ Reject |  | Severe Symptoms |  |
|  | Is redness or swelling spreading from your ear onto your face or neck? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “Swelling of the ear or surrounding area” is selected | Urgent Care |
| Do you have a history of any of the following ear conditions? (Select all that apply) |  | Perforated (ruptured) eardrum — known or suspected   Cholesteatoma  Chronic ear infections (more than 3 per year)  Eczema, psoriasis, or seborrheic dermatitis affecting the ears  None of the above |  | If a→ Red flag | Red Flags→ Reject |  | Severe condition |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Ciprofloxacin 0.2% otic solution. Warm the container in your hands for 1 minute, then instill the entire contents of one single-dose container (0.25 mL) into the affected ear twice daily, about 12 hours apart, for 7 days. Discard each container after use. Dispense 14 single-dose containers (1 carton). 0 refills  b) Ciprofloxacin 0.3%/Dexamethasone 0.1% otic suspension (Ciprodex) — instill 4 drops in the affected ear twice daily for 7 days. 1 bottle (7.5 ml). 0 refills.  d) Ofloxacin 0.3% otic solution — instill 10 drops in the affected ear once daily for 7 days. 1 bottle (5 mL). 0 refills. e) I prefer my clinician to choose | Single-select | Patient-facing reasons on each option: Ofloxacin 0.3% — once a day, low cost; safe even if the eardrum may have a small hole Ciprofloxacin/dexamethasone — when pain and swelling are prominent; the steroid speeds relief; safe with a possible eardrum hole Ciprofloxacin 0.2% — pre-measured single-dose containers, twice a day Acetic acid removed — it is not safe if the eardrum may be perforated, which can’t be ruled out without an exam | Physician selection guidance (NEW — needs physician approval): Fluoroquinolone drops are the only antibiotic drops that are not ototoxic — use them whenever the eardrum may not be intact (AAO-HNS) Ofloxacin or ciprofloxacin/dexamethasone by default; ciprofloxacin/dexamethasone when pain and canal swelling are prominent Fluoroquinolone allergy → all three options greyed out; no safe option remains (reject — PCP) Allergy to ciprofloxacin or another fluoroquinolone → hide ofloxacin | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |

Medications — Swimmer's Ear
| Medication | Medication Information |
| Ofloxacin 0.3% otic solution | What it is: An antibiotic ear drop (ofloxacin). How it works: Kills the bacteria that cause outer-ear infections; safe even if the eardrum may have a small hole. Common side effects: Ear itching or mild discomfort, bitter taste. When to seek care: No improvement after 3 days, worsening pain, fever, swelling, or redness spreading to the face or neck; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ciprofloxacin 0.3% / dexamethasone 0.1% otic suspension (Ciprodex) | What it is: An antibiotic plus steroid ear drop (ciprofloxacin and dexamethasone). How it works: Ciprofloxacin kills the bacteria while dexamethasone reduces swelling and pain; safe with a possible eardrum hole. Common side effects: Mild ear discomfort or itching. When to seek care: No improvement after 3 days, worsening pain, fever, swelling, or redness spreading to the face or neck; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ciprofloxacin 0.2% otic solution | What it is: An antibiotic ear drop in single-dose containers (ciprofloxacin). How it works: Kills the bacteria that cause outer-ear infections. Common side effects: Mild ear discomfort, temporary itching. When to seek care: No improvement after 3 days, worsening pain, fever, swelling, or redness spreading to the face or neck; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Swimmer's Ear
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with swimmer's ear (otitis externa), a common bacterial infection of the outer ear canal.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
What to Expect
- Pain usually begins improving within 2-3 days of starting ear drops
- Full resolution typically takes 7-10 days
- Using drops consistently as directed gives the best results
- Keep the ear dry during treatment
When to Seek Care
- No improvement after 3 days of treatment
- Worsening pain, fever, or swelling around the ear
- Spreading redness to the face, neck, or jaw — seek urgent care
- Discharge that becomes thick, yellow, or foul-smelling
General Education and Prevention Tips
- Keep ears dry after swimming or showering — use a dry cloth or hair dryer on low setting
- Tilt your head to let water drain out naturally after swimming
- Avoid inserting objects such as cotton swabs or fingers into the ear canal
- Use earplugs or a custom ear mold when swimming if prone to recurrence
- Avoid swimming in dirty or contaminated water
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Tickbite Prophylaxis
Introduction – Tickbite prophylaxis
Tick bites can sometimes transmit infections such as Lyme disease. In certain situations, preventive treatment may be recommended shortly after a high-risk tick bite.
At Ecura Health, we provide preventive treatment for high-risk tick bites using medications such as oral doxycycline, which help reduce the risk of developing infection when taken early. If your situation sounds consistent with a recent high-risk tick bite and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire – Tickbite Prophylaxis
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Review | Referral urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject |  | Pregnancy | b or c: Urgent Care |
| When was the tick removed? (Select one) |  | Within the past 24 hours  24–48 hours ago  48–72 hours ago  More than 72 hours ago 🔴  The tick has not been removed yet 🔴 | Single select | If “More than 72 hours ago” → Red Flag (outside the treatment window) If “Not removed yet” → removal instructions follow-up | Red Flags → Reject |  |  | PCP |
| When could you have picked up the tick? Think of the last time you were in a wooded, brushy, or grassy area before you found it. How long before you removed the tick was that? |  | a. Less than 24 hours before I removed it b. 24 to 36 hours before c. 36 hours or more before d. Not sure, or I’m in tick areas every day | Single select | Attachment (≥36 hours) is judged from this exposure window AND engorgement — separate from the 72-hour treatment window, which is measured from removal Engorged + (c or d) → criterion met Engorged + (a or b) → Yellow Flag (inconsistent; review tick photo) Engorgement not sure + (c or d) → Yellow Flag Engorgement not sure + (a or b) → Red Flag Flat (not engorged) → Red Flag regardless of window | Red → Reject (low risk); Yellow → physician review |  | NEW — needs physician approval Shown: After the removal question; replaces the “first noticed” timing question | PCP |
|  | Please remove the tick now using fine-tipped tweezers close to the skin, pulling straight up. Were you able to remove it? | Shows tick-removal instructions a. I removed the tick b. I can’t remove it | Single select | If b → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when “The tick has not been removed yet” is selected | Urgent Care |
| Did the bite happen in an area where Lyme disease is common? (Shows the high-incidence list: CT, DE, DC, ME, MD, MA, MN, NH, NJ, NY, PA, RI, VT, VA, WV, WI) |  | a) Yes b) No c) Not sure | Single select | If b → Red Flag If c → Yellow Flag | Red Flags → Reject |  |  | PCP |
| Do you believe this was a deer tick (black-legged tick)? |  | a) Yes  b) No  c) Not sure | Single select | If b → Red Flag If c → Yellow Flag (review tick photo) | Red Flags→ Reject |  | OOS |  |
| Did the tick appear engorged (swollen with blood)? |  | a) Yes — swollen and rounded with blood b) No — it was flat c) Not sure | Single select | Used with the attachment-time question: engorged = a → attachment criterion metCombined with the exposure-window question to judge attachment ≥36 hours (see that row): flat → Red Flag |  |  |  |  |
| Are you experiencing any of the following? |  | a) Rash at the bite site b) Fever (temperature of 100.4°F or greater) or chills c) Fatigue or body aches d) Severe headache e) Nausea, vomiting, or abdominal pain f) Neck stiffness g) Swollen lymph nodes h) None of the above b) Fever (temperature of 100.4°F or greater) | multiselect | If a → rash follow-up If b–g → Red Flag (options re-lettered; “h” removed from the red list) | Red Flags→ Reject |  | Severe symptoms |  |
|  | Which of the following describes the rash that you have? | a.Small red bump or redness smaller than about 2 inches (5 cm) that appeared within 48 hours of the bite 🟡  b.Expanding red or pink rash larger than about 2 inches (5 cm) 🔴  c.Rash with a "bull's-eye" or target-like appearance 🔴  d.Multiple red rashes on different parts of the body (not just the bite site) 🔴  e.Rash on the palms of hands or soles of feet 🔴  f.Spotted or petechial (pinpoint bleeding) rash🔴 |  | If a → Yellow Flag (likely local reaction; review photo) If b–f → Red Flag | Red Flags→ Reject |  | Severe symptoms | Urgent Care |
| Are you experiencing any of the following neurological or cardiac symptoms? |  | Facial drooping or weakness on one side of the face  Numbness or tingling in the arms or legs  Heart palpitations, skipped beats, or irregular heartbeat  Chest pain or shortness of breath  Dizziness, lightheadedness, or fainting  Difficulty walking or progressive leg weakness  Confusion or difficulty concentrating  None of the above | Multi select | Any selection other than "None" is a red flag | Red Flags → Reject (ER) |  |  | ER |
| Have you noticed any of the following at the bite site? |  | a) Increasing redness, warmth, or swelling spreading from the bite b) Pus or drainage from the bite c) Pain at the bite site d) Tick mouthparts still visible in the skin e) None of the above | Multi select | If a or b → Red Flag If c → pain rating (0–10) If d → no flag; End of Visit Summary reassurance (CDC: retained mouthparts don’t raise infection risk) | Red Flags → Reject |  |  | Urgent Care |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| Do you agree with the recommended treatment? |  | Doxycycline 100mg. take 200 mg by mouth as a single dose as soon as possible after tick removal. Dispense 2 tablets. 0 refills  a) Proceed with recommended treatment  b) I do not want treatment at this time | Single select | If b-> HARD STOP end visit. | You have chosen not to proceed with treatment. Doxycycline is the only recommended preventive option for this condition.  If you change your mind, you may return and complete a new intake form within the treatment window. Seek medical care if you develop symptoms such as rash, fever, or body aches.  Thank you for choosing Ecura Health. |  | Wrong Proceed |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Photo |  | Please upload a clear photo of: (Select all that you can provide)  1.The tick bite site (required)  2.The tick itself (if saved) (optional)  Any rash that has developed (optional) |  |  |  |  |  |  |
| Not for patient view. Simply for clinician edification | All five criteria must be met for prophylaxis Tick identified as an Ixodes species (blacklegged/deer tick) Bite occurred in a highly endemic area Tick attached for ≥36 hours (engorged appearance is a proxy) Tick removed within the past 72 hours No contraindication to doxycycline |  |  |  |  |  |  | All five criteria are now enforced by the questionnaire (removal timing, attachment/engorgement, deer tick, endemic area, allergy). |


Medication–Tickbite prophylaxis
| Medication | Medication Information |
| Doxycycline 100 mg | What it is: An antibiotic taken as a single dose to help prevent Lyme disease after a high-risk tick bite. How it works: Stops the Lyme bacteria from multiplying if they were passed on by the tick. Common side effects: Nausea, stomach upset, sun sensitivity. When to seek care: Severe headache or vision changes, difficulty or pain swallowing, a rash or fever in the weeks after the bite; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Take with a full glass of water and stay upright for 30 minutes. |


End of Summary Visit —Tickbite prophylaxis
Thank you for taking a moment to share your health information.
Your clinician will review your responses and determine whether this can be treated through this platform or if in person evaluation is recommended.
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed. Thank you for choosing Ecura Health.
Personalized Notes (shown only when they apply)
Small tick mouthparts left in the skin don’t raise your risk of infection. Leave them alone — your skin will push them out on its own. Keep the area clean.
[Developer: Shown only when tick mouthparts are still in the skin (NEW — needs physician approval)]
Watch for a rash (especially one that grows or looks like a bull’s-eye), fever, chills, body aches, or joint pain over the next 30 days, and seek care if they appear — preventive treatment lowers but doesn’t eliminate the risk.
[Developer: Shown for every accepted visit (NEW — needs physician approval)]
What to Expect
Preventive treatment significantly reduces the risk of developing Lyme disease after a high-risk tick bite when taken early.

When to Seek Care (Symptoms)
- Seek medical care if you develop:
- Expanding rash or “bullseye” rash
- Fever or chills
- Fatigue or body aches
- Joint pain
- New or worsening symptoms

When to Seek Care (Medication Reactions)
- Stop medication and seek care if you develop:
- Severe nausea or vomiting
- Difficulty swallowing
- Signs of allergic reaction such as swelling or difficulty breathing
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.




# Thrush (Oral Candidiasis)
Introduction — Thrush (Oral Candidiasis)
Oral thrush is a fungal infection of the mouth caused by Candida yeast. It appears as white or creamy patches on the tongue, inner cheeks, or roof of the mouth that may be slightly raised and can be wiped off. It can cause soreness or a burning sensation and is more common in people who use inhaled steroids, have recently taken antibiotics, wear dentures, or have a weakened immune system.
Treatment includes antifungal medications such as nystatin oral suspension, clotrimazole troches or  miconazole mucoadhesive buccal. 
If your symptoms sound consistent with oral thrush and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Thrush (Oral Candidiasis)
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: miconazole buccal tablet If every treatment option is hidden → Reject (no safe option) |  | Modification | No safe option remaining: PCP (OB/midwife) |
| Where in your mouth are the white patches or redness located? (Select all that apply) |  | Inner cheeks (buccal mucosa)  Tongue (top surface)  Roof of the mouth (palate)  Back of the throat  Gums  Corners of the mouth (angular cheilitis)  Extending into the throat / cannot see the bottom of the patches   None of the above |  | If g or h → Red flag | Red Flags→ Reject |  | Severe symptoms |  |
| What do the patches look like? |  | Creamy white patches that can be wiped off, leaving a red surface underneath  Red, smooth, flat areas without white patches 🟡  White patches that CANNOT be wiped or scraped off 🔴  Red and white mixed patches with a rough or pebbly surface 🔴  A single white or red patch on one side of the mouth only 🔴  Ulcers, sores, or open wounds 🔴 | Single select (was “Since select”) | If c, d, e, or f → Red Flag If b → Yellow Flag (review photos) | Red Flags→ Reject |  | Inconsistent symptoms  The hallmark of pseudomembranous candidiasis is that white plaques can be scraped off, leaving an erythematous surface. White plaques that cannot be removed raise concern for oral leukoplakia or hyperplastic candidiasis both of which require biopsy. A unilateral lesion raises concern for squamous cell carcinoma or other oral potentially malignant disorder.  "Ulcers, sores, or open wounds": Oral candidiasis does not typically present with ulceration. |  |
| What symptoms are you experiencing? (Select all that apply) |  | a) White patches I can see, with no discomfort b) A mild burning feeling in the mouth c) Altered or metallic taste d) Mouth pain e) Difficulty eating or drinking because of mouth pain f) A cotton-like feeling in the mouth g) None of the above |  | If d → pain rating (0–10): 9–10 Red Flag, 7–8 Yellow Flag If e → Yellow Flag |  |  |  |  |
| Do you use any of the following? (Select all that apply) |  | Inhaled corticosteroid (e.g., Flovent, Advair, Symbicort, Breo, Pulmicort)  Oral corticosteroid (e.g., prednisone, prednisolone, dexamethasone)  Dentures (full or partial)  None of the above |  |  |  |  |  |  |
|  |  | Information shown: rinse your mouth with water and spit after each use of your inhaler | Information | Informational | Added to the End of Visit Summary |  | NEW — needs physician approval Shown: Follow-up when an inhaled corticosteroid is selected |  |
| Have you taken antibiotics in the past 4 weeks? (Select one) |  | Yes  No |  |  |  |  |  |  |
| Are you experiencing any of the following swallowing symptoms? (Select all that apply) |  | Pain when swallowing (odynophagia)  Difficulty swallowing (dysphagia)  Feeling of food getting stuck in the chest  Chest pain or burning behind the breastbone  None of the above |  | Any selection other than "None" is a red flag |  |  |  |  |
| Do you have any of the following medical conditions? (Select all that apply) |  | HIV/AIDS 🟡  Diabetes mellitus (type 1 or type 2)  Cancer — currently receiving chemotherapy or radiation therapy 🟡  Organ transplant — on immunosuppressive medications 🟡  Dry mouth (xerostomia) or Sjögren syndrome  Leukemia or lymphoma 🟡  None of the above |  | If HIV/AIDS, chemotherapy or radiation, organ transplant, or leukemia/lymphoma → Yellow Flag |  |  |  |  |
| Have you been diagnosed with oral thrush before? (Select one) |  | Yes — this looks the same as before  Yes — but this episode looks different 🟡  No — this is a new concern  Unsure |  | If “looks different” → Yellow Flag |  |  |  |  |
| How many episodes of oral thrush have you had in the past 12 months? |  | This is my first episode  2nd episode 🟡  3 or more episodes 🔴 |  | If 2nd episode → Yellow Flag If 3 or more → Red Flag |  |  |  |  |
| Have you tried any treatment for this episode? (Select all that apply) |  | Over-the-counter mouthwash or rinse  Nystatin oral suspension (swish and swallow)  Clotrimazole troches (lozenges)  Fluconazole (Diflucan) — prescribed  No treatment attempted |  |  |  |  |  |  |
|  | f you have tried treatment, what was the result? (Select one) | Have not tried treatment  Symptoms improved or resolved  Symptoms improved but came back after stopping treatment 🟡  No improvement despite completing a full course of treatment 🔴  Symptoms worsened despite treatment 🔴 |  | If “came back after stopping” → Yellow Flag If “no improvement after a full course” or “worse” → Red Flag |  |  |  |  |
| System — prior Ecura thrush visit in past 3 months (cross-visit) |  | Automatic from the record | System check | Yellow Flag | End of Visit Summary suggests an evaluation for underlying causes |  | NEW — needs physician approval Shown: Runs at submission |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | a) Nystatin oral suspension 100,000 U/mL — swish 5 mL (500,000 units) around the mouth four times daily for 14 days and swallow. 280 mL. 0 refills.  b) clotrimazole troches 10 mg five times daily for 14 days. 70 troches. 0 refills  c) miconazole mucoadhesive buccal 50 mg tablet applied once daily for 14 days. 14 tablets. 0 refills.     d) I prefer my clinician to choose | Single-select | Patient-facing reasons on each option: Nystatin suspension — a liquid you swish; easy with dentures or trouble with tablets; four times a day Clotrimazole troches — a dissolving lozenge; often works a little better than nystatin for mild thrush; five times a day Miconazole buccal tablet — once a day; sticks to the gum and dissolves slowly; may be more expensive | Physician selection guidance (NEW — needs physician approval): Mild thrush: clotrimazole troches or miconazole buccal (IDSA); nystatin is an alternative Warfarin on the medication list → miconazole hidden (raises INR) — Yellow Flag Pregnancy → miconazole hidden Quantities corrected to labeled courses: nystatin 5 mL QID × 14 days = 280 mL (60 mL could not cover even 7 days); clotrimazole troches 5×/day × 14 days = 70 (label: 14 consecutive days); miconazole buccal × 14 days (ORAVIG label) | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Upload image of the affected area |  | 1.Photo of tongue (stick tongue out)  2.Photo of inside of cheeks  3.Photo of roof of mouth | File upload |  |  |  |  |  |

Medications — Thrush (Oral Candidiasis)
| Medication | Medication Information |
| Nystatin oral suspension 100,000 units/mL | What it is: An antifungal liquid for thrush (nystatin). How it works: Binds to the yeast’s cell membrane so the yeast dies; it works in the mouth and isn’t absorbed into the bloodstream. Common side effects: Mild nausea, stomach upset, or diarrhea. When to seek care: No improvement after 5–7 days, trouble swallowing, patches spreading to the throat, or yellowing of the skin or eyes; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Don’t eat or drink for 30 minutes after each dose. |
| Clotrimazole 10 mg troches | What it is: An antifungal lozenge for thrush (clotrimazole troche). How it works: Damages the yeast’s outer membrane as it slowly dissolves in the mouth. Common side effects: Mild nausea, unpleasant taste, mouth irritation. When to seek care: No improvement after 5–7 days, trouble swallowing, patches spreading to the throat, or yellowing of the skin or eyes; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Let it dissolve fully — don’t chew or swallow it whole. |
| Miconazole 50 mg buccal tablet | What it is: A once-daily antifungal tablet that sticks to your gum (miconazole buccal). How it works: Slowly releases miconazole in the mouth to kill the yeast. Common side effects: Altered taste, headache, mild mouth irritation where applied. When to seek care: No improvement after 5–7 days, trouble swallowing, patches spreading to the throat, or yellowing of the skin or eyes; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Thrush (Oral Candidiasis)
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with oral thrush, a common and treatable fungal infection of the mouth.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- Take your dentures out at night, clean them daily, and soak them overnight in a denture cleaner while you’re being treated.
- [Developer: Shown only when the patient wears dentures (NEW — needs physician approval)]
- Because thrush has come back, please see your primary care provider to check for causes such as diabetes, medications, or a weakened immune system.
- [Developer: Shown for a 2nd episode or an Ecura thrush visit in the past 3 months]
What to Expect
- Symptoms usually begin improving within 2-3 days of starting treatment
- Complete the full course of medication even if symptoms improve early
- If using inhaled steroids, rinse your mouth with water and spit after each use to reduce recurrence risk
When to Seek Care
- No improvement after 5-7 days of treatment
- Difficulty swallowing or eating
- Redness or patches spreading to the throat or esophagus
- Signs of medication reaction such as rash or jaundice
General Education and Prevention Tips
- Rinse your mouth with water and spit after using inhaled corticosteroids
- Clean and soak dentures nightly
- Maintain good oral hygiene — brush and floss regularly
- Treat any underlying conditions such as uncontrolled diabetes that may contribute to recurrence
- Limit sugar intake as yeast thrives on sugar
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Tinea Versicolor
Introduction — Tinea Versicolor
Tinea versicolor is a common fungal skin condition caused by Malassezia yeast, which normally lives on the skin but can overgrow under certain conditions. It causes patches of skin discoloration — usually lighter or darker than the surrounding skin — most commonly on the chest, back, shoulders, and upper arms. The patches may be slightly scaly and are most noticeable in summer.
Treatment includes topical antifungal medications such as ketoconazole 2% shampoo or selenium sulfide 2.25% lotion used as body washes, and topical creams such as ketoconazole 2% cream or clotrimazole 1% cream.
If your symptoms sound consistent with tinea versicolor and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Tinea Versicolor
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Review | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If b (female) → go to follow up question |  |  |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Yellow Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Yellow Flag (b or c) → hide: selenium sulfide 2.25% lotion If every treatment option is hidden → Reject (no safe option) If e → add to End of Visit Summary: “Do not apply to the nipple or areola; wash hands before nursing.” |  | Modification | No safe option remaining: PCP (OB/midwife) |
| Where are the skin patches located? (Select all that apply) |  | a. Upper back b. Chest c. Neck d. Shoulders e. Upper arms f. Face or forehead g. Abdomen h. Lower back i. Groin or genital area j. Lower legs or feet k. Widespread — covering most of the body | Multi select | If j → Yellow Flag (atypical location; review photo) If k → Yellow Flag and hide both creams (body washes only) | Physician review (resolves the conflict between the 🟡 markers and the previous “Red Flag” rule; options re-lettered) |  | Severe symptoms |  |
| What color are the patches? (Select one) |  | a.Lighter than surrounding skin (hypopigmented)  b.Darker than surrounding skin (hyperpigmented)  c.Pinkish or reddish  d.Mix of lighter and darker patches  eUnsure |  |  |  |  |  |  |
| How would you describe the texture or appearance of the patches? (Select all that apply) |  | a.Flat, smooth patches  b.Slightly rough or scaly  c.Raised, thick, or bumpy 🔴  d.Patches with a hard or waxy surface 🔴  e.Open sores, crusting, or bleeding 🔴  f.Patches appear sunken or atrophic 🟡 | Multi select | If c, d, or e → Red Flag If f → Yellow Flag | Red Flags → Reject |  |  | PCP / Dermatology |
| What symptoms are you experiencing? (Select all that apply) |  | No symptoms — cosmetic concern only  Mild itching  Moderate to severe itching 🟡  Burning or pain 🔴  Patches are getting noticeably darker or changing shape rapidly 🟡 | Multi select | If “Burning or pain” → Red Flag (no pain rating — pain is not typical of tinea versicolor) If “Moderate to severe itching” or “Changing rapidly” → Yellow Flag | Red Flags → Reject |  |  | PCP / Dermatology |
| How long have you had these patches? (Select one) |  | Less than 2 weeks  2–4 weeks  1–3 months  3–6 months  More than 6 months 🟡 |  | If “More than 6 months” → Yellow Flag |  |  |  |  |
| Are the patches changing over time? (Select one) |  | Staying the same  Slowly spreading to new areas  Rapidly spreading or enlarging 🟡  Shrinking or fading on their own |  | If “Rapidly spreading or enlarging” → Yellow Flag |  |  |  |  |
| Have you been diagnosed with tinea versicolor before? (Select one) |  | Yes — this looks the same as before  Yes — but this episode looks different from previous ones 🟡  No — this is a new concern  Unsure |  | If “looks different” → Yellow Flag |  |  |  |  |
| Have you tried any treatments for this episode? (Select all that apply) |  | Over-the-counter antifungal cream (clotrimazole, miconazole)  Ketoconazole shampoo (Nizoral) used on the skin  Selenium sulfide shampoo (Selsun Blue) used on the skin  Zinc pyrithione shampoo (Head Shoulders) used on the skin  Prescription antifungal (oral or topical)  Topical steroid cream 🟡  No treatment attempted | Multi select | If any treatment → result follow-up If “Topical steroid cream” → Yellow Flag |  |  |  |  |
|  | How did the treatment work for you? | Patches improved or cleared  Patches improved but came back  No improvement despite 2+ weeks of treatment 🟡  Patches worsened with treatment 🔴 | Single select | If “No improvement after 2+ weeks” → Yellow Flag If “Worsened with treatment” → Red Flag | Red Flags → Reject |  |  | PCP / Dermatology |
| Do you have any of the following conditions? (Select all that apply) |  | HIV/AIDS 🟡  Currently receiving chemotherapy or immunosuppressive therapy 🟡  Organ transplant recipient on anti-rejection medications 🟡  Diabetes mellitus (type 1 or type 2)  Cushing syndrome or long-term oral corticosteroid use 🟡  Liver disease or history of liver problems 🟡  None of the above | Multi select | If HIV, chemotherapy/immunosuppression, transplant, Cushing’s/long-term steroids, or liver disease → Yellow Flag |  |  |  |  |
| experiencing a fever (temperature of 100.4°F or greater)?Do you have any of the following? (Select all that apply) |  | a) Pus draining from a patch b) Spreading redness c) Fever (temperature of 100.4°F or greater) d) None of the above | Multi select | If a, b, or c → Red Flag | Red Flags→ Reject |  | Severe symptoms | Urgent Care |
| System — prior Ecura tinea versicolor visit (cross-visit) |  | Automatic from the record | System check | If a prior Ecura visit exists → Yellow Flag | End of Visit Summary adds a monthly preventive wash during warm months |  | NEW — needs physician approval Shown: Runs at submission |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | Body wash (leave-on treatment — most convenient):a) Ketoconazole 2% shampoo — apply to affected areas, lather and leave on for 5 minutes before rinsing. Use daily for 3-5 days initially, then once weekly for maintenance. 120 ml. 2 refills.b) Selenium sulfide 2.25% lotion — apply to affected and surrounding areas, leave on for 10 minutes before rinsing. Use daily for 7 days. 180 ml. 1 refill.Topical cream (for smaller or localized areas):c) Ketoconazole 2% cream — apply thin layer to affected areas once daily for 2-4 weeks. 30 g. 1 refill.d) Clotrimazole 1% cream — apply thin layer twice daily for 2-4 weeks. 30 g. 1 refill.e) I prefer my clinician to choose | Single-select | Patient-facing reasons on each option: Ketoconazole 2% shampoo — larger areas; the easiest option, and it doubles as weekly prevention Selenium sulfide 2.25% lotion — larger areas, as an alternative (can stain; hidden in pregnancy) Ketoconazole 2% cream — a few small patches; once a day Clotrimazole 1% cream — small patches, lower-cost alternative; twice a day Widespread patches → creams hidden (body washes only) | Physician selection guidance (NEW — needs physician approval): Body wash (ketoconazole shampoo) by default, especially for larger or widespread areas Creams for a few small, localized patches Oral antifungals are not offered — refer if body washes fail or recurrence is frequent | Your clinician will review before finalizing. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |
| Please upload a clear photo of the affected area |  | Upload | File Upload | Required |  | Clear photos help your clinician confirm the diagnosis. |  |  |

Medications — Tinea Versicolor
| Medication | Medication Information |
| Ketoconazole 2% shampoo (used as a body wash) | What it is: An antifungal shampoo used as a body wash. How it works: Kills the Malassezia yeast that causes the patches; easy to use over large areas. Common side effects: Mild skin irritation or dryness. When to seek care: No improvement after 2–4 weeks, spreading patches, pus or fever, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Selenium sulfide 2.25% lotion | What it is: An antifungal lotion used as a leave-on body wash (selenium sulfide). How it works: Slows the growth of the Malassezia yeast over large areas. Common side effects: Mild irritation, oily skin or hair; can stain clothing or jewelry. When to seek care: No improvement after 2–4 weeks, spreading patches, pus or fever, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Ketoconazole 2% cream | What it is: An antifungal cream for small patches (ketoconazole). How it works: Kills the Malassezia yeast in the treated patches. Common side effects: Mild irritation, redness, or burning. When to seek care: No improvement after 2–4 weeks, spreading patches, pus or fever, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Clotrimazole 1% cream | What it is: An antifungal cream for small patches (clotrimazole). How it works: Damages the yeast’s outer membrane so it can’t grow. Common side effects: Mild irritation or redness. When to seek care: No improvement after 2–4 weeks, spreading patches, pus or fever, or severe irritation; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Tinea Versicolor
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with tinea versicolor, a common fungal skin condition causing skin discoloration.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- Because tinea versicolor has come back, use your antifungal body wash once a month during warm, humid months to help prevent it from returning.
- [Developer: Shown for a returning patient or when it came back after treatment]
- Do not apply to the nipple or areola, and wash your hands before nursing.
- [Developer: Shown only when the patient is breastfeeding]
What to Expect
- Fungal infection typically clears within 2-4 weeks of treatment
- Skin discoloration (lighter or darker patches) may persist for months after the infection is gone as the skin slowly repigments — this is normal and not a sign of treatment failure
- Recurrence is common, especially in warm or humid weather — maintenance treatment helps prevent this
- Patches become most visible when skin is tan and least visible in winter
When to Seek Care
- No improvement in scaling or itching after 2-4 weeks of treatment
- Spreading patches or worsening symptoms
- Signs of skin infection such as pus or fever
- Signs of medication reaction such as rash or swelling
General Education and Prevention Tips
- Recurrence is common — use maintenance treatment once or twice weekly after the initial course
- Keep skin dry and cool in summer as heat and humidity promote yeast overgrowth
- Use antifungal body wash preventively during warm months if prone to recurrence
- Avoid heavy moisturizing products in areas prone to tinea versicolor as they promote yeast growth
- Wear breathable clothing and shower after sweating
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Urinary Tract Infection (UTI)
Introduction — Urinary Tract Infection (UTI)
A urinary tract infection (UTI) is a common bacterial infection affecting the bladder and urinary tract. Symptoms typically include a burning sensation with urination, frequent urination, urgency, and cloudy or strong-smelling urine. Most uncomplicated UTIs in non-pregnant women can be safely treated with a short course of antibiotics.
Treatment includes antibiotics such as nitrofurantoin, trimethoprim-sulfamethoxazole (TMP-SMX), or fosfomycin. Your clinician will select the appropriate antibiotic based on your symptoms and medical history.
This form is for uncomplicated UTIs in non-pregnant women without poorly controlled diabetes without structural urinary abnormalities. If your symptoms are more complex, in-person evaluation may be needed.
Questionnaire — Urinary Tract Infection (UTI)
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | If a (male) → HARD STOP  If b (female) → go to follow up question |  | Service not applicable  This visit is intended for urinary tract infection symptoms in patients assigned female at birth. Please seek in-person evaluation for appropriate care. |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive  b.Yes-I am currently pregnant  c.Possibly-I could be pregnant  d.Trying to conceive  e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Yellow Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Yellow Flag (e) → hide: nitrofurantoin (Macrobid) capsules, nitrofurantoin suspension, Bactrim DS tablets, Bactrim suspension, Pyridium If every treatment option is hidden → Reject (no safe option) |  | Pregnancy Modification | b or c: Urgent Care |
| Have you been diagnosed with a UTI before? |  | a.Yes , I have had a UTI diagnosed before  b.No , this is my first suspected UTI  c.Not sure | Single select. | if a →follow up question |  |  |  |  |
|  | Our records show a UTI visit on [date]. Was that a different illness? | a. You’re right — I’ve had a UTI before b. That visit was for something else | Single select (consistency check) | If a → history answer updated to Yes; 12-month count shown | Log answer |  | Automates an existing v5 rule Shown: Follow-up when “first suspected UTI” is selected and the record shows a prior Ecura UTI visit |  |
|  | How many UTIs have you had in the past 12 months? | a) This is my first b) 1-2 previous UTIs c) 3 or more UTIs | Single-select | If c → red flag | Red Flags→ Reject |  | Severe condition |  |
|  | Did the antibiotic from your last Ecura visit ([drug], [date]) clear your symptoms? | a. Yes b. No | Single select | If b → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Shown when the record has an Ecura UTI visit in the past 6 months | Urgent Care / PCP |
|  | How long after finishing that antibiotic did your symptoms come back? | a. Less than 4 weeks b. 4 weeks or more | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when the last antibiotic cleared symptoms | Urgent Care / PCP |
| Which symptoms are you experiencing? (Select all that apply) |  | a) Burning or stinging with urination b) Frequent need to urinate c) Strong urgency to urinate d) Cloudy, dark, or strong-smelling urine e) Pelvic discomfort or pressure f) Blood in urine g) None of the above | Multi-select | Red Flag if none of a, b, or c is selected (replaces the separate yes/no question) Red Flag if b is the only symptom Red Flag if g If f → blood follow-up | Red Flags→ Reject |  | Inconsistent symptoms |  |
|  | How would you describe the blood in your urine? | a. Pink-tinged or light b. Bright red, or I see clots | Single select | If b → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when blood in urine is selected | Urgent Care |
| Do you have vaginal discharge, itching, or odor? |  | a. Yes b. No | Single select | If a → follow-up question |  |  | NEW — needs physician approval Shown: After the symptoms question |  |
|  | Could you have been exposed to a sexually transmitted infection, for example a new partner or a partner with symptoms? | a. Yes or not sure b. No | Single select | If a → Red Flag If b → Yellow Flag | Red Flags → Reject; Yellow → physician review (possible vaginitis) |  | NEW — needs physician approval Shown: Follow-up when vaginal symptoms = Yes | PCP / Urgent Care |
| Do you have any of the following? (Select all that apply) |  | a) Fever (temperature of 100.4°F or greater) or chills b) Back or flank pain (side or back pain below the ribs) c) Nausea or vomiting d) None of the above | Multi-select | If a or c → Red Flag If b → back-pain location follow-up (one side under the ribs → Red Flag; low midline without fever, chills, or vomiting → Yellow Flag) | Red Flags→ Reject |  | Severe condition | Urgent Care |
|  | Where is the back pain? | a. On one side, under my ribs b. Low in the middle of my back | Single select | If a → Red Flag If b and no fever, chills, or vomiting → Yellow Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when back or flank pain is selected (replaces automatic rejection for back pain alone) Changes v5: back pain alone no longer rejects if it is low midline without fever | Urgent Care |
| Do you have any of the following? (Select all that apply) |  | a) Diabetes b) Kidney disease or history of kidney problems c) Immunosuppression or chemotherapy d)Structural urinary tract or abnormalities or stent in place e)Urinary catheter f) History of multiple resistant UTIs or recurrent UTIs g) Recent hospitalization h) recent antibiotic use (past 3 months) i) None of the above | Multi-select | If b, c, d, e, f, or g → Red Flag (typo “gf” corrected) If a → hemoglobin A1c follow-up (greater than 10% → Red Flag; otherwise Yellow Flag) | Red Flags→ Reject |  | Severe condition |  |
|  | What was your most recent hemoglobin A1c? | a. Less than 7% b. 7% to 8% c. 8% to 10% d. Greater than 10% e. I don’t know | Single select | If d → Red Flag If a, b, c, or e → Yellow Flag (diabetes) | Red → Reject (urine culture needed) |  | NEW — needs physician approval Shown: Follow-up when “Diabetes” is selected | PCP / Urgent Care |
| When did your symptoms start? |  | a.Less than 24 hours ago  b.1 to 3 days ago  c.4 to 7 days ago  d.More than 7 days ago |  |  |  |  |  |  |
|  | Are your symptoms getting better, staying the same, or getting worse? | a. Getting better b. Staying the same c. Getting worse | Single select | If c → Red Flag If b → Yellow Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when symptoms started more than 7 days ago | Urgent Care |
| In the last six months, have you taken any of these antibiotics? Select all that apply |  | a. Nitrofurantoin / Macrobid b. Bactrim / Trimethoprim-sulfamethoxazole c. Cephalexin / Keflex d. Amoxicillin-clavulanate / Augmentin e. Cefdinir f. Fosfomycin g. None of the above | Multi select — cannot accept “g” with any other choice | If a, b, c, d, e or f → Yellow Flag If 2 or more of a–f → Yellow Flag (consider urine culture) | If a → hide nitrofurantoin (Macrobid) capsules and nitrofurantoin suspension If b → hide Bactrim DS tablets and Bactrim suspension If c → hide cephalexin If d → hide amoxicillin-clavulanate If e → hide cefdinir capsules and cefdinir suspension If f → hide fosfomycin If every antibiotic option is hidden → Reject (no safe option) |  | Modification (recent antibiotic exposure — resistance risk; IDSA: avoid agent used in prior 3–6 months) Clinician: recent cephalexin or cefdinir use — consider class cross-resistance when choosing another beta-lactam | No antibiotic option remaining: PCP |
| System — antibiotics in the past 6 months (pre-fill) |  | Ecura prescriptions in the past 6 months are pre-checked; patient adds others | System pre-fill | PRIOR-RX rule (existing) | Each one hides that antibiotic; all hidden → Reject (culture) |  | Automates an existing v5 rule Shown: v5 antibiotic-history question |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| System — warfarin or methotrexate |  | Interacting medication confirmation (universal row) | System check | If confirmed → Yellow Flag | Hide Bactrim DS tablets and Bactrim suspension |  | NEW — needs physician approval Shown: Medication step |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | Antibiotics: Tablets/capsules a) Nitrofurantoin monohydrate/macrocrystals(Macrobid) 100mg, Take 1 capsule twice a day for five days. Dispense 10 capsules. 0 refills. b) Sulfamethoxazole/Trimethoprim (Bactrim DS 800 mg/160mg), Take 1 tablet by mouth twice a day for three days. Dispense 6 tablets. 0 refills. c) Cephalexin 500mg, Take 1 capsule by mouth twice a day for 5 days. Dispense 10 capsules. 0 refills. d) Fosfomycin 3g. Take 1 packet by mouth once. Dispense 1 packet. 0 refills.   e) Amoxicillin-Clavulanate 500mg-125mg. Take 1 tablet by mouth twice a day for 7 days. Dispense 14 tablets. 0 refills.  f) Cefdinir 300 mg. Take 1 capsule by mouth twice a day for 7 days. Dispense 14 capsules. 0 refills.  Liquid:  g) nitrofurantoin oral suspension 25 mg/5 ml. Take 10 ml by mouth four times a day with food for seven days. Shake well before each dose. Dispense 2 bottles (230 mL each). 0 refills h) Bactrim 200mg-40mg/5ml. Take 20 ml by mouth twice a day for three days. Dispense 120 ml. 0 refills   i) Cefdinir 250 mg/5ml. Take 6 ml by mouth twice a day for 7 days. Dispense 100 mL (1 bottle). 0 refills.   j) I’d like my provider to choose the best option for me  Pain Relief:  Pyridium 200mg. Take 1 tablet by mouth three times a day for two days as needed for urinary pain. Dispense 6 tablets. 0 refills.   Yeast Infection relief from antibiotics  Fluconazole 150 mg. Take one tablet by mouth for one day. Dispense  1 tablet. 0 refills | One antibiotic (tablet/capsule or liquid); Pyridium and fluconazole are optional add-ons and can’t be selected alone | Patient-facing reasons on each option: Nitrofurantoin (Macrobid) — most bladder infections; first-line, low resistance; take with food Bactrim DS — the shortest pill course (3 days), if not allergic to sulfa Fosfomycin — a single dose; the simplest option Cephalexin, amoxicillin-clavulanate, cefdinir — alternatives when first-line options can’t be used Liquids — trouble swallowing pills Pyridium (add-on) — burning or urgency relief while the antibiotic works Fluconazole (add-on) — if prone to yeast infections after antibiotics | Physician selection guidance (NEW — needs physician approval): First-line (IDSA): nitrofurantoin 5 days, TMP-SMX 3 days (if local resistance <20% and not used in the past 3 months), or fosfomycin single dose Beta-lactams (cephalexin, amoxicillin-clavulanate, cefdinir) are second-line and somewhat less effective Recent use of an antibiotic hides it; all hidden → reject for urine culture | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |

Medications — UTI
| Medication | Medication Information |
| Nitrofurantoin 100 mg (Macrobid) / Nitrofurantoin oral suspension 25 mg/5 mL | What it is: An antibiotic that concentrates in the bladder (nitrofurantoin). How it works: Kills the bacteria causing the bladder infection. Common side effects: Nausea, headache, brown urine (harmless). Take with food. When to seek care: Fever, chills, back or side pain, vomiting, or no improvement after 2 days; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Trimethoprim-sulfamethoxazole DS (Bactrim DS) / Trimethoprim-sulfamethoxazole 200/40 mg per 5 mL | What it is: A sulfa antibiotic combination (trimethoprim-sulfamethoxazole). How it works: Blocks two steps bacteria need to grow. Common side effects: Nausea, rash, sun sensitivity. When to seek care: Fever, chills, back or side pain, vomiting, or no improvement after 2 days; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Fosfomycin 3 g | What it is: A single-dose antibiotic powder (fosfomycin). How it works: Blocks bacteria from building their cell wall; one dose treats the infection. Common side effects: Diarrhea, nausea, headache. When to seek care: Fever, chills, back or side pain, vomiting, or no improvement after 2 days; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Cephalexin 500 mg / Cefdinir 300 mg / Cefdinir 250 mg/5 mL | What it is: A cephalosporin antibiotic. How it works: Breaks down the bacterial cell wall. Common side effects: Nausea, diarrhea, stomach upset. When to seek care: Fever, chills, back or side pain, vomiting, or no improvement after 2 days; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Amoxicillin-clavulanate 500/125 mg (Augmentin) | What it is: A penicillin-type antibiotic with a booster (amoxicillin-clavulanate). How it works: Kills a broad range of bacteria; clavulanate stops some bacteria from resisting amoxicillin. Common side effects: Diarrhea, nausea, stomach upset. Take with food. When to seek care: Fever, chills, back or side pain, vomiting, or no improvement after 2 days; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Phenazopyridine 200 mg (Pyridium) | What it is: A urinary pain reliever (phenazopyridine) — it does not treat the infection. How it works: Numbs the lining of the bladder and urethra to ease burning and urgency. Common side effects: Orange or red urine (can stain), headache, stomach upset. When to seek care: Yellowing of the skin or eyes, or symptoms that persist; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Fluconazole 150 mg | What it is: An antifungal tablet for a yeast infection after antibiotics. How it works: Stops yeast from growing. Common side effects: Headache, nausea, stomach discomfort. When to seek care: Symptoms that persist, or a severe rash; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Urinary Tract Infection (UTI)
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with an uncomplicated urinary tract infection. Treatment with antibiotics typically clears the infection quickly.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- Because you have diabetes, keep your blood sugar well controlled during the infection, and seek care quickly for fever, back pain, or vomiting.
- [Developer: Shown only when the patient has diabetes (NEW — needs physician approval)]
What to Expect
- Symptoms such as burning and urgency usually begin improving within 1-2 days of starting antibiotics
- Complete the full course of medication even if symptoms improve
- Drink plenty of water throughout your treatment
- Continue monitoring for any new symptoms
When to Seek Care
- Fever, chills, or back/flank pain — these may indicate a kidney infection requiring urgent care
- Worsening symptoms or no improvement after 2 days
- Blood in urine that is heavy or does not improve
- Signs of allergic reaction such as rash, swelling, or difficulty breathing
General Education and Prevention Tips
- Drink plenty of water daily — at least 6-8 glasses
- Urinate after sexual intercourse to flush the urethra
- Wipe front to back after using the bathroom
- Avoid feminine sprays, douches, or heavily scented products that may irritate the urethra
- Wear breathable cotton underwear
- Change out of wet bathing suits or workout clothes promptly
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Vaginal Dryness
Introduction — Vaginal Dryness
Vaginal dryness is a common condition caused by decreased estrogen levels, which often occurs during and after menopause, after childbirth, during breastfeeding, or as a side effect of certain medications. Symptoms include dryness, itching, burning, and discomfort during intercourse.
Treatment includes local vaginal estrogen products such as estradiol vaginal cream, estradiol vaginal ring, or estradiol vaginal insert (Vagifem), or conjugated estrogens vaginal cream (Premarin). Over-the-counter vaginal moisturizers and lubricants can also help.
If your symptoms sound consistent with vaginal dryness and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Vaginal Dryness
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend Logic | Patient-Facing Warning | Clinical Notes | Referral Urgency |
| What state are you located in oright now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | a→ HARD STOP If b (female) → go to follow up question |  | Service not applicable  This visit is intended for vaginal dryness symptoms in patients assigned female at birth. Please seek in-person evaluation for appropriate care. |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Red Flag Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject Red Flag (e) → Reject |  | Pregnancy Medication contraindication (BF) | b or c: PCP (OB/midwife) e: PCP (OB/midwife) |
| System — prior Ecura vaginal estrogen prescription (cross-visit) |  | Shows: “Has [product] helped?” a. Yes b. Somewhat c. No | Single select | If c → Yellow Flag | Shown to physician |  | NEW — needs physician approval Shown: Start of the CIF for returning patients |  |
|  | Since you started [product], have you had any vaginal bleeding, or any new breast lump or nipple discharge? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up for returning patients on Ecura vaginal estrogen | PCP |
| What are your main concerns? (Select all that apply) |  | Vaginal dryness Pain during sex Vaginal burning or irritation Vaginal itching New or unusual vaginal discharge Urinary symptoms (urgency, frequency, recurrent UTIs)      Vaginal itching | Multi select (“Multiple symptoms above” removed — patients can select several) | If “Pain during sex” → pain-location follow-up If “New or unusual discharge” → End of Visit Summary note (possible infection) |  |  |  |  |
|  | Where do you feel pain during sex? | a. At the entrance of the vagina b. Deep in the pelvis | Single select | If b → Yellow Flag | Physician review |  | NEW — needs physician approval Shown: Follow-up when “Pain during intercourse” is the primary concern |  |
| How long have you had these symptoms? (Select one) |  | Less than 1 month  1–3 months  3–6 months  6–12 months  More than 1 year |  |  |  |  |  |  |
| Are you experiencing any vaginal bleeding or spotting? (Select one) |  | No vaginal bleeding  Light spotting only after intercourse 🟡  Vaginal bleeding unrelated to intercourse 🔴  Heavy or persistent vaginal bleeding 🔴  Irregular bleeding or spotting that has been occurring for more than 2 weeks 🔴 |  | Light spotting after sex → Yellow Flag if premenopausal; Red Flag if postmenopausal Bleeding unrelated to sex, heavy or persistent, or more than 2 weeks → Red Flag | Red Flags → Reject; Yellow → physician review |  | Vaginal bleeding unrelated to intercourse, heavy/persistent bleeding, or bleeding >2 weeks: Any postmenopausal bleeding requires evaluation to exclude endometrial cancer. Per ACOG, postmenopausal bleeding should be evaluated with endometrial biopsy, transvaginal ultrasonography, or both. | PCP |
| When was your last menstrual period? (Select one) |  | Within the past 12 months — I am still having periods 🟡  1–3 years ago  3–5 years ago  More than 5 years ago  I had a hysterectomy |  | If “Within the past 12 months” → Yellow Flag |  |  |  |  |
| What is your menopausal status? (Select one) |  | Postmenopausal (no period for 12+ months, natural menopause)  Postmenopausal (surgical — bilateral oophorectomy)  Perimenopausal (irregular periods, menopausal transition)  Premenopausal (regular periods) 🟡 |  | If “Premenopausal” → Yellow Flag If postmenopausal → bleeding-since-menopause follow-up |  |  |  |  |
|  | Have you had any vaginal bleeding or spotting since your periods stopped? | a. Yes b. No | Single select | If a → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Follow-up when a postmenopausal status is selected Changes v5: in postmenopausal patients, any bleeding (including light spotting after sex) rejects | PCP |
| Do you have a personal history of any of the following cancers? (Select all that apply) |  | Breast cancer 🔴  Endometrial (uterine) cancer 🔴  Ovarian cancer 🟡  Cervical cancer 🟡  No history of cancer |  | Breast or endometrial cancer → Red Flag Ovarian or cervical cancer → Yellow Flag | Red Flags → Reject; Yellow → physician review |  | Breast cancer history is a contraindication on the FDA label for conjugated estrogen vaginal cream and ospemifene. While ACOG consensus states low-dose vaginal estrogen may be used after shared decision-making with the oncologist, this requires synchronous discussion | PCP / Oncology |
| Do you have a family history of breast cancer or ovarian cancer? (Select one) |  | Yes — first-degree relative (mother, sister, daughter) 🟡  Yes — second-degree relative (grandmother, aunt)  No  Unsure |  | First-degree relative → Yellow Flag |  |  |  |  |
| Have you ever been told you have or had any of the following? (Select all that apply) |  | Endometrial hyperplasia 🔴  Uterine fibroids 🟡  Endometriosis 🟡  BRCA1 or BRCA2 gene mutation 🔴  None of the above |  | Endometrial hyperplasia or BRCA mutation → Red Flag Fibroids or endometriosis → Yellow Flag | Red Flags → Reject; Yellow → physician review |  | Endometrial hyperplasia or BRCA1/BRCA2 mutation: Endometrial hyperplasia is a precursor to endometrial cancer and contraindicates unopposed estrogen. BRCA carriers have elevated breast/ovarian cancer risk requiring individualized hormonal counseling. | Gynecology |
| Do you have a history of any of the following? (Select all that apply) |  | Deep vein thrombosis (DVT) or blood clot in the leg 🔴  Pulmonary embolism (PE) or blood clot in the lung 🔴  Stroke or transient ischemic attack (TIA) 🔴  Heart attack (myocardial infarction) 🔴  Known blood clotting disorder (Factor V Leiden, protein C/S deficiency, antiphospholipid syndrome) 🔴  None of the above |  | Any selection other than “None” → Red Flag | Red Flags → Reject; Yellow → physician review |  | Any history of DVT, PE, stroke, MI, or known clotting disorder: These are absolute contraindications to ospemifene per FDA labeling and contraindications to conjugated estrogen vaginal cream. Low-dose vaginal estradiol (tablets, inserts, ring) has minimal systemic absorption and is not associated with increased VTE risk, but this nuanced discussion requires synchronous evaluation. | PCP |
| Do you have any of the following cardiovascular risk factors? (Select all that apply) |  | Current smoker 🟡  Obesity (BMI > 30) 🟡  Hypertension  Diabetes mellitus  High cholesterol  Systemic lupus erythematosus (SLE) 🟡  None of the above |  | Current smoker, obesity, or lupus → Yellow Flag |  |  |  |  |
| Do you have any of the following conditions? (Select all that apply) |  | Liver disease or active liver problems Kidney disease Abnormal genital bleeding that hasn’t been evaluated None of the above |  | Undiagnosed bleeding → Red Flag Liver or kidney disease → Yellow Flag (Pregnancy and breastfeeding removed — already handled by the pregnancy question) | Red Flags → Reject; Yellow → physician review |  | Undiagnosed abnormal genital bleeding or known/suspected pregnancy: Both are absolute contraindications to all hormonal GSM therapies per FDA labeling. | Gynecology |
| Are you currently taking any of the following medications? (Select all that apply) |  | Hormone replacement therapy (systemic estrogen, estrogen + progesterone) 🟡  Vaginal estrogen (cream, tablet, ring, or insert)  Tamoxifen 🟡  Aromatase inhibitor (letrozole, anastrozole, exemestane) 🟡  Blood thinners (warfarin, heparin, DOACs) 🟡  Fluconazole (Diflucan) — regular use 🟡  Rifampin 🟡  Ketoconazole 🟡  None of the above |  | HRT, tamoxifen, aromatase inhibitor, blood thinner, fluconazole, rifampin, or ketoconazole → Yellow Flag Vaginal estrogen → Yellow Flag (check for duplication) |  |  |  |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | Low-dose vaginal estrogen (local — minimal systemic absorption):a) Estradiol vaginal cream 0.01% (Estrace) — insert 2-4 g intravaginally daily for 2 weeks, then 1 g twice weekly for maintenance. 42.5 g tube. 3 refills.b) Estradiol vaginal insert 10 mcg (Vagifem) — insert 1 tablet vaginally once daily for 2 weeks, then 1 tablet twice weekly. First fill: 18 inserts, 0 refills. Then: 8 inserts per month, 3 refills (sent as a second prescription).c) Estradiol vaginal ring 2 mg (Estring) — insert 1 ring into the vagina and leave in place for 90 days, then replace with a new ring. Dispense 1 ring. 3 refills.d) Conjugated estrogens vaginal cream 0.625 mg/g (Premarin) — insert 0.5 g intravaginally twice weekly. Dispense 1 tube (30 g). 3 refills.e) I prefer my clinician to choose | Single-select | Patient-facing reasons on each option: Estradiol cream — flexible dosing; can also be applied to the outer vaginal tissue Vagifem — a small, mess-free insert with one of the lowest doses Estring — replaced only every 3 months Premarin — an alternative if estradiol isn’t tolerated (brand-name; may be expensive) | Vagifem (option b) is sent as 2 separate prescriptions: 18 inserts with 0 refills, then 8 inserts with 3 refills to start after the first 4 weeks. Physician guidance (NEW — needs physician approval): estradiol insert or cream by default; ring for convenience; Premarin as an alternative | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |

Medications — Vaginal Dryness
| Medication | Medication Information |
| Estradiol 0.01% vaginal cream (Estrace) | What it is: A low-dose estradiol vaginal cream. How it works: Gives a low dose of estrogen directly to the vaginal tissue to restore moisture, elasticity, and comfort, with minimal absorption into the body. Common side effects: Mild vaginal discomfort, discharge, or irritation; occasional breast tenderness. When to seek care: Unexpected vaginal bleeding, a new breast lump or nipple discharge, leg swelling or pain, chest pain, or sudden shortness of breath; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Estradiol 10 mcg vaginal insert (Vagifem) | What it is: A small low-dose estradiol vaginal insert. How it works: Gives a low dose of estrogen directly to the vaginal tissue to restore moisture, elasticity, and comfort, with minimal absorption into the body. Common side effects: Mild vaginal discomfort, discharge, or irritation; occasional breast tenderness. When to seek care: Unexpected vaginal bleeding, a new breast lump or nipple discharge, leg swelling or pain, chest pain, or sudden shortness of breath; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Estradiol 2 mg vaginal ring (Estring) | What it is: A soft vaginal ring that releases low-dose estradiol for 90 days. How it works: Gives a low dose of estrogen directly to the vaginal tissue to restore moisture, elasticity, and comfort, with minimal absorption into the body. Common side effects: Mild vaginal discomfort, discharge, or irritation; occasional breast tenderness. When to seek care: Unexpected vaginal bleeding, a new breast lump or nipple discharge, leg swelling or pain, chest pain, or sudden shortness of breath; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Conjugated estrogens 0.625 mg/g vaginal cream (Premarin) | What it is: A conjugated-estrogen vaginal cream. How it works: Gives a low dose of estrogen directly to the vaginal tissue to restore moisture, elasticity, and comfort, with minimal absorption into the body. Common side effects: Mild vaginal discomfort, discharge, or irritation; occasional breast tenderness. When to seek care: Unexpected vaginal bleeding, a new breast lump or nipple discharge, leg swelling or pain, chest pain, or sudden shortness of breath; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Vaginal Dryness
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with vaginal dryness, a common condition that often improves significantly with appropriate treatment.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- New or unusual discharge can be a sign of an infection, which estrogen doesn’t treat. If it continues, has a strong odor, or comes with itching, please see your gynecologist or primary care provider.
- [Developer: Shown only when new or unusual discharge is a concern]
What to Expect
- Local vaginal estrogen typically improves symptoms within 2-4 weeks of consistent use
- Non-hormonal moisturizers require regular ongoing use to maintain results
- Regular use of vaginal moisturizers between intercourse helps maintain comfort
- Using a personal lubricant during intercourse provides additional comfort
When to Seek Care
- Unexpected vaginal bleeding — seek prompt in-person evaluation
- Unusual or foul-smelling discharge — may indicate infection
- Worsening pain or new symptoms
- Signs of medication reaction such as rash or swelling
General Education and Prevention Tips
- Use a gentle, fragrance-free soap for intimate hygieneAvoid douching or scented vaginal products
- Stay sexually active when comfortable as sexual activity promotes vaginal blood flow
- Use a water-based lubricant during intercourse if needed
- Wear breathable cotton underwear
- Drink adequate water daily to support overall tissue health
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.


# Yeast Infection (Vaginal Candidiasis)
Introduction — Yeast Infection
A vaginal yeast infection is caused by an overgrowth of Candida fungus in the vagina. It is very common and causes symptoms including thick white discharge with a cottage cheese-like consistency, itching, burning, and vaginal irritation. Yeast infections are not sexually transmitted but can be triggered by antibiotics, hormonal changes, or high blood sugar.
Treatment includes antifungal medications such as oral fluconazole or vaginal antifungals such as miconazole or clotrimazole.
If your symptoms sound consistent with a yeast infection and you are interested in treatment, answer a few questions to see if treatment is right for you.
Questionnaire — Yeast Infection
| Main Question | Follow-Up Question | Response Options | Question Type | Clinical Logic | Backend logic | Patient-Facing Warning | Clinical Notes | Referral urgency |
| What state are you located in right now? |  | List of 50 states and DC | Single select | Any state not on the active-state list in the compliance matrix → HARD STOP | Terminate questionnaire. No payment processed. | Service not available in your state Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic. | Wrong state |  |
| Are you 18 years of age or older? |  | Enter date of birth  or pulling date of birth from account profile and skipping the question | Date | Age calculated from date of birth on the day of submission. Under 18 → HARD STOP | Terminate questionnaire. No payment processed. | Age requirement not met Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician for treatment. | Wrong age |  |
| What was your sex at birth? |  | a. Male b. Female | Single select | a→ HARD STOP If b (female) → go to follow up question | Terminate questionnaire. No payment processed. | Service not applicable  This visit is intended for vaginal yeast infection symptoms in patients assigned female at birth. Please seek in-person evaluation for appropriate care. |  |  |
|  | Are you pregnant, breastfeeding, or trying to become pregnant? | a. No -  not pregnant, breastfeeding or trying to conceive b.Yes-I am currently pregnant c.Possibly-I could be pregnant d.Trying to conceive e.I am breastfeeding, chestfeeding or bottlefeeding with breastmilk | Multiselect - cannot accept “a” with any other choices. | If b or c → Red Flag If d → Green Flag (eligible; no trying to conceive restriction) If e → Green Flag (eligible; no breastfeeding restriction) Possibly pregnant (c) is handled the same as pregnant (b). | Red Flag (b or c) → Reject |  | Pregnancy | b or c: PCP (OB/midwife) |
|  | Did the treatment from your last Ecura visit ([drug], [date]) clear your symptoms? | a. Yes b. No | Single select | If b → Red Flag | Red Flags → Reject |  | NEW — needs physician approval Shown: Shown when the record has an Ecura yeast visit in the past 2 months | PCP |
| Are your current symptoms similar to a previous yeast infection? |  | Yes — this feels like the same symptoms as before  No — this is my first time  I am not sure |  |  |  |  |  |  |
| Do you have concerns about a sexually transmitted infection? |  | Yes  No | Single select | If yes → Red Flag (testing needed before treatment) | NEW — needs physician approval |  |  |  |
| Which symptoms are you experiencing? |  | Thick, white, cottage cheese-like discharge  Vaginal itching  Burning with urination  Vaginal soreness or redness  Vulvar swelling  None of the above | Multiselect | If f→ Red Flag | Red flag →Reject |  | Inconsistent symptoms |  |
| Do you have any of the following symptoms that may suggest a different condition? |  | a) Thin, gray, or watery discharge with a fishy odor   b) Lower abdominal or pelvic pain  c) Fever (temperature of 100.4°F or greater) or chills  d) Green or yellow discharge  e) None of the above | Multi-select | If a → yellow flag  If b, c, or d → Red flag | Red Flags→ Reject |  | Coinfection  Severe symptoms | b, c, d: Urgent Care |
|  | Is there a fishy odor, especially after sex? | a. Yes b. No | Single select | If a → Yellow Flag | End of Visit Summary suggests a BV visit if symptoms continue |  | Automates an existing v5 rule Shown: Follow-up when “Thin, gray, or watery discharge” is selected (refines the existing yellow flag) |  |
| How long have you had symptoms? |  | Less than 3 days  3 to 7 days  More than 7 days  Not sure |  |  |  |  |  |  |
| System — prior Ecura yeast visits (cross-visit) |  | Automatic from the record | System check | Ecura yeast visits in the past 12 months are a minimum for the patient’s count of PREVIOUS episodes (the current episode is not counted) If previous episodes ≥ 2 (this is the 3rd or more in under a year — CDC definition of recurrent VVC) → Red Flag If previous episodes = 1 → Yellow Flag | Red Flags → Reject |  | NEW — needs physician approval (replaces the 4th-visit rule) Shown: Runs with the previous-episodes question | PCP / Gynecology |
| Not counting this current infection, how many yeast infections have you had in the past 12 months? (Include any diagnosed or treated outside Ecura, including over-the-counter treatment) |  | a) None b) 1 c) 2 d) 3 or more | Single select | Previous episodes = 1 → Yellow Flag Previous episodes ≥ 2 → Red Flag (this is the 3rd or more in under a year — CDC definition of recurrent VVC) The Ecura record is a minimum for this count | Red Flags → Reject |  |  | PCP / Gynecology |
| Do you have any of the following medical conditions? |  | Diabetes (type 1 or type 2) → follow-up: most recent hemoglobin A1c (less than 7% / 7–8% / greater than 8% / don’t know) HIV/AIDS Chemotherapy or radiation therapy Organ transplant on immunosuppressive medications Long-term oral steroids (e.g., prednisone) |  | Diabetes with A1c greater than 8% → Red Flag; other diabetes → Yellow Flag Chemotherapy/radiation or transplant → Red Flag HIV or long-term steroids → Yellow Flag | Red Flags → Reject |  |  |  |
| Do you have any of the following conditions? (Select all that apply) |  | Liver disease or history of liver problems 🟡  Kidney disease 🟡  Heart rhythm problems (prolonged QT interval, arrhythmia) 🟡  None of the above |  | Liver disease or heart rhythm problems → Yellow Flag and hide fluconazole (QT added per fluconazole labeling) Kidney disease → Yellow Flag | Modification |  | Modification |  |
| Are you currently taking antibiotics? |  | a) Yes b) No | Single-select |  |  |  |  |  |
| If applicable, please provide allergies to medications:  (For returning patients:  Please review and update your previously provided allergy information as needed.) |  | (Patient provides information) | Free text | If allergies present→ allergy  flag |  |  | [Rx name/class] |  |
| If applicable, please provide name of medications you are taking:  (For returning patients:  Please review and update your previously provided medication information as needed.) |  | (Patient provides information) | Free text | None |  |  |  |  |
| System — warfarin |  | Interacting medication confirmation (universal row) | System check | If confirmed → Yellow Flag | Hide oral fluconazole (single and two-dose) |  | NEW — needs physician approval Shown: Medication step |  |
| How would you like your treatment selected? |  | a) My clinician will choose the best option for me  b) I would like to choose from recommended options | Single-select | If a → Go to follow-up question  If b → Consent |  |  |  |  |
|  | Select your preferred treatment | Oral antifungal (convenient single or two-dose treatment):a) Fluconazole 150 mg — take 1 tablet by mouth as a single dose for uncomplicated infection. 1 tablet. 0 refills.b) Fluconazole 150 mg (2-dose) — take 1 tablet by mouth on day 1, then another tablet 72 hours later for more severe infection. 2 tablets. 0 refills.Vaginal antifungal (local treatment):c) Miconazole 2% vaginal cream — insert 1 full applicator (5 g) vaginally at bedtime for 7 days. 1 kit. 0 refills.d) Clotrimazole 1% vaginal cream — insert 1 full applicator (5 g) vaginally at bedtime for 7 days. 1 kit. 0 refills.e) Terconazole 0.4% vaginal cream (prescription) — insert 1 full applicator (5 g) vaginally at bedtime for 7 days. 1 tube (45 g) with applicator. 0 refills. f) Terconazole 0.8% vaginal cream (prescription) — insert 1 full applicator (5 g) vaginally at bedtime for 3 days. 1 tube (20 g) with applicator. 0 refills. g) Terconazole 80 mg vaginal suppository (prescription) — insert 1 suppository vaginally at bedtime for 3 days. 3 suppositories. 0 refills. h) I prefer my clinician to choose | Single-select | Patient-facing reasons on each option: Fluconazole single dose — typical mild to moderate infection; one pill Fluconazole two doses — more severe symptoms (a lot of redness, swelling, soreness) Miconazole or clotrimazole cream — treat the area directly, or if fluconazole can’t be taken Terconazole cream or suppository — prescription option from a different antifungal group; 3- or 7-night courses | Physician guidance (NEW — needs physician approval): single-dose fluconazole for uncomplicated VVC; two doses 72 hours apart for severe symptoms; topical azoles when fluconazole is hidden (liver disease, QT, warfarin) | Your clinician will review your information before finalizing treatment. |  |  |
| Please confirm before submitting |  | a) I confirm my answers are accurate b) I understand this is not for emergency care c) I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older. d)I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings. d)I understand my clinician may adjust my treatment | Multi-select | Required — select all to proceed |  |  |  |  |
| Analyze questionnaire for acceptance or rejection |  |  |  |  |  |  |  |  |

Medications — Yeast Infection
| Medication | Medication Information |
| Fluconazole 150 mg — single dose | What it is: An antifungal pill (fluconazole) taken once. How it works: Stops the yeast from building its cell membrane. Common side effects: Headache, nausea, stomach discomfort. When to seek care: No improvement in 3–5 days, symptoms that return soon after, fever, chills, or pelvic pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Yellowing of the skin or eyes, or a racing or irregular heartbeat. |
| Fluconazole 150 mg — two doses | What it is: An antifungal pill (fluconazole) taken as two doses, 72 hours apart. How it works: Stops the yeast from building its cell membrane; the second dose helps clear more severe infections. Common side effects: Headache, nausea, stomach discomfort. When to seek care: No improvement in 3–5 days, symptoms that return soon after, fever, chills, or pelvic pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. Yellowing of the skin or eyes, or a racing or irregular heartbeat. |
| Miconazole 2% vaginal cream | What it is: An antifungal vaginal cream (miconazole). How it works: Kills the yeast directly in the vagina with little absorption into the body. Common side effects: Mild burning, itching, or irritation. Oil-based creams can weaken latex condoms and diaphragms for up to 72 hours. When to seek care: No improvement in 3–5 days, symptoms that return soon after, fever, chills, or pelvic pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Clotrimazole 1% vaginal cream | What it is: An antifungal vaginal cream (clotrimazole). How it works: Kills the yeast directly in the vagina with little absorption into the body. Common side effects: Mild burning, itching, or irritation. Oil-based creams can weaken latex condoms and diaphragms for up to 72 hours. When to seek care: No improvement in 3–5 days, symptoms that return soon after, fever, chills, or pelvic pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Terconazole 0.4% vaginal cream | What it is: A prescription antifungal vaginal cream (terconazole). How it works: Kills the yeast directly in the vagina with little absorption into the body. Common side effects: Mild burning, itching, or irritation. Oil-based creams can weaken latex condoms and diaphragms for up to 72 hours. Headache is possible. When to seek care: No improvement in 3–5 days, symptoms that return soon after, fever, chills, or pelvic pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Terconazole 0.8% vaginal cream | What it is: A prescription antifungal vaginal cream (terconazole), 3-night course. How it works: Kills the yeast directly in the vagina with little absorption into the body. Common side effects: Mild burning, itching, or irritation. Oil-based creams can weaken latex condoms and diaphragms for up to 72 hours. Headache is possible. When to seek care: No improvement in 3–5 days, symptoms that return soon after, fever, chills, or pelvic pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |
| Terconazole 80 mg vaginal suppository | What it is: A prescription antifungal vaginal suppository (terconazole). How it works: Kills the yeast directly in the vagina with little absorption into the body. Common side effects: Mild burning, itching, or irritation. Oil-based creams can weaken latex condoms and diaphragms for up to 72 hours. Headache is possible. When to seek care: No improvement in 3–5 days, symptoms that return soon after, fever, chills, or pelvic pain; Signs of an allergic reaction (hives, swelling of the face or lips, trouble breathing) — call 911. |

End of Visit Summary — Yeast Infection
Thank you for taking a moment to share your health information with us.
Based on your responses, your symptoms may be consistent with a vaginal yeast infection. Treatment with antifungal medication typically resolves symptoms quickly.
Your clinician will review your information carefully and select the safest and most appropriate treatment based on your symptoms, medical history, allergies, and any medications you are taking.
Personalized Notes (shown only when they apply)
- A fishy odor can be a sign of bacterial vaginosis (BV) rather than a yeast infection. If it continues after treatment, please start a BV visit.
- [Developer: Shown only when a fishy odor is reported]
- Because of your liver or heart rhythm condition, fluconazole pills aren’t offered — a vaginal antifungal works locally instead.
- [Developer: Shown only with liver disease or a heart rhythm condition (NEW — needs physician approval)]
What to Expect
- Symptoms usually begin improving within 1-2 days of starting treatment
- Complete the full course of vaginal treatment even if symptoms improve early
- A second fluconazole dose 72 hours after the first may be recommended for moderate infections
When to Seek Care
- No improvement within 3-5 days of treatment
- Symptoms worsen or return shortly after treatment
- Development of fever, chills, or pelvic pain — may indicate a more serious infection
- Signs of medication reaction such as rash or difficulty breathing
General Education and Prevention Tips
- Wear breathable cotton underwear
- Avoid tight-fitting clothing especially in warm weather
- Change out of wet clothing such as bathing suits promptly
- Avoid douching or scented vaginal products
- Take a probiotic when using antibiotics to reduce the risk of yeast infection
- Keep blood sugar controlled if you have diabetes
Medication Information
INSERT  SELECTED MEDICATION FROM “MEDICATION  INFORMATION” HERE
Your clinician will send your prescription to your preferred pharmacy and message you if any additional information is needed.
You're in good hands. A board-certified physician will review your visit within 2 hours. No waiting rooms, no runaround, just real care.
Thank you for choosing Ecura Health.




