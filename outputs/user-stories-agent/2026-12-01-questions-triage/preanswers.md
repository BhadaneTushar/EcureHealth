# Pre-answers — ECURA-113 to end (draft, not written to the sheet)

Classes: A = decided (binding decision) · B = client source · C = recommend · D = client only.
Skipped: questions already answered in answers-by-key.json.
ECURA-250 Q2, ECURA-132 Q2 and ECURA-305 Q1 repeat parked items (ECURA-62 Q2, ECURA-47 Q1); they are marked D and not answered.

## ECURA-113
- Q1 [C] How is {review_eta} calculated
  1. Inside review hours: submission time + 2 hours. Outside review hours: next opening (7am ET) + 2 hours. No queue position is shown.   (why: CIF v7 promises review "within 2 hours" and the physician default SLA is 2 h; queue position is not tracked anywhere in the client sources.)
- Q2 [C] Are 1am and 7am inclusive ends
  2. 7:00am ET is inclusive and 1:00am ET is exclusive: a visit submitted at 1:00am or later waits until 7:00am.   (why: Hours 7am-1am ET come from Dr. Perez (email 28-Oct: "If you submit after 1am, your visit waits in line and is reviewed when we open at 7am."); only the boundary is our default.)

## ECURA-119
- Q1 [C] Expired licence stops counting automatically
  1. Yes. From the expiry date the state counts as unlicensed: new visits from that state hit the unlicensed-state hard stop, and prescription transmit for that state is blocked.   (why: Dev Spec gates transmit on licensed states, and unlicensed state is already a hard stop; an expired licence is not a valid licence.)
- Q2 [C] Days before expiry shown as "expiring"
  2. 60 days. The licence shows "Expiring" from 60 days before expiry, and the physician and Super Admin get reminders at 60, 30 and 7 days.   (why: Gives enough time for state renewal; there is no client value.)
- Q3 [C] Super Admin manages licences for other Physicians
  3. Yes. The Super Admin can add, edit and remove licences for any Physician; a Physician can maintain their own. At launch Dr. Perez is the only physician.   (why: Super Admin controls all configuration (call 2026-11-02) and the Physician role exists for later physicians.)

## ECURA-122
- Q1 [C] Full list of configurable limits and timers
  1. Configurable: clarification wait (72 h), clarification reminders (24 h and 48 h), message window (7 days), unreviewed-visit expiry (value to be set by Dr. Perez). Fixed, not configurable: session timeouts (physician 4 h, patient 2 h) and lockout (5 tries, 15 min).   (why: Values from QS R24-R25, CIF v7 and Dev Spec §7.1; security values stay fixed like the lockout.)
- Q2 [A] Change applies to running visits or new only
  2. Only to new ones. Visits already started (e.g. a clarification already sent) keep the values they started with. Same as ECURA-47 Q2 / ECURA-62 Q3.
- Q3 [A] Who can change them
  3. Super Admin only; changes recorded in the audit log. Story wording "Provider" changes to Super Admin. Same as ECURA-104 Q2.

## ECURA-128
- Q1 [B] Final condition list and count
  1. 51 conditions in 7 categories, per Dr. Perez's list, plus Bridge Refills (blood pressure, cholesterol, thyroid) and Work & School Notes as separate services. (Dr. Perez, Questions Sheet R42)
- Q2 [C] Search matches medications and symptoms too
  2. Search matches condition names and each condition's search terms only. Symptoms are covered by adding them as search terms; medication names are not matched.   (why: Dev Spec names condition-name search; search terms (ECURA-59) let Dr. Perez add symptom words without a separate engine.)
- Q3 [A] Is "Musculoskeletal & Joints" shown
  3. No. General Health (Anxiety & habits; Joints) replaces Musculoskeletal & Joints; gout is under General Health > Joints. Same as ECURA-65 Q2.

## ECURA-132
- Q1 [C] Wording: fee does not include medication
  1. "The $39.99 visit fee covers your physician review. Medication is paid for separately at your pharmacy."   (why: Policy is confirmed (call 2026-08-23: patients pay for their own medications); only plain wording is needed.)
- Q2 [D] Work/school note add-on price
  2. Open: add-on note price to be set by Dr. Perez (same open item as ECURA-47 Q1).

## ECURA-137
- Already answered: Q1-Q3

