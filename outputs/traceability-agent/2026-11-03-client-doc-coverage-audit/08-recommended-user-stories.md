# 8. Recommended New and Updated User Stories

**Basis:** the 140 requirements whose recommended action is *Add* and the 888 *Partially Covered* requirements in `04-traceability-matrix.md` (full gap text per story in `06-duplicate-incomplete-stories-report.md` §6.2). Duplicate recommendations from different sources were merged; where an existing story can absorb the gap, an update is recommended instead of a new story. Story IDs follow the sheet convention `EPIC-<MODULE>-US-NNN`; the next free number in each module must be checked in the sheet before adding. Status for every new story = **New** (not in the Original sheet).

Acceptance criteria exist today only for the 14 Website Flow stories. Every story below (new or updated) still needs AC written by the acceptance-criteria agent; the AC bullets here are the minimum the sources require.

**Numbering:** NS-01…NS-25 were assigned during grouping; NS-04 (answer-driven option visibility) was folded into NS-03 and NS-06, NS-22, NS-24 and NS-26–29 sit in §8.2 because they need a client answer, so §8.1 holds 21 stories.

**Reading order:** §8.1 new stories that need no client decision · §8.2 new stories gated on a client answer · §8.3 technical / non-functional stories · §8.4 updates to existing stories · §8.5 content and checklist items that are not stories.

---

## 8.1 New stories (no client decision needed)

### NS-01 · Refill exclusion notice before the questionnaire
- **Module:** INTAKE (Patient Portal › Condition Selection & Assessment, refill) · **Requirements:** REQ-BA-066, REQ-BA-253, REQ-CIF-148, REQ-PROTO-QB-009/010/011, REQ-SPEC-115/116/175, REQ-CALLS-B-054/055 · **Related stories:** EPIC-INTAKE-US-006, EPIC-WEB-US-013, EPIC-CFG-US-011, EPIC-CFG-US-020 · **Sources:** MOM 26-Oct §6 (clonidine, PCSK9 "explained up front"), Refill CIF p.3–4, EMR Dev Spec §7.4 (server-side clonidine check, `visit.blocked_clonidine`), prototypes htn/hld/thyroid (exclusion banners).
- **Story:** As a Patient starting a bridge refill, I should be able to see which medications Ecura cannot refill for my condition and why, before I answer any question, so that I do not start a visit that cannot be completed.
- **Acceptance criteria:**
  1. Each refill condition carries a configurable exclusion list with a patient-facing reason (seed: hypertension – clonidine, rebound hypertension; hyperlipidemia – PCSK9 inhibitors, specialist and prior authorization; hypothyroidism – methimazole/PTU, specialist monitoring).
  2. The notice is shown on the refill condition page and again at the top of the refill questionnaire.
  3. An excluded medication never appears in the medication dropdown (EPIC-INTAKE-US-006).
  4. If an excluded medication is entered through any other path (e.g. "other"), the visit is not created, the configured message is shown, no charge is made, and the attempt is written to the audit log.
- **Positive:** patient on lisinopril sees the clonidine notice, proceeds normally. **Negative:** patient whose only medication is clonidine cannot continue and is told to contact the prescribing physician. **Validation / edge:** exclusion list change takes effect without a release (EPIC-CFG-US-020); wording for "Phase 2" in the prototypes is stale and must not be reused.

### NS-02 · No safe medication option
- **Module:** MED / REF · **Requirements:** REQ-PROTO-QA-047/100/113/126/143, REQ-PROTO-QB-070, REQ-REJ-050, REQ-GOV-033 · **Related stories:** EPIC-MED-US-005, EPIC-MED-US-002, EPIC-REF-US-001, EPIC-REF-US-003, EPIC-CDS-US-002 · **Sources:** Requirements Summary §2 ("if every option is unsafe → hard stop"), Rejection Library (sulfa-allergy rows), all six questionnaire prototypes.
- **Story:** As a Patient whose answers rule out every medication for my condition, I should be told before I give ID, pharmacy or card details that Ecura cannot treat me online and what care to seek, so that I am not charged and do not submit a visit that will be declined.
- **Acceptance criteria:**
  1. When every option is grayed out, the treatment step shows the "no safe medication option" message with the recommended level of care; no case is created and nothing is charged.
  2. "Let the Physician choose" is not offered in this state.
  3. The patient can go back to correct an answer (e.g. a wrongly ticked allergy); the prototypes' disabled Back button is not carried over.
  4. The attempt is retained internally with its triggers (same retention as a red-flag referral).
- **Negative:** patient edits the allergy answer and at least one option becomes available → flow continues. **Edge:** conditions with a single fixed treatment (NS-03) go to the decline exit instead.

