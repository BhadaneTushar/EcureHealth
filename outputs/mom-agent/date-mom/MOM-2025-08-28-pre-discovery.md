# Minutes of Meeting (MOM)

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Session:** Pre-Discovery – Requirement Introduction and Prototype Slide Walkthrough
**Date:** 2025-08-28 (transcript title says "18 August Erica Parez", no year). Date set from evidence and confirmed by the user on 2026-10-28: (1) in the 2026-08-26 call (transcript titled "23 August") Anita says "it was 28th August 2025 when we" first met, and Erica answers "it's a one year" `[00:02:04 – 00:02:12]`; (2) this call mentions "a long weekend this week" and Labor Day `[00:15:13 – 00:15:18]` (Labor Day 2025 = 1 Sep); (3) the follow-up was agreed for "Thursday, same time" `[00:14:24]`, which matches the Drive recording "4th sept 2025 2nd call" (Thursday, one week later).
**Duration:** ~00:15:46
**Participants:**
- Dr. Erica Perez (Client — Ecura Health; sole provider)
- Anita (Thinkitive — named in the call; posted the email IDs)
- Thinkitive speaker, not named in the transcript (led the commercial discussion — custom build, cost, next meeting)

**Meeting Type:** Pre-Discovery / Requirement Introduction
**Sources:** `project-docs/transcripts/01-18-aug-pre-discovery-erica-perez.txt` — transcript coverage 392/392 lines (100%). Erica's slide deck was shown on screen but is not in `project-docs/`.
**Timestamps:** The transcript has a `M:SS` marker before nearly every line; normalized to `[HH:MM:SS]`. Speakers are not labelled (`>>` only), so Thinkitive speakers are attributed from context.
**Google Doc:** https://docs.google.com/document/d/1LVnijke7MenzgnBNN-ZeuwmJdpxxTpMUmp2a3KAcSm8/edit?tab=t.w4qy3rkrjnag (Doc "MOM", tab "28/08/2025" — published 2026-10-28)
**Version:** 1.1 (2026-10-28 — Agenda and Review of Previous Minutes added; meeting date corrected from 2026-08-18 to 2025-08-28)

---

## Executive Summary

Dr. Erica Perez introduced her planned asynchronous urgent-care telemedicine business. A patient picks a condition on a website or app, completes a condition-specific questionnaire, selects a medication from a prepopulated list and pays. The provider then approves, edits or declines, with no video or audio. She walked through a slide deck of the patient flow (condition pages, verification, demographics, pharmacy, state, dynamic symptom questionnaire with hard stops for red flags, allergies, medications, consent, card payment, summary). She also walked through the provider flow (email/SMS alert, patient queue, one-click approval that sends the prescription to the pharmacy, edit, decline with refund). She has no pharmacy network; Thinkitive proposed e-prescribing integration and Erica agreed. Erica confirmed she wants a fully custom build that she owns (code and IP) rather than a SaaS product, with mobile-friendliness as the major requirement. Thinkitive gave an indicative cost of 10k–20k and will return with a feature list, timeline and estimate at the next call on Thursday (same time).

---

## Agenda

**Agenda source:** Stated by host `[00:00:05]` — "would you mind to introduce yourself and what is your requirement?" No meeting invite or agenda document found in `project-docs/` or pasted.

| # | Agenda Item (Planned) | Covered | Discussion Ref |
|---|-----------------------|---------|----------------|
| 1 | Client introduction and requirement | Covered | Discussion #1–#8, #10 [00:00:16 – 00:13:54] |

**Topics discussed outside the agenda:** Custom build, ownership and indicative cost → Discussion #9; next meeting and logistics → Discussion #10 [00:14:08 – 00:15:46]

---

## Review of Previous Minutes

**Previous MOM:** None found in `outputs/mom-agent/date-mom/` (no earlier Ecura Date MOM), `project-docs/Existing-MoM/` (2025-10-27 and 2025-11-11 — another client) or the Google Docs folder 18NIMvveiZQf6Ia5prQc2MROsoTE--u_R (`gdoc.js list`, 2026-10-28: no MOM Docs). This is the first Ecura call (2025-08-28).
**Approval:** Not discussed in this meeting (no previous minutes)
**Corrections to previous minutes:** None

