# Scenario Run Report — 01 Website Flow

- **Source:** 1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E → tab "01 Website Flow"
- **Generated:** 2026-12-07T12:16:35.476Z
- **Scenarios:** 137 · executed 137 · not run / incomplete 0

## 1. Execution outcomes

| Status | Count |
|---|---|
| Pass | 54 |
| Fail | 17 |
| Unable to Execute | 61 |
| Invalid | 5 |
| Not run / incomplete | 0 |
| **Total** | **137** |

## 2. Diagnostics

| Measure | Count |
|---|---|
| Confirmed application failures (product defects) | 17 |
| Application failures seen once (awaiting review) | 0 |
| Flaky — passed on retry | 0 |
| Scenarios retried | 0 |
| Partial / inconclusive (required point untested) | 12 |
| Page not ready | 0 |
| Navigation failures | 0 |
| Session / auth blockers | 0 |
| Environment blockers | 0 |
| Test-data / prerequisite blockers | 49 |
| Locator / automation problems | 0 |
| Unresolved | 0 |
| Invalid scenarios | 5 |
| Verdicts awaiting evidence review | 0 |
| Untested verification points | 15 |

Only confirmed application failures are product defects. Automation problems, environment blockers and documentation discrepancies are listed separately.

## 3. All scenarios

