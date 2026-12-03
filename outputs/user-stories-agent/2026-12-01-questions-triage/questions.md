## Row 2 — ECURA-26
1. On a wrong email or password, should the provider sign-in show the same message as patients, "Email or password is incorrect.", without saying which field was wrong?
2. Does resetting the password end the 15-minute lockout early? Can a Super Admin unlock a locked account manually?
3. Should Staff be able to see prescribing actions at all after sign-in? (Full role permissions are pending Erica's write-up, A9.)

## Row 3 — ECURA-29
1. Do provider users follow the same password rule as patients (min 8 chars, 1 capital, 1 number, 1 symbol)?
2. Is the provider reset link valid for 60 minutes and single-use, with the message "This link has expired. Request a new one."?
3. What is the exact confirmation message shown after a reset request (it is the same whether or not the account exists)?

## Row 4 — ECURA-32
1. How long does an invitation link stay valid?
2. Is the second factor (2FA) set up during this activation step? If so, with which method?
3. What is the invitation email wording, and who is the sender (name and address)?

## Row 5 — ECURA-35
1. What is the provider idle timeout: 30 minutes (SRS) or 4 hours (EMR Dev Spec §7.1)?
2. Is a warning shown before the timeout (e.g. 2 min before), and can the user extend the session?
3. What happens to unsaved work (chart note, prescription edit, message draft) when the session times out?

## Row 6 — ECURA-38
1. Where does Change password sit in the Provider Portal (the design has no account screen; the header has "Profile & licensure")?
2. Must the user enter the current password and/or a 2FA code before changing it?
3. Are other active sessions signed out after a password change?

## Row 7 — ECURA-41
1. What is the second-factor method for provider users: SMS code, email code or authenticator app?
2. Is the code valid for 10 minutes, and is the wrong-code message "That code isn't right."?
3. Is re-authentication (2FA prompt) required before approving a prescription (EMR Dev Spec §7.1)? Which story owns it?

## Row 8 — ECURA-44
1. Which fields are mandatory when adding a new condition?
2. Can a new condition that needs new hard-stop / red-flag logic be added without a Thinkitive code change (MOM 2026-10-26 KD 17, A23)?
3. Can an Archived condition be restored back to Live or Coming soon?

## Row 9 — ECURA-47
1. What is the price of the work/school note add-on, and when is it charged (A21)?
2. Does a price change apply only to visits started after the change, or also to visits already in progress or submitted?

## Row 10 — ECURA-50
1. Must a Live condition have a published questionnaire? What should happen if it does not?
2. How is the return (simplified) questionnaire mapped: one shared return engine with condition-specific blocks, or one per condition?
3. What does "Standard" mean in the design's intake column for some conditions?

## Row 11 — ECURA-53
1. Do edits to clinical wording in the description need Dr. Perez's approval before they are published (the design says they are "proposed to Dr. Perez")?
2. What message appears if someone tries to add a controlled (Schedule II–V) medication here?

## Row 12 — ECURA-56
1. The design has only an on/off switch for clinical photos. Where are the photo count, view labels and guidance text edited?
2. Which conditions have a recurrence limit, and what are the values? The CIF gives only soft flags (e.g. UTI 3+ and yeast 4+ in 12 months).
3. Is the recurrence count taken from Ecura's own prior visits or from the patient's answer to the CIF frequency question?

## Row 13 — ECURA-59
1. How should duplicate search terms be handled on the same condition (blocked, ignored, warning)?
2. Can the same term point to several conditions? If so, what does the website search show?

## Row 14 — ECURA-62
1. What does "Look up by NDC" query (ScriptSure or another source), and which fields does it fill in automatically?
2. How should a missing or discontinued NDC be handled when adding a medication or for an existing one (O12)?
3. Do medication changes apply to new visits only? Do open visits keep their snapshot?

## Row 15 — ECURA-65
1. Can a category or subcategory be removed or hidden? What happens to its conditions?
2. Does "Musculoskeletal & Joints" stay? The design omits it (OQ-PA-02).
3. Does a "Notes" category exist (it is in the design)?

## Row 16 — ECURA-68
1. What is the final outcome list: hard stop, red, yellow, advisory, redirect, exit (story); hard stop, red, yellow, green (10-29 call); or Green, Hard stop, Recommended care, Urgent care, Emergency screen (design)?
2. Can the client add new hard-stop / red-flag logic without a code change? (Client asked: "Can I create my own questions and add Hard-stops?")
3. What is the format of show-if rules: one condition or several, and can AND/OR be combined?

## Row 17 — ECURA-71
1. Does the preview run the show-if rules and outcomes, or only show the questions?
2. Can an older version be viewed in full, and can it be restored or rolled back?

## Row 18 — ECURA-74
1. Can hard-stop rules be edited without a release (KD 17 vs the accepted configurable design, A12 open)?
2. Can condition-specific age bands (e.g. ED 30–65) be set here, or is age only 18+?
3. Every CIF state message says "not currently available in Alaska". What is the final wording with the visitor's state inserted?

## Row 19 — ECURA-77
1. The design offers outcomes Green / Hard stop / Recommended care / Urgent care / Emergency screen with no yellow flag. Will the design be changed to follow CIF v7 (red/yellow with ER / Urgent Care / PCP / Redirect)?
2. Can a provider approve a red-flag visit after a patient's "genuine mistake" message (A13)?
3. How is the linked rejection message used when the system declines at submit, versus the physician releasing a pre-filled rejection (conflict #2)?

## Row 20 — ECURA-83
1. When an allergy rule and a pregnancy rule both apply to the same option, is it hidden with no grey reason (OQ-s4-17)?
2. What are the weight ranges (design shows Under 40 kg / Over 120 kg), and does a weight restriction hide or grey out the option?
3. Do restriction changes apply to new visits only, with open visits keeping their snapshot?

## Row 21 — ECURA-86
1. When will Dr. Perez send the updated restricted-state list (A7)?
2. Does the launch list drive anything other than website text (e.g. the Dashboard "Launch states" switch)?
3. What is the warning and its text when a published list leaves no allowed state?

## Row 22 — ECURA-89
1. Who can edit rejection messages, and is a draft/publish step needed (the design shows wording as read-only, "proposed to Dr. Perez")?
2. Every message says "you may reply to this message", which conflicts with the no-free-text messaging rule. What is the final wording?
3. The library header says 50 conditions but has 46 sections. Birth Control, Emergency Contraception, ED, Performance Anxiety, Tickbite Prophylaxis and Work Note have none. What text is used for these?

## Row 23 — ECURA-92
1. Is an auto-sent reply still escalated to the physician (O7) against the "4 h: auto-reply only" routes?
2. What are "per-course variants", and how is a variant chosen at send time?
3. When a consent text changes, must existing patients agree again to the new version?

## Row 24 — ECURA-95
1. Can an earlier FAQ version be restored?
2. The FAQ editor is not in the design. Will it be designed (design gap)?

## Row 25 — ECURA-98
1. How does the system know a medication is scheduled: from the ScriptSure record linked by NDC, or a manual flag?
2. Are lorazepam (Pharmacy Toolkit, Flight Anxiety) and the benzodiazepine mentions (Rejection Library) removed (conflict #8)?
3. Is "Controlled substances can't be added." the approved message?

## Row 26 — ECURA-101
1. What is the final list of profile fields and which are required? The design has photo, board certification and bio, and no NPI field.
2. Does the per-approval signature pad (Draw / Type) replace or use the stored signature image (EPIC-DEC-US-019)?
3. Can a clinician change their own NPI, or only the Super Admin?

## Row 27 — ECURA-104
1. What are the practice profile fields? There is no practice profile screen in the design.
2. Who can edit the practice profile: Provider (story) or Super Admin only (MOM 2026-11-02 §13)?
3. Are the fax number and practice contact details held in the practice profile rather than the physician profile?

## Row 28 — ECURA-107
1. Adding a second Physician conflicts with "One physician reviews every case" (Req Summary L41). Which applies?
2. When a Physician is disabled, do their open visits move to another clinician? Who decides?
3. Is more than one Super Admin allowed? Is there a Nurse Practitioner role?

## Row 29 — ECURA-110
1. What is the role model for future physicians who are not Super Admin (OQ-w5-14)? When will Erica's permissions write-up (A9) be ready?
2. Exactly which patient fields can Staff see? Can Staff see messages, payments or the condition name?
3. Does a Physician see every patient or only assigned patients (EMR Dev Spec §7.1)?

## Row 30 — ECURA-113
1. How is {review_eta} calculated (e.g. next opening time + 2 hours, or queue position)?
2. Are 1am and 7am inclusive ends of the review hours (OQ-w4-24)?

## Row 31 — ECURA-119
1. Does an expired licence automatically stop counting as licensed for eligibility and prescription transmit?
2. How many days before expiry does a licence show as "expiring"?
3. Does the Super Admin manage licences for other Physicians?

## Row 32 — ECURA-122
1. What is the full list of configurable limits and timers? Candidates: message window (7 days), unreviewed-visit expiry, session timeouts (physician 4 h, patient 2 h).
2. Does a change apply to visits already running (e.g. a clarification already sent), or only to new ones?
3. Who can change them: Provider (story) or Super Admin (MOM 2026-11-02 §13)?

## Row 33 — ECURA-128
1. What is the final condition list and count: 52 (Dr. Perez's medication list) or 45 / 50 / 51 (earlier sources)?
2. Does search also match medication names and symptoms, or only condition names and synonyms?
3. Is "Musculoskeletal & Joints" shown? The design hides it as "being finalised".

## Row 34 — ECURA-132
1. What is the exact wording of "the visit fee does not include medication cost" (confirmed only in the 2026-08-23 call)?
2. What is the work/school note add-on price?

## Row 35 — ECURA-137
1. Should the sex-at-birth question be asked on every condition, or only where it is used? The design asks it on Rosacea.
2. Is the date of birth of an under-18 visitor stored (O4)?
3. Which state question wording do we build: "What state are you located in right now?" (E-1106-10) or "Which state are you physically in right now?" (design)?

## Row 36 — ECURA-140
1. Is the "Change my answer" option in the design allowed, given that the stop is categorical?
2. Are condition-specific age bands needed (e.g. ED 30–65)?

## Row 37 — ECURA-141
1. What is stored when an existing patient is stopped on a return visit (state hard stop)?
2. What happens when a returning patient whose sex was never asked chooses a sex-specific condition?

## Row 38 — ECURA-143
1. When will the legal texts (Privacy, Terms, HIPAA Notice) arrive from Dr. Perez's lawyers (A20)? What placeholder is used until then?
2. Which contact details are shown on the Contact page (phone, email, address, hours, contact form)?

## Row 39 — ECURA-149
1. What are the visit-type label values shown to the patient (OQ-s5-08)?
2. Is the New Visit / Work or School Note choice shown to signed-in patients in the portal as well as on the website?

## Row 40 — ECURA-150
1. For eligibility stops, is primary care plus at least two nearby urgent cares recommended (2026-10-29 call)? Questions Sheet R33 says eligibility exclusions should not auto-generate an urgent-care referral.
2. What is the source of nearby urgent care locations (API/provider)? What is shown when location access is denied (O10)?

## Row 41 — ECURA-153
1. Which intake time is shown: 1–3 minutes (prototype, 10-26 call) or 3–5 minutes (design)?
2. The design says "no account needed", but an account is created at eligibility. What is the correct copy?
3. Has the client approved the other figures in the comparison table (urgent care and typical telemedicine)?

## Row 42 — ECURA-158
1. Are licence numbers, NPI, licence expiry dates and launch-state badges shown on the credentials page?
2. Are expired licences hidden from the public page automatically?

## Row 43 — ECURA-159
1. Where does the "who it is for" text come from (CIF scope statements)? Who approves it?
2. What does a visitor see when opening the URL of a Coming soon or Archived condition directly?

## Row 44 — ECURA-161
1. What is the final sub-category list per category?
2. Does a category index page exist?

## Row 45 — ECURA-167
1. What are the base supply options: 30, 60 or 90 days (Refill CIF), or 30 and 90 (design)?
2. Is methimazole/PTU also an exclusion for hypothyroidism (story ECURA-338 lists it; no client source does)?

## Row 46 — ECURA-168
1. What is the exact placement and wording of the after-hours warning (OQ-PA-09, OQ-s3-13)?
2. Does the fee shown change by visit type (the work/school note add-on amount is open)?

## Row 47 — ECURA-208
1. What is the patient 2FA method (SMS, email or app)? Is it set up at account activation (O5, A22)?
2. The Requirements Summary says patient 2FA is optional; this AC says mandatory. Please confirm mandatory.
3. Are "Email or password is incorrect." and "Activate your account using the code we emailed you." approved by Dr. Perez?

## Row 48 — ECURA-209
1. Are the password rule and "Passwords don't match." approved by Dr. Perez?
2. Are the 60-minute link validity and "This link has expired. Request a new one." approved?
3. What is the exact confirmation message after a reset request?

## Row 49 — ECURA-211
1. What happens when a new DOB makes the patient under 18? Must a DOB change update the eligibility result stored from the website (O4)?
2. Do saved changes apply only to the next visit or also to an open visit (design says "Changes apply to your next visit.")?
3. Can the patient edit sex assigned at birth?

## Row 50 — ECURA-217
1. Is a warning shown before the 2-hour timeout, and can the patient extend the session?
2. Are answers in an unfinished visit kept when the session times out (EPIC-PORTAL-US-013)?

## Row 51 — ECURA-218
1. Must the current password (or a 2FA code) be entered before changing the password?
2. Are other signed-in sessions ended after a password change?

## Row 52 — ECURA-220
1. Is the password rule (8+ chars, capital, number, symbol) approved by Dr. Perez?
2. Is 2FA set up at activation (O5, A22)?
3. Are the 6-digit code and "That code isn't right. Check your email and try again." approved?

## Row 53 — ECURA-226
1. Is the home address taken at account creation (story/SRS) or before payment after the visit is verified (2026-10-29 decision, EPIC-FUL-US-008)?
2. Is the duplicate-email message approved?

## Row 54 — ECURA-227
1. How does a patient who closed the page or lost the email reach the code screen again (e.g. from Sign in by entering the email)?
2. Does a resent code make the earlier code invalid? Is there a limit on resends?
3. Can Staff also resend the activation (EPIC-USR-US-004)? Does it send the same email?

## Row 55 — ECURA-228
1. Does a standalone work or school note visit ask for ID and selfie? The 10-29 call says yes; the client work-note HTML has no ID upload.
2. Is the verification method final (ID + selfie), or may it change (A32)?
3. What is the re-verification period: 2 years (EMR Dev Spec) or 12 months (SRS)?

## Row 56 — ECURA-238
1. The home address is collected before payment. If the pharmacy step comes first, a first-visit patient who denies location has no address. What is the fallback and the screen order?
2. Is the physician flagged when the pharmacy is in a different state from the patient's current state? Is a pharmacy in a state the physician cannot prescribe into blocked?
3. What is the search radius (5 or 10 miles) and the sort order of results?

## Row 57 — ECURA-239
1. Is the pharmacy saved as preferred when the option is not ticked (e.g. on a first visit)?
2. What happens if the preferred pharmacy is no longer active in ScriptSure?

## Row 58 — ECURA-242
1. Is the pharmacy change self-service until approval (SRS/design), or a patient request that Dr. Perez honours before sending (2026-11-02 decision)?
2. Is the physician notified when the patient changes the pharmacy on a waiting visit?

## Row 59 — ECURA-245
1. What does "after the visit is verified" mean: screening pass or ID verification? What is the exact screen order (O3)?
2. Do returning patients with an address on file skip this step or confirm it?

## Row 60 — ECURA-250
1. The story allows exactly one option, but the CIF allows combinations for some conditions (Angular cheilitis, Facial Acne max 2, yeast oral + topical). Which rule applies per condition?
2. What should be shown if a listed medication's NDC is missing or discontinued in ScriptSure (O12)?
3. Is the treatment-step acknowledgement wording ("I understand my physician may change the medication I selected…") approved?

## Row 61 — ECURA-251
1. Who supplies and approves the medication information text for every option (Medication Master List v7)? Is it complete for all options?
2. Is the medication information panel shown for add-on therapies too?

## Row 62 — ECURA-253
1. How is the severity of a penicillin reaction asked? Is reaction type captured for other allergies?
2. Is the allergy prompt wording approved by Dr. Perez?

## Row 63 — ECURA-259
1. When an option is both hidden for medical safety and matches an allergy, is it hidden with no grey label (OQ-s4-17)?
2. Is the summary-line wording "2 options are unavailable based on your answers" approved (OQ-s4-13)?

## Row 64 — ECURA-260
1. What is the maximum number of add-ons: one (Req Summary), as configured (SRS) or up to two prescriptions per visit (EMR Dev Spec)?
2. If the physician declines the add-on but approves the main medication, is the patient notified?

## Row 65 — ECURA-263
1. What is the message wording and recommended level of care? Does the CIF v7 referral-urgency column apply (E-1106-11)?
2. Is the draft visit record kept when no safe option is left (OQ-s4-22)?

## Row 66 — ECURA-268
1. When will the legal consent forms arrive from the lawyers (A20)? What is the final list and wording?
2. Is a single "agree to all" control allowed (10-26 stepper) when the CIF says "Required to select all"?
3. Where is the optional SMS consent collected: on this step, or elsewhere (EPIC-NOTIF-US-006)?

## Row 67 — ECURA-269
1. Is a separate review screen shown before final submission, or does the payment step submit the visit (OQ-PB-16)?
2. Can the patient go back from review to change the pharmacy or card?
3. Are the blocking-message wording and step names approved?

## Row 68 — ECURA-275
1. The CIF legend says a Hard Stop answer must end the questionnaire immediately. Confirm no CIF answer ends the questionnaire mid-form (apart from the emergency screen).
2. The per-condition pain rows are marked "NEW — needs physician approval" (20 of 20). When will they be approved?
3. 32 of 36 cross-visit "System" rules are "NEW — needs physician approval". When will they be approved?

## Row 69 — ECURA-276
1. Is a mid-questionnaire 911 screen wanted at all, and for which answers? Dr. Perez wants red flags hidden until submit; the prototypes, PRD and Refill CIF show a 911 screen mid-form.
2. Which answers are emergency-level per condition?
3. Does the visit end at the emergency screen, or does the patient still reach the In-Person Care Recommendation at Emergency level?

## Row 70 — ECURA-278
1. What happens on "No" to "diagnosed by a licensed physician": hard stop (prototype), silent red flag (SRS) or red flag with referral at submit (10-26)?
2. Do dropdowns replace the Refill CIF free text for medication name and dose?
3. Is the "Other (not listed)" option kept? If chosen, is it a red flag or the C2 "Medication not available for refill" message?

## Row 71 — ECURA-284
1. Are all three photos required? The client HTN prototype made the label photo optional.
2. What are the slot labels? Are the same labels used for hyperlipidemia and hypothyroidism (SRS Open Issue 7)?
3. Which file rules apply: PRD (JPEG/PNG, 10 MB, min 1080 px, blur rejection) or SRS (JPG/PNG/HEIC, 10 MB)?

## Row 72 — ECURA-285
1. What are the BP numeric ranges and the "elevated" and "severely elevated" thresholds: 200/150 red flag (10-26), 180/110 911 screen (PRD), 150/95 yellow (SRS)?
2. Is a lab report upload required, optional, or only for the HTN BMP (BMP upload unlocks a 90-day supply)?
3. When labs are overdue, is "one refill cycle" (lipids) / "one final refill cycle" (TSH) a physician judgement only, or does the system limit the supply?

## Row 73 — ECURA-287
1. Is the two-per-12-months limit enforced automatically before the visit, decided by the physician (C3 template), or both?
2. Is the 12-month window rolling or a calendar year (SRS Open Issue 5)?
3. Do only approved refills count, excluding referred, rejected and expired visits?

## Row 74 — ECURA-293
1. Which conditions have a recurrence threshold, and what is it? The CIF has only soft flags (yeast 4+, UTI 3+); the yeast prototype makes 4+ a red flag.
2. Is the count taken from Ecura's own prior visits or from the patient's answer to the CIF frequency question?
3. Does the check run when the visit starts or at submit?

## Row 75 — ECURA-302
1. The PRD lists lice, scabies, shingles and nail fungus as photo conditions, but their CIFs have no photo question. Do they need photos?
2. Which file rules apply: PRD (JPEG/PNG, 10 MB, min 1080 px, blur rejection) or SRS (JPG/PNG/HEIC, 10 MB)?
3. The Eyelash CIF calls the photo optional but marks it Required. Which is correct?

## Row 76 — ECURA-303
1. Is ID + selfie required for a standalone note visit? The 10-29 call says yes; the prototype has none; the SRS skips it "unless configured".
2. Dr. Perez said no proof of illness is required. Is the condition + two-symptom questionnaire from the client HTML still required?
3. Is "up to 5 days from the visit submission date" the same as the 5-consecutive-day maximum (PRD, client HTML), or a separate window?

## Row 77 — ECURA-305
1. What is the add-on price ("like $15" was an example; $54.99 total in the design is an example) (O6, A21)?
2. Is the note charge taken only when the visit is approved and a prescription issued (R5)? Is it charged if the physician approves the prescription but declines the note?
3. Is the note question also asked on return visits and on refill visits?

## Row 78 — ECURA-311
1. Confirm that the Requirements Summary rule (red-flag patient "told the visit is under review", physician releases the rejection) is replaced by an automatic decline at submit.
2. 117 of 325 red-flag rows in CIF v7 have no Referral Urgency. Which level do they get?
3. Confirm that non-urgent red flags use the PCP level, not Urgent Care.

## Row 79 — ECURA-312
1. What is the exact screen order after screening: photos, ID, pharmacy, home address, card (O3)?
2. Is the submit error "We couldn't submit your answers. Please try again." (answers kept) approved?

## Row 80 — ECURA-315
1. What is the exact notice wording (11-02 demo text approved "just like that")?
2. Where does "starting a visit" happen: the website eligibility step or the portal questionnaire?

## Row 81 — ECURA-320
1. What are the exact thresholds: off the medication for more than about 6 months, last fill more than 12 months ago?
2. Is the SRS error "Enter a date in the past." for a future last-prescribed date approved?

## Row 82 — ECURA-321
1. Should HTN chest pain ("Escalate / 911") and HLD dark urine ("Seek in-person care today") show the emergency screen mid-form instead of waiting for submit?
2. Are thyroid palpitations a yellow flag (SRS) or Refer — In-Person (Refill CIF Physician Decision Guide)?

## Row 83 — ECURA-323
1. What are the supply options: 30/60/90 days for all three conditions (Refill CIF), or 30 days with 90 only after a BMP upload (SRS Open Issue 6)?
2. Are the SRS bridge acknowledgement wording and the two-per-12-months acknowledgement approved?

## Row 84 — ECURA-329
1. Do notes added to an acute visit (EPIC-INTAKE-US-011) count toward these limits?
2. Is the SRS acknowledgement checkbox ("Please confirm you understand these limits.") needed?

## Row 85 — ECURA-330
1. Does the note appear on the same visit and not as a separate record (A2)?
2. What does the visit show when the prescription is approved but the note is declined, or the note is not yet issued when the prescription is sent?
3. When is the note charge taken: on note issue (SRS) or as part of the visit total (11-02)?