### NS-03 · Per-condition medication selection rules
- **Module:** MED / CFG · **Requirements:** REQ-CIF-092, 099, 101, 103, 113 (Add) and REQ-CIF-086/087/088/091/100/102/105/106/108, REQ-PROTO-QA-064 (Partial) · **Related stories:** EPIC-MED-US-002 ("exactly one option"), EPIC-CFG-US-011, EPIC-CFG-US-020, EPIC-ERX-US-001 · **Sources:** CIF Library (Acne p.94 max 2 from different categories; Heartburn 1 H2 + 1 PPI; Male Pattern Baldness finasteride + minoxidil; Yeast oral + topical; BV oral + topical + add-on; Halitosis single reviewed treatment; Herpes suppressive dose by outbreak frequency; Xofluza weight bands; cream/ointment, size and pack-size sub-choices).
- **Story:** As a Patient, I should be able to choose my treatment according to my condition's selection rule (one option, up to N options from different categories, one of each type, independent oral and topical choices, or a single recommended treatment I accept or decline), with sub-choices such as form and size, so that my request matches what the clinician can prescribe for that condition.
- **Acceptance criteria:**
  1. The medication library (EPIC-CFG-US-020) holds a selection rule per condition: `single`, `max N, one per category`, `one of each category`, `independent paths`, `fixed treatment`.
  2. The UI enforces the rule (counters, disabled cards, category labels) and explains it in one line.
  3. Sub-choices (form, strength, size, pack) are configurable per option and carried into the pre-filled order (EPIC-ERX-US-001).
  4. An intake answer can set which option is shown or recommended (outbreak frequency → valacyclovir strength; weight band → strength); unknown weight hides weight-based options.
  5. "Fixed treatment" conditions show the treatment for review with Proceed / Decline; Decline exits without a referral page (NS-05).
- **Negative:** selecting a third acne option or two options of one category is blocked with the reason. **Edge:** pre-filled order must carry every selected option (one option = two prescriptions where the CIF says so).

### NS-05 · Advisory messages, soft redirects and non-clinical exits
- **Module:** INTAKE · **Requirements:** REQ-CIF-021, 022, 075, 085, 136, 170, 178 · **Related stories:** EPIC-CFG-US-001, EPIC-CFG-US-019, EPIC-REF-US-001, EPIC-PORTAL-US-006 · **Sources:** CIF Library amber "soft warning / warning to patient, can continue", "soft redirect to BV form", cold-sore prevention → treatment form, "I do not want treatment" exits, statin/grapefruit and levothyroxine-timing notices.
- **Story:** As a Patient, I should be able to see an advisory message on an answer and continue, be offered a related condition's questionnaire when my answers fit it better, or leave a questionnaire without a referral when I decline treatment, so that I am guided to the right service without being treated as a clinical stop.
- **Acceptance criteria:** (1) answer outcomes in the intake-rule builder (EPIC-CFG-US-001) include `advisory` (message, continue), `redirect` (target condition, optional stop of the current visit) and `exit` (return to conditions, nothing stored) in addition to hard stop and flags; (2) redirect carries eligibility answers already given and starts the target questionnaire; (3) in-form educational notices are content items in the library (EPIC-CFG-US-019) placed by question; (4) advisory and exit outcomes never create a case, a flag or a referral page.
- **Negative:** advisory does not block Next. **Edge:** redirect to a condition that is Coming soon shows NS-23.

### NS-07 · Shorter return-visit questionnaire
- **Module:** RET · **Requirements:** REQ-BA-084, REQ-CALLS-A-119, REQ-CALLS-B-059, REQ-GOV-071, REQ-SRS-134 · **Related stories:** EPIC-CFG-US-022 (look-back period), EPIC-MED-US-004 (confirm allergies/medications), EPIC-ELIG-US-003, EPIC-PORTAL-US-006 · **Sources:** Requirements Summary §4 and 00-START-HERE §4 (one return engine with condition-specific blocks), MOM 26-Oct §7, SRS US-4.10.
- **Story:** As a returning Patient with a prior visit for the same condition inside the configured look-back period, I should be able to answer a shorter follow-up questionnaire (outcome of the last treatment, whether to continue, what changed) with my allergies and medications pre-filled for confirmation, so that I do not repeat the full intake.
- **Acceptance criteria:** (1) routing: prior visit for the condition within the look-back and the condition configured for simplified return → return questionnaire, otherwise full intake; (2) one engine renders every condition's return questionnaire from a condition-specific variable block; (3) red/yellow flag rules still run silently; (4) the recurrence limit (EPIC-RET-US-003) is checked before the questionnaire opens. **Dependency:** Dr. Perez has not written the follow-up questions (MOM 26-Oct A14, still open). **Negative:** a different condition → full intake.

### NS-08 · Physician-requested resubmission bypasses the recurrence limit
- **Module:** RET · **Requirements:** REQ-REJ-044 · **Related stories:** EPIC-RET-US-003, EPIC-CFG-US-022, EPIC-DEC-US-011 · **Source:** Rejection Response Library rows "resubmit with photos", "resubmit after 2 weeks".
- **Story:** As a Patient whose visit was declined with a request to resubmit, I should be able to start the new visit without it counting toward my condition's recurrence limit, so that I am not blocked for following the Physician's instruction.
- **AC:** declined, uncharged visits never count toward recurrence or refill limits; a decline reason flagged "resubmission requested" opens a time-boxed resubmission link in the portal; the new visit references the declined one in the physician's view. **Negative:** a resubmission after the window is a normal new visit.

