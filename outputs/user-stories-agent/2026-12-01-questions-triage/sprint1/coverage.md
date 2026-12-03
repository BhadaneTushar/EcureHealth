# Sprint 1 — NC coverage vs discussion-sheet questions

Source: sprint1/nc.json vs questions.json (questions with an agreed answer in answers.json still count as covered). Only stories with uncovered asks are listed below.

## ECURA-29 (sheet row 3)
- Uncovered: "NC2: mismatch message "Passwords don't match." for provider users" → New Q4: Is the password-mismatch message "Passwords don't match." (Thinkitive SRS only) approved for provider users?

## ECURA-32 (sheet row 4)
- Uncovered: "NC3: SRS expired-invite message" → New Q4: When a provider invitation has expired, is the message "This invite has expired. Ask the practice owner to resend it." (Thinkitive SRS only) approved?

## ECURA-35 (sheet row 5)
- Uncovered: "NC1: whether the idle period is set in Configure limits and timers" → New Q4: Is the provider idle timeout a fixed value, or can it be changed in Configure limits and timers?

## ECURA-44 (sheet row 8)
- Uncovered: "NC2: "opens a notify-me page" for Coming soon is design only" → New Q4: Is the "notify-me page" for Coming soon conditions (design only) wanted, and what does it collect from the visitor?

## ECURA-59 (sheet row 13)
- Uncovered: "NC1: limits on term length or count" → New Q3: Are there limits on the length of a search term or on the number of terms per condition?

## ECURA-62 (sheet row 14)
- Uncovered: "NC2: whether a deactivated medication can be reactivated" → New Q4: Can a deactivated medication be reactivated later?

## ECURA-68 (sheet row 16)
- Uncovered: "NC1: which steps are built-in and locked; "Allergy checklist" and "Conditional" types are design only" → New Q4: Which questionnaire steps are built-in and locked, and are the "Allergy checklist" and "Conditional" question types (design only) wanted?
- Uncovered: "NC4: photo requirements edited in the questionnaire or in the condition's visit rules" → New Q5: Are photo requirements edited in the questionnaire or in the condition's visit rules (both are named in the stories)?

