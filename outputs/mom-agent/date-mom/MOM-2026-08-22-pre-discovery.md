# Minutes of Meeting (MOM)

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Session:** Pre-Discovery – Refined Prototype Walkthrough (Website, Physician Dashboard, Patient Portal) and Timeline
**Date:** 2026-08-22, a Saturday (the transcript title "22 August Erica Parez" has no year). The year matches three things in the call: "launch in January of 2027" `[00:13:41]`; Erica saying earlier times "would work better for me on weekends" `[00:13:10]`; and the Drive recording "22nd august 2026 follow up". Erica: "I haven't started it yet" `[00:00:12]` and "when we first met I gave you… a rough idea" `[00:01:03]` — this is the re-contact a year after the 2025 calls.
**Duration:** ~00:18:35
**Participants:**
- Dr. Erica Perez (Client — Ecura Health; sole provider)
- Anita (Thinkitive — greeted by name; led the call)
- Thinkitive speakers are not labelled in the transcript; other Thinkitive attendees, if any, are not named

**Meeting Type:** Pre-Discovery / Requirement Walkthrough
**Sources:** `project-docs/transcripts/02-22-aug-pre-discovery-erica-perez.txt` — transcript coverage 468/468 lines (100%). Erica's refined prototype screens were shown on screen but are not in `project-docs/`.
**Timestamps:** `M:SS` marker before nearly every line; normalized to `[HH:MM:SS]`. Speakers are not labelled (`>>` only).
**Google Doc:** https://docs.google.com/document/d/1LVnijke7MenzgnBNN-ZeuwmJdpxxTpMUmp2a3KAcSm8/edit?tab=t.g5uvzssaqaa4 (Doc "MOM", tab "22/08/2026" — published 2026-10-28)
**Version:** 1.1 (2026-10-28 — Agenda and Review of Previous Minutes added; earlier-call references updated to 2025-08-28 / 2025-09-04; year confirmed)

---

## Executive Summary

A year after the 2025 calls, Dr. Erica Perez walked Thinkitive through a refined prototype of the public website, the physician dashboard and the patient portal. She changed one earlier requirement. Red-flag responses no longer stop the patient during the questionnaire: the patient completes the questionnaire and gets a referral to in-person care at the end of the visit, through a decision tree. State and sex eligibility remain hard stops. New requirements:
- Medications the patient is allergic to, or that are inappropriate while breastfeeding, are greyed out.
- Patients can upload photos (for rashes).
- A patient portal shows visit history, prescriptions and messages, and lets the patient start a new visit.
- A structured messaging centre with auto-responses, escalation rules and provider reply templates keeps a solo provider from being flooded with messages.

Erica plans to launch in January 2027 and to start in about two weeks, once her lawyers finish; Thinkitive estimated two to three months to build. This is the MVP: labs will be added in a later phase, so the build must be extensible. Erica will send the prototype file and an auto-response document; Thinkitive will return a final estimate. Next call is Wednesday at 1:00 PM Erica's time.

---

## Agenda

**Agenda source:** No agenda recorded — no meeting invite or agenda document found in `project-docs/` or pasted, and no agenda was stated by the host. At the start Erica offered to show "what I've been working on and… what I would like for you guys to like um help me with" `[00:00:12 – 00:00:24]`.

**Topics discussed outside the agenda:** Not applicable (no agenda recorded) — see Discussion #1–#11

---

## Review of Previous Minutes

**Previous MOM:** `MOM-2025-09-04-feature-list-costing` (2025-09-04) — local Markdown; not yet published to Google Docs
**Approval:** Not discussed in this meeting
**Corrections to previous minutes:** None

### Previous Action Items Status

| # | From MOM (Date) | Action Item | Owner | Original Deadline | Status | Evidence |
|---|-----------------|-------------|-------|-------------------|--------|----------|
| 1 | 2025-09-04 #1 (carried from 2025-08-28 #3) | Present the estimation and timeline | Ganesh (Thinkitive) | Not stated | Not discussed — status unknown, carried forward | — (the 2025 estimate was not mentioned; a new final estimation was promised `[00:11:56]` — AI-3) |
| 2 | 2025-09-04 #2 | Review Erica's feature-list comments; reconcile refill request, payment step, optional patient queue, roles & permissions | Thinkitive (owner suggested: Anita) | Not stated | Not discussed — status unknown, carried forward | — |
| 3 | 2025-09-04 #3 | Confirm the eRx vendor ("short script") with Erica | Thinkitive (owner suggested: Anita) | Not stated | Not discussed — status unknown, carried forward | — |
| 4 | 2025-09-04 #4 | Agree the estimate, sign the MSA and pay 10% to start discovery | Dr. Erica Perez | After the estimate is shared | Not started — carried forward | [00:13:49 – 00:14:00] "I'm still talking to like my lawyers… maybe like in the next two weeks is something that we could… start" |

