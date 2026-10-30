# Ecura Files: client handoff package index

**Source:** Google Drive file `1smiLFOztDHhjPajoxgpQZbSybZ2OzqDs` ("Ecura Files.zip", 5,320,880 bytes), in the "Shared by client" folder `1whuTjdRT3EyUxaL1ecxIkOY-LPEXmPZQ`. It was downloaded on 2026-10-27 through the Drive API (read-only) and extracted to `project-docs/client-documents/03-prototypes/`. Nothing on Drive was changed.

**Client note (`000 READ FIRST.txt`, verbatim):** "To review the website, you can start with ecura-slate.html, which is the hero page or you can go straight to ecura-conditions.html. From there most, pages will open from the folder with the interactive pages."

**Precedence used** (`project-context.md` → "Requirements Source Authority"): Written instruction from Dr. Perez > Requirements Summary > EMR Dev Spec > CIF Library > Messaging System Reference > HTML prototypes. On clinical matters (stops, flags, medications offered), the CIF Library outranks everything except Dr. Perez. The 26-Oct MOM records Dr. Perez's spoken decisions. Conflicts are listed below, not resolved.

## Digests

| Digest                                                         | Covers                                                          |
| -------------------------------------------------------------- | --------------------------------------------------------------- |
| [emr-dev-spec.md](emr-dev-spec.md)                             | Ecura_EMR_Dev_Spec.docx                                         |
| [cif-library.md](cif-library.md)                               | Updated CIF_Library.docx.pdf (per-condition table and sections) |
| [messaging-system-reference.md](messaging-system-reference.md) | Ecura_Messaging_System_Reference.docx                           |
| [rejection-response-library.md](rejection-response-library.md) | Ecura_Rejection_Response_Library.docx (all 271 rows)            |
| [pharmacy-toolkit.md](pharmacy-toolkit.md)                     | Ecura_Pharmacy_Toolkit.docx                                     |
| [prototypes.md](prototypes.md)                                 | All 21 HTML prototypes                                          |

## File inventory

| File                                  | Type                    | Size (bytes) | Read status                                                                                                                                                                               |
| ------------------------------------- | ----------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 000 READ FIRST.txt                    | text                    | 209          | Read in full                                                                                                                                                                              |
| New Text Document.txt                 | text                    | 0            | Empty file, nothing to read                                                                                                                                                               |
| desktop.ini                           | Windows folder metadata | 246          | Not extracted (system file)                                                                                                                                                               |
| Ecura_EMR_Dev_Spec.docx               | Word                    | 43,935       | Read in full (docx-text.py)                                                                                                                                                               |
| Ecura_Messaging_System_Reference.docx | Word                    | 60,380       | Read in full                                                                                                                                                                              |
| Ecura_Pharmacy_Toolkit.docx           | Word                    | 21,450       | Read in full                                                                                                                                                                              |
| Ecura_Rejection_Response_Library.docx | Word                    | 55,016       | Read in full. The per-row colour coding is not recoverable from the text                                                                                                                  |
| Updated CIF_Library.docx.pdf          | PDF, 349 pp.            | 4,247,623    | Read in full (pypdf with font and highlight colour capture). Table columns are interleaved on extraction and were reconstructed. Embedded images (e.g., photo examples) were not reviewed |
| ecura-slate.html                      | HTML (hero page)        | 2,735,157    | Markup and JS read in full. The 10 base64 images were not viewed                                                                                                                          |
| ecura-conditions.html                 | HTML                    | 103,873      | Read in full (1 base64 image not viewed)                                                                                                                                                  |
| ecura-all-conditions.html             | HTML                    | 127,725      | Read in full (1 image not viewed)                                                                                                                                                         |
| ecura-ccm-htn.html                    | HTML                    | 73,722       | Read in full                                                                                                                                                                              |
| ecura-acne-questionnaire.html         | HTML                    | 172,013      | Read in full (1 image not viewed)                                                                                                                                                         |
| ecura-melasma-questionnaire.html      | HTML                    | 153,587      | Read in full (1 image not viewed)                                                                                                                                                         |
| ecura-bv-questionnaire.html           | HTML                    | 153,203      | Read in full (1 image not viewed)                                                                                                                                                         |
| ecura-yeast-questionnaire.html        | HTML                    | 139,885      | Read in full (1 image not viewed)                                                                                                                                                         |
| ecura-uti-questionnaire.html          | HTML                    | 234,984      | Read in full (2 images not viewed)                                                                                                                                                        |
| ecura-ed-questionnaire.html           | HTML                    | 135,716      | Read in full (1 image not viewed)                                                                                                                                                         |
| ecura-htn-questionnaire.html          | HTML                    | 59,877       | Read in full                                                                                                                                                                              |
| ecura-hld-questionnaire.html          | HTML                    | 65,417       | Read in full                                                                                                                                                                              |
| ecura-thyroid-questionnaire.html      | HTML                    | 75,026       | Read in full                                                                                                                                                                              |
| ecura-intake-placeholder.html         | HTML                    | 9,688        | Read in full                                                                                                                                                                              |
| ecura-physician-dashboard.html        | HTML                    | 136,809      | Read in full                                                                                                                                                                              |
| ecura-phase3-dashboard.html           | HTML                    | 68,968       | Read in full                                                                                                                                                                              |
| ecura-work-note.html                  | HTML                    | 71,653       | Read in full                                                                                                                                                                              |
| ecura-enhanced-messaging.html         | HTML                    | 63,332       | Read in full                                                                                                                                                                              |
| ecura-message-center.html             | HTML                    | 37,898       | Read in full                                                                                                                                                                              |
| ecura-patient-messaging.html          | HTML                    | 41,644       | Read in full                                                                                                                                                                              |
| ecura-patient-portal.html             | HTML                    | 100,339      | Read in full. Its script has JS syntax errors (see prototypes.md)                                                                                                                         |

