# Minutes of Meeting (MOM)

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Session:** Discovery – Workflow Confirmation (prototype walkthrough) and Branding / Design System Review
**Date:** 2026-10-26 (19:27 IST)
**Duration:** 01:43:17
**Participants:** (Thinkitive roles from project-context.md; the transcript names only Design, QA and BA)
- Erica Perez (Client — Dr. Erica Perez, DO, Ecura Health)
- Pranali Tanpure (Thinkitive — FE; meeting host)
- Rushabh Deshmukh (Thinkitive — BA / PRD owner; led the workflow walkthrough)
- Shubham Patil (Thinkitive — Design)
- Nilesh Chavare (Thinkitive — FE)
- Chhagan Raut (Thinkitive — BE)
- Manish Mohdure (Thinkitive — QA)
- Tushar Bhadane (Thinkitive — QA)
- Shivraj Ahirekar (Thinkitive — attendee, did not speak)

**Meeting Type:** Discovery / Workflow Clarification
**Sources:** Google Doc transcript "Discovery call : Telehealth platform development - 2026/10/26 19:27 IST – Transcript" (https://docs.google.com/document/d/1SaBaWNid3Z8dSysFHy6qK_oM2vt23uTQC8_6wmGGHYo/edit). Transcript coverage 1048/1048 lines (100%).
**Timestamps:** The transcript has only 5-minute markers. `[HH:MM:SS]` is the start of the 5-minute block where the point was discussed; the point itself falls within that block.
**Google Doc:** https://docs.google.com/document/d/1aEQRRqpnPb07L-wdkkCh6y8S_HZv9e4MMXsa4J3cMWc/edit (Drive folder: https://drive.google.com/drive/folders/1EmxrJPytF2rSWMtVZnFwelrYMxwe-LPy — BA deliverable)
**Version:** 1.2 (2026-10-27 — earlier-call dates added from recording names)

---

## Executive Summary

Thinkitive walked Dr. Perez through a demo prototype of the patient journey (website → hard stops → account → questionnaire → ID/pharmacy/payment → submit → patient portal → provider visit queue) and the first branding and design-system screens. Dr. Perez confirmed the overall flow. Prototype changes: the sex hard stop moves to the website, no data is stored for hard-stopped visitors, and ID + selfie and payment are requested only for patients who are "approved" (Erica's word — see Open Items on timing). She confirmed that the medication refill ("bridging") flow is Phase 1, alongside acute visits. This reverses the 2026-08-23 statement "no refills in phase one". Chronic care subscription (Phase 3) is deferred about a year, but the backend should be designed for it. She asked for two conditions per visit at a reduced price (Thinkitive to check feasibility). She also confirmed visit-specific asynchronous messaging with a 7-day window after approval, provider-side card entry, the rejection flow (SMS wording still open), the final logo, and Java + Spring Boot as the backend stack. Next call: Thursday 2026-10-29, 9:00 AM Eastern (ET).

---

## Discussion Summary

### 1. Agenda and Public Website / Condition Pages [00:00:00]

- Pranali set the agenda: Rushabh confirms workflows from a document/prototype built from the client's requirements, then Shubham shows theme and branding.
- Rushabh demoed the website. The homepage lists all conditions (45 conditions mentioned). "Get treatment now" → "What brings you in today?" → category (women's health, men's health, …) → subcategories (e.g., UTI, bacterial vaginosis, yeast infection).
- Condition page shows per-visit pricing, response time, condition details, available medications, and "how it works" (structured clinical intake, 1–3 minutes). "Start UTI visit" continues on the website.
- Erica: no questions or issues with the flow up to this point [00:00:00]. Later: "the hero page is good, the condition page is good" [00:15:00].

**Decision:**
- ✅ Website homepage and condition-page structure accepted as demoed [00:15:00]

---

### 2. Eligibility Hard Stops — State, Age, Sex [00:00:00 – 00:10:00]

- **State selection happens before portal access** — Erica confirmed [00:00:00].
- **UTI has three hard stops**: state, age, and male sex ("I don't treat male UTI") [00:05:00].
- **State = where the patient is physically located now**, not the home address. Lives in Alaska but currently in Connecticut → may continue. From Connecticut but currently in Alaska → hard stop [00:05:00].
- **Licensing**: if the patient's home address is in a licensed state but they are currently in another state → hard stop as well. They can come back and create an account once they are in a serviced state [00:05:00].
- A pharmacy geolocation check will be added later. It will also help confirm where the patient really is [00:05:00].
- **Age**: under 18 → hard stop [00:05:00].
- **Sex hard stop moves to the website**, alongside state and age [00:10:00]. Erica [01:10:00]: the sex-dependent hard stop applies to four conditions: UTI, yeast infection, bacterial vaginosis, erectile dysfunction. It may sit between the state and age questions.
- Erica's terms [00:10:00, 01:05:00]: **hard stops** are provable (state via geolocation, age via photo ID) and block the patient immediately. **Red flags** are inside the questionnaire and never stop the patient mid-way (see Topic 4).

**Decision:**
- ✅ Hard stops (state, age, sex where applicable) are evaluated on the website before account creation and portal access [00:10:00 / 01:10:00]
- ✅ State hard stop is based on the patient's current physical location; a licensed home state does not override it [00:05:00]

---

### 3. Data Retention for Hard-Stopped Visitors [00:05:00 – 00:10:00]

- At first Erica agreed that under-18 visitors' basic details (name, email, phone) should be saved for when they turn 18 [00:05:00].
- Pranali asked why that data would be kept when no paediatric care is offered. Erica corrected herself: **no information is stored for any hard stop** (under 18 or wrong state). These visitors do not continue and get no portal access [00:10:00].

**Decision:**
- ✅ No visitor data is stored when a hard stop is hit [00:10:00]

---

### 4. Red Flags and Referral at Submit [00:10:00 – 00:15:00]

- Inside the questionnaire, red-flag answers are flagged **on the back end only**. The patient is not told which answer is a problem and continues to the end. Reason: "if patients know what questions they get wrong they go back and change it" [00:10:00].
- On submit, a red-flagged patient gets a referral with generic wording ("because of your responses, it's best for you to have an in-person evaluation"). It must not say which answer caused it [00:10:00].
- The referred patient's information is kept, so the patient can't simply retry: "the information is taken in so they don't come back to try to repeat it" [00:15:00].
- Provider portal: the full intake appears in the visit queue / patient chart, with red-flag answers highlighted in red. Erica: "That's perfect" [00:15:00].
- Erica wants to see the answers of patients who are **not approved** (to see drop-off statistics and tune her questionnaire), and to see when a returning patient **changes an earlier answer** [01:05:00 – 01:10:00]. This is a new provider-portal requirement (Feature row 23).
- Referral page (Erica's UTI questionnaire demo) [01:30:00]: "your visit requires an in-person evaluation based on the clinical details". It lists nearby urgent cares based on geolocation, or primary care. One red flag (e.g., fever, chills) is enough to trigger it.

**Decision:**
- ✅ Red flags are hidden from the patient; the referral at submit uses generic wording [00:10:00]
- ✅ Red-flag answers are shown to the provider in red in the visit queue / chart [00:15:00]
- ✅ Referred patients' submissions are retained to prevent repeat attempts [00:15:00]
- ⏳ Provider view of non-approved patients' answers and of changed answers on retry — requested by Erica; not yet acknowledged by Thinkitive [01:05:00 – 01:10:00]

---

### 5. Identity Verification, Pharmacy and Payment — Order of Steps [00:15:00]

- The questionnaire is free to complete ("kind of like a freebie"). Erica: "we don't ask them for… their ID unless they are approved and we don't ask for payment unless they're approved… the payment is only for when they are approved and the ID is only for when they're approved". A referred patient uploads no ID and gives no payment [00:15:00].
- "Approved" here most likely means passing the questionnaire (no referral): the prototype order collects ID, pharmacy and payment before submit, and Erica agreed. The 2026-08-23 and 01:35:00 statements say the card is **charged** only on provider approval. When card details are collected vs charged needs confirming (O9).
- **Identity verification = government ID AND selfie, both mandatory.** "It's not either an ID or a selfie." Erica may change this after further research [00:15:00].
- Order after a pass: ID + selfie → preferred pharmacy → payment → confirmation checkboxes → submit visit. Erica: "Correct" [00:15:00].
- Rushabh: "we will change that as well" [00:15:00].

**Decision:**
- ✅ No ID or payment is requested from patients who receive a red-flag referral [00:15:00] (exact collection point — O9)
- ✅ Identity verification requires both government ID and selfie (subject to client research) [00:15:00]

---

### 6. Medication Refill ("Bridging") Flow [00:20:00 – 00:30:00]

- Erica acts as a **bridge provider**. The patient already has a doctor and is already on the medication. She does not start a medication, and does not restart one if the patient has been off it for more than about 6 months [00:20:00].
- The patient is new to Erica but must **prove current use**: images of the prescription bottle/label showing patient name, medication, dose, frequency and last-prescribed date. This usually takes about 3 photos [00:20:00].
- Refill patients get portal access. They become a patient automatically when they start the process [00:20:00].
- Refill red flags (not hard stops; the patient still finishes the questionnaire and gets a referral letter at the end):
  - last fill too long ago (e.g., a year)
  - very high reported blood pressure (e.g., 200/150)
  - dangerous reactions to the medication (e.g., chest pain, shortness of breath) [00:20:00]
- Separate refill questionnaire. Medication, dose and frequency are chosen from **dropdowns** (per the client's HTML). Only medications in the dropdown can be refilled [00:25:00].
- Refill conditions in the client HTML: hypertension, hyperlipidemia, hypothyroidism [00:25:00]. Exclusions shown to the patient before the questionnaire starts:
  - **Clonidine** — not available because of rebound-hypertension risk; reported BP readings can't be relied on [00:25:00]
  - **PCSK9 inhibitors** — injection, usually need prior authorization (not offered), best managed by a specialist [00:25:00]
- Rest of the flow is the same as acute visits (intake → … → submit) — Rushabh's question; Erica's "Correct. Correct." appears in the captions just before the question ends, so the attribution is weak [00:35:00]. Erica described the refill requirements herself [00:20:00 – 00:25:00]; Rushabh committed to adding them to the prototype [00:50:00].

**Decision:**
- ✅ Refill flow: proof-of-prescription images, dropdown medication/dose/frequency, refill-specific red flags → referral at end; rest of flow as acute [00:20:00 – 00:35:00]

---

### 7. Acute Return Visits vs Refills, and Nomenclature [00:30:00 – 00:35:00]

- Nilesh asked how an acute patient (e.g., skin condition) returning 2–3 months later is classified. Erica: **they return as an acute visit**, not through the refill section. The refill section is only for bridging chronic medications prescribed by another doctor who monitors labs [00:30:00].
- Erica would like returning acute patients to get **short follow-up questions** (e.g., "is the medication working well for you?") instead of repeating the full questionnaire. She has not designed these questions [00:30:00].
- Acute "refills" (e.g., cold-sore medication another doctor prescribed): she will fill these "no more than two times in a year" without taking over the condition. The patient sees a message such as "you can get one more refill… after that see your primary care doctor". She then said acute patients "could come back as many times as they want", while "these refills with these particular conditions" are limited to twice a year, with a hard stop on the third attempt. **Which visit type the 2-per-year limit applies to is unclear** — see Open Items [00:30:00 – 00:35:00].
- **Nomenclature**: Pranali raised that "Prescription Refill" will confuse patients who got their medication through an acute visit. Erica agreed to rename it, e.g., "bridging" or "chronic condition refills", and will decide the term [00:35:00].

**Decision:**
- ✅ Returning acute patients go through the acute visit flow, not the refill section [00:30:00]

---

### 8. Multiple Conditions per Visit [00:35:00 – 00:45:00]

- Today one condition = one visit = one $39.99 payment, completed end to end [00:35:00].
- Erica would like a **dynamic combined questionnaire** at a **reduced price** [00:35:00]. Similar conditions (UTI + BV) share questions; unrelated ones (UTI + skin) may need to stay separate. "I'm not sure yet" [00:40:00].
- If one condition has a red flag and the other doesn't, she wants a referral for that condition only, with the option to continue and **pay for the eligible condition only** [00:40:00].
- **Cap at two conditions** ("let's max it at two conditions"; "even fine with maybe up to three", but two for patient safety). A third condition = a separate paid visit [00:40:00].
- Conditions selectable from the website at the start, if possible [00:40:00].
- Rushabh: the questionnaires for combined conditions need Erica's confirmation. Thinkitive will check how to implement this and get back [00:40:00 – 00:45:00]. Shubham: design thoughts on selecting two treatment plans together and prefilled forms by tomorrow [01:00:00].

**Decision:**
- ⏳ Two-condition visits — pending Thinkitive feasibility check and client questionnaire confirmation (not yet agreed)

---

### 9. Phase Scope — Phase 1 Acute + Refill; Phase 3 Chronic Care Deferred [00:45:00 – 00:50:00]

- Pranali: one client document says refill is part of Phase 1, and anything marked "Phase 2" should be treated as Phase 1. Erica: "That is correct… anything that says phase two is really a phase one. So the refill aspect as well as the acute are actually one phase" [00:45:00].
- **Chronic care subscription (Phase 3 in the client HTML)** — not now; about a year out, if Phase 1 goes well [00:45:00]:
  - takes over management of chronic conditions (e.g., hyperlipidemia), with labs ordered about every 6 months
  - subscription of roughly $150–$299/year (the HTML shows $299/year)
  - BP monitoring by uploaded readings or BP log
  - periodic check-in emails asking for recent readings
  - lab integration: order labs, receive results in the system, flag abnormal values
- Pranali: Phase 1 = acute + refills; Phase 3 is not built now, but the backend will be designed so adding it later needs few changes. Erica: "That is perfect… exactly right" [00:45:00].
- Note: Pranali once called chronic care "phase two", then "phase three". The client HTML labels it Phase 3.

**Decision:**
- ✅ Phase 1 scope = acute visits + medication refill (bridging) [00:45:00]
- ✅ Chronic care subscription deferred (≈1 year); Phase 1 backend designed so Phase 3 (labs) is an easy addition [00:45:00]

---

### 10. Branding and Design System Review [00:50:00 – 01:00:00]

- **Logo confirmed as final** by Erica [00:50:00].
- Shubham presented the brand theme and design-system elements built from the logo's primary colour, with **light and dark themes**. A prototype link with a screen-switcher dropdown (public website, patient portal, provider portal, design system, demo screens such as visit questionnaires) will be emailed today [00:50:00].
- Visit stepper: eligibility → health questions → treatment → pharmacy → payment → review and confirm (agree-to-all) → submit visit [00:50:00 – 00:55:00].
- Patient portal: home (open visits and status, e.g., "under review in queue"), visits, messages, prescriptions, payments, account, "Start new visit" [00:55:00].
- Provider portal: collapsible side navigation, visit queue with KPIs, scrollable sortable table, sub-tabs (e.g., past-review-SLA), messaging with quick filters, search, reply templates; patient listing; high-level configuration; profile, license, sign-out [00:55:00].
- Erica: "Yep, it looks good" [00:55:00]. Content (UX copy) will be refined. Workflow changes from this call will be added to the screens [01:00:00].

**Decision:**
- ✅ Logo is final; branding theme and first design drafts accepted for further work [00:50:00 – 00:55:00]

---

### 11. Card Details — Patient Portal and Provider Portal [01:00:00]

- Nilesh asked whether card details are taken in the patient portal or on the public website. Erica's reply was garbled ("both is fine… ideally… the patient portal"), and the design stepper places payment in the visit flow, so the patient-side location ties to O1.
- Pranali then asked whether staff should also be able to enter card details when a patient calls the clinic. Erica: "Yes. Yes." — the **provider/staff can enter them from the provider portal** [01:00:00].

**Decision:**
- ✅ Provider/staff can enter a patient's card details from the provider portal [01:00:00] (patient-side location — O1)

---

### 12. Where the Questionnaire Runs and When Portal Access Starts [01:00:00 – 01:10:00]

- Earlier in the call Rushabh asked "this particular clinical questionnaire we need to ask in the patient portal, right?" and Erica answered "Yes. Yep." [00:10:00].
- Later Rushabh asked again whether the clinical questionnaire runs on the website or in the patient portal. Erica said "It's in the website… the portal access is just like after they complete the visit". She added that **"Start new visit" in the portal should bring the patient back to the website**, not run questionnaires in the portal [01:05:00].
- She then described the workflow: website → select condition → hard stops → **create account** (full name, date of birth, mobile, home address, email, password [00:05:00]) → "the moment they create that account is when they start having portal access… and they could continue the questionnaire" [01:05:00].
- Rushabh's summary, which Erica confirmed ("Yes. Exactly."): once all hard stops are passed and the account is created, the patient gets portal access and continues the clinical questionnaire from there [01:10:00].
- The two statements differ on whether the questionnaire screens live on the website or in the portal. See Open Items.

**Decision:**
- ✅ Portal access starts at account creation, which happens right after the hard stops [01:10:00]

---

### 13. Condition Logic Sheet, State List and Pregnancy Red Flags [01:10:00 – 01:15:00]

- Rushabh confirmed that Thinkitive will use the client's condition sheet (question / response / clinical logic / hard stops) as the source for hard stops and red flags. Erica: "Yes, ideally" [01:10:00].
- **State list**: some states have changed and may change again (added or removed) before launch. Erica will send an updated list [01:10:00].
- **Pregnancy red flags**: the sheet flags all pregnant women. Erica finds that too strict. Some treatments are safe in pregnancy (e.g., topical dermatologic treatments), and she will adjust those conditions [01:10:00 – 01:15:00].

**Decision:**
- ✅ The client's condition sheet is the reference for hard stops and red flags, subject to Erica's updates [01:10:00]

---

### 14. Configurability — Questions and New Conditions [01:15:00]

- Erica asked whether she can change questions or add a new condition and questionnaire herself.
- Pranali: yes — questions and new conditions will be configurable from the provider portal. **Condition-specific hard-stop and red-flag logic** (e.g., state and age checks) needs front-end and back-end code changes and a deployment by Thinkitive [01:15:00].
- Nilesh first said only hard stops are hardcoded. Pranali's final statement covered both hard stops and red flags. Erica accepted: for those she will contact Thinkitive [01:15:00].

**Decision:**
- ✅ Questions and conditions are configurable by the client in the provider portal; new hard-stop/red-flag logic needs a Thinkitive code change [01:15:00]

---

### 15. Messaging [01:15:00 – 01:30:00]

- **Visit-specific messages only**. "I'm not their doctor… if they start to ask me other things, they're in the wrong place" [01:15:00 – 01:20:00].
- Patient flow: choose the visit → topic (e.g., change medication, prescription not received, change pharmacy) → sub-option (e.g., send to a different pharmacy / transfer pharmacy) → free text up to 300 characters → appears under "Needs reply" in the provider portal. Erica: "perfect" [01:20:00].
- Thinkitive will base the design on the client's messaging HTML [01:20:00].
- Chhagan asked about templated vs custom messages:
  - some topics get an automatic template reply (e.g., acute refill requests → "we don't do refills"; start a new visit)
  - other topics (e.g., prescription not sent, change pharmacy) get no auto-reply; Erica answers them herself
  - she also wants a template she can send by hand when a patient bypasses the refill topic, and would like provider replies to be customizable ("if I have the option to make it customizable, then that would be great") [01:20:00 – 01:25:00]
- **No real-time chat** — asynchronous back-and-forth messages only. "I'm not going to be on my computer at that moment to chat" [01:25:00].
- Per-condition message sets: Erica has nothing beyond the templates/auto-response document she already sent. She will check whether to add more [01:25:00].
- **Messaging window: 7 days after the visit is approved**. Approval, not completion, starts the window, so a late approval doesn't penalize the patient. After 7 days the patient is told to start a new visit or see an in-person provider [01:25:00 – 01:30:00]. Erica said "one week… for seven days… up to seven days", then "a total of seven weeks" — recorded as 7 days; reconfirm (O10).

**Decision:**
- ✅ Messaging is visit-specific, asynchronous (no live chat), with topic/sub-option selection and a 300-character message [01:20:00 – 01:25:00]
- ✅ Patient can message for 7 days after visit approval [01:30:00]

---

### 16. Provider Rejection Flow [01:35:00]

- Erica demoed the "Ecura physician dashboard" HTML (Thinkitive already has it) [01:35:00]:
  - the provider rejects the visit and records the reason in the chart (e.g., "drug interaction identified"), then confirms the rejection
  - **no charge** — the patient is charged only on approval
  - logged as a rejection in the EMR; the visit moves to the **Rejected queue**
  - the patient's portal message states specifically that the visit was rejected
- SMS content is unclear. Erica first said the patient "will receive an SMS stating that their visit was not approved". She later said "for HIPPO [HIPAA] reasons I just want to state your visit has been approved. Please log in for details". The second statement suggests a generic, HIPAA-safe SMS, but the spoken word "approved" contradicts a rejection. Wording is open (O4).
- Rushabh: "it answered my question… we'll update that everything in the design and we'll show you next call" [01:35:00].

**Decision:**
- ✅ Rejection: reason recorded in chart, no charge, logged in EMR, Rejected queue, specific portal message [01:35:00]
- ⏳ Rejection SMS wording (states rejection vs generic "log in for details") — open (O4)

---

### 17. Backend Tech Stack and Next Call [01:35:00 – 01:40:00]

- Pranali: the client document prefers Node.js or Python for the backend; Thinkitive proposes **Java + Spring Boot**. Erica: "absolutely… perfectly fine" [01:40:00]. Pranali offered to email the full tech stack.
- Next call: **Thursday 2026-10-29, 9:00 AM Eastern (ET — EDT on that date; said as "EST" in the call), 1 hour**. Erica can't go longer because her breaks are 30 minutes [01:35:00 – 01:40:00].

**Decision:**
- ✅ Backend: Java + Spring Boot [01:40:00]
- ✅ Next call Thursday 2026-10-29, 9:00 AM Eastern (ET) [01:40:00]

---

## Feature Change Tracking

Earlier agreements come from the Ecura call transcripts in `project-docs/transcripts/`. Call dates are matched to the Drive recording names: 2025-09-04 ("4th sept 2025 2nd call"), 2026-08-22 ("22nd august 2026 follow up"), 2026-10-24 (Kick-off). The phase-1 scoping call is dated 2026-08-23 from its Drive title; the year is confirmed by the transcript ("meeting after one year" since 28 Aug 2025), but the only nearby recording is dated 2026-08-26 — day to confirm. The 18-Aug call has no matching recording — year unconfirmed.

| # | Feature | Classification | Earlier Agreement (Date) | Latest Client Requirement (Date @ Timestamp) | What Changed | Status | Linked Action / CR |
|---|---------|----------------|--------------------------|----------------------------------------------|--------------|--------|--------------------|
| 1 | Eligibility hard stops (state / age / sex) | Clarified | Wrong state, under 18, or wrong sex for a sex-specific condition ends the questionnaire (2026-08-23 @ 00:07:48–00:08:28) | Hard stops evaluated on the website before account creation; state = current physical location; licensed home state does not override; sex hard stop for UTI, yeast infection, BV, ED (2026-10-26 @ 00:05:00, 00:10:00, 01:10:00) | No change — where and how the hard stops are evaluated | — | A2 |
| 2 | Data retention for hard-stopped visitors | New | No record for hard-stopped visitors. Related: capture basic info early to follow up patients who drop off mid-process (2026-08-23 @ 00:45:20–00:45:52) | "We're not saving the information for patients under 18… if they have hard stops… we do not move forward with them" (2026-10-26 @ 00:10:00; reverses her own [00:05:00] agreement to save under-18 details) | New rule: no data on hard stop; relation to drop-off capture unresolved | Confirmed in meeting [00:10:00] (Pranali restated it, Erica "Yes") — impact not yet assessed | O3 |
| 3 | Red flags and referral at submit | Clarified | Red flags don't stop the questionnaire; referral at the end; patient not told which answer (2026-08-22 @ 00:02:39; 2026-08-23 @ 00:08:44) | Generic referral wording; red-flag answers shown in red to provider; referred submissions retained to prevent retry (2026-10-26 @ 00:10:00, 00:15:00) | No change — added detail | — | — |
| 4 | Identity verification | Modified | Patient uploads a government ID card (Thinkitive demo, 2026-08-23 @ 00:46:00; 2025-09-04 @ 00:03:27) | "I'm verifying the patient with an ID and a selfie. So they have to upload both… it's not either or" (2026-10-26 @ 00:15:00) | ID only → ID **and** selfie, both mandatory | Confirmed in meeting [00:15:00] — client may revise after research; impact not yet assessed | A2, O5 |
| 5 | Order of ID / pharmacy / payment | Clarified | Payment info taken at submit; charged only on provider approval (2026-08-23 @ 00:21:16–00:21:48) | "Payment is only for when they are approved and the ID is only for when they're approved"; referred patients give neither (2026-10-26 @ 00:15:00) | No change intended; meaning of "approved" (questionnaire pass vs provider approval) for collection timing to confirm | — | A2, O9 |
| 6 | Medication refill in Phase 1 | Modified | "No, not in phase one. No refills… all the conditions… are one time prescriptions" (2026-08-23 @ 00:32:48) | "Anything that says phase two is really a phase one. So the refill aspect as well as the acute are actually one phase" (2026-10-26 @ 00:45:00) | Refill was out of Phase 1 → now in Phase 1. Matches the Requirements Summary scope in project-context.md | Confirmed in meeting [00:45:00] — impact not yet assessed | A2 |
| 7 | Refill (bridging) flow details | New | No earlier record (searched: date-mom, feature-mom, Existing-MoM, Drive MOM Docs, earlier Ecura transcripts) | Proof-of-prescription images; dropdown medication/dose/frequency; clonidine and PCSK9 inhibitors excluded; refill red flags → referral; rest same as acute (2026-10-26 @ 00:20:00–00:35:00) | New requirement | Confirmed in meeting — requirements stated by Erica [00:20:00 – 00:25:00], Rushabh committed to update the prototype [00:50:00]; "rest same as acute" attribution weak — reconfirm; impact not yet assessed | A2, A11 |
| 8 | Acute return visits / acute refills | Clarified | Repeat visit pays $39.99 again; client considering a short follow-up questionnaire (2026-08-23 @ 00:33:04–00:33:52) | Returning acute patients use the acute flow, not the refill section; follow-up questions still wanted; "no more than two times in a year" limit stated (2026-10-26 @ 00:30:00–00:35:00) | No change to agreed behaviour; scope of the 2-per-year limit unclear | — | O2 |
| 9 | Refill section name | New | No earlier record | Rename "Prescription Refill" (e.g., "bridging", "chronic condition refills") (2026-10-26 @ 00:35:00) | New request | Proposed — pending client confirmation of the term | A3 |
| 10 | Multiple conditions per visit | Modified | "One condition per visit, like per cost… $39.99"; open to a Thinkitive proposal for a dynamic questionnaire (2026-08-23 @ 00:05:00–00:05:32) | "Let's max it at two conditions"; select at the website; reduced price [00:35:00]; per-condition referral and payment (2026-10-26 @ 00:40:00) | 1 condition per visit → up to 2 per visit | Proposed — pending Thinkitive feasibility check / client questionnaire confirmation | A4, A5 |
| 11 | Chronic care subscription (Phase 3) | New | No earlier record in the transcripts | Deferred about a year; labs every ~6 months, ~$299/yr subscription, BP log uploads, check-in emails, lab integration; Phase 1 backend designed for it (2026-10-26 @ 00:45:00) | New — scope deferral and design constraint | Confirmed in meeting [00:45:00] — impact not yet assessed | A6 |
| 12 | Condition logic sheet and state list | Clarified | Client created questions per condition (2026-08-23 @ 00:04:20) | Client sheet is the reference for hard stops and red flags; state list to be updated (2026-10-26 @ 01:10:00) | No change — source confirmed; data update pending | — | A7 |
| 13 | Pregnancy red flag | Modified | Pregnancy → red flag → referral at submit (2026-08-23 @ 00:08:36–00:09:16) | "There are conditions where pregnant women can receive treatment… I would make adjustments" — e.g., topical dermatologic (2026-10-26 @ 01:10:00) | Pregnancy red flag for all conditions → relaxed for some (dermatologic) | Proposed — pending client's updated condition sheet | A7 |
| 14 | Configurability of questions and conditions | Clarified | Thinkitive: client can create custom questions per condition (2025-09-04 @ 00:03:16) | Questions and new conditions configurable in the provider portal; hard-stop and red-flag logic needs a code change (2026-10-26 @ 01:15:00) | No change — limit stated for hard-stop/red-flag logic | — | — |
| 15 | Patient–provider messaging | Clarified | Patient selects message type; some get auto-responses; refill requests get "we don't do refills" (2026-08-22 @ 00:05:03; 2026-08-23 @ 00:16:12) | Visit-specific only; topic → sub-option → 300 characters; auto-reply for some topics, manual reply for others; customizable provider replies wanted; no live chat (2026-10-26 @ 01:15:00–01:25:00) | No change — added detail | — | A8, O11 |
| 16 | Messaging window | New | No earlier record | "It's supposed to be for one week… for seven days", counted from visit approval; she also once said "seven weeks" (2026-10-26 @ 01:30:00) | New rule | Confirmed in meeting [01:30:00] — reconfirm 7 days (O10); impact not yet assessed | A2, A11 |
| 17 | Card entry from provider portal | New | Credit card payment option (18-Aug, year unconfirmed) — patient side only | Provider/staff can enter card details in the provider portal when a patient calls (2026-10-26 @ 01:00:00) | New — provider-side card entry | Confirmed in meeting [01:00:00] — impact not yet assessed | A2 |
| 18 | Provider rejection — notification | Clarified (SMS wording unresolved) | Rejected patient gets an SMS saying "we reviewed it… we can't treat you here"; no charge (2026-08-23 @ 00:21:48–00:21:56) | "The patient will receive an SMS stating that their visit was not approved", later "for HIPPO reasons I just want to state your visit has been approved. Please log in for details"; specific rejection in portal; reason in chart; Rejected queue (2026-10-26 @ 01:35:00) | Portal message, chart reason and Rejected queue added; whether the SMS names the rejection or stays generic is contradictory | Proposed — SMS wording pending client confirmation | A2, A11, O4 |
| 19 | Red-flag referral page | Unchanged | Referral page "requires an in-person evaluation" + nearby urgent cares / primary care (2026-08-23 @ 00:24:52–00:25:08) | Same, shown in client's UTI questionnaire demo (2026-10-26 @ 01:30:00) | — | — | — |
| 20 | Branding, logo, design system | New | No earlier record | Logo final; light/dark brand theme and portal drafts accepted (2026-10-26 @ 00:50:00–00:55:00) | First design review | Confirmed in meeting [00:50:00] — impact not yet assessed | A1 |
| 21 | Backend tech stack | Modified | Client document prefers Node.js or Python (as cited by Pranali; not in earlier transcripts) | Java + Spring Boot — "absolutely… perfectly fine" (2026-10-26 @ 01:40:00) | Node.js/Python → Java + Spring Boot | Confirmed in meeting [01:40:00] — impact not yet assessed | A9 |
| 22 | Website / condition pages; questionnaire location | Clarified | Patient chooses a condition on the website, then completes the questionnaire (18-Aug, year unconfirmed) | Hero and condition pages accepted; portal access starts at account creation; "Start new visit" returns to the website (2026-10-26 @ 00:15:00, 01:05:00–01:10:00) | No change — questionnaire location needs confirmation | — | O1 |
| 23 | Provider view of non-approved responses and answer changes | New | No earlier record for this view (2026-08-23: Erica noted patients change answers to get through) | See answers of patients not approved "for statistical purposes… maybe I need to tailor my questionnaire", and see when a returning patient "tries to change their answer" (2026-10-26 @ 01:05:00 – 01:10:00) | New provider-portal requirement | Proposed — pending impact assessment (not acknowledged by Thinkitive in the call) | A12 |

**History searched:** `outputs/mom-agent/feature-mom/` and `outputs/mom-agent/date-mom/` contain only another client's MOMs (no Ecura records). `project-docs/Existing-MoM/` (2025-10-27, 2025-11-11) cover another client — no overlap. Google Docs folder 18NIMvveiZQf6Ia5prQc2MROsoTE--u_R: no MOM Docs (`gdoc.js list`). Earlier Ecura call transcripts (18-Aug, 2026-08-22, 2026-08-23, 2025-09-04, Kick-off 2026-10-24) in `project-docs/transcripts/` were keyword-searched for each feature. They are transcripts, not agreed MOMs.

---

## Key Decisions Recap

| # | Timestamp | Decision | Status |
|---|-----------|----------|--------|
| 1 | [00:15:00] | ✅ Website homepage and condition-page structure accepted | Confirmed |
| 2 | [00:10:00] | ✅ Hard stops (state, age, sex where applicable) evaluated on the website before account creation | Confirmed |
| 3 | [00:05:00] | ✅ State hard stop uses the patient's current physical location; licensed home state does not override | Confirmed |
| 4 | [00:10:00] | ✅ No data stored for visitors who hit a hard stop | Confirmed |
| 5 | [00:10:00] | ✅ Red flags hidden from patient; generic referral wording at submit | Confirmed |
| 6 | [00:15:00] | ✅ Red-flag answers shown in red to the provider | Confirmed |
| 7 | [00:15:00] | ✅ No ID or payment requested from patients who get a red-flag referral | Confirmed (collection point — O9) |
| 8 | [00:15:00] | ✅ Identity verification = government ID AND selfie (client may revise) | Confirmed |
| 9 | [00:20:00 – 00:50:00] | ✅ Refill (bridging) flow: proof images, dropdowns, exclusions (clonidine, PCSK9 inhibitors), refill red flags, rest as acute | Confirmed ("rest as acute" to reconfirm — A11) |
| 10 | [00:30:00] | ✅ Returning acute patients use the acute flow, not the refill section | Confirmed |
| 11 | [00:45:00] | ✅ Phase 1 = acute + refill | Confirmed |
| 12 | [00:45:00] | ✅ Chronic care subscription deferred; Phase 1 backend designed for Phase 3 | Confirmed |
| 13 | [00:50:00] | ✅ Logo final; brand theme and design drafts accepted | Confirmed |
| 14 | [01:00:00] | ✅ Provider/staff can enter card details from the provider portal | Confirmed |
| 15 | [01:10:00] | ✅ Portal access starts at account creation (after hard stops) | Confirmed |
| 16 | [01:10:00] | ✅ Client condition sheet is the reference for hard stops / red flags | Confirmed |
| 17 | [01:15:00] | ✅ Questions and conditions configurable by client; hard-stop/red-flag logic needs code change | Confirmed |
| 18 | [01:20:00 – 01:25:00] | ✅ Messaging is visit-specific and asynchronous (no live chat), topic + sub-option, 300 characters | Confirmed |
| 19 | [01:30:00] | ✅ Messaging window = 7 days after visit approval | Confirmed (reconfirm vs "seven weeks" — O10) |
| 20 | [01:35:00] | ✅ Rejection: reason in chart, no charge, logged in EMR, Rejected queue, specific portal message | Confirmed |
| 21 | [01:40:00] | ✅ Backend stack Java + Spring Boot | Confirmed |
| 22 | [00:35:00 – 00:40:00] | Two-condition visits at a reduced price | Pending Review (feasibility) |
| 23 | [00:35:00] | Rename the "Prescription Refill" section | Pending Review (client to choose term) |
| 24 | [01:10:00] | Relax pregnancy red flag for some (e.g., dermatologic) conditions | Pending Review (client sheet update) |
| 25 | [01:35:00] | Rejection SMS wording (states rejection vs generic) | Pending Review |
| 26 | [01:05:00 – 01:10:00] | Provider view of non-approved patients' answers and answer changes on retry | Pending Review (impact) |
| 27 | [00:15:00] | ✅ Referred patients' submissions retained to prevent repeat attempts | Confirmed |

---

## Action Items

| # | Timestamp | Action Item | Owner | Deadline | Status |
|---|-----------|-------------|-------|----------|--------|
| A1 | [00:50:00] | Email Erica the design prototype link (screen switcher: public website, patient portal, provider portal, design system) | Shubham Patil | 2026-10-26 ("today's email") | Open |
| A2 | [00:15:00 / 01:35:00] | Update prototype/design with this call's changes: sex hard stop on website; no data stored on hard stop; ID + selfie and payment after a pass; refill flow; visit-specific messaging with 7-day window; provider-side card entry; rejection flow | Rushabh Deshmukh | Next call — 2026-10-29 | Open |
| A3 | [00:35:00] | Decide the new name for the "Prescription Refill" section | Erica Perez | Not stated | Open |
| A4 | [00:40:00] | Check feasibility of a two-condition dynamic questionnaire (per-condition referral, pay only for eligible condition, reduced price) and get back to Erica | Rushabh Deshmukh (with Thinkitive team) | Not stated | Open |
| A5 | [01:00:00] | Design thoughts on selecting two treatment plans together and prefilled forms | Shubham Patil | 2026-10-27 ("by tomorrow") | Open |
| A6 | [00:45:00] | Design the Phase 1 backend so Phase 3 (labs, chronic subscription) can be added later with few changes | Thinkitive dev team (stated by Pranali Tanpure) | Ongoing — Phase 1 build | Open |
| A7 | [01:10:00] | Send the updated condition sheet: current state list, and pregnancy red flags relaxed for applicable (e.g., dermatologic) conditions | Erica Perez | Not stated | Open |
| A8 | [01:25:00] | Review the messaging templates / auto-response document already sent and add any per-condition message sets | Erica Perez | Not stated | Open |
| A9 | [01:40:00] | Email Erica the planned tech stack (Java + Spring Boot) | Pranali Tanpure | Not stated (offered "if you need") | Open |
| A11 | [01:35:00 – 01:40:00] | On the 2026-10-29 call, reconfirm open items with Erica: questionnaire location (O1), 2-per-year refill limit (O2), drop-off data capture (O3), rejection SMS wording (O4), "approved" timing for ID/payment (O9), 7-day vs 7-week message window (O10), customizable replies (O11), refill "rest same as acute", two-condition price and cap (O7, O8) | Rushabh Deshmukh | 2026-10-29 | Open |
| A12 | [01:05:00 – 01:10:00] | Assess impact of the provider view of non-approved patients' answers and answer changes on retry | Rushabh Deshmukh (with Thinkitive team) | Not stated | Open |
| A13 | [00:15:00] | Research the patient identity verification method (current: ID + selfie) | Erica Perez | Not stated | Open |
| A14 | [00:30:00] | Draft follow-up questions for returning acute patients | Erica Perez | Not stated ("I didn't create that") | Open |
| A10 | [01:40:00] | Schedule the next call — Thursday 2026-10-29, 9:00 AM Eastern (ET), 1 hour | Pranali Tanpure | 2026-10-29 | Open |

---

## Open Items / Parking Lot

| # | Item | Notes |
|---|------|-------|
| O1 | Where does the clinical questionnaire run — website or patient portal? (also where the patient enters card details) | At [00:10:00] Erica said "Yes. Yep." to the questionnaire being in the patient portal. At [01:05:00] she said "It's in the website" and that "Start new visit" should return to the website, not run questionnaires in the portal [01:05:00]. She then confirmed Rushabh's summary that the patient continues the questionnaire from the portal after account creation [01:10:00]. Confirm the screen location and the URL/session handover. |
| O2 | Which visit type does the "no more than twice a year" refill limit apply to? | [00:30:00] the limit was given for acute refills (cold-sore example, "one more refill… then see your primary care doctor"). [00:35:00] "acute refills… could come back as many times as they want, but these refills with these particular conditions only… no more than twice a year", hard stop on the third. Confirm with Erica. |
| O3 | Drop-off follow-up vs no data on hard stop | 2026-08-23: capture basic info early to follow up patients who abandon mid-process. 26-Oct: no data stored for hard-stopped visitors. Confirm whether account creation (after hard stops) is the only point where data is stored, and whether drop-off follow-up is still wanted. |
| O4 | Exact wording of the rejection SMS | Erica said the SMS states the visit "was not approved", then "for HIPAA reasons… your visit has been approved. Please log in for details". Confirm whether the SMS names the rejection or is a generic "log in for details" notice, and the final text. |
| O5 | Identity verification method may change | Erica will research further. ID + selfie is the current requirement. |
| O6 | Follow-up questionnaire for returning acute patients | Erica wants short follow-up questions instead of a full repeat, but has not designed them [00:30:00]. Raised before on 2026-08-23. |
| O7 | Pricing for two-condition visits | "A reduced price" — amount not stated [00:35:00]. Depends on A4. |
| O8 | Cap of two vs three conditions | Erica: "fine with maybe even up to three", then "let's max it at two" [00:40:00]. Recorded as two; confirm along with A4. |
| O9 | When are ID and card details collected, and when is the card charged? | Erica: ID and payment "only for when they are approved" [00:15:00]; charged "only when it's approved" [01:35:00]; 2026-08-23: payment info taken at submit, charged on provider approval. Confirm "approved" = questionnaire pass for collection, provider approval for charge. |
| O10 | Messaging window: 7 days or 7 weeks? | "One week… seven days… up to seven days", then "a total of seven weeks" [01:30:00]. Recorded as 7 days. |
| O11 | Customizable provider replies | Erica would like replies to be customizable beyond templates [01:20:00]. Confirm scope (free text vs editable templates). |

---

## Next Steps

- Thinkitive updates the prototype/design with this call's changes and presents them on the next call.
- Thinkitive reports back on the two-condition visit feasibility.
- Erica sends the updated condition sheet (states, pregnancy red flags), the new refill-section name, and any extra message sets.
- Next call: **Thursday 2026-10-29, 9:00 AM Eastern / ET (1 hour)**.

---

*Generated by MOM Agent (Recorder) | 2026-10-27*
