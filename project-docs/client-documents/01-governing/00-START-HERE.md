Print / Save as PDF

Ecura*Health*  
Where Care Meets Clarity

Read this first

How to use this folder

Orientation

What this folder is, and what it is not

---

This folder contains the complete design and clinical groundwork for the Ecura Health platform. It represents roughly a year of clinical decision-making by a practicing physician, expressed in three forms: written specifications, a clinical content library, and working HTML prototypes.

**The single most important thing to understand**

The HTML files in this folder are **functional prototypes, not production code.** They exist to show precisely how each screen should behave — the question order, the branching logic, the point at which a patient is stopped, the exact wording shown when they are. They are the specification, rendered.

Please do not fork them as a starting codebase. Read them, extract the behavior, and build properly. Where this document and a prototype disagree, the prototype shows the intended *behavior*; this document and the requirements summary govern *architecture*.

**File timestamps are meaningless here** Nearly every file in this folder shows the same modified date because the folder was exported in bulk. Do not use file dates to judge which version of anything is current. Where you need to know whether a file is the latest, ask — do not infer.

Section 1

Read in this order

---

Four days of reading before writing any code will save considerably more than four days of rework. The order matters — later material assumes the earlier.

1  
**Requirements Summary — Website, Patient Dashboard, Physician Dashboard & Phases** The governing document. States what is being built, what is deliberately excluded, and which constraints are fixed. Also lists open questions where Ecura wants Thinkitive's recommendation. Read this before anything else.

---

2  
**Ecura\_EMR\_Dev\_Spec.docx** The detailed scope of work: core platform requirements, HIPAA obligations, e-prescribing, deliverables and acceptance criteria. This is the contractual specification.

---

3  
**Updated CIF\_Library.docx** The clinical heart of the project. Every condition's intake questions, hard stops, red and yellow flag criteria, medication lists, and eligibility rules. This is the content the platform exists to deliver, and the largest single body of work in the folder. It is under active revision by Dr. Perez.

---

4  
**Two or three questionnaire prototypes, opened in a browser** Start with ecura-uti-questionnaire.html, then ecura-acne-questionnaire.html. Click through them fully, including the paths that get you rejected. This is faster than reading a description of the intake engine.

---

**Three behaviors to watch for specifically while clicking through**

* **A hard stop is not a rejection.** A hard stop ends the questionnaire mid-form with no case created and no physician involved. A red flag lets the patient finish, creates a case, and puts a physician in the loop. They look similar from the outside and are entirely different mechanisms. Section 2 of the Requirements Summary defines both.  
* ---

  **Medications gray out as answers rule them out.** Report an allergy, or answer yes to pregnancy or breastfeeding, and contraindicated options become visibly disabled rather than disappearing. This is a third behavior alongside stopping and flagging, and it is easy to overlook.  
* ---

  **A declined patient still gets an answer.** Every non-approval shows a referral page explaining the clinical reason and what care to seek instead. It is a page, not a generated file. A hard stop shows it on screen with nothing stored; a physician rejection puts it in the patient's portal. Both must print cleanly — patients take these to other providers — so the referral page needs a proper print stylesheet.  
  ---

  5  
  **ecura-physician-dashboard.html** The review interface. This is where the practice's operating model lives or dies — one physician reviews every case, so the efficiency and safety of this screen determines whether the business is viable.  
  ---

  6  
  **Everything else, as needed** The remaining files are indexed in Section 3 below.  
  ---

  Section 2  
  Which file wins when files disagree  
  ---

  These materials were produced over time and some overlap. When two sources conflict, resolve in this order, highest authority first. Do not resolve conflicts silently — raise them.

| Priority | Source |
| :---- | :---- |
| 1 — Highest | Any written instruction from Dr. Perez during the engagement |
| 2 | The Requirements Summary (website, dashboards, phases) |
| 3 | Ecura\_EMR\_Dev\_Spec.docx |
| 4 | Updated CIF\_Library.docx — governs all clinical content and flag logic without exception |
| 5 | Ecura\_Messaging\_System\_Reference.docx — governs all messaging behavior and supersedes any earlier autoresponder material |
| 6 — Lowest | The HTML prototypes |


  **One exception to the ranking** On clinical matters — what stops a patient, what flags a case, what medication is offered — the CIF Library outranks everything except a direct instruction from Dr. Perez. No clinical rule should be inferred from a prototype or a spec document when the CIF Library states it explicitly.


  Section 3

  File index

  ---

  Written specifications