### NS-09 · Work / school note request rules
- **Module:** INTAKE (Work Note) · **Requirements:** REQ-PROTO-QB-089, 092, 093 and Partial rows on EPIC-DEC-US-019 / EPIC-INTAKE-US-009 (REQ-BA-070, BA-284, CALLS-C-057/058, PROTO-QB-088/091/100/105) · **Related stories:** EPIC-INTAKE-US-009, EPIC-INTAKE-US-011, EPIC-INTAKE-US-017, EPIC-DEC-US-019, EPIC-CFG-US-021 · **Sources:** MOM 29-Oct §11 and Deviation sheet (backdating ≤ 3 days, 5-day maximum, no proof), ecura-work-note.html (symptom status, condition list, min. two symptoms), note template fields (Start / Last Day of Absence / Return, Symptom Status).
- **Story:** As a Patient requesting a work or school note, I should be able to enter my absence dates within the allowed window and confirm my symptoms are improving or resolved, so that only requests the Physician can sign reach the queue.
- **Acceptance criteria:** (1) start date may be up to 3 days before today (configurable); earlier dates are rejected with the in-person advice; (2) last day of absence is at most 5 days after the start (configurable); (3) symptom status Improving / Resolved / Worsening; Worsening ends the request with in-person advice and no charge; (4) clinical note requires a condition from the configured list and at least two symptoms; general note needs dates only; (5) no proof of illness is requested; (6) the patient's own usage against each limit (1/month, 3 per 6 months, 6/year) is shown before starting (EPIC-INTAKE-US-017). **Needs confirmation:** the 5-day rule is read two ways in the 29-Oct call (5 absence days vs 5 days from submission).

### NS-10 · Decline a work / school note request
- **Module:** DEC · **Requirements:** REQ-REJ-025 · **Related stories:** EPIC-DEC-US-019, EPIC-DEC-US-011 · **Source:** Rejection Library has no note-decline messages; Deviation sheet "approves or declines".
- **Story:** As a Provider, I should be able to decline a work or school note request with a reason and an editable message, so that the patient is told the note was not issued and is not charged.
- **AC:** reasons seeded (dates outside the limit, symptoms not consistent, condition not supported, identity not verified); portal shows "not issued" with the message; SMS/email say only to log in; $0 row in Payments. **Edge:** add-on note inside an approved acute visit can be declined while the prescription is approved (charge the visit only).

### NS-11 · Clarification time-out
- **Module:** CLAR (system) · **Requirements:** REQ-GOV-127, REQ-GOV-128, REQ-BA-110, REQ-SRS-021, REQ-SRS-133 · **Related stories:** EPIC-CLAR-US-001, EPIC-MSG-US-005, EPIC-CFG-US-021, EPIC-PORTAL-US-001, EPIC-NOTIF-US-002 · **Source:** Questions Sheet §6 (written answer, highest precedence).
- **Story:** As the System, I should close a visit as "Closed – No Patient Response" when the patient has not answered a clarification request within 72 hours of it being sent, after reminders at 24 and 48 hours, so that no prescription is issued and the patient is not charged.
- **AC:** timer starts when the request is sent; reminders at 24 h and 48 h state the closing time; at 72 h status becomes "Closed – No Patient Response", no charge, no prescription, visit leaves the awaiting-clarification tab; a reply before the deadline returns the visit to the queue with a "clarification received" badge; timer value configurable (EPIC-CFG-US-021). **Open:** which queue tab holds closed visits and whether "Expired" is replaced everywhere (DP 55); draft-visit expiry (14 days in the SRS) has no client statement.

### NS-12 · Identity verification status and retry
- **Module:** IDV · **Requirements:** REQ-VISION-052, REQ-VISION-109 · **Related stories:** EPIC-IDV-US-001, EPIC-IDV-US-002, EPIC-PORTAL-US-001 · **Sources:** original feature list (Patient Portal, verification status), ERICA Telemeds drawio (retry loop).
- **Story:** As a Patient, I should be able to see whether my identity verification is pending, verified or not matching, and upload new ID and selfie photos when it does not match, so that my visit is not stuck without my knowing why.
- **AC:** status shown on the visit and in Account; "doesn't match" arrives as a clarification request with the re-upload step; the physician's Approve stays disabled until Verified. **Negative:** a second failure follows the clarification time-out (NS-11).

### NS-13 · Re-authentication before releasing a prescription
- **Module:** AUTH · **Requirements:** REQ-BA-113, REQ-SPEC-152, REQ-BA-152 · **Related stories:** EPIC-AUTH-US-011, EPIC-DEC-US-009, EPIC-ERX-US-005 · **Sources:** PRD §6.2, EMR Dev Spec §6.4.
- **Story:** As a Provider, I should be asked to confirm my identity (password or second factor) before a prescription is approved and transmitted when my last authentication is older than the configured interval, so that nobody else can release a prescription from my open session.
- **AC:** interval configurable (default: once per session or every N minutes); failure keeps the visit undecided; event audited. **Edge:** covering physician (EPIC-DEC-US-018) follows the same rule.

