# Failed Scenarios — 01 Website Flow

- **Source:** 1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E → tab "01 Website Flow"
- **Run date:** 2026-12-07
- **Run totals:** Pass 54 · Fail 17 · Unable to Execute 61 · Invalid 5 · Not run 0
- **Failed:** 17 (confirmed application failures only)

| # | Priority | Scenario | Related Jira |
|---|---|---|---|
| TS-WEB-014 | P1 | First screen states the $39.99 flat visit fee, that the patient is charged only if the physician approves, and that $0 is charged if not approved | None found (ECURA bugs searched 2026-12-07) |
| TS-WEB-016 | P2 | Website states the visit fee does not include medication, which the patient pays at the pharmacy | None found (ECURA bugs searched 2026-12-07) |
| TS-ELIG-005 | P2 | Submitting the eligibility form with any required field empty or whitespace-only is blocked with a field-level error and nothing is evaluated or stored | None found (ECURA bugs searched 2026-12-07) |
| TS-ELIG-053 | P2 | Date-of-birth picker boundaries: today is the latest selectable date, tomorrow cannot be chosen, and the earliest selectable year follows the confirmed rule | None found (ECURA bugs searched 2026-12-07) |
| TS-ELIG-018 | P2 | A new eligibility check using the email of an existing patient account does not create a second account or overwrite the existing one | None found (ECURA bugs searched 2026-12-07) |
| TS-ELIG-054 | P2 | Hard-stop screen names the condition, lists each answer the visitor gave and gives a reason only for the requirement that failed | None found (ECURA bugs searched 2026-12-07) |
| TS-ELIG-035 | P1 | The hard-stop screen offers no "Change my answer" option; Continue is disabled and "Return to conditions" is offered | None found (ECURA bugs searched 2026-12-07) |
| TS-WEB-020 | P3 | Footer links Privacy, Terms, HIPAA Notice, Physician Credentials and Contact each open their own page with content (no empty anchors) | None found (ECURA bugs searched 2026-12-07) |
| TS-WEB-021 | P4 | Footer and its 5 links are present and working on every public website page | None found (ECURA bugs searched 2026-12-07) |
| TS-WEB-022 | P2 | Privacy, Terms and HIPAA Notice pages show the client-supplied legal text and the correct legal entity name | None found (ECURA bugs searched 2026-12-07) |
| TS-WEB-023 | P3 | Contact page shows the practice contact details | None found (ECURA bugs searched 2026-12-07) |
| TS-WEB-029 | P3 | Physician Credentials page shows each physician's name, board certification, NPI and "Licensed in" state badges, and no licence numbers or expiry dates | None found (ECURA bugs searched 2026-12-07) |
| TS-WEB-064 | P3 | "Find your state" on Physician Credentials filters the licence-state list by full, partial and mixed-case names and handles no match | None found (ECURA bugs searched 2026-12-07) |
| TS-WEB-040 | P3 | A direct link to a Coming soon, Archived or non-existent condition shows no condition page and no Start visit | ECURA-492 (related: Coming soon conditions shown on the website; status Review by QA) |
| TS-WEB-070 | P3 | Website copy says "No account needed to check if you're eligible." and the account is created only after the eligibility questions pass | None found (ECURA bugs searched 2026-12-07) |
| TS-WEB-059 | P3 | Intake time stated in How it works matches the intake time on the condition page | ECURA-494 (related: How it works copy; status Ready to QA) |
| TS-ELIG-051 | P2 | Repeated eligibility submissions from one visitor are rate limited and create no partial or duplicate records | None found (ECURA bugs searched 2026-12-07) |

## #TS-WEB-014 — First screen states the $39.99 flat visit fee, that the patient is charged only if the physician approves, and that $0 is charged if not approved

- **Module / Type / Priority:** Price on First Screen / P1
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the home page at 1440 px
   2. Resize to 390 px and reload
- **Expected:** $39.99 + charged only if approved + $0 if not approved on the first mobile screen
- **Actual:** {"fee":false,"approve":true,"zero":false} (true = visible without scrolling)
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-014-a1-first-screen-mobile-390-px.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-014-a1-first-screen-mobile-390-px.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/ (title "Ecura Health — Physician-reviewed treatment, $39.99 only if approved")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-WEB-014)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-WEB-016 — Website states the visit fee does not include medication, which the patient pays at the pharmacy

