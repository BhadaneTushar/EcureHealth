# Minutes of Meeting (MOM)

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Session:** Pre-Discovery – Phase 1 Scoping, User Story Walkthrough and Delivery Plan
**Date:** 2026-08-26, a Wednesday (the transcript title says "23 August Erica Parez"). Date set from evidence and confirmed by the user on 2026-10-28: (1) on Saturday 2026-08-22 the next call was agreed for "Wednesday, 1:00 PM" (2026-08-22 MOM `[00:17:41]`); (2) the Drive recording near this transcript is dated 2026-08-26. Year: Anita says "Meeting after one year… it was 28th August 2025 when we" first met `[00:01:56 – 00:02:04]`.
**Duration:** ~00:52:32 (transcript ends mid-sentence — see Open Items)
**Participants:**
- Dr. Erica Perez (Client — Ecura Health; sole provider)
- Anita Kankate (Thinkitive — led the call; presented the user stories)
- Mojib Patel (Thinkitive — CTO; delivery process, team and timeline)
- Rishab (Thinkitive, inferred — asked the clarifying questions; unlabelled `()` speaker, identified when he left: "thanks Rish" `[00:48:16]`; CIF "given to Rashab… Rashad is from BSI" `[00:04:36]`; left at ~00:48:16)
- Ganesh (Thinkitive, inferred from the 2025-09-04 call — greeted by Erica `[00:01:48]`; did not speak in the transcript)

**Meeting Type:** Pre-Discovery / Scoping and Proposal
**Sources:** `project-docs/transcripts/03-23-aug-phase1-scoping-erica-perez.txt` — transcript coverage 780/780 lines (100%). Referenced but not in `project-docs/`: Erica's website/dashboard prototype, the CIF (condition intake form) PDF, Thinkitive's user-story document.
**Timestamps:** `M:SS` markers every ~8 seconds; normalized to `[HH:MM:SS]`. Speaker turns are interleaved within lines, so a timestamp is the start of the ~8-second block containing the point.
**Google Doc:** https://docs.google.com/document/d/1LVnijke7MenzgnBNN-ZeuwmJdpxxTpMUmp2a3KAcSm8/edit?tab=t.rxx6rtmmjumr (Doc "MOM", tab "26/08/2026" — published 2026-10-28)
**Version:** 1.1 (2026-10-28 — date corrected from 2026-08-23 to 2026-08-26; Agenda and Review of Previous Minutes added; earlier-call references updated to 2025-08-28 / 2025-09-04)

---

## Executive Summary

Dr. Erica Perez walked Thinkitive through her Phase 1 prototype (acute conditions, $39.99 per visit). Anita Kankate then presented the user stories Thinkitive built from Erica's workflows, and Mojib Patel (CTO) explained the delivery process.

Erica fixed the eligibility model at three hard stops in the first questions: state, age under 18, and sex for sex-specific conditions. Every other disqualifier is a red flag that produces a printable referral page at submit. She added yellow flags (e.g., diabetes, hospitalization in the last three months) for provider judgement.

Two earlier agreements from 2025-08-28 changed:
- **Fee scope:** the $39.99 visit fee does not include medication. Patients pay the pharmacy, where they may use insurance; the visit fee itself is cash only, as Ecura accepts no insurance.
- **Charge timing:** patients are charged only when Erica approves, not at submit. Refunds are kept for dissatisfied patients.

Phase 1 is web-based (no downloadable app) and has no refills. It includes e-prescription tracking through an eRx vendor; the vendor is still open (Erica: "whichever is cheaper"). Basic patient details are captured at sign-up. Multiple conditions per visit at a bundled rate was raised; Thinkitive will assess it. Mojib outlined the plan: MSA + 10% advance, ~1 week of discovery, two 4–6-week milestones, UAT, and a 1 January go-live with a dedicated team. The transcript ends before the costing was discussed.

---

## Agenda

**Agenda source:** Stated by host Anita Kankate `[00:00:00 – 00:00:16]` — "what we need to consider in phase one. So can you like share your screen and show… what you require in phase one. So based on that we can provide you… estimation." No meeting invite or agenda document found in `project-docs/` or pasted.

| # | Agenda Item (Planned) | Covered | Discussion Ref |
|---|-----------------------|---------|----------------|
| 1 | Phase 1 requirements walkthrough (Erica) | Covered | Discussion #1–#19 [00:00:16 – 00:34:48] |
| 2 | Estimation | Partially covered — carried forward | Discussion #21 [00:48:24 – 00:52:32]. Process, team and timeline were presented, but the transcript ends before the costing |

**Topics discussed outside the agenda:** User story walkthrough → Discussion #20 (introduced by Mojib Patel `[00:35:12]`)

---

## Review of Previous Minutes

**Previous MOM:** `MOM-2026-08-22-pre-discovery` (2026-08-22) — local Markdown; not yet published to Google Docs
**Approval:** Not discussed in this meeting
**Corrections to previous minutes:** None

### Previous Action Items Status