### NS-14 · Notification limits and delivery failures
- **Module:** NOTIF · **Requirements:** REQ-SPEC-138, REQ-SRS-220, REQ-BA-087 · **Related stories:** EPIC-INT-US-004, EPIC-NOTIF-US-002, EPIC-NOTIF-US-003, EPIC-NOTIF-US-006 · **Sources:** EMR Dev Spec §6.3, PRD, SRS §14.
- **Story:** As a Patient, I should receive at most three SMS in any 24 hours, with further updates held or sent by email, and have failed deliveries retried, so that I am kept informed without being spammed.
- **AC:** send-rate check before every SMS; fourth message deferred to the next window or replaced by email (decision needed: defer vs email); delivery failure retried three times then logged; bounced email flags the account for Staff. **Edge:** emergency/911 content is never SMS'd (no PHI rule).

### NS-15 · Safety guards on automatic replies
- **Module:** MSG · **Requirements:** REQ-BA-298, REQ-MSG-028, REQ-BA-129, REQ-MSG-161 · **Related stories:** EPIC-MSG-US-011, EPIC-CFG-US-016, EPIC-CFG-US-019, EPIC-INTAKE-US-019 · **Sources:** Messaging System Reference §1/§5, New Auto-Response Templates (after-hours, `{review_eta}`), Deviation sheet (auto-response engine).
- **Story:** As a Patient who sends a message outside review hours, I should receive an automatic reply stating when it will be reviewed, and never see an unfilled placeholder or wording that says my message was handled without a physician, so that automated replies are safe and accurate.
- **AC:** after-hours template with `{review_eta}` computed from configured review hours (7 am–1 am ET per the current position); a template with an unfilled variable is not sent and is routed to physician review; the strings "Automatically resolved", "No physician review required", "No physician involvement", "System handled without physician" are banned from UI labels, templates, status names and audit text (CDSS classification).

### NS-16 · Per-condition message sub-options and routing
- **Module:** MSG / CFG · **Requirements:** REQ-MSG-051 … 153 (25 branching tables), REQ-MSG-191, REQ-MSG-209, REQ-BA-206 · **Related stories:** EPIC-MSG-US-007, EPIC-MSG-US-011, EPIC-CFG-US-019 · **Source:** Messaging System Reference Step 2 branching tables (per condition: day/week since treatment, symptom, side effect → INTAKE-ROUTED / ESCALATE / URGENT HARD STOP).
- **Story:** As a Provider, I should be able to configure, per condition, the sub-options a patient can pick under each message topic and the outcome each answer leads to (automatic reply, physician review, emergency screen), so that messages are routed exactly as the Messaging System Reference defines.
- **AC:** topic → condition-specific sub-option list → outcome per answer; seed data = the 25 tables; refill-topic routing by prescription origin (Ecura vs other prescriber vs not on list); changes apply without a release; the patient side (EPIC-MSG-US-007) renders the configured list. **Needs confirmation:** whether every auto-reply also reaches the physician inbox (MOM 2-Nov O7).

### NS-17 · Post-visit medication update and records release
- **Module:** MSG · **Requirements:** REQ-MSG-178, REQ-MSG-219 · **Related stories:** EPIC-MSG-US-007, EPIC-MED-US-004, EPIC-PORTAL-US-004 · **Source:** Messaging Reference sub-options "Update my medications", "Send my records".
- **Story:** As a Patient, I should be able to report a medication I did not list or have started since my visit, and ask for my records to be sent to another clinician, through message sub-options, so that the Physician reviews the change and records requests are handled.
- **AC:** "Update my medications" always routes to physician review and updates the chart after acceptance; "Send my records" creates a Staff task with the recipient details; both stay inside the 7-day window rules.

### NS-18 · Monthly QA sample of automatic replies
- **Module:** RPT · **Requirements:** REQ-BA-128, REQ-SRS-258, REQ-MSG-163 · **Related stories:** EPIC-RPT-US-003 (decided cases), EPIC-MSG-US-016 · **Broken reference:** EPIC-RPT-US-003 and EPIC-MSG-US-016 notes point to EPIC-RPT-US-005, which does not exist in the sheet · **Sources:** Messaging Reference §5, PRD, SRS US-13.2.
- **Story:** As a Provider, I should be able to review each month a random sample of automatically answered threads (the greater of 10 % or 20) and mark each Appropriate or Needs change with a link to the template, so that automatic replies stay clinically safe.
- **AC:** sample generated on the 1st; required note when Needs change; result stored for audit; template edit link opens EPIC-CFG-US-019.

### NS-19 · After-decision confirmation and live queue
- **Module:** QUEUE · **Requirements:** REQ-PROTO-PHYS-035, REQ-SPEC-069, REQ-BA-092 · **Related stories:** EPIC-QUEUE-US-002, EPIC-DEC-US-009, EPIC-NOTIF-US-001 · **Sources:** physician dashboard prototype (completion modal, "Done — next visit"), MOM 29-Oct §13 (accepted), EMR Dev Spec §3 (refresh without reload, tab badge).
- **Story:** As a Provider, I should see a confirmation of what the system did after each decision (prescription sent, charge taken, messages sent) and move straight to the next case, with the queue updating without a page reload, so that I work cases without losing my place.
- **AC:** confirmation lists each automated action and its status; "Next visit" opens the oldest pending case; queue refreshes within 10 s (websocket or polling); browser-tab badge shows the pending count.

