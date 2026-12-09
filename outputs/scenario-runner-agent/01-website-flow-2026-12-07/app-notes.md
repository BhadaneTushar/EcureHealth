# Ecura Health — verified app notes from the Website Flow run (2026-12-07)

Proposed content for `automation/scripts/scenario-runner/APP-NOTES.md` (the runner may not write there; copy it
over if you want it kept). No credentials.

## Environment

- QA only: Website `https://site.qa.ecurahealth.com` · Patient Portal `https://patient.qa.ecurahealth.com` ·
  Provider Portal `https://provider.qa.ecurahealth.com` · API `https://api.qa.ecurahealth.com/api/v1`
- The app works in Eastern time (review hours, date-of-birth limits). Runner timezone: Asia/Kolkata.
- Design reference: `https://erica-khaki.vercel.app` (`/`, `/conditions`, `/conditions/uti`, `/visit/uti`,
  `/physician-credentials`, `/portal?demo=patient`, `/physician`)

## Accounts

- Public website needs no login.
- Patient accounts come from passing the website eligibility check: `POST /auth/patients/register` creates the
  account and the visit and sends one email (sign-in link + 6-digit activation code). Use `+alias` addresses and
  read the mail with the local Gmail MCP.
- Provider Portal: only the Super Admin is in `automation/.env` (`admin` role key).

## Readiness

| Screen                  | Route                           | Ready indicator                                          | Notes                                             |
| ----------------------- | ------------------------------- | -------------------------------------------------------- | ------------------------------------------------- |
| Website home            | `/`                             | `getByRole('link', { name: 'Browse all conditions' })`   | Conditions grid and FAQ load after the hero       |
| Browse all conditions   | `/conditions`                   | `getByRole('navigation', { name: 'Filter conditions' })` | Category = `?category=<uuid>`                     |
| Condition page          | `/conditions/<uuid>`            | `main h1`                                                | Ids are UUIDs, not slugs                          |
| Eligibility form        | `/visit/<uuid>`                 | `getByRole('textbox', { name: 'Legal first name' })`     | "Loading your visit" first; allow 30 s            |
| Eligible screen         | `/visit/<uuid>` (same address)  | `getByRole('heading', { name: /^You're eligible/ })`     | No address of its own                             |
| Hard stop               | `/visit/<uuid>` (pop-up)        | `getByRole('dialog')`                                    | Shown in place; there is no referral page address |
| Physician Credentials   | `/physician-credentials`        | `getByRole('list', { name: 'Physicians' })`              | One expandable row per physician                  |
| Coming-soon notify page | `/coming-soon?condition=<uuid>` | `main h1`                                                | Without the parameter: Page not found             |

Logged-out screens: `gotoReady(..., { allowLogin: true })`.

## Website behaviour

- Home has no search bar and no suggestion chips (same as the design). Search is on Browse all conditions
  ("Search conditions or symptoms"); it matches names and search terms and shows "N results for …".
- "Get treatment now" opens "What can we help with?": New visit, and Work or school note ("Not available yet").
  The Visit type list on Browse all conditions has New visit and Refill ("Not available yet").
- Footer links Privacy, Terms, HIPAA Notice and Contact lead to "Page not found"; Browse all conditions and
  condition pages have no footer.
- Eligibility form: text fields validate on blur; State is an autocomplete (type, pick the option); Sex is a
  select with Female / Male; Date of birth is a read-only field that opens a calendar pop-up (year list from
  1906, future days disabled, today disabled). `Check eligibility` stays disabled until every field is valid.
- `POST /public/eligibility/check` carries only state, date of birth, sex and condition. A stop shows a pop-up
  with the reason, "You haven't been charged, and nothing you entered was saved.", a recommended level of care,
  `Return to conditions` and `Change my answer`.
- Stop reasons seen: `NOT_LICENSED`, `RESTRICTED_STATE`, `NOT_LAUNCHED` (all show "Service not available in your
  state" naming the state), `UNDER_AGE` ("Age requirement not met"), `QUESTION` (admin-entered text).

## QA data facts — check before blaming the app

- Catalogue is tester-made: 63 conditions in 16 categories, none with a short description, typical symptoms or
  info note. Only 5 have a published questionnaire and can start a visit: UTI, Vaginal yeast infection,
  Facial Acne, Cold Sores, Test condition. The rest show "Visits for this condition aren't available right now".
- Eligibility configuration serves only Alabama and Alaska.
- UTI and Vaginal yeast infection sex-stop text is placeholder content (".").
- FAQ holds 3 questions; review hours are configured as 7am–2:30am ET.
- Physician Credentials lists tester-made physicians.