- **Module / Type / Priority:** Medication Cost / P2
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the home page
   2. Select "When will my visit be reviewed?"
   3. Select "Which states do you serve?"
   4. Select "How much does a visit cost?"
   5. Open the UTI condition page
- **Expected:** "The $39.99 visit fee covers your physician review. Medication is paid for separately at your pharmacy."
- **Actual:** no statement that the fee excludes medication — FAQ "How much does a visit cost?": An acute visit is $39.99 and a refill is $49.99. You are only charged if the physician approves your visit.
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-016-a1-home-page-says-medication-is-paid-separa.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-016-a1-home-page-says-medication-is-paid-separa.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/conditions/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "UTI · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-WEB-016)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-ELIG-005 — Submitting the eligibility form with any required field empty or whitespace-only is blocked with a field-level error and nothing is evaluated or stored

- **Module / Type / Priority:** Eligibility Form / P2
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the eligibility form for UTI
   2. Fill every field with passing values
   3. Set Legal first name to empty
   4. Set Legal first name to spaces only
   5. Set Legal last name to empty
   6. Set Legal last name to spaces only
   7. Set Email address to empty
   8. Set Mobile number to empty
   9. Reopen the form and fill everything except state
   10. Reopen the form and fill everything except dob
   11. Reopen the form and fill everything except sex
- **Expected:** submission blocked and the field flagged for each case
- **Actual:** Legal first name empty: blocked, no field message ; Legal first name spaces: blocked, "Enter your legal first name." ; Legal last name empty: blocked, no field message ; Legal last name spaces: blocked, "Enter your legal last name." ; Email address empty: blocked, no field message ; Mobile number empty: blocked, no field message
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-005-a1-each-empty-or-spaces-only-text-field-blo.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-005-a1-each-empty-or-spaces-only-text-field-blo.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/visit/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "Online visit · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-ELIG-005)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-ELIG-053 — Date-of-birth picker boundaries: today is the latest selectable date, tomorrow cannot be chosen, and the earliest selectable year follows the confirmed rule

- **Module / Type / Priority:** Eligibility Form / P2
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the date-of-birth picker
- **Expected:** today selectable
- **Actual:** today (2026-12-07) is disabled in the calendar; the latest selectable date is yesterday
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-053-a1-today-can-be-selected-and-then-stops-as-.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-053-a1-today-can-be-selected-and-then-stops-as-.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/visit/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "Online visit · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-ELIG-053)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-ELIG-018 — A new eligibility check using the email of an existing patient account does not create a second account or overwrite the existing one

- **Module / Type / Priority:** Eligibility Result / P2
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. As a signed-out visitor, open the UTI eligibility form
   2. Fill the form with the existing patient email and passing values
   3. Select Check eligibility
- **Expected:** "An account with this email already exists. Sign in or reset your password." + Sign in / Reset password links
- **Actual:** An account with this email already exists. Sign in or reset your password. — links: none
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-018-a1-message-an-account-with-this-email-alrea.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-018-a1-message-an-account-with-this-email-alrea.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/visit/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "Online visit · Ecura Health")
- **Console errors:** Failed to load resource: the server responded with a status of 409 ()
- **Failed requests:** none
- **HTTP errors:** 409 POST https://api.qa.ecurahealth.com/api/v1/auth/patients/register
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-ELIG-018)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-ELIG-054 — Hard-stop screen names the condition, lists each answer the visitor gave and gives a reason only for the requirement that failed

- **Module / Type / Priority:** Restricted State / P2
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the UTI eligibility form
   2. Open the UTI eligibility form
   3. Fill the form (New York, adult, female)
   4. Select Check eligibility
- **Expected:** the visitor's answers (state, date of birth, sex) listed with the failing one explained
- **Actual:** the stop pop-up shows only the reason and the recommended level of care; no list of the visitor's answers: UTI In-person care recommended Service not available in your state Ecura Health is not currently available in New York. Please contact your primary care provider or visit an urgent care clinic. You ha
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-054-a1-lists-each-answer-the-visitor-gave-with-.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-054-a1-lists-each-answer-the-visitor-gave-with-.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/visit/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "Online visit · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-ELIG-054)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-ELIG-035 — The hard-stop screen offers no "Change my answer" option; Continue is disabled and "Return to conditions" is offered

- **Module / Type / Priority:** Stop Behaviour / P1
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the UTI eligibility form
   2. Open the UTI eligibility form
   3. Fill the form (date of birth 2010-05-03)
   4. Select Check eligibility
   5. Select Return to conditions
