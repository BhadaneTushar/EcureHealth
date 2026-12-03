# Client answers already on record — 26 open questions for Dr. Perez

Checked 2026-12-02, read-only. Nothing was sent, drafted, labelled or changed in Gmail, Drive, Sheets or Jira.

## What was checked

| Source | Result |
|---|---|
| Gmail (local MCP): every thread from or to dreperezdo@gmail.com / ecurahealth@gmail.com, all dates, newest first | Her newest emails are from 23 Nov to 1 Dec and none of them is about requirements (see "New since last check"). Her last requirements answers are dated 22/23 Nov (config screens) and 6 Nov (v7 specs). |
| Client Questions Sheet, live (1CL2nt8c…) | **No change.** The live dump matches `client-questions-sheet.md` (2026-12-01) byte for byte. |
| Live CIF GDoc "Complete CIF v7 - Shared with Thinkitive" (11GHkPW…) | **No change.** Drive modifiedTime is 2026-12-01T07:15:39Z (version 89), the same as the snapshot. The 117 urgency rows, NEW rows, Eyelash photo row and mid-form stops are as in the snapshot. |
| Drive "Shared by client" + "shared in mail" | Nothing new after 24 Nov. The files dated 24 Nov are copies of the 29 Oct and 6 Nov email attachments. A Drive-wide search for client-owned files modified after 24 Nov finds only the CIF GDoc. |
| Local: client-documents, transcripts, MoM GDoc | The latest MoM tab is still 02/11/2026. The Action Items tab was last edited 30 Nov by the internal team, with no client input. |
| **v7 specs from 6 Nov** (CIF Library v7 New Visit .docx, Returning Visit .docx, Adaptive Questionnaires v7 HTML .zip), downloaded read-only to scratch | **These answer or narrow several questions (#1, #7, #8, #10, #12, #13).** They were attached to her 6 Nov email, but the triage quoted mostly the live GDoc. |

Abbreviations used below: **NV docx** = CIF Library v7 – New Visit (email 6 Nov 2026) · **RV docx** = CIF Library v7 – Returning Visit (6 Nov) · **v7 HTML** = Adaptive Questionnaires v7 (build of 6 Nov) · **CIF GDoc** = live Complete CIF v7 (snapshot line numbers) · **Refill CIF** = Ecura_Refill_CIF.docx.pdf (2 Nov) · **Req Summary** = ecura-thinkitive-requirements-summary.md · **QS** = Client Questions Sheet.

## Summary

| # | Topic | Status |
|---|---|---|
| 1 | Mid-form 911 screen | **FOUND for acute conditions** (red flags are shown only at Submit; the ER-level wording exists). PARTIAL for bridge refills, where the Refill CIF and HTN prototype still say "911". |
| 2 | BP thresholds | PARTIAL (her HTN prototype codes >150/95 = elevated, ≥180/110 = stop; the call gave "200 over 150" as an example) |
| 3 | Refill-history thresholds | PARTIAL (call: "more than like six months I don't restart"; "refilled was a year ago … red flag") |
| 4 | Thyroid palpitations | PARTIAL (thyroid prototype: physician prioritises review and the patient may still submit; Decision Guide says Refer) |
| 5 | "Multiple symptoms" count | PARTIAL (her 22/23 Nov email: "we don't need count-based rules") |
| 6 | Methimazole/PTU excluded | **FOUND** (her thyroid and conditions prototypes) |
| 7 | Urgency for 117 rows | **FOUND in NV docx, needs mapping**: all 328 NV docx red flags carry a care level |
| 8 | Mid-form visit-ending answers | **FOUND** (NV docx: "STOP NOW … condition-specific stops") |
| 9 | Approval dates for NEW rows | PARTIAL (status given, no date) |
| 10 | CIF version at launch | PARTIAL (6 Nov: docx = "full specifications"; GDoc = "still a work in progress") |
| 11 | Hint-text exception | PARTIAL (her own CIF row already specifies text under the physician box) |
| 12 | Returning acute patients | **FOUND** (RV docx: returning questionnaires for all 52 conditions, with a 12-month window) |
| 13 | Eyelash photo | PARTIAL (v7 HTML requires both photos; CIF GDoc wording says optional) |
| 14 | Work-note add-on price | NOT FOUND (conflict: $15 on the call vs $39.99 in her prototype) |
| 15 | Comparison-table figures | PARTIAL (the figures come from her own website prototype) |
| 16 | FAQ wording owner | PARTIAL (she edits and publishes FAQs; the prototype FAQ text is hers) |
| 17 | Missing rejection texts | NOT FOUND |
| 18 | Attorney-reviewed rejection library | NOT FOUND |
| 19 | Legal pages date | NOT FOUND |
| 20 | Prior-auth disclosure | PARTIAL (the policy wording and FAQ text exist; registration placement is not specified) |
| 21 | ID-verification text approved | PARTIAL (the exact text is in her prototypes and v7 HTML; compliance sign-off is not stated) |
| 22 | Back of ID | PARTIAL (all of her pages ask for one upload: "driver's license or passport"; no back, no selfie in v7 HTML) |
| 23 | Accepted ID types | **FOUND** (her prototypes and v7 HTML: driver's license, state ID or passport; JPG, PNG or PDF; max 10 MB) |
| 24 | Updated restricted-state list | NOT FOUND |
| 25 | Physician-away / closed day | NOT FOUND |
| 26 | No-reply sender address | PARTIAL (domain ecurahealth.com on Google Workspace, email of 30 Nov; no address given) |

---

## Per question

### 1. Mid-form 911 emergency screen and its wording [ECURA-276, ECURA-321]
**Status: FOUND for acute conditions; PARTIAL for bridge refills**
**What her documents already say:**
- NV docx and RV docx, "Rule types — what the patient experiences" (6 Nov): "RED FLAG — At the end, after Submit — The patient finishes the questionnaire. On Submit, the FIRST Red Flag triggered … sends them to the referral screen". Under "Referral screen by care level": "Emergency room now — 'Please go to the emergency room now' — urgent-care list hidden; 'If this is an emergency, call 911.'"
- Email 22/23 Nov (QS R40): "At Submit, the patient should go straight to the referral screen, as in v7."
- Call 26 Oct (transcript L142): "it becomes a red flag but they still continue they still continue the questionnaire um because they shouldn't know like which answer they got wrong."
- Conflicting, for refills only. Refill CIF, HTN Section 2: "Chest pain or pressure — Yes -- Escalate / 911". Her HTN prototype (ecura-htn-questionnaire.html L441): "A reading above 180/110 requires immediate evaluation. Please go to urgent care or the ER now. Call 911 if you have severe headache, vision changes, or chest pain."
**Ready-to-send question:** "Your v7 New Visit document says red flags appear only after Submit, and the Emergency-level referral screen reads 'Please go to the emergency room now … If this is an emergency, call 911.' Your Refill CIF and blood-pressure prototype still show a '911' message in the middle of the form, for example for chest pain or a reading above 180/110. For the blood pressure, cholesterol and thyroid refill forms, should these answers also wait until Submit and show the Emergency-level referral screen? [ECURA-276, ECURA-321]"

### 2. BP "elevated" / "severely elevated" thresholds for refills [ECURA-285]
**Status: PARTIAL**
**What her documents already say:**
- HTN prototype (ecura-htn-questionnaire.html L910–911, her design reference): `if (ms >= 180 || md >= 110) { show('bpStop') }` and `if (ms > 150 || md > 95) { show('bpWarn') }`. On-screen text: "Your reading appears elevated. Your physician will review carefully. You may still continue." / "Blood pressure critically elevated — A reading above 180/110 requires immediate evaluation."
- Call 26 Oct (L142): "if they say something like really high like 200 over like 150 or whatever then at the they'll get a referral for that."
- Refill CIF, Physician Decision Guide: "BP frequently elevated above 130/80" (Escalate / Review) and "BP severely elevated on reading" (Refer — In-Person), with no number given.
**Ready-to-send question:** "For blood pressure refills, your prototype treats a reading above 150/95 as 'elevated' (physician review) and 180/110 or higher as 'critically elevated' (referral). On our 26 Oct call you gave 200/150 as an example, and your Refill CIF uses 130/80 for 'frequently elevated'. Can you confirm the cut-offs: elevated = above 150/95, severely elevated (referral) = 180/110 or higher? [ECURA-285]"

### 3. Refill-history thresholds (off medication > 6 months / last fill > 12 months) [ECURA-320]
**Status: PARTIAL**
**What her documents already say:**
- Call 26 Oct (L130): "if they haven't been on the medication for like more than like six months I don't restart it either. So they have to continually be on the medication."
- Call 26 Oct (L140–142): "the only questions that's really like a red flag is when was the last time your prescription was filled … If they say something like um the last time I got the medication refilled was a year ago … then they get a red flag for that."
- RV docx, Engine standards: "Refill conditions: an active Ecura prescription for the condition, or one that ended within the past 3 months." This defines the returning window, not the red flag.
**Ready-to-send question:** "On our 26 Oct call you said you don't restart a medication a patient has been off for 'more than like six months', and that a last refill 'a year ago' is a red flag. Can we set these exactly as: off the medication more than 6 months, or last fill more than 12 months ago = red flag (referral at Submit)? [ECURA-320]"

### 4. Thyroid palpitations: physician review or refer in-person [ECURA-321]
**Status: PARTIAL**
**What her documents already say:**
- Refill CIF, Form 3 Section 2: "Palpitations or rapid heartbeat — Yes -- Physician review required".
- Refill CIF, Physician Decision Guide, Refer — In-Person column: "Palpitations on thyroid medication".
- Thyroid prototype (ecura-thyroid-questionnaire.html L490): "Significant palpitations or rapid heart rate while on levothyroxine may indicate your dose is too high and needs urgent adjustment. Your physician will prioritize your review. You may still submit your visit."
**Ready-to-send question:** "For thyroid refills, your Refill CIF form says palpitations need 'Physician review required', and your thyroid prototype says 'Your physician will prioritize your review. You may still submit your visit.' Your Physician Decision Guide lists 'Palpitations on thyroid medication' under Refer — In-Person. Should palpitations be a yellow flag (you review the visit) or a red flag (referral at Submit)? [ECURA-321]"

### 5. How many symptoms = "multiple symptoms" (Refill CIF Form 3 §1) [ECURA-80]
**Status: PARTIAL**
**What her documents already say:**
- Refill CIF, Form 3 Section 1: "Physician review is required before approving a refill if multiple symptoms are present"; Fatigue row: "Yes -- physician review if multiple symptoms". Other rows are marked either "Yes -- note" or "Yes -- physician review".
- Email 22/23 Nov (QS R41): "No, we don't need count-based rules. Each answer option should carry its own flag (green, yellow or red) … I'll set the flag on each box individually rather than by how many boxes are checked."
**Ready-to-send question:** "Your 23 Nov email says you don't need count-based rules and that each answer carries its own flag. In the thyroid refill form, fatigue is marked 'physician review if multiple symptoms'. Following that rule, can fatigue be a plain 'note' item, while the rows already marked 'physician review' each flag the visit on their own, with no symptom count? [ECURA-80]"

### 6. Methimazole/PTU excluded for hypothyroidism refills [ECURA-167]
**Status: FOUND**
**What her documents already say:**
- Thyroid prototype (ecura-thyroid-questionnaire.html L318, L352): "Methimazole and PTU are not available through Ecura Health. Anti-thyroid medications for hyperthyroidism require close specialist monitoring and cannot be managed …" and "Methimazole, PTU, and other anti-thyroid medications cannot be managed through Ecura Health. Please contact your endocrinologist for your refill."
- Conditions prototypes (ecura-conditions.html L558, ecura-all-conditions.html L636): "excluded: Methimazole / PTU (hyperthyroid — specialist required)".
- The Refill CIF does not mention them.
**Ready-to-send question (confirmation only, optional):** "Your thyroid prototype says 'Methimazole, PTU, and other anti-thyroid medications cannot be managed through Ecura Health. Please contact your endocrinologist for your refill.' We will keep this exclusion for thyroid refills unless you tell us otherwise. [ECURA-167]"

### 7. Urgency for the 117 CIF v7 red-flag rows with no Referral Urgency [ECURA-311]
**Status: FOUND in NV docx, needs mapping**
**What her documents already say:**
- CIF GDoc legend (L83, L121): "RED FLAGS HAVE REFERRAL URGENCY COLUMN" and "Each rejecting response carries one urgency level."
- NV docx, column definition: "Rule (flag, action, and care level)". Every one of the **328** RED FLAG rules carries a care level. Counts: In-person care (primary care) 225, Urgent care today 88, Emergency room now 13, Same-day eye care 2; **0 without a level**. The RV docx has 355 red flags, also 0 without a level.
- Email 6 Nov: "I added a referral urgency column to indicate the level of urgency based on the questionnaire."
- So the gap exists only in the live GDoc column. The 6 Nov docx already gives a level for the matching rules. We still need to map the 117 GDoc rows to the docx rules before asking.
**Ready-to-send question:** "In your live CIF Google Doc, 117 red-flag rows have an empty Referral Urgency cell. Your v7 New Visit document (6 Nov) gives a care level for every red flag. May we fill the empty cells from the v7 New Visit document and send you the short list of rows where the two documents differ or have no match? [ECURA-311]"

### 8. CIF answers that end the visit mid-form (Male Pattern Baldness, Nausea/Vomiting, Halitosis, Tickbite, Cold Sore Suppressive) [ECURA-275]
**Status: FOUND**
**What her documents already say:**
- NV docx, Rule types: "STOP NOW (hard stop) — Immediately, on that screen — The visit ends; Continue is disabled … Used for: state not served, under 18, wrong sex for the condition, **and condition-specific stops**."
- NV docx STOP NOW rows:
  - Cold Sore Prevention: "STOP NOW (answer 'No, I would like treatment for my current cold sore') — visit ends, no charge"
  - Male Pattern Baldness (trying to conceive, "Do you want to proceed?"): "STOP NOW (answer 'No')"
  - Nausea and Vomiting (serotonin-syndrome risk): "STOP NOW (answer 'No')"
  - **Period Delay** (not in our list): "STOP NOW (answer 'Yes, send me the skip-the-placebo instructions')"
- NV docx, standard intake Q8: "Single-treatment conditions show 'Proceed / I do not want treatment'". CIF GDoc L1590 (Halitosis): "If b → Hard stop. (return to main page)". CIF GDoc L3517 (Tick bite): "If b-> HARD STOP end visit."
- Req Summary L119: "A hard stop is a system decision. It fires mid-questionnaire, ends the encounter on the spot".
**Ready-to-send question (confirmation only, optional):** "Your v7 New Visit document lists 'condition-specific stops' that end the visit immediately. Examples are Cold Sore Prevention (wants treatment for a current sore), Male Pattern Baldness (trying to conceive, chooses not to proceed), Nausea and Vomiting (declines the ondansetron risk), Period Delay (chooses the skip-the-placebo instructions), and 'I do not want treatment' on single-treatment visits such as Halitosis and Tick Bite. We are building these as immediate stops with no charge. Please tell us if any should instead wait until Submit. [ECURA-275]"

### 9. Dates for approving "NEW — needs physician approval" rows (pain rows, cross-visit rules) [ECURA-275]
**Status: PARTIAL (status given, no date)**
**What her documents already say:**
- Email 6 Nov: "rows marked 'NEW — needs physician approval' (including most Important notes) are still under my review; the structure is final, but wording on those rows may change."
- NV docx header: "Items marked 'NEW — needs physician approval' have not yet been signed off." The NV docx has 389 such markers and the RV docx 226. The CIF GDoc (L137) has 226.
**Ready-to-send question:** "In your 6 Nov email you said rows marked 'NEW — needs physician approval' are still under your review and the wording may change. This includes the per-condition pain questions and the returning-patient 'System' rules. When do you expect to sign these off? Until then we will build them exactly as written. [ECURA-275]"

### 10. Which CIF version at launch [ECURA-275]
**Status: PARTIAL**
**What her documents already say:**
- Email 6 Nov: "Attached are the full specifications … CIF Library v7 – New Visit and CIF Library v7 – Returning Visit … Here is a link to the full CIF. This is still a work in progress. It is for your review".
- v7 HTML README: "These are the current reference pages that match CIF Library v7."
- CIF GDoc header (L9) still reads "Version 6 — Adaptive Interview Edition · November 2026". The GDoc was last edited 1 Dec, after the docx.
**Ready-to-send question:** "You sent the v7 New Visit and Returning Visit documents on 6 Nov as the full specifications, and shared the CIF Google Doc as 'still a work in progress'. The Google Doc has changed since (last edit 1 Dec) and its header still says 'Version 6'. Which should we treat as the source for launch: the 6 Nov v7 documents, or the Google Doc as of a date you name? [ECURA-275]"

### 11. Hint text exception (physician-note box) [ECURA-275]
**Status: PARTIAL (her document already makes the exception; confirmation only)**
**What her documents already say:**
- CIF GDoc L138: "No hint text appears under any question, and hidden options are never explained to the patient."
- CIF GDoc L159 (engine row "Is there anything else your physician should know?"): "Free text, optional, up to 250 characters Text shown under the box: 'Use this space for health information your physician should know. The medications, doses, and quantities shown are the options available through this visit — requests for different medications, doses, or refills can't be accommodated here.'"
- The v7 HTML pages show the same text under that box.
**Ready-to-send question (optional):** "Your CIF says no hint text appears under any question. The 'Is there anything else your physician should know?' box does have guidance text under it. Can we treat that box as the only exception? [ECURA-275]"

### 12. Returning acute patients answer full CIF until a short follow-up exists [ECURA-275]
**Status: FOUND**
**What her documents already say:**
- RV docx (6 Nov), title and intro: "Returning Visit questionnaires · v7 · 52 conditions … This document covers repeat visits for the same condition within that condition's returning window … Guiding rule: never ask what the record already knows, and never skip a safety question."
- RV docx, Engine standards: "Returning window — Episodic conditions: an Ecura visit for the same condition in the past 12 months. Refill conditions: an active Ecura prescription for the condition, or one that ended within the past 3 months. One-time events: always a New Visit for each new event; profile pre-filled."
- The shorter returning questionnaire therefore already exists. The question is moot. Use the RV docx, and do not send this question.
**Ready-to-send question:** none needed. Optional confirmation: "We will use your v7 Returning Visit questionnaires for repeat visits within 12 months (episodic) and within 3 months of the last prescription ending (refills); otherwise the patient gets the New Visit form. [ECURA-275]"

### 13. Eyelash photo: optional or required [ECURA-302]
**Status: PARTIAL**
**What her documents already say:**
- CIF GDoc L1036 (Eyelash): "Please upload a photo of your eyelashes if you would like the clinician to review: … a.Upload photo of both eyes open, looking straight ahead b.Upload photo of both eyes closed | File Upload Required".
- v7 HTML, ecura-eyelash-questionnaire-adaptive.html (6 Nov), after acceptance: "Please upload photos of your eyelashes … 1. Both eyes open, looking straight ahead … 2. Both eyes closed — 0 of 2 photos ready — please add all 2 to continue". In this page the photos are required.
- NV docx, Eyelash Thinning: no photo question.
- Side finding: the NV docx has a heading "Eyelash Growth" (around line 2771 of the text) whose questions are about erectile dysfunction. The heading looks mislabelled.
**Ready-to-send question:** "For Eyelash Thinning, your v7 questionnaire page requires both photos (eyes open and eyes closed) before the patient can continue. Your CIF Google Doc words it as 'if you would like the clinician to review' but marks it 'Required'. Should the eyelash photos be required or optional? [ECURA-302]"

### 14. Work/school note add-on price ($39.99 vs ~$15) [ECURA-47, ECURA-132, ECURA-305]
**Status: NOT FOUND (her sources conflict)**
**What her documents already say:**
- Call 29 Oct (L399): "if there's a way to probably add that on for a discounted price. um you know like at the end of the visit like do you want to also add like a work note for like I don't know like $15 or whatever right".
- Work-note prototype (ecura-work-note.html), standalone note: "I understand that my note will be generated and placed in my patient portal after physician approval, and that I will be charged $39.99 at that time."
- MoM Action Items (29 Oct): "Erica Perez: Decide the work-note add-on price" (To do).
**Ready-to-send question:** "Your work-note page charges $39.99 for a note on its own. On our 29 Oct call you suggested a discounted add-on 'for like $15' when the note is added at the end of a treatment visit. What price should the add-on note be, and is it charged only when the note is issued? [ECURA-47, ECURA-132, ECURA-305]"

### 15. Comparison-table figures approved [ECURA-153]
**Status: PARTIAL (the figures come from her own prototype)**
**What her documents already say:**
- Website prototype (ecura-slate.html L880–890), urgent-care table: "Typical cost $150 to $250 | $39.99 · Wait time 1 to 3 hours | Under 2 hrs · Leave home? Yes | Never · Insurance needed? Usually | No · Board certified physician Sometimes | Always · Available 7 days Varies | Yes".
- Same file L903+, "Compared with typical telemedicine": "Pricing Varies by service | $39.99 flat fee · Time to care Scheduled or queue based | Physician review under 2 hrs …".
- Email 1 Nov: "please use the provided HTML as the design reference".
**Ready-to-send question:** "The comparison tables on the home page use the figures from your website prototype: urgent care 'Typical cost $150 to $250', 'Wait time 1 to 3 hours', and the 'typical telemedicine' rows. Are these figures final for launch, or do you want to update them? [ECURA-153]"

### 16. Who supplies and approves the remaining FAQ wording [ECURA-95, ECURA-153]
**Status: PARTIAL**
**What her documents already say:**
- Email 22/23 Nov (QS R39): "Yes, I should be able to add, update and delete questions. Please make deleting archive the question rather than erase it, keep edits in draft until I press Publish, and keep previous published versions so they can be restored."
- Website prototype (ecura-slate.html) already holds her FAQ text, for example L994–1000: "Do you handle insurance prior authorizations? No. To keep our evaluation fees affordable … Ecura Health does not process insurance prior authorizations."
**Ready-to-send question:** "Your 23 Nov answer says you will add, edit and publish FAQs yourself. For launch, should we load the FAQ text from your website prototype as the first published version, which you then edit? Or will you send the final FAQ text first, and if so, by when? [ECURA-95, ECURA-153]"

### 17. Rejection texts for Birth Control, Emergency Contraception, ED, Performance Anxiety, Tickbite Prophylaxis, Work Note [ECURA-89]
**Status: NOT FOUND**
**What her documents already say:**
- Rejection Response Library, header: "50 conditions · Select the appropriate reason and edit the message as needed before sending · All messages are addressed to the patient". The library has 46 sections; these six are missing.
- The NV docx gives a patient-facing "Referral screen:" message for each red flag in these conditions. These are referral messages, not physician rejection messages.
**Ready-to-send question:** "Your Physician Rejection Response Library covers 46 conditions. Birth Control, Emergency Contraception, Erectile Dysfunction, Performance Anxiety, Tick Bite Prophylaxis and Work/School Notes have no rejection messages. Will you send messages for these? Or should we start from the referral-screen messages in your v7 New Visit document? [ECURA-89]"

### 18. Attorney-reviewed rejection library: version and date [ECURA-89]
**Status: NOT FOUND**
**What her documents already say:**
- Rejection Response Library, Document Notes: "CONFIDENTIAL — ATTORNEY REVIEW REQUIRED BEFORE PLATFORM LAUNCH These rejection messages are templates. Dr. Perez should review and customize each message before sending".
- EMR Dev Spec closing: "All changes to this document require physician review for clinical logic changes and attorney review for compliance-related changes."
**Ready-to-send question:** "Your rejection library notes 'Attorney review required before platform launch'. When will the attorney-reviewed version be ready, so we load that version at go-live? [ECURA-89]"

### 19. Legal pages (Privacy, Terms, HIPAA Notice) date [ECURA-143]
**Status: NOT FOUND**
**What her documents already say:**
- Call 29 Oct (L287): "no, I have not given those forms yet. Um my lawyers are still working on that. So um once once they are once they complete that then I will send that to you."
- Call 2 Nov (L344): "I have to provide that information to my lawyers and my malpractice insurance. They want to know a timeline".
**Ready-to-send question:** "On 29 Oct you mentioned your lawyers were preparing the legal forms. When do you expect the Privacy Policy, Terms of Use and HIPAA Notice (and the consent texts)? Until then the pages show a 'legal text pending' placeholder. [ECURA-143]"

### 20. Prior-authorization policy disclosure wording and placement [ECURA-268]
**Status: PARTIAL**
**What her documents already say:**
- Pharmacy Toolkit, "Prior Authorization Policy": "Ecura Health does not complete prior authorization requests. Because Ecura Health is a cash-pay practice, prior authorization is not part of our workflow. **Our patients are informed of this policy at registration.**"
- Website prototype FAQ (ecura-slate.html L997–1000): "No. To keep our evaluation fees affordable and our turnaround times under 2 hours, Ecura Health does not process insurance prior authorizations. If your insurance requires a prior authorization, we recommend asking your pharmacist for the 'cash price' … or choosing our mail-order pharmacy option".
**Ready-to-send question:** "Your Pharmacy Toolkit says 'Our patients are informed of this policy at registration.' Should patients see the prior-authorization notice as a line they acknowledge during account setup or the visit consent step (using your FAQ wording), or is the FAQ answer on the website enough? [ECURA-268]"

### 21. ID-verification compliance text approved [ECURA-228]
**Status: PARTIAL**
**What her documents already say:**
- Her prototypes (ecura-acne-questionnaire.html L834, ecura-bv-questionnaire.html L829) and every v7 HTML page: "Federal telemedicine law requires identity verification before a prescription can be issued." The HTN chronic-care prototype reads "…before any prescription is issued."
- EMR Dev Spec §6.5: "Government-issued ID must be verified before any prescription is issued. This is a telemedicine legal requirement, not optional."
**Ready-to-send question:** "Your questionnaire pages say 'Federal telemedicine law requires identity verification before a prescription can be issued.' Is this sentence approved as written, or should your lawyers review it with the consent forms? [ECURA-228]"

### 22. Back of ID required [ECURA-228]
**Status: PARTIAL (her pages ask for one upload)**
**What her documents already say:**
- Prototypes and v7 HTML: "Government-issued photo ID — Driver's license, state ID, or passport required. — Upload driver's license or passport". There is a single upload, no back-of-ID slot, and no selfie step in the v7 pages.
- EMR Dev Spec §6.5: "Patient uploads photo of government ID during intake. Physician reviews the uploaded image in the Photos tab".
- Call 29 Oct (L193, Thinkitive describing the flow): "a ID front … they'll be able to take the selfie".
**Ready-to-send question:** "Your questionnaire pages ask for one ID photo ('Upload driver's license or passport'), with no back of the ID and no selfie, and your Dev Spec also says 'photo of government ID'. Is the front of the ID enough, or do you also want the back and/or a selfie? [ECURA-228]"

### 23. Accepted ID types [ECURA-228]
**Status: FOUND**
**What her documents already say:**
- Prototypes and v7 HTML (e.g. ecura-uti-questionnaire-adaptive.html): "Driver's license, state ID, or passport required." Upload: "JPG, PNG, or PDF · Max 10MB".
- The "other reliable forms of ID" wording is not in any of her documents. It appears only in our internal comparison (04-client-vision/README.md L30).
**Ready-to-send question (confirmation only, optional):** "We will accept a driver's license, state ID or passport (JPG, PNG or PDF, up to 10 MB), as on your questionnaire pages. [ECURA-228]"

### 24. Updated restricted-state list [ECURA-86]
**Status: NOT FOUND**
**What her documents already say:**
- Call 26 Oct (L357–359): "the hard stops may change for those states either we add new states or … we take away some of the states that are there. Um so um I can I will update that information and provide that to you as well."
- Req Summary L210: "Proposed launch states: CT, FL, GA, NC, OH, PA, IL, MI, CO, WA. Some conditions carry additional state-level restrictions beyond the general list". Req Summary L416: "Two separate lists are required. The async-restricted state list drives hard stops in intake. The ten-state launch list drives where the practice actively markets."
- CIF GDoc L171: "Any state not on the active-state list in the compliance matrix → HARD STOP".
**Ready-to-send question:** "On 26 Oct you said you would send an updated state list. Could you send the current list of states where you will see patients at launch, plus any condition-specific state restrictions (your 'compliance matrix')? Until then we use CT, FL, GA, NC, OH, PA, IL, MI, CO and WA. [ECURA-86]"

### 25. How a physician-away / closed day is shown [ECURA-315]
**Status: NOT FOUND**
**What her documents already say:**
- Call 2 Nov (L135): "if a patient starts a visit, let's say 4:00 in the morning … they still have access to the questionnaire, but just so they can know like um that the provider … will review the visit … when … something short just so they could be aware of."
- Website prototype (ecura-slate.html): "Available 7 days — Yes".
- Req Summary L420: "A backup physician arrangement for solo-provider absence is a pre-launch requirement."
**Ready-to-send question:** "Review hours are 7am–1am ET every day, and the site says 'Available 7 days'. If you are away for a day or more, should patients still be able to start visits (with a notice saying when you will review them), or should new visits be paused? If a notice, what should it say? [ECURA-315]"

### 26. No-reply sender address for invitations [ECURA-32]
**Status: PARTIAL**
**What her documents already say:**
- Email 30 Nov ("Need domain access"): "I will provide you with delegated access to ecurahealth.com through Namecheap with Manage Host Records permissions. Please preserve all existing DNS records associated with Google Workspace, email authentication, and my existing WordPress website (guides.ecurahealth.com)."
- No no-reply or sender address appears in any of her documents.
**Ready-to-send question:** "Now that we have access to ecurahealth.com, may we send system emails (provider invitations, notifications) from no-reply@ecurahealth.com with the sender name 'Ecura Health'? Or do you prefer another address? [ECURA-32]"

---

## New since last check

All client material found after 20 Nov. None of it changes product requirements except the 22/23 Nov answers, which are already in the QS.

| Date | Source | What | Bearing on the 26 |
|---|---|---|---|
| 2026-12-01 (EST) / 12-02 IST | Email, Dr. Perez → Pranali ("AWS Account Upgrade and Estimated Server Cost") | AWS Paid Plan upgrade done and the team has access to the "Ecura Health EHR" project. She asks for an estimated monthly AWS cost, and asks us to confirm the test server can be provisioned or send her the exact permission error. | None. The cost estimate and provisioning confirmation are owed to her. |
| 2026-11-30 | Email, Dr. Perez → Pranali ("Need domain access") | She will give delegated Namecheap access to ecurahealth.com (Manage Host Records). Existing Google Workspace, email-authentication and guides.ecurahealth.com DNS records must be preserved. | #26 (domain confirmed) |
| 2026-11-29 | Email, Dr. Perez → Priyanka ("ScriptSure account for e-prescriptions") | She will contact DAW Systems sales for API access, a BAA and test access, and will report back. | None. ScriptSure/NDC questions stay blocked until DAW responds. |
| 2026-11-24 | Email, Dr. Perez → Pranali | She cannot attend the 25 Nov weekly call or the rest of that week. No client call has taken place since 2 Nov. | Explains why there are no new call answers |
| 2026-11-22/23 | Email, Dr. Perez → Priyanka (config screens) | Medication strengths, forms list, FAQ draft/publish/archive, red flag goes straight to referral at Submit, no count-based rules, subcategories, medication-level restrictions. | Already in QS R37–R43. Used above for #1, #5, #16 |
| 2026-12-01 → 12-02 | Internal only: "Erica Questions" sheet (owner Tushar, created 1 Dec, edited 2 Dec) | The internal question list. Its "Answer" cells are internal notes, not client answers. | n/a |
| — | Client Questions Sheet (live) | No change since the 1 Dec snapshot | — |
| — | Live CIF GDoc | No change since the 1 Dec snapshot (modified 2026-12-01T07:15Z, v89) | — |
| — | Drive client folders | No new files after 24 Nov | — |

Not new, but under-used: the **6 Nov v7 New Visit and Returning Visit docx files and the Adaptive Questionnaires v7 HTML** (Drive "shared in mail", uploaded 24 Nov). They settle or narrow #1, #7, #8, #10, #12 and #13 and should be quoted to her instead of the GDoc alone. Two defects found in them:
- The NV docx has an "Eyelash Growth" heading over erectile dysfunction questions.
- The NV docx has a Period Delay STOP NOW that is missing from our mid-form-stop list.

Copies for review (scratch, not in the repo): `C:\Users\TTPL-L~1\AppData\Local\Temp\claude\d8ce6975bad7fde0\f9f3bc7d-689d-4c0b-86c8-34b477ae6621\scratchpad\newvisit.txt`, `...\returning.txt`, `...\zipx\` (v7 HTML), `...\live-sheet.md`.