| # | From MOM (Date) | Action Item | Owner | Original Deadline | Status | Evidence |
|---|-----------------|-------------|-------|-------------------|--------|----------|
| 1 | 2026-08-22 #1 | Send the refined prototype file (website, physician dashboard, patient portal) | Dr. Erica Perez | Same day (2026-08-22) | Done | [00:00:24] "There is multiple files you have shared with [us]"; [00:49:20] Mojib: "you already shared the… HTML design" |
| 2 | 2026-08-22 #2 | Send the auto-response document (message topics → auto-response vs provider) | Dr. Erica Perez | Not stated | Not discussed — status unknown, carried forward | — (the messaging prototype was shown `[00:14:04]`; the document itself was not mentioned) |
| 3 | 2026-08-22 #3 (carried from 2025-09-04 #1) | Review the shared file and provide the final estimation | Anita (Thinkitive) | Wednesday call (2026-08-26) | In progress — carried forward | [00:35:20] Mojib: "based on your requirement only we created the… user stories and maybe we can discuss about the costing as well… today"; costing not captured before the transcript ends |
| 4 | 2026-08-22 #4 | Check schedule and confirm Wednesday 1:00 PM | Dr. Erica Perez | Before Wednesday | Done | This meeting (2026-08-26) |
| 5 | 2026-08-22 #5 | Inform the Thinkitive team that the MVP must allow labs and other features to be added later | Anita (Thinkitive) | Not stated | Not discussed — status unknown, carried forward | — |
| 6 | 2026-08-22 #6 | Send the meeting invitation; finalize next week and plan discovery start | Anita (Thinkitive) | Next week | Done (invitation — this meeting held); finalization tracked under #3 and #9 | This meeting (2026-08-26) held as scheduled; costing and MSA still open — see rows 3 and 9 |
| 7 | 2026-08-22 #7 (carried from 2025-09-04 #2) | Review Erica's feature-list comments; reconcile refill request, payment step, optional patient queue, roles & permissions | Thinkitive (owner suggested: Anita) | Not stated | Reconciliation: Done. Review of Erica's feature-list comments: Not discussed — status unknown, carried forward | Refill [00:32:48] "not in phase one. No refills"; payment [00:41:04] Erica: "Yes"; queue in user stories [00:36:12]; roles [00:28:12] "Not right now". Erica's 2025 feature-list comments not mentioned |
| 8 | 2026-08-22 #8 (carried from 2025-09-04 #3) | Confirm the eRx vendor with Erica | Thinkitive (owner suggested: Anita) | Not stated | In progress — carried forward | [00:17:00] Erica: "whichever is cheaper… I have no preference"; [00:17:24] Anita: "we can discuss later as well" |
| 9 | 2026-08-22 #9 (carried from 2025-09-04 #4) | Agree the estimate, sign the MSA and pay 10% to start discovery | Dr. Erica Perez | ~2 weeks | Not started — carried forward | [00:48:56] Mojib: "once we finalize everything the costing and all then… we are going to share the MSA with you" |

---

## Discussion Summary

### 1. Phase 1 Scope — Acute Conditions and the Condition Intake Form [00:00:00 – 00:04:44]

- Anita asked Erica to show what Phase 1 requires so Thinkitive can estimate `[00:00:00 – 00:00:16]`. Erica: most of the shared files are Phase 1 `[00:00:56]`.
- Phase 1 conditions are everything on the list — "acute stuff… things that could be handled quickly" `[00:02:36 – 00:02:52]`.
- Each condition has its own questions; they are in the **CIF (condition intake form)** PDF in the shared folder, already given to Rishab `[00:04:12 – 00:04:36]`.
- Website flow: condition list → condition preview (about the condition and the treatment) → start visit if they agree → sign in → select state `[00:03:00 – 00:03:24]`.

**Decision:**
- ✅ Phase 1 covers all acute conditions on Erica's list `[00:02:44]`

---

### 2. Multiple Conditions per Visit [00:04:44 – 00:07:16]

- Rishab asked whether a patient can select multiple conditions with a customized questionnaire `[00:04:44 – 00:04:52]`.
- Erica: "That's a really good idea… if you could make that work, that would be great" — but right now it is **one condition per visit**, and **$39.99** is for that one condition `[00:04:52 – 00:05:16]`.
- A second condition means completing the first visit, selecting the second, paying another $39.99 and completing another questionnaire `[00:06:28 – 00:06:52]`.
- Erica would like a dynamic questionnaire for multiple conditions with a rate "for two questionnaires, for three questionnaires" `[00:07:00 – 00:07:08]`.
- Anita: Thinkitive will discuss internally with the development team `[00:05:32 – 00:05:40]`.

---

### 3. Visit Price [00:06:04 – 00:06:28]

- Anita asked about "51 condition flat visit 2 hours" on the prototype ("2 hours within you can response to them") and the flat rate `[00:06:04 – 00:06:12]`.
- Erica confirmed **$39.99 per visit, one visit** `[00:06:20]`. The "2 hours" item was not explained (see Open Items).

**Decision:**
- ✅ Flat $39.99 per visit, one condition per visit `[00:06:20]`

---

### 4. Hard Stops — State, Age, Sex [00:03:24 – 00:03:48, 00:07:32 – 00:08:36, 00:28:40 – 00:30:56]

