# Sprint 2 pre-answers (draft, not written to the sheet)

Source: sprint2/nc-backlog.json (live "[Needs Clarification]" lines, backlog stories). One question per ask; bundled NC lines are split.
Classes: A = DECIDED (binding decision) · B = CLIENT SOURCE · C = RECOMMEND · D = CLIENT ONLY (incl. parked to-discuss items).

Totals: 111 stories, 324 questions — A 51 · B 58 · C 191 · D 24.

Stories with no live NC (no questions): ECURA-413, ECURA-426, ECURA-487.

## ECURA-116 — Settings
_As Staff, I should be able to update a patient's contact details and pharmacy and resend their activation, so that I can help patients who call the clinic._

- **Q1 [C RECOMMEND]** Which patient contact fields may Staff edit: mobile, email and home address?
  - 1. Mobile, email and home address, plus the preferred pharmacy. Name, date of birth and sex at birth stay read-only (changes only through Ecura support with ID verification).
  - _Why:_ Contact data is what callers need fixed; identity fields are locked by the CIF v7 "corrections only through Ecura support" rule.
- **Q2 [C RECOMMEND]** If Staff change a patient's email, does it also change the email the patient signs in with?
  - 2. Yes. The email is the sign-in; the new address must be confirmed by a link sent to it before it takes effect, and the old address keeps working until then.
  - _Why:_ One email per account avoids two identities; confirming the new address stops a typo locking the patient out.
- **Q3 [C RECOMMEND]** Is the patient told when Staff change their contact details?
  - 3. Yes. An email goes to the old and the new address: "Your contact details were updated by Ecura Health. If you did not ask for this, contact support."
  - _Why:_ Standard account-takeover protection; no clinical detail in the message.
- **Q4 [C RECOMMEND]** Do Staff pick the pharmacy from the same ScriptSure-registered pharmacy list the patient sees?
  - 4. Yes. Same ScriptSure pharmacy directory and search as the patient (10 miles, nearest first, any ZIP can be typed).
  - _Why:_ Only directory pharmacies can receive an e-prescription; the search rule matches ECURA-238 Q3.
- **Q5 [A DECIDED]** When Staff resend the activation, is it the same email and code as the patient's own "Resend code", and does it invalidate the earlier code?
  - 5. Yes. Same email with a new code; earlier codes stop working. Same as ECURA-227 Q3.

## ECURA-341 — Patient Queue Management
_As a Provider, I should be able to see all pending cases ordered oldest first by submission time, with the visit type (acute, refill or note) shown on each case, so that I review cases in order and know which flow each one followed._

- **Q1 [C RECOMMEND]** Should flagged visits be pinned to the top of the oldest-first queue by default (Dev Spec "urgent flags surfaced to the top") or appear only by submission time (Requirements Summary)?
  - 1. Oldest first by submission time, no pinning. Flagged visits are highlighted, and the user can sort by Flags.
  - _Why:_ The Requirements Summary governs over the Dev Spec, and red-flag visits never sit in Pending review (they are saved, flagged and declined at submit), so only yellow flags appear there.
- **Q2 [C RECOMMEND]** When an acute or refill visit has a work/school note added, does the queue row show a note indicator as well as the visit type?
  - 2. Yes. The row shows the visit type plus a "+ Note" chip.
  - _Why:_ The note needs its own decision; without a marker it is easy to miss.
- **Q3 [C RECOMMEND]** Are queue filters required (Dev Spec: status, condition category, urgency), given the design has sort and search only?
  - 3. Yes, two filters: condition category and flag (yellow / none). Status is already covered by the tabs.
  - _Why:_ Matches the Dev Spec without duplicating the tabs; cheap to build.

## ECURA-344 — Patient Queue Management
_As a Provider or Staff, I should be able to view a list of all patients, search for any patient by name, date of birth, email or phone, and open a patient's case, so that I can open records outside the active queue._

- **Q1 [C RECOMMEND]** What partial-match rules apply to patient search, and which date-of-birth format is accepted?
  - 1. Name, email and phone match any part, case-insensitive (phone ignores spaces and dashes); date of birth must be a full date in MM/DD/YYYY.
  - _Why:_ Partial text match is the usual expectation; an exact DOB avoids long ambiguous result lists.
- **Q2 [C RECOMMEND]** With no separate patient page in the design, how does the user open an earlier visit?
  - 2. From the Visit History tab: each row opens that visit's case read-only.
  - _Why:_ Uses the existing tab; no new page needed.
- **Q3 [A DECIDED]** What does a Staff user see when opening a case?
  - 3. Name, DOB, phone, email, address, pharmacy, visit status/dates, condition name, admin/support messages and payment status. No questionnaire answers, photos, ID images, prescriptions or clinical notes. Same as ECURA-110 Q2.

## ECURA-345 — Patient Queue Management
_As a Provider, I should be able to see red- and yellow-flagged cases highlighted in the queue, with every flag shown and the highest severity driving the highlight, so that I address clinically concerning visits first._

- **Q1 [B CLIENT SOURCE]** When a queue row has several flags, is each flag shown or only a count?
  - 1. Each flag is shown; the highest severity sets the row highlight. "Where a case carries multiple flags, all of them are shown... no flag is collapsed or hidden behind another." (Requirements Summary)
- **Q2 [A DECIDED]** Can a red-flagged visit appear in Pending review at all?
  - 2. Only after the physician uses "Reopen for correction" and the patient resubmits. Otherwise a red-flag visit is saved, flagged and declined at submit and is listed under Referred, not Pending review.

## ECURA-348 — Patient Queue Management
_As a Provider, I should be able to view the queue in tabs for pending review, awaiting clarification, referred, declined and completed visits and refund requests, so that I can work each type of case efficiently._

- **Q1 [C RECOMMEND]** Which tab lists visits closed as "Closed – No Patient Response"?
  - 1. The Completed tab, which lists every closed visit with its outcome label.
  - _Why:_ Keeps Declined for physician decisions only; Completed already holds all finished visits.
- **Q2 [A DECIDED]** Which roles see the Refunds tab and can approve refunds (Questions Sheet R6 says an authorised administrator; the tab sits in the physician queue)?
  - 2. The Super Admin sees the tab and approves or declines refunds. Staff can see refund requests but not decide them. A Physician who is not Super Admin does not see it. Same as ECURA-110 Q2.
- **Q3 [C RECOMMEND]** Should the refund filters be Requested, Refunded and Declined (call) or Requested, Refunded and All (design)?
  - 3. Requested, Refunded, Declined and All.
  - _Why:_ Covers the call's three views and keeps the design's All view.
- **Q4 [C RECOMMEND]** Which tab lists escalated or follow-up-flagged visits, given Escalate does not resolve the visit?
  - 4. No Escalate action at launch. A "Follow up" flag shows as a chip on the visit in whichever tab it sits.
  - _Why:_ Escalate routes to a covering physician, which is deferred with multi-physician routing.

## ECURA-351 — Patient Queue Management
_As a Provider, I should be able to see the current status of each visit, so that I can pick up the cases that need my action next._

- **Q1 [C RECOMMEND]** What is the final visit status list and labels (Requirements Summary, Dev Spec, Questions Sheet and design all differ)?
  - 1. Pending review, Awaiting clarification, Payment failed, Approved, Declined, Referred, Closed – No Patient Response, Expired. Drop "In review" and "Escalated".
  - _Why:_ Covers every outcome in the client sources; "In review" and "Escalated" only matter with several physicians, which is deferred.
- **Q2 [A DECIDED]** With more than one user, does a case opened by one show as "in review" to others, and can two users decide the same case?
  - 2. Not at launch: one physician (Dr. Perez) decides every case and Staff cannot decide visits. Concurrent review comes with multi-physician routing (deferred).

## ECURA-353 — Patient Queue Management
_As a Provider, I should see a confirmation of what the system did after each decision and move straight to the next case, with the queue updating without a page reload, so that I work cases without losing my place._

- **Q1 [C RECOMMEND]** What are the exact messages when a decision partly fails (payment or transmission)?
  - 1. Payment failed: "Payment failed. The prescription was not sent. The patient has been asked to update their card." Transmission failed: "The prescription could not be sent to the pharmacy. It will be retried once automatically."
  - _Why:_ Says what happened and what happens next, in the same style as the success confirmation.
- **Q2 [B CLIENT SOURCE]** How is a transmission failure handled now that the charge happens first (Dev Spec assumes no charge and one retry; Questions Sheet R5 refunds unresolved failures)?
  - 2. Charge at approval, then transmit; retry once automatically; if it still fails, the physician resends, changes the pharmacy or cancels, and an unresolved failure is refunded in full. "A full refund of $39.99 should generally be provided for... unresolved prescription transmission failures" (Questions Sheet R5)
- **Q3 [C RECOMMEND]** Which visit is "next" after a decision: the next oldest in Pending review or the next row in the current sort?
  - 3. The next row in the user's current tab and sort (by default, the next oldest pending visit).
  - _Why:_ Respects the user's chosen order and gives the same result by default.
- **Q4 [B CLIENT SOURCE]** What refresh method and interval should the queue use?
  - 4. Live updates without reload, with a 30-second polling fallback. "Queue refreshes without page reload (websocket or polling at 30-second intervals)" (Dev Spec §3.1)

## ECURA-357 — Patient Chart Review
_As a Provider, I should be able to see the patient's demographics, identity verification state, current state and visit details in one case header, so that I know who and where the patient is before I decide._

- **Q1 [C RECOMMEND]** Is time in queue shown in the case header, given the latest design has neither time in queue nor pharmacy there?
  - 1. No. Time in queue stays in the queue row (Dev Spec queue fields); the header shows submission date and time.
  - _Why:_ The Dev Spec lists time in queue as a queue field, and the wait-time story was removed.

## ECURA-360 — Patient Chart Review
_As a Provider or Staff, I should be able to see a patient's facesheet with their overview, visits, prescriptions, messages and payments, so that I have the patient's context in one place._

- **Q1 [C RECOMMEND]** With no separate facesheet page, where is the facesheet?
  - 1. The Visit History tab, opened from the Patients list, is the facesheet: overview, visits, prescriptions, messages and payments.
  - _Why:_ Matches the design; no new page.
- **Q2 [C RECOMMEND]** Are per-patient payments shown on the facesheet, and to which roles?
  - 2. Payment status per visit is shown to all roles; amounts, receipts and refunds only to the Super Admin and Staff.
  - _Why:_ Physicians have no ledger access, while Staff handle payment calls (ECURA-110 Q2).
- **Q3 [A DECIDED]** Confirm Staff do not see questionnaire answers, and which facesheet fields Staff can see.
  - 3. Confirmed: no questionnaire answers, photos, ID images, prescriptions or clinical notes. Staff see name, DOB, phone, email, address, pharmacy, visit status/dates, condition name, admin messages and payment status. Same as ECURA-110 Q2.

## ECURA-363 — Patient Chart Review
_As a Provider, I should be able to read all of the patient's intake answers in one formatted view, so that I can review the questionnaire quickly._

- **Q1 [A DECIDED]** Is the Intake Form tab hidden from Staff?
  - 1. Yes. Staff cannot see questionnaire answers.

## ECURA-366 — Patient Chart Review
_As a Provider, I should be able to see the patient's medication history and allergies, so that I prescribe safely._

- **Q1 [B CLIENT SOURCE]** Does the record carry allergies and medications forward from earlier visits, or show only this visit's answers?
  - 1. Carried forward: the profile list is shown and confirmed at each visit and updates are saved back. "Stored allergies are pre-loaded into the CIF allergy step... Updates are saved to the profile after submission" (CIF v7)

## ECURA-369 — Patient Chart Review
_As a Provider, I should be able to see the patient's previous Ecura visits, so that I keep continuity of care._

- **Q1 [B CLIENT SOURCE]** What are the final outcome labels in the previous-visits list (Requirements Summary plain-language outcomes vs design "Referred" and "In queue")?
  - 1. Plain language: Treated, Clarification requested, Referred, Not treated, plus In review for an open visit. "outcome (treated / clarification requested / referred). Outcome must be plain language" (Requirements Summary)
- **Q2 [C RECOMMEND]** Can the user open a previous visit's full case from the list?
  - 2. Yes. Each row opens that visit read-only.
  - _Why:_ Continuity of care needs the full earlier record; same pattern as ECURA-344.

## ECURA-372 — Patient Chart Review
_As a Provider, I should be able to see red- and yellow-flagged answers highlighted in the case, each with the clinician note that explains the flag, so that I know what to weigh without searching for it._

- **Q1 [B CLIENT SOURCE]** Where does the clinician note for each flag come from, given the design shows only rule title and urgency?
  - 1. From the CIF row's Clinical Notes column; rows with no note show the answer and flag only. "The dashboard should display the corresponding 'Clinician Note'" (CIF v7 Legend)

## ECURA-375 — Patient Chart Review
_As a Provider, I should be able to view and zoom every photo and document the patient uploaded for a visit, so that I can assess visible conditions and all clinical media sits with the chart._

