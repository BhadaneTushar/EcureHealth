# User Story Analysis — Ecura Health — Public Website and Patient Portal (Incremental)

**Baseline Sheet:** Deviation_Telemedicine Feature list -Erica, https://docs.google.com/spreadsheets/d/1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84/edit (read 2026-10-30)
**Scope:** Feature-specific: Patient Portal tab (includes the Website Flow section) and matching Discussion Points. Provider Portal is a later pass.
**Date:** 2026-10-30
**Author:** Narrator (User Stories Agent)

---

## 1. Source Summary

| # | File or Resource | Location or Link | Source Type | Date or Version | Analyzed |
|---|---|---|---|---|---|
| 1 | 2026-10-29 Discovery Call | project-docs/transcripts/ | Transcript | 2026-10-29 | Yes, line by line |
| 2 | MOM 2026-10-29 integrations and design flow review | outputs/mom-agent/date-mom/ | MOM | 2026-10-29 | Yes: discussion, change tracking, decisions, actions, open items |
| 3 | Landing page | https://erica-khaki.vercel.app/ | Live design | Captured 2026-10-30 | Yes, plus the "Get treatment now" popup |
| 4 | All Conditions, refill list, UTI condition page, coming-soon page | https://erica-khaki.vercel.app/conditions | Live design | Captured 2026-10-30 | Yes |
| 5 | Eligibility forms (UTI, work note) | /visit/uti, /visit/worknote | Live design | Captured 2026-10-30 | Yes, forms only |
| 6 | Patient Portal (demo patient) | https://erica-khaki.vercel.app/portal?demo=patient | Live design | Captured 2026-10-30 | Home, Visits and 3 visit dialogs, Messages, new-message step 1, Prescriptions, Payments, all 6 Account tabs, New visit popup |
| 7 | Remaining-source findings (DP 52–66) | outputs/user-stories-agent/2026-10-29-remaining-sources/findings.md | Prior run | 2026-10-29 | Yes |
| 8 | 28-Oct design evidence | outputs/user-stories-agent/2026-10-28-incremental/evidence-design.md | Prior run | 2026-10-28 | Sections 1–2 and conflicts K3–K16, for comparison |

