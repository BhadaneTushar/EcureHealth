# Minutes of Meeting (MOM)

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Session:** Pre-Discovery – Feature List Walkthrough and Delivery Process
**Date:** 2025-09-04. The transcript title "4 Sept Erica Parez" has no year. The year comes from the Drive recording name "4th sept 2025 2nd call", and this is the "Thursday, same time" follow-up agreed on 2025-08-28 `[00:14:24]`. Confirmed by the user on 2026-10-28.
**Duration:** ~00:07:07 captured (transcript starts and ends mid-sentence — see Open Items)
**Participants:**
- Dr. Erica Perez (Client — Ecura Health)
- Anita (Thinkitive — presented the feature list; name from the transcript README, speakers are not labelled)
- Ganesh (Thinkitive — named in the call `[00:00:00]`, `[00:04:47]`; presented the development process)

**Meeting Type:** Pre-Discovery / Proposal
**Sources:** `project-docs/transcripts/04-04-sep-feature-list-costing-erica-perez.txt` — transcript coverage 180/180 lines (100%). The feature list document (with Erica's comments) is not in `project-docs/`.
**Timestamps:** `M:SS` marker before nearly every line; normalized to `[HH:MM:SS]`. Speakers are not labelled (`>>` only).
**Google Doc:** https://docs.google.com/document/d/1LVnijke7MenzgnBNN-ZeuwmJdpxxTpMUmp2a3KAcSm8/edit?tab=t.j5ojio8o6ndh (Doc "MOM", tab "04/09/2025" — published 2026-10-28)
**Version:** 1.1 (2026-10-28 — date corrected from 2026-09-04 to 2025-09-04; Agenda and Review of Previous Minutes added; Feature Change Tracking re-based on the only earlier call, 2025-08-28)

---

## Executive Summary

This was the second Ecura call, one week after the first. Thinkitive walked Dr. Erica Perez through the feature list built from her PPT (patient portal, provider portal, integrations). Erica had already added comments to the document and had no questions. The list follows the 2025-08-28 flow (condition-based questions and medications, provider approval, e-prescribing to the patient's pharmacy) and adds detail: ID card upload, pharmacy search by location or zip code, visit notes with digital sign, secure messages, configurable drugs and questions per condition, and roles and permissions kept as "should have" for a second phase. Integrations named were Stripe for card payments, "short script" for e-prescription and SendGrid for email/SMS, with SMS / email / in-app notifications. Two feature-list items differ from Erica's 2025-08-28 flow and need checking: a patient refill request, and a payment step placed after approval. Ganesh then explained the delivery process: estimate and timeline → MSA → 10% → about two weeks of discovery → milestones with milestone-based payments → 4–5 weeks of post-production support, after which the client owns the system. The transcript ends before the costing and timeline were presented.

---

## Agenda

**Agenda source:** Stated by host `[00:00:00]` — "[walk] you through again that feature list and after that Ganesh will discuss with you costing and timeline." No meeting invite or agenda document found in `project-docs/` or pasted.

| # | Agenda Item (Planned) | Covered | Discussion Ref |
|---|-----------------------|---------|----------------|
| 1 | Feature list walkthrough (Anita) | Covered | Discussion #1–#5 [00:00:00 – 00:04:45] |
| 2 | Costing and timeline (Ganesh) | Partially covered — carried forward | Discussion #6 [00:04:47 – 00:07:07]. The delivery process was presented, but the transcript ends before the costing and timeline figures |

**Topics discussed outside the agenda:** None

---

## Review of Previous Minutes

**Previous MOM:** `MOM-2025-08-28-pre-discovery` (2025-08-28) — local Markdown; not yet published to Google Docs
**Approval:** Not discussed in this meeting
**Corrections to previous minutes:** None

### Previous Action Items Status

| # | From MOM (Date) | Action Item | Owner | Original Deadline | Status | Evidence |
|---|-----------------|-------------|-------|-------------------|--------|----------|
| 1 | 2025-08-28 #1 | Share the slide deck (PPT) of the patient and provider flow | Dr. Erica Perez | Before the Thursday call (2025-09-04) | Done | [00:00:31] "it is pretty much aligned with your PPT and what requirement you had shared with us" |
| 2 | 2025-08-28 #2 | Create a detailed feature list from Erica's PPT | Anita (Thinkitive) | Thursday call (2025-09-04) | Done | [00:00:00] "[walk] you through again that feature list"; [00:00:23] Erica: "I put some of my comments on there" |
| 3 | 2025-08-28 #3 | Prepare the timeline and cost estimation | Thinkitive (speaker not named) | Thursday call (2025-09-04) | In progress — carried forward | [00:00:06] "Ganesh will discuss with you costing and timeline"; [00:05:22] "After that we will show you like estimation and timeline" — figures not captured before the transcript ends |
| 4 | 2025-08-28 #4 | Post Thinkitive email IDs in the meeting chat | Anita (Thinkitive) | In meeting | Done (in the 2025-08-28 meeting) | 2025-08-28 [00:15:26] "Erica, I have added email ID into the chat" |
| 5 | 2025-08-28 #5 | Hold the follow-up call on Thursday, same time | Thinkitive (speaker not named) | Thursday 2025-09-04 | Done | This meeting (2025-09-04) |

---

## Discussion Summary

### 1. Feature List Review — Overview [00:00:00 – 00:00:38]

- Anita would walk through the feature list again, then Ganesh would discuss costing and timeline `[00:00:00 – 00:00:06]`.
- Erica: no questions; "I put some of my comments on there" `[00:00:23 – 00:00:28]`.
- Thinkitive: the list is aligned with Erica's PPT and the requirements she shared `[00:00:31]`.

---

### 2. Patient Flow Summary [00:00:39 – 00:01:20]

- Patient logs in, searches location / address, selects a condition → condition-based questions → medications populated for the condition → provider receives the prescription request and approves → patient pays → visit notes created `[00:00:39 – 00:01:16]` (payment step position — see Open Items).

---

### 3. Provider Portal Features [00:01:20 – 00:03:20]

- Dashboard with pending request count `[00:01:20 – 00:01:24]`.
- Patient queue — "or we can remove that as well" (Thinkitive) `[00:01:27]`.
- Patient charting: questions filled, answers, condition `[00:01:31 – 00:01:40]`.
- Prescription management; questions developed per condition, shown on the website or patient portal `[00:01:40 – 00:01:51]`.
- Secure messages, pending cases, wait time `[00:02:10 – 00:02:20]`.
- Patient details: responses, history `[00:02:20 – 00:02:24]`.
- Visit action: personalized view before approval, **visit note generation with digital sign** `[00:02:31 – 00:02:41]`.
- **Decisions configuration** — configure which drugs show for each condition `[00:02:41 – 00:02:52]`.
- Prescription requests from the website: approve / deny / decline `[00:02:52 – 00:03:03]`.
- Settings: "you have mentioned you don't require roles and permission. So we have keep as a should have so we can keep as a second place as of now." — Erica: "Mhm." `[00:03:03 – 00:03:15]`
- Customized questions per condition, displayed on the patient side `[00:03:16 – 00:03:20]`.

---

### 4. Patient Portal Features [00:03:20 – 00:04:25]

- Login; **ID card upload**; select location; choose pharmacy `[00:03:20 – 00:03:33]`.
- Pharmacy list comes from the third-party e-prescription service; search by location or **zip code** `[00:03:33 – 00:03:49]`.
- Condition-based questions (configured in the provider portal) completed by the patient `[00:03:49 – 00:03:59]`.
- Medication details; **"They can request for the refill as well"**; status of their medication / e-prescription `[00:03:59 – 00:04:09]` — see Open Items.
- Consent; online payment; visit details `[00:04:09 – 00:04:18]`.
- **SMS, email and in-app notifications** configurable `[00:04:18]`.

---

### 5. Third-Party Integrations [00:01:51 – 00:02:05, 00:04:25 – 00:04:34]

- Card payments: **Stripe** `[00:01:51]`.
- E-prescription: "short script" (as spoken) `[00:01:56]`.
- Email and SMS notifications: **SendGrid** `[00:01:56 – 00:02:01]` (SMS provider not separately named).
- Erica: no questions `[00:04:34]`.

---

### 6. Development Process (Ganesh) [00:04:42 – 00:07:07]

- Requirement and proposal phase → feature list → **estimation and timeline** → if agreed, **master service agreement (MSA)** → **10% payment** to start `[00:05:17 – 00:05:42]`.
- **Discovery** before development: workflows, designs, Erica's approval, exact deliverables — "it takes like two weeks of time" `[00:05:48 – 00:06:12]`.
- Project divided into **milestones** ("probably like two months"), each with allocated features and an allocated amount, paid on delivery of each milestone `[00:06:12 – 00:06:34]`.
- After production, **4–5 weeks of support**; Erica owns the complete system `[00:06:34 – 00:06:43]`.
- Team: project manager, development lead, UX engineer, business analyst, 1–2 back-end and 1–2 front-end engineers, QA `[00:06:43 – 00:06:54]`.
- For Ecura: provider portal, patient portal and integrations `[00:07:00 – 00:07:07]` — transcript ends here.

---

## Feature Change Tracking

| # | Feature | Classification | Earlier Agreement (Date) | Latest Client Requirement (Date @ Timestamp) | What Changed | Status | Linked Action / CR |
|---|---------|----------------|--------------------------|----------------------------------------------|--------------|--------|--------------------|
| 1 | Refills | New | No earlier record found (2025-08-28 flow ends with a visit summary) | Thinkitive feature list: patient "can request for the refill" (2025-09-04 @ 00:03:59) — said by Thinkitive, not requested by Erica | First record (Thinkitive feature list); Erica raised no objection | Proposed — pending client confirmation / impact assessment | AI-2 |
| 2 | Payment & refunds — charge timing | Clarified | Patient submits payment, then the provider receives the information; card payment before the summary (2025-08-28 @ 00:00:55, 00:07:35) | Feature list: provider approves, "and from there they can… pay the payment" (2025-09-04 @ 00:01:04, 00:04:09) | Not a client change request. The feature-list wording moves payment after approval — to reconcile (Open Item 7) | — | AI-2 |
| 3 | Payment & refunds — payment provider | Clarified | "Some type of credit card payment" (2025-08-28 @ 00:07:35) | Stripe (2025-09-04 @ 00:01:51) | No change — provider named in the feature list | — | — |
| 4 | Provider admin & configuration — roles & permissions | New | No earlier record found in the 2025-08-28 transcript | "You have mentioned you don't require roles and permission" → kept as "should have", second phase; Erica: "Mhm" (2025-09-04 @ 00:03:07 – 00:03:15) | First record — Erica's earlier statement is not in the 2025-08-28 transcript (possibly in her feature-list comments) | Proposed — pending client confirmation / impact assessment | AI-2 |
| 5 | Provider admin & configuration — drug and question configuration per condition | New | No earlier record found (2025-08-28: medications prepopulated per condition, no configuration discussed) | Configure which drugs show per condition; customized questions per condition (2025-09-04 @ 00:02:47, 00:03:16) | First record (Thinkitive feature list) | Proposed — pending client confirmation / impact assessment | — |
| 6 | E-prescribing & pharmacy integration | Clarified | Thinkitive integrates eRx; prescription goes to the patient-selected pharmacy (2025-08-28 @ 00:11:04) | Pharmacy list from the eRx service, search by location or zip code; "short script" named (2025-09-04 @ 00:03:38, 00:01:56) | No change — vendor named by Thinkitive, not confirmed by Erica | — | AI-3 |
| 7 | Notifications | Clarified | Provider alert "either by email or text message"; patient approval/decline messages (2025-08-28 @ 00:08:07) | SMS, email and in-app notifications configurable; SendGrid (2025-09-04 @ 00:04:18, 00:01:56) | No change — in-app added by Thinkitive's list | — | — |
| 8 | Provider review queue | Clarified | Queue, patient detail, one-click approve, edit, decline + refund (2025-08-28 @ 00:08:16) | Dashboard with pending count, charting, visit note with digital sign, approve / deny / decline; Thinkitive: queue "we can remove that as well" (2025-09-04 @ 00:01:20 – 00:03:03) | No change — queue removal was a Thinkitive aside, not decided | — | AI-2 |
| 9 | Patient account, verification & intake | Clarified | Login with "some type of verification" (2025-08-28 @ 00:04:47) | ID card upload at login (2025-09-04 @ 00:03:27) | No change — verification method detailed | — | — |
| 10 | Patient portal (medication / eRx status, visit details) | New | No earlier record found (2025-08-28: summary after submit only) | Patient sees medication details, eRx status and visit details (2025-09-04 @ 00:03:59 – 00:04:18) | First record (Thinkitive feature list) | Proposed — pending client confirmation / impact assessment | — |
| 11 | Messaging (secure messages) | New | No earlier record found | Provider sees secure messages (2025-09-04 @ 00:02:10) | First record (Thinkitive feature list) | Proposed — pending client confirmation / impact assessment | — |
| 12 | Project timeline & delivery | New | No earlier record found (2025-08-28: indicative cost 10k–20k only) | ~2 weeks discovery; milestones "probably like two months"; milestone-based payments; 4–5 weeks support (2025-09-04 @ 00:05:48 – 00:06:38) | First record (Thinkitive process) | Proposed — pending client confirmation / impact assessment | AI-1 |

Unchanged: condition → questions → medication → provider approval; consent; custom build owned by Ecura.

**History searched:** `outputs/mom-agent/date-mom/MOM-2025-08-28-pre-discovery.md` is the only earlier Ecura call and was used for every comparison. The other Ecura Date MOMs (2026-08-22 onwards) are later meetings. `MOM-2026-10-09-team-discussion.md` covers another client. `outputs/mom-agent/feature-mom/` was compiled from these same transcripts. `project-docs/Existing-MoM/` covers another client. Google Docs folder 18NIMvveiZQf6Ia5prQc2MROsoTE--u_R has no MOM Docs (`gdoc.js list`, 2026-10-28).

---

## Key Decisions Recap

| # | Timestamp | Decision | Status |
|---|-----------|----------|--------|
| 1 | [00:00:23], [00:04:34] | Erica has no questions on the feature list (her comments are in the document); Thinkitive states it is aligned with her PPT | Noted — not a decision |
| 2 | [00:03:12] | Roles and permissions kept as "should have" for a second phase | Pending Review (Erica acknowledged "Mhm" `[00:03:15]`; no explicit agreement) |
| 3 | [00:01:51] | Integrations: Stripe, "short script" eRx, SendGrid | Pending Review (Erica did not object; vendor confirmation not recorded) |

---

## Action Items

| # | Timestamp | Action Item | Owner | Deadline | Status |
|---|-----------|-------------|-------|----------|--------|
| 1 | [00:05:22] | Present the estimation and timeline (not captured in this transcript) — Carried forward (2025-08-28 #3) | Ganesh (Thinkitive) — owner named in this call: "Ganesh will discuss with you costing and timeline" [00:00:06]; originally Thinkitive (speaker not named) | Not stated | Open |
| 2 | [00:00:23], [00:03:59] | *Suggested (not stated in call):* review Erica's comments in the feature list; reconcile the refill request, payment step, optional patient queue and roles & permissions with Erica's 2025-08-28 flow | Thinkitive (owner suggested: Anita) | Not stated | Open |
| 3 | [00:01:56] | *Suggested (not stated in call):* confirm the eRx vendor ("short script") with Erica | Thinkitive (owner suggested: Anita) | Not stated | Open |
| 4 | [00:05:37] | Agree the estimate, sign the MSA and pay 10% to start discovery | Dr. Erica Perez | After the estimate is shared | Open |

---

## Open Items / Parking Lot

| # | Item | Notes |
|---|------|-------|
| 1 | Costing and timeline not captured | Ganesh was to discuss costing and timeline `[00:00:06]`; the transcript ends at `[00:07:07]` before it. Confirm the figures quoted |
| 2 | Partial transcript | Starts mid-sentence ("swap you through again that feature list") and ends mid-sentence |
| 3 | Refill request in the feature list | Thinkitive item `[00:03:59]`; not part of Erica's 2025-08-28 flow — confirm whether it is in scope |
| 4 | Patient queue "can remove" | Thinkitive aside `[00:01:27]` — keep or remove not decided; the queue was part of Erica's 2025-08-28 flow |
| 5 | Erica's comments on the feature list | Comments were added in the document `[00:00:23]`; not available in `project-docs/` |
| 6 | SMS provider | SendGrid named for email and SMS `[00:01:56]`; a separate SMS provider was not named |
| 7 | Payment step | Feature list reads as pay after approval `[00:01:04]`; on 2025-08-28 Erica described payment before the provider receives the visit `[00:00:55]` |
| 8 | Milestone duration | "probably like two months" `[00:06:18]` — per milestone or in total is unclear |
| 9 | Roles and permissions | Thinkitive cites Erica as saying they are not required `[00:03:07]`; that statement is not in the 2025-08-28 transcript |

---

## Next Steps

- Thinkitive shares the estimation and timeline; Erica signs the MSA and pays 10%.
- Discovery starts after the contract.

---

*Generated by MOM Agent | 2026-10-27 | Revised v1.1 | 2026-10-28*