Every document file was read. Nothing is left unread, apart from embedded images (logos/photos) and the empty text file.

## Conflicts and gaps

Ranked by build impact. "MOM" means `outputs/mom-agent/date-mom/MOM-2026-10-26-discovery-workflow-confirmation.md`. The Key Decisions are KD#, Feature Change Tracking rows are FCT#, and the Open Items are O#.

1. **Messaging model.**
   - Messaging Ref §1: structured form only, "Thread locked after delivery", locked threads offer only a 4-option structured selector, 300-char detail, no time window.
   - MOM KD#18–19 / FCT#15–16: topic + sub-option + 300 chars (agrees), but adds a **7-day window from approval**. O11: Dr. Perez wants customizable replies.
   - Prototypes (prototypes.md, messaging/portal sections) differ again: free text after topic, a 500-char counter, no lock, no window.
   - Rejection Library: every message says "you may reply to this message".
   - Dev Spec §2 MESSAGES defines `auto_resolved` "handled without physician". Messaging Ref §5 prohibits that language.
   - Lock vs window vs reply needs one ruling.
2. **Red-flag behaviour.**
   - CIF legend p3: the patient finishes, the case is auto-marked "Ineligible", and a pre-written note fills "Internal Physician Notes".
   - Requirements Summary: "visit under review" and then physician rejection.
   - MOM KD#5–6, #27 / FCT#3, #19: generic referral **at submit**, answers shown red to the provider, submission retained.
   - The prototypes redirect at submit, and the physician sees red-flag cases only in a Triage Log (prototypes.md, physician dashboard).
   - Dev Spec has no field for red-flag answers or notes (§2 VISITS `flags` holds refill codes only).
