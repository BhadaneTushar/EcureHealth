Print / Save as PDF

Ecura*Health*  
Where Care Meets Clarity

Requirements Summary for Thinkitive

Website, Patient Dashboard,  
Physician Dashboard & Phases

Client

Ecura Health LLC  
Dr. Erica Perez, DO  
Model

Asynchronous  
store-and-forward, cash pay  
Target launch

January 2027  
Build scope

Phase 1 only  
Phase 3 architected for

---

Purpose

How to read this document

---

This is a consolidated statement of what Ecura Health wants built, organized by surface: the public website, the patient dashboard, the physician dashboard, and the phase structure that governs all three. It is a requirements summary, not a technical specification — it describes intended behavior and the reasoning behind it so that Thinkitive can raise conflicts early rather than after build.

Where a requirement is marked **non-negotiable**, it reflects either a clinical safety decision, a liability position, or the practice's single verified market differentiator. These should be treated as fixed constraints on the architecture. Items marked **open** are questions Ecura wants Thinkitive's recommendation on.

**Four constraints that shape everything below**

* **One physician reviews every case.** No delegation to NPs or PAs. No automated approval. The system may pre-check criteria and present a case as pre-cleared, but a prescription never leaves the platform without Dr. Perez's signature on that specific case.  
* ---

  **Patients see available medications before they pay and before they complete intake.** This is the practice's only verified differentiator against Dr. B, Wisp, Done, and GoodRx Care. It must survive every design iteration.  
* ---

  **Payment is collected on approval only.** No charge on decline, no charge on referral, no pre-authorization hold that reads as a charge to the patient.  
* ---

  **No controlled substances** are prescribed through the platform in any phase.  
  ---

  Section 1  
  Phase structure  
  ---

  Phases define the **patient relationship model and billing structure** — not the condition type. A condition does not "graduate" from one phase to another. This distinction matters for the data model: the visit type and the billing relationship are separate attributes of a visit, not the same field.  
    
    
  Phase 1 — Acute care and refills  
  Build now — launch scope  
    
  Patient-initiated, one visit at a time. The patient arrives with a problem, completes a condition-specific intake, and receives a decision. The queue empties. This is the entire launch product.  
* **Two visit types, one platform:** acute and situational visits, and refills of certain maintenance medications. Both are Phase 1 visits — same intake engine, same queue, same review interface, same decision model. The refill path differs in its clinical questions, not in its architecture.  
* ---

  **Pricing:** \$39.99 acute/situational; \$49.99 refill visits. Flat, charged on approval only, \$0 if not approved. No tiered pricing and no discounted return-visit pricing.  
* ---

  **A refill visit is explicitly not a transfer of care.** The patient must have an existing documented diagnosis from another licensed physician. Ecura issues a time-limited bridge prescription only. The intake and the after-visit summary must both state this.  
* ---

  **Refill conditions at launch:** hypertension, hyperlipidemia, and hypothyroidism. Additional conditions may be added later through the same configuration mechanism used for acute conditions.  
* ---

  **Condition library:** approximately 51 conditions across 7 patient-facing categories. Each condition has its own Clinical Intake Form (CIF) with its own flag logic.  
* ---

  **Every visit must capture structured chronic-condition fields** regardless of visit type. This is not optional instrumentation — it is the data that determines whether Phase 3 is viable, and it cannot be reconstructed retroactively.  
  ---

  **Why some existing documents number the phases differently** Earlier Ecura material treats refills as a separate "Phase 2." Because the refill workflow turned out to be the same as the acute workflow in every respect that matters to the build, it now sits inside Phase 1 as a second visit type. Where you encounter the older numbering in the folder, read "Phase 2" as "Phase 1 refill visits." Phase 3 kept its name.  
    
    
  Phase 3 — Chronic care monitoring subscription  
  Not in scope — architect for it  
  ---

  A direct-pay subscription in which Ecura becomes the managing physician for stable chronic conditions, with continuous data submission, quarterly structured check-ins, and lab tracking. Not Medicare CCM, not insurance-billed. This is the founder's long-term vision and the reason Phase 1 exists.  