| ID | Scenario | Status | Diagnosis | Attempts | Note |
|---|---|---|---|---|---|
| TS-WEB-001 | Website entry asks "What brings you in today?" with a prominent search bar and suggestion chips instead of a list of condition names | Invalid | SCENARIO_INVALID (reviewed) | 1 | The current design (erica-khaki.vercel.app) and the QA build agree with each other and differ from this scenario: the home page has no "What brings you in today?" question, search bar or suggestion chips; search is on Browse all conditions. |
| TS-WEB-002 | Typing a live condition name shows the matching conditions and selecting a result opens that condition page | Invalid | SCENARIO_INVALID (reviewed) | 1 | The current design (erica-khaki.vercel.app) and the QA build agree with each other and differ from this scenario: there is no search bar on the home page. Search on Browse all conditions works: Urinary Tract Infection, UTI and acne each list matching conditions and a result opens its condition page. |
| TS-WEB-003 | Search with no-match, whitespace-only, partial, mixed-case and over-long input never opens a wrong condition and shows no error page | Pass |  | 1 |  |
| TS-WEB-004 | Selecting each suggestion chip shows the matching condition | Invalid | SCENARIO_INVALID (reviewed) | 1 | The current design (erica-khaki.vercel.app) and the QA build agree with each other and differ from this scenario: the home page has no suggestion chips. Browse all conditions opens the full list. |
| TS-WEB-073 | Suggestion chips show the 6 most-visited Live conditions, update automatically, and never show a condition that is not Live | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs seeded visit counts and taking UTI off Live in the shared QA catalogue; the home page has no suggestion chips |
| TS-WEB-005 | Search matches condition names and search terms only: a medication name returns nothing, a symptom returns a condition only when it is a search term | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): Symptom search term returns UTI: "burning when urinating" is not confirmed as a UTI search term in the QA catalogue (search returned no results) |
| TS-WEB-006 | Home page shows the configured category tiles: Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; General Health | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): The 7 confirmed categories: QA catalogue holds 16 categories (Acne & Redness; Contact Rashes; Depression; Fungal Skin Infections; Hair loss; Infections & Allergies; Men's Health; Mouth, Digestion & GI; Rashes; Skin, Hair & Nails; Skin & Mouth Care; Travel & Prevention; Vaginal & urinary health; Women's Health; Skin & Hair; Gen |
| TS-WEB-007 | Selecting each category tile opens that category page with its sub-categories and conditions | Pass |  | 1 |  |
| TS-WEB-008 | "Browse all conditions" opens a flat list of every available condition, each with its name and short description, and selecting one opens its page | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): List is flat (not grouped): grouped under 16 category headings (Acne & Redness, Contact Rashes, Depression, Fungal Skin Infections, Hair loss…) |
| TS-WEB-063 | Category filter chips on Browse all conditions show only that category's conditions, and each chip's count equals the number listed | Pass |  | 1 |  |
| TS-WEB-067 | Browse all lists 51 conditions across the 7 categories, with Bridge Refills and Work & School Notes under "Separate services" | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website; the QA catalogue holds 63 conditions in 16 tester-made categories, not the confirmed 51 in 7 |
| TS-WEB-009 | Browse-all list count and names match the live conditions in the admin catalogue exactly (no missing, extra or duplicate entries) | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs the Administrator catalogue list to compare against (Provider Portal session) — not part of this signed-out run |
| TS-WEB-010 | An admin edit to a condition name or short description in the condition catalogue appears in search, browse-all and category pages without a code release | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (catalogue / eligibility / licences) — not changed in this run |
| TS-WEB-011 | A condition the admin takes off the live catalogue no longer appears in search, chips, category pages or browse-all | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (catalogue / eligibility / licences) — not changed in this run |
| TS-WEB-012 | A live condition with no red or yellow flags configured is not labelled "coming soon" | Pass |  | 1 |  |
| TS-WEB-013 | Script or HTML typed into search, or placed in a condition or category page address, is shown as text and never executed or reflected unescaped | Pass |  | 1 |  |
| TS-WEB-014 | First screen states the $39.99 flat visit fee, that the patient is charged only if the physician approves, and that $0 is charged if not approved | Fail | APPLICATION_FAILURE | 1 | First screen (mobile 390 px) failed (held-for-full-wait). |
| TS-WEB-015 | Price and pay-on-approval policy are not shown only on a pricing page or in the footer | Pass |  | 1 |  |
| TS-WEB-016 | Website states the visit fee does not include medication, which the patient pays at the pharmacy | Fail | APPLICATION_FAILURE | 1 | Home page says medication is paid separately at the pharmacy failed (held-for-full-wait). |
| TS-WEB-017 | Price on the condition, category and eligible screens matches the visit price configured for that condition, and follows an admin price change | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (4/5 points verified, none failed). Untested: Price follows an Administrator price change — needs an Administrator price change on the shared QA catalogue — not changed in this run |
| TS-WEB-018 | No tiered pricing and no discounted return-visit pricing is shown to new or returning visitors | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (1/2 points verified, none failed). Untested: Returning patient sees the same flat price — needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-WEB-019 | Refill visit price and work or school note price shown match their configured prices | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website |
| TS-ELIG-001 | Start visit on a condition page opens the short eligibility form for that condition on the website before any account exists | Pass |  | 1 |  |
| TS-ELIG-002 | Eligibility form asks contact details, the state the visitor is located in right now, date of birth and sex at birth — and no home address | Pass |  | 1 |  |
| TS-ELIG-003 | Sex at birth ("What was your sex at birth?") is asked on every condition | Pass |  | 1 |  |
| TS-ELIG-004 | No "Are you 18 or older?" yes/no question is shown; age is derived from date of birth | Pass |  | 1 |  |
| TS-ELIG-005 | Submitting the eligibility form with any required field empty or whitespace-only is blocked with a field-level error and nothing is evaluated or stored | Fail | APPLICATION_FAILURE | 1 | Each empty or spaces-only text field blocks submission and is flagged failed (held-for-full-wait). |
| TS-ELIG-006 | Date of birth that is invalid, impossible, in the future or not a date is rejected before any eligibility outcome | Pass |  | 1 |  |
| TS-ELIG-053 | Date-of-birth picker boundaries: today is the latest selectable date, tomorrow cannot be chosen, and the earliest selectable year follows the confirmed rule | Fail | APPLICATION_FAILURE | 1 | Today can be selected (and then stops as under 18) failed (held-for-full-wait). |
| TS-ELIG-007 | Email and mobile number in invalid formats are rejected; valid formats are accepted | Pass |  | 1 |  |
| TS-ELIG-008 | Real-world legal names with apostrophes, hyphens, accents and spaces are accepted and carried to the created account unchanged | Pass |  | 1 |  |
| TS-ELIG-009 | Script, HTML or SQL-shaped text in eligibility fields is never executed on the website, in the activation email or later in the portal | Pass |  | 1 |  |
| TS-ELIG-010 | State, age and sex are evaluated on the website before account creation, before any clinical question and before any payment step | Pass |  | 1 |  |
| TS-ELIG-011 | Eligibility uses the current physical state, not the home address: a returning patient whose home is in a restricted state but who is now in a served state passes | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-012 | When every check passes, an account is created, the eligible screen is shown and the current state is recorded on the visit | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (1/2 points verified, none failed). Untested: Exactly one account and one visit exist and the visit state is the current state — record-level check (exactly one account / visit and the stored state) needs the Provider Portal patient list or the database |
| TS-ELIG-013 | On any hard stop no visitor data, account, visit record or file is stored and no email is sent — checked for every stop reason | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (1/2 points verified, none failed). Untested: No account, visit, eligibility or file record and no email for every stop reason — record-level check (account / visit / audit / inbox for a stopped visitor) needs the Provider Portal patient list or the database; unlicensed-state, per-condition and sex stops also need configuration |
| TS-ELIG-014 | Under-18 date of birth entered at eligibility is not stored | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (2/3 points verified, none failed). Untested: No date of birth, contact or eligibility record stored — record-level check (account / visit / audit / inbox for a stopped visitor) needs the Provider Portal patient list or the database |
| TS-ELIG-015 | Double-clicking submit on a passing eligibility form creates one account, one visit and one activation email | Pass |  | 1 |  |
| TS-ELIG-016 | Refreshing or pressing back on the eligible screen does not create a second account or send a second activation email | Pass |  | 1 |  |
| TS-ELIG-017 | Abandoning the eligibility form part-way (closing the tab) stores nothing | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (1/2 points verified, none failed). Untested: No account, visit or partial record exists — record-level check (account / visit / audit / inbox for a stopped visitor) needs the Provider Portal patient list or the database |
| TS-ELIG-018 | A new eligibility check using the email of an existing patient account does not create a second account or overwrite the existing one | Fail | APPLICATION_FAILURE | 1 | Message "An account with this email already exists. Sign in or reset your password." with Sign in and Reset password links failed (held-for-full-wait). |
| TS-ELIG-019 | Eligibility is enforced server-side: a request bypassing the website form with a restricted state or under-18 DOB is refused and nothing is created | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: request-replay (API) scenario, outside this UI run. Observed while preparing: the public eligibility check refuses a restricted state and an under-18 date of birth, but answers allowed=true for UTI when sex is omitted |
| TS-ELIG-020 | A visitor currently in any restricted state is stopped immediately, before any clinical question or payment step, and sees the state stop message on that screen | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): Each listed restricted state stops at eligibility with the state message and "Return to conditions": 14 of 15 listed states stop correctly, but the QA eligibility configuration serves Alaska, so the confirmed restricted list is not what QA holds |
| TS-ELIG-021 | A visitor currently in a launch state that is not restricted and where a physician is licensed passes the state check | Pass |  | 1 |  |
| TS-ELIG-022 | The stop message names the visitor's actual state, not a fixed state name | Pass |  | 1 |  |
| TS-ELIG-054 | Hard-stop screen names the condition, lists each answer the visitor gave and gives a reason only for the requirement that failed | Fail | APPLICATION_FAILURE | 1 | Lists each answer the visitor gave, with a reason only for the failing requirement failed (held-for-full-wait). |
| TS-ELIG-023 | A per-condition state block stops the visitor for that condition only; the same visitor and state pass for another condition | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (eligibility / licences / catalogue) — not changed in this run |
| TS-ELIG-024 | A licensed home state does not override the current state: a returning patient with a served home state who is now in a restricted state is stopped | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-025 | A visitor in a state that is not restricted but where no active physician is licensed is hard-stopped (not queued with a licensure alert) | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (eligibility / licences / catalogue) — not changed in this run |
| TS-ELIG-064 | A visitor in a state that is not restricted and where a physician is licensed, but which is not a launch state, is hard-stopped | Pass |  | 1 | untested: Nothing reaches the physician queue (optional) — the Provider Portal visit queue is a placeholder on QA |
| TS-ELIG-026 | Age boundary from date of birth: 17 years 364 days is stopped; exactly 18 today and older pass | Pass |  | 1 |  |
| TS-ELIG-027 | Leap-day date of birth is aged correctly around the 18th birthday | Pass |  | 1 |  |
| TS-ELIG-028 | Under-18 stop message says services are for patients 18 years and older only and advises a pediatrician or primary care physician | Pass |  | 1 |  |
| TS-ELIG-029 | No condition-specific age band is applied at eligibility: an erectile dysfunction visitor of any age from 18 passes the age check | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the Erectile Dysfunction questionnaire is not published on QA ("Visits for this condition aren't available right now") |
| TS-ELIG-065 | Motion Sickness is hard-stopped for a patient aged 65 or older, checked from the date of birth when Motion Sickness is selected, with its own message | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the Motion Sickness questionnaire is not published on QA ("Visits for this condition aren't available right now") |
| TS-ELIG-030 | Sex assigned at birth that does not fit a sex-specific condition stops the visit | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): Message names the condition and the sex it is for: the sex-stop text is admin-entered on QA and holds placeholder content — UTI: "In-person care recommended . . You haven't been charged, and nothing you entered was save" ; Vaginal yeast infection: "In-person care recommended . . You haven't been charged, and nothing you entered was save". The other  |
| TS-ELIG-031 | Sex assigned at birth that fits the sex-specific condition passes the sex check | Pass |  | 1 | untested: Other sex-specific conditions (Bacterial Vaginosis, Birth Control, Emergency Contraception, Menstrual Cramps, Period Delay, ED …) (optional) — their questionnaires are not published on QA |
| TS-ELIG-032 | Sex options other than female or male (if offered) are handled by a defined rule for sex-specific conditions | Pass |  | 1 |  |
| TS-ELIG-033 | A visitor failing several checks at once (restricted state and under 18) gets one stop message on that screen and no charge | Pass |  | 1 |  |
| TS-ELIG-034 | A hard stop never collects payment, creates no case and nothing reaches the Provider Portal physician queue | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (1/2 points verified, none failed). Untested: No case or patient in the physician queue or patient listing — the Provider Portal visit queue is a placeholder on QA; patient-listing check needs a provider session |
| TS-ELIG-035 | The hard-stop screen offers no "Change my answer" option; Continue is disabled and "Return to conditions" is offered | Fail | APPLICATION_FAILURE | 1 | No "Change my answer" option failed (held-for-full-wait). |
| TS-ELIG-036 | Adding a state to or removing it from the restricted list in admin configuration applies to new eligibility checks without a code release | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (eligibility / licences / catalogue) — not changed in this run |
| TS-ELIG-037 | Changing a physician's licence states applies to new eligibility checks and to that physician's entry on the Physician Credentials page | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (eligibility / licences / catalogue) — not changed in this run |
| TS-ELIG-038 | A restricted-list change made while a visitor has the eligibility form open is applied at submit by a defined rule | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (eligibility / licences / catalogue) — not changed in this run |
| TS-ELIG-039 | Only an Administrator can change the restricted list, per-condition state rules, the launch-state list and licence states; a Visitor or Patient session cannot (UI or API) | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an activated patient session to open the Provider Portal eligibility configuration and replay an admin request — run with the Patient Portal tabs |
| TS-ELIG-040 | A returning patient is asked for the current state every time a new visit starts and that state is recorded on the new visit | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-041 | A returning patient in a restricted state or a per-condition blocked state is stopped with the same hard-stop rules | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-042 | An existing patient stopped on a return visit gets no visit, the account is unchanged and only an audit entry is kept | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-043 | A returning patient is not asked again for date of birth or sex; age eligibility uses the stored date of birth | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-055 | On a return visit the age is calculated from the stored date of birth on the new visit's date, not the age at account creation, at the Motion Sickness 65-or-older boundary | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-044 | A returning patient whose sex was never asked is asked sex at birth once on a sex-specific visit, and the sex hard stop is applied | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-062 | A returning patient sees "Date of birth on file" and cannot change it in the visit; the sex question is skipped | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-063 | Height on file can be updated directly; a weight older than 6 months is not shown and must be entered again | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-045 | A new visit started from the portal does not ask again for stored information (name, contact details, date of birth, sex) | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-046 | Eligible screen confirms eligibility, tells the visitor to check email for the portal sign-in link and activation code, and lists next steps | Pass |  | 1 |  |
| TS-ELIG-047 | After passing eligibility the visitor receives one email with the portal sign-in link and an activation code that opens the account activation | Pass |  | 1 |  |
| TS-ELIG-048 | Eligible screen shows the expected physician review time | Pass |  | 1 |  |
| TS-ELIG-049 | A visit started outside review hours shows no after-hours warning on the eligibility step or the eligible screen; the notice appears at the start of the questionnaire | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (1/2 points verified, none failed). Untested: Questionnaire opens with the after-hours notice — needs an activated patient and the questionnaire at 3:00 am ET |
| TS-ELIG-050 | Eligible screen states nothing is charged now and the visit fee is charged only if the physician approves; no card is charged at this point | Pass |  | 1 |  |
| TS-WEB-020 | Footer links Privacy, Terms, HIPAA Notice, Physician Credentials and Contact each open their own page with content (no empty anchors) | Fail | APPLICATION_FAILURE | 1 | Each footer link opens its own page with content failed (held-for-full-wait). |
| TS-WEB-021 | Footer and its 5 links are present and working on every public website page | Fail | APPLICATION_FAILURE | 1 | The 5 footer links work failed (held-for-full-wait). |
| TS-WEB-022 | Privacy, Terms and HIPAA Notice pages show the client-supplied legal text and the correct legal entity name | Fail | APPLICATION_FAILURE | 1 | Privacy, Terms and HIPAA Notice pages show legal text failed (held-for-full-wait). |
| TS-WEB-023 | Contact page shows the practice contact details | Fail | APPLICATION_FAILURE | 1 | Contact page shows the practice contact details failed (held-for-full-wait). |
| TS-WEB-024 | How it works shows the steps: select a condition, complete a brief intake, a physician reviews, pay only if approved | Invalid | SCENARIO_INVALID (reviewed) | 1 | The current design (erica-khaki.vercel.app) and the QA build agree with each other and differ from this scenario: How it works shows three steps (Complete your intake, A physician reviews it, Sent to your pharmacy), not four. |
| TS-WEB-025 | Website compares Ecura with urgent care and with typical telemedicine | Pass |  | 1 |  |
| TS-WEB-026 | Selecting a common question shows its answer; selecting it again or another question behaves consistently | Pass |  | 1 |  |
| TS-WEB-074 | The FAQ lists the prior-authorization policy: Ecura Health does not process insurance prior authorizations | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): Prior-authorization question listed with its answer: the published QA FAQ has 3 questions (When will my visit be reviewed? \| Which states do you serve? \| How much does a visit cost?) and no prior-authorization entry; no "Show all" control — FAQ content is admin-managed |
| TS-WEB-027 | The word "cure" (any case, as a whole word) appears nowhere in website copy, including catalogue-driven condition text | Pass |  | 1 |  |
| TS-WEB-028 | No website copy claims, in the present tense, a service that is not yet offered; no "Ask AI" feature is shown | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (1/2 points verified, none failed). Untested: No present-tense claim for a not-yet-offered service — exploratory copy review against the not-yet-offered list needs a human reviewer |
| TS-WEB-029 | Physician Credentials page shows each physician's name, board certification, NPI and "Licensed in" state badges, and no licence numbers or expiry dates | Fail | APPLICATION_FAILURE (reviewed) | 1 | Reviewed: Expected each physician to show name, board certification, NPI and Licensed-in badges. Actual: each physician row shows the name, NPI and (when configured) "Licensed states" only; no board certification is shown for any of the 6 physicians. No licence number or expiry date appears on the page or in its source. Three QA physicians have no licensed states configured (test data). |
| TS-WEB-030 | Credentials page lists each physician's configured licence states with the exact licensure disclaimer, and a configuration change appears without a code release | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (catalogue / eligibility / licences) — not changed in this run; exact disclaimer text is shown on the page |
| TS-WEB-072 | With two active physicians, the Physician Credentials page shows each physician's licensed states separately | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs two physicians configured with known licence states (OH/MI and MI/CT); the QA credentials list holds tester-made physicians |
| TS-WEB-071 | A state whose licence has expired is removed from the public credentials page automatically | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (catalogue / eligibility / licences) — not changed in this run |
| TS-WEB-064 | "Find your state" on Physician Credentials filters the licence-state list by full, partial and mixed-case names and handles no match | Fail | APPLICATION_FAILURE | 1 | "Find your state" search on the licence-state list failed (held-for-full-wait). |
| TS-WEB-031 | Get Treatment Now shows two options — New Visit and Work or School Note — with no separate Prescription Refill option; bridge refills are reached through Bridge Refills under "Separate services", not a condition category | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (2/3 points verified, none failed). Untested: Bridge Refills under "Separate services"; Work or School Note opens the note visit — Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website |
| TS-WEB-032 | Bridge Refills under "Separate services" lists Hypertension, Hyperlipidemia and Hypothyroidism, and each opens its refill visit like a condition | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website |
| TS-WEB-033 | Refill section states the bridge rule (time-limited bridge for an existing diagnosis, not a transfer of care) | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website |
| TS-WEB-034 | Clonidine and PCSK9-inhibitor exclusions with their reasons are shown before the refill questionnaire starts | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website |
| TS-WEB-035 | Any live condition page opens without an account, intake or payment, including by direct link in a fresh browser | Pass |  | 1 | untested: Refill condition (Hypertension) page (optional) — Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website |
| TS-WEB-036 | Condition page shows name, description, typical symptoms, who it is for, the flat fee with charged-only-if-approved, review time and available medications; the info icon shows more information | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): Description and "About UTI" info control: the UTI condition on QA has no description, typical symptoms or info note configured, so the page shows an empty description and no "About UTI" control |
| TS-WEB-037 | Condition page lists exactly the medications configured for that condition from the CIF list, and no controlled medication appears on any condition page | Pass |  | 1 |  |
| TS-WEB-038 | Medication list is never behind a sign-up, intake or payment step (signed-out, fresh browser, mobile) | Pass |  | 1 |  |
| TS-WEB-039 | Condition page content comes from the admin catalogue (edits appear without a release) and its clinical content matches the CIF | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (catalogue / eligibility / licences) — not changed in this run |
| TS-WEB-040 | A direct link to a Coming soon, Archived or non-existent condition shows no condition page and no Start visit | Fail | APPLICATION_FAILURE | 1 | Coming soon condition shows "This condition is not available." and no details, price or Start visit failed (held-for-full-wait). |
| TS-WEB-041 | Category page shows its name, its sub-categories and the conditions in each; Skin, Hair & Nails shows its two-level sub-group structure; selecting a condition opens its page | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): Skin, Hair & Nails two-level sub-groups: the QA "Skin, Hair & Nails" category holds 1 condition and no two-level sub-groups (tester-made catalogue) |
| TS-WEB-068 | Each category page lists exactly its confirmed sub-categories | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the QA catalogue holds 16 tester-made categories, not the confirmed categories and sub-categories; Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website |
| TS-WEB-065 | Sub-group counts on a category page equal the conditions listed under each sub-group, at both levels of Skin, Hair & Nails | Pass |  | 1 |  |
| TS-WEB-042 | Category and sub-category names match the admin catalogue exactly (no merging) and admin changes appear without a code release | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (catalogue / eligibility / licences) — not changed in this run |
| TS-WEB-043 | A sub-category with no Live condition is not shown on its category page | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an Administrator change to the shared QA configuration (catalogue / eligibility / licences) — not changed in this run |
| TS-REF-001 | At the moment of a hard stop the stop message appears in place on that screen, with a "Return to conditions" button, and states why Ecura cannot treat the visitor and what type of care to seek — for each stop reason | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (3/4 points verified, none failed). Untested: Sex, unlicensed-state and per-condition stop reasons — the QA sex-stop text is placeholder content (".") and the other reasons need configuration changes |
| TS-REF-002 | Referral page states plainly that no charge was made | Pass |  | 1 |  |
| TS-REF-003 | Printing the referral page gives a legible one-page document with Ecura identification, the date, the reason and recommended level of care, and no navigation, buttons or background | Pass |  | 1 |  |
| TS-REF-004 | Referral print stays on one page for the longest reason and care text, and at mobile print settings | Pass |  | 1 |  |
| TS-REF-005 | An eligibility stop shows no list of nearby urgent cares, with location access allowed or denied | Pass |  | 1 |  |
| TS-REF-006 | Referral page address, page title and browser history carry no visitor data (name, email, DOB, state) | Pass |  | 1 |  |
| TS-REF-007 | Refreshing or revisiting the referral page after a stop creates no record and does not restore the entered data | Pass |  | 1 |  |
| TS-REF-046 | "Return to conditions" on the hard-stop screen opens the condition list, and starting the same condition again shows an empty eligibility form | Pass |  | 1 |  |
| TS-WEB-044 | End-to-end: visitor searches a condition, reviews the condition page, starts a visit, passes eligibility, sees the eligible screen and receives the activation email | Pass |  | 1 |  |
| TS-REF-008 | End-to-end: visitor browses a category, starts a visit from a restricted state, sees and prints the referral page, and nothing is stored | Pass |  | 1 |  |
| TS-WEB-057 | General Health replaces Musculoskeletal & Joints on the home page and in browse-all | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): General Health sub-categories Anxiety & habits and Joints: QA General Health sub-categories are: Acne & Redness, Contact Rashes, Depression, Fungal Skin Infections, Hair loss, Infections & Allergies, Men's Health, Mouth, Digestion & GI, Rashes, Skin, Hair & Nails, Skin & Mouth Care, Travel & Prevention, Vaginal & urinary health, Women's Health, Skin & Hair, |
| TS-WEB-058 | First screen shows the headline and the four key figures: $39.99 flat fee, typical review time, condition count and $0 if not approved | Pass |  | 1 |  |
| TS-WEB-070 | Website copy says "No account needed to check if you're eligible." and the account is created only after the eligibility questions pass | Fail | APPLICATION_FAILURE | 1 | Copy reads "No account needed to check if you're eligible." failed (held-for-full-wait). |
| TS-WEB-059 | Intake time stated in How it works matches the intake time on the condition page | Fail | APPLICATION_FAILURE | 1 | Intake time is 1–3 minutes on both screens failed (held-for-full-wait). |
| TS-WEB-060 | No Provider Portal or admin screen is reachable from the public website while signed out | Pass |  | 1 |  |
| TS-WEB-061 | Bridge Refills and Work & School Notes are listed under "Separate services", not as a condition category alongside the acute categories | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website |
| TS-WEB-062 | Bridge refills are named "Bridge Refills" under "Separate services" on the home page, in Get Treatment Now / the condition list and on the section heading | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website |
| TS-WEB-069 | A signed-in patient starting a visit in the portal gets the same New Visit / Work or School Note choice as on the website | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA |
| TS-ELIG-051 | Repeated eligibility submissions from one visitor are rate limited and create no partial or duplicate records | Fail | APPLICATION_FAILURE | 1 | Ten submissions in under a minute are limited with a clear message failed (held-for-full-wait). |
| TS-ELIG-052 | The eligible screen cannot be reached without passing every eligibility check | Pass |  | 1 |  |
| TS-REF-045 | A referral page cannot be opened for a non-existent reference or for another visitor's stop | Pass |  | 1 |  |
| TS-ELIG-056 | The 18-year age rule is applied exactly on the birthday, so a patient one day short is refused and a patient turning 18 today is allowed | Pass |  | 1 |  |
| TS-ELIG-057 | A date of birth beyond any sensible upper age is refused or warned rather than silently accepted | Unable to Execute | PARTIAL_EXECUTION (reviewed) | 1 | Upper age limit is not confirmed. Verified: years before 1906 cannot be chosen and typing is not possible. Observed: a date of birth 120 years ago (1906-12-06) is selectable and the eligibility check answers eligible with no warning. |
| TS-ELIG-058 | Only a five-digit ZIP code is accepted, with four and six digits refused and the rule explained | Invalid | SCENARIO_INVALID (reviewed) | 1 | The current design (erica-khaki.vercel.app) and the QA build agree with each other and differ from this scenario: the website eligibility check has no ZIP code field; it asks name, email, mobile, current state, date of birth and sex at birth. |
| TS-WEB-066 | Condition search behaves the same at its shortest accepted term and gives a helpful message when nothing matches | Pass |  | 1 |  |
| TS-ELIG-059 | An eligibility check completed just before midnight is recorded against the correct date in the patient's own time zone | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs device-clock control at midnight in two time zones and the recorded date of the check (record-level) |
| TS-ELIG-060 | A visitor who leaves the eligibility check halfway and returns later is not forced to start from the first question | Pass |  | 1 |  |
| TS-ELIG-061 | The same person running the eligibility check twice gets the same answer and no duplicate record is created | Pass |  | 1 |  |

