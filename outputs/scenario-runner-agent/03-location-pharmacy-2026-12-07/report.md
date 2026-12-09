# Scenario Run Report — 03 Location & Pharmacy

- **Source:** 1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E → tab "03 Location & Pharmacy"
- **Generated:** 2026-12-07T15:10:58.590Z
- **Scenarios:** 42 · executed 42 · not run / incomplete 0

## 1. Execution outcomes

| Status | Count |
|---|---|
| Pass | 14 |
| Fail | 7 |
| Unable to Execute | 21 |
| Invalid | 0 |
| Not run / incomplete | 0 |
| **Total** | **42** |

## 2. Diagnostics

| Measure | Count |
|---|---|
| Confirmed application failures (product defects) | 7 |
| Application failures seen once (awaiting review) | 0 |
| Flaky — passed on retry | 0 |
| Scenarios retried | 0 |
| Partial / inconclusive (required point untested) | 0 |
| Page not ready | 0 |
| Navigation failures | 0 |
| Session / auth blockers | 0 |
| Environment blockers | 0 |
| Test-data / prerequisite blockers | 21 |
| Locator / automation problems | 0 |
| Unresolved | 0 |
| Invalid scenarios | 0 |
| Verdicts awaiting evidence review | 0 |
| Untested verification points | 7 |

Only confirmed application failures are product defects. Automation problems, environment blockers and documentation discrepancies are listed separately.

## 3. All scenarios