* **Do not build Phase 3 now.** But do not build Phase 1 in a way that makes Phase 3 a database refactor.  
* ---

  **Phase 3 is a panel, not a queue.** The physician sees all enrolled patients at once with trend-over-time, and works an exception list — the inverse of the Phase 1 model. The physician dashboard should not hard-code a queue-only mental model into its data layer.  
* ---

  **Extensibility requirements for the Phase 1 schema:** the patient record must be extensible; the visit model must support recurring and scheduled visits, not only patient-initiated ones; the pharmacy integration must support refill scheduling; and there must be a place for longitudinal clinical data (home readings, labs) that is not tied to a single visit record.  
  ---

  **Open — for Thinkitive** What does it cost to build the Phase 1 schema with these extension points now, versus retrofitting later? A concrete number would let Ecura decide whether to pay for the foresight up front.  
    
  Section 2  
  Screening outcomes and the flag system  
  ---

  Every intake runs a silent triage engine as the patient answers. Its output is one of four outcomes, and the differences between them are not cosmetic — they determine whether the patient continues, whether money moves, whether a case reaches the physician, and what the patient is told. Getting these four confused is the most expensive mistake available in this build, so please treat this section as the definition.

| Outcome | What happens   |
| :---- | :---- |
| **HARD STOP** Patient-facing | An absolute contraindication or an eligibility failure. **The questionnaire terminates immediately at the question that triggered it.** The patient does not finish the form, does not reach the payment step, and is never charged. A referral screen is shown explaining in clinical terms why Ecura cannot help and what kind of care they should seek instead — on-screen only, printable, with nothing generated, stored, or emailed. **No case is created and nothing reaches the physician queue.** Examples: patient is under 18, patient is in a state where asynchronous prescribing is restricted, or a condition-specific absolute contraindication. |
| **RED FLAG** Clinician-facing only | A finding that makes the patient ineligible, but which the physician should see rather than the system deciding silently. **The patient completes the entire form** and is told the visit is under review. The case is auto-marked ineligible in the backend and appears in the physician queue with red highlighting and a pre-written rejection note already populated and editable. **No charge is initiated.** The physician confirms the rejection, edits the message if needed, and releases it. |
| **YELLOW FLAG** Clinician-facing only | A finding that needs physician judgment but is not disqualifying. **The patient completes the form and proceeds normally to the payment step.** The case appears in the queue with yellow highlighting and a clinician note explaining what triggered it. The physician may still approve. Charge executes only if they do. |
| **GREEN** Normal | Expected response. No highlighting, no note, no special handling. |


  **The distinction that matters most: hard stop versus red flag**

  Both end with the patient not receiving a prescription, which makes them look interchangeable. They are not, and they must not be implemented as the same mechanism with a different label.

* **A hard stop is a system decision.** It fires mid-questionnaire, ends the encounter on the spot, and no physician is ever involved. It is used only where the answer is categorical and no clinical judgment could change it.  
* ---

  **A red flag is a physician decision.** The system pre-marks it, but a person reviews it, and that person can override. The patient's experience is a completed visit and a considered response, not a door closing mid-form.  
* ---

  **Neither one charges the patient.**  
* ---

  Whether a given finding is a hard stop or a red flag is stated per condition in the CIF Library. It is a clinical decision, not an implementation convenience. Please do not promote or demote one to simplify the code.  
  ---

  Medication availability — constrained options, not blocked visits  
  Some findings neither stop the visit nor flag the case. They narrow which medications the patient may choose from. This is a distinct fourth behavior and it is easy to miss because it happens quietly.  
