# Section: Visit Actions

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal — case review decision panel (`/physician/cases/<id>`): acknowledgment, Approve & Prescribe, Edit Rx, Request Clarification, Refer — In-Person, Escalate / Flag, Reject Visit, Approve & Issue Note; Chart Note tab; post-decision states (payment failed, clarification expiry, reopen request).
- **Workflow:** Provider opens a case from the Visit queue → reviews Intake Form, Visit History, Photos, Chart Note → ticks the acknowledgment → chooses one decision → confirms → system runs the outcome (charge, prescription, chart lock, patient notice) → back to queue or Next case. Tabs the case can land in: Pending review, Awaiting clarification, Referral issued, Declined, Completed (MOM 2026-10-29 §13).
- **Roles:** Super Admin (Erica) and Physician (another clinician with "the same" clinical access, questionnaire and messaging) take decisions. Staff should not access questionnaires (MOM 2026-11-02 §13). Detailed permissions pending Erica's write-up (A9). The sheet's "Provider" means the clinician user.
- **Confirmed business rules:**
  - One physician reviews every case; no unattended approval; "pre-cleared" means pre-checked, never auto-released (Req Summary L41, L328).
  - Charge on approval only; $0 on decline, referral, red-flag decline or clarification expiry (Req Summary L47; Questions Sheet R5, R24). Prices: acute $39.99, refill $49.99 (Req Summary §1).
  - Card is charged at approval; the prescription is sent only after the payment succeeds; if the payment fails nothing is sent (MOM 2026-10-29 §14; MOM 2026-11-02 §4).
  - Rejection: reason recorded in chart, no charge, logged, visit moves to the Rejected (now Declined) list, patient told specifically in the portal (MOM 2026-10-26 §16).
  - Clarification: 72 h from the request; reminders at 24 h and 48 h; then "Closed – No Patient Response", no prescription (Questions Sheet R24, R25).
  - A red flag automatically declines the visit; the visit stays visible to the provider (MOM 2026-11-02 §9).
  - SMS never carries PHI — status + portal URL only (EMR Dev Spec §3.4).
- **Conflicts:**
  - Red-flag handling: Req Summary L110 (case lands in queue pre-marked, physician confirms the pre-filled rejection) vs MOM 2026-10-26 §4 (referral at submit) vs MOM 2026-11-02 §9 (system auto-declines). Latest call wins: auto-decline; digests conflict #2 still listed as open in project-context.
  - Approve sequence: EMR Dev Spec §3.3 lists e-Rx before the charge; the calls (higher) put the charge first. Design follows the calls.
  - Acknowledgment wording: Dev Spec "exact wording required" includes "pregnancy status"; design and client prototype omit it.
  - Red-flag override: built in the design but only "to be considered" by the client (MOM 2026-11-02 O2, A13).
- **Dependencies / downstream:** payments (EPIC-PAY-US-010 patient recovery, refunds), e-prescribing (EPIC-ERX-US-002 edit), notifications (EPIC-NOTIF-US-002, New Auto-Response Templates B2–B7), patient referral page (EPIC-REF-US-002, EPIC-REF-US-004), patient clarification (EPIC-CLAR-US-001), work note intake (EPIC-INTAKE-US-009, -011, -018), audit log, user roles (EPIC-USR-US-003).
- **Gaps:**
  - EPIC-DEC-US-016 (AVS PDF) is Removed in the sheet, but the design still shows "After-visit summary generated" on approval and the dev-feedback check (2026-11-04 evidence §C) found the Req Summary L247 requires it. Not covered below.
  - Per-decision electronic signature (Draw / Type) appears in the design for note approvals only; no story covers signing the prescription approval itself (design audit gap C-7).

## Story: EPIC-DEC-US-009 — Approve and send
**Summary:** As a Provider, I should be able to approve a visit and send its prescription in one action, so that straightforward cases close quickly.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-009.1 — Approve Confirmation
1. Approve & Prescribe is enabled only after the acknowledgment is ticked (EPIC-DEC-US-013).
2. Selecting Approve & Prescribe opens a Confirm & approve dialog showing the prescription(s), the pharmacy and the amount that will be charged.
3. The Provider can cancel the dialog without any charge, prescription or status change.
4. One confirmation (Approve & transmit prescription) runs the whole approval; the Provider does not re-enter the prescription.

#### AC-EPIC-DEC-US-009.2 — Charge First, Then Transmit
1. On confirmation the patient's card on file is charged first.
2. Only when the charge succeeds is the e-prescription sent to the patient's selected pharmacy.
3. If the charge fails, no prescription is sent (EPIC-PAY-US-014).
4. The amount charged is $39.99 for an acute visit and $49.99 for a refill visit.
5. [Needs Clarification — the design charges $39.99 on a refill case (Lisinopril); confirm the refill price, and the add-on note amount (see EPIC-DEC-US-019)]

#### AC-EPIC-DEC-US-009.3 — Outcome of Approval
1. After a successful charge and transmission the visit moves to Completed and shows the prescription status (sent, received by pharmacy).
2. The chart note is saved, signed and locked ("Signed and locked · addenda only") (EPIC-DEC-US-014).
3. A visit receipt is issued to the patient.
4. The patient is notified that the prescription was sent; the SMS reads "Your Ecura Health visit is complete. Your prescription has been sent to your pharmacy. Log in to your portal for details. ecurahealth.com/portal" and contains no condition, medication or clinical detail.
5. The patient's portal shows the final prescribed medication, dosage, instructions and relevant precautions.
6. After approval the Provider can go back to the queue or open the next case.