**Limitations:**
- The design was captured read-only. The visit steps after eligibility (health questions, ID, pharmacy, card, review) were **not re-walked today**, so an address step or work-note add-on inside that flow is unverified. The hard-stop dialog was also not re-run.
- FAQ answers were not expanded. Refill and work-note health questions have never been seen.
- No Figma links found. `project-docs/screenshots/` and `recordings/` are empty.
- Shubham said the 29-Oct changes would be added after the call, so a missing design item may simply be pending.
- The Provider Portal (https://erica-khaki.vercel.app/physician) was not reviewed in this pass.

## 2. Coverage Summary

| Classification | Count |
|---|---|
| Covered | 6 |
| Partially covered | 10 |
| Missing | 7 |
| Conflicting | 3 |
| Unclear | 3 |

**Counting basis:** one row per distinct 29-Oct or design requirement in §5, 29 in total. Requirements unchanged since the last run are not recounted.

| Feature / Workflow / Screen | Roles | Covered | Partial | Missing | Conflicting | Unclear |
|---|---|---|---|---|---|---|
| Website, eligibility, activation | Visitor, Patient | 1 | 2 | 1 | 0 | 1 |
| Visit flow (consent, address, pharmacy, medication) | Patient | 1 | 3 | 2 | 1 | 1 |
| Refill and work notes | Patient | 0 | 2 | 1 | 1 | 0 |
| Portal (status, access, new visit, account) | Patient | 3 | 1 | 2 | 0 | 1 |
| Messaging | Patient | 0 | 1 | 1 | 1 | 0 |
| Referral | Visitor, Patient | 0 | 1 | 0 | 0 | 0 |
| Payments | Patient | 1 | 0 | 0 | 0 | 0 |

## 3. Proposed User Story Changes

### 3.1 New (8, all on the Patient Portal tab)

| User Story ID | Category | Capability | User Story | Status | Required? | Priority | Frontend | Backend | Comments | Source Reference | Notes or Change Rationale |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **Website Flow** | | | | | | | | | | | |
| EPIC-ELIG-US-003 | Website Flow | Confirm state on return | As a returning Patient, I should be able to confirm my current state each time I start a visit, without repeating my sex or age, so that I only re-answer what can change. | New | | | | | | MOM 2026-10-29 §10 [00:30:00] | State is re-asked because patients travel. Age exception is unclear (DP 74) |
| **Location & Pharmacy Management** | | | | | | | | | | | |
| EPIC-FUL-US-008 | Location & Pharmacy Management | Provide my home address | As a Patient, I should be able to enter my home address before I save my card, so that my record is complete without slowing the start of my visit. | New | | | | | | MOM 2026-10-29 §4 [00:05:00 – 00:10:00], §10 [00:30:00] | Moved out of account creation. Exact screen order is open (DP 3). |
| EPIC-FUL-US-009 | Location & Pharmacy Management | Use a mail-order pharmacy | As a Patient, I should be able to choose a mail-order pharmacy instead of a nearby one, so that I can receive my medication without visiting a store. | New | | | | | | MOM 2026-10-29 §5 [00:10:00]; live design "Or use a mail-order pharmacy" (28-Oct capture) | Not covered by EPIC-FUL-US-001 or -002, which are about nearby pharmacies |
| **Condition Selection & Assessment** | | | | | | | | | | | |
| EPIC-INTAKE-US-011 | Condition Selection & Assessment | Add a work note | As a Patient, I should be able to add a work or school note at the end of my visit by giving the dates I need, so that I do not have to complete a separate visit. | New | | | | | | MOM 2026-10-29 §11 [00:35:00] (KD 14) | Discounted price to be set by Dr. Perez ("like $15" was an example, DP 72). Dates rules for AC: backdating up to 3 days, up to 5 days from submission |
| **Structured Messaging** | | | | | | | | | | | |
| EPIC-MSG-US-014 | Structured Messaging | See messaging window closed | As a Patient, I should be able to see that new messages are closed one week after my visit, with advice to see someone in person if I still need help, so that I know where to go for further care. | New | | | | | | MOM 2026-10-29 §7 [00:15:00 – 00:20:00] | Applies when no other visit is in review. Start of the week is open (DP 67). Design does not enforce it yet |
| **Payment Processing** | | | | | | | | | | | |
| EPIC-PAY-US-009 | Payment Processing | Manage my saved cards | As a Patient, I should be able to add a card, set a default card and delete a card in my account, so that the right card is used for my visits. | New | | | | | | MOM 2026-10-29 §10 [00:30:00]; live design /portal/account (Cards) | No existing story covers cards after the visit. Design shows Add card and Set as default; delete not seen |
| EPIC-PAY-US-010 | Payment Processing | Know my card was declined | As a Patient, I should be able to see that my card was declined when my visit is approved, so that I know my prescription has not been sent. | TBD | | | | | | MOM 2026-10-29 §14 [01:05:00] | Dr. Perez confirmed the rule, not the patient experience. What the patient sees and whether they can retry is unknown (DP 75) |
| **Visit Management** | | | | | | | | | | | |
| EPIC-PORTAL-US-011 | Visit Management | Keep my portal access | As a Patient, I should be able to keep using my portal after my visit and messaging window end, so that I can see my records and start new visits. | New | | | | | | MOM 2026-10-29 §9 [00:25:00] | "The portal access is like you know the patient's chart" |

### 3.2 Modified (12 story edits, 1 status-only, 8 notes-only)

Required?, Priority, Frontend and Backend keep their current values.

| User Story ID | Row | Capability | Proposed User Story | Status | Source Reference to add | Was → change |
|---|---|---|---|---|---|---|
| EPIC-WEB-US-009 | 11 | Choose my visit type | As a Visitor or Patient, I should be able to choose a new visit, a prescription refill or a work or school note when I start, so that I enter the right flow for my need. | Modified | MOM 2026-10-29 §3; live design "What can we help with?" popup | Was two options. Now three, and the same popup is in the portal. Refill name still pending (A3) |
| EPIC-WEB-US-004 | 24 | Activate my account | As a Visitor, I should be able to activate my patient account from an email invite with a code and a new password after I pass the eligibility check, so that I can complete my visit in the Patient Portal. | Modified | MOM 2026-10-29 §5 [00:10:00]; live design /sign-in | Was "create my account". Closes O1: the questionnaire runs in the portal. Pending Dr. Perez's detailed review (A13) |
| EPIC-REF-US-002 | 77 | View my referral | As a Patient, I should be able to view a referral page for a visit that was not approved or was referred, showing primary care and at least two urgent cares near my current location, so that I know where to get in-person care. | Modified | MOM 2026-10-29 §12 [00:40:00] | Was "take it to another provider". Dr. Perez: "it's more for the patient" information. Printing stays in notes. Location, not ID address. Closes DP 30 |
| EPIC-REF-US-003 | 47 | Referral at submit | As a Patient, I should be able to see an in-person referral with primary care and at least two urgent cares near my current location when I submit a visit that my answers flag red, without being asked for ID or payment, so that I know where to go and am not charged. | Modified | MOM 2026-10-29 §12 [00:40:00] | Adds the location list. Design shows level of care only |
| EPIC-FUL-US-001 | 28 | Search another area | As a Patient, I should be able to search for pharmacies in a different area, so that I can use a pharmacy away from my current location. | Modified | MOM 2026-10-29 §12 [01:00:00 – 01:05:00] | Was search by name or ZIP. Airport example. Name search not mentioned on the call; keep? (DP 68) |
| EPIC-FUL-US-002 | 29 | List of nearby pharmacies | As a Patient, I should be able to see an unfiltered list of pharmacies near my current location by default, so that I can choose a convenient one. | Modified | MOM 2026-10-29 §12 [01:05:00] | Adds current device location, map lookup, no filtering |
| EPIC-FUL-US-005 | 57 | Review and consent to telemedicine treatment | As a Patient, I should be able to read each consent form from a link and accept the visit confirmations and telemedicine consents before I save my card, so that I understand the terms of asynchronous care. | Modified | MOM 2026-10-29 §8 [00:20:00] | Was "before I submit". Adds form links; placeholders until the lawyers finish (A6). The 5 confirmations stay in notes for AC |
| EPIC-INTAKE-US-009 | 45 | Request a work or school note | As a Patient, I should be able to request a work or school note through a separate visit without proof of illness, after verifying my identity and age, so that I can document an absence when I received no treatment from Ecura. | Modified (was TBD) | MOM 2026-10-29 §11 [00:35:00 – 00:40:00] | Dr. Perez confirmed the flow: follows her HTML. Dates rules for AC |
| EPIC-RET-US-001 | 41 | Refill limit per year | As a Patient, I should be able to see how many of my two bridge refills a year remain and be directed to my own doctor when the limit is reached, so that I understand the bridging limit. | Modified (was TBD) | MOM 2026-10-29 §9 [00:25:00] | Closes O2: limit applies to HTN, HLD and hypothyroidism bridge refills. Acute visits have no refills |
| EPIC-PORTAL-US-006 | 78 | Start a new visit | As a Patient, I should be able to start a new visit from my portal without re-entering information already on file, so that I can get care for another issue quickly. | Modified | MOM 2026-10-29 §9 [00:25:00]; live design portal New visit popup | Was "return to the website's condition discovery" (DP 32). Same stepper flow. Which fields are skipped is for AC |
| EPIC-MSG-US-007 | 60 | Raise an issue in a defined way | As a Patient, I should be able to raise an issue about a specific visit, including while it is under review, only by choosing a topic and sub-option, with an optional short detail, so that routine questions resolve automatically, urgent ones route to emergency care, and only genuine clinical issues reach the Physician. | Modified | MOM 2026-10-29 §7 [00:15:00, 00:30:00] | Adds messaging during review. Opens once payment and questionnaire are submitted. Lock is EPIC-MSG-US-014 |
| EPIC-AUTH-US-008 | 21 | Required two-factor login | As a Patient, I should be able to sign in only with two-factor authentication, which is always on for my account, so that my account is protected. | Modified (was New) | MOM 2026-10-29 §10 [00:30:00]; Tushar Bhadane confirmation 2026-10-30 | Was optional. Decided 30-Oct: required and always on. Requirements Summary §4 and the design still say optional |
| EPIC-WEB-US-011 | 14 | See physician credentials | No wording change | New (was TBD) | MOM 2026-10-29 Transcript [00:05:00] | Shown on the call; Dr. Perez: "I saw that. Thank you." Closes Q11 |

**Notes and source only, no wording change:**

| User Story ID | Row | Add to Notes |
|---|---|---|
| EPIC-WEB-US-003 | 6 | Design now shows refill and work note at $39.99 (was refill $49.99 on 28-Oct). Price conflict DP 71 |
| EPIC-INTAKE-US-006 | 38 | Same price conflict DP 71. New patients with a previous doctor; up to two a year (MOM 2026-10-29 §9) |
| EPIC-INTAKE-US-007 | 39 | Bottle label design "image one" accepted on 29-Oct [00:45:00]; image not seen by QA. Confirm that it relates to this story |
| EPIC-ELIG-US-001 | 7 | Home address no longer asked before portal access (MOM 2026-10-29 §4) |
| EPIC-FUL-US-004 | 31 | Conflict: Dr. Perez said patients message to change pharmacy; design allows self-service until approval (DP 69) |
| EPIC-MSG-US-009 | 62 | Stays TBD. Reopen vs one-week lock (DP 70) |
| EPIC-PAY-US-005 | 66 | Charge confirmed at approval; prescription sent only if payment succeeds (MOM 2026-10-29 §14). Replaces O9 reference; screen order is DP 3 |
| EPIC-PORTAL-US-004 | 74 | Replace "Design shows no download or print control": design now has an After-visit summary button; print confirmed on the call. Printing not tested |

### 3.3 Potential Duplicates
| Rows / IDs | Overlap | Recommended Action |
|---|---|---|
| Rows 7–8 EPIC-ELIG-US-001 / -002 | Already logged in notes | Leave; decide in a later hygiene pass |
| Rows 4 and 15 EPIC-WEB-US-001 / -005 | Already logged in notes | Leave; decide in a later hygiene pass |

### 3.4 Removed (needs separate approval)
None proposed.

### 3.5 Conflicts & Clarification Questions

Rows for the Discussion Points tab, To clarify section. DP 59–66 stay reserved for the Provider Portal pass.

**A. From the last run, never written (7):** DP 52–58 exactly as in `2026-10-29-remaining-sources/findings.md`. DP 57 and DP 58 remain open after the 29-Oct call.

**B. New from 29-Oct and the design (9):**

| DP | Module | Point to discuss | Source A | Source B |
|---|---|---|---|---|
| 67 | Messaging | Which event starts the one-week window: approval, submission or visit completion? | MOM 2026-10-26: 7 days from approval | MOM 2026-10-29 §7, O2 |
| 68 | Location & Pharmacy Management | Pharmacy search: area or ZIP only, or also by pharmacy name? And when a patient denies device location, what is the fallback, and where does the map data come from? | Baseline EPIC-FUL-US-001 | MOM 2026-10-29 O7 |
| 69 | Location & Pharmacy Management | Changing pharmacy: by message, or self-service until the Physician approves? | Dr. Perez [00:15:00]: "they would have to send a message" | Design: "You can change your pharmacy until your physician approves"; Account Pharmacy "Change" |
| 70 | Messaging | Can a patient reopen a concern after the one-week lock? | Dr. Perez 27-Oct written: must be able to reopen | Dr. Perez 29-Oct: "then lock it"; design shows "Reopen conversation" on a Jan 2026 thread |
| 71 | Refill (bridge) visit | Refill price: $39.99 or $49.99? Does the work-note visit also cost $39.99? | Requirements Summary, DP 28: $49.99 | Design 30-Oct and New Templates p4, p9: $39.99 |
| 72 | Work notes | Add-on price, and how the "3 days back" and "5 days from submission" limits work together | Dr. Perez [00:35:00] | MOM 2026-10-29 O6 |
| 73 | Account | Withdrawn: 2FA is required and always on (decided 2026-10-30). Only the method stays open, for AC | Requirements Summary §4: optional; design still "Optional" | Tushar Bhadane 2026-10-30 |
| 74 | Website Flow | Age on return visits: how can a patient be under 18 at the start when under-18s are hard-stopped? | Dr. Perez [00:30:00] | MOM 2026-10-26 hard stop; MOM 2026-10-29 O4 |
| 75 | Payment Processing | Card declined at approval: what does the patient see, can they update the card, and how long does the visit wait? | Dr. Perez [01:05:00] covers the rule only | No source for the patient experience |

**C. Client Comments on existing rows (summary of Dr. Perez's answers, with date):**

| DP | Text to add |
|---|---|
| 3 | 29-Oct: charged when Dr. Perez approves; home address before payment. Order of screens still to confirm |
| 2 | 29-Oct: state re-asked on every visit |
| 30 | 29-Oct: primary care plus at least two urgent cares near the patient's current location |
| 31 | 29-Oct: up to one week; then locked with an in-person disclaimer. Start of the week to confirm (DP 67) |
| 32 | 29-Oct: new visits start from the portal; same flow, information on file is not repeated |

### 3.6 Retained & Covered
No change to the other rows in scope. Confirmed by the 29-Oct evidence without a change: EPIC-MED-US-006, EPIC-NOTIF-US-006, EPIC-PORTAL-US-001, EPIC-PORTAL-US-007, EPIC-PAY-US-005 (story text).

### 3.7 Status Change Table
| User Story ID / Row | Current Status | Proposed Status | Reason | Evidence | Recommended Action |
|---|---|---|---|---|---|
| EPIC-INTAKE-US-009 / 45 | TBD | Modified | Flow confirmed | MOM 2026-10-29 §11 | Update story |
| EPIC-RET-US-001 / 41 | TBD | Modified | Limit scope confirmed | MOM 2026-10-29 §9 | Update story |
| EPIC-WEB-US-011 / 14 | TBD | New | Reviewed by the client on the call | Transcript [00:05:00] | Update status and notes |
| EPIC-AUTH-US-008 / 21 | New | Modified | 2FA required and always on | Decision 2026-10-30 | Update story |
| EPIC-WEB-US-009, -004; EPIC-FUL-US-001, -002 | New / Modified / Retained | Modified | Confirmed change | §3.2 | Update story |
| EPIC-FUL-US-005; EPIC-REF-US-002, -003; EPIC-PORTAL-US-006; EPIC-MSG-US-007 | Modified / New | Modified | Confirmed change | §3.2 | Update story |

### 3.8 INVEST Check
| User Story ID | I | N | V | E | S | T | Flags & Proposed Fix |
|---|---|---|---|---|---|---|---|
| EPIC-ELIG-US-003 | ✅ | ✅ | ✅ | ⚠️ | ✅ | ✅ | E: age exception → DP 74 |
| EPIC-FUL-US-008 | ✅ | ✅ | ⚠️ | ⚠️ | ✅ | ✅ | V: client gave no reason for needing the address beyond the record. E: order → DP 3 |
| EPIC-FUL-US-009 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| EPIC-INTAKE-US-011 | ⚠️ | ✅ | ✅ | ⚠️ | ✅ | ✅ | I: needs EPIC-INTAKE-US-009 rules. E: price → DP 72 |
| EPIC-MSG-US-014 | ✅ | ✅ | ✅ | ⚠️ | ✅ | ✅ | E: start of window → DP 67 |
| EPIC-PAY-US-009 | ✅ | ⚠️ | ✅ | ✅ | ⚠️ | ✅ | S: three operations, but small and one screen; no split proposed unless you want one. N: delete from the call only |
| EPIC-PAY-US-010 | ✅ | ✅ | ✅ | ⚠️ | ✅ | ✅ | E: patient experience unknown → DP 75, so TBD |
| EPIC-PORTAL-US-011 | ✅ | ✅ | ✅ | ✅ | ✅ | ⚠️ | T: AC needs to name the read-only and new-visit outcomes |
| EPIC-WEB-US-009 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| EPIC-WEB-US-004 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| EPIC-REF-US-002 | ⚠️ | ✅ | ✅ | ⚠️ | ✅ | ✅ | I: needs location service. E: fallback → DP 68 |
| EPIC-REF-US-003 | ⚠️ | ✅ | ✅ | ⚠️ | ✅ | ✅ | Same as EPIC-REF-US-002; conflict #2 unchanged |
| EPIC-FUL-US-001 | ✅ | ✅ | ✅ | ⚠️ | ✅ | ✅ | E: name search → DP 68 |
| EPIC-FUL-US-002 | ⚠️ | ✅ | ✅ | ⚠️ | ✅ | ✅ | I: needs location service. E: fallback → DP 68 |
| EPIC-FUL-US-005 | ⚠️ | ✅ | ✅ | ✅ | ✅ | ✅ | I: legal forms from the client (A6); placeholders until then |
| EPIC-INTAKE-US-009 | ✅ | ✅ | ✅ | ⚠️ | ✅ | ✅ | E: no CIF for Work Note (DP 50) |
| EPIC-RET-US-001 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| EPIC-PORTAL-US-006 | ✅ | ✅ | ✅ | ✅ | ✅ | ⚠️ | T: AC needs the list of pre-filled information |
| EPIC-MSG-US-007 | ✅ | ⚠️ | ✅ | ✅ | ⚠️ | ✅ | Long story carried over from the baseline; left as is, only the review scope added |
| EPIC-AUTH-US-008 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — |

**Summary:** 20 stories checked — 5 pass all six · 15 flagged (0 splits proposed, 7 questions raised)

## 4. Gap Analysis

Design items for Shubham, seen on 2026-10-30. Some may be waiting on action A10.

| # | Type | Feature or Workflow | Finding | Evidence | Existing Story ID | Recommended Action |
|---|---|---|---|---|---|---|
| 1 | Design gap | 2FA | Account still says "Optional"; 2FA is required and always on | /portal/account Sign-in & security | EPIC-AUTH-US-008 | Update the design and Requirements Summary |
| 2 | Design gap | Messaging | New-message picker offers visits from Sep 2025 and a Referred visit; no lock or disclaimer | /portal/messages new message | EPIC-MSG-US-014 | Add after A4 |
| 3 | Design gap | Referral | Referred visit shows "Specialist" with no urgent care list | Visit EH-20260618-0733 | EPIC-REF-US-002 | Add to design |
| 4 | Design conflict | Website copy | "About 3–5 minutes, no account needed", but questions now run in the portal after activation | Home, How it works | EPIC-WEB-US-010 | Correct copy |
| 5 | Not verified | Address and work-note add-on | Not checked in the flow | §1 limitations | EPIC-FUL-US-008, EPIC-INTAKE-US-011 | Check after the next design update |
| 6 | Missing screen | Clarification | Patient answer screen still not seen | evidence-design §1 | EPIC-CLAR-US-001 | Keep open |

## 5. Traceability Matrix

| Requirement | Coverage | Story (Row / ID) | Source(s) |
|---|---|---|---|
| Three visit types | Partially covered | 11 / EPIC-WEB-US-009 | MOM 10-29 §3; design popup |
| Email invite, code, password; questionnaire in portal | Partially covered | 24 / EPIC-WEB-US-004 | MOM 10-29 §5; /sign-in |
| Home address before payment | Missing | EPIC-FUL-US-008 | MOM 10-29 §4 |
| State re-asked; sex not repeated | Missing | EPIC-ELIG-US-003 | MOM 10-29 §10 |
| Age exception on return | Unclear | EPIC-ELIG-US-003, DP 74 | MOM 10-29 O4 |
| Consent checkboxes with form links | Partially covered | 57 / EPIC-FUL-US-005 | MOM 10-29 §8 |
| Pharmacy list at current location | Partially covered | 29 / EPIC-FUL-US-002 | MOM 10-29 §12 |
| Pharmacy search in another area | Partially covered | 28 / EPIC-FUL-US-001 | MOM 10-29 §12 |
| Mail-order pharmacy | Missing | EPIC-FUL-US-009 | MOM 10-29 §5 |
| Referral content and location | Partially covered | 77, 47 / EPIC-REF-US-002, -003 | MOM 10-29 §12 |
| Message from submission and during review | Partially covered | 60 / EPIC-MSG-US-007 | MOM 10-29 §7 |
| One-week lock and disclaimer | Missing | EPIC-MSG-US-014 | MOM 10-29 §7 |
| Portal access kept | Missing | EPIC-PORTAL-US-011 | MOM 10-29 §9 |
| New visit from portal | Partially covered | 78 / EPIC-PORTAL-US-006 | MOM 10-29 §9; design |
| Bridge refills twice a year | Partially covered | 41 / EPIC-RET-US-001 | MOM 10-29 §9 |
| Standalone work note | Partially covered | 45 / EPIC-INTAKE-US-009 | MOM 10-29 §11 |
| Work-note add-on | Missing | EPIC-INTAKE-US-011 | MOM 10-29 §11 |
| Manage saved cards | Missing | EPIC-PAY-US-009 | MOM 10-29 §10; /portal/account |
| Card declined at approval | Unclear | EPIC-PAY-US-010 | MOM 10-29 §14 |
| 2FA required and always on | Covered | 21 / EPIC-AUTH-US-008 | Decision 2026-10-30; MOM 10-29 §10 |
| Refill price | Conflicting | 6, 38 / EPIC-WEB-US-003, EPIC-INTAKE-US-006 | Design; Requirements Summary |
| Pharmacy change route | Conflicting | 31 / EPIC-FUL-US-004 | Transcript [00:15:00]; design |
| Reopen vs lock | Conflicting | 62 / EPIC-MSG-US-009 | Corrections #4; MOM 10-29 §7 |
| Prescription bottle label | Unclear | 39 / EPIC-INTAKE-US-007 | Transcript [00:45:00] |
| Charge at approval | Covered | 66 / EPIC-PAY-US-005 | MOM 10-29 §14 |
| Let my physician choose | Covered | 54 / EPIC-MED-US-006 | Transcript [00:10:00]; Home |
| Text or email preferences | Covered | 87 / EPIC-NOTIF-US-006 | MOM 10-29 §10; Account |
| Physician credentials | Covered | 14 / EPIC-WEB-US-011 | Transcript [00:05:00] |
| Visit status tracker | Covered | 70 / EPIC-PORTAL-US-001 | MOM 10-29 §6; portal home |

## 6. Sheet Hygiene Findings (report only — not fixed unless approved)

- DP 52–66 from the 29-Oct run were never written to the sheet.
- Patient Portal rows 89–92 are unnamed section rows and hold no content.
- `gsheet.js read` reported no status values outside the dropdown on the tabs in scope.

## 7. Update Summary

**Approved:** 2026-10-30, stories only ("update and edit the stories"), with the 2FA decision. Discussion Points were not approved for writing.
**Applied:** 29 ops on the Patient Portal tab in 3 batches: 8 New, 12 story edits, 1 status-only, 8 notes-only. Re-read and verified: 29 of 29 match, no other row or tab changed. Patient Portal went from 74 to 82 stories. Notes state open questions in plain words because DP 52–58 and 67–75 are not in the sheet. Category values on new rows are feature labels, not the section names shown in §3.1. Not applied: all of §3.5.
**Sheet:** https://docs.google.com/spreadsheets/d/1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84/edit

## 8. User Stories File

`user-stories.md` generated with `gsheet.js md` after the update.

## 9. Next Step

Acceptance Criteria Agent for the New and Modified stories, then Test Scenario Agent and Test Case Agent per the configured pipeline.