- **Q1 [C RECOMMEND]** Where are refill proof-of-use label photos shown on the case?
  - 1. In the Photos tab, in a "Refill proof" group above clinical photos.
  - _Why:_ All patient media sits in one tab, grouped by purpose.
- **Q2 [C RECOMMEND]** Are non-image documents (for example PDF) accepted, and how do they open?
  - 2. No. Phase 1 accepts images only (JPG, PNG, HEIC, max 10 MB); "documents" means ID images.
  - _Why:_ No client source names a PDF upload, and ECURA-284 Q3 fixed the image formats.

## ECURA-378 — Patient Chart Review
_As a Provider, I should be able to see a Physician Brief at the top of case review showing the patient-reported condition, the treatment selected by patient, what the rules cannot assess and a link to each source answer, so that I can decide safely._

- **Q1 [C RECOMMEND]** Should the Physician Brief show on all cases or only on zero-flag cases?
  - 1. On all cases.
  - _Why:_ One layout everywhere; flagged cases need the "Rules cannot assess" row as much as clean ones.
- **Q2 [C RECOMMEND]** Should the Physician Brief be pinned above all tabs or sit inside the Intake tab?
  - 2. Pinned above all tabs.
  - _Why:_ It stays visible while the physician checks photos, history or the chart note.
- **Q3 [C RECOMMEND]** Who writes the "Rules cannot assess" content for each condition, and where is it configured?
  - 3. The Super Admin, per condition in the condition editor (draft and publish), pre-filled with standard text: recurrence patterns, clinical gestalt, anything the structured intake cannot capture.
  - _Why:_ Condition content is edited by the Super Admin with draft/publish; the standard text comes from the Requirements Summary.

## ECURA-379 — Patient Chart Review
_As a Provider, I should be able to see which consents the patient has given and when, including whether they agreed to text messages, so that I can confirm the visit is properly consented before I prescribe._

- **Q1 [D CLIENT ONLY]** What is the final list of consents, pending the client's legal forms?
  - 1. Parked: same as ECURA-143 Q1 (legal texts and date from Dr. Perez). Ask for the final consent list with the texts.
- **Q2 [C RECOMMEND]** Is approval blocked when a required consent is missing?
  - 2. Yes. Approve is disabled with "Required consent missing: [name]". In practice a visit cannot be submitted without all required consents.
  - _Why:_ Every consent is a required checkbox at submit (CIF v7 "Required to select all"); the block is a safety net, e.g. for a new consent version.

## ECURA-380 — Visit Actions
_As a Provider, I should be able to approve a visit and send its prescription in one action, so that straightforward cases close quickly._

- **Q1 [A DECIDED]** What is the refill visit price: $39.99 (Dev Spec, design) or $49.99 (Requirements Summary)?
  - 1. $39.99 for New Visit and Bridge Refill. Same as ECURA-168 Q2.
- **Q2 [D CLIENT ONLY]** What is the add-on work/school note amount?
  - 2. Parked: same as ECURA-47 Q1 (add-on note price, to-discuss).
- **Q3 [A DECIDED]** Can Staff see or use Approve & Prescribe?
  - 3. No. Staff cannot see prescriptions or take prescribing actions.

## ECURA-381 — Visit Actions
_As a Provider, I should be able to see clearly when a patient's card is declined at approval, with no prescription sent and the visit left open to me, so that I can let the patient fix their payment without losing the review I have already done._

- **Q1 [C RECOMMEND]** Which queue tab holds a visit whose card was declined at approval?
  - 1. Pending review, with a "Payment failed" badge.
  - _Why:_ The visit still needs the physician's action; Completed would hide it.
- **Q2 [C RECOMMEND]** How long does a visit with a failed payment stay open before it closes?
  - 2. 72 hours, then it closes as "Closed – Payment not completed" at $0 and the patient is told.
  - _Why:_ Same window as a clarification reply, so patients learn one rule.
- **Q3 [C RECOMMEND]** Is the failed charge retried automatically?
  - 3. No. The patient is asked to update the card; the charge runs again only when the physician re-runs it.
  - _Why:_ A declined card rarely succeeds on retry, and repeated attempts can trigger bank fraud blocks.
- **Q4 [C RECOMMEND]** Must the acknowledgment be ticked again before the payment is re-run?
  - 4. Yes. The acknowledgment resets when the physician leaves the case and must be ticked again.
  - _Why:_ The Dev Spec logs an acknowledgment reset when the physician moves on; re-ticking keeps every decision tied to a fresh review.
- **Q5 [C RECOMMEND]** The design has a "Card details updated" badge but no control to charge the updated card; what control should the case have?
  - 5. Add a "Charge updated card & send prescription" button on the case, shown when the patient has updated the card (design gap).
  - _Why:_ Completes the flow the badge already implies.

## ECURA-382 — Visit Actions
_As a Provider, I should be able to reject a visit with one or more reasons, using a pre-filled Rejection Response Library message I can edit, so that the visit moves to Declined, the patient is not charged and is told it was not approved._

- **Q1 [C RECOMMEND]** Is at least one rejection reason mandatory (the client prototype allows none)?
  - 1. Yes. At least one reason is required.
  - _Why:_ The reason picks the pre-filled message and feeds rejection reporting.
- **Q2 [B CLIENT SOURCE]** The design's Reject dialog has no editable message; where does the Provider see and edit it?
  - 2. In the Reject dialog, as an editable field pre-filled from the library (design gap). "the applicable message from the Rejection Response Library already populated in an editable field" (Requirements Summary)
- **Q3 [C RECOMMEND]** How do the generic reasons map to the per-condition library reasons, and which message is used when several reasons are selected?
  - 3. Show the condition's own library reasons in the dialog instead of the generic list. The first reason selected pre-fills the message; other reasons are recorded but add no text.
  - _Why:_ The library is written per condition; one message avoids stitched, repetitive text.
- **Q4 [A DECIDED]** Every library message ends "you may reply to this message", which conflicts with structured-only messaging; what replaces it?
  - 4. Replace it with "If you have questions, you can send me a message from your patient portal by choosing a message topic." Same as ECURA-89 Q2.
- **Q5 [B CLIENT SOURCE]** Which rejection SMS wording is used: the Dev Spec text or a generic "log in for details" notice?
  - 5. "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps." It already carries no condition or medication. (Dev Spec §3.4)

## ECURA-383 — Visit Actions
_As a Provider, I should be able to refer a patient to in-person care at a chosen level, using a pre-filled message and note I can edit, so that the patient gets the right next step securely._

- **Q1 [B CLIENT SOURCE]** Which levels does the physician Refer dialog offer (design: Urgent Care / Emergency / call 911 / OB/GYN; CIF v7: ER / Urgent Care / PCP / Redirect)?
  - 1. ER, Urgent Care and PCP. No Redirect, OB/GYN or Specialist level; pregnancy uses PCP with "or OB/midwife". "For pregnancy rejections... use PCP and add 'or OB/midwife'... We don't need a separate OB level." (CIF v7 Legend)
- **Q2 [B CLIENT SOURCE]** What is the source of the pre-filled, editable message in the Refer dialog?
  - 2. Template B5 for ER and Urgent Care, and B4 wording for PCP, with an optional physician note. "B5. Referred for in-person care... physician selects urgency" (New Auto-Response Templates)
- **Q3 [B CLIENT SOURCE]** What is the referral email text?
  - 3. Template B5 text as the email. (New Auto-Response Templates)
- **Q4 [C RECOMMEND]** Does a physician referral also produce the downloadable In-Person Care Recommendation PDF?
  - 4. Yes. The same standardized PDF, showing the level the physician chose.
  - _Why:_ Dr. Perez wants "one standardized referral document across all conditions" (Questions Sheet R33).

## ECURA-384 — Visit Actions
_As a Provider, I should be able to complete the acknowledgment checklist before I can record any decision, so that every decision follows my own review of the case._

- **Q1 [B CLIENT SOURCE]** Is the acknowledgment one statement or a checklist of several items?
  - 1. One checkbox. "A single checkbox the physician must check before any action button is enabled." (Dev Spec §3.2)
- **Q2 [B CLIENT SOURCE]** What is the final acknowledgment text, given the design and prototype omit "pregnancy status"?
  - 2. "I have reviewed this patient's responses, allergies, medications, medical history, pregnancy status, state eligibility, and identity verification — and I confirm this visit is appropriate for asynchronous treatment." (Dev Spec §3.2)

## ECURA-385 — Visit Actions
_As a Provider, I should be able to have the chart note drafted from the intake answers and my decision, with the CIF internal note for each red-flag answer, and sign it when I decide, so that the visit record is complete and locked._

- **Q1 [B CLIENT SOURCE]** Which red-flag notes go into the chart note for each condition?
  - 1. The Clinical Notes text on each CIF v7 red-flag row; rows without a note go to Dr. Perez to fill. "A pre-written clinical note (provided in the CIF) must be auto-populated in the 'Internal Physician Notes' section" (CIF v7 Legend)
- **Q2 [A DECIDED]** Is the note signed with the stored signature image or a per-decision Draw/Type signature?
  - 2. The stored signature image; no per-decision signature pad.
- **Q3 [C RECOMMEND]** Does a clarification request save the chart note without locking it?
  - 3. Yes. It saves as a draft; the note locks only at the final decision.
  - _Why:_ The visit is still open, so the note must stay editable.

## ECURA-386 — Visit Actions
_As a Provider, I should be able to add to a signed chart note as a free text_

- **Q1 [C RECOMMEND]** Does each addendum show its author and time, and is it signed?
  - 1. Yes. Each addendum shows author, date and time and is signed with the stored signature image.
  - _Why:_ Standard medical-record practice; the signature image already exists.
- **Q2 [C RECOMMEND]** Can an addendum be edited or deleted once saved?
  - 2. No. Addenda are append-only; a mistake is fixed with another addendum.
  - _Why:_ Same rule as the locked chart note.
- **Q3 [C RECOMMEND]** Is there a length limit for an addendum?
  - 3. 2,000 characters.
  - _Why:_ Enough for a clinical correction; keeps the note readable.
- **Q4 [C RECOMMEND]** Are addenda recorded in the audit log?
  - 4. Yes, with author, time and visit.
  - _Why:_ All chart changes are audited (ECURA-433).
- **Q5 [A DECIDED]** Can Staff add addenda?
  - 5. No. Staff cannot see clinical notes.

## ECURA-387 — Visit Actions
_As a Provider, I should be able to review a work or school note request and issue a signed, locked PDF note built from the standard Ecura note template to the patient's portal, so that the patient has valid documentation._

- **Q1 [C RECOMMEND]** Can the Provider change the dates or content of a note before issuing it?
  - 1. Yes, within the rules: dates may be shortened inside the patient's request (max 5 consecutive days, start up to 3 days before submission) and free-text fields edited; the template layout stays fixed.
  - _Why:_ The physician signs the note, so she must be able to correct it; the date limits are already decided (ECURA-303 Q3).
- **Q2 [D CLIENT ONLY]** What is the add-on note price?
  - 2. Parked: same as ECURA-47 Q1 (add-on note price, to-discuss).
- **Q3 [A DECIDED]** Is the add-on charged when the prescription is approved but the note is not?
  - 3. No. The note add-on is charged only when the note is issued. Same as ECURA-305 Q2.
- **Q4 [C RECOMMEND]** Can an issued note be corrected or reissued?
  - 4. Yes, by voiding it and issuing a new version; the original stays on the record marked "Replaced".
  - _Why:_ Mirrors the prescription correction rule (cancel and replace); nothing is overwritten.

## ECURA-388 — Visit Actions
_As a Provider, I should be able to decline a work or school note request with a reason and an editable message, so that the patient is told the note was not issued and is not charged._

- **Q1 [C RECOMMEND]** What are the note-decline reasons and message text, given the library has no Work Note section?
  - 1. Reasons: Not enough information, Dates outside the allowed range, Note limit reached, Not appropriate for a note, Other. Message: "Your physician reviewed your request and is unable to issue a work or school note for this visit. You have not been charged for the note." Dr. Perez approves the text.
  - _Why:_ Covers the decided limits (5 days, 3-day backdate, per-patient limits) in one short standard message.
- **Q2 [A DECIDED]** For a note added to an acute visit, can the Provider decline the note while approving the prescription, and is the add-on charge dropped?
  - 2. Yes. The prescription is sent and the note shows "Declined" with the reason; the note add-on is not charged. Same as ECURA-330 Q2 / ECURA-305 Q2.

## ECURA-389 — Visit Actions
_As a Provider, I should be able to have a visit closed automatically as 'Closed – No Patient Response' when the patient does not answer my clarification request within 72 hours, so that no prescription is issued and the patient is not charged._

- **Q1 [C RECOMMEND]** Which queue tab shows visits closed for no response?
  - 1. Completed, with the label "Closed – No Patient Response". Same as ECURA-348 Q1.
  - _Why:_ One place for all closed visits.
