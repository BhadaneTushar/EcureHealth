# Dev-feedback evidence check: 2026-11-04

Scope: developer comments on the Deviation sheet that ask to remove, merge or re-scope a story. Each item gives a verdict, verbatim quotes with their location, and a recommended action. This is a read-only check: no sheet was changed.

Precedence used: Dr. Perez written answer (Questions Sheet) > Requirements Summary > Dev Spec > CIF Library (wins on clinical matters) > Messaging Reference > HTML prototypes. A later explicit call decision overrides earlier documents. `prd-text.txt` and `visit-flow-steps.txt` are Thinkitive BA documents (PRD "by Rushabh, dated 26 Oct 2026", `ba-workflows/README.md` L7). They are cited only as secondary evidence.

Paths: transcripts are in `project-docs/transcripts/`. Governing documents are in `project-docs/client-documents/01-governing/`. Digests are in `project-docs/client-documents/digests/`. Source PDFs are in `project-docs/client-documents/02-specifications/`. Line numbers are file line numbers (L).

---

## A. EPIC-ERX-US-008: per-condition pharmacy notes ("remove prior auth part")

**Verdict: Supported by dev comment (story wording only), with a condition.** The sources require the "no prior authorization" statement in *outbound pharmacy-facing text*. No source places it inside the 210-character note field. The other parts of the story are fully sourced: 210 characters, no drug/dose/quantity, statute injected by state, and the universal footer.

- Requirements Summary L344-356: "**Pharmacy notes are hard-coded per condition** with a 210-character limit enforced at the field level, per the NCPDP SCRIPT standard." / "Never place drug name, dosage, or quantity in the notes field — a conflict with the main script triggers a mandatory pharmacist callback…" / "The applicable state telemedicine statute is **auto-injected into the note by geofence** based on patient state." / "A universal footer appears on every prescription stating that the encounter is asynchronous, that no phone clarifications are accepted, and giving the fax and platform contact route." / "**Ecura does not complete prior authorization requests.** This must be reflected in outbound pharmacy-facing text."
- pharmacy-toolkit.md L19-20: "**Prior authorization (Doc 1 and Doc 2):** 'Ecura Health does not complete prior authorization requests… Our patients are informed of this policy at registration.'" Here the PA statement is in the faxed Prescriber Introduction Packet and the voicemail script, not in the note field. The digest notes: "the registration flow needs PA-policy disclosure text."
- 2026-10-26 call L165, Erica: "which I don't do. I don't do prior offs." (said about PCSK9 inhibitors)
- Side note: the toolkit's Doc 3 note template (pharmacy-toolkit.md L24) reads "If [drug name] is not in stock, may substitute with [alternative]…". This names a drug, which conflicts with the "never drug name" rule. The note text is also still outstanding (PRD L781-785: "Supplied toolkit lacks the 210-character notes; provide current version").
- Current state: the story text in `chunks/in-1.json` (row 71) no longer contains the prior-authorization phrase. The Drive comment quoted the older text.

**Action:** Keep the story as now worded (prior auth removed). Make sure "Ecura does not complete prior authorizations" is covered elsewhere: in the universal footer or other pharmacy-facing text (Req Summary L356), and as a registration disclosure (Toolkit Doc 1). Add a client question on the toolkit template that names drugs.

---

## B. EPIC-CDS-US-007: provider reviews patient-entered or uploaded lab results

**Verdict: No evidence either way: client question.** The dev is right that no call discussed lab upload for Phase 1 refills, and that it appears only in her documents. No call dropped it either. The 26-Oct call moved lab *ordering/integration* to the chronic-care phase. The clinical refill form (Refill CIF) asks only for self-reported lab dates and status, with no upload. The "confirm and mark older results superseded" part has no source.

