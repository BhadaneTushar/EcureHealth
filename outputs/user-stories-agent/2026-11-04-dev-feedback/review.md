# Simplified user stories: review before writing to the sheet (2026-11-04)

Sheet: Deviation_Telemedicine Feature list -Erica. 202 cells: 122 User Story, 80 Acceptance Criteria. IDs, status, and rows are unchanged.

## Questions for clarification (raised while simplifying)

| Tab | Story | Question |
|---|---|---|
| Provider Portal | EPIC-NOTIF-US-001 | Must the opening-time summary of after-hours items also contain no patient details? |
| Provider Portal | EPIC-CDS-US-005 | How long is 'a last fill too long ago' (number of days)? |
| Provider Portal | EPIC-ERX-US-003 | When the change differs materially or needs more consent, is requesting clarification required or optional? |
| Provider Portal | EPIC-ERX-US-008 | Does the 210-character limit include the auto-added state telemedicine statute and universal footer? |
| Provider Portal | EPIC-ERX-US-008 | Should the system block a note that names a drug, dose or quantity, or is this only a guideline for the Provider? |
| Provider Portal | EPIC-MSG-US-005 | What does a 'structured' clarification request contain (preset question types, free text, photo request)? |
| Provider Portal | EPIC-MSG-US-016 | How does a Provider 'correct' an automatic reply that was already sent: send a follow-up correction message, or edit the stored reply? |
| Provider Portal | EPIC-CFG-US-018 | How many days before the expiry date is a licence shown as 'expiring'? |
| Provider Portal | EPIC-CFG-US-021 | Which limits and timers can the Provider set? A list is needed. |
| Provider Portal | EPIC-PAY-US-013 | Can a refund without a request be partial, or is it a full refund only (as in EPIC-PAY-US-002)? |
| Provider Portal | EPIC-CFG-US-025 | Can a count-based flag be set as a red flag, a yellow flag or an advisory, or only one type? |
| Provider Portal | EPIC-AUTH-US-011 | How many minutes of inactivity before automatic sign-out, and is it set in Configure limits and timers (EPIC-CFG-US-021)? |
| Provider Portal | EPIC-AUTH-US-001 | Which second-factor methods are supported (SMS code, email code, authenticator app)? |
| Provider Portal | EPIC-NFR-US-007 | Which Provider Portal screens are the 'key review screens' that must work on a phone? |
| Patient Portal | EPIC-INTAKE-US-001 | Does "the top progress bar and step count change with the selected condition" mean the total number of steps differs per condition, or something else? |
| Patient Portal | EPIC-MED-US-003 | AC-EPIC-MED-US-003.2: are details opened by hover, by expand, or both (hover does not work on touch screens)? |
| Patient Portal | EPIC-FUL-US-005 | AC-EPIC-FUL-US-005.1: the submit button is disabled until all statements are ticked, but trying to continue shows a message. Is the button disabled (no message possible) or enabled and showing the message on click? |
| Patient Portal | EPIC-MSG-US-008 | The role is Patient, but a structured inbox with templated responses and locked threads reads like a Provider capability. Confirm the actor. |
| Patient Portal | EPIC-PAY-US-010 | When the patient only adds a new card (and does not pay from the patient portal), is the Physician notified to run the payment? |
| Patient Portal | EPIC-PAY-US-011 | Is the "details" field required or optional when submitting a refund request, and does it have a character limit? |
| Patient Portal | EPIC-PORTAL-US-001 | The story includes identity verification status, but no AC covers it. Where is it shown and what values can it have? |
| Patient Portal | EPIC-CLAR-US-001 | Are clarification replies sent to the Physician after each question's Next, or all together after the last question? |
| Patient Portal | EPIC-INTAKE-US-018 | Who picks the Clinical or General note format: the patient or the Physician? |
| Patient Portal | EPIC-NOTIF-US-007 | When the 3-SMS cap is reached, which happens to further updates: held until the 24 hours pass, or sent by email? How many times, and how often, is a failed SMS delivery retried? |

## Changes

### Provider Portal R6 EPIC-QUEUE-US-002 (userStory)

**Before:**

As a Provider, I should be able to see all pending cases ordered oldest first by submission time, with the visit type (acute, refill or note) shown on each case, so that I review cases in order and know which flow each one followed.

**After:**

As a Provider, I should be able to see all pending cases sorted by submission time, oldest first, so that I review cases in order. Each case shows its visit type (acute, refill or note), so I know which flow it followed.

### Provider Portal R7 EPIC-QUEUE-US-003 (userStory)

**Before:**

As a Provider or Staff, I should be able to view a list of all patients, search for any patient by name, date of birth, email or phone, and open a patient's case, so that I can open records outside the active queue.

**After:**

As a Provider or Staff, I should be able to view a list of all patients, search for any patient and open a patient's case, so that I can open records outside the active queue. Search works by name, date of birth, email or phone.

### Provider Portal R8 EPIC-QUEUE-US-004 (userStory)

**Before:**

As a Provider, I should be able to see how long each case has waited and whether it is nearing or past the review SLA, so that I meet the review time patients are promised.

**After:**

As a Provider, I should be able to see how long each case has waited and whether it is close to or past the review SLA, so that patients get their review within the promised time.

### Provider Portal R9 EPIC-QUEUE-US-005 (userStory)

**Before:**

As a Provider, I should be able to see red- and yellow-flagged cases highlighted in the queue, with every flag shown and the highest severity driving the highlight, so that I address clinically concerning visits first.

**After:**

As a Provider, I should be able to see red-flagged and yellow-flagged cases highlighted in the queue, so that I handle clinically concerning visits first. Every flag on a case is shown. The highlight follows the highest severity flag.

### Provider Portal R10 EPIC-QUEUE-US-006 (userStory)

**Before:**

As a Provider, I should be able to view the queue in tabs for pending review, awaiting clarification, referred, declined and completed visits and refund requests, so that I can work each type of case efficiently.

**After:**

As a Provider, I should be able to view the queue in separate tabs, so that I can work on each type of case efficiently. The tabs are: pending review, awaiting clarification, referred, declined, completed visits, and refund requests.

### Provider Portal R12 EPIC-QUEUE-US-008 (userStory)

**Before:**

As a Provider, I should see a confirmation of what the system did after each decision (prescription sent, charge taken, messages sent) and move straight to the next case, with the queue updating without a page reload, so that I work cases without losing my place.

**After:**

As a Provider, I should be able to see a confirmation of what the system did after each decision and then move straight to the next case, so that I do not lose my place. The confirmation shows what happened (prescription sent, charge taken, messages sent). The queue updates without a page reload.

### Provider Portal R13 EPIC-NOTIF-US-001 (userStory)

**Before:**

As a Provider, I should be able to receive an alert with no patient details during review hours when a visit or escalated message is waiting or a visit nears the review target, and a summary of after-hours items at opening time, so that I do not need to watch the screen.

**After:**

As a Provider, I should be able to receive alerts, so that I do not need to watch the screen. During review hours, I get an alert when a visit or an escalated message is waiting, or when a visit is close to the review target. Alerts contain no patient details. At opening time, I get a summary of the items that came in after hours.

### Provider Portal R15 EPIC-CASE-US-001 (userStory)

**Before:**

As a Provider, I should be able to see the patient's demographics, identity verification state, current state and visit details in one case header, so that I know who and where the patient is before I decide.

**After:**

As a Provider, I should be able to see the patient's demographics, identity verification state, current state and visit details in one case header, so that I know who the patient is and where they are before I decide.

### Provider Portal R20 EPIC-CASE-US-006 (userStory)

**Before:**

As a Provider, I should be able to see red- and yellow-flagged answers highlighted in the case, each with the clinician note that explains the flag, so that I know what to weigh without searching for it.

**After:**

As a Provider, I should be able to see red-flagged and yellow-flagged answers highlighted in the case, so that I know what to consider without searching for it. Each flagged answer shows the clinician note that explains the flag.

### Provider Portal R21 EPIC-CASE-US-007 (userStory)

**Before:**

As a Provider, I should be able to view and zoom every photo and document the patient uploaded for a visit, so that I can assess visible conditions and all clinical media sits with the chart.

**After:**

As a Provider, I should be able to view and zoom into every photo and document the patient uploaded for a visit, so that I can assess visible conditions and all clinical media is kept with the chart.

### Provider Portal R22 EPIC-CASE-US-008 (userStory)

**Before:**

As a Provider, I should be able to see every image and document the patient uploaded for a visit, so that all clinical media sits with the chart.

**After:**

As a Provider, I should be able to see every image and document the patient uploaded for a visit, so that all clinical media is kept with the chart.

### Provider Portal R23 EPIC-CASE-US-009 (userStory)

**Before:**

As a Provider, I should be able to see a licensure alert, with approval disabled, when I hold no active licence for the patient's state, so that I only treat patients I am permitted to treat.

**After:**

As a Provider, I should be able to see a licensure alert when I do not hold an active licence for the patient's state, so that I only treat patients I am allowed to treat. When this alert shows, approval is disabled.

### Provider Portal R24 EPIC-CASE-US-010 (userStory)

**Before:**

As a Provider, I should be able to see a Physician Brief at the top of case review showing the patient-reported condition, the treatment selected by patient, what the rules cannot assess, and a link to each source answer, so that I can make a safe decision quickly.

**After:**

As a Provider, I should be able to see a Physician Brief at the top of case review, so that I can make a safe decision quickly. The Physician Brief shows: the patient-reported condition, the treatment selected by patient, what the rules cannot assess, and a link to each source answer.

### Provider Portal R25 EPIC-IDV-US-002 (userStory)

**Before:**

As a Provider, I should be able to compare the patient's ID and selfie with their name and date of birth and mark the identity verified or not matching, so that I only prescribe for the right person.

**After:**

As a Provider, I should be able to compare the patient's ID and selfie with their name and date of birth, and then mark the identity as verified or not matching, so that I only prescribe for the right person.

### Provider Portal R26 EPIC-INTAKE-US-012 (userStory)

**Before:**

As a Provider, I should be able to have red and yellow flags recorded silently on every answer change, with earlier answers kept, so that patients cannot change answers to get through.

**After:**

As a Provider, I should be able to have red and yellow flags recorded silently each time an answer changes, so that patients cannot change answers to get through. Earlier answers are kept.

### Provider Portal R28 EPIC-CASE-US-012 (userStory)

**Before:**

As a Provider, I should be able to record an allergy or medication the patient did not report, alongside their original answers and against my name, so that the interaction and allergy checks run on everything known about the patient.

**After:**

As a Provider, I should be able to record an allergy or medication that the patient did not report, so that the interaction and allergy checks use everything known about the patient. My entry is saved next to the patient's original answers, under my name.

### Provider Portal R30 EPIC-DEC-US-001 (userStory)

**Before:**

As a Provider, I should be able to have the matching Rejection Response Library message pre-filled by condition and reason, so that I confirm rather than compose the rejection.

**After:**

As a Provider, I should be able to have the matching Rejection Response Library message pre-filled based on condition and reason, so that I only confirm the rejection instead of writing it.

### Provider Portal R34 EPIC-DEC-US-005 (userStory)

**Before:**

As a Provider, I should be able to have the in-person referral page pre-filled with the clinical reason and recommended level of care from the Rejection Response Library, so that I do not write referrals from scratch.

**After:**

As a Provider, I should be able to have the in-person referral page pre-filled from the Rejection Response Library with the clinical reason and the recommended level of care, so that I do not write referrals from scratch.

### Provider Portal R36 EPIC-DEC-US-007 (userStory)

**Before:**

As a Provider, I should be able to release the referral to the patient's portal, with an SMS and email that only tell the patient to log in, so that the patient receives the in-person care instruction securely.

**After:**

As a Provider, I should be able to release the referral to the patient's portal, so that the patient receives the in-person care instruction securely. An SMS and an email are sent that only tell the patient to log in.

### Provider Portal R41 EPIC-PAY-US-014 (userStory)

**Before:**

As a Provider, I should be able to see clearly when a patient's card is declined at approval, with no prescription sent and the visit left open to me, so that I can let the patient fix their payment without losing the review I have already done.

**After:**

As a Provider, I should be able to see clearly when a patient's card is declined at approval, so that the patient can fix their payment and I do not lose the review I already did. When this happens, no prescription is sent and the visit stays open for me.

### Provider Portal R42 EPIC-DEC-US-011 (userStory)

**Before:**

As a Provider, I should be able to reject a visit with one or more reasons, using a pre-filled Rejection Response Library message I can edit, so that the visit moves to Declined, the patient is not charged and they are told in the portal that it was not approved.

**After:**

As a Provider, I should be able to reject a visit with one or more reasons, so that the visit moves to Declined and the patient is not charged. I use a pre-filled Rejection Response Library message that I can edit. The patient is told in the portal that the visit was not approved.

### Provider Portal R43 EPIC-DEC-US-012 (userStory)

**Before:**

As a Provider, I should be able to refer a patient to in-person care at a chosen level, using a pre-filled message and note I can edit, so that the patient gets the right next step securely.

**After:**

As a Provider, I should be able to refer a patient to in-person care at a level of care I choose, so that the patient gets the right next step securely. I use a pre-filled message and note that I can edit.

### Provider Portal R44 EPIC-DEC-US-013 (userStory)

**Before:**

As a Provider, I should be able to complete the acknowledgment checklist before I can record any decision, so that every decision follows my own review of the case.

**After:**

As a Provider, I should be able to complete the acknowledgment checklist before I can record any decision, so that every decision is based on my own review of the case.

### Provider Portal R45 EPIC-DEC-US-014 (userStory)

**Before:**

As a Provider, I should be able to have the chart note drafted from the intake answers and my decision, with the CIF internal note for each red-flag answer, and sign it when I decide, so that the visit record is complete and locked.

**After:**

As a Provider, I should be able to sign the chart note when I make my decision, so that the visit record is complete and locked. The chart note is drafted from the intake answers and my decision. It includes the CIF internal note for each red-flag answer.

### Provider Portal R47 EPIC-DEC-US-016 (userStory)

**Before:**

As a Provider, I should be able to have a condition-specific after-visit summary PDF generated when I approve a visit and attached to the approval notification, so that the patient has a clear record of care.

**After:**

As a Provider, I should be able to have a condition-specific after-visit summary PDF created when I approve a visit, so that the patient has a clear record of care. The PDF is attached to the approval notification.

### Provider Portal R49 EPIC-DEC-US-018 (userStory)

**Before:**

As a Covering Provider, I should be able to review and decide the cases assigned to me while the primary Physician is away, so that patients still get a timely review.

**After:**

As a Covering Provider, I should be able to review and make decisions on the cases assigned to me while the primary Physician is away, so that patients still get a timely review.

### Provider Portal R50 EPIC-DEC-US-019 (userStory)

**Before:**

As a Provider, I should be able to review a work or school note request and issue a signed, locked PDF note built from the standard Ecura note template to the patient's portal, so that the patient has valid documentation.

**After:**

As a Provider, I should be able to review a work or school note request and issue the note to the patient's portal, so that the patient has valid documentation. The note is a signed, locked PDF built from the standard Ecura note template.

### Provider Portal R52 EPIC-CLAR-US-002 (userStory)

**Before:**

As a Provider, I should be able to have a visit closed automatically as 'Closed – No Patient Response' when the patient has not answered my clarification request within 72 hours of it being sent, after reminders at 24 and 48 hours, so that no prescription is issued and the patient is not charged.

**After:**

As a Provider, I should be able to have a visit closed automatically as 'Closed – No Patient Response' when the patient does not answer my clarification request within 72 hours, so that no prescription is issued and the patient is not charged. The 72 hours start when the request is sent. Reminders are sent at 24 and 48 hours.

### Provider Portal R53 EPIC-DEC-US-020 (userStory)

**Before:**

As a Provider, I should be able to flag a case for follow-up with an internal note, so that it is badged and appears in QA review.

**After:**

As a Provider, I should be able to flag a case for follow-up with an internal note, so that the case gets a badge and appears in QA review.

### Provider Portal R54 EPIC-DEC-US-021 (userStory)

**Before:**

As a Provider, I should be able to override an automatic red-flag referral when the patient's reopen message shows a genuine mistake, confirming the override and having it recorded in the audit log, so that patients are not wrongly turned away.

**After:**

As a Provider, I should be able to override an automatic red-flag referral when the patient's reopen message shows a genuine mistake, so that patients are not wrongly turned away. I must confirm the override. The override is recorded in the audit log.

### Provider Portal R60 EPIC-CDS-US-005 (userStory)

**Before:**

As a Provider, I should be able to see refill-specific flags (elevated blood pressure, abnormal TSH, overdue labs, a last fill too long ago, and reported symptoms such as chest pain) on a refill case, so that I can judge whether a bridge prescription is safe.

**After:**

As a Provider, I should be able to see refill-specific flags on a refill case, so that I can judge whether a bridge prescription is safe. The flags are: elevated blood pressure, abnormal TSH, overdue labs, a last fill too long ago, and reported symptoms such as chest pain.

### Provider Portal R62 EPIC-CDS-US-007 (userStory)

**Before:**

As a Provider, I should be able to review a lab result the patient entered or uploaded, add a note, confirm it and mark older results superseded, so that refill decisions rest on verified values.

**After:**

As a Provider, I should be able to review a lab result the patient entered or uploaded, add a note, confirm it and mark older results as superseded, so that refill decisions are based on verified values.

### Provider Portal R66 EPIC-ERX-US-003 (userStory)

**Before:**

As a Provider, I should be able to change the patient's selected medication during review without their confirmation, or request clarification first when the change differs materially from their preference or needs further consent, so that I keep final clinical authority without delaying the visit.

**After:**

As a Provider, I should be able to change the patient's selected medication during review without their confirmation, so that I keep final clinical authority without delaying the visit. If the change is materially different from the patient's preference, or needs more consent, I can request clarification first.

### Provider Portal R70 EPIC-ERX-US-007 (userStory)

**Before:**

As a Provider, I should be able to see a failed transmission retried once automatically and then resend it, change the pharmacy or cancel the prescription, so that the patient still gets the medication or the visit closes cleanly.

**After:**

As a Provider, I should be able to handle a failed transmission, so that the patient still gets the medication or the visit closes cleanly. The system retries a failed transmission once automatically. After that, I can resend it, change the pharmacy or cancel the prescription.

### Provider Portal R71 EPIC-ERX-US-008 (userStory)

**Before:**

As a Provider, I should be able to maintain the pharmacy note for each condition within 210 characters, never naming a drug, dose or quantity with the state telemedicine statute and universal footer added automatically, so that every prescription carries compliant pharmacy text.

**After:**

As a Provider, I should be able to set and edit the pharmacy note for each condition, so that every prescription carries compliant pharmacy text. The note can be at most 210 characters. It must never name a drug, dose or quantity. The state telemedicine statute and the universal footer are added automatically.

### Provider Portal R72 EPIC-ERX-US-009 (userStory)

**Before:**

As a Provider, I should be able to see a flag when the patient's pharmacy is in a different state from the one they declared, so that I only send prescriptions where I can prescribe.

**After:**

As a Provider, I should be able to see a flag when the patient's pharmacy is in a different state from the state they declared, so that I only send prescriptions where I can prescribe.

### Provider Portal R73 EPIC-ERX-US-010 (userStory)

**Before:**

As a Provider, I should be able to correct a transmitted prescription by cancelling it and issuing a replacement, with the pharmacy notified and the change documented, so that a sent prescription is never locked against correction.

**After:**

As a Provider, I should be able to correct a transmitted prescription by cancelling it and issuing a replacement, so that a sent prescription can always be corrected. The pharmacy is notified and the change is documented.

### Provider Portal R74 EPIC-ERX-US-011 (userStory)

**Before:**

As a Provider, I should be able to change the patient's pharmacy during review, up until the prescription is transmitted, so that I can act on a patient's request without delaying their visit.

**After:**

As a Provider, I should be able to change the patient's pharmacy during review until the prescription is transmitted, so that I can act on a patient's request without delaying their visit.

### Provider Portal R76 EPIC-MSG-US-002 (userStory)

**Before:**

As a Provider, I should be able to work physician-review and reopened threads in a structured inbox with search, quick filters, unread markers, category tags and reference numbers, with the visit context beside them, so that no patient concern is missed.

**After:**

As a Provider, I should be able to work on physician-review and reopened threads in a structured inbox, so that no patient concern is missed. The inbox has search, quick filters, unread markers, category tags and reference numbers. The visit context is shown beside each thread.

### Provider Portal R78 EPIC-MSG-US-004 (userStory)

**Before:**

As a Provider, I should be able to resolve a thread once it is dealt with, so that my inbox shows only open concerns while the patient can still reopen it within the messaging window.

**After:**

As a Provider, I should be able to resolve a thread when I have handled it, so that my inbox shows only open concerns. The patient can still reopen the thread within the messaging window.

### Provider Portal R80 EPIC-MSG-US-006 (userStory)

**Before:**

As a Provider, I should be able to receive a patient message when an automatic reply did not resolve the issue, so that unresolved problems still reach me.

**After:**

As a Provider, I should be able to receive a patient message when an automatic reply did not solve the issue, so that problems that are still open reach me.

### Provider Portal R81 EPIC-FUL-US-010 (userStory)

**Before:**

As a Patient, I should be able to see before I pay that Ecura does not complete prior authorization requests for insurance, so that I understand what happens if my insurer asks for one.

**After:**

As a Patient, I should be able to see, before I pay, that Ecura does not complete prior authorization requests for insurance, so that I know what happens if my insurer asks for one.

### Provider Portal R82 EPIC-MSG-US-011 (userStory)

**Before:**

As a Provider, I should be able to have each patient message checked first for an emergency, then answered automatically when a matching auto-send template exists, and otherwise routed to me for review, so that I can manage message volume as a solo physician.

**After:**

As a Provider, I should be able to have each patient message handled in a fixed order, so that I can handle the message volume as a solo physician. First, the system checks if the message is an emergency. If it is, the patient sees the emergency screen. Next, if a matching auto-send template exists, the patient gets that auto-reply, and the message still comes to me. Otherwise, the message goes to my queue with its category tag, and the patient gets a holding message.

### Provider Portal R83 EPIC-MSG-US-017 (userStory)

**Before:**

As a Patient who sends a message outside review hours, I should receive an automatic reply stating when it will be reviewed, and never see an unfilled placeholder or wording that says my message was handled without a physician, so that automated replies are safe and accurate.

**After:**

As a Patient who sends a message outside review hours, I should receive an automatic reply that says when my message will be reviewed, so that automated replies are safe and accurate. The reply must never show an unfilled placeholder. The reply must never use wording that says my message was handled without a physician.

### Provider Portal R84 EPIC-MSG-US-018 (userStory)

**Before:**

As a Provider, I should be able to configure, per condition, the sub-options a patient can pick under each message topic and the outcome each answer leads to (automatic reply, physician review or emergency screen), so that messages are routed exactly as the Messaging System Reference defines.

**After:**

As a Provider, I should be able to configure message routing for each condition, so that messages are routed exactly as the Messaging System Reference defines. For each message topic, I set the sub-options a patient can pick. For each answer, I set the outcome it leads to: automatic reply, physician review or emergency screen.

### Provider Portal R86 EPIC-MSG-US-012 (userStory)

**Before:**

As a Provider, I should be able to see every emergency event a patient reaches in intake or messaging recorded on the visit and flagged at the top of my queue, so that I can follow up at my next review.

**After:**

As a Provider, I should be able to see every emergency event a patient reaches in intake or messaging, so that I can follow up at my next review. Each event is recorded on the visit and flagged at the top of my queue.

### Provider Portal R87 EPIC-MSG-US-016 (userStory)

**Before:**

As a Provider, I should be able to see every automatic reply the system sent on my behalf and follow up on or correct any of them, so that I remain accountable for every clinical message that leaves the platform.

**After:**

As a Provider, I should be able to see every automatic reply the system sent on my behalf, and follow up on or correct any of them, so that I stay accountable for every clinical message that leaves the platform.

### Provider Portal R92 EPIC-USR-US-005 (userStory)

**Before:**

As a Super Admin, I should be able to set what Super Admin, Provider and Staff users can each see and do, where only the Provider role can decide visits and release prescriptions and Staff never sees questionnaire answers, so that team members only reach the information their role needs.

**After:**

As a Super Admin, I should be able to set what Super Admin, Provider and Staff users can each see and do, so that team members only reach the information their role needs. Only the Provider role can decide visits and release prescriptions. Staff never sees questionnaire answers.

### Provider Portal R95 EPIC-CFG-US-018 (userStory)

**Before:**

As a Provider, I should be able to keep my licences and their expiry dates up to date and see which are expiring, so that eligibility, approvals and my credentials page stay correct.

**After:**

As a Provider, I should be able to keep my licences and their expiry dates up to date and see which licences are expiring, so that eligibility, approvals and my credentials page stay correct.

### Provider Portal R98 EPIC-CFG-US-001 (userStory)

**Before:**

As a Provider, I should be able to edit a condition's questionnaire, including its questions and answer types, show-if rules, answer outcomes (hard stop, red flag, yellow flag, advisory, redirect to another condition, exit) with the message the patient sees, and photo requirements, so that intake changes need no developer.

**After:**

As a Provider, I should be able to edit a condition's questionnaire, so that intake changes need no developer. This includes: questions and answer types, show-if rules, answer outcomes (hard stop, red flag, yellow flag, advisory, redirect to another condition, exit) with the message the patient sees, and photo requirements.

### Provider Portal R100 EPIC-CFG-US-003 (userStory)

**Before:**

As a Provider, I should be able to preview a questionnaire, publish a new version and see its version history, so that in-progress visits finish on the version they started.

**After:**

As a Provider, I should be able to preview a questionnaire, publish a new version and see its version history, so that visits already in progress finish on the version they started with.

### Provider Portal R106 EPIC-CFG-US-022 (userStory)

**Before:**

As a Provider, I should be able to set for each condition whether clinical photos are required and how many, which views and what guidance the patient sees, the period within which a returning patient gets the shorter questionnaire, and the recurrence limit, so that each condition's visit flow follows its clinical rules without a release.

**After:**

As a Provider, I should be able to set the visit rules for each condition, so that each condition's visit flow follows its clinical rules without a release. These rules are: whether clinical photos are required, how many, which views and what guidance the patient sees; the period within which a returning patient gets the shorter questionnaire; and the recurrence limit.

### Provider Portal R107 EPIC-CFG-US-023 (userStory)

**Before:**

As a Provider, I should be able to add and remove the everyday words and synonyms a condition can be found by, so that patients reach the right condition when they search in their own words.

**After:**

As a Provider, I should be able to add and remove the everyday words and synonyms that patients can use to find a condition, so that patients reach the right condition when they search in their own words.

### Provider Portal R108 EPIC-CFG-US-020 (userStory)

**Before:**

As a Provider, I should be able to add, edit, reorder and deactivate medications in a shared medication library, looking each up by NDC and setting its strength, form, default directions, quantity, refills, duration and first-line role, and link it to its conditions, so that patients and I work from the current list.

**After:**

As a Provider, I should be able to manage medications in a shared medication library, so that patients and I work from the current list. I can add, edit, reorder and deactivate medications. For each medication, I can look it up by NDC, set its strength, form, default directions, quantity, refills, duration and first-line role, and link it to its conditions.

### Provider Portal R112 EPIC-PAY-US-002 (userStory)

**Before:**

As a Provider, I should be able to review refund requests in the visit queue's Refund section and approve a full refund or decline it with a message to the patient, so that the patient does not pay for a service they did not receive.

**After:**

As a Provider, I should be able to review refund requests in the Refund section of the visit queue, so that the patient does not pay for a service they did not receive. For each request, I can approve a full refund, or decline it with a message to the patient.

### Provider Portal R117 EPIC-PAY-US-013 (userStory)

**Before:**

As a Provider, I should be able to refund a charged visit myself with a reason and internal note, so that a known error is corrected without waiting for the patient.

**After:**

As a Provider, I should be able to refund a charged visit myself, with a reason and an internal note, so that I can fix a known error without waiting for the patient.

### Provider Portal R119 EPIC-CFG-US-008 (userStory)

**Before:**

As a Provider, I should be able to set the state, age and sex hard-stop rules for each condition and the message shown for each, so that ineligible visitors stop on the website.

**After:**

As a Provider, I should be able to set the state, age and sex hard-stop rules for each condition and the message shown for each, so that ineligible visitors are stopped on the website.

### Provider Portal R120 EPIC-CFG-US-009 (userStory)

**Before:**

As a Provider, I should be able to define red and yellow flag rules for a condition, with the physician note, linked rejection message and, for each red flag, an urgency of Urgent Care or Emergency, without a release, so that clinical logic evolves with real cases.

**After:**

As a Provider, I should be able to define red and yellow flag rules for a condition without a release, so that clinical logic can change as I see real cases. Each rule has a physician note and a linked rejection message. Each red flag also has an urgency: Urgent Care or Emergency.

### Provider Portal R121 EPIC-CFG-US-025 (userStory)

**Before:**

As a Provider configuring intake rules, I should be able to define a flag that fires when the number of selected answers across one or more questions reaches a threshold, so that aggregate symptom patterns are flagged as the CIF intends.

**After:**

As a Provider configuring intake rules, I should be able to define a flag that is raised when the number of selected answers across one or more questions reaches a threshold, so that a pattern of several symptoms together is flagged as the CIF intends.

### Provider Portal R122 EPIC-CFG-US-010 (userStory)

**Before:**

As a Provider, I should be able to define the yellow-flag answers for each condition and the clinician note shown with each, so that judgement calls reach me without stopping the visit.

**After:**

As a Provider, I should be able to define the yellow-flag answers for each condition and the clinician note shown with each, so that cases that need my judgement reach me without stopping the visit.

### Provider Portal R123 EPIC-CFG-US-011 (userStory)

**Before:**

As a Provider, I should be able to maintain which allergies, pregnancy/lactation status, weight ranges and intake answers rule out each medication, so that unsafe options gray out for the patient with a reason.

**After:**

As a Provider, I should be able to set which allergies, pregnancy/lactation status, weight ranges and intake answers rule out each medication, so that unsafe options are grayed out for the patient with a reason.

### Provider Portal R125 EPIC-CFG-US-013 (userStory)

**Before:**

As a Provider, I should be able to maintain the restricted-state list, per-condition blocks and launch-state list, so that hard stops and marketing reach are managed independently.

**After:**

As a Provider, I should be able to update the restricted-state list, the per-condition blocks and the launch-state list, so that hard stops and marketing reach are managed separately.

### Provider Portal R126 EPIC-CFG-US-015 (userStory)

**Before:**

As a Provider, I should be able to maintain the Rejection Response Library messages by condition and reason, so that pre-filled rejection text stays accurate.

**After:**

As a Provider, I should be able to update the Rejection Response Library messages for each condition and reason, so that pre-filled rejection text stays accurate.

### Provider Portal R127 EPIC-CFG-US-019 (userStory)

**Before:**

As a Provider, I should be able to add and edit auto-response templates (with trigger reason, type, conditions, per-course variants and variables), rejection and referral messages, in-form notices, pharmacy notes, FAQs, legal pages, consents and after-visit summary templates, with preview and version history, so that patient-facing text stays current without a release.

**After:**

As a Provider, I should be able to add and edit patient-facing content, with preview and version history, so that patient-facing text stays current without a release. This includes: auto-response templates (with trigger reason, type, conditions, per-course variants and variables), rejection and referral messages, in-form notices, pharmacy notes, FAQs, legal pages, consents and after-visit summary templates.

### Provider Portal R139 EPIC-AUDIT-US-001 (userStory)

**Before:**

As a System, I should record an audit entry for every view or change of patient data, clinical decision, prescription, charge, refund, sign-in and configuration change, so that all activity can be traced.

**After:**

As a System, I should record an audit entry for every view or change of patient data, and for every clinical decision, prescription, charge, refund, sign-in and configuration change, so that all activity can be traced.

### Provider Portal R140 EPIC-AUDIT-US-004 (userStory)

**Before:**

As a Provider, I should be able to view, filter and export the audit log and see the previous and new value of each change, so that I can trace who did what and share it for compliance review.

**After:**

As a Provider, I should be able to view, filter and export the audit log, and see the previous and new value of each change, so that I can trace who did what and share it for a compliance review.

### Provider Portal R141 EPIC-AUDIT-US-006 (userStory)

**Before:**

As a Provider, I should be able to see a visit's audit trail of patient input, system auto-populated items and my acknowledgment, changes and decision, so that I can confirm how the visit was handled.

**After:**

As a Provider, I should be able to see a visit's audit trail, so that I can confirm how the visit was handled. The trail shows the patient's input, the items the system auto-populated, and my acknowledgment, changes and decision.

### Provider Portal R142 EPIC-AUDIT-US-008 (userStory)

**Before:**

As a System, I should keep audit entries append-only for at least 6 years, block every user from editing or deleting them, and limit audit log access to permitted roles, so that the audit trail can be trusted.

**After:**

As a System, I should keep audit entries append-only (new entries are added, old entries never change) for at least 6 years, so that the audit trail can be trusted. No user can edit or delete an audit entry. Only permitted roles can open the audit log.

### Provider Portal R144 EPIC-NFR-US-002 (userStory)

**Before:**

As a Patient, I should have all my health information encrypted in transit (TLS 1.2 or higher with HSTS) and at rest in the database and file storage, so that my data cannot be read if intercepted or stolen.

**After:**

As a Patient, I should have all my health information encrypted, so that my data cannot be read if it is intercepted or stolen. In transit, it uses TLS 1.2 or higher with HSTS. At rest, it is encrypted in the database and in file storage.

### Provider Portal R145 EPIC-NFR-US-003 (userStory)

**Before:**

As a Patient, I should have my uploaded ID, selfie, photos and lab documents stored encrypted, served only through links that expire within 15 minutes, never deletable from the user interface and kept for at least 7 years, so that my documents stay private and available.