- **Q2 [C RECOMMEND]** Is a patient reply arriving after closure blocked, or does it start a new visit?
  - 2. Blocked. The patient sees "This visit has closed. Please start a new visit." with a Start a new visit button.
  - _Why:_ The visit is closed at $0; a new visit keeps intake and billing clean.

## ECURA-390 — Visit Actions
_As a Provider, I should be able to override an automatic red-flag referral when the patient's reopen message shows a genuine mistake, confirming the override and having it recorded in the audit log, so that patients are not wrongly turned away._

- **Q1 [B CLIENT SOURCE]** Must the Provider review red-flag visits that have no reopen request?
  - 1. No mandatory review. They are saved and flagged for her record in the Referred list. "Please also save the visit and flag it in my dashboard so I have a record" (Dr. Perez, Questions Sheet R40)
- **Q2 [A DECIDED]** Is the override in scope, which red flags may be overridden, and is the patient message the only route?
  - 2. In scope, limited: on any declined red-flag visit the physician may "Reopen for correction"; the patient corrects and resubmits, normal review follows, charged only if approved. She can start it herself after reviewing; a patient request arrives through a structured message topic. Same as ECURA-77 Q2.
- **Q3 [A DECIDED]** Can Staff see reopen requests?
  - 3. No. They are clinical and Staff do not see clinical messages.
- **Q4 [A DECIDED]** May a Physician (not only the Super Admin) use the override?
  - 4. Yes. A Physician decides visits for assigned patients. At launch Dr. Perez is the only physician.

## ECURA-391 — Dashboard
_As a Provider, I should be able to see key queue metrics at the top of the Visit queue, so that I can see my workload at a glance._

- **Q1 [C RECOMMEND]** Do the queue KPI tiles stay, given the 2026-10-29 call decided to remove them but the latest design still shows them?
  - 1. Remove them; this story becomes Covered by the Dashboard story.
  - _Why:_ The call decision outranks the design, and the same figures sit on the Dashboard.
- **Q2 [C RECOMMEND]** Which flags count as "Flagged" on the tiles?
  - 2. Pending visits with a yellow flag (red-flag visits are not pending).
  - _Why:_ Red-flag visits are declined at submit, so only yellow flags are in the workload.
- **Q3 [C RECOMMEND]** Does "Rejected" include referrals and declines?
  - 3. Declines only; referrals are counted separately.
  - _Why:_ Referral and decline are different outcomes in every source.
- **Q4 [C RECOMMEND]** Which time zone defines "today"?
  - 4. Eastern Time.
  - _Why:_ Review hours are set in ET (7am–1am ET).
- **Q5 [C RECOMMEND]** Is "Revenue today" net of refunds?
  - 5. Yes, net of refunds issued that day.
  - _Why:_ Matches what the business actually keeps; same definition on the Dashboard and ledger.
- **Q6 [A DECIDED]** Does a Physician see the Revenue today tile?
  - 6. No. A Physician has no analytics or ledger access; only the Super Admin sees revenue.

## ECURA-392 — Dashboard
_As a Provider, I should be able to see how many visits came in, how much money was taken and how many I approved, for today, the last week, month or three months, compared against the same period before, so that I can tell whether things are improving._

- **Q1 [A DECIDED]** Can Staff see the Dashboard, given the actor "Provider" conflicts with the Physician restriction?
  - 1. No. The Dashboard is Super Admin only; the actor changes to Super Admin.
- **Q2 [C RECOMMEND]** Which periods are offered (call: today, 7, 90 days; design adds 30 days and "Current"), what does "Current" mean, and which time zone defines a day?
  - 2. Today, 7 days, 30 days and 90 days; drop "Current". Days are Eastern Time.
  - _Why:_ Keeps the call's periods plus the useful 30-day view; "Current" has no definition in any source.
- **Q3 [C RECOMMEND]** Is the approval rate based on all submitted visits or decided visits only?
  - 3. Decided visits only (approved ÷ approved + declined + referred).
  - _Why:_ Open visits would drag the rate down for reasons unrelated to quality.
- **Q4 [C RECOMMEND]** Is Revenue net of refunds?
  - 4. Yes, net of refunds. Same as ECURA-391 Q5.
  - _Why:_ One revenue definition across Dashboard and ledger.
- **Q5 [C RECOMMEND]** Do visits referred at intake (red flag at submit) count as submitted?
  - 5. Yes. They are submitted visits with the outcome Referred.
  - _Why:_ They are real visits saved on the dashboard (Questions Sheet R40).
- **Q6 [C RECOMMEND]** Do all five design layouts ship, or is one chosen?
  - 6. One: the KPI grid.
  - _Why:_ Five layouts multiply build and test effort for the same data.

## ECURA-393 — Dashboard
_As a Provider, I should be able to see how my visits ended, where the money came from, which conditions and states bring me the most work, and how much messaging the system handled itself, so that I understand what sits behind the headline numbers._

- **Q1 [C RECOMMEND]** Are "Clarification requested" and "Closed – No Patient Response" outcomes on the Dashboard?
  - 1. Yes, both.
  - _Why:_ They are real visit endings and show where patients drop off.
- **Q2 [C RECOMMEND]** Are refunds deducted from revenue by visit type?
  - 2. Yes. Revenue by visit type is net of refunds.
  - _Why:_ Same net definition as the headline revenue.
- **Q3 [C RECOMMEND]** How many conditions are listed in the top-conditions chart?
  - 3. Top 10, with "Other" for the rest.
  - _Why:_ Readable on one card; the full list is in reports.
- **Q4 [C RECOMMEND]** Which state list does the states chart use, and is the state the eligibility state given at visit start?
  - 4. No fixed list: it shows every state that has visits. The state is the eligibility state given at visit start.
  - _Why:_ Avoids waiting on the launch-state list; the eligibility state is the one tied to licensure.

## ECURA-394 — Rejection and Referral Workflow
_As a Provider, I should be able to see visits referred at triage in my Referred list with all their answers, so that I keep clinical oversight without delaying the patient's referral._

- **Q1 [A DECIDED]** How does the Provider act on a "genuine mistake" message for a referred visit (design offers Reopen visit and Decline)?
  - 1. Through "Reopen for correction" (limited option). Same as ECURA-77 Q2.
- **Q2 [B CLIENT SOURCE]** Which tab lists a recurrence-limit visit: Declined (design) or Referred (Requirements Summary)?
  - 2. Referred. "The patient sees a clear clinical explanation and a referral, not a system error — and is never charged." (Requirements Summary)

## ECURA-395 — Rejection and Referral Workflow
_As a Provider, I should be able to see every referral issued to a patient, so that I have a record of care routed outside Ecura._

- **Q1 [C RECOMMEND]** Is a per-patient list or filter of referrals needed beyond the Visit History tab?
  - 1. No. A "Referred" filter on the Visit History tab is enough.
  - _Why:_ One patient rarely has many referrals; no extra screen needed.
- **Q2 [C RECOMMEND]** Can the provider open the patient-facing In-Person Care Recommendation PDF from the case?
  - 2. Yes, read-only from the case.
  - _Why:_ The physician should see exactly what the patient received.
- **Q3 [B CLIENT SOURCE]** Which levels are shown for provider-decided referrals?
  - 3. ER, Urgent Care and PCP, the same as the Refer dialog. Same as ECURA-383 Q1. (CIF v7 Legend)
- **Q4 [C RECOMMEND]** Is a Redirect (start a different Ecura visit) listed as a referral at all?
  - 4. No. It is recorded as the outcome "Redirected to [condition]", not as a referral.
  - _Why:_ The patient stays within Ecura; the CIF v7 Legend says a Redirect never outranks a real referral.

## ECURA-396 — Clinical Decision Support
_As a Provider, I should be able to see an alert when a medication I am prescribing interacts with the patient's current medications, so that I avoid harmful combinations._

- **Q1 [C RECOMMEND]** What is the source of drug-interaction checking, and which severities are shown?
  - 1. The e-prescribing vendor's (ScriptSure) drug-interaction check plus the CIF interaction rules; show major and moderate interactions.
  - _Why:_ No client source names one; the vendor check comes with e-prescribing, and minor alerts cause alert fatigue.
- **Q2 [C RECOMMEND]** Does a severe interaction block approval or only warn?
  - 2. Warn only; the physician must acknowledge a major interaction with a reason before sending.
  - _Why:_ The clinician has final authority (Questions Sheet R30); the reason gives an audit trail.

## ECURA-397 — Clinical Decision Support
_As a Provider, I should be able to see a medicine greyed out when a medication conflicts with the patient's reported allergies, so that I do not prescribe an unsafe option._

- **Q1 [C RECOMMEND]** Can the Provider override a greyed (allergy-conflict) medication?
  - 1. Yes, with a confirmation and a required reason recorded on the visit.
  - _Why:_ The client prototype lets the physician pick it, and the clinician has final authority (Questions Sheet R30); the reason documents the decision.

## ECURA-398 — Clinical Decision Support
_As a Provider, I should be able to see greyed out medicines in case of pregnancy or a conflicting condition, so that I do not prescribe an unsafe option._

- **Q1 [B CLIENT SOURCE]** Where does the per-condition pregnancy grey-out list come from, given it was pending from Dr. Perez?
  - 1. From CIF v7, which carries the pregnancy-dependent hidden options per condition. "Pregnancy-dependent rules (rejections and hidden options) re-run on the updated status" (CIF v7)
- **Q2 [B CLIENT SOURCE]** Which conditions contraindicate which medications?
  - 2. Only as written in each condition's CIF; never inferred across conditions. "which is which is defined per condition in the CIF Library" (Requirements Summary)

## ECURA-399 — Clinical Decision Support
_As a Provider, I should be able to see the recommended dose for the patient's age when it applies, so that I prescribe the right amount._

- **Q1 [A DECIDED]** Does any condition need an age-specific dose, and what is the rule?
  - 1. No age-specific dosing. Age logic is done as option or flag rules (e.g. ED 65+ sildenafil 25 mg). Same as ECURA-74 Q2.

## ECURA-400 — Clinical Decision Support
_As a Provider, I should be able to see refill-specific flags (high blood pressure, abnormal TSH, overdue labs, a last fill too long ago, reported chest pain) on a refill case, so that I can judge whether a bridge prescription is safe._

- **Q1 [D CLIENT ONLY]** How long is "a last fill too long ago"?
  - 1. Parked: same as ECURA-320 Q1 (off-medication / last-fill thresholds from Dr. Perez).
- **Q2 [A DECIDED]** How do refill flags behave, given the Dev Spec makes them informational and red flags now auto-decline?
  - 2. A refill red flag works like any red flag: In-Person Care Recommendation at submit, saved and flagged, not charged. Other Dev Spec refill chips reach the physician as yellow flags.
- **Q3 [D CLIENT ONLY]** Which refill findings are red flags and which are yellow?
  - 3. Ask Dr. Perez to mark each refill flag (BP, TSH, labs overdue, last fill, chest pain) red or yellow. Tied to ECURA-285 Q1 and ECURA-320 Q1 (parked).
- **Q4 [D CLIENT ONLY]** Which BP thresholds apply (call 200/150 vs Dev Spec 150/95 and 180/110)?
  - 4. Parked: same as ECURA-285 Q1 (BP thresholds from Dr. Perez).

## ECURA-401 — Clinical Decision Support
_As a Provider, I can issue prescription only twice in a year for a similar condition_

- **Q1 [A DECIDED]** Is the twice-a-year limit enforced by the system before the visit, at approval, or left to the Provider?
  - 1. Both: the system stops a third bridge refill for the same condition at visit start, and the physician can still use template C3 for edge cases. Same as ECURA-287 Q1.
- **Q2 [A DECIDED]** Does the limit also apply to acute conditions, and what does "similar condition" mean?
  - 2. Bridge refills only; "similar" means the same refill condition. Acute conditions use the CIF v7 recurrence flags instead. Same as ECURA-56 Q2.
- **Q3 [A DECIDED]** Rolling 12 months or calendar year, and do only approved prescriptions count?
  - 3. Rolling 12 months from each approved refill; only approved refills count. Same as ECURA-287 Q2/Q3.
- **Q4 [C RECOMMEND]** What is the "too soon" interval?
  - 4. No separate interval. Refills use the 2-per-12-months limit; acute repeats use the CIF recurrence flags and the physician's "Duplicate therapy" reason.
  - _Why:_ Every case is already covered by an existing rule; another timer adds no safety.

## ECURA-402 — Clinical Decision Support
_As a Provider, I should be able to review a lab result the patient entered or uploaded, add a note, confirm it and mark older results superseded, so that refill decisions rest on verified values._

- **Q1 [B CLIENT SOURCE]** Do Phase 1 refills include a lab upload (Refill CIF asks only dates and status; Dev Spec lists "Lab upload")?
  - 1. Yes, optional: for hypertension, uploading a BMP image unlocks the 90-day supply; other labs are self-reported. Same as ECURA-285 Q2. (Dr. Perez email 28-Oct)