| ID | Scenario | Status | Diagnosis | Attempts | Note |
|---|---|---|---|---|---|
| TS-FUL-001 | With location allowed, the pharmacy step lists ScriptSure pharmacies near the device location in a list and on a map | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the "Check my nearest pharmacies" button is always disabled on QA (device location is not connected), so location-based results cannot be produced |
| TS-FUL-002 | Pharmacy results are not filtered to partner pharmacies and no partner filter is offered | Pass |  | 1 | untested: Independent and chain pharmacies both appear (optional) — QA returns 6 sample pharmacies (ScriptSure is not connected), so the real ScriptSure mix cannot be checked |
| TS-FUL-003 | With location denied, the pharmacy list uses the home address on file | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the "Check my nearest pharmacies" button is always disabled on QA (device location is not connected), so location-based results cannot be produced; also blocked by TS-FUL-019: the visit has no home address step on QA (steps are ID → pharmacy → note → payment) |
| TS-FUL-074 | While the device location is still being fetched, the pharmacy step shows a loading state and ZIP search stays usable | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the "Check my nearest pharmacies" button is always disabled on QA (device location is not connected), so location-based results cannot be produced |
| TS-FUL-004 | Searching by pharmacy name, ZIP code or a different address refreshes both list and map | Fail | APPLICATION_FAILURE | 1 | Searching by pharmacy name or a different address is possible failed (held-for-full-wait). |
| TS-FUL-075 | A malformed ZIP code in the pharmacy search does not run a search and asks for a valid ZIP | Pass |  | 1 | untested: The patient is asked for a valid ZIP (text TBD — OQ-PB-14) (optional) — the message text is still an open question (OQ-PB-14); on QA no message is shown — Find pharmacies simply stays disabled until 5 digits are entered |
| TS-FUL-005 | A search with no results shows the no-pharmacies message | Pass |  | 1 |  |
| TS-FUL-006 | Script-shaped text in the pharmacy search is shown as text and returns no error page | Pass |  | 1 |  |
| TS-FUL-007 | Continue without choosing a pharmacy is blocked | Pass |  | 1 |  |
| TS-FUL-008 | Exactly one pharmacy is saved per visit; choosing a second replaces the first on the Physician's case and prescription | Pass |  | 1 | untested: Only pharmacy B is on the Physician's case and the prescription (optional) — the Provider Portal case review and prescription screens are not built on QA |
| TS-FUL-009 | Ticking "Save as my preferred pharmacy" stores the chosen pharmacy on the patient record | Fail | APPLICATION_FAILURE | 1 | "Save as my preferred pharmacy" can be ticked when choosing a pharmacy failed (held-for-full-wait). |
| TS-FUL-010 | On a later visit the preferred pharmacy is preselected and keeping it puts it on the visit | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: a second visit cannot be started on QA: the portal New visit page is a placeholder and the website refuses an email that already has an account |
| TS-FUL-095 | A preferred pharmacy that is no longer active in ScriptSure is not preselected; the patient must choose another and the old one is cleared | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: a second visit cannot be started on QA: the portal New visit page is a placeholder and the website refuses an email that already has an account; a pharmacy cannot be made inactive in the sample data |
| TS-FUL-011 | On a later visit the patient replaces the preselected pharmacy with another for that visit | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: a second visit cannot be started on QA: the portal New visit page is a placeholder and the website refuses an email that already has an account |
| TS-FUL-012 | Account > Pharmacy shows the preferred pharmacy and lets the patient change it | Pass |  | 1 |  |
| TS-FUL-076 | Cancelling or closing the preferred-pharmacy change keeps the saved preferred pharmacy | Pass |  | 1 |  |
| TS-FUL-013 | Changing the preferred pharmacy in Account does not change the pharmacy on an already-submitted visit | Pass |  | 1 | untested: The Physician's case still shows the original pharmacy (optional) — the Provider Portal case screen is not built on QA; the patient Visit details page shows sample data |
| TS-FUL-014 | After submission the patient cannot change the pharmacy and asks by message; the Physician changes it before sending | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs the Physician case review / prescription sending and patient messaging, which are not built on QA (Visit details, Messages and Prescriptions show sample data) |
| TS-FUL-015 | After the prescription is sent, the change option is hidden and the patient is told to ask the pharmacy to transfer | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs the Physician case review / prescription sending and patient messaging, which are not built on QA (Visit details, Messages and Prescriptions show sample data) |
| TS-FUL-016 | After the prescription is sent, a "Change pharmacy" message goes to the Physician with no automatic reply | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs the Physician case review / prescription sending and patient messaging, which are not built on QA (Visit details, Messages and Prescriptions show sample data) |
| TS-FUL-017 | A pharmacy change asked for by message just as the Physician sends the prescription leaves one consistent pharmacy on visit and prescription | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs the Physician case review / prescription sending and patient messaging, which are not built on QA (Visit details, Messages and Prescriptions show sample data) |
| TS-FUL-018 | A patient cannot change the pharmacy on another patient's visit by changing the visit ID | Pass |  | 1 |  |
| TS-FUL-019 | First-visit patient is asked for the home address after the questionnaire is accepted at Submit and after the ID step, before the pharmacy and card steps | Fail | APPLICATION_FAILURE | 1 | Home address is asked once after ID and before the pharmacy step failed (held-for-full-wait). |
| TS-FUL-020 | Home address is not asked on the website eligibility form, at activation or on portal entry | Pass |  | 1 |  |
| TS-FUL-021 | Home-address ZIP accepts exactly 5 digits and rejects 4, 6, letters and blank | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: blocked by TS-FUL-019: the visit has no home address step on QA (steps are ID → pharmacy → note → payment) |
| TS-FUL-022 | Street, city and ZIP are required; apartment can be left blank | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: blocked by TS-FUL-019: the visit has no home address step on QA (steps are ID → pharmacy → note → payment) |
| TS-FUL-023 | Street names with apostrophes, hyphens and "#" apartment numbers are accepted and shown unchanged | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: blocked by TS-FUL-019: the visit has no home address step on QA (steps are ID → pharmacy → note → payment) |
| TS-FUL-024 | The home address entered in the visit is saved on the patient record and shown in Account > Profile | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: blocked by TS-FUL-019: the visit has no home address step on QA (steps are ID → pharmacy → note → payment) |
| TS-FUL-025 | A home address in a restricted state does not stop a patient who is currently in a served state | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: blocked by TS-FUL-019: the visit has no home address step on QA (steps are ID → pharmacy → note → payment) |
| TS-FUL-065 | Every pharmacy result shows its name, full address and distance | Fail | APPLICATION_FAILURE | 1 | Every result shows a name, a full address and a distance failed (held-for-full-wait). |
| TS-FUL-066 | Nearby results fall within 10 miles and are listed nearest first, also for a searched ZIP | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: QA returns 6 fixed sample pharmacies with no distance (ScriptSure is not connected), so distance and radius rules cannot be checked; the "Check my nearest pharmacies" button is always disabled on QA (device location is not connected), so location-based results cannot be produced |
| TS-FUL-067 | A first-visit patient who denies location gets results around the home-address ZIP entered at the step before, and can always type a ZIP | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: blocked by TS-FUL-019: the visit has no home address step on QA (steps are ID → pharmacy → note → payment) |
| TS-FUL-068 | A pharmacy in a different state from the patient's current state can be selected and is flagged to the Physician, not blocked | Pass |  | 1 | untested: The Physician sees "Pharmacy outside patient's current state" on review (optional) — the Provider Portal case review screen is not built on QA |
| TS-FUL-069 | A pharmacy chosen without ticking "Save as my preferred pharmacy" is saved as preferred only on a first visit with no preferred pharmacy yet | Fail | APPLICATION_FAILURE | 1 | On a first visit the chosen pharmacy becomes the preferred pharmacy failed (held-for-full-wait). |
| TS-FUL-070 | A pharmacy change on a waiting visit is requested by message; the Physician gets no separate notification and sees it in the visit's messages on review | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs the Physician case review / prescription sending and patient messaging, which are not built on QA (Visit details, Messages and Prescriptions show sample data) |
| TS-FUL-071 | The patient cannot print or download the prescription itself to take to another pharmacy | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the Prescriptions screens show sample data on QA and no prescription can be issued (Physician review is not built), so the real prescription view cannot be checked |
| TS-FUL-072 | A returning patient with an address on record confirms the prefilled address with one tap | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: blocked by TS-FUL-019: the visit has no home address step on QA (steps are ID → pharmacy → note → payment); a second visit cannot be started on QA: the portal New visit page is a placeholder and the website refuses an email that already has an account |
| TS-FUL-078 | Only a five-digit ZIP code searches for a pharmacy, with four and six digits refused | Fail | APPLICATION_FAILURE | 1 | Four and six digits are refused with the expected format explained failed (held-for-full-wait). |
| TS-FUL-079 | A pharmacy exactly at the edge of the search radius is listed, and one beyond it is not | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: QA returns 6 fixed sample pharmacies with no distance (ScriptSure is not connected), so distance and radius rules cannot be checked |
| TS-FUL-080 | A search returning nothing, exactly one result, or more results than fit on screen each behave correctly | Fail | APPLICATION_FAILURE | 1 | No results shows a helpful message naming what the patient can do next failed (held-for-full-wait). |
| TS-FUL-081 | Selecting the pharmacy already saved does not create a second identical entry on the patient record | Pass |  | 1 |  |
| TS-FUL-082 | A patient who leaves the pharmacy step without choosing and returns finds the step in a usable state | Pass |  | 1 |  |