3. **CIF flag classification is unusable as written.**
   - Only one red-highlighted Red Flag exists (Angular cheilitis p5). Most stops are plain text.
   - The legend does not define "Soft flag", "Soft redirect" or "Hard Stop for hormonal options" (cif-library.md, cross-condition #1–2).
   - MOM KD#16 makes the client sheet the reference, and A7 (updated sheet) is open.
   - Every rule needs classifying before the build.
4. **Condition set and count.**
   - The CIF index lists 52, but only 44 have content. There is no CIF for Birth Control, Emergency Contraception, ED, Premature Ejaculation, Performance Anxiety, Tickbite or Work Note, and Shingles has a heading only (p300).
   - Counts across documents: Dev Spec §1 says 46, Pharmacy Toolkit 45, Rejection Library "50" (46 actual), Messaging Ref 51, and the prototype catalog 51.
   - ED and Work Note have prototypes but no CIF.
5. **Identity verification.**
   - Dev Spec §6.5: government ID for Phase 1. The selfie match is an automated option "Recommended for Phase 3".
   - All prototypes: ID only.
   - MOM KD#8 / FCT#4: ID **and** selfie, both mandatory (O5: may change).
   - Dev Spec §6.5 also covers re-verification after 2 years. This answers part of O5's scope.
6. **Pricing.**
   - Dev Spec header and §2: charge "always 39.99 for Phase 1 and 2", one `condition_code` per visit.
   - project-context: refill $49.99 [TBD].
   - MOM KD#22 / O7: reduced 2-condition price. No document states it.
   - Phase 3 prices differ in every source:
     - Dev Spec: "$99–499/quarter"
     - Prototype text: "$99–149/quarter · $299–399/year"
     - Physician dashboard: $149/$199 and $299/$349
     - MOM FCT#11: ~$299/yr
7. **Phase scope and refill flow.**
   - Dev Spec §1/§4: refills are Phase 2 (+3–4 weeks), "refill only", lab currency checks, clonidine stop only.
   - MOM KD#9, #11 / FCT#6–7: Phase 1 = acute + refill, with proof-of-prescription images, dropdowns, and **PCSK9 inhibitors** excluded. These details are not in any document.
8. **Controlled substances.**
   - Pharmacy Toolkit Doc 3 gives Flight Anxiety first-line "Lorazepam 0.5mg" (benzodiazepine class).
   - The Rejection Library (Flight Anxiety) mentions "benzodiazepine or other controlled medications".
   - These conflict with Dev Spec §7.4 "non-controlled substances only" and with the CIF Flight Anxiety medications: hydroxyzine and propranolol (pp. 114, 118–119).
9. **Configurability.**
   - Dev Spec §7.3: the restricted states are a code constant. §8.2: new conditions take "1–2 days of development per condition".
   - Requirements Summary / project-context: block lists and flag criteria are configurable without deployment.
   - MOM KD#17 / FCT#14: questions and conditions are client-configurable, but hard-stop and red-flag logic needs a code change.
   - Prototypes: everything is hardcoded.
10. **Hard-stop timing and data.**
    - CIF legend p3: terminate at the question, with no payment.
    - Dev Spec §7.3: "Check at CIF submission, not at account creation", with the state stored in `cif_responses` and `visits.patient_state_at_visit`.
    - MOM KD#2, #4: checked on the website before account creation, and **no data stored**.
    - Dev Spec stores the "State of residence". MOM KD#3 uses current physical location, as does the CIF question "What state are you currently in?".
11. **State list and wording.**
    - The 15-state list is the same in Dev Spec §7.3, the CIF and Messaging Ref §5. The ED prototype adds South Carolina (16).
    - Every CIF warning says "not currently available in Alaska" whatever the state, and the list carries a "KS,," typo.
    - project-context lists proposed launch states (CT, FL, GA, …), which no document mentions.
    - MOM A7: updated state list pending.
12. **Pregnancy handling.**
    - CIF: hard stop in almost every CIF. Angular cheilitis treats it as a red flag (p5).
    - Prototypes: a red flag at submit, and only breastfeeding greys out medications.
    - The Rejection Library has pregnancy rejection rows, which implies the case reaches the physician.
    - MOM KD#24 / FCT#13: relax for dermatologic conditions (A7).
    - project-context: grey out medications ruled out by pregnancy or lactation.
13. **Refill and repeat-visit rules.**
    - The Rejection Library tells the patient to "contact us and we can process that directly" for refills (e.g., Cold Sore Prevention, Eyelash).
    - Messaging Ref U-6 and the Pharmacy Toolkit Doc 1 require a new visit instead.
    - MOM O2 asks for a twice-a-year limit. The prototypes show "two refills per condition per 12-month period" for HTN/HLD/thyroid, without enforcing it (prototypes.md). This partly answers O2: in the prototypes the limit applies to chronic refills.
14. **Rejection notification and decision types.**
    - Dev Spec §3.4 fixes the rejected SMS: "We were unable to approve your request at this time. Log in to your portal for details and next steps." This answers **O4**: the SMS states non-approval and gives no reason.
    - The Rejection Library includes rows that actually prescribe or adjust treatment (e.g., Nail Fungus topical, Poison Ivy topical steroid). These need a decision type other than "reject".
    - Dev Spec §3.3 Escalate has "Eight reason options", which are not listed.
15. **Medication selection safety.**
    - Most CIFs route the treatment choice in reverse: "I want to choose" skips the medication list.
    - CIFs let patients self-select contraindicated drugs, e.g. Bactrim with a sulfa allergy (p333) or ear drops with a perforated eardrum (pp. 315–317).
    - project-context requires greying out medications ruled out by allergy, pregnancy or lactation. The CIF gives no graying rules except Flight Anxiety's propranolol filter.

### Other gaps (lower impact)

- **SLA:** visits "within 2 hours" (CIF EoV, Dev Spec `default_sla_hours`). Messaging U-11 says "within 24 hours". Messaging Ref §5 requires escalations to be reviewed within 2 hours.
- **Clarification window:** 72 hours, then auto-expiry (Dev Spec §3.3; physician dashboard prototype). The MOM does not cover it.
- **SMS cap:** at most 3 per 24 hours (Dev Spec §6.3). Not in the MOM.
- **Physician audit:** a monthly 10%/20-thread sample (Messaging Ref §5) needs a reporting feature. No document specifies one.
- **Pharmacy Toolkit Doc 1:** "Patients pay a flat fee at time of visit". This conflicts with charge-on-approval (Dev Spec §6.2).
- **PA-policy disclosure:** required "at registration", but the wording is not stated.
- **Tech stack:** Dev Spec §8.4 says Node.js/Python. MOM KD#21 decides Java + Spring Boot (decided; low impact).
- **Provider-side card entry:** MOM KD#14. Not in any document.
- **Provider view of non-approved answers:** MOM FCT#23. Not in any document.

### MOM open items answered (fully or partly) by documents

| Open item                          | Document answer                                                                                                                                                                                                                     |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| O1, questionnaire location         | Partly. Dev Spec §3.5 lists "Condition intake — linked from conditions page… portal link on completion" under the patient portal. The prototypes run the intake as standalone pages linked from ecura-conditions.html. Not settled. |
| O2, twice-a-year limit             | Partly. The prototypes show "maximum of two refills per condition per 12-month period" for chronic refills (HTN/HLD/thyroid). Nothing covers acute repeats.                                                                         |
| O3, drop-off capture               | Not stated.                                                                                                                                                                                                                         |
| O4, rejection SMS wording          | **Answered.** Dev Spec §3.4 "Rejected" text (quoted in item 14).                                                                                                                                                                    |
| O5, ID method                      | Dev Spec §6.5: ID only for Phase 1, automated selfie match later. This conflicts with the call.                                                                                                                                     |
| O6, returning-patient follow-up    | Partly. Messaging Ref U-6 says "The follow-up form is shorter than your initial intake". The CIF has returning-patient allergy and medication review text. No follow-up form exists.                                                |
| O7, 2-condition price              | Not stated. Dev Spec gives $39.99 per visit and one condition per visit.                                                                                                                                                            |
| O8, cap of two conditions          | Not stated. The Dev Spec schema allows one condition per visit (§2 VISITS `condition_code`).                                                                                                                                        |
| O9, when ID and card are collected | **Answered.** Dev Spec §6.2: PaymentIntent created "when patient submits CIF", captured "on physician approval". §6.5: ID uploaded "during intake". CIF legend p3: a yellow-flag patient "proceed[s] to enter payment information". |
| O10, 7 days vs 7 weeks             | Not stated. No document has a window.                                                                                                                                                                                               |
| O11, customizable replies          | Partly. The Rejection Library says "Edit as needed… before sending". Messaging Ref responses are pre-written. The physician dashboard prototype prefills editable templates. Free-text physician replies are not stated.            |