| File | What it is |
| :---- | :---- |
| `Ecura_EMR_Dev_Spec` | Scope of work. Core platform requirements, HIPAA and BAA obligations, e-prescribing, payment workflow, administrative backend, deliverables and acceptance criteria. |
| `Updated CIF_Library` | Clinical Intake Form library. Per-condition questions, hard stops, red/yellow flag criteria, medication lists, eligibility rules. The clinical source of truth. Under active revision. |
| `Ecura_Messaging_System_Reference` | Governs all patient messaging: the three response types, thread-locking policy, structured reason selectors, and the classification of the messaging system as clinical decision support. Supersedes any earlier autoresponder documents. |
| `Ecura_Rejection_Response_Library` | Pre-written patient-facing rejection messages covering every condition, organized by rejection reason. These populate the physician dashboard automatically when a case is red-flagged, and supply the text of the referral page the patient sees. Content, not logic. |
| `Ecura_Pharmacy_Toolkit` | Pharmacy-facing operations: prescriber fax packet, voicemail routing script, drug substitution reference, and the standard note language. Relevant to the e-prescribing build, particularly the 210-character note constraint and the geofenced statute injection. |

  Intake prototypes — Phase 1 acute and situational

  Six fully built condition questionnaires plus the work note. These demonstrate the intake engine; they are not the complete condition set.

| File | Notes |
| :---- | :---- |
| `ecura-uti-questionnaire` | The reference implementation. Read this one first. Demonstrates the state gate, the age gate, inline pregnancy branching, hard stops, silent triage, medication selection, and fulfillment. Click through it more than once — select an allergy on one pass and watch the contraindicated medications gray out. |
| `ecura-acne-questionnaire` | Photo upload requirement and multi-medication selection. Uses a different accent color. |
| `ecura-bv-questionnaire` | Women's health pattern. Shows a pregnancy answer acting as a hard stop rather than as a constraint on medication choice — contrast with the yeast questionnaire, where it does the opposite. |
| `ecura-yeast-questionnaire` | Dual treatment path — oral and topical are independent selections, not alternatives. Also the clearest example of allergy-driven and pregnancy-driven medication graying. |
| `ecura-ed-questionnaire` | Contains the most critical drug interaction in the library. Additional state restrictions beyond the general block list — an example of why block lists must be configurable per condition. |
| `ecura-melasma-questionnaire` | Dermatology pattern with photo requirement and periodic reassessment routing. |
| `ecura-work-note` | Non-prescription visit type. Each request is an independent encounter. |
| `ecura-intake-placeholder` | Coming-soon page for conditions not yet built out. Accepts condition, ID, and phase as URL parameters and captures a notify-me email. |

  Intake prototypes — Phase 1 refill visits

  Refills of certain maintenance medications are the second Phase 1 visit type. They run through the same intake engine, the same queue, and the same review interface as the acute conditions above — the clinical questions differ, the architecture does not.

| File | Notes |
| :---- | :---- |
| `ecura-htn-questionnaire` | Hypertension refill. Includes patient-reported blood pressure capture. |
| `ecura-hld-questionnaire` | Hyperlipidemia refill. |
| `ecura-thyroid-questionnaire` | Hypothyroidism refill. |


  **A note on phase numbering in the older files** Some documents in this folder describe refills as a separate "Phase 2." Because the refill workflow proved to be the same as the acute workflow in every respect that matters to the build, it now sits inside Phase 1 as a second visit type. Where you meet the older numbering, read "Phase 2" as "Phase 1 refill visits." Phase 3 kept its name, which is why the numbering appears to skip.

  Patient-facing pages