---

## Discussion Summary

### 1. Website — Condition List, Condition Preview and Start Visit [00:00:51 – 00:01:46]

- Erica refined the rough idea from the first meeting `[00:01:03]`.
- Patient sees a list of conditions → selects one → gets a **preview of the condition, showing the price** and the medications they would receive → clicks to start the visit → signs in `[00:01:20 – 00:01:46]`.

---

### 2. Eligibility Hard Stops — State and Sex [00:01:46 – 00:02:27]

- **State** — a few states do not accept asynchronous care: e.g., selecting **Alaska** blocks the visit; **Alabama** can continue `[00:01:50 – 00:02:00]`.
- **Sex** — "If they're male, obviously they can't. Like for this particular condition, they can't. So they get a hard stop here." `[00:02:07 – 00:02:11]`
- Thinkitive confirmed a dynamic questionnaire can capture responses `[00:02:18]`.

---

### 3. Red Flags — Decision Tree with Referral at End of Visit (change) [00:02:27 – 00:03:58]

- Erica: "the thing I kind of changed a little bit… before when we talked I said… that's like a hard stop. But now what I want is… a decision tree in which where if the patient chooses… responses that are like red flags at the end of the visit they get… a referral… stating that they need to go see someone in person rather than getting like the hard stop during the questionnaire." `[00:02:27 – 00:03:04]`
- The patient finishes the questionnaire, then gets the referral; e.g., choosing fever or chills still lets them continue through the visit `[00:03:09 – 00:03:20]`.
- Thinkitive: the patient's medical information is recorded and a plan can be suggested later `[00:03:27]`.
- The system analyzes the responses and the referral is sent to the patient `[00:03:39 – 00:03:51]`.
- Thinkitive: "we are clear about that. And yes, we can do hard stop as well as dynamic questions." `[00:05:49]`

---

### 4. Medication Filtering — Allergies and Breastfeeding [00:04:10 – 00:04:38]

- If a patient is allergic to a medication, it does not show as an option — it is **greyed out** `[00:04:10 – 00:04:22]`.
- If the patient is breastfeeding, medications not appropriate for breastfeeding are greyed out `[00:04:28 – 00:04:32]`.

---

### 5. Photo Upload [00:04:40 – 00:04:52]

- Patients must be able to **upload photos** — Erica will treat some rashes `[00:04:46]`.

---

### 6. Messaging — Structured Topics, Auto-Responses and Escalation [00:04:57 – 00:05:46, 00:09:46 – 00:11:48]

- Patients select what their message is about instead of typing freely, and get an **auto-response** for common questions `[00:05:03 – 00:05:24]`.
  - "I didn't get my prescription" within **less than four hours** → automatic response that it takes time `[00:05:24 – 00:05:41]`.
  - Not received for **over a day** → becomes a provider issue → message goes to Erica `[00:10:52 – 00:11:02]`.
  - **Serious side effect** (e.g., trouble breathing, chest pain) → automatic message to call 911 / seek immediate care `[00:11:06 – 00:11:27]`.
  - Frequently asked, not serious → auto-response; "in between" → comes to Erica in the physician dashboard `[00:11:27 – 00:11:43]`.
- Thinkitive asked whether messaging is real-time chat; Erica: "like a charting message", but limited `[00:09:46 – 00:10:00]`. If the patient chooses "something else", they can write a whole message `[00:10:00 – 00:10:07]`.
- Reason: "I'm a solo provider and getting like hundreds of messages is going to be an issue" `[00:10:09 – 00:10:20]`.
- Erica has another document listing which topics get auto-responses and which go to the provider; she will send it `[00:10:25 – 00:10:47]`.
- Provider side: messages listed in the dashboard; Erica replies using **templates** for frequently common issues `[00:09:00 – 00:09:23]`.

---

### 7. Physician Dashboard — Visit Review [00:06:02 – 00:07:46]