## ECURA-74 (sheet row 18)
- Uncovered: "NC4: whether Staff can view hard-stop rules (A9)" → New Q4: Can Staff view hard-stop rules? (Detailed permissions are pending Erica's write-up, A9.)

## ECURA-77 (sheet row 19)
- Uncovered: "NC3: in-progress visits finish on the version they started (SRS)" → New Q4: Do in-progress visits finish on the red-flag rule version they started with (SRS)?
- Uncovered: "NC3: red-flag logic needs a code change (KD 17) vs internal check A12" → New Q5: Can red-flag logic be edited without a code change (2026-10-26 call KD 17 vs the internal check A12, still open)?
- Uncovered: "NC4: Staff access (A9)" → New Q6: Can Staff view red-flag rules? (Permissions are pending Erica's write-up, A9.)

## ECURA-83 (sheet row 20)
- Uncovered: "NC4: which roles can edit restrictions (A9)" → New Q4: Which roles can edit medication restrictions: Super Admin only? (Permissions are pending A9.)

## ECURA-86 (sheet row 21)
- Uncovered: "NC4: which roles can edit state lists (A9)" → New Q4: Which roles can edit the state lists? (Permissions are pending A9.)

## ECURA-89 (sheet row 22)
- Uncovered: "NC3: attorney review before launch; which version at go-live" → New Q4: The rejection library must have attorney review before launch: which version will be loaded at go-live?

## ECURA-92 (sheet row 23)
- Uncovered: "NC1: which story owns FAQs, legal pages, consents and AVS templates" → New Q4: Which story owns FAQs, legal pages, consents and AVS templates: the content-library story or the FAQ editor story?
- Uncovered: "NC4: no editor for FAQs, legal pages, consents or AVS templates (design gap)" → New Q5: The design shows only message templates and has no editor for FAQs, legal pages, consents or AVS templates. Will these editors be designed (design gap)?
- Uncovered: "NC3: whether the system blocks a note that names a drug, dosage or quantity" → New Q6: Does the system block a note that names a drug, dosage or quantity, or is this a guideline only?
- Uncovered: "NC6: which roles can edit content libraries (A9)" → New Q7: Which roles can edit content libraries? (Permissions are pending A9.)

## ECURA-95 (sheet row 24)
- Uncovered: "NC1: FAQ wording other than review-hours and states answers still open" → New Q3: Apart from the review-hours and states answers, who supplies and approves the remaining FAQ wording?

## ECURA-101 (sheet row 26)
- Uncovered: "NC3: accepted file types and size" → New Q4: Which file types and maximum file size are accepted for profile uploads (photo and signature image)?
- Uncovered: "NC4: issued documents keep the details they were issued with" → New Q5: Do documents already issued keep the clinician details they were issued with after the profile is changed?
- Uncovered: "NC4: profile changes audit-logged in Configuration" → New Q6: Are profile changes recorded in the audit log under the Configuration category?

## ECURA-107 (sheet row 28)
- Uncovered: "NC1: invite rules and NPI/licence requirement are design only" → New Q4: Are the invite rules and the NPI/licence requirement for new users (design only) confirmed?
- Uncovered: "NC1: invite expiry and resend not stated" → New Q5: How long does a team invite stay valid, and can it be resent?
- Uncovered: "NC2: whether a user can be re-enabled" → New Q6: Can a disabled user be re-enabled?
- Uncovered: "NC4: invites, role changes and disables audit-logged" → New Q7: Are user invites, role changes and disables recorded in the audit log under the Configuration category?

## ECURA-110 (sheet row 29)
- Uncovered: "NC2: whether Staff can see the Dashboard and the ledger" → New Q4: Can Staff see the Dashboard and the ledger? (Erica excluded only the Physician, MOM 2026-11-02 §13.)
- Uncovered: "NC3: refund roles (Questions Sheet R6 vs refund requests in the Physician's queue)" → New Q5: Which roles can see and approve refunds: only an authorised administrator (Questions Sheet R6), or also the Physician, whose visit queue holds the refund requests?
- Uncovered: "NC5: permissions fixed per role or set per user (five switches, design only)" → New Q6: Are permissions fixed per role, or set per user with the five switches shown in the design (design only)?

## ECURA-119 (sheet row 31)
- Uncovered: "NC3: per-licence "Public" switch is design only, no story" → New Q4: Is the per-licence "Public" switch ("show on the public credentials page") in the design wanted? It has no story yet.

## ECURA-122 (sheet row 32)
- Uncovered: "NC2: allowed ranges for each value" → New Q4: What are the allowed ranges (minimum and maximum) for each limit and timer?
- Uncovered: "NC4: audit entry holds old and new values" → New Q5: Should the audit entry for a change also hold the old and new values?

## ECURA-128 (sheet row 33)
- Uncovered: "NC1: which suggestion chips are shown" → New Q4: Which suggestion chips are shown with the search box?

## ECURA-140 (sheet row 36)
- Uncovered: "NC1: updated restricted-state list pending (A7)" → New Q3: When will Dr. Perez send the updated restricted-state list (A7)? The current list is AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV.

## ECURA-153 (sheet row 41)
- Uncovered: "NC3: client approval of the remaining FAQ text" → New Q4: Has the client approved the remaining FAQ text on this page?

## ECURA-211 (sheet row 49)
- Uncovered: "NC2: 5-digit ZIP rule and "Enter a valid US address." (SRS only)" → New Q4: Are the 5-digit ZIP rule and the message "Enter a valid US address." (Thinkitive SRS only) approved?
- Uncovered: "NC3: duplicate-email message (SRS only)" → New Q5: Is the duplicate-email message (Thinkitive SRS only) approved for profile edits?

## ECURA-218 (sheet row 51)
- Uncovered: "NC2: "Passwords don't match." (SRS only)" → New Q3: Is the message "Passwords don't match." (Thinkitive SRS only) approved?

## ECURA-227 (sheet row 54)
- Uncovered: "NC2: 30-second resend delay (SRS only, DQ-44)" → New Q4: Is the 30-second wait before a code can be resent (Thinkitive SRS only) approved?
- Uncovered: "NC3: 24-hour code expiry and its message (SRS only)" → New Q5: Are the 24-hour code expiry and its expired-code message (Thinkitive SRS only) approved?

## ECURA-228 (sheet row 55)
- Uncovered: "NC3: ID back required (10-29 call: ID front + selfie only)" → New Q4: Is the back of the ID required? The 2026-10-29 call mentions ID front and selfie only; the story, SRS and design add ID back.
- Uncovered: "NC4: accepted file types and size (SRS vs client prototypes)" → New Q5: Which file types and maximum size are accepted: JPG, PNG, HEIC up to 10 MB (SRS) or JPG, PNG, PDF up to 10 MB (client prototypes)?
- Uncovered: "NC4: accepted ID types (SRS vs design)" → New Q6: Which ID types are accepted: driver's licence, passport and state ID only (SRS), or other reliable forms of ID as well (design)?
- Uncovered: "NC5: "Federal telemedicine law requires identity verification…" text needs compliance review; upload instruction wording" → New Q7: Is the "Federal telemedicine law requires identity verification…" text approved after compliance review, together with the upload instruction wording (design/SRS)?

## ECURA-238 (sheet row 56)
- Uncovered: "NC3: "No pharmacies found. Try another ZIP code." (SRS only)" → New Q4: Is the empty-result message "No pharmacies found. Try another ZIP code." (Thinkitive SRS only) approved?
- Uncovered: "NC5: "Choose a pharmacy for your prescription." (SRS only)" → New Q5: Is the step heading "Choose a pharmacy for your prescription." (Thinkitive SRS only) approved?

## ECURA-245 (sheet row 59)
- Uncovered: "NC2: 5-digit ZIP rule and message (SRS/design only)" → New Q3: Are the 5-digit ZIP rule and its error message (Thinkitive SRS and design only) approved?

## ECURA-268 (sheet row 66)
- Uncovered: "NC1: "Please agree to the required statements to continue." (SRS only)" → New Q4: Is the message "Please agree to the required statements to continue." (Thinkitive SRS only) approved?
- Uncovered: "NC3: prior-authorization policy disclosure wording and placement" → New Q5: What is the wording of the prior-authorization policy disclosure, and does it belong on this consent step?

## ECURA-275 (sheet row 68)
- Uncovered: "NC1: which CIF version is loaded at launch; is the version stored on the visit" → New Q4: Which CIF version is loaded at launch while Dr. Perez updates the CIF Library (A6), and is the CIF version stored on each visit?
- Uncovered: "NC2: physician-note box the only exception to "No hint text"" → New Q5: CIF v7 says no hint text appears under any question: is the physician-note box the only exception?
- Uncovered: "NC2: National Library of Medicine Clinical Tables lookup approval" → New Q6: Is the National Library of Medicine Clinical Tables conditions lookup approved as the third-party source for condition suggestions?
- Uncovered: "NC5: SRS "Question n of N", save on Continue, resume, "None of the above" clearing" → New Q7: Are the SRS additions confirmed: "Question n of N", answers saved on Continue, resume at the last unanswered question, and "None of the above" clearing other choices?
- Uncovered: "NC7: returning acute patients answer the full CIF until the follow-up questionnaire exists" → New Q8: Until Dr. Perez designs the shorter follow-up questionnaire (O6, A32), do returning acute patients answer the full CIF again?

## ECURA-276 (sheet row 69)
- Uncovered: "NC3: exact emergency screen wording" → New Q4: What is the exact emergency screen wording for all conditions? Only the HTN prototype gives text ("Please seek emergency care now" / "Call 911 or go to your nearest emergency room immediately.").

## ECURA-278 (sheet row 70)
- Uncovered: "NC1: SRS excludes methimazole/PTU for hypothyroidism" → New Q4: Is methimazole/PTU an exclusion for hypothyroidism? The SRS says so, but no client source does.

## ECURA-287 (sheet row 73)
- Uncovered: "NC2: one message per condition, and whether a visit record is created" → New Q4: Is there one refill-limit message per condition (HTN: "your primary care physician"; HLD/thyroid: "your prescribing physician (or endocrinologist)"), and is a visit record created?

## ECURA-293 (sheet row 74)
- Uncovered: "NC2: explanation text per condition; referral is the In-Person Care Recommendation" → New Q4: What is the explanation text per condition, and is the referral the In-Person Care Recommendation?

## ECURA-305 (sheet row 77)
- Uncovered: "NC3: General / Clinical format choice and note template for an add-on note" → New Q4: Do the General / Clinical format choice and the note template also apply to an add-on note?
- Uncovered: "NC5: provider flow not yet shown (A2)" → New Q5: When will the add-on note provider flow be shown (view the request, write the note; patient views and downloads it) (A2)?

## ECURA-311 (sheet row 78)
- Uncovered: "NC1: "see your primary care" plus two nearby urgent cares on the referral page" → New Q4: Should the referral page show "see your primary care" plus at least two nearby urgent cares (2026-10-29 call)? These are not in Dr. Perez's written field list.
- Uncovered: "NC3: Physician approving a red-flag visit after a "genuine mistake" message (A13)" → New Q5: Can a Physician approve a red-flag visit after a patient's "genuine mistake" message (A13, a "very limited option", not decided)?

## ECURA-315 (sheet row 80)
- Uncovered: "NC2: review hours and days; how closed days are shown" → New Q3: What are the confirmed review hours and days (7am to 1am ET; days still open, O8), and how are closed days or a physician away shown (A3)?

## Info: questions with no live NC

Stories whose nc array is empty, or whose questions mostly no longer match a live NC (likely resolved in Jira):
- ECURA-137 (row 35): nc array empty — all questions
- ECURA-251 (row 61): nc array empty — all questions
- ECURA-26 (row 2): Q1, Q2 — only Q3 (permissions, A9) still has a live NC
- ECURA-65 (row 15): Q2, Q3 — only Q1 still has a live NC
- ECURA-311 (row 78): Q1, Q3 — only Q2 still has a live NC

Other single questions with no matching live NC:
- ECURA-35 (row 5): Q1
- ECURA-50 (row 10): Q2
- ECURA-53 (row 11): Q2
- ECURA-68 (row 16): Q1
- ECURA-74 (row 18): Q3
- ECURA-77 (row 19): Q1
- ECURA-92 (row 23): Q1
- ECURA-95 (row 24): Q1
- ECURA-98 (row 25): Q2
- ECURA-110 (row 29): Q3
- ECURA-149 (row 39): Q2
- ECURA-158 (row 42): Q2
- ECURA-159 (row 43): Q2
- ECURA-161 (row 44): Q1
- ECURA-167 (row 45): Q2
- ECURA-208 (row 47): Q2
- ECURA-211 (row 49): Q3
- ECURA-226 (row 53): Q1
- ECURA-228 (row 55): Q3
- ECURA-239 (row 57): Q2
- ECURA-242 (row 58): Q2
- ECURA-250 (row 60): Q1
- ECURA-260 (row 64): Q2
- ECURA-276 (row 69): Q3
- ECURA-278 (row 70): Q2
- ECURA-285 (row 72): Q3
- ECURA-293 (row 74): Q2, Q3
- ECURA-303 (row 76): Q2

## Totals
- Stories compared (have nc lines and a sheet row): 82
- NC lines checked: 212
- NC lines fully covered: 153
- NC lines with at least one uncovered ask: 59
- Uncovered asks: 64
- New questions drafted: 64 (across 37 stories)
