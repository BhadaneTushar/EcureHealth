# Open Questions — Provider Portal + Third party Integrations AC (2026-11-05)

Source: AC-provider-portal-2026-11-04.md. Each item is a [Needs Clarification] bullet in the acceptance criteria, listed under its section and story.

## Dashboard

### EPIC-QUEUE-US-001 — Key metrics
1. **AC-EPIC-QUEUE-US-001.1** — the 2026-10-29 call decided to remove the queue KPIs (A11, carried as 2026-11-02 A22, open); the 2026-11-03 design still shows them. Confirm whether the tiles stay or this story becomes Covered by EPIC-RPT-US-002
2. **AC-EPIC-QUEUE-US-001.2** — which flags count as Flagged (red only, or red and yellow); whether "Rejected" includes referrals and declines; which time zone defines "today"; whether Revenue today is net of refunds
3. **AC-EPIC-QUEUE-US-001.2** — Role Visibility: Physicians cannot see analytics or the ledger (MOM 2026-11-02 §13). Confirm whether a Physician sees the Revenue today tile; detailed permissions pending Erica's write-up (A9)

### EPIC-RPT-US-002 — See my headline numbers and trend
4. **AC-EPIC-RPT-US-002.1** — whether Staff can see the Dashboard; detailed permissions pending Erica's write-up (A9). The story actor "Provider" conflicts with the Physician restriction
5. **AC-EPIC-RPT-US-002.2** — 30 days and "Current" are in the design but not in the call (today, 7, 90 days); what "Current" means; which time zone defines a day
6. **AC-EPIC-RPT-US-002.3** — approval rate denominator (all submitted, or decided visits only); whether Revenue is net of refunds; whether visits referred at intake count as submitted
7. **AC-EPIC-RPT-US-002.4** — the design offers five layouts (KPI grid, Operations, Revenue, Bento, Report); confirm whether all ship or one is chosen

### EPIC-RPT-US-003 — See the breakdowns below my headline numbers
8. **AC-EPIC-RPT-US-003.1** — the design adds "Clarification requested" and "Closed – No Patient Response"; confirm they are outcomes on the Dashboard
9. **AC-EPIC-RPT-US-003.2** — whether refunds are deducted from revenue by visit type
10. **AC-EPIC-RPT-US-003.3** — how many conditions are listed
11. **AC-EPIC-RPT-US-003.4** — Launch states list pending from the client (A7); whether the state is the eligibility state given at visit start

## Patient Queue Management

### EPIC-QUEUE-US-002 — All pending cases
12. **AC-EPIC-QUEUE-US-002.1** — EMR Dev Spec §3.1 surfaces urgent flags to the top of the oldest-first order; the Requirements Summary sorts by submission time only. Confirm whether flagged visits are pinned to the top by default or only when the user sorts by Flags
13. **AC-EPIC-QUEUE-US-002.2** — whether an acute or refill visit with a work/school note added in the intake (MOM 2026-11-02 §6) shows any note indicator, or only its own visit type
14. **AC-EPIC-QUEUE-US-002.3** — EMR Dev Spec §3.1 lists filters by status, condition category and urgency; the design has sort and search only. Confirm whether filters are required

### EPIC-QUEUE-US-003 — Search patients
15. **AC-EPIC-QUEUE-US-003.2** — partial-match rules and the date-of-birth format accepted in search
16. **AC-EPIC-QUEUE-US-003.3** — the design has no separate patient page; confirm how the user opens an earlier visit (for example from the Visit History tab)
17. **AC-EPIC-QUEUE-US-003.4** — Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13); confirm what a Staff user sees when opening a case. Detailed permissions pending Erica's write-up (A9)

### EPIC-QUEUE-US-005 — Urgency indicators
18. **AC-EPIC-QUEUE-US-005.2** — the design shows one flag marker per queue row; confirm how several flags are shown in the row (each flag, or a count)
19. **AC-EPIC-QUEUE-US-005.4** — whether a red-flagged case can appear in Pending review at all (only if a red-flag visit is reopened under the pending override, EPIC-DEC-US-021, MOM 2026-11-02 A13)

### EPIC-QUEUE-US-006 — Disposition segregation
20. **AC-EPIC-QUEUE-US-006.2** — which tab lists visits closed as "Closed – No Patient Response"
21. **AC-EPIC-QUEUE-US-006.5** — refund roles: Questions Sheet R6 says refunds are approved and initiated only by an authorised administrator, while this Refunds tab sits in the Physician's visit queue (MOM 2026-11-02 §3; user decision 2026-11-03). Confirm which roles see the Refunds tab and can approve refunds
22. **AC-EPIC-QUEUE-US-006.5** — the call agreed requested, refunded and declined views (MOM 2026-11-02 §3); the design shows Requested, Refunded and All. Confirm the filters
23. **AC-EPIC-QUEUE-US-006.5** — which tab lists escalated or flagged visits; Escalate / Flag "does not automatically resolve the visit" (EMR Dev Spec §3.3)

### EPIC-QUEUE-US-007 — Visit status tracking
24. **AC-EPIC-QUEUE-US-007.1** — the status sets differ: Requirements Summary "pending → in review → complete or referred"; EMR Dev Spec "submitted | under_review | approved | rejected | referred | clarification_requested | escalated | expired"; Questions Sheet "Closed – No Patient Response"; design tab names. Confirm the final status list and labels
25. **AC-EPIC-QUEUE-US-007.2** — Concurrent Review: with more than one Physician now in Phase 1 (MOM 2026-11-02 §13), whether a case opened by one user shows as "in review" to others, and whether two users can decide the same case

### EPIC-QUEUE-US-008 — Confirm the outcome and move to the next case
26. **AC-EPIC-QUEUE-US-008.1** — the exact failure messages; and transmission failure handling: EMR Dev Spec says the patient is not charged and the system retries once, but the charge now happens first (MOM 2026-11-02 §4) and Questions Sheet R5 refunds unresolved transmission failures
27. **AC-EPIC-QUEUE-US-008.3** — which visit is "next" (the next oldest in Pending review, or the next row in the user's current sort)
28. **AC-EPIC-QUEUE-US-008.4** — refresh method and interval; EMR Dev Spec: "websocket or polling at 30-second intervals"

## Patient Chart Review

### EPIC-CASE-US-001 — Case header
29. **AC-EPIC-CASE-US-001.4** — the 2026-10-29 visit detail listed time in queue and pharmacy; the 2026-11-03 header has neither (pharmacy is in the side panel) and the wait-time story EPIC-QUEUE-US-004 is Removed. Confirm whether time in queue is shown

### EPIC-CASE-US-002 — Facesheet
30. **AC-EPIC-CASE-US-002.1** — the design has no separate facesheet page; a Patients row opens the latest case and the Visit History tab plays this role. Confirm the facesheet location
31. **AC-EPIC-CASE-US-002.2** — Payments: the design has no payments view on the case, and a Physician cannot see the ledger (MOM 2026-11-02 §13). Confirm whether per-patient payments are shown and to which roles
32. **AC-EPIC-CASE-US-002.4** — Erica said Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13, A9; transcript 2026-11-02 L303); confirm that a Staff user does not see the patient's questionnaire answers, and the exact facesheet fields Staff can see; detailed permissions pending Erica's write-up (A9)

### EPIC-CASE-US-003 — Intake answers
33. **AC-EPIC-CASE-US-003.3** — Role Access: Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13); confirm the Intake Form tab is hidden from Staff. Detailed permissions pending A9

### EPIC-CASE-US-004 — View patient's medication history
34. **AC-EPIC-CASE-US-004.2** — History Scope: whether the record carries allergies and medications forward from earlier visits or shows only this visit's answers; the EMR Dev Spec stores them as free text on the patient