## 5. Untested verification points

- TS-FUL-002: Independent and chain pharmacies both appear (optional) — QA returns 6 sample pharmacies (ScriptSure is not connected), so the real ScriptSure mix cannot be checked
- TS-FUL-075: The patient is asked for a valid ZIP (text TBD — OQ-PB-14) (optional) — the message text is still an open question (OQ-PB-14); on QA no message is shown — Find pharmacies simply stays disabled until 5 digits are entered
- TS-FUL-008: Only pharmacy B is on the Physician's case and the prescription (optional) — the Provider Portal case review and prescription screens are not built on QA
- TS-FUL-013: The Physician's case still shows the original pharmacy (optional) — the Provider Portal case screen is not built on QA; the patient Visit details page shows sample data
- TS-FUL-068: The Physician sees "Pharmacy outside patient's current state" on review (optional) — the Provider Portal case review screen is not built on QA
- TS-FUL-069: A returning patient's preferred pharmacy stays when the option is not ticked (optional) — a second visit cannot be started on QA (New visit is a placeholder)
- TS-FUL-080: A long list can be scrolled without any pharmacy being unreachable (optional) — QA uses 6 sample pharmacies and no ZIP returns more than one, so a long list cannot be produced on the visit step

## 7. Scenario-step maintenance

Separate from execution: a scenario can pass with outdated steps, or fail on a real defect with correct steps.

| Maintenance status | Count |
|---|---|
| No change needed | 0 |
| Update proposed | 0 |
| Update approved | 0 |
| Updated successfully | 0 |
| Update rejected | 0 |
| Update blocked | 0 |
| Not checked | 42 |

## 8. Created data (clean up after the run)

- {"type":"QA visits and pharmacy data changed in tab 03","visits":"questionnaires submitted for <user>+ecura-p1207b (UTI, pharmacy Bayside Pharmacy), +ecura-p1207c (UTI, Bayside Pharmacy), +ecura-w1207m1206 (Facial Acne, Brickell All Night Pharmacy)","preferredPharmacy":"+ecura-w1207k1206 → Coral Way Drugs; +ecura-p1207b → Hudson Street Pharmacy","note":"synthetic patients and sample pharmacies only","at":"2026-12-07T15:10:58.376Z"}

## 9. Evidence index

