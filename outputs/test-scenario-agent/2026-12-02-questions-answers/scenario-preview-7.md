# Scenario changes from the 2026-12-07 client answers and CIF v7.2 — batch 7 preview (2026-12-07)

**Totals:** 274 cell modifies across 114 scenarios, 10 adds, 53 covered / no-change notes. Provider book: 69 modifies / 2 adds; patient book: 205 modifies / 8 adds.

Scope: the 46 stories in `outputs/user-stories-agent/2026-12-01-questions-triage/client-answers-2026-12-07/final-preview.md` (AC updated from Dr. Perez's Questions Sheet answers of 2026-12-07 and CIF v7.2). Changes already reflected in the live text are listed as covered. Items still open for Dr. Perez get no change and are listed as left unchanged. Old text is the live text from `live-snapshot.json` (refreshed 2026-12-07). Applier: `apply-live.js` (dry run only; nothing written).

## ECURA-32 [Ready to QA] — Provider invitation email sender and reply address

### Invitation is sent from no-reply@ecurahealth.com; replies go to support@ecurahealth.com

- **modify** TS-AUT-009 (provider / 14 Provider Onboarding) column F
  - old:
```
1. As the Super Admin, open Configuration › Team & access and select "Add user"
2. Choose User type "Provider", fill First name, Last name, Work email, Mobile, Role "Physician (MD/DO)", Credentials, NPI and Licensed states, then select "Send invite"
3. Open the invitation email and select the link
4. Set and confirm a password, then set up the second factor
5. Check the Status column for the user in Configuration › Team & access
6. Sign in with the new password
```
  - new:
```
1. As the Super Admin, open Configuration › Team & access and select "Add user"
2. Choose User type "Provider", fill First name, Last name, Work email, Mobile, Role "Physician (MD/DO)", Credentials, NPI and Licensed states, then select "Send invite"
3. Open the invitation email, read the sender, and select Reply to read the address the reply goes to (do not send)
4. Select the link in the invitation
5. Set and confirm a password, then set up the second factor
6. Check the Status column for the user in Configuration › Team & access
7. Sign in with the new password
```
- **modify** TS-AUT-009 (provider / 14 Provider Onboarding) column H
  - old:
```
1. The invitation email arrives from "Ecura Health" with the subject "You're invited to the Ecura Health Provider Portal"; the body names the inviter and the role, has a Set password button and says the link expires in 24 hours
2. The link opens the set-password screen for that account
3. The status changes from Invited to Active once the password and the second factor are set up
4. Sign-in with the new password reaches the second-factor step
5. The sender address is a no-reply address on Ecura's domain (exact address to be provided)
```
  - new:
```
1. The invitation email arrives from no-reply@ecurahealth.com with the sender name "Ecura Health" and the subject "You're invited to the Ecura Health Provider Portal"; the body names the inviter and the role, has a Set password button and says the link expires in 24 hours
2. The link opens the set-password screen for that account
3. The status changes from Invited to Active once the password and the second factor are set up
4. Sign-in with the new password reaches the second-factor step
5. A reply to the invitation is addressed to support@ecurahealth.com, not to the no-reply address
```
- covered already: provider TS-AUT-032 — the resent invitation is the same email; sender and reply address are checked in TS-AUT-009

## ECURA-47 [In QA] — Work or school note add-on price

### The work or school note add-on costs $14.99 (standalone note visit stays $39.99)

- **modify** TS-WEB-019 (patient / 01 Website Flow) column G
  - old:
```
Refill: $39.99; note add-on price still open (OQ-s1-05)
```
  - new:
```
Refill: $39.99; standalone work or school note visit: $39.99; note add-on: $14.99
```
- **modify** TS-WEB-019 (patient / 01 Website Flow) column H
  - old:
```
Refill visit price shown is $39.99 (Dr. Perez email 2026-10-29, E-1029-02); the work or school note price equals its configured price (note price still open — OQ-s1-05).
```
  - new:
```
Refill visit price shown is $39.99 (Dr. Perez email 2026-10-29, E-1029-02); the standalone work or school note visit shows $39.99 and the note add-on shows $14.99 (Dr. Perez, Questions Sheet 2026-12-07).
```
- **modify** TS-CAT-038 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify that the Bridge Refill price is $39.99 and the work/school note add-on price matches its configured value
```
  - new:
```
Verify that the Bridge Refill price is $39.99 and the work/school note add-on price is $14.99
```
- **modify** TS-CAT-038 (provider / 11 Condition Catalogue) column H
  - old:
```
1. The Bridge Refill price is $39.99 on the editor and the website, the same as a New Visit
2. The work/school note add-on price matches its configured value (amount still open — ECURA-47 Q1)
```
  - new:
```
1. The Bridge Refill price is $39.99 on the editor and the website, the same as a New Visit
2. The work/school note add-on price is $14.99; the standalone note visit stays $39.99
```
- covered already: patient TS-INTAKE-083, provider TS-VIS-023 — the standalone note visit is already $39.99

## ECURA-68 [Ready to QA] — Questionnaire editor: answer outcomes

### Outcomes are Hard stop, Red flag (with a care level), Yellow flag, Hides / Greys and Information only; no Green flag, Allergy flag or Redirect

- **modify** TS-FRM-004 (provider / 10 Intake Form Builder) column G
  - old:
```
Outcomes: Hard stop, Red flag (ER / Urgent Care / PCP / Redirect), Yellow flag, Green flag, Allergy flag
```
  - new:
```
Outcomes: Hard stop, Red flag (Emergency room now / Urgent care today / Primary care provider within 1 to 3 days), Yellow flag, Hides / Greys, Information only
```
- **modify** TS-FRM-004 (provider / 10 Intake Form Builder) column H
  - old:
```
1. The option with an outcome triggers it
2. The option with no outcome continues to the next question
3. The outcomes offered are Hard stop (state, age, sex), Red flag with a referral urgency (ER, Urgent Care, PCP or Redirect), Yellow flag, Green flag and Allergy flag; there is no advisory or exit outcome
```
  - new:
```
1. The option with an outcome triggers it
2. The option with no outcome continues to the next question
3. The outcomes offered are Hard stop, Red flag with one care level (Emergency room now, Urgent care today or Primary care provider within 1 to 3 days), Yellow flag, Hides / Greys and Information only; there is no Green flag, Allergy flag or Redirect, and no advisory or exit outcome (CIF v7.2 "Rule types")
```
- **modify** TS-FRM-018 (provider / 10 Intake Form Builder) column F
  - old:
```
1. Set every answer option of every editable question to "Green, no flag"
2. Select "Save draft", then "Publish"
3. Check the condition's Status in Configuration › Conditions
```
  - new:
```
1. Leave every answer option of every editable question with no Red flag, Yellow flag or Hard stop outcome
2. Select "Save draft", then "Publish"
3. Check the condition's Status in Configuration › Conditions
```
- **modify** TS-RUL-032 (provider / 13 Rules Configurations) column F
  - old:
```
1. Open Configuration › Questionnaires and select the category that holds Seasonal Allergies
2. On the Seasonal Allergies row select Open
3. Confirm every answer option outcome is "Green, no flag"
4. Select Publish
5. Submit a visit for that condition on the website
```
  - new:
```
1. Open Configuration › Questionnaires and select the category that holds Seasonal Allergies
2. On the Seasonal Allergies row select Open
3. Confirm no answer option has a Red flag, Yellow flag or Hard stop outcome
4. Select Publish
5. Submit a visit for that condition on the website
```

### The most urgent care level decides the referral; hard stops show their own message instead

- **modify** TS-FRM-016 (provider / 10 Intake Form Builder) column D
  - old:
```
Verify that the highest urgency decides the recommendation when several hard-stop / red-flag outcomes are triggered
```
  - new:
```
Verify that the most urgent care level decides the referral when several red-flag outcomes are triggered
```
- **modify** TS-FRM-016 (provider / 10 Intake Form Builder) column E
  - old:
```
Five options configured: A = Urgent Care, B = ER, C = Urgent Care, D = PCP, E = Redirect
```
  - new:
```
Five options configured as red flags: A = Urgent care today, B = Emergency room now, C = Urgent care today, D = Primary care provider within 1 to 3 days, E = Primary care provider within 1 to 3 days
```
- **modify** TS-FRM-016 (provider / 10 Intake Form Builder) column H
  - old:
```
1. A only → Urgent Care 2. A and C → Urgent Care 3. A and B → ER 4. A and D → Urgent Care 5. D and E → PCP (a Redirect never outranks a real referral)
```
  - new:
```
1. A only → Urgent care today 2. A and C → Urgent care today 3. A and B → Emergency room now 4. A and D → Urgent care today 5. D and E → Primary care provider within 1 to 3 days. Only one level is shown each time, in the order Emergency room now, Urgent care today, Primary care provider within 1 to 3 days
```
- **modify** TS-FRM-005 (provider / 10 Intake Form Builder) column F
  - old:
```
1. As a patient, pick the hard-stop answer
2. Read the message shown
```
  - new:
```
1. As a patient, pick the hard-stop answer
2. Read the message shown and the buttons on that screen
3. Try Continue
```
- **modify** TS-FRM-005 (provider / 10 Intake Form Builder) column H
  - old:
```
1. The configured message is shown
2. The message does not name the answer or rule that triggered it
```
  - new:
```
1. The configured message is shown in place on that screen with a "Return to conditions" button
2. Continue is disabled and no charge is made
3. The message does not name the answer or rule that triggered it
```

### No Green flag in the queue either: an unflagged visit has no flag marker

- **modify** TS-QUE-011 (provider / 02 Patient Queue Management) column D
  - old:
```
Verify that red-flagged cases are red, yellow-flagged cases yellow, green cases unhighlighted, and each row shows its flag marker
```
  - new:
```
Verify that red-flagged cases are red, yellow-flagged cases yellow, unflagged cases unhighlighted, and each flagged row shows its flag marker
```
- **modify** TS-QUE-011 (provider / 02 Patient Queue Management) column E
  - old:
```
A yellow-flagged and a green case in Pending review; a red-flagged case in Referral issued
```
  - new:
```
A yellow-flagged and an unflagged case in Pending review; a red-flagged case in Referral issued
```
- **modify** TS-QUE-011 (provider / 02 Patient Queue Management) column G
  - old:
```
Yellow: UTI with recurrent symptoms; green: acne; red: UTI with flank pain
```
  - new:
```
Yellow: UTI with recurrent symptoms; no flag: acne; red: UTI with flank pain
```
- **modify** TS-QUE-011 (provider / 02 Patient Queue Management) column H
  - old:
```
1. Yellow case has yellow highlighting and a Yellow flag marker
2. Green case has no highlighting and a Green flag marker
3. Red case has red highlighting and a Red flag marker
```
  - new:
```
1. Yellow case has yellow highlighting and a Yellow flag marker
2. The unflagged case has no highlighting and no flag marker (there is no Green flag)
3. Red case has red highlighting and a Red flag marker
```
- **modify** TS-QUE-014 (provider / 02 Patient Queue Management) column E
  - old:
```
Mixed green and yellow cases in Pending review
```
  - new:
```
Mixed unflagged and yellow-flagged cases in Pending review
```
- **modify** TS-QUE-014 (provider / 02 Patient Queue Management) column G
  - old:
```
2 yellow, 3 green cases
```
  - new:
```
2 yellow-flagged, 3 unflagged cases
```
- **modify** TS-QUE-014 (provider / 02 Patient Queue Management) column H
  - old:
```
1. Yellow-flagged cases are grouped together, ahead of green when sorted by severity
```
  - new:
```
1. Yellow-flagged cases are grouped together, ahead of unflagged cases when sorted by severity
```

### Not changed

- covered already: provider TS-FRM-002 — the editor keeps the optional "Help text" field per question (left as an editor capability in the AC, final-preview section 4); the patient side shows no hint text (patient TS-INTAKE-164)

## ECURA-74 [In Progress] — Hard-stop rules per condition

### Sex hard stop applies to 11 conditions

- **modify** TS-RUL-025 (provider / 13 Rules Configurations) column D
  - old:
```
Verify that the sex hard stop applies female-only to UTI, yeast infection and bacterial vaginosis and male-only to erectile dysfunction
```
  - new:
```
Verify that the sex hard stop applies female-only to the eight female-only conditions and male-only to the three male-only conditions of CIF v7.2
```
- **modify** TS-RUL-025 (provider / 13 Rules Configurations) column F
  - old:
```
1. Start UTI, yeast infection and BV visits with sex at birth Male
2. Start the same with Female
3. Start ED with Female, then Male
```
  - new:
```
1. Start a visit for each female-only condition with sex at birth Male
2. Start the same visits with Female
3. Start a visit for each male-only condition with Female, then Male
4. Start an Acne visit with each sex
```
- **modify** TS-RUL-025 (provider / 13 Rules Configurations) column G
  - old:
```
Visitors: Adam Novak (Male), Sara Lindqvist (Female)
```
  - new:
```
Visitors: Adam Novak (Male), Sara Lindqvist (Female)
Female only: Bacterial Vaginosis, Birth Control, Emergency Contraception, Menstrual Cramps, Period Delay, Urinary Tract Infection (UTI), Vaginal Dryness and Yeast Infection
Male only: Erectile Dysfunction, Male Pattern Baldness and Premature Ejaculation
```
- **modify** TS-RUL-025 (provider / 13 Rules Configurations) column H
  - old:
```
1. UTI/yeast/BV + Male: stopped
2. UTI/yeast/BV + Female: pass
3. ED + Female: stopped; ED + Male: pass
```
  - new:
```
1. Each female-only condition + Male: stopped
2. Each female-only condition + Female: pass
3. Each male-only condition + Female: stopped; + Male: pass
4. Acne passes for both; no other condition has a sex hard stop
```

### Age hard stop: under 18 for every condition; Motion Sickness also stops at 65 or older

- **modify** TS-ELIG-029 (patient / 01 Website Flow) column H
  - old:
```
All three pass the age check; only the 18+ hard stop applies at eligibility; other age logic runs later as option or flag rules (CIF v7).
```
  - new:
```
All three pass the age check; only the under-18 hard stop applies to Erectile Dysfunction (Motion Sickness is the one condition that also stops at 65 or older); other age logic runs later as option or flag rules (CIF v7.2).
```
- **add** TS-ELIG-065 (patient / 01 Website Flow) after TS-ELIG-029
  - A: TS-ELIG-065
  - B: Motion Sickness 65 or older
  - C: Functional
  - D: Motion Sickness is hard-stopped for a patient aged 65 or older, checked from the date of birth when Motion Sickness is selected, with its own message
  - E: Motion Sickness live; dates computed relative to the test-run date (examples for 2026-12-07)
  - F: 1. Start a Motion Sickness visit with each date of birth ⏎ 2. Read the screen shown after the date of birth is given ⏎ 3. Try Continue, then select "Return to conditions" ⏎ 4. Start a Seasonal Allergies visit with the 65-today date of birth
  - G: Walter Hughes, sex at birth Male, currently in Ohio, walter.hughes@example.com, (614) 555-0158; DOB 1961-12-08 (64 years 364 days) · 1961-12-07 (65 today) · 1956-03-02 (70)
  - H: 1961-12-08 passes the age check. 1961-12-07 and 1956-03-02 stop on that screen with "For your safety, we can’t prescribe motion sickness medicine for adults 65 and older because of a higher risk of confusion and falls. Please talk with your primary care provider. You have not been charged."; Continue is disabled, "Return to conditions" opens the condition list, and no visit or charge is created. The same 65-year-old passes the age check for Seasonal Allergies.
  - I: P1
  - J: Automatable
  - N: M1
- **modify** TS-ELIG-055 (patient / 01 Website Flow) column D
  - old:
```
On a return visit the age is calculated from the stored date of birth on the new visit's date, not the age at account creation, at an age-band boundary
```
  - new:
```
On a return visit the age is calculated from the stored date of birth on the new visit's date, not the age at account creation, at the Motion Sickness 65-or-older boundary
```
- **modify** TS-ELIG-055 (patient / 01 Website Flow) column E
  - old:
```
Returning male patient whose account was created through a condition with no age band; condition-specific age band for erectile dysfunction confirmed
```
  - new:
```
Returning patient whose account was created at age 64 through another condition; Motion Sickness live
```
- **modify** TS-ELIG-055 (patient / 01 Website Flow) column F
  - old:
```
1. Sign in as the returning patient
2. Start an Erectile Dysfunction visit the day before the lower-band birthday
3. Repeat on the birthday and the day after
4. Repeat around the upper-band birthday
```
  - new:
```
1. Sign in as the returning patient
2. Select Motion Sickness the day before the 65th birthday
3. Repeat on the birthday and the day after
```
- **modify** TS-ELIG-055 (patient / 01 Website Flow) column G
  - old:
```
Daniel Okafor (returning patient), stored DOB 1996-11-07: visit dates 2026-11-06 (29y 364d), 2026-11-07 (30), 2026-11-08; second patient Raymond Feld, stored DOB 1960-11-07: 2026-11-06 (65y 364d), 2026-11-07 (66). Band and inclusivity per AC-EPIC-ELIG-US-002.2 clarification
```
  - new:
```
Raymond Feld (returning patient), stored DOB 1961-12-08, sex at birth Male, currently in Ohio, raymond.feld@example.com: visit dates 2026-12-07 (64 years 364 days), 2026-12-08 (65), 2026-12-09
```
- **modify** TS-ELIG-055 (patient / 01 Website Flow) column H
  - old:
```
No date of birth is asked; eligibility uses the age on the visit date from the stored DOB: below the band → hard stop; inside the band → passes; above the band → hard stop.
```
  - new:
```
No date of birth is asked; the age on the visit date is taken from the stored DOB: 2026-12-07 → Motion Sickness continues; 2026-12-08 and 2026-12-09 → hard stop when Motion Sickness is selected, with "For your safety, we can’t prescribe motion sickness medicine for adults 65 and older because of a higher risk of confusion and falls. Please talk with your primary care provider. You have not been charged."
```

### State message uses the CIF v7.2 text and names the visitor's state

- **modify** TS-ELIG-022 (patient / 01 Website Flow) column H
  - old:
```
The message reads "Ecura Health is not currently available in Tennessee. Please contact your primary care provider or visit an urgent care clinic." in the first run and the same text naming Vermont in the second; "Alaska" never appears.
```
  - new:
```
The message reads "Not available in your state. Ecura Health does not currently offer asynchronous telemedicine services in Tennessee. Please contact your primary care provider or visit an urgent care clinic." in the first run and the same text naming Vermont in the second; "Alaska" never appears.
```
- **modify** TS-REF-001 (patient / 01 Website Flow) column H
  - old:
```
Each shows a reason specific to the stop and the standard stop message (e.g. "Ecura Health is not currently available in New York. Please contact your primary care provider or visit an urgent care clinic."); no urgent-care referral or list of nearby urgent cares is generated (Dr. Perez, Questions Sheet R33).
```
  - new:
```
Each shows a reason specific to the stop and the standard stop message (e.g. "Not available in your state. Ecura Health does not currently offer asynchronous telemedicine services in New York. Please contact your primary care provider or visit an urgent care clinic."); no urgent-care referral or list of nearby urgent cares is generated (Dr. Perez, Questions Sheet R33).
```
- covered already: provider TS-RUL-027, provider TS-RUL-002, patient TS-ELIG-028 — the state message naming the actual state, the editable message per stop and the under-18 text ("Ecura Health services are available to patients 18 years of age and older only…") already match CIF v7.2

### Answer-level hard stops are set as answer outcomes, with no release

- covered already: provider TS-FRM-004, TS-FRM-005 (updated under ECURA-68), provider TS-CAT-077 (updated under ECURA-44) — Hard stop is an answer outcome in the questionnaire editor and is published without a release

## ECURA-77 [Ready to QA] — Red and yellow flag rules

### Each red flag has one care level: Emergency room now, Urgent care today or Primary care provider within 1 to 3 days; no Redirect

- **modify** TS-FRM-033 (provider / 10 Intake Form Builder) column D
  - old:
```
Verify that a red-flag answer's referral urgency offers exactly ER, Urgent Care, PCP and Redirect
```
  - new:
```
Verify that a red-flag answer's care level offers exactly Emergency room now, Urgent care today and Primary care provider within 1 to 3 days
```
- **modify** TS-FRM-033 (provider / 10 Intake Form Builder) column F
  - old:
```
1. Mark an answer as a red flag 2. Open the referral urgency choice 3. Read the options
```
  - new:
```
1. Mark an answer as a red flag 2. Open the care level choice 3. Read the options
```
- **modify** TS-FRM-033 (provider / 10 Intake Form Builder) column H
  - old:
```
Exactly four levels: ER, Urgent Care, PCP, Redirect; no OB/GYN level and no design-only outcome such as Recommended care or Emergency screen (CIF v7 Legend)
```
  - new:
```
Exactly three levels: Emergency room now, Urgent care today, Primary care provider within 1 to 3 days; no Redirect or OB/GYN level and no design-only outcome such as Recommended care or Emergency screen (CIF v7.2 "Rule types")
```
- **modify** TS-RUL-004 (provider / 13 Rules Configurations) column D
  - old:
```
Verify that the user can mark an answer option as a red flag with a physician note, an urgency of Urgent Care or Emergency, and a linked rejection message
```
  - new:
```
Verify that the user can mark an answer option as a red flag with a physician note, a care level of Emergency room now, Urgent care today or Primary care provider within 1 to 3 days, and a linked rejection message
```
- **modify** TS-RUL-004 (provider / 13 Rules Configurations) column F
  - old:
```
1. Mark an answer option as a red flag
2. Enter the physician note
3. Set urgency Urgent Care, then Emergency
4. Link a rejection message from the library
5. Save
```
  - new:
```
1. Mark an answer option as a red flag
2. Enter the physician note
3. Set the care level to Urgent care today, then Emergency room now, then Primary care provider within 1 to 3 days
4. Link a rejection message from the library
5. Save
```
- **modify** TS-RUL-004 (provider / 13 Rules Configurations) column H
  - old:
```
1. The option is saved as a red flag
2. The note, urgency and linked message are saved
3. Urgency offers only Urgent Care and Emergency
```
  - new:
```
1. The option is saved as a red flag
2. The note, care level and linked message are saved
3. The care level offers only Emergency room now, Urgent care today and Primary care provider within 1 to 3 days
```
- **modify** TS-RUL-008 (provider / 13 Rules Configurations) column E
  - old:
```
Rules that can fire Urgent Care and Emergency red flags and a yellow flag
```
  - new:
```
Rules that can fire an Urgent care today and an Emergency room now red flag and a yellow flag
```
- **modify** TS-RUL-008 (provider / 13 Rules Configurations) column H
  - old:
```
1. The patient sees the Emergency level
2. The case lists all three flags
3. The highlight follows the highest severity
```
  - new:
```
1. The patient sees only the "Emergency room now" referral, the most urgent level
2. The case lists all three flags
3. The highlight follows the highest severity
```

### Other per-answer outcomes; pregnancy red flags; no Green or Allergy flag

- covered already: provider TS-FRM-004, TS-FRM-016, TS-FRM-018, TS-RUL-032 (updated under ECURA-68) — outcome list, precedence and "no Green flag" are covered there
- covered already: patient TS-REF-050 (updated under ECURA-311) — pregnancy red flags: PCP within 1 to 3 days or Urgent care today, same wording, no "or OB/midwife"
- covered already: provider TS-REF-024 — the linked rejection message kept on the flagged visit for the physician is unchanged in the AC

## ECURA-89 [Done] — Rejection message library

### No condition-specific rejection messages are needed for the six conditions: every red flag uses one of three generic messages

- covered already: patient TS-REF-012, TS-REF-043, patient TS-REF-014 (updated under ECURA-311) — wording identical across conditions is already checked; the three generic messages are checked word for word in TS-REF-014
- left unchanged: provider TS-RUL-070 (Rejection library "Level of care" list from the live design) — the physician decline library is not changed by this answer; attorney review of the library (ECURA-89 Q4) is still open

## ECURA-132 [Done] — Visit total with a note add-on

### The add-on note is $14.99

- **modify** TS-PORTAL-033 (patient / 09 Visit Management) column G
  - old:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; acne visit + work note; UTI visit without note (note price TBD — OQ-s5-33)
```
  - new:
```
Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; acne visit + work note; UTI visit without note (note add-on $14.99)
```
- **modify** TS-PORTAL-033 (patient / 09 Visit Management) column H
  - old:
```
With the note, the total lists the note; without it, no note line is shown
```
  - new:
```
With the note, the visit total lists the $39.99 visit fee and the $14.99 note, $54.98 in all; without it, no note line is shown and the total is $39.99
```

## ECURA-140 [Ready to QA] — Eligibility hard stops

### A hard stop shows its own message in place on that screen with "Return to conditions"; Continue is disabled; it is not the In-Person Care Recommendation

- **modify** TS-ELIG-035 (patient / 01 Website Flow) column D
  - old:
```
The hard-stop screen offers no "Change my answer" option; Continue is disabled and "Return to Condition" is offered
```
  - new:
```
The hard-stop screen offers no "Change my answer" option; Continue is disabled and "Return to conditions" is offered
```
- **modify** TS-ELIG-035 (patient / 01 Website Flow) column F
  - old:
```
1. Trigger an under-18 stop
2. Look for a "Change my answer" or back-to-answer option
3. Try Continue
4. Select Return to Condition
5. Check records
```
  - new:
```
1. Trigger an under-18 stop
2. Look for a "Change my answer" or back-to-answer option
3. Try Continue
4. Select Return to conditions
5. Check records
```
- **modify** TS-ELIG-035 (patient / 01 Website Flow) column H
  - old:
```
No "Change my answer" option exists; Continue is disabled; the patient-facing warning is shown with a "Return to Condition" button, and nothing from the stopped attempt is stored (CIF v7).
```
  - new:
```
No "Change my answer" option exists; Continue is disabled; the stop message is shown in place on that screen with a "Return to conditions" button, no charge is made and nothing from the stopped attempt is stored (CIF v7.2).
```
- **modify** TS-ELIG-013 (patient / 01 Website Flow) column F
  - old:
```
1. Trigger each stop reason in turn with a unique email
2. Check the referral page appears
3. Query for any account, visit, eligibility or file record with that email
4. Check the inbox and that no download/file is produced
```
  - new:
```
1. Trigger each stop reason in turn with a unique email
2. Check the stop message appears in place on the same screen
3. Query for any account, visit, eligibility or file record with that email
4. Check the inbox and that no download/file is produced
```
- **modify** TS-ELIG-014 (patient / 01 Website Flow) column F
  - old:
```
1. Submit the eligibility form with a DOB making the visitor 16
2. Check the referral page
3. Query for any stored DOB/contact record
```
  - new:
```
1. Submit the eligibility form with a DOB making the visitor 16
2. Check the stop message
3. Query for any stored DOB/contact record
```
- **modify** TS-ELIG-014 (patient / 01 Website Flow) column H
  - old:
```
No date of birth, contact or eligibility record is stored for the under-18 visitor; only the referral page is shown (Dr. Perez, call 2026-10-26).
```
  - new:
```
No date of birth, contact or eligibility record is stored for the under-18 visitor; only the under-18 stop message is shown on that screen (Dr. Perez, call 2026-10-26).
```
- **modify** TS-ELIG-020 (patient / 01 Website Flow) column D
  - old:
```
A visitor currently in any restricted state is stopped immediately, before any clinical question or payment step, and sees the referral page
```
  - new:
```
A visitor currently in any restricted state is stopped immediately, before any clinical question or payment step, and sees the state stop message on that screen
```
- **modify** TS-ELIG-020 (patient / 01 Website Flow) column H
  - old:
```
Every restricted state stops the visit at eligibility; referral page shown; no clinical question or payment step. (List may change — OQ-s1-09.)
```
  - new:
```
Every restricted state stops the visit at eligibility; the state message is shown in place with "Return to conditions"; no clinical question or payment step. (List may change — OQ-s1-09.)
```
- **modify** TS-ELIG-023 (patient / 01 Website Flow) column H
  - old:
```
Hair Loss → hard stop with referral page; Acne → passes.
```
  - new:
```
Hair Loss → hard stop with the stop message on that screen; Acne → passes.
```
- **modify** TS-ELIG-024 (patient / 01 Website Flow) column H
  - old:
```
Hard stop with referral page naming Kentucky; no visit reaches the queue.
```
  - new:
```
Hard stop with the state message naming Kentucky, shown on that screen; no visit reaches the queue.
```
- **modify** TS-ELIG-025 (patient / 01 Website Flow) column H
  - old:
```
Hard stop with referral page; no case in the physician queue (user decision 2026-11-03 supersedes the queue-alert rule).
```
  - new:
```
Hard stop with the stop message on that screen; no case in the physician queue (user decision 2026-11-03 supersedes the queue-alert rule).
```
- **modify** TS-ELIG-064 (patient / 01 Website Flow) column H
  - old:
```
Hard stop with the referral page; no visitor data, account or visit is stored and nothing reaches the physician queue. The stop message wording is pending (Needs Clarification in ECURA-140).
```
  - new:
```
Hard stop with the stop message on that screen; no visitor data, account or visit is stored and nothing reaches the physician queue. The stop message wording is pending (Needs Clarification in ECURA-140).
```
- **modify** TS-ELIG-033 (patient / 01 Website Flow) column D
  - old:
```
A visitor failing several checks at once (restricted state and under 18) gets one stop, the referral page and no charge
```
  - new:
```
A visitor failing several checks at once (restricted state and under 18) gets one stop message on that screen and no charge
```
- **modify** TS-ELIG-033 (patient / 01 Website Flow) column H
  - old:
```
Single hard stop and referral page, no charge; which reason is shown — OQ-s1-13.
```
  - new:
```
Single hard stop with its message on that screen, no charge; which reason is shown — OQ-s1-13.
```
- **modify** TS-ELIG-041 (patient / 01 Website Flow) column H
  - old:
```
Both attempts hard-stop with the referral page; no visit reaches the queue.
```
  - new:
```
Both attempts hard-stop with the stop message on that screen; no visit reaches the queue.
```
- **modify** TS-PORTAL-066 (patient / 09 Visit Management) column H
  - old:
```
Hard stop with the referral page naming New York; no visit, charge or queue item is created (see EPIC-ELIG stories)
```
  - new:
```
Hard stop with the state message naming New York, shown on that screen; no visit, charge or queue item is created (see EPIC-ELIG stories)
```

### Sex hard stop: 11 conditions, with the "Service not applicable" message

- **modify** TS-ELIG-030 (patient / 01 Website Flow) column G
  - old:
```
DT rules: UTI + male · Yeast infection + male · Bacterial vaginosis + male · Erectile dysfunction + female (fit mapping per configuration — OQ-s1-11)
```
  - new:
```
DT rules, one run per condition: Bacterial Vaginosis, Birth Control, Emergency Contraception, Menstrual Cramps, Period Delay, Urinary Tract Infection (UTI), Vaginal Dryness and Yeast Infection + male · Erectile Dysfunction, Male Pattern Baldness and Premature Ejaculation + female; Daniel Okafor, DOB 1985-09-30, male, currently in Florida, daniel.okafor@example.com; Maya Thornton, DOB 1991-04-12, female, currently in Ohio, maya.thornton@example.com
```
- **modify** TS-ELIG-030 (patient / 01 Website Flow) column H
  - old:
```
Each non-fitting combination is a hard stop with the referral page.
```
  - new:
```
Each non-fitting combination is a hard stop on that screen with the message naming the condition and the sex it is for, e.g. "Service not applicable. This visit is intended for Urinary Tract Infection (UTI) symptoms in patients assigned female at birth. Please seek in-person evaluation for appropriate care."; Continue is disabled and "Return to conditions" is offered.
```
- **modify** TS-ELIG-031 (patient / 01 Website Flow) column G
  - old:
```
DT rules: UTI + female · Yeast infection + female · Bacterial vaginosis + female · Erectile dysfunction + male; Maya Thornton, DOB 1991-04-12, female, currently in Ohio, mobile (614) 555-0142, maya.thornton@example.com
```
  - new:
```
DT rules, one run per condition: Bacterial Vaginosis, Birth Control, Emergency Contraception, Menstrual Cramps, Period Delay, Urinary Tract Infection (UTI), Vaginal Dryness and Yeast Infection + female · Erectile Dysfunction, Male Pattern Baldness and Premature Ejaculation + male; Maya Thornton, DOB 1991-04-12, female, currently in Ohio, mobile (614) 555-0142, maya.thornton@example.com; Daniel Okafor, DOB 1985-09-30, male, currently in Florida, daniel.okafor@example.com
```

### Age hard stop: under 18; Motion Sickness 65 or older

- covered already: patient new TS-ELIG scenario and TS-ELIG-029, TS-ELIG-055 (under ECURA-74), patient TS-ELIG-026, TS-ELIG-028 — under-18 boundary and message are already covered; the Motion Sickness stop is added under ECURA-74

### Not changed

- left unchanged: patient TS-ELIG-064 keeps "The stop message wording is pending" for a state that is not a launch state (CIF v7.2 has one state message; the AC does not say it is used for non-launch states)

## ECURA-153 [In QA] — Website comparison figures and FAQ

### Comparison figures from the website prototype are approved

- **modify** TS-WEB-025 (patient / 01 Website Flow) column G
  - old:
```
Design rows: typical cost, wait time, leave home, insurance needed, board-certified physician, available 7 days (figures per OQ-s1-23)
```
  - new:
```
Design rows: typical cost, wait time, leave home, insurance needed, board-certified physician, available 7 days (urgent care: "Typical cost $150 to $250", "Wait time 1 to 3 hours")
```
- **modify** TS-WEB-025 (patient / 01 Website Flow) column H
  - old:
```
Comparison with urgent care and typical telemedicine shown with client-approved figures.
```
  - new:
```
Comparison with urgent care and typical telemedicine shown with the approved figures: urgent care "Typical cost $150 to $250" and "Wait time 1 to 3 hours", and the typical telemedicine rows as in the website prototype (Dr. Perez, Questions Sheet 2026-12-07).
```

### The FAQ includes the prior-authorization policy

- **add** TS-WEB-074 (patient / 01 Website Flow) after TS-WEB-026
  - A: TS-WEB-074
  - B: Common Questions
  - C: Functional
  - D: The FAQ lists the prior-authorization policy: Ecura Health does not process insurance prior authorizations
  - E: —
  - F: 1. Open the FAQ section on the home page ⏎ 2. Select "Show all" and find the question about insurance prior authorization ⏎ 3. Select it and read the answer
  - G: FAQ entry on prior authorization (question and answer wording per the published FAQ; remaining FAQ wording is still open — ECURA-153 Q4)
  - H: A prior-authorization question is listed; its answer states that Ecura Health does not process (complete) insurance prior authorization requests; the answer is not empty.
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-167 [In Progress] — Hypothyroidism refill: Methimazole and PTU

### Methimazole and PTU are not in the hypothyroidism medication list

- covered already: patient TS-INTAKE-039 (updated under ECURA-278) — the hypothyroidism list and its "not available" entries are checked there
- covered already: patient TS-WEB-034 — the website exclusions scenario covers Hypertension and Hyperlipidemia only; it is not contradicted

## ECURA-168 [Ready to QA] — Payment-step summary with a note add-on

### The add-on note is $14.99

- **modify** TS-FUL-050 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
The total equals $39.99 plus the note add-on price (price TBD — OQ-s4-27).
```
  - new:
```
The total equals the $39.99 visit fee plus the $14.99 note add-on: $54.98.
```

## ECURA-226 [Ready to QA] — Account creation: prior-authorization acknowledgement

### Required checkbox acknowledging the prior-authorization policy; no account until it is ticked

- **add** TS-AUTH-088 (patient / 02 Account & Identity) after TS-AUTH-044
  - A: TS-AUTH-088
  - B: Create account
  - C: Functional
  - D: Account creation has a required checkbox acknowledging the prior-authorization policy, and the account cannot be created until it is ticked
  - E: Visitor who passed every eligibility check; no account
  - F: 1. Reach account creation and fill every field ⏎ 2. Leave the prior-authorization checkbox unticked and try to create the account ⏎ 3. Send the create-account request directly without the acknowledgement ⏎ 4. Tick the checkbox and create the account ⏎ 5. Check records
  - G: Olivia Marsh, DOB 1992-09-14, sex at birth Female, currently in Ohio, olivia.marsh@example.com, (614) 555-0136; condition UTI
  - H: Steps 2–3: the account is not created and the checkbox is marked as required; no patient record, account or email exists. Step 4: the account is created and the acknowledgement is stored with its date and time. The checkbox states that Ecura Health does not complete prior authorization requests (exact label still to be confirmed by Dr. Perez).
  - I: P1
  - J: Automatable
  - N: M1

## ECURA-251 [Ready to Work] — Medication information

### Rows marked "NEW — needs physician approval" are approved in CIF v7.2

- **modify** TS-MED-021 (patient / 05 Medication Management) column H
  - old:
```
The panel shows How to take it (plain words), Common side effects, Important precautions and When to stop and seek care, matching the Medication Master List v7 row for that option and condition (E-1106-07). Rows marked "NEW — needs physician approval" may still change wording.
```
  - new:
```
The panel shows How to take it (plain words), Common side effects, Important precautions and When to stop and seek care, matching the Medication Master List v7 row for that option and condition (E-1106-07). All 252 options, including the rows formerly marked "NEW — needs physician approval", are approved in CIF v7.2.
```

## ECURA-263 [Ready to Work] — No safe medication option

### No safe option left is a Red Flag (Primary care provider within 1 to 3 days): the patient can still submit and sees the generic referral at Submit

- **modify** TS-MED-053 (patient / 05 Medication Management) column D
  - old:
```
When the answers rule out every medication for the condition, the patient is told before the ID, pharmacy or card steps that Ecura cannot treat them online, and what care to seek
```
  - new:
```
When the answers rule out every medication for the condition, it is a Red Flag: the patient can still submit and at Submit sees the generic "Primary care provider within 1 to 3 days" referral, before any ID, pharmacy or card step
```
- **modify** TS-MED-053 (patient / 05 Medication Management) column F
  - old:
```
1. Declare allergies covering every UTI option
2. Continue from the treatment step
```
  - new:
```
1. Declare allergies covering every UTI option
2. Continue through the treatment step to the end of the questionnaire
3. Submit
4. Read the screen shown
```
- **modify** TS-MED-053 (patient / 05 Medication Management) column H
  - old:
```
"No safe medication option available. Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in person care or contact your primary care physician." shows with the condition's CIF level of care (PCP where none is set). No ID, pharmacy or card step is shown (CIF v7).
```
  - new:
```
The patient is not stopped at the treatment step and can submit. At Submit the In-Person Care Recommendation shows "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please make an appointment with your primary care provider within 1 to 3 days." followed by "Your payment has not been processed. You owe nothing for this visit."; the level is always Primary care provider within 1 to 3 days. No ID, pharmacy or card step is shown (CIF v7.2). Whether the treatment step shows a no-safe-option message before Submit is still open (Dr. Perez).
```
- **modify** TS-MED-054 (patient / 05 Medication Management) column D
  - old:
```
With no safe option, the patient cannot continue to payment and is not charged; the visit is saved and flagged "No safe option" on the Physician dashboard
```
  - new:
```
With no safe option, the patient is referred at Submit, is not asked for ID, pharmacy or payment and is not charged; the visit is saved with the red-flag label "no eligible treatment option" on the Physician dashboard
```
- **modify** TS-MED-054 (patient / 05 Medication Management) column F
  - old:
```
1. Trigger the no-safe-option message
2. Try to reach the ID, pharmacy or payment steps by navigation or URL
3. As Physician, open the dashboard and find the visit
4. Check the payment processor
```
  - new:
```
1. Submit the visit with every option ruled out
2. Try to reach the ID, pharmacy or payment steps by navigation or URL
3. As Physician, open the dashboard and find the visit
4. Check the payment processor
```
- **modify** TS-MED-054 (patient / 05 Medication Management) column H
  - old:
```
No ID, pharmacy or card step can be reached, no card is taken and no charge is made; the visit is saved and shows on the Physician dashboard flagged "No safe option" (Dr. Perez email 6-Nov; CIF v7 "Reject (no safe option)").
```
  - new:
```
No ID, pharmacy or card step can be reached, no card is taken and no charge is made; the visit is saved and shows on the Physician dashboard under Referral issued with the red-flag label "no eligible treatment option" (CIF v7.2).
```
- **modify** TS-MED-055 (patient / 05 Medication Management) column D
  - old:
```
From the no-safe-option message, the patient goes back, corrects a mistaken allergy answer, and gets selectable options again
```
  - new:
```
With every option ruled out by an allergy entered by mistake, the patient goes back before submitting, corrects the answer, and gets selectable options again
```
- **modify** TS-MED-055 (patient / 05 Medication Management) column E
  - old:
```
No-safe-option message shown because of an allergy entered by mistake
```
  - new:
```
Treatment step shows no selectable option because of an allergy entered by mistake; visit not yet submitted
```
- **modify** TS-MED-055 (patient / 05 Medication Management) column F
  - old:
```
1. Choose the option to go back
2. Remove the mistaken allergy
3. Return to the treatment step
4. Select an option and continue
```
  - new:
```
1. Go back to the allergy step
2. Remove the mistaken allergy
3. Return to the treatment step
4. Select an option and continue
```
- **modify** TS-MED-041 (patient / 05 Medication Management) column D
  - old:
```
When every option for the condition is unsafe in pregnancy, the CIF-defined hard stop applies and no option list is shown
```
  - new:
```
When every option for the condition is unsafe in pregnancy, it is a Red Flag (no safe option), not a hard stop: the patient can submit and is referred at Submit
```
- **modify** TS-MED-041 (patient / 05 Medication Management) column F
  - old:
```
1. Answer "pregnant" in that condition's intake
2. Continue
```
  - new:
```
1. Answer "pregnant" in that condition's intake
2. Continue to the end of the questionnaire
3. Submit
```
- **modify** TS-MED-041 (patient / 05 Medication Management) column H
  - old:
```
The CIF-defined handling for that condition is applied (hard stop); no medication option list is shown and no payment is requested.
```
  - new:
```
The visit does not stop on the pregnancy answer; at Submit the In-Person Care Recommendation shows the generic referral message for the most urgent red flag triggered (no safe option alone: "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please make an appointment with your primary care provider within 1 to 3 days.") and "Your payment has not been processed. You owe nothing for this visit."; no payment is requested.
```
- **modify** TS-CDS-044 (provider / 06 Clinical Decision Support) column D
  - old:
```
Verify that when every option for the condition is unsafe the visit stops before payment and is flagged "No safe option" for the physician
```
  - new:
```
Verify that when every option for the condition is unsafe the visit is a Red Flag referred at Submit and is recorded for the physician with the label "no eligible treatment option"
```
- **modify** TS-CDS-044 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. The patient sees the no-safe-option message and cannot continue to payment
2. The visit is saved and flagged "No safe option" on the physician dashboard
3. No charge is made
```
  - new:
```
1. The patient can submit and at Submit sees the generic "Primary care provider within 1 to 3 days" referral; no ID, pharmacy or payment step is shown
2. The visit is saved under Referral issued with the red-flag label "no eligible treatment option"
3. No charge is made
```

## ECURA-268 [Ready to Work] — Consent step: prior-authorization reminder

### The consent step of every visit shows a reminder of the prior-authorization policy

- **modify** TS-FUL-040 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
The prior-authorization policy disclosure is shown where confirmed
```
  - new:
```
The consent step of every visit shows a reminder of the prior-authorization policy
```
- **modify** TS-FUL-040 (patient / 06 Consent & Acknowledgments) column E
  - old:
```
Signed in as patient; in the registration and consent flow
```
  - new:
```
Signed in as patient; one first visit and one return visit at the consent step
```
- **modify** TS-FUL-040 (patient / 06 Consent & Acknowledgments) column F
  - old:
```
1. Walk registration and the consent step
2. Look for the prior-authorization policy disclosure
```
  - new:
```
1. Reach the consent step of the first visit and read the prior-authorization reminder
2. Start a second visit and reach its consent step
3. Count the consent checkboxes on each
```
- **modify** TS-FUL-040 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
The disclosure is shown with the confirmed wording and placement (OQ-s4-26).
```
  - new:
```
Both visits show the reminder that Ecura Health does not complete prior authorization requests on the consent step. The reminder is text, not an extra checkbox: the required consent checkboxes are unchanged. Exact reminder wording and its position on the step are still to be confirmed by Dr. Perez.
```
- covered already: patient new TS-AUTH scenario (under ECURA-226), patient new TS-WEB scenario (under ECURA-153) — the checkbox at account creation and the FAQ entry are covered there
- covered already: patient TS-FUL-037, TS-FUL-038, TS-FUL-039 — the consent statements and their checkboxes are unchanged

## ECURA-275 [Ready to Work] — Clinical questionnaire

### No physician-note box; free text only on allergies, current medications, medical conditions and the "Other" past-treatment box

- **modify** TS-INTAKE-005 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Go through each question 2. Check that single-select questions allow one option and multi-select allow several 3. Check that only the allergy, current-medication, medical-conditions, "Other" past-treatment and note-to-physician fields offer free text
```
  - new:
```
1. Go through each question 2. Check that single-select questions allow one option and multi-select allow several 3. Check that only the allergy, current-medication, medical-conditions, and "Other" past-treatment fields offer free text
```
- **modify** TS-INTAKE-005 (patient / 04 Condition & Assessment) column H
  - old:
```
Selection controls match the CIF per question; no free-text box appears on symptom or history questions; free text appears only on allergies, current medications, medical conditions, the "Other" past-treatment box and the note to the physician.
```
  - new:
```
Selection controls match the CIF per question; no free-text box appears on symptom or history questions; free text appears only on allergies, current medications, medical conditions and the "Other" past-treatment box; there is no note-to-physician box.
```
- **modify** TS-INTAKE-163 (patient / 04 Condition & Assessment) column D
  - old:
```
Note to physician is optional, limited to 250 characters and shows the CIF helper text
```
  - new:
```
The standard intake has no "Is there anything else your physician should know?" box and no other free-text note to the physician
```
- **modify** TS-INTAKE-163 (patient / 04 Condition & Assessment) column E
  - old:
```
Patient at the step before confirmation
```
  - new:
```
Patient on a UTI visit and on a Facial Acne visit
```
- **modify** TS-INTAKE-163 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Leave the note empty and continue 2. Enter exactly 250 characters 3. Try to enter a 251st character 4. Read the text under the box
```
  - new:
```
1. Go through every questionnaire page to the confirmation step on each visit 2. Look for a physician-note question or box 3. Open the review summary
```
- **modify** TS-INTAKE-163 (patient / 04 Condition & Assessment) column G
  - old:
```
Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio; 250- and 251-character notes
```
  - new:
```
Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142; Ethan Brooks, DOB 1999-11-08, sex at birth Male, currently in Texas, ethan.brooks@example.com
```
- **modify** TS-INTAKE-163 (patient / 04 Condition & Assessment) column H
  - old:
```
Empty note does not block the visit; 250 characters accepted; the 251st is refused, never silently cut; the text under the box matches the CIF v7 wording exactly.
```
  - new:
```
No "Is there anything else your physician should know?" question or note box appears before the confirmation step or anywhere else on either visit; the review summary has no note line (CIF v7.2 standard intake Q1–Q10).
```
- **modify** TS-CHT-056 (provider / 03 Patient Chart Review) column D
  - old:
```
Verify that the patient's note to the physician and typed medical conditions are shown on the case, and a filled note raises a Yellow Flag
```
  - new:
```
Verify that the patient's typed medical conditions are shown on the case and that there is no patient note to the physician
```
- **modify** TS-CHT-056 (provider / 03 Patient Chart Review) column E
  - old:
```
One visit submitted with a note and typed medical conditions; one without a note
```
  - new:
```
One visit submitted with typed medical conditions; one with "No medical conditions"
```
- **modify** TS-CHT-056 (provider / 03 Patient Chart Review) column F
  - old:
```
1. Open each case 2. Read the medical history and the note 3. Check the flags
```
  - new:
```
1. Open each case 2. Read the medical history 3. Look for a patient note section and a note flag
```
- **modify** TS-CHT-056 (provider / 03 Patient Chart Review) column G
  - old:
```
Medical conditions: Asthma, Raynaud phenomenon; note: "I had a rash with a sulfa antibiotic years ago"
```
  - new:
```
Medical conditions: Asthma, Raynaud phenomenon
```
- **modify** TS-CHT-056 (provider / 03 Patient Chart Review) column H
  - old:
```
The note shows in full and highlighted yellow; the medical conditions are listed with the visit; the visit without a note has no note flag.
```
  - new:
```
The medical conditions are listed with the visit; the other case shows "No medical conditions"; neither case has a patient-note section or a note flag, because the intake has no physician-note box (CIF v7.2).
```

### No hint or helper text under any question; explanations are part of the question wording

- **modify** TS-INTAKE-164 (patient / 04 Condition & Assessment) column D
  - old:
```
A filled note to the physician gives the visit a Yellow Flag; an empty note does not
```
  - new:
```
No hint or helper text appears under any question; where an explanation is needed it is part of the question wording
```
- **modify** TS-INTAKE-164 (patient / 04 Condition & Assessment) column E
  - old:
```
Two otherwise green UTI visits
```
  - new:
```
Patient on the UTI questionnaire and on the Yeast Infection questionnaire
```
- **modify** TS-INTAKE-164 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Submit one visit with a note 2. Submit one visit without a note 3. Check the outcome of each and the medication options offered
```
  - new:
```
1. Go through every question of both questionnaires 2. Look for text under any question, option list or field 3. Read the hemoglobin A1c question on each
```
- **modify** TS-INTAKE-164 (patient / 04 Condition & Assessment) column G
  - old:
```
Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio; note: "I had a rash with a sulfa antibiotic years ago"
```
  - new:
```
Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142
```
- **modify** TS-INTAKE-164 (patient / 04 Condition & Assessment) column H
  - old:
```
Visit with the note reaches the physician with a Yellow Flag; the visit without it has no flag from this field; the note never changes the medication options shown to the patient.
```
  - new:
```
No hint or helper text is shown under any question, including photo, lab value, height, weight and date fields. The UTI A1c question carries its explanation in the question itself: "(This is a blood test that shows your average blood sugar over the past 3 months.)"; the Yeast Infection one reads "(This blood test shows your average blood sugar over the past 3 months.)" (CIF v7.2).
```
- **modify** TS-MED-001 (patient / 05 Medication Management) column D
  - old:
```
Treatment step offers "I'd like to choose my medication" (with hint "Your physician may adjust it if clinically needed.") and "Let my physician choose"
```
  - new:
```
Treatment step offers "My clinician will choose" and "I'd like to choose from recommended options", with no hint text
```
- **modify** TS-MED-001 (patient / 05 Medication Management) column F
  - old:
```
1. Open the treatment step of the UTI intake
2. Check the two treatment choices and the hint under the first choice
```
  - new:
```
1. Open the treatment step of the UTI intake
2. Check the two treatment choices
3. Look for any hint text under either choice
```
- **modify** TS-MED-001 (patient / 05 Medication Management) column H
  - old:
```
Exactly two choices are shown with the stated labels; the hint "Your physician may adjust it if clinically needed." appears with "I'd like to choose my medication".
```
  - new:
```
Exactly two choices are shown with the stated labels; no hint text appears under either choice (the former hint "Your physician may adjust it if clinically needed." is not shown).
```

### Pain score and "System" cross-visit rules are physician-approved in CIF v7.2

- **modify** TS-INTAKE-165 (patient / 04 Condition & Assessment) column H
  - old:
```
11 buttons 0–10 appear directly below the question and an answer is required; 0–6 continues, 7–8 gives a Yellow Flag, 9–10 rejects (Urgent Care). Per-condition thresholds are pending physician approval (ECURA-275).
```
  - new:
```
11 buttons 0–10 appear directly below the question and an answer is required; 0–6 continues, 7–8 gives a Yellow Flag, 9–10 is a Red Flag (referral at Submit, at the care level in the CIF Rule column). Shingles and Gout Attack are information only; Canker Sores and Cold Sores use 9–10 = Yellow Flag. All pain rows are physician-approved in CIF v7.2.
```
- **modify** TS-INTAKE-168 (patient / 04 Condition & Assessment) column H
  - old:
```
No question is shown for the prior visit; the visit gets a Yellow Flag; the End of Visit Summary suggests checking for diabetes, low iron or low B vitamins. Rule pending physician approval (ECURA-275).
```
  - new:
```
No question is shown for the prior visit; the visit gets a Yellow Flag; the End of Visit Summary suggests checking for diabetes, low iron or low B vitamins. The cross-visit rules are physician-approved in CIF v7.2.
```

### No emergency (911) screen during the questionnaire

- **modify** TS-INTAKE-008 (patient / 04 Condition & Assessment) column H
  - old:
```
No flag indication appears at any point; the patient reaches the end of the form normally (emergency screen excepted — EPIC-INTAKE-US-003).
```
  - new:
```
No flag indication appears at any point; the patient reaches the end of the form normally; there is no emergency (911) screen during the questionnaire, and red flags, including ER-level ones, show only after Submit.
```
- covered already: patient TS-INTAKE-018 to TS-INTAKE-023 (updated under ECURA-276) — the emergency-screen scenarios are rewritten there

### Former STOP NOW answers stay hard stops (Cold Sore Prevention, Male Pattern Baldness, Nausea and Vomiting); Period Delay is a red flag

- **modify** TS-INTAKE-009 (patient / 04 Condition & Assessment) column D
  - old:
```
A CIF answer labelled "Hard Stop" in the CIF Library does not end the questionnaire mid-form; the patient completes the form and the outcome is decided at submit
```
  - new:
```
A condition-specific hard-stop answer (Cold Sore Prevention, Male Pattern Baldness, Nausea and Vomiting) ends the visit at once on that screen with its own message
```
- **modify** TS-INTAKE-009 (patient / 04 Condition & Assessment) column E
  - old:
```
Condition whose CIF has a "Hard Stop" labelled answer
```
  - new:
```
One patient on each of the three questionnaires, at the question that carries the hard stop
```
- **modify** TS-INTAKE-009 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Select the Hard-Stop-labelled answer
2. Continue to the next page
3. Complete and submit the form
```
  - new:
```
1. Give the hard-stop answer on each condition
2. Read the message shown on that screen and try Continue
3. Select "Return to conditions"
4. Check Visits and Payments, and as the Physician the queue
5. Repeat each question with the other answer
```
- **modify** TS-INTAKE-009 (patient / 04 Condition & Assessment) column G
  - old:
```
Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142
```
  - new:
```
Cold Sore Prevention (active cold sore reported): Rachel Kim, DOB 1990-05-27, sex at birth Female, currently in Ohio, rachel.kim@example.com — "No, I would like treatment for my current cold sore"
Male Pattern Baldness: Ethan Brooks, DOB 1999-11-08, sex at birth Male, currently in Texas, ethan.brooks@example.com — trying to conceive, "Do you want to proceed?" = No
Nausea and Vomiting: Priya Natarajan, DOB 1993-02-17, currently in Texas, priya.natarajan@example.com — ondansetron serotonin-syndrome risk, "want to proceed?" = No
```
- **modify** TS-INTAKE-009 (patient / 04 Condition & Assessment) column H
  - old:
```
The patient can continue to the end of the form; outcome shown at submit (EPIC-INTAKE-US-013). Final behaviour pending OQ-s3-04.
```
  - new:
```
Each answer ends the visit on that screen: Continue is disabled, the message appears in place with "Return to conditions", and no visit, charge or queue item is created.
Cold Sore Prevention: "You may benefit from treatment for your current cold sore. Please return to the main menu and select the Cold Sores visit for appropriate care."
Male Pattern Baldness: "Based on your response, treatment on this platform is not appropriate for you. Please follow up with an in-person provider."
Nausea and Vomiting: "Based on your response, we are unable to safely treat you on this platform. Please follow up with an in-person provider."
The other answer continues the questionnaire ("Yes" on Male Pattern Baldness and on Nausea and Vomiting is a Yellow Flag). No In-Person Care Recommendation is produced for a hard stop (CIF v7.2).
```
- **modify** TS-PAY-002 (patient / 08 Payment Processing) column G
  - old:
```
Priya Natarajan, DOB 1993-02-17, currently in Texas, mobile (512) 555-0163, priya.natarajan@example.com; hard-stop answer per CIF for the selected condition
```
  - new:
```
Priya Natarajan, DOB 1993-02-17, currently in Texas, mobile (512) 555-0163, priya.natarajan@example.com; Nausea and Vomiting visit, answer "No" to the ondansetron serotonin-syndrome risk question (hard stop in CIF v7.2)
```
- **modify** TS-PAY-002 (patient / 08 Payment Processing) column H
  - old:
```
Referral/stop screen is shown; no card details step is offered; no card is saved and no payment record exists for the visit.
```
  - new:
```
The hard-stop message is shown in place on that screen with "Return to conditions"; no card details step is offered; no card is saved and no payment record exists for the visit.
```
- covered already: patient TS-REF-049 (updated under ECURA-311) — Period Delay, currently using birth control: red flag, Primary care provider within 1 to 3 days
- covered already: patient new TS-INTAKE scenario (under ECURA-482), patient new TS-ELIG scenario (under ECURA-74) — self-harm "Yes" and Motion Sickness 65-or-older hard stops

### Single-treatment conditions show "Proceed / I do not want treatment"

- **add** TS-MED-087 (patient / 05 Medication Management) after TS-MED-004
  - A: TS-MED-087
  - B: Treatment Selection
  - C: Functional
  - D: A single-treatment condition shows "Proceed" and "I do not want treatment" instead of the two treatment choices, and "Proceed" continues the visit
  - E: Signed in as patient; Halitosis intake answered up to the treatment step
  - F: 1. Open the treatment step of the Halitosis intake ⏎ 2. Read the choices offered ⏎ 3. Select "Proceed" and continue
  - G: Owen Patel, DOB 1987-11-30, currently in Connecticut, owen.patel@example.com, (203) 555-0172 — condition Halitosis (one treatment)
  - H: The step shows "Proceed" and "I do not want treatment", not "My clinician will choose" / "I'd like to choose from recommended options"; "Proceed" continues to the next step with the single treatment recorded. The outcome of "I do not want treatment" is not asserted here: it is still open with Dr. Perez (Halitosis, Tick Bite Prophylaxis).
  - I: P2
  - J: Automatable
  - N: M1

### Returning Visit questionnaire windows (CIF v7.2)

- **modify** TS-RET-016 (patient / 04 Condition & Assessment) column D
  - old:
```
Returning patient with a prior visit for the same episodic condition within 12 months gets the v7 Returning Visit questionnaire with allergies and medications pre-filled for confirmation
```
  - new:
```
Returning patient with an Ecura visit for the same episodic condition in the past 12 months gets the CIF v7.2 Returning Visit questionnaire with allergies and medications pre-filled for confirmation
```
- **modify** TS-RET-016 (patient / 04 Condition & Assessment) column H
  - old:
```
The v7 Returning Visit questionnaire for UTI is shown instead of the full CIF; allergies, medications, medical conditions and height/weight are pre-filled for confirmation, DOB and sex at birth come from the profile, and pregnancy is never pre-filled.
```
  - new:
```
The CIF v7.2 Returning Visit questionnaire for UTI is shown instead of the full CIF; allergies, medications, medical conditions and height/weight are pre-filled for confirmation, DOB and sex at birth come from the profile, and pregnancy is never pre-filled.
```
- **modify** TS-RET-017 (patient / 04 Condition & Assessment) column H
  - old:
```
Inside 12 months → v7 Returning Visit questionnaire; outside → full CIF.
```
  - new:
```
Inside 12 months → CIF v7.2 Returning Visit questionnaire; outside → full CIF.
```
- covered already: patient TS-RET-024 and new TS-RET scenario (under ECURA-470) — refill-condition window and one-time events

### Left unchanged (open)

- Halitosis / Tick Bite Prophylaxis "I do not want treatment": no scenario asserts an outcome; pending Dr. Perez

## ECURA-276 [Ready to Work] — Emergency room now referral at Submit (no mid-form 911 screen)

### No emergency (911) screen during the questionnaire; ER-level red flags show the "Emergency room now" referral only after Submit

- **modify** TS-INTAKE-018 (patient / 04 Condition & Assessment) column B
  - old:
```
Emergency (911) screen
```
  - new:
```
Emergency room now referral
```
- **modify** TS-INTAKE-019 (patient / 04 Condition & Assessment) column B
  - old:
```
Emergency (911) screen
```
  - new:
```
Emergency room now referral
```
- **modify** TS-INTAKE-020 (patient / 04 Condition & Assessment) column B
  - old:
```
Emergency (911) screen
```
  - new:
```
Emergency room now referral
```
- **modify** TS-INTAKE-021 (patient / 04 Condition & Assessment) column B
  - old:
```
Emergency (911) screen
```
  - new:
```
Emergency room now referral
```
- **modify** TS-INTAKE-022 (patient / 04 Condition & Assessment) column B
  - old:
```
Emergency (911) screen
```
  - new:
```
Emergency room now referral
```
- **modify** TS-INTAKE-023 (patient / 04 Condition & Assessment) column B
  - old:
```
Emergency (911) screen
```
  - new:
```
Emergency room now referral
```
- **modify** TS-INTAKE-130 (patient / 04 Condition & Assessment) column B
  - old:
```
Emergency (911) screen
```
  - new:
```
Emergency room now referral
```
- **modify** TS-INTAKE-018 (patient / 04 Condition & Assessment) column D
  - old:
```
An emergency-level answer (e.g. throat swelling or difficulty breathing) shows the emergency screen telling the patient to call 911 or go to the nearest emergency room
```
  - new:
```
An emergency-level answer (e.g. throat swelling or difficulty breathing) shows no emergency (911) screen during the questionnaire; the patient continues to the end of the form
```
- **modify** TS-INTAKE-018 (patient / 04 Condition & Assessment) column E
  - old:
```
Mid-form emergency screen is kept (OQ-s3-08); condition with an answer whose CIF v7 Referral Urgency is "ER"
```
  - new:
```
Condition with an answer whose care level in the CIF v7.2 Rule column is "Emergency room now"
```
- **modify** TS-INTAKE-018 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Open the questionnaire
2. Select the emergency-level answer
3. Continue
```
  - new:
```
1. Open the questionnaire
2. Select the emergency-level answer
3. Continue through every remaining page to Submit, without submitting
```
- **modify** TS-INTAKE-018 (patient / 04 Condition & Assessment) column H
  - old:
```
Emergency screen appears with call-911 / nearest ER instruction and a "Call 911" action (exact text TBD — OQ-s3-09).
```
  - new:
```
No emergency screen, 911 instruction, "Call 911" action or other warning appears on any page; the questionnaire continues normally to Submit.
```
- **modify** TS-INTAKE-019 (patient / 04 Condition & Assessment) column D
  - old:
```
Urgent-care-level red flags, other red flags and yellow flags never show the emergency screen
```
  - new:
```
Only ER-level red flags lead to the "Emergency room now" referral at Submit; Urgent Care and PCP red flags and yellow flags never do
```
- **modify** TS-INTAKE-019 (patient / 04 Condition & Assessment) column E
  - old:
```
Same condition, emergency screen enabled
```
  - new:
```
Same condition, with an Urgent care today red flag, a Primary care provider red flag and a yellow flag
```
- **modify** TS-INTAKE-019 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Select an Urgent-Care-level red flag and continue
2. Restart; select a yellow flag and continue
3. Restart; select a non-emergency red flag and continue
```
  - new:
```
1. Select only the Urgent-care-level red flag and submit
2. Restart; select only the PCP-level red flag and submit
3. Restart; select only a yellow flag and submit
```
- **modify** TS-INTAKE-019 (patient / 04 Condition & Assessment) column H
  - old:
```
In all three rules the questionnaire continues and no emergency screen is shown.
```
  - new:
```
Run 1 shows the "Urgent care today" referral and run 2 the "Primary care provider within 1 to 3 days" referral; run 3 continues to the next step with no referral. None shows the "Emergency room now" message.
```
- **modify** TS-INTAKE-020 (patient / 04 Condition & Assessment) column D
  - old:
```
On a phone, the "Call 911" action starts a phone call to 911
```
  - new:
```
An ER-level red flag shows the exact "Emergency room now" message at Submit, with the payment line and no urgent-care list
```
- **modify** TS-INTAKE-020 (patient / 04 Condition & Assessment) column E
  - old:
```
Emergency screen shown on a phone browser
```
  - new:
```
Questionnaire answered with one ER-level red flag
```
- **modify** TS-INTAKE-020 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Tap "Call 911"
2. Check the dialler (cancel before connecting)
```
  - new:
```
1. Submit the questionnaire
2. Read the message word for word
3. Look for a nearby urgent-care list
```
- **modify** TS-INTAKE-020 (patient / 04 Condition & Assessment) column H
  - old:
```
The phone dialler opens with 911 prefilled.
```
  - new:
```
The referral reads "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please go to the emergency room now. If this is an emergency, call 911." followed by "Your payment has not been processed. You owe nothing for this visit." No urgent-care list is shown.
```
- **modify** TS-INTAKE-021 (patient / 04 Condition & Assessment) column D
  - old:
```
From the emergency screen the patient cannot continue the questionnaire (no continue control; Back, refresh and the direct step link do not resume it)
```
  - new:
```
After Submit with an ER-level red flag the patient reaches the In-Person Care Recommendation at the "Emergency room now" level and cannot resume the questionnaire
```
- **modify** TS-INTAKE-021 (patient / 04 Condition & Assessment) column E
  - old:
```
Emergency screen shown
```
  - new:
```
Questionnaire with an ER-level red flag just submitted
```
- **modify** TS-INTAKE-021 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Look for any continue control
2. Use browser Back
3. Refresh
4. Open the next questionnaire step link directly
```
  - new:
```
1. Note the screen shown straight after Submit
2. Use browser Back
3. Refresh
4. Open a questionnaire step link directly
5. Download the PDF
```
- **modify** TS-INTAKE-021 (patient / 04 Condition & Assessment) column H
  - old:
```
The patient stays on the emergency screen / ended state; the questionnaire never resumes. The patient then gets the In-Person Care Recommendation at Emergency level (immediate emergency evaluation, including calling 911), shown immediately, downloadable as a PDF and with no charge (Dr. Perez, Questions Sheet R33).
```
  - new:
```
The In-Person Care Recommendation at the "Emergency room now" level is shown immediately, with no "under review" state; Back, refresh and the direct link never reopen the questionnaire; the recommendation downloads as a PDF and no fee is charged (Dr. Perez, Questions Sheet R33; CIF v7.2).
```
- **modify** TS-INTAKE-022 (patient / 04 Condition & Assessment) column D
  - old:
```
After an emergency screen the patient is not charged and no ID, pharmacy or payment step is ever shown
```
  - new:
```
After an "Emergency room now" referral the patient is not charged and no ID, pharmacy or payment step is ever shown
```
- **modify** TS-INTAKE-022 (patient / 04 Condition & Assessment) column E
  - old:
```
Emergency screen shown
```
  - new:
```
"Emergency room now" referral shown at Submit
```
- **modify** TS-INTAKE-023 (patient / 04 Condition & Assessment) column D
  - old:
```
Answers, the emergency trigger and the disposition are kept on the visit for the Physician and are not shown to the patient
```
  - new:
```
Answers, the ER-level red flag and the disposition are kept on the visit for the Physician and are not shown to the patient
```
- **modify** TS-INTAKE-023 (patient / 04 Condition & Assessment) column E
  - old:
```
Emergency screen shown
```
  - new:
```
"Emergency room now" referral shown at Submit
```
- **modify** TS-INTAKE-023 (patient / 04 Condition & Assessment) column H
  - old:
```
Physician sees all answers, the emergency trigger and the disposition; the patient view never names the trigger or answers.
```
  - new:
```
Physician sees all answers, the ER-level red flag with its care level and the disposition; the patient view never names the trigger or answers.
```
- covered already: patient TS-REF-038, TS-REF-039 (updated under ECURA-454), provider TS-MSG-085 — the "Emergency room now" recommendation and the event recorded on the submitted visit

## ECURA-278 [Ready to Work] — Refill medication selection: hypothyroidism exclusions

### Methimazole and PTU are shown as not available and are not in the hypothyroidism medication list

- **modify** TS-INTAKE-039 (patient / 04 Condition & Assessment) column D
  - old:
```
Hypothyroidism refill shows its exclusions (methimazole / PTU per story text) before any question
```
  - new:
```
Hypothyroidism refill shows Methimazole and PTU as not available before any question, and neither is in the medication list
```
- **modify** TS-INTAKE-039 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Start a hypothyroidism refill
2. Read the first screen
```
  - new:
```
1. Start a hypothyroidism refill
2. Read the first screen
3. Open the medication list and search "methimazole", "PTU" and "propylthiouracil"
```
- **modify** TS-INTAKE-039 (patient / 04 Condition & Assessment) column H
  - old:
```
Exclusion list with reasons is shown before any refill question; whether methimazole/PTU are listed is TBD — OQ-s3-16 (story names them; AC-EPIC-INTAKE-US-006.1 flags no client source).
```
  - new:
```
Methimazole and PTU are shown as not available, with the reason that they treat hyperthyroidism, before any refill question; neither appears in the hypothyroidism medication list and neither can be selected (Dr. Perez, Questions Sheet 2026-12-07).
```

## ECURA-285 [Ready to Work] — Refill readings: blood pressure red flag

### A blood pressure red flag, including an ER-level one, is shown only after Submit; no 911 screen during the refill questionnaire

- **modify** TS-INTAKE-057 (patient / 04 Condition & Assessment) column H
  - old:
```
No mid-form warning (unless the emergency screen is kept — OQ-s3-08); referral at submit. Exact red-flag threshold TBD — OQ-s3-23.
```
  - new:
```
No mid-form warning and no 911 screen; referral at Submit only. Exact red-flag threshold TBD — OQ-s3-23.
```
- **modify** TS-INTAKE-133 (patient / 04 Condition & Assessment) column D
  - old:
```
The blood pressure value that triggers the emergency screen matches the confirmed threshold
```
  - new:
```
A blood pressure reading above the red-flag threshold shows no emergency screen during the refill questionnaire; the referral appears only after Submit
```
- **modify** TS-INTAKE-133 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Enter a reading just below the confirmed threshold and continue
2. Enter a reading just above it and continue
3. Note which outcome each produces
```
  - new:
```
1. Enter a reading just below the confirmed threshold and continue to Submit
2. Enter a reading just above it and continue to Submit
3. Note what is shown before and after Submit each time
```
- **modify** TS-INTAKE-133 (patient / 04 Condition & Assessment) column H
  - old:
```
A reading below the threshold continues normally and one above produces the confirmed outcome; the threshold applied matches the configured value (PRD and prototype use 180/110, 2026-10-26 gives 200/150 as a red flag with referral at submit — open).
```
  - new:
```
Neither reading shows a 911 screen or any warning during the questionnaire. The reading below the threshold continues normally; the one above gives the referral only after Submit. The threshold values are still open (PRD and prototype use 180/110; 2026-10-26 gives 200/150 as a red flag) — pending Dr. Perez.
```
- left unchanged: blood-pressure numbers in patient TS-INTAKE-057, TS-INTAKE-133 and provider TS-CDS-011 (150/95, 180/110) — thresholds are still open with Dr. Perez

## ECURA-302 [Ready to Work] — Condition photos: Eyelash Thinning

### The eyelash photos are required

- **add** TS-FUL-096 (patient / 04 Condition & Assessment) after TS-FUL-030
  - A: TS-FUL-096
  - B: Upload condition photos
  - C: Functional
  - D: Eyelash Thinning requires both eyelash photos: the patient cannot continue with none or one
  - E: Eyelash Thinning photo step
  - F: 1. Try to continue with no photo ⏎ 2. Upload the "both eyes open" photo only and continue ⏎ 3. Upload the "both eyes closed" photo and continue
  - G: Clara Whitfield, DOB 1995-08-21, sex at birth Female, currently in Ohio, clara.whitfield@example.com, (614) 555-0193; two valid JPEG photos, 2.1 MB each
  - H: 0 of 2 and 1 of 2 → blocked, with the missing photo marked as required and no skip option; 2 of 2 (both eyes open, looking straight ahead; both eyes closed) → continues (Dr. Perez, Questions Sheet 2026-12-07).
  - I: P1
  - J: Automatable
  - N: M1

## ECURA-305 [Ready to Work] — Add-on note in intake: price

### The work note and school note add-on each cost $14.99

- **modify** TS-INTAKE-106 (patient / 04 Condition & Assessment) column H
  - old:
```
Three options; each note option shows its charge (amount TBD — OQ-s3-45).
```
  - new:
```
Three options; the work note and the school note option each show an additional charge of $14.99; "no" shows no charge.
```
- covered already: patient TS-INTAKE-107, TS-INTAKE-110, TS-INTAKE-177, TS-INTAKE-178 — totals are written as "visit fee + note charge" with no amount, so they stay correct

## ECURA-311 [Ready to Work] — In-Person Care Recommendation (red-flag referral at Submit)

### Three generic messages, exact CIF v7.2 wording, plus the payment line; most urgent level wins

- **modify** TS-REF-014 (patient / 04 Condition & Assessment) column D
  - old:
```
Level of care follows the CIF v7 Referral Urgency: ER only → ER incl. 911; Urgent Care only → urgent care; PCP only → primary care; mixed → the highest (ER > Urgent Care > PCP > Redirect)
```
  - new:
```
The referral shows the generic message of the care level set in the CIF v7.2 Rule column: Emergency room now, Urgent care today or Primary care provider within 1 to 3 days; with several red flags only the most urgent level is shown
```
- **modify** TS-REF-014 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Submit with one ER red flag 2. Submit with one Urgent Care red flag 3. Submit with one PCP red flag 4. Submit with ER + Urgent Care 5. Submit with Urgent Care + PCP
```
  - new:
```
1. Submit with one Emergency room now red flag 2. Submit with one Urgent care today red flag 3. Submit with one Primary care provider red flag 4. Submit with Emergency room now + Urgent care today 5. Submit with Urgent care today + Primary care provider
```
- **modify** TS-REF-014 (patient / 04 Condition & Assessment) column H
  - old:
```
1. ER wording (immediate emergency evaluation, including calling 911 when appropriate) 2. Urgent Care wording (nearest urgent care facility, today or within 24 hours) 3. PCP wording (see your primary care provider within 1–2 weeks) 4. ER 5. Urgent Care.
```
  - new:
```
1. "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please go to the emergency room now. If this is an emergency, call 911." 2. "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please go to an urgent care clinic today." 3. "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please make an appointment with your primary care provider within 1 to 3 days." 4. The Emergency room now message only 5. The Urgent care today message only. Every run also shows "Your payment has not been processed. You owe nothing for this visit."
```
- **modify** TS-REF-011 (patient / 04 Condition & Assessment) column D
  - old:
```
Recommendation contains all eight required elements
```
  - new:
```
Recommendation contains all seven required elements
```
- **modify** TS-REF-011 (patient / 04 Condition & Assessment) column H
  - old:
```
Logo and business name; title "In-Person Care Recommendation"; patient full name; submission date; condition; standard message; recommended level of care; statement that no consultation fee was charged.
```
  - new:
```
Logo and business name; title "In-Person Care Recommendation"; patient full name; submission date; condition; the generic message for the recommended level of care; statement that no consultation fee was charged.
```
- **modify** TS-REF-015 (patient / 04 Condition & Assessment) column H
  - old:
```
PDF downloads and matches the eight elements.
```
  - new:
```
PDF downloads and matches the seven elements.
```
- **modify** TS-REF-052 (patient / 04 Condition & Assessment) column D
  - old:
```
A red flag with no Referral Urgency in the CIF v7 Google Doc uses the care level from Dr. Perez's v7 New Visit document
```
  - new:
```
Every red flag takes its care level from the CIF v7.2 Rule column; none ends without a level
```
- **modify** TS-REF-052 (patient / 04 Condition & Assessment) column E
  - old:
```
Red flags whose Referral Urgency is blank in the CIF v7 Google Doc, taken from the mapped list (one mapped to ER, one to Urgent Care, one to PCP)
```
  - new:
```
Three red-flag answers taken from the CIF v7.2 New Visit document: one "Emergency room now", one "Urgent care today", one "Primary care provider within 1 to 3 days"
```
- **modify** TS-REF-052 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Submit a questionnaire triggering the red flag mapped to ER
2. Repeat for the one mapped to Urgent Care
3. Repeat for the one mapped to PCP
```
  - new:
```
1. Submit a questionnaire triggering the Emergency room now red flag
2. Repeat for the Urgent care today one
3. Repeat for the Primary care provider one
```
- **modify** TS-REF-052 (patient / 04 Condition & Assessment) column H
  - old:
```
Each recommendation shows the wording of the level given in the v7 New Visit document (ER, Urgent Care or PCP); no red flag ends without a care level.
```
  - new:
```
Each recommendation shows the generic message of the level in the Rule column for that answer; no red flag ends without a care level and no answer is sent to Dr. Perez for a level (CIF v7.2: 378 New Visit red-flag rules, each with a level).
```
- **modify** TS-REF-048 (patient / 04 Condition & Assessment) column D
  - old:
```
The referral shows the urgency level set for the triggering answer in the CIF v7 referral-urgency column
```
  - new:
```
The referral shows the care level set for the triggering answer in the CIF v7.2 Rule column
```
- **modify** TS-REF-048 (patient / 04 Condition & Assessment) column E
  - old:
```
Condition with answers mapped to different referral urgency levels in CIF v7
```
  - new:
```
Condition with answers set to different care levels in CIF v7.2
```
- **modify** TS-REF-048 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Submit with an answer mapped to the highest urgency
2. Submit with an answer mapped to a lower urgency
3. Read the recommendation each time
```
  - new:
```
1. Submit with an answer set to the most urgent level
2. Submit with an answer set to a less urgent level
3. Read the recommendation each time
```
- **modify** TS-REF-048 (patient / 04 Condition & Assessment) column H
  - old:
```
Each recommendation states the urgency level from the CIF v7 referral-urgency column for the answer that triggered it (E-1106-11).
```
  - new:
```
Each recommendation states the care level from the CIF v7.2 Rule column for the answer that triggered it (E-1106-11).
```
- **modify** TS-REF-042 (patient / 09 Visit Management) column H
  - old:
```
No In-Person Care Recommendation with Urgent Care level is generated
```
  - new:
```
The recommendation is at the Primary care provider within 1 to 3 days level; no Urgent care today recommendation is generated
```

### No Redirect level; no "or OB/midwife"; Period Delay on birth control is a red flag (PCP)

- **modify** TS-REF-049 (patient / 09 Visit Management) column D
  - old:
```
A Redirect never outranks a real referral: a Redirect red flag plus a PCP red flag shows PCP
```
  - new:
```
Period Delay: currently using birth control is a red flag at the Primary care provider within 1 to 3 days level; there is no Redirect to another visit
```
- **modify** TS-REF-049 (patient / 09 Visit Management) column F
  - old:
```
1. Answer the birth-control question with a combined pill (Redirect) 2. Answer the delay length with more than 7 days (PCP) 3. Submit 4. Open the recommendation
```
  - new:
```
1. Answer the birth-control question with a combined pill (any answer except "None") 2. Complete the questionnaire 3. Submit 4. Open the recommendation
```
- **modify** TS-REF-049 (patient / 09 Visit Management) column H
  - old:
```
Only PCP is shown as the level of care; no redirect to another visit is offered
```
  - new:
```
The patient is not stopped mid-form. At Submit the recommendation shows "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please make an appointment with your primary care provider within 1 to 3 days." and "Your payment has not been processed. You owe nothing for this visit."; no redirect to another Ecura visit is offered.
```
- **modify** TS-REF-050 (patient / 09 Visit Management) column D
  - old:
```
A pregnancy red flag shows the urgency set in that CIF: PCP with "or OB/midwife", or Urgent Care where the CIF says so
```
  - new:
```
A pregnancy red flag shows the care level set in that CIF (Primary care provider within 1 to 3 days, or Urgent care today) with the same wording as any other condition and no "or OB/midwife"
```
- **modify** TS-REF-050 (patient / 09 Visit Management) column H
  - old:
```
1. Period Delay: PCP, with "or OB/midwife" in the text 2. UTI: Urgent Care 3. No separate OB/GYN level appears
```
  - new:
```
1. Period Delay: the Primary care provider within 1 to 3 days message, with no "or OB/midwife" text 2. UTI: the Urgent care today message 3. No OB/GYN level appears; the wording is identical to non-pregnancy referrals of the same level
```
- **modify** TS-REF-051 (patient / 09 Visit Management) column D
  - old:
```
Outcome when the only red flag triggered is a Redirect
```
  - new:
```
There is no Redirect outcome: a Cold Sore Prevention patient who wants treatment for a current cold sore gets the hard-stop message pointing to the Cold Sores visit, and no recommendation PDF
```
- **modify** TS-REF-051 (patient / 09 Visit Management) column E
  - old:
```
Period Delay intake
```
  - new:
```
Cold Sore Prevention intake; patient reports an active cold sore
```
- **modify** TS-REF-051 (patient / 09 Visit Management) column F
  - old:
```
1. Answer the birth-control question with a combined pill (Redirect) and nothing else that rejects 2. Submit 3. Record the screen and whether a PDF is produced
```
  - new:
```
1. Answer "No, I would like treatment for my current cold sore" 2. Read the screen 3. Select "Return to conditions" 4. Check Visits for a recommendation or PDF
```
- **modify** TS-REF-051 (patient / 09 Visit Management) column G
  - old:
```
Hannah Okafor (synthetic), DOB 1994-06-21, female, currently in Ohio — Period Delay
```
  - new:
```
Hannah Okafor (synthetic), DOB 1994-06-21, female, currently in Ohio, hannah.okafor@example.com, (614) 555-0129 — Cold Sore Prevention
```
- **modify** TS-REF-051 (patient / 09 Visit Management) column H
  - old:
```
Per the confirmed rule (open — ECURA-454): an In-Person Care Recommendation PDF, or a redirect to the other visit. No charge either way.
```
  - new:
```
The visit ends on that screen with "You may benefit from treatment for your current cold sore. Please return to the main menu and select the Cold Sores visit for appropriate care." and "Return to conditions"; no outcome "Redirected to…" exists, no In-Person Care Recommendation or PDF is produced, and no charge is made.
```

### Nearby care by level: primary care and urgent care for a PCP-level referral; no urgent-care list for Emergency room now

- **add** TS-REF-053 (patient / 09 Visit Management) after TS-REF-040
  - A: TS-REF-053
  - B: In-Person Care Recommendation
  - C: Functional
  - D: Nearby care on the red-flag referral follows the care level: Primary care provider within 1 to 3 days lists nearby primary care and urgent care, Urgent care today lists nearby urgent cares, Emergency room now hides the list
  - E: Device location allowed and set (browser geolocation mock); three visits stopped at Submit, one per care level
  - F: 1. Open the recommendation of the Primary care provider visit and read the nearby-care list ⏎ 2. Open the Urgent care today one ⏎ 3. Open the Emergency room now one
  - G: Elena Ruiz, DOB 1988-07-19, currently in Ohio, elena.ruiz@example.com, (614) 555-0187; device location Columbus, OH (39.9612, -82.9988); acne visit (Primary care provider), pink eye visit (Urgent care today), UTI visit (Emergency room now)
  - H: 1. Primary care provider: nearby primary care and nearby urgent care are both listed 2. Urgent care today: nearby urgent cares are listed (the 2–3 nearest within 25 miles) 3. Emergency room now: no urgent-care list is shown. How many primary care options are listed and from which source is still to be confirmed by Dr. Perez.
  - I: P2
  - J: Partially Automatable
  - N: M2
- covered already: patient TS-REF-028, TS-REF-029 — device-location search, ZIP fallback and "Search for an urgent care near you." (moved here from ECURA-150) are already covered

### Hard stops show their own message, not the In-Person Care Recommendation

- covered already: patient TS-ELIG-035 and the TS-ELIG / TS-PORTAL scenarios updated under ECURA-140, patient TS-REF-001 (under ECURA-150) — covered there

### Recurrence referrals use the generic message

- **modify** TS-RET-022 (patient / 04 Condition & Assessment) column H
  - old:
```
The visit starts and the questionnaire runs with no recurrence message; the recurrence explanation and in-person referral appear only after Submit, and no charge is made (CIF v7).
```
  - new:
```
The visit starts and the questionnaire runs with no recurrence message; the generic In-Person Care Recommendation (UTI, 3 or more in 12 months: Primary care provider within 1 to 3 days) appears only after Submit, with no recurrence-specific text, and no charge is made (CIF v7).
```

## ECURA-320 [Ready to Work] — Refill: proof of continuous use

### The refill asks for the last pharmacy fill date; more than 6 months ago is a red flag, also when a recent dose is reported

- **modify** TS-INTAKE-064 (patient / 04 Condition & Assessment) column D
  - old:
```
Refill asks whether the patient is currently taking the medication, when it was last prescribed and days remaining, with the three days-remaining options
```
  - new:
```
Refill asks whether the patient is currently taking the medication, the date of the last pharmacy fill and days remaining, with the three days-remaining options
```
- **modify** TS-INTAKE-064 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Answer currently taking "Yes"
2. Enter last-prescribed date
3. Pick each days-remaining option
```
  - new:
```
1. Answer currently taking "Yes"
2. Enter the last pharmacy fill date
3. Pick each days-remaining option
```
- **modify** TS-INTAKE-064 (patient / 04 Condition & Assessment) column G
  - old:
```
Priya Raman, DOB 1975-02-17, currently in Georgia, hyperlipidemia, atorvastatin 20 mg once daily; last prescribed 2026-08-20
```
  - new:
```
Priya Raman, DOB 1975-02-17, currently in Georgia, hyperlipidemia, atorvastatin 20 mg once daily; last pharmacy fill 2026-10-20
```
- **modify** TS-INTAKE-066 (patient / 04 Condition & Assessment) column D
  - old:
```
Last-prescribed date boundary: today accepted; tomorrow (future) not accepted
```
  - new:
```
Last pharmacy fill date boundary: today accepted; tomorrow (future) not accepted
```
- **modify** TS-INTAKE-068 (patient / 04 Condition & Assessment) column D
  - old:
```
Off-medication and last-fill thresholds: values just below and just above the decided limits (about 6 months off; last fill about 12 months ago)
```
  - new:
```
Last pharmacy fill more than 6 months ago is a red flag, at the boundary and also when the patient reports a recent dose
```
- **modify** TS-INTAKE-068 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Submit with last fill 5 months ago
2. Submit with last fill 13 months ago
3. Submit with off-medication 7 months
```
  - new:
```
1. Submit with the last pharmacy fill 6 months − 1 day ago
2. Submit with it exactly 6 months ago
3. Submit with it 6 months + 1 day ago
4. Submit with it 8 months ago, currently taking "Yes" and more than 30 days remaining
```
- **modify** TS-INTAKE-068 (patient / 04 Condition & Assessment) column G
  - old:
```
Laura Mendez, DOB 1982-06-25, currently in Colorado, hypothyroidism, levothyroxine 75 mcg once daily
```
  - new:
```
Laura Mendez, DOB 1982-06-25, currently in Colorado, hypothyroidism, levothyroxine 75 mcg once daily; test date 2026-12-07: last fill 2026-06-08 · 2026-06-07 · 2026-06-06 · 2026-04-07
```
- **modify** TS-INTAKE-068 (patient / 04 Condition & Assessment) column H
  - old:
```
Below threshold → no red flag; above → red flag, referral at submit, cause not named. Exact thresholds TBD — OQ-s3-26.
```
  - new:
```
Runs 1 and 2: no last-fill red flag. Runs 3 and 4: the patient finishes the questionnaire and gets the referral at Submit without the cause being named; run 4 is still a red flag although a recent dose is reported, because the rule uses the pharmacy fill date (noncompliance). No separate "off the medication" threshold is applied (Dr. Perez, Questions Sheet 2026-12-07).
```
- covered already: patient TS-INTAKE-067 — not currently taking the medication → referral at Submit, unchanged
- left unchanged: patient TS-INTAKE-047 (label photo must show the last-prescribed date; slot "Last refill date") — the label-photo AC was not changed

## ECURA-321 [Ready to Work] — Refill symptoms and red flags

### Bridge Refills: no 911 screen during the questionnaire; ER-level red flags such as HTN chest pain show only after Submit

- **modify** TS-INTAKE-130 (patient / 04 Condition & Assessment) column D
  - old:
```
An emergency-level answer shows the 911 screen mid-questionnaire, or defers to the In-Person Care Recommendation at submit, per the confirmed decision
```
  - new:
```
On a Bridge Refill an ER-level answer (HTN chest pain) shows no 911 screen during the questionnaire; the "Emergency room now" referral appears only after Submit, as on an acute visit
```
- **modify** TS-INTAKE-130 (patient / 04 Condition & Assessment) column E
  - old:
```
Questionnaire open on a condition with an emergency-level answer
```
  - new:
```
Hypertension refill questionnaire open; a UTI questionnaire open for comparison
```
- **modify** TS-INTAKE-130 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Give an emergency-level answer mid-questionnaire
2. Note whether the 911 screen appears at that point or the form continues
3. Repeat on a second condition and compare
```
  - new:
```
1. On the HTN refill answer chest pain or pressure "Yes" and continue to Submit
2. Note every screen before Submit
3. Submit and read the referral
4. Repeat with an ER-level answer on the UTI visit and compare
```
- **modify** TS-INTAKE-130 (patient / 04 Condition & Assessment) column G
  - old:
```
Emergency-level answer on two conditions
```
  - new:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142
```
- **modify** TS-INTAKE-130 (patient / 04 Condition & Assessment) column H
  - old:
```
The behaviour matches the confirmed decision and is the same across conditions (client wants red flags hidden until submit; prototypes and PRD show a mid-form 911 screen — open, DP 4).
```
  - new:
```
Neither visit shows a 911 screen or warning during the questionnaire; both show the "Emergency room now" referral only after Submit, with the same wording and no charge (Dr. Perez, Questions Sheet 2026-12-07).
```

### Palpitations on thyroid medication are a red flag: Primary care provider within 1 to 3 days

- **modify** TS-INTAKE-072 (patient / 04 Condition & Assessment) column H
  - old:
```
Every trigger → referral at submit; no mid-form message (unless OQ-s3-08 keeps the 911 screen; thyroid palpitations class — OQ-s3-27).
```
  - new:
```
Every trigger → referral at Submit; no mid-form message and no 911 screen. Thyroid palpitations are a red flag at the Primary care provider within 1 to 3 days level; HTN chest pain gives the Emergency room now referral, also only after Submit.
```
- covered already: provider new TS-CDS scenario (under ECURA-400) — the physician side of the thyroid palpitations red flag

## ECURA-380 [Backlog] — Add-on note decision: amount

### The work or school note add-on amount is $14.99

- **modify** TS-VIS-080 (provider / 05 Visit Actions) column G
  - old:
```
Visit: acute UTI with a school note add-on
```
  - new:
```
Visit: acute UTI with a school note add-on ($14.99)
```
- **modify** TS-VIS-080 (provider / 05 Visit Actions) column H
  - old:
```
1. The confirmation shows the prescription and the note preview
```
  - new:
```
1. The confirmation shows the prescription and the note preview
2. The charge shown is the $39.99 visit fee plus the $14.99 note add-on
```
- covered already: provider TS-VIS-110 — declined add-on note: only $39.99 is charged, unchanged

## ECURA-387 [Backlog] — Approve & Prescribe with a note add-on: price

### The note add-on price is $14.99 (the design's +$15.00 / $54.99 were examples)

- covered already: provider TS-VIS-080 (updated under ECURA-380), patient TS-FUL-050 (updated under ECURA-168) — the total with a note is $39.99 + $14.99 = $54.98; no scenario carries the design's $15.00 or $54.99

## ECURA-400 [Backlog] — Refill flags on the case

### A refill case shows the last pharmacy fill date; more than 6 months ago is a red flag (referral)

- **modify** TS-CDS-046 (provider / 06 Clinical Decision Support) column D
  - old:
```
Verify that a refill case shows the last-prescribed date from the patient's proof of current use
```
  - new:
```
Verify that a refill case shows the last pharmacy fill date from the patient's proof of current use, and that a fill more than 6 months ago is a red flag
```
- **modify** TS-CDS-046 (provider / 06 Clinical Decision Support) column E
  - old:
```
A refill visit with proof of current use was submitted
```
  - new:
```
Two refill visits with proof of current use were submitted: one with a recent fill, one with a fill more than 6 months ago and a recent dose reported
```
- **modify** TS-CDS-046 (provider / 06 Clinical Decision Support) column F
  - old:
```
1. Open the refill case
2. Read the last-prescribed date
3. Compare with the uploaded proof
```
  - new:
```
1. Open the refill case with the recent fill in Pending review
2. Read the last pharmacy fill date and compare with the uploaded proof
3. Find the second visit and read its flag and outcome
```
- **modify** TS-CDS-046 (provider / 06 Clinical Decision Support) column G
  - old:
```
Last prescribed: 2026-08-15 (from the label photo)
```
  - new:
```
Test date 2026-12-07. Daniel Okafor, DOB 1968-09-03, lisinopril 10 mg: last pharmacy fill 2026-10-15 (from the label photo). Laura Mendez, DOB 1982-06-25, levothyroxine 75 mcg: last pharmacy fill 2026-04-07, currently taking "Yes"
```
- **modify** TS-CDS-046 (provider / 06 Clinical Decision Support) column H
  - old:
```
1. The last-prescribed date is shown
2. A "last fill too long ago" flag is checked once the period is confirmed (OQ-w2-34)
```
  - new:
```
1. The last pharmacy fill date is shown and matches the proof
2. The 2026-10-15 fill raises no last-fill flag
3. The 2026-04-07 fill is a red flag: the visit was referred at Submit, is listed under Referral issued and was not charged, although a recent dose was reported (noncompliance)
```

### Palpitations on thyroid medication: red flag, Primary care provider within 1 to 3 days

- **add** TS-CDS-060 (provider / 06 Clinical Decision Support) after TS-CDS-014
  - A: TS-CDS-060
  - B: Refill Flags
  - C: Functional
  - D: Verify that palpitations reported on a thyroid medication refill are a red flag referred at Submit at the Primary care provider within 1 to 3 days level
  - E: A hypothyroidism refill is submitted with palpitations answered "Yes" and every other symptom "No"
  - F: 1. Submit the refill as the patient and read the screen shown ⏎ 2. As the physician, open Referral issued and find the visit ⏎ 3. Open the case and read the flag and care level ⏎ 4. Check Pending review and the payment
  - G: Patient: Laura Mendez, DOB 1982-06-25, currently in Colorado, laura.mendez@example.com; hypothyroidism, levothyroxine 75 mcg once daily; palpitations: Yes
  - H: 1. The patient sees the generic "Primary care provider within 1 to 3 days" referral at Submit ⏎ 2. The visit is in Referral issued, marked "Screened at intake", with that care level ⏎ 3. The palpitations answer is highlighted red on the case; it is not a yellow flag ⏎ 4. The visit is not in Pending review and no charge is made
  - I: P1
  - J: Partially Automatable
  - N: M2

### Left unchanged (open)

- provider TS-CDS-011 (150/95 and 180/110 blood-pressure boundaries) and TS-CDS-014 (other refill flag colours): the BP numbers (ECURA-400 Q4) and the red/yellow split beyond thyroid palpitations (ECURA-400 Q3) are still open with Dr. Perez

## ECURA-449 [Backlog] — Personalized Notes

### Rows marked "NEW — needs physician approval" are approved in CIF v7.2

- covered already: patient TS-FUL-094 — Personalized Notes shown only when their condition applies; no scenario text says the rows are pending approval

## ECURA-454 [Backlog] — In-Person Care Recommendation PDF

### The PDF shows the generic message and care level, same wording for every condition; most urgent level wins; no Redirect

- **modify** TS-REF-036 (patient / 09 Visit Management) column H
  - old:
```
Ecura Health logo and business name; title "In-Person Care Recommendation"; patient full name; date of submission; condition; standardized message that Ecura cannot treat the concern through its asynchronous service; recommended level of care; statement that no consultation fee was charged
```
  - new:
```
Ecura Health logo and business name; title "In-Person Care Recommendation"; patient full name; date of submission; condition; the generic message for the recommended level of care; statement that no consultation fee was charged
```
- **modify** TS-REF-037 (patient / 09 Visit Management) column D
  - old:
```
Urgent-care-level red flag produces the Urgent Care recommendation
```
  - new:
```
Urgent-care-level red flag produces the "Urgent care today" recommendation
```
- **modify** TS-REF-037 (patient / 09 Visit Management) column H
  - old:
```
Level of care reads Urgent Care (nearest urgent care facility)
```
  - new:
```
The PDF shows "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please go to an urgent care clinic today."
```
- **modify** TS-REF-038 (patient / 09 Visit Management) column D
  - old:
```
Emergency-level red flag produces the Emergency recommendation including calling 911
```
  - new:
```
Emergency-level red flag produces the "Emergency room now" recommendation, including when to call 911
```
- **modify** TS-REF-038 (patient / 09 Visit Management) column H
  - old:
```
Level of care reads Emergency (immediate emergency evaluation, including calling 911 when appropriate)
```
  - new:
```
The PDF shows "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please go to the emergency room now. If this is an emergency, call 911."
```
- **modify** TS-REF-039 (patient / 09 Visit Management) column D
  - old:
```
Several red flags with Urgent Care and Emergency levels: the highest urgency (Emergency) is shown
```
  - new:
```
Several red flags at Urgent care today and Emergency room now levels: only the most urgent (Emergency room now) is shown
```
- **modify** TS-REF-039 (patient / 09 Visit Management) column H
  - old:
```
Only Emergency is shown as the level of care
```
  - new:
```
Only the "Emergency room now" message is shown; the Urgent care today message does not appear
```
- **modify** TS-REF-040 (patient / 09 Visit Management) column H
  - old:
```
Level of care = Urgent Care, shown once
```
  - new:
```
The "Urgent care today" message is shown once
```
- covered already: patient TS-REF-051 (updated under ECURA-311) — the "only a Redirect" case is gone: there is no Redirect outcome

## ECURA-460 [Backlog] — Receipt with a note

### The note add-on fee is $14.99; the standalone note visit stays $39.99

- **modify** TS-PAY-065 (patient / 08 Payment Processing) column H
  - old:
```
Receipt lists "Telemedicine Consultation" and the note as separate charges with their amounts; total charges and total paid equal the sum; the condition is not named; the note amount matches the configured note fee (fee TBD — OQ-PD-02).
```
  - new:
```
Receipt lists "Telemedicine Consultation" and the note as separate charges with their amounts; total charges and total paid equal the sum; the condition is not named; the consultation is $39.99, the note add-on is $14.99 and the total is $54.98.
```
- left unchanged: patient TS-NOTIF-018 ("the note add-on amount is still open" in the B2 approval email) — the amount the email states for a visit with a note add-on is still open (ECURA-464 Q2)

## ECURA-473 [Backlog] — Refill exclusions on the case

### Methimazole and PTU are excluded for hypothyroidism and are not in its medication list

- covered already: patient TS-INTAKE-039 (updated under ECURA-278) — no provider scenario names Methimazole or PTU; the patient list is checked there

## ECURA-482 [Backlog] — Anxiety and depression screens

### A total of 3 or more is a Red Flag at the PCP level with the generic message; no anxiety- or depression-specific message

- **modify** TS-INTAKE-170 (patient / 04 Condition & Assessment) column D
  - old:
```
Screen total of 3 or more refers to primary care (PCP), with the 988 line only for thoughts of self-harm; 2 or less continues; the patient never sees the score
```
  - new:
```
Screen total of 3 or more is a red flag referred at Submit to a primary care provider within 1 to 3 days with the generic message; 2 or less continues; the patient never sees the score
```
- **modify** TS-INTAKE-170 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Answer GAD-2 for a total of 2 and submit 2. Answer for a total of 3 and submit 3. Repeat 3 with PHQ-2
```
  - new:
```
1. Answer GAD-2 for a total of 2, self-harm question "No", and submit 2. Answer for a total of 3 and submit 3. Repeat 3 with PHQ-2 for a total of 6
```
- **modify** TS-INTAKE-170 (patient / 04 Condition & Assessment) column H
  - old:
```
Total 2 → visit continues; total 3 or 6 → In-Person Care Recommendation at PCP level with the anxiety (or depression) message; the 988 line is added only when the patient reports thoughts of self-harm; no score or positive/negative label is shown to the patient at any point.
```
  - new:
```
Total 2 → visit continues; total 3 or 6 → the patient finishes the questionnaire and at Submit sees "Based on your answers, your condition can’t be treated through this online visit and needs an in-person evaluation. Please make an appointment with your primary care provider within 1 to 3 days." and "Your payment has not been processed. You owe nothing for this visit.", with no anxiety- or depression-specific message and no 988 line; no score or positive/negative label is shown to the patient at any point.
```
- covered already: provider TS-CHT-058 — the scores are shown to the physician, including on referred visits

### Thoughts of self-harm are a separate question: any "Yes" is a hard stop with the 988 message

- **add** TS-INTAKE-179 (patient / 04 Condition & Assessment) after TS-INTAKE-170
  - A: TS-INTAKE-179
  - B: Anxiety and depression screen
  - C: Functional
  - D: Answering "Yes" to the self-harm question ends the visit at once on that screen with the 988 message; "No" continues
  - E: Flight Anxiety questionnaire with anxiety or panic history selected; Performance Anxiety questionnaire
  - F: 1. On Flight Anxiety answer "In the past 2 weeks, have you had thoughts that you would be better off dead or of hurting yourself?" with "Yes" ⏎ 2. Read the screen and try Continue ⏎ 3. Select "Return to conditions" and check Visits and Payments ⏎ 4. Repeat on Performance Anxiety ⏎ 5. Repeat on Flight Anxiety answering "No"
  - G: Daniel Brooks (synthetic), DOB 1985-09-03, male, currently in Ohio, daniel.brooks@example.com, (614) 555-0176 — Flight Anxiety, then Performance Anxiety
  - H: "Yes" on either condition stops the visit on that screen with "If you are thinking about hurting yourself, call or text 988 (Suicide & Crisis Lifeline) or call 911. You are not alone. We are not able to continue this visit. You have not been charged."; Continue is disabled and "Return to conditions" is offered; no visit is listed, no In-Person Care Recommendation is produced and nothing is charged. "No" continues the questionnaire.
  - I: P1
  - J: Automatable
  - N: M1

## ECURA-44 [Done] — New condition without a code release

### Hard stops (state, age, sex and answer-level), red and yellow flags and hides / greys are configured in the admin

- **modify** TS-CAT-077 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Set the state, age and sex hard stops for the condition
2. Set a red flag (Urgent Care) on one answer option and a yellow flag on another
3. Publish
4. As a visitor, start a visit from a restricted state
5. As an eligible patient, submit the questionnaire with the red-flag answer
```
  - new:
```
1. Set the state, age and sex hard stops for the condition
2. Set a red flag (Urgent care today) on one answer option, a yellow flag on another and a Hard stop with its message on a third
3. Publish
4. As a visitor, start a visit from a restricted state
5. As an eligible patient, submit the questionnaire with the red-flag answer
6. As another eligible patient, pick the hard-stop answer
```
- **modify** TS-CAT-077 (provider / 11 Condition Catalogue) column G
  - old:
```
Visitors: Ella Grant (currently in New York, restricted); Maya Thornton, DOB 1991-04-12, currently in Ohio, maya.thornton@example.com; red-flag answer "Vision changes" (Urgent Care)
```
  - new:
```
Visitors: Ella Grant (currently in New York, restricted); Maya Thornton, DOB 1991-04-12, currently in Ohio, maya.thornton@example.com; red-flag answer "Vision changes" (Urgent care today); Owen Castillo, DOB 1988-05-19, currently in Ohio, owen.castillo@example.com; hard-stop answer "Chemical splash in the eye", message "Based on your answers, an in-person visit is the safest next step."
```
- **modify** TS-CAT-077 (provider / 11 Condition Catalogue) column H
  - old:
```
1. The hard stops and flags save in the admin
2. Ella Grant is stopped with the state message
3. Maya Thornton gets the Urgent Care referral at submit
4. No deployment was needed
```
  - new:
```
1. The hard stops and flags save in the admin
2. Ella Grant is stopped with the state message
3. Maya Thornton gets the "Urgent care today" referral at Submit
4. Owen Castillo is stopped on that screen with the configured message and "Return to conditions"
5. No deployment was needed
```

## ECURA-56 [Done] — Recurrence rules (configuration)

### The recurrence rows are physician-approved in CIF v7.2

- covered already: provider TS-CAT-054, TS-CAT-079, TS-CAT-050 — the loaded values (BV 3rd visit → Red; yeast 2 or more previous → Red, 1 → Yellow; UTI 3 or more → Red; cold sores, gout, menstrual cramps → Yellow) already match CIF v7.2 and no provider scenario says they are pending
- covered already: patient TS-RET-011 (updated under ECURA-293) — the "pending physician approval" remark is removed there

## ECURA-83 [Ready to QA] — Medication options: no safe option

### No safe option left is a Red Flag (PCP within 1 to 3 days); the patient can still submit

- **modify** TS-RUL-039 (provider / 13 Rules Configurations) column D
  - old:
```
Verify that when every option for a condition is unsafe in pregnancy the finding is a hard stop, not a gray-out
```
  - new:
```
Verify that when every option for a condition is unsafe in pregnancy the finding is a Red Flag (no eligible treatment option), not a hard stop
```
- **modify** TS-RUL-039 (provider / 13 Rules Configurations) column E
  - old:
```
Condition whose CIF defines pregnancy as a hard stop
```
  - new:
```
Condition whose every treatment option is hidden when the patient is pregnant
```
- **modify** TS-RUL-039 (provider / 13 Rules Configurations) column F
  - old:
```
1. Start the visit as a pregnant patient
2. Answer the pregnancy question Yes
```
  - new:
```
1. Start the visit as a pregnant patient
2. Answer the pregnancy question Yes
3. Continue to the end and submit
4. As the Physician, find the visit
```
- **modify** TS-RUL-039 (provider / 13 Rules Configurations) column G
  - old:
```
Patient: Hannah Feld
```
  - new:
```
Patient: Hannah Feld, DOB 1993-04-18, currently in Ohio, hannah.feld@example.com
```
- **modify** TS-RUL-039 (provider / 13 Rules Configurations) column H
  - old:
```
1. The visit stops with the hard stop
2. No grayed medication list is shown
```
  - new:
```
1. The visit does not stop on the pregnancy answer; the patient can submit
2. At Submit the patient sees the generic referral message (Primary care provider within 1 to 3 days when no more urgent red flag is triggered)
3. The visit is under Referral issued with the red-flag label "no eligible treatment option"; no charge is made
```
- covered already: patient TS-MED-041, TS-MED-053, TS-MED-054 (updated under ECURA-263) — patient side

## ECURA-150 [Ready to QA] — Hard-stop message on screen

### A hard stop shows its message in place on that screen with "Return to conditions"; no nearby-care list

- **modify** TS-REF-001 (patient / 01 Website Flow) column D
  - old:
```
At the moment of a hard stop the referral page appears and states why Ecura cannot treat the visitor and what type of care to seek — for each stop reason
```
  - new:
```
At the moment of a hard stop the stop message appears in place on that screen, with a "Return to conditions" button, and states why Ecura cannot treat the visitor and what type of care to seek — for each stop reason
```
- covered already: patient TS-REF-005, TS-REF-046, patient TS-ELIG-035 and the TS-ELIG scenarios updated under ECURA-140 — no nearby-care list on a hard stop and "Return to conditions" are already covered
- left unchanged: patient TS-REF-002, TS-REF-003, TS-REF-004, TS-REF-006, TS-REF-007, TS-REF-008, TS-REF-045 (no-charge statement, print, URL and refresh behaviour of the stop screen; they still say "referral page") — CIF v7.2 does not say whether the in-place stop message can be printed or opened by reference, and the state and under-18 messages carry no "not charged" sentence; needs a QA decision before rewording

## ECURA-250 [Ready to Work] — Treatment step choices

### The two choices are "My clinician will choose" and "I'd like to choose from recommended options"

- **modify** TS-MED-002 (patient / 05 Medication Management) column D
  - old:
```
Patient picks "Let my physician choose" and continues without selecting any medication option; the preference is saved to the visit
```
  - new:
```
Patient picks "My clinician will choose" and continues without selecting any medication option; the preference is saved to the visit
```
- **modify** TS-MED-002 (patient / 05 Medication Management) column F
  - old:
```
1. Select "Let my physician choose"
2. Continue to the next step
3. Return to the treatment step (or review)
4. Check the saved choice
```
  - new:
```
1. Select "My clinician will choose"
2. Continue to the next step
3. Return to the treatment step (or review)
4. Check the saved choice
```
- **modify** TS-MED-002 (patient / 05 Medication Management) column H
  - old:
```
Continue is allowed with no medication option selected; the visit stores the preference "Let my physician choose".
```
  - new:
```
Continue is allowed with no medication option selected; the visit stores the preference "My clinician will choose".
```
- **modify** TS-MED-005 (patient / 05 Medication Management) column D
  - old:
```
Physician sees the patient's treatment preference (chosen option, or "Let my physician choose") on the case in the Provider Portal
```
  - new:
```
Physician sees the patient's treatment preference (chosen option, or "My clinician will choose") on the case in the Provider Portal
```
- **modify** TS-MED-005 (patient / 05 Medication Management) column E
  - old:
```
Two submitted UTI visits: one with Macrobid capsule chosen, one with "Let my physician choose"
```
  - new:
```
Two submitted UTI visits: one with Macrobid capsule chosen, one with "My clinician will choose"
```
- **modify** TS-MED-005 (patient / 05 Medication Management) column F
  - old:
```
1. Submit visit A with Macrobid capsule chosen
2. Submit visit B with "Let my physician choose"
3. Sign in to the Provider Portal as Physician
4. Open each case and check the treatment preference
```
  - new:
```
1. Submit visit A with Macrobid capsule chosen
2. Submit visit B with "My clinician will choose"
3. Sign in to the Provider Portal as Physician
4. Open each case and check the treatment preference
```
- **modify** TS-MED-005 (patient / 05 Medication Management) column H
  - old:
```
Visit A shows Macrobid capsule as the patient-selected preference; visit B shows "Let my physician choose". Neither is presented as a prescription.
```
  - new:
```
Visit A shows Macrobid capsule as the patient-selected preference; visit B shows "My clinician will choose". Neither is presented as a prescription.
```
- **modify** TS-FUL-048 (patient / 06 Consent & Acknowledgments) column D
  - old:
```
The payment-step summary shows "Let my physician choose" as the treatment preference when that was chosen
```
  - new:
```
The payment-step summary shows "My clinician will choose" as the treatment preference when that was chosen
```
- **modify** TS-FUL-048 (patient / 06 Consent & Acknowledgments) column E
  - old:
```
Visit with "Let my physician choose"
```
  - new:
```
Visit with "My clinician will choose"
```
- **modify** TS-FUL-048 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
The treatment preference reads "Let my physician choose".
```
  - new:
```
The treatment preference reads "My clinician will choose".
```
- **modify** TS-PORTAL-031 (patient / 09 Visit Management) column D
  - old:
```
Confirmation states the Physician will choose when "let my physician choose" was picked
```
  - new:
```
Confirmation states the Physician will choose when "My clinician will choose" was picked
```
- **modify** TS-PORTAL-031 (patient / 09 Visit Management) column E
  - old:
```
Patient picked "let my physician choose" at Treatment
```
  - new:
```
Patient picked "My clinician will choose" at Treatment
```
- **modify** TS-PORTAL-031 (patient / 09 Visit Management) column F
  - old:
```
1. Pick "let my physician choose" and submit
2. Read the medication line
```
  - new:
```
1. Pick "My clinician will choose" and submit
2. Read the medication line
```
- **modify** TS-MED-003 (patient / 05 Medication Management) column D
  - old:
```
Patient picks "I'd like to choose my medication", selects Macrobid capsule and continues; the selection is saved as the treatment preference
```
  - new:
```
Patient picks "I'd like to choose from recommended options", selects Macrobid capsule and continues; the selection is saved as the treatment preference
```
- **modify** TS-MED-003 (patient / 05 Medication Management) column F
  - old:
```
1. Select "I'd like to choose my medication"
2. Select the Macrobid capsule option
3. Tick the acknowledgement and continue
4. Reload the visit and check the saved preference
```
  - new:
```
1. Select "I'd like to choose from recommended options"
2. Select the Macrobid capsule option
3. Tick the acknowledgement and continue
4. Reload the visit and check the saved preference
```
- **modify** TS-MED-004 (patient / 05 Medication Management) column D
  - old:
```
Patient picks "I'd like to choose my medication" but selects no option and tries to continue
```
  - new:
```
Patient picks "I'd like to choose from recommended options" but selects no option and tries to continue
```
- **modify** TS-MED-004 (patient / 05 Medication Management) column F
  - old:
```
1. Select "I'd like to choose my medication"
2. Do not select any option
3. Try to continue
```
  - new:
```
1. Select "I'd like to choose from recommended options"
2. Do not select any option
3. Try to continue
```
- **modify** TS-MED-011 (patient / 05 Medication Management) column E
  - old:
```
Signed in as patient; UTI treatment step with "I'd like to choose my medication" selected
```
  - new:
```
Signed in as patient; UTI treatment step with "I'd like to choose from recommended options" selected
```
- **modify** TS-MED-012 (patient / 05 Medication Management) column F
  - old:
```
1. Choose "I'd like to choose my medication"
2. Select the capsule/tablet form of a drug, then its liquid form
3. Check the first form is deselected and hidden
4. Change the selection and check the hidden form returns
5. Repeat for each pill/liquid pair
```
  - new:
```
1. Choose "I'd like to choose from recommended options"
2. Select the capsule/tablet form of a drug, then its liquid form
3. Check the first form is deselected and hidden
4. Change the selection and check the hidden form returns
5. Repeat for each pill/liquid pair
```
- **modify** TS-MED-037 (patient / 05 Medication Management) column F
  - old:
```
1. On Drug allergies, select the quick option "Sulfa drugs (sulfonamides)"
2. Continue to Treatment preference and choose "I'd like to choose my medication"
3. Check every sulfa-based option (both forms)
4. Try to select one
```
  - new:
```
1. On Drug allergies, select the quick option "Sulfa drugs (sulfonamides)"
2. Continue to Treatment preference and choose "I'd like to choose from recommended options"
3. Check every sulfa-based option (both forms)
4. Try to select one
```
- **modify** TS-MED-058 (patient / 05 Medication Management) column F
  - old:
```
1. Select the quick option "Penicillin"
2. Continue to Treatment preference and choose "I'd like to choose my medication"
3. Check the penicillin-class option and one non-penicillin option
```
  - new:
```
1. Select the quick option "Penicillin"
2. Continue to Treatment preference and choose "I'd like to choose from recommended options"
3. Check the penicillin-class option and one non-penicillin option
```
- **modify** TS-MED-059 (patient / 05 Medication Management) column F
  - old:
```
1. Tick "Nitrofurantoin / Macrobid" in the allergy list
2. Continue to Treatment preference and choose "I'd like to choose my medication"
3. Check the Macrobid capsule and the nitrofurantoin oral suspension
4. Try to select each
```
  - new:
```
1. Tick "Nitrofurantoin / Macrobid" in the allergy list
2. Continue to Treatment preference and choose "I'd like to choose from recommended options"
3. Check the Macrobid capsule and the nitrofurantoin oral suspension
4. Try to select each
```
- **modify** TS-MED-060 (patient / 05 Medication Management) column F
  - old:
```
1. Answer the pregnancy question with one class below
2. Continue to Treatment preference and choose "I'd like to choose my medication"
3. Record which options are listed and which are hidden
4. Repeat for each class
```
  - new:
```
1. Answer the pregnancy question with one class below
2. Continue to Treatment preference and choose "I'd like to choose from recommended options"
3. Record which options are listed and which are hidden
4. Repeat for each class
```
- **modify** TS-MED-061 (patient / 05 Medication Management) column F
  - old:
```
1. Start a new visit for the same condition as a returning patient
2. Reach Treatment preference and choose "I'd like to choose my medication"
3. Find the option that caused side effects
4. Try to select it
```
  - new:
```
1. Start a new visit for the same condition as a returning patient
2. Reach Treatment preference and choose "I'd like to choose from recommended options"
3. Find the option that caused side effects
4. Try to select it
```
- **modify** TS-MED-062 (patient / 05 Medication Management) column F
  - old:
```
1. Start a new visit for the same condition
2. Reach Treatment preference and choose "I'd like to choose my medication"
3. Read the order of the options
```
  - new:
```
1. Start a new visit for the same condition
2. Reach Treatment preference and choose "I'd like to choose from recommended options"
3. Read the order of the options
```
- **modify** TS-MED-069 (patient / 05 Medication Management) column F
  - old:
```
1. Choose "I'd like to choose my medication"
2. Read the option layout
3. Compare each card with the client HTML
```
  - new:
```
1. Choose "I'd like to choose from recommended options"
2. Read the option layout
3. Compare each card with the client HTML
```
- **modify** TS-MED-047 (patient / 05 Medication Management) column F
  - old:
```
1. Open the UTI treatment step and choose "I'd like to choose my medication"
2. Check the additional therapy options
3. Open each add-on's details
```
  - new:
```
1. Open the UTI treatment step and choose "I'd like to choose from recommended options"
2. Check the additional therapy options
3. Open each add-on's details
```
- **modify** TS-MED-085 (patient / 05 Medication Management) column F
  - old:
```
1. Open the bacterial vaginosis treatment step and choose "I'd like to choose my medication"
2. Open the Medication information for the Fluconazole add-on
3. Repeat for Pyridium on UTI
```
  - new:
```
1. Open the bacterial vaginosis treatment step and choose "I'd like to choose from recommended options"
2. Open the Medication information for the Fluconazole add-on
3. Repeat for Pyridium on UTI
```
- **modify** TS-VIS-042 (provider / 05 Visit Actions) column D
  - old:
```
Verify that approval is blocked when the patient chose "Let my physician choose" until the physician picks a medication
```
  - new:
```
Verify that approval is blocked when the patient chose "My clinician will choose" until the physician picks a medication
```
- **modify** TS-VIS-042 (provider / 05 Visit Actions) column G
  - old:
```
Patient choice: Let my physician choose
```
  - new:
```
Patient choice: "My clinician will choose"
```
- **modify** TS-ERX-002 (provider / 07 Prescription Management) column D
  - old:
```
Verify what the order shows when the patient chose "Let my physician choose"
```
  - new:
```
Verify what the order shows when the patient chose "My clinician will choose"
```
- **modify** TS-ERX-002 (provider / 07 Prescription Management) column E
  - old:
```
A visit is submitted with "Let my physician choose" selected
```
  - new:
```
A visit is submitted with "My clinician will choose" selected
```
- **modify** TS-ERX-002 (provider / 07 Prescription Management) column G
  - old:
```
Patient: Priya Nair, DOB 1990-03-14, UTI visit, current state Ohio; medication choice: Let my physician choose
```
  - new:
```
Patient: Priya Nair, DOB 1990-03-14, UTI visit, current state Ohio; medication choice: "My clinician will choose"
```
- covered already: patient TS-MED-001 (updated under ECURA-275, no hint text), patient new TS-MED scenario (under ECURA-275) — labels with no hint, and "Proceed / I do not want treatment" for single-treatment conditions

## ECURA-259 [Ready to Work] — Greyed-out and hidden options

### No safe option left is a Red Flag; an allergy greys the matching options

- covered already: patient TS-MED-041 (updated under ECURA-263), patient TS-MED-037, TS-MED-042, TS-MED-050, TS-MED-064 — allergy → greyed with "Allergy on file"; pregnancy → hidden: already as in CIF v7.2

## ECURA-293 [Ready to Work] — Recurrence at intake

### Recurrence rows are approved in CIF v7.2, with their care levels

- **modify** TS-RET-011 (patient / 04 Condition & Assessment) column H
  - old:
```
No stop mid-form; at Submit the standard In-Person Care Recommendation is shown without naming the trigger; no error page or code. CIF v7 recurrence rows are pending physician approval.
```
  - new:
```
No stop mid-form; at Submit the In-Person Care Recommendation is shown at the Urgent care today level (BV, 3rd visit in 12 months) without naming the trigger; no error page or code. The recurrence rows are physician-approved in CIF v7.2.
```
- **modify** TS-RET-009 (patient / 04 Condition & Assessment) column D
  - old:
```
Recurrence boundary for a configured threshold (test value: 3 visits in 12 months): 2 prior → proceeds; at 3 → redirect
```
  - new:
```
Recurrence boundary for UTI (3 or more in 12 months): 2 prior → proceeds; at 3 → red flag, referral at Submit
```
- **modify** TS-RET-009 (patient / 04 Condition & Assessment) column E
  - old:
```
UTI recurrence flag: "3 or more UTIs" in 12 months → Red (CIF v7); recurrence values are editable per condition
```
  - new:
```
UTI recurrence flag: "3 or more UTIs" in 12 months → Red Flag, Primary care provider within 1 to 3 days (CIF v7.2); recurrence values are editable per condition
```
- **modify** TS-RET-009 (patient / 04 Condition & Assessment) column H
  - old:
```
2 → proceeds; at threshold → recurrence explanation and in-person referral. Ecura's own prior visits set the minimum count and the patient's frequency answer is used on top of it (CIF v7).
```
  - new:
```
2 → proceeds; at threshold → the generic "Primary care provider within 1 to 3 days" referral at Submit, with no recurrence-specific text. Ecura's own prior visits set the minimum count and the patient's frequency answer is used on top of it (CIF v7).
```
- covered already: patient TS-RET-021, TS-RET-012, TS-RET-010, TS-RET-020 — Yellow recurrence continues; Red is not charged; window counting: unchanged

## ECURA-372 [Backlog] — Flags on the case

### Each red-flag answer shows its rule and care level; allergies are not a flag

- **modify** TS-CHT-015 (provider / 03 Patient Chart Review) column D
  - old:
```
Verify that each red-flag answer is highlighted red with the triggering rule, its urgency (ER, Urgent Care, PCP or Redirect) and the pre-written clinical note
```
  - new:
```
Verify that each red-flag answer is highlighted red with the triggering rule, its care level (Emergency room now, Urgent care today or Primary care provider within 1 to 3 days) and the pre-written clinical note
```
- **modify** TS-CHT-015 (provider / 03 Patient Chart Review) column E
  - old:
```
Triage-referred visits at ER, Urgent Care and PCP levels
```
  - new:
```
Triage-referred visits at the Emergency room now, Urgent care today and Primary care provider levels
```
- **modify** TS-CHT-015 (provider / 03 Patient Chart Review) column G
  - old:
```
Red flags: flank pain (Urgent Care); chest pain (ER); Period Delay pregnancy (PCP — or OB/midwife)
```
  - new:
```
Red flags: flank pain (Urgent care today); chest pain (Emergency room now); Period Delay pregnancy (Primary care provider within 1 to 3 days)
```
- **modify** TS-CHT-015 (provider / 03 Patient Chart Review) column H
  - old:
```
1. Each red-flag answer is highlighted red
2. Each shows the rule and urgency
3. The clinician note shown is the Clinical Notes text of that answer's CIF v7 row
```
  - new:
```
1. Each red-flag answer is highlighted red
2. Each shows the rule label and its care level; no Redirect level and no "or OB/midwife" text appears
3. The clinician note shown is the Clinical Notes text of that answer's CIF row
```
- **modify** TS-CHT-057 (provider / 03 Patient Chart Review) column H
  - old:
```
Sulfa is listed in dark purple on light purple with Bactrim DS as affected; the other case shows "No known drug allergies"; the patient never sees the flag.
```
  - new:
```
Sulfa is listed in dark purple on light purple with Bactrim DS as affected; the other case shows "No known drug allergies"; the allergy is listed for review and is not a flag: it greys the matching options for the patient ("Allergy on file").
```

## ECURA-383 [Backlog] — Physician referral: pregnancy

### For a pregnancy referral the Provider chooses PCP; no "or OB/midwife" text is added

- covered already: provider TS-VIS-012 — the Refer dialog offers ER, Urgent Care and PCP only, with no OB/GYN level; no provider scenario adds "or OB/midwife" to a physician referral

## ECURA-395 [Backlog] — Referral issued tab

### Intake referrals show the CIF v7.2 care level; there is no Redirect outcome

- **modify** TS-REF-027 (provider / 04 Rejection and Referral) column D
  - old:
```
Verify that a Redirect is recorded as the outcome "Redirected to [condition]" and is not listed as a referral
```
  - new:
```
Verify that there is no Redirect outcome: the Cold Sore Prevention hard stop that points to the Cold Sores visit is not listed as a referral
```
- **modify** TS-REF-027 (provider / 04 Rejection and Referral) column E
  - old:
```
A visit whose only red-flag outcome is a Redirect to another Ecura visit
```
  - new:
```
A Cold Sore Prevention patient was hard-stopped after asking for treatment of a current cold sore
```
- **modify** TS-REF-027 (provider / 04 Rejection and Referral) column F
  - old:
```
1. Submit a Period Delay visit that triggers only the Redirect outcome
2. As the physician, open Referral issued
3. Open the patient's Visit History and select the Referred filter
4. Read the visit outcome
```
  - new:
```
1. As the patient, answer "No, I would like treatment for my current cold sore" on Cold Sore Prevention and read the message
2. As the physician, open Referral issued
3. Open the patient's Visit History and select the Referred filter
4. Open the outcome filter and read the outcomes offered
```
- **modify** TS-REF-027 (provider / 04 Rejection and Referral) column G
  - old:
```
Patient: Hannah Okafor (synthetic), DOB 1994-06-21, female, currently in Ohio — Period Delay, combined pill answer (Redirect)
```
  - new:
```
Patient: Hannah Okafor (synthetic), DOB 1994-06-21, female, currently in Ohio, hannah.okafor@example.com, (614) 555-0129 — Cold Sore Prevention, active cold sore
```
- **modify** TS-REF-027 (provider / 04 Rejection and Referral) column H
  - old:
```
1. The visit is not listed in Referral issued
2. It is not shown under the Referred filter
3. Its outcome reads "Redirected to [condition]", naming the condition the patient is redirected to
```
  - new:
```
1. The patient sees the hard-stop message pointing to the Cold Sores visit
2. Nothing for this attempt is listed in Referral issued or under the Referred filter
3. No outcome reads "Redirected to [condition]" anywhere
```
- covered already: provider TS-QUE-041, TS-REF-001, TS-REF-011, TS-REF-016 — level of care shown on intake referrals; these scenarios use the short labels (Emergency, Urgent Care, PCP) and none adds "or OB/midwife"

## ECURA-398 [Backlog] — Contraindications on the case

### Every option hidden is not a hard stop: Red Flag with the label "no eligible treatment option"

- covered already: provider TS-CDS-044 (updated under ECURA-263), provider TS-RUL-039 (updated under ECURA-83) — covered there

## ECURA-422 [Backlog] — Emergency events on the visit

### The intake self-harm stop creates no visit, keeps only an audit entry and is not flagged in the queue

- **add** TS-MSG-121 (provider / 08 Messaging) after TS-MSG-085
  - A: TS-MSG-121
  - B: Emergency Events
  - C: Functional
  - D: Verify that the intake self-harm hard stop ("Yes" → 988 message) creates no visit, keeps only an audit entry and is not flagged or pinned in the queue
  - E: A patient answers "Yes" to the self-harm question on a Flight Anxiety intake; a second patient reports an emergency in messaging on an approved visit
  - F: 1. As the first patient, answer the self-harm question "Yes" and read the 988 message ⏎ 2. As the physician, check every queue tab, the top of the queue and the Patients list ⏎ 3. As the Super Admin, open the audit log for that time ⏎ 4. Compare with the second patient's visit
  - G: Intake stop: Daniel Brooks, DOB 1985-09-03, currently in Ohio, daniel.brooks@example.com — Flight Anxiety, 2026-12-07 10:20 ET. Messaging emergency: Priya Nair, DOB 1990-03-14, UTI visit — Side effects → trouble breathing, 2026-12-07 10:35 ET
  - H: 1. No visit exists for the intake stop: it is in no queue tab, has no "Emergency reported" badge and is not shown at the top of the queue ⏎ 2. The audit log holds one entry for the hard stop with its date and time ⏎ 3. The messaging emergency on the approved visit is still recorded on that visit and flagged at the top of the queue
  - I: P1
  - J: Partially Automatable
  - N: M2
- covered already: provider TS-MSG-020, TS-MSG-085, patient TS-MSG-044 — messaging emergency events and ER-level red flags on submitted visits are still recorded and flagged
- left unchanged: provider TS-MSG-088 and patient TS-MSG-045 (988 stop reached in messaging on an existing visit, "follow the confirmed rule") — the new AC line covers the intake self-harm question only

## ECURA-470 [Backlog] — Returning visit look-back

### Default window by condition type: episodic 12 months; refill = active prescription or ended within 3 months; one-time events always a New Visit

- **modify** TS-RET-024 (patient / 04 Condition & Assessment) column D
  - old:
```
Refill condition: the v7 Returning Visit questionnaire is used within 3 months after the last prescription ends, and the full CIF after that
```
  - new:
```
Refill-type condition: the CIF v7.2 Returning Visit questionnaire is used while an Ecura prescription for the condition is active or ended within the past 3 months, and the full CIF after that
```
- **modify** TS-RET-024 (patient / 04 Condition & Assessment) column E
  - old:
```
Two HTN patients whose last Ecura prescription ended 3 months − 1 day and 3 months + 1 day ago; neither at the refill limit
```
  - new:
```
A condition whose CIF v7.2 "Condition type" is Refill (not a Bridge Refill); three patients: Ecura prescription for it still active, ended 3 months − 1 day ago, ended 3 months + 1 day ago
```
- **modify** TS-RET-024 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Start an HTN refill for the patient whose prescription ended 3 months − 1 day ago
2. Start an HTN refill for the patient whose prescription ended 3 months + 1 day ago
```
  - new:
```
1. Start a visit for the condition as the patient with the active prescription
2. Start one as the patient whose prescription ended 3 months − 1 day ago
3. Start one as the patient whose prescription ended 3 months + 1 day ago
4. Check the bridge refill count of each patient
```
- **modify** TS-RET-024 (patient / 04 Condition & Assessment) column G
  - old:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily (and a clone with the later end date)
```
  - new:
```
Test date 2026-12-07. Nora Castillo, DOB 1984-01-19, currently in Florida, nora.castillo@example.com (prescription active until 2026-12-28); Clara Whitfield, DOB 1995-08-21, currently in Ohio, clara.whitfield@example.com (ended 2026-09-08); Rachel Kim, DOB 1990-05-27, currently in Ohio, rachel.kim@example.com (ended 2026-09-06)
```
- **modify** TS-RET-024 (patient / 04 Condition & Assessment) column H
  - old:
```
Inside 3 months → v7 Returning Visit questionnaire for hypertension; outside → full CIF.
```
  - new:
```
Active and ended 3 months − 1 day ago → CIF v7.2 Returning Visit questionnaire; ended 3 months + 1 day ago → full CIF. None of the three visits counts toward the bridge refill limit: a returning visit is not a Bridge Refill (Hypertension, Hyperlipidemia, Hypothyroidism).
```
- **add** TS-RET-025 (patient / 04 Condition & Assessment) after TS-RET-024
  - A: TS-RET-025
  - B: Recurrence & return visits
  - C: Functional
  - D: One-time event condition: a returning patient always gets the full New Visit questionnaire with the profile pre-filled, however recent the last visit
  - E: A condition whose CIF v7.2 "Condition type" is One-time; patient with an Ecura visit for it 2 weeks ago
  - F: 1. Start a new visit for the same condition ⏎ 2. Note which questionnaire is shown ⏎ 3. Check the pre-filled profile details
  - G: Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142; prior visit for the one-time condition on 2026-11-23, test date 2026-12-07
  - H: The full New Visit questionnaire is shown, not the Returning Visit questionnaire; date of birth and sex at birth come from the profile and allergies, medications and medical conditions are pre-filled for confirmation.
  - I: P2
  - J: Partially Automatable
  - N: M1
- covered already: patient TS-RET-016, TS-RET-017 (updated under ECURA-275), provider TS-CAT-012, TS-CAT-041, TS-CAT-049, TS-CAT-078 — episodic 12-month window and its boundary; the per-condition "Simplified return visit within … months" setting stays configurable

## ECURA-485 [Backlog] — Allergy review

### An allergy on file greys the matching options ("Allergy on file"); there is no Allergy Flag

- covered already: provider TS-CHT-057 (updated under ECURA-372), provider TS-FRM-004 (updated under ECURA-68), patient TS-MED-037, TS-MED-064, TS-MED-050 — Allergy Review section in purple stays; "Allergy flag" is removed from the outcome list; greyed options with "Allergy on file" are already covered
- covered already: patient TS-MED-053 (updated under ECURA-263) — allergies leaving no safe option → Red Flag, Primary care provider within 1 to 3 days