### EPIC-CASE-US-005 — Visit history
35. **AC-EPIC-CASE-US-005.2** — the final outcome labels; the Requirements Summary uses plain-language outcomes (treated / clarification requested / referred) for the patient's history, the design shows "Referred" and "In queue"
36. **AC-EPIC-CASE-US-005.2** — Open a Previous Visit: whether the user can open a previous visit's full case from the list; the design has no link

### EPIC-CASE-US-006 — Prominent alerts
37. **AC-EPIC-CASE-US-006.3** — Note Source: the 2026-11-03 design shows the rule title and urgency but no clinician note; most CIF rules have no flag class or clinician note yet (CIF update A6 open). Confirm the note text source for each flag

### EPIC-CASE-US-007 — View uploaded photos and files
38. **AC-EPIC-CASE-US-007.3** — where refill proof-of-use label photos (EPIC-INTAKE-US-007) are shown; not observed in the design
39. **AC-EPIC-CASE-US-007.3** — no source names a non-image document upload; confirm whether "documents" (for example PDF) are accepted and how they open

### EPIC-CASE-US-010 — Physician Brief summary
40. **AC-EPIC-CASE-US-010.1** — open decisions: (1) shown on all cases or only on zero-flag cases; (2) pinned above all tabs or inside the Intake tab. Ecura asked for Thinkitive's recommendation. The 2026-11-03 design has no brief
41. **AC-EPIC-CASE-US-010.3** — who writes the "Rules cannot assess" content for each condition, and where it is configured

### EPIC-CASE-US-011 — See the patient's consent record
42. **AC-EPIC-CASE-US-011.2** — Consent Before Prescribing: the final consent list is pending the client's legal forms (MOM 2026-10-29 A6, carried as 2026-11-02 A20); the design shows HIPAA, Telemedicine and SMS notification consent
43. **AC-EPIC-CASE-US-011.2** — Consent Before Prescribing: whether approval is blocked when a required consent is missing; no source states it

## Rejection and Referral Workflow

### EPIC-DEC-US-004 — Triage-referred visits
44. **AC-EPIC-DEC-US-004.4** — a provider override after a "genuine mistake" message is a "very limited option" still to be decided (MOM 2026-11-02 O2, A13); the design offers Reopen visit and Decline. Covered by EPIC-DEC-US-021 once decided
45. **AC-EPIC-DEC-US-004.4** — Recurrence-Limit Visits: the design lists a recurrence-limit visit under Declined with a red flag; the Requirements Summary says a recurrence limit redirects to in-person care with a referral. Confirm which tab

### EPIC-DEC-US-008 — Referral history
46. **AC-EPIC-DEC-US-008.2** — whether a per-patient list or filter of referrals is needed beyond the Visit History tab
47. **AC-EPIC-DEC-US-008.3** — whether the provider can open the patient-facing In-Person Care Recommendation (PDF) from the case
48. **AC-EPIC-DEC-US-008.3** — the final list of care levels: Questions Sheet (Urgent Care, Emergency, plus OB/GYN in its examples) vs design (Urgent Care, Emergency, Emergency — call 911, OB/GYN; Primary care and Specialist in queue data) vs MOM 2026-10-29 (primary care plus at least two urgent cares)

## Visit Actions

### EPIC-DEC-US-009 — Approve and send
49. **AC-EPIC-DEC-US-009.2** — refill visit price: $39.99 (Dev Spec; design charges $39.99 on a refill case, Lisinopril) vs $49.99 (Requirements Summary L67); confirm the refill price, and the add-on note amount (see EPIC-DEC-US-019)
50. **AC-EPIC-DEC-US-009.4** — whether Staff users can see or use Approve & Prescribe; detailed permissions pending Erica's write-up (A9)

### EPIC-PAY-US-014 — Handle a declined card at approval
51. **AC-EPIC-PAY-US-014.2** — which queue tab holds the visit while payment is pending (the design lists it under Completed), and how long it stays open before it closes
52. **AC-EPIC-PAY-US-014.3** — whether the failed charge is retried automatically, and whether the acknowledgment must be ticked again before the payment is re-run
53. **AC-EPIC-PAY-US-014.3** — the design has a "Card details updated" queue badge but no control on the case to charge the updated card

### EPIC-DEC-US-011 — Reject a visit
54. **AC-EPIC-DEC-US-011.1** — whether at least one reason is mandatory (the client prototype allows none and records "No reason specified")
55. **AC-EPIC-DEC-US-011.2** — the 2026-11-03 design has no editable message in the Reject dialog; confirm where the Provider sees and edits it
56. **AC-EPIC-DEC-US-011.2** — the library reasons are per condition (e.g. "Duplicate therapy", "Drug-drug interaction — no substitution") and differ from the 10 generic reasons; confirm how a generic reason maps to a library message, and what is used when several reasons are selected
57. **AC-EPIC-DEC-US-011.2** — every library message ends "you may reply to this message", which conflicts with structured-only messaging (Rejection Response Library digest obs. 1)
58. **AC-EPIC-DEC-US-011.3** — rejection SMS wording (MOM 2026-10-26 O4): Dev Spec "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps." vs a generic "log in for details" text

### EPIC-DEC-US-012 — Refer to in-person care
59. **AC-EPIC-DEC-US-012.1** — allowed levels: Questions Sheet R33 gives Urgent Care and Emergency; the design offers Urgent Care / Emergency / Emergency — call 911 / OB/GYN; the Req Summary lists urgent care, emergency department, primary care or specialist
60. **AC-EPIC-DEC-US-012.2** — the design has no pre-filled or editable message in the Refer dialog; confirm the source text (New Auto-Response Templates B5 or the standard In-Person Care Recommendation)
61. **AC-EPIC-DEC-US-012.3** — the referral email text; and whether the physician referral also produces the downloadable In-Person Care Recommendation PDF (EPIC-REF-US-004)

### EPIC-DEC-US-013 — Personally reviewed the case before final approval
62. **AC-EPIC-DEC-US-013.1** — the requirement says "checklist"; the design and prototype use one checkbox. Confirm one statement or several items
63. **AC-EPIC-DEC-US-013.2** — the Dev Spec requires this exact wording including "pregnancy status"; the design and client prototype omit "pregnancy status". Confirm the final text

### EPIC-DEC-US-014 — Complete the chart note
64. **AC-EPIC-DEC-US-014.2** — the CIF Library classifies very few answers as red flags and the data model has no field for these notes (CIF digest obs. 1; Dev Spec digest L43); confirm the list of red-flag notes per condition
65. **AC-EPIC-DEC-US-014.3** — how the note is signed: stored signature image (EPIC-USR-US-001) or a per-decision Draw / Type signature (design shows it only for note approvals)
66. **AC-EPIC-DEC-US-014.3** — whether a clarification request or an escalation saves the note without locking it

### EPIC-DEC-US-017 — Note
67. **AC-EPIC-DEC-US-017.1** — Addendum Record: whether each addendum shows its author and time, whether addenda are signed, whether they can be edited or deleted once saved, any length limit, and whether they appear in the audit log; no source states these
68. **AC-EPIC-DEC-US-017.1** — Addendum Record: whether Staff can add addenda; detailed permissions pending (A9)

### EPIC-DEC-US-019 — Issue a work or school note
69. **AC-EPIC-DEC-US-019.1** — the provider note flow has not been shown to the client (MOM 2026-11-02 A2); confirm whether the Provider can change the dates or content before issuing
70. **AC-EPIC-DEC-US-019.2** — the add-on note price is not set (design +$15.00 / $54.99 total are examples; MOM 2026-11-02 O6, A21), and whether the add-on is charged when the prescription is approved but the note is not
71. **AC-EPIC-DEC-US-019.4** — whether an issued note can be corrected or reissued

### EPIC-DEC-US-022 — Decline a note request
72. **AC-EPIC-DEC-US-022.1** — the decline reasons and message text: the Rejection Response Library has no Work Note section and no prototype or design shows a note-decline screen
73. **AC-EPIC-DEC-US-022.2** — for a note added to an acute visit, whether the Provider can decline the note while approving the prescription, and whether the add-on charge is then dropped