## ECURA-140
- Q1 [B] Is "Change my answer" allowed
  1. No. Continue is disabled, the patient-facing warning is shown and a "Return to Condition" button is offered; no "Change my answer" option. (CIF v7)
- Q2 [A] Condition-specific age bands
  2. No. The age hard stop is 18+ only; other age logic is done as option or flag rules using age. Same as ECURA-74 Q2.

## ECURA-141
- Q1 [C] What is stored when a returning patient is hard-stopped
  1. No visit is created and nothing reaches the physician; the existing account and past visits are unchanged. Only an audit entry (date, condition, stop reason) is kept.   (why: Hard stops create no case (Requirements Summary L109); an audit entry keeps traceability without saving answers.)
- Q2 [C] Returning patient with sex never asked picks a sex-specific condition
  2. The sex-at-birth question is asked once on that visit, saved to the profile and the sex hard stop applied; after that it comes from the profile.   (why: Every CIF asks sex at birth; returning patients skip it only because the value is already stored.)

## ECURA-143
- Q1 [D] When legal texts arrive; placeholder
  1. Date to be confirmed by Dr. Perez (her lawyers are drafting). Until then each page shows a marked placeholder ("Legal text pending"), and launch needs the final texts.
- Q2 [D] Contact page details
  2. Dr. Perez to supply support phone, email, business address and contact hours, and say if a contact form is wanted. The page reads them from the practice profile (ECURA-104).

## ECURA-149
- Q1 [C] Visit-type label values
  1. "New Visit" (acute), "Bridge Refill" (refill) and "Work or School Note" (standalone note).   (why: Dr. Perez renamed refill to "Bridge Refills" (Questions Sheet R42); the other labels match the existing design.)
- Q2 [C] Choice shown in the portal too
  2. Yes. Signed-in patients get the same New Visit / Work or School Note choice when they start a visit in the portal.   (why: Returning patients start visits from the portal; one entry flow avoids two behaviours.)

## ECURA-150
- Q1 [B] PCP + two urgent cares for eligibility stops
  1. No. Eligibility stops show the standard stop message only; non-urgent eligibility exclusions do not generate an urgent-care referral or a list of urgent cares. (Dr. Perez, Questions Sheet R33)
- Q2 [C] Source of nearby urgent cares; location denied
  2. Use a places/maps API (same provider as pharmacy search) around the device location. If location is denied, ask for a ZIP code; if none is given, show the recommendation without a list.   (why: Dr. Perez wants the current location (call 2026-10-29); ZIP fallback matches the pharmacy search pattern.)

## ECURA-153
- Q1 [B] Intake time 1-3 or 3-5 minutes
  1. 1-3 minutes. (client prototype)
- Q2 [C] "No account needed" copy
  2. "No account needed to check if you're eligible." The account is created after the eligibility questions pass.   (why: Per the 10-26 call the account is created after eligibility, so the claim is only true for that step.)
- Q3 [D] Comparison table figures approved
  3. Dr. Perez to approve or supply the urgent care and typical telemedicine figures (price, wait time) before launch.

## ECURA-158
- Q1 [C] Licence numbers, NPI, expiry, state badges on credentials page
  1. Show name, board certification, NPI and "Licensed in" state badges. Do not show licence numbers or expiry dates.   (why: NPI and licensed states are public and build trust; numbers and dates add upkeep and give patients nothing.)
- Q2 [C] Expired licences hidden automatically
  2. Yes. A state whose licence has expired is removed from the public page automatically (same rule as ECURA-119 Q1).   (why: Keeps the public page consistent with eligibility.)

## ECURA-159
- Q1 [A] Source and approver of "who it is for" text
  1. Taken from each condition's CIF v7 Introduction. Only the Super Admin edits and publishes it (draft/publish, no separate approval step). Same as ECURA-53 Q1.
- Q2 [C] Direct URL of Coming soon / Archived condition
  2. Coming soon: the page shows "Coming soon" with no Start visit button. Archived: "This condition is no longer available." with a link to Browse all conditions.   (why: No dead ends, and no way to start a visit on a condition that is not Live.)

## ECURA-161
- Already answered: Q1
- Q2 [C] Does a category index page exist
  2. Yes. Each category has its own page listing its subcategories and conditions (the target of the category tile); "Browse all conditions" stays as the flat list.   (why: Requirements Summary navigation goes category tile > subcategories > conditions; a page per category is the natural target.)