- Dev Spec digest L44: "**PATIENT_LABS:** build it 'from day one'." L122-126: "§4.4 Lab currency: Maximum lab age is 365 days for BMP, LIPID_PANEL and TSH…" / "§4.5 Portal: … Lab upload."
- Refill CIF (Ecura_Refill_CIF.docx.pdf p.4, Section 4 "LABS, MEDICATIONS & ALLERGIES"): "Date of most recent basic metabolic panel (BMP) or kidney function test" / "Were your results described as normal by your doctor?" (answers: Yes / No / "I have not had labs done in the past year" / I don't know). p.8: "If labs are overdue, the physician may approve one refill cycle with a recommendation to obtain labs." The form has no upload field.
- 2026-10-26 call L235-239, Erica on chronic care: "it's not for this phase… I want to incorporate a lab… we will then have to like integrate some type of like you know um um laboratory where we could order labs get the results like upload it into the system". L172: refill patients "already have a previous doctor that's monitoring their labs".
- Secondary sources: PRD L274 "Lab results (refills) Patient upload only. Lab aggregator deferred to Phase 3". Prototype (prototypes.md L254, refill Phase 2 steps): "Upload or confirm your recent lab results".

**Action:** Do not delete on the dev's word alone; the Dev Spec lists "Lab upload". Ask Dr. Perez whether Phase 1 refills need a lab upload or only the self-reported lab date and status from the Refill CIF. Until she answers, cut the story down to sourced behaviour: the provider sees the reported lab date and status, and labs older than 365 days are flagged. Drop "mark superseded".

---

## C. EPIC-DEC-US-016: condition-specific AVS PDF on approval ("we are not providing any pdf")

**Verdict: Contradicted by source.** The Requirements Summary makes the AVS the one required PDF. The CIF supplies condition-specific End of Visit Summary content. On the 29-Oct call the AVS was shown in the patient portal as printable. The 2-Nov call removed only printing of the *prescription*, not the AVS.

- Requirements Summary L247: "Every approved visit generates a condition-specific AVS PDF, viewable and downloadable from the visit record and attached to the approval notification. Template and variable list already supplied to Thinkitive as ecura-avs-template-generic.html. Generated via Puppeteer at Letter size…". L149: "The after-visit summary is the only PDF the product produces; referrals are pages, not files."
- 00-START-HERE.md L170: "**The after-visit summary template.** Supplied separately as ecura-avs-template-generic.html… Every approved visit produces one of these."
- 2026-10-29 call L203 (Thinkitive demo, no objection from the client): "prescription related after visit summary also is available here if they want to like you know print it out". 2026-11-02 call L94: "we can't give patients that option to print it out", which is about the prescription (Pranali's question at L91-92 was about downloading the prescription to take to another pharmacy).
- Gap: the template file is missing from the handoff (PRD L778: "AVS template ecura-avs-template-generic.html — Not in the handoff folder; provide").

**Action:** Keep the story. Reply to the dev with Req Summary L247 and point out that the 2-Nov "no print" decision covers prescriptions only. Ask the client for `ecura-avs-template-generic.html`.

---

## D. EPIC-CFG-US-001: questionnaire config ("hard stops only for website, remove hard stop from questionnaire")

**Verdict: Supported by dev comment, but "remove" is too strong.** Erica's later call decision is explicit: hard stops are state, age and sex on the website. Once the patient is in the portal there are no patient-facing hard stops, and red flags stay hidden until submit. This overrides the Requirements Summary and the CIF legend, which both describe hard stops firing mid-questionnaire. However, Dr. Perez's written answer still asks each disqualifying answer in the questionnaire to carry an urgency classification, and to handle non-urgent exclusions separately. The questionnaire config therefore still needs a disqualifying outcome, just not one shown immediately.

- 2026-10-26 call L88, Erica: "the hard stops are the first things that they cannot move forward with which is the age and the state that they're in… however once they get into the portal we don't do hard stops anymore and we don't tell them which questions they get wrong". L321: "So for me the hard stops are like the state condition… the question about um about their age… and then certain conditions like conditions that are made for men but a female tries to do it…"
- Questions Sheet R33 (Dr. Perez, written): "The referral page is displayed when a patient triggers a red-flag exclusion during the intake questionnaire." / "Each red-flag hard stop should have an assigned urgency classification (Urgent Care or Emergency)." / "Nonurgent eligibility exclusions should be handled separately and should not automatically generate an urgent-care referral." / "the referral document should be displayed immediately after the submission of the visit".
- Superseded on this point: Requirements Summary L119 "A hard stop is a system decision. It fires mid-questionnaire…". CIF legend (cif-library.md L117-120) "As soon as a user selects a response mapped to a Hard Stop, the questionnaire must terminate immediately." The CIF also has many in-questionnaire condition-specific "Hard Stop"/"stop" rules, for example Angular cheilitis p5 (cif-library.md L256-258).

**Action:** Change the story; do not just delete. Remove "hard stop" as a patient-facing, terminate-now outcome in the portal questionnaire. Keep a hidden disqualifying outcome (red flag / exclusion) with an urgency level (Urgent Care / Emergency / non-urgent), with the referral shown after submit. Keep the state, age and sex gate config in the website eligibility config (29-Oct demo L581-591). Raise a client question on how the CIF's in-questionnaire "Hard Stop" rules map to red flag versus non-urgent exclusion.

---

## E. EPIC-NOTIF-US-006: patient SMS consent and email preferences ("she has not asked for it")

**Verdict: Contradicted by source.** Erica approved the text/email preference setting on 29-Oct, and the Dev Spec requires SMS consent before any SMS is sent.

- 2026-10-29 call L361-365. Shubham: "this also uh we wanted to take confirmation like you know text updates or email uh updates… Do we need it?" Erica: "that's good. Um because I remember one of the consent questions was uh if they want to have text updates… so it's good that they have the option like if they don't want to receive text that they still have the email option. So yeah those yeah having that those those things are good".
- Dev Spec digest L27: "`sms_consent` defaults to FALSE and 'must be TRUE before any SMS is sent'."
- Secondary source: PRD L659-660 "SMS Twilio 10DLC registration, STOP handling, no PHI"; PRD L706 "TCPA for messaging".

**Action:** Keep the story. Reply to the dev with the 29-Oct L365 quote and Dev Spec `sms_consent`.

---

## F. EPIC-FUL-US-002: pharmacies near current location vs home address; maps?

**Verdict: Supported by dev comment.** Erica asked for current location, with home address as a fallback. Thinkitive proposed the Google Maps API and Erica agreed.

- 2026-11-02 call L199, Erica: "if there's a way we could get it based on the patient's location. um rather than their current their address… patients are at work and not at their house". L200: "if we can't like do like a geolocation… then yeah we could fall back on the the address that they their home dress."
- 2026-11-02 call L202-203. Pranali: "we can use Google map APIs to you know fetch the current address of the user… we can give them option to add a new or different address". Erica: "Yep. Perfect. Yes, exactly." L195-197: the list is limited to pharmacies "registered with scripture" (ScriptSure).
- The Third party Integrations tab (`before.json`, row 7) has EPIC-INT-US-006 "Maps and pharmacy directory", with the vendor left blank.

**Action:** The story text already says "current location" and "list and map". Add ACs: geolocation first, home-address fallback, enter a different address, ScriptSure-registered pharmacies only. Link to EPIC-INT-US-006 and record Google Maps API as the vendor there.

---

## G. EPIC-INTAKE-US-017: "add story for combined visit (work note + regular visit)"

**Verdict: Supported by source, and already covered.** The add-on note on an acute visit is sourced and already has its own story, EPIC-INTAKE-US-011 (Patient Portal row 53, "Add a work note… with its charge added to my visit total, so that I do not have to complete a separate visit"). Related stories: EPIC-INTAKE-US-020 (one visit shows both the Rx and the note) and EPIC-DEC-US-019 (provider issues the note).

- 2026-10-29 call L399, Erica: "for our patients who pay for the service but also want a work note if there's a way to probably add that on for a discounted price… like do you want to also add like a work note for like I don't know like $15… it gets you know added on to the price". L421: "Add the option now." L427: "all the patient would really need to do with that add-on work note is… provide the dates… and then submit that."
- 2026-11-02 call L114-115 (demo, accepted at L116 "Yep, that's perfect."): "Do you need work or school note with your prescription question mark?… they will be able to select uh the work note or school note… additional charge… date range". L117: "the complete $54.99".
- 2026-11-02 call L150-152: Pranali asked for the provider-side note part; Shubham: "Yes, that is done."

**Action:** No new story. Point the dev to EPIC-INTAKE-US-011, which already has ACs for the question, dates and charge. If the provider side of a combined visit is not explicit, add an AC to EPIC-DEC-US-019 covering an add-on note on an acute or refill visit. The open questions stay: does an add-on note count toward the note limits (AC-017.1.4), and price and charging (AC-011.1.5 / 011.3.2).

---

## H. EPIC-WEB-US-001 / -009 / -013 combine? -012 merge? -006 covered?

**Verdict: Partly supported.** The three stories are distinct screens. Only the category page (012) and part of the refill section (013) genuinely overlap with another story. WEB-006 is not covered by any other story; it is the surviving story that absorbed WEB-002.

Story and AC reading (`chunks/in-*.json`, Patient Portal):
- **WEB-US-001** (row 4) "Find my condition": the entry search bar plus chips, category tiles, "Browse all conditions", and catalogue-driven content. AC-001.2.2: "Selecting a tile opens that category page with its sub-categories and conditions (EPIC-WEB-US-012)."
- **WEB-US-012** (row 17) "View a category page": the page that tile opens (name, sub-categories, conditions, Skin/Hair/Nails two-level grouping). **This is the destination of WEB-001's tile path, so it is the same capability ("find my condition"). It can be merged into WEB-001 as an AC group.**
- **WEB-US-009** (row 11) "Choose my visit type": the Get Treatment Now chooser (New Visit / Prescription Refill / Work or School Note). This is a separate flow-entry decision, not condition search. Source: 2026-10-29 call L111, "a small popup… new visit prescription refill or work or school note". Note that the design audit (`2026-11-03-design-audit/08-duplicates.md` L19) found the design chooser shows only New visit / Work note, with refill as a category.
- **WEB-US-013** (row 18) "Find bridge refills": the refill section plus bridge rules and exclusions (Clonidine, PCSK9). It overlaps with AC-009.1.2/1.3 on *reaching* the refill section, but its distinct content (bridge statement, exclusions, sourced from the 26-Oct call and Dev Spec) is not in 009.
- **WEB-US-006** (row 16) "View a condition page": description, symptoms, who it is for, fee, review time, medications, "Start visit" leading to ELIG-US-001. No active story covers this page. EPIC-WEB-US-002 (row 5, status Covered) has the same "so that" ("so that I know what Ecura can prescribe before I commit") and was already folded into WEB-006 (`2026-11-03-design-audit/08-duplicates.md` L12: "EPIC-WEB-US-002 (Covered) · EPIC-WEB-US-006 | Same condition-page content | Already Covered — fine"). EPIC-WEB-US-003 covers only the price statements.

**Action:** Merge WEB-012 into WEB-001 (category page as an AC group). Keep WEB-001 and WEB-009 separate. Either keep WEB-013 or move its refill-rules ACs into WEB-009 as a "Refill path" AC group; do not drop the bridge and exclusion content. Do not mark WEB-006 Covered. Reply that WEB-006 is the covering story for WEB-002 and WEB-005, not the reverse.

---

## I. EPIC-PAY-US-004: provider sets price per visit type ("duplicate of 94")

**Verdict: Supported by dev comment (duplicate). "94" most likely means EPIC-CFG-US-005.** The only other price-setting story is EPIC-CFG-US-005 "As a Provider, I should be able to set the price for each condition, so that patients see the right price before they start." It is now on Provider Portal row 103. Today's row 94 is EPIC-USR-US-004 (Staff updates patient contact details), which is unrelated. Patient Portal row 94 is EPIC-PORTAL-US-003 (past visits), also unrelated.

- Row drift: EPIC-CFG-US-005 was on row 89 (`2026-11-03-work-school-notes/baseline.json`, 11:19 IST), row 91 (`baseline-3.json`, 16:20 IST) and row 96 (`2026-11-03-design-audit/baseline-before-apply.json`, 23:32 IST), and is now on row 103. The comment was made at 2026-11-03T13:13:59Z (18:43 IST), when CFG-US-005 was between rows 91 and 96. Row 94 is within that range, which is consistent with it being the story meant.
- Original feature list (`04-client-vision/Telemedicine Feature list -Erica.xlsx`, Provider Portal): R72 "Set condition pricing… set and update the price for each condition"; R79 "Price configuration… configure the flat price per visit type so that acute and refill pricing can be updated without a release".
- Open point in the sheet: Discussion Points #22 "Price per condition, or flat price per visit type?" A search of `in-*.json` for "price" found no other configuration story.

**Action:** Keep PAY-US-004 as Removed (duplicate of EPIC-CFG-US-005), and ask the dev to confirm that "94" meant CFG-US-005. Add the visit-type angle (acute vs refill vs note add-on price) as an AC on CFG-US-005 until Discussion Point 22 is answered.

---

## J. EPIC-MSG-US-011: message routing ("real concerns routed to me? exact meaning")

**Verdict: No change to scope; rewrite the wording.** The Messaging System Reference defines three response types. "Routed to me" means ESCALATE: the message goes to the physician queue with a category tag, and a holding message goes to the patient. Even auto-answered messages notify the physician, and Erica said on 2-Nov that they are still escalated.

- messaging-system-reference.md L11: "Each combination of condition + topic + sub-option maps to a predetermined response type… The physician of record is notified of every determination and remains accountable for every clinical output. The physician can override any determination at any time."
- L13-15: "✓ INTAKE-ROUTED System sends pre-written response. Physician notified and accountable. Thread locked after delivery." / "⬆ ESCALATE Routed to physician queue with category tag. Holding message sent to patient." / "🚨 URGENT HARD STOP No message sent. Emergency screen shown immediately with 911 button."
- L26-40: the routing table, for example "Rx not received | < 4 hours | INTAKE-ROUTED"; "Rx not received | ≥ 4 hours | ESCALATE"; "Side effect: breathing/swelling/jaundice | Any | EMERGENCY HARD STOP, 911".
- 2026-11-02 call L279, Erica: "if they select a response here, although they get an auto response, it still gets escalated to the physician."
- §5 prohibited wording (L122): "Automatically resolved", "No physician review required"…

**Suggested plain rewrite:** "As a Provider, I should be able to have each patient message routed by its condition, topic and option to one of three outcomes: an emergency screen (911/988) with no message sent; a pre-written reply sent with me notified; or my review queue with a category tag while the patient gets a holding message, so that I handle only the messages that need me and stay accountable for every reply."

---

## K. "Need data" items (Patient Portal)

### K1. EPIC-RET-US-003: recurrence limit
**Verdict: No evidence either way: client question.** The sources give only a partial answer. The limit itself ("twice a year, hard stop on the third") was said on a call, but it is unclear which visit type it applies to. Only the refill prototypes state a per-condition limit.
- 2026-10-26 call L182: "I will fill it no more than two times in a year" (acute cold-sore "refill" example). L184: "the acute refills that's fine they could come back as many time as they want but these refills with these particular conditions they only could come back no more than twice a year um and then they get like a hard stop if they try to come back a third time."
- prototypes.md L1909 (thyroid prototype): "maximum of **two refills per condition per 12-month period**". cif-library.md L148-150: "Recurrence limits are rarely gated. Yeast: 4+ in 12 months… UTI: '3 or more UTIs' in 12 months is only a 'Soft flag'". Requirements Summary L252 is generic: "after a defined recurrence threshold within a defined window".
- **Action:** Client question (the same as MOM 26-Oct O2): which conditions have a limit, what the number and window are, and whether it applies to acute repeat visits, refills or both.

### K2. EPIC-MED-US-003: dosing and side-effects data
**Verdict: Contradicted by source (the data exists).** The CIF "Medication Information" pages give side effects and "When to seek care" for each medication.
- Updated CIF_Library.docx.pdf p.9 (Medications — Angular Cheilitis): "Clotrimazole cream… Common side effects: mild burning, redness, or irritation at the application site. When to seek care: worsening redness, swelling, severe irritation, or no improvement…". The extracted CIF text has 168 "side effect" matches.
- Gap: there is no CIF content for Birth Control, Emergency Contraception, ED, Premature Ejaculation, Performance Anxiety, Tickbite Prophylaxis or Work Note, and Shingles has a heading only (cif-library.md L101-111).
- **Action:** Point the dev to the CIF Medication Information pages. Ask the client only for the conditions that have no CIF content.

### K3. EPIC-PORTAL-US-002: expected review time
**Verdict: Contradicted by source (the data exists).** The 2-hour promise and a default SLA of 2 hours are in the client documents. The demoed out-of-hours message was accepted.
- cif-library.md L147: "'You're in good hands. A board-certified physician will review your visit within 2 hours…' (44 occurrences)". Dev Spec digest L55: "`default_sla_hours` INTEGER DEFAULT 2".
- 2026-11-02 call L143-145, Shubham: "you are starting this uh visit out uh outside the review hours… the physician reviews time is this"; Erica: "Yep. That's perfect." 2026-10-29 call L591: review hours are configurable ("7:00 a.m. to 1:00 a.m.", demo).
- **Action:** Use a 2-hour review time within the configured review hours, with an out-of-hours message. Confirm the exact hours and wording with the client.

### K4. EPIC-PORTAL-US-005: care instructions and warning signs ("on threshold values"; who adds them?)
**Verdict: Contradicted by source for content; who edits it is not stated.** Each CIF condition has an End of Visit Summary with "What to Expect" and "When to Seek Care", and each medication has "When to seek care". The content is written by Dr. Perez. No source names a role that edits it after launch. Refill threshold messages (BP/TSH/LDL) are in the refill prototypes.
- Updated CIF_Library.docx.pdf p.11 (End of Visit Summary — Angular Cheilitis): "When to Seek Care / Seek medical care if you experience: Worsening pain or spreading redness / Significant swelling / No improvement after treatment / Signs of infection such as pus or fever". The extracted text has 143 "When to seek care" matches.
- 00-START-HERE.md L192: "Conditions, categories, state block lists, flag thresholds, medication lists, and pharmacy note text must all be editable by Ecura without a deployment." Secondary source: PRD L606-608 lists "end-of-visit summary content" among the editable content libraries.
- prototypes.md L1893 (thyroid): "TSH significantly elevated… A TSH above 10 mIU/L requires careful physician review…"
- **Action:** Point the dev to the CIF EoV and Medication Information pages, and to the prototypes for refill thresholds. Ask the client to confirm that the Provider/Admin edits this content in configuration.

---

## L. EPIC-MSG-US-009 / -010: third-party vendor for messaging, thread features or 911/988?

**Verdict: No evidence either way: client question.** No source names a messaging, chat or emergency-alert vendor. The Messaging Reference describes an in-platform structured message center with an in-app emergency screen. The only messaging-related vendors named are Twilio (SMS) and AWS SES/SendGrid (email), which handle notifications, not the message center.
- messaging-system-reference.md L11: "The message center uses a structured patient intake form instead of a free-text message box." L15: "🚨 URGENT HARD STOP No message sent. Emergency screen shown immediately with 911 button." L97 (Smoking Cessation): "Call or text 988 (Suicide and Crisis Lifeline)… [ Call 988 button ] [ Text 988 button ] [ Find nearest ER button ]".
- 2026-10-29 call L27-29, Pranali: "for uh SMS we can go with the Twilio integration and… for uh emails uh we are going to use the AWS SCS service." Third party Integrations tab (`before.json`): Stripe/Square/Authorize.net/CardConnect, ScriptSure, AWS SES, Twilio, Maps (blank), Puppeteer. There is no chat vendor.
- PRD L563-567 (secondary): "8.8 Message Center — A structured inbox with unread markers, category tags and ESC- references… Auto-response rules and emergency bypasses are configurable."
- The thread-locking and reopen behaviour behind MSG-009 is defined in-house (messaging-system-reference.md L16-21: "All intake-routed threads are permanently locked… 'This did not answer my question'…").

**Action:** Tell the dev that the sources treat the message center and the 911/988 screens as built in-platform. A third-party vendor is a Thinkitive build choice, not a client requirement. If one is chosen, add an EPIC-INT story; the "Find nearest ER/urgent care" buttons may need the Maps vendor (EPIC-INT-US-006).

---

## M. EPIC-DEC-US-012: refer to in-person care (are SMS and email sent too?)

**Verdict: Partly supported (the patient gets a notification). The sources specify SMS and portal; email is implied only by the general "both" decision.** The referral itself is shown in the portal. The patient is told by an SMS with no PHI that sends them to the portal. On 29-Oct Erica agreed that notifications go by both SMS and email. No source puts the referral content itself in an SMS or email.
- Dev Spec digest L79: "**Refer — In-Person:** 'No prescription issued. No charge… Patient receives portal message.'" L85 (exact SMS): "Referred: 'Your Ecura Health visit has been reviewed. Your physician recommends an in-person evaluation. Log in to your portal for details.'"
- Requirements Summary L156: "**Referral for in-person care** (a physician decision): the same portal page, with the physician's own clarifying note where they choose to add one." Questions Sheet R33 (Dr. Perez): the referral document "should be displayed immediately after the submission of the visit… and there should also be downloadable as a PDF in the portal".
- 2026-10-29 call L17-25. Pranali: "do we just need SMS notification or… through email as well". Erica: "both would be fine… Yeah, both would be great."

**Action:** Add an AC: on release, the patient gets the Dev Spec "Referred" SMS (no PHI, only if SMS consent is given) and the matching email notification, and the referral page and note are in the portal only. Ask the client to confirm the email text.

---

## Conflicts noted while checking (no action taken)

1. Requirements Summary L149-150 ("The after-visit summary is the only PDF… referrals are pages, not files") conflicts with Questions Sheet R33 ("downloadable as a PDF in the portal"). Dr. Perez's written answer ranks higher, so the referral PDF stands (EPIC-REF-US-004).
2. Pharmacy toolkit Doc 3 note template names the drug, which conflicts with Req Summary L347 ("Never place drug name…").
3. The CIF legend and the Requirements Summary have hard stops firing mid-questionnaire; the 26-Oct call (L88) ends them once the patient is in the portal.