### EPIC-CLAR-US-002 — Automatic close after 72 hours
74. **AC-EPIC-CLAR-US-002.3** — which queue tab shows closed visits (the design lists the outcome on the Dashboard only); and whether a reply arriving after closure is blocked or starts a new visit

### EPIC-DEC-US-021 — Override a red flag after review
75. **AC-EPIC-DEC-US-021.1** — no source states whether the Provider must review red-flag visits that have no reopen request; confirm
76. **AC-EPIC-DEC-US-021.1** — the client has not confirmed the override ("very limited option… to be considered"); confirm it is in scope, which red flags may be overridden, and that the patient message is the only route
77. **AC-EPIC-DEC-US-021.3** — whether Staff can see reopen requests; whether the Physician role may override or only the Super Admin (A9)

## Clinical Decision Support

### EPIC-CDS-US-001 — Potential drug interactions
78. **AC-EPIC-CDS-US-001.2** — the source of interaction checking (a drug-interaction database, the e-prescribing vendor, or only the CIF rules) and which severities are shown; no source states it
79. **AC-EPIC-CDS-US-001.2** — whether a severe interaction blocks approval or only warns

### EPIC-CDS-US-002 — Medicine Greyed Out (allergy conflict)
80. **AC-EPIC-CDS-US-002.2** — the client prototype only labels contraindicated alternatives and lets the physician pick them; confirm whether the Provider can override a grayed option

### EPIC-CDS-US-003 — Medicine Greyed Out (pregnancy or conflicting condition)
81. **AC-EPIC-CDS-US-003.1** — the pregnancy gray-out list per condition is pending from Erica (MOM 2026-11-02 A6), and some conditions are being relaxed (MOM 2026-10-26 §13)
82. **AC-EPIC-CDS-US-003.2** — which conditions contraindicate which medications; only the CIF Library can define this, and it must not be inferred across conditions

### EPIC-CDS-US-004 — Recommended dosing
83. **AC-EPIC-CDS-US-004.1** — Age-Specific Dose: sources say the dose is "the same for all the patients… a standard guideline" and weight-based options are separate medication choices; no source gives an age-based dose. All patients are 18+. Confirm whether any condition needs an age-specific dose, and the rule

### EPIC-CDS-US-005 — Refill clinical flags
84. **AC-EPIC-CDS-US-005.2** — how long is "a last fill too long ago": the 26-Oct call gives about 6 months (no restart) and "e.g. a year" (red flag); no number is confirmed
85. **AC-EPIC-CDS-US-005.2** — Flag Behaviour: the Dev Spec makes these flags informational and overridable by the physician; the 26-Oct call makes very high BP, a last fill too long ago and chest pain or shortness of breath red flags with a referral at submit, and red flags now auto-decline (MOM 2026-11-02 §9). Confirm which refill flags reach the Provider and which decline the visit
86. **AC-EPIC-CDS-US-005.2** — Flag Behaviour: the call example 200/150 differs from the Dev Spec thresholds 150/95 and 180/110

### EPIC-CDS-US-006 — Duplicate therapy
87. **AC-EPIC-CDS-US-006.2** — whether the limit is enforced by the system before the visit (EPIC-RET-US-001), blocked at approval, or left to the Provider (New Auto-Response Templates C3 is physician-triggered)
88. **AC-EPIC-CDS-US-006.2** — the calls set the twice-a-year limit for bridge refills only; acute patients "could come back as many times as they want". Confirm whether the limit also applies to acute conditions, and what "similar condition" means
89. **AC-EPIC-CDS-US-006.2** — rolling 12 months or calendar year; whether only approved prescriptions count (see EPIC-RET-US-001)
90. **AC-EPIC-CDS-US-006.3** — the "too soon" interval is not defined (per condition, global, or physician judgement)

### EPIC-CDS-US-007 — Review patient-entered labs
91. **AC-EPIC-CDS-US-007.2** — the Refill CIF asks only for self-reported lab dates and status with no upload; the Dev Spec lists "Lab upload". Confirm whether Phase 1 refills include a lab upload
92. **AC-EPIC-CDS-US-007.2** — "mark older results superseded" and the confirmed/verified status have no source; confirm they are wanted

## Prescription Management

### EPIC-ERX-US-001 — Patient's selected medication
93. **AC-EPIC-ERX-US-001.2** — what the order shows when the patient chose "Let my physician choose" (no pre-fill, or a default medication)?
94. **AC-EPIC-ERX-US-001.2** — NDC IDs are still to be supplied by Erica (MOM 2026-11-02 A6); what is shown if a listed medication has no NDC or is discontinued in ScriptSure (O12)?

### EPIC-ERX-US-002 — Prescription Editing
95. **AC-EPIC-ERX-US-002.2** — the story allows editing strength, directions, quantity and duration; the design and the client prototype only allow choosing another listed medication (no free-text dose or sig), and a 2025-08-28 note says dose is a standard guideline. Confirm which fields are editable and any limits.
96. **AC-EPIC-ERX-US-002.2** — can the clinician prescribe a medication that is not on the condition's list (off-list substitute)?
97. **AC-EPIC-ERX-US-002.3** — in the design, "Confirm & send updated prescription" approves and transmits in one step; confirm whether editing should return to the order for a separate Approve & Prescribe.

### EPIC-ERX-US-003 — Substitute medications
98. **AC-EPIC-ERX-US-003.2** — is requesting clarification required or optional for a material change? Questions Sheet R30 words it as an ability ("should be able to request clarification"); confirm the system does not enforce it.

### EPIC-ERX-US-004 — Patient's selected pharmacy
99. **AC-EPIC-ERX-US-004.2** — whether the pharmacy's fax number is shown to the clinician (the 2026-10-29 call relies on pharmacy faxes for stock-out/rejection, A24 open).

### EPIC-ERX-US-005 — e-Prescribing
100. **AC-EPIC-ERX-US-005.3** — the EMR Dev Spec requires re-authentication before approving a prescription and a licensure check before transmission (§7.1, §7.4); confirm both apply in Phase 1.

### EPIC-ERX-US-006 — Transmission status
101. **AC-EPIC-ERX-US-006.1** — the full status list (e.g. failed, cancelled, replaced) and the wording; which statuses the e-prescribing vendor returns.
102. **AC-EPIC-ERX-US-006.1** — Pickup Tracking: Erica asked for delivery/pickup tracking ("that would be great"); it depends on what the eRx vendor provides (DP 41). Confirm whether Phase 1 shows a picked-up status.

### EPIC-ERX-US-007 — Handle a failed transmission
103. **AC-EPIC-ERX-US-007.1** — EMR Dev Spec §6.1 says a failed transmission is retried once automatically; §6.1 assumes transmit-then-charge, which the calls override (charge first). Confirm the automatic retry applies under charge-first.
104. **AC-EPIC-ERX-US-007.2** — how the clinician is alerted to a failure (queue badge, notification), and whether the patient is told about the failure.
105. **AC-EPIC-ERX-US-007.3** — does cancelling refund automatically, or does it create a refund for an authorized administrator to approve (Questions Sheet R6)? What visit status/outcome is recorded after cancel ("closes cleanly")?
106. **AC-EPIC-ERX-US-007.3** — EMR Dev Spec §6.1 says a failed transmission leaves the visit not approved and not charged; this conflicts with charge-before-transmit (MOM 2026-11-02). Confirm the latest call governs.

### EPIC-ERX-US-008 — Per-condition pharmacy notes
107. **AC-EPIC-ERX-US-008.1** — Requirements Summary L344 says notes are "hard-coded per condition"; L365 requires pharmacy note text per condition to be editable by Ecura. Confirm editable in Configuration.
108. **AC-EPIC-ERX-US-008.1** — who can edit it: the Super Admin holds all configuration (MOM 2026-11-02 §13); confirm a Physician cannot; detailed permissions pending (A9).
109. **AC-EPIC-ERX-US-008.2** — does the 210-character limit include the auto-added statute and universal footer?
110. **AC-EPIC-ERX-US-008.2** — should the system block a note that names a drug, dose or quantity, or is this a guideline for the editor? The Pharmacy Toolkit's substitution note template names drugs, which conflicts with this rule.
111. **AC-EPIC-ERX-US-008.3** — the statute text per state and the exact footer wording have not been supplied.

