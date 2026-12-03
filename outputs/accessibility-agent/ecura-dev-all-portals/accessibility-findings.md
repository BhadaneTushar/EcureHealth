# Accessibility Findings — Ecura Health (dev QA environment)

**Run:** 2026-12-02 · **Agent:** Advocate (accessibility-agent), [FA] Full A11y Test · **Target:** WCAG 2.2 AA · **Build:** `frontend@a428d2d`
**Plan and scope:** [accessibility-test-plan.md](accessibility-test-plan.md)

> **This is a test-findings report, not a conformance verdict.** Nothing here certifies any portal as "accessible". The screen-reader layer was **substituted** with accessibility-tree inspection, because no NVDA/JAWS/VoiceOver was available. The **signed-in Patient Portal, Case review and Questionnaire builder were not tested** (see the plan's gaps). Formal sign-off belongs to `/wcag-agent`.

## Summary

| | Critical | High | Medium | Low | Total |
|---|---|---|---|---|---|
| Findings | 0 | 0 | 6 | 7 (2 advisory: A11Y-010, -011) | **13** |

**Coverage split:** 4 of 13 findings (31%) came from the automated tool (axe-core). 9 of 13 (69%) came from manual-equivalent testing: measured contrast, keyboard operation of widgets, and ARIA/live-region and form review. axe found **zero violations on 11 of the 12 website screens** once one false positive is excluded. The 3rd screen, "Conditions (category filter)" with `?category=skin`, was scanned while it still showed "Loading this category" (a slug I guessed), so axe reported "no H1". `raw/` still holds that result. The retest in `evidence/probe-results.json` (`invalidCategory`) shows the loaded state with an H1, so it isn't counted. The one real website violation is A11Y-004 on the eligibility gate. Of the 4 Medium findings that affect the website, 3 (A11Y-001, -002, -005) were found only by manual methods.

**Systemic items** (fix once in `packages/ui`, fixed everywhere): A11Y-001 input boundaries, A11Y-002 placeholder contrast, A11Y-003 sign-in carousel, A11Y-004 date-picker ARIA, A11Y-013 page titles.

## Findings

| Finding ID | Screen | WCAG Criterion | Conformance Level | Technique | Description | User Impact | Severity |
|---|---|---|---|---|---|---|---|
| A11Y-001 | **All forms, all 3 portals**: eligibility gate, sign-in/forgot, Patients search, all Configuration filters and selects, Team, Medication library, Review hours, Physician credentials, Conditions search | 1.4.11 Non-text Contrast | AA | Manual: measured computed styles (`scan/a11y-contrast.cjs`) + screenshot | Text-input and select boundaries are **1.44:1** on white and **1.31:1** on the canvas (#F3F4F7), against the 3:1 required. The field fill is the same as the surrounding background (1.0:1), so the 1px `#D6D7DA` border (token `input`, `packages/ui/src/theme/tokens.ts`) is the only cue that a field exists. The focused state is fine: ring `#4E84B9` = 3.94:1 | Low-vision users can't see where fields are or how big they are, particularly on the patient eligibility gate (8 fields) and filter bars. They have to rely on the labels above | **Medium** |
| A11Y-002 | Website Conditions search and Physician credentials "Find your state" (measured); eligibility gate DOB ("Select your date of birth") and Provider Portal search fields use the same shared input component (not separately measured) | 1.4.3 Contrast (Minimum); related 3.3.2 Labels or Instructions | AA | Manual: measured `::placeholder` colour `rgba(102,105,110,0.7)` (`evidence/placeholder-contrast.json`) | Placeholder text is **2.96:1** on white (2.81:1 on canvas), against 4.5:1. On the DOB field the placeholder is the instruction for how to use the read-only picker. Search fields have an `aria-label`, but the placeholder is their **only visible label**, and it disappears once the user types | Low-vision users can't read the hint text. On search fields, sighted users lose the field's purpose after typing | **Medium** |
| A11Y-003 | Patient + Provider: Sign in, Forgot password, Reset password, Sign-in code step | 2.2.2 Pause, Stop, Hide (A); 4.1.3 Status Messages | A | Manual: live-region inventory + auto-advance observed within 15 s (`scan/a11y-probe.cjs`) | The "How Ecura Health works" side panel is an **auto-advancing carousel inside an `aria-live="polite"` region**, so every slide change is announced. The "Pause slides" control exists but comes **last in tab order**, after the 5 slide buttons and after the sign-in form | Screen-reader users are interrupted with marketing copy while they type credentials or the 6-digit code. To stop it they must tab past the whole form. A pause control exists, so 2.2.2 is technically met, but the live region makes the interruption worse | **Medium** |
| A11Y-004 | Website eligibility gate (DOB `#visit-date_of_birth`); Provider Review hours → **Add closure** dialog (date field) | 4.1.2 Name, Role, Value | A | Automated: axe-core `aria-allowed-attr` (critical) | The read-only date-picker trigger is an `<input>` (role textbox) with `aria-haspopup="dialog"` and **`aria-expanded`**. `aria-expanded` isn't allowed on a textbox, so assistive tech may ignore or misreport the open/closed state. Keyboard operation itself passes: Enter opens, focus moves into the dialog, arrow keys move between days, Esc closes and returns focus | A screen-reader user may not hear that the field opens a calendar or whether it is open. The task can still be completed | **Medium** |
| A11Y-005 | Website: Start visit / eligibility gate | 3.3.2 Labels or Instructions; 3.3.1 Error Identification (advisory) | A | Manual: keyboard completion + name/required inspection (`evidence/website-visit-gate.aria.yml`) | **Continue** is `disabled` until every field is valid, with no `aria-describedby` or text saying what is missing. The DOB field is the **only required field without `required`/`aria-required`**; the other 7 have it | A screen-reader user hears "Continue, dimmed" with no way to find out which field blocks it, and isn't told up front that DOB is required. This is the entry point to every patient visit | **Medium** |
| A11Y-013 | **Every Provider Portal page** (20 signed-in screens: "Provider portal · Ecura Health"); Patient Portal auth pages ("Patient portal · Ecura Health") | 2.4.2 Page Titled | A | Manual: structure check (`raw/results-website-patient-provider.json`) | The document `<title>` never changes between pages or Configuration sections. The Website sets per-page titles (e.g. "Birth Control Refill · Ecura Health"), so the pattern already exists | Screen-reader and multi-tab users can't tell Queue from Patients from Team & access by window or tab title. No page change is announced on navigation | **Medium** |
| A11Y-006 | Provider: Configuration → Review hours (month calendar) | 1.4.3 Contrast (Minimum) | AA | Automated: axe-core `color-contrast` (measured 2.71:1) | Out-of-month day numbers (e.g. 29, 30) are `#9D9D9D` on white = **2.71:1**. They are `aria-hidden` and non-interactive, so the WCAG "incidental / inactive component" exemption arguably applies | Low-vision users can barely see leading and trailing dates. Little effect on the task | **Low** |
| A11Y-007 | Provider: Configuration → Review hours | 2.4.3 Focus Order / 2.1.1 Keyboard (best practice) | A | Manual: keyboard probe (ArrowRight does nothing; `calendarDayTabbable: 30` in `evidence/probe-results.json`; 69 tabbable / 51 stops in `raw/results-…json`) | Each of the ~30 day buttons is a separate tab stop (51 stops on the page), and arrow keys don't move between days. The container is `role="group"` "December 2026 review hours", not a grid | Keyboard users need about 30 Tab presses to get past the calendar. It works but is slow (the grid pattern with roving tabindex is recommended) | **Low** |
| A11Y-008 | Provider: header on every signed-in page (21 scanned entries = 20 distinct pages, since "Configuration" opens Conditions); Review hours day buttons | 2.5.3 Label in Name | A | Automated: axe-core `label-content-name-mismatch` (120 nodes: 2 per page header, plus 40 and 42 day buttons on two calendar entries) | "Search patients" button visible text "Search patients Ctrl K", accessible name "Search patients". Account button visible "SA Super Admin", name "Account. Super Admin". Day buttons visible "1", name "Tue, Dec 1: 2:30am – 3am" | Speech-input users who say the visible text, such as "click SA", may not trigger the control. The main words are already in each name | **Low** |
| A11Y-009 | Website: Home (trust badges), Condition detail and eligibility gate ("Who it's for" checks, outside-review-hours warning) | 1.4.11 Non-text Contrast (advisory) | AA | Manual: measured (`evidence/contrast-results.json`) | Check icons in success green `#00BC7D` are **2.21–2.47:1**. The warning icon in amber `#F0B100` is **1.86:1**. Each icon is next to text that carries the same meaning, so it is redundant and the criterion is not strictly failed | Low-vision users miss the icons, but the text conveys the meaning | **Low** |
| A11Y-010 | Provider: Configuration sub-navigation (12 sections) | 4.1.2 Name, Role, Value / 1.3.1 (**advisory**: best practice, not an SC failure) | A | Manual: accessibility tree + keyboard probe | The section links use `role="tab"` (roving tabindex; Arrow and Home keys work correctly), but each one **navigates to a different page**. There is no `tabpanel` relationship, so the semantics say "tabs" when the behaviour is page navigation | A screen-reader user hears "tab, 1 of 12" and expects the content to switch in place. Instead the page reloads and focus moves | **Low** |
| A11Y-011 | Patient + Provider auth pages (Sign in, Forgot, Reset, Code step) | 1.3.1 / 2.4.1 (**advisory**: best practice, not an SC failure) | A | Automated: axe-core `region` (best-practice) + structure check | Some content (the carousel indicator list) sits outside any landmark, and these pages have no skip link. The signed-in Provider pages and the Website do have "Skip to content". 2.4.1 is still met through landmarks | Minor: landmark navigation misses some content | **Low** |
| A11Y-012 | Patient + Provider: Forgot password | 3.3.2 Labels or Instructions | A | Manual: form empty-submit check | The email field isn't programmatically required (no `required`/`aria-required`), unlike the Sign-in fields. After submit, the error "Enter your email." is correctly linked (`aria-invalid`, `aria-describedby`, focus moves to the field) | A screen-reader user only learns the field is required after a failed submit | **Low** |

## What passed (verified, not assumed)

| Check | Result | Technique |
|---|---|---|
| Keyboard traps | **None** on 40 screens and 10 dialogs | Tab walk |
| Visible focus | Every tab stop showed a visible change. One exception was flagged: the 6-slot code field. Its probe styles (`codeFocusStyles`: no outline or shadow) came from the transparent `<input>`, but the focus ring is drawn on a sibling slot. `CodeField.tsx` sets `borderColor: t.ring` + `ringShadow` on the active slot, and `evidence/provider-code-input-focused.png` shows it. The pass rests on the source code and the screenshot only | Tab walk + screenshots |
| Skip link | "Skip to content" is the first stop on every Website page and every signed-in Provider page | Tab walk |
| Dialogs (10) | Every one: `role=dialog`, `aria-modal="true"`, accessible name, focus moves inside, Tab stays inside, Esc closes, focus returns to the trigger | Keyboard probe |
| Form errors (Sign in, Forgot password, both portals) | `aria-invalid`, error text linked via `aria-describedby`, focus moves to the first invalid field, error announced | Empty submit |
| Unnamed input on the gate (`_r_8_`, value "MALE") | It is the Sex select's hidden native input. It doesn't appear in the accessibility tree (`evidence/website-visit-gate.aria.yml` lists 7 named textbox/combobox fields), so it is not exposed to AT | Accessibility tree |
| Eligibility gate by keyboard only | Name/email/phone; state Autocomplete (type, ArrowDown, Enter, `aria-activedescendant` set); DOB picker (Enter, Tab to the day, Arrow keys, Enter, focus returns); Sex select (Enter, arrow keys, Enter). Continue then enabled | Keyboard probe |
| Config tabs keyboard | Roving tabindex: Arrow keys move, Home goes to the first tab | Keyboard probe |
| Conditions filter | `role=group` "Filter conditions" with `aria-pressed` toggle buttons | Accessibility tree |
| Reflow at 320 px | No page-level horizontal scroll on any of the 40 screens. Wide tables and the tab bar scroll inside their own containers (allowed for data tables) | Viewport check |
| Text contrast | Apart from A11Y-002 and A11Y-006, **no text below 4.5:1** among resolvable text on 13 screens. `contrast-results.json` records failures only, so its empty `text` arrays mean none were found. Text over images or gradients was skipped. `mutedForeground` is 5.51:1 / 5.01:1 on canvas, derived from the token (`evidence/placeholder-contrast.json`) | Measured (live) + token-derived |
| `lang`, headings | `lang="en"` everywhere; one H1 per page on loaded screens | Structure check |
| Target size (2.5.8) | No axe `target-size` violations | axe-core |

## Out-of-scope observations (functional, for `/bug-report-agent`)

1. **Website deep links return S3 `403 AccessDenied` on dev.** Every path except `/` (`/conditions`, `/conditions/<id>`, `/visit/<id>`, `/physician-credentials`, unknown paths) returns XML `<Error><Code>AccessDenied</Code>…`. A shared link, a bookmark or a refresh on any inner page is broken. The hosting needs an SPA fallback to `index.html`, and unknown paths should show the app's 404 page.
2. **Provider → Configuration → Eligibility** shows "We couldn't load the eligibility lists" (dev, 2026-12-02).
3. **Provider → Configuration → Questionnaires → category** shows "We couldn't load the conditions". This blocked testing of the Questionnaire builder.
4. **Website `/conditions?category=<unknown>`** shows "We couldn't load this page". This may be expected handling for an invalid slug.
5. Not verified: the eligibility gate let "Male" be selected for *Birth Control Refill* and enabled Continue. Continue was not clicked, so whether the sex hard stop fires (ELIG module) is unknown.

## Evidence index

| File | Content |
|---|---|
| `raw/results-website-patient-provider.json` | Per-screen axe results, tab order, structure, reflow, form and dialog checks (40 screens) |
| `raw/*.aria.yml` | Accessibility-tree snapshot per screen (staff emails redacted) |
| `evidence/probe-results.json` | Keyboard probes: date picker, config tabs, calendar, carousel, code field |
| `evidence/contrast-results.json` | Measured ratios: inputs, text failures (none), status colours (13 screens) |
| `evidence/placeholder-contrast.json` | Placeholder ratios + token-derived mutedForeground |
| `evidence/provider-config-conditions.png` | Faint input boundaries (A11Y-001) |
| `evidence/website-visit-dob-picker.png`, `website-visit-gate-filled.png` | Eligibility gate (A11Y-002/004/005) |
| `evidence/provider-code-input-focused.png` | Code-field focus ring (pass) |
| `evidence/website-home-320.png` | 320 px reflow |
| `scan/*.cjs` | Re-runnable scripts |

## Next steps

- File A11Y-001 to A11Y-005 and A11Y-013 (Medium) via `/bug-report-agent`. Each systemic item is one fix in `packages/ui`. Also file out-of-scope observation 1 (deep-link 403).
- Add a dev patient account and seed a submitted visit, then rerun to cover the signed-in Patient Portal and Case review. These are the highest-risk screens and are untested.
- Run NVDA through the eligibility gate, the sign-in carousel and one config dialog to replace the accessibility-tree substitute.
- For certification-level sign-off, hand this report to `/wcag-agent`.