## ECURA-167
- Q1 [B] Base supply options
  1. 30, 60 or 90 days for all three conditions. For HTN the 90-day option shows only when a BMP image is uploaded. (Refill CIF; Dr. Perez email 28-Oct)
- Q2 [B] Methimazole/PTU an exclusion for hypothyroidism
  2. Yes. Methimazole / PTU are excluded (hyperthyroid, specialist required). (client conditions prototype)

## ECURA-168
- Q1 [C] Placement and wording of after-hours warning
  1. A notice at the start of the questionnaire, before the first question, when outside 7am-1am ET: "You are starting this visit outside our review hours (7am-1am ET). You can complete it now; a physician will review it when we open at 7am ET." The patient can continue.   (why: Dr. Perez asked for it (email 1-Nov) and approved the demo text on the 11-02 call; written wording does not exist.)
- Q2 [B] Fee changes by visit type
  2. The visit fee is $39.99 for New Visit and Bridge Refill. When a work/school note is added, the add-on price (still open, ECURA-47 Q1) is added to the total shown. (Dr. Perez email 28-Oct; Questions Sheet R5)

## ECURA-208
- Q1 [A] Patient 2FA method; set up at activation
  1. One-time code by email or SMS, per the patient's preference, valid 15 minutes. Set up at activation, right after the password. Same as ECURA-41 Q1 / ECURA-32 Q2.
- Q2 [A] Confirm patient 2FA mandatory
  2. Yes. Patient 2FA is mandatory, no toggle.
- Q3 [A] Sign-in and activation messages approved
  3. Use "Email or password is incorrect." (same as ECURA-26 Q1). For an account not yet activated, show "Activate your account using the code we emailed you."

## ECURA-209
- Q1 [A] Password rule and "Passwords don't match."
  1. Yes. Min 8 characters, 1 capital, 1 number, 1 symbol; "Passwords don't match." when the two entries differ. Same as ECURA-29 Q1.
- Q2 [A] 60-minute link and expiry message
  2. Yes. Reset link valid 60 minutes, single use; a new request invalidates earlier links; expired link shows "This link has expired. Request a new one." Same as ECURA-29 Q2.
- Q3 [A] Confirmation message after reset request
  3. "If an account exists for this email, we've sent a password reset link." Shown whether or not the account exists. Same as ECURA-29 Q3.

## ECURA-211
- Already answered: Q3
- Q1 [B] New DOB makes patient under 18
  1. DOB can be corrected only through Ecura support with ID verification. Age is recalculated from the verified DOB at each submission, and under 18 is a hard stop; the stored website eligibility result is not changed. (CIF v7)
- Q2 [C] Changes apply to next visit or open visit
  2. Next visit only: a visit already submitted keeps the details captured when it started. Pharmacy changes on a waiting visit follow ECURA-242.   (why: Same snapshot rule used for price and content changes; avoids changing what the physician is reviewing.)

## ECURA-217
- Q1 [A] Warning before timeout; extend session
  1. No warning. While the patient is active the refresh token keeps them signed in; an inactive patient is signed out when the access token expires. Same as ECURA-35 Q2.
- Q2 [A] Answers kept on timeout
  2. Yes. Answers in an unfinished visit are kept as a draft and restored after the next sign-in. Same as ECURA-35 Q3.

## ECURA-218
- Q1 [A] Current password or 2FA before change
  1. Current password only; no 2FA code. Same as ECURA-38 Q2.
- Q2 [A] Other sessions ended after change
  2. Yes. All sessions are signed out, including the current one; the patient signs in again with the new password. Same as ECURA-38 Q3.

## ECURA-220
- Q1 [A] Password rule approved
  1. Yes. Min 8 characters, 1 capital, 1 number, 1 symbol. Same as ECURA-29 Q1.
- Q2 [A] 2FA set up at activation
  2. Yes. The second factor (email or SMS code) is set up during activation, right after the password. Same as ECURA-32 Q2.
- Q3 [A] 6-digit code and wrong-code message
  3. Yes, a 6-digit code valid 15 minutes. Wrong code: "That code isn't right. Check your email and try again."; expired code: "This code has expired. Request a new code." 5 wrong tries lock for 15 minutes.