### EPIC-ERX-US-010 — Correct a sent prescription
112. **AC-EPIC-ERX-US-010.2** — chart notes are locked after approval (EMR Dev Spec §7.4); how is the correction documented on the chart (addendum or note update) (DP 56)?
113. **AC-EPIC-ERX-US-010.2** — Open Points: whether the eRx vendor supports cancellation messages; whether any extra charge or refund applies to a correction (DP 56).
114. **AC-EPIC-ERX-US-010.2** — Open Points: is the patient notified of the correction, and with what wording (AC-EPIC-NOTIF-US-005.3)? The client prototype uses the SMS "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details."
115. **AC-EPIC-ERX-US-010.2** — Open Points: can a correction send the replacement to a different pharmacy? The 2026-11-02 call makes a post-submission pharmacy change a pharmacy transfer.

### EPIC-ERX-US-011 — Change the pharmacy before sending
116. **AC-EPIC-ERX-US-011.2** — the patient's request reaches the clinician as a "change pharmacy" message (no auto-reply); the SRS and design also let the patient change it self-service until approval (AC-EPIC-FUL-US-004.1). Confirm request vs self-service.
117. **AC-EPIC-ERX-US-011.2** — the search area for the clinician's list: patient's current location, home address or a typed address (the patient-side rule is current location, ≈5–10 miles, home-address fallback).

## Messaging

### EPIC-MSG-US-002 — Structured Inbox
118. **AC-EPIC-MSG-US-002.2** — sort order of the inbox (oldest first, priority first) and which topics are marked Priority (Messaging System Reference marks rash "ESCALATE (PRIORITY)").
119. **AC-EPIC-MSG-US-002.3** — whether Staff can see the inbox; detailed permissions pending Erica's write-up (A9).

### EPIC-MSG-US-003 — Response Templates
120. **AC-EPIC-MSG-US-003.2** — any length limit on a clinician reply (the 300-character limit is stated for the patient's detail field only).

### EPIC-MSG-US-004 — Resolve a thread
121. **AC-EPIC-MSG-US-004.1** — the story notes say resolving without a reply needs a reason; no client source states it and the design shows only "Resolved without a reply". Confirm whether a reason is required and its options.
122. **AC-EPIC-MSG-US-004.2** — the 7-day window start: visit approval (2026-10-26) or submission (2026-10-29, O2).

### EPIC-MSG-US-005 — Request clarification
123. **AC-EPIC-MSG-US-005.1** — what a "structured" request contains (preset question types, free text, photo request), the maximum number of questions, and how many clarification rounds a visit allows (DP 19).
124. **AC-EPIC-MSG-US-005.3** — channel: SMS vs portal for the request (Q9).

### EPIC-MSG-US-011 — Message routing
125. **AC-EPIC-MSG-US-011.3** — "4 hours" counted from visit submission (2026-11-02 call) or from prescription sent time (Messaging System Reference U-1)? Not improving: "< 24 hours" (call) vs "Day 1–2" (Messaging System Reference).
126. **AC-EPIC-MSG-US-011.3** — orange/red urine with Pyridium: auto-reply per Messaging System Reference §1, or physician review per the 2026-11-02 call ("side effects does not have auto response")?
127. **AC-EPIC-MSG-US-011.3** — Physician Accountability: does every auto-replied message also reach the clinician's queue ("it still gets escalated to the physician", 2026-11-02) or only a notification (Messaging System Reference "Physician notified"), given the New Auto-Response Templates say AUTO-SEND needs "No physician action" (O7)?
128. **AC-EPIC-MSG-US-011.3** — Physician Accountability: Erica's autoresponder document from the 2026-11-02 call is still pending (A7); confirm it matches the Messaging System Reference, Corrections and New Auto-Response Templates.

### EPIC-MSG-US-018 — Configure per-condition message routing
129. **AC-EPIC-MSG-US-018.1** — the topic list is not final (EMR Dev Spec names 5 topics; the 10-29 call said "to be shortlisted").
130. **AC-EPIC-MSG-US-018.2** — the design shows template type, Auto-send switch, applies-to conditions and trigger in Content libraries, but no per-condition sub-option/outcome editor. Confirm the editor.
131. **AC-EPIC-MSG-US-018.2** — Control of Changes: who can configure routing: the Super Admin holds all configuration (MOM 2026-11-02 §13); confirm a Physician cannot (A9).
132. **AC-EPIC-MSG-US-018.2** — Control of Changes: on 2026-10-26 Thinkitive said new hard-stop/red-flag logic needs a code change (KD 17); confirm whether emergency outcomes are configurable, and whether routing changes are versioned and audit-logged (the Messaging System Reference requires an annual review of routing logic).

### EPIC-MSG-US-012 — Emergency events flagged
133. **AC-EPIC-MSG-US-012.1** — condition hard stops in intake create no visit and store nothing (Critical Rules); confirm that only submitted (red-flag) visits record intake emergency events.
134. **AC-EPIC-MSG-US-012.1** — is the 988 self-harm stop also recorded and flagged?
135. **AC-EPIC-MSG-US-012.2** — the design holds the prescription on an emergency-reported case (Issue refund / Send prescription); no source or story states this. Confirm.

### EPIC-MSG-US-016 — Review automatic replies sent on my behalf
136. **AC-EPIC-MSG-US-016.1** — the Messaging System Reference says the clinician is notified of every automatic determination, but whether an auto-sent reply is also escalated to the physician is open (MOM 2026-11-02 O7) against the "4 h: auto-reply only" routes (EPIC-MSG-US-011.3); confirm
137. **AC-EPIC-MSG-US-016.2** — how a sent auto-reply is "corrected": a follow-up correction message, or editing the stored reply? The design has no correct action yet.
138. **AC-EPIC-MSG-US-016.3** — how the sample is drawn and how a review is recorded.

### EPIC-MSG-US-020 — Automatic message at each stage of a visit
139. **AC-EPIC-MSG-US-020.2** — channel per stage (the templates say "We'll email you"; the EMR Dev Spec defines SMS texts); and whether Thinkitive's own status emails replace these (template open item).
140. **AC-EPIC-MSG-US-020.2** — B6 is one template; confirm it is used for both the 24-hour and 48-hour reminders. How long an unreviewed visit waits before it expires (template open item).

### EPIC-MSG-US-021 — Times and links filled in automatically
141. **AC-EPIC-MSG-US-021.2** — which days the 7am–1am ET review hours apply, and Erica's actual hours (template open item; MOM 2026-11-02 O8).
142. **AC-EPIC-MSG-US-021.3** — what is sent when a value is missing (e.g. no reference number — "if there is one"): drop the sentence, use alternative text, or route to physician review?

## Settings

### EPIC-USR-US-001 — Profile
143. **AC-EPIC-USR-US-001.1** — the design profile also has photo, board certification and bio, and has no NPI field (NPI appears only in Team & access); confirm the profile field list and which fields are required
144. **AC-EPIC-USR-US-001.1** — whether a clinician can change their own NPI, or only the Super Admin can
145. **AC-EPIC-USR-US-001.2** — accepted file types and size; whether the per-approval signature pad (Draw / Type) in the design replaces or uses the stored image — see EPIC-DEC-US-019
146. **AC-EPIC-USR-US-001.3** — whether documents already issued keep the details they were issued with (assumed, not stated); whether profile changes are audit-logged in the Configuration category

### EPIC-USR-US-002 — Practice
147. **AC-EPIC-USR-US-002.1** — the practice profile fields (no source lists them; the design has no practice-profile screen)
148. **AC-EPIC-USR-US-002.1** — who may edit it: the story says Provider; MOM 2026-11-02 §13 gives all configuration and settings to the Super Admin
149. **AC-EPIC-USR-US-002.2** — confirm the fax number and contact details are held in the practice profile rather than the physician profile

### EPIC-USR-US-003 — Manage team and access
150. **AC-EPIC-USR-US-003.2** — the invite rules and the NPI/licence requirement are design only; invite expiry and resend not stated
151. **AC-EPIC-USR-US-003.3** — whether a user can be re-enabled; whether a disabled Physician's open visits move to another clinician
152. **AC-EPIC-USR-US-003.4** — whether more than one Super Admin is allowed; whether a Nurse practitioner role exists (seen in design audit entries only). Adding a second Physician conflicts with Requirements Summary L41 "One physician reviews every case"; the 2-Nov call is newer
153. **AC-EPIC-USR-US-003.4** — whether user invites, role changes and disables are audit-logged in the Configuration category

### EPIC-USR-US-005 — Control what each role can access
154. **AC-EPIC-USR-US-005.1** — no source states Staff's visit-decision or prescription permissions (only the design note "Staff makes no clinical decisions", UI); confirm Staff have no visit-decision or prescription actions. Detailed permissions pending Erica's write-up (MOM 2026-11-02 §13, A9)
155. **AC-EPIC-USR-US-005.1** — Erica is both Super Admin and the physician; confirm the Super Admin account also holds the clinician permissions
156. **AC-EPIC-USR-US-005.2** — Erica excluded only the Physician from the Dashboard and the ledger (MOM 2026-11-02 §13); confirm whether Staff can see them. Detailed permissions pending A9
157. **AC-EPIC-USR-US-005.2** — refund roles: Questions Sheet R6 says refunds are approved and initiated only by an authorised administrator, while refund requests sit in the Physician's visit queue (EPIC-QUEUE-US-006, EPIC-PAY-US-002; MOM 2026-11-02 §3). Confirm which roles can see and approve refunds
158. **AC-EPIC-USR-US-005.3** — Erica said Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13, A9; transcript 2026-11-02 L303); confirm Staff cannot see questionnaire answers
159. **AC-EPIC-USR-US-005.3** — the exact patient fields Staff see; whether Staff see messages, payments or the condition
160. **AC-EPIC-USR-US-005.4** — whether permissions are fixed per role or set per user; the design shows five switches per user (Review & decide visits — always on; Message patients; View patient records; Edit catalogue & questionnaires; Manage team & billing) — design only. Detailed permissions pending Erica's write-up (A9)
161. **AC-EPIC-USR-US-005.4** — EMR Dev Spec §7.1 "Physicians can only access patients assigned to them": does a Physician see every patient or only assigned ones?