- **Q2 [C RECOMMEND]** Are "mark older results superseded" and a confirmed/verified status wanted?
  - 2. Keep a "Reviewed" confirmation (Dev Spec: "Physician reviews and confirms"); drop "superseded". Results are listed newest first.
  - _Why:_ Confirm has a client source; superseded has none and newest-first gives the same effect.

## ECURA-403 — Prescription Management
_As a Provider, I should be able to see the patient's selected medication pre-filled in the order, so that I do not re-enter it._

- **Q1 [C RECOMMEND]** What does the order show when the patient chose "Let my physician choose"?
  - 1. No pre-fill. The physician must pick a medication from the condition's list before Approve is enabled.
  - _Why:_ A default would look like a patient choice the patient never made.
- **Q2 [D CLIENT ONLY]** What is shown if a listed medication has no NDC or is discontinued in ScriptSure?
  - 2. Parked: same as ECURA-62 Q2 (missing/discontinued NDC, to-discuss).

## ECURA-404 — Prescription Management
_As a Provider, I should be able to change the medication, strength, directions, quantity or duration before the prescription is transmitted, so that the prescription fits the patient._

- **Q1 [B CLIENT SOURCE]** Which prescription fields are editable before transmission, and with what limits (story: strength, directions, quantity, duration; design: choose another listed medication only)?
  - 1. Medication, strength (from the Medication Library), directions, quantity, refills and duration. "Before transmission, prescriptions should be directly editable." (Dr. Perez, Questions Sheet R29; Dev Spec: "Physician can edit medication, sig, quantity, refills")
- **Q2 [C RECOMMEND]** Can the clinician prescribe a medication that is not on the condition's list?
  - 2. Yes, any non-controlled medication from the Medication Library, with a required reason.
  - _Why:_ The clinician has final authority over medication (Questions Sheet R30); the library keeps NDC and strength data valid.
- **Q3 [C RECOMMEND]** Should editing return to the order for a separate Approve & Prescribe, or does "Confirm & send updated prescription" approve and send in one step?
  - 3. One step: "Confirm & send updated prescription" approves and sends.
  - _Why:_ The Dev Spec makes approval one confirm action; a second step adds a click with no safety gain.

## ECURA-405 — Prescription Management
_As a Provider, I should be able to change the patient's selected medication during review without their confirmation, including one outside the condition's list, with a reason recorded and the patient notified, so that I keep final clinical authority._

- **Q1 [B CLIENT SOURCE]** Is requesting clarification required or optional for a material medication change?
  - 1. Optional; the system does not enforce it. "the clinician should be able to request clarification before approving the visit... No additional patient confirmation step should be required" (Dr. Perez, Questions Sheet R30)

## ECURA-406 — Prescription Management
_As a Provider, I should be able to see the patient's selected pharmacy with its address and contact details, so that the prescription goes to the right place._

- **Q1 [C RECOMMEND]** Is the pharmacy's fax number shown to the clinician?
  - 1. Yes, with address and phone, from the ScriptSure directory.
  - _Why:_ Pharmacies send stock-out and rejection notices by fax (call 2026-10-29).

## ECURA-407 — Prescription Management
_As a Provider, I should be able to send the prescription electronically to the selected pharmacy when I approve and the visit fee is charged successfully, so that the patient can collect it without delay._

- **Q1 [A DECIDED]** Is re-authentication required before approving a prescription (Dev Spec §7.1)?
  - 1. No. No 2FA or re-authentication before approving a prescription.
- **Q2 [A DECIDED]** Is a licensure check done before transmission (Dev Spec §7.4)?
  - 2. Yes. Transmission is blocked when the patient's state has no active licence. Same as ECURA-119 Q1.

## ECURA-408 — Prescription Management
_As a Provider, I should be able to see each prescription's transmission status and time, so that I can confirm the pharmacy received it._

- **Q1 [C RECOMMEND]** What is the full transmission status list and wording, and which statuses does the e-prescribing vendor return?
  - 1. Pending, Sent, Received by pharmacy (if ScriptSure returns it), Failed, Cancelled, Replaced. Thinkitive to confirm which acknowledgements ScriptSure returns.
  - _Why:_ Covers send, failure and correction; "Received" depends on the vendor.
- **Q2 [C RECOMMEND]** Does Phase 1 show a picked-up status?
  - 2. No, unless ScriptSure provides pickup data; then it is added later.
  - _Why:_ Dr. Perez called it "would be great", not required, and it depends on the vendor.

## ECURA-409 — Prescription Management
_As a Provider, I should be able to see a failed transmission retried once automatically and then resend it, change the pharmacy or cancel the prescription, so that the patient still gets the medication or the visit closes cleanly._

- **Q1 [C RECOMMEND]** Does the automatic retry apply now that the charge happens first?
  - 1. Yes. One automatic retry after the charge; the charge stays in place while the physician acts.
  - _Why:_ Retrying fixes most short outages; an unresolved failure is refunded (Questions Sheet R5).
- **Q2 [C RECOMMEND]** How is the clinician alerted to a failure, and is the patient told?
  - 2. A red "Transmission failed" badge in the queue plus an email to the physician. The patient is told only if the prescription is cancelled (with the refund).
  - _Why:_ The physician must act; telling the patient before she does only causes worry.
- **Q3 [C RECOMMEND]** Does cancelling refund automatically or create a refund for the administrator to approve?
  - 3. It opens the refund pre-filled "Unresolved transmission failure" for the Super Admin to confirm (at launch the same person).
  - _Why:_ Keeps the R6 rule that only an administrator approves refunds, at no extra effort.
- **Q4 [C RECOMMEND]** What status is recorded after a cancel?
  - 4. "Cancelled – refunded".
  - _Why:_ Shows both what happened to the prescription and the money.
- **Q5 [B CLIENT SOURCE]** Does the latest call (charge before transmit) govern over Dev Spec §6.1 (not approved, not charged on failure)?
  - 5. Yes. Charge at approval, then transmit; an unresolved failure is refunded in full. "A full refund... for duplicate charges, unresolved prescription transmission failures" (Questions Sheet R5)

## ECURA-410 — Prescription Management
_As a Provider, I should be able to maintain the pharmacy note for each condition within 210 characters, never naming a drug, dose or quantity, so that every prescription carries compliant pharmacy text._

- **Q1 [B CLIENT SOURCE]** Is the pharmacy note editable in Configuration or hard-coded per condition (Requirements Summary says both)?
  - 1. Editable per condition in Configuration. "editable by Ecura through an admin interface... pharmacy note text per condition" (Requirements Summary §6)
- **Q2 [A DECIDED]** Who can edit it?
  - 2. Super Admin only.
- **Q3 [C RECOMMEND]** Does the 210-character limit include the auto-added statute and universal footer?
  - 3. Yes. 210 is the whole notes field as sent; the editor shows the characters left after statute and footer.
  - _Why:_ The NCPDP limit applies to the field transmitted, not to the editable part.
- **Q4 [C RECOMMEND]** Should the system block a note that names a drug, dose or quantity, given the Pharmacy Toolkit's substitution template names drugs?
  - 4. Yes, block saving when the note contains a Medication Library drug name or a dose/quantity pattern, with "Pharmacy notes can't include a drug name, dose or quantity."
  - _Why:_ The Requirements Summary governs over the Toolkit ("Never place drug name, dosage, or quantity"), and a conflict forces a pharmacist callback.
- **Q5 [D CLIENT ONLY]** What is the statute text per state and the exact footer wording?
  - 5. Ask Dr. Perez for the statute text for each launch state and the universal footer wording (asynchronous encounter, no phone clarifications, fax and platform contact).

## ECURA-411 — Prescription Management
_As a Provider, I should be able to correct a transmitted prescription by cancelling it and issuing a replacement, with the pharmacy notified and the change documented, so that a sent prescription is never locked against correction._

- **Q1 [C RECOMMEND]** How is a correction documented on the locked chart note?
  - 1. As an automatic addendum naming the cancelled and the replacement prescription, with reason and time.
  - _Why:_ The note stays locked; Dr. Perez asked for documentation and an audit trail (Questions Sheet R29).
- **Q2 [C RECOMMEND]** Does the eRx vendor support cancellation messages?
  - 2. Use ScriptSure's cancel-prescription message; Thinkitive to confirm support with the vendor.
  - _Why:_ Internal vendor check, not a client question.
- **Q3 [C RECOMMEND]** Does any extra charge or refund apply to a correction?
  - 3. No. A correction is part of the same visit.
  - _Why:_ The patient paid for the visit; the correction fixes the clinician's order.
- **Q4 [B CLIENT SOURCE]** Is the patient notified of a correction, and with what wording?
  - 4. Yes. SMS: "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details." (client prototype)
- **Q5 [C RECOMMEND]** Can a correction send the replacement to a different pharmacy?
  - 5. Yes, when the patient asked for it or the first pharmacy cannot fill it.
  - _Why:_ Saves a separate pharmacy transfer.

## ECURA-412 — Prescription Management
_As a Provider, I should be able to change the patient's pharmacy during review, up until the prescription is transmitted, so that I can act on a patient's request without delaying their visit._

- **Q1 [A DECIDED]** Is a pharmacy change during review a patient request by message, or self-service until approval?
  - 1. Request by message; no self-service change after submission. Same as ECURA-242 Q1.
- **Q2 [C RECOMMEND]** Where does the clinician's pharmacy search look: the patient's current location, home address or a typed address?
  - 2. Around the visit's current pharmacy ZIP by default; the clinician can type any ZIP or address.
  - _Why:_ The clinician has no device location for the patient; the typed ZIP covers the patient's request.

## ECURA-416 — Messaging
_As a Provider, I should be able to work physician-review and reopened threads in a structured inbox with search, quick filters, unread markers, category tags and reference numbers, with the visit context beside them, so that no patient concern is missed._

- **Q1 [C RECOMMEND]** What is the inbox sort order?
  - 1. Priority threads first, then oldest first.
  - _Why:_ Escalations must be seen within 2 hours (Messaging Reference); oldest-first is fair within each group.
- **Q2 [B CLIENT SOURCE]** Which topics are marked Priority?
  - 2. Those the Messaging Reference marks priority, e.g. side effect – rash. "Side effect — rash... ESCALATE (PRIORITY)" (Messaging Reference §1)
- **Q3 [A DECIDED]** Can Staff see the inbox?
  - 3. Only admin/support threads (payment, pharmacy, technical), not clinical ones. Same as ECURA-110 Q2.

## ECURA-417 — Messaging
_As a Provider, I should be able to reply to a thread from a template or with my own text, so that I answer common questions consistently._

- **Q1 [C RECOMMEND]** Is there a length limit on a clinician reply?
  - 1. 2,000 characters.
  - _Why:_ Long enough for any reply; prevents pasted documents.

## ECURA-418 — Messaging
_As a Provider, I should be able to resolve a thread once it is dealt with, so that my inbox shows only open concerns while the patient can still reopen it within the messaging window._

- **Q1 [C RECOMMEND]** Does resolving a thread without a reply need a reason, and what are the options?
  - 1. No reason required; the thread shows "Resolved without a reply".
  - _Why:_ No client source asks for one, and the design already has the label.
- **Q2 [B CLIENT SOURCE]** When does the 7-day messaging window start: approval (2026-10-26) or submission (2026-10-29)?
  - 2. Messaging opens at submission; the 7 days count from approval. "After the visit has been approved" (Dr. Perez, call 2026-10-26); "as soon as they submit... they can send you the message" (call 2026-10-29)

## ECURA-419 — Messaging
_As a Provider, I should be able to send the patient a structured clarification request, so that I get the missing information before I decide._

- **Q1 [C RECOMMEND]** What does a "structured" clarification request contain?
  - 1. The physician's typed question plus an optional photo request.
  - _Why:_ Matches template B3 ({physician_question}); the photo request covers skin cases.
- **Q2 [C RECOMMEND]** How many questions per request and how many clarification rounds per visit?
  - 2. Up to 3 questions per request and 2 rounds per visit.
  - _Why:_ The Dev Spec says to use clarification sparingly; two rounds stay inside the 72-hour model.
- **Q3 [B CLIENT SOURCE]** Is the request sent by SMS or in the portal?
  - 3. In the portal, with an SMS that carries no details. "I understand my physician may send me follow-up questions through my patient portal" (CIF v7); SMS "Your Ecura Health physician has a follow-up question about your visit. Log in to your portal to respond." (Dev Spec §3.4)

## ECURA-420 — Messaging
_As a Provider, I should be able to have each patient message checked first for an emergency, then answered automatically when a matching template exists, and otherwise routed to me, so that I can manage message volume as a solo physician._

- **Q1 [C RECOMMEND]** Are the "4 hours" for Rx not received counted from visit submission (call) or from prescription sent time (Messaging Reference)?
  - 1. From the prescription sent time.
  - _Why:_ The pharmacy cannot have it before it is sent; the Messaging Reference templates use {rx_sent_time}.
