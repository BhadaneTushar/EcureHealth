# Acceptance Criteria — Patient Portal (Deviation_Telemedicine Feature list -Erica)

## A. Run Summary
**Date:** 2026-11-03 · **Author:** Definer (Acceptance Criteria Agent) · **Epic:** none in Jira (Jira project key TBD); stories identified by sheet User Story ID
**Sheet:** https://docs.google.com/spreadsheets/d/1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84/edit?gid=845542997 — tab "Patient Portal"
**Destination:** User Stories Sheet (new "Acceptance Criteria" column) · **Mode:** one section at a time · **Status:** see H

**Sections:** all 11 Patient Portal sections — approved and published 2026-11-03 (80 cells written and verified; 13 Covered stories left blank)

**Covered stories:** EPIC-WEB-US-002 is covered by EPIC-WEB-US-006 (medications) and EPIC-WEB-US-005 by EPIC-WEB-US-001 (browse all). Their AC cells stay blank.

**Evidence precedence:** Questions Sheet (Dr. Perez) > latest dated call (MOM/transcript) > Requirements Summary / PRD / Dev Spec > prototypes and design (UI only).

---

# Section: Website Flow

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** public website — condition discovery, condition and category pages, pricing, eligibility (hard stops), referral page, visit-type choice, legal and credentials pages.
- **Workflow:** Visitor lands → finds a condition (search / category / browse all) → condition page → Start visit → eligibility check (state, DOB, sex where applicable) → **stop** → on-screen referral page, nothing stored · **pass** → account created, eligible screen → check email → activation code → portal → assessment → physician review → charged only if approved.
- **Roles:** Visitor (no account), returning Patient.
- **Confirmed business rules:** $39.99 flat fee charged only when the physician approves and prescribes (QS R5); price and pay-on-approval on the first screen; medications visible without account/intake/payment and never gated; hard stops before account creation, before clinical questions and payment; state = current physical location; DOB replaces the 18+ yes/no question and is stored; only state is re-asked on return visits; nothing stored on a hard stop; referral page on-screen only, printable, states no charge; restricted states and per-condition blocks configurable; catalogue editable without code release; "cure" never used.
- **Dependencies / downstream:** portal account activation (activation code email), assessment/questionnaire, payment on approval, admin condition catalogue and eligibility configuration.
- **Open questions:** see each story's [Needs Clarification] items; summary in I.

## Story: EPIC-WEB-US-001 — Find my condition
**Summary:** As a Visitor, I should be able to find my condition by search, category tiles or browsing all conditions with short descriptions, so that I reach the right care path quickly.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-WEB-US-001.1 — Search Entry
1. The website entry asks "What brings you in today?" with a prominent search bar and suggestion chips, not a list of condition names.
2. Typing a condition name shows the matching conditions; selecting a result opens that condition page.
3. Selecting a suggestion chip shows the matching condition.
4. [Needs Clarification — whether search also matches medication names and symptoms, and which suggestion chips are shown]

#### AC-EPIC-WEB-US-001.2 — Category Tiles
1. The visitor sees category tiles for: Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; Musculoskeletal & Joints.
2. Selecting a tile opens that category page with its sub-categories and conditions (EPIC-WEB-US-012).
3. [Needs Clarification — design shows 6 categories; Musculoskeletal & Joints is hidden as "being finalised"]

#### AC-EPIC-WEB-US-001.3 — Browse All Conditions
1. A "Browse all conditions" link opens a flat list of all available conditions, each with its name and short description.
2. Selecting a condition in the list opens its condition page.