### EPIC-CFG-US-016 — Review hours and closed days
162. **AC-EPIC-CFG-US-016.1** — which days the 7am–1am ET hours apply (open item in the New Auto-Response Templates; MOM 2026-11-02 O8)
163. **AC-EPIC-CFG-US-016.3** — the "ETA shown" text ("typically within 2 hours") and how {review_eta} is calculated are design / template detail; confirm with Dr. Perez

### EPIC-USR-US-004 — Update patient details
164. **AC-EPIC-USR-US-004.1** — which contact fields Staff may edit (mobile, email, home address); whether changing the email changes the patient's sign-in; whether the patient is notified
165. **AC-EPIC-USR-US-004.2** — whether Staff pick from the same ScriptSure-registered pharmacy list the patient sees
166. **AC-EPIC-USR-US-004.3** — whether this sends the same email and code as the patient's own Resend code (EPIC-AUTH-US-016) and makes the earlier code invalid
167. **AC-EPIC-USR-US-004.4** — Erica said Staff "probably shouldn't have access to… questioners" (MOM 2026-11-02 §13, A9); confirm questionnaire answers are hidden from Staff

### EPIC-CFG-US-018 — Manage physician licences
168. **AC-EPIC-CFG-US-018.1** — whether the Super Admin manages licences for other Physicians
169. **AC-EPIC-CFG-US-018.2** — how many days before expiry a licence shows as expiring; whether an expired licence automatically stops counting as licensed
170. **AC-EPIC-CFG-US-018.4** — the per-licence "Public" switch ("show on the public credentials page") is design only and has no story

### EPIC-CFG-US-021 — Configure limits and timers
171. **AC-EPIC-CFG-US-021.1** — the full list of configurable limits and timers; also candidates: message window (7 days, start point open), unreviewed-visit expiry (not set), session timeouts (physician 4 h, patient 2 h, EMR Dev Spec)
172. **AC-EPIC-CFG-US-021.2** — whether a change applies to visits already running (for example a clarification already sent) or only to new ones; allowed ranges for each value
173. **AC-EPIC-CFG-US-021.2** — who may change them: the story says Provider; MOM 2026-11-02 §13 gives configuration and settings to the Super Admin
174. **AC-EPIC-CFG-US-021.3** — whether the audit entry also holds the old and new values

## Intake Form / Questionnaire Builder

### EPIC-CFG-US-001 — Build a questionnaire
175. **AC-EPIC-CFG-US-001.1** — which steps are built-in and locked; the "Allergy checklist" and "Conditional" types are design only
176. **AC-EPIC-CFG-US-001.2** — show-if rules are not described in any call or document; the design shows a "Conditional" type only. Confirm the rule format (one condition or several, AND/OR)
177. **AC-EPIC-CFG-US-001.3** — the outcome list differs: story (hard stop, red flag, yellow flag, advisory, redirect to another condition, exit), 10-29 call (hard stop, red, yellow, green flag) and design (Green, Hard stop, Recommended care, Urgent care, Emergency screen). Confirm the list and what advisory, redirect and exit do
178. **AC-EPIC-CFG-US-001.3** — whether the client can add new hard-stop / red-flag logic without a code change (MOM 2026-10-26 KD 17 vs 10-29 design; A23); client comment "Can I create my own questions and add Hard-stops?"
179. **AC-EPIC-CFG-US-001.4** — whether photo requirements are edited in the questionnaire or in the condition's visit rules (both named in stories)

### EPIC-CFG-US-003 — Preview and publish questionnaires
180. **AC-EPIC-CFG-US-003.1** — whether the preview runs the show-if rules and outcomes or only shows the questions
181. **AC-EPIC-CFG-US-003.3** — whether an older version can be viewed in full or restored

## Condition Catalogue

### EPIC-CFG-US-004 — Manage conditions
182. **AC-EPIC-CFG-US-004.2** — the required fields for a new condition; a new condition that needs new hard-stop / red-flag logic may need a Thinkitive code change (MOM 2026-10-26 KD 17, A23)
183. **AC-EPIC-CFG-US-004.3** — "opens a notify-me page" for Coming soon is design only; whether an archived condition can be restored

### EPIC-CFG-US-005 — Set condition pricing
184. **AC-EPIC-CFG-US-005.1** — refill visit price $49.99 (Requirements Summary) vs $39.99 (Dev Spec, design); work/school note add-on price still open (A21)
185. **AC-EPIC-CFG-US-005.2** — whether a price change applies to visits already submitted or only to visits started after the change

### EPIC-CFG-US-006 — Map condition to form
186. **AC-EPIC-CFG-US-006.1** — whether a Live condition must have a published questionnaire; the design shows "Standard" for some conditions — what it means
187. **AC-EPIC-CFG-US-006.3** — how the return questionnaire is mapped (one return engine with condition-specific blocks per Requirements Summary L251)

### EPIC-CFG-US-007 — Manage patient-facing content
188. **AC-EPIC-CFG-US-007.1** — the design says clinical wording changes "are proposed to Dr. Perez"; confirm whether edits need her approval before publishing