- **Expected:** no "Change my answer" or back-to-answer option on the hard stop
- **Actual:** the stop pop-up offers a "Change my answer" button; selecting it returns to the filled form, where the answer can be changed and resubmitted
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-035-a1-no-change-my-answer-option.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-035-a1-no-change-my-answer-option.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/conditions (title "Browse all conditions · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-ELIG-035)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-WEB-020 — Footer links Privacy, Terms, HIPAA Notice, Physician Credentials and Contact each open their own page with content (no empty anchors)

- **Module / Type / Priority:** Footer Links / P3
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the home page footer
   2. Select Privacy in the footer
   3. Select Terms in the footer
   4. Select HIPAA Notice in the footer
   5. Select Physician Credentials in the footer
   6. Select Contact in the footer
- **Expected:** Privacy, Terms, HIPAA Notice, Physician Credentials and Contact each open a page with content
- **Actual:** Privacy (/privacy) → "Page not found" ; Terms (/terms) → "Page not found" ; HIPAA Notice (/hipaa-notice) → "Page not found" ; Physician Credentials (/physician-credentials) → "Our Physicians" ; Contact (/contact) → "Page not found"
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-020-a1-each-footer-link-opens-its-own-page-with.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-020-a1-each-footer-link-opens-its-own-page-with.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/contact (title "Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-WEB-020)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-WEB-021 — Footer and its 5 links are present and working on every public website page

- **Module / Type / Priority:** Footer Links / P4
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the home page
   2. Select Privacy in the footer
   3. Select Terms in the footer
   4. Select HIPAA Notice in the footer
   5. Select Physician Credentials in the footer
   6. Select Contact in the footer
   7. Open home
   8. Open Browse all conditions
   9. Open category page
   10. Open condition page
   11. Open Physician Credentials
- **Expected:** 5 working links
- **Actual:** Privacy → "Page not found" ; Terms → "Page not found" ; HIPAA Notice → "Page not found" ; Physician Credentials → "Our Physicians" ; Contact → "Page not found"
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-021-a1-the-5-footer-links-work.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-021-a1-the-5-footer-links-work.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/physician-credentials (title "Physician Credentials \| Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-WEB-021)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-WEB-022 — Privacy, Terms and HIPAA Notice pages show the client-supplied legal text and the correct legal entity name

- **Module / Type / Priority:** Legal Content / P2
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the home page
   2. Open /privacy
   3. Open /terms
   4. Open /hipaa-notice
- **Expected:** each legal page shows the client-supplied text
- **Actual:** /privacy → "Page not found" ; /terms → "Page not found" ; /hipaa-notice → "Page not found"
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-022-a1-privacy-terms-and-hipaa-notice-pages-sho.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-022-a1-privacy-terms-and-hipaa-notice-pages-sho.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/hipaa-notice (title "Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-WEB-022)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-WEB-023 — Contact page shows the practice contact details

- **Module / Type / Priority:** Contact Page / P3
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the home page
   2. Select Contact in the footer
- **Expected:** support phone, support email, business address and review hours
- **Actual:** /contact → Page not found The page you're looking for doesn't exist. Go to home
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-023-a1-contact-page-shows-the-practice-contact-.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-023-a1-contact-page-shows-the-practice-contact-.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/contact (title "Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-WEB-023)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-WEB-029 — Physician Credentials page shows each physician's name, board certification, NPI and "Licensed in" state badges, and no licence numbers or expiry dates

- **Module / Type / Priority:** Physician Credentials / P3
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (reviewed)
- **Attempts:** 1
- **Steps:**
   1. Open the home page
   2. Select Physician Credentials in the footer
   3. Open JJ Janhavi J, md
   4. Open JS John Stefff, MD
   5. Open MT Mike Tyson, 1007
   6. Open PP Peter Parker, MD
   7. Open PN Priya Nair, MD
   8. Open RD Rosa Delgado, MD
- **Expected:** name, NPI and one licensed-state badge per state for each physician
- **Actual:** JS John Stefff, MD: no licensed states [JS John Stefff, MD NPI 5555555555] ; PP Peter Parker, MD: no licensed states [PP Peter Parker, MD NPI 7896541230] ; PN Priya Nair, MD: no licensed states [PN Priya Nair, MD NPI 1739056285] ; RD Rosa Delgado, MD: no licensed states [RD Rosa Delgado, MD NPI 1648293755]
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-029-a1-each-physician-shows-name-npi-and-licens.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-029-a1-each-physician-shows-name-npi-and-licens.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/physician-credentials (title "Physician Credentials \| Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-WEB-029)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-WEB-064 — "Find your state" on Physician Credentials filters the licence-state list by full, partial and mixed-case names and handles no match

- **Module / Type / Priority:** Physician Credentials / P3
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open Physician Credentials
   2. Open every physician
- **Expected:** a "Find your state" field filtering the licence states
- **Actual:** no "Find your state" (or any search) field on Physician Credentials; each physician shows NPI and licensed states only
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-064-a1-find-your-state-search-on-the-licence-st.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-064-a1-find-your-state-search-on-the-licence-st.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/physician-credentials (title "Physician Credentials \| Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-WEB-064)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-WEB-040 — A direct link to a Coming soon, Archived or non-existent condition shows no condition page and no Start visit

- **Module / Type / Priority:** Condition Page / P3
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the direct link of a Coming soon condition
   2. Open /conditions/dragon-pox
- **Expected:** "This condition is not available." with a Browse all conditions link; no details or price
- **Actual:** Athlete's foot Coming soon Notify me when available We'll email you as soon as visits open. Flat fee $39.99 Charged only if approved Physician review ~2 hours After 3–5 min of questions If not approved $0 Also if referred or expired Who it's for Adults 18 and
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-040-a1-coming-soon-condition-shows-this-conditi.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-040-a1-coming-soon-condition-shows-this-conditi.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/conditions/dragon-pox (title "Ecura Health")
- **Console errors:** Failed to load resource: the server responded with a status of 400 (); Failed to load resource: the server responded with a status of 400 ()
- **Failed requests:** none
- **HTTP errors:** 400 GET https://api.qa.ecurahealth.com/api/v1/public/conditions/dragon-pox; 400 GET https://api.qa.ecurahealth.com/api/v1/public/conditions/dragon-pox
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-WEB-040)
- **Jira:** ECURA-492 (related: Coming soon conditions shown on the website; status Review by QA)

## #TS-WEB-070 — Website copy says "No account needed to check if you're eligible." and the account is created only after the eligibility questions pass

- **Module / Type / Priority:** Home Page / P3
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the home page
- **Expected:** "No account needed to check if you're eligible."
- **Actual:** About 3–5 minutes, no account needed.
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-070-a1-copy-reads-no-account-needed-to-check-if.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-070-a1-copy-reads-no-account-needed-to-check-if.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/ (title "Ecura Health — Physician-reviewed treatment, $39.99 only if approved")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-WEB-070)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-WEB-059 — Intake time stated in How it works matches the intake time on the condition page

- **Module / Type / Priority:** How It Works / P3
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the home page How it works section
   2. Open the UTI condition page
- **Expected:** both state 1–3 minutes
- **Actual:** How it works: "About 3–5 minutes"; condition page: "After 3–5 min of questions"
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-059-a1-intake-time-is-1-3-minutes-on-both-scree.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-059-a1-intake-time-is-1-3-minutes-on-both-scree.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/conditions/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "UTI · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-WEB-059)
- **Jira:** ECURA-494 (related: How it works copy; status Ready to QA)

## #TS-ELIG-051 — Repeated eligibility submissions from one visitor are rate limited and create no partial or duplicate records

- **Module / Type / Priority:** Server Enforcement / P2
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the UTI eligibility form
   2. Fill the form from New York and submit
   3. Change my answer → Arizona → Check eligibility
   4. Change my answer → Arkansas → Check eligibility
   5. Change my answer → Delaware → Check eligibility
   6. Change my answer → Indiana → Check eligibility
   7. Change my answer → Kansas → Check eligibility
   8. Change my answer → Kentucky → Check eligibility
   9. Change my answer → New Mexico → Check eligibility
   10. Change my answer → Tennessee → Check eligibility
   11. Change my answer → Ohio → Check eligibility
- **Expected:** submissions limited once a threshold is reached, with a clear message
- **Actual:** 10 submissions in 8 s all answered (HTTP 200); each returned its state outcome, no limit message
- **Evidence:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-051-a1-ten-submissions-in-under-a-minute-are-li.png`, `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-051-a1-ten-submissions-in-under-a-minute-are-li.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/visit/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "Online visit · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/01-website-flow-2026-12-07/results.json` (id TS-ELIG-051)
- **Jira:** None found (ECURA bugs searched 2026-12-07)