* **Allergy-driven disabling.** When a patient reports an allergy, every medication contraindicated by that allergy is **visibly grayed out and made unselectable** on the medication selection screen. It is not hidden and not silently removed.  
* ---

  **Pregnancy and breastfeeding-driven disabling.** Where a medication is unsafe in pregnancy or lactation but the condition itself remains treatable, the unsafe options gray out and the safe ones stay available. Where *every* option for that condition is unsafe, the finding is a hard stop instead — which is which is defined per condition in the CIF Library.  
* ---

  **Grayed options must remain visible with a short reason attached.** The patient should be able to see that an option exists and understand why it isn't available to them. Removing the option entirely looks like it was never offered and undermines the medication transparency the whole product is built on.  
* ---

  This logic is driven by the allergy and pregnancy/lactation mappings in the CIF Library and must be configurable there, not hardcoded per form.  
* ---

  The built prototypes demonstrate this behavior. ecura-uti-questionnaire.html and ecura-yeast-questionnaire.html are the clearest examples — click through them with an allergy selected.  
  ---

  The referral page — what a patient sees when Ecura cannot treat them  
  A patient who is turned away should leave understanding why and knowing where to go instead. This is delivered as an **on-screen referral page**. Nothing is generated, stored, or emailed. The after-visit summary is the only PDF the product produces; referrals are pages, not files.  
* **Hard stop — on-screen only.** The referral page appears at the moment the questionnaire ends, stating why Ecura cannot treat this and what type of care to seek: urgent care, emergency department, primary care, or a specialist. **No file is generated and nothing is stored.** No account exists, no visit record exists, and no email is sent. The patient may print the page from the browser, and it must print cleanly — but no downloadable document is produced or retained.  
* ---

  **Red flag rejection:** the patient is notified their visit was reviewed and not approved, and sees the referral page in their portal. Text comes from the Rejection Response Library, which already contains a pre-written message for every condition and rejection reason. This one is attached to a visit record and persists in the portal, because by this point the patient has an account and a completed visit.  
* ---

  **Referral for in-person care** (a physician decision): the same portal page, with the physician's own clarifying note where they choose to add one.  
* ---

  **Every referral page carries a proper print stylesheet.** Patients will print these to bring to another provider, so a printed referral must render as a legible one-page document: Ecura identification, date, the clinical reason, and the recommended level of care, with no navigation, buttons, or background chrome. This applies to both surfaces — the hard stop screen and the portal page — since they are the same component in different contexts. Printing well is a styling requirement; it does not make either one a stored or downloadable file.  
* ---

  Every referral page states plainly that no charge was made, where that is the case.  
  ---

  Section 3  
  Public website  
  ---

  The job of the website is to get a first-time visitor from "I have a problem" to "I know exactly what Ecura will prescribe, what it costs, and whether I'm eligible" — before they have created an account or entered a payment method.  
    
  Medication transparency — non-negotiable  
* Each condition has a detail view showing the **specific medications available for that condition**, visible without an account, without starting intake, and without payment.  
* ---

  A patient with a suspected UTI should be able to see that nitrofurantoin is available before answering a single clinical question.  
* ---

  Where the patient selects their medication from a physician-curated list, that selection happens in intake — but the list itself is visible beforehand.  
* ---

  Once the patient is in intake, the visible list narrows as their answers rule options out — see the medication availability rules in Section 2\.  
* ---

  This must not be moved behind a signup wall for conversion-optimization reasons. If a proposed change would gate the medication list, raise it rather than implementing it.  
  ---

  Conditions navigation  
* **Entry question is "What brings you in today?"** — a dominant search bar with suggestion chips, not a wall of condition names.  
* ---

  **Bundled category navigation**, not a flat list: category tiles lead to concern subcategories, which lead to conditions. Skin, Hair & Nails needs a two-level subgroup structure.  
* ---

  Seven patient-facing categories: Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; Musculoskeletal & Joints.  
* ---

  **Category names must stay specific.** Broad labels were tested and failed — patients did not self-select into them. Do not consolidate categories for visual tidiness.  
