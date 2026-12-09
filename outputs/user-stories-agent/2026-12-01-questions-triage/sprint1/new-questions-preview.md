# New questions to add to the sheet (from Jira Needs Clarification lines with no sheet question)

## ECURA-32
4. What is the sender email address for provider invitations (on Ecura's domain)?

## ECURA-35
4. Is the provider idle timeout a fixed value, or can it be changed in Configure limits and timers?

## ECURA-44
4. Is the "notify-me page" for Coming soon conditions (design only) wanted, and what does it collect from the visitor?

## ECURA-59
3. Are there limits on the length of a search term or on the number of terms per condition?

## ECURA-62
4. Can a deactivated medication be reactivated later?

## ECURA-68
4. Which questionnaire steps are built-in and locked, and are the "Allergy checklist" and "Conditional" question types (design only) wanted?
5. Are photo requirements edited in the questionnaire or in the condition's visit rules (both are named in the stories)?

## ECURA-74
4. Can Staff view hard-stop rules? (Detailed permissions are pending Erica's write-up, A9.)

## ECURA-77
4. Do in-progress visits finish on the red-flag rule version they started with (SRS)?
5. Can red-flag logic be edited without a code change (2026-10-26 call KD 17 vs the internal check A12, still open)?
6. Can Staff view red-flag rules? (Permissions are pending Erica's write-up, A9.)

## ECURA-83
4. Which roles can edit medication restrictions: Super Admin only? (Permissions are pending A9.)

## ECURA-86
4. Which roles can edit the state lists? (Permissions are pending A9.)

## ECURA-89
4. The rejection library must have attorney review before launch: which version will be loaded at go-live?

## ECURA-92
4. Which story owns FAQs, legal pages, consents and AVS templates: the content-library story or the FAQ editor story?
5. The design shows only message templates and has no editor for FAQs, legal pages, consents or AVS templates. Will these editors be designed (design gap)?
6. Does the system block a note that names a drug, dosage or quantity, or is this a guideline only?
7. Which roles can edit content libraries? (Permissions are pending A9.)

## ECURA-95
3. Apart from the review-hours and states answers, who supplies and approves the remaining FAQ wording?

## ECURA-101
4. Which file types and maximum file size are accepted for profile uploads (photo and signature image)?
5. Do documents already issued keep the clinician details they were issued with after the profile is changed?
6. Are profile changes recorded in the audit log under the Configuration category?

## ECURA-107
4. Are the invite rules and the NPI/licence requirement for new users (design only) confirmed?
5. How long does a team invite stay valid, and can it be resent?
6. Can a disabled user be re-enabled?
7. Are user invites, role changes and disables recorded in the audit log under the Configuration category?

## ECURA-110
4. Can Staff see the Dashboard and the ledger? (Erica excluded only the Physician, MOM 2026-11-02 §13.)
5. Which roles can see and approve refunds: only an authorised administrator (Questions Sheet R6), or also the Physician, whose visit queue holds the refund requests?
6. Are permissions fixed per role, or set per user with the five switches shown in the design (design only)?

## ECURA-119
4. Is the per-licence "Public" switch ("show on the public credentials page") in the design wanted? It has no story yet.

## ECURA-122
4. What are the allowed ranges (minimum and maximum) for each limit and timer?
5. Should the audit entry for a change also hold the old and new values?

## ECURA-128
4. Which suggestion chips are shown with the search box?

## ECURA-140
3. When will Dr. Perez send the updated restricted-state list (A7)? The current list is AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV.

## ECURA-153
4. Has the client approved the remaining FAQ text on this page?

## ECURA-211
4. Are the 5-digit ZIP rule and the message "Enter a valid US address." (Thinkitive SRS only) approved?
5. Is the duplicate-email message (Thinkitive SRS only) approved for profile edits?

## ECURA-218
3. Is the message "Passwords don't match." (Thinkitive SRS only) approved?

## ECURA-227
4. Is the 30-second wait before a code can be resent (Thinkitive SRS only) approved?
5. Are the 24-hour code expiry and its expired-code message (Thinkitive SRS only) approved?

## ECURA-228
4. Is the back of the ID required? The 2026-10-29 call mentions ID front and selfie only; the story, SRS and design add ID back.
5. Which file types and maximum size are accepted: JPG, PNG, HEIC up to 10 MB (SRS) or JPG, PNG, PDF up to 10 MB (client prototypes)?
6. Which ID types are accepted: driver's licence, passport and state ID only (SRS), or other reliable forms of ID as well (design)?
7. Is the "Federal telemedicine law requires identity verification…" text approved after compliance review, together with the upload instruction wording (design/SRS)?

## ECURA-238
4. Is the empty-result message "No pharmacies found. Try another ZIP code." (Thinkitive SRS only) approved?
5. Is the step heading "Choose a pharmacy for your prescription." (Thinkitive SRS only) approved?

## ECURA-245
3. Are the 5-digit ZIP rule and its error message (Thinkitive SRS and design only) approved?

## ECURA-268
4. Is the message "Please agree to the required statements to continue." (Thinkitive SRS only) approved?
5. What is the wording of the prior-authorization policy disclosure, and does it belong on this consent step?

## ECURA-275
4. Which CIF version is loaded at launch while Dr. Perez updates the CIF Library (A6), and is the CIF version stored on each visit?
5. CIF v7 says no hint text appears under any question: is the physician-note box the only exception?
6. Is the National Library of Medicine Clinical Tables conditions lookup approved as the third-party source for condition suggestions?
7. Are the SRS additions confirmed: "Question n of N", answers saved on Continue, resume at the last unanswered question, and "None of the above" clearing other choices?
8. Until Dr. Perez designs the shorter follow-up questionnaire (O6, A32), do returning acute patients answer the full CIF again?

## ECURA-276
4. What is the exact emergency screen wording for all conditions? Only the HTN prototype gives text ("Please seek emergency care now" / "Call 911 or go to your nearest emergency room immediately.").

## ECURA-278
4. Is methimazole/PTU an exclusion for hypothyroidism? The SRS says so, but no client source does.

## ECURA-287
4. Is there one refill-limit message per condition (HTN: "your primary care physician"; HLD/thyroid: "your prescribing physician (or endocrinologist)"), and is a visit record created?

## ECURA-293
4. What is the explanation text per condition, and is the referral the In-Person Care Recommendation?

## ECURA-305
4. Do the General / Clinical format choice and the note template also apply to an add-on note?
5. When will the add-on note provider flow be shown (view the request, write the note; patient views and downloads it) (A2)?

## ECURA-311
4. Should the referral page show "see your primary care" plus at least two nearby urgent cares (2026-10-29 call)? These are not in Dr. Perez's written field list.
5. Can a Physician approve a red-flag visit after a patient's "genuine mistake" message (A13, a "very limited option", not decided)?

## ECURA-315
3. What are the confirmed review hours and days (7am to 1am ET; days still open, O8), and how are closed days or a physician away shown (A3)?