- **Q2 [B CLIENT SOURCE]** For "not improving", is the auto-reply window "< 24 hours" (call) or "Day 1–2" (Messaging Reference)?
  - 2. Day 1–2, or the condition's own branch where given. "Symptoms not improving — Day 1–2 — INTAKE-ROUTED — expected timeline" (Messaging Reference §1)
- **Q3 [B CLIENT SOURCE]** Is orange/red urine with Pyridium an auto-reply (Messaging Reference) or physician review (call: "side effects does not have auto response")?
  - 3. Auto-reply (intake-routed) with expected-side-effect education. "Side effect — orange/red urine — Pyridium prescribed — INTAKE-ROUTED" (Messaging Reference §1)
- **Q4 [A DECIDED]** Does every auto-replied message also reach the clinician's queue, or only a notification?
  - 4. Only a notification: the pre-written reply is sent, the physician is notified and the thread locks. Only escalate routes go to the physician queue. Same as ECURA-92 Q1.
- **Q5 [D CLIENT ONLY]** Does Dr. Perez's pending autoresponder document match the Messaging Reference, Corrections and New Auto-Response Templates?
  - 5. Ask Dr. Perez to confirm that the Messaging Reference, the Corrections document and the New Auto-Response Templates are the complete final set, or to send the pending document.

## ECURA-421 — Messaging
_As a Provider, I should be able to configure, per condition, the sub-options a patient can pick under each message topic and the outcome each answer leads to (automatic reply, physician review or emergency screen), so that messages are routed correctly._

- **Q1 [C RECOMMEND]** What is the final topic list (Dev Spec names 5; the 10-29 call said "to be shortlisted")?
  - 1. The Dev Spec's 5 topics (Prescription status, Side effect, Not improving, Medication question, General) with sub-options from the Messaging Reference and New Auto-Response Templates; Dr. Perez trims them in the routing editor.
  - _Why:_ Uses the written sources as the starting set; the editor makes later changes cheap.
- **Q2 [C RECOMMEND]** Is there a per-condition sub-option/outcome editor, given the design shows only template settings?
  - 2. Yes. Add a routing editor per condition: topic, sub-option, outcome (auto-reply template, physician review or emergency screen) (design gap).
  - _Why:_ Routing is per condition + topic + sub-option in the Messaging Reference.
- **Q3 [A DECIDED]** Who can configure routing?
  - 3. Super Admin only.
- **Q4 [C RECOMMEND]** Are emergency outcomes configurable without a code change?
  - 4. Yes. Emergency screen (911 or 988) is one of the fixed outcomes the Super Admin can choose; only a new kind of outcome needs a release.
  - _Why:_ Same principle as flags per answer option (ECURA-44 / ECURA-68).
- **Q5 [C RECOMMEND]** Are routing changes versioned and audit-logged?
  - 5. Yes. Draft/publish with version history and an audit entry for each publish.
  - _Why:_ Supports the Messaging Reference rule to confirm routing "annually" and the draft/publish model.

## ECURA-422 — Messaging
_As a Provider, I should be able to see every emergency event a patient reaches in intake or messaging recorded on the visit and flagged at the top of my queue, so that I can follow up at my next review._

- **Q1 [A DECIDED]** Do only submitted (red-flag) visits record intake emergency events, given hard stops create no visit?
  - 1. Yes. Hard stops create no visit and keep only an audit entry; red-flag visits are saved and flagged. Same as ECURA-141 Q1.
- **Q2 [C RECOMMEND]** Is the 988 self-harm stop also recorded and flagged?
  - 2. Yes, the same as a 911 event, flagged at the top of the queue.
  - _Why:_ Self-harm is at least as serious as a 911 symptom and needs follow-up.
- **Q3 [C RECOMMEND]** Should the prescription be held on an emergency-reported case (design: Issue refund / Send prescription)?
  - 3. No hold. An emergency reported in messaging is flagged for follow-up; it does not hold or recall a prescription.
  - _Why:_ No source states a hold, and a sent prescription cannot be held.

## ECURA-423 — Messaging
_As a Provider, I should be able to see every automatic reply the system sent on my behalf and follow up on or correct any of them, so that I remain accountable for every clinical message that leaves the platform._

- **Q1 [A DECIDED]** Is an auto-sent reply also escalated to the physician, or only notified?
  - 1. Notified only; only escalate routes go to the physician queue. Same as ECURA-92 Q1.
- **Q2 [C RECOMMEND]** How is a sent auto-reply "corrected": a follow-up message or editing the stored reply?
  - 2. A follow-up correction message in the same thread; the original reply is never edited.
  - _Why:_ Keeps the record of what the patient actually received.
- **Q3 [B CLIENT SOURCE]** How is the review sample drawn, and how is a review recorded?
  - 3. Monthly random sample of intake-routed threads, at least 10% or 20 threads; each marked Correct or Error with a note. "Reviewing a random sample of intake-routed threads monthly (minimum 10% of volume or 20 threads, whichever is greater)" (Messaging Reference §5)

## ECURA-424 — Messaging
_As a Provider, I should be able to have the system message the patient on its own at each stage of their visit — received, approved, more info needed, not approved, referred, expiring and expired — so that patients always know where things stand._

- **Q1 [C RECOMMEND]** Which channel is used per stage: email (templates "We'll email you") or SMS (Dev Spec texts)?
  - 1. Portal message and email with the Part B wording at every stage, plus the Dev Spec SMS (no details) where the patient consented to SMS.
  - _Why:_ Uses both client sources; SMS stays PHI-free per the Dev Spec.
- **Q2 [C RECOMMEND]** Do Thinkitive's built status emails replace the Part B templates?
  - 2. No. Use the Part B wording written by Dr. Perez.
  - _Why:_ Client-written text outranks Thinkitive's; the template note leaves the choice open.
- **Q3 [C RECOMMEND]** Is template B6 used for both the 24-hour and 48-hour reminders?
  - 3. Yes; {expiry_time} fills the closing time.
  - _Why:_ B6 already has the variable; one template is enough.
- **Q4 [D CLIENT ONLY]** How long does an unreviewed visit wait before it expires?
  - 4. Parked: same as ECURA-122 Q1 (unreviewed-visit expiry value from Dr. Perez).

## ECURA-425 — Messaging
_As a Provider, I should be able to have each automatic message fill in its own details — name, condition, medication, pharmacy, reopening time, expected decision time and visit link — worked out from my review hours, so that no patient sees a blank gap._

- **Q1 [A DECIDED]** On which days do the 7am–1am ET review hours apply?
  - 1. 7 days a week. Same as ECURA-113 Q2.
- **Q2 [C RECOMMEND]** What is sent when a variable value is missing (e.g. no reference number)?
  - 2. Drop the sentence that holds the missing value; never send a blank or placeholder.
  - _Why:_ The Messaging Reference says no patient should "ever display unfilled variable placeholders"; dropping the sentence keeps the reply automatic.

## ECURA-427 — Payments
_As a Provider, I should be able to see the payment status of each visit, so that I know which visits have been charged._

- **Q1 [C RECOMMEND]** What is the full list of provider-side payment status values?
  - 1. Not charged yet, Charged, No charge, Payment failed, Refund requested, Refunded, Refund declined.
  - _Why:_ Mirrors the patient list plus Refund requested, which the provider must act on.

## ECURA-428 — Payments
_As a Provider, I should be able to review refund requests in the visit queue's Refund section and approve a full refund or decline it with a message to the patient, so that the patient does not pay for a service they did not receive._

- **Q1 [D CLIENT ONLY]** Are partial refunds allowed?
  - 1. Ask Dr. Perez (A11). Full amount only until she decides.
- **Q2 [B CLIENT SOURCE]** What other reasons qualify for a refund?
  - 2. Duplicate charges, unresolved prescription transmission failures, other errors that stop delivery. (Dr. Perez, Questions Sheet R5)
- **Q3 [C RECOMMEND]** Is a duplicate-visit refund also limited to 48 hours?
  - 3. Yes, the same 48 hours from approval.
  - _Why:_ One window is easier to explain and enforce.
- **Q4 [A DECIDED]** Which roles can decide refunds?
  - 4. Super Admin only. Same as ECURA-110 Q2.

## ECURA-429 — Payments
_As a Provider, I should be able to view all transactions and refunds, so that I can reconcile revenue._

- **Q1 [C RECOMMEND]** Can Staff open the transaction ledger?
  - 1. No. Staff see per-patient payment status, amounts and receipts only.
  - _Why:_ The ledger is business data; Staff only need it per patient to answer calls (ECURA-110 Q2).
- **Q2 [A DECIDED]** Who is the actor, given "Provider" conflicts with the Physician ledger restriction?
  - 2. The Super Admin; the story actor changes to Super Admin.
- **Q3 [C RECOMMEND]** Which columns does the ledger show?
  - 3. Date, visit ID, patient, type (charge/refund), amount, card brand + last 4, status.
  - _Why:_ Enough to match processor payouts; no clinical data.
- **Q4 [C RECOMMEND]** Are failed charges listed?
  - 4. Yes, with status Failed and $0 collected.
  - _Why:_ Needed to follow up and reconcile with the processor.
- **Q5 [C RECOMMEND]** Is there an export, and in which format?
  - 5. Yes, CSV of the filtered range.
  - _Why:_ CSV is the reports format in the PRD.
- **Q6 [C RECOMMEND]** Are totals (charged, refunded, net) shown for the range, and must they match the Dashboard revenue?
  - 6. Yes. Totals for charged, refunded and net; net matches Dashboard revenue for the same range.
  - _Why:_ One revenue definition everywhere (net of refunds).

## ECURA-430 — Payments
_As Staff or a Provider, I should be able to enter a patient's card in secure fields in the Provider Portal when the patient calls the clinic, so that the patient can complete the visit._

- **Q1 [D CLIENT ONLY]** Which payment vendor is used?
  - 1. Ask Dr. Perez to confirm Stripe (her first choice) as final.
- **Q2 [C RECOMMEND]** What does the portal user see of the card after saving?
  - 2. Brand, last 4 digits and expiry only.
  - _Why:_ All a caller needs to confirm the card; the full number never reaches Ecura.
- **Q3 [C RECOMMEND]** Does a card entered by Staff become the default card?
  - 3. Only if the patient has no card yet, or Staff tick "Make default" with the patient's agreement.
  - _Why:_ Avoids silently changing which card is charged.
- **Q4 [C RECOMMEND]** Is the patient notified when a card is added for them?
  - 4. Yes. Email: "A card ending [last 4] was added to your account by Ecura Health."
  - _Why:_ Account-security notice; no clinical detail.

## ECURA-431 — Payments
_As a Provider, I should be able to charge a patient's updated card after a failed payment and then send the prescription, so that the visit completes without the patient starting again._

- **Q1 [C RECOMMEND]** How long does a visit with a failed payment stay open?
  - 1. 72 hours. Same as ECURA-381 Q2.
  - _Why:_ One rule across the failed-payment stories.
- **Q2 [A DECIDED]** Is the charge the original amount?
  - 2. Yes, the price shown when the visit started.

## ECURA-432 — Payments
_As a Provider, I should be able to refund a charged visit myself with a reason and internal note, so that a known error is corrected without waiting for the patient._

- **Q1 [B CLIENT SOURCE]** What is the refund reason list?
  - 1. Duplicate charge, Unresolved prescription transmission failure, Other error preventing delivery, plus Other with a note. (Dr. Perez, Questions Sheet R5)
- **Q2 [C RECOMMEND]** Is the amount field editable, given refunds are full amount for now?
  - 2. Read-only, full amount, until Dr. Perez decides on partial refunds (ECURA-428 Q1).
  - _Why:_ Removes the chance of a wrong partial amount.
- **Q3 [C RECOMMEND]** Is the patient notified of a provider-issued refund?
  - 3. Yes, by email, and the receipt shows the refund.
  - _Why:_ Patients must know money is coming back.
- **Q4 [A DECIDED]** Which roles may issue it?
  - 4. Super Admin only. Same as ECURA-110 Q2.

## ECURA-433 — Audit Logs
_As a System, I should record an audit entry for every view or change of patient data, clinical decision, prescription, charge, refund, sign-in and configuration change, so that all activity can be traced._

- **Q1 [C RECOMMEND]** Are failed sign-in attempts recorded?
  - 1. Yes, including lockouts.
  - _Why:_ Needed to investigate account attacks; HIPAA expects access attempts to be logged.
- **Q2 [C RECOMMEND]** Are previous/new values of a PHI field stored in full in the audit log?
  - 2. Yes, in full, in the append-only log that only the Super Admin can view.
  - _Why:_ The log must show what changed (ECURA-434); access is already restricted.
- **Q3 [C RECOMMEND]** Which category holds sign-in events and patient-data changes?
  - 3. Sign-in events (sign-in, sign-out, failed, lockout) go under "Sign-in"; patient-data edits under "Patient record changes".
  - _Why:_ "Signed out" is not record access; separate categories make filtering clear.

