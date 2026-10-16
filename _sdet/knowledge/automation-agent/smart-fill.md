<!-- Moved verbatim from _sdet/knowledge/automation-agent.md (progressive loading, 2026-10-16). -->
> **Read this file when:** running Mode D (Record, Analyze & Smart Fill) or Mode E (Chrome Live), or generating/using `smartFillForm()`.

## Smart Form Fill — Field Classification (Mode D/E)

`smartFillForm(overrides?, scope?)` on BasePage scans the DOM, classifies each field, generates realistic
data, and fills with the right method. Overrides win. Classification (label/name/type → value):

| Pattern | Value |
|---------|-------|
| first/last/middle name | `faker.person.firstName/lastName`, `string.alpha(1)` |
| email | `faker.internet.email()` |
| phone/mobile/tel/fax | `(555) NNN-NNNN` (pass plain digits; masked inputs use `typeText`) |
| dob/date of birth | past date `1985-06-15` / `faker.date.birthdate()` |
| gender/sex | select first non-placeholder option |
| address/city/state/zip | `faker.location.*` (state may be `'CA'`) |
| npi (10) / tin (9) / ssn (9) | `faker.string.numeric(n)` |
| credential | MD/DO/NP/PA |
| specialty | first available option |
| icd/diagnosis · cpt/procedure | `J06.9` · `99213` |
| vitals (bp/hr/temp/wt/ht/spo2/rr/pain) | `120/80, 72, 98.6, 170, 70, 98, 16, 2` |
| currency/amount/price | `0.00` / `faker.finance.amount()` |
| `[type=date]`/`[type=time]`/`[type=number]` | today / `09:00` / `1` |
| checkbox | check if label ~ default/active/agree |
| unrecognized text / select | `'Test ' + alphanumeric(6)` / `selectFirstAvailableOption()` |

Repeatable "+ Add More" groups: fill only the first row unless the user asks for more; check a
"Mark as Default" if present.
