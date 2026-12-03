| Story | Q | Class | Proposed answer |
|---|---|---|---|
| ECURA-122 | 2 | A | Only to new ones. Visits already started (e.g. a clarification already sent) keep the values they started with. Same as ECURA-47 Q2 / ECURA-62 Q3. |
| ECURA-122 | 3 | A | Super Admin only; changes recorded in the audit log. Story wording "Provider" changes to Super Admin. Same as ECURA-104 Q2. |
| ECURA-128 | 1 | B | 51 conditions in 7 categories, per Dr. Perez's list, plus Bridge Refills (blood pressure, cholesterol, thyroid) and Work & School Notes as separate services. (Dr. Perez, Questions Sheet R42) |
| ECURA-128 | 3 | A | No. General Health (Anxiety & habits; Joints) replaces Musculoskeletal & Joints; gout is under General Health > Joints. Same as ECURA-65 Q2. |
| ECURA-140 | 1 | B | No. Continue is disabled, the patient-facing warning is shown and a "Return to Condition" button is offered; no "Change my answer" option. (CIF v7) |
| ECURA-140 | 2 | A | No. The age hard stop is 18+ only; other age logic is done as option or flag rules using age. Same as ECURA-74 Q2. |
| ECURA-150 | 1 | B | No. Eligibility stops show the standard stop message only; non-urgent eligibility exclusions do not generate an urgent-care referral or a list of urgent cares. (Dr. Perez, Questions Sheet R33) |
| ECURA-153 | 1 | B | 1-3 minutes. (client prototype) |
| ECURA-159 | 1 | A | Taken from each condition's CIF v7 Introduction. Only the Super Admin edits and publishes it (draft/publish, no separate approval step). Same as ECURA-53 Q1. |
| ECURA-167 | 1 | B | 30, 60 or 90 days for all three conditions. For HTN the 90-day option shows only when a BMP image is uploaded. (Refill CIF; Dr. Perez email 28-Oct) |
| ECURA-168 | 2 | B | The visit fee is $39.99 for New Visit and Bridge Refill. When a work/school note is added, the add-on price (still open, ECURA-47 Q1) is added to the total shown. (Dr. Perez email 28-Oct; Questions Sheet R5) |
| ECURA-208 | 1 | A | One-time code by email or SMS, per the patient's preference, valid 15 minutes. Set up at activation, right after the password. Same as ECURA-41 Q1 / ECURA-32 Q2. |
| ECURA-208 | 2 | A | Yes. Patient 2FA is mandatory, no toggle. |
| ECURA-208 | 3 | A | Use "Email or password is incorrect." (same as ECURA-26 Q1). For an account not yet activated, show "Activate your account using the code we emailed you." |
| ECURA-209 | 1 | A | Yes. Min 8 characters, 1 capital, 1 number, 1 symbol; "Passwords don't match." when the two entries differ. Same as ECURA-29 Q1. |
| ECURA-209 | 2 | A | Yes. Reset link valid 60 minutes, single use; a new request invalidates earlier links; expired link shows "This link has expired. Request a new one." Same as ECURA-29 Q2. |
| ECURA-209 | 3 | A | "If an account exists for this email, we've sent a password reset link." Shown whether or not the account exists. Same as ECURA-29 Q3. |
| ECURA-211 | 1 | B | DOB can be corrected only through Ecura support with ID verification. Age is recalculated from the verified DOB at each submission, and under 18 is a hard stop; the stored website eligibility result is not changed. (CIF v7) |
| ECURA-217 | 1 | A | No warning. While the patient is active the refresh token keeps them signed in; an inactive patient is signed out when the access token expires. Same as ECURA-35 Q2. |
| ECURA-217 | 2 | A | Yes. Answers in an unfinished visit are kept as a draft and restored after the next sign-in. Same as ECURA-35 Q3. |
| ECURA-218 | 1 | A | Current password only; no 2FA code. Same as ECURA-38 Q2. |
| ECURA-218 | 2 | A | Yes. All sessions are signed out, including the current one; the patient signs in again with the new password. Same as ECURA-38 Q3. |
| ECURA-220 | 1 | A | Yes. Min 8 characters, 1 capital, 1 number, 1 symbol. Same as ECURA-29 Q1. |
| ECURA-220 | 2 | A | Yes. The second factor (email or SMS code) is set up during activation, right after the password. Same as ECURA-32 Q2. |
| ECURA-220 | 3 | A | Yes, a 6-digit code valid 15 minutes. Wrong code: "That code isn't right. Check your email and try again."; expired code: "This code has expired. Request a new code." 5 wrong tries lock for 15 minutes. |
| ECURA-228 | 1 | B | Yes. A standalone note visit still needs proof of identity (ID + selfie). (Dr. Perez, call 2026-10-29) |
| ECURA-228 | 2 | B | ID + selfie for now; Dr. Perez may change the method later, so it must be replaceable. (Dr. Perez, call 2026-10-26) |
| ECURA-242 | 1 | B | After submission the patient asks by message and Dr. Perez changes the pharmacy before sending; no self-service change on a submitted visit. (Dr. Perez, call 2026-10-29) |
| ECURA-245 | 1 | B | "Verified" means the questionnaire was accepted at Submit (no red flag), not ID verification. Order: photos > ID > home address > pharmacy > card. (Dr. Perez email 28-Oct; CIF v7) |
| ECURA-250 | 3 | B | Use the client wording: "I understand my clinician may adjust my treatment" (required). (CIF v7; Dr. Perez email 6-Nov) |
| ECURA-251 | 1 | B | Dr. Perez supplies it, and it is done for all 252 options. Rows marked "NEW — needs physician approval" are still under her review and may change. (Dr. Perez email 6-Nov) |
| ECURA-253 | 2 | B | Use the CIF v7 wording: "Your profile lists these allergies: [list]. Is this still accurate?" (returning) and "If applicable, please provide allergies to medications:". (CIF v7) |
| ECURA-259 | 1 | A | Yes. Hide wins: the option is hidden and no reason is shown. Same as ECURA-83 Q1. |
| ECURA-259 | 2 | B | No summary line. Hidden options are never explained to the patient; greyed options show their own label ("Allergy on file", "Caused side effects before"). (CIF v7; Dr. Perez email 6-Nov) |
| ECURA-260 | 1 | B | One optional add-on, only where the condition's CIF v7 defines one, so at most two prescriptions per visit, sent together as two prescriptions. (CIF v7; Dr. Perez email 6-Nov) |
| ECURA-263 | 1 | B | "No safe medication option available. Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in person care or contact your primary care physician." Level of care is the CIF's per-condition value (e.g. Birth Control: PCP (OB/midwife)); PCP where none is set. (CIF v7) |
| ECURA-276 | 2 | B | The answers whose CIF v7 Referral Urgency is "ER" (Go to the emergency room now). Rows with no urgency: see ECURA-311 Q2. (CIF v7) |
| ECURA-278 | 1 | A | Red flag: the patient finishes the form; at Submit they get the In-Person Care Recommendation, the visit is saved and flagged, and is not charged. Same as ECURA-311 Q1. |
| ECURA-285 | 2 | B | Optional. For HTN, uploading a BMP image unlocks the 90-day supply. (Dr. Perez email 28-Oct) |
| ECURA-293 | 1 | A | Per CIF v7, as flags not hard stops: BV 3rd visit/12 mo > Red; yeast 2 or more previous episodes/12 mo > Red (1 > Yellow); cold sores 3rd/12 mo > Yellow; gout 2nd/12 mo > Yellow; menstrual cramps 3rd/6 mo > Yellow; UTI "3 or more UTIs" > Red. Editable per condition. Same as ECURA-56 Q2. |
| ECURA-302 | 1 | B | No. Their CIF v7 sections have no photo question. (CIF v7) |
| ECURA-303 | 1 | B | Yes. Standalone note patients still prove their identity (ID + selfie). Same as ECURA-228 Q1. (Dr. Perez, call 2026-10-29) |
| ECURA-315 | 1 | B | "You are starting this visit outside our review hours (7am-1am ET). You can complete it now; a physician will review it when we open at 7am ET." (Dr. Perez, call 2026-11-02; hours from her email 28-Oct) |
| ECURA-323 | 1 | B | 30, 60 or 90 days for all three conditions; for HTN the 90-day option needs a BMP upload. Same as ECURA-167 Q1. (Refill CIF; Dr. Perez email 28-Oct) |
| ECURA-323 | 2 | B | Use the client wording: "I understand this is a refill service and not a substitute for routine in-person monitoring of my blood pressure" and "This visit counts toward your hypertension refill limit." (Refill CIF; client HTN prototype) |
| ECURA-329 | 2 | B | Yes, a required confirmation: "Ecura Health work and school notes are subject to the following limits per patient. Please confirm your usage before proceeding." (client work-note prototype) |
| ECURA-330 | 1 | B | Yes. The add-on note is part of the same visit, not a separate visit. (Dr. Perez, call 2026-10-29) |