## ECURA-434 — Audit Logs
_As a Provider, I should be able to view, filter and export the audit log and see the previous and new value of each change, so that I can trace who did what and share it for compliance review._

- **Q1 [C RECOMMEND]** Which date-range options are offered besides "Last 30 days"?
  - 1. Today, 7 days, 30 days, 90 days and a custom range.
  - _Why:_ Same periods as the Dashboard plus custom for compliance requests.
- **Q2 [C RECOMMEND]** The previous/new value view is not in the latest design; should it be added?
  - 2. Yes. Each change row expands to show previous and new value (design gap).
  - _Why:_ The story requires it and the data is stored.
- **Q3 [C RECOMMEND]** What is the export format?
  - 3. CSV.
  - _Why:_ CSV is the reports format in the PRD.
- **Q4 [C RECOMMEND]** Can a Physician or Staff view the full log or only their own entries?
  - 4. Neither: the audit log is Super Admin only.
  - _Why:_ The log holds PHI values and every user's actions.

## ECURA-435 — Audit Logs
_As a Provider, I should be able to see a visit's audit trail of patient input, system auto-populated items and my acknowledgment, changes and decision, so that I can confirm how the visit was handled._

- **Q1 [C RECOMMEND]** Where is the visit audit trail shown on the case, and is it the audit log filtered to the visit?
  - 1. An "Audit trail" tab on the case, showing the audit log filtered to that visit (Super Admin and the physician on the case).
  - _Why:_ Reuses the log; no second record to keep in sync.

## ECURA-436 — Audit Logs
_As a System, I should keep audit entries append-only for at least 6 years, block every user from editing or deleting them, and limit audit log access to permitted roles, so that the audit trail can be trusted._

- **Q1 [B CLIENT SOURCE]** What is the audit retention: at least 6 years or permanent (Dev Spec §7.2)?
  - 1. Permanent. "Permanent — never purged. Audit log is the legal paper trail." (Dev Spec §7.2)
- **Q2 [C RECOMMEND]** Which roles may access the audit log?
  - 2. Super Admin only.
  - _Why:_ Same as ECURA-434 Q4.

## ECURA-440 — Structured Messaging
_As a Patient, I should be able to send a message about a visit within its 7-day messaging window by choosing a topic and reason, with an optional short detail of up to 300 characters and no free-text field, and be told when the window has closed._

- **Q1 [C RECOMMEND]** What is the final topic and sub-option list?
  - 1. The Dev Spec's 5 topics with sub-options from the Messaging Reference and New Auto-Response Templates; Dr. Perez trims them in the routing editor. Same as ECURA-421 Q1.
  - _Why:_ Written sources as the start; editable later.
- **Q2 [B CLIENT SOURCE]** When does the 7-day window start: approval or submission?
  - 2. Messaging opens at submission; the 7 days count from approval. Same as ECURA-418 Q2. (Dr. Perez, calls 2026-10-26 and 2026-10-29)
- **Q3 [B CLIENT SOURCE]** What is the review-time target for follow-up messages?
  - 3. Within 2 hours during review hours. "Reviewing all escalation threads within 2 hours of physician notification during operating hours" (Messaging Reference §5)

## ECURA-441 — Structured Messaging
_As a Patient, I should be able to search and filter my messages, read replies, mark a thread resolved and reopen a concern that was not solved within the messaging window, so that I can still get help in a structured way._

- **Q1 [C RECOMMEND]** Which fields does message search match?
  - 1. Condition, topic, reference number and visit date.
  - _Why:_ What a patient remembers about a thread.
- **Q2 [C RECOMMEND]** What are the four "This didn't answer my question" reason options?
  - 2. 1) My question wasn't answered, 2) My symptoms are worse or different, 3) I need help with my prescription or pharmacy, 4) I have a new problem (starts a new visit).
  - _Why:_ Fits the Messaging Reference: options 1–3 escalate, option 4 routes to new intake.

## ECURA-442 — Structured Messaging
_As a Patient, I should be able to see a full-screen 911 alert, or the 988 line for thoughts of self-harm, when I select a serious symptom in a message, so that I get help right away instead of waiting for a reply._

- **Q1 [C RECOMMEND]** Does the same logging and flag apply to the 988 self-harm stop?
  - 1. Yes. Same as ECURA-422 Q2.
  - _Why:_ Self-harm needs the same follow-up as a 911 event.

## ECURA-443 — Payment Processing
_As a Patient, I should be able to save my credit or debit card during the visit without being charged, so that I am charged only if the Physician approves my visit._

- **Q1 [A DECIDED]** Where is the card captured, given the 11-02 call removed payment before submission but the work-note flow still collects it before the waiting screen?
  - 1. After the questionnaire is accepted: photos > ID > home address > pharmacy > card; the payment step's "Submit visit" is the final submission. Same as ECURA-245 Q1 / ECURA-269 Q1.
- **Q2 [B CLIENT SOURCE]** Is there an authorization hold at submission (Dev Spec PaymentIntent requires_capture) or just a saved card?
  - 2. Saved card, no hold; the charge runs on approval. "no pre-authorization hold that reads as a charge to the patient" (Requirements Summary)
- **Q3 [D CLIENT ONLY]** Which payment vendor is used?
  - 3. Ask Dr. Perez to confirm Stripe (her first choice) as final. Same as ECURA-430 Q1.
- **Q4 [A DECIDED]** What is the refill visit price ($49.99 Requirements Summary vs $39.99 Dev Spec and design)?
  - 4. $39.99. Same as ECURA-168 Q2.

## ECURA-444 — Payment Processing
_As a Patient, I should be able to view, search and filter my payments and download a standard Ecura Health receipt for each one, including $0 visits and refunds, so that I can see I was charged only for approved care._

- **Q1 [C RECOMMEND]** May the payments list show the condition and medication, given the receipt must not show the condition?
  - 1. Yes in the signed-in list; the receipt itself shows only "Telemedicine Consultation" (Questions Sheet R16).
  - _Why:_ The list is behind sign-in; the receipt is the document patients share.
- **Q2 [C RECOMMEND]** Is a receipt produced for $0 visits, or only a $0 history entry?
  - 2. Both: a $0 entry and a downloadable $0.00 receipt marked "No charge".
  - _Why:_ Makes pay-on-approval "visibly demonstrated" (Requirements Summary) for patients who need proof.

## ECURA-445 — Payment Processing
_As a Patient, I should be able to add a card, set a default card and delete a card in my account, so that the right card is used for my visits._

- **Q1 [C RECOMMEND]** Which card details are shown (brand, last 4, expiry come from the SRS only)?
  - 1. Brand, last 4 and expiry.
  - _Why:_ Standard processor data; enough to tell cards apart.
- **Q2 [C RECOMMEND]** If the default card is deleted while other cards remain, which becomes the default?
  - 2. The most recently added remaining card, with a notice "Your default card is now [brand] ending [last 4]."
  - _Why:_ Predictable and visible to the patient.
- **Q3 [C RECOMMEND]** Is "This card is used for an open visit. Add another card first." (SRS only) approved?
  - 3. Yes, keep it.
  - _Why:_ An open visit must keep a card to charge on approval.

## ECURA-446 — Payment Processing
_As a Patient, I should be able to be told when my payment fails that my prescription was not sent, and update my card or pay from my portal, so that my care is not blocked by a card problem._

- **Q1 [C RECOMMEND]** Is the failed charge retried automatically before the patient is alerted?
  - 1. No. The patient is alerted at once to update the card. Same as ECURA-381 Q3.
  - _Why:_ Declines rarely succeed on retry; a fast alert gets the prescription out sooner.
- **Q2 [C RECOMMEND]** How long does a visit with a failed payment stay open, and what is its status meanwhile?
  - 2. 72 hours with status "Payment failed", then "Closed – Payment not completed" at $0. Same as ECURA-381 Q2.
  - _Why:_ One rule across the failed-payment stories.

## ECURA-447 — Payment Processing
_As a Patient, I should be able to request a full refund from my visit in the portal within 48 hours of approval, choosing a reason such as a duplicate visit or an undelivered prescription, so that I am not charged for care I did not receive._

- **Q1 [B CLIENT SOURCE]** Which other reasons qualify for a patient refund request?
  - 1. Duplicate charge, unresolved prescription transmission failure, other error that stops delivery; Dr. Perez may add scenarios later. (Dr. Perez, Questions Sheet R5)
- **Q2 [C RECOMMEND]** Do the 48 hours start at approval, and is a duplicate-visit refund also limited to 48 hours?
  - 2. Yes to both: 48 hours from approval (the charge).
  - _Why:_ One window is easier to explain and enforce.

## ECURA-448 — Visit Management
_As a Patient, I should be able to see my visit status, my identity verification status and expected review time in real time, with a timeline of what has happened and an explanation of its pharmacy status, so that I know where my visit stands._

- **Q1 [C RECOMMEND]** Which single patient-facing label is used for a closed visit (template B7 "Visit expired" covers both no reply and incomplete steps)?
  - 1. "Closed" with a reason line: "No reply to your physician's question" or "Required steps not completed". You have not been charged.
  - _Why:_ One label, with the reason the patient needs.
- **Q2 [D CLIENT ONLY]** Can an unreviewed visit also expire, and after how long?
  - 2. Parked: same as ECURA-122 Q1 (unreviewed-visit expiry value from Dr. Perez).
- **Q3 [A DECIDED]** On which days do the review hours apply?
  - 3. 7am–1am ET, 7 days a week. Same as ECURA-113 Q2.
- **Q4 [C RECOMMEND]** What is the full list of timeline events?
  - 4. Submitted, Physician question sent, Reply received, Approved, Payment failed, Card updated, Prescription sent, Pharmacy changed, Declined / Referred, Refund requested, Refunded, Closed.
  - _Why:_ Every patient-visible event in the decided flows.
- **Q5 [C RECOMMEND]** What are the pharmacy status values and their patient-facing explanations?
  - 5. Waiting for approval, Sent ("Your pharmacy has your prescription"), Received by pharmacy, Failed ("We're resending it"), Cancelled.
  - _Why:_ Matches the provider transmission statuses in plain words.

## ECURA-449 — Visit Management
_As a Patient, I should be able to see a confirmation when I submit my visit, with my selected medication's information, how my prescription will reach my pharmacy and when the Physician will review it, so that I know what happens next._

- **Q1 [C RECOMMEND]** Which medication details does the confirmation show, and does it say the selection is a preference?
  - 1. Name, strength and directions, with "Your physician may change this based on your answers."
  - _Why:_ The selection is a preference, not a guarantee (Questions Sheet R30).
- **Q2 [A DECIDED]** Should only Personalized Notes whose CIF v7 rule is approved be shown?
  - 2. No. CIF v7 rows are built as written until Dr. Perez approves them. Same as ECURA-275 Q2/Q3.
- **Q3 [C RECOMMEND]** Is Thinkitive's visit-status email wording or the Part B template wording used?
  - 3. Part B wording. Same as ECURA-424 Q2.
  - _Why:_ Client-written text outranks Thinkitive's.

## ECURA-450 — Visit Management
_As a Patient, I should be able to view my past visits with the condition, date, visit type and outcome, and search and filter them, so that I can refer back to the care I received._

- **Q1 [A DECIDED]** Which visit-type labels are shown (design "New visit" vs Acute / Refill), and is Work/School Note a third type?
  - 1. "New Visit", "Bridge Refill" and "Work or School Note". Same as ECURA-149 Q1.
- **Q2 [C RECOMMEND]** Which filter values are offered?
  - 2. All, In progress, Treated, Not treated, Referred.
  - _Why:_ Adds Referred, a plain-language outcome in the Requirements Summary.
- **Q3 [C RECOMMEND]** Which fields does visit search match?
  - 3. Condition name and visit ID; dates use a date filter.
  - _Why:_ What patients look for; no client source defines it.

## ECURA-451 — Visit Management
_As a Patient, I should be able to view and download a Prescription_

- **Q1 [D CLIENT ONLY]** What is the full AVS field list, given ecura-avs-template-generic.html is not in the repo?
  - 1. Ask Dr. Perez to resend ecura-avs-template-generic.html with its variable list.

## ECURA-452 — Visit Management
_As a Patient, I should be able to answer the Physician's clarification request in my portal and be reminded before it closes, so that my visit can continue to a decision._

- **Q1 [C RECOMMEND]** Can the patient attach a new photo to a clarification reply?
  - 1. Yes, when the physician's request asks for a photo.
  - _Why:_ Skin cases often need a clearer photo; gating it keeps replies structured.
- **Q2 [C RECOMMEND]** Is template B6 used for both the 24-hour and 48-hour reminders?
  - 2. Yes. Same as ECURA-424 Q3.
  - _Why:_ B6 already carries {expiry_time}.

## ECURA-453 — Visit Management
_As a Patient, I should be able to view a referral page for a visit that was not approved or was referred, with the next step, the Physician's note and $0 charged, so that I know where to get in-person care._