- Erica wants "three hard stops or two to three hard stops" — the questionnaire ends there `[00:07:48 – 00:08:04]`:
  - **State** — wrong (non-permitted) state ends the questionnaire `[00:08:04]`.
  - **Age** — under 18 ends the questionnaire `[00:03:40, 00:08:04]`; a date of birth suggesting under 18 is flagged `[00:12:04]`.
  - **Sex** — for sex-specific treatments (e.g., a male selecting a female condition, or a woman selecting erectile dysfunction medication) `[00:08:12 – 00:08:28, 00:29:28]`. Male UTI is "more complicated and that goes in person" `[00:29:20]`. For conditions like rash, sex does not matter `[00:29:36]`.
- Rishab confirmed the questionnaire ends at a hard-stop answer; Erica: hard stops are in the beginning, "usually the first three questions" `[00:28:40 – 00:29:04]`.
- Patients cannot trick the system: the ID shows sex and age, and the pharmacy must be in a location Erica can send to `[00:29:52 – 00:30:48]`.
- Erica: "the last time we spoke I wanted hard stops everywhere. But this time I want three hard stops and a red flag" `[00:38:16 – 00:38:24]`.

**Decision:**
- ✅ Exactly three hard stops — state, age (<18), sex (sex-specific conditions) — asked first; everything else is a red flag `[00:29:04]`

---

### 5. Red Flags and the Referral Page [00:08:36 – 00:10:04, 00:24:04 – 00:25:48, 00:30:56 – 00:31:12]

- Pregnant / breastfeeding questions for females are **red flags, not hard stops** `[00:08:36 – 00:08:44]`.
- Reason: "I don't want patients to know what answer they got wrong and then go back and choose a [different] answer" — "I've had patients do that in the past" `[00:08:52, 00:25:24 – 00:25:40]`.
- The patient continues the questionnaire; at **submit** they get a **referral page**: "your visit requires an in-person evaluation" with recommended urgent cares or care centres near them, or their primary care. The page can be printed `[00:24:44 – 00:25:08]`.
- Red flags and hard stops per condition are in the condition sheet Erica created `[00:09:40 – 00:09:48]`.
- Rishab confirmed red-flag responses are captured in the system and the referral page shows the options `[00:30:56 – 00:31:04]`.

---

### 6. Yellow and Green Flags [00:31:12 – 00:32:40]

- Green flags = answers that are fine `[00:31:20]`.
- **Yellow flags** = items for Erica to consider, e.g., diabetes, or hospitalized in the last three months `[00:31:28 – 00:31:44]`.
- For a yellow flag Erica may ask the patient for clarification by SMS or through the portal (e.g., "why were you in the hospital?" — car accident → continue; kidney infection → reject) `[00:31:52 – 00:32:24]`.
- A yellow flag can become green, an approved visit, or a rejected visit `[00:32:24]`.

---

### 7. Allergies, History and Medication Selection [00:10:04 – 00:11:56]

- Allergies to platform medications are selectable (e.g., Macrobid); other allergies can be typed in (e.g., "cinnipil" as spoken) `[00:10:04 – 00:10:28]`.
- History: anything taken in the last six months; current medications `[00:10:28 – 00:10:36]`.
- Preferred medication: an allergy medication (Macrobid) is **greyed out** and cannot be selected; patient can hover to see medication information `[00:10:44 – 00:10:52]`.
- **One treatment choice only** — selecting the liquid form hides the pill form and vice versa `[00:11:08 – 00:11:24]`.
- **Optional additional therapy** — e.g., yeast-infection treatment with antibiotics, or pain relief `[00:11:24 – 00:11:40]`.
- Consent, then submit `[00:11:40 – 00:11:48]`.

---

### 8. Identity, Pharmacy, Card and Visit Summary [00:11:56 – 00:14:04]

- Patient enters name and date of birth; under-18 DOB is flagged `[00:11:56 – 00:12:12]`.
- Patient selects their ID or uploads their licence as proof `[00:12:12 – 00:12:20]`.
- **Pharmacy by location** — the pharmacy near the patient's location pops up (e.g., the nearest CVS) `[00:12:28 – 00:12:44]`. Anita confirmed: system shows the respective pharmacy based on nearby location `[00:12:44]`.
- Credit card information, then the visit is completed `[00:13:00]`.
- Summary page: the pharmacy it went to, end-of-visit summary, what to do in an emergency, UTI prevention tips, medication information (example: Bactrim, fluconazole and Pyridium — spoken "Bactrum, the Fukconol and the Pyidium") `[00:13:08 – 00:13:40]`.

---

### 9. Patient Portal and Messaging [00:13:40 – 00:16:28, 00:18:20 – 00:18:52]

- Portal: today's visit, previous visits, prescriptions received, messages `[00:13:40 – 00:14:04]`.
- **New visit** takes the patient back to the condition screen `[00:18:28 – 00:18:44]`.
- Messaging — limit free messaging; most messages are auto-responses `[00:14:04 – 00:14:12]`:
  - "My prescription hasn't arrived" → "when did you submit your visit?" → less than four hours → auto-reply that it takes time `[00:14:12 – 00:14:36]`.
  - Side effects such as trouble breathing or chest pain = emergency → automatic response to go to the ER; the message can also come to Erica `[00:14:52 – 00:15:16]`.
  - "Something else" → free message with a **character limit** → confirmation that the provider is notified and will reply **within 24 hours** `[00:15:24 – 00:15:56]`.
  - Refill request → auto-response "we don't do refills… it's only for a short term" `[00:16:04 – 00:16:20]`.

---

### 10. Prescription Routing and eRx Vendor [00:16:28 – 00:17:40]