### NS-20 · Physician review of patient-entered labs
- **Module:** CDS / CASE · **Requirements:** REQ-SPEC-046, REQ-SPEC-119 · **Related stories:** EPIC-INTAKE-US-008, EPIC-CDS-US-005 · **Source:** EMR Dev Spec §2 `patient_labs` (reviewed_by, physician note, is_current).
- **Story:** As a Provider, I should be able to review a lab result the patient entered or uploaded, add a note, confirm it and mark older results superseded, so that refill decisions rest on verified values.
- **AC:** lab types per the Dev Spec list; document viewer with zoom; "current" flag per lab type; overdue-lab flag uses the confirmed date.

### NS-21 · Count-based flag rules
- **Module:** CFG · **Requirements:** REQ-CIF-175 · **Related stories:** EPIC-CFG-US-009, EPIC-CDS-US-005 · **Source:** Refill CIF (hypothyroid: "if multiple symptoms" → physician review; single items informational).
- **Story:** As a Provider configuring intake rules, I should be able to define a flag that fires when the number of selected answers across one or more questions reaches a threshold, so that aggregate symptom patterns are flagged as the CIF intends.
- **AC:** threshold rule type in the rule builder; counts across questions; class red/yellow selectable; silent to the patient.

### NS-23 · Coming-soon condition page with notify-me
- **Module:** WEB · **Requirements:** REQ-BA-026, REQ-SRS-060, REQ-PROTO-PATIENT-097, REQ-SRS-031 · **Related stories:** EPIC-CFG-US-004 (condition status), EPIC-WEB-US-006 (condition page); the earlier EPIC-WEB-US-007 that carried the dev comment "Notified?" (line-check 3-Nov) is no longer in the live sheet · **Sources:** ecura-intake-placeholder.html, PRD §3.4, SRS US-1.6.
- **Story:** As a Visitor, I should be able to see that a condition is not yet available and leave my email to be told when it opens, so that I can come back when Ecura can treat it.
- **AC:** condition status Coming soon renders the page with the condition name; email, consent checkbox, one notification when the condition goes Live; duplicate email per condition stored once. **Client constraints to respect:** Dr. Perez (Questions Sheet §2) does not want conditions without flag rules labelled "coming soon"; the stored email must be reconciled with "nothing stored before account creation" (MOM 26-Oct) — see §8.2.

### NS-25 · Patient account deactivation and record retention
- **Module:** USR · **Requirements:** REQ-SPEC-027, REQ-SRS-292, REQ-BA-154, REQ-SPEC-155/157 · **Related stories:** EPIC-USR-US-003, EPIC-USR-US-004, EPIC-USR-US-005, EPIC-AUDIT-US-008 · **Sources:** EMR Dev Spec §2 (soft delete), PRD §6.9, SRS NFR.
- **Story:** As a Super Admin, I should be able to deactivate a patient account without deleting any record, so that the medical record is kept for the legally required period after the patient leaves.
- **AC:** `is_active` flag only, no hard delete from any UI; deactivated patient cannot sign in; records, uploads and notes kept at least 7 years from last contact (state law may require longer); SMS logs at least 1 year.

---

## 8.2 New stories gated on a client decision (write after the answer)

| ID | Proposed story | Decision needed | Requirements | Discussion Point |
|---|---|---|---|---|
| NS-06 | As a Patient, I should be stopped at the question that triggers a condition-specific absolute contraindication, see the referral page and have nothing stored | Requirements Summary §2 and CIF legend keep mid-form hard stops; Dr. Perez on 26-Oct said "once in the portal there are no more hard stops", everything becomes a silent red flag. Which applies to absolute contraindications (e.g. pregnancy, ED nitrates)? | REQ-GOV-020, REQ-CIF-004/005, REQ-CALLS-B-021 | DP 4, 5, 23 |
| NS-22 | As a Provider, I should see a patient's earlier attempts for the same condition linked to the current case with changed answers highlighted | Period for linking ("cooling-off") is undefined; EPIC-INTAKE-US-012 records answer changes but no provider view exists. Decide the look-back and whether triage-referred attempts are included | REQ-SRS-108, REQ-CALLS-B-016 | DP 34 |
| NS-24 | As a Patient, I should answer a short structured chronic-condition section on every visit | Requirements Summary §Phase 3 calls this mandatory Phase-1 data; no call has confirmed the fields or that acute patients are asked | REQ-GOV-013 | DP 33 |
| NS-26 | Two conditions in one visit (combined questionnaire, reduced price, per-condition referral) | Client request of 26-Oct; Thinkitive to propose logic and price; nothing defined | REQ-CALLS-B-067…070, REQ-GOV-150 | DP 26, O7, O8 |
| NS-27 | Patient-visible 911 screen inside the questionnaire for emergency answers (BP ≥ 180/110, chest pain) | PRD/prototypes show an immediate 911 screen; Dr. Perez described referral at the end; EPIC-INTAKE-US-003 keeps the screen | REQ-PROTO-QB-040…043, REQ-CIF-160, REQ-SPEC-110 | DP 4 |
| NS-28 | Provider-initiated message to a patient (e.g. after a pharmacy stock-out) | EPIC-MSG-US-001 is Removed; Dr. Perez on 29-Oct described contacting the patient herself | REQ-CALLS-C-095, REQ-VISION-144 | DP 61 |
| NS-29 | Notify-me email on Coming-soon pages (part of NS-23) | Conflicts with "nothing stored before account creation" and with the Questions Sheet §2 instruction not to label conditions coming soon | REQ-BA-026, REQ-SRS-060 | — (new) |

