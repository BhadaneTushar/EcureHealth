# Client email decisions — Dr. Erica Perez (dreperezdo@gmail.com / ecurahealth@gmail.com)

Pulled from Gmail on 2026-11-06. 14 threads matched; 9 are calendar invites or scheduling only (no requirement content).
Source threads: T1 "Design Prototype for Review" (Erica 28-Oct, 29-Oct) · T2 "Design Prototype (Updated)" (Erica 30-Oct) ·
T3 "Clarification Required on Queries in the Attached Sheet" (Erica 2-Nov ×4, 4-Nov, 6-Nov) · T4 "Clarifications and Pending Inputs Required" (Thinkitive 29-Oct, no reply in thread).

ID format: E-<date>-<n>. "Src" = thread + date.

## 28-Oct — prototype feedback (T1, forwarded by Shubham)
- E-1028-01 Home "Three steps" step 2 image: replace (UTI visit/yeast summary mismatch). New image supplied.
- E-1028-02 Copy: "in under 2 hours" → "typically within 2 hours".
- E-1028-03 Copy: "Plan B" → "Emergency Contraception".
- E-1028-04 Remove "24/7" claim. Add FAQ: physician reviews 7am–1am ET, 7 days; most reviewed within ~2 h. Intake open 24/7; after 1am the visit waits and is reviewed from 7am in submission order.
- E-1028-05 "Ecura Health LLC" → "Ecura Health PLLC".
- E-1028-06 Remove "Available across most U.S. States"; state text: CA, CT, FL, PA, IL, IA, ME, MI, NC, WI, "with additional states to follow".
- E-1028-07 Footer "Physician Credentials" link (HTML supplied); physician must be able to update it herself.
- E-1028-08 Urgent care vs Ecura table, "Leave home?" row: "Never" → "No visit needed".
- E-1028-09 UTI condition page too dense/repetitive; pregnancy answer is a red flag patients may manipulate; suggested intro "Burning or frequent urination? Get UTI treatment online from a board-certified physician. $39.99, charged only if approved. No appointment needed." Asks: is the portal invite sent on approval or on completion? (open)
- E-1028-10 Questionnaire Submit: questions + consent → Submit; red flags → referred; eligible → payment + final submission → physician review.
- E-1028-11 Physician dashboard setting for clinical hours (start/end) that drives hero page, patient portal etc.
- E-1028-12 New auto-response templates + corrections to previous auto-responses (PDFs supplied).

## 29-Oct — prototype feedback (T1)
- E-1029-01 UTI treatment: patient chooses ONE antibiotic option; form is part of the option (pill option cannot also pick liquid).
- E-1029-02 Refill bridge price $39.99.
- E-1029-03 HTN refill bottle photo: allow multiple images with guidance (1 name on label, 2 dose/directions, 3 last refill).
- E-1029-04 HTN refill: BMP upload optional; if uploaded, 90-day supply option available.
- E-1029-05 Work/school note: backdate up to 3 days.

## 30-Oct — (T2)
- E-1030-01 Keep "Team & Access" tab in provider portal (future staff as states are added).

## 2-Nov — Questions Sheet completed + additional items (T3)
- E-1102-01 No separate Refill section (portal or website). "Chronic Medication Refill" is a category in the condition list, treated like a condition.
- E-1102-02 Card charged automatically on approval; no "pay after approval" step for the patient.
- E-1102-03 Asks: warning when patient starts questionnaire after hours? (request → yes)
- E-1102-04 Asks: can physician create own autoresponder templates? (request)
- E-1102-05 Visit queue intake section must show all patient responses in the real build.
- E-1102-06 Analytics section in physician dashboard (business overview).
- E-1102-07 Treatment Preference: restore medication CARDS (name, strength, dosage, duration, formulation, extra info; preferred option highlighted), separate oral/liquid, optional additional-therapy section. No dropdown. Physician makes final decision.
- E-1102-08 Drug Allergies: two bordered cards — Card 1 treatment-option allergies (condition meds, multi-select); Card 2 free text + "No known drug allergies". NKDA not preselected and mutually exclusive with any allergy.
- E-1102-09 Restore horizontal questionnaire progress bar (current step + overall progress); no left vertical nav.
- E-1102-10 "How it works": alternating image/text layout; Step 2 large phone mockup, transparent background.
- E-1102-11 Rule: client HTML is the patient-facing design reference; material changes discussed with her first.
- E-1102-12 Docs supplied: Pharmacy Toolkit, Refill CIF, EMR Dev Spec, Rejection Response Library, Autoresponder Templates, Messaging System Reference.
- E-1102-13 Work/school note samples (general + clinical) and template fields; note content generated from patient responses.
- E-1102-14 Payments: Stripe (fallback Square). NO PHI in any Stripe field (descriptions, receipts, metadata) — e.g. "Ecura Health visit", "Ecura Health work note", never condition/medication/symptom.