## 5. Untested verification points

- TS-WEB-017: Price follows an Administrator price change — needs an Administrator price change on the shared QA catalogue — not changed in this run
- TS-WEB-018: Returning patient sees the same flat price — needs a returning patient starting a new visit in the Patient Portal — the portal "New visit" screen is a placeholder on QA
- TS-ELIG-012: Exactly one account and one visit exist and the visit state is the current state — record-level check (exactly one account / visit and the stored state) needs the Provider Portal patient list or the database
- TS-ELIG-013: No account, visit, eligibility or file record and no email for every stop reason — record-level check (account / visit / audit / inbox for a stopped visitor) needs the Provider Portal patient list or the database; unlicensed-state, per-condition and sex stops also need configuration
- TS-ELIG-014: No date of birth, contact or eligibility record stored — record-level check (account / visit / audit / inbox for a stopped visitor) needs the Provider Portal patient list or the database
- TS-ELIG-017: No account, visit or partial record exists — record-level check (account / visit / audit / inbox for a stopped visitor) needs the Provider Portal patient list or the database
- TS-ELIG-064: Nothing reaches the physician queue (optional) — the Provider Portal visit queue is a placeholder on QA
- TS-ELIG-031: Other sex-specific conditions (Bacterial Vaginosis, Birth Control, Emergency Contraception, Menstrual Cramps, Period Delay, ED …) (optional) — their questionnaires are not published on QA
- TS-ELIG-034: No case or patient in the physician queue or patient listing — the Provider Portal visit queue is a placeholder on QA; patient-listing check needs a provider session
- TS-ELIG-049: Questionnaire opens with the after-hours notice — needs an activated patient and the questionnaire at 3:00 am ET
- TS-WEB-028: No present-tense claim for a not-yet-offered service — exploratory copy review against the not-yet-offered list needs a human reviewer
- TS-WEB-031: Bridge Refills under "Separate services"; Work or School Note opens the note visit — Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website
- TS-WEB-035: Refill condition (Hypertension) page (optional) — Refill and Work or school note visit types show "Not available yet" on QA, and no "Separate services" / Bridge Refills section exists on the website
- TS-WEB-040: Archived condition direct link (optional) — no archived condition is known on QA; archiving one needs an Administrator change
- TS-REF-001: Sex, unlicensed-state and per-condition stop reasons — the QA sex-stop text is placeholder content (".") and the other reasons need configuration changes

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
| Not checked | 137 |

