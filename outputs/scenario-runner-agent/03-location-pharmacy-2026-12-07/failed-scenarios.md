# Failed Scenarios — 03 Location & Pharmacy

- **Source:** 1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E → tab "03 Location & Pharmacy"
- **Run date:** 2026-12-07
- **Run totals:** Pass 14 · Fail 7 · Unable to Execute 21 · Invalid 0 · Not run 0
- **Failed:** 7 (confirmed application failures only)

| # | Priority | Scenario | Related Jira |
|---|---|---|---|
| TS-FUL-004 | P2 | Searching by pharmacy name, ZIP code or a different address refreshes both list and map | None found (ECURA bugs searched 2026-12-07) |
| TS-FUL-009 | P2 | Ticking "Save as my preferred pharmacy" stores the chosen pharmacy on the patient record | None found (ECURA bugs searched 2026-12-07) |
| TS-FUL-019 | P2 | First-visit patient is asked for the home address after the questionnaire is accepted at Submit and after the ID step, before the pharmacy and card steps | None found (ECURA bugs searched 2026-12-07) |
| TS-FUL-065 | P2 | Every pharmacy result shows its name, full address and distance | None found (ECURA bugs searched 2026-12-07) |
| TS-FUL-069 | P3 | A pharmacy chosen without ticking "Save as my preferred pharmacy" is saved as preferred only on a first visit with no preferred pharmacy yet | None found (ECURA bugs searched 2026-12-07) |
| TS-FUL-078 | P1 | Only a five-digit ZIP code searches for a pharmacy, with four and six digits refused | None found (ECURA bugs searched 2026-12-07) |
| TS-FUL-080 | P1 | A search returning nothing, exactly one result, or more results than fit on screen each behave correctly | None found (ECURA bugs searched 2026-12-07) |

## #TS-FUL-004 — Searching by pharmacy name, ZIP code or a different address refreshes both list and map

- **Module / Type / Priority:** Search pharmacy / P2
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Signed in as a patient whose questionnaire was accepted; continue past the ID step to the pharmacy step "Where should we send your prescription?"
   2. Search ZIP 33132, then ZIP 33131
   3. Try to search by the name "Bayside" in the only search field