* ---

  A "Browse all conditions" page remains available as a flat-list fallback for patients who know what they want.  
* ---

  **Category and condition configuration must be a data table editable without a code deployment.** Dr. Perez will be adding, renaming, and re-categorizing conditions continuously after launch, and cannot be dependent on a release cycle to do it.  
  ---

  Eligibility and gating  
* **State check first.** Patient state is collected at step 1 of every intake and hard-stops immediately for states where asynchronous prescribing is restricted, before any clinical questions and before any payment step.  
* ---

  Proposed launch states: CT, FL, GA, NC, OH, PA, IL, MI, CO, WA. Some conditions carry additional state-level restrictions beyond the general list, so the block list must be configurable *per condition*, not only globally.  
* ---

  **Age 18+** hard stop at step 2\. No pediatric care in any phase.  
* ---

  Hard stops terminate the questionnaire, show a referral page, and never collect payment.  
  ---

  Messaging, copy, and brand  
* The flat price and the pay-on-approval-only policy are stated plainly in the first screen, not in a pricing page or footer.  
* ---

  Process framing is clinical, not medication-first: **select condition → complete brief intake → physician reviews → pay only if approved.**  
* ---

  Tagline "Where Care Meets Clarity." Navy \#1b3558 / Slate \#4f6b8a. Fraunces for display, DM Sans for body, Nunito on login screens.  
* ---

  **The word "cure" must never appear** in marketing copy, taglines, or condition descriptions — FDA/FTC exposure.  
* ---

  All copy must be reviewed against "holding out" language rules. Present-tense claims about services not yet offered are a licensure exposure, not a marketing preference.  
  ---

  **Two website items are on hold pending attorney review** The "Ask AI" feature and the clinical guides property at guides.ecurahealth.com both raise unresolved questions about what constitutes practicing medicine versus publishing health information. Do not build the Ask AI feature until Ecura confirms clearance. The guides site is a separate WordPress property outside Thinkitive's scope, but the two properties need consistent navigation and cross-linking.  
    
  Section 4  
  Patient dashboard  
  ---

  The patient dashboard is a record of care received, not a communication channel. Its design should make returning for a second visit fast, and make it obvious what happened in a prior visit without the patient having to ask.

| Area | Requirement |
| :---- | :---- |
| Account & access | Email/password login with optional two-factor. Identity document upload captured during the first visit and retained on the patient record for pharmacy verification purposes. |
| Visit history | Every visit listed with condition, date, visit type (acute or refill), and outcome (treated / clarification requested / referred). Outcome must be plain language, not internal status codes. |
| After-visit summary | Every approved visit generates a condition-specific AVS PDF, viewable and downloadable from the visit record and attached to the approval notification. Template and variable list already supplied to Thinkitive as ecura-avs-template-generic.html. Generated via Puppeteer at Letter size, printBackground: true, zero margin, triggered on physician approval. |
| Referral page | Visits declined at physician review, and visits referred for in-person care, show the referral page in the portal with the clinical reason and recommended level of care. Printable via a print stylesheet. Not a generated file. Hard-stopped encounters never reach the portal — no account or visit record exists. See Section 2\. |
| Prescriptions | Prescription history with medication, dosage, date, and the pharmacy it was sent to. Read-only — patients cannot request a refill from this screen; refills are new visits. |
| Payments | Payment history with receipts. Declined and referred visits appear in history showing \$0 charged, so the pay-on-approval policy is visibly demonstrated rather than merely claimed. |
| Return visits | Routing logic: if a prior visit exists for this condition *and* the condition is configured for simplified return, load the return questionnaire; otherwise load full intake. Built as one return engine with condition-specific variable blocks — not as a separate form per condition. |
| Recurrence limits | Some conditions redirect to in-person care after a defined recurrence threshold within a defined window. Implemented as a database query on prior visit count. The patient sees a clear clinical explanation and a referral, not a system error — and is never charged. |


  **No open chat box — messaging is structured only**