**After:**

As a Patient, I should have my uploaded ID, selfie, photos and lab documents stored safely, so that my documents stay private and available. They are stored encrypted. They are served only through links that expire within 15 minutes. They can never be deleted from the user interface. They are kept for at least 7 years.

### Provider Portal R146 EPIC-NFR-US-004 (userStory)

**Before:**

As a Patient, I should have my card details handled only by the payment processor as a token, never stored by Ecura, so that my payment data is never exposed.

**After:**

As a Patient, I should have my card details handled only by the payment processor as a token and never stored by Ecura, so that my payment data is never exposed.

### Provider Portal R147 EPIC-NFR-US-005 (userStory)

**Before:**

As a Patient, I should be able to reach only my own records, with every permission enforced on the server and admin access logged, so that no other user can read my data through the interface or the API.

**After:**

As a Patient, I should be able to reach only my own records, so that no other user can read my data through the interface or the API. Every permission is enforced on the server. Admin access is logged.

### Provider Portal R148 EPIC-NFR-US-006 (userStory)

**Before:**

As a Super Admin, I should have medical records and chart notes kept for at least 7 years from the last patient contact with soft delete only, and SMS content and delivery logs kept for at least 1 year, so that Ecura meets record-keeping law.

**After:**

As a Super Admin, I should have records kept for the required time, so that Ecura meets record-keeping law. Medical records and chart notes are kept for at least 7 years from the last patient contact, with soft delete only. SMS content and delivery logs are kept for at least 1 year.

### Provider Portal R149 EPIC-NFR-US-007 (userStory)

**Before:**

As a Patient, I should be able to use the website and Patient Portal on a phone from 375 px wide, with camera capture for ID, selfie, bottle and clinical photos, and as a Provider use the key review screens on a phone, so that visits can be completed anywhere.

**After:**

As a Patient, I should be able to use the website and Patient Portal on a phone, so that visits can be completed anywhere. Screens work from 375 px wide. I can use the phone camera to capture my ID, selfie, bottle and clinical photos. As a Provider, I should be able to use the key review screens on a phone.

### Provider Portal R150 EPIC-NFR-US-008 (userStory)

**Before:**

As a Patient, I should be able to use the website and portal to WCAG 2.1 AA on the latest two versions of Chrome, Safari, Edge and Firefox and on iOS Safari and Android Chrome, so that the service is usable by everyone.

**After:**

As a Patient, I should be able to use the website and portal, so that the service is usable by everyone. They meet WCAG 2.1 AA. They work on the latest two versions of Chrome, Safari, Edge and Firefox, and on iOS Safari and Android Chrome.

### Patient Portal R4 EPIC-WEB-US-001 (userStory)

**Before:**

As a Visitor, I should be able to find my condition by search, category tiles or browsing all conditions with short descriptions, so that I reach the right care path quickly.

**After:**

As a Visitor, I should be able to find my condition by search, by category tiles, or by browsing all conditions with short descriptions, so that I reach the right care path quickly.

### Patient Portal R4 EPIC-WEB-US-001 (acceptanceCriteria)

**Before:**

AC-EPIC-WEB-US-001.1 — Search Entry
1. The website entry asks "What brings you in today?" with a prominent search bar and suggestion chips, not a list of condition names.
2. Typing a condition name shows the matching conditions; selecting a result opens that condition page.
3. Selecting a suggestion chip shows the matching condition.
4. [Needs Clarification — whether search also matches medication names and symptoms, and which suggestion chips are shown]

AC-EPIC-WEB-US-001.2 — Category Tiles
1. The visitor sees category tiles for: Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; Musculoskeletal & Joints.
2. Selecting a tile opens that category page with its sub-categories and conditions (EPIC-WEB-US-012).
3. [Needs Clarification — design shows 6 categories; Musculoskeletal & Joints is hidden as "being finalised"]

AC-EPIC-WEB-US-001.3 — Browse All Conditions
1. A "Browse all conditions" link opens a flat list of all available conditions, each with its name and short description.
2. Selecting a condition in the list opens its condition page.

AC-EPIC-WEB-US-001.4 — Catalogue-Driven Content
1. Categories, conditions and short descriptions shown on the website come from the admin condition catalogue; an admin change appears on the website without a code release.
2. A condition is not labelled "coming soon" only because it has no red or yellow flags.
3. [Needs Clarification — final condition list and count (45 / 50 / 51 across sources)]

**After:**

AC-EPIC-WEB-US-001.1 — Search Entry
1. The website entry asks "What brings you in today?".
2. The entry shows a prominent search bar and suggestion chips, not a list of condition names.
3. Typing a condition name shows the matching conditions.
4. Selecting a search result opens that condition page.
5. Selecting a suggestion chip shows the matching condition.
6. [Needs Clarification — whether search also matches medication names and symptoms, and which suggestion chips are shown]

AC-EPIC-WEB-US-001.2 — Category Tiles
1. The visitor sees category tiles for: Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; Musculoskeletal & Joints.
2. Selecting a tile opens that category page with its sub-categories and conditions (EPIC-WEB-US-012).
3. [Needs Clarification — design shows 6 categories; Musculoskeletal & Joints is hidden as "being finalised"]

AC-EPIC-WEB-US-001.3 — Browse All Conditions
1. A "Browse all conditions" link opens a flat list of all available conditions.
2. Each condition in the list shows its name and short description.
3. Selecting a condition in the list opens its condition page.

AC-EPIC-WEB-US-001.4 — Catalogue-Driven Content
1. Categories, conditions and short descriptions on the website come from the admin condition catalogue.
2. When an admin changes the catalogue, the change appears on the website without a code release.
3. A condition is not labelled "coming soon" only because it has no red or yellow flags.
4. [Needs Clarification — final condition list and count (45 / 50 / 51 across sources)]

### Patient Portal R6 EPIC-WEB-US-003 (userStory)

**Before:**

As a Visitor, I should be able to see the visit fee, that it does not include the medication, and that I pay only if approved, so that the cost holds no surprises.

**After:**

As a Visitor, I should be able to see the visit fee, that the fee does not include medication, and that I pay only if approved, so that there are no surprises about cost.

### Patient Portal R6 EPIC-WEB-US-003 (acceptanceCriteria)

**Before:**

AC-EPIC-WEB-US-003.1 — Price on the First Screen
1. The first screen of the website states the flat visit fee of $39.99 and that the patient is charged only if the physician approves the visit.
2. The first screen states that nothing ($0) is charged if the visit is not approved.
3. The price and the pay-on-approval policy are not shown only on a pricing page or in the footer.

AC-EPIC-WEB-US-003.2 — Medication Cost Not Included
1. The website states that the visit fee does not include the cost of medication, which the patient pays at the pharmacy.
2. [Needs Clarification — exact wording; confirmed only in the 2026-08-23 call]

AC-EPIC-WEB-US-003.3 — Consistent Price per Visit Type
1. The price shown on condition, category and eligible screens matches the visit price configured for that condition.
2. No tiered pricing and no discounted return-visit pricing is shown.
3. [Needs Clarification — refill visit price ($49.99 in Requirements Summary vs $39.99 in Dev Spec/design) and the work or school note add-on price]

**After:**

AC-EPIC-WEB-US-003.1 — Price on the First Screen
1. The first screen of the website shows the flat visit fee of $39.99.
2. The first screen states that the patient is charged only if the physician approves the visit.
3. The first screen states that nothing ($0) is charged if the visit is not approved.
4. The price and the pay-on-approval policy are not shown only on a pricing page or in the footer.

AC-EPIC-WEB-US-003.2 — Medication Cost Not Included
1. The website states that the visit fee does not include the cost of medication.
2. The website states that the patient pays for medication at the pharmacy.
3. [Needs Clarification — exact wording; confirmed only in the 2026-08-23 call]

AC-EPIC-WEB-US-003.3 — Consistent Price per Visit Type
1. The price shown on condition, category and eligible screens matches the visit price configured for that condition.
2. No tiered pricing is shown.
3. No discounted return-visit pricing is shown.
4. [Needs Clarification — refill visit price ($49.99 in Requirements Summary vs $39.99 in Dev Spec/design) and the work or school note add-on price]

### Patient Portal R7 EPIC-ELIG-US-001 (userStory)

**Before:**

As a Visitor, I should be able to complete a short eligibility check with my contact details, current state, date of birth and sex (for sex-specific conditions) before I create an account, so that I know whether I can be treated online and nothing is stored if I am stopped.

**After:**

As a Visitor, I should be able to complete a short eligibility check before I create an account, so that I know if I can be treated online and nothing is stored if I am stopped. The check asks for my contact details, current state, date of birth and sex (only for sex-specific conditions).

### Patient Portal R7 EPIC-ELIG-US-001 (acceptanceCriteria)

**Before:**

AC-EPIC-ELIG-US-001.1 — Eligibility Form
1. Selecting Start visit on a condition page opens a short eligibility form on the website, before any account exists.
2. The form asks for contact details, the state the visitor is physically in right now, date of birth, and sex assigned at birth.
3. Sex assigned at birth is asked only for the sex-specific conditions: UTI, yeast infection, bacterial vaginosis and erectile dysfunction.
4. Age is worked out from the date of birth; there is no "are you 18 or older" yes/no question.
5. Home address is not asked in this form.
6. [Needs Clarification — exact contact fields collected before the result (design asks legal first/last name, email, mobile)]

AC-EPIC-ELIG-US-001.2 — Evaluation Before Account and Payment
1. State, age and sex are evaluated on the website before account creation, before any clinical question and before any payment step.
2. The state is the visitor's current physical location, not the home address.

AC-EPIC-ELIG-US-001.3 — Result
1. When every check passes, the account is created and the eligible screen is shown (EPIC-ELIG-US-006); the current state is recorded on the visit.
2. When any check stops the visitor, no visitor data is stored, no account or visit record is created, no email is sent, and the referral page is shown (EPIC-REF-US-001).
3. [Needs Clarification — whether a date of birth under 18 is stored (MOM 2026-11-02 O4)]

**After:**

AC-EPIC-ELIG-US-001.1 — Eligibility Form
1. Selecting Start visit on a condition page opens a short eligibility form on the website.
2. The form opens before any account exists.
3. The form asks for contact details, the state the visitor is physically in right now, date of birth, and sex assigned at birth.
4. Sex assigned at birth is asked only for the sex-specific conditions: UTI, yeast infection, bacterial vaginosis and erectile dysfunction.
5. Age is calculated from the date of birth.
6. There is no "are you 18 or older" yes/no question.
7. Home address is not asked in this form.
8. [Needs Clarification — exact contact fields collected before the result (design asks legal first/last name, email, mobile)]

AC-EPIC-ELIG-US-001.2 — Evaluation Before Account and Payment
1. State, age and sex are checked on the website before account creation, before any clinical question and before any payment step.
2. The state checked is the visitor's current physical location, not the home address.

AC-EPIC-ELIG-US-001.3 — Result
1. When every check passes, the account is created and the eligible screen is shown (EPIC-ELIG-US-006).
2. When every check passes, the current state is recorded on the visit.
3. When any check stops the visitor, no visitor data is stored and no account or visit record is created.
4. When any check stops the visitor, no email is sent and the referral page is shown (EPIC-REF-US-001).
5. [Needs Clarification — whether a date of birth under 18 is stored (MOM 2026-11-02 O4)]

### Patient Portal R8 EPIC-ELIG-US-002 (userStory)

**Before:**

As a Visitor, I should be able to be stopped on the website when I am physically in a restricted, blocked or unlicensed state, my date of birth shows I am under 18, or my sex at birth does not fit a sex-specific condition, so that I am only offered care that applies to me and is legal where I am.

**After:**

As a Visitor, I should be able to be stopped on the website in the cases below, so that I am only offered care that applies to me and is legal where I am. I am stopped when: I am physically in a restricted, blocked or unlicensed state; my date of birth shows I am under 18; or my sex at birth does not fit a sex-specific condition.

### Patient Portal R8 EPIC-ELIG-US-002 (acceptanceCriteria)

**Before:**

AC-EPIC-ELIG-US-002.1 — Restricted or Blocked State
1. When the visitor's current state is on the configured restricted-state list, the visit stops immediately, before any clinical question or payment step.
2. The current restricted list is AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV. [Needs Clarification — updated list pending from Dr. Perez (A7)]
3. When the condition has an additional state block configured for it, a visitor in that state is stopped for that condition only.
4. A licensed home state does not override the current state: a visitor whose home is in a served state but who is currently in a restricted state is stopped.
5. The stop message names the visitor's actual state, not a fixed state name.
6. When the visitor's current state is not one the physician is licensed in, the visit stops as a hard stop.

AC-EPIC-ELIG-US-002.2 — Under 18
1. When the date of birth shows the visitor is under 18, the visit stops.
2. The message states that Ecura Health services are available to patients 18 years of age and older only and advises seeing a pediatrician or primary care physician.
3. [Needs Clarification — condition-specific age bands (e.g., ED 30 to 65) and whether they are checked from the date of birth]

AC-EPIC-ELIG-US-002.3 — Sex Does Not Fit the Condition
1. For UTI, yeast infection, bacterial vaginosis and erectile dysfunction, when the sex assigned at birth does not fit the condition, the visit stops.

AC-EPIC-ELIG-US-002.4 — Stop Behaviour
1. Any hard stop ends the visit, shows the referral page, and never collects payment.
2. No case is created and nothing reaches the physician queue.
3. [Needs Clarification — whether the "Change my answer" option shown in the design is allowed, since the stop is categorical]

AC-EPIC-ELIG-US-002.5 — Configurable Rules
1. An admin can change the restricted-state list, per-condition state rules and physician licence states without a code release, and the website applies the change to new eligibility checks.

**After:**

AC-EPIC-ELIG-US-002.1 — Restricted or Blocked State
1. When the visitor's current state is on the configured restricted-state list, the visit stops immediately.
2. This stop happens before any clinical question or payment step.
3. The current restricted list is AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV. [Needs Clarification — updated list pending from Dr. Perez (A7)]
4. When a condition has an extra state block configured for it, a visitor in that state is stopped for that condition only.
5. A licensed home state does not override the current state.
6. A visitor whose home is in a served state, but who is currently in a restricted state, is stopped.
7. The stop message names the visitor's actual state, not a fixed state name.
8. When the physician is not licensed in the visitor's current state, the visit stops as a hard stop.

AC-EPIC-ELIG-US-002.2 — Under 18
1. When the date of birth shows the visitor is under 18, the visit stops.
2. The message states that Ecura Health services are available to patients 18 years of age and older only.
3. The message advises seeing a pediatrician or primary care physician.
4. [Needs Clarification — condition-specific age bands (e.g., ED 30 to 65) and whether they are checked from the date of birth]

AC-EPIC-ELIG-US-002.3 — Sex Does Not Fit the Condition
1. For UTI, yeast infection, bacterial vaginosis and erectile dysfunction, the visit stops when the sex assigned at birth does not fit the condition.

AC-EPIC-ELIG-US-002.4 — Stop Behaviour
1. Any hard stop ends the visit and shows the referral page.
2. A hard stop never collects payment.
3. No case is created.
4. Nothing reaches the physician queue.
5. [Needs Clarification — whether the "Change my answer" option shown in the design is allowed, since the stop is categorical]

AC-EPIC-ELIG-US-002.5 — Configurable Rules
1. An admin can change the restricted-state list, per-condition state rules and physician licence states without a code release.
2. The website applies the change to new eligibility checks.

### Patient Portal R9 EPIC-ELIG-US-003 (userStory)

**Before:**

As a returning Patient, I should be able to confirm my current state each time I start a visit, without repeating my sex or date of birth, so that I only re-answer what can change.

**After:**

As a returning Patient, I should be able to confirm my current state each time I start a visit, without giving my sex or date of birth again, so that I only re-answer what can change.

### Patient Portal R9 EPIC-ELIG-US-003 (acceptanceCriteria)

**Before:**

AC-EPIC-ELIG-US-003.1 — State Asked Every Visit
1. Each time a returning patient starts a new visit, the patient is asked which state they are physically in right now.
2. When that state is restricted or blocked for the chosen condition, the visit stops with the same hard-stop rules as EPIC-ELIG-US-002.
3. [Needs Clarification — what is stored when an existing patient is stopped on a return visit]

AC-EPIC-ELIG-US-003.2 — Sex and Age Not Repeated
1. A returning patient is not asked for date of birth or sex assigned at birth again.
2. Age eligibility (18+) is worked out from the stored date of birth.
3. [Needs Clarification — a returning patient whose sex was never asked who now chooses a sex-specific condition]

AC-EPIC-ELIG-US-003.3 — No Re-entry of Stored Information
1. A new visit started from the portal does not ask again for information already stored for the patient.

**After:**

AC-EPIC-ELIG-US-003.1 — State Asked Every Visit
1. Each time a returning patient starts a new visit, the patient is asked which state they are physically in right now.
2. When that state is restricted or blocked for the chosen condition, the visit stops.
3. The same hard-stop rules as EPIC-ELIG-US-002 apply.
4. [Needs Clarification — what is stored when an existing patient is stopped on a return visit]

AC-EPIC-ELIG-US-003.2 — Sex and Age Not Repeated
1. A returning patient is not asked for date of birth or sex assigned at birth again.
2. Age eligibility (18+) is calculated from the stored date of birth.
3. [Needs Clarification — a returning patient whose sex was never asked who now chooses a sex-specific condition]

AC-EPIC-ELIG-US-003.3 — No Re-entry of Stored Information
1. A new visit started from the portal does not ask again for information already stored for the patient.

### Patient Portal R10 EPIC-WEB-US-008 (acceptanceCriteria)

**Before:**

AC-EPIC-WEB-US-008.1 — Footer Links
1. The website footer shows links to Privacy, Terms, HIPAA Notice, Physician Credentials and Contact.
2. Each link opens its own page with content; no footer link leads to an empty anchor.
3. Physician Credentials opens the credentials page (EPIC-WEB-US-011).