- TS-FUL-001: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-001-a1-test-data-failure.png`
- TS-FUL-001: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-001-a1-test-data-failure.aria.yml`
- TS-FUL-003: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-003-a1-test-data-failure.png`
- TS-FUL-003: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-003-a1-test-data-failure.aria.yml`
- TS-FUL-074: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-074-a1-test-data-failure.png`
- TS-FUL-074: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-074-a1-test-data-failure.aria.yml`
- TS-FUL-004: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-004-a1-searching-by-pharmacy-name-or-a-differen.png`
- TS-FUL-004: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-004-a1-searching-by-pharmacy-name-or-a-differen.aria.yml`
- TS-FUL-009: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-009-a1-save-as-my-preferred-pharmacy-can-be-tic.png`
- TS-FUL-009: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-009-a1-save-as-my-preferred-pharmacy-can-be-tic.aria.yml`
- TS-FUL-010: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-010-a1-test-data-failure.png`
- TS-FUL-010: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-010-a1-test-data-failure.aria.yml`
- TS-FUL-095: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-095-a1-test-data-failure.png`
- TS-FUL-095: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-095-a1-test-data-failure.aria.yml`
- TS-FUL-011: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-011-a1-test-data-failure.png`
- TS-FUL-011: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-011-a1-test-data-failure.aria.yml`
- TS-FUL-014: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-014-a1-test-data-failure.png`
- TS-FUL-014: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-014-a1-test-data-failure.aria.yml`
- TS-FUL-015: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-015-a1-test-data-failure.png`
- TS-FUL-015: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-015-a1-test-data-failure.aria.yml`
- TS-FUL-016: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-016-a1-test-data-failure.png`
- TS-FUL-016: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-016-a1-test-data-failure.aria.yml`
- TS-FUL-017: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-017-a1-test-data-failure.png`
- TS-FUL-017: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-017-a1-test-data-failure.aria.yml`
- TS-FUL-019: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-019-a1-home-address-is-asked-once-after-id-and-.png`
- TS-FUL-019: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-019-a1-home-address-is-asked-once-after-id-and-.aria.yml`
- TS-FUL-021: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-021-a1-test-data-failure.png`
- TS-FUL-021: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-021-a1-test-data-failure.aria.yml`
- TS-FUL-022: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-022-a1-test-data-failure.png`
- TS-FUL-022: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-022-a1-test-data-failure.aria.yml`
- TS-FUL-023: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-023-a1-test-data-failure.png`
- TS-FUL-023: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-023-a1-test-data-failure.aria.yml`
- TS-FUL-024: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-024-a1-test-data-failure.png`
- TS-FUL-024: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-024-a1-test-data-failure.aria.yml`
- TS-FUL-025: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-025-a1-test-data-failure.png`
- TS-FUL-025: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-025-a1-test-data-failure.aria.yml`
- TS-FUL-065: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-065-a1-every-result-shows-a-name-a-full-address.png`
- TS-FUL-065: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-065-a1-every-result-shows-a-name-a-full-address.aria.yml`
- TS-FUL-066: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-066-a1-test-data-failure.png`
- TS-FUL-066: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-066-a1-test-data-failure.aria.yml`
- TS-FUL-067: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-067-a1-test-data-failure.png`
- TS-FUL-067: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-067-a1-test-data-failure.aria.yml`
- TS-FUL-069: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-069-a1-on-a-first-visit-the-chosen-pharmacy-bec.png`
- TS-FUL-069: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-069-a1-on-a-first-visit-the-chosen-pharmacy-bec.aria.yml`
- TS-FUL-070: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-070-a1-test-data-failure.png`
- TS-FUL-070: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-070-a1-test-data-failure.aria.yml`
- TS-FUL-071: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-071-a1-test-data-failure.png`
- TS-FUL-071: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-071-a1-test-data-failure.aria.yml`
- TS-FUL-072: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-072-a1-test-data-failure.png`
- TS-FUL-072: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-072-a1-test-data-failure.aria.yml`
- TS-FUL-078: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-078-a1-four-and-six-digits-are-refused-with-the.png`
- TS-FUL-078: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-078-a1-four-and-six-digits-are-refused-with-the.aria.yml`
- TS-FUL-079: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-079-a1-test-data-failure.png`
- TS-FUL-079: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-079-a1-test-data-failure.aria.yml`
- TS-FUL-080: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-080-a1-no-results-shows-a-helpful-message-namin.png`
- TS-FUL-080: `outputs/scenario-runner-agent/03-location-pharmacy-2026-12-07/evidence/ts-ful-080-a1-no-results-shows-a-helpful-message-namin.aria.yml`