## 8. Created data (clean up after the run)

- {"type":"QA patient accounts + visits created by passing eligibility","count":16,"emails":"<user>+ecura-web1207a, +ecura-w1207{b,d,k,l,m,n,o}1206, +ecura-w1207{e,f,g,h,i,j}1212, +ecura-w1207{c,e}1214","conditions":"UTI, Cold Sores, Facial Acne","states":"Alabama, Alaska","note":"none activated; includes one patient named with script-shaped text (TS-ELIG-009)","at":"2026-12-07T12:16:25.379Z"}

## 9. Evidence index

- TS-WEB-001: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-001-a1-entry-question-what-brings-you-in-today.png`
- TS-WEB-001: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-001-a1-entry-question-what-brings-you-in-today.aria.yml`
- TS-WEB-002: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-002-a1-search-bar-on-the-home-page.png`
- TS-WEB-002: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-002-a1-search-bar-on-the-home-page.aria.yml`
- TS-WEB-004: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-004-a1-six-suggestion-chips-on-the-home-page.png`
- TS-WEB-004: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-004-a1-six-suggestion-chips-on-the-home-page.aria.yml`
- TS-WEB-073: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-073-a1-test-data-failure.png`
- TS-WEB-073: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-073-a1-test-data-failure.aria.yml`
- TS-WEB-005: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-005-a1-symptom-search-term-returns-uti.png`
- TS-WEB-005: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-005-a1-symptom-search-term-returns-uti.aria.yml`
- TS-WEB-006: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-006-a1-the-7-confirmed-categories.png`
- TS-WEB-006: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-006-a1-the-7-confirmed-categories.aria.yml`
- TS-WEB-008: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-008-a1-list-is-flat-not-grouped.png`
- TS-WEB-008: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-008-a1-list-is-flat-not-grouped.aria.yml`
- TS-WEB-067: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-067-a1-test-data-failure.png`
- TS-WEB-067: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-067-a1-test-data-failure.aria.yml`
- TS-WEB-009: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-009-a1-test-data-failure.png`
- TS-WEB-009: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-009-a1-test-data-failure.aria.yml`
- TS-WEB-010: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-010-a1-test-data-failure.png`
- TS-WEB-010: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-010-a1-test-data-failure.aria.yml`
- TS-WEB-011: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-011-a1-test-data-failure.png`
- TS-WEB-011: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-011-a1-test-data-failure.aria.yml`
- TS-WEB-014: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-014-a1-first-screen-mobile-390-px.png`
- TS-WEB-014: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-014-a1-first-screen-mobile-390-px.aria.yml`
- TS-WEB-016: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-016-a1-home-page-says-medication-is-paid-separa.png`
- TS-WEB-016: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-016-a1-home-page-says-medication-is-paid-separa.aria.yml`
- TS-WEB-017: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-017-a1-partial-execution.png`
- TS-WEB-017: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-017-a1-partial-execution.aria.yml`
- TS-WEB-018: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-018-a1-partial-execution.png`
- TS-WEB-018: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-018-a1-partial-execution.aria.yml`
- TS-WEB-019: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-019-a1-test-data-failure.png`
- TS-WEB-019: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-019-a1-test-data-failure.aria.yml`
- TS-ELIG-005: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-005-a1-each-empty-or-spaces-only-text-field-blo.png`
- TS-ELIG-005: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-005-a1-each-empty-or-spaces-only-text-field-blo.aria.yml`
- TS-ELIG-053: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-053-a1-today-can-be-selected-and-then-stops-as-.png`
- TS-ELIG-053: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-053-a1-today-can-be-selected-and-then-stops-as-.aria.yml`
- TS-ELIG-011: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-011-a1-test-data-failure.png`
- TS-ELIG-011: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-011-a1-test-data-failure.aria.yml`
- TS-ELIG-012: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-012-a1-partial-execution.png`
- TS-ELIG-012: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-012-a1-partial-execution.aria.yml`
- TS-ELIG-013: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-013-a1-partial-execution.png`
- TS-ELIG-013: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-013-a1-partial-execution.aria.yml`
- TS-ELIG-014: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-014-a1-partial-execution.png`
- TS-ELIG-014: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-014-a1-partial-execution.aria.yml`
- TS-ELIG-017: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-017-a1-partial-execution.png`
- TS-ELIG-017: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-017-a1-partial-execution.aria.yml`
- TS-ELIG-018: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-018-a1-message-an-account-with-this-email-alrea.png`
- TS-ELIG-018: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-018-a1-message-an-account-with-this-email-alrea.aria.yml`
- TS-ELIG-019: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-019-a1-test-data-failure.png`
- TS-ELIG-019: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-019-a1-test-data-failure.aria.yml`
- TS-ELIG-020: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-020-a1-each-listed-restricted-state-stops-at-el.png`
- TS-ELIG-020: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-020-a1-each-listed-restricted-state-stops-at-el.aria.yml`
- TS-ELIG-054: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-054-a1-lists-each-answer-the-visitor-gave-with-.png`
- TS-ELIG-054: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-054-a1-lists-each-answer-the-visitor-gave-with-.aria.yml`
- TS-ELIG-023: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-023-a1-test-data-failure.png`
- TS-ELIG-023: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-023-a1-test-data-failure.aria.yml`
- TS-ELIG-024: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-024-a1-test-data-failure.png`
- TS-ELIG-024: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-024-a1-test-data-failure.aria.yml`
- TS-ELIG-025: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-025-a1-test-data-failure.png`
- TS-ELIG-025: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-025-a1-test-data-failure.aria.yml`
- TS-ELIG-029: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-029-a1-test-data-failure.png`
- TS-ELIG-029: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-029-a1-test-data-failure.aria.yml`
- TS-ELIG-065: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-065-a1-test-data-failure.png`
- TS-ELIG-065: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-065-a1-test-data-failure.aria.yml`
- TS-ELIG-030: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-030-a1-message-names-the-condition-and-the-sex-.png`
- TS-ELIG-030: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-030-a1-message-names-the-condition-and-the-sex-.aria.yml`
- TS-ELIG-034: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-034-a1-partial-execution.png`
- TS-ELIG-034: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-034-a1-partial-execution.aria.yml`
- TS-ELIG-035: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-035-a1-no-change-my-answer-option.png`
- TS-ELIG-035: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-035-a1-no-change-my-answer-option.aria.yml`
- TS-ELIG-036: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-036-a1-test-data-failure.png`
- TS-ELIG-036: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-036-a1-test-data-failure.aria.yml`
- TS-ELIG-037: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-037-a1-test-data-failure.png`
- TS-ELIG-037: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-037-a1-test-data-failure.aria.yml`
- TS-ELIG-038: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-038-a1-test-data-failure.png`
- TS-ELIG-038: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-038-a1-test-data-failure.aria.yml`
- TS-ELIG-039: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-039-a1-test-data-failure.png`
- TS-ELIG-039: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-039-a1-test-data-failure.aria.yml`
- TS-ELIG-040: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-040-a1-test-data-failure.png`
- TS-ELIG-040: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-040-a1-test-data-failure.aria.yml`
- TS-ELIG-041: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-041-a1-test-data-failure.png`
- TS-ELIG-041: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-041-a1-test-data-failure.aria.yml`
- TS-ELIG-042: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-042-a1-test-data-failure.png`
- TS-ELIG-042: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-042-a1-test-data-failure.aria.yml`
- TS-ELIG-043: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-043-a1-test-data-failure.png`
- TS-ELIG-043: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-043-a1-test-data-failure.aria.yml`
- TS-ELIG-055: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-055-a1-test-data-failure.png`
- TS-ELIG-055: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-055-a1-test-data-failure.aria.yml`
- TS-ELIG-044: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-044-a1-test-data-failure.png`
- TS-ELIG-044: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-044-a1-test-data-failure.aria.yml`
- TS-ELIG-062: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-062-a1-test-data-failure.png`
- TS-ELIG-062: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-062-a1-test-data-failure.aria.yml`
- TS-ELIG-063: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-063-a1-test-data-failure.png`
- TS-ELIG-063: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-063-a1-test-data-failure.aria.yml`
- TS-ELIG-045: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-045-a1-test-data-failure.png`
- TS-ELIG-045: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-045-a1-test-data-failure.aria.yml`
- TS-ELIG-049: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-049-a1-partial-execution.png`
- TS-ELIG-049: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-049-a1-partial-execution.aria.yml`
- TS-WEB-020: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-020-a1-each-footer-link-opens-its-own-page-with.png`
- TS-WEB-020: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-020-a1-each-footer-link-opens-its-own-page-with.aria.yml`
- TS-WEB-021: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-021-a1-the-5-footer-links-work.png`
- TS-WEB-021: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-021-a1-the-5-footer-links-work.aria.yml`
- TS-WEB-022: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-022-a1-privacy-terms-and-hipaa-notice-pages-sho.png`
- TS-WEB-022: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-022-a1-privacy-terms-and-hipaa-notice-pages-sho.aria.yml`
- TS-WEB-023: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-023-a1-contact-page-shows-the-practice-contact-.png`
- TS-WEB-023: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-023-a1-contact-page-shows-the-practice-contact-.aria.yml`
- TS-WEB-024: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-024-a1-four-steps-in-order.png`
- TS-WEB-024: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-024-a1-four-steps-in-order.aria.yml`
- TS-WEB-074: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-074-a1-prior-authorization-question-listed-with.png`
- TS-WEB-074: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-074-a1-prior-authorization-question-listed-with.aria.yml`
- TS-WEB-028: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-028-a1-partial-execution.png`
- TS-WEB-028: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-028-a1-partial-execution.aria.yml`
- TS-WEB-029: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-029-a1-each-physician-shows-name-npi-and-licens.png`
- TS-WEB-029: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-029-a1-each-physician-shows-name-npi-and-licens.aria.yml`
- TS-WEB-030: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-030-a1-test-data-failure.png`
- TS-WEB-030: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-030-a1-test-data-failure.aria.yml`
- TS-WEB-072: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-072-a1-test-data-failure.png`
- TS-WEB-072: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-072-a1-test-data-failure.aria.yml`
- TS-WEB-071: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-071-a1-test-data-failure.png`
- TS-WEB-071: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-071-a1-test-data-failure.aria.yml`
- TS-WEB-064: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-064-a1-find-your-state-search-on-the-licence-st.png`
- TS-WEB-064: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-064-a1-find-your-state-search-on-the-licence-st.aria.yml`
- TS-WEB-031: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-031-a1-partial-execution.png`
- TS-WEB-031: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-031-a1-partial-execution.aria.yml`
- TS-WEB-032: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-032-a1-test-data-failure.png`
- TS-WEB-032: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-032-a1-test-data-failure.aria.yml`
- TS-WEB-033: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-033-a1-test-data-failure.png`
- TS-WEB-033: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-033-a1-test-data-failure.aria.yml`
- TS-WEB-034: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-034-a1-test-data-failure.png`
- TS-WEB-034: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-034-a1-test-data-failure.aria.yml`
- TS-WEB-036: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-036-a1-description-and-about-uti-info-control.png`
- TS-WEB-036: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-036-a1-description-and-about-uti-info-control.aria.yml`
- TS-WEB-039: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-039-a1-test-data-failure.png`
- TS-WEB-039: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-039-a1-test-data-failure.aria.yml`
- TS-WEB-040: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-040-a1-coming-soon-condition-shows-this-conditi.png`
- TS-WEB-040: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-040-a1-coming-soon-condition-shows-this-conditi.aria.yml`
- TS-WEB-041: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-041-a1-skin-hair-nails-two-level-sub-groups.png`
- TS-WEB-041: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-041-a1-skin-hair-nails-two-level-sub-groups.aria.yml`
- TS-WEB-068: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-068-a1-test-data-failure.png`
- TS-WEB-068: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-068-a1-test-data-failure.aria.yml`
- TS-WEB-042: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-042-a1-test-data-failure.png`
- TS-WEB-042: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-042-a1-test-data-failure.aria.yml`
- TS-WEB-043: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-043-a1-test-data-failure.png`
- TS-WEB-043: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-043-a1-test-data-failure.aria.yml`
- TS-REF-001: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-ref-001-a1-partial-execution.png`
- TS-REF-001: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-ref-001-a1-partial-execution.aria.yml`
- TS-WEB-057: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-057-a1-general-health-sub-categories-anxiety-ha.png`
- TS-WEB-057: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-057-a1-general-health-sub-categories-anxiety-ha.aria.yml`
- TS-WEB-070: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-070-a1-copy-reads-no-account-needed-to-check-if.png`
- TS-WEB-070: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-070-a1-copy-reads-no-account-needed-to-check-if.aria.yml`
- TS-WEB-059: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-059-a1-intake-time-is-1-3-minutes-on-both-scree.png`
- TS-WEB-059: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-059-a1-intake-time-is-1-3-minutes-on-both-scree.aria.yml`
- TS-WEB-061: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-061-a1-test-data-failure.png`
- TS-WEB-061: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-061-a1-test-data-failure.aria.yml`
- TS-WEB-062: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-062-a1-test-data-failure.png`
- TS-WEB-062: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-062-a1-test-data-failure.aria.yml`
- TS-WEB-069: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-069-a1-test-data-failure.png`
- TS-WEB-069: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-web-069-a1-test-data-failure.aria.yml`
- TS-ELIG-051: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-051-a1-ten-submissions-in-under-a-minute-are-li.png`
- TS-ELIG-051: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-051-a1-ten-submissions-in-under-a-minute-are-li.aria.yml`
- TS-ELIG-057: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-057-a1-an-age-of-120-is-refused-or-warned.png`
- TS-ELIG-057: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-057-a1-an-age-of-120-is-refused-or-warned.aria.yml`
- TS-ELIG-058: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-058-a1-zip-code-field-accepts-only-five-digits.png`
- TS-ELIG-058: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-058-a1-zip-code-field-accepts-only-five-digits.aria.yml`
- TS-ELIG-059: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-059-a1-test-data-failure.png`
- TS-ELIG-059: `outputs/scenario-runner-agent/01-website-flow-2026-12-07/evidence/ts-elig-059-a1-test-data-failure.aria.yml`