#### AC-EPIC-DEC-US-009.4 — Approval Guards
1. A visit that carries a red flag cannot be approved without the override confirmation (EPIC-DEC-US-021).
2. [Needs Clarification — whether Staff users can see or use Approve & Prescribe; detailed permissions pending Erica's write-up (A9)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Decision buttons gated by acknowledgment; confirm dialog | Req Summary L328; EMR Dev Spec §3.2 (digest L71–72); design capture 2026-11-03 case-actions "Confirm & approve" (UI) |
| .1 | Prescription not re-typed by the provider | MOM 2025-08-28 §6 [00:09:01] |
| .2 | Charge at approval; Rx only after successful payment | MOM 2026-10-29 §14 [01:05:00], transcript 2026-10-29 L637; MOM 2026-11-02 §4 [00:10:00–00:15:00], transcript 2026-11-02 L100–107; Dev Spec §3.3 order (e-Rx first) overridden |
| .2 | $39.99 acute / $49.99 refill | Req Summary §1 (Pricing); project-context Critical Rules; design $39.99 on refill (UI) |
| .3 | Receipt, chart note save, status, SMS text | EMR Dev Spec §3.3, §3.4 (digest L75, L82); prototypes digest ecura-physician-dashboard Approve steps; design "Sending prescription" sequence (UI) |
| .3 | Patient told final medication, dosage, instructions, precautions | Questions Sheet R30 |
| .3 | Back to queue / next visit | MOM 2026-10-29 §13 [00:45:00–01:00:00] |
| .4 | Red-flag override confirm | Design capture 2026-11-03 EH-Q-1001 "Approve despite the red flag?" (design only); MOM 2026-11-02 O2 |
| .4 | Roles | MOM 2026-11-02 §13 [00:45:00–01:00:00], A9, O9 |

## Story: EPIC-DEC-US-010 — Make changes and then approve [Removed]
AC not written — sheet cell left blank. Merged into EPIC-ERX-US-002.

## Story: EPIC-PAY-US-014 — Handle a declined card at approval
**Summary:** As a Provider, I should be able to see clearly when a patient's card is declined at approval, with no prescription sent and the visit left open to me, so that I can let the patient fix their payment without losing the review I have already done.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-PAY-US-014.1 — Declined Charge Stops the Prescription
1. When the charge at approval is declined, no e-prescription is sent to the pharmacy and none is shown to the patient as sent.
2. The approval result tells the Provider that the payment failed and the prescription was not sent.
3. The patient receives an alert that the prescription was not sent because the payment failed and asking them to update the payment method (EPIC-PAY-US-010).

#### AC-EPIC-PAY-US-014.2 — Visit Stays Open With the Review Kept
1. The visit is not closed; it stays available to the Provider with the review already done (intake, chart note, selected prescription and pharmacy).
2. The case shows a clear payment-failed state (design: "Payment failed · Waiting for approval").
3. The failed charge is recorded in the audit log under Billing & refunds.
4. [Needs Clarification — which queue tab holds the visit while payment is pending (the design lists it under Completed), and how long it stays open before it closes]

#### AC-EPIC-PAY-US-014.3 — Recover and Send
1. When the patient adds a new card in the portal, the Provider is shown that card details were updated and can run the payment from the provider portal.
2. When the patient changes the payment method and pays from the patient portal, the Provider is notified and then proceeds with the prescription.
3. Once the payment succeeds, the prescription is sent and the visit completes as in EPIC-DEC-US-009.
4. [Needs Clarification — whether the failed charge is retried automatically, and whether the acknowledgment must be ticked again before the payment is re-run]
5. [Needs Clarification — the design has a "Card details updated" queue badge but no control on the case to charge the updated card]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | No Rx on failed payment; patient alert | MOM 2026-11-02 §4 [00:10:00–00:15:00], KD 7; transcript 2026-11-02 L104–107; MOM 2026-10-29 §14 [01:05:00] |
| .2 | Visit left open; payment-failed state; audit entry | Story text; design capture 2026-11-03 /physician Completed tab "Payment failed · Waiting for approval", audit log "Payment failed · Billing & refunds" (design only) |
| .3 | Two recovery paths | MOM 2026-11-02 §4 [00:15:00], KD 8; transcript 2026-11-02 L108–110; design "Card details updated" badge (UI); design audit 05-matrix-provider (no charge control) |

## Story: EPIC-DEC-US-011 — Reject a visit
**Summary:** As a Provider, I should be able to reject a visit with one or more reasons, using a pre-filled Rejection Response Library message I can edit, so that the visit moves to Declined, the patient is not charged and they are told in the portal that it was not approved.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-011.1 — Select Rejection Reasons
1. Reject Visit opens "Select rejection reason(s)" with multi-select reasons: Drug interaction identified, Contraindication to requested Rx, Requires in-person evaluation, Poor photo quality, Incomplete or inconsistent intake, Red flag symptoms present, Suspected misuse or diversion, Outside scope of async care, Pregnancy — Rx not safe, State licensing issue.
2. The Provider can select one or more reasons.
3. An "Internal chart note (not visible to patient)" field is available.
4. [Needs Clarification — whether at least one reason is mandatory (the client prototype allows none and records "No reason specified")]

#### AC-EPIC-DEC-US-011.2 — Pre-filled Patient Message
1. The patient message is pre-filled from the Rejection Response Library for the visit's condition and the selected reason.
2. The Provider can edit the message before releasing it.
3. [Needs Clarification — the 2026-11-03 design has no editable message in the Reject dialog; confirm where the Provider sees and edits it]
4. [Needs Clarification — the library reasons are per condition (e.g. "Duplicate therapy", "Drug-drug interaction — no substitution") and differ from the 10 generic reasons; confirm how a generic reason maps to a library message, and what is used when several reasons are selected]
5. [Needs Clarification — every library message ends "you may reply to this message", which conflicts with structured-only messaging (Rejection Response Library digest obs. 1)]

#### AC-EPIC-DEC-US-011.3 — Outcome of Rejection
1. Confirm rejection — no charge to patient closes the review; the patient is not charged.
2. The visit moves to the Declined tab and shows the reasons, "Message released to the patient" and "No charge was made".
3. The rejection and its reason(s) are recorded in the chart and the audit log; the chart is signed and locked.
4. The patient's portal states that the visit was reviewed and not approved, with the released message and the referral page (EPIC-REF-US-002).
5. Notifications carry no reason or clinical detail; the SMS directs the patient to the portal.
6. [Needs Clarification — rejection SMS wording (MOM 2026-10-26 O4): Dev Spec "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps." vs a generic "log in for details" text]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | 10 multi-select reasons; internal chart note | Prototypes digest ecura-physician-dashboard Reject (L541–552); design capture 2026-11-03 case-actions EH-Q-1001 Reject Visit (UI); EMR Dev Spec §3.3 "preset grid" |
| .2 | Pre-filled, editable library message | Req Summary L153, L312; Rejection Response Library digest "How to use"; design gap (08-duplicates EPIC-DEC-US-011 NCL) |
| .3 | Reason in chart, no charge, logged, Rejected/Declined list, specific portal message | MOM 2026-10-26 §16 [01:35:00], KD 20; MOM 2026-10-29 §13 (Declined tab); EMR Dev Spec §3.3–3.4; New Auto-Response Templates B4 p5 (via coverage audit REQ-MSG-205); design "Not approved — rejection released" (UI) |
| .3 | SMS wording open | MOM 2026-10-26 O4; project-context Critical Rules |

## Story: EPIC-DEC-US-012 — Refer to in-person care
**Summary:** As a Provider, I should be able to refer a patient to in-person care at a chosen level, using a pre-filled message and note I can edit, so that the patient gets the right next step securely.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-012.1 — Choose the Level of Care
1. Refer — In-Person opens "Refer for in-person care" with a required choice of recommended level of care.
2. The dialog shows the patient charge as "$0.00 — no charge" and the resulting status "Referred — closed".
3. [Needs Clarification — allowed levels: Questions Sheet R33 gives Urgent Care and Emergency; the design offers Urgent Care / Emergency / Emergency — call 911 / OB/GYN; the Req Summary lists urgent care, emergency department, primary care or specialist]

#### AC-EPIC-DEC-US-012.2 — Pre-filled Message and Note
1. The patient message is pre-filled for the chosen level of care and can be edited by the Provider.
2. The Provider can add an optional clarifying note that the patient sees on the portal referral page.
3. The message and page never name the answer, red flag or exclusion criteria that led to the referral.
4. [Needs Clarification — the design has no pre-filled or editable message in the Refer dialog; confirm the source text (New Auto-Response Templates B5 or the standard In-Person Care Recommendation)]

#### AC-EPIC-DEC-US-012.3 — Outcome of Referral
1. On confirmation no prescription is issued and the patient is not charged.
2. The visit moves to the Referral issued tab with the level of care; the chart is signed and locked.
3. The patient sees the referral page in the portal, stating no charge was made (EPIC-REF-US-002).
4. The patient gets an SMS reading "Your Ecura Health visit has been reviewed. Your physician recommends an in-person evaluation. Log in to your portal for details." and an email notification; neither carries clinical detail.
5. [Needs Clarification — the referral email text; and whether the physician referral also produces the downloadable In-Person Care Recommendation PDF (EPIC-REF-US-004)]

#### AC-EPIC-DEC-US-012.4 — Scope
1. This action applies to physician decisions during review only; referrals at hard stops and red flags at submit are handled by the intake (EPIC-ELIG-US-001, EPIC-REF-US-003), so stopped patients do not complete a visit.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Level of care; $0; Referred — closed | Questions Sheet R33 (Urgent Care / Emergency); Req Summary L150; design capture 2026-11-03 "Refer for in-person care" dialog (UI); prototypes digest Refer card (L994) |
| .2 | Physician's own note on the same portal page; no trigger disclosure | Req Summary L156; Questions Sheet R33; MOM 2026-10-26 §4 [00:10:00]; design gap (08-duplicates EPIC-DEC-US-012 NCL) |
| .3 | No Rx, no charge, portal message, SMS text, email | EMR Dev Spec §3.3, §3.4 (digest L79, L85); 2026-11-04 dev-feedback evidence §M (transcript 2026-10-29 L17–25 "both"); New Auto-Response Templates B5 p5–6 (via coverage audit REQ-MSG-206) |
| .4 | Client comment met by intake hard stops | Sheet comment row 43; story notes (work-school-notes user-stories.md row EPIC-DEC-US-012) |

## Story: EPIC-DEC-US-013 — Personally reviewed the case before final approval
**Summary:** As a Provider, I should be able to complete the acknowledgment checklist before I can record any decision, so that every decision follows my own review of the case.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-013.1 — Acknowledgment Gate
1. The case shows a "Physician Chart Review Acknowledgment" checkbox above the decision buttons.
2. Until it is ticked, every decision button is disabled: Approve & Prescribe (or Approve & Issue Note), Edit Rx, Request Clarification, Refer — In-Person, Escalate / Flag, Reject Visit.
3. Ticking it enables the decision buttons; unticking disables them again.
4. [Needs Clarification — the requirement says "checklist"; the design and prototype use one checkbox. Confirm one statement or several items]

#### AC-EPIC-DEC-US-013.2 — Wording
1. The checkbox text reads: "I have reviewed this patient's responses, allergies, medications, medical history, pregnancy status, state eligibility, and identity verification — and I confirm this visit is appropriate for asynchronous treatment."
2. [Needs Clarification — the Dev Spec requires this exact wording including "pregnancy status"; the design and client prototype omit "pregnancy status". Confirm the final text]

#### AC-EPIC-DEC-US-013.3 — Reset and Logging
1. The acknowledgment resets when the Provider opens another case.
2. Ticking is logged as `visit.acknowledged` and a reset as `visit.acknowledgment_reset`.
3. Where a case is pre-cleared, the system may pre-check items from structured intake data, but the Provider still ticks the acknowledgment before any decision.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Decisions gated behind acknowledgment | Req Summary L328; EMR Dev Spec §3.2 (digest L71–72, "five" buttons); design capture 2026-11-03 /physician/cases/EH-Q-1016 (six buttons disabled, UI) |
| .2 | Exact wording | EMR Dev Spec §3.2 (digest L71); prototypes digest ecura-physician-dashboard L116–127 and design inventory L1017 (no "pregnancy status") |
| .3 | Reset on new visit; audit events; pre-check never unattended | Prototypes digest `resetAck` L909–923; EMR Dev Spec §3.2 (digest L73); Req Summary L41, L328 |

## Story: EPIC-DEC-US-014 — Complete the chart note
**Summary:** As a Provider, I should be able to have the chart note drafted from the intake answers and my decision, with the CIF internal note for each red-flag answer, and sign it when I decide, so that the visit record is complete and locked.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-014.1 — Drafted Chart Note
1. The Chart Note tab shows a note auto-populated from the intake answers: date, visit type (Asynchronous telemedicine), platform (Ecura Health), patient age, sex and state, chief complaint as "Patient-reported <condition>", and history of present illness from the answers.
2. The note has editable fields for clinical assessment, decision-making rationale and treatment plan.
3. The Provider can edit the note (Edit note) and save it (Save to chart → "Chart note saved") before deciding.
4. The condition is labelled "Patient-reported", never "Diagnosis".

#### AC-EPIC-DEC-US-014.2 — Red-Flag Internal Note
1. For each red-flag answer, the pre-written clinical note from the CIF is added to "Internal Physician Notes" to document why the patient was not eligible.
2. Internal notes are not visible to the patient.
3. [Needs Clarification — the CIF Library classifies very few answers as red flags and the data model has no field for these notes (CIF digest obs. 1; Dev Spec digest L43); confirm the list of red-flag notes per condition]

#### AC-EPIC-DEC-US-014.3 — Decision Recorded and Note Signed
1. When the Provider records a decision (approve, reject, refer), the decision is added to the note and the note is signed.
2. A signed note shows "Signed and locked · addenda only" with the date and time and can no longer be edited (changes go through EPIC-DEC-US-017).
3. [Needs Clarification — how the note is signed: stored signature image (EPIC-USR-US-001) or a per-decision Draw / Type signature (design shows it only for note approvals)]
4. [Needs Clarification — whether a clarification request or an escalation saves the note without locking it]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Auto-populated note; editable assessment, rationale, plan | Req Summary L331; EMR Dev Spec §3.2 "auto SOAP note" (digest L70); MOM 2026-10-29 §13 [00:50:00]; design capture 2026-11-03 Chart Note tab (UI) |
| .1 | "Patient-reported condition", never "Diagnosis" | Req Summary L290–293; project-context Critical Rules |
| .2 | CIF pre-written note into "Internal Physician Notes" | CIF Library Legend p3 (cif-library digest L124) |
| .3 | Signed and locked at decision | Story text; design capture 2026-11-03 "Signed and locked · addenda only" (UI); Req Summary L41 (signature on each case) |

## Story: EPIC-DEC-US-015 — Digitally sign visit documentation [Removed]
AC not written — sheet cell left blank. Merged into EPIC-DEC-US-014.

## Story: EPIC-DEC-US-016 — Summary [Removed]
AC not written — sheet cell left blank.

## Story: EPIC-DEC-US-017 — Note
**Summary:** As a Provider, I should be able to add to a signed chart note as a free text
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-017.1 — Add an Addendum
1. A signed and locked chart note offers an option to add an addendum.
2. The addendum is free text entered by the Provider.
3. Saving adds the addendum to the chart below the original note; the original signed note is unchanged.

#### AC-EPIC-DEC-US-017.2 — Addendum Record
1. [Needs Clarification — whether each addendum shows its author and time, whether addenda are signed, whether they can be edited or deleted once saved, any length limit, and whether they appear in the audit log; no source states these]
2. [Needs Clarification — whether Staff can add addenda; detailed permissions pending (A9)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Free-text addendum to a signed note | Original sheet Provider Portal row 43; design capture 2026-11-03 "Signed and locked · addenda only" (label only, no addendum UI — 08-duplicates) |
| .2 | Addendum fields not defined | No source; MOM 2026-11-02 A9 |

## Story: EPIC-DEC-US-019 — Issue a work or school note
**Summary:** As a Provider, I should be able to review a work or school note request and issue a signed, locked PDF note built from the standard Ecura note template to the patient's portal, so that the patient has valid documentation.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-019.1 — Review the Request
1. A standalone note visit shows Approve & Issue Note in place of Approve & Prescribe.
2. The Provider sees a note preview with the note type (work or school), employer or school and ATTN when given, the absence dates, and for a Clinical note the condition, symptoms and symptom status.
3. When a note was added to an acute visit, the Approve & Prescribe confirmation shows the note preview with the prescription.
4. [Needs Clarification — the provider note flow has not been shown to the client (MOM 2026-11-02 A2); confirm whether the Provider can change the dates or content before issuing]

#### AC-EPIC-DEC-US-019.2 — Sign and Issue
1. Issuing requires the Provider's signature; approve stays disabled until the note is signed.
2. On approval the card is charged, the chart note is signed, the note PDF is issued and the patient is notified.
3. A standalone note visit is charged $39.99.
4. [Needs Clarification — the add-on note price is not set (design +$15.00 / $54.99 total are examples; MOM 2026-11-02 O6, A21), and whether the add-on is charged when the prescription is approved but the note is not]

#### AC-EPIC-DEC-US-019.3 — Note Content
1. The PDF follows the standard Ecura note template: title "MEDICAL EXCUSE NOTE — WORK ABSENCE" or "— SCHOOL ABSENCE", Note ID, Issued date (the approval date), patient full legal name and date of birth, submission date and absence dates.
2. A General note omits Condition, Symptoms and Symptom Status; a Clinical note shows them.
3. The note shows the fixed Telehealth Disclosure, Scope Limitation and "NOT FOR USE WITH" text, the physician signature image, name, NPI and the licence for the patient's state.
4. Employer/School and ATTN rows are hidden when blank.

#### AC-EPIC-DEC-US-019.4 — Delivery and Lock
1. The issued note is placed on the visit in the patient's portal as a downloadable PDF (EPIC-INTAKE-US-018).
2. The issued note is locked and cannot be edited.
3. Notifications say only that the note is ready and to log in.
4. [Needs Clarification — whether an issued note can be corrected or reissued]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Approve & Issue Note; note preview; add-on preview | Design capture 2026-11-03 /physician/cases EH-Q-1038 and 05-matrix-provider "Approve with note add-on" (design only); MOM 2026-11-02 §6 [00:15:00–00:30:00], A2 |
| .2 | Signature before approval; charge → chart signed → PDF → notify; $39.99 | Deviation sheet (coverage audit REQ-BA-286); design "Issuing note" sequence (UI); MOM 2026-10-29 §11 [00:35:00], O6; MOM 2026-11-02 O6, A21 |
| .3 | Template fields, General vs Clinical | Ecura-Work-School-Note-Template-Fields.pdf and sample notes (as cited in AC-EPIC-INTAKE-US-018.2); story notes EPIC-DEC-US-019 ("For AC: template fields") |
| .4 | PDF in portal; locked | Story text; prototypes digest ecura-work-note.html "Pricing / delivery"; AC-EPIC-INTAKE-US-018 |

## Story: EPIC-DEC-US-022 — Decline a note request
**Summary:** As a Provider, I should be able to decline a work or school note request with a reason and an editable message, so that the patient is told the note was not issued and is not charged.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-022.1 — Decline the Request
1. On a work or school note request the Provider can decline the request instead of issuing the note.
2. Declining requires a reason.
3. The patient message is pre-filled and can be edited before it is released.
4. [Needs Clarification — the decline reasons and message text: the Rejection Response Library has no Work Note section and no prototype or design shows a note-decline screen]

#### AC-EPIC-DEC-US-022.2 — Outcome
1. No note is issued and nothing is placed in the patient's portal as a note.
2. A standalone note visit that is declined is not charged.
3. The patient is told in the portal that the note was not issued; notifications carry no health details.
4. [Needs Clarification — for a note added to an acute visit, whether the Provider can decline the note while approving the prescription, and whether the add-on charge is then dropped]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Physician approves or declines the note request | Deviation sheet (coverage audit REQ-BA-286); transcript 04-04-sep [00:02:52–00:03:03] (approve / decline, via coverage audit REQ-CALLS-A-148); no library section (coverage audit REQ-REJ-025) |
| .2 | No charge unless approved | Questions Sheet R5; Req Summary L47; MOM 2026-11-02 A2 (provider flow not shown) |

## Story: EPIC-CLAR-US-002 — Automatic close after 72 hours
**Summary:** As a Provider, I should be able to have a visit closed automatically as 'Closed – No Patient Response' when the patient has not answered my clarification request within 72 hours of it being sent, after reminders at 24 and 48 hours, so that no prescription is issued and the patient is not charged.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CLAR-US-002.1 — Timer
1. The 72-hour timer starts when the clarification request is sent.
2. After sending, the case shows "Clarification requested" and "Expires in about 72 hours. No charge if it expires."
3. The Awaiting clarification tab shows the time left and when the question was sent for each visit.
4. A patient reply before 72 hours stops the timer and returns the visit to the Provider with a "Clarification received" badge.

#### AC-EPIC-CLAR-US-002.2 — Reminders
1. If there is no reply, the patient gets a reminder 24 hours after the request and a final reminder at 48 hours, stating the visit will close after 72 hours.
2. Reminders carry no clinical detail and direct the patient to the portal.

#### AC-EPIC-CLAR-US-002.3 — Automatic Close
1. With no reply at 72 hours, the system closes the visit as "Closed – No Patient Response" without Provider action.
2. No prescription is issued and the patient is not charged.
3. The patient receives the visit-expired message (New Auto-Response Templates B7) with a link to start a new visit.
4. The closed visit leaves the Awaiting clarification tab and keeps its outcome "Closed – No Patient Response" in the visit record.
5. [Needs Clarification — which queue tab shows closed visits (the design lists the outcome on the Dashboard only); and whether a reply arriving after closure is blocked or starts a new visit]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Timer from request; expiry text; time-left column; badge | Questions Sheet R24; EMR Dev Spec §3.3 (digest L78, `expires_at` L42); MOM 2026-11-02 §2, §7 [00:05:00, 00:15:00]; design capture 2026-11-03 Awaiting clarification tab and case-actions "Expires in about 72 hours" (UI) |
| .2 | Reminders 24 h and 48 h | Questions Sheet R25; New Auto-Response Templates B6 p6 (via coverage audit REQ-MSG-207) |
| .3 | Closed – No Patient Response, no Rx, $0, B7 | Questions Sheet R24; Req Summary L47; New Auto-Response Templates B7 p6–7 (via coverage audit REQ-MSG-208); AC-EPIC-CLAR-US-001.3; design Dashboard outcome (UI) |

## Story: EPIC-DEC-US-021 — Override a red flag after review
**Summary:** As a Provider, I should be able to override an automatic red-flag referral when the patient's reopen message shows a genuine mistake, confirming the override and having it recorded in the audit log, so that patients are not wrongly turned away.
**AC status:** Draft — pending client decision (MOM 2026-11-02 O2, A13)

### C. Acceptance Criteria
#### AC-EPIC-DEC-US-021.1 — Reopen Request
1. A red-flag visit that the system declined stays visible to the Provider with the reason it was declined.
2. When the patient messages that they made a genuine mistake, the case shows the reopen request with the patient's message and two actions: Reopen visit and Decline.
3. The Provider is not required to review red-flag visits that have no reopen request.
4. [Needs Clarification — the client has not confirmed the override ("very limited option… to be considered"); confirm it is in scope, which red flags may be overridden, and that the patient message is the only route]

#### AC-EPIC-DEC-US-021.2 — Decline the Reopen
1. Decline opens "Decline reopen request" with a required message to the patient.
2. Declining keeps the original decision; the patient is not charged.

#### AC-EPIC-DEC-US-021.3 — Override and Approve
1. Reopen visit returns the case to review with the decision panel behind the acknowledgment (EPIC-DEC-US-013).
2. Approving a red-flag case first shows "Approve despite the red flag?" naming the flagged rule, with Keep reviewing and Override and continue.
3. Keep reviewing returns to the case without any change.
4. Override and continue proceeds with the normal approval (EPIC-DEC-US-009).
5. The override is recorded in the audit log.
6. [Needs Clarification — whether Staff can see reopen requests; whether the Physician role may override or only the Super Admin (A9)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Red flag auto-declines; visit stays visible; genuine-mistake message route | MOM 2026-11-02 §9 [00:25:00], KD 13, Feature row 4, O2, A13; transcript 2026-11-02 L155–162 |
| .2 | Decline reopen with required message | Design capture 2026-11-03 inventory "Decline reopen request ¦ Message to patient *" (design only) |
| .3 | Override confirm; audit log | Design capture 2026-11-03 case-actions EH-Q-1001 "Approve despite the red flag?" (design only); design audit 07-missing-stories C-6; Req Summary L122 (physician can override a red flag) |

---

# Section: Clinical Decision Support

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal — safety signals during case review and prescribing: drug interaction, allergy and contraindication graying, dosing, refill clinical flags, repeat-prescription limit, patient-reported labs.
- **Workflow:** patient intake captures allergies, current medications, pregnancy/breastfeeding, readings and labs → rules run against the CIF mappings → the case shows chips, flags and grayed options → Provider reviews, uses Edit Rx alternatives, approves, clarifies, refers or rejects.
- **Roles:** Super Admin and Physician (clinical review). Staff should not access questionnaires (MOM 2026-11-02 §13); detailed permissions pending (A9).
- **Confirmed business rules:**
  - Allergy- and pregnancy/lactation-ruled-out medications are grayed out and unselectable, stay visible with a short reason; where every option is unsafe the finding is a hard stop instead; mappings live in the CIF Library and are configurable (Req Summary L133–141).
  - The medication list and dose per condition come from Erica's CIF list only, not the ScriptSure catalogue; pregnancy gray-out list to be added by Erica (MOM 2026-11-02 §12, A6). Pregnancy flags are being relaxed for some conditions (MOM 2026-10-26 §13).
  - Intake shows drug allergy flags and "All potential contraindications are surfaced with colored pills" (EMR Dev Spec §3.2).
  - Refill system flags are "informational, not blocking"; the physician can override (EMR Dev Spec §4.2). Lab age limit 365 days for BMP, LIPID_PANEL, TSH (§4.4).
  - Bridge refills up to two times a year; acute conditions have no refill (MOM 2026-10-29 §9).
  - Resolved constraints must read as resolved in the Physician Brief (Req Summary L296).
- **Conflicts:**
  - Refill flags: Dev Spec "informational, not blocking" vs MOM 2026-10-26 §6 (last fill too long ago, very high BP, chest pain are red flags with a referral at the end) and MOM 2026-11-02 §9 (red flag auto-declines). BP thresholds: Dev Spec >150/>95 amber, >180/>110 red vs call example 200/150.
  - Provider-side graying: the client prototype Edit Rx only labels contraindicated alternatives ("Sulfa allergy", "PCN allergy") and does not block them.
  - Duplicate therapy: the sheet story limits prescriptions to twice a year "for a similar condition"; the calls set the twice-a-year limit for bridge refills only, and acute patients "could come back as many times as they want" (MOM 2026-10-26 §7, O2; resolved for refills by MOM 2026-10-29 §9).
- **Dependencies / downstream:** CIF Library mappings (EPIC-CFG rules), Edit Rx (EPIC-ERX-US-002), medication selection on the patient side (EPIC-MED-US-002, EPIC-MED-US-005), refill intake (EPIC-INTAKE-US-008, -015), refill limit (EPIC-RET-US-001), red-flag handling (EPIC-DEC-US-011, -021).
- **Gaps:**
  - No source names an automated drug-interaction checking service or data source.
  - The design shows no interaction, dose or duplicate-Rx alert (design audit: BLK — not observable in a static prototype).

## Story: EPIC-CDS-US-001 — Potential drug interactions
**Summary:** As a Provider, I should be able to see an alert when a medication I am prescribing interacts with the patient's current medications, so that I avoid harmful combinations.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-001.1 — Current Medications Visible
1. The case shows the patient's reported current medications next to the medication being prescribed.
2. Where the CIF has a physician note for current medications (e.g. "Review medication list for interactions…"), that note is shown with the answer.

#### AC-EPIC-CDS-US-001.2 — Interaction Alert
1. When the medication being prescribed, or an Edit Rx alternative, interacts with a reported current medication, an alert is shown before the Provider approves.
2. The Provider can reject the visit with the reason "Drug interaction identified".
3. On a refill visit, a newly reported interaction-risk medication raises the NEW_INTERACTION_MED flag (amber) (EPIC-CDS-US-005).
4. [Needs Clarification — the source of interaction checking (a drug-interaction database, the e-prescribing vendor, or only the CIF rules) and which severities are shown; no source states it]
5. [Needs Clarification — whether a severe interaction blocks approval or only warns]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Current medications and CIF interaction notes shown | Prototypes digest L666, L670, L1295 (CIF physician notes); EMR Dev Spec §3.2 (digest L67) |
| .2 | Interaction alert; reject reason; refill flag | Original sheet Provider Portal row 45; prototypes digest Reject reasons L2091; EMR Dev Spec §4.2 NEW_INTERACTION_MED (digest L114); Rejection Response Library "Drug-drug interaction — no substitution" rows; design audit 05-matrix-provider "CDS alerts" BLK |

## Story: EPIC-CDS-US-002 — Medicine Greyed Out
**Summary:** As a Provider, I should be able to see a medicine greyed out when a medication conflicts with the patient's reported allergies, so that I do not prescribe an unsafe option.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-002.1 — Allergy Chips
1. The case header and Intake Form show the patient's reported drug allergies as chips (e.g. "Sulfa allergy").
2. An allergy already screened against the selected medication reads as resolved, not as an open warning; only an unresolved element (e.g. unknown reaction type) stays flagged.

#### AC-EPIC-CDS-US-002.2 — Grayed Medications
1. In the medication options the Provider can choose from (including Edit Rx alternatives), every medication contraindicated by a reported allergy is grayed out and cannot be selected.
2. A grayed medication stays visible with a short reason (e.g. "Sulfa allergy", "PCN allergy").
3. Allergy-to-medication mappings come from the CIF Library and are configurable, not hard-coded per form.
4. [Needs Clarification — the client prototype only labels contraindicated alternatives and lets the physician pick them; confirm whether the Provider can override a grayed option]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Allergy chips; resolved constraints read as resolved | EMR Dev Spec §3.2 (digest L67); Req Summary L296; design capture 2026-11-03 case header allergy chips (UI) |
| .2 | Gray out, unselectable, visible with reason; CIF-configurable | Req Summary L133, L139–141; prototypes digest Edit Rx alternatives (labelled, not blocked); MOM 2026-11-02 §1 (drug/allergy cards) |

## Story: EPIC-CDS-US-003 — Medicine Greyed Out
**Summary:** As a Provider, I should be able to see greyed out medicines in case of pregnancy or a conflicting condition, so that I do not prescribe an unsafe option.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-003.1 — Pregnancy and Breastfeeding
1. When the patient reports pregnancy or breastfeeding, every medication unsafe in pregnancy or lactation for that condition is grayed out and cannot be selected; safe options stay available.
2. A grayed medication stays visible with a short reason.
3. The case shows the patient's pregnancy answer with a contraindication pill where it applies.
4. [Needs Clarification — the pregnancy gray-out list per condition is pending from Erica (MOM 2026-11-02 A6), and some conditions are being relaxed (MOM 2026-10-26 §13)]

#### AC-EPIC-CDS-US-003.2 — Conflicting Conditions
1. When a reported condition or history contraindicates a medication, that medication is grayed out with a short reason and a contraindication pill is shown on the answer.
2. [Needs Clarification — which conditions contraindicate which medications; only the CIF Library can define this, and it must not be inferred across conditions]

#### AC-EPIC-CDS-US-003.3 — Source of Rules
1. The pregnancy, lactation and condition mappings come from the CIF Library and are configurable.
2. When every option for the condition is unsafe, the case does not reach the Provider: the finding is a hard stop at intake.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Pregnancy / lactation gray-out; safe options stay | Req Summary L136, L139–141; MOM 2026-11-02 §12 [00:35:00–00:45:00], A6; MOM 2026-10-26 §13 [01:10:00–01:15:00] |
| .2 | Contraindications surfaced with colored pills | EMR Dev Spec §3.2 (digest L67); prototypes digest "BACTRIM CONTRAINDICATED" pill; project-context Critical Rules ("Never infer a clinical rule") |
| .3 | CIF-configurable; all unsafe → hard stop | Req Summary L136, L141 |

## Story: EPIC-CDS-US-004 — Recommended dosing
**Summary:** As a Provider, I should be able to see the recommended dose for the patient's age when it applies, so that I prescribe the right amount.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-004.1 — Standard Dose Shown
1. The prescription in the case shows the medication with the dose listed for that condition in the CIF medication list.
2. The Provider does not type the dose; it is pre-filled from the list.

#### AC-EPIC-CDS-US-004.2 — Age-Specific Dose
1. [Needs Clarification — sources say the dose is "the same for all the patients… a standard guideline" and weight-based options are separate medication choices; no source gives an age-based dose. All patients are 18+. Confirm whether any condition needs an age-specific dose, and the rule]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Standard dose from Erica's per-condition list | MOM 2025-08-28 §6 [00:09:09–00:09:22]; MOM 2026-11-02 §12 [00:40:00] (CIF list: medication and dose) |
| .2 | Age dosing not defined | Story notes EPIC-CDS-US-004 (DP 17); Req Summary §3 (age 18+) |

## Story: EPIC-CDS-US-005 — Refill clinical flags
**Summary:** As a Provider, I should be able to see refill-specific flags (elevated blood pressure, abnormal TSH, overdue labs, a last fill too long ago, and reported symptoms such as chest pain) on a refill case, so that I can judge whether a bridge prescription is safe.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-005.1 — Flags on a Refill Case
1. A refill case shows each triggered flag as a chip with its colour and label.
2. Blood pressure: BP_ELEVATED (amber) when either reading is above 150/95; BP_CRITICAL (red, "BP critical — review urgently") when above 180/110.
3. TSH: TSH_HIGH (red) when TSH is above 4.5; TSH_LOW (red) when below 0.3 mIU/L.
4. Labs: LAB_OVERDUE (amber, "Labs 12+ months old") when the lab is older than 365 days; LAB_MISSING (red) when no lab is given.
5. Symptoms and history: STATIN_MUSCLE_SX (red), STATIN_DARK_URINE (red, "Dark urine — refer in-person"), CARDIAC_EVENT (red, cardiac event in 12 months), PREGNANCY_DISCLOSED (amber), NEW_INTERACTION_MED (amber).
6. All triggered flags are shown; none is hidden behind another.

#### AC-EPIC-CDS-US-005.2 — Last Fill
1. A refill case shows the last-prescribed date from the patient's proof of current use.
2. [Needs Clarification — how long is "a last fill too long ago": the 26-Oct call gives about 6 months (no restart) and "e.g. a year" (red flag); no number is confirmed]

#### AC-EPIC-CDS-US-005.3 — Flag Behaviour
1. [Needs Clarification — the Dev Spec makes these flags informational and overridable by the physician; the 26-Oct call makes very high BP, a last fill too long ago and chest pain or shortness of breath red flags with a referral at submit, and red flags now auto-decline (MOM 2026-11-02 §9). Confirm which refill flags reach the Provider and which decline the visit]
2. [Needs Clarification — the call example 200/150 differs from the Dev Spec thresholds 150/95 and 180/110]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Flag codes, triggers, chips | EMR Dev Spec §4.2 (digest L100–116), §4.4 (L122–123); multiple flags all shown — Req Summary L318 |
| .2 | Last fill / proof of current use | MOM 2026-10-26 §6 [00:20:00]; dev-feedback review.md question (EPIC-CDS-US-005) |
| .3 | Informational vs red flag; thresholds | EMR Dev Spec §4.2 vs MOM 2026-10-26 §6 [00:20:00] and MOM 2026-11-02 §9 [00:25:00]; AC-EPIC-INTAKE-US-015.2 |

## Story: EPIC-CDS-US-006 — Duplicate therapy
**Summary:** As a Provider, I can issue prescription only twice in a year for a similar condition
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-006.1 — Prior Ecura Prescriptions Visible
1. The case shows the patient's Ecura prescriptions for the same condition, with dates, in Visit History ("Medications prescribed via Ecura").
2. The case shows how many bridge refills for that condition were approved in the last 12 months.

#### AC-EPIC-CDS-US-006.2 — Twice-a-Year Limit
1. For a bridge refill condition (hypertension, hyperlipidemia, hypothyroidism), at most two refills for the same condition are issued in a year; a third is not issued.
2. [Needs Clarification — whether the limit is enforced by the system before the visit (EPIC-RET-US-001), blocked at approval, or left to the Provider (New Auto-Response Templates C3 is physician-triggered)]
3. [Needs Clarification — the calls set the twice-a-year limit for bridge refills only; acute patients "could come back as many times as they want". Confirm whether the limit also applies to acute conditions, and what "similar condition" means]
4. [Needs Clarification — rolling 12 months or calendar year; whether only approved prescriptions count (see EPIC-RET-US-001)]

#### AC-EPIC-CDS-US-006.3 — Duplicate Therapy Alert
1. When the patient has a recent Ecura prescription for the same condition, the case shows a duplicate-therapy alert, and the Provider can reject with the library's "Duplicate therapy" message for that condition.
2. [Needs Clarification — the "too soon" interval is not defined (per condition, global, or physician judgement)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Prescription history on the case | Design capture 2026-11-03 Visit History tab "Medications prescribed via Ecura" (UI) |
| .2 | Bridge refills up to two times a year; acute unlimited | MOM 2026-10-29 §9 [00:20:00–00:25:00]; MOM 2026-10-26 §7 [00:30:00–00:35:00], O2; AC-EPIC-RET-US-001 |
| .3 | Duplicate-therapy reason, "too soon" | Rejection Response Library digest (e.g. L65, L76, L110); story notes EPIC-CDS-US-006 |

## Story: EPIC-CDS-US-007 — Review patient-entered labs
**Summary:** As a Provider, I should be able to review a lab result the patient entered or uploaded, add a note, confirm it and mark older results superseded, so that refill decisions rest on verified values.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-CDS-US-007.1 — See Reported Labs
1. A refill case shows the lab answers the patient gave: lab type, date of the most recent test and whether results were described as normal (e.g. BMP for hypertension, lipid panel for hyperlipidemia, TSH for hypothyroidism).
2. Labs older than 365 days are flagged LAB_OVERDUE; a missing lab is flagged LAB_MISSING (EPIC-CDS-US-005).
3. "Not done" or "I don't know" answers are shown to the Provider and do not stop the visit.

#### AC-EPIC-CDS-US-007.2 — Review, Note and Confirm
1. The Provider can add a note to a lab result.
2. The Provider can mark a lab result as confirmed.
3. [Needs Clarification — the Refill CIF asks only for self-reported lab dates and status with no upload; the Dev Spec lists "Lab upload". Confirm whether Phase 1 refills include a lab upload]
4. [Needs Clarification — "mark older results superseded" and the confirmed/verified status have no source; confirm they are wanted]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Self-reported lab date and status; 365-day currency | Refill CIF Form 1 §4, Form 2 §3, Form 3 §4 (as cited in AC-EPIC-INTAKE-US-008.2); EMR Dev Spec §4.2, §4.4 (digest L104–105, L122–123) |
| .2 | Upload, confirm, supersede | EMR Dev Spec §2 PATIENT_LABS (digest L44), §4.5 "Lab upload" (L126); 2026-11-04 dev-feedback evidence §B (no source for supersede; client question) |
