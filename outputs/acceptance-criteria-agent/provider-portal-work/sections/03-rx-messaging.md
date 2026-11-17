# Section: Prescription Management

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal — the order (prescription) and pharmacy blocks on the case review screen (`/physician/cases/<id>`), the approve-and-transmit flow, transmission status and failure handling, post-transmission correction, and the per-condition pharmacy note (Configuration).
- **Workflow:** clinician opens a case → sees the patient's selected medication pre-filled and the patient's selected pharmacy → may edit the order, substitute the medication, change the pharmacy or request clarification → confirms the chart-review acknowledgment → Approve & Prescribe → the card is charged $39.99 → only when the charge succeeds is the prescription sent electronically (ScriptSure) to the selected pharmacy → transmission status and time are shown → a failed transmission is retried once automatically, then the clinician resends, changes the pharmacy or cancels → after transmission, a correction is a cancel-and-replace with pharmacy notification and documentation.
- **Roles:** Super Admin (Erica) and Physician hold the clinical role; a Physician has "the same thing… that I have" without questionnaire editing, analytics or the ledger. Staff need patient information "in case they need to… contact the pharmacy" but "probably shouldn't have access to… questioners". Whether Staff can see or act on prescriptions is not stated; detailed permissions pending Erica's write-up (MOM 2026-11-02 §13, A9). The sheet's "Provider" actor means the clinician user. All configuration (incl. the pharmacy note) sits with the Super Admin (§13 "Super Admin (all configuration and settings)").
- **Confirmed business rules:**
  - The patient's medication choice is "a preference, not a guarantee"; the clinician has final authority and may change it without patient confirmation; clarification may be requested first when the change materially differs or needs further consent; the patient is notified of the final medication after transmission (Questions Sheet R30).
  - Prescriptions are directly editable before transmission; after transmission a correction is cancel-original + issue-replacement with pharmacy notification and documentation; the original is preserved and every change is audit-trailed; never permanently locked (Questions Sheet R29).
  - Charge on approval, prescription sent only after the payment succeeds; failed payment → nothing sent, patient alerted to update the payment method; recovery by the provider charging the updated card or the patient paying from the portal (MOM 2026-11-02 §4; MOM 2026-10-29 §14).
  - Pharmacy change: honoured before Erica submits the prescription; afterwards it is a pharmacy transfer the patient arranges. Patients can never print or download the prescription (MOM 2026-11-02 §5).
  - Pharmacies are ScriptSure-registered pharmacies near the patient (≈5–10 miles), mail order regardless of location; medications only from Erica's per-condition CIF list, linked by NDC ID; no controlled medications (MOM 2026-11-02 §11, §12).
  - Full refund for unresolved prescription transmission failures; only an authorized Ecura administrator approves and initiates refunds (Questions Sheet R5, R6).
  - Pharmacy note ≤210 characters, never a drug name, dose or quantity; state telemedicine statute auto-injected by patient state; universal footer on every prescription; outbound pharmacy text states Ecura does not complete prior authorization (Requirements Summary L344–356).
- **Conflicts:**
  1. **Charge vs transmission order.** The 2026-11-02 call, the 2026-10-29 call and the design charge first, then transmit. The EMR Dev Spec §3.3 lists e-Rx before the Stripe charge, and §6.1 says a failed transmission leaves the visit not approved and not charged. The latest call wins: charge first. A transmission failure therefore happens on a charged visit (refund per Questions Sheet R5).
  2. **Edit scope.** The story (ERX-002) allows changing strength, directions, quantity or duration. The design and the client prototype only allow choosing a different medication from a predefined list; the 2026-11-02 call limits medications to Erica's CIF list; a 2025-08-28 note says dose is a standard guideline.
  3. **Pharmacy note configurability.** Requirements Summary L344 says pharmacy notes are "hard-coded per condition"; L365 and 00-START-HERE L192 require pharmacy note text per condition to be editable without a release. The Pharmacy Toolkit's substitution note template names drugs ("If [drug name] is not in stock, may substitute with [alternative]"), which the 210-character rule forbids.
  4. **Change of pharmacy after transmission.** Questions Sheet R29 allows correction after transmission; the 2026-11-02 call makes a post-submission pharmacy change a pharmacy transfer. Whether the correction flow may be used to move a sent prescription to another pharmacy is not stated.
- **Dependencies / downstream:** payments (charge on approval, decline recovery, refunds — EPIC-PAY stories), ScriptSure e-prescribing (TPI), patient notifications (EPIC-NOTIF-US-005, B2 template), patient pharmacy change (EPIC-FUL-US-004), cross-state pharmacy flag (EPIC-ERX-US-009), request clarification (EPIC-MSG-US-005), audit log, condition catalogue (medications per condition, NDC IDs — A6).
- **Gaps:** retry/resend after a failed transmission is not demonstrable in the design (design audit 08-duplicates L52); the pharmacy note and statute footer are not configurable anywhere in the design (06-matrix-config L19); the design holds a prescription after an emergency report ("Emergency reported" badge, Send prescription) with no story; the statute texts and footer wording are not supplied.

## Story: EPIC-ERX-US-001 — Patient's selected medication
**Summary:** As a Provider, I should be able to see the patient's selected medication pre-filled in the order, so that I do not re-enter it.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-001.1 — Pre-filled Order
1. When the clinician opens a case, the order shows the medication the patient selected in intake, with its strength, directions and quantity/duration as listed for that medication in the condition's medication list.
2. The pre-filled order is shown under the label "Treatment selected by patient" (never "Recommendation").
3. The clinician does not have to re-enter any part of the selected medication to approve it.
4. The confirm-and-approve dialog repeats the prescription (medication, directions, quantity · duration) before transmission (design only).

#### AC-EPIC-ERX-US-001.2 — Source of the Order
1. Only medications from Erica's per-condition CIF list can be pre-filled; no controlled medication can appear.
2. Each pre-filled medication is linked to its ScriptSure medication by NDC ID.
3. Where the patient also chose an add-on medication, it is pre-filled as a second prescription on the same visit.
4. [Needs Clarification — what the order shows when the patient chose "Let my physician choose" (no pre-fill, or a default medication)?]
5. [Needs Clarification — NDC IDs are still to be supplied by Erica (MOM 2026-11-02 A6); what is shown if a listed medication has no NDC or is discontinued in ScriptSure (O12)?]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Selected medication pre-filled; label | Story text; Critical Rules "Physician Brief labels" (project-context L163); design capture 2026-11-03 case EH-Q-1002 and "Confirm & approve" dialog (case-actions.json) (UI) |
| .2 | CIF list only, NDC link, no controlled meds; up to two prescriptions per visit | MOM 2026-11-02 §12 [00:35:00–00:45:00]; EMR Dev Spec §2 VISITS (digest L38); client prototype ecura-physician-dashboard Rx 1 / Rx 2 (prototypes digest L2053–2056); patient choice "Let my physician choose" AC-EPIC-MED-US-002.1 |

