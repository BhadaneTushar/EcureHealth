# Screen check PB: Patient tabs 02 · 03 · 05 · 06 (2026-11-06)

**Design:** erica-khaki.vercel.app, captured on 2026-11-06.
**Evidence:** `capture/inventory.md`, `extras.log`, `extras2.log`, `idstep.log`, `qwalks.log` and `qwalk-*.json`.
**Precedence:** AC > design. Expected results stay on the AC; every conflict between the design and an AC is logged as an OQ.

**Counts:** 14 updates · 8 adds (NEW-PB-01…08) · 26 OQs (OQ-PB-01…26) · 8 design-only items.

## Screen-by-screen checklist

| Route / screen | Elements checked | Covered by | Gap fixed (new) | Conflict / not in design |
|---|---|---|---|---|
| /sign-in (activation) | "Enter the 6-digit code we sent to your email", Activation code, Verify code, "Resend code in 30s" countdown, Create your password (New/Confirm, Set password & continue) | TS-WEB-045…056, TS-AUTH-049 (updated: countdown), TS-AUTH-050…052 | — | OQ-PB-05 (prototype accepts wrong/empty code and weak password), OQ-PB-06 (questionnaire answered before account; "Your answers were saved") |
| /sign-in?returning=1 | Email/password sign-in, "Email or password is incorrect." | TS-AUTH-001…006, 014 | — | OQ-PB-02 (no 2FA step), OQ-PB-03 (no Forgot password / reset screens), OQ-PB-04 (empty submit signs in) |
| Portal account menu → Log out | Avatar menu: Account, Payments, Log out; lands on the public home page | TS-AUTH-012 (updated steps), TS-AUTH-013 | — | — |
| /portal/account › Profile | Legal name, DOB, Sex assigned at birth, Home address, Mobile, Email; "ID verified" header | TS-AUTH-023, 032, 034, 035 | — | design-only: ID status header |
| /portal/account › Edit personal information | Legal first/last name, DOB, Sex (F/M), Home address, City, State (50 + DC), ZIP, Mobile, Email, Save changes, Cancel | TS-AUTH-024 (updated), 025, 026, 027 (updated), 028–031, 033, 036 | — | OQ-PB-07 (email changed with no code step), OQ-PB-08 (sex editable), OQ-PB-09 (no Apartment field) |
| /portal/account › Sign-in & security | Password · Change; "Two-factor authentication · Optional…"; "Signed out after 2 hours of inactivity." | TS-AUTH-011, 037–042 | — | OQ-PB-01 (2FA shown as optional; AC says mandatory) |
| /portal/account › Pharmacy, Change dialog | Preferred pharmacy card; "Choose your preferred pharmacy · Search retail pharmacies near <city>", Save pharmacy, Cancel, Close | TS-FUL-012 (updated), TS-FUL-013 | NEW-PB-05 (Cancel/Close saves nothing) | — |
| /portal/account › Consents (+ View) | Telemedicine consent, HIPAA Privacy Notice, Asynchronous care disclosure, SMS opt-in; Signed <month year>; View → Signed by / Date signed / Download PDF | TS-FUL-044, 045 | — | OQ-PB-17 (no version or time shown) |
| Verify your identity (ID, pharmacy & payment, Step 1 of 4) | ID front / ID back / Selfie; per-item photo guide (Photo n of 3, numbered tips, Take photo / Upload photo, Retake); law statement; "Your ID stays on your record…"; Selfie locked until ID added; passport skip | TS-IDV-001 (updated), 002–008, 016 | NEW-PB-01 (per-item guides), NEW-PB-02 (passport skips ID back) | OQ-PB-25 (passport skip), OQ-PB-26 (selfie lock order) |
| Visit pharmacy step "Where should we send your prescription?" | Check my nearest pharmacies (Fetching your location), ZIP code + Find pharmacies, "Enter a 5-digit ZIP code", Continue disabled until chosen | TS-FUL-001 (updated), 003, 004 (updated), 005–008 | NEW-PB-03 (ZIP BVA/EP), NEW-PB-04 (location pending) | OQ-PB-11 (no name/address search), OQ-PB-12 (disabled button vs message), OQ-PB-13 (no "Save as my preferred pharmacy"), OQ-PB-14 (ZIP rule is design-only) |
| First-visit flow order | ID → pharmacy → (note) → payment | TS-FUL-019, 020 | — | OQ-PB-10 (no home-address step) |
| Drug allergies | Condition options (6 antibiotics + Pyridium + Fluconazole), Other allergies text, quick options Sulfa drugs / Penicillin, No known drug allergies | TS-MED-024 (updated), 025–029, 037 (updated) | NEW-PB-07 (penicillin quick option), NEW-PB-08 (allergy greys both forms) | OQ-PB-22 (gray-out not observed), OQ-PB-24 (typed allergy + "No known" accepted) |
| Medication history / Current medications | Antibiotics in last 6 months, current medications (pre-filled "Loratadine 10mg"), No current medications | TS-MED-030–035, TS-MED-033 (updated) | — | OQ-PB-19 (returning-patient line missing) |
| Pregnancy question | No / Possibly / Yes / Trying to conceive / breastfeeding | TS-MED-039–042 | NEW-PB-06 (one case per answer class) | OQ-PB-23 (Possibly / Trying to conceive) |
| Treatment preference | "I'd like to choose my medication" (hint), "Let my physician choose · Based on your history, allergies and answers.", 9 main options incl. 3 pill/liquid pairs, add-ons Pyridium 200 mg and Fluconazole (optional add-on) 150 mg, Submit questionnaire | TS-MED-001–019, TS-MED-012 (updated pairs), TS-MED-047 (updated: both add-ons), 048–052 | — | OQ-PB-20 (acknowledgement not seen), OQ-PB-21 (strength only; no directions/details) |
| Note step / payment step / Visit submitted | Work note +$15.00, School note, No note; "Pay for your visit · Paying sends your visit to your physician", Change card; "Your visit is with your physician … View in Visits / Done" | TS-FUL-047–064, TS-FUL-056 (updated) | — | OQ-PB-15 (no consent step), OQ-PB-16 (no review screen), OQ-PB-18 (note price) |

