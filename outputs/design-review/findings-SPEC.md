# Findings: EMR Dev Spec vs design

The spec was read in full (§1–§8). Probes (read-only) are in `probes/spec/`. The lead re-checked:
- **SPEC-001:** spec line 884, "Re-authentication required for sensitive actions (approving a prescription)".
- **SPEC-011:** the "RI — Async restricted" case opens "Approve & transmit prescription".
- **SPEC-020:** spec line 589 includes "pregnancy status"; the design's acknowledgment text doesn't.

| ID | Module / Screen | Requirement (quote + section) | Design actual (quote + evidence) | Discrepancy | Severity | Status | Recommendation / clarification |
|---|---|---|---|---|---|---|---|
| SPEC-001 | Auth › Approve | §7.1: "Re-authentication required for sensitive actions (approving a prescription)." | "Confirm & approve… Approve & transmit prescription" with no password/code step; the case history still logs "Re-authenticated before signing" (`bundle3/2_pkf4l55_4ag.js`) | No re-authentication | Critical | Fail | Add re-authentication in the approve dialog |
| SPEC-002 | Auth › provider sign-in | §2 PHYSICIANS email "Login credential"; §7.1 "Physician sessions expire after 4 hours" | /physician opens without sign-in; /sign-in is patient activation only | No physician/admin login screen | High | Fail | Design provider sign-in and expired-session state |
| SPEC-003 | Auth › patient sign-in | §2 PATIENTS email "Login credential…" | /sign-in shows only "Activate your account – Enter the 6-digit code…"; no email/password or reset | Returning patients can't sign in | Medium | Fail | Add sign-in and password reset |
| SPEC-004 | Auth › timeout | §7.1: physician 4 h, patient 2 h | Patient "Signed out after 2 hours of inactivity."; no physician notice; no warning or expired state | Timeout states missing | Medium | Fail | Add warning and expired states |
| SPEC-005 | Auth › MFA | §7.1: "MFA recommended for physician accounts." | Patient 2FA optional; none for physician | Physician MFA absent | Medium | Needs Clarification | Confirm Phase 1 scope |
| SPEC-006 | Identity › case review | §6.5: "Government-issued ID must be verified before any prescription is issued… not optional." | EH-Q-1023 "ID pending verification" with Approve enabled → "Approve & transmit prescription" | Rx can be issued without verified ID | Critical | Fail | Disable Approve until the ID is verified |
| SPEC-007 | Identity › intake | §6.5: patient uploads government ID; selfie match is "Recommended for Phase 3" | ID + selfie (per MOM KD8) | Spec vs later decision (O5) | Medium | Needs Clarification | Confirm the method |
| SPEC-008 | Identity › Photos tab | §6.5: "Physician still sees the ID on file and the verification date. Re-verification required if more than 2 years have passed." | "Verified" with no date or expiry | Date and re-verification state missing | Medium | Fail | Show date and due state |
| SPEC-009 | Identity › Photos tab | §3.2: "Photo quality requirements table by condition." | Zoom only | Table missing | Low | Fail | Add it |
| SPEC-010 | Identity | §3.2, §6.5 | Verify identity action; verified returning patient skips the ID step | Matches | — | Pass | — |
| SPEC-011 | State eligibility › queue + case | §7.3: "must enforce state eligibility at every visit submission… must be blocked" | Pending includes RI, AZ, MN and TN patients; "RI — Async restricted" yet Approve opens | Restricted-state visits can be prescribed | Critical | Fail | Block approval like "Not licensed"; remove these seeds |
| SPEC-012 | State eligibility › timing | §7.3: "Check at CIF submission, not at account creation" | "Hard stop at step 1…" (per KD2/3) | Spec vs later decision | Medium | Needs Clarification | Confirm a re-check at submission |
| SPEC-013 | Licensure | §7.4: verify licensed states before transmission | "Licensure alert… approval is disabled. Refer or reject." | Matches | — | Pass | — |
| SPEC-014 | Queue › columns | §3.1: "…Visit ID · Submission time · Time in queue…" | Pending lacks Visit ID and Time in queue | Fields missing | Medium | Fail | Add them |
| SPEC-015 | Queue › sort | §3.1: "oldest first, with urgent flags surfaced to the top" | Not oldest-first; red-flag case is row 19 of 24 | Order wrong | Medium | Fail | Red/urgent first, then oldest |
| SPEC-016 | Queue › filters | §3.1: filter by status (incl. escalated), category, urgency | No Escalated tab; no category or urgency filter | Filters missing | Medium | Fail | Add them (client: no condition filter needed, Feature List #2) |
| SPEC-017 | Queue › tab badge | §3.1: "New visit notification badge in browser tab" | Title "Visit queue · Ecura Health" | No badge | Low | Fail | Add count |
| SPEC-018 | Queue › empty state | §3.1: daily stats when empty | Never empty in demo | — | — | Not Verified | Confirm the design |
| SPEC-019 | Queue | §3.1 display fields | Age/sex, condition, returning, type, flags, time | Matches | — | Pass | — |
| SPEC-020 | Case review › acknowledgment | §3.2 exact text: "…allergies, medications, medical history, pregnancy status, state eligibility, and identity verification…" | "…allergies, medications, medical history, state eligibility, and identity verification…" | "pregnancy status" omitted from required wording | High | Fail | Use the exact spec text |
| SPEC-021 | Case review | §3.2 tabs, ack gating | Buttons disabled until ack; tabs present | Matches | — | Pass | — |
| SPEC-022 | Approve › Rx panel | §3.3: "Physician can edit medication, sig, quantity, refills." | Drug and sig only; generic "As directed on the label"; nothing editable | Sig/qty/refills not shown or editable | High | Fail | Make the panel editable (see CIF-GLB-015) |
| SPEC-023 | Edit Rx | §3.3: "Selecting one updates the prescription panel before confirm." | Sends directly; alternatives show "Standard dose" | Wrong flow; placeholder dose | Medium | Fail | Return to the Approve panel with real sig |
| SPEC-024 | Approve completion | §3.3 steps incl. "(3) Receipt generation" | Steps omit receipt generation | Step missing | Low | Fail | Add it |
| SPEC-025 | E-prescribing | §6.1 confirmation, failure, mail-order | Statuses, failure path, reference, mail-order | Matches | — | Pass | — |
| SPEC-026 | Reject completion | §3.3: "Visit rejected. Reason: [X]…" | "Visit rejected. Patient notified without health details." | Reason not echoed | Low | Needs Clarification | Confirm |
| SPEC-027 | Reject | §3.3 | Reasons, internal note, no charge | Matches | — | Pass | — |
| SPEC-028 | Clarification | §3.3: 72-hour auto-expiry | Prompts; "Expires in 52 h left"; patient 72-hour notice | Matches | — | Pass | — |
| SPEC-029 | Refer dialog | §3.3: "No prescription issued. No charge… Reason logged in chart. Patient receives portal message." | No reason or care-level field; the patient page shows a destination and note | Physician can't enter what the patient sees | Medium | Fail | Add fields (see REJ-011) |
| SPEC-030 | Escalate routing | §3.3: "Routes to covering physician, quality review, or flags for follow-up." | No target picker; 1 provider | Routing absent | Low | Needs Clarification | Confirm for a one-physician launch |
| SPEC-031 | Escalate | §3.3: "Eight reason options… Internal note logged." | 8 reasons, notes, disabled until chosen | Matches | — | Pass | — |
| SPEC-032 | Chart note › Plan | §2 VISITS sig and qty fields | "Directions confirmed by your physician; #Standard quantity" in the legal record | Placeholder sig/qty | Medium | Fail | Populate real values |
| SPEC-033 | Chart note › addendum | §7.4: amendments are a "future feature" | "Add addendum" present | Feature the spec defers | Low | Needs Clarification | Confirm Phase 1 |
| SPEC-034 | Chart note | §3.2, §7.4 | Auto-populated; documentation note verbatim; signed/locked with NPI | Matches | — | Pass | — |
| SPEC-035 | Refill › HLD + thyroid | §4.1 lipid: "Statin symptom screen… LDL result… Grapefruit and red yeast rice flag"; thyroid: "Undertreated (8)… Overtreated (6)… TSH date and result" | Both live at $39.99 but use the generic skeleton | Required"acute / refill / subscription_checkin"questions and flags absent (Phase 1, KD11) | High | Fail | Build both questionnaires |
| SPEC-036 | Refill › HTN labs | §4.1: "BMP date and result"; §4.4 >365-day check | "Have you had a BMP in the past 12 months? Yes / No / Not sure" + upload | No date or result captured | Medium | Fail | Capture date and result |
| SPEC-037 | Refill › flag chips | §4.2: amber "BP elevated", amber "Labs 12+ months old", red "No lab on file" chips in the queue | Queue shows generic "Yellow flag"; LAB_MISSING is yellow | Names and colour differ | Medium | Fail | Named chips per spec |
| SPEC-038 | Refill › BP critical | §4.2 BP_CRITICAL red chip "review urgently" | Patient hard stop (>180/110) | Hard stop vs flag | Medium | Needs Clarification | Confirm with Dr. Perez |
| SPEC-039 | Refill › clonidine | §4.3 exact text: "We are unable to process a"acute / refill / subscription_checkin"for clonidine through Ecura Health…" | "Clonidine (Catapres) is not available through Ecura Health…" | Wording differs | Low | Fail | Use the spec text |
| SPEC-040 | Refill | §4.2, §4.5 | Refill section, badge, upload, logged override | Matches | — | Pass | — |
| SPEC-041 | Notifications › SMS consent | §2 sms_consent: "must be TRUE before any SMS is sent" | Every case shows "SMS notification consent – Not consented" (incl. a patient whose portal says opted in); approval always texts; no SMS opt-in in the intake | Texts without consent; inconsistent records; no capture point | High | Fail | Add opt-in; respect it |
| SPEC-042 | Notifications › SMS text | §3.4 fixed texts, e.g. "We were unable to approve your request at this time. Log in to your portal…" | No SMS preview or templates anywhere | Can't verify | — | Not Verified | Add SMS templates for sign-off |
| SPEC-043 | Notifications › no PHI | §3.4: never condition/medication names | "…never condition or medication names. Reply 'stop'…" | Matches | — | Pass | — |
| SPEC-044 | Consents | §3.5, §7.4 | HIPAA, telemedicine, async disclosure, SMS opt-in viewable | Matches | — | Pass | — |
| SPEC-045 | Payments & receipts | §6.2 capture on approval; receipts | "only charged if your physician approves"; receipts with code | Matches | — | Pass | — |
| SPEC-046 | Portal › visit detail | §3.5: "…showing prescription, assessment, charge" | No assessment line | Assessment absent | Low | Needs Clarification | Confirm |
| SPEC-047 | Portal › compose | §3.5: "topic selection (5 categories), 3-step compose flow" | 5-step flow (per KD15) | Later decision | Low | Needs Clarification | Confirm |
| SPEC-048 | Visit types | §2 visit_type "acute / refill / subscription_checkin"\| refill \| subscription_checkin" | "work_note" type | Not in the spec | Low | Needs Clarification | Confirm scope (see CIF-GLB-011) |
| SPEC-049 | Patient portal | §3.5 Home, Visits, Prescriptions, Account, AVS | Present incl. "Print or save as PDF"; referral page | Matches | — | Pass | — |
| SPEC-050 | Audit log viewer | §2 AUDIT_LOG; §7.1 every PHI access logged | Nav copy promises "the audit log" in Messages; no audit view exists | UI promises a missing viewer | Medium | Needs Clarification | Confirm scope; fix copy |
| SPEC-051 | Physician profile | §2 PHYSICIANS default_sla_hours, notification_sms, notification_email | No alert channels or SLA setting | Fields missing | Medium | Fail | Add them |
| SPEC-052 | Admin | §7.3 list; licensed states; RBAC | Same 15 states; licences; roles, NPI | Matches | — | Pass | — |

## Limitations
- Backend-only items are out of scope: encryption, TLS, API RBAC, BAAs, retention, the audit schema, 10DLC, the SMS cap and Stripe mechanics.
- Phase 3 (§5) is not built, which is consistent with KD12.
- No final Approve, Reject, Refer, Escalate or Send was triggered. Completion overlays were read from the bundle.
- No refund action exists in the UI, and the spec defines none.
