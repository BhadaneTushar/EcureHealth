# Minutes of Meeting (MOM)

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Session:** Discovery – Third-Party Integrations, Open Questions and Design Flow Review (patient journey + provider portal)
**Date:** 2026-10-29 (18:26 IST — the Thursday 9:00 AM Eastern call agreed on 2026-10-26)
**Duration:** 01:13:26
**Participants:** (Thinkitive roles from project-context.md)
- Erica Perez (Client — Dr. Erica Perez, DO, Ecura Health)
- Pranali Tanpure (Thinkitive — Project Manager; meeting host)
- Rushabh Deshmukh (Thinkitive — BA / PRD owner)
- Shubham Patil (Thinkitive — Design; presented the prototype)
- Tushar Bhadane (Thinkitive — QA Lead)
- Manish Mohdure (Thinkitive — QA)
- Anita Kankate (Thinkitive — attended, did not speak)
- Pooja Wagh, Shivraj Ahirekar, Vishal Kamble (Thinkitive — attended, did not speak; roles not listed in project-context.md)

**Meeting Type:** Discovery / Workflow Clarification and Design Review
**Sources:** Google Doc transcript "Discovery call : Telehealth platform development - 2026/10/29 18:26 IST – Transcript" (https://docs.google.com/document/d/194GCN_ail7hOu79YnEbCmhtB1hqaAV24zKLIZpQoYZk/edit). Transcript coverage 728/728 lines (100%). The prototype was shown on screen and is not in `project-docs/`.
**Timestamps:** The transcript has only 5-minute markers. `[HH:MM:SS]` is the start of the 5-minute block where the point was discussed.
**Google Doc:** https://docs.google.com/document/d/1LVnijke7MenzgnBNN-ZeuwmJdpxxTpMUmp2a3KAcSm8/edit?tab=t.aafx382nluqj (Doc "MOM", tab "29/10/2026" — published 2026-10-30)
**Version:** 1.1 (2026-10-30 — payment step corrected to card collection only; charge at approval)

---

## Executive Summary

Thinkitive confirmed the third-party integrations with Dr. Perez: SMS and email notifications (Twilio for SMS, AWS SES for email) and ScriptSure for e-prescribing (Thinkitive will research it and demo it). Stripe is the payment gateway, but Thinkitive will check Erica's concern that Stripe is strict with telemedicine. Shubham walked through the updated patient journey and the first provider-portal screens. These covered the website, hard stops, the email invite to the portal, the questionnaire, ID + selfie, pharmacy, card, review status, the portal, messaging, the visit queue and configuration. Erica accepted the flow and will review the link in detail. She clarified several rules:
- address is collected before payment, after the visit is verified
- messaging is open from submission, for one week, then locked with an in-person-care disclaimer
- portal access stays after the visit
- only the state hard stop is re-asked on return visits
- the card is charged when she approves, and the prescription is sent only after the payment succeeds
- referral and pharmacy lists use the patient's current location

She asked for a work-note add-on to an existing visit (backdating up to 3 days, within 5 days of the visit). Refund handling and pharmacy stock-out handling are not settled yet. Next call: Monday 2026-11-02, 9:00 AM Eastern. Mondays and Thursdays are her preferred days from now on.

---

## Agenda

**Agenda source:** Stated by host Pranali Tanpure `[00:00:00]` — "first of all we want to confirm few things related to the third party integration and we have few doubts for you or questions for you as well and after that we have made some more changes in the designs… we want to show you the flows uh through the design and uh take your confirmation on that." Rushabh added the design questions on "the visit time period and portal access" `[00:00:00]`.

| # | Agenda Item (Planned) | Covered | Discussion Ref |
|---|-----------------------|---------|----------------|
| 1 | Confirm third-party integrations | Covered | Discussion #1 [00:00:00] |
| 2 | Questions for Erica | Covered | Discussion #2, #4–#8, #11–#13 [00:00:00 – 01:10:00] |
| 3 | Show the updated design flows and get confirmation (incl. visit time period and portal access) | Covered | Discussion #3–#10 [00:05:00 – 01:05:00] |

**Topics discussed outside the agenda:** Next call scheduling and Pranali's list of client deliverables → Discussion #14.

---

## Review of Previous Minutes

**Previous MOM:** `MOM-2026-10-26-discovery-workflow-confirmation.md` (2026-10-26) — Google Doc https://docs.google.com/document/d/1aEQRRqpnPb07L-wdkkCh6y8S_HZv9e4MMXsa4J3cMWc/edit
**Approval:** Not discussed in this meeting
**Corrections to previous minutes:** None

### Previous Action Items Status

| # | From MOM (Date) | Action Item | Owner | Original Deadline | Status | Evidence |
|---|-----------------|-------------|-------|-------------------|--------|----------|
| 1 | 2026-10-26 #A1 | Email Erica the design prototype link | Shubham Patil | 2026-10-26 | Done | [00:05:00] Erica on the updated physician credential page: "I saw that. Thank you."; [00:45:00] Shubham: "I'll reshare uh uh the email with you with a fresh link… link uh is uh the same" |
| 2 | 2026-10-26 #A2 | Update prototype with the 10-26 changes (hard stops on website, ID + selfie, refill flow, messaging, card entry, rejection flow) | Rushabh Deshmukh | 2026-10-29 | In progress — carried forward | [00:05:00 – 00:50:00] updated flows shown (hard-stop popup, ID + selfie, refill views, messaging); Shubham: "few changes uh which has been discussed on this call uh we'll be incorporating" [00:45:00]. Provider-side card entry and the rejection flow were not shown |
| 3 | 2026-10-26 #A3 | Decide the new name for "Prescription Refill" | Erica Perez | Not stated | In progress — carried forward | [00:20:00] "we're still um trying to fix the the nomenclature" |
| 4 | 2026-10-26 #A4 | Two-condition questionnaire feasibility | Rushabh Deshmukh | Not stated | Not discussed — status unknown, carried forward | Erica referred to it only in passing ("last time we talked… two visits at at once") [00:35:00] |
| 5 | 2026-10-26 #A5 | Design thoughts on two treatment plans together / prefilled forms | Shubham Patil | 2026-10-27 | Not discussed — status unknown, carried forward | — |
| 6 | 2026-10-26 #A6 | Phase 1 backend designed for Phase 3 | Thinkitive dev team | Ongoing | Not discussed — status unknown, carried forward | — |
| 7 | 2026-10-26 #A7 | Send updated condition sheet (state list, pregnancy red flags) | Erica Perez | Not stated | Not started — planned, carried forward | [00:50:00] "I do have to update it… I'll work on it this weekend" |
| 8 | 2026-10-26 #A8 | Review messaging templates / add per-condition message sets | Erica Perez | Not stated | Not discussed — status unknown, carried forward | — |
| 9 | 2026-10-26 #A9 | Email Erica the tech stack (Java + Spring Boot) | Pranali Tanpure | Not stated | Not discussed — status unknown, carried forward | — |
| 10 | 2026-10-26 #A10 | Schedule the next call (Thu 2026-10-29, 9:00 AM ET) | Pranali Tanpure | 2026-10-29 | Done | This call, 2026-10-29 18:26 IST |
| 11 | 2026-10-26 #A11 | Reconfirm open items O1, O2, O3, O4, O7–O11 and refill "rest same as acute" | Rushabh Deshmukh | 2026-10-29 | In progress — carried forward | O2 [00:25:00], O9 charge timing [01:05:00], O10 [00:15:00] answered; O1 answered by the design walkthrough [00:10:00 – 00:30:00]. O3, O4, O7, O8, O11 and "rest same as acute" not discussed |
| 12 | 2026-10-26 #A12 | Impact of provider view of non-approved answers / answer changes | Rushabh Deshmukh | Not stated | Not discussed — status unknown, carried forward | — |
| 13 | 2026-10-26 #A13 | Research the identity verification method | Erica Perez | Not stated | Not discussed — status unknown, carried forward | ID + selfie shown in the design without comment [00:10:00] |
| 14 | 2026-10-26 #A14 | Draft follow-up questions for returning acute patients | Erica Perez | Not stated | Not discussed — status unknown, carried forward | — |

---

## Discussion Summary

### 1. Third-Party Integrations — Notifications, e-Prescribing, Payment [00:00:00]

- **Notifications**: Pranali asked whether only SMS or also email is needed. Erica: "both would be fine… both would be great."
  - SMS via **Twilio**, email via **AWS SES** (spoken "AWS SCS"). Erica: "yeah. Perfect."
- **e-Prescribing**: options explored were ScriptSure, MD Toolbox, DrFirst and DoseSpot (spoken "scripture, MD toolbox, doctor first, do sport"). Erica has worked with most of them. Thinkitive recommends **ScriptSure**.
  - Erica: "I don't think I've used it, but if it works with the workflow, then that's fine."
  - Thinkitive will research ScriptSure and show a simple demo or explanation of how it fits the application, maybe on the next call.
- **Payment**: Thinkitive chose **Stripe**. Erica asked them to verify it: "stripe um is pretty stringent when it comes to… tele medicine… it can probably be a problem."
  - Pranali: Thinkitive has used Stripe with other clients. She will check the concern with the team and suggest an alternative if needed. Decision on the next call.

**Decision:**
- ✅ Patient notifications by both SMS and email — Twilio (SMS) and AWS SES (email) [00:00:00]
- ✅ ScriptSure accepted as the e-prescribing service, provided it works with the workflow (Thinkitive to research and demo) [00:00:00]
- ⏳ Stripe as the payment gateway — pending Thinkitive's check of its telemedicine restrictions [00:00:00]

---

### 2. Provider Portal Users — Single Physician [00:00:00]

- Erica will be the only physician on the provider portal. Thinkitive will create one user with the role **physician** in her name, and she can update her details in the portal.
- No other users are needed: "not at this time."

**Decision:**
- ✅ One provider-portal user (role: physician) for Dr. Perez; no other users at this time [00:00:00]

---

### 3. Website and Get Treatment Now Flow [00:05:00]

- The website's top-right section was changed to show the portal access links (for the demo). The physician credential page was updated, and Erica had already seen it.
- **Get Treatment Now** opens a small popup with three options: New Visit, Prescription Refill, and Work or School Note. New Visit lists the conditions, and the flow continues in what looks like a second browser tab.
- The condition page (UTI example) shows the title, physician review time, flat fee, who it is for and the medications. An info icon gives information about the condition.
- **Start Visit** opens a short eligibility form. If any hard stop is answered, a popup explains the limitation, and the patient can return to conditions or change the answer.

---

### 4. Patient Home Address — Collected Before Payment [00:05:00 – 00:10:00]

- Rushabh asked whether the patient's home address is taken before portal access is given.
- Erica: the prescription depends on where the patient is located, not the home address ("they could be in like Connecticut… but during the visit they're in like Alaska"). She wants an easy workflow: "we probably could hold it off at that time" and possibly collect it at payment.
- Rushabh suggested taking the address before payment, once the visit is verified. Erica: "Yes, that would work." Shubham restated it later: "add it uh before the payment and after the visit has been verified" [00:30:00].

**Decision:**
- ✅ Home address is not asked before portal access. It is collected before payment, after the visit is verified [00:10:00]

---

### 5. Portal Invite, Questionnaire, ID, Pharmacy, Card and Review Status [00:10:00 – 00:15:00]

- After the website steps, the patient sees a message to check their email. The email has an invite link with credentials. In the portal the patient enters a verification/activation code and sets a new password.
- The **UTI questionnaire** then opens in the portal. Medication step: choose a medication or "let my physician choose".
- Terms and conditions confirmation.
- **Identity verification**: ID front (upload or take a photo) and a selfie, with instructions; retake and delete are available.
- **Pharmacy**: the patient picks a pharmacy or uses a mail-order pharmacy.
- **Card** details.
- **Waiting screen**: "what happens next" — the case with Dr. Erica is submitted and under review. A confirmation popup is not yet in the prototype.
- The **payment step only collects the card**. The card is saved, not charged; the charge happens when Erica approves the visit [01:05:00]. (Spoken as "payment link or… payment option"; corrected by Tushar Bhadane, who attended, on 2026-10-30.) The patient then sees the full portal (prescription received, visits, messages, on-file information).

---

### 6. Patient Portal — Home, Prescriptions and Messages [00:15:00]

- Home shows the visit status (submitted → under review → decision → prescription received), prescriptions, visits, messages and on-file information.
- The prescription view shows submission date, physician, payment, care instructions and the after-visit summary, which can be printed.
- **Messages**: the patient picks a visit, a template (to be shortlisted) and a reason, adds details and sends. A list of all their queries is shown.
- Top navigation: Home, Visits (quick filters), Messages (waiting on reply / answered, "how messaging works" help), Prescriptions (current by default, all). The visit card has medications, instructions and a **Start a refill visit** option for eligible conditions [00:20:00].

---

### 7. Messaging Window, Lock and Disclaimer [00:15:00 – 00:30:00]

- Pranali asked until when a patient can message about a visit.
- Erica: as soon as possible, because patients may need to change the pharmacy. They can message once they have submitted the **payment and the questionnaire**, "for up to one week… For the condition."
- After a completed visit and one week, with no other visit in review: **disable the new-message option** in the portal — Erica: "Yes. Yes."
  - Show a **disclaimer**: if symptoms continue or more help is needed, see someone in person for follow-up. "There's just so much I can do on… tele medicine… we just can't keep just giving patients prescription after prescription." The disclaimer goes on the messages screen [00:20:00].
- Patients can also message while the visit is **under review** (e.g., to ask about status). Erica: "Yep. That is correct… that is preferred" [00:30:00].

**Decision:**
- ✅ Patient can message from submission of payment + questionnaire, for up to one week per visit/condition [00:15:00]
- ✅ After one week (no other visit in review) the new-message option is disabled, and a disclaimer recommending in-person follow-up is shown on the messages screen [00:20:00]
- ✅ Messaging is allowed while the visit is under review [00:30:00]

---

### 8. Consent Forms in the Visit Flow [00:20:00]

- Pranali asked whether patients sign consent forms (payment policy, condition forms).
- Erica: they are part of the consent-and-review **checkboxes right before the payment**. Each checkbox can include a link to the actual form so the patient can read it and agree.
- The forms are not ready yet, because her lawyers are still working on them. She will send them when they are complete. Thinkitive will add **placeholders** for now.
- The account Consent section is not functional yet. Signing will be added to onboarding once the forms are confirmed [00:30:00].

**Decision:**
- ✅ Consent is captured via checkboxes (with links to the forms) before payment; placeholders until the client's legal forms arrive [00:20:00]

---

### 9. Refills vs Acute Return Visits; Portal Access After a Visit [00:20:00 – 00:30:00]

- Shubham asked whether a new patient might come only for a refill.
- Erica: **acute conditions have no refill**. New patients come for refills of **high blood pressure, hyperlipidemia and hypothyroidism** medication when they already have a previous doctor. This is a **bridge**, and "I could see them up to two times a year for refills."
- Returning acute patients are not doing a bridge refill. They use medication selection to pick a medication they know works, and repeat the same flow when they come back.
- **Portal access is kept** after the visit and messaging window end: "No need to revoke the access… the portal access is like you know the patient's chart." Patients can start new visits from the portal without repeating information already in the system, such as payment history.
- A new visit started from the portal follows the same stepper flow and appears as "under review" in the visit list [00:25:00].

**Decision:**
- ✅ Bridge refills (HTN, hyperlipidemia, hypothyroidism) for new patients with a previous doctor — up to two times a year; no refills for acute conditions [00:25:00]
- ✅ Patient portal access is not revoked after a visit; new visits can be started from the portal [00:25:00]

---

### 10. Hard Stops on Return Visits; Account Settings [00:30:00]

- Tushar asked whether hard-stop questions are repeated when an existing patient requests another service.
- Erica: **state must be asked every visit**, because people travel. **Sex at birth is not repeated**. **Age is not repeated** unless the patient was under 18 when they started and has since turned 18.
- Account section: profile (editable), pharmacy changes, cards (add, set default, delete) and notification preferences (text/email updates).
  - Erica: good — one consent question asks whether they want texts, so patients who decline texts still have email.
- Password changes stay in settings. Shubham will **remove the optional two-factor authentication toggle**, because 2FA "will not be optional… applied on hardcode basis." Erica did not comment.
- Erica on the website-to-portal flow: "not that I could see right now… I'll review it later… so far the workflow seems pretty good."

**Decision:**
- ✅ On return visits only the state hard stop is re-asked; sex and age are not (age only if the patient has since turned 18) [00:30:00]
- ✅ Patients can choose text and/or email updates in notification settings [00:30:00]
- ✅ Website → patient portal flow accepted, subject to Erica's later review [00:30:00]

---

### 11. Work / School Notes [00:35:00 – 00:40:00]

- Pranali asked how a work/school note differs from an acute visit.
- Erica: a **separate work-note visit** is for patients who need a note but got no treatment from Ecura (e.g., home care, but the employer needs a physician's note). Patients who are treated can also add a work note and pay for it.
- **Add-on to an existing visit**: offer it at the end of the visit for a discounted price ("like \$15 or whatever"). It is added to the visit price, and the patient only provides the dates requested off. Erica: "Add the option now." The rate will be given later.
- **Backdating**: allowed up to **3 days**; longer requests are blocked. A note can be requested for up to **5 days** from the visit submission date. Erica: "for the next 5 days… That's exactly true."
- A new (standalone) work-note visit follows the workflow in her HTML.
- **No proof** of illness is required. A separate work-note visit still needs proof of identity and age.

**Decision:**
- ✅ Add a work-note add-on option at the end of a visit; price to be set by Erica [00:35:00]
- ✅ Work notes: backdating up to 3 days; request window up to 5 days from visit submission [00:35:00]
- ✅ Standalone work-note visit follows the client HTML workflow; no proof of illness, identity/age verification still required [00:40:00]

---

### 12. Referral Page Content and Pharmacy List — Current Location [00:40:00 – 01:05:00]

- **Referral page** (shown when Ecura cannot treat): by default "see your primary care", plus **at least two urgent cares** near the patient. It is information for the patient, not a referral to another doctor. Example wording: based on your response, an in-person evaluation is recommended; here are locations near you.
- "Near you" = **where the patient currently is** (device location), not the address on the ID. Example: a patient who lives in Alabama but is in New Haven, Connecticut gets Connecticut urgent cares. Pranali: Thinkitive will find the patient's location from the device.
- **Pharmacy list** [01:00:00 – 01:05:00]: no filtering. Show pharmacies near the patient's current location, fetched from the map, not hard-coded. The patient can enter a different area/area code (e.g., at an airport and wanting a pharmacy elsewhere). Default is the current location.

**Decision:**
- ✅ Referral page shows primary care plus at least two urgent cares near the patient's current (device) location [00:40:00]
- ✅ Pharmacy list comes from a map lookup at the patient's current location, unfiltered, with an option to search another area [01:05:00]

---

### 13. Prescription Labels, Refill Views and Provider Portal [00:45:00 – 01:00:00]

- **Prescription bottle labels** follow "image one" from Erica's email. Erica: "that's exactly what I envision."
- Refill views follow the same structure (e.g., the hypertension refill visit). Erica: "Okay, perfect."
- Shubham will add this call's changes and re-email the link (same link). A demo link on Thinkitive's site is being prepared. Erica is asked to send content and design feedback by email.
- **Provider portal — Visit queue**: top KPIs (to be removed; not pushed yet). Tabs: pending review, awaiting clarification, referral issued, declined, completed.
  - The visit detail shows profile, first visit, ID verified, state eligible, DOB/age, time in queue, pharmacy, visit history and clinical photos. The chart note is auto-populated from the questions and answers.
  - Actions: approve and prescribe, edit Rx, request clarification, refer, escalate/flag, and reject with a reason. There is an approve-and-transmit confirmation, then back to the queue or open the next visit.
  - Sorting by red/yellow flag, with the reason highlighted in the intake. Erica: "It looks good… I don't have any questions."
- **Condition data is real**: the conditions, questions, red and yellow flags Erica provided are what she will use in practice. She will update them this weekend [00:50:00].
- **Messages** (provider): opens on Needs reply. Template replies and prescription-related queries (e.g., the pharmacy doesn't have the prescription) are handled there. Patient listing is also available [00:55:00].
- **Configuration — Conditions**: live / coming soon / archived; name, visit price, status, visit rules, clinical photos required, simplified return visit within the recurrence limit, patient-facing content, search symptoms, and the medications shown on the website.
  - Erica: "So, I could add additional medications if I wanted to." Shubham: yes.
  - Save as draft or publish, with versioning. Categories hold conditions.
- **Questionnaire builder**: steppers (eligibility, health questions, treatment), question text, helper text, short review label, answer type (single/multiple), answer options, and per-answer logic: **hard stop / red flag / yellow flag / green flag**. Erica: "it looks pretty good" [01:00:00].
- **Eligibility**: restricted states (unselect to allow), per-condition state rules (e.g., no UTI service in Alabama), physician license states, published/audit-locked status. Erica: "that's perfect." [01:00:00]
- **Review hours** (e.g., 7:00 AM – 1:00 AM) and **content libraries** (rejection messages, universal and condition-specific messages).
- **Roles and permissions** are not in this version and will be removed; they can be added when needed.

**Decision:**
- ✅ Prescription bottle label design (image one) accepted [00:45:00]
- ✅ Provider visit queue and review actions accepted as shown [00:50:00]
- ✅ Client's condition/questionnaire data is the production content (Erica to update it) [00:50:00]
- ✅ Configuration (conditions, medications, questionnaire builder, eligibility state rules) accepted as shown [01:00:00]
- ✅ No roles and permissions in this version [01:00:00]

---

### 14. Payment Timing, Pharmacy Issues and Refunds [01:05:00 – 01:10:00]

- **Charge timing** (Tushar): the card is charged "as soon as I approve the visit". If the payment goes through, the prescription goes through. If the payment is declined, the prescription is not sent, because the patient pays for the review and for having the prescription sent.
- **Pharmacy out of stock / rejects the prescription**: usually the patient learns this at the pharmacy, messages Erica, and she sends a different prescription.
  - She considered listing alternative options for the pharmacist but finds that complicated.
  - The prescription's pharmacy section will have her contact info and a **fax number**. The pharmacy faxes her, and ideally that fax lands in a **pharmacy section of the patient chart**. She then contacts the patient for a second choice or sends the alternative directly.
  - "How we get that information from the pharmacy is something I have to think about but right now… via fax."
- **Refunds**: needed in rare cases (e.g., no alternative medication and no other pharmacy nearby). Ideally "I could just click a button… and then refund the patient." Erica will look into how refunds should work.

**Decision:**
- ✅ Card charged at provider approval; prescription transmitted only after the payment is approved [01:05:00]
- ⏳ Pharmacy stock-out / rejection handling (fax into a chart pharmacy section) — client to define [01:05:00]
- ⏳ Provider-initiated refund (one-click) for rare cases — client to define [01:10:00]

---

### 15. Client Deliverables List and Next Call [01:10:00]

- Pranali will email Erica the list of items she is to provide, so she can reply by email or on the next call.
- Erica prefers **Mondays and Thursdays** from now on. Next call: **Monday, 9:00 AM Eastern, 1 hour** (2026-11-02; US clocks change on 2026-11-01, so this is 19:30 IST).

**Decision:**
- ✅ Next call Monday 2026-11-02, 9:00 AM ET, 1 hour; Mon/Thu cadence going forward [01:10:00]

---

## Feature Change Tracking

| # | Feature | Classification | Earlier Agreement (Date) | Latest Client Requirement (Date @ Timestamp) | What Changed | Status | Linked Action / CR |
|---|---------|----------------|--------------------------|----------------------------------------------|--------------|--------|--------------------|
| 1 | Notification channels and vendor | Modified | SMS, email and in-app notifications; SendGrid for email and SMS (Thinkitive feature list, 2025-09-04 @ 00:01:56) | Both SMS and email; Twilio (SMS) + AWS SES (email) — Erica: "Perfect" (2026-10-29 @ 00:00:00) | Vendor SendGrid → Twilio + AWS SES (Thinkitive proposal) | Confirmed in meeting [00:00:00] — impact not yet assessed | — |
| 2 | e-Prescribing vendor | Clarified | "sh script / short script", DrFirst or MD Toolbox; discuss later (2026-08-26 @ 00:16:52; 2025-09-04 @ 00:01:56) | ScriptSure recommended — "if it works with the workflow, then that's fine" (2026-10-29 @ 00:00:00) | Vendor named; conditional on fit | Proposed — pending Thinkitive research and demo | A1 |
| 3 | Payment gateway | Clarified | Stripe (2025-09-04 @ 00:01:51); "Stripe or Square" (2026-08-26) | Stripe kept; Erica concerned Stripe is "pretty stringent… tele medicine" (2026-10-29 @ 00:00:00) | No change yet — client concern raised | Proposed — pending Thinkitive verification | A2, O1 |
| 4 | Provider users | Clarified | Solo practice, more providers later (2025-08-28 @ 00:01:31) | One physician user for Dr. Perez; no other users "at this time" (2026-10-29 @ 00:00:00) | No change — added detail | — | — |
| 5 | Roles and permissions | Unchanged | "Should have" for a later phase (2025-09-04 @ 00:03:12) | Not in this version; removed from the design (2026-10-29 @ 01:00:00) | — | — | A11 |
| 6 | Home address collection | Modified | Account creation fields include home address (2026-10-26 @ 00:05:00) | "We probably could hold it off at that time"; collect before payment, after the visit is verified — "Yes, that would work" (2026-10-29 @ 00:05:00 – 00:10:00) | At account creation → before payment, after verification | Confirmed in meeting [00:10:00] — impact not yet assessed | A3 |
| 7 | Portal invite / questionnaire location | Clarified | Contradictory: questionnaire on website vs in portal (2026-10-26, O1) | Website = condition + hard stops; email invite with activation code and password; questionnaire runs in the portal — "so far the workflow seems pretty good" (2026-10-29 @ 00:10:00, 00:30:00) | Resolves 10-26 O1 through the design; email-invite step shown for the first time | Pending Erica's detailed review of the link | A13 |
| 8 | Messaging window, lock and disclaimer | Clarified + New | 7 days after visit approval; then start a new visit or see an in-person provider (2026-10-26 @ 01:25:00 – 01:30:00) | Message from submission of payment + questionnaire, also while under review, for "up to one week"; then disable new messages and show an in-person disclaimer (2026-10-29 @ 00:15:00 – 00:30:00) | Window length confirmed (1 week); messaging while under review, lock and disclaimer are new detail; start point now "after submission" | Confirmed in meeting [00:15:00 – 00:30:00]; window anchor to confirm (O2) | A4, O2 |
| 9 | Consent forms | Clarified | Consent and acknowledgement before submit (2025-08-28 @ 00:07:30; 2026-08-26 @ 00:11:40) | Checkboxes before payment with links to the forms; forms pending from lawyers; placeholders now (2026-10-29 @ 00:20:00) | No change — placement and form links detailed | — | A5, A6 |
| 10 | Bridge refills vs acute returns | Clarified | "No more than two times in a year" — visit type unclear (2026-10-26 O2) | Bridge refills (HTN, HLD, hypothyroidism) up to 2×/year; acute has no refill (2026-10-29 @ 00:25:00) | Resolves 10-26 O2 | — | — |
| 11 | Portal access after a visit | New | No earlier record (searched date-mom, feature-mom) | "No need to revoke the access… the portal access is like… the patient's chart" (2026-10-29 @ 00:25:00) | New rule | Confirmed in meeting [00:25:00] | — |
| 12 | Hard stops on return visits | New | No earlier record (hard stops evaluated on the website — 2026-10-26) | State re-asked every visit; sex and age not repeated (age only if since turned 18) (2026-10-29 @ 00:30:00) | New rule | Confirmed in meeting [00:30:00]; under-18 wording to confirm (O4) | O4 |
| 13 | Notification preferences | Clarified | SMS, email, in-app configurable (2025-09-04 @ 00:04:18) | Patient chooses text and/or email updates in settings (2026-10-29 @ 00:30:00) | No change | — | — |
| 14 | Two-factor authentication | New | No earlier record | Thinkitive: 2FA mandatory, toggle removed — no client response (2026-10-29 @ 00:30:00) | New (Thinkitive statement) | Proposed — pending client confirmation | A9, O5 |
| 15 | Work / school notes | New | No earlier MOM record (client prototype `ecura-work-note.html` exists) | Add-on at end of visit at a discount ("like \$15"); backdating ≤ 3 days; request within 5 days of submission; standalone visit per HTML; no proof except identity/age — "Add the option now" (2026-10-29 @ 00:35:00 – 00:40:00) | New requirement | Confirmed in meeting [00:35:00] (add-on option and rules); price Proposed — pending client | A7, A8, O6 |
| 16 | Referral page content | Clarified | "Requires an in-person evaluation" + nearby urgent cares / primary care (2026-08-26; 2026-10-26 @ 01:30:00) | Primary care by default + at least two urgent cares near the patient's current device location; informational only (2026-10-29 @ 00:40:00) | No change — location source and minimum count added | — | O7 |
| 17 | Pharmacy selection | Clarified | Patient selects a pharmacy (2025-08-28; 2025-09-04) | Unfiltered list from a map lookup at the current location; option to search another area; mail order available (2026-10-29 @ 00:10:00, 01:05:00) | No change — data source and search detailed | — | O7 |
| 18 | Payment charge timing | Clarified | Charged on provider approval (2026-08-26 @ 00:21:16; 2026-10-26 O9) | Charged when Erica approves; Rx sent only if payment approved; declined → Rx not sent (2026-10-29 @ 01:05:00) | Resolves the charge part of 10-26 O9 | — | O3 |
| 19 | Pharmacy stock-out / rejection | New | No earlier record | Patient messages; Erica re-prescribes; pharmacy faxes her; fax into a chart pharmacy section — "something I have to think about" (2026-10-29 @ 01:05:00) | New requirement, not settled | Proposed — pending client definition | A15, O8 |
| 20 | Refunds | New (aspect) | Refund on decline (2025-08-28 @ 00:10:02); no charge on rejection as card is charged on approval (2026-08-26) | One-click provider refund for rare post-approval cases (2026-10-29 @ 01:10:00) | New refund case after approval | Proposed — pending client definition | A14 |
| 21 | Prescription bottle labels | New | No earlier MOM record (client email) | "That's exactly what I envision" (2026-10-29 @ 00:45:00) | First design review | Confirmed in meeting [00:45:00] | — |
| 22 | Provider visit queue | Clarified | Queue, detail view, approve / edit / decline (2025-08-28 @ 00:08:16); red flags shown in red (2026-10-26) | Tabs, detail panel, approve-and-transmit, request clarification, refer, flag, reject with reason, red/yellow sort — "It looks good" (2026-10-29 @ 00:50:00) | No change — design detail | — | A11 |
| 23 | Configurable hard-stop / red-flag logic | Modified | "Condition-specific hard-stop and red-flag logic… needs front-end and back-end code changes" (Pranali, 2026-10-26 @ 01:15:00) | Questionnaire builder sets hard stop / red / yellow / green flag per answer; eligibility state rules editable and published (Shubham's design, 2026-10-29 @ 00:55:00 – 01:00:00); Erica: "it looks pretty good" | Code change → configurable in the provider portal (design) | Proposed — pending Thinkitive internal confirmation / impact assessment | A12, O9 |
| 24 | Medications on website | Clarified | Medication list per condition (2025-08-28) | Erica can add medications from Configuration (2026-10-29 @ 00:55:00) | No change — configurability confirmed | — | — |
| 25 | Condition / questionnaire data | Clarified | Client sheet is the reference, updates pending (2026-10-26 @ 01:10:00) | Real production content, "I'll work on it this weekend" (2026-10-29 @ 00:50:00) | No change | — | A7 (2026-10-26) |
| 26 | Review hours and content libraries | New | No earlier record | Review hours (e.g., 7:00 AM – 1:00 AM) and message libraries in configuration (2026-10-29 @ 01:00:00) | New design element; no client comment | Proposed — pending client confirmation of hours | O10 |

**History searched:** `outputs/mom-agent/date-mom/` (Ecura MOMs 2025-08-28 → 2026-10-26; 2026-10-09 is another client and was excluded), `outputs/mom-agent/feature-mom/` and the client prototype list in `project-docs/client-documents/03-prototypes/` (keyword search per feature). `project-docs/Existing-MoM/` covers another client. Google Doc "MOM" tabs mirror the local date MOMs and were not re-exported.

---

## Key Decisions Recap

| # | Timestamp | Decision | Status |
|---|-----------|----------|--------|
| 1 | [00:00:00] | ✅ SMS + email notifications — Twilio (SMS), AWS SES (email) | Confirmed |
| 2 | [00:00:00] | ✅ ScriptSure for e-prescribing, if it fits the workflow | Confirmed (conditional — A1) |
| 3 | [00:00:00] | ✅ One physician user for Dr. Perez; no other users now | Confirmed |
| 4 | [00:10:00] | ✅ Home address collected before payment, after the visit is verified | Confirmed |
| 5 | [00:15:00] | ✅ Messaging from submission, up to one week per visit/condition | Confirmed |
| 6 | [00:20:00] | ✅ New-message option disabled after one week; in-person disclaimer on the messages screen | Confirmed |
| 7 | [00:30:00] | ✅ Messaging allowed while the visit is under review | Confirmed |
| 8 | [00:20:00] | ✅ Consent checkboxes with form links before payment; placeholders until forms arrive | Confirmed |
| 9 | [00:25:00] | ✅ Bridge refills (HTN, HLD, hypothyroidism) up to 2×/year; no acute refills | Confirmed |
| 10 | [00:25:00] | ✅ Portal access kept after a visit | Confirmed |
| 11 | [00:30:00] | ✅ Return visits re-ask only the state hard stop | Confirmed |
| 12 | [00:30:00] | ✅ Text and/or email notification preferences | Confirmed |
| 13 | [00:30:00] | ✅ Website → patient portal flow accepted (Erica to review later) | Confirmed |
| 14 | [00:35:00] | ✅ Work-note add-on at end of visit; backdating ≤ 3 days; within 5 days of submission | Confirmed |
| 15 | [00:40:00] | ✅ No proof of illness for work notes; identity/age still verified | Confirmed |
| 16 | [00:40:00] | ✅ Referral page: primary care + ≥ 2 urgent cares near current device location | Confirmed |
| 17 | [01:05:00] | ✅ Pharmacy list from map at current location, unfiltered, other-area search | Confirmed |
| 18 | [00:45:00] | ✅ Prescription bottle label design accepted | Confirmed |
| 19 | [00:50:00] | ✅ Provider visit queue and actions accepted | Confirmed |
| 20 | [00:50:00] | ✅ Client condition/questionnaire data is production content | Confirmed |
| 21 | [01:00:00] | ✅ Configuration screens (conditions, medications, questionnaire builder, eligibility) accepted as shown | Confirmed (logic configurability — O9) |
| 22 | [01:00:00] | ✅ No roles and permissions in this version | Confirmed |
| 23 | [01:05:00] | ✅ Charge at approval; prescription sent only after payment succeeds | Confirmed |
| 24 | [01:10:00] | ✅ Next call Mon 2026-11-02, 9:00 AM ET; Mon/Thu cadence | Confirmed |
| 25 | [00:00:00] | Stripe as payment gateway | Pending Review (A2) |
| 26 | [00:30:00] | 2FA mandatory (optional toggle removed) | Pending Review (client did not respond — O5) |
| 27 | [00:35:00] | Work-note add-on price | Pending Review (client — A8) |
| 28 | [01:05:00] | Pharmacy stock-out / rejection handling via fax into the chart | Pending Review (client — A15) |
| 29 | [01:10:00] | One-click provider refund for rare cases | Pending Review (client — A14) |

---

## Action Items

| # | Timestamp | Action Item | Owner | Deadline | Status |
|---|-----------|-------------|-------|----------|--------|
| A1 | [00:00:00] | Research ScriptSure and show a demo/explanation of how it fits the application flow | Pranali Tanpure (with Thinkitive team) | Next call ("maybe in the next call") — 2026-11-02 | Open |
| A2 | [00:00:00] | Check Stripe's restrictions for telemedicine; confirm Stripe or propose an alternative | Pranali Tanpure (with Thinkitive team) | Next call — 2026-11-02 | Open |
| A3 | [00:10:00 / 00:30:00] | Add address capture before payment, after the visit is verified | Shubham Patil (design; committed by Rushabh Deshmukh) | Not stated | Open |
| A4 | [00:20:00] | Add the one-week message lock and the in-person-care disclaimer on the messages screen | Shubham Patil (design; stated by Pranali Tanpure) | Not stated | Open |
| A5 | [00:20:00] | Add consent-form placeholders (checkbox links) before payment | Thinkitive design (stated by Pranali Tanpure) | Not stated | Open |
| A6 | [00:20:00] | Send the consent/legal forms once the lawyers complete them | Erica Perez | Not stated | Open |
| A7 | [00:35:00] | Add the work-note add-on option (end of visit, dates requested) to the design | Pranali Tanpure / Shubham Patil | Not stated | Open |
| A8 | [00:35:00] | Decide the work-note add-on price | Erica Perez | Not stated | Open |
| A9 | [00:30:00] | Remove the optional 2FA toggle from account settings (2FA mandatory) | Shubham Patil | Not stated | Open |
| A10 | [00:45:00] | Add this call's changes and re-email the prototype link | Shubham Patil | Not stated | Open |
| A11 | [00:50:00 / 01:00:00] | Remove the visit-queue KPIs and the roles & permissions section from the provider portal design | Shubham Patil | Not stated | Open |
| A12 | [01:00:00] | Confirm internally whether hard-stop / red-flag logic is configurable in the portal or needs a code change (10-26 statement vs this design) | Pranali Tanpure / Rushabh Deshmukh | Not stated | Open — *suggested, not stated in call* |
| A13 | [00:30:00 / 01:00:00] | Review the prototype link in detail and email content/design feedback | Erica Perez | Not stated | Open |
| A14 | [01:10:00] | Define how refunds should work | Erica Perez | Not stated | Open |
| A15 | [01:05:00] | Define how pharmacies report stock-outs/rejections (fax, chart pharmacy section) | Erica Perez | Not stated | Open |
| A16 | [01:10:00] | Email Erica the list of items she is to provide | Pranali Tanpure | After this call (2026-10-29) | Open |
| A17 | [01:10:00] | Schedule the next call — Monday 2026-11-02, 9:00 AM ET, 1 hour | Pranali Tanpure | 2026-11-02 | Open |
| A18 | — | Update prototype with the 10-26 changes; still to show: provider-side card entry and rejection flow | Rushabh Deshmukh | 2026-10-29 | Carried forward (2026-10-26 #A2) — In progress |
| A19 | — | Decide the new name for the "Prescription Refill" section | Erica Perez | Not stated | Carried forward (2026-10-26 #A3) — In progress |
| A20 | — | Two-condition questionnaire feasibility (per-condition referral/payment, reduced price) | Rushabh Deshmukh (with Thinkitive team) | Not stated | Carried forward (2026-10-26 #A4) |
| A21 | — | Design thoughts on two treatment plans together / prefilled forms | Shubham Patil | 2026-10-27 | Carried forward (2026-10-26 #A5) |
| A22 | — | Design the Phase 1 backend so Phase 3 can be added later | Thinkitive dev team | Ongoing | Carried forward (2026-10-26 #A6) |
| A23 | — | Send the updated condition sheet (states, pregnancy red flags, questions/flags) | Erica Perez | "This weekend" (by 2026-11-01) | Carried forward (2026-10-26 #A7) — Not started |
| A24 | — | Review messaging templates / add per-condition message sets | Erica Perez | Not stated | Carried forward (2026-10-26 #A8) |
| A25 | — | Email Erica the tech stack (Java + Spring Boot) | Pranali Tanpure | Not stated | Carried forward (2026-10-26 #A9) |
| A26 | — | Reconfirm remaining 10-26 open items: O3 drop-off capture, O4 rejection SMS wording, O7 two-condition price, O8 cap 2 vs 3, O11 customizable replies, refill "rest same as acute" | Rushabh Deshmukh | Next call — 2026-11-02 | Carried forward (2026-10-26 #A11) — In progress |
| A27 | — | Assess impact of the provider view of non-approved answers / answer changes | Rushabh Deshmukh (with Thinkitive team) | Not stated | Carried forward (2026-10-26 #A12) |
| A28 | — | Research the identity verification method (current: ID + selfie) | Erica Perez | Not stated | Carried forward (2026-10-26 #A13) |
| A29 | — | Draft follow-up questions for returning acute patients | Erica Perez | Not stated | Carried forward (2026-10-26 #A14) |

---

## Open Items / Parking Lot

| # | Item | Notes |
|---|------|-------|
| O1 | Stripe for telemedicine | Erica: Stripe may be strict for telemedicine [00:00:00]. Thinkitive to verify; decision on the next call (A2). |
| O2 | Messaging one-week window — start point | 2026-10-26: 7 days counted from visit **approval**. 2026-10-29: messaging opens at **submission** of payment + questionnaire, "up to one week" [00:15:00]; Pranali's example counts one week after the visit is **completed** [00:15:00]. Confirm which event starts the 7 days. |
| O3 | Sequence of card capture, address, charge and ID | The design collects ID and the card (saved, not charged) [00:10:00 – 00:15:00]. Address is now collected before the card step, after verification [00:10:00]. Charge happens at approval [01:05:00]. 2026-10-26: ID and payment requested "only for when they are approved". Confirm the final order of screens. |
| O4 | Age hard stop on return visits | Erica: age re-asked only if the patient was under 18 when they started and has since turned 18 [00:30:00]. On 2026-10-26, under-18 visitors were hard-stopped with no data stored, so it is unclear how an under-18 patient would have an earlier visit. Confirm. |
| O5 | 2FA mandatory | Shubham: 2FA "will not be optional" [00:30:00]; Erica did not respond. Confirm with the client and the method (SMS/email/app). |
| O6 | Work-note details | Price of the add-on ("like \$15" was an example); "backdating up to three days" vs "a total of like 5 days for the visit" — confirm both limits; the standalone visit follows `ecura-work-note.html`. |
| O7 | Device location for referral and pharmacy lists | Both use the patient's current device location [00:40:00, 01:05:00]. Not discussed: the fallback if the patient denies location access, and the data source for urgent cares and pharmacies (map provider / ScriptSure pharmacy directory). |
| O8 | Pharmacy stock-out / rejection workflow | Fax number on the prescription; pharmacy faxes Erica; fax into a chart pharmacy section; alternative options for pharmacists considered too complicated — client still deciding (A15). |
| O9 | Configurable hard-stop / red-flag logic | 2026-10-26 (Pranali): changes need a code change and a deployment. 2026-10-29 design: per-answer hard stop / red / yellow / green flags and state rules editable and publishable in Configuration. Confirm the scope before the client relies on it (A12). |
| O10 | Review hours | "7:00 a.m. to 1:00 a.m." shown as an example [01:00:00] — confirm Erica's actual review hours and what patients see. |
| O11 | Consent forms | Legal forms pending from Erica's lawyers (A6); placeholders until then. |
| O12 | Refund process | Rare post-approval refunds via a provider button — client to define (A14). |
| — | Carried forward from 2026-10-26 | O3 drop-off follow-up vs no data on hard stop; O4 rejection SMS wording; O5 identity method may change; O6 follow-up questionnaire for returning acute patients; O7 two-condition price; O8 cap 2 vs 3 conditions; O11 customizable provider replies. **Resolved this call:** O1 questionnaire location (design walkthrough), O2 2×/year limit = bridge refills, O9 charge timing (collection order remains — new O3), O10 one week. |

---

## Next Steps

- Thinkitive adds this call's changes to the prototype and re-emails the link. Erica reviews it and sends feedback by email.
- Thinkitive researches ScriptSure (demo) and verifies Stripe for telemedicine before the next call.
- Pranali emails Erica the list of items she is to provide: consent forms, condition data, work-note price, refill section name, refund and pharmacy-issue handling.
- Next call: **Monday 2026-11-02, 9:00 AM Eastern / 19:30 IST (1 hour)**. Mondays and Thursdays from then on.

---

*Generated by MOM Agent (Recorder) | 2026-10-30*