- The patient collects the medication at their pharmacy; the prescription is not sent automatically — it goes to the pharmacy once Erica sends it `[00:16:28 – 00:16:52]`.
- Anita asked about the eRx integration: "sh script, doctor first or MD toolbox" (as spoken) `[00:16:52 – 00:17:00]`.
- Erica: "whichever is cheaper… I have no preference… I've used all of them" `[00:17:00 – 00:17:16]`.
- Anita suggested "script" (sh script) and to discuss later `[00:17:24 – 00:17:32]`.

---

### 11. Web-Based Platform; No Downloadable App in Phase 1 [00:17:40 – 00:18:12]

- Anita asked whether the patient side is web-based, not a downloadable app — Erica: "it's web-based… right now, not a downloadable app"; an app could be considered in the future; she does not know the additional cost `[00:17:40 – 00:18:04]`.
- Anita: an app would be additional cost; "we can go web base as of now" `[00:18:04 – 00:18:12]`.

**Decision:**
- ✅ Phase 1 is web-based; a downloadable app is a possible future addition at additional cost `[00:18:04]`

---

### 12. Physician Dashboard — Review, Approve, Reject, Edit, Templates [00:19:16 – 00:23:48]

- Responses are colour-coded: green = cleared; drug allergies show red (e.g., Bactrim allergy → select something else) `[00:19:32 – 00:20:12]`.
- Erica checks consent and that the state permits asynchronous visits, ticks that she has reviewed, then **"approve and prescribe"** — selected medication to the chosen pharmacy `[00:20:12 – 00:20:52]`.
- Patient gets an SMS on approval `[00:20:52]`.
- **Reject** with a reason (e.g., "requires an in-person evaluation") → not charged → SMS that they cannot be treated here (e.g., allergic to every antibiotic on the list) `[00:21:40 – 00:22:12]`.
- **Edit Rx** — e.g., breastfeeding patient wants Macrobid, amoxicillin is better → patient gets SMS that the prescription was changed and submitted; the consent allows Erica to change the prescription `[00:22:12 – 00:22:36]`.
- **Message templates** for condition-specific common questions (e.g., orange urine after Pyridium — "it's known to happen"), expected side effects, refer to urgent care — "more like clicking things for my side… and really typing if I need to" `[00:22:44 – 00:23:40]`.

---

### 13. Payment Timing — Charge Only on Approval (change) [00:21:00 – 00:21:56, 00:40:16 – 00:41:12]

- "When the patient submits the questionnaire… I don't want them to be charged yet. I want them to only be charged if I approve the visit" `[00:21:08 – 00:21:24]`.
- Payment information is collected at submit; the card is charged when Erica clicks approve; a rejected visit is not charged `[00:21:24 – 00:21:48]`.
- Referral (red-flag) patients: no charges; they get the referral before any card step `[00:40:16 – 00:40:56]`.
- Anita: "prior to [approval] we can collect the credit card information and once it has been approved it will be… charged" — Erica: "Yes." `[00:41:04]`

**Decision:**
- ✅ Card details collected before approval; card charged only when the provider approves; rejected and referred patients are not charged `[00:41:04]`

---

### 14. Referred Patients Kept in the System [00:25:48 – 00:26:36]

- Anita asked whether referred patients are redirected out or kept in the patient list — Erica: keep them, so if they return and change their responses she can see it and reject a second visit `[00:25:56 – 00:26:28]`.

**Decision:**
- ✅ Referred (red-flag) patients stay in the patient list / physician dashboard `[00:26:28]`

---

### 15. Visit Fee Excludes Medication; Cash Only (change) [00:26:36 – 00:27:16]

- Anita asked whether $39.99 includes medication cost — Erica: "patients pay for their own medications. So the purpose of this visit is essentially for me to prescribe the medication and then patients could go to the pharmacy and use their insurance card" `[00:26:36 – 00:26:52]`.
- "Right now I don't accept any insurance. This is only cash" `[00:26:52 – 00:27:00]`.

---

### 16. Communication Channels — Web Only, SMS for Outcomes [00:27:16 – 00:28:12]

- No video call at all `[00:27:32]`.
- The questionnaire is on the website; SMS only tells the patient their prescription was approved, rejected/denied, or changed `[00:27:40 – 00:28:12]`.

---

### 17. Single Provider — No Role-Based Access Yet [00:28:12 – 00:28:28]

- Anita: Erica is the only provider, so role-based access is not needed now; users or locations can be added later — Erica: "Not right now… right now it's just me" `[00:28:12 – 00:28:20]`.

---

### 18. Refills Not in Phase 1; Follow-Up Questionnaire Under Consideration [00:32:40 – 00:34:08]

- "Not in phase one. No refills" — Phase 1 conditions are one-time prescriptions `[00:32:48 – 00:33:04]`.
- Erica is considering a short follow-up questionnaire for returning patients (prescription went well, want to continue), reusing known allergies and medications with adjustments; the patient still pays $39.99 — "that's something I'm considering" `[00:33:04 – 00:34:00]`.
- Patients cannot message to request refills `[00:34:00]`.

**Decision:**
- ✅ No refills in Phase 1 `[00:32:48]`

---

### 19. Prescription Delivery Tracking [00:34:08 – 00:34:48]