### EPIC-CFG-US-022 — Set a condition's visit rules
189. **AC-EPIC-CFG-US-022.1** — the design has only the on/off switch; count, views and guidance editing are not shown
190. **AC-EPIC-CFG-US-022.3** — which conditions have a limit and its value (CIF gives soft flags only, e.g. UTI 3+ and yeast 4+ in 12 months); whether the count is from Ecura's prior visits or the patient's answer

### EPIC-CFG-US-023 — Maintain condition search terms
191. **AC-EPIC-CFG-US-023.1** — duplicate handling, limits on term length or count, and whether the same term may point to several conditions

### EPIC-CFG-US-020 — Manage medication options
192. **AC-EPIC-CFG-US-020.2** — what "Look up" by NDC queries (ScriptSure or another source) and what it fills in; handling of a missing or discontinued NDC (O12); NDC IDs pending from Dr. Perez (A6)
193. **AC-EPIC-CFG-US-020.3** — whether changes apply to new visits only (story history note from SRS only); whether a deactivated medication can be reactivated
194. **AC-EPIC-CFG-US-020.4** — pregnancy gray-out list pending from Dr. Perez (A6)

### EPIC-CFG-US-014 — Manage categories
195. **AC-EPIC-CFG-US-014.2** — whether a category can be removed or hidden, and what happens to its conditions; the design adds "Refills" and "Notes" categories

## Payments

### EPIC-PAY-US-001 — Visit payment status
196. **AC-EPIC-PAY-US-001.1** — the full list of payment status values on the provider side (patient side uses Charged, Not charged yet, No charge, Payment failed, Refunded, Refund declined)

### EPIC-PAY-US-002 — Issue a refund (review patient refund requests)
197. **AC-EPIC-PAY-US-002.2** — partial refunds are pending Dr. Perez (A11); refunds are full amount for now
198. **AC-EPIC-PAY-US-002.4** — other qualifying reasons (Questions Sheet R5 also names unresolved transmission failures and other delivery errors); whether a duplicate-visit refund is also limited to 48 hours (O5)
199. **AC-EPIC-PAY-US-002.5** — which roles can decide refunds: Questions Sheet R6 says an authorised administrator; the ledger is Super Admin only; billing permissions pending (A9)

### EPIC-PAY-US-003 — Transaction history
200. **AC-EPIC-PAY-US-003.1** — Erica excluded only the Physician from the ledger (MOM 2026-11-02 §13); confirm whether Staff can open it. Detailed permissions pending A9
201. **AC-EPIC-PAY-US-003.1** — the story actor "Provider" conflicts with the Physician ledger restriction (MOM 2026-11-02 §13)
202. **AC-EPIC-PAY-US-003.2** — the columns (date, visit, amount, card, status), whether failed charges are listed, and any export are not stated; the design has no transaction history screen
203. **AC-EPIC-PAY-US-003.2** — reconciliation: whether totals (charged, refunded, net) are shown for the selected range and must match the Dashboard revenue figures

### EPIC-PAY-US-008 — Enter card for a patient
204. **AC-EPIC-PAY-US-008.1** — payment vendor pending (A3); provider-side card entry prototype in progress (A26); what the portal user sees of the card after saving (patient side shows brand, last 4 and expiry, SRS only)
205. **AC-EPIC-PAY-US-008.2** — whether the entered card becomes the default card, and whether the patient is notified

### EPIC-PAY-US-012 — Charge an updated card
206. **AC-EPIC-PAY-US-012.2** — how long a visit with a failed payment stays open; whether the charge is the original amount

### EPIC-PAY-US-013 — Issue a refund (provider-initiated)
207. **AC-EPIC-PAY-US-013.1** — the reason list (design shows a list including Duplicate charge; Questions Sheet R5 names duplicate charges, unresolved transmission failures and errors preventing delivery)
208. **AC-EPIC-PAY-US-013.2** — the design dialog has an amount field; MOM 2026-11-02 says full amount for now; partial refunds pending (A11)
209. **AC-EPIC-PAY-US-013.3** — whether the patient is notified, and which roles may issue it (Questions Sheet R6: authorised administrator)

## Rules Configurations

### EPIC-CFG-US-008 — Hard stop criteria
210. **AC-EPIC-CFG-US-008.1** — condition-specific age bands (e.g., ED 30 to 65, raised in Patient Portal AC-EPIC-ELIG-US-002.2): can they be set here, and are they checked from the date of birth?
211. **AC-EPIC-CFG-US-008.1** — the SRS (open issue 15) says new hard-stop types beyond state, age and sex need a release; confirm.
212. **AC-EPIC-CFG-US-008.2** — every CIF state warning says "not currently available in Alaska" whatever the state; confirm the wording with the state inserted.
213. **AC-EPIC-CFG-US-008.3** — whether hard-stop rules can be edited without a release; the 2026-10-26 call said hard-stop logic needs a code change (KD 17), and the 2026-10-29 design was accepted with configurable logic (A12 open).
214. **AC-EPIC-CFG-US-008.4** — whether Staff can view hard-stop rules; detailed permissions pending Erica's write-up (A9).