## Updates (14)
- TS-AUTH-012
- TS-AUTH-024
- TS-AUTH-027
- TS-AUTH-049
- TS-IDV-001
- TS-FUL-001
- TS-FUL-004
- TS-FUL-012
- TS-FUL-056
- TS-MED-012
- TS-MED-024
- TS-MED-033
- TS-MED-037
- TS-MED-047

Each change is to steps or test data that now follow the real screens. TS-AUTH-049 and TS-MED-047 also had their expected results tightened, still on the AC. The reasons are in `PB.json`.

## Adds (8)

| Temp ID | Tab | Story / AC | Technique | Priority |
|---|---|---|---|---|
| NEW-PB-01 | 02 | IDV-001.2: per-item photo guides | EP, UC | P3 |
| NEW-PB-02 | 02 | IDV-001.2: passport skips ID back (rule TBD) | EP, DT | P2 |
| NEW-PB-03 | 03 | FUL-001.3: malformed ZIP in search | BVA, EP | P3 |
| NEW-PB-04 | 03 | FUL-001.1/.2: location still being fetched | EG | P3 |
| NEW-PB-05 | 03 | FUL-003.3: cancel/close preferred-pharmacy change | EG | P3 |
| NEW-PB-06 | 05 | MED-005.2: one case per pregnancy answer class | EP, DT | P1 |
| NEW-PB-07 | 05 | MED-004.1 + MED-005.1: penicillin quick option gray-out | EP, DT | P1 |
| NEW-PB-08 | 05 | MED-004.1 + MED-005.1 + MED-002.3: allergy greys every form | DT | P1 |

## Open questions (26)
OQ-PB-01 … OQ-PB-26: the full text is in `PB.json` → `oq`. The largest are:
- **15:** no consent step in the visit flow.
- **16:** no review screen before submit.
- **01–03:** 2FA is shown as optional, there is no 2FA step, and there is no forgot-password flow.
- **06:** the questionnaire is answered before the account is created.
- **10, 13:** no home-address step, and no "Save as preferred" option.

## Design-only elements (no story or no AC requirement) (8)
These are listed in `PB.json` → `designOnly`. They include:
- the "ID verified" account header
- the sign-in marketing slides
- the disabled-until-changed Save buttons
- copy lines on the pharmacy and ID steps

## Not checkable from the capture
- The pharmacy result list, map and distance; the walker did not record results after "Find pharmacies".
- The Sign-in & security › Change password dialog; the click timed out.
- The Notifications tab detail.
- The medication option details panel.
