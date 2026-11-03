# Minutes of Meeting (MOM)

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Session:** Discovery – Updated Design Walkthrough, Refunds, Payment, ScriptSure Pharmacy/Medication, User Roles and Discovery Closure
**Date:** 2026-11-02 (19:28 IST — the Monday 9:00 AM Eastern call agreed on 2026-10-29)
**Duration:** 01:09:29
**Participants:** (Thinkitive roles from project-context.md)
- Erica Perez (Client — Dr. Erica Perez, DO, Ecura Health)
- Shubham Patil (Thinkitive — Design; opened the call and presented the prototype)
- Pranali Tanpure (Thinkitive — Project Manager)
- Rushabh Deshmukh (Thinkitive — BA / PRD owner)
- Priyanka Sarode (Thinkitive — asked the ScriptSure / NDC questions; role not listed in project-context.md)
- Tushar Bhadane (Thinkitive — QA/SDET; no questions)
- Shivraj Ahirekar (Thinkitive — attended, did not speak; role not listed)
- Manish Mohdure (Thinkitive — QA), Nilesh Chavare (Thinkitive — FE) — attended, did not speak
- Pooja Wagh, Vishal Kamble (Thinkitive — attended, did not speak; roles not listed in project-context.md)

**Meeting Type:** Discovery / Design Review and Requirement Clarification (final discovery call)
**Sources:** Google Doc transcript "Discovery call : Telehealth platform development - 2026/11/02 19:28 IST – Transcript" (https://docs.google.com/document/d/1g9MzfpqybS7qf3MQU1Qywm3YSBAQ2AGHq14XNq63PQ4/edit). Transcript coverage 726/726 lines (100%). The prototype and Erica's autoresponder document were shown on screen and are not in `project-docs/`.
**Timestamps:** The transcript has only 5-minute markers. `[HH:MM:SS]` is the start of the 5-minute block where the point was discussed.
**Google Doc:** https://docs.google.com/document/d/1LVnijke7MenzgnBNN-ZeuwmJdpxxTpMUmp2a3KAcSm8/edit?tab=t.64tqxhmoh3qg (Doc "MOM", tab "02/11/2026" — published 2026-11-03)
**Version:** 1.0

---

## Executive Summary

Shubham showed the prototype with the changes Erica had sent by email. These covered:
- the website layout and the Get Treatment Now popup
- progress bars
- drug and allergy cards, and a single-choice pill or liquid preference
- a clarification-pending step
- a patient refund request, plus a refund section in the provider queue
- payment-decline handling and a work/school-note question during intake
- provider badges, an analytics dashboard, an audit log and an after-hours warning

Erica accepted all of these. She also settled these rules:
- **Refunds:** full amount only, raised within **48 hours** of approval, for a duplicate visit or a prescription not received at the pharmacy
- **Prescriptions:** never printable by the patient. A pharmacy change is a request before she submits; after that, the pharmacy handles the transfer
- **Failed payment:** no prescription is sent, and the patient gets an alert. The patient can update the card for her to charge, or pay from the portal
- **Age:** the under-18 yes/no question becomes **date of birth**, stored for return visits
- **Pharmacies:** nearby pharmacies registered with ScriptSure, about 5–10 miles from the patient's current location, falling back to the home address
- **Medications:** only Erica's list, with NDC IDs to follow. No controlled medications

Two scope changes were made:
- **User management is now in Phase 1**, with three roles: Super Admin (Erica), Physician and Staff. This reverses the 2026-10-29 decision.
- Erica proposed that a provider may approve a red-flag visit in rare cases, after the patient messages about a genuine mistake. This is a possible option only.

Stripe is still Erica's first choice for payments. She will make the final decision.

Thinkitive concluded discovery. The next call, **Thursday 2026-11-05, 9:00 AM ET**, will cover the delivery timeline, which Erica needs for her lawyers and her malpractice insurer.

---

## Agenda

**Agenda source:** Stated by host Shubham Patil `[00:00:00]` — "in the today's call the agenda will be like we have updated the designs uh from our part and uh also like the changes that you uh suggested us uh through mail uh we have changed uh the prototype… some part we also need to clarify from your side uh regarding other modules."

| # | Agenda Item (Planned) | Covered | Discussion Ref |
|---|-----------------------|---------|----------------|
| 1 | Show the updated designs, including the changes Erica requested by email | Covered | Discussion #1–#8 [00:00:00 – 00:25:00] |
| 2 | Clarify open points on other modules | Covered | Discussion #4–#5, #9–#14 [00:05:00 – 01:00:00] |

**Topics discussed outside the agenda:** Discovery closure, the project timeline and the next call → Discussion #15.

---

## Review of Previous Minutes

**Previous MOM:** `MOM-2026-10-29-integrations-and-design-flow-review.md` (2026-10-29) — Google Doc https://docs.google.com/document/d/1LVnijke7MenzgnBNN-ZeuwmJdpxxTpMUmp2a3KAcSm8/edit?tab=t.aafx382nluqj
**Approval:** Not discussed in this meeting
**Corrections to previous minutes:** None

### Previous Action Items Status

| # | From MOM (Date) | Action Item | Owner | Original Deadline | Status | Evidence |
|---|-----------------|-------------|-------|-------------------|--------|----------|
| 1 | 2026-10-29 #A1 | Research ScriptSure and demo how it fits the flow | Pranali Tanpure | 2026-11-02 | In progress — carried forward | [00:30:00] "we are going to do the integration with scripture… We are still working around that flow". No demo shown |
| 2 | 2026-10-29 #A2 | Check Stripe for telemedicine; confirm Stripe or propose an alternative | Pranali Tanpure | 2026-11-02 | Done — final choice now with Erica (A3) | [00:30:00] "stripe was also a good option… I have sent you some options… square uh card connect stacks" |
| 3 | 2026-10-29 #A3 | Add address capture before payment, after verification | Shubham Patil | Not stated | Not discussed — status unknown, carried forward | — |
| 4 | 2026-10-29 #A4 | One-week message lock + in-person disclaimer | Shubham Patil | Not stated | Not discussed — status unknown, carried forward | — |
| 5 | 2026-10-29 #A5 | Consent-form placeholders before payment | Thinkitive design | Not stated | Not discussed — status unknown, carried forward | — |
| 6 | 2026-10-29 #A6 | Send consent/legal forms | Erica Perez | Not stated | Not discussed — status unknown, carried forward | — |
| 7 | 2026-10-29 #A7 | Add the work-note add-on option to the design | Pranali Tanpure / Shubham Patil | Not stated | Done | [00:15:00] "Do you need work or school note with your prescription…" — Erica: "Yep, that's perfect." |
| 8 | 2026-10-29 #A8 | Decide the work-note add-on price | Erica Perez | Not stated | Not discussed — status unknown, carried forward | [00:15:00] design text only: "whatever the… additional charge will be there that will be mentioned" |
| 9 | 2026-10-29 #A9 | Remove the optional 2FA toggle | Shubham Patil | Not stated | Not discussed — status unknown, carried forward | — |
| 10 | 2026-10-29 #A10 | Add the 10-29 changes and re-email the prototype link | Shubham Patil | Not stated | In progress — carried forward | [00:00:00 – 00:25:00] changes shown. Medication card "doesn't reflect it yet but… after this call itself we'll update that"; "I'll share you the email" [00:25:00] |
| 11 | 2026-10-29 #A11 | Remove the visit-queue KPIs and the roles & permissions section | Shubham Patil | Not stated | Roles & permissions part **Dropped** (superseded: user management is now in Phase 1, [00:45:00 – 01:00:00]). KPI part not discussed — carried forward | [00:45:00] "Um in this phase. Yeah." |
| 12 | 2026-10-29 #A12 | Confirm internally whether hard-stop / red-flag logic is configurable | Pranali Tanpure / Rushabh Deshmukh | Not stated | Not discussed — status unknown, carried forward | — |
| 13 | 2026-10-29 #A13 | Erica reviews the prototype link and emails feedback | Erica Perez | Not stated | Done | [00:00:00] "the changes that you uh suggested us uh through mail uh we have changed"; [00:20:00] "in the recent email response which you have provided uh the third point" |
| 14 | 2026-10-29 #A14 | Define how refunds should work | Erica Perez | Not stated | In progress — carried forward | [00:10:00] full amount, 48-hour window, qualifying reasons agreed; partial refunds and other scenarios: "I will look into that" |
| 15 | 2026-10-29 #A15 | Define how pharmacies report stock-outs / rejections | Erica Perez | Not stated | Not discussed — status unknown, carried forward | Medication not at pharmacy was named only as a refund reason [00:10:00] |
| 16 | 2026-10-29 #A16 | Email Erica the list of items she is to provide | Pranali Tanpure | 2026-10-29 | Not discussed — status unknown, carried forward | An email exchange is referred to ("in recent mail you added a point") [00:45:00], but the list itself is not mentioned |
| 17 | 2026-10-29 #A17 | Schedule the next call — Mon 2026-11-02, 9:00 AM ET | Pranali Tanpure | 2026-11-02 | Done | This call, 2026-11-02 19:28 IST |
| 18 | 2026-10-29 #A18 (10-26 #A2) | Prototype: provider-side card entry and rejection flow | Rushabh Deshmukh | 2026-10-29 | In progress — carried forward | [00:15:00] patient-side decline modal shown. Provider-side card charge discussed, not shown |
| 19 | 2026-10-29 #A19 | New name for "Prescription Refill" | Erica Perez | Not stated | Not discussed — status unknown, carried forward | — |
| 20 | 2026-10-29 #A20 | Two-condition questionnaire feasibility | Rushabh Deshmukh | Not stated | Not discussed — status unknown, carried forward | — |
| 21 | 2026-10-29 #A21 | Design thoughts on two treatment plans / prefilled forms | Shubham Patil | 2026-10-27 | Not discussed — status unknown, carried forward | — |
| 22 | 2026-10-29 #A22 | Phase 1 backend designed for Phase 3 | Thinkitive dev team | Ongoing | Not discussed — status unknown, carried forward | — |
| 23 | 2026-10-29 #A23 | Send the updated condition sheet | Erica Perez | By 2026-11-01 | In progress — carried forward | [00:35:00] "I'm working on the document now… I should have that done this week"; [01:05:00] "I will try to take care of that. Yes. today." |
| 24 | 2026-10-29 #A24 | Review messaging templates / per-condition message sets | Erica Perez | Not stated | In progress — carried forward | [00:45:00 – 00:55:00] Erica showed her autoresponder template document; she will share it (A6) |
| 25 | 2026-10-29 #A25 | Email the tech stack (Java + Spring Boot) | Pranali Tanpure | Not stated | Not discussed — status unknown, carried forward | — |
| 26 | 2026-10-29 #A26 | Reconfirm remaining 10-26 open items | Rushabh Deshmukh | 2026-11-02 | Not discussed — status unknown, carried forward | — |
| 27 | 2026-10-29 #A27 | Impact of provider view of non-approved answers | Rushabh Deshmukh | Not stated | Not discussed — status unknown, carried forward | — |
| 28 | 2026-10-29 #A28 | Research the identity verification method | Erica Perez | Not stated | Not discussed — status unknown, carried forward | — |
| 29 | 2026-10-29 #A29 | Draft follow-up questions for returning acute patients | Erica Perez | Not stated | Not discussed — status unknown, carried forward | Return-visit hard stops discussed (Discussion #9), not follow-up questions |

---

## Discussion Summary

### 1. Website, Get Treatment Now and Questionnaire Updates [00:00:00]

- The website layout was updated to the pattern Erica requested.
- **Get Treatment Now**: the new-visit view now lists a refill section, along with the new-visit options. Chronic conditions are at the bottom.
- **Progress bar** (UTI example): the top progress bar and the step count change with the selected condition. The questionnaire has its own progress bar.
- **Drug and allergy** section: uses the card layout Erica asked for. Erica: "That's good. Thank you."
- **Medication history / current medication**: Erica asked for the same card layout there. Shubham: already updated, but "doesn't reflect it yet… after this call itself we'll update that." This is the only design change still pending [00:25:00].
- **Treatment preference**: Erica checked that pill and liquid cannot both be selected. They use radio buttons, so only one can be chosen. Erica: "Okay, perfect."

**Decision:**
- ✅ Updated website, Get Treatment Now, progress bars, drug/allergy cards and single-choice treatment preference accepted [00:00:00]
- ✅ Medication history and current medication to use the same card layout [00:00:00]

---

### 2. Clarification Pending [00:05:00]

- **Clarification pending**: when the provider sends questions, a new step is added to the patient's stepper ("question one of three"). The patient types each reply, clicks Next, and the replies are sent.
- **Provider side**: from the visit queue, the provider clicks **Request clarification** and picks a preset question or writes a custom one. The visit shows "clarification requested" (top right). Erica: "that's perfect. Thank you."

**Decision:**
- ✅ Clarification flow (provider picks preset/custom questions → patient answers in a new step) accepted [00:05:00]

---

### 3. Refunds — Patient Request, Provider Review, Full Amount, 48 Hours [00:05:00 – 00:10:00]

- **Patient portal**: the visit has a **Request refund** button, or the patient can message instead. The patient selects a reason, adds details and submits.
- **Provider portal**: the visit queue has a **Refund** section (requested, refunded, declined). The provider checks the details, then approves or declines. When declining, the provider can message the patient. Erica: "Yes, it looks good."
- **Partial refunds** (Pranali): "right now… for the full amount is is fine." The patient is "paying for… the prescription", so no prescription means a full refund. Erica will think about cases where a partial refund is needed.
- **Refund window** (Pranali): Erica: "ideally they should have the prescription within 24 hours… at max, let's do like 48 hours." Being unhappy with the medication, or wanting it changed, is a message, not a refund.
  - Pranali: show the refund option for 48 hours after the visit is approved, then hide it. Erica: "Yep. Yep. That's perfect."
- **Qualifying reasons** (Shubham): the current reasons are correct: **duplicate visit** and **prescription / medication not received at the pharmacy**. Complaints about the medication do not qualify. Erica will write down any other scenarios and send them.

**Decision:**
- ✅ Patient-initiated refund request; provider approves or declines (with message) from a refund section in the visit queue [00:05:00]
- ✅ Refunds are for the full amount for now [00:10:00]
- ✅ Refund option visible for 48 hours after visit approval, then hidden [00:10:00]
- ✅ Refund reasons: duplicate visit, prescription not received at the pharmacy; dissatisfaction with the medication is not a refund reason [00:10:00]

---

### 4. Payment Step, Decline Handling and Prescription Release [00:10:00 – 00:15:00]

- Shubham: "if a person is… filling up all the card details… before submitting the questionnaire and filling up the request that payment uh option we have removed." After Erica approves and the payment is received, the patient lands on the home screen and sees the prescription. Erica: "All right, perfect."
  - *The transcript does not say clearly what was removed. The intake flow later in this call still collects the card (Discussion #6). See O3.*
- **Payment decline / card issue**: a modal is shown to the patient straight away, where they can change the payment method.
- Shubham confirmed the flow: questionnaire submitted → Erica approves → payment succeeds → prescription sent to the pharmacy and shown in the portal → patient collects it. Erica: "That is correct."
- **Failed payment**: no prescription is sent to the pharmacy or the patient. Erica: "the patient should get some type of alert of why the prescription wasn't sent… your payment failed… please update… your payment method."
- **Recovery** (Pranali), two options:
  1. The patient adds a new card in the portal, and the provider runs the payment from the provider portal.
  2. The patient changes the payment method and pays from the patient portal. The provider is notified, then proceeds with the prescription.
  - Erica: "Yep. Yep. Absolutely. Yes."

**Decision:**
- ✅ Prescription is sent only after a successful payment; if the payment fails, nothing is sent [00:15:00]
- ✅ A failed payment triggers a patient alert explaining that the prescription was not sent and asking them to update the payment method [00:15:00]
- ✅ After a decline, either the provider charges the updated card, or the patient pays from the portal and the provider is notified [00:15:00]

---

### 5. Prescription Printing and Pharmacy Change [00:15:00]

- Pranali asked whether a patient can download the prescription and take it to another pharmacy. Erica: "No, no… a lot of the states want it only e-prescribed and not… a print out… we can't give patients that option to print it out."
- **Pharmacy change**: the patient requests it through the website (portal).
  - Before Erica submits the prescription: she can change it.
  - After she submits it: it becomes a pharmacy issue, and the patient asks the pharmacy to transfer it.

**Decision:**
- ✅ Patients cannot print or download the prescription itself; e-prescription only [00:15:00]
- ✅ Pharmacy change is a patient request in the portal, honoured only before Erica submits the prescription; afterwards the patient contacts the pharmacy for a transfer [00:15:00]

---

### 6. Work / School Note in the Intake Flow [00:15:00 – 00:25:00]

- First-time intake now asks "Do you need work or school note with your prescription?" with options **work note**, **school note** (each shows its additional charge) or **no**. A date range is picked for the note.
- The total updates (example shown: **$54.99**), and the patient enters the card details. The waiting screen follows. Erica: "Yep, that's perfect."
- Pranali asked whether the provider side for adding the note was shown. Shubham: "Yes, that is done" [00:25:00].
  - Later Pranali said the provider flow (view the request, write the note, patient views and downloads it) had not been shown. Shubham: "let me check" [00:30:00]. It was not shown in this call.

**Decision:**
- ✅ Work/school note is offered as a question during intake, with its charge and date range, added to the visit total [00:15:00]

---

### 7. Provider Portal — Badges, Analytics Dashboard, Audit Log [00:15:00 – 00:20:00]

- New **badges** in the queue columns, e.g., "clarification received".
- **Analytics dashboard**:
  - date range (today, 7 days, 90 days)
  - KPIs: visits submitted, total revenue, approval rate, and outcome percentages (approved, referred at intake, referred by physician, declined, cancelled)
  - revenue by visit type (acute, chronic, work or school note)
  - top conditions, with a revenue / visit-count switch
  - visits by state
  - message stats (auto-sent replies, sent for physician review, needing a reply, patient messages)
  - Erica: "No, that looks really good."
- **Audit log** (added recently): all, case actions, billing and refund, configuration, record access. The data is still being verified internally. Erica: "Okay."

**Decision:**
- ✅ Analytics dashboard KPIs and filters accepted as shown [00:20:00]
- ✅ Audit log categories accepted (data under internal verification) [00:20:00]

---

### 8. After-Hours Warning [00:20:00 – 00:25:00]

- Shubham asked about the third point of Erica's recent email: a warning when a patient fills out the questionnaire after hours. Erica: after hours means outside her working hours.
  - Patients can still complete the questionnaire. The warning tells them the provider will review it during clinic time.
- Shubham showed the warning: "you are starting this visit outside the review hours… the physician review time is…". Erica: "Yep. That's perfect… Just like that."

**Decision:**
- ✅ Short after-hours warning on the intake when a visit is started outside review hours; questionnaire stays available [00:25:00]

---

### 9. Red-Flag Visits and Return-Visit Age (Date of Birth) [00:25:00 – 00:30:00]

- **Red flags** (Shubham asked whether Erica can approve red-flag patients): "No… Once they have a red flag… the system declines their visit… they can't proceed." The visit stays in the system, and she can see why it was declined.
  - Erica then opened a limited exception. If a patient messages that they made a **genuine mistake**, "if there is an option for me as the provider to… take a red flag visit and approve it, then that's fine… but that's like a very limited option… something we could probably look at… and consider." She will not review every red-flag visit herself.
  - Shubham: the only route is the patient messaging; otherwise the system declines automatically. Erica: "exactly."
- **Date of birth instead of the under-18 question** (Erica's request): replace "are you under 18, yes/no" with the patient's **actual date of birth**. The system works out 18+ and stores it, so returning patients are not asked again. **For returning patients only the state question comes back.** Shubham: "it can be… configured like that." Erica: "Yes, that looks good."

**Decision:**
- ✅ A red flag automatically declines the visit; the visit stays visible to the provider [00:25:00]
- ✅ Age hard stop uses the date of birth, stored and not re-asked; only the state is re-asked on return visits [00:30:00]
- ⏳ Provider option to approve a red-flag visit after a patient's genuine-mistake message — "very limited option", to be considered [00:25:00]

---

### 10. Payment Gateway — Stripe vs Alternatives [00:30:00]

- Pranali shared the alternatives in the chat: **Square, CardConnect, Stax** (spoken "stacks"), and one more she will send. Erica may also suggest another.
  - Thinkitive considers Stripe a good option and has used it for other telemedicine clients.
- Erica: "Stripe is still my first choice," but she will look at the others as a backup "if Stripe doesn't like follow through."
- Pranali asked for Erica's research findings on Stripe. Erica will email them.
- Pranali: the payment vendor decision is "the most important one" [01:00:00].

**Decision:**
- ⏳ Stripe is the client's first choice; final payment vendor to be confirmed by Erica [00:30:00]

---

### 11. ScriptSure — Pharmacy Lookup [00:30:00 – 00:40:00]

- Thinkitive will fetch the **pharmacies registered with ScriptSure** near the patient and show them in the patient portal. Only ScriptSure-registered pharmacies appear.
- Erica: use the patient's **current location** (geolocation), because patients are often at work. "If we can't… do like a geolocation… then yeah we could fall back on… their home address."
  - Pranali: Google Maps APIs for the current location, plus an option to enter a different address, which refreshes the list. Erica: "Yep. Perfect. Yes, exactly."
- **No partnered pharmacies**: the patient picks their preferred pharmacy near them.
- **Distance** (Priyanka): pharmacies "within like… 5 10 mile radius", not just the patient's city. **Mail-order pharmacies** do not depend on location.

**Decision:**
- ✅ Pharmacy list = ScriptSure-registered pharmacies near the patient's current location (Google Maps), with a different-address option; fallback to home address if geolocation is unavailable [00:35:00]
- ✅ No partner pharmacies; patient chooses; local list within roughly 5–10 miles; mail-order offered regardless of location [00:40:00]

---

### 12. Medication List, Pregnancy Gray-Out, Controlled Medications, NDC IDs [00:35:00 – 00:45:00]

- Pranali proposed fetching the medication list from ScriptSure and mapping it to conditions, with pregnancy-based gray-out. She asked how new ScriptSure medications should be handled.
- Erica: use **only the medications she listed** per condition in the document. Anything else is left out on purpose, e.g., she prescribes only **topical** acne treatment, not oral, through the platform.
  - Pranali: "we do not need to fetch the medication list from the scripture. We will use your list." Erica: "Yes. Yes. Exactly."
- **Pregnancy gray-out**: Erica has the gray-out list only in the UTI HTML, not in the document. She will add it while updating the forms, "this week".
- The list is in the **CIF (condition intake form)** document: medication and dose per condition. Directions are in the questionnaire.
- **Controlled medications** (Priyanka): "no control medications… antibiotics… topical medication." No EPCS / ID.me identity proofing is needed. Erica: "that's why I'm not doing any control medications."
- **NDC IDs** (Priyanka): needed to link Erica's list to ScriptSure medications. Erica does not have them and has "never been asked that before". She will find them and add them to the document.

**Decision:**
- ✅ Medication list = Erica's per-condition list from the CIF document, not the live ScriptSure catalogue [00:40:00]
- ✅ No controlled medications in the platform (no EPCS / ID.me needed) [00:45:00]
- ✅ Each medication is linked to ScriptSure by NDC ID, supplied by Erica [00:45:00]

---

### 13. User Management and Roles — Now in Phase 1 [00:45:00 – 01:00:00]

- Pranali: Erica's email mentioned adding staff later. Should user management be in this phase? Erica: "Yes, that would be ideal… Um in this phase." She will work alone at first, but wants to add staff quickly "if things pick up."
- **Roles** (Rushabh), as Erica described them:
  - **Staff**: patient information (e.g., to contact the pharmacy), but "probably shouldn't have access to like questioners."
  - **Physician** (another clinician): the same as Erica, with access to the questionnaire and messaging. Cannot modify questionnaires or see analytics or the ledger.
  - Erica will think about whether anyone else needs access.
- Pranali proposed three roles: **Super Admin** (all configuration and settings — Erica), **Physician** (clinical data) and **Staff**. Erica: "Yep. Exactly. That would be perfect."
- Erica will write up the roles and permissions and send them.

**Decision:**
- ✅ User management (add users with roles) is in Phase 1 [00:45:00]
- ✅ Three roles: Super Admin (Erica), Physician, Staff; permissions per Erica's write-up [01:00:00]

---

### 14. Autoresponder Messages [00:45:00 – 00:55:00]

- Erica's email asked "can I create my own templates for the autoresponder". Thinkitive asked what the autoresponder is, and Erica showed the messages HTML and her autoresponder document.
- The patient picks a preset question. Some common questions get an **automatic templated reply** with variables filled in.
  - **"My prescription hasn't arrived at the pharmacy"**, visit submitted **less than 4 hours** ago: auto-reply with the patient's name, the selected pharmacy, the approval time and the reference number, if there is one. The rest is generic. **More than 4 hours**: "that becomes unusual" and the message goes to Erica.
  - **"Not feeling better," less than 24 hours**: auto-reply with the patient's name and medication ("this is completely normal… antibiotics typically take… 48 hours").
  - **Side effects** (e.g., orange/red urine with pyridium, spoken "pydium"): no auto-reply. Erica answers from her own template.
- "Although they get an auto response, it still gets escalated to the physician."
- Pranali believes the document has not been shared. Erica will email it. *(Note: `project-docs/client-documents/` holds "Ecura Health — New Auto-Response Templates.pdf" and "Corrections to the Auto-Response Template Library", dated 2026-10-29. Compare them with what Erica sends.)*

**Decision:**
- ✅ Preset patient questions with variable-filled auto-replies per Erica's template document; side effects and >4-hour cases go to the physician [00:50:00]

---

### 15. Client Deliverables, Discovery Closure, Timeline and Next Call [00:55:00 – 01:09:29]

- **Work/school note template**: Erica has a sample PDF of the downloaded note and will send it.
- **Pranali's list for Erica**: the medication list (with NDC IDs), the work/school note template, and the payment vendor ("the most important one"). Erica: "I will work on that um today."
- Pranali also asked for any other documents like the autoresponder one "today or tomorrow".
- **Discovery closed**: Erica: "I think we have the general features um implemented… I don't think there's anything else." Pranali: "we can conclude the discovery here". Follow-up questions go to weekly calls and email.
- **Timeline**: Erica needs a completion timeline for her **lawyers and malpractice insurance**. Rushabh asked her to send the updated document early, because the timeline depends on it. Erica: "today".
  - The timeline will be discussed on the next call.
- Pranali: once the remaining requirements arrive, Thinkitive will draft user stories and "start development immediately after the Tuesday's call". *(The call agreed is Thursday — see O11.)*
- **Next call**: Erica offered **Thursday, 9:00 AM Eastern, 1 hour** (2026-11-05, 19:30 IST). Rushabh: the timeline will be finalised then.

**Decision:**
- ✅ Discovery concluded; follow-ups by email and weekly calls [01:05:00]
- ✅ Next call Thursday 2026-11-05, 9:00 AM ET (1 hour) — timeline discussion [01:05:00]

---

## Feature Change Tracking

| # | Feature | Classification | Earlier Agreement (Date) | Latest Client Requirement (Date @ Timestamp) | What Changed | Status | Linked Action / CR |
|---|---------|----------------|--------------------------|----------------------------------------------|--------------|--------|--------------------|
| 1 | Roles and permissions / user management | Superseded | One physician user; "No roles and permissions in this version" (2026-10-29 @ 00:00:00, 01:00:00) | "Um in this phase" — Super Admin, Physician, Staff: "That would be perfect" (2026-11-02 @ 00:45:00, 01:00:00) | Out of Phase 1 → in Phase 1 with three roles | Confirmed in meeting [01:00:00] — impact not yet assessed | A7, A8, CR |
| 2 | Refunds | Modified | Provider one-click refund for rare post-approval cases — client to define (2026-10-29 @ 01:10:00) | Patient requests refund in the portal; provider approves/declines; full amount; within 48 h of approval; duplicate visit / not received at pharmacy (2026-11-02 @ 00:05:00 – 00:10:00) | Provider-initiated → patient-initiated request + provider review; window and reasons set | Confirmed in meeting [00:10:00]; partial refunds and other reasons pending client | A9 |
| 3 | Age hard stop | Modified | Under-18 yes/no hard stop; age not repeated unless since turned 18 (2026-10-29 @ 00:30:00) | "we have the actual date of birth that they input… the system will determine if they're 18" (2026-11-02 @ 00:25:00 – 00:30:00) | Yes/no question → date of birth stored and evaluated by the system | Confirmed in meeting [00:30:00] — impact not yet assessed | A11, O4 |
| 4 | Red-flag visit override | New | Red flag → referral/decline; no provider override recorded (2026-08-26; 2026-10-26) | "if there is an option for me as the provider to… take a red flag visit and approve it, then that's fine… very limited option" (2026-11-02 @ 00:25:00) | Possible provider override after a patient's genuine-mistake message | Proposed — pending client confirmation / impact assessment | A12, O2 |
| 5 | Medication source | Clarified | Erica can add medications in Configuration (2026-10-29 @ 00:55:00); ScriptSure integration (2026-10-29) | Use only Erica's CIF list, not the ScriptSure catalogue; link by NDC ID (2026-11-02 @ 00:40:00 – 00:45:00) | No change — source and linkage detailed | — | A4, A5 |
| 6 | Controlled medications | New | No earlier record | "no control medications" (2026-11-02 @ 00:40:00) | Scope boundary stated (no EPCS / ID.me) | Confirmed in meeting [00:45:00] | — |
| 7 | Pharmacy selection | Clarified | Map lookup at current location, unfiltered, other-area search (2026-10-29 @ 01:05:00) | ScriptSure-registered pharmacies near current location (Google Maps); home-address fallback; ~5–10 miles; mail order; no partners (2026-11-02 @ 00:35:00 – 00:40:00) | No change in intent — data source, fallback and radius added (resolves 10-29 O7 pharmacy fallback) | — | — |
| 8 | Payment gateway | Clarified | Stripe; Erica's telemedicine concern (2026-10-29 @ 00:00:00) | "Stripe is still my first choice"; alternatives Square, CardConnect, Stax as backup (2026-11-02 @ 00:30:00) | No change — decision pending client | Proposed — pending client decision | A3, O1 |
| 9 | Payment decline / prescription release | Clarified | Charged at approval; declined → Rx not sent (2026-10-29 @ 01:05:00) | Patient alert on failure; recovery via provider charging the updated card or patient paying from the portal (2026-11-02 @ 00:15:00) | No change — failure alert and recovery paths added | — | — |
| 10 | Prescription printing / pharmacy change | New | Printable after-visit summary (2026-10-29 @ 00:15:00); no rule for the prescription itself | No printable prescription; pharmacy change by request before submission, else pharmacy transfer (2026-11-02 @ 00:15:00) | New rule | Confirmed in meeting [00:15:00] | — |
| 11 | Work / school notes | Clarified | Add-on offered at the end of a visit; price TBD (2026-10-29 @ 00:35:00) | Intake question with work/school/no options, charge shown, date range, added to total (2026-11-02 @ 00:15:00) | No change — placement in intake shown; price still open | — | A13, A20, O6 |
| 12 | Clarification flow | Clarified | Request clarification action in the provider queue (2026-10-29 @ 00:50:00) | Preset/custom questions; new patient step "question one of three"; "clarification received" badge (2026-11-02 @ 00:05:00, 00:15:00) | No change — design detail | — | — |
| 13 | Analytics dashboard | Clarified | Dashboard with charting (2025-08-28); visit-queue KPIs to be removed (2026-10-29 @ 00:50:00) | Separate analytics dashboard with date ranges and KPIs — "looks really good" (2026-11-02 @ 00:20:00) | No change — design detail | — | A22 |
| 14 | Audit log | Clarified | Audit log in provider configuration (2025-09-04 / 2026-08-26) | Categories: all, case actions, billing & refund, configuration, record access (2026-11-02 @ 00:20:00) | No change — design shown | — | — |
| 15 | After-hours warning | New | Review hours in configuration (2026-10-29 @ 01:00:00); no patient warning recorded | Warning when a visit starts outside review hours — "Just like that" (2026-11-02 @ 00:25:00) | New patient-facing message (from Erica's email) | Confirmed in meeting [00:25:00] | O8 |
| 16 | Autoresponder | Clarified | Topic-based messages, auto-responses, escalation rules (<4 h, >1 day, serious side effect) (2026-08-26) | Variable-filled templates; <4 h auto-reply, >4 h to Erica; <24 h not-improving auto-reply; side effects to Erica; still escalated (2026-11-02 @ 00:45:00 – 00:55:00) | No change — template variables and examples detailed | — | A6, O7 |
| 17 | Treatment preference | Clarified | Medication step: pick a medication or let the physician choose (2026-10-29 @ 00:10:00) | Pill / liquid single choice (radio) (2026-11-02 @ 00:00:00) | No change | — | — |
| 18 | Questionnaire card layout | Clarified | — (client email feedback) | Drug/allergy and medication history/current medication in card layout (2026-11-02 @ 00:00:00) | Design change requested by client | Confirmed in meeting [00:00:00] | A1 |

**History searched:** `outputs/mom-agent/date-mom/` (Ecura MOMs 2025-08-28 → 2026-10-29; 2026-10-09 is another client and was excluded) and `outputs/mom-agent/feature-mom/`, using a keyword search per feature. `project-docs/Existing-MoM/` covers another client. The Google Doc "MOM" tabs mirror the local date MOMs and were not re-exported. Feature MOM files were not updated in this run (Date-wise MOM only).

---

## Key Decisions Recap

| # | Timestamp | Decision | Status |
|---|-----------|----------|--------|
| 1 | [00:00:00] | ✅ Updated website, Get Treatment Now, progress bars, drug/allergy cards, single-choice treatment preference | Confirmed |
| 2 | [00:05:00] | ✅ Clarification flow (preset/custom questions → patient step) | Confirmed |
| 3 | [00:05:00] | ✅ Patient-initiated refund request; provider approves/declines in a refund section | Confirmed |
| 4 | [00:10:00] | ✅ Full-amount refunds only, for now | Confirmed |
| 5 | [00:10:00] | ✅ Refund option visible 48 hours after approval, then hidden | Confirmed |
| 6 | [00:10:00] | ✅ Refund reasons: duplicate visit, prescription not received at pharmacy | Confirmed |
| 7 | [00:15:00] | ✅ No prescription sent on failed payment; patient alerted to update the payment method | Confirmed |
| 8 | [00:15:00] | ✅ Decline recovery: provider charges the updated card, or patient pays from the portal | Confirmed |
| 9 | [00:15:00] | ✅ No printable prescription; pharmacy change only before Erica submits | Confirmed |
| 10 | [00:15:00] | ✅ Work/school note offered as an intake question with charge and date range | Confirmed |
| 11 | [00:20:00] | ✅ Analytics dashboard and audit log accepted | Confirmed |
| 12 | [00:25:00] | ✅ After-hours warning on the intake | Confirmed |
| 13 | [00:25:00] | ✅ Red flag auto-declines the visit | Confirmed |
| 14 | [00:30:00] | ✅ Date of birth replaces the under-18 question; only state re-asked on return | Confirmed |
| 15 | [00:35:00] | ✅ ScriptSure-registered pharmacies near current location; home-address fallback; ~5–10 miles; mail order | Confirmed |
| 16 | [00:40:00] | ✅ Medication list from Erica's CIF document, linked by NDC ID | Confirmed |
| 17 | [00:45:00] | ✅ No controlled medications | Confirmed |
| 18 | [00:45:00] | ✅ User management in Phase 1 — Super Admin, Physician, Staff | Confirmed (impact not assessed) |
| 19 | [00:50:00] | ✅ Autoresponder per Erica's template document | Confirmed (document pending — A6) |
| 20 | [01:05:00] | ✅ Discovery concluded; next call Thu 2026-11-05, 9:00 AM ET — timeline | Confirmed |
| 21 | [00:25:00] | Provider override to approve a red-flag visit after a genuine-mistake message | Pending Review (client — O2) |
| 22 | [00:30:00] | Payment vendor (Stripe first choice) | Pending Review (client — A3) |
| 23 | [00:10:00] | Partial refunds and further refund reasons | Pending Review (client — A9) |

---

## Action Items

| # | Timestamp | Action Item | Owner | Deadline | Status |
|---|-----------|-------------|-------|----------|--------|
| A1 | [00:00:00 / 00:25:00] | Apply the card layout to medication history / current medication and email the update | Shubham Patil | After this call | Open |
| A2 | [00:30:00] | Show the provider work/school-note flow (view request, write note; patient views/downloads) | Shubham Patil | Not stated | Open — Shubham: "let me check" |
| A3 | [00:30:00 / 01:00:00] | Confirm the payment vendor (Stripe first choice, or an alternative) | Erica Perez | Not stated ("today" for the list) | Open |
| A4 | [00:30:00] | Email Erica's Stripe research findings to Thinkitive | Erica Perez | Not stated | Open |
| A5 | [00:30:00] | Send the remaining payment-vendor option to Erica | Pranali Tanpure | Not stated | Open |
| A6 | [00:35:00 / 00:45:00] | Update the CIF document: per-condition medication list, pregnancy gray-out, NDC IDs | Erica Perez | This week ("today" — 2026-11-02) | Open |
| A7 | [00:55:00] | Email the autoresponder template document and any similar documents | Erica Perez | 2026-11-02 / 2026-11-03 | Open |
| A8 | [00:55:00] | Send the work/school note template (sample PDF) | Erica Perez | 2026-11-02 | Open |
| A9 | [01:00:00] | Write up roles and permissions (Super Admin, Physician, Staff) and any other roles | Erica Perez | Not stated | Open |
| A10 | [00:45:00 / 01:00:00] | Add user management with three roles to the Phase 1 scope and design; assess the estimate impact | Pranali Tanpure / Rushabh Deshmukh | Not stated | Open |
| A11 | [00:10:00] | Define partial-refund cases and any other refund reasons | Erica Perez | Not stated | Open |
| A12 | [00:30:00] | Replace the under-18 yes/no with a date-of-birth field; store it and skip it on return visits | Shubham Patil / Thinkitive dev team | Not stated | Open |
| A13 | [00:25:00] | Decide whether a provider may approve a red-flag visit after a genuine-mistake message | Erica Perez (with Rushabh Deshmukh) | Not stated | Open |
| A14 | [01:05:00] | Prepare the project completion timeline for Erica (lawyers / malpractice insurer) | Pranali Tanpure / Rushabh Deshmukh | 2026-11-05 call | Open |
| A15 | [01:05:00] | Draft user stories once the remaining requirements arrive | Thinkitive BA (Rushabh Deshmukh) | Not stated | Open |
| A16 | [01:05:00] | Schedule the next call — Thu 2026-11-05, 9:00 AM ET, 1 hour | Rushabh Deshmukh | 2026-11-05 | Open |
| A17 | — | Research ScriptSure and demo how it fits the flow | Pranali Tanpure | 2026-11-02 | Carried forward (2026-10-29 #A1) — In progress |
| A18 | — | Address capture before payment, after verification | Shubham Patil | Not stated | Carried forward (2026-10-29 #A3) |
| A19 | — | One-week message lock + in-person disclaimer | Shubham Patil | Not stated | Carried forward (2026-10-29 #A4) |
| A20 | — | Consent-form placeholders; Erica to send legal forms | Thinkitive design / Erica Perez | Not stated | Carried forward (2026-10-29 #A5, #A6) |
| A21 | — | Decide the work-note add-on price | Erica Perez | Not stated | Carried forward (2026-10-29 #A8) |
| A22 | — | Remove the optional 2FA toggle; remove the visit-queue KPIs | Shubham Patil | Not stated | Carried forward (2026-10-29 #A9, #A11 KPI part) |
| A23 | — | Confirm whether hard-stop / red-flag logic is configurable | Pranali Tanpure / Rushabh Deshmukh | Not stated | Carried forward (2026-10-29 #A12) |
| A24 | — | Define pharmacy stock-out / rejection reporting | Erica Perez | Not stated | Carried forward (2026-10-29 #A15) |
| A25 | — | Email Erica the list of items she is to provide | Pranali Tanpure | 2026-10-29 | Carried forward (2026-10-29 #A16) — status unknown; partly restated in call [00:55:00] |
| A26 | — | Prototype: provider-side card entry | Rushabh Deshmukh | 2026-10-29 | Carried forward (2026-10-29 #A18) — In progress |
| A27 | — | New name for "Prescription Refill" | Erica Perez | Not stated | Carried forward (2026-10-29 #A19) |
| A28 | — | Two-condition questionnaire feasibility; two treatment plans / prefilled forms | Rushabh Deshmukh / Shubham Patil | Not stated | Carried forward (2026-10-29 #A20, #A21) |
| A29 | — | Phase 1 backend designed for Phase 3 | Thinkitive dev team | Ongoing | Carried forward (2026-10-29 #A22) |
| A30 | — | Email the tech stack (Java + Spring Boot) | Pranali Tanpure | Not stated | Carried forward (2026-10-29 #A25) |
| A31 | — | Reconfirm remaining 10-26 open items; impact of provider view of non-approved answers | Rushabh Deshmukh | Not stated | Carried forward (2026-10-29 #A26, #A27) |
| A32 | — | Research identity verification; draft follow-up questions for returning acute patients | Erica Perez | Not stated | Carried forward (2026-10-29 #A28, #A29) |

*Merged rows: A20, A22, A28, A31, A32 each carry two earlier items. Carried-forward client deliverables already restated above (condition sheet → A6, messaging templates → A7) are not repeated.*

---

## Open Items / Parking Lot

| # | Item | Notes |
|---|------|-------|
| O1 | Payment vendor | Stripe is the client's first choice; alternatives Square, CardConnect, Stax and one more. Final decision with Erica (A3). Development of payments depends on it. |
| O2 | Red-flag override | Erica: a provider approval of a red-flag visit is "okay" but "very limited", to be "considered" [00:25:00]. Not decided: allowed or not, which flags, and whether the visit can be re-opened from a message (A13). |
| O3 | What was "removed" from the payment step | Shubham: "filling up all the card details… before submitting the questionnaire… that payment uh option we have removed" [00:10:00]. The work-note flow in the same call still enters card details before the waiting screen [00:15:00]. Confirm the current card-capture point and the screen order (carries 10-29 O3). |
| O4 | Date of birth and under-18 data | 2026-10-26: under-18 visitors are hard-stopped with no data stored. Now the DOB is entered and stored [00:30:00]. Confirm whether a DOB under 18 is stored, and the "turned 18 since" case (replaces 10-29 O4). |
| O5 | Refund details | Partial refunds and other reasons to be defined (A11). Confirm the 48-hour window starts at **visit approval** (Pranali's wording) and whether a duplicate-visit refund is also limited to 48 hours. |
| O6 | Work-note price | Add-on charge still not stated; the $54.99 total in the design is an example (A21). |
| O7 | Autoresponder escalation | "Although they get an auto response, it still gets escalated to the physician" [00:55:00] vs "<4 hours… autoresponse… more than 4 hours… sent to me" [00:50:00]. Confirm whether every auto-replied message also reaches Erica's queue, and whether Erica can create her own templates (her email question). Compare the document with the auto-response PDFs already in `project-docs/client-documents/` (2026-10-29). |
| O8 | Review hours | The after-hours warning depends on review hours; actual hours not confirmed (10-29 O10 "7:00 AM – 1:00 AM" example). |
| O9 | Staff / physician permissions | Erica: staff no questionnaire access; physician no questionnaire editing, analytics or ledger. Detailed permissions pending her write-up (A9). |
| O10 | Urgent-care data source | The pharmacy source is now ScriptSure + Google Maps. The source and denied-location fallback for the referral page's urgent cares are still not discussed (rest of 10-29 O7). |
| O11 | Development start | Pranali: "start development immediately after the Tuesday's call"; the call agreed is **Thursday** 2026-11-05. Confirm the start point. |
| O12 | Medication list exceptions | Erica's list is the source. Not discussed: what happens when an NDC is missing or discontinued in ScriptSure. |
| — | Carried forward from 2026-10-29 | O2 messaging window start point; O5 2FA mandatory; O8 pharmacy stock-out; O9 configurable flag logic; O11 consent forms; plus the 10-26 items (drop-off capture, rejection SMS wording, identity method, follow-up questionnaire, two-condition price, cap 2 vs 3, customizable replies). **Resolved or advanced this call:** O1 Stripe check done (decision with client), O4 age → DOB (new O4), O7 pharmacy fallback (home address), O12 refunds (mostly defined — new O5). |

---

## Next Steps

- Shubham updates the medication cards and re-emails the prototype. The provider work-note flow is still to be shown.
- Erica sends:
  - the updated CIF document, with medications, pregnancy gray-out and NDC IDs
  - the autoresponder template document
  - the work/school note sample PDF
  - her roles and permissions write-up
  - her Stripe findings
  - the final payment vendor decision
- Thinkitive adds user management (Super Admin, Physician, Staff) to the Phase 1 scope, prepares the completion timeline, and drafts user stories.
- Next call: **Thursday 2026-11-05, 9:00 AM Eastern / 19:30 IST (1 hour)** — project timeline.

---

*Generated by MOM Agent (Recorder) | 2026-11-03*
