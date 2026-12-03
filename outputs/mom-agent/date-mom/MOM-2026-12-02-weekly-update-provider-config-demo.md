# Minutes of Meeting (MOM)

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Session:** Weekly Update – Provider Portal Configuration Demo, Twilio, Data Migration, Sub-questions, Physician License States, Notification Preferences and Launch States
**Date:** 2026-12-02 (19:28 IST)
**Duration:** 00:47:23
**Participants:** (Thinkitive roles from project-context.md)
- Erica Perez (Client — Dr. Erica Perez, DO, Ecura Health)
- Pranali Tanpure (Thinkitive — Project Manager; hosted the call)
- Vishal Kamble (Thinkitive — presented the provider portal configuration demo; role not listed in project-context.md)
- Pooja Wagh (Thinkitive — raised Twilio, data migration, work-note sub-questions and ScriptSure; role not listed)
- Priyanka Sarode (Thinkitive — shared the screen for the eligibility screen; role not listed)
- Tushar Bhadane, Manish Mohdure (Thinkitive — QA/SDET; no questions)
- Janhavi Supekar (Thinkitive — attended, did not speak; role not listed)

**Meeting Type:** Weekly status update / Build demo and requirement clarification
**Sources:** Google Doc transcript "Ecura Health : Weekly Updates and Demo - 2026/12/02 19:28 IST – Transcript" (https://docs.google.com/document/d/14Ymt6o4dmPDEDY76ON7usybp_RMqEdzg5TJibkaglIo/edit). Transcript coverage 320/320 lines (100%). The demo ran on the dev environment and was shown on screen. The tab names come from the provider-portal code (`configurationTabs.ts`), because the transcript garbles "Team & access" as "demand access" / "payment access".
**Timestamps:** The transcript has only 5-minute markers. `[HH:MM:SS]` is the start of the 5-minute block where the point was discussed.
**Speaker attribution note:** The transcript attributes the screen-share and work-note questions to Pooja Wagh, while Pranali addresses "Priyanka" for the screen share [00:25:00, 00:30:00]. The labels are kept as transcribed.
**Google Doc:** https://docs.google.com/document/d/1LVnijke7MenzgnBNN-ZeuwmJdpxxTpMUmp2a3KAcSm8/edit?tab=t.q1ihz9dpq5tp (Doc "MOM", tab "02/12/2026" — published 2026-12-03, with action-item bullets)
**Version:** 1.0

---

## Executive Summary

Vishal demonstrated the provider portal **Configuration** area, now built with front-end and back-end logic and deployed on the dev environment. The demo covered:
- Super Admin sign-in with an email verification code
- Conditions, the Questionnaire form builder and Eligibility
- Review hours with closures, the Rejection library, and Messaging (message routing and content libraries)
- FAQ with version history, Practice details, and Team & access (provider and staff invites)

Erica: "it looks very good." Pranali will send her the portal URL and admin credentials so she can explore the build and send feedback.

Erica confirmed these points:
- **Licensed states are kept per physician.** This replaces the single global list, and the public website will change to match.
- **Patients choose how they get notifications** (email, SMS or both) in their patient profile.
- **Sub-questions per answer option** are wanted for every condition, not only the work note. This is pending Thinkitive's assessment.

Erica explained what **launch states** are: the states where Ecura is qualified as a business today, about 10 to start. A patient outside a launch state cannot proceed.

Erica will create the **Twilio** account and share the credentials. Her **ScriptSure** quote meeting is today. Thinkitive will email a questions sheet and the data-migration source list for her to review.

---

## Agenda

**Agenda source:** Stated by the hosts.
- Pranali Tanpure `[00:00:00]`: "the features that we have completed and… also we have few questions… Vishal is going to demonstrate the features that we have completed."
- Vishal Kamble `[00:00:00]`: "today's agenda… the configuration tab from provider portal that uh we will be demonstrating today."

| # | Agenda Item (Planned) | Covered | Discussion Ref |
|---|-----------------------|---------|----------------|
| 1 | Demo of the completed features: provider portal Configuration | Covered | Discussion #1–#9 [00:00:00 – 00:25:00] |
| 2 | Thinkitive's questions (the full list goes to Erica as an Excel sheet after the call) | Partially covered: some questions asked in the call, the sheet is still to be sent | Discussion #12–#16 [00:25:00 – 00:45:00] |

**Topics discussed outside the agenda:** Twilio account (#10), data migration (#11), ScriptSure status (#13), wrap-up and next call (#17).

---

## Review of Previous Minutes

**Previous MOM:** `MOM-2026-11-02-design-updates-and-discovery-closure.md` (2026-11-02), Google Doc https://docs.google.com/document/d/1LVnijke7MenzgnBNN-ZeuwmJdpxxTpMUmp2a3KAcSm8/edit?tab=t.64tqxhmoh3qg. No MOM is recorded for calls between 2026-11-02 and 2026-12-02, in `date-mom/` or the "MOM" Doc. Dr. Perez's email answers of 2026-11-23 on the config screens are not a MOM.
**Approval:** Not discussed in this meeting
**Corrections to previous minutes:** None

### Previous Action Items Status

| # (2026-11-02) | Action Item | Owner | Original Deadline | Status | Evidence |
|---|---|---|---|---|---|
| A10 | Add user management with three roles to Phase 1 scope and design | Pranali Tanpure / Rushabh Deshmukh | Not stated | Done | Pranali: "after that we decided to add uh user management… we can add multiple physicians"; Erica: "Correct." [00:30:00]. Team & access creates providers and staff [00:20:00] |
| A17 | Research ScriptSure and show how it fits the flow | Pranali Tanpure | 2026-11-02 | In progress (now with Erica) | Erica: "I contacted them… we have a meeting today uh to go over the quotes… it'll um take like a couple of weeks… on his side" [00:30:00] |
| A23 | Confirm whether hard-stop / red-flag logic is configurable | Pranali Tanpure / Rushabh Deshmukh | Not stated | Done | The questionnaire builder sets green / yellow / red / hard stop per answer option [00:05:00] |
| A1–A9, A11–A16, A18–A22, A24–A32 | All other 2026-11-02 items (incl. carried-forward 10-29 items) | as recorded | as recorded | Not discussed — status unknown | — |

*Some of these were probably settled outside the calls (e.g. Dr. Perez's 2026-11-23 email). This MOM records only what the transcript shows.*

---

## Discussion Summary

### 1. Super Admin Sign-in and Configuration Tabs [00:00:00]

- The Super Admin signs in with credentials, then enters a verification code sent by **email**. Password reset is available from the sign-in screen.
- Configuration tabs demonstrated: Conditions, Questionnaires, Eligibility, Review hours, Messaging, Rejection library, FAQ, Practice, Team & access.
- Pranali: this is the real build with front-end and back-end logic, deployed on the server. The earlier link was design HTML only [00:20:00].

### 2. Conditions [00:00:00]

- The list has **Live / Coming soon / Archived** filters, search on conditions and synonyms, and a category filter (e.g. Women's health). The demo conditions are temporary.
- Edit in a side panel:
  - **Condition name and category.** Changing the category moves the condition to it.
  - **Pricing:** **$39.99 by default** for every condition, and it can be changed per condition.
  - **Status:** Live, Coming soon, Archived.
  - **Additional photos:** a label and instructions for each photo requested from the patient.
  - **Simplified return visit:** settings for new visits and existing patients, a recurrence limit, and the condition description shown on the patient pages.
  - **Search synonyms:** everyday wording that finds the condition.
  - **Medications:** medications the physician can prescribe for this condition.
- New conditions can be added.

### 3. Questionnaires — Form Builder [00:00:00 – 00:10:00]

- The list of categories shows its conditions. Categories and conditions can be added and edited.
- Selecting a condition (e.g. Birth control) opens a dynamically configured **form builder** with these sections: **Eligibility, Health questions, Treatment, Review, ID, Pharmacy, Payments**.
- **Fixed questions** (grayed out) appear for every condition, e.g. state and date of birth. **Biological sex** is configurable per condition.
- New health questions can be added. Each **answer option** carries a flag:
  - **Green**: no action.
  - **Yellow**: a flag label shown to the physician.
  - **Red**: a flag for the physician, plus a message shown to the patient.
  - **Hard stop**: a recommended care option (Emergency / 911, Urgent care, Primary care). For 911 there is a toggle for the **emergency screen**, plus a patient-facing title and message.
- **Restrict medication** per answer option: **hide** or **gray out** the selected medications, with a reason why they can't be prescribed.
- After **Publish**, the questionnaire drives the patient-portal questionnaire flow.
- Erica had no questions [00:10:00].

### 4. Eligibility [00:10:00]

- **Restricted states** can be set for all async conditions, which blocks those states for every condition.
- **Per-condition blocked states**, e.g. Birth control blocked in Alaska and Alabama.
- **Physician licensed states**: read-only for the Super Admin. See #14 for the change to per-physician lists.
- Changes apply to the portals after Publish.

### 5. Review Hours and Closures [00:10:00]

- A calendar view with the weekly working hours of Ecura.
- **Add closure** for a single day or a date range, either **closed all day** or with **reduced hours**. A closure can **repeat** weekly, monthly or yearly.
  - Demo: Friday 4 Dec 2026 closed all day; 7–12 Dec (6 days) closed all day.
- **Review days** shortcut: set weekend closures (Saturday and Sunday) in one step.
- The closures list has **Upcoming** and **Past** filters.
- Erica asked whether patients see a closure as a notice on that day. Vishal: yes, the portal shows the working hours and can show the closures there.

**Decision:**
- ✅ Closures will be shown to patients alongside the working hours on the portal [00:10:00]

### 6. Rejection Library [00:10:00 – 00:15:00]

- The left panel lists conditions, and templates are configured per condition. A new reason has the condition pre-selected.
- Each reason has these fields:
  - **Category:** Safety concern, Prescribing limitation, Clinical judgment, Informational.
  - **Level of care:** e.g. Primary care.
  - **Message to the patient.**
- The reasons appear in the provider's patient face sheet when rejecting a visit.
- Free-text search, category filters, **Active/Inactive** toggle and edit.

### 7. Messaging — Message Routing and Content Libraries [00:15:00 – 00:20:00]

- **Message routing** sets the topics the patient sees in the patient-portal messaging section, e.g. "I have question about my medication". Each topic has **sub-options**, and new topics can be added.
- Each sub-option can have a **content delivery** setting. "System handled" sends an automatic reply using a template from the content library (demo: a refill template).
- **Content libraries** hold custom templates, with search, edit and add. Template options:
  - **Send as automatic reply**, sent by the system as a holding message.
  - **Show emergency screen** to the patient.
  - **Template message** with placeholders, e.g. patient name, filled in by the system when the message is sent.

### 8. FAQ [00:20:00]

- The FAQ is shown on the public website. Questions can be added and edited, and reordered (up/down). Changes go live on the website after **Publish**.
- **Version history**: earlier published versions (e.g. v0.2) can be viewed and **restored**, for example after a mistaken publish.

### 9. Practice Details and Team & Access [00:20:00]

- **Practice**: legal name, website, email, fax and phone number.
- **Team & access**: create **providers and staff** with first name, last name, work email, mobile number, and the physician's licensed states. An **invite** is sent, and the user onboards to the provider portal.
- Erica: "it looks very good." She asked whether it is on the demo website. Pranali: the build is on the dev server, and the provider-portal link and admin credentials will be sent after the call so she can explore it and send feedback.

**Decision:**
- ✅ Erica will review the developed features on the dev environment and send feedback [00:20:00]

### 10. Twilio SMS Account [00:25:00]

- Patients get an SMS on their registered mobile number when a visit is **approved or rejected**. This needs **Twilio**.
- Erica needs to create an **upgraded** Twilio account, which costs **$20** initially, and **buy a mobile number**. Pooja offered to guide her through it on screen.
- Erica will create it herself and send the details to the team. Pooja asked for the credentials to be shared.

### 11. Data Migration (Seed Data) [00:25:00]

- Thinkitive plans to seed the needed data automatically on deployment, e.g. conditions, categories and medications.
- Pooja will share the list of entities and the source used for each. Erica will check that the source and key are right and name any other data she wants in the application.

### 12. Sub-questions per Answer Option [00:25:00 – 00:30:00]

- The work-note design has a **sub-question under each answer option**. Pooja: the plan was to give this only to the work note, and she asked whether other conditions need it.
- Erica: "Yes… Ideally yes… we should have um sub questions… because some… states prefer… a dynamic questionnaire… versus like a static." Pooja: "Sub question for every option… Am I right?" Erica: "Oh yes, if possible. Yes."

**Pending:** sub-questions for every answer option in every condition's questionnaire. The client has asked for it ("if possible"), and Thinkitive has not yet assessed it.

### 13. ScriptSure Status [00:30:00]

- Erica has contacted ScriptSure, and her meeting with them to go over the quotes is today, in a couple of hours. ScriptSure said completion on their side will take **a couple of weeks**.
- Thinkitive offered help if needed.

### 14. Physician Licensed States — Per Physician [00:30:00]

- Pranali: the earlier plan had a single physician (Erica) with one licensed-state list. Now that user management supports multiple physicians, each physician has their own list.
- The Eligibility screen will show the licensed states **per physician** instead of a global list. The **public website**, which lists the states Ecura serves, will be changed to match.
- Erica: "Yep, that's perfect."

**Decision:**
- ✅ Licensed states are kept per physician, on the Eligibility screen and in Team & access. The public website state list changes to match [00:30:00]

### 15. Notification Preferences [00:35:00]

- Pranali: discovery mostly assumed SMS notifications. Should patients choose their channel?
- Erica: "that would be great… if patients don't want to get the SMS… they can select whether… they want to receive it either by email or SMS um or both."
- Pranali: the option will go in the **patient profile**, which patients can change after signing in. Erica: "All right, perfect."

**Decision:**
- ✅ Patients choose email, SMS or both for notifications in their patient profile [00:35:00]

### 16. Launch States (Eligibility) [00:35:00 – 00:45:00]

- The Eligibility screen has a **launch** and a **marketing** state field. Pranali asked what they mean.
- Erica: "they're actually really the same thing… if we just use one terminology the launch state that's fine… There's not a difference between them."
- **Launch states** are the states Ecura goes live with, about **10 for the first couple of months**, with a start around **February / March**.
  - A patient who says in the questionnaire that they are in a launch state can proceed. "If they're not then they cannot proceed."
- Why there is a list apart from restricted states and licensing [00:40:00]:
  - Erica is licensed in almost all 50 states.
  - To see patients in a state, **the business must also be qualified** there, and each state has its own rules for this.
  - A state can be neither restricted nor unlicensed and still be closed to patients until the business qualification is done. Example: Alabama, where she is licensed and the state is not restricted.
  - Applications are submitted for states such as **California, Connecticut and Florida**.
  - States are added to the launch list as Ecura is accepted in them.
- Pranali confirmed she understood [00:45:00].

**Decision:**
- ✅ A patient may proceed only if their state is a launch state. A state outside the launch list is not served, even if it is licensed and not restricted [00:35:00 – 00:45:00]
- ✅ "Launch state" is the one term to use. Launch and marketing states are not different [00:35:00]

### 17. Wrap-up [00:45:00]

- Pranali will send the application URL and credentials so Erica can explore the developed features and request changes.
- Next call: **next week, Thursday**, which is 2026-12-10. The time was not stated.

---

## Feature Change Tracking

Sources searched: `outputs/mom-agent/date-mom/` (Ecura MOMs 2025-08-28 to 2026-11-02), the "MOM" Google Doc (latest tab 02/11/2026), and Dr. Perez's 2026-11-23 email decisions as recorded in project memory. `project-docs/Existing-MoM/` and `feature-mom/` were not searched, because they belong to another client.

| # | Feature | Classification | Earlier Agreement (Date) | Latest Client Requirement (Date @ Timestamp) | What Changed | Status | Linked Action / CR |
|---|---------|----------------|--------------------------|----------------------------------------------|--------------|--------|--------------------|
| 1 | Physician licensed states | Modified | Eligibility shows one list of "physician license states" (2026-10-29 @ 01:00:00); multiple physicians added (2026-11-02) | Licensed states per physician; public website updated (2026-12-02 @ 00:30:00) — "Yep, that's perfect." | Global list → per-physician list; website state list follows | Confirmed in meeting [00:30:00] | A6 |
| 2 | Notification channel | Modified | Patients notified by both SMS (Twilio) and email (AWS SES) — "both would be great" (2026-10-29 @ 00:00:00) | Patient selects email, SMS or both in the patient profile (2026-12-02 @ 00:35:00) | Both channels always → patient's choice per profile | Confirmed in meeting [00:35:00] | A7, O3 |
| 3 | Questionnaire sub-questions | New | No earlier record found in the sources searched. The work-note design has sub-questions per option. | "Sub question for every option" — "Oh yes, if possible. Yes." (2026-12-02 @ 00:30:00) | Work note only → every condition | Proposed — pending impact assessment | A8, O2 |
| 4 | Launch states | Clarified | Patient outside a licensed/serviced state = hard stop (2026-10-26 @ 00:05:00; 2026-11-03 decision) | Serviced = launch state (business-qualified); launch and marketing are one list (2026-12-02 @ 00:35:00 – 00:45:00) | Defines the serviced-state list and its source; no behaviour change requested | Clarified — field structure to confirm | O1 |
| 5 | Review hours closures | Clarified | Review hours in configuration; actual hours pending (2026-10-29 O10, 2026-11-02 O8) | Closures (single / range, all day / reduced, repeating) shown to patients with working hours (2026-12-02 @ 00:10:00) | Adds closures visible to patients | Clarified (shown in build) | O4 |
| 6 | Twilio SMS | Unchanged | Twilio for SMS (2026-10-29 @ 00:00:00) | Client to create an upgraded Twilio account and buy a number (2026-12-02 @ 00:25:00) | — | Unchanged | A2 |
| 7 | ScriptSure eRx | Unchanged | ScriptSure is the eRx vendor (2026-10-29) | Client contacted ScriptSure; quote meeting today; ~2 weeks on their side (2026-12-02 @ 00:30:00) | — | Unchanged — onboarding in progress | A17 (carried) |
| 8 | Provider portal configuration (conditions, questionnaire flags, medication restriction, FAQ versions, rejection library, messaging, Team & access) | Unchanged | Config designs and Dr. Perez's 2026-11-23 answers (per-option flags, FAQ draft/publish/restore, restrictions design approved); user management in Phase 1 (2026-11-02) | Built and demonstrated; "it looks very good" (2026-12-02 @ 00:20:00) | Implementation shown. Per-condition price override (default $39.99) has no earlier client record, and the client made no comment. | Unchanged — client review on dev pending | A1, A3, O5 |
| 9 | Data migration (seed data) | New | No earlier record found in the sources searched | Thinkitive seeds conditions, categories and medications on deployment; client checks the sources (2026-12-02 @ 00:25:00) | New delivery activity | Proposed — pending client review of the list | A4, A5 |

---

## Key Decisions Recap

- ✅ Licensed states are kept per physician. The Eligibility screen and the public website state list change to match [00:30:00]
- ✅ Patients choose email, SMS or both for notifications in their patient profile [00:35:00]
- ✅ A patient may proceed only from a launch state. Licensing and not being restricted are not enough without business qualification [00:35:00 – 00:45:00]
- ✅ "Launch state" is the one term to use. Launch and marketing states are the same thing [00:35:00]
- ✅ Closures are shown to patients alongside the working hours [00:10:00]
- ✅ Erica will review the developed features on the dev environment and send feedback [00:20:00]
- ⏳ Sub-questions per answer option for all conditions: requested "if possible", pending Thinkitive assessment [00:30:00]

---

## Action Items

| # | Timestamp | Action Item | Owner | Deadline | Status |
|---|-----------|-------------|-------|----------|--------|
| A1 | [00:20:00 / 00:45:00] | Send Erica the provider-portal (dev) URL and admin credentials | Pranali Tanpure | After this call | Open |
| A2 | [00:25:00] | Create the upgraded Twilio account ($20), buy a mobile number, and share the credentials with the team | Erica Perez | Not stated | Open |
| A3 | [00:20:00 / 00:45:00] | Explore the developed features on dev and send feedback or change requests | Erica Perez | Not stated | Open |
| A4 | [00:25:00] | Share the data-migration list (entities and the source and key for each) with Erica | Pooja Wagh | Not stated | Open |
| A5 | [00:25:00] | Review the data-migration list, confirm the sources and keys, and name any other data needed | Erica Perez | After A4 | Open |
| A6 | [00:30:00] | Change licensed states to per-physician on the Eligibility screen and on the public website | Thinkitive dev team (Pranali Tanpure) | Not stated | Open |
| A7 | [00:35:00] | Add the notification preference (email / SMS / both) to the patient profile | Thinkitive dev team (Pranali Tanpure) | Not stated | Open |
| A8 | [00:30:00] | Assess sub-questions per answer option for all conditions and confirm with Erica | Pooja Wagh / Thinkitive dev team | Not stated | Open |
| A9 | [00:00:00] | Email Erica the Excel sheet of open questions to answer in place | Pranali Tanpure | After this call | Open |
| A10 | [00:45:00] | Next call: Thursday 2026-12-10 (time not stated) | Pranali Tanpure | 2026-12-10 | Open |
| A11 | — | Carried forward (2026-11-02 #A1–#A9, #A11–#A16, #A18–#A22, #A24–#A32): status unknown. These include the payment vendor (A3), CIF update with NDC IDs (A6), autoresponder and work-note templates (A7, A8), the roles write-up (A9), refund cases (A11), DOB field (A12), red-flag override (A13), timeline (A14) and the work-note price (A21) | As recorded 2026-11-02 | As recorded | Carried forward (2026-11-02) |
| A12 | [00:30:00] | ScriptSure: complete the quote meeting and onboarding (~2 weeks on ScriptSure's side) | Erica Perez | ~2 weeks | Carried forward (2026-11-02 #A17) — In progress |

---

## Open Items / Parking Lot

| # | Item | Notes |
|---|------|-------|
| O1 | Launch / marketing state fields | Erica said they are "really the same thing" and one term is fine [00:35:00]. She then answered "Yes, that is correct" when Pranali described two lists: live states, and states planned for launch [00:35:00]. Her final explanation is one launch list of states patients can be served from now [00:40:00]. Confirm whether the marketing field is removed or kept, and whether "coming soon" states are shown to patients anywhere, e.g. on the website. |
| O2 | Sub-question scope | Depth (one level or nested), which question types, and whether flags and medication restrictions apply to sub-question answers. Erica's reason: some states prefer a dynamic questionnaire [00:30:00]. |
| O3 | Notification preference defaults | The default channel for a new patient, whether at least one channel is required, and whether any messages ignore the preference (e.g. OTP, 2FA, approval/rejection SMS). |
| O4 | Review hours | Erica's actual review hours are still not stated (carried from 2026-11-02 O8). The patient-facing closure notice is agreed in principle; its wording and placement are not shown. |
| O5 | Per-condition pricing | The build allows a price per condition (default $39.99). There is no client statement on whether prices will differ. |
| O6 | Launch timing | About 10 launch states, starting around **February / March** [00:40:00]. The target go-live in project-context.md is **January 2027**. Confirm the go-live versus patient-launch dates. |
| — | Carried forward from 2026-11-02 | O1 payment vendor; O2 red-flag override; O3 card-capture point; O4 DOB and under-18 data; O5 refund details; O6 work-note price; O7 autoresponder escalation; O9 staff and physician permissions; O10 urgent-care data source; O11 development start (overtaken by the build demo, can close); O12 medication list exceptions. |

---

## Next Steps

- Pranali sends the dev provider-portal URL, admin credentials and the questions sheet. Erica explores the build and sends feedback.
- Erica creates the Twilio account and shares the credentials, and completes the ScriptSure quote meeting and onboarding.
- Pooja shares the data-migration list for Erica's review, and Thinkitive assesses sub-questions for all conditions.
- The dev team implements per-physician licensed states (portal and website) and patient notification preferences.
- Next call: **Thursday 2026-12-10** (time not stated).

---

*Generated by MOM Agent (Recorder) | 2026-12-03*