### Previous Action Items Status

None — no previous MOM, so nothing is carried forward.

---

## Discussion Summary

### 1. Business Model — Asynchronous Urgent-Care Telemedicine [00:00:05 – 00:01:28]

- Erica is starting an asynchronous telemedicine business for **urgent care** `[00:00:16]`.
- Patient flow in brief: patient goes to the website or application → chooses a condition → gets a questionnaire → completes it → submits a payment → Erica receives the information → "if appropriate" she sends in the medication `[00:00:35 – 00:01:09]`.
- "There's no video, there's no audio. The relationship is established through the questionnaire between the patient and the provider." `[00:01:09 – 00:01:18]`

**Decision:**
- ✅ The service is asynchronous only — no video or audio visits; the patient–provider relationship is established through the questionnaire `[00:01:09]`

---

### 2. Providers [00:01:28 – 00:01:49]

- At launch it is a solo practice — Erica is the only provider `[00:01:31]`.
- As the business grows she would like to bring in additional providers `[00:01:36]`.

**Decision:**
- ✅ One provider (Erica) at launch; additional providers are a future need `[00:01:31]`

---

### 3. Condition-Specific Questionnaires [00:01:49 – 00:02:23]

- Questionnaires differ per condition — examples: UTI, upper respiratory infections, yeast infections `[00:02:01 – 00:02:19]`.
- Conditions are urgent-care conditions, grouped into categories (e.g., women's health) — see Topic 5.

---

### 4. Medication Logic per Condition [00:02:23 – 00:03:03]

- The medications a patient can select from depend on the condition `[00:02:34]`.
- The patient chooses the medication directly on the website `[00:02:44]`.
- Thinkitive asked whether the system should suggest a suitable medication; Erica: "no, no, it's really like already like prepopulated" `[00:02:51 – 00:02:56]`.

**Decision:**
- ✅ Medication options are a prepopulated list per condition that the patient selects from; the system does not recommend medications `[00:02:56]`

---

### 5. Patient Flow — Slide Walkthrough [00:03:03 – 00:07:58]

Erica shared a slide deck of the intended patient journey `[00:03:03]`.

- **Home page** shows categories of conditions (e.g., women's health) `[00:03:52]`.
- **Condition page** (e.g., UTI) gives a general idea of the condition so patients who are unsure can relate their symptoms to it, and lists the medications they can select from `[00:04:09 – 00:04:47]`.
- **Login and verification** — "there's like some type of verification for the patient" `[00:04:47]`.
- Patient adds **demographics**, **pharmacy**, and **current location (state)** `[00:04:53 – 00:04:59]`.
- **State eligibility** — some states prohibit asynchronous establishment of care; Erica will not see patients in those states. Patients select their state from the allowed states `[00:05:04 – 00:05:20]`.
- **Dynamic symptom questionnaire** `[00:05:20 – 00:06:07]`:
  - Patient selects symptoms ("selecting their conditions rather than texting it in") `[00:06:07]`.
  - If the patient has none of the condition's symptoms → **hard stop**: "you probably need to see someone in person" `[00:05:36]`.
  - If the patient selects a **red-flag** symptom → the system tells them this is probably not appropriate and they cannot proceed `[00:05:58 – 00:06:18]`.
  - "The questionnaire is like dynamic… It's not like a go through thing." `[00:05:43]`
- **Allergies** and **current medications** captured; patients with none continue `[00:06:28 – 00:06:43]`.
- **Medication selection** — patients who already know the medication select it; others can view information about the antibiotic before deciding, especially regarding interaction with their condition `[00:06:48 – 00:07:18]`. Example on the slide: patient selects "macroid" and "pydium" (as spoken — see Open Items) `[00:07:24]`.
- **Consent and acknowledgement** `[00:07:30]`.
- **Credit card payment** `[00:07:35]`.
- **Summary** after submit — about the UTI visit and information on the medications they received `[00:07:42 – 00:07:49]`.

---

### 6. Provider Flow — Review Queue, Approve, Edit, Decline [00:07:58 – 00:10:26]

- **Notification** — Erica will not sit at the computer, so she wants a message "either by email or text message" that there is a new patient in the queue `[00:08:01 – 00:08:11]`.
- **Patient queue** → select a patient who completed the questionnaire `[00:08:16 – 00:08:25]`.
- **Patient detail** shows: pharmacy, medications selected, questionnaire responses, and previous visits `[00:08:30 – 00:08:42]`.
- **Approve** — one click sends the selected medication to the selected pharmacy; patient receives "your request has been approved. Please allow like one or two hours to fill." `[00:08:49 – 00:09:09]`
  - Goal: eliminate the provider typing in the prescription — it is already populated, and "the dose of the medication… is the same for all the patients. So it's just a standard guideline." `[00:09:09 – 00:09:22]`
- **Edit** — provider can click edit and remove a medication (e.g., contraindication with the patient's medications), submit, then approve `[00:09:27 – 00:09:42]`.
- **Decline** — when there is no substitution, provider clicks decline → "submit and refund"; patient receives e.g. "your request was declined due to like medication interaction. You have been refunded." `[00:09:52 – 00:10:12]`

**Decision:**
- ✅ Approval sends the patient-selected, standard-dose prescription directly to the patient's pharmacy without the provider re-entering it `[00:09:01]`

---

### 7. Pricing Model [00:10:32 – 00:10:40]

- Thinkitive: "you are charging for per patient visit… it can be included with the medication as well, right?" — Erica: "Exactly. Yes." `[00:10:32 – 00:10:40]`

**Decision:**
- ✅ Charge per patient visit; the price can include the medication `[00:10:40]`

---

### 8. Pharmacy Network and E-Prescribing [00:10:40 – 00:12:25]

- Erica does not have a pharmacy network `[00:10:55]`.
- Thinkitive: "we can integrate to the pharmacy" — Erica: "Yes. That would be great." `[00:11:00 – 00:11:04]`
- The same medication is available at a regular pharmacy `[00:11:08]`.
- Should work like any e-prescribing: the prescription reaches the pharmacy as an electronic prescription, the same as if Erica typed it in. Whatever the patient selects goes into a **medication queue**; on approval it goes to the patient's selected pharmacy; if Erica edits it, the edited prescription goes to the pharmacy `[00:11:13 – 00:12:06]`.
- Thinkitive confirmed integration with electronic prescription; the patient can receive the medication or go to their pharmacy `[00:12:11 – 00:12:23]`.

**Decision:**
- ✅ Thinkitive will integrate electronic prescribing to pharmacies (no Ecura pharmacy network) `[00:11:04]`

---

### 9. Custom Build, Ownership and Indicative Cost [00:12:26 – 00:13:44]

- Thinkitive builds custom solutions; Erica would own the code and IP `[00:12:26 – 00:12:42]`.
- Asked SaaS vs custom, Erica chose fully custom — other EHR vendors she spoke to offer synchronous care (video, scheduling) `[00:12:54 – 00:13:12]`.
- Indicative cost "between like 10k to 15 or 20k"; Thinkitive will return with a feature list and timeline once the PPT is shared `[00:13:21 – 00:13:40]`.

**Decision:**
- ✅ Fully custom application owned by Ecura (code and IP), not a SaaS product `[00:12:54]`

---

### 10. Mobile-Friendly Requirement, Next Meeting and Logistics [00:13:44 – 00:15:46]

- "The major thing that I would like… that it's mobile friendly so patients can use it" `[00:13:47 – 00:13:54]`.
- Next meeting: Thinkitive proposed Tuesday; Erica is usually free on Thursdays → **Thursday, same time** agreed `[00:14:08 – 00:14:24]`.
- Anita: based on the PPT, Thinkitive will create a detailed feature list `[00:14:33]`. Anita posted the email IDs in chat for Erica to share the deck `[00:14:40, 00:15:26]`.
- Erica is currently between Baltimore, Maryland and Hampton, Connecticut, and will stay in Connecticut permanently `[00:14:52 – 00:15:04]`.
- Erica mentioned she is working through Labor Day (Thinkitive referred to "a long weekend this week") `[00:15:13 – 00:15:18]`.

**Decision:**
- ✅ Platform must be mobile friendly for patients `[00:13:47]`
- ✅ Next meeting on Thursday, same time `[00:14:24]`

---

## Feature Change Tracking

| # | Feature | Classification | Earlier Agreement (Date) | Latest Client Requirement (Date @ Timestamp) | What Changed | Status | Linked Action / CR |
|---|---------|----------------|--------------------------|----------------------------------------------|--------------|--------|--------------------|
| 1 | Asynchronous visit model (no video/audio) | New | No earlier record found | Questionnaire-based async urgent care (2025-08-28 @ 00:01:09) | First record | Proposed — pending client confirmation / impact assessment | AI-3 |
| 2 | Providers (single provider at launch) | New | No earlier record found | Solo practice; more providers later (2025-08-28 @ 00:01:31) | First record | Proposed — pending client confirmation / impact assessment | AI-2 |
| 3 | Condition catalogue & condition pages | New | No earlier record found | Categories (e.g., women's health), condition info page (2025-08-28 @ 00:03:52) | First record | Proposed — pending client confirmation / impact assessment | AI-2 |
| 4 | Condition questionnaires & hard stops (state, symptoms, red flags) | New | No earlier record found | Dynamic per-condition questionnaire, hard stop on no match / red flag, state eligibility (2025-08-28 @ 00:05:04) | First record | Proposed — pending client confirmation / impact assessment | AI-2 |
| 5 | Patient account, verification & intake (demographics, pharmacy, allergies, medications, consent) | New | No earlier record found | Login + "some type of verification", intake fields (2025-08-28 @ 00:04:47) | First record | Proposed — pending client confirmation / impact assessment | AI-2 |
| 6 | Medication selection (prepopulated per condition) | New | No earlier record found | Patient selects from prepopulated list; drug info shown (2025-08-28 @ 00:02:56) | First record | Proposed — pending client confirmation / impact assessment | AI-2 |
| 7 | Provider review queue (approve / edit / decline) | New | No earlier record found | Queue, detail view, one-click approve, edit, decline + refund (2025-08-28 @ 00:08:16) | First record | Proposed — pending client confirmation / impact assessment | AI-2 |
| 8 | E-prescribing & pharmacy integration | New | No earlier record found | eRx to patient-selected pharmacy on approval (2025-08-28 @ 00:11:04) | First record | Confirmed in meeting [00:11:04] (Thinkitive: "we can integrate to the pharmacy"; Erica: "That would be great") — impact not yet assessed | AI-2, AI-3 |
| 9 | Payment & refunds | New | No earlier record found | Per-visit charge incl. medication; card payment; refund on decline (2025-08-28 @ 00:10:40) | First record | Proposed — pending client confirmation / impact assessment | AI-2 |
| 10 | Notifications (provider alert, patient approval/decline messages) | New | No earlier record found | Email or SMS new-patient alert; patient outcome messages (2025-08-28 @ 00:08:01) | First record | Proposed — pending client confirmation / impact assessment | AI-2 |
| 11 | Platform — custom build, mobile friendly | New | No earlier record found | Custom, client-owned code/IP; mobile friendly (2025-08-28 @ 00:12:54, 00:13:47) | First record | Custom build: Confirmed in meeting [00:12:54] (Thinkitive asked SaaS vs custom; Erica: "my own custom") — mobile friendly: Proposed — pending impact assessment | AI-3 |

**History searched:** `outputs/mom-agent/date-mom/` — no earlier Ecura Date MOM (`MOM-2026-10-09-team-discussion.md` covers another client; the other Ecura MOMs are later meetings). `outputs/mom-agent/feature-mom/` — Ecura feature files compiled on 2026-10-27 from these same transcripts, so they hold no agreement earlier than this call. `project-docs/Existing-MoM/` (2025-10-27, 2025-11-11) covers another client. Google Docs folder 18NIMvveiZQf6Ia5prQc2MROsoTE--u_R has no MOM Docs (`gdoc.js list`, 2026-10-28). This is the first Ecura call, so every feature is New. The status is Proposed because this call introduced requirements and nothing was scoped or estimated in it, except the two items both sides agreed in the call (e-prescribing integration, custom build), which are Confirmed in meeting.

---

## Key Decisions Recap

| # | Timestamp | Decision | Status |
|---|-----------|----------|--------|
| 1 | [00:01:09] | ✅ Asynchronous only — no video or audio; relationship established through the questionnaire | Client requirement stated — Proposed (not yet scoped or estimated) |
| 2 | [00:01:31] | ✅ One provider (Erica) at launch; more providers later | Client requirement stated — Proposed (not yet scoped or estimated) |
| 3 | [00:02:56] | ✅ Medications are prepopulated per condition; patient selects; no system recommendation | Client requirement stated — Proposed (not yet scoped or estimated) |
| 4 | [00:09:01] | ✅ Approval sends the standard-dose, patient-selected prescription straight to the pharmacy | Client requirement stated — Proposed (not yet scoped or estimated) |
| 5 | [00:10:40] | ✅ Per-visit charge; may include the medication | Client requirement stated — Proposed (not yet scoped or estimated) |
| 6 | [00:11:04] | ✅ Thinkitive to integrate e-prescribing to pharmacies | Confirmed |
| 7 | [00:12:54] | ✅ Fully custom application, Ecura owns code and IP (not SaaS) | Confirmed |
| 8 | [00:13:47] | ✅ Mobile friendly for patients | Client requirement stated — Proposed (not yet scoped or estimated) |
| 9 | [00:14:24] | ✅ Next meeting Thursday, same time | Confirmed |

---

## Action Items

| # | Timestamp | Action Item | Owner | Deadline | Status |
|---|-----------|-------------|-------|----------|--------|
| 1 | [00:13:44] | Share the slide deck (PPT) of the patient and provider flow to the Thinkitive email IDs posted in chat | Dr. Erica Perez | Before the Thursday call (2025-09-04) | Open |
| 2 | [00:14:33] | Create a detailed feature list from Erica's PPT | Anita (Thinkitive) | Thursday call (2025-09-04) | Open |
| 3 | [00:14:08] | Prepare the timeline and cost estimation | Thinkitive (speaker not named) | Thursday call (2025-09-04) | Open |
| 4 | [00:15:26] | Post Thinkitive email IDs in the meeting chat | Anita (Thinkitive) | In meeting | Done |
| 5 | [00:14:24] | Hold the follow-up call on Thursday, same time | Thinkitive (speaker not named) | Thursday 2025-09-04 | Open |

---

## Open Items / Parking Lot

| # | Item | Notes |
|---|------|-------|
| 1 | Which states allow asynchronous establishment of care | Erica will not see patients in prohibiting states `[00:05:10]`; list not provided |
| 2 | Type of patient verification | "some type of verification for the patient" `[00:04:47]` — method not defined |
| 3 | Provider alert channel | "either by email or text message" `[00:08:07]` — not decided |
| 4 | Scope of provider "Edit" | Example covers removing a medication `[00:09:33]`; whether the provider can substitute or change a dose is not stated (decline is used when "there's no substitution" `[00:09:58]`) |
| 5 | Payment and refund mechanics | Card payment `[00:07:35]` and refund on decline `[00:10:02]` — payment gateway, timing of charge and refund process not discussed |
| 6 | Website vs app | Erica said "website or application" `[00:00:35]` and "mobile friendly" `[00:13:47]` — responsive web vs native app not decided |
| 7 | Medication names on the slide | Spoken as "macroid" and "pydium" `[00:07:24]` — kept verbatim; to be confirmed against the slide deck |
| 8 | Indicative cost | "10k to 15 or 20k" `[00:13:21]` — indicative only, pending the feature list |
| 9 | Speaker names | Transcript does not label speakers; the Thinkitive sales/lead speaker is not named |
| 10 | Meeting date vs transcript title | Transcript title says "18 August" (no year). MOM dated 2025-08-28 from the evidence in the header (confirmed by the user, 2026-10-28). Transcript file name and later MOMs still say "18-Aug" |

---

## Next Steps

- Erica shares the PPT; Thinkitive prepares the feature list, timeline and estimate.
- Follow-up call on Thursday 2025-09-04 at the same time.

---

*Generated by MOM Agent | 2026-10-27 | Revised v1.1 | 2026-10-28*