- **Expected:** search by name, ZIP or address
- **Actual:** the step has 1 search field (ZIP code, digits only): typing "Bayside" leaves it ""; there is no name or address search
- **Evidence:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-004-a1-searching-by-pharmacy-name-or-a-differen.png`, `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-004-a1-searching-by-pharmacy-name-or-a-differen.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/visit (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/results.json` (id TS-FUL-004)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-FUL-009 — Ticking "Save as my preferred pharmacy" stores the chosen pharmacy on the patient record

- **Module / Type / Priority:** Preferred pharmacy / P2
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Signed in as a patient whose questionnaire was accepted; continue past the ID step to the pharmacy step "Where should we send your prescription?"
   2. Enter ZIP 33132, select Find pharmacies and choose the pharmacy; look for "Save as my preferred pharmacy"
- **Expected:** "Save as my preferred pharmacy" option
- **Actual:** the pharmacy step has no "Save as my preferred pharmacy" option (the save request always sends saveAsPreferred: false)
- **Evidence:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-009-a1-save-as-my-preferred-pharmacy-can-be-tic.png`, `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-009-a1-save-as-my-preferred-pharmacy-can-be-tic.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/visit (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/results.json` (id TS-FUL-009)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-FUL-019 — First-visit patient is asked for the home address after the questionnaire is accepted at Submit and after the ID step, before the pharmacy and card steps

- **Module / Type / Priority:** Home address / P2
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. First-visit patient whose questionnaire was accepted at Submit; continue into "ID, pharmacy & payment"
   2. Go Back to the first step, then walk forward with Continue through every step, noting each step title
- **Expected:** order: photos → ID → home address → pharmacy → consents → card
- **Actual:** steps shown: Step 1 of 4: Verify your identity → Step 2 of 4: Where should we send your prescription? → Step 3 of 4: Do you need a work or school note with your prescription? → Step 4 of 4: Pay for your visit. No home address step anywhere in the visit
- **Evidence:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-019-a1-home-address-is-asked-once-after-id-and-.png`, `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-019-a1-home-address-is-asked-once-after-id-and-.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/visit (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/results.json` (id TS-FUL-019)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-FUL-065 — Every pharmacy result shows its name, full address and distance

- **Module / Type / Priority:** Find pharmacy / P2
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Signed in as a patient whose questionnaire was accepted; continue past the ID step to the pharmacy step "Where should we send your prescription?"
   2. Enter ZIP 33132 and select Find pharmacies
- **Expected:** name, full address and distance on each result
- **Actual:** result shows "Bayside Pharmacy 100 Biscayne Blvd, Miami, FL 33132" — name and address, no distance (the search returns distanceMiles: null)
- **Evidence:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-065-a1-every-result-shows-a-name-a-full-address.png`, `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-065-a1-every-result-shows-a-name-a-full-address.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/visit (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/results.json` (id TS-FUL-065)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-FUL-069 — A pharmacy chosen without ticking "Save as my preferred pharmacy" is saved as preferred only on a first visit with no preferred pharmacy yet

- **Module / Type / Priority:** Preferred pharmacy / P3
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. First-visit patient with no preferred pharmacy chose Bayside Pharmacy on the visit (no "Save as my preferred pharmacy" option exists to tick); open Settings > Pharmacy
- **Expected:** the first-visit pharmacy is saved as preferred
- **Actual:** visit pharmacy: Bayside Pharmacy, Miami FL; preferred pharmacy on record: none; Settings > Pharmacy shows: "Choose No preferred pharmacy yet."
- **Evidence:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-069-a1-on-a-first-visit-the-chosen-pharmacy-bec.png`, `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-069-a1-on-a-first-visit-the-chosen-pharmacy-bec.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/account (title "Patient portal · Ecura Health")
- **Console errors:** Failed to load resource: the server responded with a status of 401 (); Failed to load resource: the server responded with a status of 401 ()
- **Failed requests:** none
- **HTTP errors:** 401 GET https://api.qa.ecurahealth.com/api/v1/patient/visits; 401 GET https://api.qa.ecurahealth.com/api/v1/public/review-hours
- **Results:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/results.json` (id TS-FUL-069)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-FUL-078 — Only a five-digit ZIP code searches for a pharmacy, with four and six digits refused

- **Module / Type / Priority:** Pharmacy search / P1
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Signed in as a patient whose questionnaire was accepted; continue past the ID step to the pharmacy step "Where should we send your prescription?"
   2. Enter "3314" in ZIP code and try Find pharmacies
   3. Enter "33145" in ZIP code and try Find pharmacies
   4. Enter "331450" in ZIP code and try Find pharmacies
   5. Enter "3314" and look for the format explanation
- **Expected:** a validation message explaining the format
- **Actual:** no validation message is shown for a 4-digit ZIP: Find pharmacies is only disabled; the placeholder "e.g. 06510" is the only format hint
- **Evidence:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-078-a1-four-and-six-digits-are-refused-with-the.png`, `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-078-a1-four-and-six-digits-are-refused-with-the.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/visit (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/results.json` (id TS-FUL-078)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-FUL-080 — A search returning nothing, exactly one result, or more results than fit on screen each behave correctly

- **Module / Type / Priority:** Pharmacy search / P1
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Signed in as a patient whose questionnaire was accepted; continue past the ID step to the pharmacy step "Where should we send your prescription?"
   2. Enter ZIP 35203 and select Find pharmacies
   3. Enter ZIP 33132 (one pharmacy), select Find pharmacies and choose it
- **Expected:** message naming the next action
- **Actual:** message: "No pharmacies found in 35203." (names no next action)
- **Evidence:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-080-a1-no-results-shows-a-helpful-message-namin.png`, `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-080-a1-no-results-shows-a-helpful-message-namin.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/visit (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/results.json` (id TS-FUL-080)
- **Jira:** None found (ECURA bugs searched 2026-12-07)