## Story: EPIC-ERX-US-002 — Prescription Editing
**Summary:** As a Provider, I should be able to change the medication, strength, directions, quantity or duration before the prescription is transmitted, so that the prescription fits the patient.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-002.1 — Edit Before Transmission
1. Until the prescription is transmitted, the clinician can open Edit Rx on the case and change the order directly.
2. Edit Rx lists the alternative medications for the condition, each with its directions and quantity, the patient's original choice marked "Original selection" (design only).
3. The confirm button stays disabled until a replacement is chosen (design only).
4. Once a prescription has been transmitted, direct editing is no longer offered; changes go through Correct prescription (EPIC-ERX-US-010).

#### AC-EPIC-ERX-US-002.2 — Edit Scope
1. A changed medication can only be one from Erica's per-condition medication list; no controlled medication can be chosen.
2. [Needs Clarification — the story allows editing strength, directions, quantity and duration; the design and the client prototype only allow choosing another listed medication (no free-text dose or sig), and a 2025-08-28 note says dose is a standard guideline. Confirm which fields are editable and any limits.]
3. [Needs Clarification — can the clinician prescribe a medication that is not on the condition's list (off-list substitute)?]

#### AC-EPIC-ERX-US-002.3 — Record of the Change
1. The original order is preserved and every change is recorded in the audit trail (who, what, when).
2. The change and its reason are recorded in the chart note.
3. [Needs Clarification — in the design, "Confirm & send updated prescription" approves and transmits in one step; confirm whether editing should return to the order for a separate Approve & Prescribe.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Directly editable before transmission | Questions Sheet R29; design capture 2026-11-03 "Select alternative medication" (case-actions.json) (UI); 05-matrix-provider row "Decision: Edit Rx" |
| .2 | CIF list only; edit-scope conflict | MOM 2026-11-02 §12 [00:40:00]; client prototype Edit Rx "no free-text dose or sig editing" (prototypes digest L2068–2080); story history user-stories.md L101 (2025-08-28 OI 4); design audit 08-duplicates L50 |
| .3 | Preserve original, audit trail, chart note reason | Questions Sheet R29; EMR Dev Spec §2 AUDIT_LOG (digest L56); client prototype Edit Rx completion steps (prototypes digest L2075–2078); one-step confirm design only |

## Story: EPIC-ERX-US-003 — Substitute medications
**Summary:** As a Provider, I should be able to change the patient's selected medication during review without their confirmation, or request clarification first when the change differs materially from their preference or needs further consent, so that I keep final clinical authority without delaying the visit.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-003.1 — Change Without Patient Confirmation
1. The clinician can replace the patient's selected medication during review and approve it without any patient confirmation step.
2. No confirmation is requested from the patient for routine, clinically appropriate changes to medication, dosage or treatment duration.
3. The patient's selection is treated as a preference; the clinician's choice is what is transmitted.

#### AC-EPIC-ERX-US-003.2 — Clarification Before a Material Change
1. When a proposed change materially differs from the patient's stated preference or needs further informed consent, the clinician can choose Request Clarification before approving (EPIC-MSG-US-005).
2. While clarification is requested, nothing is transmitted and the patient is not charged.
3. [Needs Clarification — is requesting clarification required or optional for a material change? Questions Sheet R30 words it as an ability ("should be able to request clarification"); confirm the system does not enforce it.]

#### AC-EPIC-ERX-US-003.3 — Patient Told the Final Prescription
1. After approval and transmission, the patient is notified of the final prescribed medication, dosage, instructions and relevant precautions (EPIC-NOTIF-US-005).
2. The patient portal shows the final prescribed medication, not the patient's original choice.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Preference not guarantee; no confirmation for routine changes | Questions Sheet R30 |
| .2 | Clarification for material difference / consent; no Rx or charge while pending | Questions Sheet R30; MOM 2026-11-02 §4 (Rx sent only after approval and payment); dev-feedback review.md L11 (open question) |
| .3 | Notify final medication after transmission | Questions Sheet R30; AC-EPIC-NOTIF-US-005.1–.2 (Patient Portal AC 2026-11-03) |

## Story: EPIC-ERX-US-004 — Patient's selected pharmacy
**Summary:** As a Provider, I should be able to see the patient's selected pharmacy with its address and contact details, so that the prescription goes to the right place.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-004.1 — Pharmacy on the Case
1. The case shows the pharmacy the patient selected: name, street address and phone number.
2. The pharmacy card also shows opening hours (design only).
3. The pharmacy shown is a ScriptSure-registered pharmacy or a mail-order pharmacy chosen by the patient.
4. The confirm-and-approve dialog shows the pharmacy name, address and phone that the prescription will be sent to.

#### AC-EPIC-ERX-US-004.2 — Pharmacy Data
1. The pharmacy stored on the visit includes its name, address and NCPDP identifier.
2. A pharmacy in a different state from the patient's declared state is flagged (EPIC-ERX-US-009).
3. [Needs Clarification — whether the pharmacy's fax number is shown to the clinician (the 2026-10-29 call relies on pharmacy faxes for stock-out/rejection, A24 open).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Name, address, contact; ScriptSure-registered or mail order | MOM 2026-11-02 §11 [00:30:00–00:40:00]; design capture 2026-11-03 case EH-Q-1002 pharmacy card and "Confirm & approve" dialog (case-actions.json) (UI; hours design only) |
| .2 | Stored name, address, NCPDP; state mismatch flag; fax open | EMR Dev Spec §2 PATIENTS (digest L29); 05-matrix-provider row "Pharmacy state mismatch"; MOM 2026-10-29 §14 [01:05:00], O8 |

## Story: EPIC-ERX-US-005 — e-Prescribing
**Summary:** As a Provider, I should be able to send the prescription electronically to the selected pharmacy when I approve and the visit fee is charged successfully, so that the patient can collect it without delay.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-005.1 — Approve and Transmit
1. Approve & Prescribe opens a confirmation showing the prescription(s) and the pharmacy; confirming ("Approve & transmit prescription") starts the send.
2. The card on file is charged $39.99 first; the prescription is sent electronically to the selected pharmacy only after the charge succeeds.
3. The prescription is transmitted through the e-prescribing service (ScriptSure) to the patient-selected pharmacy.
4. Approve & Prescribe stays disabled until the chart-review acknowledgment is confirmed (see Visit Actions).

#### AC-EPIC-ERX-US-005.2 — Payment Fails
1. If the charge fails, no prescription is sent to the pharmacy or shown to the patient.
2. The patient gets an alert that the prescription was not sent because the payment failed, asking them to update the payment method.
3. Recovery is either: the patient adds a new card and the clinician runs the payment from the provider portal, or the patient pays from the patient portal and the clinician is notified; the prescription is then sent.

#### AC-EPIC-ERX-US-005.3 — After a Successful Send
1. The patient receives the approval message (B2); any SMS carries no health details.
2. The patient cannot print or download the prescription.
3. [Needs Clarification — the EMR Dev Spec requires re-authentication before approving a prescription and a licensure check before transmission (§7.1, §7.4); confirm both apply in Phase 1.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Charge first, then transmit; ScriptSure | MOM 2026-11-02 §4 [00:10:00–00:15:00]; transcript 2026-11-02 L104–108; MOM 2026-10-29 §14 [01:05:00], §1 [00:00:00]; transcript 2026-10-29 L637; design "Sending prescription — The card is charged first, then the prescription is sent" (case-actions.json) (UI); conflict EMR Dev Spec §3.3, §6.1 (digest L75, L162) |
| .2 | Failed payment → nothing sent, alert, two recovery paths | MOM 2026-11-02 §4 decisions [00:15:00]; transcript 2026-11-02 L104–108 |
| .3 | B2 notice; SMS no PHI; no print; re-auth / licensure | New Auto-Response Templates B2 p4; EMR Dev Spec §3.4, §7.1, §7.4 (digest L81, L184, L197); MOM 2026-11-02 §5 [00:15:00] |

## Story: EPIC-ERX-US-006 — Transmission status
**Summary:** As a Provider, I should be able to see each prescription's transmission status and time, so that I can confirm the pharmacy received it.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-006.1 — Status per Prescription
1. Each prescription on a visit shows its current transmission status and the date and time of that status.
2. The send progress shows the steps: Card charged → Prescription queued → Sent to <pharmacy> → Received by pharmacy (design only).
3. A received prescription shows its prescription (RX) number (design only).
4. [Needs Clarification — the full status list (e.g. failed, cancelled, replaced) and the wording; which statuses the e-prescribing vendor returns.]

#### AC-EPIC-ERX-US-006.2 — Pickup Tracking
1. [Needs Clarification — Erica asked for delivery/pickup tracking ("that would be great"); it depends on what the eRx vendor provides (DP 41). Confirm whether Phase 1 shows a picked-up status.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Status and time; status steps | Story text; design capture 2026-11-03 "Sending prescription" dialog (case-actions.json), 05-matrix-provider row "Transmission status / failure retry" (UI) |
| .2 | Pickup tracking | MOM 2026-08-26 §19 [00:34:16–00:34:40]; story history user-stories.md L105 (DP 41) |

## Story: EPIC-ERX-US-007 — Handle a failed transmission
**Summary:** As a Provider, I should be able to see a failed transmission retried once automatically and then resend it, change the pharmacy or cancel the prescription, so that the patient still gets the medication or the visit closes cleanly.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-007.1 — Automatic Retry
1. If transmission fails, the system retries it once automatically.
2. If the retry fails, the prescription shows a failed status on the case and the clinician is shown the failure.
3. No approval notice saying the prescription was sent goes to the patient until a transmission succeeds.

#### AC-EPIC-ERX-US-007.2 — Clinician Actions After Failure
1. On a failed prescription the clinician can Resend, Change pharmacy or Cancel the prescription.
2. Change pharmacy lets the clinician choose another pharmacy and send the prescription there.
3. Each action is recorded in the audit trail.
4. [Needs Clarification — how the clinician is alerted to a failure (queue badge, notification), and whether the patient is told about the failure.]

#### AC-EPIC-ERX-US-007.3 — Cancel and Refund
1. Because the card is charged before transmission, a visit whose prescription is cancelled after an unresolved transmission failure qualifies for a full refund of $39.99.
2. [Needs Clarification — does cancelling refund automatically, or does it create a refund for an authorized administrator to approve (Questions Sheet R6)? What visit status/outcome is recorded after cancel ("closes cleanly")?]
3. [Needs Clarification — EMR Dev Spec §6.1 says a failed transmission leaves the visit not approved and not charged; this conflicts with charge-before-transmit (MOM 2026-11-02). Confirm the latest call governs.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Retry once automatically | EMR Dev Spec §6.1 (digest L162); AC-EPIC-NOTIF-US-005.1 (no "sent" notice before success) |
| .2 | Resend / change pharmacy / cancel | Story text; story history user-stories.md L106; design audit 08-duplicates L52 (retry/resend not demonstrable) |
| .3 | Full refund for unresolved transmission failure; admin approves refunds | Questions Sheet R5, R6; MOM 2026-11-02 §4 (charge first); conflict EMR Dev Spec §6.1 |

## Story: EPIC-ERX-US-008 — Per-condition pharmacy notes
**Summary:** As a Provider, I should be able to maintain the pharmacy note for each condition within 210 characters, never naming a drug, dose or quantity with the state telemedicine statute and universal footer added automatically, so that every prescription carries compliant pharmacy text.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-008.1 — Maintain the Note per Condition
1. Each condition has one pharmacy note that can be set and edited in Configuration without a Thinkitive release.
2. The saved note is added to every prescription sent for that condition.
3. [Needs Clarification — Requirements Summary L344 says notes are "hard-coded per condition"; L365 requires pharmacy note text per condition to be editable by Ecura. Confirm editable in Configuration.]
4. [Needs Clarification — who can edit it: the Super Admin holds all configuration (MOM 2026-11-02 §13); confirm a Physician cannot; detailed permissions pending (A9).]

#### AC-EPIC-ERX-US-008.2 — Note Rules
1. The note field enforces a maximum of 210 characters; input beyond the limit is not accepted.
2. The note must never contain a drug name, dosage or quantity.
3. [Needs Clarification — does the 210-character limit include the auto-added statute and universal footer?]
4. [Needs Clarification — should the system block a note that names a drug, dose or quantity, or is this a guideline for the editor? The Pharmacy Toolkit's substitution note template names drugs, which conflicts with this rule.]

#### AC-EPIC-ERX-US-008.3 — Statute and Universal Footer
1. The state telemedicine statute for the patient's state is added to the note automatically, based on the patient's state.
2. A universal footer is added to every prescription stating that the encounter is asynchronous, that no phone clarifications are accepted, and giving the fax and platform contact route.
3. Outbound pharmacy-facing text states that Ecura does not complete prior authorization requests.
4. [Needs Clarification — the statute text per state and the exact footer wording have not been supplied.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Per condition, editable without release; who edits | Requirements Summary L344, L365; 00-START-HERE L192; MOM 2026-11-02 §13 [00:45:00–01:00:00], A9; design: not configurable (06-matrix-config L19) |
| .2 | 210 chars at field level; no drug/dose/quantity | Requirements Summary L344–347; project-context Critical Rules L164; Pharmacy Toolkit Doc 3 note template (digest L24); dev-feedback review.md L12–13 |
| .3 | Statute by geofence; universal footer; no prior authorization | Requirements Summary L350–356; MOM 2026-10-29 §14 [01:05:00] (contact info and fax on the prescription); story history user-stories.md L107 (content not supplied) |

## Story: EPIC-ERX-US-010 — Correct a sent prescription
**Summary:** As a Provider, I should be able to correct a transmitted prescription by cancelling it and issuing a replacement, with the pharmacy notified and the change documented, so that a sent prescription is never locked against correction.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-010.1 — Cancel and Replace
1. A transmitted prescription offers Correct prescription; it is never locked against correction.
2. The clinician chooses the replacement medication and enters a reason, then confirms "Cancel & send replacement" (design only for the labels).
3. Confirming cancels the original prescription with the pharmacy and transmits the replacement.
4. The pharmacy is notified of the cancellation and the replacement.

#### AC-EPIC-ERX-US-010.2 — Documentation
1. The original prescription is preserved and remains visible on the visit as cancelled/replaced.
2. Every change is recorded in the audit trail with the reason.
3. [Needs Clarification — chart notes are locked after approval (EMR Dev Spec §7.4); how is the correction documented on the chart (addendum or note update) (DP 56)?]

#### AC-EPIC-ERX-US-010.3 — Open Points
1. [Needs Clarification — whether the eRx vendor supports cancellation messages; whether any extra charge or refund applies to a correction (DP 56).]
2. [Needs Clarification — is the patient notified of the correction, and with what wording (AC-EPIC-NOTIF-US-005.3)? The client prototype uses the SMS "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details."]
3. [Needs Clarification — can a correction send the replacement to a different pharmacy? The 2026-11-02 call makes a post-submission pharmacy change a pharmacy transfer.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Cancel original, issue replacement, pharmacy notified, never locked | Questions Sheet R29; design 05-matrix-provider row "Post-decision: Correct prescription" (UI) |
| .2 | Preserve original, audit trail; chart note lock | Questions Sheet R29; EMR Dev Spec §7.4 (digest L198); story history user-stories.md L109 (DP 56) |
| .3 | Vendor, charge, patient notice, pharmacy change | Story history L109 (DP 56); client prototype Edit Rx SMS (prototypes digest L2074); AC-EPIC-NOTIF-US-005.3; MOM 2026-11-02 §5 [00:15:00] |

## Story: EPIC-ERX-US-011 — Change the pharmacy before sending
**Summary:** As a Provider, I should be able to change the patient's pharmacy during review, up until the prescription is transmitted, so that I can act on a patient's request without delaying their visit.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-ERX-US-011.1 — Change During Review
1. While the prescription has not been transmitted, the pharmacy card on the case offers Change.
2. Change lists pharmacies near the patient, closest first, each with name, address, phone, hours and distance, and marks the current pharmacy (design only).
3. Selecting a pharmacy replaces the pharmacy on the visit; the new pharmacy is the one shown in the approve confirmation and used for transmission.
4. The list contains ScriptSure-registered pharmacies; mail-order pharmacies are available regardless of location.

#### AC-EPIC-ERX-US-011.2 — After Transmission
1. Once the prescription is transmitted, Change is no longer offered; the patient asks the pharmacy to transfer the prescription.
2. The change is recorded in the visit activity and the audit trail.
3. [Needs Clarification — the patient's request reaches the clinician as a "change pharmacy" message (no auto-reply); the SRS and design also let the patient change it self-service until approval (AC-EPIC-FUL-US-004.1). Confirm request vs self-service.]
4. [Needs Clarification — the search area for the clinician's list: patient's current location, home address or a typed address (the patient-side rule is current location, ≈5–10 miles, home-address fallback).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Change before submission; ScriptSure list; mail order | MOM 2026-11-02 §5 [00:15:00], §11 [00:35:00–00:40:00]; transcript 2026-11-02 L94–95; design "Change pharmacy — Pharmacies near the patient, closest first" (case-actions.json) (UI) |
| .2 | After submission → pharmacy transfer; logged; request vs self-service | EMR Dev Spec §2 AUDIT_LOG (digest L56); MOM 2026-11-02 §5 decision 9; transcript 2026-10-29 L215; MOM 2026-10-26 §15 [01:20:00] (change pharmacy topic, no auto-reply); AC-EPIC-FUL-US-004.1–.2 (Patient Portal AC 2026-11-03) |

---

# Section: Messaging

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** provider portal Messages (`/physician/messages`: tabs All / Needs reply / Reopen requests / Intake-routed, thread view, Templates), message routing (emergency / physician review / auto-send), clarification requests, emergency-event flags, automatic visit-status messages and template variables. Routing and template content are configuration.
- **Workflow:** patient picks a visit → topic → sub-option → optional detail (≤300 characters) → system checks emergency first (emergency screen, no message, event logged and flagged), then physician-review triggers (thread to the clinician's queue with category tag, ESC- reference and a holding message), then auto-send education templates (variable-filled reply) → clinician works Needs reply and Reopen requests with the visit context → replies from a template or own text, or resolves → patient can reopen an unresolved concern within the messaging window. Separately, the system messages the patient at each visit stage (received, approved, more information needed, not approved, referred, about to expire, expired).
- **Roles:** Physician has access to messaging (MOM 2026-11-02 §13). Super Admin (Erica) holds all configuration, so routing and template configuration sit with her. Staff messaging access is not stated; detailed permissions pending (A9). The sheet's "Provider" actor means the clinician user.
- **Confirmed business rules:**
  - Messaging is visit-specific and asynchronous; no live chat; no free-text patient-to-physician box; topic + sub-option + optional detail ≤300 characters (MOM 2026-10-26 §15; Requirements Summary L255–266).
  - Patients can message from submission while under review and for 7 days (start point open — 10-29 O2); after that the new-message option is disabled with an in-person disclaimer (MOM 2026-10-29 §7).
  - Three response types: AUTO-SEND (education only), PHYSICIAN REVIEW (message sent and added to the physician queue), EMERGENCY (patient told to call 911 or go to the ER) (Corrections p1 #1). Routing order: emergency, then physician-review triggers, then education templates; an automatic clinical response sends only when condition, actual medication and formulation, treatment start date and absence of warning symptoms all match; missing or conflicting answers go to physician review (Corrections p1 #3).
  - Emergency hard stop: keep the immediate 911 alert; record the event on the visit and flag it for the next review — "a flag, not an overnight page" (Corrections p1 #2).
  - A holding message does not resolve a physician-review item; the patient must be able to reopen an unresolved concern (Corrections p1 #4).
  - No fixed time promises in escalation templates; use {review_eta} from review hours 7am–1am ET; follow-up message timing "[to be decided]" (Corrections p1 #5).
  - No unfilled variable placeholder ever appears in patient-facing UI (Messaging System Reference §2).
  - Auto-replies per Erica: prescription not at pharmacy < 4 hours → auto-reply (name, pharmacy, approval time, reference number); > 4 hours → to Erica; not feeling better < 24 hours → auto-reply (name, medication); side effects → no auto-reply, Erica answers (MOM 2026-11-02 §14).
  - Prohibited wording anywhere: "Automatically resolved", "No physician review required", "No physician involvement", "System handled without physician" (Messaging System Reference §5).
  - Notifications carry no PHI; SMS max 3 per patient per 24 h (EMR Dev Spec §3.4, §6.3).
- **Conflicts:**
  1. **Does every auto-replied message reach the physician?** 2026-11-02: "although they get an auto response, it still gets escalated to the physician" vs "< 4 hours… autoresponse… more than 4 hours… sent to me" (O7). Messaging System Reference §1: "Physician notified and accountable" for every intake-routed reply. New Auto-Response Templates: AUTO-SEND = "No physician action needed".
  2. **Thread lock vs reopen.** Messaging System Reference §1 and Requirements Summary L263 lock threads permanently after delivery; Erica's later written Corrections (27-Oct, p1 #4) require that the patient can reopen an unresolved concern. The Corrections are the newer client instruction; the design has a Reopen requests tab.
  3. **Orange/red urine (Pyridium).** Messaging System Reference §1 routes it INTAKE-ROUTED (auto-reply); on 2026-11-02 Erica said "side effects does not have auto response" (transcript L275). The latest call wins.
  4. **Response-type labels.** Messaging System Reference uses INTAKE-ROUTED / ESCALATE / URGENT HARD STOP; the Corrections replace them with AUTO-SEND / PHYSICIAN REVIEW / EMERGENCY. The design uses "Auto-send / Physician review" and an "Intake-routed" tab.
  5. **Time promises.** The design's holding messages say "typically within 2 hours"; Corrections p1 #5 remove fixed time promises in favour of {review_eta}.
  6. **Intake emergency events vs hard stops.** EPIC-MSG-US-012 records intake emergency events on the visit, but a condition hard stop creates no visit and stores nothing (project-context Critical Rules L158); red-flag submissions are retained internally (Questions Sheet R33).
- **Dependencies / downstream:** patient messaging (EPIC-MSG-US-007, -009, -010), clarification on the patient side (EPIC-CLAR-US-001), content libraries / template maintenance (EPIC-CFG-US-019), review hours and timers (EPIC-CFG-US-021), visit queue flags, notifications (SMS/email, EPIC-NOTIF stories), e-prescribing data for variables (pharmacy, approval time, reference number), Dashboard message stats, audit log.
- **Gaps:** the four "This did not answer my question" reason options are not listed in any source; the final topic/sub-option list is "to be shortlisted" (10-29); Erica's autoresponder document from the 2026-11-02 call is still pending (A7); no per-condition sub-option/outcome editor is visible in the design (Content libraries only); "correct" an auto-reply is unbuilt in the design (08-duplicates L11); physician-started messages are out (EPIC-MSG-US-001 Removed, DP 61).

## Story: EPIC-MSG-US-002 — Structured Inbox
**Summary:** As a Provider, I should be able to work physician-review and reopened threads in a structured inbox with search, quick filters, unread markers, category tags and reference numbers, with the visit context beside them, so that no patient concern is missed.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-002.1 — What Reaches the Inbox
1. Every message routed to physician review appears in the clinician's inbox as a thread, tagged with its category and an ESC- reference number.
2. Every concern a patient reopens ("This did not answer my question") appears in the inbox with an ESC- reference number.
3. Emergency selections never create a thread; they are flagged on the visit instead (EPIC-MSG-US-012).
4. Only patient-initiated threads appear; there is no physician "new message" action.

#### AC-EPIC-MSG-US-002.2 — Filters, Search and Markers
1. Messages opens on Needs reply.
2. Quick filters: All, Needs reply, Reopen requests, Intake-routed (design only for the names).
3. Search matches patient, ESC- reference or topic (design only).
4. Each thread card shows the patient, topic, priority (where set), age of the message and an unread marker until opened.
5. [Needs Clarification — sort order of the inbox (oldest first, priority first) and which topics are marked Priority (Messaging System Reference marks rash "ESCALATE (PRIORITY)").]

#### AC-EPIC-MSG-US-002.3 — Thread and Visit Context
1. Opening a thread shows the ESC- reference, the patient summary (age, sex, state, topic), the patient's message with its topic, sub-option and optional detail, and the holding or automatic message the patient received, with dates and times.
2. Beside the thread, the visit context shows the visit (condition, visit ID, decision date), drug allergies, the prescription with its transmission status, and the pharmacy.
3. Open case opens the visit's case review.
4. [Needs Clarification — whether Staff can see the inbox; detailed permissions pending Erica's write-up (A9).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Escalations to queue with category tag; ESC- reference; reopen; emergency no message; no physician-started messages | Messaging System Reference §1 (digest L11–21); Corrections p1 #2, #4; story history user-stories.md L111, L117 (DP 61) |
| .2 | Opens on Needs reply; tabs; search; markers | MOM 2026-10-29 §13 [00:55:00]; transcript 2026-10-29 L549; design capture 2026-11-03 /physician/messages (inventory L444–455) (UI); unread marker story text |
| .3 | Thread content and visit context panel | Design capture 2026-11-03 /physician/messages (inventory L445) (UI); client prototype ecura-message-center patient sidebar (prototypes digest L2690–2696); MOM 2026-11-02 §13 (Physician has messaging), A9 |

## Story: EPIC-MSG-US-003 — Response Templates
**Summary:** As a Provider, I should be able to reply to a thread from a template or with my own text, so that I answer common questions consistently.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-003.1 — Reply From a Template
1. In a thread, "Reply from template" lists the clinician's own reply templates and the universal library.
2. Choosing a template fills the reply with its text, with variables filled from the visit record.
3. The filled text stays editable before sending.
4. A reply that still contains an unfilled variable cannot be sent.

#### AC-EPIC-MSG-US-003.2 — Reply With Own Text
1. The clinician can type a reply without a template, or edit a template's text.
2. An empty reply cannot be sent.
3. [Needs Clarification — any length limit on a clinician reply (the 300-character limit is stated for the patient's detail field only).]

#### AC-EPIC-MSG-US-003.3 — Sending
1. Send reply delivers the reply to the patient's secure portal thread and logs it in the chart.
2. The patient is notified by SMS that contains no health details.
3. Sending a reply resolves the thread (EPIC-MSG-US-004).
4. Reply text never uses the prohibited wording ("Automatically resolved", "No physician review required", "No physician involvement", "System handled without physician").
5. Template maintenance is out of scope here (EPIC-CFG-US-019).

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Template list, variables filled, unfilled variable blocks send | Design capture 2026-11-03 /physician/messages "Reply from template", Templates dialog "a reply with an unfilled variable can't be sent" (inventory L450, L456) (UI); Messaging System Reference §2 (digest L52) |
| .2 | Own text, editable templates, empty blocked | MOM 2026-10-26 §15 [01:20:00–01:25:00]; transcript 2026-10-26 L397–403 ("if I have the option to make it customizable"); client prototype ecura-message-center (prototypes digest L2662–2664, L2680) |
| .3 | Portal + chart log; SMS no PHI; reply resolves; prohibited wording | Client prototype ecura-message-center sendReply (prototypes digest L2680–2681); design "Reply sent… Resolved. The patient was notified by SMS (no health details)" (inventory L458) (UI); EMR Dev Spec §3.4 (digest L81); Messaging System Reference §5 (digest L122); story history user-stories.md L112 |

## Story: EPIC-MSG-US-004 — Resolve a thread
**Summary:** As a Provider, I should be able to resolve a thread once it is dealt with, so that my inbox shows only open concerns while the patient can still reopen it within the messaging window.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-004.1 — Resolve
1. The clinician can resolve a thread by sending a reply, or with Resolve without a reply.
2. A resolved thread leaves Needs reply and is shown as Resolved under All.
3. A holding message sent to the patient does not resolve a physician-review thread; it stays in Needs reply until the clinician resolves it.
4. [Needs Clarification — the story notes say resolving without a reply needs a reason; no client source states it and the design shows only "Resolved without a reply". Confirm whether a reason is required and its options.]

#### AC-EPIC-MSG-US-004.2 — Patient Can Reopen
1. Within the visit's messaging window, the patient can reopen a resolved concern through "This did not answer my question" (structured reasons, no free text).
2. A reopened concern returns to the clinician under Reopen requests with an ESC- reference number.
3. After the messaging window closes, the patient cannot reopen the thread.
4. [Needs Clarification — the 7-day window start: visit approval (2026-10-26) or submission (2026-10-29, O2).]

#### AC-EPIC-MSG-US-004.3 — Record
1. Resolving a thread updates the chart.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Resolve by reply or without reply; holding message does not resolve | Corrections p1 #4; design "Resolve" → "Resolved without a reply" (inventory L457) (UI); client prototype "Mark resolved" (prototypes digest L2677); story history user-stories.md L113 |
| .2 | Reopen within window; replaces permanent lock | Corrections p1 #4; Messaging System Reference §1 Thread Locking Policy (digest L16–21); MOM 2026-10-26 §15 [01:30:00]; MOM 2026-10-29 §7, O2; design "Reopen requests" tab (UI); AC-EPIC-MSG-US-009.4 |
| .3 | Logged in chart | Client prototype "Mark resolved… update the chart" (prototypes digest L2677) |

## Story: EPIC-MSG-US-005 — Request clarification
**Summary:** As a Provider, I should be able to send the patient a structured clarification request, so that I get the missing information before I decide.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-005.1 — Compose the Request
1. From the case, Request Clarification lets the clinician pick preset questions or write custom ones ("Your own questions", Add question).
2. The design offers five template questions with preset answer sets (design only).
3. Send ("Send question to patient") sends the request and shows "Question sent".
4. [Needs Clarification — what a "structured" request contains (preset question types, free text, photo request), the maximum number of questions, and how many clarification rounds a visit allows (DP 19).]

#### AC-EPIC-MSG-US-005.2 — Visit State and Timer
1. Sending the request sets the visit to "Clarification requested", shown at the top right of the case and in the queue.
2. The 72-hour timer starts when the request is sent; the case shows that it expires in about 72 hours and that there is no charge if it expires.
3. Reminders go to the patient at 24 hours and a final reminder at 48 hours, stating the visit will close after 72 hours.
4. With no reply by 72 hours, the visit closes automatically as "Closed – No Patient Response"; no prescription is issued and the patient is not charged.

#### AC-EPIC-MSG-US-005.3 — Patient Notice and Reply
1. The patient receives the B3 message containing the clinician's question ({physician_question}) and a link to reply in the portal.
2. Any SMS reads only "Your Ecura Health physician has a follow-up question about your visit. Log in to your portal to respond." with no clinical detail.
3. The patient answers in a new stepper step ("question one of three"); when the replies arrive, the visit returns to the queue with a "clarification received" badge and the clinician can open View clarification to read the questions and answers.
4. [Needs Clarification — channel: SMS vs portal for the request (Q9).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Preset or custom questions | MOM 2026-11-02 §2 [00:05:00]; transcript 2026-11-02 L53–56; design 05-matrix-provider row "Decision: Request Clarification" (UI); story history user-stories.md L114 (DP 19, Q9); dev-feedback review.md L14 |
| .2 | Clarification requested; 72 h from send; reminders 24/48 h; Closed – No Patient Response, no Rx, $0 | Questions Sheet R24, R25; EMR Dev Spec §3.3 (digest L78); MOM 2026-11-02 §2; design "Expires in about 72 hours. No charge if it expires" (UI) |
| .3 | B3; SMS wording; stepper step; clarification received badge | New Auto-Response Templates B3 p4; EMR Dev Spec §3.4 (digest L84); MOM 2026-11-02 §2, §7 [00:15:00]; design "View clarification" (05-matrix-provider) (UI); AC-EPIC-CLAR-US-001 |

## Story: EPIC-MSG-US-006 — Unresolved messages [Removed]
AC not written — sheet cell left blank. Merged into EPIC-MSG-US-002.

## Story: EPIC-MSG-US-011 — Message routing
**Summary:** As a Provider, I should be able to have each patient message checked first for an emergency, then answered automatically when a matching auto-send template exists, and otherwise routed to me for review, so that I can manage message volume as a solo physician.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-011.1 — Routing Order
1. Each patient message is checked in this order: emergency symptoms first, then physician-review triggers, then education (auto-send) templates.
2. Each combination of condition + topic + sub-option maps to one response type: AUTO-SEND, PHYSICIAN REVIEW or EMERGENCY.
3. EMERGENCY: no message is sent; the patient sees the emergency screen immediately (EPIC-MSG-US-010) and the event is logged (EPIC-MSG-US-012).
4. PHYSICIAN REVIEW: the message goes to the clinician's queue with its category tag and an ESC- reference, and the patient receives a holding message using {review_eta} (or the after-hours / closed-day message outside review hours).

#### AC-EPIC-MSG-US-011.2 — Auto-Send Conditions
1. An automatic clinical reply is sent only when the condition, actual medication and formulation, treatment start date and absence of warning symptoms all match the template's trigger.
2. Missing or conflicting answers go to physician review.
3. Auto-sent replies are filled with the patient's variables and never show an unfilled placeholder (EPIC-MSG-US-021).

#### AC-EPIC-MSG-US-011.3 — Confirmed Routes
1. Prescription has not arrived at the pharmacy, under 4 hours → auto-reply with the patient's name, the selected pharmacy, the approval time and the reference number if there is one.
2. Prescription has not arrived, 4 hours or more → physician review.
3. Not feeling better, under 24 hours → auto-reply with the patient's name and medication.
4. Side effects → no auto-reply; physician review.
5. Breathing / swelling / jaundice side effects → emergency; thoughts of self-harm → 988 crisis screen.
6. [Needs Clarification — "4 hours" counted from visit submission (2026-11-02 call) or from prescription sent time (Messaging System Reference U-1)? Not improving: "< 24 hours" (call) vs "Day 1–2" (Messaging System Reference).]
7. [Needs Clarification — orange/red urine with Pyridium: auto-reply per Messaging System Reference §1, or physician review per the 2026-11-02 call ("side effects does not have auto response")?]

#### AC-EPIC-MSG-US-011.4 — Physician Accountability
1. [Needs Clarification — does every auto-replied message also reach the clinician's queue ("it still gets escalated to the physician", 2026-11-02) or only a notification (Messaging System Reference "Physician notified"), given the New Auto-Response Templates say AUTO-SEND needs "No physician action" (O7)?]
2. [Needs Clarification — Erica's autoresponder document from the 2026-11-02 call is still pending (A7); confirm it matches the Messaging System Reference, Corrections and New Auto-Response Templates.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Order emergency → review → education; three types; holding message; {review_eta} | Corrections p1 #1, #3, #5; Messaging System Reference §1 (digest L11–15); New Auto-Response Templates A1, A3 p2–3 |
| .2 | Auto-send only on full match; missing → review | Corrections p1 #3; Messaging System Reference §2 |
| .3 | < 4 h / > 4 h; < 24 h; side effects; emergencies | MOM 2026-11-02 §14 [00:45:00–00:55:00]; transcript 2026-11-02 L272–276; Messaging System Reference §1 routing table (digest L26–40), U-1 |
| .4 | Escalation of auto-replied messages | MOM 2026-11-02 §14, O7, A7; transcript 2026-11-02 L279; Messaging System Reference §1, §5 (digest L11, L121); New Auto-Response Templates p1 |

## Story: EPIC-MSG-US-018 — Configure per-condition message routing
**Summary:** As a Provider, I should be able to configure, per condition, the sub-options a patient can pick under each message topic and the outcome each answer leads to (automatic reply, physician review or emergency screen), so that messages are routed exactly as the Messaging System Reference defines.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-018.1 — Sub-Options per Condition
1. For each condition, the authorized user can set the sub-options a patient can pick under each message topic.
2. The patient's compose flow shows only the sub-options configured for that visit's condition and topic.
3. Changes take effect without a Thinkitive release.
4. [Needs Clarification — the topic list is not final (EMR Dev Spec names 5 topics; the 10-29 call said "to be shortlisted").]

#### AC-EPIC-MSG-US-018.2 — Outcome per Answer
1. For each sub-option (and any follow-up answer, e.g. days on treatment), the user sets one outcome: automatic reply (with its template), physician review, or emergency screen.
2. The initial configuration reproduces the Messaging System Reference routing for every condition, with the client's later corrections applied.
3. An automatic-reply outcome can only point to an existing template; emergency screens use their exact wording from the Messaging System Reference.
4. [Needs Clarification — the design shows template type, Auto-send switch, applies-to conditions and trigger in Content libraries, but no per-condition sub-option/outcome editor. Confirm the editor.]

#### AC-EPIC-MSG-US-018.3 — Control of Changes
1. [Needs Clarification — who can configure routing: the Super Admin holds all configuration (MOM 2026-11-02 §13); confirm a Physician cannot (A9).]
2. [Needs Clarification — on 2026-10-26 Thinkitive said new hard-stop/red-flag logic needs a code change (KD 17); confirm whether emergency outcomes are configurable, and whether routing changes are versioned and audit-logged (the Messaging System Reference requires an annual review of routing logic).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Condition + topic + sub-option; no release | Messaging System Reference §1 (digest L11), §4; MOM 2026-10-26 §15 [01:20:00]; transcript 2026-10-26 L386; story history user-stories.md L116 ("Topic routing is held in configuration"); EMR Dev Spec §2 MESSAGES topics (digest L48); MOM 2026-10-29 §6 |
| .2 | Outcome types; exact emergency wording | Corrections p1 #1, #3; Messaging System Reference §1, §4 (digest L84–110); project-context Critical Rules L167; design Content libraries "New template" (06-matrix-config L12) (UI) |
| .3 | Who configures; configurability of emergency logic; annual review | MOM 2026-11-02 §13, A9; project-context Critical Rules L166 (conflict #9); Messaging System Reference §5 (digest L125) |

## Story: EPIC-MSG-US-001 — Send secure messages [Removed]
AC not written — sheet cell left blank.

## Story: EPIC-MSG-US-012 — Emergency events flagged
**Summary:** As a Provider, I should be able to see every emergency event a patient reaches in intake or messaging recorded on the visit and flagged at the top of my queue, so that I can follow up at my next review.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-012.1 — Record the Event
1. When a patient reaches an emergency hard stop in messaging, the patient's immediate 911 alert is shown unchanged and the event is recorded on the visit with its date and time.
2. When a submitted intake carries an emergency-level red flag, the event is recorded on the visit.
3. [Needs Clarification — condition hard stops in intake create no visit and store nothing (Critical Rules); confirm that only submitted (red-flag) visits record intake emergency events.]
4. [Needs Clarification — is the 988 self-harm stop also recorded and flagged?]

#### AC-EPIC-MSG-US-012.2 — Flag for Next Review
1. A visit with an emergency event is flagged and shown at the top of the clinician's queue for the next review.
2. The case shows an "Emergency reported" badge with the time (design only).
3. The flag does not page or alert the clinician out of hours.
4. [Needs Clarification — the design holds the prescription on an emergency-reported case (Issue refund / Send prescription); no source or story states this. Confirm.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Log the event, keep 911 alert; intake events; hard stop stores nothing; 988 open | Corrections p1 #2 and table "Emergency hard stop" (corrections L228–231); Questions Sheet R33 (red flags retained internally; urgency Emergency); project-context Critical Rules L158; story history user-stories.md L118 |
| .2 | Flag for next review, not a page; badge | Corrections p1 #2; design 05-matrix-provider row "Post-decision: emergency-reported case" (UI) |

## Story: EPIC-MSG-US-016 — Review automatic replies sent on my behalf
**Summary:** As a Provider, I should be able to see every automatic reply the system sent on my behalf and follow up on or correct any of them, so that I remain accountable for every clinical message that leaves the platform.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-016.1 — See Every Auto-Reply
1. Every automatic reply sent to a patient is listed for the clinician (Intake-routed tab, each marked Auto-send with its template ID).
2. Each entry shows the patient, topic, the patient's selection and the exact reply text sent, with date and time (design only).
3. The clinician is notified of every automatic determination.
4. No auto-reply view uses the prohibited wording ("Automatically resolved", "No physician review required", "No physician involvement", "System handled without physician").

#### AC-EPIC-MSG-US-016.2 — Follow Up or Correct
1. The clinician can override any routing determination at any time.
2. The clinician can follow up on an auto-replied thread by sending a reply (EPIC-MSG-US-003).
3. [Needs Clarification — how a sent auto-reply is "corrected": a follow-up correction message, or editing the stored reply? The design has no correct action yet.]

#### AC-EPIC-MSG-US-016.3 — Monthly Audit
1. The clinician can review a monthly sample of auto-replied threads of at least 10% of volume or 20 threads, whichever is greater, with progress shown (e.g. "0 of 20 reviewed").
2. [Needs Clarification — how the sample is drawn and how a review is recorded.]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Physician notified of every determination; prohibited wording | Messaging System Reference §1, §5 (digest L11, L121–122); design capture 2026-11-03 Intake-routed tab (inventory L452) (UI); design audit 08-duplicates L11 |
| .2 | Override any determination; correct mechanism open | Messaging System Reference §1, §5 (criterion 4); dev-feedback review.md L15; 08-duplicates L11 (correct half unbuilt) |
| .3 | Monthly sample ≥10% or 20 threads | Messaging System Reference §5 (digest L125); design "Monthly CDS audit · 0 of 20 reviewed" (inventory L452) (UI) |

## Story: EPIC-MSG-US-020 — Automatic message at each stage of a visit
**Summary:** As a Provider, I should be able to have the system message the patient on its own at each stage of their visit received, approved, more information needed, not approved, referred, about to expire and expired so that patients always know where things stand without me writing to them.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-020.1 — Stage Messages
1. Visit received: on intake completion the patient receives B1 (during review hours) or A2 (outside review hours, with {review_eta}); on a day marked closed, A3.
2. Approved: when the clinician approves and the prescription is transmitted, the patient receives B2.
3. More information needed: when the clinician sends a clarification question, the patient receives B3 with the question.
4. Not approved: when the clinician declines without referral, the patient receives B4 (the clinician may add a note).
5. Referred: when the clinician refers for in-person care, the patient receives B5 with the urgency the clinician selects (urgent care today, or emergency room right away).
6. About to expire: when the patient has not answered a clarification question and the visit is close to expiring, the patient receives B6; reminders go at 24 and 48 hours after the request.
7. Expired: when the visit closes without a decision, the patient receives B7 with a link to start a new visit.

#### AC-EPIC-MSG-US-020.2 — Sending Rules
1. Each message is sent by the system with no clinician action.
2. Message text is the client's template wording, with variables filled (EPIC-MSG-US-021).
3. Any SMS carries no health details, only the visit status and the portal link, and a patient gets no more than 3 SMS in 24 hours.
4. [Needs Clarification — channel per stage (the templates say "We'll email you"; the EMR Dev Spec defines SMS texts); and whether Thinkitive's own status emails replace these (template open item).]
5. [Needs Clarification — B6 is one template; confirm it is used for both the 24-hour and 48-hour reminders. How long an unreviewed visit waits before it expires (template open item).]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Stage templates B1–B7, A2, A3; reminders 24/48 h | New Auto-Response Templates A2–A3 p2–3, B1–B7 p3–7; Questions Sheet R24, R25 |
| .2 | System-sent; template wording; SMS no PHI, max 3/24 h; open items | New Auto-Response Templates p1 (types), p2 (open items); EMR Dev Spec §3.4, §6.3 (digest L81–85, L169); project-context Critical Rules L167, L170 |

## Story: EPIC-MSG-US-021 — Times and links filled in automatically
**Summary:** As a Provider, I should be able to have each automatic message fill in its own details the patient's name, their condition, their medication and pharmacy, when we reopen, when they can expect a decision, and the link to their visit worked out from the review hours I have set, so that the right message is sent whether it is midday or 3am and no patient ever sees a blank gap in a message.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-MSG-US-021.1 — Variables
1. Automatic messages fill their variables server-side from the visit record and settings, including {patient_name}, {condition_name}, {medication_name}, {pharmacy_name}, {rx_sent_time}, {rx_ref_number}, {review_eta}, {reopen_time}, {review_hours}, {expiry_time}, {physician_question}, {visit_link}, {refill_link} and {conditions_link}.
2. {visit_link} links to the visit in the patient portal; {conditions_link} to the conditions page; {refill_link} to start a refill visit.

#### AC-EPIC-MSG-US-021.2 — Times From Review Hours
1. {review_eta} is calculated from the submission time and the review hours set in settings (e.g. "by about 9:00am ET").
2. {reopen_time} is the next opening time from the review-hours settings; {review_hours} shows the configured hours (e.g. "7am to 1am ET").
3. A visit or message sent between 1am and 7am ET receives the after-hours template; on a day marked closed it receives the closed-day template.
4. [Needs Clarification — which days the 7am–1am ET review hours apply, and Erica's actual hours (template open item; MOM 2026-11-02 O8).]

#### AC-EPIC-MSG-US-021.3 — No Blank Gaps
1. No patient-facing message ever shows an unfilled variable placeholder.
2. [Needs Clarification — what is sent when a value is missing (e.g. no reference number — "if there is one"): drop the sentence, use alternative text, or route to physician review?]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Variable list; server-side fill | Messaging System Reference §2 (digest L50); New Auto-Response Templates p1 "New variables"; design Templates dialog variable list (inventory L453) (UI) |
| .2 | {review_eta} from review hours; 7am–1am ET; after-hours and closed-day | New Auto-Response Templates p1–3 (A1–A3); Corrections p1 #5; MOM 2026-11-02 O8; MOM 2026-10-29 O10 |
| .3 | No unfilled placeholders; missing values | Messaging System Reference §2 (digest L52); MOM 2026-11-02 §14 [00:50:00] ("if there's a reference number"); transcript 2026-11-02 L273 |