#### AC-EPIC-WEB-US-001.4 — Catalogue-Driven Content
1. Categories, conditions and short descriptions shown on the website come from the admin condition catalogue; an admin change appears on the website without a code release.
2. A condition is not labelled "coming soon" only because it has no red or yellow flags.
3. [Needs Clarification — final condition list and count (45 / 50 / 51 across sources)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Entry question + search + chips | Req Summary L188; PRD §5.2; MOM 2026-10-26 §1 |
| .2 | 7 named categories, tiles → sub-categories | Req Summary L191-197; GOV-004 (design conflict) |
| .3 | Browse-all flat-list fallback | Req Summary L200; 00-START-HERE L142 |
| .4 | Catalogue editable without deployment; no "coming soon" label | Req Summary L203; PRD L301; Questions Sheet R11 |

## Story: EPIC-WEB-US-002 — See medications before committing [Covered]
**AC status:** Not written — covered by AC-EPIC-WEB-US-006.3. Sheet cell left blank.

## Story: EPIC-WEB-US-003 — Know the cost upfront
**Summary:** As a Visitor, I should be able to see the visit fee, that it does not include the medication, and that I pay only if approved, so that the cost holds no surprises.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-WEB-US-003.1 — Price on the First Screen
1. The first screen of the website states the flat visit fee of $39.99 and that the patient is charged only if the physician approves the visit.
2. The first screen states that nothing ($0) is charged if the visit is not approved.
3. The price and the pay-on-approval policy are not shown only on a pricing page or in the footer.

#### AC-EPIC-WEB-US-003.2 — Medication Cost Not Included
1. The website states that the visit fee does not include the cost of medication, which the patient pays at the pharmacy.
2. [Needs Clarification — exact wording; confirmed only in the 2026-08-23 call]

#### AC-EPIC-WEB-US-003.3 — Consistent Price per Visit Type
1. The price shown on condition, category and eligible screens matches the visit price configured for that condition.
2. No tiered pricing and no discounted return-visit pricing is shown.
3. [Needs Clarification — refill visit price ($49.99 in Requirements Summary vs $39.99 in Dev Spec/design) and the work or school note add-on price]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | $39.99 only on approval, $0 if not; first screen | Questions Sheet R5; Req Summary L47, L220 |
| .2 | Medication paid separately at pharmacy | Transcript 2026-08-23 [26:36] |
| .3 | Visit price per condition config; no tiered pricing | MOM 2026-10-29 L247; Req Summary L67; MOM 11-02 O6 |

## Story: EPIC-ELIG-US-001 — Complete the eligibility check
**Summary:** As a Visitor, I should be able to complete a short eligibility check with my contact details, current state, date of birth and sex (for sex-specific conditions) before I create an account, so that I know whether I can be treated online and nothing is stored if I am stopped.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ELIG-US-001.1 — Eligibility Form
1. Selecting Start visit on a condition page opens a short eligibility form on the website, before any account exists.
2. The form asks for contact details, the state the visitor is physically in right now, date of birth, and sex assigned at birth.
3. Sex assigned at birth is asked only for the sex-specific conditions: UTI, yeast infection, bacterial vaginosis and erectile dysfunction.
4. Age is worked out from the date of birth; there is no "are you 18 or older" yes/no question.
5. Home address is not asked in this form.
6. [Needs Clarification — exact contact fields collected before the result (design asks legal first/last name, email, mobile)]

#### AC-EPIC-ELIG-US-001.2 — Evaluation Before Account and Payment
1. State, age and sex are evaluated on the website before account creation, before any clinical question and before any payment step.
2. The state is the visitor's current physical location, not the home address.

#### AC-EPIC-ELIG-US-001.3 — Result
1. When every check passes, the account is created and the eligible screen is shown (EPIC-ELIG-US-006); the current state is recorded on the visit.
2. When any check stops the visitor, no visitor data is stored, no account or visit record is created, no email is sent, and the referral page is shown (EPIC-REF-US-001).
3. [Needs Clarification — whether a date of birth under 18 is stored (MOM 2026-11-02 O4)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Short form; sex for 4 conditions; DOB replaces yes/no; address later | MOM 2026-10-26 L54; MOM 2026-11-02 §9 [00:30:00]; MOM 2026-10-29 §4 |
| .2 | Hard stops before account; current physical state | MOM 2026-10-26 L50, L58; Req Summary L207 |
| .3 | Nothing stored on stop; account on pass; state on visit | MOM 2026-10-26 §3 L69; MOM 2026-10-29 §5; PRD §6.3 L337 |

## Story: EPIC-ELIG-US-002 — Eligibility hard stops
**Summary:** As a Visitor, I should be able to be stopped when I am physically in a restricted, blocked or unlicensed state, my date of birth shows I am under 18, or my sex at birth does not fit a sex-specific condition, so that I am only offered care that applies to me and is legal where I am.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ELIG-US-002.1 — Restricted or Blocked State
1. When the visitor's current state is on the configured restricted-state list, the visit stops immediately, before any clinical question or payment step.
2. The current restricted list is AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV. [Needs Clarification — updated list pending from Dr. Perez (A7)]
3. When the condition has an additional state block configured for it, a visitor in that state is stopped for that condition only.
4. A licensed home state does not override the current state: a visitor whose home is in a served state but who is currently in a restricted state is stopped.
5. The stop message names the visitor's actual state, not a fixed state name.
6. When the visitor's current state is not one the physician is licensed in, the visit stops as a hard stop.

#### AC-EPIC-ELIG-US-002.2 — Under 18
1. When the date of birth shows the visitor is under 18, the visit stops.
2. The message states that Ecura Health services are available to patients 18 years of age and older only and advises seeing a pediatrician or primary care physician.
3. [Needs Clarification — condition-specific age bands (e.g., ED 30 to 65) and whether they are checked from the date of birth]

#### AC-EPIC-ELIG-US-002.3 — Sex Does Not Fit the Condition
1. For UTI, yeast infection, bacterial vaginosis and erectile dysfunction, when the sex assigned at birth does not fit the condition, the visit stops.

#### AC-EPIC-ELIG-US-002.4 — Stop Behaviour
1. Any hard stop ends the visit, shows the referral page, and never collects payment.
2. No case is created and nothing reaches the physician queue.
3. [Needs Clarification — whether the "Change my answer" option shown in the design is allowed, since the stop is categorical]

#### AC-EPIC-ELIG-US-002.5 — Configurable Rules
1. An admin can change the restricted-state list, per-condition state rules and physician licence states without a code release, and the website applies the change to new eligibility checks.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Restricted states; per-condition blocks; current state wins; actual state in message | Req Summary L207-210; PRD §9.4 L598-603; MOM 2026-10-26 L51, L59; User decision 2026-11-03: unlicensed state = hard stop (supersedes Req Summary L285 queue alert) |
| .2 | 18+ via DOB; message | Req Summary L213; MOM 2026-11-02 §9; design/prototype age copy |
| .3 | Sex stop for 4 conditions | MOM 2026-10-26 L49, L54 |
| .4 | Stop = no charge, no case, referral page | Req Summary L109, L216; GOV-015 / BA-010 |
| .5 | Eligibility config | MOM 2026-10-29 §13 L251 |

## Story: EPIC-ELIG-US-003 — Confirm state on return
**Summary:** As a returning Patient, I should be able to confirm my current state each time I start a visit, without repeating my sex or age, so that I only re-answer what can change.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ELIG-US-003.1 — State Asked Every Visit
1. Each time a returning patient starts a new visit, the patient is asked which state they are physically in right now.
2. When that state is restricted or blocked for the chosen condition, the visit stops with the same hard-stop rules as EPIC-ELIG-US-002.
3. [Needs Clarification — what is stored when an existing patient is stopped on a return visit]

#### AC-EPIC-ELIG-US-003.2 — Sex and Age Not Repeated
1. A returning patient is not asked for date of birth or sex assigned at birth again.
2. Age eligibility (18+) is worked out from the stored date of birth.
3. [Needs Clarification — a returning patient whose sex was never asked who now chooses a sex-specific condition]

#### AC-EPIC-ELIG-US-003.3 — No Re-entry of Stored Information
1. A new visit started from the portal does not ask again for information already stored for the patient.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | State asked every visit | MOM 2026-10-29 §10 [00:30:00]; MOM 2026-11-02 L237 |
| .2 | DOB stored, sex/age not re-asked | MOM 2026-11-02 §9 [00:30:00] |
| .3 | No repeat of stored info | MOM 2026-10-29 §9 |

## Story: EPIC-WEB-US-008 — Open footer and legal pages
**Summary:** As a Visitor, I should be able to open the Privacy, Terms, HIPAA Notice, Physician Credentials and Contact pages from the footer, so that I understand how my information is used before I start.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-WEB-US-008.1 — Footer Links
1. The website footer shows links to Privacy, Terms, HIPAA Notice, Physician Credentials and Contact.
2. Each link opens its own page with content; no footer link leads to an empty anchor.
3. Physician Credentials opens the credentials page (EPIC-WEB-US-011).

#### AC-EPIC-WEB-US-008.2 — Legal Content
1. Privacy, Terms and HIPAA Notice pages show the legal text supplied by the client.
2. [Needs Clarification — legal text pending from Dr. Perez's lawyers (A20); legal entity name "Ecura Health LLC" vs "PLLC"]

#### AC-EPIC-WEB-US-008.3 — Contact Page
1. The Contact page shows the practice contact details.
2. [Needs Clarification — which contact details are shown]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Footer links | Dr. Perez requirement #2; design footer (GOV-002 Fail: empty anchors) |
| .2 | Legal text pending | MOM 2026-10-29 O11 / A6; MOM 2026-11-02 A20; PRP-003 |
| .3 | Contact page | No source for content |

## Story: EPIC-WEB-US-009 — Choose my visit type
**Summary:** As a Visitor or Patient, I should be able to choose a new visit, a prescription refill or a work or school note when I start, so that I enter the right flow for my need.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-WEB-US-009.1 — Visit Type Choice
1. Selecting Get Treatment Now shows three options: New Visit, Prescription Refill and Work or School Note.
2. New Visit lists the conditions, with the refill section and its chronic conditions shown at the bottom.
3. Prescription Refill opens the bridge refill conditions (EPIC-WEB-US-013).
4. Work or School Note opens the standalone work or school note visit.

#### AC-EPIC-WEB-US-009.2 — Refill Option Name
1. [Needs Clarification — new name for "Prescription Refill" pending (A27); "bridging" or "chronic condition refills" suggested]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Three options; refill section at bottom | MOM 2026-10-29 §3 L112 [00:05:00]; MOM 2026-11-02 §1 L115 [00:00:00]; MOM 2026-10-29 §11 |
| .2 | Rename pending | Dr. Perez requirement #1; MOM 2026-10-26 L129; A27 |

## Story: EPIC-REF-US-001 — See why I cannot be treated
**Summary:** As a Visitor, I should be able to see an on-screen referral page when a hard stop ends my visit, explaining why Ecura cannot help and what care to seek, so that I know where to go next.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-REF-US-001.1 — Referral Page Content
1. When a hard stop ends the visit, a referral page appears on screen at that moment.
2. The page states why Ecura cannot treat the visitor and what type of care to seek.
3. The page states plainly that no charge was made.
4. [Needs Clarification — care recommended for eligibility stops: 2026-10-29 call says primary care plus at least two urgent cares near the visitor; Questions Sheet R33 says eligibility exclusions should not automatically generate an urgent-care referral]

#### AC-EPIC-REF-US-001.2 — Nothing Stored
1. No file is generated, nothing is stored, no account or visit record exists and no email is sent.

#### AC-EPIC-REF-US-001.3 — Print
1. Printing the page from the browser gives a legible one-page document with Ecura identification, the date, the reason and the recommended level of care, with no navigation, buttons or background.

#### AC-EPIC-REF-US-001.4 — Nearby Care Locations
1. [Needs Clarification — source of nearby urgent care locations and what is shown when location access is denied (MOM 2026-11-02 O10)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Why + care to seek + no charge | Req Summary L150, L162; MOM 2026-10-29 §12 [00:40:00]; Questions Sheet R33 |
| .2 | On-screen only, nothing stored | Req Summary L150; MOM 2026-10-26 §3 |
| .3 | Print layout | Req Summary L159 |
| .4 | Nearby locations | MOM 2026-11-02 O10 |

## Story: EPIC-WEB-US-010 — Learn how Ecura works
**Summary:** As a Visitor, I should be able to read how Ecura works, how it compares with other care options and answers to common questions, so that I can decide whether it is right for me.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-WEB-US-010.1 — How It Works
1. The website shows the steps: select a condition, complete a brief intake, a physician reviews, pay only if approved.
2. [Needs Clarification — intake time shown: 1–3 minutes (prototype, 2026-10-26 call) vs 3–5 minutes (design); design says "no account needed" although an account is created at eligibility]

#### AC-EPIC-WEB-US-010.2 — Comparison With Other Care
1. The website compares Ecura with urgent care and with typical telemedicine.
2. [Needs Clarification — client approval of the comparison figures]

#### AC-EPIC-WEB-US-010.3 — Common Questions
1. The website shows a list of common questions; selecting a question shows its answer.
2. [Needs Clarification — client approval of the FAQ text, review-hours and states wording]

#### AC-EPIC-WEB-US-010.4 — Copy Rules
1. The word "cure" does not appear anywhere in website copy.
2. No copy claims in the present tense a service that is not yet offered.
3. No "Ask AI" feature is shown.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Process framing | Req Summary L223; MOM 2026-10-26 §1; PRP-001; BA-001 |
| .2 | Comparison | Prototypes / design only (PRP-007) |
| .3 | FAQ | Prototypes / design only |
| .4 | No "cure"; holding-out; Ask AI on hold | Req Summary L229-235 |

## Story: EPIC-WEB-US-011 — See physician credentials
**Summary:** As a Visitor, I should be able to see the physician's credentials and the states she is licensed in, so that I can trust who reviews my visit.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-WEB-US-011.1 — Physician Profile
1. The Physician Credentials page shows the physician's name, title, specialty and bio.
2. The page opens from the footer link Physician Credentials.

#### AC-EPIC-WEB-US-011.2 — Licensed States
1. The page lists the states the physician is licensed in, taken from the configured physician licence states; a change in that configuration appears on the page without a code release.
2. The page states: "Physician licensure does not indicate that Ecura Health currently offers services in every listed state."
3. [Needs Clarification — whether licence numbers, NPI, licence expiry dates and launch-state badges are shown]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Credentials page acknowledged by Erica | MOM 2026-10-29 [00:05:00]; design /physician-credentials |
| .2 | Licence states config; disclaimer; holding-out | MOM 2026-10-29 L251; PRD §9.4 L602; Req Summary L232; design |

## Story: EPIC-WEB-US-005 — View all available conditions [Covered]
**AC status:** Not written — covered by AC-EPIC-WEB-US-001.3. Sheet cell left blank.

## Story: EPIC-WEB-US-006 — View a condition page
**Summary:** As a Visitor, I should be able to view a condition page with who it is for, the price and the medications offered, without an account, intake or payment, so that I know what Ecura can prescribe before I commit.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-WEB-US-006.1 — Open Without Commitment
1. A visitor can open any live condition page without an account, without starting intake and without payment.

#### AC-EPIC-WEB-US-006.2 — Page Content
1. The condition page shows the condition name, description, typical symptoms, who it is for, the flat fee and that it is charged only if approved, the physician review time, and the medications available.
2. An info icon gives more information about the condition.
3. [Needs Clarification — source of "who it is for" text (CIF scope statements) and review-time wording]

#### AC-EPIC-WEB-US-006.3 — Medications Shown
1. The page lists the medications configured for that condition from Dr. Perez's CIF list; no controlled medications are listed.
2. The medication list is never placed behind a sign-up, intake or payment step.

#### AC-EPIC-WEB-US-006.4 — Start Visit
1. Selecting Start visit opens the eligibility check for that condition (EPIC-ELIG-US-001).

#### AC-EPIC-WEB-US-006.5 — Content Source
1. Condition page content comes from the admin condition catalogue, and clinical content matches the CIF.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | No account/intake/payment | PRD §5.3 L303; Req Summary L171 |
| .2 | Description, symptoms, price, who for, meds, review time, info icon | PRD §5.3; MOM 2026-10-26 L38; MOM 2026-10-29 L113 |
| .3 | CIF meds only; no controlled; never gated | Req Summary L171-185; MOM 2026-11-02 change #5 |
| .4 | Start visit → eligibility | MOM 2026-10-29 §3 |
| .5 | Catalogue + CIF | MOM 2026-10-29 L247; 00-START-HERE L89 |

## Story: EPIC-WEB-US-012 — View a category page
**Summary:** As a Visitor, I should be able to open a category and see its sub-categories and conditions, so that I can narrow down to the right condition.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-WEB-US-012.1 — Category Page
1. Opening a category shows its name, its sub-categories and the conditions in each sub-category.
2. Skin, Hair & Nails shows a two-level sub-group structure.
3. Selecting a condition opens its condition page.

#### AC-EPIC-WEB-US-012.2 — Configured Categories
1. Category and sub-category names are shown exactly as configured in the admin catalogue; categories are not merged for visual tidiness.
2. A change to categories or sub-categories in the admin catalogue appears on the website without a code release.
3. [Needs Clarification — final sub-category list per category and whether a category index page exists]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Tiles → sub-categories → conditions; two-level Skin, Hair & Nails | Req Summary L191 |
| .2 | Specific names; editable | Req Summary L197, L203; MOM 2026-10-29 L249 |

## Story: EPIC-WEB-US-013 — Find bridge refills
**Summary:** As a Visitor already on a chronic medication, I should be able to find the bridge refill section, so that I can request a short supply.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-WEB-US-013.1 — Refill Section
1. The bridge refill section is reachable from Get Treatment Now and lists Hypertension, Hyperlipidemia and Hypothyroidism.
2. Selecting a refill condition opens its refill page.

#### AC-EPIC-WEB-US-013.2 — Bridge Rules Shown
1. The section states that a refill is a time-limited bridge prescription for an existing diagnosis from another licensed physician and is not a transfer of care.
2. Before the questionnaire starts, the visitor sees the exclusions: Clonidine is not available because of rebound-hypertension risk; PCSK9 inhibitors are not offered (injection, usually needs prior authorization, best managed by a specialist).
3. [Needs Clarification — refill price ($49.99 vs $39.99), section name (A27) and the bridge supply length (Refill CIF offers 30, 60 or 90 days)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | 3 refill conditions; refill section in Get Treatment Now | Req Summary L73; MOM 2026-10-29 §9; MOM 2026-11-02 L115 |
| .2 | Bridge, not transfer of care; exclusions before questionnaire | Req Summary L70; MOM 2026-10-26 §6 L106-116; Refill CIF; GOV-008 |

## Story: EPIC-ELIG-US-006 — See I am eligible
**Summary:** As an eligible Visitor, I should be able to see what happens next, with my review ETA and payment note, so that I know to activate my account and finish my assessment.
**AC status:** Approved

### C. Acceptance Criteria
#### AC-EPIC-ELIG-US-006.1 — Eligible Confirmation
1. When the visitor passes every eligibility check, a screen confirms they are eligible for online care.

#### AC-EPIC-ELIG-US-006.2 — What Happens Next
1. The screen tells the visitor to check their email for the portal sign-in link and activation code.
2. The screen shows the next steps: sign in to the portal with the activation code and set a password, finish the assessment, then the physician reviews it.

#### AC-EPIC-ELIG-US-006.3 — Review Time
1. The screen shows the expected physician review time.
2. When the visit is started outside review hours, the visitor is warned that it is outside review hours and told the review time.
3. [Needs Clarification — exact review-time wording and the review hours]

#### AC-EPIC-ELIG-US-006.4 — Payment Note
1. The screen states that nothing is charged now and the visit fee is charged only if the physician approves.
2. [Needs Clarification — where the card is captured (MOM 2026-11-02 O3) and whether the fee shown changes by visit type]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1-.2 | Check email, activation code, portal assessment | MOM 2026-10-29 §5 [00:10:00]; MOM 2026-10-26 L201 |
| .3 | ETA; after-hours warning | MOM 2026-11-02 §8 L221; O8 |
| .4 | Charged only on approval | Questions Sheet R5; MOM 2026-11-02 O3 |

---

# Section: Account Management · Identity Verification · Location & Pharmacy Management · Consent & Acknowledgments

## Story: EPIC-AUTH-US-005 — Sign in and sign out
**Summary:** As a Patient, I should be able to sign in to the Patient Portal and sign out when I finish, so that my health information stays protected.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-AUTH-US-005.1 — Sign in with email and password
1. The sign-in page shows Email, Password and a Forgot password link (see EPIC-AUTH-US-006).
2. An activated patient who enters a correct email and password is taken to the page they requested, or to portal home.
3. A wrong email or password shows "Email or password is incorrect." and does not reveal which field was wrong.
4. A patient who has not activated the account sees "Activate your account using the code we emailed you." (see EPIC-WEB-US-004).
5. [Needs Clarification — the message texts "Email or password is incorrect." and "Activate your account using the code we emailed you." come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-AUTH-US-005.2 — Failed attempts and lockout
1. After 5 failed attempts the account is locked for 15 minutes with "Too many attempts. Try again in 15 minutes or reset your password."
2. During the lockout, sign-in with the correct password is refused.
3. [Needs Clarification — the 5-attempt / 15-minute lockout comes only from Thinkitive's SRS; confirm with Dr. Perez.]

#### AC-EPIC-AUTH-US-005.3 — Two-factor authentication
1. Two-factor authentication is mandatory for every patient; there is no setting to turn it off.
2. Sign-in is not completed until the correct two-factor code is entered.
3. [Needs Clarification — the two-factor method (SMS, email or app) and whether it is set up at account activation (MOM 10-29 O5, A22).]

#### AC-EPIC-AUTH-US-005.4 — Sign out
1. Log out is available from the portal account menu.
2. Signing out ends the session; pressing Back or opening a portal URL afterwards shows the sign-in page, not portal data.
3. Automatic sign-out after inactivity is covered by EPIC-AUTH-US-010.

### G. Traceability

| AC  | Rule                                                   | Source                                                                                                                                                                            |
| --- | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Email/password login; field set; redirect; error texts | Requirements Summary L245 ("Email/password login"); EMR Dev Spec §2 (email = login credential); SRS US-3.3 (labelled SRS); design finding SPEC-003 (no patient sign-in in design) |
| .2  | 5 failed attempts → 15-minute lock                     | SRS US-3.3 validations (Thinkitive only, no client source)                                                                                                                        |
| .3  | 2FA mandatory — user decision 2026-11-03                              | Requirements Summary L245 "optional two-factor"; SRS US-3.3/US-3.5 and NFR "patient 2FA optional"; MOM 2026-10-29 §10 [00:30:00], O5, A9; MOM 2026-11-02 A22 (carried forward)    |
| .4  | Sign-out clears session; Log out in account menu       | SRS US-3.3 AC; design capture-portal/portal_account.txt ("Log out", UI only)                                                                                                      |

## Story: EPIC-AUTH-US-006 — Via email if forgotten
**Summary:** As a Patient, I should be able to reset my password by email when I forget it, so that I can regain access to my account.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-AUTH-US-006.1 — Request a reset link
1. Forgot password on the sign-in page asks for the patient's email address.
2. After submit, the same confirmation message shows whether or not an account exists for that email.
3. A reset link is emailed only when an account exists for that email.
4. [Needs Clarification — exact confirmation message text; no source gives it.]

#### AC-EPIC-AUTH-US-006.2 — Set a new password from the link
1. The link opens a set-new-password screen with new and confirm password fields.
2. The new password must meet the same rules as EPIC-WEB-US-004 ("Your password must have at least 8 characters, including a capital letter, a number and a symbol."); a mismatch shows "Passwords don't match."
3. After a successful reset the patient can sign in with the new password and the old password no longer works.
4. [Needs Clarification — the password rule and "Passwords don't match." come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-AUTH-US-006.3 — Link expiry and single use
1. The reset link is valid for 60 minutes.
2. An expired link shows "This link has expired. Request a new one."
3. A link that has already been used cannot be used again.
4. [Needs Clarification — the 60-minute link validity and the expired-link message come from the Thinkitive SRS only; confirm with Dr. Perez]

### G. Traceability

| AC  | Rule                                                      | Source                                                                                                                                |
| --- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Email reset; same message whether or not the email exists | SRS US-3.4 (labelled SRS); story sourceRef SRS Phase 1 US-3.4 (outputs/user-stories-agent/2026-11-03-work-school-notes/baseline.json) |
| .2  | Password rules as activation                              | SRS US-3.2 / US-3.4                                                                                                                   |
| .3  | 60-minute link, single use, expired text                  | SRS US-3.4                                                                                                                            |

## Story: EPIC-AUTH-US-007 — Manage my profile
**Summary:** As a Patient, I should be able to update my address, mobile and email, and change my legal name or date of birth with ID re-verification, so that my records stay current.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-AUTH-US-007.1 — View and edit personal information
1. Account > Profile shows Legal name, Date of birth, Sex assigned at birth, Home address, Mobile phone and Email address.
2. The patient can edit home address and mobile phone and save them; field rules match account creation (ZIP 5 digits; invalid address shows "Enter a valid US address.").
3. [Needs Clarification — whether sex assigned at birth can be edited by the patient; no source covers it.]
4. [Needs Clarification — whether saved changes apply only to the next visit or also to an open visit (design copy says "Changes apply to your next visit.").]
5. [Needs Clarification — the 5-digit ZIP rule and "Enter a valid US address." come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-AUTH-US-007.2 — Change email
1. A new email address is saved only after the patient enters a code sent to it.
2. A new email that already belongs to another account is refused with "An account with this email already exists. Sign in instead."
3. After the change, sign-in uses the new email.
4. [Needs Clarification — the duplicate-email message come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-AUTH-US-007.3 — Change legal name or date of birth
1. Changing legal name or date of birth marks the patient's ID for re-verification.
2. On the next visit the patient is asked for ID and selfie again (see EPIC-IDV-US-001), and the Physician cannot approve until the ID is verified.
3. [Needs Clarification — what happens when the new date of birth gives an age under 18, and whether a DOB change must also update the eligibility result stored from the website (MOM 11-02 O4).]

#### AC-EPIC-AUTH-US-007.4 — Audit
1. Every profile change is recorded in the audit trail with the old value, new value, user and time.

### G. Traceability

| AC  | Rule                                        | Source                                                                                                                                                                                   |
| --- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Profile editable in Account                 | MOM 2026-10-29 §10 [00:30:00] ("profile (editable)"); design capture-portal/portal_account.txt (field labels, UI only); SRS US-8.9 "Same field rules as US-3.1"; SRS US-3.1 address rule |
| .2  | Email change verified by code; unique email | SRS US-8.9; SRS US-3.1 email rule; story note "email change verified by code" (2026-11-02-review/updated-baseline.json)                                                                  |
| .3  | Name/DOB change → ID re-verification        | SRS US-8.9; EMR Dev Spec §6.5 ("Government-issued ID must be verified before any prescription is issued"); MOM 2026-11-02 §9 [00:30:00] and O4 (DOB stored)                              |
| .4  | Changes logged                              | SRS US-8.9 AC; MOM 2026-11-02 §7 [00:20:00] (audit log categories incl. record access)                                                                                                   |

## Story: EPIC-AUTH-US-010 — Sign out after inactivity
**Summary:** As a Patient, I should be able to be signed out automatically after a period of inactivity, so that no one else can see my health information on a shared device.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-AUTH-US-010.1 — Idle timeout
1. A patient session with no activity for 2 hours ends automatically.
2. After the timeout, any portal action or page refresh shows the sign-in page and no portal data.
3. After signing in again, the patient returns to the page they were on (see EPIC-AUTH-US-005).

#### AC-EPIC-AUTH-US-010.2 — Unsaved visit progress
1. [Needs Clarification — whether a warning is shown before the timeout and whether the patient can extend the session; no source covers it.]
2. [Needs Clarification — whether answers entered in an unfinished visit are kept when the session times out (see EPIC-PORTAL-US-013).]

### G. Traceability

| AC  | Rule                                             | Source                                                                                                                                                                                   |
| --- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Patient session ends after 2 hours of inactivity | EMR Dev Spec §7.1 (digests/emr-dev-spec.md L183 "patient 2 hours"); SRS US-3.3 AC, US-8.11, NFR "session timeout 2 h patient"; story sourceRef (2026-11-02-review/updated-baseline.json) |
| .2  | Warning / unsaved work not specified             | No source; physician timeout is EPIC-AUTH-US-011                                                                                                                                         |

## Story: EPIC-AUTH-US-014 — Change Password
**Summary:** As a Patient, I should be able to change my password from my account page, so that I can keep my account secure.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-AUTH-US-014.1 — Change password from Sign-in & security
1. Account > Sign-in & security offers a Change password action.
2. The new password must meet the rules in EPIC-WEB-US-004; a mismatch between new and confirm password shows "Passwords don't match."
3. After a successful change the patient can sign in only with the new password.
4. [Needs Clarification — whether the current password (or a 2FA code) must be entered before the change, and whether other signed-in sessions are ended.]
5. [Needs Clarification — "Passwords don't match." come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-AUTH-US-014.2 — Forgotten current password
1. A patient who does not know the current password uses Forgot password (EPIC-AUTH-US-006).

### G. Traceability

| AC  | Rule                                      | Source                                                                                                                                                                                 |
| --- | ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Password change stays in account settings | MOM 2026-10-29 §10 [00:30:00] ("Password changes stay in settings"); design /portal/account "Sign-in & security", "Password · Change" (UI only); SRS US-8.11 and US-3.2 password rules |
| .2  | Reset is a separate story                 | Story note "Forgot-password reset is EPIC-AUTH-US-006" (2026-11-02-review/updated-baseline.json)                                                                                       |

## Story: EPIC-WEB-US-004 — Activate my account
**Summary:** As a new Patient, I should be able to enter the code emailed to me and set a password, so that I can access my portal and go straight to my questionnaire.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-WEB-US-004.1 — Activation email
1. After the account is created (EPIC-AUTH-US-015), the patient receives an email with a portal sign-in link and a 6-digit activation code.
2. The eligible screen tells the patient to check their email (see EPIC-ELIG-US-006).

#### AC-EPIC-WEB-US-004.2 — Verify the code
1. The code screen reads "Enter the 6-digit code we sent to your email" with Verify code and Resend code (see EPIC-AUTH-US-016).
2. A correct, unexpired code opens the password step.
3. A wrong code shows "That code isn't right. Check your email and try again."
4. After 5 wrong attempts the code is locked for 15 minutes.
5. [Needs Clarification — the 6-digit code, the wrong-code message and the 5-attempt / 15-minute lock come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-WEB-US-004.3 — Set password
1. The password screen has New password and Confirm password with show/hide and "Set password & continue".
2. A password must have at least 8 characters, a capital letter, a number and a symbol; otherwise "Your password must have at least 8 characters, including a capital letter, a number and a symbol." shows.
3. Mismatched entries show "Passwords don't match."
4. [Needs Clarification — the password rules and lockout come only from Thinkitive's SRS; confirm with Dr. Perez. Also confirm whether 2FA set-up happens at activation (MOM 10-29 O5, A22).]

#### AC-EPIC-WEB-US-004.4 — Straight to the questionnaire
1. After the password is set, the account status becomes Active and the patient is signed in.
2. The questionnaire for the condition chosen on the website opens in the portal without the patient selecting it again.

### G. Traceability

| AC  | Rule                                                           | Source                                                                                                                                                                                                                               |
| --- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| .1  | Email invite with link and activation code after website steps | MOM 2026-10-29 §5 [00:10:00] (accepted, subject to Erica's later review, §10 [00:30:00]); MOM 2026-10-26 §12 [01:10:00] (portal access at account creation); design intake_02_after-eligibility ("6-digit activation code", UI only) |
| .2  | 6-digit code; wrong-code text; 5 attempts → 15 min             | SRS US-3.2 (labelled SRS)                                                                                                                                                                                                            |
| .3  | Password screen and rules                                      | SRS US-3.2; design walk-uti/02_password.txt ("Create your password", "Set password & continue", UI only); MOM 2026-10-29 O5                                                                                                          |
| .4  | Active + signed in; questionnaire opens in portal              | MOM 2026-10-29 §5 [00:10:00] ("The UTI questionnaire then opens in the portal"); SRS US-3.2                                                                                                                                          |

## Story: EPIC-AUTH-US-015 — Create my account
**Summary:** As an eligible Visitor, I should be able to create my patient account with my date of birth and home address, so that I can continue my visit in the Patient Portal.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-AUTH-US-015.1 — Account only after all hard stops pass
1. The account is created only after the visitor passes every website hard stop (state, date of birth, sex where applicable — see EPIC-ELIG-US-001 / EPIC-ELIG-US-002).
2. A visitor who hits a hard stop has no account, no visit record and receives no email.
3. Portal access starts when the account is created.

#### AC-EPIC-AUTH-US-015.2 — Account details
1. Legal first name, legal last name, email and mobile entered at the eligibility check are carried over, not asked again.
2. The date of birth entered at the eligibility check is stored on the patient record and is not asked again.
3. An email that already has an account is refused with "An account with this email already exists. Sign in instead."
4. [Needs Clarification — the story and SRS take the home address at account creation; the 2026-10-29 call decided the home address is not asked before portal access and is collected before payment, after the visit is verified (EPIC-FUL-US-008). Which applies?]
5. [Needs Clarification — the duplicate-email message come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-AUTH-US-015.3 — Records created
1. On submit, a patient record and a user account with status Pending activation are created.
2. A visit in Draft status is created and linked to the patient and the chosen condition, with the current state stored on the visit.
3. The activation email is sent (see EPIC-WEB-US-004).

### G. Traceability

| AC  | Rule                                                                            | Source                                                                                                                                                                                                                                                                                    |
| --- | ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Hard stops on website before account; no data stored on hard stop               | MOM 2026-10-26 §2 [00:10:00], §3 [00:10:00], §12 [01:10:00]; Requirements Summary L247 ("no account or visit record exists"); SP/website-flow-evidence.md (EPIC-ELIG-US-001)                                                                                                              |
| .2  | Contact details carried over; DOB stored; email unique; address timing conflict | MOM 2026-11-02 §9 [00:30:00] (DOB stored); MOM 2026-10-29 §4 [00:10:00] decision (address before payment); MOM 2026-10-26 §12 [00:05:00] (earlier field list incl. home address); SRS US-3.1; story note "reverses the 29-Oct move. To confirm" (2026-11-02-review/updated-baseline.json) |
| .3  | Pending activation; Draft visit; state on visit                                 | SRS US-3.1; PRD §6.3 L337 ("state at the time of the visit is stored on the visit")                                                                                                                                                                                                       |

## Story: EPIC-AUTH-US-016 — Resend my activation code
**Summary:** As a new Patient, I should be able to request my activation email again and be told when my code has expired, so that I can reach my portal and finish my visit without calling the practice.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-AUTH-US-016.1 — Resend code
1. The code screen shows Resend code, enabled 30 seconds after the last code was sent.
2. Resend code sends a new activation email with a new 6-digit code.
3. [Needs Clarification — whether a resent code makes the earlier code invalid, and whether there is a limit on resends.]
4. [Needs Clarification — the 30-second resend delay (also open as DQ-44) come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-AUTH-US-016.2 — Expired code
1. An activation code expires 24 hours after it is sent.
2. Entering an expired code shows "This code has expired. Request a new one." and offers Resend code.
3. [Needs Clarification — the 24-hour code expiry and its message come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-AUTH-US-016.3 — Patient who left the flow
1. [Needs Clarification — how a patient who closed the page or lost the email reaches the code screen again (e.g. from Sign in by entering the email), and how a patient who typed a wrong email corrects it.]
2. [Needs Clarification — whether Staff can also resend the activation (Provider Portal EPIC-USR-US-004) and whether that sends the same email.]

### G. Traceability

| AC  | Rule                                               | Source                                                                                                               |
| --- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| .1  | Resend after 30 seconds                            | SRS US-3.2 (labelled SRS); story sourceRef DQ-44 (2026-11-03-work-school-notes/baseline.json)                        |
| .2  | Code valid 24 hours; expired-code text             | SRS US-3.1 (link valid 24 hours), US-3.2 validations                                                                 |
| .3  | Re-entry, wrong email and Staff resend not settled | Open question DQ-44 (outputs/discovery-prep/open-questions.md, via story sourceRef); Provider Portal EPIC-USR-US-004 |

## Story: EPIC-IDV-US-001 — Verify my identity
**Summary:** As a Patient, I should be able to upload the front and back of my government ID and a selfie, so that the Physician can verify who I am before prescribing.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-IDV-US-001.1 — When the ID step appears
1. The ID step opens only after the questionnaire passes screening; a patient referred at submit is never asked for ID or a selfie.
2. On a first visit, ID and selfie are both mandatory; the patient cannot continue to pharmacy without both.
3. [Needs Clarification — whether a standalone work or school note visit asks for ID and selfie: the 2026-10-29 call says identity/age verification is still required; the client work-note HTML has no ID upload.]
4. [Needs Clarification — Dr. Perez is still researching the verification method and may change ID + selfie (A32).]

#### AC-EPIC-IDV-US-001.2 — Capture ID front, ID back and selfie
1. The step shows "Federal telemedicine law requires identity verification before a prescription can be issued."
2. The patient can take a photo with the device camera or upload a file for ID front, ID back and selfie, each with instructions, and can retake or delete each one.
3. A missing item blocks Continue with "Upload the front and back of your ID and a selfie."
4. [Needs Clarification — the 2026-10-29 call describes ID front and selfie only; the story, SRS and design add ID back. Confirm ID back is required.]
5. [Needs Clarification — accepted file types and size (SRS: JPG, PNG, HEIC, max 10 MB; client prototypes: JPG, PNG, PDF, max 10 MB) and accepted ID types (SRS: driver's licence, passport, state ID; design: "Other reliable forms of ID are accepted").]
6. [Needs Clarification — the "Federal telemedicine law requires identity verification…" text is unverified (prototype digest L409) and needs compliance review; the upload instruction wording comes from the design/SRS]

#### AC-EPIC-IDV-US-001.3 — Physician verification
1. Uploaded ID and selfie appear on the Physician's case with status Pending.
2. The Physician cannot approve the visit or issue a prescription until the identity is marked Verified.
3. If the Physician marks it Doesn't match, the patient is asked for new photos.

#### AC-EPIC-IDV-US-001.4 — ID kept on file and reused
1. The verified ID stays on the patient record for pharmacy verification and cannot be deleted by the patient.
2. On later visits the ID step is skipped while a verified ID is on file and within the re-verification period.
3. [Needs Clarification — re-verification period: EMR Dev Spec says after 2 years; SRS assumes 12 months (Open Issue 22).]

### G. Traceability

| AC  | Rule                                                                               | Source                                                                                                                                                                                                                           |
| --- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | ID only after a pass; referred patients give no ID; ID + selfie both mandatory     | MOM 2026-10-26 §5 [00:15:00] KD8 ("it's not either an ID or a selfie"), O5, A13; MOM 2026-11-02 A32; MOM 2026-10-29 §11 [00:40:00] (work note still needs identity/age); digests/prototypes.md L22 (work note no ID); SRS Epic 5 |
| .2  | Upload or take photo, instructions, retake/delete; front/back conflict; file rules | MOM 2026-10-29 §5 [00:10:00 – 00:15:00] ("ID front… and a selfie, with instructions; retake and delete"); SRS US-5.2, US-5.1 file rules; digests/prototypes.md L748 (JPG/PNG/PDF 10MB); design walk-uti/17_step.txt (UI only)    |
| .3  | Rx only after ID verified                                                          | EMR Dev Spec §6.5 ("must be verified before any prescription is issued"); design finding SPEC-006; SRS US-5.2 AC                                                                                                                 |
| .4  | ID retained; re-verification period conflict                                       | Requirements Summary L245 ("retained on the patient record for pharmacy verification"); EMR Dev Spec §6.5 (2 years) and §7.2 (no direct deletion from UI); SRS US-5.2, Open Issue 22 (12 months)                                 |

## Story: EPIC-FUL-US-001 — Find a pharmacy
**Summary:** As a Patient, I should be able to see a list and map of pharmacies near my current location, or my home address when location is not available, and search by name, ZIP or another address, so that I can use the pharmacy I want.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-FUL-US-001.1 — Nearby pharmacies by current location
1. The pharmacy step lists pharmacies registered with ScriptSure near the patient's current device location, shown as a list and on a map.
2. Results are not filtered to partner pharmacies; there are no partner pharmacies.
3. Each result shows name, address and distance.
4. [Needs Clarification — exact search radius ("within like… 5 10 mile radius" on 11-02) and the result sort order.]

#### AC-EPIC-FUL-US-001.2 — Location not available
1. If geolocation is denied or unavailable, the list uses the patient's home address.
2. [Needs Clarification — the home address is collected before payment (EPIC-FUL-US-008); if that screen comes after the pharmacy step, a first-visit patient who denies location has no home address yet. Confirm the screen order and the fallback.]

#### AC-EPIC-FUL-US-001.3 — Search another area
1. The patient can search by pharmacy name, ZIP code or a different address, and the list and map refresh for that search.
2. A search with no results shows "No pharmacies found. Try another ZIP code."
3. [Needs Clarification — "No pharmacies found. Try another ZIP code." come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-FUL-US-001.4 — Select one pharmacy
1. Continue is blocked until a pharmacy is chosen, with "Choose a pharmacy for your prescription."
2. Exactly one pharmacy is saved per visit, and it appears on the Physician's case and on the prescription.
3. Mail-order pharmacies are covered by EPIC-FUL-US-009; saving as preferred by EPIC-FUL-US-003.
4. [Needs Clarification — whether the Physician is flagged when the pharmacy is in a different state from the patient's current state (SRS), and whether a pharmacy in a state the physician cannot prescribe into is blocked.]
5. [Needs Clarification — "Choose a pharmacy for your prescription." come from the Thinkitive SRS only; confirm with Dr. Perez]

### G. Traceability

| AC  | Rule                                                                                         | Source                                                                                                                                                                                                                                               |
| --- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | ScriptSure-registered pharmacies near current location; unfiltered; no partners; ~5–10 miles | MOM 2026-11-02 §11 [00:35:00 – 00:40:00] decisions 15; MOM 2026-10-29 §12 [01:00:00 – 01:05:00] decision 17                                                                                                                                          |
| .2  | Home-address fallback; address timing                                                        | MOM 2026-11-02 §11 [00:35:00] ("fall back on… their home address"); MOM 2026-10-29 §4 [00:10:00]; MOM 2026-11-02 O3 / A18                                                                                                                            |
| .3  | Different address refreshes list; search by location or ZIP                                  | MOM 2026-11-02 §11 [00:35:00] (Pranali: "option to enter a different address, which refreshes the list"); Feature MOM e-prescribing 2026-09-04 [00:03:33] ("search based on their location or zip code"); SRS US-5.3 (name/ZIP/address, error texts) |
| .4  | One pharmacy per visit; pharmacy state flag                                                  | SRS US-5.3; MOM 2026-10-26 §1 [00:05:00] ("pharmacy geolocation check will be added later"); Feature MOM e-prescribing 2026-08-23 [00:30:24] ("pharmacy must be in a location Erica can send to")                                                    |

## Story: EPIC-FUL-US-003 — Save
**Summary:** As a Patient, I should be able to save a preferred pharmacy for future visits, so that I do not choose it again each time.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-FUL-US-003.1 — Save during the visit
1. The pharmacy step offers "Save as my preferred pharmacy".
2. When ticked, the chosen pharmacy is stored on the patient record as the preferred pharmacy.
3. [Needs Clarification — whether the pharmacy is saved as preferred when the option is not ticked (e.g. on a first visit).]

#### AC-EPIC-FUL-US-003.2 — Reuse on later visits
1. On a later visit the preferred pharmacy is preselected on the pharmacy step and the patient can keep it or choose another (EPIC-FUL-US-001).

#### AC-EPIC-FUL-US-003.3 — Change preferred pharmacy in Account
1. Account > Pharmacy shows the preferred pharmacy and lets the patient change it.
2. Changing the preferred pharmacy in Account does not change the pharmacy on a visit already submitted (see EPIC-FUL-US-004).

### G. Traceability

| AC  | Rule                               | Source                                                                                                                                                                 |
| --- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | "Save as my preferred pharmacy"    | SRS US-5.3 (labelled SRS); story sourceRef SRS US-8.10; design walk-uti/25_pharm-list.txt (UI only); EMR Dev Spec §2 (pharmacy name, address, NCPDP stored on patient) |
| .2  | Preselected for returning patients | SRS US-5.3                                                                                                                                                             |
| .3  | Account pharmacy changes           | MOM 2026-10-29 §10 [00:30:00] ("pharmacy changes" in Account); SRS US-8.10; MOM 2026-11-02 §5 [00:15:00] (visit pharmacy change rule)                                  |

## Story: EPIC-FUL-US-004 — Change my selected pharmacy
**Summary:** As a Patient, I should be able to change my pharmacy until the Physician approves my visit, so that my prescription goes to the right place.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-FUL-US-004.1 — Change before the prescription is sent
1. While the visit is waiting and the prescription has not been sent, the open visit offers a pharmacy change.
2. [Needs Clarification — the SRS and design make this a self-service change until approval ("You can change your pharmacy until your physician approves."); the 2026-11-02 decision makes it a patient request in the portal that Dr. Perez honours before she submits the prescription; on 2026-10-29 Erica said patients "would have to send a message". Confirm self-service change vs request.]
3. The new pharmacy replaces the old one on the visit and on the Physician's case, and the change is logged in the visit activity.

#### AC-EPIC-FUL-US-004.2 — After the prescription is sent
1. Once the prescription has been sent to the pharmacy, the change option is no longer shown.
2. The patient is told to ask the pharmacy to transfer the prescription, and can send a "Change pharmacy" message (no auto-reply; Dr. Perez answers).
3. The patient cannot print or download the prescription to take to another pharmacy.

### G. Traceability

| AC  | Rule                                                                         | Source                                                                                                                                                                                                                    |
| --- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Change before submission; self-service vs request conflict                   | MOM 2026-11-02 §5 [00:15:00] decision 9; 2026-10-29 Discovery Call transcript L215 [00:15:00]; SRS US-5.6, US-5.3 note; design walk-uti/25_pharm-list.txt (UI only); story note (2026-11-02-review/updated-baseline.json) |
| .2  | After submission → pharmacy transfer; no printable Rx; Change pharmacy topic | MOM 2026-11-02 §5 [00:15:00] (decisions "no print", "afterwards the patient contacts the pharmacy for a transfer"); MOM 2026-10-26 §11 [01:20:00] (change pharmacy topic, no auto-reply); SRS US-5.6 AC                   |

## Story: EPIC-FUL-US-008 — Provide my home address
**Summary:** As a Patient, I should be able to enter my home address before I save my card, so that my record is complete without slowing the start of my visit.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-FUL-US-008.1 — When the address is asked
1. The home address is not asked on the website or before portal access.
2. A first-visit patient enters the home address after the visit is verified and before the card step (EPIC-PAY-US-005).
3. [Needs Clarification — "after the visit is verified" is not defined (screening pass or ID verification), and the exact screen order is open (MOM 11-02 O3). EPIC-AUTH-US-015 / SRS instead take the address at account creation.]

#### AC-EPIC-FUL-US-008.2 — Address fields and validation
1. Fields are street, apartment (optional), city, state and ZIP.
2. Street, city and ZIP are required and ZIP must be 5 digits; otherwise "Enter a valid US address." shows.
3. The address is saved on the patient record and shown in Account > Profile (EPIC-AUTH-US-007).
4. [Needs Clarification — the 5-digit ZIP rule and message come from the Thinkitive SRS and design only; confirm with Dr. Perez]

#### AC-EPIC-FUL-US-008.3 — Address does not decide eligibility
1. The home address is not used for the state hard stop; eligibility uses the state the patient is in now.
2. The home address is used as the pharmacy-search fallback when location is not available (EPIC-FUL-US-001).
3. [Needs Clarification — whether returning patients with an address on file skip this step or confirm it.]

### G. Traceability

| AC  | Rule                                                                       | Source                                                                                                                              |
| --- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Not before portal access; before payment after verification                | MOM 2026-10-29 §4 [00:05:00 – 00:10:00] decision 4, §10 [00:30:00]; MOM 2026-11-02 A18 (carried forward), O3; SRS US-3.1 (conflict) |
| .2  | Address fields; ZIP rule; error text                                       | SRS US-3.1 entity and validations (labelled SRS); design capture-portal/portal_account.txt (UI only)                                |
| .3  | Current location, not home address, for eligibility; fallback for pharmacy | MOM 2026-10-26 §1 [00:05:00]; MOM 2026-10-29 §4 [00:05:00]; MOM 2026-11-02 §11 [00:35:00]                                           |

## Story: EPIC-FUL-US-009 — Use a mail-order pharmacy
**Summary:** As a Patient, I should be able to choose a mail-order pharmacy instead of a nearby one, so that I can receive my medication without visiting a store.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-FUL-US-009.1 — Choose mail order
1. The pharmacy step offers "Or use a mail-order pharmacy" with a list of mail-order pharmacies.
2. The mail-order list is shown whatever the patient's location, including when location is denied.
3. Choosing a mail-order pharmacy replaces any nearby pharmacy selection; only one pharmacy is saved per visit.
4. [Needs Clarification — the final mail-order list and its source: the SRS and client prototypes list Express Scripts, Optum Rx, CVS Caremark and Amazon Pharmacy; confirm these are ScriptSure-registered and approved by Dr. Perez.]

#### AC-EPIC-FUL-US-009.2 — Downstream
1. The chosen mail-order pharmacy appears on the Physician's case and the prescription, and can be saved as preferred (EPIC-FUL-US-003).
2. [Needs Clarification — which address the mail-order pharmacy ships to (home address or another), and whether the patient enters it.]

### G. Traceability

| AC  | Rule                                               | Source                                                                                                                                                                                                                                                                  |
| --- | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Mail order offered; independent of location; list  | MOM 2026-10-29 §5 [00:10:00] ("picks a pharmacy or uses a mail-order pharmacy"); MOM 2026-11-02 §11 [00:40:00] decision ("mail-order offered regardless of location"); SRS US-5.3 item 2; digests/prototypes.md L485, L759; design walk-uti/25_pharm-list.txt (UI only) |
| .2  | One pharmacy on case and Rx; delivery address open | SRS US-5.3 AC; no source for delivery address                                                                                                                                                                                                                           |

## Story: EPIC-FUL-US-005 — Review and consent to telemedicine treatment
**Summary:** As a Patient, I should be able to read and accept the required consents before I submit my questionnaire, so that I understand the terms of asynchronous care.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-FUL-US-005.1 — Placement
1. [Needs Clarification — placement conflicts: the story and SRS (citing a 28-Oct email from Dr. Perez) put consents before "Submit questionnaire"; the 2026-10-29 call put them "right before the payment"; the 2026-10-26 order was ID + selfie → pharmacy → payment → confirmation checkboxes → submit visit.]
2. The submit button on the consent step is disabled until every required statement is ticked; trying to continue shows "Please agree to the required statements to continue."
3. [Needs Clarification — "Please agree to the required statements to continue." come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-FUL-US-005.2 — Required statements
1. Under "Please confirm before submitting" the patient must tick all of: "I confirm my answers are accurate"; "I understand this is not for emergency care"; "I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older."; "I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings."; "I understand my clinician may adjust my treatment".
2. Each legal consent (e.g. payment policy, condition forms) is a checkbox with a link that opens the form for reading.
3. [Needs Clarification — the legal consent forms are pending from Dr. Perez's lawyers (A20); placeholders are used until they arrive. Confirm the final list, wording and whether a single agree-to-all control is allowed (10-26 stepper) when the CIF says "Required to select all".]
4. [Needs Clarification — the prior-authorization policy must be disclosed ("Our patients are informed of this policy at registration"); confirm its wording and that it belongs on this step.]

#### AC-EPIC-FUL-US-005.3 — SMS consent
1. An optional SMS consent asks whether the patient wants texts; it is unticked by default.
2. No SMS is sent to a patient who has not given SMS consent; email notices are still sent.
3. Changing SMS consent later is covered by EPIC-NOTIF-US-006.
4. [Needs Clarification — where the optional SMS consent is collected (consent step here; unknown in EPIC-NOTIF-US-006)]

#### AC-EPIC-FUL-US-005.4 — Consent record
1. Each accepted consent is stored with its document version, date and time.
2. Accepted consents appear in Account > Consents (EPIC-PORTAL-US-009).

### G. Traceability

| AC  | Rule                                                                | Source                                                                                                                                                                                                                             |
| --- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Placement conflict; required before continuing                      | SRS US-4.5 ("Per Dr. Perez (28 Oct email)"; the email itself was not seen); MOM 2026-10-29 §8 [00:20:00] decision 8; MOM 2026-10-26 §5 [00:15:00]; design finding BA-020                                                           |
| .2  | CIF confirmation statements; checkbox links to forms; forms pending | CIF Library common elements "Confirmation" (digests/cif-library.md L236-241); MOM 2026-10-29 §8 [00:20:00]; MOM 2026-11-02 A20; MOM 2026-10-26 §10 [00:50:00] ("agree-to-all"); Pharmacy Toolkit Doc 1 (PA policy at registration) |
| .3  | SMS consent default FALSE; texts only with consent                  | EMR Dev Spec §2 sms_consent ("must be TRUE before any SMS is sent"); MOM 2026-10-29 §10 [00:30:00] ("one consent question asks whether they want texts"); design findings SPEC-041, PRI-012                                        |
| .4  | Version, date and time stored; Account > Consents                   | SRS US-4.5 entities and AC; MOM 2026-10-29 §8 [00:30:00] (account Consent section)                                                                                                                                                 |

## Story: EPIC-FUL-US-006 — Review and submit my visit
**Summary:** As a Patient, I should be able to review my condition, treatment preference, pharmacy, card and price and submit my visit, so that it reaches the Physician.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-FUL-US-006.1 — Review summary
1. Before submit, the patient sees the condition, treatment preference (chosen medication or "let my physician choose"), pharmacy, card (last 4 digits only) and price.
2. The price shows the visit price for the visit type ($39.99 for a new visit), charged only if the Physician approves; when a work or school note add-on is chosen, its charge is added to the total shown (EPIC-INTAKE-US-011).
3. Health answers cannot be edited here once the questionnaire was submitted.
4. [Needs Clarification — whether the patient can go back from the review to change pharmacy or card, and the final screen order (card capture point, MOM 11-02 O3).]
5. [Needs Clarification — refill visit price: $49.99 in the Requirements Summary vs $39.99 in the Dev Spec and design]

#### AC-EPIC-FUL-US-006.2 — Submit the visit
1. Submit is blocked while any earlier step is unfinished, with a message naming the unfinished step
2. On submit the visit appears in the Physician's queue straight away and the card is not charged.
3. The patient sees the submission confirmation (EPIC-PORTAL-US-008); its wording never says the visit is "accepted" or "approved".
4. The patient can message about the visit from submission onward (Structured Messaging stories).
5. [Needs Clarification — the blocking-message wording and the step names come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-FUL-US-006.3 — Submission email
1. A visit submitted during review hours triggers template B1 ("We've received your visit for {condition_name}. A board-certified physician will review it, typically within 2 hours.").
2. A visit submitted outside review hours triggers A2, and on a closed day A3 (see EPIC-INTAKE-US-019).
3. [Needs Clarification — review hours days are not confirmed (7am to 1am ET; MOM 11-02 O8).]

### G. Traceability

| AC  | Rule                                                                    | Source                                                                                                                                                                                                                                                                          |
| --- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Summary items; $39.99 on approval only; add-on in total; answers locked | Questions Sheet R5; MOM 2026-11-02 §6 [00:15:00] (total updates, example $54.99); MOM 2026-10-29 §11 [00:35:00] (add-on added to visit price); SRS US-5.5, US-4.6 ("cannot edit answers after submit"); story note (2026-11-02-review/updated-baseline.json); MOM 2026-11-02 O3 |
| .2  | Submit places visit in queue; no charge; messaging from submission      | MOM 2026-10-26 §5 [00:15:00] (order → submit visit, Erica "Correct"); MOM 2026-10-29 §5 (card saved, not charged), §7 [00:15:00] (messaging after payment + questionnaire); SRS US-5.5                                                                                          |
| .3  | B1 / A2 / A3 templates                                                  | Ecura Health — New Auto-Response Templates (27-Oct, Dr. Perez) p1-p4 (A2, A3, B1); MOM 2026-11-02 O8                                                                                                                                                                            |

---

# Section: Condition Selection & Assessment

## Story: EPIC-INTAKE-US-001 — Condition-specific questionnaire
**Summary:** As a Patient, I should be able to complete a condition-specific questionnaire covering my symptoms, how long I have had them and my relevant medical history, so that the Physician gets the information my condition needs.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-001.1 — Questionnaire loads for the selected condition
1. After the website hard stops are passed and the account is activated, the clinical questionnaire for the condition the patient selected opens in the patient portal.
2. The questions, answer options and order match that condition's published CIF (condition intake form); a different condition shows a different questionnaire.
3. Questions that only apply to certain answers (for example the pregnancy question only after "Female" sex at birth) are shown only when that answer is given.
4. [Needs Clarification — the CIF Library is being updated by Dr. Perez (A6, 11-02); which CIF version is loaded at launch, and is the version stored on the visit?]

#### AC-EPIC-INTAKE-US-001.2 — Answering questions
1. Symptom and history questions are answered by selecting from listed options (single or multiple select as set in the CIF), not by free typing, except where the CIF asks for free text (for example allergies and current medications).
2. The questionnaire has its own progress bar, and the top progress bar and step count change with the selected condition.
3. The patient cannot continue past a required question without answering it.
4. [Needs Clarification — the SRS adds "Question n of N", answers saved on Continue, resume at the last unanswered question and "None of the above" clearing other choices; are these confirmed?]

#### AC-EPIC-INTAKE-US-001.3 — Flags stay hidden while answering
1. No screen, message or count during the questionnaire tells the patient that an answer is a red or yellow flag; the patient continues to the end of the form (except the emergency screen in EPIC-INTAKE-US-003, if it is kept).
2. Every answer and any flag it raises are stored on the visit for the Physician (red-flag answers highlighted in red, yellow in yellow) — outcome at submit is EPIC-INTAKE-US-013.
3. [Needs Clarification — the CIF Library legend says a Hard Stop answer "must terminate" the questionnaire immediately, but Dr. Perez (08-23, 10-26, Questions Sheet Referral note) moved clinical disqualifiers to a referral at submit and kept only state, age and sex as hard stops; confirm no CIF answer ends the questionnaire mid-form (emergency answers: EPIC-INTAKE-US-003).]

#### AC-EPIC-INTAKE-US-001.4 — Returning patient
1. A returning patient sees their previously provided allergy and current-medication information to review and update, with the CIF wording "(For returning patients: Please review and update your previously provided … information as needed.)"
2. [Needs Clarification — the shorter follow-up questionnaire for returning acute patients is not yet designed by Dr. Perez (10-26 O6, 11-02 A32); until then, do returning patients answer the full CIF again?]

### G. Traceability

| AC  | Rule                                                                                             | Source                                                                                                                                                                                      |
| --- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Questionnaire per condition from client's CIF; runs in portal after account creation             | MOM 2026-08-18 [00:01:54]; MOM 2026-10-26 §12 [01:10:00], §13 [01:10:00]; MOM 2026-10-29 §5 [00:10:00]; CIF Library digest "Common elements" (sex → pregnancy follow-up); MOM 2026-11-02 A6 |
| .2  | Patients select symptoms rather than type; per-condition progress bars                           | MOM-FEATURE-questionnaire-hard-stops-red-flags 2026-08-18 [00:06:07]; MOM 2026-11-02 §1 [00:00:00]; CIF Library digest legend/answer types; SRS US-4.1 (detail only)                        |
| .3  | Red flags hidden, patient finishes form; answers highlighted for provider; hard stop vs red flag | MOM 2026-10-26 §4 [00:10:00–00:15:00]; MOM 2026-08-23 [00:07:48], [00:38:16]; Questions Sheet R33 (Referral Flow Clarification); CIF Library digest Legend p3                               |
| .4  | Returning-patient review wording; follow-up questions pending                                    | CIF Library digest cross-condition finding 6; MOM 2026-10-26 §7 [00:30:00], O6; MOM 2026-11-02 A32                                                                                          |

## Story: EPIC-INTAKE-US-003 — Indicate emergency care
**Summary:** As a Patient, I should be able to see an emergency (call 911) screen when an answer indicates I need emergency care, so that I seek urgent help immediately.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-003.1 — When the emergency screen is shown
1. [Needs Clarification — Dr. Perez (10-26) wants every red-flag answer hidden until submit, and the Questions Sheet puts Emergency-level red flags in the In-Person Care Recommendation at submit ("including calling 911 when appropriate"); the client HTML prototypes, PRD (HTN "911 screen above 180/110") and Refill CIF ("Escalate / 911") show a 911 screen mid-questionnaire. Is a mid-questionnaire 911 screen wanted, and only for which answers? (Discussion Point 4; SRS Open Issue 9). These AC apply only if it is.]
2. The screen is shown only for answers configured as emergency-level; answers at Urgent Care level, yellow flags and other red flags never show it.
3. [Needs Clarification — which answers are emergency-level per condition; the Questions Sheet examples marked "Emergency — call 911" are allergy tongue/throat swelling or difficulty breathing, heartburn chest pressure with sweating, shortness of breath or fainting, and sudden thunderclap headache or new focal neurological deficit; the Refill CIF marks HTN chest pain "Escalate / 911".]

#### AC-EPIC-INTAKE-US-003.2 — Emergency screen content and action
1. The screen tells the patient to call 911 or go to the nearest emergency room and gives a "Call 911" action that starts a phone call to 911 on a phone.
2. The screen does not offer a way to continue the questionnaire.
3. [Needs Clarification — exact screen wording; the client prototypes use "Please seek emergency care now" / "Call 911 or go to your nearest emergency room immediately." (HTN), but no written client text is approved for all conditions.]
4. [Needs Clarification — applies only if the mid-form emergency screen is kept (Discussion Point 4; see AC-EPIC-INTAKE-US-003.1)]

#### AC-EPIC-INTAKE-US-003.3 — Visit outcome after an emergency screen
1. The patient is not charged, and no ID, pharmacy or payment step is shown.
2. The answers, the emergency trigger and the disposition are kept on the visit for the Physician and are not shown to the patient.
3. [Needs Clarification — does the visit end at the emergency screen, or does the patient still reach the In-Person Care Recommendation (EPIC-REF-US-003) with the Emergency level?]
4. [Needs Clarification — applies only if the mid-form emergency screen is kept (Discussion Point 4; see AC-EPIC-INTAKE-US-003.1)]

### G. Traceability

| AC  | Rule                                                                     | Source                                                                                                                                                                                                                             |
| --- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Red flags hidden until submit vs mid-form 911 screen; emergency triggers | MOM 2026-10-26 §4 [00:10:00]; Questions Sheet R33 (Referral Flow Clarification + urgency table); Refill CIF Form 1 §2; PRD §6.7 REFILL VISITS L414; prototypes digest HTN hard stops; Discussion Point 4; SRS US-4.8, Open Issue 9 |
| .2  | 911 action and wording (prototype only)                                  | prototypes digest ecura-htn-questionnaire.html (tel:911, L311-313); Req Summary L266 (911 screen, messaging context)                                                                                                               |
| .3  | Not charged; triggers retained internally, hidden from patient           | Questions Sheet R33 ("retain the original questionnaire responses, triggered red flags, and disposition internally"; "should not be charged"); MOM 2026-11-02 §9 [00:25:00]                                                        |

## Story: EPIC-INTAKE-US-006 — Select my refill medication
**Summary:** As a Patient, I should be able to confirm my diagnosis and pick my current medication, dose and frequency from lists during a bridge refill visit for hypertension, hyperlipidemia or hypothyroidism, so that I do not have to type them.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-006.1 — Refill conditions and exclusions shown first
1. The refill visit is offered only for hypertension, hyperlipidemia and hypothyroidism.
2. Before the refill questionnaire starts, the patient sees the medications that are not available: clonidine (rebound-hypertension risk) for hypertension and PCSK9 inhibitors (injection, usually prior authorization, best managed by a specialist) for hyperlipidemia.
3. [Needs Clarification — the SRS also excludes methimazole/PTU for hypothyroidism; no client source states this. Confirm.]

#### AC-EPIC-INTAKE-US-006.2 — Confirm the existing diagnosis
1. The patient is asked whether the condition has been diagnosed by a licensed physician (for example "Has hypertension been diagnosed by a licensed physician?").
2. [Needs Clarification — what happens on "No": the client prototype hard-stops ("A new hypertension diagnosis requires a physical examination…"), the SRS assumes a silent red flag (Open Issue 8), and Dr. Perez's 10-26 refill rule says refill disqualifiers are red flags with a referral at the end.]

#### AC-EPIC-INTAKE-US-006.3 — Pick medication, dose and frequency from lists
1. Medication, dose and frequency are chosen from dropdowns; dose options depend on the selected medication.
2. Only medications in the dropdown can be refilled; excluded medications are not selectable.
3. The selection is shown to the Physician with the visit.
4. [Needs Clarification — the Refill CIF asks for the medication name and dose as free text ("Exact name as it appears on your prescription label"); the 10-26 call decided dropdowns per the client HTML. Confirm dropdowns replace the CIF free text.]
5. [Needs Clarification — the client HTN prototype has "Other (not listed)" with a custom dose; is it kept, and if chosen is it a red flag or the C2 "Medication not available for refill" message ("You have not been charged")?]

### G. Traceability

| AC  | Rule                                                                                                | Source                                                                                                                                                |
| --- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Refill conditions HTN/HLD/hypothyroidism; clonidine and PCSK9 exclusions shown before questionnaire | MOM 2026-10-26 §6 [00:25:00]; MOM 2026-10-29 §9 [00:25:00]; Req Summary L73; Refill CIF Form 1 intro; SRS US-6.2 (methimazole/PTU)                    |
| .2  | Existing diagnosis required; "No" handling conflicts                                                | Req Summary L70; prototypes digest HTN Step 2 and hard stops; MOM 2026-10-26 §6 [00:20:00]; SRS Open Issue 8                                          |
| .3  | Dropdowns; only listed medications refillable; CIF free text conflict                               | MOM 2026-10-26 §6 [00:25:00] (decision); Refill CIF Form 1 §3, Form 2 §2, Form 3 §3; prototypes digest HTN Step 3; New Auto-Response Templates PDF C2 |

## Story: EPIC-INTAKE-US-007 — Upload proof of current use
**Summary:** As a Patient, I should be able to upload three guided photos of my prescription label, so that the Physician can confirm I already take the medication.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-007.1 — Three guided label photos
1. The refill visit shows three photo slots for the prescription bottle label, each with its own label, instructions and example image, following the label design Dr. Perez accepted ("image one").
2. Together the photos must show the patient name, medication, dose, frequency (directions) and last-prescribed date.
3. [Needs Clarification — slot labels; the SRS (citing Dr. Perez's 29 Oct email, not available locally) uses 1 Patient name on label, 2 Dose and directions, 3 Last refill date; are the same labels used for hyperlipidemia and hypothyroidism (SRS Open Issue 7)?]

#### AC-EPIC-INTAKE-US-007.2 — Capture and upload
1. The patient can take each photo with the phone camera or upload a file, preview it, and retake or delete it.
2. [Needs Clarification — file rules; the PRD says JPEG or PNG up to 10 MB, minimum 1080 px, blur rejection; the SRS says JPG, PNG or HEIC up to 10 MB. Which apply?]

#### AC-EPIC-INTAKE-US-007.3 — Required to continue
1. The patient cannot continue the refill visit until all three photos are uploaded.
2. The photos are shown to the Physician with the patient's selected medication (EPIC-INTAKE-US-006).
3. [Needs Clarification — the client HTN prototype made the label photo optional ("Uploading a photo is strongly recommended…"); the SRS makes all three required. Confirm required.]

### G. Traceability

| AC  | Rule                                                                               | Source                                                                                |
| --- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| .1  | Proof of current use by label images, ~3 photos; label design "image one" accepted | MOM 2026-10-26 §6 [00:20:00]; MOM 2026-10-29 §13 [00:45:00]; SRS US-6.4, Open Issue 7 |
| .2  | Camera/upload, retake; file rules conflict                                         | SRS US-6.4, US-5.1; PRD §6.6 L366-367                                                 |
| .3  | Required vs optional                                                               | SRS US-6.4; prototypes digest HTN "Rx photo" warning (L229)                           |

## Story: EPIC-INTAKE-US-008 — Enter readings and labs
**Summary:** As a Patient, I should be able to give my recent readings and lab results during a refill visit, so that the Physician can judge whether a bridge is safe.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-008.1 — Hypertension blood pressure readings
1. A hypertension refill asks for two blood pressure readings (systolic/diastolic), each with the date and time taken, the second taken at least 1 minute after the first.
2. The instructions read "Please take your blood pressure at rest, seated, with your arm at heart level", and mention that many pharmacies have free machines.
3. The patient states where the reading was taken (Home blood pressure monitor, Pharmacy machine, Doctor's office, Other) and, for a home monitor, whether it has been calibrated or checked in the past year.
4. [Needs Clarification — numeric ranges, the "elevated" threshold and the "severely elevated" threshold; Dr. Perez (10-26) gave "very high (e.g., 200/150)" as a red flag with referral at the end; the PRD and client prototype use a 911 screen at 180/110; the SRS adds 150/95 = yellow. See EPIC-INTAKE-US-003.]

#### AC-EPIC-INTAKE-US-008.2 — Labs per condition
1. Hypertension: date of the most recent basic metabolic panel (BMP) or kidney function test, and whether results were described as normal (Yes — normal / No — abnormal or borderline / I have not had labs done in the past year / I don't know).
2. Hyperlipidemia: date of the most recent lipid panel and whether LDL and total cholesterol were at goal; liver function test and fasting glucose/HbA1c dates where done.
3. Hypothyroidism: date and result (if known) of the most recent TSH, whether it was normal/at goal, Free T4 date if done, and whether the dose changed recently based on labs.
4. Labs not done or not known do not stop the patient; they are shown to the Physician for review.
5. [Needs Clarification — the PRD says lab reports are uploaded by the patient and labs older than 365 days raise a flag; is a lab report upload required, optional or only for HTN BMP (SRS citing 29 Oct email: BMP upload unlocks a 90-day supply)?]

#### AC-EPIC-INTAKE-US-008.3 — Physician sees lab status
1. The Physician sees the readings and lab answers with the visit, with overdue labs (no lipid panel or TSH in the past 12 months) flagged for review.
2. [Needs Clarification — the Refill CIF allows "one refill cycle" (lipids) or "one final refill cycle" (TSH) when labs are overdue; is that a Physician judgement only, or is the supply limited by the system?]

### G. Traceability

| AC  | Rule                                                                            | Source                                                                                                                                                        |
| --- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Two seated readings ≥1 min apart, location, calibration; BP thresholds conflict | Refill CIF Form 1 §1, Physician Decision Guide; MOM 2026-10-26 §6 [00:20:00]; PRD REFILL VISITS L414; prototypes digest HTN Step 4 and hard stops; SRS US-6.5 |
| .2  | Condition-specific lab questions                                                | Refill CIF Form 1 §4, Form 2 §3, Form 3 §4; PRD L414-416                                                                                                      |
| .3  | Overdue labs flagged; one cycle allowed at physician discretion                 | Refill CIF Form 2 §3, Form 3 §4 ("TSH within the past 12 months is required before a routine refill"); PRD L415 (labs older than 365 days raise a flag)       |

## Story: EPIC-RET-US-001 — Refill limit
**Summary:** As a Patient, I should be able to see when I have reached two approved bridge refills for a condition in 12 months and be directed to my own doctor, so that I understand the bridging limit and am not charged.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-RET-US-001.1 — Limit check before refill questions
1. When a patient starts a bridge refill visit, the number of approved bridge refills for that condition in the last 12 months is checked before any refill question.
2. Under two, the refill questionnaire opens.
3. The limit is counted per condition; refills for a different refill condition do not count.
4. [Needs Clarification — rolling 12 months or calendar year (SRS Open Issue 5); and do only approved refills count (SRS), excluding referred, rejected and expired visits?]

#### AC-EPIC-RET-US-001.2 — Limit reached
1. At two, the patient sees a limit message instead of the questionnaire, for example "Ecura Health provides a maximum of two refills per condition per 12-month period… After two refills, please see your primary care physician for continued management."
2. The patient is not charged and no ID, pharmacy or payment step is shown.
3. [Needs Clarification — the client prototypes direct HTN to "your primary care physician" and HLD/thyroid to "your prescribing physician (or endocrinologist)"; confirm one message per condition, and whether a visit record is created.]

#### AC-EPIC-RET-US-001.3 — System limit vs physician decision
1. [Needs Clarification — the New Auto-Response Templates C3 "Refill limit reached" is triggered when the "Physician determines patient has reached the online refill limit" and may include a short bridge supply; is the two-per-12-months limit enforced automatically before the visit, decided by the Physician, or both?]

### G. Traceability

| AC  | Rule                                                 | Source                                                                                                                                                   |
| --- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Bridge refills up to two times a year, per condition | MOM 2026-10-29 §9 [00:25:00] (decision; resolves 10-26 O2); prototypes digest HTN/HLD/thyroid refill policy (L405, L481, L517); SRS US-6.1, Open Issue 5 |
| .2  | Limit message; not charged                           | prototypes digest HTN L405/L514, HLD L481, thyroid L517; Req Summary L47 (no charge unless approved); SRS US-6.1                                         |
| .3  | Physician-triggered C3 template                      | New Auto-Response Templates PDF (Oct 27, 2026) C3                                                                                                        |

## Story: EPIC-RET-US-003 — Recurrence redirect
**Summary:** As a Patient, I should be able to see a clinical explanation and a referral when I reach a condition's recurrence limit, so that I know to seek in-person care and am not charged.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-RET-US-003.1 — Recurrence threshold per condition
1. A condition can have a recurrence threshold (a set number of visits within a set window); conditions without one are never redirected for recurrence.
2. [Needs Clarification — which conditions have a threshold and what it is; the CIF Library gates almost none (yeast 4+ in 12 months and UTI 3+ in 12 months are "Soft flag" only, no cap), while the client yeast prototype treats 4+ as a red flag (Discussion Point 29).]
3. [Needs Clarification — is the count taken from Ecura's own prior visits (Requirements Summary: "database query on prior visit count") or from the patient's answer to the CIF frequency question?]

#### AC-EPIC-RET-US-003.2 — Redirect at the limit
1. A patient at the threshold sees an explanation that the recurrence limit for the condition has been reached and a referral to in-person care, not a system error.
2. The patient is not charged and no ID, pharmacy or payment step is shown.
3. [Needs Clarification — the explanation text per condition, the point at which the check runs (on starting the visit or at submit), and whether the referral is the In-Person Care Recommendation (EPIC-REF-US-003).]

### G. Traceability

| AC  | Rule                                                                   | Source                                                                                                                                                                    |
| --- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Thresholds per condition; CIF soft flags; prototype red flag           | Req Summary L252; PRD §7.5 L468-473; CIF Library digest cross-condition finding 8, Yeast pp. 344-345, UTI p333; prototypes digest yeast L1278, L1327; Discussion Point 29 |
| .2  | Clinical explanation and referral, never a system error, never charged | Req Summary L252; PRD §7.5 L472-473; MOM 2026-10-29 §13 (Configuration: simplified return within recurrence limit)                                                        |

## Story: EPIC-FUL-US-007 — Upload condition photos
**Summary:** As a Patient, I should be able to upload photos of my condition after my questionnaire passes screening, so that the Physician can assess it visually.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-FUL-US-007.1 — Only for conditions that need photos
1. The photo step appears only for conditions set as "clinical photos required"; other conditions skip it.
2. The number of photos, their labels and instructions come from the condition's CIF (for example Facial Acne: full face front, right profile 90°, left profile 90°; Canker sores: a close-up and a wider photo).
3. [Needs Clarification — the PRD lists lice, scabies, shingles and nail fungus as photo conditions but their CIFs have no photo question (PRD open item 13); and the Eyelash CIF calls the photo optional but marks it Required.]

#### AC-EPIC-FUL-US-007.2 — When the photo step appears
1. A patient whose questionnaire was referred at submit never sees the photo step.
2. [Needs Clarification — the CIF Library routes to photo upload inside the questionnaire (before "Please confirm before submitting"); the story and SRS place photos after the questionnaire passes screening. Confirm after screening.]

#### AC-EPIC-FUL-US-007.3 — Capture and upload
1. Each required photo has its own slot with its label and pre-instruction (for example "Remove makeup, face masks, or any topical products").
2. The patient can take a photo with the phone camera or upload a file, preview it, and retake or delete it.
3. The patient cannot continue until all required photos are uploaded.
4. [Needs Clarification — file rules; PRD: JPEG or PNG up to 10 MB, minimum 1080 px, blur rejection; SRS: JPG, PNG or HEIC up to 10 MB.]

#### AC-EPIC-FUL-US-007.4 — Physician sees the photos
1. The uploaded photos are shown to the Physician in the visit detail as clinical photos.

### G. Traceability

| AC  | Rule                                                            | Source                                                                                                                                                                       |
| --- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Photos per condition; counts/labels from CIF                    | MOM 2026-08-22 [00:04:46]; MOM 2026-10-29 §13 (Configuration "clinical photos required"); CIF Library digest Acne p99, Canker sores p34, Eyelash p79; PRD §6.6, open item 13 |
| .2  | Red-flagged patients never reach later steps; position conflict | Questions Sheet R33; SRS Epic 5, US-5.1; CIF Library digest "Treatment-selection routing"                                                                                    |
| .3  | Slots, instructions, camera/upload, file rules conflict         | CIF Library digest Acne p99; PRD §6.6 L366-367; SRS US-5.1                                                                                                                   |
| .4  | Clinical photos in visit detail                                 | MOM 2026-10-29 §13 [00:50:00]                                                                                                                                                |

## Story: EPIC-INTAKE-US-009 — Request a work or school note
**Summary:** As a Patient, I should be able to request a work or school note for an absence caused by illness, through a separate $39.99 visit, choosing a general note with dates only or a clinical note that shows my condition and symptoms, so that I can document the absence while sharing only what my employer or school needs.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-009.1 — Start a standalone note visit
1. "Work or School Note" is offered as its own visit type from Get Treatment Now, separate from acute and refill visits.
2. The visit costs $39.99, charged only on physician approval; the patient is told this before submitting.
3. Limits and excluded uses are shown first (EPIC-INTAKE-US-017).
4. [Needs Clarification — Dr. Perez (10-29) said a standalone note visit "still needs proof of identity and age"; the client work-note prototype has no ID upload and the SRS skips ID "unless configured". Is ID + selfie required?]

#### AC-EPIC-INTAKE-US-009.2 — Note type, condition and symptoms
1. The patient chooses Work Note or School Note.
2. The patient chooses the condition that caused the absence from the listed options and selects at least two symptoms; with fewer than two, the message "Please select at least two symptoms to continue." is shown.
3. The patient chooses the current symptom status: Improving, Resolved or Worsening.
4. "Worsening" ends the request with "In-person evaluation recommended": "Worsening symptoms require clinical evaluation that cannot be performed asynchronously. Please see your primary care physician or visit an urgent care clinic today. Work notes are not issued when symptoms are worsening."
5. [Needs Clarification — Dr. Perez (10-29) said no proof of illness is required; is the condition + two-symptom questionnaire from the client HTML still required?]

#### AC-EPIC-INTAKE-US-009.3 — Absence dates
1. The first day of absence can be up to 3 days before today; an earlier date is blocked.
2. The note covers a maximum of 5 consecutive days; the return date must be after the start date ("Return date must be after the start date.").
3. [Needs Clarification — Dr. Perez (10-29) said "a note can be requested for up to 5 days from the visit submission date"; is that the same as the 5-consecutive-day maximum in the PRD and client HTML, or a separate window?]

#### AC-EPIC-INTAKE-US-009.4 — Details and note format
1. The patient gives full legal name and date of birth; employer or school name and supervisor or administrator name are optional.
2. The patient chooses General Note ("Dates only. No diagnosis or symptoms.") or Clinical Note ("Includes condition and symptoms.").
3. The issued note follows the Ecura note template: a General note omits the Condition, Symptoms and Symptom Status rows; a Clinical note shows the condition, the selected symptoms (min. 2) and the status (Improving / Resolved); optional Employer/School and ATTN rows are hidden when blank.

#### AC-EPIC-INTAKE-US-009.5 — Review and submit
1. Before submitting, the patient must tick all required consents, including that the note is for standard employer or school absence documentation only and will not be used for FMLA, workers' compensation, disability insurance, legal proceedings or any insurance documentation.
2. After submission the request goes to the Physician for review; the patient is told the note will be placed in the portal after approval and is locked once issued.

### G. Traceability

| AC  | Rule                                                                       | Source                                                                                                                                                                                      |
| --- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Separate work-note visit; $39.99 on approval; ID and age still required    | MOM 2026-10-29 §3 [00:05:00], §11 [00:35:00–00:40:00]; PRD §6.7 WORK NOTE L418-419; prototypes digest ecura-work-note.html (consents, pricing); SRS US-7.2                                  |
| .2  | Note type, 9 conditions, ≥2 symptoms, Worsening stop                       | prototypes digest ecura-work-note.html Steps 2-4; Ecura-Work-School-Note-Template-Fields.pdf; MOM 2026-10-29 §11 ("No proof of illness")                                                    |
| .3  | Backdating up to 3 days (applies to standalone notes); 5 days              | MOM 2026-10-29 §11 [00:35:00] (KD 14); user decision Tushar 2026-11-03 (backdating applies to standalone notes); PRD L419-421 and prototype ("no backdating") superseded; MOM 2026-10-29 O6 |
| .4  | Legal name, DOB, optional employer/ATTN; General vs Clinical template rows | Ecura-Work-School-Note-Template-Fields.pdf; Ecura sample work/school notes General and Clinical (2-Nov-2026); prototypes digest work-note Steps 6-7                                         |
| .5  | Five mandatory consents; locked after issue                                | prototypes digest ecura-work-note.html Step 8 and "Pricing / delivery"                                                                                                                      |

## Story: EPIC-INTAKE-US-011 — Add a work note
**Summary:** As a Patient, I should be able to add a work or school note when my intake asks whether I need one, choosing the note type and dates, with its charge added to my visit total, so that I do not have to complete a separate visit.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-011.1 — Note question during intake
1. The intake asks "Do you need work or school note with your prescription?" with the options work note, school note or no.
2. The work note and school note options each show their additional charge.
3. Choosing "no" adds nothing to the visit and no charge.
4. [Needs Clarification — the 11-02 demo showed the question on first-time intake; is it also asked on return visits and on refill visits?]
5. [Needs Clarification — the add-on price is not set by Dr. Perez ("like $15" was an example; the $54.99 total in the design is an example) (11-02 O6, A21).]

#### AC-EPIC-INTAKE-US-011.2 — Note dates
1. When a note is chosen, the patient picks the date range for the note; only the dates requested off are asked.
2. The first day can be up to 3 days before today; a note can be requested for up to 5 days from the visit submission date.
3. [Needs Clarification — does the General / Clinical format choice and the note template (EPIC-INTAKE-US-009) also apply to an add-on note?]

#### AC-EPIC-INTAKE-US-011.3 — Charge added to the visit total
1. The visit total updates to include the note charge before the patient enters card details.
2. [Needs Clarification — is the note charge taken only when the visit is approved and a prescription issued (Questions Sheet R5), and is it charged if the Physician approves the prescription but declines the note?]
3. [Needs Clarification — the provider flow (view the request, write the note; patient views and downloads it) has not been shown (11-02 A2).]

### G. Traceability

| AC  | Rule                                                                             | Source                                                                                             |
| --- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| .1  | Work/school note question during intake, charge shown; price open                | MOM 2026-11-02 §6 [00:15:00–00:25:00] (decision), O6, A21; MOM 2026-10-29 §11 [00:35:00]           |
| .2  | Patient provides only the dates; backdating up to 3 days; 5 days from submission | MOM 2026-10-29 §11 [00:35:00] (KD 14); MOM 2026-11-02 §6; work-school-notes analysis 2026-11-03 Q4 |
| .3  | Total updates, then card details; charge timing                                  | MOM 2026-11-02 §6 [00:15:00], A2; Questions Sheet R5                                               |

## Story: EPIC-REF-US-003 — Referral at submit
**Summary:** As a Patient, I should be able to see a standard In-Person Care Recommendation immediately after I submit a questionnaire my answers flag red, with the recommended level of care and without naming the answer that caused it or asking for ID, pharmacy or payment, so that I know where to go and am not charged.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-REF-US-003.1 — Shown immediately after submit
1. When a submitted questionnaire has one or more red flags, the In-Person Care Recommendation is displayed immediately after submission, without waiting for Physician review.
2. No ID, pharmacy or payment step is shown, and no prescription is issued.
3. [Needs Clarification — the Requirements Summary and PRD say a red-flag patient "is told the visit is under review" and the Physician releases the rejection; Dr. Perez's Questions Sheet answer and the 10-26 and 11-02 calls say the system declines it and the referral shows at submit. Confirm the Requirements Summary rule is replaced.]

#### AC-EPIC-REF-US-003.2 — Standard document content
1. The page and document contain: Ecura Health logo and business name; the title "In-Person Care Recommendation"; the patient's full name; the date of submission; the condition selected; the standardized message that Ecura Health cannot provide treatment for the concern through its asynchronous service; the recommended level of care; and a statement that no consultation fee was charged.
2. Layout and wording are the same for every condition; only the condition and the recommended level of care change.
3. The page never names the red flag, the questionnaire answer or the exclusion criteria that triggered it.
4. [Needs Clarification — the 10-29 call asked for "see your primary care" plus at least two nearby urgent cares on the referral page; these are not in Dr. Perez's written field list (Discussion Point 57).]

#### AC-EPIC-REF-US-003.3 — Recommended level of care
1. Each red flag has an urgency of Urgent Care ("evaluation at the nearest urgent care facility") or Emergency ("immediate emergency evaluation, including calling 911 when appropriate").
2. When several red flags are triggered, the highest urgency is shown.
3. [Needs Clarification — the client table also uses "OB/GYN or appropriate in-person provider" and "often emergency/ophthalmology"; which levels are final, and what level do red flags not in the table get (Discussion Point 58)?]
4. [Needs Clarification — "nonurgent eligibility exclusions should be handled separately and should not automatically generate an urgent-care referral"; what does the patient see for those?]

#### AC-EPIC-REF-US-003.4 — Stored, downloadable and not charged
1. The In-Person Care Recommendation can be downloaded as a PDF from the patient portal.
2. The visit is not charged and shows the referral outcome in the portal.
3. The original answers, triggered red flags and disposition are kept on the visit and are visible to the Physician, but not to the patient.
4. [Needs Clarification — Dr. Perez may allow a Physician to approve a red-flag visit after a patient's "genuine mistake" message ("very limited option", 11-02 A13); not decided.]

### G. Traceability

| AC  | Rule                                                                                  | Source                                                                                                                                                                                                                      |
| --- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Referral immediately after submission; no ID/pharmacy/payment; red flag auto-declines | Questions Sheet R33 (Referral Flow Clarification: "displayed immediately after the submission"); MOM 2026-10-26 §4 [00:10:00], O9; MOM 2026-11-02 §9 [00:25:00]; Req Summary §2 outcome table and PRD §6.6 table (conflict) |
| .2  | Field list; one standardized document; no trigger disclosed                           | Questions Sheet R33 fields 1-8 and workflow requirements; MOM 2026-10-26 §4 [00:10:00]; MOM 2026-10-29 §12 [00:40:00]; Discussion Point 57                                                                                  |
| .3  | Urgency per red flag; highest wins; levels                                            | Questions Sheet R33 workflow requirements + urgency table (Comments); Discussion Point 58                                                                                                                                   |
| .4  | PDF in portal; not charged; triggers retained internally; override option pending     | Questions Sheet R33 ("Patient access"; "retain…"; "should not be charged"); MOM 2026-10-26 §4 [00:15:00]; MOM 2026-11-02 §9, O2, A13                                                                                        |

## Story: EPIC-INTAKE-US-013 — Submit my questionnaire
**Summary:** As a Patient, I should be able to submit my questionnaire and immediately learn whether I can continue online, so that I do not give ID or a card for a visit I cannot complete.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-013.1 — Screening runs on submit
1. On submitting the questionnaire, the answers are checked for red flags and the outcome is shown immediately.
2. After submission the patient cannot change the submitted answers.
3. [Needs Clarification — the SRS adds a submit error "We couldn't submit your answers. Please try again." with answers kept; confirm wording.]

#### AC-EPIC-INTAKE-US-013.2 — Red flag outcome
1. With one or more red flags, the patient sees the In-Person Care Recommendation (EPIC-REF-US-003) and is never asked for ID, pharmacy or a card.
2. The visit is not charged and stays visible to the Physician with the reason it was declined.

#### AC-EPIC-INTAKE-US-013.3 — No red flag outcome
1. With no red flag, the patient continues to the next steps: condition photos where the condition needs them (EPIC-FUL-US-007), identity verification, pharmacy, then payment card.
2. Yellow flags do not stop the patient; they are shown to the Physician only.
3. [Needs Clarification — the exact screen order after screening (home address before payment, consents, card capture point) is still open (10-29 O3, 11-02 O3).]

### G. Traceability

| AC  | Rule                                                                    | Source                                                                                                                                                          |
| --- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Outcome decided at submit                                               | Questions Sheet R33; MOM 2026-10-26 §4 [00:10:00]; SRS US-4.6 (lock answers, error text)                                                                        |
| .2  | Red flag → referral, no ID/card, $0, visit retained                     | Questions Sheet R33; MOM 2026-10-26 O9; MOM 2026-11-02 §9 [00:25:00]                                                                                            |
| .3  | Continue to photos, ID, pharmacy, card; yellow flags proceed to payment | MOM 2026-10-29 §4 [00:10:00], §5 [00:10:00–00:15:00], O3; CIF Library digest Legend p3 (Yellow flag: "proceed to enter payment information"); MOM 2026-11-02 O3 |

## Story: EPIC-INTAKE-US-019 — See after-hours notice
**Summary:** As a Patient, I should be able to see a notice when I start a visit outside review hours that tells me when the physician will review it, so that I know when to expect a decision.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-019.1 — Notice outside review hours
1. When a patient starts a visit outside review hours, the intake shows a notice stating that they are starting the visit outside the review hours and the time by which the physician will review it.
2. No notice is shown when the visit is started within review hours.
3. [Needs Clarification — exact wording; the 11-02 demo text was "you are starting this visit outside the review hours… the physician review time is…" and Dr. Perez approved it "just like that".]

#### AC-EPIC-INTAKE-US-019.2 — Questionnaire stays available
1. The patient can continue and complete the questionnaire after seeing the notice.

#### AC-EPIC-INTAKE-US-019.3 — Review hours source
1. Review hours come from the review hours settings, so a change in settings changes when the notice appears without a code change.
2. [Needs Clarification — Dr. Perez's New Auto-Response Templates give review hours of 7am to 1am ET but list "which days" as open, and the 11-02 MOM still lists the actual hours as unconfirmed (O8); confirm hours and days, and how closed days are shown (A3 "Closed day or physician away").]
3. [Needs Clarification — where is "starting a visit": the website eligibility step or the portal questionnaire, given the account is created in between?]

### G. Traceability

| AC  | Rule                                             | Source                                                                                                                                                         |
| --- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | After-hours warning accepted                     | MOM 2026-11-02 §8 [00:20:00–00:25:00]                                                                                                                          |
| .2  | Patients can still complete the questionnaire    | MOM 2026-11-02 §8 [00:20:00]                                                                                                                                   |
| .3  | Review hours 7am–1am ET; days open; configurable | New Auto-Response Templates PDF (Oct 27, 2026) p1 "How to use", p2 open items, A2, A3; MOM 2026-10-29 §13 (Configuration review hours), O10; MOM 2026-11-02 O8 |

## Story: EPIC-INTAKE-US-014 — Confirm continuous use
**Summary:** As a Patient, I should be able to confirm that I still take my medication, when it was last prescribed and how much I have left, so that the Physician never restarts a stopped medication.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-014.1 — Current use questions
1. The refill visit asks whether the patient is currently taking the medication, when it was last prescribed, and how many days of medication are left.
2. Days remaining is chosen from "14 days or fewer — running low", "15 to 30 days remaining" or "More than 30 days remaining".
3. For hypertension the patient is also asked "Have you run out of medication at any point in the past 3 months?"
4. [Needs Clarification — the SRS adds an error "Enter a date in the past." for a future last-prescribed date; confirm.]

#### AC-EPIC-INTAKE-US-014.2 — Stopped medication or old last fill
1. A patient who has been off the medication too long, or whose last fill was too long ago, can still finish the questionnaire; the answer is a red flag and the patient gets the referral at submit (EPIC-REF-US-003).
2. The patient is not told which answer caused the referral.
3. [Needs Clarification — exact thresholds; Dr. Perez said she does not restart a medication if the patient has been off it "more than about 6 months" and gave a last fill "e.g., a year" ago as a red flag; the SRS uses off over 6 months or last fill over 12 months.]

### G. Traceability

| AC  | Rule                                                                               | Source                                                                                                                                                                                                 |
| --- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| .1  | Current use, last prescribed date, days remaining                                  | MOM 2026-10-26 §6 [00:20:00]; Refill CIF Form 1 §3 ("run out… past 3 months", "days of medication remaining"), Form 2 §2, Form 3 §3; prototypes digest HTN Step 8 (days-remaining options); SRS US-6.3 |
| .2  | Never start or restart; off >~6 months / old last fill = red flag, referral at end | MOM 2026-10-26 §6 [00:20:00] (decision); Questions Sheet R33; SRS US-6.3                                                                                                                               |

## Story: EPIC-INTAKE-US-015 — Report refill symptoms
**Summary:** As a Patient, I should be able to report symptoms and side effects during a refill visit, so that dangerous situations are caught.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-015.1 — Condition-specific symptom questions
1. Hypertension asks Yes/No for: severe headache (back of head or on waking); vision changes, blurring or floaters; chest pain or pressure; shortness of breath at rest or with minimal exertion; nosebleed that was difficult to stop; new or worsening ankle or foot swelling; palpitations.
2. Hyperlipidemia asks Yes/No for: new or unexplained muscle pain, aching or weakness; dark, brown or cola-colored urine; unusual fatigue; yellowing of skin or eyes (jaundice); upper right abdominal discomfort or pain.
3. Hypothyroidism asks Yes/No for undertreatment symptoms (worsened fatigue, cold intolerance, weight gain of 5 lbs or more, constipation, dry skin/hair loss/brittle nails, low mood, memory problems, slow heart rate below 60 bpm) and overtreatment symptoms (palpitations, anxiety, tremor, unexplained weight loss, sweating or heat intolerance, difficulty sleeping).
4. Hypothyroidism also asks whether the patient is pregnant or planning pregnancy, or breastfeeding.

#### AC-EPIC-INTAKE-US-015.2 — How answers are handled
1. Answers marked "Refer — In-Person" in the Refill CIF (chest pain, shortness of breath, dark urine on statin therapy, jaundice, palpitations on thyroid medication, pregnancy requiring dose adjustment) are red flags: the patient finishes the form and gets the referral at submit (EPIC-REF-US-003).
2. Answers marked "physician review" or "Escalate / Review" (for example statin muscle symptoms, multiple hypothyroid or hyperthyroid symptoms) are shown to the Physician as flags and do not stop the patient.
3. The patient is not told which answer is flagged.
4. [Needs Clarification — the Refill CIF marks HTN chest pain "Escalate / 911" and HLD dark urine "Seek in-person care today", and the client prototypes show a 911 screen mid-form; should these show the emergency screen (EPIC-INTAKE-US-003) instead of waiting for submit?]
5. [Needs Clarification — the SRS makes thyroid palpitations a yellow flag; the Refill CIF Physician Decision Guide lists "Palpitations on thyroid medication" under Refer — In-Person. Confirm the CIF rule.]

### G. Traceability

| AC  | Rule                                                                                  | Source                                                                                                                                                          |
| --- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Symptom lists per refill condition                                                    | Refill CIF Form 1 §2, Form 2 §1, Form 3 §1-2, §6                                                                                                                |
| .2  | Refer / Escalate classification; dangerous reactions = red flags with referral at end | Refill CIF Physician Decision Guide; MOM 2026-10-26 §6 [00:20:00] (chest pain, shortness of breath); Questions Sheet R33; SRS US-6.6 (conflict on palpitations) |

## Story: EPIC-INTAKE-US-016 — Confirm bridge terms
**Summary:** As a Patient, I should be able to confirm how I take my medication, choose my supply and accept that this is a short bridge, so that I understand it is not a transfer of care.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-016.1 — How I take my medication
1. The patient states how often they miss a dose: "Never or rarely (less than once a week)", "Occasionally (1-2 times per week)" or "Frequently (3 or more times per week)".
2. Hypothyroidism also asks whether the medication is taken on an empty stomach 30-60 minutes before food, whether calcium, iron or antacids are taken within 4 hours of it, whether the dose changed in the past 6 months (with old and new dose), and brand preference.
3. The patient states any new prescription medications and any new supplements, vitamins or herbal products since the last refill (HTN prompt includes NSAIDs like ibuprofen; HLD asks about red yeast rice, fish oil, CoQ10, niacin and grapefruit), and confirms drug allergies.

#### AC-EPIC-INTAKE-US-016.2 — Choose my supply
1. The patient chooses the refill quantity requested.
2. [Needs Clarification — the Refill CIF offers 30-day, 60-day and 90-day supply for all three conditions; the SRS (citing Dr. Perez's 29 Oct email, not available locally) offers 30 days, with 90 days only when a BMP is uploaded (SRS Open Issue 6).]

#### AC-EPIC-INTAKE-US-016.3 — Accept the bridge terms
1. The patient must confirm the condition's statements before continuing, including "I understand this is a refill service and not a substitute for routine in-person monitoring…" and, for hyperlipidemia and hypothyroidism, "I confirm my medication name and dose are unchanged from my last prescription" (hypothyroidism also "I confirm I have had a TSH lab within the past 12 months").
2. The intake states that this is a time-limited bridge prescription and not a transfer of care.
3. [Needs Clarification — the SRS acknowledgement "I understand this is a time-limited bridge prescription, not a transfer of care, and that I will continue to see my primary care physician" and acknowledgement of the two-per-12-months limit are not in a client source; confirm wording.]

### G. Traceability

| AC  | Rule                                                                 | Source                                                                                              |
| --- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| .1  | Adherence options, thyroid timing, new meds/supplements, allergies   | Refill CIF Form 1 §3-4, Form 2 §2, §4, Form 3 §3, §5, §7                                            |
| .2  | Supply options conflict                                              | Refill CIF Form 1 §3, Form 2 §2, Form 3 §3; SRS US-6.5, US-6.7, Open Issue 6                        |
| .3  | Confirmations per condition; not a transfer of care stated in intake | Refill CIF Form 1 §6, Form 2 §6, Form 3 §7; Req Summary L70; PRD REFILL VISITS L412-413; SRS US-6.7 |

## Story: EPIC-INTAKE-US-017 — See note limits
**Summary:** As a Patient, I should be able to see my note limits and what notes cannot be used for before I start, so that I do not begin a visit I cannot complete.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-017.1 — Limits shown before the request
1. The first step of a work or school note visit shows the patient's usage against each limit (for example "Notes this month 0 of 1 used", "Notes this 6-month period 1 of 3 used", "Notes this year 1 of 6 used").
2. The limits shown are 1 per month, 3 per 6 months, 6 per year, and a maximum of 5 consecutive days per note.
3. The limits text states that a note can be backdated up to 3 days; it does not say "No backdating".
4. [Needs Clarification — do notes added to an acute visit (EPIC-INTAKE-US-011) count toward these limits?]

#### AC-EPIC-INTAKE-US-017.2 — What notes cannot be used for
1. The step lists that the service is not appropriate for FMLA leave documentation, workers' compensation claims, short-term or long-term disability insurance, state or federal disability programs, and legal proceedings or court documentation.
2. [Needs Clarification — the SRS adds an acknowledgement checkbox ("Please confirm you understand these limits."); the client HTML covers excluded uses through the review-step consents only.]

#### AC-EPIC-INTAKE-US-017.3 — Limit reached
1. A patient who has reached any limit cannot start the request and sees "You have reached the maximum number of work notes allowed for this period. Please contact your primary care physician for additional documentation."
2. The patient is not charged.

### G. Traceability

| AC  | Rule                                                     | Source                                                                                                                     |
| --- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| .1  | 1/month, 3/6 months, 6/year, 5 days; backdating conflict | PRD §6.7 WORK NOTE L419-421; prototypes digest ecura-work-note.html Step 1; MOM 2026-10-29 §11 [00:35:00], O6; SRS US-7.1  |
| .2  | Excluded uses                                            | prototypes digest ecura-work-note.html Step 1; Ecura-Work-School-Note-Template-Fields.pdf ("NOT FOR USE WITH"); SRS US-7.1 |
| .3  | Limit-reached message; no charge                         | prototypes digest ecura-work-note.html (hidden "Note limit reached" stop); PRD L418 ($39.99 on approval); SRS US-7.1       |

## Story: EPIC-INTAKE-US-020 — See everything my visit produced
**Summary:** As a Patient, I should be able to see on a single visit both the prescription sent to my pharmacy and the work or school note I can download, so that I know everything my visit produced without looking in two places.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-020.1 — One visit shows both outputs
1. When a visit with an added work or school note (EPIC-INTAKE-US-011) is approved, the visit in the patient portal shows the prescription with the pharmacy it was sent to and the note.
2. The note can be downloaded as a PDF from that visit (EPIC-INTAKE-US-018).
3. [Needs Clarification — the provider flow for writing the note and the patient's view and download were not shown (11-02 A2); confirm the note appears on the same visit and not as a separate record.]

#### AC-EPIC-INTAKE-US-020.2 — Partial outcomes
1. [Needs Clarification — what the visit shows when the prescription is approved but the note is declined, or the note is not yet issued when the prescription is sent.]
2. [Needs Clarification — when the note charge is taken: SRS says on note issue; 11-02 says added to the visit total. See EPIC-INTAKE-US-018.]

### G. Traceability

| AC  | Rule                                                                        | Source                                                                                                                                                                                             |
| --- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Note added to the visit; note in portal as PDF; prescriptions show pharmacy | MOM 2026-11-02 §6 [00:15:00–00:30:00], A2; prototypes digest ecura-work-note.html ("Note available: Patient portal — download as PDF"); Req Summary L249 (prescriptions with pharmacy); SRS US-8.4 |
| .2  | Partial outcomes and charge timing open                                     | MOM 2026-11-02 §6, O6; SRS US-7.3                                                                                                                                                                  |

---

# Section: Medication Management · Structured Messaging · Payment Processing · Communication & Notifications

## Story: EPIC-MED-US-002 — Choose my medication
**Summary:** As a Patient, I should be able to choose exactly one medication option, including its form, from my condition's curated list, or let the Physician choose, so that my preference is known.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-MED-US-002.1 — Choose own medication or let the physician choose
1. The treatment step offers two choices: "I'd like to choose my medication" (hint "Your physician may adjust it if clinically needed.") and "Let my physician choose".
2. Choosing "Let my physician choose" lets the patient continue without selecting a medication option.
3. The choice made is saved to the visit and shown to the Physician as the patient's treatment preference.

#### AC-EPIC-MED-US-002.2 — Curated list for the condition only
1. The option list shows only the medications configured for the selected condition in Dr. Perez's CIF list; no other catalogue medications appear.
2. No controlled medication appears as an option for any condition.
3. Each option is one drug-and-form combination (e.g. Macrobid capsule or Macrobid liquid).
4. [Needs Clarification — the source document lists medication and dose per condition, but NDC IDs are still to be supplied by Dr. Perez; what is shown if a listed medication has no NDC or is discontinued in ScriptSure (11-02 O12)?]

#### AC-EPIC-MED-US-002.3 — Exactly one main option
1. Only one main option can be selected at a time; selecting another option replaces the previous one.
2. Selecting one form of a drug (e.g. liquid) deselects and hides the other form (e.g. pill).
3. Optional additional therapy is not counted as the main option (see EPIC-MED-US-007).
4. [Needs Clarification — the story allows exactly one option; the CIF allows combinations for some conditions (Angular cheilitis "one treatment or a combination"; Facial Acne "maximum of 2 treatments from different categories"; oral and topical for yeast). Which rule applies per condition?]

#### AC-EPIC-MED-US-002.4 — Preference, not a guarantee
1. Before continuing, the patient acknowledges: "I understand my physician may change the medication I selected, or decline to prescribe, if it is not clinically appropriate."
2. The Physician can change the selected medication during review without a patient confirmation step (patient notice is EPIC-NOTIF-US-005).
3. [Needs Clarification — the acknowledgement wording (Questions Sheet R30 supports the rule, not the text) come from the Thinkitive SRS only; confirm with Dr. Perez]

### G. Traceability

| AC  | Rule                                                              | Source                                                                                                           |
| --- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| .1  | Choose a medication or "let my physician choose"                  | MOM 2026-10-29 §5 [00:10:00]; labels from design build (UI) and SRS US-4.4 FR1                                   |
| .2  | Erica's per-condition CIF list only; no controlled meds; NDC link | MOM 2026-11-02 §12 [00:40:00–00:45:00], O12; MOM 2026-08-18 [00:02:56] prepopulated list                         |
| .3  | One treatment choice; liquid hides pill                           | MOM 2026-08-23 [00:11:08]; SRS US-4.4 FR2, AC1; CIF Library Angular cheilitis pp. 7–8, Facial Acne p94; PRD §6.5 |
| .4  | Selection is a preference; clinician final authority              | Questions Sheet R30 (§7 Edit Rx Q2); acknowledgement wording SRS US-4.4 FR6                                      |

## Story: EPIC-MED-US-003 — View information
**Summary:** As a Patient, I should be able to see the dosing and side effects of each medication option, so that I can make an informed choice.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-MED-US-003.1 — Option summary
1. Each medication option shows its strength, form and directions (dose) on the selection screen.
2. Information is available before the patient selects the option.

#### AC-EPIC-MED-US-003.2 — Option details
1. The patient can open details for an option (hover or expand) showing its side effects and when to seek care.
2. Details can be opened for greyed-out options as well as available ones.
3. [Needs Clarification — the CIF lists medication and dose per condition, and the design shows dosing only; who supplies the side-effect and "when to seek care" text for each medication?]

### G. Traceability

| AC  | Rule                                                                        | Source                                                                                                                                          |
| --- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Dose and directions shown                                                   | PRD §6.5; MOM 2026-11-02 §12 (CIF holds medication and dose); SRS US-4.4 FR3                                                                    |
| .2  | View drug information before selecting; hover for info incl. greyed options | MOM 2026-08-18 [00:06:54]; MOM 2026-08-23 [00:10:44]; PRD §6.5 (side effects, when to seek care); design-review note "Design shows dosing only" |

## Story: EPIC-MED-US-004 — Record allergies and medications
**Summary:** As a Patient, I should be able to declare my drug allergies and current medications or, as a returning patient, confirm or update them, so that unsafe options are ruled out.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-MED-US-004.1 — Declare drug allergies
1. The allergy question lists the condition's platform medications as selectable options and allows other allergies to be typed.
2. A "No known drug allergies" option is available.
3. The patient cannot continue until at least one allergy or "No known drug allergies" is chosen; the message is "Tell us about any drug allergies, or choose No known drug allergies."
4. A declared allergy greys out the matching medication options (see EPIC-MED-US-005).
5. [Needs Clarification — the allergy prompt wording come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-MED-US-004.2 — Declare current medications
1. The patient can enter current medications or choose "No current medications".
2. Allergies and current medications are saved to the patient profile and shown to the Physician on the visit.

#### AC-EPIC-MED-US-004.3 — Returning patient confirms or updates
1. A returning patient sees the previously saved allergies and current medications pre-filled.
2. The question shows: "(For returning patients: Please review and update your previously provided allergy information as needed.)"
3. The patient can confirm the saved lists or change them; changes are saved to the profile and earlier values are kept in the history.
4. [Needs Clarification — should the reaction type be captured for each allergy (an unknown reaction stays flagged for the Physician), or the allergen only?]

### G. Traceability

| AC  | Rule                                                                    | Source                                                                                                                |
| --- | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| .1  | Platform medication selectable, others typed; NKDA required; greyed out | MOM 2026-08-23 [00:10:04]; Requirements Summary L133; prototype acne Step 13 (UI); error text SRS US-4.3              |
| .2  | Current meds captured, saved to profile                                 | EMR Dev Spec §2 (drug_allergies, current_medications); SRS US-4.3                                                     |
| .3  | Returning-patient review wording                                        | CIF Library Common elements (cif-library digest L146); SRS US-4.3 AC (versioned); reaction: Requirements Summary L296 |

## Story: EPIC-MED-US-005 — See why an option is unavailable
**Summary:** As a Patient, I should be able to see medications ruled out by my allergies, pregnancy/breastfeeding or other intake answers grayed out with a short reason, so that I understand why I cannot choose them.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-MED-US-005.1 — Allergy rules out an option
1. Every medication contraindicated by a reported allergy is shown grayed out and cannot be selected.
2. The grayed option stays visible in the list; it is not hidden or removed.
3. The grayed option shows a short reason, e.g. "Not available: you reported a sulfa drugs allergy."
4. A summary line shows how many options are unavailable, e.g. "2 options are unavailable based on your answers".
5. [Needs Clarification — the unavailable-option messages come from the Thinkitive SRS and prototype UI only; confirm with Dr. Perez]

#### AC-EPIC-MED-US-005.2 — Pregnancy or breastfeeding rules out an option
1. Where the condition remains treatable, options unsafe in pregnancy or breastfeeding are grayed out with a reason and safe options stay selectable.
2. Where every option for the condition is unsafe, the answer is handled as defined for that condition in the CIF (hard stop) and no option list is shown.
3. [Needs Clarification — the pregnancy gray-out list exists only in the UTI HTML; Dr. Perez is adding it to the CIF document. Which medications gray out per condition?]
4. [Needs Clarification — Requirements Summary and 11-02 call: pregnancy grays out unsafe options; SRS US-4.4 and the prototypes: pregnancy does not gray out (it is a red flag). Confirm pregnancy gray-out applies.]

#### AC-EPIC-MED-US-005.3 — Other intake answers
1. Gray-out rules are read from configuration per medication (allergy, pregnancy, breastfeeding and other configured triggers), not hard-coded per form (rule setup is EPIC-CFG-US-011).
2. [Needs Clarification — Requirements Summary: ruled-out options are never hidden; CIF Flight Anxiety pp. 116–117 ("Propranolol should not appear in treatment option") and PRD §6.5 hide the drug. Gray out or hide for these flags?]

### G. Traceability

| AC  | Rule                                                             | Source                                                                                                                  |
| --- | ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| .1  | Grayed, unselectable, visible, short reason                      | Requirements Summary L133, L139; MOM 2026-08-22 [00:04:10]; reason and count wording SRS US-4.4 FR4, prototype UTI (UI) |
| .2  | Pregnancy/breastfeeding gray-out; all unsafe = hard stop per CIF | Requirements Summary L136; MOM 2026-11-02 §12 [00:35:00–00:45:00]; conflict SRS US-4.4 AC3, prototypes digest L26       |
| .3  | Mappings configurable; hide vs gray conflict                     | Requirements Summary L142; PRD §6.5; CIF Library Flight Anxiety pp. 116–117, Vaginal Dryness p338                       |

## Story: EPIC-MED-US-007 — Add symptom relief
**Summary:** As a Patient, I should be able to add optional additional therapy where configured during treatment selection, so that I can manage symptoms while the main medication works.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-MED-US-007.1 — Offer configured additional therapy
1. Additional therapy options appear only for conditions where they are configured (e.g. Pyridium or a yeast-infection treatment with a UTI antibiotic).
2. Each additional therapy option shows its name, purpose and directions.
3. Additional therapy is optional; the patient can continue without adding any.
4. Additional therapy follows the same gray-out rules as main options (see EPIC-MED-US-005).

#### AC-EPIC-MED-US-007.2 — Selection and limits
1. A selected additional therapy is saved with the treatment preference and shown to the Physician as patient-selected.
2. The Physician decides whether to prescribe the additional therapy; it is a second prescription on the same visit.
3. [Needs Clarification — maximum number of add-ons: Requirements Summary "maximum one add-on"; SRS "max as configured"; EMR Dev Spec allows up to two prescriptions per visit.]

#### AC-EPIC-MED-US-007.3 — When the add-on is offered
1. [Needs Clarification — Requirements Summary §7: bundles are "post-approval only… never shown during clinical questions", and their launch scope is unconfirmed; 2026-08-23 call and SRS: add-on is chosen in the treatment step during intake. Which applies?]

### G. Traceability

| AC  | Rule                                                       | Source                                                                                                                               |
| --- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| .1  | Optional additional therapy (yeast treatment, pain relief) | MOM 2026-08-23 [00:11:24]; CIF Library BV optional add-on (digest L398); SRS US-4.4 FR5                                              |
| .2  | Second prescription for add-on                             | EMR Dev Spec §2 (prescription_1/prescription_2 "Add-on medication (e.g. Pyridium)"); Questions Sheet R30 (clinician final authority) |
| .3  | Timing and max conflict                                    | Requirements Summary §7 L418; SRS Open Issue 14                                                                                      |

## Story: EPIC-MSG-US-007 — Raise an issue in a defined way
**Summary:** As a Patient, I should be able to send a message about a visit within its 7-day messaging window by choosing a topic and reason, such as a records request, with an optional short detail, and be told when the window has closed, so that I get the right help quickly.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-MSG-US-007.1 — Structured compose flow
1. The patient composes a message by choosing a visit, then a topic, then a sub-option/reason, then an optional detail, then reviews and sends.
2. There is no free-text message box; the detail field is optional and limited to 300 characters.
3. The detail counter turns amber at 100 characters remaining and red at 50 remaining; input beyond 300 characters is blocked.
4. A message cannot be sent without a topic and reason.
5. [Needs Clarification — the final topic and sub-option list: the EMR Dev Spec names 5 topic categories; the 27-Oct templates add sub-options such as "Update my medications", "Billing problem", "Cancel my visit", "Need a different medication" and "Send my records"; the 10-29 call said the templates are "to be shortlisted".]

#### AC-EPIC-MSG-US-007.2 — Visit-specific messages
1. Every message is linked to one visit; there is no general message outside a visit.
2. A message about a new or unrelated condition gets the reply directing the patient to start a new visit ({conditions_link}).
3. A records request ("Send my records") is sent as a structured reason linked to the visit; a request for a copy of the visit summary gets the reply pointing to the portal, where it can be downloaded or printed.
4. Routing and replies per topic follow EPIC-MSG-US-011; emergency selections follow EPIC-MSG-US-010.

#### AC-EPIC-MSG-US-007.3 — Messaging window
1. The patient can message about a visit while it is under review.
2. After the 7-day window ends (and no other visit is in review), the new-message option for that visit is disabled.
3. When the window has closed, the messages screen shows a disclaimer recommending in-person follow-up if symptoms continue or more help is needed.
4. [Needs Clarification — the 7-day start point: 2026-10-26 says 7 days from visit approval; 2026-10-29 says messaging opens at submission of payment and questionnaire "for up to one week" (10-29 O2).]

#### AC-EPIC-MSG-US-007.4 — Confirmation after sending
1. A message sent outside review hours that goes to the physician queue receives the after-hours reply (A1) with {review_hours} and {reopen_time}.
2. A message sent on a day marked closed receives the closed-day reply (A3).
3. No reply to the patient shows a fixed time promise; physician-review replies use {review_eta}.
4. [Needs Clarification — review-time target for follow-up messages is "[to be decided]".]

### G. Traceability

| AC  | Rule                                                                           | Source                                                                                                                                                                                        |
| --- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Visit → topic → sub-option → 300-char detail; counter thresholds; no free text | MOM 2026-10-26 §15 [01:20:00]; Requirements Summary §4 L255–260; PRD §7.4; Messaging System Reference §1 (300-character limit); New Auto-Response Templates D1, D2, D5, D7; MOM 2026-10-29 §6 |
| .2  | Visit-specific only; D6 new condition; D7 records                              | MOM 2026-10-26 §15 [01:15:00]; New Auto-Response Templates D6 p11, D7 p12                                                                                                                     |
| .3  | 7-day window, disabled after, disclaimer, under-review messaging               | MOM 2026-10-26 §15 [01:30:00]; MOM 2026-10-29 §7 [00:15:00–00:30:00], O2                                                                                                                      |
| .4  | A1, A3, {review_eta}; follow-up timing TBD                                     | New Auto-Response Templates A1 p2, A3 p3; Corrections p1 #5                                                                                                                                   |

## Story: EPIC-MSG-US-009 — Resolve or reopen a thread
**Summary:** As a Patient, I should be able to search and filter my messages, read replies, mark a thread resolved and reopen a concern that was not solved within the messaging window, so that I can still get help in a structured way.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-MSG-US-009.1 — Message list, search and filters
1. The Messages page lists all the patient's message threads with their visit.
2. The patient can filter threads by All, Waiting on reply and Answered.
3. The patient can search threads.
4. [Needs Clarification — which fields search matches (visit, condition, topic, reference number)?]

#### AC-EPIC-MSG-US-009.2 — Read replies
1. Opening a thread shows the patient's message, the auto-response or holding message, and any Physician reply, with the visit context.
2. No reply shown to the patient contains an unfilled {variable} placeholder.

#### AC-EPIC-MSG-US-009.3 — Mark resolved
1. The patient can mark a thread resolved.
2. A holding message alone does not resolve a physician-review item; it stays in the physician queue until handled.

#### AC-EPIC-MSG-US-009.4 — Reopen or start a new visit
1. After a reply, the patient's onward options are "Start a new visit" and "This did not answer my question".
2. "This did not answer my question" opens a structured reason selector with four options and no free text.
3. Three of the reasons escalate the concern to the physician queue with an ESC- reference number; the fourth starts a new intake.
4. Reopening is available only within the visit's messaging window (see EPIC-MSG-US-007).
5. [Needs Clarification — the four reason options are not listed in any source.]

### G. Traceability

| AC  | Rule                                                                                          | Source                                                                                                         |
| --- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| .1  | List of queries; filters                                                                      | MOM 2026-10-29 §6 [00:15:00] (Messages: waiting on reply / answered); design build /portal/messages (UI)       |
| .2  | No unfilled placeholders                                                                      | Messaging System Reference §2; PRD §7.4                                                                        |
| .3  | Acknowledgment does not close a request                                                       | Corrections p1 #4                                                                                              |
| .4  | Patient can reopen (replaces permanent lock); two onward options; 4-option selector, ESC- ref | Corrections p1 #4; Messaging System Reference §1 Thread Locking Policy; Requirements Summary §4 L258; PRD §7.4 |

## Story: EPIC-MSG-US-010 — Emergency and crisis alerts
**Summary:** As a Patient, I should be able to see a full-screen 911 alert, or the 988 line for thoughts of self-harm, when I select a serious symptom in a message, so that I get help right away instead of waiting for a reply.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-MSG-US-010.1 — Emergency symptom shows the 911 screen
1. Selecting an emergency symptom (trouble breathing, swelling, yellowing of skin or eyes, or a condition-specific emergency trigger) immediately shows a full-screen alert instead of sending a message.
2. The alert headline is "Seek emergency care now" and the body is "The symptom you selected may indicate a serious allergic reaction or medical emergency. Please call 911 or go to your nearest emergency room immediately. Do not wait."
3. The alert shows "Call 911 now" and "I am not in an emergency — go back".
4. Condition-specific emergency screens use their own wording from the Messaging System Reference (e.g. UTI kidney symptoms, shingles near the eye).
5. Emergency symptoms are checked before any other routing.

#### AC-EPIC-MSG-US-010.2 — Self-harm shows the 988 line
1. Selecting thoughts of self-harm shows: "If you are having thoughts of harming yourself, please reach out right now. Call or text 988 (Suicide and Crisis Lifeline) — available 24 hours a day. You can also go to your nearest emergency room or call 911."
2. The screen shows "Call 988", "Text 988" and "Find nearest ER", and the line "You are not alone. Help is available right now."

#### AC-EPIC-MSG-US-010.3 — No message sent; event recorded
1. No message is sent to the patient or the queue when the alert is shown.
2. The 911 emergency stop is recorded in the visit record and flagged on the physician dashboard for the next review (EPIC-MSG-US-012); it does not page the Physician.
3. [Needs Clarification — does the same logging and flag apply to the 988 self-harm stop?]

### G. Traceability

| AC  | Rule                                                              | Source                                                                                                      |
| --- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| .1  | Urgent hard stop, 911 screen wording and buttons; emergency first | Messaging System Reference §1 routing table, U-12, condition table (#3 UTI, #2 Shingles); Corrections p1 #3 |
| .2  | 988 crisis line wording                                           | Messaging System Reference condition table #12 Smoking Cessation; §1 "988 crisis line shown"                |
| .3  | No message; log and flag, not an overnight page                   | Messaging System Reference §1; Corrections p1 #2; remaining-sources findings (988 logging open)             |

## Story: EPIC-PAY-US-005 — Pay via credit/debit card
**Summary:** As a Patient, I should be able to save my credit or debit card during the visit without being charged, so that I am charged only if the Physician approves my visit.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PAY-US-005.1 — Save the card during the visit
1. After screening passes, the visit flow collects credit or debit card details and saves them to the patient account.
2. Saving the card does not charge it.
3. A patient whose answers lead to a hard stop or red-flag referral is not asked for card details.
4. [Needs Clarification — card capture point and screen order: 11-02 says a payment option before questionnaire submission was "removed", while the work-note flow in the same call still collects the card before the waiting screen (11-02 O3).]
5. [Needs Clarification — EMR Dev Spec creates a Stripe PaymentIntent at submission with status requires_capture (an authorization hold); the 10-29 call and SRS say the card is saved, not charged, with no pre-authorization hold. Hold or no hold?]

#### AC-EPIC-PAY-US-005.2 — Charge only on approval
1. The saved card is charged the visit price ($39.99 for a new visit) when the Physician approves the visit.
2. No charge is made for visits that are not approved, referred, or expired.
3. The prescription is sent to the pharmacy only after the charge succeeds (failure handling is EPIC-PAY-US-010).
4. The patient is told before paying that they "won't be charged unless your physician approves your visit".
5. [Needs Clarification — payment vendor: Stripe is the client's first choice; final decision pending (11-02 O1).]
6. [Needs Clarification — refill visit price: $49.99 in the Requirements Summary vs $39.99 in the Dev Spec and design]

### G. Traceability

| AC  | Rule                                              | Source                                                                                                                                                                       |
| --- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Card saved, not charged; no card for referred     | MOM 2026-10-29 §5 [00:10:00–00:15:00]; MOM 2026-10-26 §5 [00:15:00]; MOM 2026-08-23 [00:40:16]; MOM 2026-11-02 §4, O3; EMR Dev Spec §6.2; SRS US-12.3 AC                     |
| .2  | $39.99 charged at approval only; Rx after payment | Questions Sheet R5; Requirements Summary §6 Payment; MOM 2026-10-29 §14 [01:05:00]; MOM 2026-11-02 §4 [00:15:00]; New Auto-Response Templates B1, D1; MOM 2026-11-02 §10, O1 |

## Story: EPIC-PAY-US-007 — Payments and receipts
**Summary:** As a Patient, I should be able to view, search and filter my payments and download a standard Ecura Health receipt for each one, including $0 visits and refunds, so that I can see I was charged only for approved care.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PAY-US-007.1 — Payment history
1. The Payments page lists every visit's payment, including declined and referred visits shown at $0 charged.
2. Each entry shows date, amount, payment status and card used.
3. A refunded payment shows the status Refunded.
4. The patient can filter by All, Charged, Not charged yet and No charge, and can search payments.

#### AC-EPIC-PAY-US-007.2 — Receipt content
1. Each payment entry has a downloadable receipt, generated automatically.
2. The receipt shows the Ecura Health business name, transaction ID, date, patient name, service description, itemized charges, total paid, payment status, and refund information when applicable.
3. The service description reads "Telemedicine Consultation"; the receipt never shows the patient's condition or diagnosis.
4. [Needs Clarification — the payments list and search include the visit/condition and medication, while the receipt must not show the condition; may the list show them (DP 60)?]
5. [Needs Clarification — is a receipt produced for $0 visits, or only a $0 history entry?]

### G. Traceability

| AC  | Rule                                                                      | Source                                                                                                              |
| --- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| .1  | History with receipts; $0 for declined/referred; Refunded status; filters | Requirements Summary §4 Payments L250; PRD §7.3; SRS US-8.8 (filters, Refunded); design build /portal/payments (UI) |
| .2  | Receipt fields; "Telemedicine Consultation"; automatic receipts           | Questions Sheet R15, R16 (§4 Invoice/receipt Q1, Q2); Requirements Summary §6 Payment "Automatic receipts"          |

## Story: EPIC-PAY-US-009 — Manage my saved cards
**Summary:** As a Patient, I should be able to add a card, set a default card and delete a card in my account, so that the right card is used for my visits.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PAY-US-009.1 — Add a card
1. The Cards section of the account lets the patient add a credit or debit card.
2. Saved cards are shown by brand, last 4 digits and expiry only.
3. [Needs Clarification — the card details shown (brand, last 4, expiry) come from the Thinkitive SRS only; confirm with Dr. Perez]

#### AC-EPIC-PAY-US-009.2 — Set a default card
1. The patient can set one saved card as the default; only one card is the default at a time.
2. The default card is the one charged for the patient's next visits.

#### AC-EPIC-PAY-US-009.3 — Delete a card
1. The patient can delete a saved card.
2. Deleting the only card linked to an open visit is blocked with "This card is used for an open visit. Add another card first."
3. [Needs Clarification — if the patient deletes the default card while other cards remain, which card becomes the default?]
4. [Needs Clarification — "This card is used for an open visit. Add another card first." come from the Thinkitive SRS only; confirm with Dr. Perez]

### G. Traceability

| AC  | Rule                     | Source                                                                            |
| --- | ------------------------ | --------------------------------------------------------------------------------- |
| .1  | Cards: add               | MOM 2026-10-29 §10 [00:30:00]; SRS US-8.10 (brand, last 4, expiry)                |
| .2  | Set default              | MOM 2026-10-29 §10 [00:30:00]; design build /portal/account "Set as default" (UI) |
| .3  | Delete; open-visit block | MOM 2026-10-29 §10 [00:30:00]; block rule and text SRS US-8.10                    |

## Story: EPIC-PAY-US-010 — Update a failed card
**Summary:** As a Patient, I should be able to be told when my payment fails that my prescription was not sent, and update my card or pay from my portal, so that my care is not blocked by a card problem.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PAY-US-010.1 — Failed payment holds the prescription
1. When the charge at approval fails, no prescription is sent to the pharmacy and none is shown to the patient as sent.
2. The patient receives an alert explaining that the prescription was not sent because the payment failed and asking them to update the payment method.
3. SMS alerts carry no health details and direct the patient to the portal (see EPIC-NOTIF-US-002).
4. [Needs Clarification — is the failed charge retried automatically before the patient is alerted (SRS assumes one retry)?]

#### AC-EPIC-PAY-US-010.2 — Recover the payment
1. On a payment decline the patient is shown a modal where they can change the payment method.
2. The patient can add a new card in the portal, after which the Physician can run the payment from the provider portal.
3. Alternatively, the patient can change the payment method and pay from the patient portal; the Physician is notified and then proceeds with the prescription.
4. Once payment succeeds, the prescription is sent and shown in the portal.
5. [Needs Clarification — how long a visit with a failed payment stays open before it closes, and its status meanwhile.]

### G. Traceability

| AC  | Rule                                       | Source                                                                                          |
| --- | ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| .1  | No Rx on failed payment; patient alert     | MOM 2026-11-02 §4 [00:10:00–00:15:00]; MOM 2026-10-29 §14 [01:05:00]; SRS US-12.4, Open Issue 3 |
| .2  | Modal to change method; two recovery paths | MOM 2026-11-02 §4 [00:15:00]; DQ-42 (status, retry window open)                                 |

## Story: EPIC-PAY-US-011 — Request a refund
**Summary:** As a Patient, I should be able to request a full refund from my visit in the portal within 48 hours of approval, choosing a reason such as a duplicate visit or a prescription not received at the pharmacy, so that I am not charged for care I did not receive.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PAY-US-011.1 — Request refund from the visit
1. A charged visit shows a Request refund button.
2. The patient selects a reason, adds details and submits the request.
3. Reasons offered are duplicate visit and prescription / medication not received at the pharmacy; dissatisfaction with the medication is not offered as a refund reason.
4. The refund request is made from the visit in the portal, and the provider approves or declines it.
5. [Needs Clarification — other qualifying reasons: Questions Sheet also lists unresolved prescription transmission failures and other errors that prevent delivery; Dr. Perez to send further scenarios.]

#### AC-EPIC-PAY-US-011.2 — 48-hour window
1. The Request refund option is shown for 48 hours after the visit is approved, then hidden.
2. [Needs Clarification — confirm the 48 hours start at visit approval, and whether a duplicate-visit refund is also limited to 48 hours (11-02 O5).]

#### AC-EPIC-PAY-US-011.3 — Full amount and outcome
1. A refund is for the full amount charged.
2. The request is not refunded automatically; it waits for the provider to approve or decline it.
3. When a request is declined, the reviewer can message the patient.
4. An approved refund shows as Refunded in the patient's Payments and on the receipt (see EPIC-PAY-US-007).

### G. Traceability

| AC  | Rule                                                       | Source                                                                                                               |
| --- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| .1  | Request refund button, reason, details; qualifying reasons | MOM 2026-11-02 §3 [00:05:00–00:10:00]; user decision 2026-11-03: portal Request refund, provider decides (supersedes Questions Sheet R6); Questions Sheet R5 |
| .2  | Visible 48 h after approval                                | MOM 2026-11-02 §3 [00:10:00], O5                                                                                     |
| .3  | Full amount; no automatic refund; decline with message     | MOM 2026-11-02 §3 [00:05:00–00:10:00]; Questions Sheet R5, R6; Questions Sheet R15 (refund information on receipt)   |

## Story: EPIC-NOTIF-US-002 — SMS Notifications
**Summary:** As a Patient, I should be able to receive text updates about my visit status, so that I know when to check my portal.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-NOTIF-US-002.1 — Visit status texts
1. The patient receives a text when the visit is approved and the prescription sent, not approved, referred, or when the Physician asks a follow-up question.
2. A text is also sent when the prescription is changed and when the card is charged.
3. A text is sent only if the patient has given SMS consent (see EPIC-NOTIF-US-006).
4. [Needs Clarification — which other events send a text (visit expiring soon, payment failed, new message reply, refund outcome)?]

#### AC-EPIC-NOTIF-US-002.2 — No PHI in texts
1. Text content is limited to a visit status notice and the portal URL; it never contains a condition, medication, pharmacy or other health detail.
2. Approved text: "Your Ecura Health visit is complete. Your prescription has been sent to your pharmacy. Log in to your portal for details. ecurahealth.com/portal"
3. Clarification text: "Your Ecura Health physician has a follow-up question about your visit. Log in to your portal to respond."
4. Referred text: "Your Ecura Health visit has been reviewed. Your physician recommends an in-person evaluation. Log in to your portal for details."
5. [Needs Clarification — rejection text: the EMR Dev Spec says "We were unable to approve your request at this time. Log in to your portal for details and next steps."; on 10-26 Dr. Perez suggested a generic "log in for details" notice for HIPAA reasons (10-26 O4). Which wording?]

#### AC-EPIC-NOTIF-US-002.3 — Sending limits and opt-out
1. No more than 3 texts are sent to a patient in any 24-hour period across all triggers.
2. A STOP reply is honoured immediately and no further texts are sent.

### G. Traceability

| AC  | Rule                                                              | Source                                                                                                                                         |
| --- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | SMS on approved, rejected/denied, changed, charged; consent first | MOM 2026-08-23 [00:27:40], [00:22:28], [00:47:04]; MOM 2026-10-29 §1 [00:00:00] (Twilio); EMR Dev Spec §2 sms_consent; SRS US-10.1 event table |
| .2  | No PHI in SMS; exact texts                                        | EMR Dev Spec §3.4; PRD §11.1; MOM 2026-10-26 O4                                                                                                |
| .3  | 3 per 24 h; STOP                                                  | EMR Dev Spec §6.3; PRD §11.1                                                                                                                   |

## Story: EPIC-NOTIF-US-003 — Email Notifications
**Summary:** As a Patient, I should be able to receive email confirmations of key visit events, so that I have a record outside the portal.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-NOTIF-US-003.1 — Visit event emails
1. The patient receives an email when the visit is submitted during review hours (B1), after hours (A2) or on a closed day (A3).
2. The patient receives an email when the visit is approved (B2), more information is needed (B3), not approved (B4), referred for in-person care (B5), expiring soon (B6) and expired (B7).
3. Each email includes the {visit_link} (or {conditions_link} for B7) and never shows an unfilled variable.
4. Submission emails state "You won't be charged unless your physician approves your visit."; the approved email states "Your card has been charged $39.99 for this visit."
5. [Needs Clarification — the approved email amount for refill visits ($49.99 vs $39.99) and for a visit with a note add-on]

#### AC-EPIC-NOTIF-US-003.2 — Health details in email
1. [Needs Clarification — the B-templates name {condition_name}, {medication_name} and {pharmacy_name}; the SRS rule is that email carries no condition or medication names, with details behind sign-in (DP 55). May emails name them?]
2. [Needs Clarification — the after-visit summary PDF is to be "attached to the approval notification"; is it attached to the email, or linked in the portal only?]
3. [Needs Clarification — use the built visit-status email wording or the Part B wording (Dr. Perez open item)?]

### G. Traceability

| AC  | Rule                                         | Source                                                                                      |
| --- | -------------------------------------------- | ------------------------------------------------------------------------------------------- |
| .1  | A2, A3, B1–B7 templates and wording          | New Auto-Response Templates pp. 2–7; MOM 2026-10-29 §1 [00:00:00] (email via AWS SES)       |
| .2  | PHI in email; AVS attachment; wording choice | New Auto-Response Templates p2 open items; SRS Epic 10; Requirements Summary L247; PRD §7.2 |

## Story: EPIC-NOTIF-US-005 — Prescription Status
**Summary:** As a Patient, I should be able to be notified once my prescription is sent to the pharmacy and see the final medication, dosage, instructions and precautions, so that I know what was prescribed even if it differs from what I chose.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-NOTIF-US-005.1 — Notice when the prescription is sent
1. When the visit is approved and the prescription is transmitted, the patient receives a notification (SMS per EPIC-NOTIF-US-002, email per EPIC-NOTIF-US-003).
2. No notification says the prescription was sent before transmission succeeds.

#### AC-EPIC-NOTIF-US-005.2 — Final prescription in the portal
1. The portal shows the final prescribed medication, dosage, instructions and relevant precautions for the visit.
2. Where the Physician changed the patient's chosen medication, the portal shows the final prescribed medication, not the patient's original choice.
3. No patient confirmation is required before a routine medication change is sent.

#### AC-EPIC-NOTIF-US-005.3 — Medication changed
1. The patient is notified when the medication was changed from their selection.
2. [Needs Clarification — when a prescription is corrected after transmission (original canceled, replacement issued), is the patient notified, and with what wording?]
3. [Needs Clarification — does the changed-medication notice say the medication changed, or only "log in for details", given SMS and email carry no PHI (DP 59)?]

### G. Traceability

| AC  | Rule                                                                      | Source                                                                                                                       |
| --- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| .1  | Notify after approval and transmission                                    | Questions Sheet R30 (§7 Edit Rx Q2); New Auto-Response Templates B2 p4; EMR Dev Spec §6.1 (failed transmission not approved) |
| .2  | Final medication, dosage, instructions, precautions; no confirmation step | Questions Sheet R30                                                                                                          |
| .3  | Notified if medication changed; post-transmission correction              | Client comment Patient Portal row 105; MOM 2026-08-23 [00:22:28]; Questions Sheet R29                                        |

## Story: EPIC-NOTIF-US-006 — Choose how I am contacted
**Summary:** As a Patient, I should be able to give or withdraw my SMS consent and choose my email notification preferences, so that I control how I am contacted.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-NOTIF-US-006.1 — Give SMS consent
1. SMS consent is off by default; no text is sent until the patient gives consent.
2. One consent question asks whether the patient wants text messages.
3. A patient who declines texts still receives email notifications.
4. [Needs Clarification — where the consent question is asked (account creation, intake consents or settings) and whether it is required to continue.]

#### AC-EPIC-NOTIF-US-006.2 — Change preferences in settings
1. The Notifications section of the account lets the patient turn text updates and email updates on or off.
2. Turning text updates off stops texts; a STOP reply also withdraws SMS consent immediately.
3. The current consent and preference values are saved to the patient record.
4. [Needs Clarification — which emails are still sent when email updates are off (e.g. approval, payment failed, receipts)?]

### G. Traceability

| AC  | Rule                                                                 | Source                                                                                          |
| --- | -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| .1  | sms_consent default FALSE; one consent question; email for decliners | EMR Dev Spec §2; MOM 2026-10-29 §10 [00:30:00]                                                  |
| .2  | Text/email preferences in settings; STOP                             | MOM 2026-10-29 §10 decision [00:30:00]; EMR Dev Spec §6.3; SRS US-8.11 (required email notices) |

---

# Section: Visit Management

## Story: EPIC-PORTAL-US-001 — Visit Status Tracking
**Summary:** As a Patient, I should be able to see my visit status (submitted, under review, clarification requested, approved, referred, not approved, closed – no patient response) and expected review time in real time, with an activity timeline of what has happened on the visit and an explanation of its pharmacy status, so that I know where my visit stands.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PORTAL-US-001.1 — Live visit status
1. An open visit shows exactly one current status from: Submitted, Under review, Clarification requested, Approved, Referred, Not approved, Closed – No Patient Response.
2. The status changes in the portal without the patient signing out and in again when the Physician acts on the visit.
3. The same status label is used for one visit on the home tracker, the Visits list and Payments.
4. A visit that closes after 72 hours without a reply to a clarification shows "Closed – No Patient Response" and $0 charged.
5. [Needs Clarification — the auto-response template B7 calls this state "Visit expired" and also uses it when the patient "didn't complete required steps"; confirm one patient-facing label and whether an unreviewed visit can also expire (expiry period is Dr. Perez's open item, DP 53).]

#### AC-EPIC-PORTAL-US-001.2 — Expected review time
1. While a visit is Submitted or Under review, the portal shows the expected review time.
2. A visit submitted during review hours shows "typically within 2 hours".
3. A visit submitted outside review hours or on a closed day shows the calculated {review_eta} / next opening ({reopen_time}) instead of the 2-hour promise.
4. [Needs Clarification — actual review hours and days: templates say 7am to 1am ET, but the hours and the days they apply are unconfirmed (MOM 11-02 O8; templates open item p2).]

#### AC-EPIC-PORTAL-US-001.3 — Activity timeline
1. The visit shows an activity timeline listing each event on the visit with its date and time (e.g. submitted, reviewed, clarification requested and answered, decision, prescription sent).
2. Events appear in the order they happened.
3. [Needs Clarification — the full list of timeline events is not defined by any client source (e.g. pharmacy change, payment failed, refund requested).]

#### AC-EPIC-PORTAL-US-001.4 — Pharmacy status explanation
1. After approval the visit shows the prescription's pharmacy status and the pharmacy it was sent to.
2. The pharmacy explanation states: "Pharmacies usually have prescriptions ready within a few hours, but timing varies, so you may want to call ahead."
3. If the payment fails at approval, the visit shows that the prescription was not sent and asks the patient to update the payment method (see EPIC-PAY stories for recovery).
4. [Needs Clarification — the list of pharmacy status values and their patient-facing explanations (SRS proposes Waiting for approval, Sent, Received by pharmacy, Failed, Cancelled).]

### G. Traceability

| AC  | Rule                                                               | Source                                                                                            |
| --- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| .1  | Live status list; closed after 72 h no reply, no Rx                | PRD §7.1; Questions Sheet R24; New Auto-Response Templates B7 p6–7                                |
| .2  | "typically within 2 hours"; {review_eta}/{reopen_time} after hours | New Auto-Response Templates p1 variables, A2 p2–3, A3 p3, B1 p4; MOM 2026-11-02 O8                |
| .3  | Visit tracker shows where the case stands                          | PRD §7.1; MOM 2026-10-29 §6 [00:15:00]; design portal visit "Activity" tab (UI only)              |
| .4  | B2 pharmacy wording; failed payment = no Rx + alert                | New Auto-Response Templates B2 p4; MOM 2026-11-02 §4 [00:15:00]; SRS Prescription entity (detail) |

## Story: EPIC-PORTAL-US-008 — Submission Confirmation
**Summary:** As a Patient, I should be able to see a confirmation when I submit my visit, with my selected medication's information, how my prescription will reach my pharmacy and when the Physician will review it, so that I know what happens next.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PORTAL-US-008.1 — Confirmation after submit
1. Submitting the visit opens a confirmation ("what happens next") screen stating the visit was submitted and is under review by the Physician.
2. The confirmation never says the visit is "accepted" or "approved".
3. The confirmation states "You won't be charged unless your physician approves your visit."
4. The visit appears in the patient's portal as Submitted / Under review (see EPIC-PORTAL-US-001).

#### AC-EPIC-PORTAL-US-008.2 — Review time on the confirmation
1. During review hours the confirmation says the physician will review it "typically within 2 hours".
2. Outside review hours the confirmation shows the {review_eta} and that the visit is in line for when review opens.
3. On a day marked closed, the confirmation shows the reopening time ({reopen_time}).

#### AC-EPIC-PORTAL-US-008.3 — Medication and pharmacy information
1. The confirmation shows the medication the patient selected, or that the Physician will choose when "let my physician choose" was picked.
2. The confirmation shows the selected pharmacy and that the prescription is sent electronically to it after approval.
3. If a work or school note was added, the confirmation shows it in the visit total (see EPIC-INTAKE stories for the note).
4. [Needs Clarification — which medication details the confirmation shows (name only, strength, directions?) and that the selection is a preference the Physician may change.]

#### AC-EPIC-PORTAL-US-008.4 — Confirmation message
1. A submission email is sent: B1 wording during review hours, A2 wording after hours, A3 wording on a closed day.
2. [Needs Clarification — whether Thinkitive's built visit-status emails or the Part B template wording is used (templates open item p2, DP 55).]

### G. Traceability

| AC  | Rule                                                                            | Source                                                                                                                                   |
| --- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Waiting screen "what happens next"; charge only on approval                     | MOM 2026-10-29 §5 [00:10:00–00:15:00]; New Auto-Response Templates B1 p4; Questions Sheet R5; SRS US-5.5 ("accepted"/"approved" wording) |
| .2  | 2-hour promise vs {review_eta}/{reopen_time}                                    | New Auto-Response Templates A2 p2–3, A3 p3, B1 p4                                                                                        |
| .3  | Medication preference; e-prescription to selected pharmacy; note added to total | MOM 2026-10-29 §5; MOM 2026-11-02 §5 [00:15:00], §6 [00:15:00]; Questions Sheet R30                                                      |
| .4  | B1/A2/A3 trigger rules; open item on built emails                               | New Auto-Response Templates p2–4                                                                                                         |

## Story: EPIC-PORTAL-US-003 — Visit History
**Summary:** As a Patient, I should be able to view my past visits with the condition, date, visit type and outcome, and search and filter them, so that I can refer back to the care I received.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PORTAL-US-003.1 — Visit list content
1. Every visit is listed with condition, date, visit type (Acute or Refill) and outcome.
2. Outcomes use the patient-facing status labels listed in AC-EPIC-PORTAL-US-001.1, never internal status codes.
3. Declined and referred visits show $0 charged.
4. Hard-stopped encounters never appear in the list.
5. [Needs Clarification — the design shows "Visit type: New visit"; confirm Acute / Refill (and whether Work/School Note is a third type).]

#### AC-EPIC-PORTAL-US-003.2 — Filter and search
1. Selecting a quick filter above the list narrows it to visits with the selected outcome; selecting All shows every visit again.
2. Visits are listed newest first.
3. [Needs Clarification — the filter values (design: All, In progress, Treated, Not treated) and which fields search matches (condition, date, visit ID?); no client source defines search.]

#### AC-EPIC-PORTAL-US-003.3 — Open a past visit
1. Selecting a visit opens its details; an approved visit links to its after-visit summary (EPIC-PORTAL-US-004).
2. A referred or not-approved visit opens the referral page (EPIC-REF-US-002).

### G. Traceability

| AC  | Rule                                                                                              | Source                                                                      |
| --- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| .1  | Condition, date, type (acute/refill), plain-language outcome; $0 declined/referred; no hard stops | Req Summary §4 L246, L248, L250; PRD §7.2; design-review GOV-025 / BA-029   |
| .2  | Visits with quick filters                                                                         | MOM 2026-10-29 §6 [00:15:00]; design capture-portal/portal_visits (UI only) |
| .3  | AVS on approved visits; referral page on declined/referred                                        | PRD §7.2; Req Summary §4 L247–248                                           |

## Story: EPIC-PORTAL-US-004 — Visit Summary
**Summary:** As a Patient, I should be able to view and download a condition-specific after-visit summary and read my care instructions and warning signs for each approved visit, so that I understand my treatment plan.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PORTAL-US-004.1 — AVS availability
1. Every approved visit generates a condition-specific after-visit summary (AVS) on physician approval.
2. The AVS is viewable and downloadable as a PDF from the visit record.
3. The AVS can be printed from the portal.
4. The approval notification links to the visit summary (B2 "{visit_link}").
5. Visits that are not approved have no AVS.

#### AC-EPIC-PORTAL-US-004.2 — AVS content
1. The AVS shows the treatment plan, dosing instructions and signs to watch for.
2. The AVS shows care instructions and warning signs taken from the condition's CIF end-of-visit content, not rewritten text.
3. A refill (bridge) visit AVS states that the refill is a bridge prescription and not a transfer of care.
4. The AVS does not let the patient print or download the prescription itself.
5. [Needs Clarification — the full AVS field list: the template ecura-avs-template-generic.html is named in the Req Summary but is not in the repo.]

#### AC-EPIC-PORTAL-US-004.3 — Records request
1. A patient asking for their visit summary by message receives D7, pointing to the summary in the portal where it can be downloaded or printed.

### G. Traceability

| AC  | Rule                                                                                        | Source                                                                                                          |
| --- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| .1  | AVS PDF per approved visit, view/download, on approval, attached to notification; printable | Req Summary §4 L247; PRD §7.2; MOM 2026-10-29 §6 [00:15:00]; New Auto-Response Templates B2 p4                  |
| .2  | Treatment plan, dosing, signs to watch for; refill = bridge; no printable Rx                | New Auto-Response Templates B2 p4; Req Summary L70; MOM 2026-11-02 §5 [00:15:00]; design-review CIF-UTI-013/022 |
| .3  | D7 records request                                                                          | New Auto-Response Templates D7 p11–12                                                                           |

## Story: EPIC-CLAR-US-001 — Clarification
**Summary:** As a Patient, I should be able to answer the Physician's clarification request in my portal and be reminded before it closes, so that my visit can continue to a decision.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-CLAR-US-001.1 — Clarification request received
1. When the Physician requests clarification, the visit status becomes "Clarification requested".
2. The patient receives the B3 message containing the Physician's question ({physician_question}) and a link to reply in the portal.
3. Any SMS says only that the physician has a follow-up question and to log in to the portal; it contains no clinical detail.

#### AC-EPIC-CLAR-US-001.2 — Answer in the portal
1. The visit shows a new step in the patient's stepper for the clarification, numbered per question (e.g. "question one of three").
2. The patient types a reply to each question, clicks Next, and the replies are sent to the Physician.
3. After the reply is sent, the visit returns to the Physician's queue with a "clarification received" badge.
4. Optional detail fields are limited to 300 characters.
5. [Needs Clarification — whether the patient can attach a new photo to a clarification reply (SRS only).]

#### AC-EPIC-CLAR-US-001.3 — Reminders and closure
1. The 72-hour timer starts when the clarification request is sent.
2. A reminder is sent 24 hours after the request and a final reminder at 48 hours, stating the visit will close after 72 hours.
3. With no reply by 72 hours, the visit closes automatically as "Closed – No Patient Response", no prescription is issued and the patient is not charged.
4. On closure the patient receives the B7 message with a link to start a new visit.
5. [Needs Clarification — the templates provide one "expiring soon" message (B6); confirm whether B6 is used for both the 24-hour and 48-hour reminders.]

### G. Traceability

| AC  | Rule                                                                                | Source                                                                              |
| --- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| .1  | B3 with physician question; SMS log-in only                                         | New Auto-Response Templates B3 p4–5; EMR Dev Spec §3.4 (emr-dev-spec digest L82–87) |
| .2  | Stepper step per question; "clarification received" badge; 300-char cap             | MOM 2026-11-02 §2 [00:05:00], §7 [00:15:00]; Req Summary §3 / L337                  |
| .3  | 72 h from request; reminders 24 h and 48 h; Closed – No Patient Response, no Rx, $0 | Questions Sheet R24, R25; New Auto-Response Templates B6 p6, B7 p6–7; PRD §8.7      |

## Story: EPIC-REF-US-002 — Portal Referral
**Summary:** As a Patient, I should be able to view a referral page for a visit that was not approved or was referred, with the next step, the Physician's note and $0 charged, so that I know where to get in-person care.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-REF-US-002.1 — Referral page in the portal
1. A visit declined at physician review, or referred for in-person care, shows the referral page in the portal.
2. The page states plainly that the patient was not charged ($0).
3. The page shows the Physician's note when the Physician adds one.
4. Notifications (B4 / B5) send the patient to the portal; details are visible only after sign-in and SMS carries no reason.

#### AC-EPIC-REF-US-002.2 — Next step
1. A not-approved visit recommends seeing a primary care provider or an urgent care clinic.
2. A referred visit shows the urgency the Physician selected: today at an urgent care clinic, or right away at an emergency room, and "If you think you are having a medical emergency, call 911."
3. The page lists primary care plus at least two urgent cares near the patient's current device location.
4. [Needs Clarification — fallback when the patient denies location access, and the data source for urgent cares (MOM 11-02 O10).]
5. [Needs Clarification — the design offers a "Specialist" next step; the client templates give only urgent care / emergency room (B5) and primary care / urgent care (B4). Confirm the allowed levels.]

#### AC-EPIC-REF-US-002.3 — Reason shown
1. [Needs Clarification — Req Summary says the portal page shows "the clinical reason"; Questions Sheet R33 says the referral must NOT disclose the specific red flag, response or exclusion criteria. Confirm what reason text, if any, appears for physician declines and referrals.]

#### AC-EPIC-REF-US-002.4 — Print
1. The referral page prints as a legible one-page document with Ecura identification, date, the recommended level of care and no navigation, buttons or background chrome.

### G. Traceability

| AC  | Rule                                                                                | Source                                                                                                             |
| --- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| .1  | Portal referral page for declined/referred; $0; physician note; log in for details  | Req Summary §2 L153–162, §4 L248; New Auto-Response Templates B4 p5, B5 p5–6; SRS US-8.5                           |
| .2  | PCP/urgent care (B4); UC/ER urgency (B5); PCP + 2 urgent cares near device location | New Auto-Response Templates B4 p5, B5 p6; MOM 2026-10-29 §12 [00:40:00]; MOM 2026-11-02 O10; design-review REJ-011 |
| .3  | Clinical reason vs no trigger disclosure                                            | Req Summary L159, L248 vs Questions Sheet R33; MOM 2026-10-26 §4                                                   |
| .4  | Print stylesheet one-page                                                           | Req Summary §2 L159                                                                                                |

## Story: EPIC-REF-US-004 — Portal Referral
**Summary:** As a Patient, I should be able to download my In-Person Care Recommendation as a PDF from my portal, so that I can take it with me when I seek care.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-REF-US-004.1 — Download the recommendation
1. A visit stopped by a red flag shows the In-Person Care Recommendation immediately after submission.
2. The same document is downloadable as a PDF from the visit in the portal.
3. No prescription is issued and the patient is not charged.
4. [Needs Clarification — Req Summary says "referrals are pages, not files" and the AVS is the only PDF; Questions Sheet R33 (newer, higher) requires a portal PDF. Confirm the PDF replaces the page-only rule, and whether physician referrals/declines (EPIC-REF-US-002) also get the PDF.]

#### AC-EPIC-REF-US-004.2 — Document fields
1. The PDF shows the Ecura Health logo and business name and the title "In-Person Care Recommendation".
2. The PDF shows the patient's full name, date of submission and the condition selected.
3. The PDF shows the standardized message that Ecura Health cannot provide treatment for the concern through its asynchronous service.
4. The PDF shows the recommended level of care: Urgent Care (nearest urgent care facility) or Emergency (immediate emergency evaluation, including calling 911 when appropriate), and states that no consultation fee was charged.
5. Layout and wording are the same for every condition; only the condition and level of care vary.

#### AC-EPIC-REF-US-004.3 — Level of care and privacy
1. When more than one red flag is triggered, the highest urgency (Emergency over Urgent Care) is shown.
2. The PDF never shows the triggering red flag, questionnaire response or exclusion criteria.
3. Non-urgent eligibility exclusions do not generate an urgent-care recommendation.
4. [Needs Clarification — the R33 examples include levels other than Urgent Care / Emergency (e.g. "OB/GYN or appropriate in-person provider"); confirm whether the PDF supports more than the two levels.]

### G. Traceability

| AC  | Rule                                                                        | Source                                             |
| --- | --------------------------------------------------------------------------- | -------------------------------------------------- |
| .1  | Shown after submission; PDF in portal; no Rx, no charge                     | Questions Sheet R33; Req Summary L149 (conflict)   |
| .2  | Eight document fields; standardized across conditions                       | Questions Sheet R33                                |
| .3  | Highest urgency wins; no trigger disclosure; non-urgent exclusions separate | Questions Sheet R33 (and Comments column examples) |

## Story: EPIC-PORTAL-US-006 — New Visit
**Summary:** As a Patient, I should be able to start a new visit from my portal without re-entering information already on file, so that I can get care for another issue quickly.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PORTAL-US-006.1 — Start from the portal
1. The portal has a New visit action that opens the same visit options as Get Treatment Now (new visit and refill options).
2. The new visit follows the same stepper flow as a first visit.
3. After submission the new visit appears in the visit list as under review.
4. A new visit can also be started from a not-approved visit (same or another condition) and is charged only if approved.

#### AC-EPIC-PORTAL-US-006.2 — Information not re-asked
1. The current-state question is asked on every new visit, and the state hard stop applies (see EPIC-ELIG stories).
2. Date of birth and sex at birth are not re-asked; the stored date of birth is used for the age check.
3. Information already on file (such as payment history) is not re-entered.
4. [Needs Clarification — the exact list of fields reused versus re-confirmed (allergies, current medications, pharmacy, card, ID).]
5. [Needs Clarification — whether a patient may start a new visit for a condition that already has an open visit.]

### G. Traceability

| AC  | Rule                                                                                  | Source                                                                                           |
| --- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| .1  | New visit from portal, same stepper, "under review"; Get Treatment Now refill section | MOM 2026-10-29 §9 [00:25:00]; MOM 2026-11-02 §1 [00:00:00]; findings.md 2026-10-29 (PORTAL-006)  |
| .2  | Only state re-asked; DOB stored; no re-entry of data on file                          | MOM 2026-11-02 §9 [00:30:00]; MOM 2026-10-29 §9–10 [00:25:00–00:30:00]; website-flow-evidence.md |

## Story: EPIC-PORTAL-US-007 — Prescriptions
**Summary:** As a Patient, I should be able to view, search and filter my current and past prescriptions with their pharmacy status, so that I know what to collect and when I need a refill visit.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PORTAL-US-007.1 — Prescription list
1. Each prescription shows medication, dosage, date and the pharmacy it was sent to, with its pharmacy status.
2. The list shows current prescriptions by default, with an option to see all.
3. The list is read-only; the patient cannot edit a prescription or request a refill from it.
4. The patient cannot print or download the prescription itself.

#### AC-EPIC-PORTAL-US-007.2 — Search and filter
1. [Needs Clarification — filter values (design: All, Current, Past) and which fields search matches; no client source defines prescription search.]

#### AC-EPIC-PORTAL-US-007.3 — Refill entry and pharmacy
1. [Needs Clarification — Req Summary/PRD say no refill button on this screen ("refills are new visits"); MOM 10-29 shows "Start a refill visit" on the visit card for eligible conditions and the design puts it on Prescriptions. Confirm whether a "Start a refill visit" link may appear here.]
2. A pharmacy change is available only before the Physician submits the prescription; afterwards the patient is told to ask the pharmacy to transfer it (see EPIC-FUL-US-004).

### G. Traceability

| AC  | Rule                                                                               | Source                                                                                    |
| --- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| .1  | Medication, dosage, date, pharmacy; read-only; current by default; no printable Rx | Req Summary §4 L249; PRD §7.3; MOM 2026-10-29 §6 [00:15:00]; MOM 2026-11-02 §5 [00:15:00] |
| .2  | Filters shown in design only                                                       | design capture-portal/portal_prescriptions (UI only)                                      |
| .3  | Refill link conflict; pharmacy change before submission                            | Req Summary L249 vs MOM 2026-10-29 §6 [00:20:00]; design-review BA-027; MOM 2026-11-02 §5 |

## Story: EPIC-PORTAL-US-009 — Consent Records
**Summary:** As a Patient, I should be able to view the consents I gave, each with its date, so that I have a record of what I agreed to.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PORTAL-US-009.1 — Consent list
1. The Account area has a Consents section listing every consent the patient gave.
2. Each consent shows its name, status and the full date it was given (day, month, year).
3. The SMS opt-in is listed with its date; a patient who did not opt in is shown as not consented.
4. [Needs Clarification — the final consent list: forms are still with Dr. Perez's lawyers (placeholders until then); the client prototype shows HIPAA consent, Telemedicine consent and SMS opt-in.]

#### AC-EPIC-PORTAL-US-009.2 — Consent document
1. Each consent links to the form the patient agreed to.
2. [Needs Clarification — whether the patient can download the signed form, and whether a consent can be withdrawn or updated from the portal (prototype: "Contact support to update consent records").]

### G. Traceability

| AC  | Rule                                                                                                   | Source                                                                                                                                      |
| --- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| .1  | Account consent records; consents captured as checkboxes with linked forms before payment; sms_consent | EMR Dev Spec §3.5 and §2 (emr-dev-spec digest L27, L90); MOM 2026-10-29 §8 [00:20:00], O11; prototypes.md L2895–2899; design-review PRP-019 |
| .2  | Checkbox links to the actual form                                                                      | MOM 2026-10-29 §8 [00:20:00]; SRS US-8.11 (View/Download, detail)                                                                           |

## Story: EPIC-PORTAL-US-010 — Visit Cancellation
**Summary:** As a Patient, I should be able to cancel my visit before the Physician decides, so that I am not charged for care I no longer need.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PORTAL-US-010.1 — Cancel before a decision
1. [Needs Clarification — whether patients may cancel a waiting visit (Discussion Point 54); these AC apply only if allowed.]
2. While no physician decision has been made, the patient can select "Cancel my visit" on the visit.
3. Once the Physician has made a decision, the cancel option is not available.
4. [Needs Clarification — whether "Cancel my visit" is a button on the visit or a structured message topic, and whether a confirmation step is shown.]

#### AC-EPIC-PORTAL-US-010.2 — Result of cancelling
1. The cancelled visit leaves the Physician's queue and is not charged.
2. The visit shows a cancelled outcome and $0 in the patient's visit list and payments.
3. The patient receives D2: "Your visit for {condition_name} has been canceled, and you have not been charged." with a link to start a new visit ({conditions_link}).

### G. Traceability

| AC  | Rule                                                                        | Source                                                                                                                |
| --- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| .1  | "Cancel my visit" before a physician decision; cancellation not yet allowed | New Auto-Response Templates D2 p9 "[only if cancellation is allowed]", open item p2; findings.md 2026-10-29 S5, DP 54 |
| .2  | D2 text; $0; "cancelled" outcome exists in analytics                        | New Auto-Response Templates D2 p9; MOM 2026-11-02 §7 [00:15:00]; SRS US-5.7 (detail)                                  |

## Story: EPIC-PORTAL-US-011 — Portal Access
**Summary:** As a Patient, I should be able to keep using my portal after my visit and messaging window end, so that I can see my records and start new visits.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PORTAL-US-011.1 — Access is kept
1. The patient can still sign in to the portal after a visit is completed and its messaging window has ended.
2. Past visits, after-visit summaries, prescriptions, payments and consents stay viewable.
3. The patient can start a new visit from the portal (EPIC-PORTAL-US-006).

#### AC-EPIC-PORTAL-US-011.2 — Messaging after the window
1. After the messaging window ends, with no other visit in review, the new-message option for that visit is disabled and a disclaimer recommends in-person follow-up.
2. [Needs Clarification — when the one-week window starts: visit approval (10-26) or submission of payment and questionnaire (10-29) (MOM 10-29 O2); covered by EPIC-MSG stories.]

### G. Traceability

| AC  | Rule                                                                           | Source                                                                            |
| --- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| .1  | "No need to revoke the access… the portal access is like… the patient's chart" | MOM 2026-10-29 §9 [00:25:00]                                                      |
| .2  | Disable new message after one week; disclaimer; start-point conflict           | MOM 2026-10-29 §7 [00:15:00–00:20:00], O2; MOM 2026-10-26 §15 [01:25:00–01:30:00] |

## Story: EPIC-INTAKE-US-018 — Work Note
**Summary:** As a Patient, I should be able to download my approved note from the portal, so that I can give it to my employer or school.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-INTAKE-US-018.1 — Note available after approval
1. When the Physician approves the note, it is placed in the patient's portal on the visit and can be downloaded as a PDF.
2. No note is available before approval or on a visit that is not approved.
3. The patient is notified that the note is ready; any SMS says only to log in for details.
4. [Needs Clarification — the provider flow (view request, write note, patient views/downloads) has not been shown (MOM 11-02 A2).]

#### AC-EPIC-INTAKE-US-018.2 — Note content
1. The note title reads "MEDICAL EXCUSE NOTE — WORK ABSENCE" or "— SCHOOL ABSENCE" to match the note requested.
2. The note shows Note ID, Issued date (approval date), patient full legal name, date of birth, the submission date, the absence start date, last day of absence and return date.
3. Employer/School and ATTN rows are shown only when filled in; blank rows are hidden.
4. The Clinical format adds Condition, Symptoms (at least 2, comma-separated) and Symptom Status (Improving / Resolved); the General format says "and reported a medical illness" and omits these rows.
5. The note shows the fixed Telehealth Disclosure, Scope Limitation and "NOT FOR USE WITH" text, the physician signature image, name, NPI and the license for the patient's state.

#### AC-EPIC-INTAKE-US-018.3 — Charge
1. [Needs Clarification — SRS says the card is charged when the note is issued; MOM 11-02 says the note charge is added to the visit total at intake. Confirm when the note fee is charged and whether it is charged if the visit itself is not approved.]
2. [Needs Clarification — the note fee: the add-on price is not set (MOM 11-02 O6, A21); the client prototype shows $39.99 for a standalone note visit.]

#### AC-EPIC-INTAKE-US-018.4 — Note is fixed after issue
1. [Needs Clarification — whether an issued note can be corrected or reissued (SRS: "Issued notes can't be changed"; no client source).]

### G. Traceability

| AC  | Rule                                                  | Source                                                                                                                       |
| --- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| .1  | Note delivered to portal after approval, PDF download | prototypes.md L2438, L2478; SRS US-7.3; MOM 2026-11-02 §6 [00:25:00–00:30:00], A2                                            |
| .2  | Note fields, General vs Clinical, optional rows       | Ecura-Work-School-Note-Template-Fields.pdf; Ecura-Sample-Work/School-Note-General/Clinical.pdf; MOM 2026-11-02 A8 [00:55:00] |
| .3  | Charge timing and price conflict                      | SRS US-7.3 vs MOM 2026-11-02 §6 [00:15:00], O6; MOM 2026-10-29 §11 [00:35:00]                                                |
| .4  | Locked note (SRS only)                                | SRS US-7.3                                                                                                                   |

## Story: EPIC-PORTAL-US-012 — Portal Home
**Summary:** As a Patient, I should be able to see my active or unfinished visit and recent records when I sign in, so that I see what needs my attention first.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PORTAL-US-012.1 — Active visit first
1. After sign-in, home shows the active visit with its status steps (submitted → under review → decision → prescription received) and the expected review time (EPIC-PORTAL-US-001).
2. A visit waiting on the patient (clarification requested, payment failed) is shown on home with the action to take.
3. An unfinished visit is shown on home with an option to continue it (EPIC-PORTAL-US-013).

#### AC-EPIC-PORTAL-US-012.2 — Recent records
1. Home shows the patient's most recent prescriptions, most recent visits and messages, newest first.
2. Home shows the pharmacy and payment card on file.
3. Home offers New visit and Message actions.
4. [Needs Clarification — the message shown when the patient has no visits yet, and how many recent prescriptions and visits Home lists.]

### G. Traceability

| AC  | Rule                                                 | Source                                                                                      |
| --- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| .1  | Home shows visit status steps; ETA                   | MOM 2026-10-29 §6 [00:15:00]; PRD §7.1; MOM 2026-11-02 §2, §4                               |
| .2  | Prescriptions, visits, messages, on-file information | MOM 2026-10-29 §5–6 [00:15:00]; design capture-portal/portal (UI only); SRS US-8.1 (detail) |

## Story: EPIC-PORTAL-US-013 — Unfinished Visit
**Summary:** As a Patient, I should be able to leave an unfinished visit and return to the exact step later, so that I do not lose my progress.
**AC status:** Approved

### C. Acceptance Criteria

#### AC-EPIC-PORTAL-US-013.1 — Save and resume
1. A visit left before submission is saved with the answers already given.
2. Portal home shows the unfinished visit with the steps that remain.
3. Resuming opens the exact step where the patient stopped, with earlier answers kept.
4. An unfinished visit is never charged and never reaches the Physician's queue.
5. Nothing is saved for a visitor who stopped at an eligibility hard stop (no account exists).

#### AC-EPIC-PORTAL-US-013.2 — Expiry of an unfinished visit
1. [Needs Clarification — how long an unfinished visit is kept before it expires (SRS proposes 14 days, configurable; no client source) and the message shown when an expired one is opened.]
2. [Needs Clarification — whether the current-state question is re-asked when a patient resumes on a later day.]
3. [Needs Clarification — whether Ecura follows up patients who drop off mid-process (10-26 O3, drop-off capture still open).]

### G. Traceability

| AC  | Rule                                                                 | Source                                                                                              |
| --- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| .1  | Unfinished visit on home; resume at exact step; no data on hard stop | SRS US-4.9 (detail); MOM 2026-10-26 §3 [00:05:00–00:10:00]; Req Summary §2 L150; Questions Sheet R5 |
| .2  | Draft expiry and drop-off follow-up open                             | SRS US-4.9; MOM 2026-10-26 O3; MOM 2026-10-29 A26                                                   |

---

## H. Publishing and Verification Status
| Story | Jira | User Stories Sheet | Local Markdown | Outstanding actions |
|-------|------|--------------------|----------------|---------------------|
| Website Flow (14 stories with AC) | Not selected | Updated — column M added, rows 4, 6–14, 16–19 written and verified 2026-11-03 | Saved | 28 open questions |
| EPIC-WEB-US-002, EPIC-WEB-US-005 | Not selected | Not written (Covered) | Saved | — |
| Other sections (66 stories) | Not selected | Updated — written in 3 batches 2026-11-03 (27 + 20 + 19) after a Sheets read-quota interruption; all 80 cells verified by read-back | Saved | 212 open questions |
| 13 Covered stories (FUL-002, INTAKE-002/004/005, MED-001, MSG-008/014, PAY-006, PORTAL-002/005, NOTIF-004) | Not selected | Not written (Covered) | Saved | — |

## I. Final Metrics (Website Flow)
| Metric | Count |
|--------|-------|
| Stories processed | 16 (14 with AC, 2 Covered) |
| AC sections drafted | 46 |
| Impacted features / workflows | 1 (public website → eligibility → account activation) |
| Open questions ([Needs Clarification]) | 28 |

## Sources not read
- BA files `Call notes.docx`, `Deviation sheet.docx`, `Questions asked in the call.docx` (no text version); the "New Auto-Response Templates" PDF; the live design (30-Oct capture used; predates 11-02 changes); no 2026-11-02 transcript (MOM used).

## I-2. Metrics — whole Patient Portal tab
| Metric | Count |
|--------|-------|
| Stories with AC | 80 (14 Website Flow + 66 other sections) |
| Covered stories left blank | 15 |
| AC sections | 242 |
| Open questions ([Needs Clarification]) | 212 |