- Dashboard shows the patient's responses summarized, visit history, uploaded photos; the system auto-populates a visit `[00:06:24 – 00:06:50]`.
- Indicators: "everything is mostly green"; a contraindicated antibiotic is greyed out `[00:06:50 – 00:07:00]`.
- Erica confirms she saw it, then either **edits the medication**, **rejects the visit**, or **approves** — "streamline this" `[00:07:05 – 00:07:20]`.
- On approval the patient gets an **SMS** about their medication `[00:07:20 – 00:07:25]`.

---

### 8. Patient Portal [00:07:46 – 00:09:46]

- Thinkitive asked Erica to share the website and provider dashboard and asked about the patient side `[00:07:46 – 00:07:52]`.
- After completing a visit the patient can go to their portal: visit history, prescriptions, messages, **start a new visit**, information about the prescription `[00:08:10 – 00:09:41]`.
- From Messages the patient selects the issue (e.g., side effects) and the message goes to the provider dashboard `[00:08:36 – 00:08:55]`.

---

### 9. Estimate, Timeline and Engagement Start [00:11:50 – 00:15:33]

- Thinkitive: the scope is now well defined; once Erica shares the file, Thinkitive will provide the **final estimation** `[00:11:50 – 00:12:01]`.
- Erica plans to **launch in January 2027** `[00:13:36]`; she is still talking with her lawyers, so the engagement could start in **the next two weeks** `[00:13:49 – 00:14:00]`.
- Thinkitive: finalize next week; **start discovery after two weeks** `[00:14:22 – 00:14:26]`.
- Thinkitive: build will take **approximately two to three months**; starting "August September" it will be ready by January `[00:14:30 – 00:15:03]`.
- Erica agreed, and asked to break the work up so it is functioning well — ideally by late December `[00:15:11 – 00:15:28]`.

**Decision:**
- ✅ Target launch January 2027; aim to have it working by late December `[00:13:36, 00:15:22]`

---

### 10. Phase 1 = MVP; Labs in a Future Phase [00:15:33 – 00:17:02]

- "This is like kind of like the first phase" — in future Erica plans to add **labs** to the medical record, and asked that the build allow labs to be incorporated later `[00:15:33 – 00:16:07]`.
- Thinkitive: develop the MVP first and add functionality later; the team will make sure new features can be added easily `[00:16:15 – 00:16:37]`.
- Erica: "right now this is like the MVP… labs and like other things… will come up" `[00:16:40 – 00:16:50]`.

**Decision:**
- ✅ Current scope is the MVP; labs are a future addition and the architecture must allow it `[00:16:32 – 00:16:45]`

---

### 11. Next Meeting and Scheduling [00:12:18 – 00:13:23, 00:17:05 – 00:18:35]