---

## 8.3 Technical and non-functional stories (none exist in the sheet)

The sheet has no non-functional or architecture rows. Each line below is a requirement stated in the EMR Dev Spec (contractual), PRD or SRS with no story; they should be added as a **Platform / NFR** section (Provider Portal tab or a new tab) so they are estimated and tested.

| ID | Story (one line) | Requirements |
|---|---|---|
| NFR-01 | HIPAA-eligible hosting (AWS / Azure Healthcare / GCP Healthcare) with separate dev, staging and production, and an executed BAA delivered to Ecura before launch; BAA register for every PHI vendor | REQ-BA-151, REQ-GOV-102, REQ-VISION-011 (DP 44) |
| NFR-02 | All PHI encrypted in transit (TLS 1.2+, HSTS, SSL to the database) and at rest (database and object storage) | REQ-GOV-103, REQ-SPEC-145/146, REQ-SRS-284, REQ-BA-152 |
| NFR-03 | Uploaded documents (ID, selfie, photos, labs) stored encrypted, served only through signed links expiring in 15 minutes, versioned, not deletable from the UI, kept 7 years | REQ-SPEC-020/157/178, REQ-SRS-003 |
| NFR-04 | Card data handled only by the payment processor (tokenised); Ecura never stores card numbers | REQ-SPEC-132 |
| NFR-05 | Authorization enforced server-side (API layer): a patient reaches only their own records; admin access logged; credentials stored hashed (bcrypt) | REQ-SPEC-054/148 |
| NFR-06 | Medical records and chart notes retained at least 7 years from last contact (soft delete only); SMS content and delivery logs at least 1 year | REQ-BA-154, REQ-SPEC-155/158, REQ-SRS-292 |
| NFR-07 | Production monitoring, error tracking and uptime alerting live before launch; 99.5 % monthly uptime; intake available 24/7; pages load under 3 s on 4G; queue updates within 10 s | REQ-SPEC-180, REQ-SRS-288 |
| NFR-08 | Website, patient portal and key provider screens fully responsive from 375 px; camera capture for ID, selfie, bottle and clinical photos; versioned JSON API for a future native app | REQ-BA-149, REQ-CALLS-A-046, REQ-SPEC-172, REQ-SRS-037/289, REQ-VISION-017 |
| NFR-09 | WCAG 2.1 AA; latest two versions of Chrome, Safari, Edge, Firefox; iOS Safari and Android Chrome | REQ-SRS-290 |
| NFR-10 | Usability: plain-language questionnaires, minimal clicks, speed targets for the provider review | REQ-VISION-015 |
| NFR-11 | Scheduled system jobs: flag evaluation, notifications, clarification and draft expiry, charging, logging (with monitoring of job failures) | REQ-SRS-021 |
| ARCH-01 | One CIF-driven intake engine renders every condition's questionnaire from configuration; no per-condition forms | REQ-GOV-156, REQ-GOV-006 |
| ARCH-02 | Acute, refill and note visits share the intake engine, queue, review interface and decision model | REQ-GOV-006, REQ-GOV-005 (visit type and billing relationship are separate attributes) |
| ARCH-03 | One return-visit engine with condition-specific variable blocks (supports NS-07) | REQ-GOV-072 |
| ARCH-04 | Phase 1 schema carries Phase 3 extension points: extensible patient record, scheduled/recurring visits, refill scheduling, longitudinal readings and labs, panel-capable physician data layer, nullable [P3] fields; no refactor for Phase 3 | REQ-GOV-016/017, REQ-SPEC-004, REQ-CALLS-B-075, REQ-PROTO-QB-144 (DP 33, 45) |

---

## 8.4 Updates to existing stories

The stories cited most often as *Partially Covered*. The gap text for every citing requirement is in `06-duplicate-incomplete-stories-report.md` §6.2; this table gives the consolidated change. "Text" = change the story sentence; "AC" = the detail belongs in acceptance criteria once they are written (today no AC exists for these stories).