AC-EPIC-WEB-US-008.2 — Legal Content
1. Privacy, Terms and HIPAA Notice pages show the legal text supplied by the client.
2. [Needs Clarification — legal text pending from Dr. Perez's lawyers (A20); legal entity name "Ecura Health LLC" vs "PLLC"]

AC-EPIC-WEB-US-008.3 — Contact Page
1. The Contact page shows the practice contact details.
2. [Needs Clarification — which contact details are shown]

**After:**

AC-EPIC-WEB-US-008.1 — Footer Links
1. The website footer shows links to Privacy, Terms, HIPAA Notice, Physician Credentials and Contact.
2. Each link opens its own page with content.
3. No footer link leads to an empty anchor.
4. Physician Credentials opens the credentials page (EPIC-WEB-US-011).

AC-EPIC-WEB-US-008.2 — Legal Content
1. Privacy, Terms and HIPAA Notice pages show the legal text supplied by the client.
2. [Needs Clarification — legal text pending from Dr. Perez's lawyers (A20); legal entity name "Ecura Health LLC" vs "PLLC"]

AC-EPIC-WEB-US-008.3 — Contact Page
1. The Contact page shows the practice contact details.
2. [Needs Clarification — which contact details are shown]

### Patient Portal R11 EPIC-WEB-US-009 (acceptanceCriteria)

**Before:**

AC-EPIC-WEB-US-009.1 — Visit Type Choice
1. Selecting Get Treatment Now shows three options: New Visit, Prescription Refill and Work or School Note.
2. New Visit lists the conditions, with the refill section and its chronic conditions shown at the bottom.
3. Prescription Refill opens the bridge refill conditions (EPIC-WEB-US-013).
4. Work or School Note opens the standalone work or school note visit.

AC-EPIC-WEB-US-009.2 — Refill Option Name
1. [Needs Clarification — new name for "Prescription Refill" pending (A27); "bridging" or "chronic condition refills" suggested]

**After:**

AC-EPIC-WEB-US-009.1 — Visit Type Choice
1. Selecting Get Treatment Now shows three options: New Visit, Prescription Refill and Work or School Note.
2. New Visit lists the conditions.
3. The refill section and its chronic conditions are shown at the bottom of the New Visit list.
4. Prescription Refill opens the bridge refill conditions (EPIC-WEB-US-013).
5. Work or School Note opens the standalone work or school note visit.

AC-EPIC-WEB-US-009.2 — Refill Option Name
1. [Needs Clarification — new name for "Prescription Refill" pending (A27); "bridging" or "chronic condition refills" suggested]

### Patient Portal R12 EPIC-REF-US-001 (userStory)

**Before:**

As a Visitor, I should be able to see an on-screen referral page when a hard stop ends my visit, explaining why Ecura cannot help and what care to seek, so that I know where to go next.

**After:**

As a Visitor, I should be able to see an on-screen referral page when a hard stop ends my visit, so that I know where to go next. The page explains why Ecura cannot help and what care to seek.

### Patient Portal R12 EPIC-REF-US-001 (acceptanceCriteria)

**Before:**

AC-EPIC-REF-US-001.1 — Referral Page Content
1. When a hard stop ends the visit, a referral page appears on screen at that moment.
2. The page states why Ecura cannot treat the visitor and what type of care to seek.
3. The page states plainly that no charge was made.
4. [Needs Clarification — care recommended for eligibility stops: 2026-10-29 call says primary care plus at least two urgent cares near the visitor; Questions Sheet R33 says eligibility exclusions should not automatically generate an urgent-care referral]

AC-EPIC-REF-US-001.2 — Nothing Stored
1. No file is generated, nothing is stored, no account or visit record exists and no email is sent.

AC-EPIC-REF-US-001.3 — Print
1. Printing the page from the browser gives a legible one-page document with Ecura identification, the date, the reason and the recommended level of care, with no navigation, buttons or background.

AC-EPIC-REF-US-001.4 — Nearby Care Locations
1. [Needs Clarification — source of nearby urgent care locations and what is shown when location access is denied (MOM 2026-11-02 O10)]

**After:**

AC-EPIC-REF-US-001.1 — Referral Page Content
1. When a hard stop ends the visit, a referral page appears on screen at that moment.
2. The page states why Ecura cannot treat the visitor.
3. The page states what type of care to seek.
4. The page states plainly that no charge was made.
5. [Needs Clarification — care recommended for eligibility stops: 2026-10-29 call says primary care plus at least two urgent cares near the visitor; Questions Sheet R33 says eligibility exclusions should not automatically generate an urgent-care referral]

AC-EPIC-REF-US-001.2 — Nothing Stored
1. No file is generated.
2. Nothing is stored.
3. No account or visit record exists.
4. No email is sent.

AC-EPIC-REF-US-001.3 — Print
1. Printing the page from the browser gives a legible one-page document.
2. The printed page shows Ecura identification, the date, the reason and the recommended level of care.
3. The printed page has no navigation, buttons or background.

AC-EPIC-REF-US-001.4 — Nearby Care Locations
1. [Needs Clarification — source of nearby urgent care locations and what is shown when location access is denied (MOM 2026-11-02 O10)]

### Patient Portal R13 EPIC-WEB-US-010 (userStory)

**Before:**

As a Visitor, I should be able to read how Ecura works, how it compares with other care options and answers to common questions, so that I can decide whether it is right for me.

**After:**

As a Visitor, I should be able to read how Ecura works, how it compares with other care options, and answers to common questions, so that I can decide if it is right for me.

### Patient Portal R13 EPIC-WEB-US-010 (acceptanceCriteria)

**Before:**

AC-EPIC-WEB-US-010.1 — How It Works
1. The website shows the steps: select a condition, complete a brief intake, a physician reviews, pay only if approved.
2. [Needs Clarification — intake time shown: 1–3 minutes (prototype, 2026-10-26 call) vs 3–5 minutes (design); design says "no account needed" although an account is created at eligibility]

AC-EPIC-WEB-US-010.2 — Comparison With Other Care
1. The website compares Ecura with urgent care and with typical telemedicine.
2. [Needs Clarification — client approval of the comparison figures]

AC-EPIC-WEB-US-010.3 — Common Questions
1. The website shows a list of common questions; selecting a question shows its answer.
2. [Needs Clarification — client approval of the FAQ text, review-hours and states wording]

AC-EPIC-WEB-US-010.4 — Copy Rules
1. The word "cure" does not appear anywhere in website copy.
2. No copy claims in the present tense a service that is not yet offered.
3. No "Ask AI" feature is shown.

**After:**

AC-EPIC-WEB-US-010.1 — How It Works
1. The website shows the steps: select a condition, complete a brief intake, a physician reviews, pay only if approved.
2. [Needs Clarification — intake time shown: 1–3 minutes (prototype, 2026-10-26 call) vs 3–5 minutes (design); design says "no account needed" although an account is created at eligibility]

AC-EPIC-WEB-US-010.2 — Comparison With Other Care
1. The website compares Ecura with urgent care and with typical telemedicine.
2. [Needs Clarification — client approval of the comparison figures]

AC-EPIC-WEB-US-010.3 — Common Questions
1. The website shows a list of common questions.
2. Selecting a question shows its answer.
3. [Needs Clarification — client approval of the FAQ text, review-hours and states wording]

AC-EPIC-WEB-US-010.4 — Copy Rules
1. The word "cure" does not appear anywhere in website copy.
2. No copy claims in the present tense a service that is not yet offered.
3. No "Ask AI" feature is shown.

### Patient Portal R14 EPIC-WEB-US-011 (acceptanceCriteria)

**Before:**

AC-EPIC-WEB-US-011.1 — Physician Profile
1. The Physician Credentials page shows the physician's name, title, specialty and bio.
2. The page opens from the footer link Physician Credentials.

AC-EPIC-WEB-US-011.2 — Licensed States
1. The page lists the states the physician is licensed in, taken from the configured physician licence states; a change in that configuration appears on the page without a code release.
2. The page states: "Physician licensure does not indicate that Ecura Health currently offers services in every listed state."
3. [Needs Clarification — whether licence numbers, NPI, licence expiry dates and launch-state badges are shown]

**After:**

AC-EPIC-WEB-US-011.1 — Physician Profile
1. The Physician Credentials page shows the physician's name, title, specialty and bio.
2. The page opens from the footer link Physician Credentials.

AC-EPIC-WEB-US-011.2 — Licensed States
1. The page lists the states the physician is licensed in, taken from the configured physician licence states.
2. A change in that configuration appears on the page without a code release.
3. The page states: "Physician licensure does not indicate that Ecura Health currently offers services in every listed state."
4. [Needs Clarification — whether licence numbers, NPI, licence expiry dates and launch-state badges are shown]

### Patient Portal R16 EPIC-WEB-US-006 (userStory)

**Before:**

As a Visitor, I should be able to view a condition page with who it is for, the price and the medications offered, without an account, intake or payment, so that I know what Ecura can prescribe before I commit.

**After:**

As a Visitor, I should be able to view a condition page without an account, intake or payment, so that I know what Ecura can prescribe before I commit. The page shows who the condition is for, the price and the medications offered.

### Patient Portal R16 EPIC-WEB-US-006 (acceptanceCriteria)

**Before:**

AC-EPIC-WEB-US-006.1 — Open Without Commitment
1. A visitor can open any live condition page without an account, without starting intake and without payment.

AC-EPIC-WEB-US-006.2 — Page Content
1. The condition page shows the condition name, description, typical symptoms, who it is for, the flat fee and that it is charged only if approved, the physician review time, and the medications available.
2. An info icon gives more information about the condition.
3. [Needs Clarification — source of "who it is for" text (CIF scope statements) and review-time wording]

AC-EPIC-WEB-US-006.3 — Medications Shown
1. The page lists the medications configured for that condition from Dr. Perez's CIF list; no controlled medications are listed.
2. The medication list is never placed behind a sign-up, intake or payment step.

AC-EPIC-WEB-US-006.4 — Start Visit
1. Selecting Start visit opens the eligibility check for that condition (EPIC-ELIG-US-001).

AC-EPIC-WEB-US-006.5 — Content Source
1. Condition page content comes from the admin condition catalogue, and clinical content matches the CIF.

**After:**

AC-EPIC-WEB-US-006.1 — Open Without Commitment
1. A visitor can open any live condition page without an account, without starting intake and without payment.

AC-EPIC-WEB-US-006.2 — Page Content
1. The condition page shows the condition name, description, typical symptoms and who it is for.
2. The page shows the flat fee and that it is charged only if approved.
3. The page shows the physician review time and the medications available.
4. An info icon gives more information about the condition.
5. [Needs Clarification — source of "who it is for" text (CIF scope statements) and review-time wording]

AC-EPIC-WEB-US-006.3 — Medications Shown
1. The page lists the medications configured for that condition from Dr. Perez's CIF list.
2. No controlled medications are listed.
3. The medication list is never placed behind a sign-up, intake or payment step.

AC-EPIC-WEB-US-006.4 — Start Visit
1. Selecting Start visit opens the eligibility check for that condition (EPIC-ELIG-US-001).

AC-EPIC-WEB-US-006.5 — Content Source
1. Condition page content comes from the admin condition catalogue.
2. Clinical content matches the CIF.

### Patient Portal R17 EPIC-WEB-US-012 (acceptanceCriteria)

**Before:**

AC-EPIC-WEB-US-012.1 — Category Page
1. Opening a category shows its name, its sub-categories and the conditions in each sub-category.
2. Skin, Hair & Nails shows a two-level sub-group structure.
3. Selecting a condition opens its condition page.

AC-EPIC-WEB-US-012.2 — Configured Categories
1. Category and sub-category names are shown exactly as configured in the admin catalogue; categories are not merged for visual tidiness.
2. A change to categories or sub-categories in the admin catalogue appears on the website without a code release.
3. [Needs Clarification — final sub-category list per category and whether a category index page exists]

**After:**

AC-EPIC-WEB-US-012.1 — Category Page
1. Opening a category shows its name, its sub-categories and the conditions in each sub-category.
2. Skin, Hair & Nails shows a two-level sub-group structure.
3. Selecting a condition opens its condition page.

AC-EPIC-WEB-US-012.2 — Configured Categories
1. Category and sub-category names are shown exactly as configured in the admin catalogue.
2. Categories are not merged to make the page look tidier.
3. A change to categories or sub-categories in the admin catalogue appears on the website without a code release.
4. [Needs Clarification — final sub-category list per category and whether a category index page exists]

### Patient Portal R18 EPIC-WEB-US-013 (acceptanceCriteria)

**Before:**

AC-EPIC-WEB-US-013.1 — Refill Section
1. The bridge refill section is reachable from Get Treatment Now and lists Hypertension, Hyperlipidemia and Hypothyroidism.
2. Selecting a refill condition opens its refill page.

AC-EPIC-WEB-US-013.2 — Bridge Rules Shown
1. The section states that a refill is a time-limited bridge prescription for an existing diagnosis from another licensed physician and is not a transfer of care.
2. Before the questionnaire starts, the visitor sees the exclusions: Clonidine is not available because of rebound-hypertension risk; PCSK9 inhibitors are not offered (injection, usually needs prior authorization, best managed by a specialist).
3. [Needs Clarification — refill price ($49.99 vs $39.99), section name (A27) and the bridge supply length (Refill CIF offers 30, 60 or 90 days)]

**After:**

AC-EPIC-WEB-US-013.1 — Refill Section
1. The bridge refill section can be reached from Get Treatment Now.
2. The section lists Hypertension, Hyperlipidemia and Hypothyroidism.
3. Selecting a refill condition opens its refill page.

AC-EPIC-WEB-US-013.2 — Bridge Rules Shown
1. The section states that a refill is a time-limited bridge prescription for an existing diagnosis from another licensed physician.
2. The section states that a refill is not a transfer of care.
3. Before the questionnaire starts, the visitor sees that Clonidine is not available because of rebound-hypertension risk.
4. Before the questionnaire starts, the visitor sees that PCSK9 inhibitors are not offered (injection, usually needs prior authorization, best managed by a specialist).
5. [Needs Clarification — refill price ($49.99 vs $39.99), section name (A27) and the bridge supply length (Refill CIF offers 30, 60 or 90 days)]

### Patient Portal R19 EPIC-ELIG-US-006 (userStory)

**Before:**

As an eligible Visitor, I should be able to see what happens next, with my review ETA and payment note, so that I know to activate my account and finish my assessment.

**After:**

As an eligible Visitor, I should be able to see what happens next, my review ETA and a payment note, so that I know to activate my account and finish my assessment.

### Patient Portal R19 EPIC-ELIG-US-006 (acceptanceCriteria)

**Before:**

AC-EPIC-ELIG-US-006.1 — Eligible Confirmation
1. When the visitor passes every eligibility check, a screen confirms they are eligible for online care.

AC-EPIC-ELIG-US-006.2 — What Happens Next
1. The screen tells the visitor to check their email for the portal sign-in link and activation code.
2. The screen shows the next steps: sign in to the portal with the activation code and set a password, finish the assessment, then the physician reviews it.

AC-EPIC-ELIG-US-006.3 — Review Time
1. The screen shows the expected physician review time.
2. When the visit is started outside review hours, the visitor is warned that it is outside review hours and told the review time.
3. [Needs Clarification — exact review-time wording and the review hours]

AC-EPIC-ELIG-US-006.4 — Payment Note
1. The screen states that nothing is charged now and the visit fee is charged only if the physician approves.
2. [Needs Clarification — where the card is captured (MOM 2026-11-02 O3) and whether the fee shown changes by visit type]

**After:**

AC-EPIC-ELIG-US-006.1 — Eligible Confirmation
1. When the visitor passes every eligibility check, a screen confirms they are eligible for online care.

AC-EPIC-ELIG-US-006.2 — What Happens Next
1. The screen tells the visitor to check their email for the portal sign-in link and activation code.
2. The screen shows the next steps: sign in to the portal with the activation code, set a password, finish the assessment, and then the physician reviews it.

AC-EPIC-ELIG-US-006.3 — Review Time
1. The screen shows the expected physician review time.
2. When the visit is started outside review hours, the visitor sees a warning that it is outside review hours.
3. The warning tells the visitor the review time.
4. [Needs Clarification — exact review-time wording and the review hours]

AC-EPIC-ELIG-US-006.4 — Payment Note
1. The screen states that nothing is charged now.
2. The screen states that the visit fee is charged only if the physician approves.
3. [Needs Clarification — where the card is captured (MOM 2026-11-02 O3) and whether the fee shown changes by visit type]

### Patient Portal R21 EPIC-AUTH-US-005 (acceptanceCriteria)

**Before:**

AC-EPIC-AUTH-US-005.1 — Sign in with email and password
1. The sign-in page shows Email, Password and a Forgot password link (see EPIC-AUTH-US-006).
2. An activated patient who enters a correct email and password is taken to the page they requested, or to portal home.
3. A wrong email or password shows "Email or password is incorrect." and does not reveal which field was wrong.
4. A patient who has not activated the account sees "Activate your account using the code we emailed you." (see EPIC-WEB-US-004).
5. [Needs Clarification — the message texts "Email or password is incorrect." and "Activate your account using the code we emailed you." come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-005.2 — Failed attempts and lockout
1. After 5 failed attempts the account is locked for 15 minutes with "Too many attempts. Try again in 15 minutes or reset your password."
2. During the lockout, sign-in with the correct password is refused.
3. [Needs Clarification — the 5-attempt / 15-minute lockout comes only from Thinkitive's SRS; confirm with Dr. Perez.]

AC-EPIC-AUTH-US-005.3 — Two-factor authentication
1. Two-factor authentication is mandatory for every patient; there is no setting to turn it off.
2. Sign-in is not completed until the correct two-factor code is entered.
3. [Needs Clarification — the two-factor method (SMS, email or app) and whether it is set up at account activation (MOM 10-29 O5, A22).]

AC-EPIC-AUTH-US-005.4 — Sign out
1. Log out is available from the portal account menu.
2. Signing out ends the session; pressing Back or opening a portal URL afterwards shows the sign-in page, not portal data.
3. Automatic sign-out after inactivity is covered by EPIC-AUTH-US-010.

**After:**

AC-EPIC-AUTH-US-005.1 — Sign in with email and password
1. The sign-in page shows Email, Password and a Forgot password link (see EPIC-AUTH-US-006).
2. An activated patient who enters a correct email and password is taken to the page they requested, or to portal home.
3. A wrong email or password shows "Email or password is incorrect."
4. The message does not say which field was wrong.
5. A patient who has not activated the account sees "Activate your account using the code we emailed you." (see EPIC-WEB-US-004).
6. [Needs Clarification — the message texts "Email or password is incorrect." and "Activate your account using the code we emailed you." come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-005.2 — Failed attempts and lockout
1. After 5 failed attempts, the account is locked for 15 minutes.
2. The lockout shows "Too many attempts. Try again in 15 minutes or reset your password."
3. During the lockout, sign-in with the correct password is refused.
4. [Needs Clarification — the 5-attempt / 15-minute lockout comes only from Thinkitive's SRS; confirm with Dr. Perez.]

AC-EPIC-AUTH-US-005.3 — Two-factor authentication
1. Two-factor authentication is mandatory for every patient.
2. There is no setting to turn two-factor authentication off.
3. Sign-in is not completed until the correct two-factor code is entered.
4. [Needs Clarification — the two-factor method (SMS, email or app) and whether it is set up at account activation (MOM 10-29 O5, A22).]

AC-EPIC-AUTH-US-005.4 — Sign out
1. Log out is available from the portal account menu.
2. Signing out ends the session.
3. After sign-out, pressing Back or opening a portal URL shows the sign-in page, not portal data.
4. Automatic sign-out after inactivity is covered by EPIC-AUTH-US-010.

### Patient Portal R22 EPIC-AUTH-US-006 (acceptanceCriteria)

**Before:**

AC-EPIC-AUTH-US-006.1 — Request a reset link
1. Forgot password on the sign-in page asks for the patient's email address.
2. After submit, the same confirmation message shows whether or not an account exists for that email.
3. A reset link is emailed only when an account exists for that email.
4. [Needs Clarification — exact confirmation message text; no source gives it.]

AC-EPIC-AUTH-US-006.2 — Set a new password from the link
1. The link opens a set-new-password screen with new and confirm password fields.
2. The new password must meet the same rules as EPIC-WEB-US-004 ("Your password must have at least 8 characters, including a capital letter, a number and a symbol."); a mismatch shows "Passwords don't match."
3. After a successful reset the patient can sign in with the new password and the old password no longer works.
4. [Needs Clarification — the password rule and "Passwords don't match." come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-006.3 — Link expiry and single use
1. The reset link is valid for 60 minutes.
2. An expired link shows "This link has expired. Request a new one."
3. A link that has already been used cannot be used again.
4. [Needs Clarification — the 60-minute link validity and the expired-link message come from the Thinkitive SRS only; confirm with Dr. Perez]

**After:**

AC-EPIC-AUTH-US-006.1 — Request a reset link
1. Selecting Forgot password on the sign-in page asks for the patient's email address.
2. After submit, the same confirmation message shows whether or not an account exists for that email.
3. A reset link is emailed only when an account exists for that email.
4. [Needs Clarification — exact confirmation message text; no source gives it.]

AC-EPIC-AUTH-US-006.2 — Set a new password from the link
1. The link opens a set-new-password screen with new and confirm password fields.
2. The new password must meet the same rules as EPIC-WEB-US-004 ("Your password must have at least 8 characters, including a capital letter, a number and a symbol.").
3. A mismatch shows "Passwords don't match."
4. After a successful reset, the patient can sign in with the new password.
5. After a successful reset, the old password no longer works.
6. [Needs Clarification — the password rule and "Passwords don't match." come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-006.3 — Link expiry and single use
1. The reset link is valid for 60 minutes.
2. An expired link shows "This link has expired. Request a new one."
3. A link that has already been used cannot be used again.
4. [Needs Clarification — the 60-minute link validity and the expired-link message come from the Thinkitive SRS only; confirm with Dr. Perez]

### Patient Portal R23 EPIC-AUTH-US-007 (userStory)

**Before:**

As a Patient, I should be able to update my address, mobile and email, and change my legal name or date of birth with ID re-verification, so that my records stay current.

**After:**

As a Patient, I should be able to update my address, mobile and email, and change my legal name or date of birth with ID re-verification, so that my records stay up to date.

### Patient Portal R23 EPIC-AUTH-US-007 (acceptanceCriteria)

**Before:**

AC-EPIC-AUTH-US-007.1 — View and edit personal information
1. Account > Profile shows Legal name, Date of birth, Sex assigned at birth, Home address, Mobile phone and Email address.
2. The patient can edit home address and mobile phone and save them; field rules match account creation (ZIP 5 digits; invalid address shows "Enter a valid US address.").
3. [Needs Clarification — whether sex assigned at birth can be edited by the patient; no source covers it.]
4. [Needs Clarification — whether saved changes apply only to the next visit or also to an open visit (design copy says "Changes apply to your next visit.").]
5. [Needs Clarification — the 5-digit ZIP rule and "Enter a valid US address." come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-007.2 — Change email
1. A new email address is saved only after the patient enters a code sent to it.
2. A new email that already belongs to another account is refused with "An account with this email already exists. Sign in instead."
3. After the change, sign-in uses the new email.
4. [Needs Clarification — the duplicate-email message come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-007.3 — Change legal name or date of birth
1. Changing legal name or date of birth marks the patient's ID for re-verification.
2. On the next visit the patient is asked for ID and selfie again (see EPIC-IDV-US-001), and the Physician cannot approve until the ID is verified.
3. [Needs Clarification — what happens when the new date of birth gives an age under 18, and whether a DOB change must also update the eligibility result stored from the website (MOM 11-02 O4).]

AC-EPIC-AUTH-US-007.4 — Audit
1. Every profile change is recorded in the audit trail with the old value, new value, user and time.

**After:**

AC-EPIC-AUTH-US-007.1 — View and edit personal information
1. Account > Profile shows Legal name, Date of birth, Sex assigned at birth, Home address, Mobile phone and Email address.
2. The patient can edit and save home address and mobile phone.
3. Field rules match account creation: ZIP is 5 digits, and an invalid address shows "Enter a valid US address."
4. [Needs Clarification — whether sex assigned at birth can be edited by the patient; no source covers it.]
5. [Needs Clarification — whether saved changes apply only to the next visit or also to an open visit (design copy says "Changes apply to your next visit.").]
6. [Needs Clarification — the 5-digit ZIP rule and "Enter a valid US address." come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-007.2 — Change email
1. A new email address is saved only after the patient enters a code sent to it.
2. A new email that already belongs to another account is refused with "An account with this email already exists. Sign in instead."
3. After the change, sign-in uses the new email.
4. [Needs Clarification — the duplicate-email message comes from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-007.3 — Change legal name or date of birth
1. Changing legal name or date of birth marks the patient's ID for re-verification.
2. On the next visit, the patient is asked for ID and selfie again (see EPIC-IDV-US-001).
3. The Physician cannot approve until the ID is verified.
4. [Needs Clarification — what happens when the new date of birth gives an age under 18, and whether a DOB change must also update the eligibility result stored from the website (MOM 11-02 O4).]

AC-EPIC-AUTH-US-007.4 — Audit
1. Every profile change is recorded in the audit trail with the old value, new value, user and time.

### Patient Portal R24 EPIC-AUTH-US-010 (acceptanceCriteria)

**Before:**

AC-EPIC-AUTH-US-010.1 — Idle timeout
1. A patient session with no activity for 2 hours ends automatically.
2. After the timeout, any portal action or page refresh shows the sign-in page and no portal data.
3. After signing in again, the patient returns to the page they were on (see EPIC-AUTH-US-005).

AC-EPIC-AUTH-US-010.2 — Unsaved visit progress
1. [Needs Clarification — whether a warning is shown before the timeout and whether the patient can extend the session; no source covers it.]
2. [Needs Clarification — whether answers entered in an unfinished visit are kept when the session times out (see EPIC-PORTAL-US-013).]

**After:**

AC-EPIC-AUTH-US-010.1 — Idle timeout
1. A patient session ends automatically after 2 hours with no activity.
2. After the timeout, any portal action or page refresh shows the sign-in page and no portal data.
3. After signing in again, the patient returns to the page they were on (see EPIC-AUTH-US-005).

AC-EPIC-AUTH-US-010.2 — Unsaved visit progress
1. [Needs Clarification — whether a warning is shown before the timeout and whether the patient can extend the session; no source covers it.]
2. [Needs Clarification — whether answers entered in an unfinished visit are kept when the session times out (see EPIC-PORTAL-US-013).]

### Patient Portal R25 EPIC-AUTH-US-014 (acceptanceCriteria)

**Before:**

AC-EPIC-AUTH-US-014.1 — Change password from Sign-in & security
1. Account > Sign-in & security offers a Change password action.
2. The new password must meet the rules in EPIC-WEB-US-004; a mismatch between new and confirm password shows "Passwords don't match."
3. After a successful change the patient can sign in only with the new password.
4. [Needs Clarification — whether the current password (or a 2FA code) must be entered before the change, and whether other signed-in sessions are ended.]
5. [Needs Clarification — "Passwords don't match." come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-014.2 — Forgotten current password
1. A patient who does not know the current password uses Forgot password (EPIC-AUTH-US-006).

**After:**

AC-EPIC-AUTH-US-014.1 — Change password from Sign-in & security
1. Account > Sign-in & security offers a Change password action.
2. The new password must meet the rules in EPIC-WEB-US-004.
3. A mismatch between new and confirm password shows "Passwords don't match."
4. After a successful change, the patient can sign in only with the new password.
5. [Needs Clarification — whether the current password (or a 2FA code) must be entered before the change, and whether other signed-in sessions are ended.]
6. [Needs Clarification — "Passwords don't match." comes from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-014.2 — Forgotten current password
1. A patient who does not know the current password uses Forgot password (EPIC-AUTH-US-006).

### Patient Portal R26 EPIC-WEB-US-004 (acceptanceCriteria)

**Before:**

AC-EPIC-WEB-US-004.1 — Activation email
1. After the account is created (EPIC-AUTH-US-015), the patient receives an email with a portal sign-in link and a 6-digit activation code.
2. The eligible screen tells the patient to check their email (see EPIC-ELIG-US-006).

AC-EPIC-WEB-US-004.2 — Verify the code
1. The code screen reads "Enter the 6-digit code we sent to your email" with Verify code and Resend code (see EPIC-AUTH-US-016).
2. A correct, unexpired code opens the password step.
3. A wrong code shows "That code isn't right. Check your email and try again."
4. After 5 wrong attempts the code is locked for 15 minutes.
5. [Needs Clarification — the 6-digit code, the wrong-code message and the 5-attempt / 15-minute lock come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-WEB-US-004.3 — Set password
1. The password screen has New password and Confirm password with show/hide and "Set password & continue".
2. A password must have at least 8 characters, a capital letter, a number and a symbol; otherwise "Your password must have at least 8 characters, including a capital letter, a number and a symbol." shows.
3. Mismatched entries show "Passwords don't match."
4. [Needs Clarification — the password rules and lockout come only from Thinkitive's SRS; confirm with Dr. Perez. Also confirm whether 2FA set-up happens at activation (MOM 10-29 O5, A22).]

AC-EPIC-WEB-US-004.4 — Straight to the questionnaire
1. After the password is set, the account status becomes Active and the patient is signed in.
2. The questionnaire for the condition chosen on the website opens in the portal without the patient selecting it again.

**After:**

AC-EPIC-WEB-US-004.1 — Activation email
1. After the account is created (EPIC-AUTH-US-015), the patient receives an email with a portal sign-in link and a 6-digit activation code.
2. The eligible screen tells the patient to check their email (see EPIC-ELIG-US-006).

AC-EPIC-WEB-US-004.2 — Verify the code
1. The code screen reads "Enter the 6-digit code we sent to your email".
2. The code screen shows Verify code and Resend code (see EPIC-AUTH-US-016).
3. A correct, unexpired code opens the password step.
4. A wrong code shows "That code isn't right. Check your email and try again."
5. After 5 wrong attempts, the code is locked for 15 minutes.
6. [Needs Clarification — the 6-digit code, the wrong-code message and the 5-attempt / 15-minute lock come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-WEB-US-004.3 — Set password
1. The password screen has New password and Confirm password with show/hide.
2. The password screen has a "Set password & continue" action.
3. A password must have at least 8 characters, a capital letter, a number and a symbol.
4. A password that breaks these rules shows "Your password must have at least 8 characters, including a capital letter, a number and a symbol."
5. Mismatched entries show "Passwords don't match."
6. [Needs Clarification — the password rules and lockout come only from Thinkitive's SRS; confirm with Dr. Perez. Also confirm whether 2FA set-up happens at activation (MOM 10-29 O5, A22).]

AC-EPIC-WEB-US-004.4 — Straight to the questionnaire
1. After the password is set, the account status becomes Active.
2. After the password is set, the patient is signed in.
3. The questionnaire for the condition chosen on the website opens in the portal without the patient selecting it again.

### Patient Portal R27 EPIC-AUTH-US-015 (acceptanceCriteria)

**Before:**

AC-EPIC-AUTH-US-015.1 — Account only after all hard stops pass
1. The account is created only after the visitor passes every website hard stop (state, date of birth, sex where applicable — see EPIC-ELIG-US-001 / EPIC-ELIG-US-002).
2. A visitor who hits a hard stop has no account, no visit record and receives no email.
3. Portal access starts when the account is created.

AC-EPIC-AUTH-US-015.2 — Account details
1. Legal first name, legal last name, email and mobile entered at the eligibility check are carried over, not asked again.
2. The date of birth entered at the eligibility check is stored on the patient record and is not asked again.
3. An email that already has an account is refused with "An account with this email already exists. Sign in instead."
4. [Needs Clarification — the story and SRS take the home address at account creation; the 2026-10-29 call decided the home address is not asked before portal access and is collected before payment, after the visit is verified (EPIC-FUL-US-008). Which applies?]
5. [Needs Clarification — the duplicate-email message come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-015.3 — Records created
1. On submit, a patient record and a user account with status Pending activation are created.
2. A visit in Draft status is created and linked to the patient and the chosen condition, with the current state stored on the visit.
3. The activation email is sent (see EPIC-WEB-US-004).

**After:**

AC-EPIC-AUTH-US-015.1 — Account only after all hard stops pass
1. The account is created only after the visitor passes every website hard stop (state, date of birth, sex where applicable — see EPIC-ELIG-US-001 / EPIC-ELIG-US-002).
2. A visitor who hits a hard stop has no account and no visit record.
3. A visitor who hits a hard stop receives no email.
4. Portal access starts when the account is created.

AC-EPIC-AUTH-US-015.2 — Account details
1. Legal first name, legal last name, email and mobile entered at the eligibility check are carried over and not asked again.
2. The date of birth entered at the eligibility check is stored on the patient record.
3. The date of birth is not asked again.
4. An email that already has an account is refused with "An account with this email already exists. Sign in instead."
5. [Needs Clarification — the story and SRS take the home address at account creation; the 2026-10-29 call decided the home address is not asked before portal access and is collected before payment, after the visit is verified (EPIC-FUL-US-008). Which applies?]
6. [Needs Clarification — the duplicate-email message comes from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-015.3 — Records created
1. On submit, a patient record is created.
2. On submit, a user account with status Pending activation is created.
3. A visit in Draft status is created and linked to the patient and the chosen condition.
4. The current state is stored on the visit.
5. The activation email is sent (see EPIC-WEB-US-004).

### Patient Portal R28 EPIC-AUTH-US-016 (acceptanceCriteria)

**Before:**

AC-EPIC-AUTH-US-016.1 — Resend code
1. The code screen shows Resend code, enabled 30 seconds after the last code was sent.
2. Resend code sends a new activation email with a new 6-digit code.
3. [Needs Clarification — whether a resent code makes the earlier code invalid, and whether there is a limit on resends.]
4. [Needs Clarification — the 30-second resend delay (also open as DQ-44) come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-016.2 — Expired code
1. An activation code expires 24 hours after it is sent.
2. Entering an expired code shows "This code has expired. Request a new one." and offers Resend code.
3. [Needs Clarification — the 24-hour code expiry and its message come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-016.3 — Patient who left the flow
1. [Needs Clarification — how a patient who closed the page or lost the email reaches the code screen again (e.g. from Sign in by entering the email), and how a patient who typed a wrong email corrects it.]
2. [Needs Clarification — whether Staff can also resend the activation (Provider Portal EPIC-USR-US-004) and whether that sends the same email.]

**After:**

AC-EPIC-AUTH-US-016.1 — Resend code
1. The code screen shows Resend code.
2. Resend code is enabled 30 seconds after the last code was sent.
3. Resend code sends a new activation email with a new 6-digit code.
4. [Needs Clarification — whether a resent code makes the earlier code invalid, and whether there is a limit on resends.]
5. [Needs Clarification — the 30-second resend delay (also open as DQ-44) comes from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-016.2 — Expired code
1. An activation code expires 24 hours after it is sent.
2. Entering an expired code shows "This code has expired. Request a new one."
3. The expired-code message offers Resend code.
4. [Needs Clarification — the 24-hour code expiry and its message come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-AUTH-US-016.3 — Patient who left the flow
1. [Needs Clarification — how a patient who closed the page or lost the email reaches the code screen again (e.g. from Sign in by entering the email), and how a patient who typed a wrong email corrects it.]
2. [Needs Clarification — whether Staff can also resend the activation (Provider Portal EPIC-USR-US-004) and whether that sends the same email.]

### Patient Portal R30 EPIC-IDV-US-001 (userStory)

**Before:**

As a Patient, I should be able to upload or photograph the front and back of my government ID and a selfie on my first visit, kept for pharmacy verification, so that the Physician can verify who I am before prescribing.

**After:**

As a Patient, I should be able to upload or take a photo of the front and back of my government ID and a selfie on my first visit, so that the Physician can verify who I am before prescribing. The ID is kept for pharmacy verification.

### Patient Portal R30 EPIC-IDV-US-001 (acceptanceCriteria)

**Before:**

AC-EPIC-IDV-US-001.1 — When the ID step appears
1. The ID step opens only after the questionnaire passes screening; a patient referred at submit is never asked for ID or a selfie.
2. On a first visit, ID and selfie are both mandatory; the patient cannot continue to pharmacy without both.
3. [Needs Clarification — whether a standalone work or school note visit asks for ID and selfie: the 2026-10-29 call says identity/age verification is still required; the client work-note HTML has no ID upload.]
4. [Needs Clarification — Dr. Perez is still researching the verification method and may change ID + selfie (A32).]

AC-EPIC-IDV-US-001.2 — Capture ID front, ID back and selfie
1. The step shows "Federal telemedicine law requires identity verification before a prescription can be issued."
2. The patient can take a photo with the device camera or upload a file for ID front, ID back and selfie, each with instructions, and can retake or delete each one.
3. A missing item blocks Continue with "Upload the front and back of your ID and a selfie."
4. [Needs Clarification — the 2026-10-29 call describes ID front and selfie only; the story, SRS and design add ID back. Confirm ID back is required.]
5. [Needs Clarification — accepted file types and size (SRS: JPG, PNG, HEIC, max 10 MB; client prototypes: JPG, PNG, PDF, max 10 MB) and accepted ID types (SRS: driver's licence, passport, state ID; design: "Other reliable forms of ID are accepted").]
6. [Needs Clarification — the "Federal telemedicine law requires identity verification…" text is unverified (prototype digest L409) and needs compliance review; the upload instruction wording comes from the design/SRS]

AC-EPIC-IDV-US-001.3 — Physician verification
1. Uploaded ID and selfie appear on the Physician's case with status Pending.
2. The Physician cannot approve the visit or issue a prescription until the identity is marked Verified.
3. If the Physician marks it Doesn't match, the patient is asked for new photos.

AC-EPIC-IDV-US-001.4 — ID kept on file and reused
1. The verified ID stays on the patient record for pharmacy verification and cannot be deleted by the patient.
2. On later visits the ID step is skipped while a verified ID is on file and within the re-verification period.
3. [Needs Clarification — re-verification period: EMR Dev Spec says after 2 years; SRS assumes 12 months (Open Issue 22).]

**After:**

AC-EPIC-IDV-US-001.1 — When the ID step appears
1. The ID step opens only after the questionnaire passes screening.
2. A patient referred at submit is never asked for ID or a selfie.
3. On a first visit, ID and selfie are both mandatory.
4. The patient cannot continue to pharmacy without both.
5. [Needs Clarification — whether a standalone work or school note visit asks for ID and selfie: the 2026-10-29 call says identity/age verification is still required; the client work-note HTML has no ID upload.]
6. [Needs Clarification — Dr. Perez is still researching the verification method and may change ID + selfie (A32).]

AC-EPIC-IDV-US-001.2 — Capture ID front, ID back and selfie
1. The step shows "Federal telemedicine law requires identity verification before a prescription can be issued."
2. For each of ID front, ID back and selfie, the patient can take a photo with the device camera or upload a file.
3. Each of the three items shows instructions.
4. The patient can retake or delete each item.
5. A missing item blocks Continue with "Upload the front and back of your ID and a selfie."
6. [Needs Clarification — the 2026-10-29 call describes ID front and selfie only; the story, SRS and design add ID back. Confirm ID back is required.]
7. [Needs Clarification — accepted file types and size (SRS: JPG, PNG, HEIC, max 10 MB; client prototypes: JPG, PNG, PDF, max 10 MB) and accepted ID types (SRS: driver's licence, passport, state ID; design: "Other reliable forms of ID are accepted").]
8. [Needs Clarification — the "Federal telemedicine law requires identity verification…" text is unverified (prototype digest L409) and needs compliance review; the upload instruction wording comes from the design/SRS]

AC-EPIC-IDV-US-001.3 — Physician verification
1. Uploaded ID and selfie appear on the Physician's case with status Pending.
2. The Physician cannot approve the visit or issue a prescription until the identity is marked Verified.
3. If the Physician marks it Doesn't match, the patient is asked for new photos.

AC-EPIC-IDV-US-001.4 — ID kept on file and reused
1. The verified ID stays on the patient record for pharmacy verification.
2. The patient cannot delete the verified ID.
3. On later visits, the ID step is skipped while a verified ID is on file and within the re-verification period.
4. [Needs Clarification — re-verification period: EMR Dev Spec says after 2 years; SRS assumes 12 months (Open Issue 22).]

### Patient Portal R32 EPIC-FUL-US-001 (userStory)

**Before:**

As a Patient, I should be able to see a list and map of pharmacies near my current location, or my home address when location is not available, and search by name, ZIP or another address, so that I can use the pharmacy I want.

**After:**

As a Patient, I should be able to see a list and map of pharmacies near me, and search by name, ZIP or another address, so that I can use the pharmacy I want. "Near me" means my current location, or my home address when my location is not available.

### Patient Portal R32 EPIC-FUL-US-001 (acceptanceCriteria)

**Before:**

AC-EPIC-FUL-US-001.1 — Nearby pharmacies by current location
1. The pharmacy step lists pharmacies registered with ScriptSure near the patient's current device location, shown as a list and on a map.
2. Results are not filtered to partner pharmacies; there are no partner pharmacies.
3. Each result shows name, address and distance.
4. [Needs Clarification — exact search radius ("within like… 5 10 mile radius" on 11-02) and the result sort order.]

AC-EPIC-FUL-US-001.2 — Location not available
1. If geolocation is denied or unavailable, the list uses the patient's home address.
2. [Needs Clarification — the home address is collected before payment (EPIC-FUL-US-008); if that screen comes after the pharmacy step, a first-visit patient who denies location has no home address yet. Confirm the screen order and the fallback.]

AC-EPIC-FUL-US-001.3 — Search another area
1. The patient can search by pharmacy name, ZIP code or a different address, and the list and map refresh for that search.
2. A search with no results shows "No pharmacies found. Try another ZIP code."
3. [Needs Clarification — "No pharmacies found. Try another ZIP code." come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-FUL-US-001.4 — Select one pharmacy
1. Continue is blocked until a pharmacy is chosen, with "Choose a pharmacy for your prescription."
2. Exactly one pharmacy is saved per visit, and it appears on the Physician's case and on the prescription.
3. Mail-order pharmacies are covered by EPIC-FUL-US-009; saving as preferred by EPIC-FUL-US-003.
4. [Needs Clarification — whether the Physician is flagged when the pharmacy is in a different state from the patient's current state (SRS), and whether a pharmacy in a state the physician cannot prescribe into is blocked.]
5. [Needs Clarification — "Choose a pharmacy for your prescription." come from the Thinkitive SRS only; confirm with Dr. Perez]

**After:**

AC-EPIC-FUL-US-001.1 — Nearby pharmacies by current location
1. The pharmacy step lists pharmacies registered with ScriptSure near the patient's current device location.
2. The pharmacies are shown as a list and on a map.
3. Results are not filtered to partner pharmacies; there are no partner pharmacies.
4. Each result shows name, address and distance.
5. [Needs Clarification — exact search radius ("within like… 5 10 mile radius" on 11-02) and the result sort order.]

AC-EPIC-FUL-US-001.2 — Location not available
1. If geolocation is denied or unavailable, the list uses the patient's home address.
2. [Needs Clarification — the home address is collected before payment (EPIC-FUL-US-008); if that screen comes after the pharmacy step, a first-visit patient who denies location has no home address yet. Confirm the screen order and the fallback.]

AC-EPIC-FUL-US-001.3 — Search another area
1. The patient can search by pharmacy name, ZIP code or a different address.
2. The list and map refresh for that search.
3. A search with no results shows "No pharmacies found. Try another ZIP code."
4. [Needs Clarification — "No pharmacies found. Try another ZIP code." comes from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-FUL-US-001.4 — Select one pharmacy
1. Continue is blocked until a pharmacy is chosen, with "Choose a pharmacy for your prescription."
2. Exactly one pharmacy is saved per visit.
3. The saved pharmacy appears on the Physician's case and on the prescription.
4. Mail-order pharmacies are covered by EPIC-FUL-US-009.
5. Saving as preferred is covered by EPIC-FUL-US-003.
6. [Needs Clarification — whether the Physician is flagged when the pharmacy is in a different state from the patient's current state (SRS), and whether a pharmacy in a state the physician cannot prescribe into is blocked.]
7. [Needs Clarification — "Choose a pharmacy for your prescription." comes from the Thinkitive SRS only; confirm with Dr. Perez]

### Patient Portal R34 EPIC-FUL-US-003 (userStory)

**Before:**

As a Patient, I should be able to save a preferred pharmacy for future visits, so that I do not choose it again each time.

**After:**

As a Patient, I should be able to save a preferred pharmacy for future visits, so that I do not have to choose it again each time.

### Patient Portal R34 EPIC-FUL-US-003 (acceptanceCriteria)

**Before:**

AC-EPIC-FUL-US-003.1 — Save during the visit
1. The pharmacy step offers "Save as my preferred pharmacy".
2. When ticked, the chosen pharmacy is stored on the patient record as the preferred pharmacy.
3. [Needs Clarification — whether the pharmacy is saved as preferred when the option is not ticked (e.g. on a first visit).]

AC-EPIC-FUL-US-003.2 — Reuse on later visits
1. On a later visit the preferred pharmacy is preselected on the pharmacy step and the patient can keep it or choose another (EPIC-FUL-US-001).

AC-EPIC-FUL-US-003.3 — Change preferred pharmacy in Account
1. Account > Pharmacy shows the preferred pharmacy and lets the patient change it.
2. Changing the preferred pharmacy in Account does not change the pharmacy on a visit already submitted (see EPIC-FUL-US-004).

**After:**

AC-EPIC-FUL-US-003.1 — Save during the visit
1. The pharmacy step offers "Save as my preferred pharmacy".
2. When ticked, the chosen pharmacy is stored on the patient record as the preferred pharmacy.
3. [Needs Clarification — whether the pharmacy is saved as preferred when the option is not ticked (e.g. on a first visit).]

AC-EPIC-FUL-US-003.2 — Reuse on later visits
1. On a later visit, the preferred pharmacy is preselected on the pharmacy step.
2. The patient can keep it or choose another (EPIC-FUL-US-001).

AC-EPIC-FUL-US-003.3 — Change preferred pharmacy in Account
1. Account > Pharmacy shows the preferred pharmacy.
2. The patient can change the preferred pharmacy there.
3. Changing the preferred pharmacy in Account does not change the pharmacy on a visit already submitted (see EPIC-FUL-US-004).

### Patient Portal R35 EPIC-FUL-US-004 (acceptanceCriteria)

**Before:**

AC-EPIC-FUL-US-004.1 — Change before the prescription is sent
1. While the visit is waiting and the prescription has not been sent, the open visit offers a pharmacy change.
2. [Needs Clarification — the SRS and design make this a self-service change until approval ("You can change your pharmacy until your physician approves."); the 2026-11-02 decision makes it a patient request in the portal that Dr. Perez honours before she submits the prescription; on 2026-10-29 Erica said patients "would have to send a message". Confirm self-service change vs request.]
3. The new pharmacy replaces the old one on the visit and on the Physician's case, and the change is logged in the visit activity.

AC-EPIC-FUL-US-004.2 — After the prescription is sent
1. Once the prescription has been sent to the pharmacy, the change option is no longer shown.
2. The patient is told to ask the pharmacy to transfer the prescription, and can send a "Change pharmacy" message (no auto-reply; Dr. Perez answers).
3. The patient cannot print or download the prescription to take to another pharmacy.

**After:**

AC-EPIC-FUL-US-004.1 — Change before the prescription is sent
1. While the visit is waiting and the prescription has not been sent, the open visit offers a pharmacy change.
2. [Needs Clarification — the SRS and design make this a self-service change until approval ("You can change your pharmacy until your physician approves."); the 2026-11-02 decision makes it a patient request in the portal that Dr. Perez honours before she submits the prescription; on 2026-10-29 Erica said patients "would have to send a message". Confirm self-service change vs request.]
3. The new pharmacy replaces the old one on the visit and on the Physician's case.
4. The change is logged in the visit activity.

AC-EPIC-FUL-US-004.2 — After the prescription is sent
1. Once the prescription has been sent to the pharmacy, the change option is no longer shown.
2. The patient is told to ask the pharmacy to transfer the prescription.
3. The patient can send a "Change pharmacy" message (no auto-reply; Dr. Perez answers).
4. The patient cannot print or download the prescription to take to another pharmacy.

### Patient Portal R36 EPIC-FUL-US-008 (acceptanceCriteria)

**Before:**

AC-EPIC-FUL-US-008.1 — When the address is asked
1. The home address is not asked on the website or before portal access.
2. A first-visit patient enters the home address after the visit is verified and before the card step (EPIC-PAY-US-005).
3. [Needs Clarification — "after the visit is verified" is not defined (screening pass or ID verification), and the exact screen order is open (MOM 11-02 O3). EPIC-AUTH-US-015 / SRS instead take the address at account creation.]

AC-EPIC-FUL-US-008.2 — Address fields and validation
1. Fields are street, apartment (optional), city, state and ZIP.
2. Street, city and ZIP are required and ZIP must be 5 digits; otherwise "Enter a valid US address." shows.
3. The address is saved on the patient record and shown in Account > Profile (EPIC-AUTH-US-007).
4. [Needs Clarification — the 5-digit ZIP rule and message come from the Thinkitive SRS and design only; confirm with Dr. Perez]

AC-EPIC-FUL-US-008.3 — Address does not decide eligibility
1. The home address is not used for the state hard stop; eligibility uses the state the patient is in now.
2. The home address is used as the pharmacy-search fallback when location is not available (EPIC-FUL-US-001).
3. [Needs Clarification — whether returning patients with an address on file skip this step or confirm it.]

**After:**

AC-EPIC-FUL-US-008.1 — When the address is asked
1. The home address is not asked on the website.
2. The home address is not asked before portal access.
3. A first-visit patient enters the home address after the visit is verified and before the card step (EPIC-PAY-US-005).
4. [Needs Clarification — "after the visit is verified" is not defined (screening pass or ID verification), and the exact screen order is open (MOM 11-02 O3). EPIC-AUTH-US-015 / SRS instead take the address at account creation.]

AC-EPIC-FUL-US-008.2 — Address fields and validation
1. Fields are street, apartment (optional), city, state and ZIP.
2. Street, city and ZIP are required.
3. ZIP must be 5 digits.
4. If a required field is empty or ZIP is not 5 digits, "Enter a valid US address." shows.
5. The address is saved on the patient record.
6. The address is shown in Account > Profile (EPIC-AUTH-US-007).
7. [Needs Clarification — the 5-digit ZIP rule and message come from the Thinkitive SRS and design only; confirm with Dr. Perez]

AC-EPIC-FUL-US-008.3 — Address does not decide eligibility
1. The home address is not used for the state hard stop.
2. Eligibility uses the state the patient is in now.
3. The home address is used as the pharmacy-search fallback when location is not available (EPIC-FUL-US-001).
4. [Needs Clarification — whether returning patients with an address on file skip this step or confirm it.]

### Patient Portal R37 EPIC-FUL-US-009 (acceptanceCriteria)

**Before:**

AC-EPIC-FUL-US-009.1 — Choose mail order
1. The pharmacy step offers "Or use a mail-order pharmacy" with a list of mail-order pharmacies.
2. The mail-order list is shown whatever the patient's location, including when location is denied.
3. Choosing a mail-order pharmacy replaces any nearby pharmacy selection; only one pharmacy is saved per visit.
4. [Needs Clarification — the final mail-order list and its source: the SRS and client prototypes list Express Scripts, Optum Rx, CVS Caremark and Amazon Pharmacy; confirm these are ScriptSure-registered and approved by Dr. Perez.]

AC-EPIC-FUL-US-009.2 — Downstream
1. The chosen mail-order pharmacy appears on the Physician's case and the prescription, and can be saved as preferred (EPIC-FUL-US-003).
2. [Needs Clarification — which address the mail-order pharmacy ships to (home address or another), and whether the patient enters it.]

**After:**

AC-EPIC-FUL-US-009.1 — Choose mail order
1. The pharmacy step offers "Or use a mail-order pharmacy" with a list of mail-order pharmacies.
2. The mail-order list is shown for any patient location, including when location is denied.
3. Choosing a mail-order pharmacy replaces any nearby pharmacy selection.
4. Only one pharmacy is saved per visit.
5. [Needs Clarification — the final mail-order list and its source: the SRS and client prototypes list Express Scripts, Optum Rx, CVS Caremark and Amazon Pharmacy; confirm these are ScriptSure-registered and approved by Dr. Perez.]

AC-EPIC-FUL-US-009.2 — Downstream
1. The chosen mail-order pharmacy appears on the Physician's case and the prescription.
2. The chosen mail-order pharmacy can be saved as preferred (EPIC-FUL-US-003).
3. [Needs Clarification — which address the mail-order pharmacy ships to (home address or another), and whether the patient enters it.]

### Patient Portal R39 EPIC-INTAKE-US-001 (userStory)

**Before:**

As a Patient, I should be able to complete a condition-specific questionnaire that adapts to my answers, choosing answers from options rather than typing, covering my symptoms, how long I have had them and my relevant medical history, so that the Physician gets the information my condition needs.

**After:**

As a Patient, I should be able to complete a condition-specific questionnaire that adapts to my answers, so that the Physician gets the information my condition needs. I choose answers from options instead of typing. The questions cover my symptoms, how long I have had them and my relevant medical history.

### Patient Portal R39 EPIC-INTAKE-US-001 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-001.1 — Questionnaire loads for the selected condition
1. After the website hard stops are passed and the account is activated, the clinical questionnaire for the condition the patient selected opens in the patient portal.
2. The questions, answer options and order match that condition's published CIF (condition intake form); a different condition shows a different questionnaire.
3. Questions that only apply to certain answers (for example the pregnancy question only after "Female" sex at birth) are shown only when that answer is given.
4. [Needs Clarification — the CIF Library is being updated by Dr. Perez (A6, 11-02); which CIF version is loaded at launch, and is the version stored on the visit?]

AC-EPIC-INTAKE-US-001.2 — Answering questions
1. Symptom and history questions are answered by selecting from listed options (single or multiple select as set in the CIF), not by free typing, except where the CIF asks for free text (for example allergies and current medications).
2. The questionnaire has its own progress bar, and the top progress bar and step count change with the selected condition.
3. The patient cannot continue past a required question without answering it.
4. [Needs Clarification — the SRS adds "Question n of N", answers saved on Continue, resume at the last unanswered question and "None of the above" clearing other choices; are these confirmed?]

AC-EPIC-INTAKE-US-001.3 — Flags stay hidden while answering
1. No screen, message or count during the questionnaire tells the patient that an answer is a red or yellow flag; the patient continues to the end of the form (except the emergency screen in EPIC-INTAKE-US-003, if it is kept).
2. Every answer and any flag it raises are stored on the visit for the Physician (red-flag answers highlighted in red, yellow in yellow) — outcome at submit is EPIC-INTAKE-US-013.
3. [Needs Clarification — the CIF Library legend says a Hard Stop answer "must terminate" the questionnaire immediately, but Dr. Perez (08-23, 10-26, Questions Sheet Referral note) moved clinical disqualifiers to a referral at submit and kept only state, age and sex as hard stops; confirm no CIF answer ends the questionnaire mid-form (emergency answers: EPIC-INTAKE-US-003).]

AC-EPIC-INTAKE-US-001.4 — Returning patient
1. A returning patient sees their previously provided allergy and current-medication information to review and update, with the CIF wording "(For returning patients: Please review and update your previously provided … information as needed.)"
2. [Needs Clarification — the shorter follow-up questionnaire for returning acute patients is not yet designed by Dr. Perez (10-26 O6, 11-02 A32); until then, do returning patients answer the full CIF again?]

**After:**

AC-EPIC-INTAKE-US-001.1 — Questionnaire loads for the selected condition
1. After the website hard stops are passed and the account is activated, the clinical questionnaire for the condition the patient selected opens in the patient portal.
2. The questions, answer options and order match that condition's published CIF (condition intake form).
3. A different condition shows a different questionnaire.
4. Questions that apply only to certain answers are shown only when that answer is given (for example, the pregnancy question appears only after "Female" sex at birth).
5. [Needs Clarification — the CIF Library is being updated by Dr. Perez (A6, 11-02); which CIF version is loaded at launch, and is the version stored on the visit?]

AC-EPIC-INTAKE-US-001.2 — Answering questions
1. Symptom and history questions are answered by selecting from listed options, not by free typing.
2. Each question is single select or multiple select, as set in the CIF.
3. Free text is used only where the CIF asks for it (for example allergies and current medications).
4. The questionnaire has its own progress bar.
5. The top progress bar and step count change with the selected condition.
6. The patient cannot continue past a required question without answering it.
7. [Needs Clarification — the SRS adds "Question n of N", answers saved on Continue, resume at the last unanswered question and "None of the above" clearing other choices; are these confirmed?]

AC-EPIC-INTAKE-US-001.3 — Flags stay hidden while answering
1. During the questionnaire, no screen, message or count tells the patient that an answer is a red or yellow flag.
2. The patient continues to the end of the form (except the emergency screen in EPIC-INTAKE-US-003, if it is kept).
3. Every answer and any flag it raises are stored on the visit for the Physician.
4. For the Physician, red-flag answers are highlighted in red and yellow-flag answers in yellow.
5. The outcome at submit is covered by EPIC-INTAKE-US-013.
6. [Needs Clarification — the CIF Library legend says a Hard Stop answer "must terminate" the questionnaire immediately, but Dr. Perez (08-23, 10-26, Questions Sheet Referral note) moved clinical disqualifiers to a referral at submit and kept only state, age and sex as hard stops; confirm no CIF answer ends the questionnaire mid-form (emergency answers: EPIC-INTAKE-US-003).]

AC-EPIC-INTAKE-US-001.4 — Returning patient
1. A returning patient sees their previously provided allergy and current-medication information to review and update.
2. This screen uses the CIF wording "(For returning patients: Please review and update your previously provided … information as needed.)"
3. [Needs Clarification — the shorter follow-up questionnaire for returning acute patients is not yet designed by Dr. Perez (10-26 O6, 11-02 A32); until then, do returning patients answer the full CIF again?]

### Patient Portal R41 EPIC-INTAKE-US-003 (userStory)

**Before:**

As a Patient, I should be able to see an emergency (call 911) screen when an answer indicates I need emergency care, so that I seek urgent help immediately.

**After:**

As a Patient, I should be able to see an emergency (call 911) screen when an answer shows I need emergency care, so that I get urgent help right away.

### Patient Portal R41 EPIC-INTAKE-US-003 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-003.1 — When the emergency screen is shown
1. [Needs Clarification — Dr. Perez (10-26) wants every red-flag answer hidden until submit, and the Questions Sheet puts Emergency-level red flags in the In-Person Care Recommendation at submit ("including calling 911 when appropriate"); the client HTML prototypes, PRD (HTN "911 screen above 180/110") and Refill CIF ("Escalate / 911") show a 911 screen mid-questionnaire. Is a mid-questionnaire 911 screen wanted, and only for which answers? (Discussion Point 4; SRS Open Issue 9). These AC apply only if it is.]
2. The screen is shown only for answers configured as emergency-level; answers at Urgent Care level, yellow flags and other red flags never show it.
3. [Needs Clarification — which answers are emergency-level per condition; the Questions Sheet examples marked "Emergency — call 911" are allergy tongue/throat swelling or difficulty breathing, heartburn chest pressure with sweating, shortness of breath or fainting, and sudden thunderclap headache or new focal neurological deficit; the Refill CIF marks HTN chest pain "Escalate / 911".]

AC-EPIC-INTAKE-US-003.2 — Emergency screen content and action
1. The screen tells the patient to call 911 or go to the nearest emergency room and gives a "Call 911" action that starts a phone call to 911 on a phone.
2. The screen does not offer a way to continue the questionnaire.
3. [Needs Clarification — exact screen wording; the client prototypes use "Please seek emergency care now" / "Call 911 or go to your nearest emergency room immediately." (HTN), but no written client text is approved for all conditions.]
4. [Needs Clarification — applies only if the mid-form emergency screen is kept (Discussion Point 4; see AC-EPIC-INTAKE-US-003.1)]

AC-EPIC-INTAKE-US-003.3 — Visit outcome after an emergency screen
1. The patient is not charged, and no ID, pharmacy or payment step is shown.
2. The answers, the emergency trigger and the disposition are kept on the visit for the Physician and are not shown to the patient.
3. [Needs Clarification — does the visit end at the emergency screen, or does the patient still reach the In-Person Care Recommendation (EPIC-REF-US-003) with the Emergency level?]
4. [Needs Clarification — applies only if the mid-form emergency screen is kept (Discussion Point 4; see AC-EPIC-INTAKE-US-003.1)]

**After:**

AC-EPIC-INTAKE-US-003.1 — When the emergency screen is shown
1. [Needs Clarification — Dr. Perez (10-26) wants every red-flag answer hidden until submit, and the Questions Sheet puts Emergency-level red flags in the In-Person Care Recommendation at submit ("including calling 911 when appropriate"); the client HTML prototypes, PRD (HTN "911 screen above 180/110") and Refill CIF ("Escalate / 911") show a 911 screen mid-questionnaire. Is a mid-questionnaire 911 screen wanted, and only for which answers? (Discussion Point 4; SRS Open Issue 9). These AC apply only if it is.]
2. The screen is shown only for answers configured as emergency-level.
3. Answers at Urgent Care level, yellow flags and other red flags never show the screen.
4. [Needs Clarification — which answers are emergency-level per condition; the Questions Sheet examples marked "Emergency — call 911" are allergy tongue/throat swelling or difficulty breathing, heartburn chest pressure with sweating, shortness of breath or fainting, and sudden thunderclap headache or new focal neurological deficit; the Refill CIF marks HTN chest pain "Escalate / 911".]

AC-EPIC-INTAKE-US-003.2 — Emergency screen content and action
1. The screen tells the patient to call 911 or go to the nearest emergency room.
2. The screen has a "Call 911" action that starts a phone call to 911 on a phone.
3. The screen does not offer a way to continue the questionnaire.
4. [Needs Clarification — exact screen wording; the client prototypes use "Please seek emergency care now" / "Call 911 or go to your nearest emergency room immediately." (HTN), but no written client text is approved for all conditions.]
5. [Needs Clarification — applies only if the mid-form emergency screen is kept (Discussion Point 4; see AC-EPIC-INTAKE-US-003.1)]

AC-EPIC-INTAKE-US-003.3 — Visit outcome after an emergency screen
1. The patient is not charged.
2. No ID, pharmacy or payment step is shown.
3. The answers, the emergency trigger and the disposition are kept on the visit for the Physician.
4. The answers, the emergency trigger and the disposition are not shown to the patient.
5. [Needs Clarification — does the visit end at the emergency screen, or does the patient still reach the In-Person Care Recommendation (EPIC-REF-US-003) with the Emergency level?]
6. [Needs Clarification — applies only if the mid-form emergency screen is kept (Discussion Point 4; see AC-EPIC-INTAKE-US-003.1)]

### Patient Portal R44 EPIC-INTAKE-US-006 (userStory)

**Before:**

As a Patient, I should be able to confirm my diagnosis and pick my current medication, dose and frequency from lists during a bridge refill visit for hypertension, hyperlipidemia or hypothyroidism, state a brand preference where it matters, and be stopped when my medication is not in the list, so that I do not have to type them and only medications Ecura can bridge go forward.

**After:**

As a Patient, I should be able to pick my refill medication from lists during a bridge refill visit, so that I do not have to type it and only medications Ecura can bridge go forward. This applies to hypertension, hyperlipidemia and hypothyroidism. I confirm my diagnosis. I pick my current medication, dose and frequency from lists. I state a brand preference where it matters. If my medication is not in the list, I am stopped.

### Patient Portal R44 EPIC-INTAKE-US-006 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-006.1 — Refill conditions and exclusions shown first
1. The refill visit is offered only for hypertension, hyperlipidemia and hypothyroidism.
2. Before the refill questionnaire starts, the patient sees the medications that are not available: clonidine (rebound-hypertension risk) for hypertension and PCSK9 inhibitors (injection, usually prior authorization, best managed by a specialist) for hyperlipidemia.
3. [Needs Clarification — the SRS also excludes methimazole/PTU for hypothyroidism; no client source states this. Confirm.]

AC-EPIC-INTAKE-US-006.2 — Confirm the existing diagnosis
1. The patient is asked whether the condition has been diagnosed by a licensed physician (for example "Has hypertension been diagnosed by a licensed physician?").
2. [Needs Clarification — what happens on "No": the client prototype hard-stops ("A new hypertension diagnosis requires a physical examination…"), the SRS assumes a silent red flag (Open Issue 8), and Dr. Perez's 10-26 refill rule says refill disqualifiers are red flags with a referral at the end.]

AC-EPIC-INTAKE-US-006.3 — Pick medication, dose and frequency from lists
1. Medication, dose and frequency are chosen from dropdowns; dose options depend on the selected medication.
2. Only medications in the dropdown can be refilled; excluded medications are not selectable.
3. The selection is shown to the Physician with the visit.
4. [Needs Clarification — the Refill CIF asks for the medication name and dose as free text ("Exact name as it appears on your prescription label"); the 10-26 call decided dropdowns per the client HTML. Confirm dropdowns replace the CIF free text.]
5. [Needs Clarification — the client HTN prototype has "Other (not listed)" with a custom dose; is it kept, and if chosen is it a red flag or the C2 "Medication not available for refill" message ("You have not been charged")?]

**After:**

AC-EPIC-INTAKE-US-006.1 — Refill conditions and exclusions shown first
1. The refill visit is offered only for hypertension, hyperlipidemia and hypothyroidism.
2. Before the refill questionnaire starts, the patient sees the medications that are not available.
3. For hypertension, clonidine is not available (rebound-hypertension risk).
4. For hyperlipidemia, PCSK9 inhibitors are not available (injection, usually prior authorization, best managed by a specialist).
5. [Needs Clarification — the SRS also excludes methimazole/PTU for hypothyroidism. No client source states this. Confirm.]

AC-EPIC-INTAKE-US-006.2 — Confirm the existing diagnosis
1. The patient is asked whether a licensed physician has diagnosed the condition (for example "Has hypertension been diagnosed by a licensed physician?").
2. [Needs Clarification — what happens when the patient answers "No"? The client prototype hard-stops ("A new hypertension diagnosis requires a physical examination…"). The SRS assumes a silent red flag (Open Issue 8). Dr. Perez's 10-26 refill rule says refill disqualifiers are red flags with a referral at the end.]

AC-EPIC-INTAKE-US-006.3 — Pick medication, dose and frequency from lists
1. Medication, dose and frequency are chosen from dropdowns.
2. The dose options depend on the selected medication.
3. Only medications in the dropdown can be refilled.
4. Excluded medications cannot be selected.
5. The Physician sees the selection with the visit.
6. [Needs Clarification — the Refill CIF asks for the medication name and dose as free text ("Exact name as it appears on your prescription label"). The 10-26 call decided on dropdowns, as in the client HTML. Confirm dropdowns replace the CIF free text.]
7. [Needs Clarification — the client HTN prototype has "Other (not listed)" with a custom dose. Is it kept? If chosen, is it a red flag or the C2 "Medication not available for refill" message ("You have not been charged")?]

### Patient Portal R45 EPIC-INTAKE-US-007 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-007.1 — Three guided label photos
1. The refill visit shows three photo slots for the prescription bottle label, each with its own label, instructions and example image, following the label design Dr. Perez accepted ("image one").
2. Together the photos must show the patient name, medication, dose, frequency (directions) and last-prescribed date.
3. [Needs Clarification — slot labels; the SRS (citing Dr. Perez's 29 Oct email, not available locally) uses 1 Patient name on label, 2 Dose and directions, 3 Last refill date; are the same labels used for hyperlipidemia and hypothyroidism (SRS Open Issue 7)?]

AC-EPIC-INTAKE-US-007.2 — Capture and upload
1. The patient can take each photo with the phone camera or upload a file, preview it, and retake or delete it.
2. [Needs Clarification — file rules; the PRD says JPEG or PNG up to 10 MB, minimum 1080 px, blur rejection; the SRS says JPG, PNG or HEIC up to 10 MB. Which apply?]

AC-EPIC-INTAKE-US-007.3 — Required to continue
1. The patient cannot continue the refill visit until all three photos are uploaded.
2. The photos are shown to the Physician with the patient's selected medication (EPIC-INTAKE-US-006).
3. [Needs Clarification — the client HTN prototype made the label photo optional ("Uploading a photo is strongly recommended…"); the SRS makes all three required. Confirm required.]

**After:**

AC-EPIC-INTAKE-US-007.1 — Three guided label photos
1. The refill visit shows three photo slots for the prescription bottle label.
2. Each slot has its own label, instructions and example image.
3. The slots follow the label design Dr. Perez accepted ("image one").
4. Together, the photos must show the patient name, medication, dose, frequency (directions) and last-prescribed date.
5. [Needs Clarification — slot labels. The SRS (citing Dr. Perez's 29 Oct email, not available locally) uses: 1 Patient name on label, 2 Dose and directions, 3 Last refill date. Are the same labels used for hyperlipidemia and hypothyroidism (SRS Open Issue 7)?]

AC-EPIC-INTAKE-US-007.2 — Capture and upload
1. The patient can take each photo with the phone camera or upload a file.
2. The patient can preview each photo.
3. The patient can retake or delete each photo.
4. [Needs Clarification — file rules. The PRD says JPEG or PNG up to 10 MB, minimum 1080 px, blur rejection. The SRS says JPG, PNG or HEIC up to 10 MB. Which rules apply?]

AC-EPIC-INTAKE-US-007.3 — Required to continue
1. The patient cannot continue the refill visit until all three photos are uploaded.
2. The Physician sees the photos with the patient's selected medication (EPIC-INTAKE-US-006).
3. [Needs Clarification — the client HTN prototype made the label photo optional ("Uploading a photo is strongly recommended…"). The SRS makes all three required. Confirm required.]

### Patient Portal R46 EPIC-INTAKE-US-008 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-008.1 — Hypertension blood pressure readings
1. A hypertension refill asks for two blood pressure readings (systolic/diastolic), each with the date and time taken, the second taken at least 1 minute after the first.
2. The instructions read "Please take your blood pressure at rest, seated, with your arm at heart level", and mention that many pharmacies have free machines.
3. The patient states where the reading was taken (Home blood pressure monitor, Pharmacy machine, Doctor's office, Other) and, for a home monitor, whether it has been calibrated or checked in the past year.
4. [Needs Clarification — numeric ranges, the "elevated" threshold and the "severely elevated" threshold; Dr. Perez (10-26) gave "very high (e.g., 200/150)" as a red flag with referral at the end; the PRD and client prototype use a 911 screen at 180/110; the SRS adds 150/95 = yellow. See EPIC-INTAKE-US-003.]

AC-EPIC-INTAKE-US-008.2 — Labs per condition
1. Hypertension: date of the most recent basic metabolic panel (BMP) or kidney function test, and whether results were described as normal (Yes — normal / No — abnormal or borderline / I have not had labs done in the past year / I don't know).
2. Hyperlipidemia: date of the most recent lipid panel and whether LDL and total cholesterol were at goal; liver function test and fasting glucose/HbA1c dates where done.
3. Hypothyroidism: date and result (if known) of the most recent TSH, whether it was normal/at goal, Free T4 date if done, and whether the dose changed recently based on labs.
4. Labs not done or not known do not stop the patient; they are shown to the Physician for review.
5. [Needs Clarification — the PRD says lab reports are uploaded by the patient and labs older than 365 days raise a flag; is a lab report upload required, optional or only for HTN BMP (SRS citing 29 Oct email: BMP upload unlocks a 90-day supply)?]

AC-EPIC-INTAKE-US-008.3 — Physician sees lab status
1. The Physician sees the readings and lab answers with the visit, with overdue labs (no lipid panel or TSH in the past 12 months) flagged for review.
2. [Needs Clarification — the Refill CIF allows "one refill cycle" (lipids) or "one final refill cycle" (TSH) when labs are overdue; is that a Physician judgement only, or is the supply limited by the system?]

**After:**

AC-EPIC-INTAKE-US-008.1 — Hypertension blood pressure readings
1. A hypertension refill asks for two blood pressure readings (systolic/diastolic).
2. Each reading has the date and time it was taken.
3. The second reading is taken at least 1 minute after the first.
4. The instructions read "Please take your blood pressure at rest, seated, with your arm at heart level".
5. The instructions also say that many pharmacies have free machines.
6. The patient states where the reading was taken: Home blood pressure monitor, Pharmacy machine, Doctor's office or Other.
7. For a home monitor, the patient states whether it has been calibrated or checked in the past year.
8. [Needs Clarification — numeric ranges, the "elevated" threshold and the "severely elevated" threshold. Dr. Perez (10-26) gave "very high (e.g., 200/150)" as a red flag with referral at the end. The PRD and client prototype use a 911 screen at 180/110. The SRS adds 150/95 = yellow. See EPIC-INTAKE-US-003.]

AC-EPIC-INTAKE-US-008.2 — Labs per condition
1. Hypertension asks for the date of the most recent basic metabolic panel (BMP) or kidney function test.
2. Hypertension asks whether the results were described as normal: Yes — normal / No — abnormal or borderline / I have not had labs done in the past year / I don't know.
3. Hyperlipidemia asks for the date of the most recent lipid panel and whether LDL and total cholesterol were at goal.
4. Hyperlipidemia asks for the liver function test and fasting glucose/HbA1c dates, where done.
5. Hypothyroidism asks for the date and result (if known) of the most recent TSH, and whether it was normal/at goal.
6. Hypothyroidism asks for the Free T4 date, if done, and whether the dose changed recently based on labs.
7. Labs that are not done or not known do not stop the patient.
8. These lab answers are shown to the Physician for review.
9. [Needs Clarification — the PRD says the patient uploads lab reports, and labs older than 365 days raise a flag. Is a lab report upload required, optional, or only for HTN BMP (SRS citing 29 Oct email: BMP upload unlocks a 90-day supply)?]

AC-EPIC-INTAKE-US-008.3 — Physician sees lab status
1. The Physician sees the readings and lab answers with the visit.
2. Overdue labs (no lipid panel or TSH in the past 12 months) are flagged for review.
3. [Needs Clarification — the Refill CIF allows "one refill cycle" (lipids) or "one final refill cycle" (TSH) when labs are overdue. Is that a Physician judgement only, or does the system limit the supply?]

### Patient Portal R47 EPIC-RET-US-001 (userStory)

**Before:**

As a Patient, I should be able to see when I have reached two approved bridge refills for a condition in 12 months and be directed to my own doctor, so that I understand the bridging limit and am not charged.

**After:**

As a Patient, I should be able to see when I have reached two approved bridge refills for a condition in 12 months and be told to see my own doctor, so that I understand the bridging limit and am not charged.

### Patient Portal R47 EPIC-RET-US-001 (acceptanceCriteria)

**Before:**

AC-EPIC-RET-US-001.1 — Limit check before refill questions
1. When a patient starts a bridge refill visit, the number of approved bridge refills for that condition in the last 12 months is checked before any refill question.
2. Under two, the refill questionnaire opens.
3. The limit is counted per condition; refills for a different refill condition do not count.
4. [Needs Clarification — rolling 12 months or calendar year (SRS Open Issue 5); and do only approved refills count (SRS), excluding referred, rejected and expired visits?]

AC-EPIC-RET-US-001.2 — Limit reached
1. At two, the patient sees a limit message instead of the questionnaire, for example "Ecura Health provides a maximum of two refills per condition per 12-month period… After two refills, please see your primary care physician for continued management."
2. The patient is not charged and no ID, pharmacy or payment step is shown.
3. [Needs Clarification — the client prototypes direct HTN to "your primary care physician" and HLD/thyroid to "your prescribing physician (or endocrinologist)"; confirm one message per condition, and whether a visit record is created.]

AC-EPIC-RET-US-001.3 — System limit vs physician decision
1. [Needs Clarification — the New Auto-Response Templates C3 "Refill limit reached" is triggered when the "Physician determines patient has reached the online refill limit" and may include a short bridge supply; is the two-per-12-months limit enforced automatically before the visit, decided by the Physician, or both?]

**After:**

AC-EPIC-RET-US-001.1 — Limit check before refill questions
1. When a patient starts a bridge refill visit, the system counts the approved bridge refills for that condition in the last 12 months.
2. This check runs before any refill question.
3. If the count is under two, the refill questionnaire opens.
4. The limit is counted per condition.
5. Refills for a different refill condition do not count.
6. [Needs Clarification — rolling 12 months or calendar year (SRS Open Issue 5)? Do only approved refills count (SRS), so referred, rejected and expired visits are excluded?]

AC-EPIC-RET-US-001.2 — Limit reached
1. When the count is two, the patient sees a limit message instead of the questionnaire, for example "Ecura Health provides a maximum of two refills per condition per 12-month period… After two refills, please see your primary care physician for continued management."
2. The patient is not charged.
3. No ID, pharmacy or payment step is shown.
4. [Needs Clarification — the client prototypes send HTN patients to "your primary care physician" and HLD/thyroid patients to "your prescribing physician (or endocrinologist)". Confirm one message per condition. Is a visit record created?]

AC-EPIC-RET-US-001.3 — System limit vs physician decision
1. [Needs Clarification — the New Auto-Response Templates C3 "Refill limit reached" is triggered when the "Physician determines patient has reached the online refill limit", and it may include a short bridge supply. Is the two-per-12-months limit enforced automatically before the visit, decided by the Physician, or both?]

### Patient Portal R48 EPIC-RET-US-003 (acceptanceCriteria)

**Before:**

AC-EPIC-RET-US-003.1 — Recurrence threshold per condition
1. A condition can have a recurrence threshold (a set number of visits within a set window); conditions without one are never redirected for recurrence.
2. [Needs Clarification — which conditions have a threshold and what it is; the CIF Library gates almost none (yeast 4+ in 12 months and UTI 3+ in 12 months are "Soft flag" only, no cap), while the client yeast prototype treats 4+ as a red flag (Discussion Point 29).]
3. [Needs Clarification — is the count taken from Ecura's own prior visits (Requirements Summary: "database query on prior visit count") or from the patient's answer to the CIF frequency question?]

AC-EPIC-RET-US-003.2 — Redirect at the limit
1. A patient at the threshold sees an explanation that the recurrence limit for the condition has been reached and a referral to in-person care, not a system error.
2. The patient is not charged and no ID, pharmacy or payment step is shown.
3. [Needs Clarification — the explanation text per condition, the point at which the check runs (on starting the visit or at submit), and whether the referral is the In-Person Care Recommendation (EPIC-REF-US-003).]

**After:**

AC-EPIC-RET-US-003.1 — Recurrence threshold per condition
1. A condition can have a recurrence threshold: a set number of visits within a set window.
2. Conditions without a threshold are never redirected for recurrence.
3. [Needs Clarification — which conditions have a threshold, and what is it? The CIF Library gates almost none: yeast 4+ in 12 months and UTI 3+ in 12 months are "Soft flag" only, with no cap. The client yeast prototype treats 4+ as a red flag (Discussion Point 29).]
4. [Needs Clarification — is the count taken from Ecura's own prior visits (Requirements Summary: "database query on prior visit count") or from the patient's answer to the CIF frequency question?]

AC-EPIC-RET-US-003.2 — Redirect at the limit
1. A patient at the threshold sees an explanation that the recurrence limit for the condition has been reached.
2. The patient sees a referral to in-person care, not a system error.
3. The patient is not charged.
4. No ID, pharmacy or payment step is shown.
5. [Needs Clarification — the explanation text per condition; when the check runs (on starting the visit or at submit); and whether the referral is the In-Person Care Recommendation (EPIC-REF-US-003).]

### Patient Portal R49 EPIC-RET-US-004 (userStory)

**Before:**

As a returning Patient with a prior visit for the same condition inside the configured look-back period, I should be able to answer a shorter follow-up questionnaire with my allergies and medications pre-filled for confirmation, so that I do not repeat the full intake.

**After:**

As a returning Patient, I should be able to answer a shorter follow-up questionnaire when I had a prior visit for the same condition inside the configured look-back period, so that I do not repeat the full intake. My allergies and medications are pre-filled for me to confirm.

### Patient Portal R50 EPIC-RET-US-005 (userStory)

**Before:**

As a Patient whose visit was declined with a request to resubmit, I should be able to start the new visit without it counting toward my condition's recurrence limit, so that I am not blocked for following the Physician's instruction.

**After:**

As a Patient whose visit was declined with a request to resubmit, I should be able to start a new visit that does not count toward my condition's recurrence limit, so that I am not blocked for doing what the Physician asked.

### Patient Portal R51 EPIC-FUL-US-007 (acceptanceCriteria)

**Before:**

AC-EPIC-FUL-US-007.1 — Only for conditions that need photos
1. The photo step appears only for conditions set as "clinical photos required"; other conditions skip it.
2. The number of photos, their labels and instructions come from the condition's CIF (for example Facial Acne: full face front, right profile 90°, left profile 90°; Canker sores: a close-up and a wider photo).
3. [Needs Clarification — the PRD lists lice, scabies, shingles and nail fungus as photo conditions but their CIFs have no photo question (PRD open item 13); and the Eyelash CIF calls the photo optional but marks it Required.]

AC-EPIC-FUL-US-007.2 — When the photo step appears
1. A patient whose questionnaire was referred at submit never sees the photo step.
2. [Needs Clarification — the CIF Library routes to photo upload inside the questionnaire (before "Please confirm before submitting"); the story and SRS place photos after the questionnaire passes screening. Confirm after screening.]

AC-EPIC-FUL-US-007.3 — Capture and upload
1. Each required photo has its own slot with its label and pre-instruction (for example "Remove makeup, face masks, or any topical products").
2. The patient can take a photo with the phone camera or upload a file, preview it, and retake or delete it.
3. The patient cannot continue until all required photos are uploaded.
4. [Needs Clarification — file rules; PRD: JPEG or PNG up to 10 MB, minimum 1080 px, blur rejection; SRS: JPG, PNG or HEIC up to 10 MB.]

AC-EPIC-FUL-US-007.4 — Physician sees the photos
1. The uploaded photos are shown to the Physician in the visit detail as clinical photos.

**After:**

AC-EPIC-FUL-US-007.1 — Only for conditions that need photos
1. The photo step appears only for conditions set as "clinical photos required".
2. Other conditions skip the photo step.
3. The number of photos, their labels and their instructions come from the condition's CIF (for example Facial Acne: full face front, right profile 90°, left profile 90°; Canker sores: a close-up and a wider photo).
4. [Needs Clarification — the PRD lists lice, scabies, shingles and nail fungus as photo conditions, but their CIFs have no photo question (PRD open item 13). The Eyelash CIF calls the photo optional but marks it Required.]

AC-EPIC-FUL-US-007.2 — When the photo step appears
1. If the questionnaire was referred at submit, the patient never sees the photo step.
2. [Needs Clarification — the CIF Library puts photo upload inside the questionnaire (before "Please confirm before submitting"). The story and SRS place photos after the questionnaire passes screening. Confirm photos come after screening.]

AC-EPIC-FUL-US-007.3 — Capture and upload
1. Each required photo has its own slot with its label and pre-instruction (for example "Remove makeup, face masks, or any topical products").
2. The patient can take a photo with the phone camera or upload a file.
3. The patient can preview, retake or delete each photo.
4. The patient cannot continue until all required photos are uploaded.
5. [Needs Clarification — file rules. PRD: JPEG or PNG up to 10 MB, minimum 1080 px, blur rejection. SRS: JPG, PNG or HEIC up to 10 MB.]

AC-EPIC-FUL-US-007.4 — Physician sees the photos
1. The uploaded photos are shown to the Physician in the visit detail as clinical photos.

### Patient Portal R52 EPIC-INTAKE-US-009 (userStory)

**Before:**

As a Patient, I should be able to request a work or school note for an absence caused by illness, through a separate $39.99 visit with identity verification, consent and a saved card, choosing a general note with dates only or a clinical note that shows my condition and symptoms, so that I can document the absence while sharing only what my employer or school needs.

**After:**

As a Patient, I should be able to request a work or school note for an absence caused by illness, so that I can document the absence and share only what my employer or school needs. This is a separate $39.99 visit with identity verification, consent and a saved card. I choose a general note with dates only, or a clinical note that shows my condition and symptoms.

### Patient Portal R52 EPIC-INTAKE-US-009 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-009.1 — Start a standalone note visit
1. "Work or School Note" is offered as its own visit type from Get Treatment Now, separate from acute and refill visits.
2. The visit costs $39.99, charged only on physician approval; the patient is told this before submitting.
3. Limits and excluded uses are shown first (EPIC-INTAKE-US-017).
4. [Needs Clarification — Dr. Perez (10-29) said a standalone note visit "still needs proof of identity and age"; the client work-note prototype has no ID upload and the SRS skips ID "unless configured". Is ID + selfie required?]

AC-EPIC-INTAKE-US-009.2 — Note type, condition and symptoms
1. The patient chooses Work Note or School Note.
2. The patient chooses the condition that caused the absence from the listed options and selects at least two symptoms; with fewer than two, the message "Please select at least two symptoms to continue." is shown.
3. The patient chooses the current symptom status: Improving, Resolved or Worsening.
4. "Worsening" ends the request with "In-person evaluation recommended": "Worsening symptoms require clinical evaluation that cannot be performed asynchronously. Please see your primary care physician or visit an urgent care clinic today. Work notes are not issued when symptoms are worsening."
5. [Needs Clarification — Dr. Perez (10-29) said no proof of illness is required; is the condition + two-symptom questionnaire from the client HTML still required?]

AC-EPIC-INTAKE-US-009.3 — Absence dates
1. The first day of absence can be up to 3 days before today; an earlier date is blocked.
2. The note covers a maximum of 5 consecutive days; the return date must be after the start date ("Return date must be after the start date.").
3. [Needs Clarification — Dr. Perez (10-29) said "a note can be requested for up to 5 days from the visit submission date"; is that the same as the 5-consecutive-day maximum in the PRD and client HTML, or a separate window?]

AC-EPIC-INTAKE-US-009.4 — Details and note format
1. The patient gives full legal name and date of birth; employer or school name and supervisor or administrator name are optional.
2. The patient chooses General Note ("Dates only. No diagnosis or symptoms.") or Clinical Note ("Includes condition and symptoms.").
3. The issued note follows the Ecura note template: a General note omits the Condition, Symptoms and Symptom Status rows; a Clinical note shows the condition, the selected symptoms (min. 2) and the status (Improving / Resolved); optional Employer/School and ATTN rows are hidden when blank.

AC-EPIC-INTAKE-US-009.5 — Review and submit
1. Before submitting, the patient must tick all required consents, including that the note is for standard employer or school absence documentation only and will not be used for FMLA, workers' compensation, disability insurance, legal proceedings or any insurance documentation.
2. After submission the request goes to the Physician for review; the patient is told the note will be placed in the portal after approval and is locked once issued.

**After:**

AC-EPIC-INTAKE-US-009.1 — Start a standalone note visit
1. "Work or School Note" is offered as its own visit type from Get Treatment Now.
2. This visit type is separate from acute and refill visits.
3. The visit costs $39.99.
4. The patient is charged only when the physician approves.
5. The patient is told about the price and the charge rule before submitting.
6. Limits and excluded uses are shown first (EPIC-INTAKE-US-017).
7. [Needs Clarification — Dr. Perez (10-29) said a standalone note visit "still needs proof of identity and age". The client work-note prototype has no ID upload, and the SRS skips ID "unless configured". Is ID + selfie required?]

AC-EPIC-INTAKE-US-009.2 — Note type, condition and symptoms
1. The patient chooses Work Note or School Note.
2. The patient chooses the condition that caused the absence from the listed options.
3. The patient selects at least two symptoms.
4. With fewer than two symptoms, the message "Please select at least two symptoms to continue." is shown.
5. The patient chooses the current symptom status: Improving, Resolved or Worsening.
6. "Worsening" ends the request with "In-person evaluation recommended": "Worsening symptoms require clinical evaluation that cannot be performed asynchronously. Please see your primary care physician or visit an urgent care clinic today. Work notes are not issued when symptoms are worsening."
7. [Needs Clarification — Dr. Perez (10-29) said no proof of illness is required. Is the condition + two-symptom questionnaire from the client HTML still required?]

AC-EPIC-INTAKE-US-009.3 — Absence dates
1. The first day of absence can be up to 3 days before today.
2. An earlier first day is blocked.
3. The note covers a maximum of 5 consecutive days.
4. The return date must be after the start date ("Return date must be after the start date.").
5. [Needs Clarification — Dr. Perez (10-29) said "a note can be requested for up to 5 days from the visit submission date". Is that the same as the 5-consecutive-day maximum in the PRD and client HTML, or a separate window?]

AC-EPIC-INTAKE-US-009.4 — Details and note format
1. The patient gives full legal name and date of birth.
2. Employer or school name and supervisor or administrator name are optional.
3. The patient chooses General Note ("Dates only. No diagnosis or symptoms.") or Clinical Note ("Includes condition and symptoms.").
4. The issued note follows the Ecura note template.
5. A General note leaves out the Condition, Symptoms and Symptom Status rows.
6. A Clinical note shows the condition, the selected symptoms (min. 2) and the status (Improving / Resolved).
7. The optional Employer/School and ATTN rows are hidden when blank.

AC-EPIC-INTAKE-US-009.5 — Review and submit
1. Before submitting, the patient must tick all required consents.
2. The consents include that the note is for standard employer or school absence documentation only, and will not be used for FMLA, workers' compensation, disability insurance, legal proceedings or any insurance documentation.
3. After submission, the request goes to the Physician for review.
4. The patient is told the note will be placed in the portal after approval and is locked once issued.

### Patient Portal R53 EPIC-INTAKE-US-011 (userStory)

**Before:**

As a Patient, I should be able to add a work or school note when my intake asks whether I need one, choosing the note type and dates, with its charge added to my visit total, so that I do not have to complete a separate visit.

**After:**

As a Patient, I should be able to add a work or school note when my intake asks whether I need one, so that I do not have to complete a separate visit. I choose the note type and dates. The note charge is added to my visit total.

### Patient Portal R53 EPIC-INTAKE-US-011 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-011.1 — Note question during intake
1. The intake asks "Do you need work or school note with your prescription?" with the options work note, school note or no.
2. The work note and school note options each show their additional charge.
3. Choosing "no" adds nothing to the visit and no charge.
4. [Needs Clarification — the 11-02 demo showed the question on first-time intake; is it also asked on return visits and on refill visits?]
5. [Needs Clarification — the add-on price is not set by Dr. Perez ("like $15" was an example; the $54.99 total in the design is an example) (11-02 O6, A21).]

AC-EPIC-INTAKE-US-011.2 — Note dates
1. When a note is chosen, the patient picks the date range for the note; only the dates requested off are asked.
2. The first day can be up to 3 days before today; a note can be requested for up to 5 days from the visit submission date.
3. [Needs Clarification — does the General / Clinical format choice and the note template (EPIC-INTAKE-US-009) also apply to an add-on note?]

AC-EPIC-INTAKE-US-011.3 — Charge added to the visit total
1. The visit total updates to include the note charge before the patient enters card details.
2. [Needs Clarification — is the note charge taken only when the visit is approved and a prescription issued (Questions Sheet R5), and is it charged if the Physician approves the prescription but declines the note?]
3. [Needs Clarification — the provider flow (view the request, write the note; patient views and downloads it) has not been shown (11-02 A2).]

**After:**

AC-EPIC-INTAKE-US-011.1 — Note question during intake
1. The intake asks "Do you need work or school note with your prescription?" with the options work note, school note or no.
2. The work note and school note options each show their additional charge.
3. Choosing "no" adds nothing to the visit and no charge.
4. [Needs Clarification — the 11-02 demo showed the question on first-time intake. Is it also asked on return visits and on refill visits?]
5. [Needs Clarification — the add-on price is not set by Dr. Perez. "like $15" was an example, and the $54.99 total in the design is an example (11-02 O6, A21).]

AC-EPIC-INTAKE-US-011.2 — Note dates
1. When a note is chosen, the patient picks the date range for the note.
2. Only the dates requested off are asked.
3. The first day can be up to 3 days before today.
4. A note can be requested for up to 5 days from the visit submission date.
5. [Needs Clarification — do the General / Clinical format choice and the note template (EPIC-INTAKE-US-009) also apply to an add-on note?]

AC-EPIC-INTAKE-US-011.3 — Charge added to the visit total
1. The visit total updates to include the note charge before the patient enters card details.
2. [Needs Clarification — is the note charge taken only when the visit is approved and a prescription is issued (Questions Sheet R5)? Is it charged if the Physician approves the prescription but declines the note?]
3. [Needs Clarification — the provider flow (view the request, write the note; patient views and downloads it) has not been shown (11-02 A2).]

### Patient Portal R54 EPIC-REF-US-003 (userStory)

**Before:**

As a Patient, I should be able to see a standard In-Person Care Recommendation (Ecura logo and name, my name, submission date, my condition, the standard message, the recommended level of care and a statement that no fee was charged) immediately after I submit a questionnaire my answers flag red and without naming the answer that caused it or asking for ID, pharmacy or payment, so that I know where to go and am not charged.

**After:**

As a Patient, I should be able to see a standard In-Person Care Recommendation immediately after I submit a questionnaire that my answers flag red, so that I know where to go and am not charged. It shows the Ecura logo and name, my name, the submission date, my condition, the standard message, the recommended level of care and a statement that no fee was charged. It does not name the answer that caused it. I am not asked for ID, pharmacy or payment.

### Patient Portal R54 EPIC-REF-US-003 (acceptanceCriteria)

**Before:**

AC-EPIC-REF-US-003.1 — Shown immediately after submit
1. When a submitted questionnaire has one or more red flags, the In-Person Care Recommendation is displayed immediately after submission, without waiting for Physician review.
2. No ID, pharmacy or payment step is shown, and no prescription is issued.
3. [Needs Clarification — the Requirements Summary and PRD say a red-flag patient "is told the visit is under review" and the Physician releases the rejection; Dr. Perez's Questions Sheet answer and the 10-26 and 11-02 calls say the system declines it and the referral shows at submit. Confirm the Requirements Summary rule is replaced.]

AC-EPIC-REF-US-003.2 — Standard document content
1. The page and document contain: Ecura Health logo and business name; the title "In-Person Care Recommendation"; the patient's full name; the date of submission; the condition selected; the standardized message that Ecura Health cannot provide treatment for the concern through its asynchronous service; the recommended level of care; and a statement that no consultation fee was charged.
2. Layout and wording are the same for every condition; only the condition and the recommended level of care change.
3. The page never names the red flag, the questionnaire answer or the exclusion criteria that triggered it.
4. [Needs Clarification — the 10-29 call asked for "see your primary care" plus at least two nearby urgent cares on the referral page; these are not in Dr. Perez's written field list (Discussion Point 57).]

AC-EPIC-REF-US-003.3 — Recommended level of care
1. Each red flag has an urgency of Urgent Care ("evaluation at the nearest urgent care facility") or Emergency ("immediate emergency evaluation, including calling 911 when appropriate").
2. When several red flags are triggered, the highest urgency is shown.
3. [Needs Clarification — the client table also uses "OB/GYN or appropriate in-person provider" and "often emergency/ophthalmology"; which levels are final, and what level do red flags not in the table get (Discussion Point 58)?]
4. [Needs Clarification — "nonurgent eligibility exclusions should be handled separately and should not automatically generate an urgent-care referral"; what does the patient see for those?]

AC-EPIC-REF-US-003.4 — Stored, downloadable and not charged
1. The In-Person Care Recommendation can be downloaded as a PDF from the patient portal.
2. The visit is not charged and shows the referral outcome in the portal.
3. The original answers, triggered red flags and disposition are kept on the visit and are visible to the Physician, but not to the patient.
4. [Needs Clarification — Dr. Perez may allow a Physician to approve a red-flag visit after a patient's "genuine mistake" message ("very limited option", 11-02 A13); not decided.]

**After:**

AC-EPIC-REF-US-003.1 — Shown immediately after submit
1. When a submitted questionnaire has one or more red flags, the In-Person Care Recommendation is shown immediately after submission.
2. It does not wait for Physician review.
3. No ID, pharmacy or payment step is shown.
4. No prescription is issued.
5. [Needs Clarification — the Requirements Summary and PRD say a red-flag patient "is told the visit is under review", and the Physician releases the rejection. Dr. Perez's Questions Sheet answer and the 10-26 and 11-02 calls say the system declines it and the referral shows at submit. Confirm the Requirements Summary rule is replaced.]

AC-EPIC-REF-US-003.2 — Standard document content
1. The page and document show the Ecura Health logo and business name.
2. They show the title "In-Person Care Recommendation".
3. They show the patient's full name, the date of submission and the condition selected.
4. They show the standard message that Ecura Health cannot provide treatment for the concern through its asynchronous service.
5. They show the recommended level of care.
6. They show a statement that no consultation fee was charged.
7. Layout and wording are the same for every condition. Only the condition and the recommended level of care change.
8. The page never names the red flag, the questionnaire answer or the exclusion criteria that triggered it.
9. [Needs Clarification — the 10-29 call asked for "see your primary care" plus at least two nearby urgent cares on the referral page. These are not in Dr. Perez's written field list (Discussion Point 57).]

AC-EPIC-REF-US-003.3 — Recommended level of care
1. Each red flag has an urgency: Urgent Care ("evaluation at the nearest urgent care facility") or Emergency ("immediate emergency evaluation, including calling 911 when appropriate").
2. When several red flags are triggered, the highest urgency is shown.
3. [Needs Clarification — the client table also uses "OB/GYN or appropriate in-person provider" and "often emergency/ophthalmology". Which levels are final? What level do red flags not in the table get (Discussion Point 58)?]
4. [Needs Clarification — "nonurgent eligibility exclusions should be handled separately and should not automatically generate an urgent-care referral". What does the patient see for those?]

AC-EPIC-REF-US-003.4 — Stored, downloadable and not charged
1. The patient can download the In-Person Care Recommendation as a PDF from the patient portal.
2. The visit is not charged.
3. The visit shows the referral outcome in the portal.
4. The original answers, triggered red flags and disposition are kept on the visit.
5. The Physician can see these details. The patient cannot.
6. [Needs Clarification — Dr. Perez may allow a Physician to approve a red-flag visit after a patient's "genuine mistake" message ("very limited option", 11-02 A13). Not decided.]

### Patient Portal R55 EPIC-INTAKE-US-013 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-013.1 — Screening runs on submit
1. On submitting the questionnaire, the answers are checked for red flags and the outcome is shown immediately.
2. After submission the patient cannot change the submitted answers.
3. [Needs Clarification — the SRS adds a submit error "We couldn't submit your answers. Please try again." with answers kept; confirm wording.]

AC-EPIC-INTAKE-US-013.2 — Red flag outcome
1. With one or more red flags, the patient sees the In-Person Care Recommendation (EPIC-REF-US-003) and is never asked for ID, pharmacy or a card.
2. The visit is not charged and stays visible to the Physician with the reason it was declined.

AC-EPIC-INTAKE-US-013.3 — No red flag outcome
1. With no red flag, the patient continues to the next steps: condition photos where the condition needs them (EPIC-FUL-US-007), identity verification, pharmacy, then payment card.
2. Yellow flags do not stop the patient; they are shown to the Physician only.
3. [Needs Clarification — the exact screen order after screening (home address before payment, consents, card capture point) is still open (10-29 O3, 11-02 O3).]

**After:**

AC-EPIC-INTAKE-US-013.1 — Screening runs on submit
1. When the questionnaire is submitted, the answers are checked for red flags.
2. The outcome is shown immediately.
3. After submission, the patient cannot change the submitted answers.
4. [Needs Clarification — the SRS adds a submit error "We couldn't submit your answers. Please try again." with the answers kept. Confirm wording.]

AC-EPIC-INTAKE-US-013.2 — Red flag outcome
1. With one or more red flags, the patient sees the In-Person Care Recommendation (EPIC-REF-US-003).
2. The patient is never asked for ID, pharmacy or a card.
3. The visit is not charged.
4. The visit stays visible to the Physician with the reason it was declined.

AC-EPIC-INTAKE-US-013.3 — No red flag outcome
1. With no red flag, the patient continues to the next steps: condition photos where the condition needs them (EPIC-FUL-US-007), identity verification, pharmacy, then payment card.
2. Yellow flags do not stop the patient.
3. Yellow flags are shown to the Physician only.
4. [Needs Clarification — the exact screen order after screening is still open: home address before payment, consents, card capture point (10-29 O3, 11-02 O3).]

### Patient Portal R56 EPIC-INTAKE-US-019 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-019.1 — Notice outside review hours
1. When a patient starts a visit outside review hours, the intake shows a notice stating that they are starting the visit outside the review hours and the time by which the physician will review it.
2. No notice is shown when the visit is started within review hours.
3. [Needs Clarification — exact wording; the 11-02 demo text was "you are starting this visit outside the review hours… the physician review time is…" and Dr. Perez approved it "just like that".]

AC-EPIC-INTAKE-US-019.2 — Questionnaire stays available
1. The patient can continue and complete the questionnaire after seeing the notice.

AC-EPIC-INTAKE-US-019.3 — Review hours source
1. Review hours come from the review hours settings, so a change in settings changes when the notice appears without a code change.
2. [Needs Clarification — Dr. Perez's New Auto-Response Templates give review hours of 7am to 1am ET but list "which days" as open, and the 11-02 MOM still lists the actual hours as unconfirmed (O8); confirm hours and days, and how closed days are shown (A3 "Closed day or physician away").]
3. [Needs Clarification — where is "starting a visit": the website eligibility step or the portal questionnaire, given the account is created in between?]

**After:**

AC-EPIC-INTAKE-US-019.1 — Notice outside review hours
1. When a patient starts a visit outside review hours, the intake shows a notice.
2. The notice says the patient is starting the visit outside the review hours.
3. The notice shows the time by which the physician will review the visit.
4. No notice is shown when the visit is started within review hours.
5. [Needs Clarification — exact wording. The 11-02 demo text was "you are starting this visit outside the review hours… the physician review time is…" and Dr. Perez approved it "just like that".]

AC-EPIC-INTAKE-US-019.2 — Questionnaire stays available
1. The patient can continue and complete the questionnaire after seeing the notice.

AC-EPIC-INTAKE-US-019.3 — Review hours source
1. Review hours come from the review hours settings.
2. When the settings change, the time the notice appears changes without a code change.
3. [Needs Clarification — Dr. Perez's New Auto-Response Templates give review hours of 7am to 1am ET but list "which days" as open. The 11-02 MOM still lists the actual hours as unconfirmed (O8). Confirm the hours and days, and how closed days are shown (A3 "Closed day or physician away").]
4. [Needs Clarification — where does "starting a visit" happen: at the website eligibility step or at the portal questionnaire? The account is created between the two.]

### Patient Portal R57 EPIC-INTAKE-US-014 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-014.1 — Current use questions
1. The refill visit asks whether the patient is currently taking the medication, when it was last prescribed, and how many days of medication are left.
2. Days remaining is chosen from "14 days or fewer — running low", "15 to 30 days remaining" or "More than 30 days remaining".
3. For hypertension the patient is also asked "Have you run out of medication at any point in the past 3 months?"
4. [Needs Clarification — the SRS adds an error "Enter a date in the past." for a future last-prescribed date; confirm.]

AC-EPIC-INTAKE-US-014.2 — Stopped medication or old last fill
1. A patient who has been off the medication too long, or whose last fill was too long ago, can still finish the questionnaire; the answer is a red flag and the patient gets the referral at submit (EPIC-REF-US-003).
2. The patient is not told which answer caused the referral.
3. [Needs Clarification — exact thresholds; Dr. Perez said she does not restart a medication if the patient has been off it "more than about 6 months" and gave a last fill "e.g., a year" ago as a red flag; the SRS uses off over 6 months or last fill over 12 months.]

**After:**

AC-EPIC-INTAKE-US-014.1 — Current use questions
1. The refill visit asks whether the patient is currently taking the medication.
2. The refill visit asks when the medication was last prescribed.
3. The refill visit asks how many days of medication are left.
4. Days remaining is chosen from "14 days or fewer — running low", "15 to 30 days remaining" or "More than 30 days remaining".
5. For hypertension, the patient is also asked "Have you run out of medication at any point in the past 3 months?"
6. [Needs Clarification — the SRS adds an error "Enter a date in the past." for a future last-prescribed date. Confirm.]

AC-EPIC-INTAKE-US-014.2 — Stopped medication or old last fill
1. A patient who has been off the medication too long, or whose last fill was too long ago, can still finish the questionnaire.
2. That answer is a red flag, and the patient gets the referral at submit (EPIC-REF-US-003).
3. The patient is not told which answer caused the referral.
4. [Needs Clarification — exact thresholds. Dr. Perez said she does not restart a medication if the patient has been off it "more than about 6 months", and gave a last fill "e.g., a year" ago as a red flag. The SRS uses off over 6 months or last fill over 12 months.]

### Patient Portal R58 EPIC-INTAKE-US-015 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-015.1 — Condition-specific symptom questions
1. Hypertension asks Yes/No for: severe headache (back of head or on waking); vision changes, blurring or floaters; chest pain or pressure; shortness of breath at rest or with minimal exertion; nosebleed that was difficult to stop; new or worsening ankle or foot swelling; palpitations.
2. Hyperlipidemia asks Yes/No for: new or unexplained muscle pain, aching or weakness; dark, brown or cola-colored urine; unusual fatigue; yellowing of skin or eyes (jaundice); upper right abdominal discomfort or pain.
3. Hypothyroidism asks Yes/No for undertreatment symptoms (worsened fatigue, cold intolerance, weight gain of 5 lbs or more, constipation, dry skin/hair loss/brittle nails, low mood, memory problems, slow heart rate below 60 bpm) and overtreatment symptoms (palpitations, anxiety, tremor, unexplained weight loss, sweating or heat intolerance, difficulty sleeping).
4. Hypothyroidism also asks whether the patient is pregnant or planning pregnancy, or breastfeeding.

AC-EPIC-INTAKE-US-015.2 — How answers are handled
1. Answers marked "Refer — In-Person" in the Refill CIF (chest pain, shortness of breath, dark urine on statin therapy, jaundice, palpitations on thyroid medication, pregnancy requiring dose adjustment) are red flags: the patient finishes the form and gets the referral at submit (EPIC-REF-US-003).
2. Answers marked "physician review" or "Escalate / Review" (for example statin muscle symptoms, multiple hypothyroid or hyperthyroid symptoms) are shown to the Physician as flags and do not stop the patient.
3. The patient is not told which answer is flagged.
4. [Needs Clarification — the Refill CIF marks HTN chest pain "Escalate / 911" and HLD dark urine "Seek in-person care today", and the client prototypes show a 911 screen mid-form; should these show the emergency screen (EPIC-INTAKE-US-003) instead of waiting for submit?]
5. [Needs Clarification — the SRS makes thyroid palpitations a yellow flag; the Refill CIF Physician Decision Guide lists "Palpitations on thyroid medication" under Refer — In-Person. Confirm the CIF rule.]

**After:**

AC-EPIC-INTAKE-US-015.1 — Condition-specific symptom questions
1. Hypertension asks Yes/No for: severe headache (back of head or on waking); vision changes, blurring or floaters; chest pain or pressure; shortness of breath at rest or with minimal exertion; nosebleed that was difficult to stop; new or worsening ankle or foot swelling; palpitations.
2. Hyperlipidemia asks Yes/No for: new or unexplained muscle pain, aching or weakness; dark, brown or cola-colored urine; unusual fatigue; yellowing of skin or eyes (jaundice); upper right abdominal discomfort or pain.
3. Hypothyroidism asks Yes/No for undertreatment symptoms: worsened fatigue, cold intolerance, weight gain of 5 lbs or more, constipation, dry skin/hair loss/brittle nails, low mood, memory problems, slow heart rate below 60 bpm.
4. Hypothyroidism asks Yes/No for overtreatment symptoms: palpitations, anxiety, tremor, unexplained weight loss, sweating or heat intolerance, difficulty sleeping.
5. Hypothyroidism also asks whether the patient is pregnant or planning pregnancy, or breastfeeding.

AC-EPIC-INTAKE-US-015.2 — How answers are handled
1. Answers marked "Refer — In-Person" in the Refill CIF are red flags (chest pain, shortness of breath, dark urine on statin therapy, jaundice, palpitations on thyroid medication, pregnancy requiring dose adjustment).
2. With a red flag, the patient finishes the form and gets the referral at submit (EPIC-REF-US-003).
3. Answers marked "physician review" or "Escalate / Review" (for example statin muscle symptoms, multiple hypothyroid or hyperthyroid symptoms) are shown to the Physician as flags.
4. These flagged answers do not stop the patient.
5. The patient is not told which answer is flagged.
6. [Needs Clarification — the Refill CIF marks HTN chest pain "Escalate / 911" and HLD dark urine "Seek in-person care today", and the client prototypes show a 911 screen mid-form. Should these show the emergency screen (EPIC-INTAKE-US-003) instead of waiting for submit?]
7. [Needs Clarification — the SRS makes thyroid palpitations a yellow flag. The Refill CIF Physician Decision Guide lists "Palpitations on thyroid medication" under Refer — In-Person. Confirm the CIF rule.]

### Patient Portal R59 EPIC-INTAKE-US-016 (userStory)

**Before:**

As a Patient, I should be able to confirm how I take my medication, that I have taken it continuously for the last 6 months at a stable dose, choose my supply and accept that this is a short bridge, so that I understand it is not a transfer of care.

**After:**

As a Patient, I should be able to confirm my medication use, choose my supply and accept the bridge terms, so that I understand this is not a transfer of care. I confirm how I take my medication. I confirm that I have taken it continuously for the last 6 months at a stable dose. I accept that this is a short bridge.

### Patient Portal R59 EPIC-INTAKE-US-016 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-016.1 — How I take my medication
1. The patient states how often they miss a dose: "Never or rarely (less than once a week)", "Occasionally (1-2 times per week)" or "Frequently (3 or more times per week)".
2. Hypothyroidism also asks whether the medication is taken on an empty stomach 30-60 minutes before food, whether calcium, iron or antacids are taken within 4 hours of it, whether the dose changed in the past 6 months (with old and new dose), and brand preference.
3. The patient states any new prescription medications and any new supplements, vitamins or herbal products since the last refill (HTN prompt includes NSAIDs like ibuprofen; HLD asks about red yeast rice, fish oil, CoQ10, niacin and grapefruit), and confirms drug allergies.

AC-EPIC-INTAKE-US-016.2 — Choose my supply
1. The patient chooses the refill quantity requested.
2. [Needs Clarification — the Refill CIF offers 30-day, 60-day and 90-day supply for all three conditions; the SRS (citing Dr. Perez's 29 Oct email, not available locally) offers 30 days, with 90 days only when a BMP is uploaded (SRS Open Issue 6).]

AC-EPIC-INTAKE-US-016.3 — Accept the bridge terms
1. The patient must confirm the condition's statements before continuing, including "I understand this is a refill service and not a substitute for routine in-person monitoring…" and, for hyperlipidemia and hypothyroidism, "I confirm my medication name and dose are unchanged from my last prescription" (hypothyroidism also "I confirm I have had a TSH lab within the past 12 months").
2. The intake states that this is a time-limited bridge prescription and not a transfer of care.
3. [Needs Clarification — the SRS acknowledgement "I understand this is a time-limited bridge prescription, not a transfer of care, and that I will continue to see my primary care physician" and acknowledgement of the two-per-12-months limit are not in a client source; confirm wording.]

**After:**

AC-EPIC-INTAKE-US-016.1 — How I take my medication
1. The patient states how often they miss a dose: "Never or rarely (less than once a week)", "Occasionally (1-2 times per week)" or "Frequently (3 or more times per week)".
2. Hypothyroidism also asks whether the medication is taken on an empty stomach 30-60 minutes before food.
3. Hypothyroidism also asks whether calcium, iron or antacids are taken within 4 hours of the medication.
4. Hypothyroidism also asks whether the dose changed in the past 6 months, with the old and new dose.
5. Hypothyroidism also asks for brand preference.
6. The patient states any new prescription medications and any new supplements, vitamins or herbal products since the last refill (the HTN prompt includes NSAIDs like ibuprofen; HLD asks about red yeast rice, fish oil, CoQ10, niacin and grapefruit).
7. The patient confirms drug allergies.

AC-EPIC-INTAKE-US-016.2 — Choose my supply
1. The patient chooses the refill quantity requested.
2. [Needs Clarification — the Refill CIF offers 30-day, 60-day and 90-day supply for all three conditions. The SRS (citing Dr. Perez's 29 Oct email, not available locally) offers 30 days, with 90 days only when a BMP is uploaded (SRS Open Issue 6).]

AC-EPIC-INTAKE-US-016.3 — Accept the bridge terms
1. The patient must confirm the condition's statements before continuing.
2. The statements include "I understand this is a refill service and not a substitute for routine in-person monitoring…".
3. For hyperlipidemia and hypothyroidism, the statements also include "I confirm my medication name and dose are unchanged from my last prescription".
4. For hypothyroidism, the statements also include "I confirm I have had a TSH lab within the past 12 months".
5. The intake states that this is a time-limited bridge prescription and not a transfer of care.
6. [Needs Clarification — the SRS acknowledgement "I understand this is a time-limited bridge prescription, not a transfer of care, and that I will continue to see my primary care physician" and the acknowledgement of the two-per-12-months limit are not in a client source. Confirm wording.]

### Patient Portal R60 EPIC-INTAKE-US-017 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-017.1 — Limits shown before the request
1. The first step of a work or school note visit shows the patient's usage against each limit (for example "Notes this month 0 of 1 used", "Notes this 6-month period 1 of 3 used", "Notes this year 1 of 6 used").
2. The limits shown are 1 per month, 3 per 6 months, 6 per year, and a maximum of 5 consecutive days per note.
3. The limits text states that a note can be backdated up to 3 days; it does not say "No backdating".
4. [Needs Clarification — do notes added to an acute visit (EPIC-INTAKE-US-011) count toward these limits?]

AC-EPIC-INTAKE-US-017.2 — What notes cannot be used for
1. The step lists that the service is not appropriate for FMLA leave documentation, workers' compensation claims, short-term or long-term disability insurance, state or federal disability programs, and legal proceedings or court documentation.
2. [Needs Clarification — the SRS adds an acknowledgement checkbox ("Please confirm you understand these limits."); the client HTML covers excluded uses through the review-step consents only.]

AC-EPIC-INTAKE-US-017.3 — Limit reached
1. A patient who has reached any limit cannot start the request and sees "You have reached the maximum number of work notes allowed for this period. Please contact your primary care physician for additional documentation."
2. The patient is not charged.

**After:**

AC-EPIC-INTAKE-US-017.1 — Limits shown before the request
1. The first step of a work or school note visit shows the patient's usage against each limit (for example "Notes this month 0 of 1 used", "Notes this 6-month period 1 of 3 used", "Notes this year 1 of 6 used").
2. The limits shown are 1 per month, 3 per 6 months, 6 per year, and a maximum of 5 consecutive days per note.
3. The limits text states that a note can be backdated up to 3 days.
4. The limits text does not say "No backdating".
5. [Needs Clarification — do notes added to an acute visit (EPIC-INTAKE-US-011) count toward these limits?]

AC-EPIC-INTAKE-US-017.2 — What notes cannot be used for
1. The step lists that the service is not appropriate for FMLA leave documentation, workers' compensation claims, short-term or long-term disability insurance, state or federal disability programs, and legal proceedings or court documentation.
2. [Needs Clarification — the SRS adds an acknowledgement checkbox ("Please confirm you understand these limits."). The client HTML covers excluded uses only through the review-step consents.]

AC-EPIC-INTAKE-US-017.3 — Limit reached
1. A patient who has reached any limit cannot start the request.
2. The patient sees "You have reached the maximum number of work notes allowed for this period. Please contact your primary care physician for additional documentation."
3. The patient is not charged.

### Patient Portal R61 EPIC-INTAKE-US-023 (userStory)

**Before:**

As a Patient requesting a work or school note, I should be able to enter absence dates starting up to 3 days before today and lasting at most 5 days, confirm my symptoms are improving or resolved, and be told to seek in-person care if they are worsening, so that only requests the Physician can sign reach the queue.

**After:**

As a Patient requesting a work or school note, I should be able to enter my absence dates and symptom status, so that only requests the Physician can sign reach the queue. The first day of absence can be up to 3 days before today. The absence lasts at most 5 days. I confirm my symptoms are improving or resolved. If they are worsening, I am told to seek in-person care.

### Patient Portal R62 EPIC-INTAKE-US-020 (userStory)

**Before:**

As a Patient, I should be able to see on a single visit both the prescription sent to my pharmacy and the work or school note I can download, so that I know everything my visit produced without looking in two places.

**After:**

As a Patient, I should be able to see on one visit both the prescription sent to my pharmacy and the work or school note I can download, so that I see everything my visit produced in one place.

### Patient Portal R62 EPIC-INTAKE-US-020 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-020.1 — One visit shows both outputs
1. When a visit with an added work or school note (EPIC-INTAKE-US-011) is approved, the visit in the patient portal shows the prescription with the pharmacy it was sent to and the note.
2. The note can be downloaded as a PDF from that visit (EPIC-INTAKE-US-018).
3. [Needs Clarification — the provider flow for writing the note and the patient's view and download were not shown (11-02 A2); confirm the note appears on the same visit and not as a separate record.]

AC-EPIC-INTAKE-US-020.2 — Partial outcomes
1. [Needs Clarification — what the visit shows when the prescription is approved but the note is declined, or the note is not yet issued when the prescription is sent.]
2. [Needs Clarification — when the note charge is taken: SRS says on note issue; 11-02 says added to the visit total. See EPIC-INTAKE-US-018.]

**After:**

AC-EPIC-INTAKE-US-020.1 — One visit shows both outputs
1. When a visit with an added work or school note (EPIC-INTAKE-US-011) is approved, the visit in the patient portal shows the prescription and the pharmacy it was sent to.
2. The same visit shows the note.
3. The note can be downloaded as a PDF from that visit (EPIC-INTAKE-US-018).
4. [Needs Clarification — the provider flow for writing the note, and the patient's view and download, were not shown (11-02 A2). Confirm the note appears on the same visit and not as a separate record.]

AC-EPIC-INTAKE-US-020.2 — Partial outcomes
1. [Needs Clarification — what does the visit show when the prescription is approved but the note is declined, or when the note is not yet issued when the prescription is sent?]
2. [Needs Clarification — when is the note charge taken? The SRS says on note issue; 11-02 says it is added to the visit total. See EPIC-INTAKE-US-018.]

### Patient Portal R63 EPIC-INTAKE-US-021 (userStory)

**Before:**

As a Patient starting a bridge refill, I should be able to see which medications Ecura cannot refill for my condition and why (such as clonidine, PCSK9 inhibitors, methimazole or PTU) before I answer any question, so that I do not start a visit that cannot be completed.

**After:**

As a Patient starting a bridge refill, I should be able to see which medications Ecura cannot refill for my condition and why, before I answer any question, so that I do not start a visit that cannot be completed. Examples: clonidine, PCSK9 inhibitors, methimazole or PTU.

### Patient Portal R64 EPIC-INTAKE-US-022 (userStory)

**Before:**

As a Patient, I should be able to see an advisory message on an answer and continue, be offered a related condition's questionnaire when my answers fit it better, or leave a questionnaire without a referral when I decline treatment, so that I am guided to the right service without being treated as a clinical stop.

**After:**

As a Patient, I should be able to get guidance during a questionnaire, so that I am guided to the right service and not treated as a clinical stop. This includes: see an advisory message on an answer and continue; be offered a related condition's questionnaire when my answers fit it better; leave a questionnaire without a referral when I decline treatment.

### Patient Portal R67 EPIC-MED-US-002 (userStory)

**Before:**

As a Patient, I should be able to choose my medication option, including its form, from my condition's curated list according to the condition's selection rule, or let the Physician choose, so that my preference is known.

**After:**

As a Patient, I should be able to choose my medication option, including its form, from my condition's curated list, or let the Physician choose, so that my preference is known. My choice follows the condition's selection rule.

### Patient Portal R67 EPIC-MED-US-002 (acceptanceCriteria)

**Before:**

AC-EPIC-MED-US-002.1 — Choose own medication or let the physician choose
1. The treatment step offers two choices: "I'd like to choose my medication" (hint "Your physician may adjust it if clinically needed.") and "Let my physician choose".
2. Choosing "Let my physician choose" lets the patient continue without selecting a medication option.
3. The choice made is saved to the visit and shown to the Physician as the patient's treatment preference.

AC-EPIC-MED-US-002.2 — Curated list for the condition only
1. The option list shows only the medications configured for the selected condition in Dr. Perez's CIF list; no other catalogue medications appear.
2. No controlled medication appears as an option for any condition.
3. Each option is one drug-and-form combination (e.g. Macrobid capsule or Macrobid liquid).
4. [Needs Clarification — the source document lists medication and dose per condition, but NDC IDs are still to be supplied by Dr. Perez; what is shown if a listed medication has no NDC or is discontinued in ScriptSure (11-02 O12)?]

AC-EPIC-MED-US-002.3 — Exactly one main option
1. Only one main option can be selected at a time; selecting another option replaces the previous one.
2. Selecting one form of a drug (e.g. liquid) deselects and hides the other form (e.g. pill).
3. Optional additional therapy is not counted as the main option (see EPIC-MED-US-007).
4. [Needs Clarification — the story allows exactly one option; the CIF allows combinations for some conditions (Angular cheilitis "one treatment or a combination"; Facial Acne "maximum of 2 treatments from different categories"; oral and topical for yeast). Which rule applies per condition?]

AC-EPIC-MED-US-002.4 — Preference, not a guarantee
1. Before continuing, the patient acknowledges: "I understand my physician may change the medication I selected, or decline to prescribe, if it is not clinically appropriate."
2. The Physician can change the selected medication during review without a patient confirmation step (patient notice is EPIC-NOTIF-US-005).
3. [Needs Clarification — the acknowledgement wording (Questions Sheet R30 supports the rule, not the text) come from the Thinkitive SRS only; confirm with Dr. Perez]

**After:**

AC-EPIC-MED-US-002.1 — Choose own medication or let the physician choose
1. The treatment step offers two choices: "I'd like to choose my medication" (hint "Your physician may adjust it if clinically needed.") and "Let my physician choose".
2. Choosing "Let my physician choose" lets the patient continue without selecting a medication option.
3. The choice is saved to the visit.
4. The Physician sees the choice as the patient's treatment preference.

AC-EPIC-MED-US-002.2 — Curated list for the condition only
1. The option list shows only the medications configured for the selected condition in Dr. Perez's CIF list.
2. No other catalogue medications appear.
3. No controlled medication appears as an option for any condition.
4. Each option is one drug-and-form combination (e.g. Macrobid capsule or Macrobid liquid).
5. [Needs Clarification — the source document lists medication and dose per condition, but Dr. Perez has still to supply the NDC IDs. What is shown if a listed medication has no NDC or is discontinued in ScriptSure (11-02 O12)?]

AC-EPIC-MED-US-002.3 — Exactly one main option
1. Only one main option can be selected at a time.
2. Selecting another option replaces the previous one.
3. Selecting one form of a drug (e.g. liquid) deselects and hides the other form (e.g. pill).
4. Optional additional therapy does not count as the main option (see EPIC-MED-US-007).
5. [Needs Clarification — the story allows exactly one option. The CIF allows combinations for some conditions (Angular cheilitis "one treatment or a combination"; Facial Acne "maximum of 2 treatments from different categories"; oral and topical for yeast). Which rule applies per condition?]

AC-EPIC-MED-US-002.4 — Preference, not a guarantee
1. Before continuing, the patient acknowledges: "I understand my physician may change the medication I selected, or decline to prescribe, if it is not clinically appropriate."
2. The Physician can change the selected medication during review without a patient confirmation step (patient notice is EPIC-NOTIF-US-005).
3. [Needs Clarification — the acknowledgement wording comes from the Thinkitive SRS only (Questions Sheet R30 supports the rule, not the text). Confirm with Dr. Perez.]

### Patient Portal R68 EPIC-MED-US-003 (acceptanceCriteria)

**Before:**

AC-EPIC-MED-US-003.1 — Option summary
1. Each medication option shows its strength, form and directions (dose) on the selection screen.
2. Information is available before the patient selects the option.

AC-EPIC-MED-US-003.2 — Option details
1. The patient can open details for an option (hover or expand) showing its side effects and when to seek care.
2. Details can be opened for greyed-out options as well as available ones.
3. [Needs Clarification — the CIF lists medication and dose per condition, and the design shows dosing only; who supplies the side-effect and "when to seek care" text for each medication?]

**After:**

AC-EPIC-MED-US-003.1 — Option summary
1. Each medication option shows its strength, form and directions (dose) on the selection screen.
2. This information is shown before the patient selects the option.

AC-EPIC-MED-US-003.2 — Option details
1. The patient can open details for an option (hover or expand).
2. The details show the option's side effects and when to seek care.
3. Details can be opened for greyed-out options as well as available ones.
4. [Needs Clarification — the CIF lists medication and dose per condition, and the design shows dosing only. Who supplies the side-effect and "when to seek care" text for each medication?]

### Patient Portal R69 EPIC-MED-US-004 (userStory)

**Before:**

As a Patient, I should be able to declare my drug allergies and current medications or, as a returning patient, confirm or update them, so that unsafe options are ruled out.

**After:**

As a Patient, I should be able to declare my drug allergies and current medications, so that unsafe options are ruled out. As a returning patient, I can confirm or update them.

### Patient Portal R69 EPIC-MED-US-004 (acceptanceCriteria)

**Before:**

AC-EPIC-MED-US-004.1 — Declare drug allergies
1. The allergy question lists the condition's platform medications as selectable options and allows other allergies to be typed.
2. A "No known drug allergies" option is available.
3. The patient cannot continue until at least one allergy or "No known drug allergies" is chosen; the message is "Tell us about any drug allergies, or choose No known drug allergies."
4. A declared allergy greys out the matching medication options (see EPIC-MED-US-005).
5. [Needs Clarification — the allergy prompt wording come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-MED-US-004.2 — Declare current medications
1. The patient can enter current medications or choose "No current medications".
2. Allergies and current medications are saved to the patient profile and shown to the Physician on the visit.

AC-EPIC-MED-US-004.3 — Returning patient confirms or updates
1. A returning patient sees the previously saved allergies and current medications pre-filled.
2. The question shows: "(For returning patients: Please review and update your previously provided allergy information as needed.)"
3. The patient can confirm the saved lists or change them; changes are saved to the profile and earlier values are kept in the history.
4. [Needs Clarification — should the reaction type be captured for each allergy (an unknown reaction stays flagged for the Physician), or the allergen only?]

**After:**

AC-EPIC-MED-US-004.1 — Declare drug allergies
1. The allergy question lists the condition's platform medications as options the patient can select.
2. The patient can type other allergies.
3. A "No known drug allergies" option is available.
4. The patient cannot continue until at least one allergy or "No known drug allergies" is chosen.
5. If nothing is chosen, the message is "Tell us about any drug allergies, or choose No known drug allergies."
6. A declared allergy greys out the matching medication options (see EPIC-MED-US-005).
7. [Needs Clarification — the allergy prompt wording comes from the Thinkitive SRS only. Confirm with Dr. Perez.]

AC-EPIC-MED-US-004.2 — Declare current medications
1. The patient can enter current medications or choose "No current medications".
2. Allergies and current medications are saved to the patient profile.
3. The Physician sees the allergies and current medications on the visit.

AC-EPIC-MED-US-004.3 — Returning patient confirms or updates
1. A returning patient sees the previously saved allergies and current medications pre-filled.
2. The question shows: "(For returning patients: Please review and update your previously provided allergy information as needed.)"
3. The patient can confirm the saved lists or change them.
4. Changes are saved to the profile.
5. Earlier values are kept in the history.
6. [Needs Clarification — should the reaction type be captured for each allergy (an unknown reaction stays flagged for the Physician), or only the allergen?]

### Patient Portal R70 EPIC-MED-US-005 (userStory)

**Before:**

As a Patient, I should be able to see medications ruled out by my allergies, pregnancy/breastfeeding or other intake answers grayed out with a short reason, so that I understand why I cannot choose them.

**After:**

As a Patient, I should be able to see which medications my allergies, pregnancy/breastfeeding or other intake answers rule out, so that I understand why I cannot choose them. These medications are grayed out with a short reason.

### Patient Portal R70 EPIC-MED-US-005 (acceptanceCriteria)

**Before:**

AC-EPIC-MED-US-005.1 — Allergy rules out an option
1. Every medication contraindicated by a reported allergy is shown grayed out and cannot be selected.
2. The grayed option stays visible in the list; it is not hidden or removed.
3. The grayed option shows a short reason, e.g. "Not available: you reported a sulfa drugs allergy."
4. A summary line shows how many options are unavailable, e.g. "2 options are unavailable based on your answers".
5. [Needs Clarification — the unavailable-option messages come from the Thinkitive SRS and prototype UI only; confirm with Dr. Perez]

AC-EPIC-MED-US-005.2 — Pregnancy or breastfeeding rules out an option
1. Where the condition remains treatable, options unsafe in pregnancy or breastfeeding are grayed out with a reason and safe options stay selectable.
2. Where every option for the condition is unsafe, the answer is handled as defined for that condition in the CIF (hard stop) and no option list is shown.
3. [Needs Clarification — the pregnancy gray-out list exists only in the UTI HTML; Dr. Perez is adding it to the CIF document. Which medications gray out per condition?]
4. [Needs Clarification — Requirements Summary and 11-02 call: pregnancy grays out unsafe options; SRS US-4.4 and the prototypes: pregnancy does not gray out (it is a red flag). Confirm pregnancy gray-out applies.]

AC-EPIC-MED-US-005.3 — Other intake answers
1. Gray-out rules are read from configuration per medication (allergy, pregnancy, breastfeeding and other configured triggers), not hard-coded per form (rule setup is EPIC-CFG-US-011).
2. [Needs Clarification — Requirements Summary: ruled-out options are never hidden; CIF Flight Anxiety pp. 116–117 ("Propranolol should not appear in treatment option") and PRD §6.5 hide the drug. Gray out or hide for these flags?]

**After:**

AC-EPIC-MED-US-005.1 — Allergy rules out an option
1. Every medication contraindicated by a reported allergy is shown grayed out.
2. A grayed option cannot be selected.
3. The grayed option stays visible in the list. It is not hidden or removed.
4. The grayed option shows a short reason, e.g. "Not available: you reported a sulfa drugs allergy."
5. A summary line shows how many options are unavailable, e.g. "2 options are unavailable based on your answers".
6. [Needs Clarification — the unavailable-option messages come from the Thinkitive SRS and prototype UI only. Confirm with Dr. Perez.]

AC-EPIC-MED-US-005.2 — Pregnancy or breastfeeding rules out an option
1. Where the condition can still be treated, options unsafe in pregnancy or breastfeeding are grayed out with a reason.
2. In that case, safe options stay selectable.
3. Where every option for the condition is unsafe, the answer is handled as defined for that condition in the CIF (hard stop).
4. In that case, no option list is shown.
5. [Needs Clarification — the pregnancy gray-out list exists only in the UTI HTML. Dr. Perez is adding it to the CIF document. Which medications gray out per condition?]
6. [Needs Clarification — Requirements Summary and 11-02 call: pregnancy grays out unsafe options. SRS US-4.4 and the prototypes: pregnancy does not gray out (it is a red flag). Confirm pregnancy gray-out applies.]

AC-EPIC-MED-US-005.3 — Other intake answers
1. Gray-out rules are read from configuration per medication (allergy, pregnancy, breastfeeding and other configured triggers).
2. Gray-out rules are not hard-coded per form (rule setup is EPIC-CFG-US-011).
3. [Needs Clarification — Requirements Summary: ruled-out options are never hidden. CIF Flight Anxiety pp. 116–117 ("Propranolol should not appear in treatment option") and PRD §6.5 hide the drug. Gray out or hide for these flags?]

### Patient Portal R71 EPIC-MED-US-007 (userStory)

**Before:**

As a Patient, I should be able to add optional additional therapy where configured during treatment selection, so that I can manage symptoms while the main medication works.

**After:**

As a Patient, I should be able to add an optional additional therapy during treatment selection, where one is configured, so that I can manage symptoms while the main medication works.

### Patient Portal R71 EPIC-MED-US-007 (acceptanceCriteria)

**Before:**

AC-EPIC-MED-US-007.1 — Offer configured additional therapy
1. Additional therapy options appear only for conditions where they are configured (e.g. Pyridium or a yeast-infection treatment with a UTI antibiotic).
2. Each additional therapy option shows its name, purpose and directions.
3. Additional therapy is optional; the patient can continue without adding any.
4. Additional therapy follows the same gray-out rules as main options (see EPIC-MED-US-005).

AC-EPIC-MED-US-007.2 — Selection and limits
1. A selected additional therapy is saved with the treatment preference and shown to the Physician as patient-selected.
2. The Physician decides whether to prescribe the additional therapy; it is a second prescription on the same visit.
3. [Needs Clarification — maximum number of add-ons: Requirements Summary "maximum one add-on"; SRS "max as configured"; EMR Dev Spec allows up to two prescriptions per visit.]

AC-EPIC-MED-US-007.3 — When the add-on is offered
1. [Needs Clarification — Requirements Summary §7: bundles are "post-approval only… never shown during clinical questions", and their launch scope is unconfirmed; 2026-08-23 call and SRS: add-on is chosen in the treatment step during intake. Which applies?]

**After:**

AC-EPIC-MED-US-007.1 — Offer configured additional therapy
1. Additional therapy options appear only for conditions where they are configured (e.g. Pyridium or a yeast-infection treatment with a UTI antibiotic).
2. Each additional therapy option shows its name, purpose and directions.
3. Additional therapy is optional.
4. The patient can continue without adding any additional therapy.
5. Additional therapy follows the same gray-out rules as main options (see EPIC-MED-US-005).

AC-EPIC-MED-US-007.2 — Selection and limits
1. A selected additional therapy is saved with the treatment preference.
2. The Physician sees it as patient-selected.
3. The Physician decides whether to prescribe the additional therapy.
4. The additional therapy is a second prescription on the same visit.
5. [Needs Clarification — maximum number of add-ons: Requirements Summary "maximum one add-on"; SRS "max as configured"; EMR Dev Spec allows up to two prescriptions per visit.]

AC-EPIC-MED-US-007.3 — When the add-on is offered
1. [Needs Clarification — Requirements Summary §7 says bundles are "post-approval only… never shown during clinical questions", and their launch scope is unconfirmed. The 2026-08-23 call and the SRS say the add-on is chosen in the treatment step during intake. Which applies?]

### Patient Portal R72 EPIC-MED-US-008 (userStory)

**Before:**

As a Patient whose answers rule out every medication for my condition, I should be told before I give ID, pharmacy or card details that Ecura cannot treat me online and what care to seek, and be able to go back and correct an answer, so that I am not charged and do not submit a visit that will be declined.

**After:**

As a Patient whose answers rule out every medication for my condition, I should be able to learn that Ecura cannot treat me online before I give ID, pharmacy or card details, so that I am not charged and do not submit a visit that will be declined. I am told what care to seek. I can go back and correct an answer.

### Patient Portal R74 EPIC-FUL-US-005 (acceptanceCriteria)

**Before:**

AC-EPIC-FUL-US-005.1 — Placement
1. [Needs Clarification — placement conflicts: the story and SRS (citing a 28-Oct email from Dr. Perez) put consents before "Submit questionnaire"; the 2026-10-29 call put them "right before the payment"; the 2026-10-26 order was ID + selfie → pharmacy → payment → confirmation checkboxes → submit visit.]
2. The submit button on the consent step is disabled until every required statement is ticked; trying to continue shows "Please agree to the required statements to continue."
3. [Needs Clarification — "Please agree to the required statements to continue." come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-FUL-US-005.2 — Required statements
1. Under "Please confirm before submitting" the patient must tick all of: "I confirm my answers are accurate"; "I understand this is not for emergency care"; "I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older."; "I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings."; "I understand my clinician may adjust my treatment".
2. Each legal consent (e.g. payment policy, condition forms) is a checkbox with a link that opens the form for reading.
3. [Needs Clarification — the legal consent forms are pending from Dr. Perez's lawyers (A20); placeholders are used until they arrive. Confirm the final list, wording and whether a single agree-to-all control is allowed (10-26 stepper) when the CIF says "Required to select all".]
4. [Needs Clarification — the prior-authorization policy must be disclosed ("Our patients are informed of this policy at registration"); confirm its wording and that it belongs on this step.]

AC-EPIC-FUL-US-005.3 — SMS consent
1. An optional SMS consent asks whether the patient wants texts; it is unticked by default.
2. No SMS is sent to a patient who has not given SMS consent; email notices are still sent.
3. Changing SMS consent later is covered by EPIC-NOTIF-US-006.
4. [Needs Clarification — where the optional SMS consent is collected (consent step here; unknown in EPIC-NOTIF-US-006)]

AC-EPIC-FUL-US-005.4 — Consent record
1. Each accepted consent is stored with its document version, date and time.
2. Accepted consents appear in Account > Consents (EPIC-PORTAL-US-009).

**After:**

AC-EPIC-FUL-US-005.1 — Placement
1. [Needs Clarification — placement conflicts. The story and SRS (citing a 28-Oct email from Dr. Perez) put consents before "Submit questionnaire". The 2026-10-29 call put them "right before the payment". The 2026-10-26 order was ID + selfie → pharmacy → payment → confirmation checkboxes → submit visit.]
2. The submit button on the consent step is disabled until every required statement is ticked.
3. Trying to continue shows "Please agree to the required statements to continue."
4. [Needs Clarification — "Please agree to the required statements to continue." comes from the Thinkitive SRS only. Confirm with Dr. Perez.]

AC-EPIC-FUL-US-005.2 — Required statements
1. Under "Please confirm before submitting" the patient must tick all of: "I confirm my answers are accurate"; "I understand this is not for emergency care"; "I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older."; "I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings."; "I understand my clinician may adjust my treatment".
2. Each legal consent (e.g. payment policy, condition forms) is a checkbox.
3. Each legal consent checkbox has a link that opens the form for reading.
4. [Needs Clarification — the legal consent forms are pending from Dr. Perez's lawyers (A20). Placeholders are used until they arrive. Confirm the final list and wording. Confirm whether a single agree-to-all control is allowed (10-26 stepper) when the CIF says "Required to select all".]
5. [Needs Clarification — the prior-authorization policy must be disclosed ("Our patients are informed of this policy at registration"). Confirm its wording and that it belongs on this step.]

AC-EPIC-FUL-US-005.3 — SMS consent
1. An optional SMS consent asks whether the patient wants texts.
2. The SMS consent is unticked by default.
3. No SMS is sent to a patient who has not given SMS consent.
4. Email notices are still sent to that patient.
5. Changing SMS consent later is covered by EPIC-NOTIF-US-006.
6. [Needs Clarification — where is the optional SMS consent collected? (Consent step here; unknown in EPIC-NOTIF-US-006.)]

AC-EPIC-FUL-US-005.4 — Consent record
1. Each accepted consent is stored with its document version, date and time.
2. Accepted consents appear in Account > Consents (EPIC-PORTAL-US-009).

### Patient Portal R75 EPIC-FUL-US-006 (acceptanceCriteria)

**Before:**

AC-EPIC-FUL-US-006.1 — Review summary
1. Before submit, the patient sees the condition, treatment preference (chosen medication or "let my physician choose"), pharmacy, card (last 4 digits only) and price.
2. The price shows the visit price for the visit type ($39.99 for a new visit), charged only if the Physician approves; when a work or school note add-on is chosen, its charge is added to the total shown (EPIC-INTAKE-US-011).
3. Health answers cannot be edited here once the questionnaire was submitted.
4. [Needs Clarification — whether the patient can go back from the review to change pharmacy or card, and the final screen order (card capture point, MOM 11-02 O3).]
5. [Needs Clarification — refill visit price: $49.99 in the Requirements Summary vs $39.99 in the Dev Spec and design]

AC-EPIC-FUL-US-006.2 — Submit the visit
1. Submit is blocked while any earlier step is unfinished, with a message naming the unfinished step
2. On submit the visit appears in the Physician's queue straight away and the card is not charged.
3. The patient sees the submission confirmation (EPIC-PORTAL-US-008); its wording never says the visit is "accepted" or "approved".
4. The patient can message about the visit from submission onward (Structured Messaging stories).
5. [Needs Clarification — the blocking-message wording and the step names come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-FUL-US-006.3 — Submission email
1. A visit submitted during review hours triggers template B1 ("We've received your visit for {condition_name}. A board-certified physician will review it, typically within 2 hours.").
2. A visit submitted outside review hours triggers A2, and on a closed day A3 (see EPIC-INTAKE-US-019).
3. [Needs Clarification — review hours days are not confirmed (7am to 1am ET; MOM 11-02 O8).]

**After:**

AC-EPIC-FUL-US-006.1 — Review summary
1. Before submit, the patient sees the condition, treatment preference (chosen medication or "let my physician choose"), pharmacy, card (last 4 digits only) and price.
2. The price shows the visit price for the visit type ($39.99 for a new visit).
3. The visit is charged only if the Physician approves.
4. When a work or school note add-on is chosen, its charge is added to the total shown (EPIC-INTAKE-US-011).
5. Health answers cannot be edited here once the questionnaire is submitted.
6. [Needs Clarification — can the patient go back from the review to change pharmacy or card? What is the final screen order (card capture point, MOM 11-02 O3)?]
7. [Needs Clarification — refill visit price: $49.99 in the Requirements Summary vs $39.99 in the Dev Spec and design]

AC-EPIC-FUL-US-006.2 — Submit the visit
1. Submit is blocked while any earlier step is unfinished.
2. The blocking message names the unfinished step.
3. On submit, the visit appears in the Physician's queue straight away.
4. On submit, the card is not charged.
5. The patient sees the submission confirmation (EPIC-PORTAL-US-008).
6. The confirmation wording never says the visit is "accepted" or "approved".
7. The patient can message about the visit from submission onward (Structured Messaging stories).
8. [Needs Clarification — the blocking-message wording and the step names come from the Thinkitive SRS only. Confirm with Dr. Perez.]

AC-EPIC-FUL-US-006.3 — Submission email
1. A visit submitted during review hours triggers template B1 ("We've received your visit for {condition_name}. A board-certified physician will review it, typically within 2 hours.").
2. A visit submitted outside review hours triggers A2.
3. A visit submitted on a closed day triggers A3 (see EPIC-INTAKE-US-019).
4. [Needs Clarification — the review hours days are not confirmed (7am to 1am ET; MOM 11-02 O8).]

### Patient Portal R77 EPIC-MSG-US-007 (userStory)

**Before:**

As a Patient, I should be able to send a message about a visit within its 7-day messaging window by choosing a topic and reason, such as a records request, with an optional short detail of up to 300 characters and no free-text field to the Physician, and be told when the window has closed, so that I get the right help quickly.

**After:**

As a Patient, I should be able to send a message about a visit within its 7-day messaging window, so that I get the right help quickly. I choose a topic and a reason, such as a records request. I can add an optional short detail of up to 300 characters. There is no free-text field to the Physician. I am told when the window has closed.

### Patient Portal R77 EPIC-MSG-US-007 (acceptanceCriteria)

**Before:**

AC-EPIC-MSG-US-007.1 — Structured compose flow
1. The patient composes a message by choosing a visit, then a topic, then a sub-option/reason, then an optional detail, then reviews and sends.
2. There is no free-text message box; the detail field is optional and limited to 300 characters.
3. The detail counter turns amber at 100 characters remaining and red at 50 remaining; input beyond 300 characters is blocked.
4. A message cannot be sent without a topic and reason.
5. [Needs Clarification — the final topic and sub-option list: the EMR Dev Spec names 5 topic categories; the 27-Oct templates add sub-options such as "Update my medications", "Billing problem", "Cancel my visit", "Need a different medication" and "Send my records"; the 10-29 call said the templates are "to be shortlisted".]

AC-EPIC-MSG-US-007.2 — Visit-specific messages
1. Every message is linked to one visit; there is no general message outside a visit.
2. A message about a new or unrelated condition gets the reply directing the patient to start a new visit ({conditions_link}).
3. A records request ("Send my records") is sent as a structured reason linked to the visit; a request for a copy of the visit summary gets the reply pointing to the portal, where it can be downloaded or printed.
4. Routing and replies per topic follow EPIC-MSG-US-011; emergency selections follow EPIC-MSG-US-010.

AC-EPIC-MSG-US-007.3 — Messaging window
1. The patient can message about a visit while it is under review.
2. After the 7-day window ends (and no other visit is in review), the new-message option for that visit is disabled.
3. When the window has closed, the messages screen shows a disclaimer recommending in-person follow-up if symptoms continue or more help is needed.
4. [Needs Clarification — the 7-day start point: 2026-10-26 says 7 days from visit approval; 2026-10-29 says messaging opens at submission of payment and questionnaire "for up to one week" (10-29 O2).]

AC-EPIC-MSG-US-007.4 — Confirmation after sending
1. A message sent outside review hours that goes to the physician queue receives the after-hours reply (A1) with {review_hours} and {reopen_time}.
2. A message sent on a day marked closed receives the closed-day reply (A3).
3. No reply to the patient shows a fixed time promise; physician-review replies use {review_eta}.
4. [Needs Clarification — review-time target for follow-up messages is "[to be decided]".]

**After:**

AC-EPIC-MSG-US-007.1 — Structured compose flow
1. The patient builds a message in this order: choose a visit, choose a topic, choose a sub-option/reason, add an optional detail, review, then send.
2. There is no free-text message box.
3. The detail field is optional.
4. The detail field allows up to 300 characters.
5. The detail counter turns amber when 100 characters remain.
6. The detail counter turns red when 50 characters remain.
7. Typing beyond 300 characters is blocked.
8. A message cannot be sent without a topic and a reason.
9. [Needs Clarification — the final topic and sub-option list: the EMR Dev Spec names 5 topic categories; the 27-Oct templates add sub-options such as "Update my medications", "Billing problem", "Cancel my visit", "Need a different medication" and "Send my records"; the 10-29 call said the templates are "to be shortlisted".]

AC-EPIC-MSG-US-007.2 — Visit-specific messages
1. Every message is linked to one visit.
2. There is no general message outside a visit.
3. A message about a new or unrelated condition gets the reply that tells the patient to start a new visit ({conditions_link}).
4. A records request ("Send my records") is sent as a structured reason linked to the visit.
5. A request for a copy of the visit summary gets the reply that points to the portal, where the summary can be downloaded or printed.
6. Routing and replies for each topic follow EPIC-MSG-US-011.
7. Emergency selections follow EPIC-MSG-US-010.

AC-EPIC-MSG-US-007.3 — Messaging window
1. The patient can message about a visit while it is under review.
2. After the 7-day window ends (and no other visit is in review), the new-message option for that visit is disabled.
3. When the window has closed, the messages screen shows a disclaimer. The disclaimer recommends in-person follow-up if symptoms continue or more help is needed.
4. [Needs Clarification — the 7-day start point: 2026-10-26 says 7 days from visit approval; 2026-10-29 says messaging opens at submission of payment and questionnaire "for up to one week" (10-29 O2).]

AC-EPIC-MSG-US-007.4 — Confirmation after sending
1. A message sent outside review hours that goes to the physician queue gets the after-hours reply (A1), with {review_hours} and {reopen_time}.
2. A message sent on a day marked closed gets the closed-day reply (A3).
3. No reply to the patient shows a fixed time promise.
4. Physician-review replies use {review_eta}.
5. [Needs Clarification — the review-time target for follow-up messages is "[to be decided]".]

### Patient Portal R78 EPIC-MSG-US-008 (userStory)

**Before:**

As a Patient, I should be able to work a structured message inbox with templated responses and locked threads so that a solo practice can absorb patient communication

**After:**

As a Patient, I should be able to use a structured message inbox with templated responses and locked threads, so that a solo practice can handle patient communication.

### Patient Portal R79 EPIC-MSG-US-009 (userStory)

**Before:**

As a Patient, I should be able to search and filter my messages, read replies, mark a thread resolved and reopen a concern that was not solved within the messaging window, so that I can still get help in a structured way.

**After:**

As a Patient, I should be able to search and filter my messages, read replies, mark a thread resolved, and reopen a concern that was not solved, within the messaging window, so that I can still get help in a structured way.

### Patient Portal R79 EPIC-MSG-US-009 (acceptanceCriteria)

**Before:**

AC-EPIC-MSG-US-009.1 — Message list, search and filters
1. The Messages page lists all the patient's message threads with their visit.
2. The patient can filter threads by All, Waiting on reply and Answered.
3. The patient can search threads.
4. [Needs Clarification — which fields search matches (visit, condition, topic, reference number)?]

AC-EPIC-MSG-US-009.2 — Read replies
1. Opening a thread shows the patient's message, the auto-response or holding message, and any Physician reply, with the visit context.
2. No reply shown to the patient contains an unfilled {variable} placeholder.

AC-EPIC-MSG-US-009.3 — Mark resolved
1. The patient can mark a thread resolved.
2. A holding message alone does not resolve a physician-review item; it stays in the physician queue until handled.

AC-EPIC-MSG-US-009.4 — Reopen or start a new visit
1. After a reply, the patient's onward options are "Start a new visit" and "This did not answer my question".
2. "This did not answer my question" opens a structured reason selector with four options and no free text.
3. Three of the reasons escalate the concern to the physician queue with an ESC- reference number; the fourth starts a new intake.
4. Reopening is available only within the visit's messaging window (see EPIC-MSG-US-007).
5. [Needs Clarification — the four reason options are not listed in any source.]

**After:**

AC-EPIC-MSG-US-009.1 — Message list, search and filters
1. The Messages page lists all of the patient's message threads, each with its visit.
2. The patient can filter threads by All, Waiting on reply and Answered.
3. The patient can search threads.
4. [Needs Clarification — which fields search matches (visit, condition, topic, reference number)?]

AC-EPIC-MSG-US-009.2 — Read replies
1. Opening a thread shows the patient's message, the auto-response or holding message, any Physician reply, and the visit context.
2. No reply shown to the patient contains an unfilled {variable} placeholder.

AC-EPIC-MSG-US-009.3 — Mark resolved
1. The patient can mark a thread resolved.
2. A holding message alone does not resolve a physician-review item.
3. A physician-review item stays in the physician queue until it is handled.

AC-EPIC-MSG-US-009.4 — Reopen or start a new visit
1. After a reply, the patient has two next options: "Start a new visit" and "This did not answer my question".
2. "This did not answer my question" opens a structured reason selector.
3. The reason selector has four options and no free text.
4. Three of the reasons send the concern to the physician queue with an ESC- reference number.
5. The fourth reason starts a new intake.
6. Reopening is available only within the visit's messaging window (see EPIC-MSG-US-007).
7. [Needs Clarification — the four reason options are not listed in any source.]

### Patient Portal R80 EPIC-MSG-US-010 (userStory)

**Before:**

As a Patient, I should be able to see a full-screen 911 alert, or the 988 line for thoughts of self-harm, when I select a serious symptom in a message, so that I get help right away instead of waiting for a reply.

**After:**

As a Patient, I should be able to see a full-screen 911 alert when I select a serious symptom in a message, or the 988 line when I select thoughts of self-harm, so that I get help right away instead of waiting for a reply.

### Patient Portal R80 EPIC-MSG-US-010 (acceptanceCriteria)

**Before:**

AC-EPIC-MSG-US-010.1 — Emergency symptom shows the 911 screen
1. Selecting an emergency symptom (trouble breathing, swelling, yellowing of skin or eyes, or a condition-specific emergency trigger) immediately shows a full-screen alert instead of sending a message.
2. The alert headline is "Seek emergency care now" and the body is "The symptom you selected may indicate a serious allergic reaction or medical emergency. Please call 911 or go to your nearest emergency room immediately. Do not wait."
3. The alert shows "Call 911 now" and "I am not in an emergency — go back".
4. Condition-specific emergency screens use their own wording from the Messaging System Reference (e.g. UTI kidney symptoms, shingles near the eye).
5. Emergency symptoms are checked before any other routing.

AC-EPIC-MSG-US-010.2 — Self-harm shows the 988 line
1. Selecting thoughts of self-harm shows: "If you are having thoughts of harming yourself, please reach out right now. Call or text 988 (Suicide and Crisis Lifeline) — available 24 hours a day. You can also go to your nearest emergency room or call 911."
2. The screen shows "Call 988", "Text 988" and "Find nearest ER", and the line "You are not alone. Help is available right now."

AC-EPIC-MSG-US-010.3 — No message sent; event recorded
1. No message is sent to the patient or the queue when the alert is shown.
2. The 911 emergency stop is recorded in the visit record and flagged on the physician dashboard for the next review (EPIC-MSG-US-012); it does not page the Physician.
3. [Needs Clarification — does the same logging and flag apply to the 988 self-harm stop?]

**After:**

AC-EPIC-MSG-US-010.1 — Emergency symptom shows the 911 screen
1. Selecting an emergency symptom shows a full-screen alert right away, instead of sending a message.
2. Emergency symptoms are: trouble breathing, swelling, yellowing of skin or eyes, or a condition-specific emergency trigger.
3. The alert headline is "Seek emergency care now".
4. The alert body is "The symptom you selected may indicate a serious allergic reaction or medical emergency. Please call 911 or go to your nearest emergency room immediately. Do not wait."
5. The alert shows "Call 911 now" and "I am not in an emergency — go back".
6. Condition-specific emergency screens use their own wording from the Messaging System Reference (e.g. UTI kidney symptoms, shingles near the eye).
7. Emergency symptoms are checked before any other routing.

AC-EPIC-MSG-US-010.2 — Self-harm shows the 988 line
1. Selecting thoughts of self-harm shows: "If you are having thoughts of harming yourself, please reach out right now. Call or text 988 (Suicide and Crisis Lifeline) — available 24 hours a day. You can also go to your nearest emergency room or call 911."
2. The screen shows "Call 988", "Text 988" and "Find nearest ER".
3. The screen shows the line "You are not alone. Help is available right now."

AC-EPIC-MSG-US-010.3 — No message sent; event recorded
1. When the alert is shown, no message is sent to the patient or the queue.
2. The 911 emergency stop is recorded in the visit record.
3. The 911 emergency stop is flagged on the physician dashboard for the next review (EPIC-MSG-US-012).
4. The 911 emergency stop does not page the Physician.
5. [Needs Clarification — does the same logging and flag apply to the 988 self-harm stop?]

### Patient Portal R81 EPIC-MSG-US-014 (userStory)

**Before:**

As a Patient, I should be able to see that messaging for a visit has closed 7 days after approval, with advice to start a new visit or see someone in person, so that I know where to go for further care.

**After:**

As a Patient, I should be able to see that messaging for a visit has closed 7 days after approval, with advice to start a new visit or see someone in person, so that I know where to go for more care.

### Patient Portal R82 EPIC-MSG-US-019 (userStory)

**Before:**

As a Patient, I should be able to report a medication I did not list or have started since my visit, and ask for my records to be sent to another clinician, through message sub-options, so that the Physician reviews the change and records requests are handled.

**After:**

As a Patient, I should be able to use message sub-options to report a medication I did not list or have started since my visit, and to ask for my records to be sent to another clinician, so that the Physician reviews the change and my records request is handled.

### Patient Portal R84 EPIC-PAY-US-005 (acceptanceCriteria)

**Before:**

AC-EPIC-PAY-US-005.1 — Save the card during the visit
1. After screening passes, the visit flow collects credit or debit card details and saves them to the patient account.
2. Saving the card does not charge it.
3. A patient whose answers lead to a hard stop or red-flag referral is not asked for card details.
4. [Needs Clarification — card capture point and screen order: 11-02 says a payment option before questionnaire submission was "removed", while the work-note flow in the same call still collects the card before the waiting screen (11-02 O3).]
5. [Needs Clarification — EMR Dev Spec creates a Stripe PaymentIntent at submission with status requires_capture (an authorization hold); the 10-29 call and SRS say the card is saved, not charged, with no pre-authorization hold. Hold or no hold?]

AC-EPIC-PAY-US-005.2 — Charge only on approval
1. The saved card is charged the visit price ($39.99 for a new visit) when the Physician approves the visit.
2. No charge is made for visits that are not approved, referred, or expired.
3. The prescription is sent to the pharmacy only after the charge succeeds (failure handling is EPIC-PAY-US-010).
4. The patient is told before paying that they "won't be charged unless your physician approves your visit".
5. [Needs Clarification — payment vendor: Stripe is the client's first choice; final decision pending (11-02 O1).]
6. [Needs Clarification — refill visit price: $49.99 in the Requirements Summary vs $39.99 in the Dev Spec and design]

**After:**

AC-EPIC-PAY-US-005.1 — Save the card during the visit
1. After screening passes, the visit flow asks for credit or debit card details.
2. The card is saved to the patient account.
3. Saving the card does not charge it.
4. A patient whose answers lead to a hard stop or red-flag referral is not asked for card details.
5. [Needs Clarification — card capture point and screen order: 11-02 says a payment option before questionnaire submission was "removed", while the work-note flow in the same call still collects the card before the waiting screen (11-02 O3).]
6. [Needs Clarification — the EMR Dev Spec creates a Stripe PaymentIntent at submission with status requires_capture (an authorization hold). The 10-29 call and SRS say the card is saved, not charged, with no pre-authorization hold. Hold or no hold?]

AC-EPIC-PAY-US-005.2 — Charge only on approval
1. When the Physician approves the visit, the saved card is charged the visit price ($39.99 for a new visit).
2. No charge is made for visits that are not approved, referred, or expired.
3. The prescription is sent to the pharmacy only after the charge succeeds (failure handling is EPIC-PAY-US-010).
4. Before paying, the patient is told they "won't be charged unless your physician approves your visit".
5. [Needs Clarification — payment vendor: Stripe is the client's first choice; final decision pending (11-02 O1).]
6. [Needs Clarification — refill visit price: $49.99 in the Requirements Summary vs $39.99 in the Dev Spec and design]

### Patient Portal R86 EPIC-PAY-US-007 (acceptanceCriteria)

**Before:**

AC-EPIC-PAY-US-007.1 — Payment history
1. The Payments page lists every visit's payment, including declined and referred visits shown at $0 charged.
2. Each entry shows date, amount, payment status and card used.
3. A refunded payment shows the status Refunded.
4. The patient can filter by All, Charged, Not charged yet and No charge, and can search payments.

AC-EPIC-PAY-US-007.2 — Receipt content
1. Each payment entry has a downloadable receipt, generated automatically.
2. The receipt shows the Ecura Health business name, transaction ID, date, patient name, service description, itemized charges, total paid, payment status, and refund information when applicable.
3. The service description reads "Telemedicine Consultation"; the receipt never shows the patient's condition or diagnosis.
4. [Needs Clarification — the payments list and search include the visit/condition and medication, while the receipt must not show the condition; may the list show them (DP 60)?]
5. [Needs Clarification — is a receipt produced for $0 visits, or only a $0 history entry?]

**After:**

AC-EPIC-PAY-US-007.1 — Payment history
1. The Payments page lists the payment for every visit.
2. Declined and referred visits are listed with $0 charged.
3. Each entry shows date, amount, payment status and card used.
4. A refunded payment shows the status Refunded.
5. The patient can filter by All, Charged, Not charged yet and No charge.
6. The patient can search payments.

AC-EPIC-PAY-US-007.2 — Receipt content
1. Each payment entry has a receipt that the patient can download.
2. The receipt is generated automatically.
3. The receipt shows the Ecura Health business name, transaction ID, date, patient name, service description, itemized charges, total paid, payment status, and refund information when applicable.
4. The service description reads "Telemedicine Consultation".
5. The receipt never shows the patient's condition or diagnosis.
6. [Needs Clarification — the payments list and search include the visit/condition and medication, while the receipt must not show the condition; may the list show them (DP 60)?]
7. [Needs Clarification — is a receipt produced for $0 visits, or only a $0 history entry?]

### Patient Portal R87 EPIC-PAY-US-009 (acceptanceCriteria)

**Before:**

AC-EPIC-PAY-US-009.1 — Add a card
1. The Cards section of the account lets the patient add a credit or debit card.
2. Saved cards are shown by brand, last 4 digits and expiry only.
3. [Needs Clarification — the card details shown (brand, last 4, expiry) come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-PAY-US-009.2 — Set a default card
1. The patient can set one saved card as the default; only one card is the default at a time.
2. The default card is the one charged for the patient's next visits.

AC-EPIC-PAY-US-009.3 — Delete a card
1. The patient can delete a saved card.
2. Deleting the only card linked to an open visit is blocked with "This card is used for an open visit. Add another card first."
3. [Needs Clarification — if the patient deletes the default card while other cards remain, which card becomes the default?]
4. [Needs Clarification — "This card is used for an open visit. Add another card first." come from the Thinkitive SRS only; confirm with Dr. Perez]

**After:**

AC-EPIC-PAY-US-009.1 — Add a card
1. The Cards section of the account lets the patient add a credit or debit card.
2. Saved cards are shown by brand, last 4 digits and expiry only.
3. [Needs Clarification — the card details shown (brand, last 4, expiry) come from the Thinkitive SRS only; confirm with Dr. Perez]

AC-EPIC-PAY-US-009.2 — Set a default card
1. The patient can set one saved card as the default.
2. Only one card is the default at a time.
3. The default card is the one charged for the patient's next visits.

AC-EPIC-PAY-US-009.3 — Delete a card
1. The patient can delete a saved card.
2. If a card is the only card linked to an open visit, deleting it is blocked with "This card is used for an open visit. Add another card first."
3. [Needs Clarification — if the patient deletes the default card while other cards remain, which card becomes the default?]
4. [Needs Clarification — "This card is used for an open visit. Add another card first." comes from the Thinkitive SRS only; confirm with Dr. Perez]

### Patient Portal R88 EPIC-PAY-US-010 (userStory)

**Before:**

As a Patient, I should be able to be told when my payment fails that my prescription was not sent, and update my card or pay from my portal, so that my care is not blocked by a card problem.

**After:**

As a Patient, I should be able to get an alert when my payment fails, telling me my prescription was not sent, and then update my card or pay from my portal, so that a card problem does not block my care.

### Patient Portal R88 EPIC-PAY-US-010 (acceptanceCriteria)

**Before:**

AC-EPIC-PAY-US-010.1 — Failed payment holds the prescription
1. When the charge at approval fails, no prescription is sent to the pharmacy and none is shown to the patient as sent.
2. The patient receives an alert explaining that the prescription was not sent because the payment failed and asking them to update the payment method.
3. SMS alerts carry no health details and direct the patient to the portal (see EPIC-NOTIF-US-002).
4. [Needs Clarification — is the failed charge retried automatically before the patient is alerted (SRS assumes one retry)?]

AC-EPIC-PAY-US-010.2 — Recover the payment
1. On a payment decline the patient is shown a modal where they can change the payment method.
2. The patient can add a new card in the portal, after which the Physician can run the payment from the provider portal.
3. Alternatively, the patient can change the payment method and pay from the patient portal; the Physician is notified and then proceeds with the prescription.
4. Once payment succeeds, the prescription is sent and shown in the portal.
5. [Needs Clarification — how long a visit with a failed payment stays open before it closes, and its status meanwhile.]

**After:**

AC-EPIC-PAY-US-010.1 — Failed payment holds the prescription
1. When the charge at approval fails, no prescription is sent to the pharmacy.
2. When the charge fails, the patient is not shown any prescription as sent.
3. The patient gets an alert. It says the prescription was not sent because the payment failed, and asks the patient to update the payment method.
4. SMS alerts carry no health details.
5. SMS alerts direct the patient to the portal (see EPIC-NOTIF-US-002).
6. [Needs Clarification — is the failed charge retried automatically before the patient is alerted (SRS assumes one retry)?]

AC-EPIC-PAY-US-010.2 — Recover the payment
1. When a payment is declined, the patient sees a modal where they can change the payment method.
2. The patient can add a new card in the portal.
3. After the patient adds a new card, the Physician can run the payment from the provider portal.
4. Or, the patient can change the payment method and pay from the patient portal.
5. When the patient pays from the patient portal, the Physician is notified and then goes ahead with the prescription.
6. Once payment succeeds, the prescription is sent and shown in the portal.
7. [Needs Clarification — how long a visit with a failed payment stays open before it closes, and its status meanwhile.]

### Patient Portal R89 EPIC-PAY-US-011 (userStory)

**Before:**

As a Patient, I should be able to request a full refund from my visit in the portal within 48 hours of approval, choosing a reason such as a duplicate visit or a prescription not received at the pharmacy, so that I am not charged for care I did not receive.

**After:**

As a Patient, I should be able to request a full refund for my visit in the portal within 48 hours of approval, so that I am not charged for care I did not receive. I choose a reason, such as a duplicate visit or a prescription not received at the pharmacy.

### Patient Portal R89 EPIC-PAY-US-011 (acceptanceCriteria)

**Before:**

AC-EPIC-PAY-US-011.1 — Request refund from the visit
1. A charged visit shows a Request refund button.
2. The patient selects a reason, adds details and submits the request.
3. Reasons offered are duplicate visit and prescription / medication not received at the pharmacy; dissatisfaction with the medication is not offered as a refund reason.
4. The refund request is made from the visit in the portal, and the provider approves or declines it.
5. [Needs Clarification — other qualifying reasons: Questions Sheet also lists unresolved prescription transmission failures and other errors that prevent delivery; Dr. Perez to send further scenarios.]

AC-EPIC-PAY-US-011.2 — 48-hour window
1. The Request refund option is shown for 48 hours after the visit is approved, then hidden.
2. [Needs Clarification — confirm the 48 hours start at visit approval, and whether a duplicate-visit refund is also limited to 48 hours (11-02 O5).]

AC-EPIC-PAY-US-011.3 — Full amount and outcome
1. A refund is for the full amount charged.
2. The request is not refunded automatically; it waits for the provider to approve or decline it.
3. When a request is declined, the reviewer can message the patient.
4. An approved refund shows as Refunded in the patient's Payments and on the receipt (see EPIC-PAY-US-007).

**After:**

AC-EPIC-PAY-US-011.1 — Request refund from the visit
1. A charged visit shows a Request refund button.
2. The patient selects a reason, adds details and submits the request.
3. The reasons offered are: duplicate visit, and prescription / medication not received at the pharmacy.
4. Dissatisfaction with the medication is not offered as a refund reason.
5. The refund request is made from the visit in the portal.
6. The provider approves or declines the refund request.
7. [Needs Clarification — other qualifying reasons: Questions Sheet also lists unresolved prescription transmission failures and other errors that prevent delivery; Dr. Perez to send further scenarios.]

AC-EPIC-PAY-US-011.2 — 48-hour window
1. The Request refund option is shown for 48 hours after the visit is approved.
2. After 48 hours, the Request refund option is hidden.
3. [Needs Clarification — confirm the 48 hours start at visit approval, and whether a duplicate-visit refund is also limited to 48 hours (11-02 O5).]

AC-EPIC-PAY-US-011.3 — Full amount and outcome
1. A refund is for the full amount charged.
2. The request is not refunded automatically.
3. The request waits for the provider to approve or decline it.
4. When a request is declined, the reviewer can message the patient.
5. An approved refund shows as Refunded in the patient's Payments and on the receipt (see EPIC-PAY-US-007).

### Patient Portal R91 EPIC-PORTAL-US-001 (userStory)

**Before:**

As a Patient, I should be able to see my visit status (submitted, under review, clarification requested, approved, referred, not approved, closed – no patient response) my identity verification status and expected review time in real time, with an activity timeline of what has happened on the visit and an explanation of its pharmacy status, so that I know where my visit stands.

**After:**

As a Patient, I should be able to see my visit status, my identity verification status and the expected review time in real time, so that I know where my visit stands. Visit statuses are: submitted, under review, clarification requested, approved, referred, not approved, closed – no patient response. I can also see an activity timeline of what has happened on the visit and an explanation of its pharmacy status.

### Patient Portal R91 EPIC-PORTAL-US-001 (acceptanceCriteria)

**Before:**

AC-EPIC-PORTAL-US-001.1 — Live visit status
1. An open visit shows exactly one current status from: Submitted, Under review, Clarification requested, Approved, Referred, Not approved, Closed – No Patient Response.
2. The status changes in the portal without the patient signing out and in again when the Physician acts on the visit.
3. The same status label is used for one visit on the home tracker, the Visits list and Payments.
4. A visit that closes after 72 hours without a reply to a clarification shows "Closed – No Patient Response" and $0 charged.
5. [Needs Clarification — the auto-response template B7 calls this state "Visit expired" and also uses it when the patient "didn't complete required steps"; confirm one patient-facing label and whether an unreviewed visit can also expire (expiry period is Dr. Perez's open item, DP 53).]

AC-EPIC-PORTAL-US-001.2 — Expected review time
1. While a visit is Submitted or Under review, the portal shows the expected review time.
2. A visit submitted during review hours shows "typically within 2 hours".
3. A visit submitted outside review hours or on a closed day shows the calculated {review_eta} / next opening ({reopen_time}) instead of the 2-hour promise.
4. [Needs Clarification — actual review hours and days: templates say 7am to 1am ET, but the hours and the days they apply are unconfirmed (MOM 11-02 O8; templates open item p2).]

AC-EPIC-PORTAL-US-001.3 — Activity timeline
1. The visit shows an activity timeline listing each event on the visit with its date and time (e.g. submitted, reviewed, clarification requested and answered, decision, prescription sent).
2. Events appear in the order they happened.
3. [Needs Clarification — the full list of timeline events is not defined by any client source (e.g. pharmacy change, payment failed, refund requested).]

AC-EPIC-PORTAL-US-001.4 — Pharmacy status explanation
1. After approval the visit shows the prescription's pharmacy status and the pharmacy it was sent to.
2. The pharmacy explanation states: "Pharmacies usually have prescriptions ready within a few hours, but timing varies, so you may want to call ahead."
3. If the payment fails at approval, the visit shows that the prescription was not sent and asks the patient to update the payment method (see EPIC-PAY stories for recovery).
4. [Needs Clarification — the list of pharmacy status values and their patient-facing explanations (SRS proposes Waiting for approval, Sent, Received by pharmacy, Failed, Cancelled).]

**After:**

AC-EPIC-PORTAL-US-001.1 — Live visit status
1. An open visit shows exactly one current status from: Submitted, Under review, Clarification requested, Approved, Referred, Not approved, Closed – No Patient Response.
2. When the Physician acts on the visit, the status changes in the portal without the patient signing out and in again.
3. One visit uses the same status label on the home tracker, the Visits list and Payments.
4. If a clarification gets no reply for 72 hours, the visit closes. It shows "Closed – No Patient Response" and $0 charged.
5. [Needs Clarification — the auto-response template B7 calls this state "Visit expired" and also uses it when the patient "didn't complete required steps"; confirm one patient-facing label and whether an unreviewed visit can also expire (expiry period is Dr. Perez's open item, DP 53).]

AC-EPIC-PORTAL-US-001.2 — Expected review time
1. While a visit is Submitted or Under review, the portal shows the expected review time.
2. A visit submitted during review hours shows "typically within 2 hours".
3. A visit submitted outside review hours or on a closed day does not show the 2-hour promise.
4. Instead, it shows the calculated {review_eta} / next opening ({reopen_time}).
5. [Needs Clarification — actual review hours and days: templates say 7am to 1am ET, but the hours and the days they apply are unconfirmed (MOM 11-02 O8; templates open item p2).]

AC-EPIC-PORTAL-US-001.3 — Activity timeline
1. The visit shows an activity timeline.
2. The timeline lists each event on the visit with its date and time (e.g. submitted, reviewed, clarification requested and answered, decision, prescription sent).
3. Events appear in the order they happened.
4. [Needs Clarification — the full list of timeline events is not defined by any client source (e.g. pharmacy change, payment failed, refund requested).]

AC-EPIC-PORTAL-US-001.4 — Pharmacy status explanation
1. After approval, the visit shows the prescription's pharmacy status.
2. After approval, the visit shows the pharmacy the prescription was sent to.
3. The pharmacy explanation states: "Pharmacies usually have prescriptions ready within a few hours, but timing varies, so you may want to call ahead."
4. If the payment fails at approval, the visit shows that the prescription was not sent.
5. In that case, the visit asks the patient to update the payment method (see EPIC-PAY stories for recovery).
6. [Needs Clarification — the list of pharmacy status values and their patient-facing explanations (SRS proposes Waiting for approval, Sent, Received by pharmacy, Failed, Cancelled).]

### Patient Portal R93 EPIC-PORTAL-US-008 (userStory)

**Before:**

As a Patient, I should be able to see a confirmation when I submit my visit, with my selected medication's information, how my prescription will reach my pharmacy and when the Physician will review it, so that I know what happens next.

**After:**

As a Patient, I should be able to see a confirmation when I submit my visit, so that I know what happens next. The confirmation shows my selected medication's information, how my prescription will reach my pharmacy, and when the Physician will review it.

### Patient Portal R93 EPIC-PORTAL-US-008 (acceptanceCriteria)

**Before:**

AC-EPIC-PORTAL-US-008.1 — Confirmation after submit
1. Submitting the visit opens a confirmation ("what happens next") screen stating the visit was submitted and is under review by the Physician.
2. The confirmation never says the visit is "accepted" or "approved".
3. The confirmation states "You won't be charged unless your physician approves your visit."
4. The visit appears in the patient's portal as Submitted / Under review (see EPIC-PORTAL-US-001).

AC-EPIC-PORTAL-US-008.2 — Review time on the confirmation
1. During review hours the confirmation says the physician will review it "typically within 2 hours".
2. Outside review hours the confirmation shows the {review_eta} and that the visit is in line for when review opens.
3. On a day marked closed, the confirmation shows the reopening time ({reopen_time}).

AC-EPIC-PORTAL-US-008.3 — Medication and pharmacy information
1. The confirmation shows the medication the patient selected, or that the Physician will choose when "let my physician choose" was picked.
2. The confirmation shows the selected pharmacy and that the prescription is sent electronically to it after approval.
3. If a work or school note was added, the confirmation shows it in the visit total (see EPIC-INTAKE stories for the note).
4. [Needs Clarification — which medication details the confirmation shows (name only, strength, directions?) and that the selection is a preference the Physician may change.]

AC-EPIC-PORTAL-US-008.4 — Confirmation message
1. A submission email is sent: B1 wording during review hours, A2 wording after hours, A3 wording on a closed day.
2. [Needs Clarification — whether Thinkitive's built visit-status emails or the Part B template wording is used (templates open item p2, DP 55).]

**After:**

AC-EPIC-PORTAL-US-008.1 — Confirmation after submit
1. Submitting the visit opens a confirmation ("what happens next") screen.
2. The screen says the visit was submitted and is under review by the Physician.
3. The confirmation never says the visit is "accepted" or "approved".
4. The confirmation states "You won't be charged unless your physician approves your visit."
5. The visit appears in the patient's portal as Submitted / Under review (see EPIC-PORTAL-US-001).

AC-EPIC-PORTAL-US-008.2 — Review time on the confirmation
1. During review hours, the confirmation says the physician will review it "typically within 2 hours".
2. Outside review hours, the confirmation shows the {review_eta} and says the visit is in line for when review opens.
3. On a day marked closed, the confirmation shows the reopening time ({reopen_time}).

AC-EPIC-PORTAL-US-008.3 — Medication and pharmacy information
1. The confirmation shows the medication the patient selected.
2. If the patient picked "let my physician choose", the confirmation says the Physician will choose.
3. The confirmation shows the selected pharmacy.
4. The confirmation says the prescription is sent electronically to that pharmacy after approval.
5. If a work or school note was added, the confirmation shows it in the visit total (see EPIC-INTAKE stories for the note).
6. [Needs Clarification — which medication details the confirmation shows (name only, strength, directions?) and that the selection is a preference the Physician may change.]

AC-EPIC-PORTAL-US-008.4 — Confirmation message
1. A submission email is sent.
2. The email uses B1 wording during review hours, A2 wording after hours, and A3 wording on a closed day.
3. [Needs Clarification — whether Thinkitive's built visit-status emails or the Part B template wording is used (templates open item p2, DP 55).]

### Patient Portal R94 EPIC-PORTAL-US-003 (acceptanceCriteria)

**Before:**

AC-EPIC-PORTAL-US-003.1 — Visit list content
1. Every visit is listed with condition, date, visit type (Acute or Refill) and outcome.
2. Outcomes use the patient-facing status labels listed in AC-EPIC-PORTAL-US-001.1, never internal status codes.
3. Declined and referred visits show $0 charged.
4. Hard-stopped encounters never appear in the list.
5. [Needs Clarification — the design shows "Visit type: New visit"; confirm Acute / Refill (and whether Work/School Note is a third type).]

AC-EPIC-PORTAL-US-003.2 — Filter and search
1. Selecting a quick filter above the list narrows it to visits with the selected outcome; selecting All shows every visit again.
2. Visits are listed newest first.
3. [Needs Clarification — the filter values (design: All, In progress, Treated, Not treated) and which fields search matches (condition, date, visit ID?); no client source defines search.]

AC-EPIC-PORTAL-US-003.3 — Open a past visit
1. Selecting a visit opens its details; an approved visit links to its after-visit summary (EPIC-PORTAL-US-004).
2. A referred or not-approved visit opens the referral page (EPIC-REF-US-002).

**After:**

AC-EPIC-PORTAL-US-003.1 — Visit list content
1. Every visit is listed with condition, date, visit type (Acute or Refill) and outcome.
2. Outcomes use the patient-facing status labels listed in AC-EPIC-PORTAL-US-001.1.
3. Outcomes never show internal status codes.
4. Declined and referred visits show $0 charged.
5. Hard-stopped encounters never appear in the list.
6. [Needs Clarification — the design shows "Visit type: New visit"; confirm Acute / Refill (and whether Work/School Note is a third type).]

AC-EPIC-PORTAL-US-003.2 — Filter and search
1. Quick filters are shown above the list.
2. Selecting a quick filter shows only visits with the selected outcome.
3. Selecting All shows every visit again.
4. Visits are listed newest first.
5. [Needs Clarification — the filter values (design: All, In progress, Treated, Not treated) and which fields search matches (condition, date, visit ID?); no client source defines search.]

AC-EPIC-PORTAL-US-003.3 — Open a past visit
1. Selecting a visit opens its details.
2. An approved visit links to its after-visit summary (EPIC-PORTAL-US-004).
3. A referred or not-approved visit opens the referral page (EPIC-REF-US-002).

### Patient Portal R95 EPIC-PORTAL-US-004 (userStory)

**Before:**

As a Patient, I should be able to view and download a condition-specific after-visit summary and read my care instructions and warning signs for each approved visit, so that I understand my treatment plan.

**After:**

As a Patient, I should be able to view and download a condition-specific after-visit summary for each approved visit, and read my care instructions and warning signs, so that I understand my treatment plan.

### Patient Portal R95 EPIC-PORTAL-US-004 (acceptanceCriteria)

**Before:**

AC-EPIC-PORTAL-US-004.1 — AVS availability
1. Every approved visit generates a condition-specific after-visit summary (AVS) on physician approval.
2. The AVS is viewable and downloadable as a PDF from the visit record.
3. The AVS can be printed from the portal.
4. The approval notification links to the visit summary (B2 "{visit_link}").
5. Visits that are not approved have no AVS.

AC-EPIC-PORTAL-US-004.2 — AVS content
1. The AVS shows the treatment plan, dosing instructions and signs to watch for.
2. The AVS shows care instructions and warning signs taken from the condition's CIF end-of-visit content, not rewritten text.
3. A refill (bridge) visit AVS states that the refill is a bridge prescription and not a transfer of care.
4. The AVS does not let the patient print or download the prescription itself.
5. [Needs Clarification — the full AVS field list: the template ecura-avs-template-generic.html is named in the Req Summary but is not in the repo.]

AC-EPIC-PORTAL-US-004.3 — Records request
1. A patient asking for their visit summary by message receives D7, pointing to the summary in the portal where it can be downloaded or printed.

**After:**

AC-EPIC-PORTAL-US-004.1 — AVS availability
1. When the Physician approves a visit, a condition-specific after-visit summary (AVS) is created.
2. The AVS can be viewed from the visit record.
3. The AVS can be downloaded as a PDF from the visit record.
4. The AVS can be printed from the portal.
5. The approval notification links to the visit summary (B2 "{visit_link}").
6. Visits that are not approved have no AVS.

AC-EPIC-PORTAL-US-004.2 — AVS content
1. The AVS shows the treatment plan, dosing instructions and signs to watch for.
2. The AVS shows care instructions and warning signs taken from the condition's CIF end-of-visit content.
3. This CIF text is used as written, not rewritten.
4. A refill (bridge) visit AVS states that the refill is a bridge prescription and not a transfer of care.
5. The AVS does not let the patient print or download the prescription itself.
6. [Needs Clarification — the full AVS field list: the template ecura-avs-template-generic.html is named in the Req Summary but is not in the repo.]

AC-EPIC-PORTAL-US-004.3 — Records request
1. A patient who asks for their visit summary by message gets the D7 reply.
2. D7 points to the summary in the portal, where it can be downloaded or printed.

### Patient Portal R97 EPIC-CLAR-US-001 (acceptanceCriteria)

**Before:**

AC-EPIC-CLAR-US-001.1 — Clarification request received
1. When the Physician requests clarification, the visit status becomes "Clarification requested".
2. The patient receives the B3 message containing the Physician's question ({physician_question}) and a link to reply in the portal.
3. Any SMS says only that the physician has a follow-up question and to log in to the portal; it contains no clinical detail.

AC-EPIC-CLAR-US-001.2 — Answer in the portal
1. The visit shows a new step in the patient's stepper for the clarification, numbered per question (e.g. "question one of three").
2. The patient types a reply to each question, clicks Next, and the replies are sent to the Physician.
3. After the reply is sent, the visit returns to the Physician's queue with a "clarification received" badge.
4. Optional detail fields are limited to 300 characters.
5. [Needs Clarification — whether the patient can attach a new photo to a clarification reply (SRS only).]

AC-EPIC-CLAR-US-001.3 — Reminders and closure
1. The 72-hour timer starts when the clarification request is sent.
2. A reminder is sent 24 hours after the request and a final reminder at 48 hours, stating the visit will close after 72 hours.
3. With no reply by 72 hours, the visit closes automatically as "Closed – No Patient Response", no prescription is issued and the patient is not charged.
4. On closure the patient receives the B7 message with a link to start a new visit.
5. [Needs Clarification — the templates provide one "expiring soon" message (B6); confirm whether B6 is used for both the 24-hour and 48-hour reminders.]

**After:**

AC-EPIC-CLAR-US-001.1 — Clarification request received
1. When the Physician requests clarification, the visit status becomes "Clarification requested".
2. The patient gets the B3 message with the Physician's question ({physician_question}) and a link to reply in the portal.
3. Any SMS says only that the physician has a follow-up question and to log in to the portal.
4. The SMS contains no clinical detail.

AC-EPIC-CLAR-US-001.2 — Answer in the portal
1. The visit shows a new step in the patient's stepper for the clarification.
2. The step is numbered per question (e.g. "question one of three").
3. The patient types a reply to each question and clicks Next.
4. The replies are sent to the Physician.
5. After the reply is sent, the visit goes back to the Physician's queue with a "clarification received" badge.
6. Optional detail fields are limited to 300 characters.
7. [Needs Clarification — whether the patient can attach a new photo to a clarification reply (SRS only).]

AC-EPIC-CLAR-US-001.3 — Reminders and closure
1. The 72-hour timer starts when the clarification request is sent.
2. A reminder is sent 24 hours after the request.
3. A final reminder is sent at 48 hours. It says the visit will close after 72 hours.
4. If there is no reply by 72 hours, the visit closes automatically as "Closed – No Patient Response".
5. When the visit closes this way, no prescription is issued and the patient is not charged.
6. On closure, the patient gets the B7 message with a link to start a new visit.
7. [Needs Clarification — the templates provide one "expiring soon" message (B6); confirm whether B6 is used for both the 24-hour and 48-hour reminders.]

### Patient Portal R98 EPIC-REF-US-002 (userStory)

**Before:**

As a Patient, I should be able to view a referral page for a visit that was not approved or was referred, with the next step, the Physician's note and $0 charged, so that I know where to get in-person care.

**After:**

As a Patient, I should be able to view a referral page for a visit that was not approved or was referred, so that I know where to get in-person care. The page shows the next step, the Physician's note and $0 charged.

### Patient Portal R98 EPIC-REF-US-002 (acceptanceCriteria)

**Before:**

AC-EPIC-REF-US-002.1 — Referral page in the portal
1. A visit declined at physician review, or referred for in-person care, shows the referral page in the portal.
2. The page states plainly that the patient was not charged ($0).
3. The page shows the Physician's note when the Physician adds one.
4. Notifications (B4 / B5) send the patient to the portal; details are visible only after sign-in and SMS carries no reason.

AC-EPIC-REF-US-002.2 — Next step
1. A not-approved visit recommends seeing a primary care provider or an urgent care clinic.
2. A referred visit shows the urgency the Physician selected: today at an urgent care clinic, or right away at an emergency room, and "If you think you are having a medical emergency, call 911."
3. The page lists primary care plus at least two urgent cares near the patient's current device location.
4. [Needs Clarification — fallback when the patient denies location access, and the data source for urgent cares (MOM 11-02 O10).]
5. [Needs Clarification — the design offers a "Specialist" next step; the client templates give only urgent care / emergency room (B5) and primary care / urgent care (B4). Confirm the allowed levels.]

AC-EPIC-REF-US-002.3 — Reason shown
1. [Needs Clarification — Req Summary says the portal page shows "the clinical reason"; Questions Sheet R33 says the referral must NOT disclose the specific red flag, response or exclusion criteria. Confirm what reason text, if any, appears for physician declines and referrals.]

AC-EPIC-REF-US-002.4 — Print
1. The referral page prints as a legible one-page document with Ecura identification, date, the recommended level of care and no navigation, buttons or background chrome.

**After:**

AC-EPIC-REF-US-002.1 — Referral page in the portal
1. The portal shows the referral page for a visit declined at physician review or referred for in-person care.
2. The page states plainly that the patient was not charged ($0).
3. The page shows the Physician's note when the Physician adds one.
4. Notifications (B4 / B5) send the patient to the portal.
5. Details are visible only after sign-in.
6. SMS carries no reason.

AC-EPIC-REF-US-002.2 — Next step
1. A not-approved visit recommends seeing a primary care provider or an urgent care clinic.
2. A referred visit shows the urgency the Physician selected: today at an urgent care clinic, or right away at an emergency room.
3. A referred visit also shows "If you think you are having a medical emergency, call 911."
4. The page lists primary care plus at least two urgent cares near the patient's current device location.
5. [Needs Clarification — fallback when the patient denies location access, and the data source for urgent cares (MOM 11-02 O10).]
6. [Needs Clarification — the design offers a "Specialist" next step; the client templates give only urgent care / emergency room (B5) and primary care / urgent care (B4). Confirm the allowed levels.]

AC-EPIC-REF-US-002.3 — Reason shown
1. [Needs Clarification — Req Summary says the portal page shows "the clinical reason"; Questions Sheet R33 says the referral must NOT disclose the specific red flag, response or exclusion criteria. Confirm what reason text, if any, appears for physician declines and referrals.]

AC-EPIC-REF-US-002.4 — Print
1. The referral page prints as a readable one-page document.
2. The printout shows Ecura identification, date and the recommended level of care.
3. The printout has no navigation, buttons or background chrome.

### Patient Portal R99 EPIC-REF-US-004 (acceptanceCriteria)

**Before:**

AC-EPIC-REF-US-004.1 — Download the recommendation
1. A visit stopped by a red flag shows the In-Person Care Recommendation immediately after submission.
2. The same document is downloadable as a PDF from the visit in the portal.
3. No prescription is issued and the patient is not charged.
4. [Needs Clarification — Req Summary says "referrals are pages, not files" and the AVS is the only PDF; Questions Sheet R33 (newer, higher) requires a portal PDF. Confirm the PDF replaces the page-only rule, and whether physician referrals/declines (EPIC-REF-US-002) also get the PDF.]

AC-EPIC-REF-US-004.2 — Document fields
1. The PDF shows the Ecura Health logo and business name and the title "In-Person Care Recommendation".
2. The PDF shows the patient's full name, date of submission and the condition selected.
3. The PDF shows the standardized message that Ecura Health cannot provide treatment for the concern through its asynchronous service.
4. The PDF shows the recommended level of care: Urgent Care (nearest urgent care facility) or Emergency (immediate emergency evaluation, including calling 911 when appropriate), and states that no consultation fee was charged.
5. Layout and wording are the same for every condition; only the condition and level of care vary.

AC-EPIC-REF-US-004.3 — Level of care and privacy
1. When more than one red flag is triggered, the highest urgency (Emergency over Urgent Care) is shown.
2. The PDF never shows the triggering red flag, questionnaire response or exclusion criteria.
3. Non-urgent eligibility exclusions do not generate an urgent-care recommendation.
4. [Needs Clarification — the R33 examples include levels other than Urgent Care / Emergency (e.g. "OB/GYN or appropriate in-person provider"); confirm whether the PDF supports more than the two levels.]

**After:**

AC-EPIC-REF-US-004.1 — Download the recommendation
1. A visit stopped by a red flag shows the In-Person Care Recommendation immediately after submission.
2. The same document is downloadable as a PDF from the visit in the portal.
3. No prescription is issued and the patient is not charged.
4. [Needs Clarification — Req Summary says "referrals are pages, not files" and the AVS is the only PDF; Questions Sheet R33 (newer, higher) requires a portal PDF. Confirm the PDF replaces the page-only rule, and whether physician referrals/declines (EPIC-REF-US-002) also get the PDF.]

AC-EPIC-REF-US-004.2 — Document fields
1. The PDF shows the Ecura Health logo and business name and the title "In-Person Care Recommendation".
2. The PDF shows the patient's full name, date of submission and the condition selected.
3. The PDF shows the standard message that Ecura Health cannot provide treatment for the concern through its asynchronous service.
4. The PDF shows the recommended level of care: Urgent Care (nearest urgent care facility) or Emergency (immediate emergency evaluation, including calling 911 when appropriate).
5. The PDF states that no consultation fee was charged.
6. Layout and wording are the same for every condition.
7. Only the condition and the level of care change between PDFs.

AC-EPIC-REF-US-004.3 — Level of care and privacy
1. When more than one red flag is triggered, the PDF shows the highest urgency (Emergency over Urgent Care).
2. The PDF never shows the triggering red flag, questionnaire response or exclusion criteria.
3. Non-urgent eligibility exclusions do not generate an urgent-care recommendation.
4. [Needs Clarification — the R33 examples include levels other than Urgent Care / Emergency (e.g. "OB/GYN or appropriate in-person provider"); confirm whether the PDF supports more than the two levels.]

### Patient Portal R100 EPIC-PORTAL-US-006 (acceptanceCriteria)

**Before:**

AC-EPIC-PORTAL-US-006.1 — Start from the portal
1. The portal has a New visit action that opens the same visit options as Get Treatment Now (new visit and refill options).
2. The new visit follows the same stepper flow as a first visit.
3. After submission the new visit appears in the visit list as under review.
4. A new visit can also be started from a not-approved visit (same or another condition) and is charged only if approved.

AC-EPIC-PORTAL-US-006.2 — Information not re-asked
1. The current-state question is asked on every new visit, and the state hard stop applies (see EPIC-ELIG stories).
2. Date of birth and sex at birth are not re-asked; the stored date of birth is used for the age check.
3. Information already on file (such as payment history) is not re-entered.
4. [Needs Clarification — the exact list of fields reused versus re-confirmed (allergies, current medications, pharmacy, card, ID).]
5. [Needs Clarification — whether a patient may start a new visit for a condition that already has an open visit.]

**After:**

AC-EPIC-PORTAL-US-006.1 — Start from the portal
1. The portal has a New visit action.
2. New visit opens the same visit options as Get Treatment Now (new visit and refill options).
3. The new visit follows the same stepper flow as a first visit.
4. After submission, the new visit appears in the visit list as under review.
5. A new visit can also be started from a not-approved visit, for the same or another condition.
6. A new visit started this way is charged only if approved.

AC-EPIC-PORTAL-US-006.2 — Information not re-asked
1. The current-state question is asked on every new visit.
2. The state hard stop applies (see EPIC-ELIG stories).
3. Date of birth and sex at birth are not asked again.
4. The stored date of birth is used for the age check.
5. Information already on file (such as payment history) is not entered again.
6. [Needs Clarification — the exact list of fields reused versus re-confirmed (allergies, current medications, pharmacy, card, ID).]
7. [Needs Clarification — whether a patient may start a new visit for a condition that already has an open visit.]

### Patient Portal R101 EPIC-PORTAL-US-007 (userStory)

**Before:**

As a Patient, I should be able to view, search and filter my current and past prescriptions with their pharmacy status, as read-only records with no refill request or download, so that I know what to collect and when I need a refill visit.

**After:**

As a Patient, I should be able to view, search and filter my current and past prescriptions with their pharmacy status, so that I know what to collect and when I need a refill visit. These are read-only records, with no refill request and no download.

### Patient Portal R101 EPIC-PORTAL-US-007 (acceptanceCriteria)

**Before:**

AC-EPIC-PORTAL-US-007.1 — Prescription list
1. Each prescription shows medication, dosage, date and the pharmacy it was sent to, with its pharmacy status.
2. The list shows current prescriptions by default, with an option to see all.
3. The list is read-only; the patient cannot edit a prescription or request a refill from it.
4. The patient cannot print or download the prescription itself.

AC-EPIC-PORTAL-US-007.2 — Search and filter
1. [Needs Clarification — filter values (design: All, Current, Past) and which fields search matches; no client source defines prescription search.]

AC-EPIC-PORTAL-US-007.3 — Refill entry and pharmacy
1. [Needs Clarification — Req Summary/PRD say no refill button on this screen ("refills are new visits"); MOM 10-29 shows "Start a refill visit" on the visit card for eligible conditions and the design puts it on Prescriptions. Confirm whether a "Start a refill visit" link may appear here.]
2. A pharmacy change is available only before the Physician submits the prescription; afterwards the patient is told to ask the pharmacy to transfer it (see EPIC-FUL-US-004).

**After:**

AC-EPIC-PORTAL-US-007.1 — Prescription list
1. Each prescription shows medication, dosage, date, the pharmacy it was sent to, and its pharmacy status.
2. By default, the list shows current prescriptions.
3. There is an option to see all prescriptions.
4. The list is read-only.
5. The patient cannot edit a prescription or request a refill from the list.
6. The patient cannot print or download the prescription itself.

AC-EPIC-PORTAL-US-007.2 — Search and filter
1. [Needs Clarification — filter values (design: All, Current, Past) and which fields search matches; no client source defines prescription search.]

AC-EPIC-PORTAL-US-007.3 — Refill entry and pharmacy
1. [Needs Clarification — Req Summary/PRD say no refill button on this screen ("refills are new visits"); MOM 10-29 shows "Start a refill visit" on the visit card for eligible conditions and the design puts it on Prescriptions. Confirm whether a "Start a refill visit" link may appear here.]
2. The patient can change the pharmacy only before the Physician submits the prescription.
3. After the prescription is submitted, the patient is told to ask the pharmacy to transfer it (see EPIC-FUL-US-004).

### Patient Portal R102 EPIC-PORTAL-US-009 (acceptanceCriteria)

**Before:**

AC-EPIC-PORTAL-US-009.1 — Consent list
1. The Account area has a Consents section listing every consent the patient gave.
2. Each consent shows its name, status and the full date it was given (day, month, year).
3. The SMS opt-in is listed with its date; a patient who did not opt in is shown as not consented.
4. [Needs Clarification — the final consent list: forms are still with Dr. Perez's lawyers (placeholders until then); the client prototype shows HIPAA consent, Telemedicine consent and SMS opt-in.]

AC-EPIC-PORTAL-US-009.2 — Consent document
1. Each consent links to the form the patient agreed to.
2. [Needs Clarification — whether the patient can download the signed form, and whether a consent can be withdrawn or updated from the portal (prototype: "Contact support to update consent records").]

**After:**

AC-EPIC-PORTAL-US-009.1 — Consent list
1. The Account area has a Consents section listing every consent the patient gave.
2. Each consent shows its name, status and the full date it was given (day, month, year).
3. The SMS opt-in is listed with its date.
4. If the patient did not opt in to SMS, it is shown as not consented.
5. [Needs Clarification — the final consent list: forms are still with Dr. Perez's lawyers (placeholders until then); the client prototype shows HIPAA consent, Telemedicine consent and SMS opt-in.]

AC-EPIC-PORTAL-US-009.2 — Consent document
1. Each consent links to the form the patient agreed to.
2. [Needs Clarification — whether the patient can download the signed form, and whether a consent can be withdrawn or updated from the portal (prototype: "Contact support to update consent records").]

### Patient Portal R103 EPIC-PORTAL-US-010 (acceptanceCriteria)

**Before:**

AC-EPIC-PORTAL-US-010.1 — Cancel before a decision
1. [Needs Clarification — whether patients may cancel a waiting visit (Discussion Point 54); these AC apply only if allowed.]
2. While no physician decision has been made, the patient can select "Cancel my visit" on the visit.
3. Once the Physician has made a decision, the cancel option is not available.
4. [Needs Clarification — whether "Cancel my visit" is a button on the visit or a structured message topic, and whether a confirmation step is shown.]

AC-EPIC-PORTAL-US-010.2 — Result of cancelling
1. The cancelled visit leaves the Physician's queue and is not charged.
2. The visit shows a cancelled outcome and $0 in the patient's visit list and payments.
3. The patient receives D2: "Your visit for {condition_name} has been canceled, and you have not been charged." with a link to start a new visit ({conditions_link}).

**After:**

AC-EPIC-PORTAL-US-010.1 — Cancel before a decision
1. [Needs Clarification — whether patients may cancel a waiting visit (Discussion Point 54); these AC apply only if allowed.]
2. While the Physician has not made a decision, the patient can select "Cancel my visit" on the visit.
3. Once the Physician has made a decision, the cancel option is not available.
4. [Needs Clarification — whether "Cancel my visit" is a button on the visit or a structured message topic, and whether a confirmation step is shown.]

AC-EPIC-PORTAL-US-010.2 — Result of cancelling
1. The cancelled visit is removed from the Physician's queue.
2. The cancelled visit is not charged.
3. The visit shows a cancelled outcome and $0 in the patient's visit list and payments.
4. The patient gets D2: "Your visit for {condition_name} has been canceled, and you have not been charged." with a link to start a new visit ({conditions_link}).

### Patient Portal R104 EPIC-PORTAL-US-011 (acceptanceCriteria)

**Before:**

AC-EPIC-PORTAL-US-011.1 — Access is kept
1. The patient can still sign in to the portal after a visit is completed and its messaging window has ended.
2. Past visits, after-visit summaries, prescriptions, payments and consents stay viewable.
3. The patient can start a new visit from the portal (EPIC-PORTAL-US-006).

AC-EPIC-PORTAL-US-011.2 — Messaging after the window
1. After the messaging window ends, with no other visit in review, the new-message option for that visit is disabled and a disclaimer recommends in-person follow-up.
2. [Needs Clarification — when the one-week window starts: visit approval (10-26) or submission of payment and questionnaire (10-29) (MOM 10-29 O2); covered by EPIC-MSG stories.]

**After:**

AC-EPIC-PORTAL-US-011.1 — Access is kept
1. The patient can still sign in to the portal after a visit is completed and its messaging window has ended.
2. Past visits, after-visit summaries, prescriptions, payments and consents can still be viewed.
3. The patient can start a new visit from the portal (EPIC-PORTAL-US-006).

AC-EPIC-PORTAL-US-011.2 — Messaging after the window
1. After the messaging window ends, with no other visit in review, the new-message option for that visit is disabled.
2. A disclaimer recommends in-person follow-up.
3. [Needs Clarification — when the one-week window starts: visit approval (10-26) or submission of payment and questionnaire (10-29) (MOM 10-29 O2); covered by EPIC-MSG stories.]

### Patient Portal R105 EPIC-INTAKE-US-018 (acceptanceCriteria)

**Before:**

AC-EPIC-INTAKE-US-018.1 — Note available after approval
1. When the Physician approves the note, it is placed in the patient's portal on the visit and can be downloaded as a PDF.
2. No note is available before approval or on a visit that is not approved.
3. The patient is notified that the note is ready; any SMS says only to log in for details.
4. [Needs Clarification — the provider flow (view request, write note, patient views/downloads) has not been shown (MOM 11-02 A2).]

AC-EPIC-INTAKE-US-018.2 — Note content
1. The note title reads "MEDICAL EXCUSE NOTE — WORK ABSENCE" or "— SCHOOL ABSENCE" to match the note requested.
2. The note shows Note ID, Issued date (approval date), patient full legal name, date of birth, the submission date, the absence start date, last day of absence and return date.
3. Employer/School and ATTN rows are shown only when filled in; blank rows are hidden.
4. The Clinical format adds Condition, Symptoms (at least 2, comma-separated) and Symptom Status (Improving / Resolved); the General format says "and reported a medical illness" and omits these rows.
5. The note shows the fixed Telehealth Disclosure, Scope Limitation and "NOT FOR USE WITH" text, the physician signature image, name, NPI and the license for the patient's state.

AC-EPIC-INTAKE-US-018.3 — Charge
1. [Needs Clarification — SRS says the card is charged when the note is issued; MOM 11-02 says the note charge is added to the visit total at intake. Confirm when the note fee is charged and whether it is charged if the visit itself is not approved.]
2. [Needs Clarification — the note fee: the add-on price is not set (MOM 11-02 O6, A21); the client prototype shows $39.99 for a standalone note visit.]

AC-EPIC-INTAKE-US-018.4 — Note is fixed after issue
1. [Needs Clarification — whether an issued note can be corrected or reissued (SRS: "Issued notes can't be changed"; no client source).]

**After:**

AC-EPIC-INTAKE-US-018.1 — Note available after approval
1. When the Physician approves the note, it is added to the visit in the patient's portal.
2. The note can be downloaded as a PDF.
3. No note is available before approval.
4. No note is available on a visit that is not approved.
5. The patient is notified that the note is ready.
6. Any SMS says only to log in for details.
7. [Needs Clarification — the provider flow (view request, write note, patient views/downloads) has not been shown (MOM 11-02 A2).]

AC-EPIC-INTAKE-US-018.2 — Note content
1. The note title reads "MEDICAL EXCUSE NOTE — WORK ABSENCE" or "— SCHOOL ABSENCE" to match the note requested.
2. The note shows Note ID, Issued date (approval date), patient full legal name, date of birth, the submission date, the absence start date, last day of absence and return date.
3. Employer/School and ATTN rows are shown only when filled in.
4. Blank rows are hidden.
5. The Clinical format adds Condition, Symptoms (at least 2, comma-separated) and Symptom Status (Improving / Resolved).
6. The General format says "and reported a medical illness" and does not show these rows.
7. The note shows the fixed Telehealth Disclosure, Scope Limitation and "NOT FOR USE WITH" text.
8. The note shows the physician signature image, name, NPI and the license for the patient's state.

AC-EPIC-INTAKE-US-018.3 — Charge
1. [Needs Clarification — SRS says the card is charged when the note is issued; MOM 11-02 says the note charge is added to the visit total at intake. Confirm when the note fee is charged and whether it is charged if the visit itself is not approved.]
2. [Needs Clarification — the note fee: the add-on price is not set (MOM 11-02 O6, A21); the client prototype shows $39.99 for a standalone note visit.]

AC-EPIC-INTAKE-US-018.4 — Note is fixed after issue
1. [Needs Clarification — whether an issued note can be corrected or reissued (SRS: "Issued notes can't be changed"; no client source).]

### Patient Portal R106 EPIC-PORTAL-US-012 (acceptanceCriteria)

**Before:**

AC-EPIC-PORTAL-US-012.1 — Active visit first
1. After sign-in, home shows the active visit with its status steps (submitted → under review → decision → prescription received) and the expected review time (EPIC-PORTAL-US-001).
2. A visit waiting on the patient (clarification requested, payment failed) is shown on home with the action to take.
3. An unfinished visit is shown on home with an option to continue it (EPIC-PORTAL-US-013).

AC-EPIC-PORTAL-US-012.2 — Recent records
1. Home shows the patient's most recent prescriptions, most recent visits and messages, newest first.
2. Home shows the pharmacy and payment card on file.
3. Home offers New visit and Message actions.
4. [Needs Clarification — the message shown when the patient has no visits yet, and how many recent prescriptions and visits Home lists.]

**After:**

AC-EPIC-PORTAL-US-012.1 — Active visit first
1. After sign-in, home shows the active visit.
2. Home shows the active visit's status steps (submitted → under review → decision → prescription received) and the expected review time (EPIC-PORTAL-US-001).
3. A visit waiting on the patient (clarification requested, payment failed) is shown on home with the action to take.
4. An unfinished visit is shown on home with an option to continue it (EPIC-PORTAL-US-013).

AC-EPIC-PORTAL-US-012.2 — Recent records
1. Home shows the patient's most recent prescriptions, most recent visits and messages, newest first.
2. Home shows the pharmacy and payment card on file.
3. Home offers New visit and Message actions.
4. [Needs Clarification — the message shown when the patient has no visits yet, and how many recent prescriptions and visits Home lists.]

### Patient Portal R107 EPIC-PORTAL-US-013 (acceptanceCriteria)

**Before:**

AC-EPIC-PORTAL-US-013.1 — Save and resume
1. A visit left before submission is saved with the answers already given.
2. Portal home shows the unfinished visit with the steps that remain.
3. Resuming opens the exact step where the patient stopped, with earlier answers kept.
4. An unfinished visit is never charged and never reaches the Physician's queue.
5. Nothing is saved for a visitor who stopped at an eligibility hard stop (no account exists).

AC-EPIC-PORTAL-US-013.2 — Expiry of an unfinished visit
1. [Needs Clarification — how long an unfinished visit is kept before it expires (SRS proposes 14 days, configurable; no client source) and the message shown when an expired one is opened.]
2. [Needs Clarification — whether the current-state question is re-asked when a patient resumes on a later day.]
3. [Needs Clarification — whether Ecura follows up patients who drop off mid-process (10-26 O3, drop-off capture still open).]

**After:**

AC-EPIC-PORTAL-US-013.1 — Save and resume
1. A visit left before submission is saved with the answers already given.
2. Portal home shows the unfinished visit with the steps that remain.
3. Resuming opens the exact step where the patient stopped.
4. Earlier answers are kept when resuming.
5. An unfinished visit is never charged.
6. An unfinished visit never reaches the Physician's queue.
7. Nothing is saved for a visitor who stopped at an eligibility hard stop (no account exists).

AC-EPIC-PORTAL-US-013.2 — Expiry of an unfinished visit
1. [Needs Clarification — how long an unfinished visit is kept before it expires (SRS proposes 14 days, configurable; no client source) and the message shown when an expired one is opened.]
2. [Needs Clarification — whether the current-state question is re-asked when a patient resumes on a later day.]
3. [Needs Clarification — whether Ecura follows up patients who drop off mid-process (10-26 O3, drop-off capture still open).]

### Patient Portal R109 EPIC-NOTIF-US-002 (acceptanceCriteria)

**Before:**

AC-EPIC-NOTIF-US-002.1 — Visit status texts
1. The patient receives a text when the visit is approved and the prescription sent, not approved, referred, or when the Physician asks a follow-up question.
2. A text is also sent when the prescription is changed and when the card is charged.
3. A text is sent only if the patient has given SMS consent (see EPIC-NOTIF-US-006).
4. [Needs Clarification — which other events send a text (visit expiring soon, payment failed, new message reply, refund outcome)?]

AC-EPIC-NOTIF-US-002.2 — No PHI in texts
1. Text content is limited to a visit status notice and the portal URL; it never contains a condition, medication, pharmacy or other health detail.
2. Approved text: "Your Ecura Health visit is complete. Your prescription has been sent to your pharmacy. Log in to your portal for details. ecurahealth.com/portal"
3. Clarification text: "Your Ecura Health physician has a follow-up question about your visit. Log in to your portal to respond."
4. Referred text: "Your Ecura Health visit has been reviewed. Your physician recommends an in-person evaluation. Log in to your portal for details."
5. [Needs Clarification — rejection text: the EMR Dev Spec says "We were unable to approve your request at this time. Log in to your portal for details and next steps."; on 10-26 Dr. Perez suggested a generic "log in for details" notice for HIPAA reasons (10-26 O4). Which wording?]

AC-EPIC-NOTIF-US-002.3 — Sending limits and opt-out
1. No more than 3 texts are sent to a patient in any 24-hour period across all triggers.
2. A STOP reply is honoured immediately and no further texts are sent.

**After:**

AC-EPIC-NOTIF-US-002.1 — Visit status texts
1. The patient gets a text when: the visit is approved and the prescription sent; the visit is not approved; the visit is referred; or the Physician asks a follow-up question.
2. A text is also sent when the prescription is changed.
3. A text is also sent when the card is charged.
4. A text is sent only if the patient has given SMS consent (see EPIC-NOTIF-US-006).
5. [Needs Clarification — which other events send a text (visit expiring soon, payment failed, new message reply, refund outcome)?]

AC-EPIC-NOTIF-US-002.2 — No PHI in texts
1. A text contains only a visit status notice and the portal URL.
2. A text never contains a condition, medication, pharmacy or other health detail.
3. Approved text: "Your Ecura Health visit is complete. Your prescription has been sent to your pharmacy. Log in to your portal for details. ecurahealth.com/portal"
4. Clarification text: "Your Ecura Health physician has a follow-up question about your visit. Log in to your portal to respond."
5. Referred text: "Your Ecura Health visit has been reviewed. Your physician recommends an in-person evaluation. Log in to your portal for details."
6. [Needs Clarification — rejection text: the EMR Dev Spec says "We were unable to approve your request at this time. Log in to your portal for details and next steps."; on 10-26 Dr. Perez suggested a generic "log in for details" notice for HIPAA reasons (10-26 O4). Which wording?]

AC-EPIC-NOTIF-US-002.3 — Sending limits and opt-out
1. No more than 3 texts are sent to a patient in any 24-hour period, across all triggers.
2. When the patient replies STOP, texts stop immediately and no more are sent.

### Patient Portal R110 EPIC-NOTIF-US-003 (acceptanceCriteria)

**Before:**

AC-EPIC-NOTIF-US-003.1 — Visit event emails
1. The patient receives an email when the visit is submitted during review hours (B1), after hours (A2) or on a closed day (A3).
2. The patient receives an email when the visit is approved (B2), more information is needed (B3), not approved (B4), referred for in-person care (B5), expiring soon (B6) and expired (B7).
3. Each email includes the {visit_link} (or {conditions_link} for B7) and never shows an unfilled variable.
4. Submission emails state "You won't be charged unless your physician approves your visit."; the approved email states "Your card has been charged $39.99 for this visit."
5. [Needs Clarification — the approved email amount for refill visits ($49.99 vs $39.99) and for a visit with a note add-on]

AC-EPIC-NOTIF-US-003.2 — Health details in email
1. [Needs Clarification — the B-templates name {condition_name}, {medication_name} and {pharmacy_name}; the SRS rule is that email carries no condition or medication names, with details behind sign-in (DP 55). May emails name them?]
2. [Needs Clarification — the after-visit summary PDF is to be "attached to the approval notification"; is it attached to the email, or linked in the portal only?]
3. [Needs Clarification — use the built visit-status email wording or the Part B wording (Dr. Perez open item)?]

**After:**

AC-EPIC-NOTIF-US-003.1 — Visit event emails
1. The patient gets an email when the visit is submitted during review hours (B1), after hours (A2) or on a closed day (A3).
2. The patient gets an email when the visit is approved (B2), more information is needed (B3), not approved (B4), referred for in-person care (B5), expiring soon (B6) and expired (B7).
3. Each email includes the {visit_link} (or {conditions_link} for B7).
4. No email shows an unfilled variable.
5. Submission emails state "You won't be charged unless your physician approves your visit."
6. The approved email states "Your card has been charged $39.99 for this visit."
7. [Needs Clarification — the approved email amount for refill visits ($49.99 vs $39.99) and for a visit with a note add-on]

AC-EPIC-NOTIF-US-003.2 — Health details in email
1. [Needs Clarification — the B-templates name {condition_name}, {medication_name} and {pharmacy_name}; the SRS rule is that email carries no condition or medication names, with details behind sign-in (DP 55). May emails name them?]
2. [Needs Clarification — the after-visit summary PDF is to be "attached to the approval notification"; is it attached to the email, or linked in the portal only?]
3. [Needs Clarification — use the built visit-status email wording or the Part B wording (Dr. Perez open item)?]

### Patient Portal R112 EPIC-NOTIF-US-005 (userStory)

**Before:**

As a Patient, I should be able to be notified once my prescription is sent to the pharmacy and see the final medication, dosage, instructions and precautions, so that I know what was prescribed even if it differs from what I chose.

**After:**

As a Patient, I should be able to get a notification once my prescription is sent to the pharmacy, and see the final medication, dosage, instructions and precautions, so that I know what was prescribed even if it is different from what I chose.

### Patient Portal R112 EPIC-NOTIF-US-005 (acceptanceCriteria)

**Before:**

AC-EPIC-NOTIF-US-005.1 — Notice when the prescription is sent
1. When the visit is approved and the prescription is transmitted, the patient receives a notification (SMS per EPIC-NOTIF-US-002, email per EPIC-NOTIF-US-003).
2. No notification says the prescription was sent before transmission succeeds.

AC-EPIC-NOTIF-US-005.2 — Final prescription in the portal
1. The portal shows the final prescribed medication, dosage, instructions and relevant precautions for the visit.
2. Where the Physician changed the patient's chosen medication, the portal shows the final prescribed medication, not the patient's original choice.
3. No patient confirmation is required before a routine medication change is sent.

AC-EPIC-NOTIF-US-005.3 — Medication changed
1. The patient is notified when the medication was changed from their selection.
2. [Needs Clarification — when a prescription is corrected after transmission (original canceled, replacement issued), is the patient notified, and with what wording?]
3. [Needs Clarification — does the changed-medication notice say the medication changed, or only "log in for details", given SMS and email carry no PHI (DP 59)?]

**After:**

AC-EPIC-NOTIF-US-005.1 — Notice when the prescription is sent
1. When the visit is approved and the prescription is transmitted, the patient gets a notification (SMS per EPIC-NOTIF-US-002, email per EPIC-NOTIF-US-003).
2. No notification says the prescription was sent before transmission succeeds.

AC-EPIC-NOTIF-US-005.2 — Final prescription in the portal
1. The portal shows the final prescribed medication, dosage, instructions and relevant precautions for the visit.
2. If the Physician changed the patient's chosen medication, the portal shows the final prescribed medication, not the patient's original choice.
3. No patient confirmation is needed before a routine medication change is sent.

AC-EPIC-NOTIF-US-005.3 — Medication changed
1. The patient is notified when the medication was changed from their selection.
2. [Needs Clarification — when a prescription is corrected after transmission (original canceled, replacement issued), is the patient notified, and with what wording?]
3. [Needs Clarification — does the changed-medication notice say the medication changed, or only "log in for details", given SMS and email carry no PHI (DP 59)?]

### Patient Portal R113 EPIC-NOTIF-US-006 (acceptanceCriteria)

**Before:**

AC-EPIC-NOTIF-US-006.1 — Give SMS consent
1. SMS consent is off by default; no text is sent until the patient gives consent.
2. One consent question asks whether the patient wants text messages.
3. A patient who declines texts still receives email notifications.
4. [Needs Clarification — where the consent question is asked (account creation, intake consents or settings) and whether it is required to continue.]

AC-EPIC-NOTIF-US-006.2 — Change preferences in settings
1. The Notifications section of the account lets the patient turn text updates and email updates on or off.
2. Turning text updates off stops texts; a STOP reply also withdraws SMS consent immediately.
3. The current consent and preference values are saved to the patient record.
4. [Needs Clarification — which emails are still sent when email updates are off (e.g. approval, payment failed, receipts)?]

**After:**

AC-EPIC-NOTIF-US-006.1 — Give SMS consent
1. SMS consent is off by default.
2. No text is sent until the patient gives consent.
3. One consent question asks whether the patient wants text messages.
4. A patient who declines texts still gets email notifications.
5. [Needs Clarification — where the consent question is asked (account creation, intake consents or settings) and whether it is required to continue.]

AC-EPIC-NOTIF-US-006.2 — Change preferences in settings
1. The Notifications section of the account lets the patient turn text updates on or off.
2. The Notifications section lets the patient turn email updates on or off.
3. Turning text updates off stops texts.
4. A STOP reply also withdraws SMS consent immediately.
5. The current consent and preference values are saved to the patient record.
6. [Needs Clarification — which emails are still sent when email updates are off (e.g. approval, payment failed, receipts)?]

### Patient Portal R114 EPIC-NOTIF-US-007 (userStory)

**Before:**

As a Patient, I should receive at most three SMS in any 24 hours, with further updates held or sent by email, and have failed deliveries retried, so that I am kept informed without being spammed.

**After:**

As a Patient, I should be able to receive no more than three SMS in any 24 hours, so that I am kept informed without being spammed. Further updates are held or sent by email. Failed deliveries are retried.