### EPIC-CFG-US-009 — Red and yellow flag rules
215. **AC-EPIC-CFG-US-009.1** — the 2026-11-03 design offers per-answer outcomes Green / Hard stop / Recommended care / Urgent care / Emergency screen (call 911) and has no yellow-flag option in the edit panel; confirm the final outcome list and whether "Recommended care" is a third urgency (Dr. Perez's table also lists "OB/GYN or appropriate in-person provider").
216. **AC-EPIC-CFG-US-009.2** — how the linked rejection message is used when the system declines at submit (Questions Sheet R33, MOM 2026-11-02 §9) rather than the physician releasing a pre-filled rejection (Requirements Summary L312); digests conflict #2.
217. **AC-EPIC-CFG-US-009.2** — whether a provider may approve a red-flag visit after a patient's "genuine mistake" message (MOM 2026-11-02 A13, open).
218. **AC-EPIC-CFG-US-009.3** — the SRS says in-progress visits finish on the version they started; confirm. The 2026-10-26 call said red-flag logic needs a code change (KD 17); the internal check (MOM 2026-10-29 A12) is open.
219. **AC-EPIC-CFG-US-009.4** — Staff access; permissions pending A9.

### EPIC-CFG-US-025 — Count-based flag rules
220. **AC-EPIC-CFG-US-025.1** — can a count-based flag be a red flag, a yellow flag or an advisory, or only one type? (dev-feedback 2026-11-04)
221. **AC-EPIC-CFG-US-025.1** — the threshold for "multiple symptoms" (Refill CIF Form 3 §1) is not stated; Dr. Perez to give it.

### EPIC-CFG-US-011 — Medication exclusion mapping
222. **AC-EPIC-CFG-US-011.1** — the weight ranges (design: Under 40 kg / Over 120 kg) and the reason texts are design only; Dr. Perez to confirm.
223. **AC-EPIC-CFG-US-011.2** — the pregnancy gray-out list is only in the UTI HTML; Dr. Perez is adding it to the CIF (MOM 2026-11-02 A6).
224. **AC-EPIC-CFG-US-011.2** — the CIF hides some ruled-out drugs (e.g., Flight Anxiety pp. 116–117, "should not appear"); the Requirements Summary says never hide. Gray out or hide?
225. **AC-EPIC-CFG-US-011.3** — the SRS says changes apply to new visits only and open visits keep their snapshot; confirm.
226. **AC-EPIC-CFG-US-011.3** — which roles can edit restrictions (Super Admin only?); permissions pending A9.

### EPIC-CFG-US-013 — Manage state lists
227. **AC-EPIC-CFG-US-013.1** — an updated state list is pending from Dr. Perez (MOM 2026-10-26 A7).
228. **AC-EPIC-CFG-US-013.3** — the launch list differs between the Requirements Summary (CT, FL, GA, NC, OH, PA, IL, MI, CO, WA) and the design (CA, CT, FL, IA, IL, ME, MI, NC, PA, WI); which is correct, and where is it used (website text, Dashboard "Launch states" switch)?
229. **AC-EPIC-CFG-US-013.4** — the SRS warns when a published list leaves no allowed state; confirm the warning and its text.
230. **AC-EPIC-CFG-US-013.4** — which roles can edit state lists; permissions pending A9.

### EPIC-CFG-US-015 — Maintain rejection library
231. **AC-EPIC-CFG-US-015.1** — the library header says 50 conditions but has 46 sections; Birth Control, Emergency Contraception, Erectile Dysfunction, Performance Anxiety, Tickbite Prophylaxis and Work Note have none.
232. **AC-EPIC-CFG-US-015.2** — the story notes say the wording is read-only in the design and changes are "proposed to Dr. Perez and published as a version"; confirm who can edit and whether a publish step is needed.
233. **AC-EPIC-CFG-US-015.2** — the library must have attorney review before launch; confirm which version is loaded at go-live.
234. **AC-EPIC-CFG-US-015.3** — every library message invites a free-text reply ("you may reply to this message"), which conflicts with the no-free-text messaging rule; confirm the wording.

### EPIC-CFG-US-019 — Maintain content libraries
235. **AC-EPIC-CFG-US-019.1** — EPIC-CFG-US-024 also covers the FAQ editor; confirm which story owns FAQs, legal pages, consents and AVS templates.
236. **AC-EPIC-CFG-US-019.2** — whether an auto-sent reply is still escalated to the physician is open (MOM 2026-11-02 O7) against the "4 h: auto-reply only" routes (EPIC-MSG-US-011.3); confirm
237. **AC-EPIC-CFG-US-019.2** — what "per-course variants" are (one body per treatment course or length?) and how a variant is chosen.
238. **AC-EPIC-CFG-US-019.2** — Dr. Perez's autoresponder template document is pending (MOM 2026-11-02 A7); confirm the starting template set.
239. **AC-EPIC-CFG-US-019.3** — whether the system blocks a note that names a drug, dosage or quantity, or this is a guideline only (dev-feedback 2026-11-04 on EPIC-ERX-US-008).
240. **AC-EPIC-CFG-US-019.4** — the design shows only message templates; no editor for FAQs, legal pages, consents or AVS templates exists (design gap).
241. **AC-EPIC-CFG-US-019.4** — when a consent text changes, must patients agree again to the new version?
242. **AC-EPIC-CFG-US-019.4** — which roles can edit content libraries; permissions pending A9.

### EPIC-CFG-US-024 — Edit patient-facing documents
243. **AC-EPIC-CFG-US-024.2** — whether an earlier version can be restored.
244. **AC-EPIC-CFG-US-024.2** — not in the current design; the design audit recommends raising this as a design gap. The FAQ content is not in any client document.

### EPIC-CFG-US-017 — Non-controlled medications only
245. **AC-EPIC-CFG-US-017.1** — the SRS message "Controlled substances can't be added." comes from the Thinkitive SRS only; confirm with Dr. Perez.
246. **AC-EPIC-CFG-US-017.1** — how the system knows a medication is scheduled (e.g., from the ScriptSure record linked by NDC ID).
247. **AC-EPIC-CFG-US-017.2** — the Pharmacy Toolkit lists lorazepam for Flight Anxiety, and the Rejection Library mentions benzodiazepines; confirm these are removed (digests conflict #8).

## Provider Onboarding

### EPIC-AUTH-US-002 — Sign in and sign out
248. **AC-EPIC-AUTH-US-002.1** — SRS proposes (US-3.3, applied to providers by US-3.6) the error text "Email or password is incorrect." without revealing which field was wrong, and landing on the page requested or the portal home after sign-in; confirm for provider users with Dr. Perez.
249. **AC-EPIC-AUTH-US-002.1** — failed attempts: SRS proposes locking the account for 15 minutes after 5 failed attempts with "Too many attempts. Try again in 15 minutes or reset your password." (Thinkitive SRS only); confirm for provider users.
250. **AC-EPIC-AUTH-US-002.4** — full permissions per role pending Erica's write-up (A9), including whether Staff can see prescribing actions (no source states it; MOM 2026-11-02 §13).

### EPIC-AUTH-US-003 — Forgot Password
251. **AC-EPIC-AUTH-US-003.1** — the confirmation message text; no source gives it.
252. **AC-EPIC-AUTH-US-003.2** — SRS proposes (patient stories US-3.2, US-3.4 only) a password of at least 8 characters including a capital letter, a number and a symbol; the mismatch message "Passwords don't match."; a reset link valid for 60 minutes that works once; and the expired-link message "This link has expired. Request a new one." Confirm for provider users.

### EPIC-AUTH-US-004 — Set Password
253. **AC-EPIC-AUTH-US-004.1** — invitation email wording and sender; no source gives them.
254. **AC-EPIC-AUTH-US-004.2** — whether the second factor is set up at this step, and with which method (see EPIC-AUTH-US-001).
255. **AC-EPIC-AUTH-US-004.3** — how long an invitation stays valid; SRS proposes the message "This invite has expired. Ask the practice owner to resend it." (Thinkitive SRS only); confirm for provider users.

### EPIC-AUTH-US-011 — Sign out after inactivity
256. **AC-EPIC-AUTH-US-011.1** — the idle period: the EMR Dev Spec §7.1 says 4 hours for physicians, while the SRS and the story notes say 30 minutes; confirm the value and whether it is set in Configure limits and timers (EPIC-CFG-US-021).
257. **AC-EPIC-AUTH-US-011.1** — unsaved work: whether a warning is shown before the timeout, whether the user can extend the session, and what happens to an unsaved chart note or prescription edit.

### EPIC-AUTH-US-012 — Change Password
258. **AC-EPIC-AUTH-US-012.1** — where the option sits (the design has no provider account screen; the header menu has "Profile & licensure"), whether the current password or a second-factor code is required first, and whether other sessions are ended.

### EPIC-AUTH-US-001 — Second-factor sign-in
259. **AC-EPIC-AUTH-US-001.1** — the second-factor method (SMS code, email code or authenticator app) (dev-feedback 2026-11-04).
260. **AC-EPIC-AUTH-US-001.2** — SRS proposes (patient 2FA story US-3.5 only) the message "That code isn't right." and a 10-minute code expiry; confirm for provider users. The number of wrong codes allowed is not stated.
261. **AC-EPIC-AUTH-US-001.2** — re-authentication: the EMR Dev Spec §7.1 requires re-authentication before approving a prescription; confirm whether this is a second-factor prompt and which story owns it.

## Audit Logs

### EPIC-AUDIT-US-001 — Record all audit events
262. **AC-EPIC-AUDIT-US-001.1** — whether failed sign-in attempts are also recorded.
263. **AC-EPIC-AUDIT-US-001.2** — whether the previous/new values of a PHI field are stored in full in the audit log.
264. **AC-EPIC-AUDIT-US-001.3** — the category of sign-in events (the design files "Signed out" under Record access) and of patient-data changes.

### EPIC-AUDIT-US-004 — View and export audit log
265. **AC-EPIC-AUDIT-US-004.2** — the date-range options other than "Last 30 days"; design only.
266. **AC-EPIC-AUDIT-US-004.3** — not in the 2026-11-03 design (design gap).
267. **AC-EPIC-AUDIT-US-004.4** — the export format (CSV per PRD §9.7 for reports); export is not in the 2026-11-03 design.
268. **AC-EPIC-AUDIT-US-004.5** — whether a Physician or Staff can view the full log or only their own entries; permissions pending A9.

### EPIC-AUDIT-US-006 — Visit audit trail
269. **AC-EPIC-AUDIT-US-006.1** — not in the 2026-11-03 provider design; where the trail is shown on the case, and whether it is the audit log filtered to the visit.

### EPIC-AUDIT-US-008 — Protect audit log
270. **AC-EPIC-AUDIT-US-008.2** — the EMR Dev Spec §7.2 says audit logs are kept permanently; confirm the retention policy (at least 6 years, or permanent).
271. **AC-EPIC-AUDIT-US-008.3** — which roles are permitted; permissions pending Erica's write-up (A9).

## Platform & Non-Functional

### EPIC-NFR-US-002 — Encryption
272. **AC-EPIC-NFR-US-002.1** — whether a plain-HTTP request is redirected to HTTPS or refused; the HSTS max-age and whether subdomains are included
273. **AC-EPIC-NFR-US-002.2** — the encryption standard: SRS states AES-256 (design footer also shows "256-bit encryption"); EMR Dev Spec allows SSE-S3 or SSE-KMS. Confirm the required algorithm and key management (provider-managed or customer-managed keys)
274. **AC-EPIC-NFR-US-002.2** — the platform must run on HIPAA-eligible infrastructure with an executed BAA before launch (Requirements Summary §6); confirm whether that is verified under this story or a separate story

### EPIC-NFR-US-003 — Document Storage
275. **AC-EPIC-NFR-US-003.3** — the Patient Portal AC let the patient "retake or delete" a photo during upload (AC-EPIC-IDV-US-001.2, AC-EPIC-INTAKE-US-007.2, AC-EPIC-FUL-US-007.3). Confirm that removing a photo before the visit is submitted is allowed and that the rule applies once the document is saved to the record
276. **AC-EPIC-NFR-US-003.3** — when a patient replaces ID or selfie at re-verification (after 2 years), whether the earlier ID is kept as a prior version
277. **AC-EPIC-NFR-US-003.4** — whether the 7 years run from upload or from the last patient contact (as for medical records); the EMR Dev Spec names only ID documents and lab uploads — confirm selfie, clinical and bottle photos follow the same rule; what happens after the period

### EPIC-NFR-US-004 — Card Data
278. **AC-EPIC-NFR-US-004.1** — the exact copy; the client prototypes use "Encrypted and processed securely. Ecura Health does not store your card number."
279. **AC-EPIC-NFR-US-004.3** — PCI scope: SRS states PCI SAQ A (processor-hosted fields only); confirm with the chosen processor (vendor pending, MOM 2026-11-02 O1)
280. **AC-EPIC-NFR-US-004.3** — EMR Dev Spec creates a PaymentIntent with status requires_capture at CIF submission (an authorization hold); project-context and the calls say no hold that reads as a charge. Hold or no hold? (open in Patient Portal AC-EPIC-PAY-US-005.1)

### EPIC-NFR-US-005 — Access Control
281. **AC-EPIC-NFR-US-005.2** — role permissions: Physician cannot modify questionnaires or see analytics or the ledger; Staff "probably shouldn't have access to… questioners" (not confirmed); the full list is pending Erica's write-up (MOM 2026-11-02 A9, O9; see EPIC-USR-US-005)
282. **AC-EPIC-NFR-US-005.3** — Physician Scope: EMR Dev Spec: "Physicians can only access patients assigned to them"; MOM 2026-11-02 §13: a second Physician has the same clinical access as Erica. Confirm whether Physicians see all patients or only assigned ones, and how a patient is assigned

### EPIC-NFR-US-006 — Record Retention
283. **AC-EPIC-NFR-US-006.1** — some states require longer than 7 years (EMR Dev Spec §7.2); which states and periods apply, and whether the longest period is used for all patients
284. **AC-EPIC-NFR-US-006.1** — what happens when the period ends (kept, archived or purged) and who approves it
285. **AC-EPIC-NFR-US-006.2** — whether an inactive patient can still sign in or be found in patient search
286. **AC-EPIC-NFR-US-006.3** — EMR Dev Spec notes that TCPA may require longer than 1 year; confirm the period

### EPIC-NFR-US-007 — Responsive Design
287. **AC-EPIC-NFR-US-007.1** — 375 px is from the Thinkitive SRS; Dr. Perez asked for "mobile friendly" / "mobile-first" without a width. Confirm 375 px as the minimum and the tablet and desktop widths to test
288. **AC-EPIC-NFR-US-007.3** — which provider portal screens are the "key review screens" that must work on a phone (dev feedback 2026-11-04); Dr. Perez's vision says "patients and I" use it on phones or tablets

### EPIC-NFR-US-008 — Accessibility & Browsers
289. **AC-EPIC-NFR-US-008.1** — WCAG 2.1 AA is from the Thinkitive SRS only; confirm with Dr. Perez, whether the provider portal is in scope, and whether an accessibility audit report is a deliverable
290. **AC-EPIC-NFR-US-008.2** — the browser list is from the Thinkitive SRS only; which iOS and Android versions; what an unsupported browser shows

## Third party Integrations

### EPIC-INT-US-001 — Credit card processor
291. **AC-EPIC-INT-US-001.1** — final vendor: Stripe is Erica's first choice; Square, CardConnect and Stax are backups; decision pending with Erica (MOM 2026-11-02 A3, O1). Payments development depends on it
292. **AC-EPIC-INT-US-001.2** — authorization hold at submission (EMR Dev Spec PaymentIntent requires_capture) or no hold (project-context); see AC-EPIC-NFR-US-004.3

### EPIC-INT-US-002 — E-prescriptions
293. **AC-EPIC-INT-US-002.1** — ScriptSure was accepted "as long as it works with the flow"; Thinkitive's research and demo are still open (MOM 2026-10-29 A1, carried as 2026-11-02 A17)
294. **AC-EPIC-INT-US-002.3** — EMR Dev Spec §6.1 says that on a failed transmission the system retries once automatically and the Physician is notified; §6.1 assumes transmit-then-charge. Confirm the retry and the notification under charge-first (EPIC-ERX-US-007)
295. **AC-EPIC-INT-US-002.3** — EMR Dev Spec: a failed transmission leaves the visit not approved and the patient not charged (transmit, then charge); MOM 2026-11-02 §4: the prescription is sent only after a successful payment (charge, then transmit). Confirm the order and whether a charged patient is refunded if transmission then fails
296. **AC-EPIC-INT-US-002.4** — what happens when an NDC is missing or discontinued in ScriptSure (MOM 2026-11-02 O12); NDC IDs pending from Erica (A6)

### EPIC-INT-US-003 — email
297. **AC-EPIC-INT-US-003.1** — the sender address and domain; whether a BAA is in place for the email service (EMR Dev Spec BAA list names Twilio, S3 and the e-prescribing vendor, not email)
298. **AC-EPIC-INT-US-003.2** — whether emails may name the condition, medication or pharmacy (open in Patient Portal AC-EPIC-NOTIF-US-003.2); what happens when an email bounces

### EPIC-INT-US-004 — Messaging
299. **AC-EPIC-INT-US-004.1** — rejection SMS wording open (project-context O4; Patient Portal AC-EPIC-NOTIF-US-002.2)
300. **AC-EPIC-INT-US-004.3** — what happens to an SMS blocked by the 3-per-24-hour limit (dropped, queued, or sent by email instead)

### EPIC-INT-US-006 — Maps and pharmacy directory
301. **AC-EPIC-INT-US-006.1** — the SRS and the Deviation sheet (Thinkitive) offer a ZIP search box when location is denied ("Enter your ZIP code to find care near you."); Dr. Perez gave home address as the fallback for pharmacies. Confirm the fallback for urgent cares
302. **AC-EPIC-INT-US-006.2** — exact radius ("within like… 5 10 mile radius"), sort order and maximum results (open in Patient Portal AC-EPIC-FUL-US-001.1)
303. **AC-EPIC-INT-US-006.3** — the data source for urgent cares (Google Maps / Places or another) and the denied-location fallback were not discussed (MOM 2026-11-02 O10)
304. **AC-EPIC-INT-US-006.3** — Questions Sheet R33: non-urgent eligibility exclusions should not automatically generate an urgent-care referral; confirm which referral pages show urgent cares