| Story | Citations | Consolidated update |
|---|---|---|
| EPIC-MSG-US-011 (auto-replies) | 145 | Text: name the three response types (auto-send, physician review, emergency) and the routing order (emergency check → matching auto-send → physician review). AC: 4-hour threshold, holding message and category tag on escalation, acknowledgement reply wording, `{review_eta}`, refill-request auto-reply; per-condition routing moves to NS-16 |
| EPIC-CFG-US-019 (content libraries) | 127 | Text: list the libraries it holds (message templates A1–D7 and conditions, rejection messages, referral text, consents, pharmacy notes, website copy, in-form notices). AC: template fields (trigger reason, type, conditions, per-course variants, variables), activate/deactivate, version history; topic list seed |
| EPIC-INTAKE-US-001 (questionnaire) | 62 | Text: restore "adapts to my answers" (dropped from the original) and "answers chosen from options, no free text". AC: question types (single, multi, slider, number), progress indicator, Back, five-statement confirmation, pregnancy/breastfeeding questions, condition rule sets loaded from the CIF |
| EPIC-MSG-US-002 (provider inbox) | 44 | Text: add search, quick filters, unread markers, category tags and reference numbers. AC: ≥ 4-hour escalation threshold, holding message |
| EPIC-MSG-US-007 (patient message) | 41 | Text: "optional short detail of up to 300 characters" and "no free-text field to the physician anywhere". AC: sub-option list per topic (NS-16), counter colours, reference number, change-dates path for notes |
| EPIC-CDS-US-005 (refill flags) | 38 | Text: add last-fill-date flag and symptom-based escalation. AC: thresholds (two BP readings ≥ 1 min apart, 130/80 control question, ≥ 180/110 severe), TSH 12-month rule with one final cycle, statin myopathy, cardiovascular event, pregnancy coordination flag, two-tier severity (Escalate vs review) |
| EPIC-CFG-US-001 (intake rule builder) | 37 | Text: outcomes = hard stop, red flag, yellow flag, advisory, redirect, exit (NS-05); supported question types; combination rules ("only", "and/or", count-based NS-21). AC: per-condition rule sets as data, 6-view photo sets |
| EPIC-INTAKE-US-015 / -US-008 (refill symptoms, readings) | 23 / 20 | Text: name the condition-specific fields (BP readings ×2 with timestamps, LDL, TSH, statin muscle symptoms). AC: severity classes, "seek in-person care today" class, instruction text |
| EPIC-ELIG-US-002 / -US-003 (hard stops, return) | 20 | Text: ELIG-003 "without repeating my sex or date of birth" (DOB replaces age, 2-Nov); state the retry-later rule and the popup actions (return to conditions / change answer). AC: expiry effect, retry from an eligible state |
| EPIC-DEC-US-019 (issue note) | 20 | Text: move limits out of the note into NS-09; fix the stale "no backdating" note. AC: Note ID EH-YYYY-NNNN sequential, issued date = approval date, licence for the patient's state, NPI, signature image, fixed text blocks |
| EPIC-CFG-US-011 (medication contraindication config) | 19 | AC: weight-band display and unknown-weight hiding, severity inputs, pregnancy classes per condition (stop / gray / flag), controlled-substance exclusion (lorazepam conflict #8) |
| EPIC-INTAKE-US-009 (note visit) | 17 | Text: "with identity verification, consent and a saved card". AC: condition list (9), symptom sets, min. two symptoms, dates per the template (Start / Last Day / Return) |
| EPIC-INTAKE-US-006 (refill medication lists) | 17 | Text: "a medication not in the list cannot continue" and brand preference (levothyroxine, dispense as written). AC: dose-change-in-6-months and administration questions, seed lists |
| EPIC-CFG-US-020 (medication library) | 17 | AC: selection rule per condition (NS-03), sub-choices, bundles (one option = two prescriptions), quantities/refills per option, editable refill count on the order |
| EPIC-PORTAL-US-001 (visit status) | 16 | Text: add identity verification status and plain-language outcome vocabulary. AC: final status set (DP 16/55), state-at-visit and visit type on the record, home content list |
| EPIC-FUL-US-005 (consents) | 16 | AC: consent set per visit type (acute 4–5, note), emergency disclaimer, condition-specific limit acknowledgement (CIF five statements), bridge acknowledgement; content pending from Dr. Perez's lawyers |
| EPIC-AUDIT-US-001 (audit log) | 16 | AC: events list incl. auto-sent messages, physician notifications, exact sent text stored separately from the template, original prescription preserved, email-change verification |
| EPIC-IDV-US-001 (ID upload) | 16 | Text: "front and back of my ID and a selfie, by upload or camera, on my first visit; kept for pharmacy verification". AC: file types, size limits, retake/delete, instructions; applies to note-only visits too |
| EPIC-CFG-US-009 (flag rules) | 16 | AC: flag classes (red, yellow, "soft flag", "soft redirect", "flag for physician review", Escalate — DP 49), allergy/medication presence as yellow, per-symptom severity classes |
| EPIC-FUL-US-007 (condition photos) | 15 | AC: per-condition count, views and guidance text (configurable — EPIC-CFG-US-022), quality rules (min 1080 px, blur rejection, JPEG/PNG, 10 MB), retake |
| EPIC-MED-US-002 (choose medication) | 15 | Text: replace "exactly one" with "according to my condition's selection rule" (NS-03) |
| EPIC-INT-US-004 (SMS) | 15 | Text: add the 3-per-24-hour cap (NS-14) and the trigger events (rejection, clarification, approval, referral). AC: default consent state, mandatory vs optional consent (29-Oct: optional) |
| EPIC-WEB-US-010 / -US-003 / -US-006 (website copy) | 14 / 12 / 13 | AC: review hours and 2-hour-within-hours wording (replace "under 2 hours"), four-step clinical framing, condition count (final catalogue), typical-symptoms section, review ETA on the condition page, refill exclusion notice (NS-01) |
| EPIC-WEB-US-013 (bridge refills) | 14 | Text: remove the chronic-care tile (Phase 3) and show the exclusion notice; AC: Coming-soon badge rule |
| EPIC-INTAKE-US-016 (bridge terms) | 14 | Text: add the 6-month continuity rule and stable-dose question. AC: acknowledgement wording (to be authored), bridge statement repeated on the AVS |
| EPIC-REF-US-003 (referral at submit) | 14 | Text: "standard In-Person Care Recommendation with the eight fields in the Questions Sheet". AC: level set (Urgent Care / Emergency — DP 58), highest level wins, no trigger disclosed, "no fee charged" line, PDF download (EPIC-REF-US-004), urgent-care list (DP 30/57) |
| EPIC-PORTAL-US-008 (submission confirmation) | 14 | AC: what the summary shows (condition, symptoms, duration, requested medication, pharmacy), condition education, no time promise other than review hours, print |
| EPIC-WEB-US-001 (find condition) | 13 | AC exists: add search over medication names and synonyms, chips, empty state, seven category names as seed data |
| EPIC-ERX-US-008 (pharmacy note) | 13 | Text: "210 characters, never drug, dose or quantity, with the no-prior-authorization statement". AC: statute by the state stored on the visit, universal footer, physician contact/fax |
| EPIC-MED-US-004 (allergies/medications) | 13 | AC: pick-list plus free text, 6-month look-back, automatic physician-review flag on any reported allergy |
| EPIC-CFG-US-022 (per-condition settings) | 13 | Text: add photo count, views and guidance per condition and the return-visit look-back |
| EPIC-QUEUE-US-002 (queue list) | 13 | AC: columns (age, sex, state, visit ID), badges (new/returning/photos/urgent), urgent-on-top, refill section name (pending) |
| EPIC-PORTAL-US-007 (prescriptions) | 13 | Text: "read-only, no refill request or download". AC: fields (medication, dosage, date, pharmacy, physician, payment), current-by-default view |
| EPIC-USR-US-005 (roles) | 12 | Text: Super Admin / Physician / Staff (2-Nov KD 18); only the Physician role decides and releases prescriptions; Staff has no questionnaire access; configuration and ledger restricted to Super Admin / primary physician. Remove the stale "no Administrator role" notes on ~20 rows |
| EPIC-CFG-US-021 (timers and limits) | 12 | AC: 72-hour clarification with 24 h / 48 h reminders, draft expiry, note limits with patient-visible usage, `{expiry_time}` |
| EPIC-PORTAL-US-004 (AVS) | 12 | AC: bridge statement, no "diagnosis" wording (DP 10), download; care instructions at submission vs after approval (CIF vs story) |
| EPIC-NOTIF-US-002 / -US-001 | 12 / 11 | AC: trigger list (rejection, clarification, approval, referral, note issued, payment failure), reminder schedule; provider: emergency flags always immediate, message reference number |
| EPIC-MSG-US-012 / -US-010 (911 / 988) | 11 | AC: screen text, buttons (Call 911, Find nearest ER, "I am not in an emergency"), refill chest-pain trigger, event recorded on the visit |
| EPIC-MED-US-005 (graying) | 11 | AC: reason text per rule, deselection when a later answer rules an option out, all-options-unsafe → NS-02 |
| EPIC-PAY-US-005 (card saved) | 11 | Text: applies to note visits and yellow-flag visits; AC: PCI tokenisation (NFR-04) |
| EPIC-AUTH-US-015 (create account) | — | Text: remove "home address" (collected before the card step per 29-Oct KD 4, EPIC-FUL-US-008) — two live stories currently disagree |
| EPIC-QUEUE-US-001 (KPIs) | — | Decide: 29-Oct action removed the KPIs; story is still Retained |
| EPIC-QUEUE-US-006 (tabs) | — | Text: add "refund requests" tab (2-Nov KD 3) |
| EPIC-ERX-US-005 (send on approve) | — | Text: "when I approve and the visit fee is charged successfully" (charge before transmission, 29-Oct KD 23) |
| EPIC-INT-US-002 / -US-003 (vendors) | — | Vendors: ScriptSure (Surescripts-certified), AWS SES (29-Oct KD 1–2) |
| Provider Portal row 40 (card declined at approval) | — | Convention violation: the story has no User Story ID; assign the next EPIC-PAY-US number |

---

## 8.5 Not stories: content, checklist and process items

| Item | Requirements | Where it belongs |
|---|---|---|
| Website copy never uses "cure"; no present-tense claims about services not yet offered ("holding out" rules); copy reviewed before launch | REQ-BA-022, REQ-GOV-059 | AC on EPIC-WEB-US-003/006/010 + content review checklist |
| Configuration value missing → show last published value and log; image failure → alt text, layout intact | REQ-SRS-039 | AC on website stories |
| Attorney review of condition content before launch ("CONFIDENTIAL — ATTORNEY REVIEW REQUIRED") | REQ-CIF-006, REQ-GOV-157 | Launch checklist (DP 48) |
| Consent forms, updated CIF/state sheet, AVS template (`ecura-avs-template-generic.html`), work-note sample, roles write-up, autoresponder review | REQ-GOV-109, DP 36, MOM 29-Oct/2-Nov action items | Client deliverables tracker (`outputs/mom-agent/action-items-tracker.md`) |
| Price per condition vs per visit type; refill price $49.99 (Requirements Summary, PRD) vs $39.99 (prototypes, 2-Nov) | REQ-GOV-003, REQ-BA-012 | Client decision (DP 22) before EPIC-WEB-US-003 AC |