* Patients never get a free-text message field to the physician. Every patient-initiated message is a structured selection from a defined set of reasons.  
* ---

  Optional detail fields are capped at 300 characters where they exist at all.  
* ---

  Threads lock permanently after a response is delivered. The patient's only two onward options are "Start a new visit" or "This didn't answer my question," which opens a structured reason selector.  
* ---

  Urgent selections bypass messaging entirely and show an emergency screen with a 911 action.  
* ---

  This is a solo-physician scope-control mechanism and a liability position. It is not a first-version simplification to be relaxed later.  
  ---

  Section 5  
  Physician dashboard  
  ---

  This is the surface where the business either works or doesn't. One physician reviews every case, so the dashboard's job is to make a safe decision fast — and to make it obvious what the automated screening *could not* assess, not merely what it passed.  
    
  Queue and case list  
* Pending cases sorted by submission time, with visit type (acute / refill) visible in the list.  
* ---

  Case status tracked through pending → in review → complete or referred.  
* ---

  **Licensure verification alert:** if the patient's state does not match an active physician license, the case is flagged prominently before review begins.  
  ---

  Physician Brief panel  
  A summary panel at the top of case review giving the reviewing physician the key facts at a glance before scrolling into the full intake. Specific decisions already made about its content:  
* **Label the patient's condition as "Patient-reported condition," never "Diagnosis."** The patient selected a condition; the physician has not yet diagnosed anything. Using "Diagnosis" misstates the workflow and creates liability exposure in the record.  
* ---

  **Label the medication as "Treatment selected by patient," never "Recommendation."** Same reasoning — the system is not recommending anything.  
* ---

  **Resolved constraints must read as resolved.** An allergy that has already been screened against the selected medication should not display as an open warning; only the genuinely unresolved element (for example, an unknown reaction type) stays flagged.  
* ---

  **Include a "Rules cannot assess" row.** The brief must surface what the automated screening is blind to — recurrence patterns, clinical gestalt, anything the structured intake cannot capture. A brief that only summarizes what passed trains the physician to trust it too much.  
* ---

  **Every line in the brief jumps to its source** in the full intake below, with a scroll-and-flash so the physician can verify any claim in one click.  
  ---

  **Open — two design decisions** (1) Should the brief appear on all cases, or only on zero-flag cases where the physician is most likely to move quickly? (2) Should it be pinned above all tabs rather than living inside the Intake tab? Ecura wants Thinkitive's recommendation on both.  
    
  Flag rendering in the queue  
  The four screening outcomes are defined in Section 2\. What the dashboard specifically must do with them:  
* **Hard-stopped encounters never appear here.** They ended before a case existed. If a hard stop is reaching the queue, that is a bug.  
* ---

  **RED-flagged cases** display with red highlighting and the applicable message from the Rejection Response Library **already populated in an editable field**. The physician's default action is to confirm and release; writing from scratch should never be necessary.  
* ---

  **YELLOW-flagged cases** display with yellow highlighting and a clinician note naming what triggered the flag, so the physician knows what to weigh rather than hunting for it.  
* ---

  Where a case carries multiple flags, all of them are shown. The highest severity governs the highlighting, but no flag is collapsed or hidden behind another.  
* ---

  Flag criteria per condition must be **configurable without a code deployment**, same as condition configuration. Clinical thresholds will change as real cases come in.  
  ---

  Clinical decision and documentation  
* **Three outcomes:** Treat, Request clarification, or Refer for in-person care.  
* ---

  Decision buttons are **gated behind an acknowledgment checklist**. Where a case is pre-cleared, the system may pre-check items based on structured intake data — but the physician still reviews and still signs. "Auto-approve" means pre-checked, never unattended.  
* ---

  Documentation auto-populates from intake responses, with editable fields for clinical assessment, decision-making rationale, and treatment plan.  
* ---

  Refund capability available from the dashboard for denied or referred cases.  