- Anita asked whether to track whether the prescribed medication was delivered — Erica: "Yes, that would be great" — so she can reassure a patient without calling the pharmacy `[00:34:16 – 00:34:40]`.

---

### 20. User Story Walkthrough (Anita Kankate) [00:34:48 – 00:47:44]

Mojib: Thinkitive is clear on the requirement and created the user stories from Erica's workflows and designs `[00:35:12 – 00:35:28]`. Anita presented them and asked Erica to say if anything is not required `[00:37:32]`.

**Provider portal** `[00:35:48 – 00:44:08]`
- Dashboard metrics (pending / completed cases), notifications, messages to patients.
- Patient queue: pending cases, search, wait/display time, urgency, red flags, disposition, visit status.
- Patient chart: demographics, location verification, face sheet (questionnaire, allergies, medications), all responses, medical and visit history, system alerts (e.g., allergy), uploaded identity card, **licence eligibility** (state licence check — can the provider serve this state).
- Rejection flow (Rishab): pre-written, condition-based rejection messages, customizable by the provider `[00:38:48 – 00:39:20]`.
- Referral: redirect to ER / respective locations, list shown so the patient can schedule elsewhere `[00:39:28 – 00:39:44]`.
- Provider actions: approve, change medication (Erica: "Yes, absolutely"), decline, refer to in-person care with a message `[00:39:44 – 00:40:16]`.
- Auto-generated visit note / digital sign; visit summary `[00:41:12]`.
- Clinical decision support — allergy-based prescribing alerts `[00:41:20 – 00:41:44]`.
- Prescription management — select medication, substitute, patient pharmacy; eRx via "sh script"; tracking sent / failed / pending / acknowledged; resend / cancel; refill marked "No" `[00:41:44 – 00:42:24]`.
- Structured messages, response templates, automatic clarification; email and SMS configuration `[00:42:24 – 00:42:40]`.
- Profile, audit log; custom questionnaires / logic questions defined by the provider `[00:42:40 – 00:43:04]`.
- Payment status per patient; **refund** — Anita asked whether refund is needed now or later; Erica: include it, for dissatisfied patients after the charge `[00:43:04 – 00:43:36]`.
- Transaction history; **configurable price per service**; configure where hard stop / red / yellow flags display, at provider level `[00:43:44 – 00:44:08]`.

**Patient side** `[00:44:08 – 00:47:20]`
- Website condition-based decision: see medication and per-visit price before committing, then initiate the visit `[00:44:08 – 00:44:32]`.
- **Sign up before the visit** — Anita asked whether to collect details first; Erica's prototype collected details at submit; Anita: basic details first help follow up on patients who stop midway — Erica: "that's a good idea… yes, exactly" `[00:44:40 – 00:45:52]`.
- Government ID upload; location; nearby pharmacy; condition-based questionnaire; current medications; allergies; treatment consent `[00:46:00 – 00:46:40]`.
- Structured messages; credit card details; card scanning not required; payment confirmation `[00:46:40 – 00:46:56]`.
- Previous visits; book a new visit; automatic email / SMS notifications when a prescription is approved or declined or the card is charged `[00:46:56 – 00:47:20]`.

**Third-party integrations** `[00:47:20 – 00:47:36]`
- Card payments: Stripe or Square; e-prescription: "sh script"; email: SendGrid; messages: "portfolio" (as spoken — see Open Items).

Erica: "That's pretty straightforward" `[00:47:36]`. "What we had before and what we have now is… essentially the same… the only thing that changed was… the hard stops versus the red flags" `[00:37:52 – 00:38:24]`.

**Decision:**
- ✅ Refund management included (post-charge refunds for dissatisfied patients) `[00:43:36]`
- ✅ Patients sign up with basic details before starting the visit `[00:45:36]`

---

### 21. Delivery Process, Team and Timeline (Mojib Patel, CTO) [00:48:24 – 00:52:32]

- Process: requirement and proposal → finalize costing → Thinkitive shares the **MSA** → Erica signs and pays **10%** initially → discovery starts `[00:48:32 – 00:49:12]`.
- **Discovery ~1 week** (1–3 days for Erica, since she shared the HTML design): Thinkitive shows its design, then creates Figma designs and finalizes workflows `[00:49:12 – 00:49:44]`.
- **Development in two milestones of ~4–6 weeks each**; after each milestone Erica tests and validates and Thinkitive makes requested changes; then final product → Erica's **UAT** with Thinkitive support `[00:49:44 – 00:50:56]`.
- If discovery starts in September → final product by end of October / mid November → ~1 month to test and fix before go-live on **1 January** `[00:50:56 – 00:51:20]`. Erica: "Okay, that's perfect" `[00:51:20 – 00:51:28]`.
- Dedicated team: business analyst, project manager, development lead / UI engineer, 2 front-end + 2 back-end developers ("three or four developer"), 2 quality engineers, 1 designer `[00:51:36 – 00:52:08]`.
- The team will connect weekly or twice a week to show progress and get feedback during development `[00:52:16 – 00:52:32]`.
- Mojib offered to discuss costing in this call `[00:35:28]`; the transcript ends at `[00:52:32]` before costing.

---

## Feature Change Tracking