## ECURA-226
- Already answered: Q1
- Q2 [C] Duplicate-email message
  2. "An account with this email already exists. Sign in or reset your password."   (why: Gives returning patients a clear path; sign-in itself stays generic.)

## ECURA-227
- Q1 [C] Reaching the code screen again
  1. From Sign in: entering the email and password of an account not yet activated shows "Activate your account using the code we emailed you." and opens the code screen with Resend code.   (why: Reuses the sign-in entry point; no extra page needed.)
- Q2 [C] Resent code invalidates earlier; resend limit
  2. Yes, a resent code makes the earlier code invalid. Resend is available after 60 seconds, up to 5 times per hour.   (why: Same pattern as the 2FA code; limits abuse.)
- Q3 [C] Staff can resend activation
  3. Yes. Staff can resend the activation from the patient record; it sends the same email with a new code.   (why: Support case in EPIC-USR-US-004; Staff already see patient contact details.)

## ECURA-228
- Already answered: Q3
- Q1 [B] ID and selfie for standalone note visit
  1. Yes. A standalone note visit still needs proof of identity (ID + selfie). (Dr. Perez, call 2026-10-29)
- Q2 [B] Verification method final
  2. ID + selfie for now; Dr. Perez may change the method later, so it must be replaceable. (Dr. Perez, call 2026-10-26)

## ECURA-238
- Q1 [C] Fallback when location denied; screen order
  1. Order: photos > ID > home address > pharmacy > card. Pharmacy search defaults to device location, falls back to the home address ZIP when location is denied, and the patient can always type a ZIP.   (why: Putting the address before the pharmacy removes the no-address gap and keeps CIF v7 order photos > ID > pharmacy > payment.)
- Q2 [C] Flag/block pharmacy in other state
  2. No block and no filter. The physician sees a "Pharmacy outside patient's current state" flag on review.   (why: Dr. Perez said not to filter (call 2026-10-29, airport example); a flag still supports her location checks.)
- Q3 [C] Search radius and sort order
  3. 10 miles, sorted nearest first; the patient can search another ZIP.   (why: Dr. Perez prefers the nearest (call 2026-10-29); 10 miles gives enough results outside cities.)

## ECURA-239
- Q1 [C] Saved as preferred when not ticked
  1. Only when ticked. Exception: on a first visit, with no preferred pharmacy yet, the chosen pharmacy is saved as preferred.   (why: Avoids an empty preferred pharmacy without overwriting a chosen one later.)
- Q2 [C] Preferred pharmacy no longer active
  2. Show "Your preferred pharmacy is no longer available. Please choose another." and require a new choice; the old preferred pharmacy is cleared.   (why: Prevents a failed prescription transmit.)

## ECURA-242
- Q1 [B] Self-service change or request
  1. After submission the patient asks by message and Dr. Perez changes the pharmacy before sending; no self-service change on a submitted visit. (Dr. Perez, call 2026-10-29)
- Q2 [C] Physician notified of pharmacy change
  2. Yes. The request is a patient message, so the physician is notified as for any message.   (why: Follows from Q1; no separate notification needed.)

## ECURA-245
- Q1 [B] Meaning of "after the visit is verified"; order
  1. "Verified" means the questionnaire was accepted at Submit (no red flag), not ID verification. Order: photos > ID > home address > pharmacy > card. (Dr. Perez email 28-Oct; CIF v7)
- Q2 [C] Returning patients skip or confirm address
  2. Confirm: the address on file is shown prefilled with Edit; one tap to continue.   (why: Addresses change between visits; confirming costs one tap.)

## ECURA-250
- Already answered: Q1
- Q2 [D] Missing/discontinued NDC
  2. Open: same item as ECURA-62 Q2 (parked for discussion).
- Q3 [B] Treatment-step acknowledgement wording
  3. Use the client wording: "I understand my clinician may adjust my treatment" (required). (CIF v7; Dr. Perez email 6-Nov)

## ECURA-251
- Already answered: Q2
- Q1 [B] Who supplies and approves medication information
  1. Dr. Perez supplies it, and it is done for all 252 options. Rows marked "NEW — needs physician approval" are still under her review and may change. (Dr. Perez email 6-Nov)