| File | Notes |
| :---- | :---- |
| `ecura-slate` | Main landing page. Large file — contains embedded assets. Treat the layout and copy as reference; the assets should be extracted and served properly rather than inlined. |
| `ecura-conditions` | The primary conditions navigation: search-led entry, category tiles, subcategory drill-down. This is the intended patient path. Confirm with Dr. Perez that this is the current version before building against it. |
| `ecura-all-conditions` | Flat browse-all list, linked from the conditions page as a fallback for patients who already know what they want. Secondary path, not the primary one. |
| `ecura-patient-portal` | Patient dashboard: visit history, prescriptions, payments, after-visit summaries. |
| `ecura-patient-messaging` | Patient-side messaging interface. Structured selections only — there is no free-text field to the physician anywhere in the product. |

  Physician-facing and messaging

| File | Notes |
| :---- | :---- |
| `ecura-physician-dashboard` | Case review interface: queue, intake display, flag rendering, acknowledgment checklist, three-outcome decision. The most important prototype in the folder. |
| `ecura-message-center` | Physician-side message handling. |
| `ecura-enhanced-messaging` | Structured intake applied to messaging. Where these three messaging files differ from each other, the Messaging System Reference document governs. |


  **Two files are out of scope — do not build against them**

* **ecura-ccm-htn** — Phase 3 chronic care enrollment and quarterly check-in flow.  
* ---

  **ecura-phase3-dashboard** — Phase 3 panel view.  
  ---

  Both are included for context only. Phase 3 is not in the build scope. They are worth ten minutes of your time for one reason: Phase 3 is a *panel* model rather than a *queue* model, and the Phase 1 schema needs to accommodate that later without a refactor. Please read them with that question in mind, and see the Phase 3 section of the Requirements Summary for the specific extension points needed.  
    
  Section 4  
  What is deliberately not in this folder  
  ---

  Please do not treat these gaps as oversights or fill them with assumptions. Each is either supplied separately or genuinely undecided.  
* **The after-visit summary template.** Supplied separately as ecura-avs-template-generic.html. It contains its own build instructions, the full variable list split into system-filled and condition-filled, and the PDF generation parameters. Every approved visit produces one of these.  
* ---

  **Approximately 41 of the 51 condition questionnaires.** Only ten intake flows are built. The rest exist as clinical content in the CIF Library and must be generated from it. **Do not build 51 separate forms.** Build one configurable intake engine driven by the CIF data; the built prototypes show the patterns it needs to support.  
* ---

  **The simplified return-visit questionnaires.** One universal return engine with condition-specific variable blocks, not a second form per condition.  
* ---

  **Brand and design assets** beyond what is embedded in the prototypes. Palette and typefaces are specified in the Requirements Summary.  
* ---

  **Any Phase 3 build requirement.** Architecture accommodation only.  
  ---

  Section 5  
  Four rules for working with this material  
* ---

  **Never infer a clinical rule.** If a threshold, a flag, a contraindication, or a medication is not stated explicitly in the CIF Library, ask Dr. Perez. Do not pattern-match from a similar condition, and do not carry logic across conditions because they look alike. Conditions that appear similar frequently have deliberately different rules.  
* ---

  **Build clinical logic as configuration, never as code.** Conditions, categories, state block lists, flag thresholds, medication lists, and pharmacy note text must all be editable by Ecura without a deployment. A solo physician refining clinical logic against real cases cannot wait on a release cycle. This is the most consequential architectural instruction in the entire handoff.  
* ---

  **Preserve exact patient-facing wording.** The rejection messages, hard-stop text, and clinical explanations were written deliberately and some carry regulatory weight. Copy changes for tone, brevity, or conversion should be proposed rather than made.  
* ---

  **Raise conflicts rather than resolving them.** This material was built over time by one person and contains inconsistencies. Finding them is useful. Silently picking one is not.  
  ---

  **A request before the build begins** After reading, please send back the conflicts you found, the assumptions you would otherwise have to make, and anything in the requirements that looks more expensive than it needs to be. That conversation is more valuable early than any amount of code written quickly.  
    
  Ecura Health  ·  Where Care Meets Clarity  ·  www\.ecurahealth.com  
  Dr. Erica Perez, DO  ·  Connecticut  ·  Confidential