| # | Feature | Classification | Earlier Agreement (Date) | Latest Client Requirement (Date @ Timestamp) | What Changed | Status | Linked Action / CR |
|---|---------|----------------|--------------------------|----------------------------------------------|--------------|--------|--------------------|
| 1 | Payment & refunds — fee scope | **Modified** | Per-visit charge "can be included with the medication" — "Exactly. Yes." (2025-08-28 @ 00:10:32) | "patients pay for their own medications… go to the pharmacy and use their insurance card… I don't accept any insurance. This is only cash" (2026-08-26 @ 00:26:36) | Previous: visit price may include medication. Requested: $39.99 covers the visit only; patient pays the pharmacy; Ecura is cash-only | Proposed — pending client confirmation / impact assessment (Anita acknowledged "Got it"; no explicit agreement to proceed) | AI-3, AI-4 |
| 2 | Payment & refunds — charge timing | **Modified** | Card payment at submit; decline → "submit and refund" (2025-08-28 @ 00:07:35, 00:09:58). Thinkitive's 2025-09-04 feature list placed payment after approval (Proposed, not confirmed) | "I don't want them to be charged yet. I want them to only be charged if I approve the visit" (2026-08-26 @ 00:21:08) | Previous: charged at submit, refunded on decline. Requested: card collected, charged only on approval; rejected/referred not charged | Confirmed in meeting [00:41:04] (Anita restated the approach, Erica: "Yes") — impact not yet assessed | AI-3, AI-4 |
| 3 | Payment & refunds — refund management | Modified | Refund on decline (2025-08-28 @ 00:10:02) | "we should also include it… for patients who… are just dissatisfied… after we charge them" (2026-08-26 @ 00:43:12) | Previous: refund when the provider declines. Requested: declines are no longer charged; refunds are for dissatisfied patients after a charge | Confirmed in meeting [00:43:36] (Anita asked, Erica: "I'm okay with having that added") — impact not yet assessed | AI-3 |
| 4a | Condition questionnaires & hard stops — state / sex hard stops | Clarified | Hard stops: state, sex; red flags → referral at end (2026-08-22 @ 00:01:50, 00:02:27) | State and sex hard stops asked first (2026-08-26 @ 00:07:48, 00:29:04) | No change to the 2026-08-22 model. Erica's "the last time we spoke I wanted hard stops everywhere. But this time I want three hard stops and a red flag" `[00:38:16]` refers to the 2025-08-28 model, already logged as Modified on 2026-08-22 | — | — |
| 4b | Condition questionnaires & hard stops — age hard stop | New | No earlier record found (2025-08-28, 2025-09-04, 2026-08-22) | Under 18 → questionnaire stops (2026-08-26 @ 00:03:40, 00:08:04) | First record | Proposed — pending client confirmation / impact assessment (Rishab asked clarifying questions only) | — |
| 5 | Condition questionnaires & hard stops — red flags / referral page | Clarified | Red flags → referral at end of visit (2026-08-22 @ 00:02:27) | Referral page at submit: in-person evaluation, nearby urgent cares / primary care, printable; patients kept in the list (2026-08-26 @ 00:24:44, 00:26:28) | No change — detail added | — | — |
| 6 | Condition questionnaires & hard stops — yellow / green flags | New | No earlier record found | Yellow flags (diabetes, hospitalized <3 months) for provider judgement; clarification via SMS / portal (2026-08-26 @ 00:31:20) | First record | Proposed — pending client confirmation / impact assessment | — |
| 7 | Multiple conditions per visit | New | No earlier record found | Erica wants it if feasible, with a rate for 2–3 questionnaires; today one condition per visit (2026-08-26 @ 00:04:52, 00:07:00) | First record | Proposed — pending client confirmation / impact assessment (Thinkitive to assess internally) | AI-1 |
| 8 | Medication selection | Clarified | Prepopulated per condition (2025-08-28 @ 00:02:56); allergy / breastfeeding-inappropriate greyed out (2026-08-22 @ 00:04:10) | Allergy greyed out; hover for info; **one treatment choice** (liquid vs pill); **optional additional therapy** (2026-08-26 @ 00:10:44 – 00:11:40) | No change to agreed behaviour; single-choice and add-on therapy are new detail | — | — |
| 9 | Patient account, verification & intake | Clarified | "Some type of verification"; demographics, pharmacy, allergies, medications, consent (2025-08-28 @ 00:04:47); ID card upload (2025-09-04 @ 00:03:27) | ID / licence upload as proof; DOB check; nearby pharmacy by location; 6-month medication history (2026-08-26 @ 00:12:12 – 00:12:44) | No change — verification method stated | — | — |
| 10 | Patient account — sign up with basic details first | New | No earlier record found (Erica's prototype collected details at submit) | Basic details captured at sign-up, before the visit, to follow up on abandoned visits (2026-08-26 @ 00:45:28) | First record | Confirmed in meeting [00:45:36] (Anita proposed, Erica: "that's a good idea… yes, exactly") — impact not yet assessed | AI-3 |
| 11 | Provider review queue | Clarified | Queue, approve / edit / decline (2025-08-28 @ 00:08:16); green indicators (2026-08-22 @ 00:06:24). 2025-09-04: Thinkitive aside that the queue could be removed | Red for drug allergies, "I have reviewed" acknowledgement, "approve and prescribe", condition-based rejection templates, refer to in-person care; queue kept in the user stories (2026-08-26 @ 00:19:32 – 00:22:36, 00:36:12, 00:38:48) | No change — detail added; the queue stays | — | — |
| 12 | Messaging | Clarified | Topic-based, auto-responses, escalation, templates (2026-08-22 @ 00:05:03, 00:09:46) | Character-limited free message, 24-hour reply confirmation, refill auto-response, emergency → ER (also to provider) (2026-08-26 @ 00:15:24 – 00:16:20) | No change — detail added | — | AI-8 |
| 13 | Notifications | Clarified | SMS, email, in-app configurable (2025-09-04 @ 00:04:18); SMS on approval (2026-08-22 @ 00:07:20) | SMS for approved / rejected / changed; email + SMS also on card charged (2026-08-26 @ 00:27:40, 00:47:04) | No change — detail added | — | — |
| 14 | E-prescribing & pharmacy integration | Clarified | eRx to patient-selected pharmacy on approval (2025-08-28 @ 00:11:04); pharmacy search by location / zip, "short script" named (2025-09-04 @ 00:01:56, 00:03:38) | Vendor options "sh script" / "doctor first" / "MD toolbox" — cheapest; tracking sent / failed / pending / acknowledged (2026-08-26 @ 00:17:00, 00:42:00) | No change — vendor still open | — | AI-2 |
| 15 | Prescription delivery tracking | New | Related earlier record: patient sees eRx status (2025-09-04 @ 00:04:03, Thinkitive feature list) — no provider-side delivery tracking | Provider knows whether the prescription was delivered (2026-08-26 @ 00:34:16) | First record of delivery tracking | Proposed — pending client confirmation / impact assessment | — |
| 16 | Platform — web-based, mobile | Clarified | Mobile friendly; "website or application" (2025-08-28 @ 00:13:47) | Web-based in Phase 1; downloadable app future, additional cost (2026-08-26 @ 00:17:48) | No change — form factor stated | — | — |
| 17 | Refills / follow-up visits | New | Earlier record: Thinkitive's 2025-09-04 feature list — patient "can request for the refill" (Proposed, never confirmed by Erica) | No refills in Phase 1; follow-up questionnaire under consideration (2026-08-26 @ 00:32:48, 00:33:04) | First client decision on refills; the 2025-09-04 proposal is not carried into Phase 1 | No refills: Confirmed in meeting [00:32:48, 00:42:16] (Anita: "refill we can keep as a no"; Erica: "Mhm"). Follow-up questionnaire: Proposed — not decided by client | AI-6 |
| 18 | Provider admin & configuration | New (aspects) | Drug and question configuration per condition (2025-09-04 @ 00:02:47, Proposed) | Audit log, custom questionnaire logic, price per service, flag display configuration (2026-08-26 @ 00:42:40 – 00:44:08) | Audit log, price per service and flag display configuration are first records (Thinkitive user stories; Erica raised no objection) | Proposed — pending client confirmation / impact assessment | — |
| 19 | Project timeline & delivery | Clarified | ~2 weeks discovery, milestones, 4–5 weeks support (2025-09-04 @ 00:05:48); launch January 2027, 2–3 months build (2026-08-22 @ 00:13:36) | MSA + 10%, ~1 week discovery, 2 × 4–6-week milestones, UAT, go-live 1 January (2026-08-26 @ 00:48:32 – 00:51:20) | No client change — plan detailed; discovery shortened to ~1 week by Thinkitive (design already shared) | — | AI-4 |

Unchanged: asynchronous model / no video `[00:27:32]`; single provider, no role-based access yet `[00:28:12]` (as on 2025-09-04); patient portal (new visit → condition screen) `[00:18:28]`; phasing — MVP now, more later.

**History searched:** `outputs/mom-agent/date-mom/MOM-2025-08-28-pre-discovery.md`, `MOM-2025-09-04-feature-list-costing.md` and `MOM-2026-08-22-pre-discovery.md` are the earlier Ecura calls and were used for every comparison. The kick-off and 2026-10-26 MOMs are later meetings. `MOM-2026-10-09-team-discussion.md` covers another client. `outputs/mom-agent/feature-mom/` was compiled from these same transcripts. `project-docs/Existing-MoM/` covers another client. Google Docs folder 18NIMvveiZQf6Ia5prQc2MROsoTE--u_R has no MOM Docs (`gdoc.js list`, 2026-10-28).

---

## Key Decisions Recap

| # | Timestamp | Decision | Status |
|---|-----------|----------|--------|
| 1 | [00:02:44] | ✅ Phase 1 covers all acute conditions on Erica's list | Confirmed |
| 2 | [00:06:20] | ✅ Flat $39.99 per visit, one condition per visit | Confirmed |
| 3 | [00:29:04] | ✅ Three hard stops (state, age <18, sex) asked first; everything else is a red flag → referral page at submit | Confirmed by client (age hard stop is a new requirement — impact not yet assessed) |
| 4 | [00:18:04] | ✅ Phase 1 is web-based; downloadable app is future, additional cost | Confirmed |
| 5 | [00:41:04] | ✅ Card collected before approval, charged only on provider approval; rejected / referred patients not charged | Confirmed (change request — impact not yet assessed) |
| 6 | [00:26:28] | ✅ Referred patients stay in the patient list | Confirmed |
| 7 | [00:28:20] | ✅ No role-based access in Phase 1 (single provider) | Confirmed |
| 8 | [00:32:48] | ✅ No refills in Phase 1 | Confirmed |
| 9 | [00:43:36] | ✅ Refund management included | Confirmed |
| 10 | [00:45:36] | ✅ Basic patient details captured at sign-up, before the visit | Confirmed |
| 11 | [00:26:36] | $39.99 excludes medication; the visit fee is cash only (Ecura accepts no insurance); patients may use insurance at the pharmacy for the medication | Pending Review (change request) |
| 12 | [00:17:00] | eRx vendor — whichever is cheapest of "sh script" / "doctor first" / "MD toolbox" | Pending Review |
| 13 | [00:04:52] | Multiple conditions per visit with bundled pricing | Pending Review (Thinkitive to assess) |

---

## Action Items

| # | Timestamp | Action Item | Owner | Deadline | Status |
|---|-----------|-------------|-------|----------|--------|
| 1 | [00:05:32] | Assess multiple conditions per visit (dynamic combined questionnaire and a 2- / 3-condition rate) with the development team | Anita Kankate (Thinkitive) | Not stated | Open |
| 2 | [00:17:24] | Compare eRx vendors ("sh script", "doctor first", "MD toolbox") on cost and fit, and confirm one with Erica — Carried forward (2026-08-22 #8) | Anita Kankate (Thinkitive) | Not stated | Open |
| 3 | [00:45:52] | Update the patient flow / user stories: basic details at sign-up, refund management, refill "No", card scanning not required | Anita Kankate (Thinkitive) | Not stated | Open |
| 4 | [00:48:56] | Share the costing / proposal and the MSA — Carried forward (2026-08-22 #3) | Mojib Patel (Thinkitive) — reassigned from Anita: Mojib offered the costing [00:35:28] and will share the MSA [00:48:56] | Not stated | Open |
| 5 | [00:49:04] | Review and sign the MSA and pay the 10% initial payment to start discovery — Carried forward (2026-08-22 #9) | Dr. Erica Perez | Before discovery (target September) | Open |
| 6 | [00:33:04] | Decide whether returning patients get a short follow-up questionnaire | Dr. Erica Perez | Not stated | Open |
| 7 | [00:04:28] | Share the CIF (condition intake form) PDF with Thinkitive | Dr. Erica Perez | n/a (already in the shared folder; given to Rishab) | Done |
| 8 | — | Carried forward (2026-08-22 #2): send the auto-response document (message topics → auto-response vs provider) | Dr. Erica Perez | Not stated | Open |
| 9 | — | Carried forward (2026-08-22 #5): inform the Thinkitive team that the MVP must allow labs and other features to be added later | Anita Kankate (Thinkitive) | Not stated | Open |
| 10 | — | Carried forward (2026-08-22 #7): review Erica's 2025 feature-list comments | Thinkitive (owner suggested: Anita) | Not stated | Open |

---

## Open Items / Parking Lot

| # | Item | Notes |
|---|------|-------|
| 1 | Costing not captured | Mojib offered to discuss costing `[00:35:28]`; the transcript ends mid-sentence at `[00:52:32]` ("So these kind of") before costing. Confirm whether the call continued and what was quoted |
| 2 | Multiple conditions per visit and bundled price | Thinkitive to assess (AI-1) |
| 3 | "51 condition flat visit 2 hours" | On Erica's prototype `[00:06:04]`; Anita read it as "2 hours within you can response to them" — not confirmed by Erica. Number of conditions and provider response time to be confirmed |
| 4 | Breastfeeding handling | 2026-08-22: breastfeeding-inappropriate medications greyed out. This call: pregnant / breastfeeding are red flags `[00:08:36]`, yet Erica also edits Rx for a breastfeeding patient `[00:22:12]`. Confirm: red flag (referral), greyed-out medications, or provider edit |
| 5 | Card step position | Erica's demo collected the card after ID and pharmacy, before submit `[00:13:00]`; she also said referral patients are not asked for card details `[00:40:56]`. Confirm where the card step sits relative to the red-flag check |
| 6 | eRx vendor | Not decided (AI-2) |
| 7 | Messaging / SMS vendor | Spoken as "messages portfolio" `[00:47:28]` — vendor not clear |
| 8 | Follow-up questionnaire for returning patients | Under consideration (AI-6) |
| 9 | Yellow-flag clarification channel | "text or SMS to the patient or through the portal" `[00:32:00]` — not decided |
| 10 | Payment terms | "pay the total amount of the other 10% initially" `[00:49:04]` — exact terms in the MSA |
| 11 | Medication names as spoken | "macro bid", "cinnipil", "Bactrum", "Fukconol", "Pyidium", "pydium / pyradium", "amoxicylin" — normalized in the summary only where unambiguous; confirm against the CIF |
| 12 | Meeting date vs transcript title | Transcript title says "23 August"; MOM dated 2026-08-26 from the evidence in the header (confirmed by the user, 2026-10-28). Transcript file name and later MOMs still say "23-Aug" |

---

## Next Steps

- Thinkitive shares the costing, proposal and MSA; Erica signs and pays 10%.
- Discovery (~1 week) targeted for September; development in two milestones; go-live 1 January.

---

*Generated by MOM Agent | 2026-10-27 | Revised v1.1 | 2026-10-28*