## ECURA-253
- Q1 [C] How penicillin reaction severity is asked
  1. Follow-up "What happened when you took penicillin?": Anaphylaxis or trouble breathing / Swelling of face, lips or tongue / Serious skin reaction (blistering, peeling) / Hives or rash only / Stomach upset / Don't remember. The first three and "Don't remember" count as severe. Reaction type for other allergies is optional free text.   (why: Matches Dr. Perez's severe-reaction rule (email 6-Nov); treating "Don't remember" as severe is the safe default.)
- Q2 [B] Allergy prompt wording
  2. Use the CIF v7 wording: "Your profile lists these allergies: [list]. Is this still accurate?" (returning) and "If applicable, please provide allergies to medications:". (CIF v7)

## ECURA-259
- Q1 [A] Hidden and allergy match: no grey label
  1. Yes. Hide wins: the option is hidden and no reason is shown. Same as ECURA-83 Q1.
- Q2 [B] Summary line "2 options are unavailable"
  2. No summary line. Hidden options are never explained to the patient; greyed options show their own label ("Allergy on file", "Caused side effects before"). (CIF v7; Dr. Perez email 6-Nov)

## ECURA-260
- Q1 [B] Maximum number of add-ons
  1. One optional add-on, only where the condition's CIF v7 defines one, so at most two prescriptions per visit, sent together as two prescriptions. (CIF v7; Dr. Perez email 6-Nov)
- Q2 [C] Patient notified when add-on declined
  2. Yes. The approval notice lists the final prescribed medication and shows the add-on as "Not prescribed".   (why: QS R30 requires telling the patient the final prescribed medication; an explicit line avoids confusion.)

## ECURA-263
- Q1 [B] Message wording and level of care
  1. "No safe medication option available. Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in person care or contact your primary care physician." Level of care is the CIF's per-condition value (e.g. Birth Control: PCP (OB/midwife)); PCP where none is set. (CIF v7)
- Q2 [C] Draft kept when no safe option
  2. Yes. Treated like a red flag: the visit is saved and flagged "No safe option" on the physician dashboard, the patient sees the message, and is not charged.   (why: Same handling as red flags (saved + flagged, not charged) and gives Dr. Perez a record.)

## ECURA-268
- Q1 [D] Legal consent forms date and final list
  1. Dr. Perez to give the date and the final consent list and wording from her lawyers; placeholders until then.
- Q2 [C] Single "agree to all" control
  2. No. Each statement has its own required checkbox; no single agree-to-all control.   (why: CIF v7 says "Required to select all"; one checkbox per statement gives a clearer consent record.)
- Q3 [C] Where optional SMS consent is collected
  3. In notification preferences at account activation (editable later in the profile), not on the visit consent step. It is optional and must be on before any SMS, including SMS codes, is sent.   (why: Dev Spec stores sms_consent on the patient, not per visit.)

## ECURA-269
- Q1 [C] Separate review screen or payment submits
  1. No separate review screen. The payment step shows a short summary (condition, medication, pharmacy, total) and its "Submit visit" button is the final submission.   (why: Dr. Perez describes payment plus a final submission as one step (email 28-Oct).)
- Q2 [C] Go back from review to change pharmacy or card
  2. Yes. Edit links on the summary open the pharmacy or card step and return to submit.   (why: Cheap to support and avoids abandoned visits.)
- Q3 [C] Blocking-message wording and step names approved
  3. Use them as written. System messages and step names do not need Dr. Perez's sign-off; clinical and legal text does.   (why: Same approach as other system messages already adopted (sign-in, reset).)

## ECURA-275
- Q1 [B] No CIF answer ends the questionnaire mid-form
  1. Not confirmed. CIF v7 still ends the visit mid-form on some answers: Cold Sore Suppressive (active cold sore > redirect), Male Pattern Baldness and Nausea/Vomiting (HARD STOP), Halitosis and Tickbite ("I do not want treatment" > end visit). These stay as written. (CIF v7)
- Q2 [D] When pain rows are approved
  2. Dr. Perez to give the date for approving the 20 per-condition pain rows marked "NEW — needs physician approval".
- Q3 [D] When cross-visit System rules are approved
  3. Dr. Perez to give the date for approving the 32 cross-visit "System" rules marked "NEW — needs physician approval".

## ECURA-276
- Already answered: Q3
- Q1 [A] Mid-questionnaire 911 screen wanted
  1. No. No mid-form 911 screen; red flags, including emergency-level answers, show only at Submit, through the In-Person Care Recommendation at Emergency level. Same as ECURA-276 Q3 / ECURA-311 Q1.