- **Q1 [A DECIDED]** What is the fallback when location access is denied, and the data source for urgent cares?
  - 1. A maps/places API around the device location; if denied, ask for a ZIP; with no ZIP, show the recommendation without a list. Same as ECURA-150 Q2.
- **Q2 [B CLIENT SOURCE]** Which next-step levels are allowed (design adds Specialist; templates give urgent care, ER and primary care)?
  - 2. ER, Urgent Care and PCP; no Specialist. (CIF v7 Legend, Referral urgency)
- **Q3 [B CLIENT SOURCE]** What reason text, if any, appears for physician declines and referrals (Requirements Summary "clinical reason" vs Questions Sheet R33 no disclosure)?
  - 3. No trigger or criteria; only the physician's own note if she adds one. "The document must NOT disclose the specific red flag, questionnaire response, or exclusion criteria" (Dr. Perez, Questions Sheet R33)

## ECURA-454 — Visit Management
_As a Patient, I should be able to download my In-Person Care Recommendation as a PDF from my portal, so that I can take it with me when I seek care._

- **Q1 [B CLIENT SOURCE]** Does the PDF replace the "referrals are pages, not files" rule (Requirements Summary)?
  - 1. Yes. "there should also be downloadable as a PDF in the portal" (Dr. Perez, Questions Sheet R33, newer and higher)
