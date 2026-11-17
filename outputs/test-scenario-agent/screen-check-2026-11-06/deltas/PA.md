# Screen check PA — Patient Portal tab "01 Website Flow"

Design: https://erica-khaki.vercel.app, captured fresh on 2026-11-06 (`capture/inventory.md`, `explore.json`, `hardstop.log`, `dob.log`, `qwalk-uti-ny.json`). AC precedence: the design is UI evidence only.

**Counts:** 20 screens/flows checked · 9 updates · 7 adds (NEW-PA-01…07) · 19 OQs (OQ-PA-01…19) · 9 design-only items (2 of them belong to other tabs).

## Screen-by-screen checklist

| Route | Elements checked | Covered by | Gap fixed | Conflict / not in design |
|---|---|---|---|---|
| `/` home | hero, $39.99 / $0 / ≤2 hrs, How it works (3 steps), What we treat by category, Browse all, "See refill visits", Why Ecura, comparison (2 tabs), FAQ (6 + "Show all 16"), state banner, footer | TS-WEB-014, 015, 024, 025, 026, 027, 028, 006, 008 | TS-WEB-025, TS-WEB-026 steps updated | OQ-PA-01 (no search/chips on home), OQ-PA-02, OQ-PA-07 (no medication-cost statement), OQ-PA-15 (FAQ without answer), OQ-PA-16 |
| `/` "Get treatment now" | visit-type chooser | TS-WEB-031, TS-WEB-032 | — | OQ-PA-06 (2 options, no Prescription Refill) |
| `/conditions` | search "Search a condition or symptom", category chips with counts, list with name and description, Back | TS-WEB-002, 003, 008, 009 | NEW-PA-01 (chip filter and counts) | OQ-PA-03 (53 conditions), OQ-PA-05 (no footer) |
| `/categories/*` (7 + chronic-refill) | name, description with price, tab bar with counts, sub-groups (two-level on Skin), condition links, footer | TS-WEB-007, 041, 042, 017, 033 | NEW-PA-02 (sub-group counts) | OQ-PA-02 |
| `/conditions/uti`, `/acne`, `/htn-refill`, `/worknote` | name, description, Start visit, fee, review ~2 h, $0 also if referred/expired, who it's for, what you'll need, medications, "About" popup, in-person-care expander, 911 note | TS-WEB-035, 036, 037, 038, 034, 019 | TS-WEB-036, TS-WEB-034 steps updated | OQ-PA-18 (no symptoms block), OQ-PA-19, OQ-PA-05 |
| `/visit/<condition>` eligibility step | step x of y, outside-hours banner, legal first/last name, email, mobile, state, DOB picker, sex (UTI and acne), HTN diagnosis gate, note-limit counter | TS-ELIG-001…009, 049 | TS-ELIG-006, TS-ELIG-049 updated; NEW-PA-03 (DOB picker BVA) | OQ-PA-08 (acne asks sex), OQ-PA-09 (hours), OQ-PA-13 (1920) |
| Stop screen (restricted NY, under 18, male UTI, ED in SC, HTN not diagnosed) | heading per condition, "not charged, nothing saved", each answer + reason, Return to conditions, Change my answer | TS-ELIG-020, 022, 026, 028, 030, 035, TS-REF-001, 002 | TS-REF-001, TS-ELIG-023 updated; NEW-PA-04 (per-requirement reasons), NEW-PA-06 (Return to conditions) | OQ-PA-10 (no pediatrician advice), OQ-PA-11 (no care to seek), OQ-PA-12 (SC) |
| Portal new visit, state step (returning patient) | "Which state are you physically in right now?" as step 1; no DOB or sex asked | TS-ELIG-040, 043, 045 | NEW-PA-05 (ELIG-003.2 age-band BVA) | — |
| `/physician-credentials` | name, title, specialty, bio, "Licensed in 48 states and Washington, DC", disclaimer (matches AC text), Find your state, All / Launch states, expiry badges | TS-WEB-029, 030 | NEW-PA-07 (state search) | OQ-PA-14 |
| `/coming-soon` | coming-soon text, notify form, consent, validation | TS-WEB-040 (non-live link) | — | OQ-PA-17 (no story) |
| Footer (all public pages) | Privacy, Terms, HIPAA Notice, Physician Credentials, Contact, © Ecura Health PLLC line | TS-WEB-020, 021, 022, 023 | TS-WEB-021 updated | OQ-PA-04 (anchors), OQ-PA-05 |
| `/sign-in?new-visit=1` | activation code (tab 02 scope) | — | — | Out of tab (PB) |

**Not captured:** the eligible screen (EPIC-ELIG-US-006). No passing path is reachable in the demo, so TS-ELIG-046…050 could not be compared with the design.

## Design-only elements (no story) — for the BA
- The demo navigator popup (Public website / Patient portal / Provider portal).
- The condition page "What you'll need" list.
- The condition page "When to get in-person care" red-flag expander.
- The Coming soon notify-me form.
- The home "plans to offer care in …" state banner.
- The credentials All / Launch states filter and expiry badges.
- The Browse all "Back" control.
- Two items found here belong to other tabs: the worknote condition-page limits and General/Clinical choice (INTAKE-017/018), and the HTN "diagnosed by a licensed physician" gate (INTAKE-006).