- Thinkitive asked for Tuesday or Wednesday to discuss the final costing and start the engagement `[00:12:21]`.
- Weekday mornings are hard for Erica; the earliest she can do is **1:00 PM her time** on weekdays; earlier times work better on weekends `[00:12:41 – 00:13:16]`.
- Agreed: **Wednesday, 1:00 PM** (Erica's time) is ideal; she will rearrange patients, and will tell Thinkitive if she cannot make it; Thinkitive can reschedule `[00:17:23 – 00:18:08]`.
- Thinkitive asked Erica to send the document **today** `[00:18:27]`.

**Decision:**
- ✅ Next call Wednesday at 1:00 PM Erica's time `[00:17:41]`

---

## Feature Change Tracking

| # | Feature | Classification | Earlier Agreement (Date) | Latest Client Requirement (Date @ Timestamp) | What Changed | Status | Linked Action / CR |
|---|---------|----------------|--------------------------|----------------------------------------------|--------------|--------|--------------------|
| 1 | Condition questionnaires & hard stops — red flags | **Modified** | Red-flag symptom → system says not appropriate; patient cannot proceed (hard stop during questionnaire) (2025-08-28 @ 00:05:58) | "now what I want is… a decision tree… red flags at the end of the visit they get… a referral… rather than getting like the hard stop during the questionnaire" (2026-08-22 @ 00:02:27) | Previous: hard stop mid-questionnaire. Requested: patient completes the questionnaire; decision tree issues a referral to in-person care at the end | Proposed — pending client confirmation / impact assessment (Thinkitive said "we can do hard stop as well as dynamic questions" `[00:05:49]` — feasibility, no impact assessment) | AI-3 |
| 2 | Condition questionnaires & hard stops — state eligibility | Clarified | States prohibiting async care are excluded (2025-08-28 @ 00:05:04) | Example: Alaska blocked, Alabama allowed (2026-08-22 @ 00:01:50) | No change — clarification | — | — |
| 3 | Condition questionnaires & hard stops — sex eligibility | New | No earlier record found (2025-08-28, 2025-09-04) | Male patient for a female-only condition → hard stop (2026-08-22 @ 00:02:07) | First record | Proposed — pending client confirmation / impact assessment | AI-3 |
| 4 | Condition catalogue & condition pages | Clarified | Categories and condition info page listing medications (2025-08-28 @ 00:03:52) | Preview also shows the **price**; "start the visit" button (2026-08-22 @ 00:01:31) | No change — clarification | — | — |
| 5 | Medication selection — allergy / breastfeeding filtering | New | No earlier record found (2025-08-28 captured allergies and left contraindications to provider Edit) | Allergic or breastfeeding-inappropriate medications greyed out (2026-08-22 @ 00:04:10) | First record | Proposed — pending client confirmation / impact assessment | AI-3 |
| 6 | Photo upload | New | No earlier record found (2025-09-04 covered ID card upload only) | Patients upload photos (rashes) (2026-08-22 @ 00:04:46) | First record | Proposed — pending client confirmation / impact assessment | AI-3 |
| 7 | Patient portal | Clarified | Thinkitive feature list: medication details, eRx status, visit details (2025-09-04 @ 00:03:59 – 00:04:18, Proposed) | Visit history, prescriptions, messages, start new visit (2026-08-22 @ 00:08:10) | No change — Erica's prototype matches and details the proposed portal | — | AI-3 |
| 8 | Messaging — auto-responses, escalation, templates | New | Earlier record: secure messages in the provider portal only (2025-09-04 @ 00:02:10) — no rules | Topic-based messages, auto-responses, escalation rules (<4 h, >1 day, serious side effect → 911), provider templates, free text for "something else" (2026-08-22 @ 00:05:03, 00:09:46) | First record of the structured-messaging rules | Proposed — pending client confirmation / impact assessment | AI-2, AI-3 |
| 9 | Provider review queue (approve / edit / decline) | Clarified | Queue, detail view, approve / edit / decline + refund (2025-08-28 @ 00:08:16); dashboard and charting (2025-09-04 @ 00:01:20) | Dashboard adds summarized responses, photos, auto-populated visit, green indicators, contraindicated antibiotic greyed out, "confirm I saw this" (2026-08-22 @ 00:06:24) | No change — clarification of the same flow | — | — |
| 10 | Notifications | Clarified | Patient gets approval / decline message (2025-08-28 @ 00:09:05); SMS, email, in-app configurable (2025-09-04 @ 00:04:18) | Patient gets an **SMS** on approval (2026-08-22 @ 00:07:20) | No change — channel stated | — | — |
| 11 | Project timeline & launch | New | Earlier record: delivery process only — ~2 weeks discovery, milestones, 4–5 weeks support (2025-09-04 @ 00:05:48); no dates | Launch January 2027; start in ~2 weeks; 2–3 months build; working by late December (2026-08-22 @ 00:13:36) | First record of a launch date and build duration | Confirmed in meeting [00:15:11] (Thinkitive: "ready till the January"; Erica: "yes that that works") — impact not yet assessed | AI-3 |
| 12 | Phasing — MVP now, labs later | New | No earlier record found (2025-09-04: roles & permissions as "should have", second phase — a different item) | Labs in a future phase; build must be extensible (2026-08-22 @ 00:15:33) | First record | Confirmed in meeting [00:16:32 – 00:16:45] (Thinkitive and Erica both agreed MVP first) — impact not yet assessed | AI-5 |

Unchanged (not re-discussed in this call): asynchronous visit model, single provider, e-prescribing, payment & refunds, custom build / mobile friendly.

**History searched:** `outputs/mom-agent/date-mom/MOM-2025-08-28-pre-discovery.md` and `MOM-2025-09-04-feature-list-costing.md` are the earlier Ecura calls and were used for every comparison above. The other Ecura Date MOMs (2026-08-26 onwards) are later meetings. `MOM-2026-10-09-team-discussion.md` covers another client. `outputs/mom-agent/feature-mom/` was compiled from these same transcripts. `project-docs/Existing-MoM/` covers another client. Google Docs folder 18NIMvveiZQf6Ia5prQc2MROsoTE--u_R has no MOM Docs (`gdoc.js list`, 2026-10-28).

---

## Key Decisions Recap

| # | Timestamp | Decision | Status |
|---|-----------|----------|--------|
| 1 | [00:13:36] | ✅ Target launch January 2027; ideally working by late December | Confirmed |
| 2 | [00:16:32] | ✅ Current scope is the MVP; labs come later and the build must be extensible | Confirmed |
| 3 | [00:17:41] | ✅ Next call Wednesday at 1:00 PM Erica's time | Confirmed |
| 4 | [00:02:27] | Red flags → decision tree with referral at end of visit (replaces mid-questionnaire hard stop) | Pending Review (change request) |

---

## Action Items

| # | Timestamp | Action Item | Owner | Deadline | Status |
|---|-----------|-------------|-------|----------|--------|
| 1 | [00:03:58], [00:18:27] | Send the refined prototype file (website, physician dashboard, patient portal) | Dr. Erica Perez | Same day (2026-08-22) | Open |
| 2 | [00:10:25] | Send the auto-response document (which message topics get auto-responses and which go to the provider) | Dr. Erica Perez | Not stated | Open |
| 3 | [00:11:56] | Review the shared file and provide the final estimation — Carried forward (2025-09-04 #1) | Anita (Thinkitive) — reassigned from Ganesh: Anita committed to the final estimation in this call [00:11:56] | Wednesday call (2026-08-26) | Open |
| 4 | [00:12:32], [00:17:41] | Check schedule and confirm Wednesday 1:00 PM, or tell Thinkitive to reschedule | Dr. Erica Perez | Before Wednesday (2026-08-26) | Open |
| 5 | [00:16:32] | Inform the Thinkitive team that the MVP must allow labs and other features to be added later | Anita (Thinkitive) | Not stated | Open |
| 6 | [00:14:17] | Send the meeting invitation; finalize next week and plan discovery start after two weeks | Anita (Thinkitive) | Next week | Open |
| 7 | — | Carried forward (2025-09-04 #2): review Erica's feature-list comments; reconcile refill request, payment step, optional patient queue, roles & permissions | Thinkitive (owner suggested: Anita) | Not stated | Open |
| 8 | — | Carried forward (2025-09-04 #3): confirm the eRx vendor ("short script") with Erica | Thinkitive (owner suggested: Anita) | Not stated | Open |
| 9 | [00:13:49] | Carried forward (2025-09-04 #4): agree the estimate, sign the MSA and pay 10% to start discovery | Dr. Erica Perez | ~2 weeks (after her lawyers) | Open |

---

## Open Items / Parking Lot

| # | Item | Notes |
|---|------|-------|
| 1 | Red-flag referral — change request | Requested `[00:02:27]`; Thinkitive confirmed feasibility only; include in estimate and confirm |
| 2 | Referral content and delivery | "it gets sent to them" `[00:03:44]` — channel and format not defined |
| 3 | Full list of states not accepting async care | Only Alaska (blocked) and Alabama (allowed) given as examples `[00:01:50]` |
| 4 | Which conditions have a sex restriction | "for this particular condition" `[00:02:07]` — per-condition list not given |
| 5 | Auto-response rules | Pending Erica's auto-response document `[00:10:25]` |
| 6 | Start date vs timeline | Thinkitive said "August September" start for a January launch `[00:15:03]`; Erica's start depends on her lawyers (~2 weeks) — start date not fixed |
| 7 | Time zone for "1:00 PM my time" | Erica's time zone not stated in this call (on 2025-08-28 she said she would settle in Connecticut permanently) |
| 8 | Labs scope | Future phase — scope and timing not defined `[00:15:47]` |
| 9 | Speaker names | Thinkitive speakers are not labelled; only Anita is named |
| 10 | 2025 estimate and feature list | Neither was referred to in this call; whether the 2025-09-04 feature list is still the baseline is not stated |

---

## Next Steps

- Erica sends the prototype file and the auto-response document.
- Thinkitive prepares the final estimate.
- Call on Wednesday (2026-08-26) at 1:00 PM Erica's time to discuss costing and the engagement start.

---

*Generated by MOM Agent | 2026-10-27 | Revised v1.1 | 2026-10-28*