- **Q2 [C RECOMMEND]** Do physician referrals and declines also get the PDF?
  - 2. Physician referrals yes; declines no (they show the decline page and the physician's note).
  - _Why:_ The PDF is an In-Person Care Recommendation; a decline without a referral has no level of care.
- **Q3 [C RECOMMEND]** When the only red flags are Redirects, is a PDF produced?
  - 3. No. The patient sees a redirect to the other Ecura condition instead.
  - _Why:_ A Redirect is "start a different Ecura visit" (CIF v7), not in-person care.

## ECURA-455 — Visit Management
_As a Patient, I should be able to start a new visit from my portal without re-entering information already on file, so that I can get care for another issue quickly._

- **Q1 [B CLIENT SOURCE]** Which fields are reused and which are re-confirmed on a new visit?
  - 1. Shown and confirmed: allergies, medications, medical conditions, height/weight; from the profile: DOB, sex at birth; asked fresh: pregnancy/breastfeeding. ID reused for 2 years (ECURA-228 Q3); preferred pharmacy and default card pre-selected. (CIF v7 engine rows)
- **Q2 [C RECOMMEND]** May a patient start a new visit for a condition that already has an open visit?
  - 2. No. Show "You already have an open visit for [condition]." with a link to it.
  - _Why:_ Prevents duplicate visits and duplicate-charge refunds.

## ECURA-456 — Visit Management
_As a Patient, I should be able to view, search and filter my current and past prescriptions with their pharmacy status, as read-only records with no refill request or download, so that I know what to collect and when I need a refill visit._

- **Q1 [C RECOMMEND]** Which filter values does the prescriptions list offer?
  - 1. All, Current, Past.
  - _Why:_ Matches the design; no client source.
- **Q2 [C RECOMMEND]** Which fields does prescription search match?
  - 2. Medication name and pharmacy name.
  - _Why:_ What patients look for on this screen.
- **Q3 [C RECOMMEND]** May a "Start a refill visit" link appear on Prescriptions (Requirements Summary: no refill button; design and 10-29 call show one)?
  - 3. Yes, for refill-eligible conditions only; it starts a new Bridge Refill visit, not a refill request.
  - _Why:_ Keeps "refills are new visits" (Requirements Summary) while giving the shortcut the call showed.

## ECURA-457 — Visit Management
_As a Patient, I should be able to view the consents I gave, each with its date, so that I have a record of what I agreed to._

- **Q1 [D CLIENT ONLY]** What is the final consent list?
  - 1. Parked: same as ECURA-143 Q1 (legal texts from Dr. Perez's lawyers).
- **Q2 [C RECOMMEND]** Can the patient download the signed form?
  - 2. Yes, a PDF of the version accepted, with date.
  - _Why:_ A record the patient can keep; versions are stored anyway.
- **Q3 [C RECOMMEND]** Can a consent be withdrawn or updated from the portal?
  - 3. SMS consent can be turned off in settings; other consents only through support ("Contact support to update consent records", client prototype).
  - _Why:_ Required consents gate care, so withdrawing them needs a human.

## ECURA-458 — Visit Management
_As a Patient, I should be able to cancel my visit before the Physician decides, so that I am not charged for care I no longer need._

- **Q1 [D CLIENT ONLY]** May patients cancel a waiting visit?
  - 1. Ask Dr. Perez (open item in the New Auto-Response Templates: "Whether patients can cancel a waiting visit").
- **Q2 [B CLIENT SOURCE]** Is "Cancel my visit" a button or a structured message topic, and is there a confirmation step?
  - 2. A structured message topic, with a confirmation step. "Patient selects 'Cancel my visit' before a physician decision." (New Auto-Response Templates D2)

## ECURA-459 — Visit Management
_As a Patient, I should be able to keep using my portal after my visit and messaging window end, so that I can see my records and start new visits._

- **Q1 [B CLIENT SOURCE]** When does the one-week window start?
  - 1. Messaging opens at submission; the 7 days count from approval. Same as ECURA-418 Q2. (Dr. Perez, calls 2026-10-26 and 2026-10-29)

## ECURA-460 — Visit Management
_As a Patient, I should be able to download my approved note from the portal, so that I can give it to my employer or school._

- **Q1 [D CLIENT ONLY]** Has Dr. Perez seen and approved the provider note flow?
  - 1. Show Dr. Perez the provider note flow (view request, write note, patient download) and get her approval (MOM 2026-11-02 A2).
- **Q2 [A DECIDED]** When is the note fee charged, and is it charged if the visit itself is not approved?
  - 2. The combined total is shown when the note is added; the note part is charged only when the note is issued, the visit fee only on approval. Same as ECURA-330 Q3 / ECURA-305 Q2.
- **Q3 [D CLIENT ONLY]** What is the note fee?
  - 3. Parked: same as ECURA-47 Q1 (add-on note price). The client prototype shows $39.99 for a standalone note visit.
- **Q4 [C RECOMMEND]** Can an issued note be corrected or reissued?
  - 4. Yes, void and reissue a new version; the original stays marked "Replaced". Same as ECURA-387 Q4.
  - _Why:_ Same rule on both portals.

## ECURA-461 — Visit Management
_As a Patient, I should be able to see my active or unfinished visit and recent records when I sign in, so that I see what needs my attention first._

- **Q1 [C RECOMMEND]** What message is shown when the patient has no visits yet?
  - 1. "You have no visits yet." with a Start a visit button.
  - _Why:_ Gives a clear next step.
- **Q2 [C RECOMMEND]** How many recent prescriptions and visits does Home list?
  - 2. The 3 most recent of each, with View all links.
  - _Why:_ Fits a phone screen.

## ECURA-462 — Visit Management
_As a Patient, I should be able to leave an unfinished visit and return to the exact step later, so that I do not lose my progress._

- **Q1 [C RECOMMEND]** How long is an unfinished visit kept, and what is shown when an expired one is opened?
  - 1. 14 days, configurable. On opening: "This visit expired because it wasn't finished. Please start a new visit."
  - _Why:_ Long enough to return; nothing is charged or reviewed for an unfinished visit.
- **Q2 [C RECOMMEND]** Is the current-state question re-asked when a patient resumes on a later day?
  - 2. Yes. The state is re-confirmed on every resume.
  - _Why:_ Licensure depends on where the patient is at submission.
- **Q3 [C RECOMMEND]** Does Ecura follow up patients who drop off mid-process?
  - 3. No automated follow-up at launch; drop-offs are counted in analytics.
  - _Why:_ Avoids unsolicited messages and consent issues until Dr. Perez asks for it.

## ECURA-463 — Communication & Notifications
_As a Patient, I should be able to receive text updates about my visit status, so that I know when to check my portal._

- **Q1 [C RECOMMEND]** Which other events send a text?
  - 1. Clarification reminders (24 h, 48 h), payment failed, new physician reply, refund outcome. All within the 3-per-24-hours cap and with no details.
  - _Why:_ Each needs the patient to act or know; the cap and no-PHI rule are from the Dev Spec.
- **Q2 [B CLIENT SOURCE]** Which rejection text wording is used?
  - 2. "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps." (Dev Spec §3.4; it already carries no details)

## ECURA-464 — Communication & Notifications
_As a Patient, I should be able to receive email confirmations of key visit events, so that I have a record outside the portal._

- **Q1 [A DECIDED]** What amount does the approval email show for a refill visit?
  - 1. $39.99. Same as ECURA-168 Q2.
- **Q2 [D CLIENT ONLY]** What amount does it show for a visit with a note add-on?
  - 2. Parked: same as ECURA-47 Q1 (add-on note price).
- **Q3 [B CLIENT SOURCE]** May emails name the condition, medication and pharmacy (B-templates do; SRS says no)?
  - 3. Yes, as Dr. Perez's templates do; the no-PHI rule applies to SMS. "Your physician has reviewed your visit for {condition_name}" (New Auto-Response Templates B4)
- **Q4 [B CLIENT SOURCE]** Is the after-visit summary PDF attached to the email or linked in the portal only?
  - 4. Attached to the approval notification and in the portal. "viewable and downloadable from the visit record and attached to the approval notification" (Requirements Summary)
- **Q5 [C RECOMMEND]** Is the built visit-status email wording or the Part B wording used?
  - 5. Part B wording. Same as ECURA-424 Q2.
  - _Why:_ Client-written text outranks Thinkitive's.

## ECURA-465 — Communication & Notifications
_As a Patient, I should be able to be notified once my prescription is sent to the pharmacy and see the final medication, dosage, instructions and precautions, so that I know what was prescribed even if it differs from what I chose._

- **Q1 [B CLIENT SOURCE]** When a prescription is corrected after transmission, is the patient notified, and with what wording?
  - 1. Yes. "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details." Same as ECURA-411 Q4. (client prototype)
- **Q2 [C RECOMMEND]** Does the changed-medication notice say the medication changed, or only "log in for details"?
  - 2. SMS: "log in for details" only. Email and portal: say the medication changed and name the final medication.
  - _Why:_ SMS carries no PHI (Dev Spec §3.4); emails may name medication (ECURA-464 Q3).

## ECURA-466 — Communication & Notifications
_As a Patient, I should be able to give or withdraw my SMS consent and choose my email notification preferences, so that I control how I am contacted._

- **Q1 [A DECIDED]** Where is SMS consent asked, and is it required to continue?
  - 1. In notification preferences at account activation (editable in the profile), optional. A patient choosing SMS for 2FA must turn SMS consent on. Same as ECURA-268 Q3.
- **Q2 [C RECOMMEND]** Which emails are still sent when email updates are off?
  - 2. All visit and account emails (decisions, payment failed, receipts, refunds, security). The switch only stops optional reminders and news.
  - _Why:_ Patients must get care and billing notices; turning off optional mail is the usual pattern.

## ECURA-467 — Structured Messaging
_As a Patient who sends a message outside review hours, I should receive an automatic reply saying when it will be reviewed, and never see a blank placeholder or wording claiming my message was handled without a physician, so that replies are safe._

- **Q1 [A DECIDED]** On which days do the 7am–1am ET review hours apply?
  - 1. 7 days a week. Same as ECURA-113 Q2.
- **Q2 [C RECOMMEND]** What is sent when a variable value is missing?
  - 2. Drop the sentence that holds the missing value. Same as ECURA-425 Q2.
  - _Why:_ No placeholder ever reaches the patient (Messaging Reference §2).
- **Q3 [B CLIENT SOURCE]** The Dev Spec field `auto_resolved` is described as "handled without physician", which is prohibited wording; is it corrected?
  - 3. Yes. Rename it (e.g. `intake_routed`) with the description "Answered by an intake-routed template; physician notified". "'System handled without physician'... PROHIBITED in all patient-facing communications and in all internal documentation" (Messaging Reference §5)

## ECURA-468 — Structured Messaging
_As a Patient, I should be able to report a medication I did not list or have started since my visit, and ask for my records to be sent to another clinician, so that the Physician reviews the change and records requests are handled._

- **Q1 [C RECOMMEND]** Is the new-medication list the condition's interaction list or a wider formulary?
  - 1. Any medication, using the same search-with-suggestions as the intake medication step; the message goes to physician review.
  - _Why:_ A patient can start any drug; limiting the list would miss the interaction the physician needs to see.
- **Q2 [C RECOMMEND]** What does the patient supply for a records request?
  - 2. Receiving clinician name, practice, fax or address, and which visit(s).
  - _Why:_ The minimum needed to send records; there is no design screen yet.
- **Q3 [C RECOMMEND]** Who fulfils a records request?
  - 3. Staff send the records; the Super Admin sees every request in the audit log.
  - _Why:_ Administrative task; Staff handle support messages (ECURA-110 Q2).
- **Q4 [C RECOMMEND]** Under which of the five topics does each sub-option sit?
  - 4. "New medication" under Medication question; "Send my records" under General.
  - _Why:_ Closest topic match in the Dev Spec list.

## ECURA-469 — Communication & Notifications
_As a Patient, I should receive at most three SMS in any 24 hours, with further updates held or sent by email, and have failed deliveries retried, so that I am kept informed without being spammed._

- **Q1 [C RECOMMEND]** Is the 24 hours a rolling window or a calendar day?
  - 1. Rolling 24 hours.
  - _Why:_ The Dev Spec checks the rate before each send, which is a rolling count.
- **Q2 [C RECOMMEND]** Are messages over the cap held or sent by email, and is any message type exempt?
  - 2. Sent by email instead of held. 2FA codes are exempt (security, not notifications).
  - _Why:_ Email delivers at once; blocking a sign-in code would lock patients out.
- **Q3 [C RECOMMEND]** What is the SMS retry behaviour: attempts, interval, and what happens after the final failure?
  - 3. Up to 2 retries at 5 and 30 minutes on a temporary failure; then mark Failed and send the update by email.
  - _Why:_ No source states it; this covers carrier hiccups without spamming.

## ECURA-470 — Condition Selection & Assessment
_As a returning Patient with a prior visit for the same condition inside the look-back period, I should be able to answer a shorter follow-up questionnaire with my allergies and medications pre-filled, so that I do not repeat the full intake._

- **Q1 [C RECOMMEND]** What is the default look-back period for the shorter return questionnaire?
  - 1. 12 months, configurable per condition.
  - _Why:_ Matches the 12-month windows in CIF v7 recurrence rules.
- **Q2 [B CLIENT SOURCE]** Which other answers are pre-filled?
  - 2. Allergies, medications, medical conditions, height/weight (confirmed), DOB and sex at birth (from profile); pregnancy never. (CIF v7 engine rows)
- **Q3 [B CLIENT SOURCE]** Does changing a pre-filled answer re-run the flag rules?
  - 3. Yes. "shared interaction rules re-run on the confirmed list"; "BMI and weight-based rules re-run on the confirmed weight" (CIF v7)

## ECURA-471 — Condition Selection & Assessment
_As a Patient whose visit was declined with a request to resubmit, I should be able to start the new visit without it counting toward my condition's recurrence limit, so that I am not blocked for following the Physician's instruction._

- **Q1 [C RECOMMEND]** How does the provider signal "please resubmit" when declining?
  - 1. An "Ask the patient to resubmit" checkbox on the decline dialog, which adds a line and a Start new visit link to the message.
  - _Why:_ Works with every library reason; no new reason needed.
- **Q2 [C RECOMMEND]** Does the original declined visit also stop counting toward the recurrence limit?
  - 2. Yes. Declined visits never count; the resubmission counts only if approved.
  - _Why:_ Same principle as refill limits (only approved count, ECURA-287 Q3).
- **Q3 [B CLIENT SOURCE]** Is the resubmitted visit charged the full fee or treated as a free continuation?
  - 3. Full fee, charged only on approval. "Flat, charged on approval only... no discounted return-visit pricing." (Requirements Summary)

## ECURA-473 — Condition Selection & Assessment
_As a Patient starting a bridge refill, I should be able to see which medications Ecura cannot refill for my condition and why, before I answer any question, so that I do not start a visit that cannot be completed._

- **Q1 [D CLIENT ONLY]** What is the full medication exclusion list for each refill condition (methimazole and PTU appear in no supplied document)?
  - 1. Parked: same as ECURA-167 Q2 (methimazole/PTU, prototype-only). Ask Dr. Perez for the full list per condition; clonidine is the only written one (Dev Spec §4.3).

## ECURA-475 — Platform & Non-Functional
_As a Patient, I should have all my health information encrypted in transit (TLS 1.2 or higher with HSTS) and at rest in the database and file storage, so that my data cannot be read if intercepted or stolen._

- **Q1 [C RECOMMEND]** Is a plain-HTTP request redirected to HTTPS or refused?
  - 1. Redirected (301) to HTTPS for web pages; the API refuses HTTP.
  - _Why:_ The Dev Spec says "No HTTP endpoints"; a redirect helps people who type the bare domain.
- **Q2 [C RECOMMEND]** What HSTS max-age is used, and are subdomains included?
  - 2. max-age one year, includeSubDomains.
  - _Why:_ Common secure default; all Ecura subdomains are HTTPS.
- **Q3 [C RECOMMEND]** Which encryption algorithm and key management are required (SRS AES-256; Dev Spec SSE-S3 or SSE-KMS)?
  - 3. AES-256 via SSE-KMS with AWS-managed keys for files, and RDS storage encryption for the database.
  - _Why:_ Meets both sources (SSE-KMS is AES-256) without the cost of customer-managed keys.
- **Q4 [C RECOMMEND]** Is HIPAA-eligible hosting with an executed BAA verified under this story or a separate one?
  - 4. A separate compliance story with the BAA as a pre-launch deliverable.
  - _Why:_ It is a contract item, not testable app behaviour.

## ECURA-476 — Platform & Non-Functional
_As a Patient, I should have my uploaded ID, selfie, photos and lab documents stored encrypted, served only through links that expire within 15 minutes, never deletable from the interface and kept for 7 years, so that they stay private._

- **Q1 [C RECOMMEND]** May a patient remove a photo before the visit is submitted, with the no-delete rule applying once it is saved to the record?
  - 1. Yes: retake or remove before submission; after submission nothing is deletable from the interface.
  - _Why:_ Lets patients fix bad photos without weakening the record rule.
- **Q2 [B CLIENT SOURCE]** When ID or selfie is replaced at re-verification, is the earlier one kept?
  - 2. Yes, as a prior version. "Store in S3 with versioning enabled. Do not allow direct deletion from UI." (Dev Spec §7.2)
- **Q3 [C RECOMMEND]** Do the 7 years run from upload or from last patient contact?
  - 3. From last patient contact, as for medical records.
  - _Why:_ Keeps images with the chart they belong to.
- **Q4 [C RECOMMEND]** Do selfie, clinical and bottle photos follow the same rule as ID and lab uploads?
  - 4. Yes, all patient uploads follow the same rule.
  - _Why:_ They are part of the medical record.
- **Q5 [C RECOMMEND]** What happens after the retention period?
  - 5. Nothing automatic: items are listed for Super Admin review and deleted only on her approval.
  - _Why:_ Avoids accidental loss while state rules are confirmed.

## ECURA-477 — Platform & Non-Functional
_As a Patient, I should have my card details handled only by the payment processor as a token, never stored by Ecura, so that my payment data is never exposed._

- **Q1 [B CLIENT SOURCE]** What is the exact card-security copy?
  - 1. "Encrypted and processed securely. Ecura Health does not store your card number." (client prototype)
- **Q2 [C RECOMMEND]** What PCI scope applies?
  - 2. PCI SAQ A, using the processor's hosted card fields; confirm once the vendor is final.
  - _Why:_ Hosted fields keep card data off Ecura servers.
- **Q3 [B CLIENT SOURCE]** Hold or no hold at submission?
  - 3. No hold. Same as ECURA-443 Q2. "no pre-authorization hold that reads as a charge to the patient" (Requirements Summary)

## ECURA-478 — Platform & Non-Functional
_As a Patient, I should be able to reach only my own records, with every permission enforced on the server and admin access logged, so that no other user can read my data through the interface or the API._

- **Q1 [A DECIDED]** What are the role permissions?
  - 1. Physician: decides, prescribes and messages for assigned patients; no questionnaire editing, analytics, ledger, configuration or team management. Staff: no questionnaire answers, photos, ID images, prescriptions or clinical notes. Super Admin: everything. Same as ECURA-110 Q1/Q2.
- **Q2 [A DECIDED]** Do Physicians see all patients or only assigned ones, and how is a patient assigned?
  - 2. Only assigned patients. At launch every patient is assigned to Dr. Perez; assignment rules come with multi-physician routing (deferred).

## ECURA-479 — Platform & Non-Functional
_As a Super Admin, I should have medical records and chart notes kept for at least 7 years from the last patient contact with soft delete only, and SMS content and delivery logs kept for at least 1 year, so that Ecura meets record-keeping law._

- **Q1 [D CLIENT ONLY]** Which states require longer than 7 years, and is the longest period used for all patients?
  - 1. Ask Dr. Perez (with counsel) for the periods per launch state; we suggest applying the longest to everyone.
- **Q2 [C RECOMMEND]** What happens when the period ends, and who approves it?
  - 2. Records stay until the Super Admin approves deletion; nothing is purged automatically.
  - _Why:_ Same as ECURA-476 Q5; soft delete only (Dev Spec §7.2).
- **Q3 [C RECOMMEND]** Can an inactive patient still sign in or be found in patient search?
  - 3. No sign-in. Hidden from search except for the Super Admin with "Include inactive".
  - _Why:_ Soft-deleted records must stay retrievable without being in daily use.
- **Q4 [D CLIENT ONLY]** How long are SMS content and delivery logs kept (Dev Spec: 1 year minimum, TCPA may need longer)?
  - 4. Ask Dr. Perez (with counsel) for the period; TCPA claims can be brought up to 4 years later.

## ECURA-480 — Platform & Non-Functional
_As a Patient, I should be able to use the website and Patient Portal on a phone from 375 px wide, with camera capture for ID, selfie, bottle and clinical photos, and as a Provider use the key review screens on a phone._

- **Q1 [C RECOMMEND]** Is 375 px the minimum width (Dr. Perez asked only for "mobile friendly")?
  - 1. Yes, 375 px.
  - _Why:_ Covers current small phones; common industry minimum.
- **Q2 [C RECOMMEND]** Which tablet and desktop widths are tested?
  - 2. 768 px (tablet), 1024 px and 1440 px (desktop).
  - _Why:_ Standard breakpoints.
- **Q3 [C RECOMMEND]** Which provider screens must work on a phone?
  - 3. Queue, case review, Approve / Decline / Refer / Clarify, and the message inbox.
  - _Why:_ Dr. Perez reviews cases on phones or tablets; configuration stays desktop.

## ECURA-481 — Platform & Non-Functional
_As a Patient, I should be able to use the website and portal to WCAG 2.1 AA on the latest two versions of Chrome, Safari, Edge and Firefox and on iOS Safari and Android Chrome, so that the service is usable by everyone._

- **Q1 [C RECOMMEND]** Is WCAG 2.1 AA (SRS only) the accessibility standard?
  - 1. Yes, WCAG 2.1 AA.
  - _Why:_ The usual standard for US health websites.
- **Q2 [C RECOMMEND]** Is the provider portal in scope for WCAG?
  - 2. Yes.
  - _Why:_ Same component library; little extra effort.
- **Q3 [C RECOMMEND]** Is an accessibility audit report a deliverable?
  - 3. No third-party audit; Thinkitive provides an automated (axe) report plus a manual keyboard and screen-reader check.
  - _Why:_ Covers AA with no external cost.
- **Q4 [C RECOMMEND]** Which iOS and Android versions are supported?
  - 4. iOS 16+ (Safari) and Android 12+ (Chrome).
  - _Why:_ Covers almost all active devices.
- **Q5 [C RECOMMEND]** What does an unsupported browser show?
  - 5. A banner: "Your browser isn't supported. Please use the latest Chrome, Safari, Edge or Firefox."
  - _Why:_ Lets the patient continue or switch.

## ECURA-482 — Condition Selection & Assessment
_As a Patient, I should be able to answer a short anxiety or depression screen when I report a history of either, so that the Physician knows whether online treatment is safe for me._

- **Q1 [B CLIENT SOURCE]** What are the labels for scores 1 and 2?
  - 1. "Several days (1)" and "More than half the days (2)". (CIF v7 PHQ-2/GAD-2 rows)
- **Q2 [D CLIENT ONLY]** What is the wording of the anxiety and depression rejection messages?
  - 2. Ask Dr. Perez for both messages (CIF v7 says "reject with the anxiety message and 988" but gives no text).
- **Q3 [B CLIENT SOURCE]** What is the referral urgency for a positive screen?
  - 3. PCP, with 988 if thoughts of self-harm. (CIF v7 PHQ-2/GAD-2 rows, Referral urgency)

## ECURA-485 — Patient Chart Review
_As a Provider, I should be able to see the patient's reported medication allergies in a dedicated Allergy Review section, with the treatment options each one affects, so that I can confirm the safe choices quickly._

- **Q1 [B CLIENT SOURCE]** Should the Allergy Review section be added, given the latest design has none?
  - 1. Yes (design gap). "Allergy Flags should be displayed in a dedicated Allergy Review section" (CIF v7 Legend)
- **Q2 [C RECOMMEND]** Are Allergy Flags tallied like hard stops, red and yellow flags?
  - 2. Yes, tallied separately.
  - _Why:_ CIF v7 tracks each flag type separately; allergy counts show which options are often blocked.