- Q2 [B] Which answers are emergency-level
  2. The answers whose CIF v7 Referral Urgency is "ER" (Go to the emergency room now). Rows with no urgency: see ECURA-311 Q2. (CIF v7)

## ECURA-278
- Already answered: Q2
- Q1 [A] "No" to diagnosed by a licensed physician
  1. Red flag: the patient finishes the form; at Submit they get the In-Person Care Recommendation, the visit is saved and flagged, and is not charged. Same as ECURA-311 Q1.
- Q3 [C] Keep "Other (not listed)"
  3. Keep it. Choosing it shows "This medication isn't available for refill through Ecura. Please contact your prescribing physician." and the visit ends before payment; nothing is sent to the physician and nothing is charged.   (why: Dr. Perez said a medication not in the dropdown means the patient does not continue (call 2026-10-26); the option avoids a dead end.)

## ECURA-284
- Q1 [C] All three photos required
  1. Yes. All three are required: label with patient name, dose and directions, last refill date.   (why: Dr. Perez requires proof for refills and gave the three images (email 28-Oct); the label is the proof.)
- Q2 [C] Slot labels; same for HLD and hypothyroid
  2. "Label with your name", "Dose and directions", "Last refill date", the same for all three refill conditions.   (why: The proof needed is the same; Dr. Perez's HTN example generalises.)
- Q3 [C] File rules
  3. JPG, PNG or HEIC, max 10 MB, with the CIF v7 automatic check (too dark or blurry > retake). No minimum pixel size.   (why: Client prototype uses JPG/PNG 10 MB; HEIC is the iPhone default; the quality check is in CIF v7.)

## ECURA-285
- Already answered: Q3
- Q1 [D] BP ranges and thresholds
  1. Dr. Perez to confirm the BP numbers for "elevated" and "severely elevated" (sources differ: 200/150 call, 180/110 prototype, Refill CIF no numbers).
- Q2 [B] Lab report upload required
  2. Optional. For HTN, uploading a BMP image unlocks the 90-day supply. (Dr. Perez email 28-Oct)

## ECURA-287
- Q1 [C] Two-per-12-months automatic or physician
  1. Both. The system checks when the visit starts and stops a third bridge refill for the same condition with the limit message; the physician can still use C3 for edge cases.   (why: Saves the patient filling a visit that cannot be approved.)
- Q2 [C] Rolling or calendar 12 months
  2. Rolling 12 months from the date of each approved refill.   (why: Prototype says "per 12-month period"; rolling avoids a January reset.)
- Q3 [C] Only approved refills count
  3. Yes. Only approved refills (prescription sent) count; referred, rejected and expired visits do not.   (why: The patient should not lose an allowance for a visit that gave no refill.)

## ECURA-293
- Already answered: Q2, Q3
- Q1 [A] Conditions with recurrence threshold
  1. Per CIF v7, as flags not hard stops: BV 3rd visit/12 mo > Red; yeast 2 or more previous episodes/12 mo > Red (1 > Yellow); cold sores 3rd/12 mo > Yellow; gout 2nd/12 mo > Yellow; menstrual cramps 3rd/6 mo > Yellow; UTI "3 or more UTIs" > Red. Editable per condition. Same as ECURA-56 Q2.

## ECURA-302
- Q1 [B] Photos for lice, scabies, shingles, nail fungus
  1. No. Their CIF v7 sections have no photo question. (CIF v7)
- Q2 [C] File rules
  2. Same as ECURA-284 Q3: JPG, PNG or HEIC, max 10 MB, with the CIF v7 too-dark/blurry retake check.   (why: One rule for all uploads.)
- Q3 [D] Eyelash photo optional or required
  3. Dr. Perez to decide: CIF v7 says "if you would like the clinician to review" but marks it Required.

## ECURA-303
- Already answered: Q2
- Q1 [B] ID + selfie for standalone note
  1. Yes. Standalone note patients still prove their identity (ID + selfie). Same as ECURA-228 Q1. (Dr. Perez, call 2026-10-29)
- Q3 [C] "Up to 5 days from submission" vs 5-consecutive-day max
  3. One rule: a note covers at most 5 consecutive days, and its start date may be up to 3 days before the submission date.   (why: Matches the 10-29 call (backdate 3 days, 5 days in total) and the prototype's 5-consecutive-day maximum.)

## ECURA-305
- Q1 [D] Add-on price
  1. Open: add-on note price to be set by Dr. Perez (same open item as ECURA-47 Q1).
- Q2 [C] When the note charge is taken
  2. The visit is charged only when approved with a prescription; the note add-on is charged only when the note is issued, so a declined note is not charged.   (why: Extends QS R5 (charge only on approval) to the add-on.)
- Q3 [C] Note question on return and refill visits
  3. Asked on every New Visit, including return visits; not asked on Bridge Refill visits.   (why: Notes cover absence for an illness; a refill visit has none.)

## ECURA-311
- Already answered: Q1, Q3
- Q2 [D] Level for red-flag rows with no urgency
  2. Dr. Perez to assign a level to the 117 rows (list to be sent); until then they use the PCP level.

## ECURA-312
- Q1 [C] Screen order after screening
  1. Photos > ID > home address > pharmacy > card. Same as ECURA-238 Q1.   (why: Keeps CIF v7 order and puts the address "before payment".)
- Q2 [C] Submit error approved
  2. Yes, use "We couldn't submit your answers. Please try again."; answers stay saved and the patient can retry.   (why: System message; no clinical content.)

## ECURA-315
- Q1 [B] Exact notice wording
  1. "You are starting this visit outside our review hours (7am-1am ET). You can complete it now; a physician will review it when we open at 7am ET." (Dr. Perez, call 2026-11-02; hours from her email 28-Oct)
- Q2 [C] Where "starting a visit" happens
  2. At the start of the portal questionnaire, before the first question.   (why: Dr. Perez refers to filling out the questionnaire (email 1-Nov, call 2026-11-02).)

## ECURA-320
- Q1 [D] Thresholds: off medication / last fill
  1. Dr. Perez to confirm the numbers: proposed off the medication more than 6 months or last fill more than 12 months ago = red flag (call example: last refill a year ago).
- Q2 [C] "Enter a date in the past." approved
  2. Yes, use "Enter a date in the past." for a future date.   (why: Plain validation message; no clinical content.)

## ECURA-321
- Q1 [A] HTN chest pain / HLD dark urine mid-form
  1. No. They are red flags shown at Submit through the In-Person Care Recommendation at Emergency level; the patient still finishes the form. Same as ECURA-276 Q1.
- Q2 [D] Thyroid palpitations yellow or refer
  2. Dr. Perez to decide: the Refill CIF form says "Physician review required", the Decision Guide says Refer — In-Person.

## ECURA-323
- Q1 [B] Supply options
  1. 30, 60 or 90 days for all three conditions; for HTN the 90-day option needs a BMP upload. Same as ECURA-167 Q1. (Refill CIF; Dr. Perez email 28-Oct)
- Q2 [B] Bridge and two-per-12-months acknowledgements
  2. Use the client wording: "I understand this is a refill service and not a substitute for routine in-person monitoring of my blood pressure" and "This visit counts toward your hypertension refill limit." (Refill CIF; client HTN prototype)

## ECURA-329
- Q1 [C] Add-on notes count toward limits
  1. Yes. Add-on notes count toward the same limits (1 per month, 3 per 6 months, 6 per year).   (why: The limits are per patient on notes issued, whatever the route.)
- Q2 [B] Acknowledgement checkbox needed
  2. Yes, a required confirmation: "Ecura Health work and school notes are subject to the following limits per patient. Please confirm your usage before proceeding." (client work-note prototype)

## ECURA-330
- Q1 [B] Note on the same visit
  1. Yes. The add-on note is part of the same visit, not a separate visit. (Dr. Perez, call 2026-10-29)
- Q2 [C] Visit display when note declined or not yet issued
  2. The visit shows the prescription and the note separately: prescription "Sent"; note "Pending" or "Declined" with the physician's reason.   (why: The prescription goes out independently of the note.)
- Q3 [C] When the note charge is taken
  3. The combined total is shown when the note is added; payment is taken at approval, and the note part only if the note is issued. Same as ECURA-305 Q2.   (why: Combined total approved on the 11-02 call; charge-on-approval rule from QS R5.)

---
Totals: A 23 · B 28 · C 57 · D 14 · total 122