* ---

  Structured clarification request to the patient, using the same structured-messaging constraints described in Section 3\.  
  ---

  e-Prescribing and pharmacy handoff  
* Integration with a DEA-compliant e-prescribing service (DrFirst, Rcopia, or equivalent — Ecura to approve), transmitting to the patient-selected pharmacy over Surescripts.  
* ---

  **Pharmacy notes are hard-coded per condition** with a 210-character limit enforced at the field level, per the NCPDP SCRIPT standard.  
* ---

  Never place drug name, dosage, or quantity in the notes field — a conflict with the main script triggers a mandatory pharmacist callback, which the practice's operating model cannot absorb.  
* ---

  The applicable state telemedicine statute is **auto-injected into the note by geofence** based on patient state.  
* ---

  A universal footer appears on every prescription stating that the encounter is asynchronous, that no phone clarifications are accepted, and giving the fax and platform contact route.  
* ---

  **Ecura does not complete prior authorization requests.** This must be reflected in outbound pharmacy-facing text.  
  ---

  Section 6  
  Cross-cutting requirements  
  ---

  **HIPAA infrastructure is a material requirement, not a best-effort target** Deployment on HIPAA-eligible infrastructure (AWS, Azure Healthcare, or Google Cloud Healthcare API) with an executed BAA provided to Ecura *before* launch. End-to-end encryption in transit and at rest, role-based access separating patient, physician, and administrator access, and audit logging of all PHI access. Documentation of the compliance approach is required before final payment.  
  Configuration without deployment  
  The following must all be editable by Ecura through an admin interface, without a Thinkitive release: condition list and metadata, category assignment and naming, per-condition state block lists, red/yellow flag criteria and thresholds, medication lists per condition, and pharmacy note text per condition. This is the single most important architectural instruction in this document — a solo physician refining clinical logic cannot be gated on a vendor release cycle.  
  Payment  
* Stripe or a HIPAA-eligible equivalent approved by Ecura.  
* ---

  Payment details are collected during intake but **the charge executes only on physician approval**.  
* ---

  If a red flag triggers auto-decline, no charge is initiated at all.  
* ---

  Automatic receipts, accessible in the patient account.  
  ---

  Administrative backend  
* User management for physician and administrator roles.  
* ---

  Condition and intake form management: add, edit, archive.  
* ---

  Visit volume reporting by condition, visit type, and date range; revenue reporting by date range.  
* ---

  Quality assurance case review interface.  
  ---

  Explicitly out of scope  
* Insurance billing — cash pay only, all phases, all conditions.  
* ---

  Real-time video or audio visits. The model is store-and-forward only.  
* ---

  Controlled substance prescribing.  
* ---

  Free-text patient-to-physician messaging.  
* ---

  Any workflow that routes a case to a non-physician reviewer.  
  ---

  Section 7  
  Items to confirm before build  
  ---

  Ecura's documentation has evolved. Where earlier material conflicts with this document, **this document governs** — but these specific items should be confirmed in writing so nothing is built to a superseded spec.

| Item | Status |
| :---- | :---- |
| Launch state list | Two separate lists are required. The async-restricted state list drives hard stops in intake. The ten-state launch list drives where the practice actively markets. Confirm both are held as independent, editable configurations. |
| Condition count | Approximately 51 conditions across 7 categories. The CIF library audit is ongoing and the final count may shift slightly, which is why condition and category configuration must be editable without a deployment. |
| Bundles | Confirm whether checkout bundles remain in launch scope. If retained: post-approval only, maximum one add-on, never shown during clinical questions. |
| Ask AI feature | On hold pending attorney review. Do not build. |
| Coverage physician | A backup physician arrangement for solo-provider absence is a pre-launch requirement. Confirm whether the platform needs multi-physician routing at launch or whether that is deferred. |


  Ecura Health  ·  Where Care Meets Clarity  ·  www\.ecurahealth.com

  Dr. Erica Perez, DO  ·  Connecticut  ·  Confidential