## 4-Nov (T3)
- E-1104-01 Medication list: all 52 conditions; strength, form, qty, refills, NDC. Notes say when option is hidden/shown (pregnancy, breastfeeding, interacting meds). OTC meds still sent as prescriptions (labeled directions). NDCs to be checked against eRx drug database.

## 6-Nov — v7 specs + answers to Thinkitive questions (T3)
Docs: CIF Library v7 New Visit & Returning Visit; Medication Master List v7 (.xlsx, one row per option per condition); NDC list v7; Adaptive Questionnaires v7 (HTML per condition); Ask-for-Clarification Library (.xlsx); live CIF Google Doc (WIP).
- E-1106-01 Directions per option per condition ("How to take it", "Quantity / refills"); same drug may differ by condition. Generated from answers: nicotine strength, ivermectin tablets by weight (scabies), oseltamivir stop date = 7 days after last exposure.
- E-1106-02 Unsafe options: HIDDEN for medical safety (pregnancy, interacting meds, age, health conditions). GREYED with label for patient history: "Allergy on file", "Caused side effects before". Ordering: worked-before first, didn't-help last. No safe option left → message, cannot submit.
- E-1106-03 Strength/size choice: Patient chooses (required dropdown on the option, e.g. tretinoin form+strength, eczema cream vs ointment; eyelash 3 mL vs 5 mL are separate options) · System sets (nicotine, ivermectin) · Single strength. Physician can change strength/form/qty at approval in every case.
- E-1106-04 Two-prescription options sent together at approval as two Rx: Vagifem (18 inserts 0 RF + 8 inserts monthly 3 RF, start after wk 4); Varenicline (0.5 mg starter ×11 + 1 mg ×56, 2 RF); Intertrigo (ketoconazole 2% 30 g + hydrocortisone 2.5% 30 g). Pharmacy note on the continuation Rx to avoid duplicate fill.
- E-1106-05 Allergies: fixed allergy buttons per condition + free text, both matched to drug/class keywords; class allergy greys every option in class (sulfa→Bactrim; penicillin→amox-clav; cephalosporin→cephalexin, cefdinir; tetracyclines→doxy, minocycline; azoles by name). Penicillin also greys cephalosporins ONLY if severe reaction (anaphylaxis, swelling, serious skin reaction).
- E-1106-06 Prescribing outside list: patient choices limited to list; at approval physician can change dose/qty or pick from searchable formulary. Off-list requires short reason, recorded in visit, patient notified, End of Visit Summary updated. Patient consent at submission: "I understand my clinician may adjust my treatment".
- E-1106-07 Each of 252 options has: how to take, common side effects, important precautions, when to stop/seek care. Shown in Medication information panel per option and in End of Visit Summary. Rows "NEW — needs physician approval" wording may change.
- E-1106-08 CIF: missing conditions + bridging refills completed.
- E-1106-09 Age: patient enters DOB; age calculated from DOB on day of submission (replaces yes/no).
- E-1106-10 State question wording: "What state are you located in right now?" (current location, not home address).
- E-1106-11 Referral urgency column added to CIF (urgency level of referral by answers).
- E-1106-12 Physician can send a NEW prescription in response to a patient message (e.g. not working / side effects) while the 7-day message window is open.
- E-1106-13 Request: alternative hero page prototypes ("more lively") — design task.
- E-1106-14 NDC information updated (changes marked in v7 list).

## Open / unanswered
- T4 (29-Oct, Thinkitive → Erica): Refill alternative name; Privacy Policy & Terms content; consent forms content; work-note charge for already-submitted visit; refund process — no reply in this thread (some may be in the Questions Sheet answers).
- E-1028-09 portal invite timing (approval vs completion).
