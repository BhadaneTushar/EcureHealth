# Open Questions — Patient & Provider Portal test scenarios (2026-11-06)

Total **604**: Patient 320 · Provider 284.
Sources: the scenario runs (OQ-s1…s6 Patient, OQ-w1…w6 Provider) and the 2026-11-06 screen check against the live design (OQ-PA/PB/PC/PD Patient, OQ-VA/VB Provider).

**Update 2026-11-06 (Dr. Perez emails):** 19 Resolved · 42 Partly resolved — marked inline below. Decision log: outputs/user-stories-agent/2026-11-06-email-sync/email-decisions.md.
Some questions repeat across portals or sections (e.g. refill price, Staff permissions, review hours). They are kept separate so each one keeps the scenarios it blocks.

| Theme | Patient | Provider | Total |
|---|---|---|---|
| Design vs AC conflict | 61 | 17 | 78 |
| Roles & permissions | 1 | 32 | 33 |
| Pricing, payments & refunds | 38 | 23 | 61 |
| Clinical rules & CIF | 52 | 39 | 91 |
| Limits, timings & thresholds | 41 | 44 | 85 |
| Messages, wording & notifications | 50 | 25 | 75 |
| Accessibility & non-functional | 6 | 6 | 12 |
| Other | 71 | 98 | 169 |

## Patient Portal

### Design vs AC conflict (61)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-PA-01 | AC-EPIC-WEB-US-001.1 | Design conflict: the home page has no "What brings you in today?" search bar or suggestion chips and lists condition names under each category. Search ("Search a condition or symptom") exists only on Browse all conditions. Which is correct? | / and /conditions |
| 2 | OQ-PA-02 | AC-EPIC-WEB-US-001.2 | Design shows 8 categories including "Chronic Medication Refill" and no "Musculoskeletal & Joints". Confirm the category list. <br>**Partly resolved (E-1102-01):** "Chronic Medication Refill" is a category. Musculoskeletal & Joints is not addressed. | /, /conditions, /categories/* |
| 3 | OQ-PA-03 | AC-EPIC-WEB-US-001.4 | Design shows "All conditions 53" (AC sources say 45 / 50 / 51). Confirm the launch condition count. | /conditions |
| 4 | OQ-PA-04 | AC-EPIC-WEB-US-008.1 | Design conflict: Privacy, Terms, HIPAA Notice and Contact jump to in-page anchors (#privacy, #terms, #hipaa, #contact) instead of their own pages. | footer on /, /categories/*, /physician-credentials, /coming-soon |
| 5 | OQ-PA-06 | AC-EPIC-WEB-US-009.1 | Design conflict: the visit-type chooser shows two options (New visit, Work or school note). There is no Prescription Refill option; refills are reached through "See refill visits" and the Chronic Medication Refill category. Related to AC-EPIC-WEB-US-013.1. <br>**Resolved (E-1102-01):** Design is correct: no Prescription Refill option in the visit-type chooser; refills are reached through the Chronic Medication Refill category. | / "Get treatment now" |
| 6 | OQ-PA-07 | AC-EPIC-WEB-US-003.2 | Not yet in design: no public screen states that the visit fee excludes medication cost paid at the pharmacy. | all public pages |
| 7 | OQ-PA-08 | AC-EPIC-ELIG-US-001.1 | Design conflict: the acne eligibility step asks "What was your biological sex assigned at birth?". The AC asks sex only for UTI, yeast infection, BV and ED. | /visit/acne step 1 |
| 8 | OQ-PA-09 | AC-EPIC-ELIG-US-006.3 | Design states review hours of 7am–1am ET, 7 days a week, and shows the outside-hours warning on the eligibility step. Confirm the hours (BVA basis) and where the warning appears. <br>**Partly resolved (E-1028-04, E-1102-03):** Hours confirmed; Dr. Perez wants a warning when a patient starts the questionnaire after hours (exact placement still open). | /visit/<condition> step 1, / FAQ |
| 9 | OQ-PA-10 | AC-EPIC-ELIG-US-002.2 | Design conflict: the under-18 stop message omits the advice to see a pediatrician or primary care physician. | /visit/uti stop (under 18) |
| 10 | OQ-PA-11 | AC-EPIC-REF-US-001.1 | Not yet in design: the stop screen gives no type of care to seek, and offers "Change my answer" (see AC-EPIC-ELIG-US-002.4 clarification). | /visit/<condition> stop screen |
| 11 | OQ-PA-14 | AC-EPIC-WEB-US-011.2 | Design shows "Licensed in 48 states and Washington, DC", licence expiry dates, Active / Launch-state badges and an All / Launch states filter. Confirm what is shown (the AC already asks this). | /physician-credentials |
| 12 | OQ-PA-15 | AC-EPIC-WEB-US-010.3 | "Which states are you available in?" opens no answer in the design. <br>**Partly resolved (E-1028-06):** Answer text supplied: "Ecura Health plans to offer care in California, Connecticut, Florida, Pennsylvania, Illinois, Iowa, Maine, Michigan, North Carolina, and Wisconsin, with additional states to follow as we expand." | / FAQ |
| 13 | OQ-PA-16 | AC-EPIC-WEB-US-010.1 | The design steps are: complete intake (3–5 min, "no account needed"), physician reviews, sent to pharmacy. "Pay only if approved" is a label, not a step. Confirm the step list. | / How it works |
| 14 | OQ-PA-18 | AC-EPIC-WEB-US-006.2 | Not yet in design: condition pages have no separate "typical symptoms" block. | /conditions/uti, /conditions/acne |
| 15 | OQ-PB-01 | AC-EPIC-AUTH-US-005.3 | Design vs AC conflict: Sign-in & security says "Two-factor authentication · Optional. We text a 6-digit code each time you sign in."; AC says 2FA is mandatory with no setting to turn it off. Which is right? (The design also implies SMS as the method — confirm.) | /portal/account#security |
| 16 | OQ-PB-02 | AC-EPIC-AUTH-US-005.3 | Not yet in design: returning sign-in goes straight to the portal ("Welcome back, Sarah") with no two-factor code step. | /sign-in?returning=1 |
| 17 | OQ-PB-03 | AC-EPIC-AUTH-US-005.1, AC-EPIC-AUTH-US-006.1 | Not yet in design: no "Forgot password" link, reset-request or set-new-password screens were found. | /sign-in |
| 18 | OQ-PB-04 | AC-EPIC-AUTH-US-005.1 | The design prototype signs in on an empty email/password submit; the AC and TS-AUTH-006 expect refusal. Confirm the build validates. | /sign-in?returning=1 |
| 19 | OQ-PB-05 | AC-EPIC-WEB-US-004.2, AC-EPIC-WEB-US-004.3 | The design prototype accepts a wrong/empty activation code and a weak/short password (no "That code isn't right…" or password-rule message). Confirm the build validates. | /sign-in |
| 20 | OQ-PB-06 | AC-EPIC-WEB-US-004.4 | Design vs AC conflict: after activation the design shows "Picking up where you left off · Your answers were saved." and opens the ID step; the questionnaire appears to be answered before the account exists (sign-in side panel "UTI visit · Question 3 of 6"). The AC says the questionnaire opens in the portal after activation. | /sign-in → /portal/visit |
| 21 | OQ-PB-07 | AC-EPIC-AUTH-US-007.2 | Design vs AC conflict: email is edited directly in the profile dialog with "Save changes"; there is no verification-code step for the new email. | /portal/account (Edit personal information) |
| 22 | OQ-PB-08 | AC-EPIC-AUTH-US-007.1 | The design lets the patient edit Sex assigned at birth (Female/Male), legal name and DOB in one dialog; AC-007.1.3 leaves sex editing open — confirm. | /portal/account (Edit personal information) |
| 23 | OQ-PB-09 | AC-EPIC-FUL-US-008.2 | Design vs AC: one "Home address" line plus City, State, ZIP; no separate optional Apartment field. | /portal/account (Edit personal information) |
| 24 | OQ-PB-10 | AC-EPIC-FUL-US-008.1 | Not yet in design: no home-address step in the first-visit flow (ID → pharmacy → note → payment). | visit flow (idstep / qwalks) |
| 25 | OQ-PB-11 | AC-EPIC-FUL-US-001.3 | Design vs AC: search offers device location or ZIP only; no pharmacy-name or street-address search. The result list/map and distance were not captured. | visit pharmacy step |
| 26 | OQ-PB-12 | AC-EPIC-FUL-US-001.4 | The design disables Continue until a pharmacy is chosen; the AC says Continue is blocked with "Choose a pharmacy for your prescription." Disabled button or message? | visit pharmacy step |
| 27 | OQ-PB-13 | AC-EPIC-FUL-US-003.1 | Not yet in design: the "Save as my preferred pharmacy" option is missing from the visit pharmacy step (Account › Pharmacy › Change exists). | visit pharmacy step |
| 28 | OQ-PB-14 | AC-EPIC-FUL-US-001.3 | ZIP search validation ("Enter a 5-digit ZIP code") is design-only; confirm the rule and text. | visit pharmacy step |
| 29 | OQ-PB-15 | AC-EPIC-FUL-US-005.1, AC-EPIC-FUL-US-005.2, AC-EPIC-FUL-US-005.3 | Not yet in design: no consent step ("Please confirm before submitting", the five statements, legal consent links, optional SMS consent) in the visit flow questionnaire → pharmacy → note → payment → submitted. | visit flow (qwalks acne/htn/uti) |
| 30 | OQ-PB-16 | AC-EPIC-FUL-US-006.1, AC-EPIC-FUL-US-006.2 | Not yet in design: no review screen before submit; the payment step ("Pay for your visit · Paying sends your visit to your physician") submits the visit. <br>**Partly resolved (E-1028-10):** Payment + final submission sends the visit to the physician (matches design); whether a separate review screen is needed is still open. | visit flow (payment step) |
| 31 | OQ-PB-17 | AC-EPIC-FUL-US-005.4 | The design shows consent records with month/year only ("Signed September 2025"), with no document version or time; records: Telemedicine consent, HIPAA Privacy Notice, Asynchronous care disclosure, SMS opt-in. | /portal/account#consents |
| 32 | OQ-PB-18 | AC-EPIC-FUL-US-006.1 | The design shows "Work note +$15.00" (School note shows no price); no AC states the add-on price. Confirm the price(s) and the total shown. | visit flow (note step) |
| 33 | OQ-PB-19 | AC-EPIC-MED-US-004.3 | Not yet in design: the returning-patient line "(For returning patients: Please review and update…)" is not shown; current medications are pre-filled. | visit flow (Drug allergies / Current medications) |
| 34 | OQ-PB-22 | AC-EPIC-MED-US-005.1 | After a Macrobid allergy was declared, both Macrobid forms were still listed; the greyed state, the "Not available: …" reason and the "N options are unavailable" summary were not seen. Confirm the gray-out is designed. <br>**Partly resolved (E-1106-02):** Grey-out is intended for allergies, with the label "Allergy on file" (and "Caused side effects before"). Design must add it. | visit flow (Treatment preference) |
| 35 | OQ-PB-25 | AC-EPIC-IDV-US-001.2 | The design offers "Using a passport? It has no back, skip this photo" for ID back; the AC requires ID back (the ID-back requirement itself is open). Confirm the passport rule. | visit flow (Verify your identity) |
| 36 | OQ-PB-26 | AC-EPIC-IDV-US-001.2 | The design shows Selfie "After your ID · Locked" until the ID photos are added; confirm this ordering rule. | visit flow (Verify your identity) |
| 37 | OQ-PC-02 | AC-EPIC-INTAKE-US-001.2 | Confirm "None of the above" clears other choices on multi-select questions (AC item 4 is open); the design behaviour could not be confirmed from the walk. | /portal?new-visit=uti |
| 38 | OQ-PC-03 | AC-EPIC-INTAKE-US-001.2 | The design accepts "No known drug allergies" / "No current medications" ticked together with a typed allergy or medication. Should the combination be blocked? <br>**Partly resolved (E-1102-08):** NKDA + typed allergy must be blocked; the "No current medications" combination is not addressed. | /portal?new-visit=uti, acne, htn-refill |
| 39 | OQ-PC-04 | AC-EPIC-INTAKE-US-006.2, AC-EPIC-INTAKE-US-009.2, AC-EPIC-INTAKE-US-001.3 | Design vs AC conflict: mid-form stop screens ("In-person visit required" when HTN is not diagnosed; "In-person evaluation recommended" on Worsening) offer "Change my answer". AC 009.2 says Worsening ends the request. May the patient change the answer and continue? | /portal?new-visit=htn-refill; worknote |
| 40 | OQ-PC-05 | AC-EPIC-INTAKE-US-009.3 | Design vs AC conflict: the design uses "First day / Last day of absence" (inclusive) and disables Continue when both are the same day; the AC uses a return date with the message "Return date must be after the start date." Is a one-day note allowed, and which wording applies? | /portal?new-visit=worknote step 6 |
| 41 | OQ-PC-06 | AC-EPIC-INTAKE-US-011.2 | Design vs AC conflict: the add-on note calendar accepted a first day of absence four weeks ahead (Dec 4 on Nov 6). What are the latest allowed first and last days? | /portal?new-visit=uti, add-on note step |
| 42 | OQ-PC-07 | AC-EPIC-INTAKE-US-007.3, AC-EPIC-INTAKE-US-007.2 | Design vs AC conflict: label photos are "Strongly recommended" (optional), with "JPG or PNG · Max 10 MB"; the AC says all three are required. Design slot labels: Patient name on label / Dose and directions / Last refill date — confirm. <br>**Partly resolved (E-1029-03):** Slot labels match the client example; required vs "Strongly recommended" still open. | /portal?new-visit=htn-refill step 3 |
| 43 | OQ-PC-08 | AC-EPIC-FUL-US-007.1, AC-EPIC-FUL-US-007.2, AC-EPIC-FUL-US-007.3 | Design vs AC conflict: Facial Acne shows 2 photo slots ("Affected area", "Close-up") inside the questionnaire, before submit; the AC/CIF say 3 slots (front, right 90°, left 90°) and a step after screening. File hint "JPEG, PNG or HEIC · Max 10 MB · At least 1080 px" — confirm the rules. | /portal?new-visit=acne step 7 |
| 44 | OQ-PC-09 | AC-EPIC-INTAKE-US-016.2 | The design offers 30-day and 90-day supply only; the Refill CIF offers 30, 60 and 90. Which options apply, and is 90 days conditional on a BMP? <br>**Partly resolved (E-1029-04):** 90 days is conditional on a BMP upload; 30/60 base options still open. | /portal?new-visit=htn-refill step 22 |
| 45 | OQ-PC-10 | AC-EPIC-INTAKE-US-015.1 | The design shows the HTN symptoms as one checklist with "None of the above"; the AC says a Yes/No answer per symptom. Confirm the format. | /portal?new-visit=htn-refill step 7 |
| 46 | OQ-PC-11 | AC-EPIC-INTAKE-US-016.1, AC-EPIC-INTAKE-US-008.2 | The design asks questions that are in no AC: pregnancy (HTN); "Any allergies changed or updated since your last visit?"; "Do you monitor your blood pressure at home regularly?"; "In the past 3 months, have most of your home readings been below 130/80?"; "Have you seen your primary care provider or cardiologist in the past 12 months?"; "Date of last in-person visit for blood pressure management". Add them to the AC, or remove them from the design? | /portal?new-visit=htn-refill steps 10, 14, 18–21 |
| 47 | OQ-PC-12 | AC-EPIC-INTAKE-US-008.2 | The design asks "Have you had a basic metabolic panel (BMP) in the past 12 months?" (Yes / No / Not sure) with an optional upload, instead of the BMP date. Which applies? | /portal?new-visit=htn-refill steps 8–9 |
| 48 | OQ-PC-13 | AC-EPIC-INTAKE-US-006.3 | The design uses radio lists for frequency and adds "How many tablets per dose?" (½–2); the AC says dropdowns for medication, dose and frequency. Confirm the fields and control type. | /portal?new-visit=htn-refill step 3 |
| 49 | OQ-PC-14 | AC-EPIC-INTAKE-US-003.1 | No mid-questionnaire emergency (911) screen appeared in any walk; "Feeling very unwell, confused, or faint" led to the In-Person Care Recommendation (Urgent Care) with a "Having a medical emergency?" block. Discussion Point 4 is still open. | /portal?new-visit=uti (walk "last") |
| 50 | OQ-PC-15 | AC-EPIC-REF-US-003.2 | The "Condition" row on the recommendation shows a generic sentence ("Based on the information you provided…") instead of the condition name. Confirm the condition is named, as the AC requires. | /portal?new-visit=uti In-Person Care Recommendation |
| 51 | OQ-PD-01 | AC-EPIC-PORTAL-US-001.1 | Design vs AC conflict: the design shows visit outcomes 'Treated', 'Not treated', 'Submitted', 'Referred' and a separate 'Payment failed' status; the AC list is Submitted, Under review, Clarification requested, Approved, Referred, Not approved, Closed – No Patient Response. Which patient-facing labels are final, and how does an approved visit with a failed payment appear? | /portal/visits, /portal (home), /portal/payments |
| 52 | OQ-PD-02 | AC-EPIC-INTAKE-US-018.3 | Design vs AC conflict on the note fee: the visit chooser shows 'Work or school note $39.99' (standalone visit) while visit EH-20261020-0388 and its receipt show a 'Work/school note $15.00' add-on. Which pricing applies, and is the note both a standalone visit type and an add-on? | /portal?new-visit=1, /portal/payments receipt |
| 53 | OQ-PD-03 | AC-EPIC-PORTAL-US-006.1 | Design vs AC conflict: AC says the portal New visit opens new visit and refill options; the design chooser offers 'New visit' and 'Work or school note', with refill reached through the 'Chronic Medication Refill' category. Is that acceptable as the refill option? | /portal?new-visit=1 |
| 54 | OQ-PD-04 | AC-EPIC-REF-US-004.2 | Design inconsistency: the Visits list shows 'In-person care · Primary care' while the recommendation shows 'Recommended level of care: Urgent Care'. AC levels are Urgent Care or Emergency only; should 'Primary care' appear at all? | /portal/visits (EH-20261101-0274) |
| 55 | OQ-PD-07 | AC-EPIC-MSG-US-009.4 | Design vs AC conflict: AC names the onward options 'Start a new visit' and 'This did not answer my question'; the design shows a 'Reopen' button with reasons 'The answer doesn't match my situation', 'I still have the same problem', 'I need my physician to look at this', 'I have a new problem' (marked as prototype labels pending MSG-05). Confirm the button label and the four reasons. | /portal/messages?thread=th-1 |
| 56 | OQ-PD-08 | AC-EPIC-MSG-US-007.3, AC-EPIC-MSG-US-009.4 | Design vs AC conflict: the New message visit picker lists visits from Sep 2025 and a referred visit, and a Sep 2025 resolved thread can be reopened, although messaging and reopening are limited to the visit's 7-day window. Confirm that closed-window, referred and not-approved visits are excluded. | /portal/messages?new=1, /portal/messages?thread=th-1 |
| 57 | OQ-PD-09 | AC-EPIC-INTAKE-US-018.2 | The design lets the patient choose 'General note' or 'Clinical note' at the start of a note visit. Confirm the patient (not the Physician) picks the format (dev feedback question on EPIC-INTAKE-US-018). | /portal?new-visit=1 → Work or school note |
| 58 | OQ-PD-10 | AC-EPIC-NOTIF-US-006.2 | The captured Notifications section shows the descriptions of text and email updates but no visible on/off controls were recorded. Confirm the section has the on/off switches the AC requires. | /portal/account#notifications |
| 59 | OQ-PD-11 | AC-EPIC-PAY-US-007.2 | The design shows no receipt action for $0 entries (referred, not charged). Confirms one option of the open AC question (receipt for $0 visits) — please confirm. | /portal/payments |
| 60 | OQ-PD-12 | AC-EPIC-PORTAL-US-012.1 | Tracker steps in the design read Submitted → Under review → Decision → Prescription sent; the AC says '… → prescription received'. Which last step label applies? | /portal (home) visit tracker |
| 61 | OQ-PD-13 | AC-EPIC-CLAR-US-001.2 | Design vs AC conflict: AC says the patient types a reply to each question; the design offers fixed choices (Yes / No / I'm not sure; 'The name and dose are correct' …) with an optional 'Add a detail', and free text only on some questions. Are physician questions structured choices, free text, or both? | clarification stepper |

### Roles & permissions (1)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-s2-26 | AUTH-016.3 | How does a patient re-reach the code screen? How is a wrong email corrected? Can Staff resend? | AC .3 entirely (Open) |

### Pricing, payments & refunds (38)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-s1-05 | AC-EPIC-WEB-US-003.3, AC-EPIC-WEB-US-013.2 | Refill visit price ($49.99 vs $39.99), note add-on price, bridge supply length (30/60/90), whether exclusions show per condition or on the section. <br>**Partly resolved (E-1029-02, E-1029-04):** Refill price $39.99; 90-day supply only with a BMP upload. Note add-on price and exclusion placement still open. | TS-WEB-019, TS-WEB-034 |
| 2 | OQ-s1-29 | AC-EPIC-ELIG-US-006.4 | Where the card is captured (MOM 11-02 O3); does the fee shown change by visit type? | TS-ELIG-050 |
| 3 | OQ-s2-24 | FUL-008.1/.3, AUTH-015.2 | Where does the address step sit ("after verified")? Do returning patients skip or confirm it? Address at account creation (SRS) or before payment (29-Oct)? | TS-FUL-019; returning-patient scenario |
| 4 | OQ-s3-11 | AC-EPIC-INTAKE-US-013.3 | Exact step order after screening (address, consents, card) | TS-INTAKE-026 |
| 5 | OQ-s3-45 | AC-EPIC-INTAKE-US-011.1 | Add-on note price | TS-INTAKE-106 |
| 6 | OQ-s3-47 | AC-EPIC-INTAKE-US-011.3, AC-EPIC-INTAKE-US-020.2 | When is the note charged; charged if the note is declined but the Rx approved? | TS-INTAKE-110 |
| 7 | OQ-s4-24 | AC-EPIC-FUL-US-005.1 | Consent step placement (before questionnaire submit / before payment / before submit visit) <br>**Resolved (E-1028-10):** Consent comes with the questions, before "Submit questionnaire"; payment and final submission follow only if screening passes. | Expected result of TS-FUL-036 |
| 8 | OQ-s4-27 | AC-EPIC-FUL-US-006.1 | Work or school note add-on price | Expected result of TS-FUL-050 |
| 9 | OQ-s4-28 | AC-EPIC-FUL-US-006.1 | Refill visit price ($49.99 vs $39.99) <br>**Resolved (E-1029-02):** Refill bridge price is $39.99. | Expected result of TS-FUL-051 |
| 10 | OQ-s4-29 | AC-EPIC-FUL-US-006.1 | Can the patient go back from review to change pharmacy/card; final screen order (11-02 O3) | Expected result of TS-FUL-053 |
| 11 | OQ-s5-03 | AC-EPIC-PORTAL-US-001.3 | Full list of timeline events (pharmacy change, payment failed, refund requested?). | Timeline completeness |
| 12 | OQ-s5-21 | AC-EPIC-PORTAL-US-006.2 | Exact fields reused vs re-confirmed on a new visit (allergies, meds, pharmacy, card, ID). | TS-PORTAL-069 classes |
| 13 | OQ-s5-32 | AC-EPIC-INTAKE-US-018.3 | When is the note fee charged, and is it charged if the visit is not approved? | Payment scenarios |
| 14 | OQ-s5-33 | AC-EPIC-INTAKE-US-018.3 | Note add-on fee (unset; prototype $39.99 standalone). | TS-PORTAL-033 total value |
| 15 | OQ-s5-37 | AC-EPIC-PORTAL-US-012.2 | Card display format (last 4, brand, expiry?); which active visit is shown first when there are several? | TS-PORTAL-103 / ordering |
| 16 | OQ-s6-01 | PAY-005.1, PAY-009.1 | Card validation messages and which checks run client-side vs at the processor | Expected text in TS-PAY-004, 1030 |
| 17 | OQ-s6-02 | PAY-005.1.5 | Authorization hold (PaymentIntent requires_capture) or a saved card with no hold? | No-hold assertion in TS-PAY-001 |
| 18 | OQ-s6-03 | PAY-005.1, PAY-009.1 | Card storage approach (processor tokenisation; PCI scope) | Depth of TS-PAY-007 |
| 19 | OQ-s6-04 | PAY-005.2.5 | Payment vendor (Stripe pending) <br>**Resolved (E-1102-14):** Payment vendor is Stripe (fallback Square). No PHI in any Stripe field. | Test cards, decline simulation |
| 20 | OQ-s6-05 | PAY-005.2.6, NOTIF-003.1.5 | Refill price $49.99 vs $39.99; amount for a note add-on visit <br>**Partly resolved (E-1029-02):** Refill price $39.99; note add-on amount still open. | TS-PAY-014, TS-NOTIF-018 |
| 21 | OQ-s6-06 | PAY-007.2.4 | May the Payments list/search show the condition and medication (DP 60)? | List-content scenario |
| 22 | OQ-s6-07 | PAY-007.1.4 | Which fields the payment search matches | TS-PAY-020 terms |
| 23 | OQ-s6-08 | PAY-007.2.5 | Receipt for $0 visits or history entry only | TS-PAY-026 |
| 24 | OQ-s6-09 | PAY-009.1 | Behaviour when the same card is added twice | TS-PAY-031 |
| 25 | OQ-s6-10 | PAY-009.3.4 | Confirm wording "This card is used for an open visit. Add another card first." | TS-PAY-035 text |
| 26 | OQ-s6-11 | PAY-009.3.2 | Deleting a card linked to an open visit when another card exists: allowed? Which card is then charged? | TS-PAY-036 |
| 27 | OQ-s6-12 | PAY-009.3.3 | Which card becomes default when the default is deleted | TS-PAY-037 |
| 28 | OQ-s6-14 | PAY-010.2.2 | Is the physician notified when the patient only adds a new card? | TS-PAY-044 |
| 29 | OQ-s6-15 | PAY-010.2.5 | How long a failed-payment visit stays open, and its status meanwhile | TS-PAY-048 |
| 30 | OQ-s6-16 | PAY-011.1.5 | Other qualifying refund reasons | TS-PAY-051 list |
| 31 | OQ-s6-18 | PAY-011.2.2 | 48 h start point (approval?), inclusive at 48:00? Duplicate-visit refunds also limited? | TS-PAY-053 |
| 32 | OQ-s6-19 | PAY-011 | Second refund request on the same visit | TS-PAY-058 |
| 33 | OQ-s6-21 | NOTIF-002.1.2, NOTIF-005.3.3 | Wording of the Rx-changed and card-charged SMS; does the changed-medication notice say "changed" or only "log in"? | TS-NOTIF-005, 1006, 1027 |
| 34 | OQ-s6-23 | NOTIF-002.1.4 | Do expiring-soon, payment failed, message reply and refund outcome send SMS? | TS-NOTIF-011 |
| 35 | OQ-s6-33 | All UI stories | Accessibility target (WCAG level, keyboard and label requirements) for the payment, cards and settings screens: none stated, so no accessibility scenario was asserted | Accessibility coverage |
| 36 | OQ-s6-35 | PAY-005.1.4 | Card capture point and screen order (before questionnaire submit vs before the waiting screen) <br>**Resolved (E-1028-10, E-1102-02):** Card is captured after questionnaire submit and screening, before the final submission; the card is charged automatically on approval. | Step order in TS-PAY-001 |
| 37 | OQ-PA-19 | AC-EPIC-WEB-US-003.1 | Condition pages say "$0 — Also if referred or expired". Confirm that the website should state $0 for referred and expired visits. | /conditions/* |
| 38 | OQ-PD-05 | AC-EPIC-PAY-US-010.1 | A prescription held by a failed payment is labelled 'Waiting for approval' although the physician already approved the visit. What label should the patient see for a held prescription? | /portal (home), /portal/prescriptions |

### Clinical rules & CIF (52)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-s1-01 | AC-EPIC-WEB-US-001.1 | Does search match medication names and symptoms? Partial/case-insensitive matching? Which chips are shown? | TS-WEB-003, TS-WEB-005, TS-WEB-004 |
| 2 | OQ-s1-04 | AC-EPIC-WEB-US-003.2 | Exact medication-cost wording. | TS-WEB-016 |
| 3 | OQ-s1-19 | AC-EPIC-WEB-US-009.2 | New name for "Prescription Refill" (A27). <br>**Resolved (E-1102-01):** No separate refill option or section; refills sit in the condition list as the "Chronic Medication Refill" category, treated like a condition. | None (AC Open) |
| 4 | OQ-s1-26 | AC-EPIC-WEB-US-006.2 | Source of "who it is for" text (CIF scope) and review-time wording. | TS-WEB-036 |
| 5 | OQ-s2-21 | FUL-001.4 | Is a pharmacy in another state flagged or blocked? | Pharmacy-state DT |
| 6 | OQ-s3-01 | AC-EPIC-INTAKE-US-001.1 | Which CIF version is loaded at launch, and is the version stored on the visit? | Expected content of TS-INTAKE-001 |
| 7 | OQ-s3-04 | AC-EPIC-INTAKE-US-001.3 | Does any CIF "Hard Stop" answer end the questionnaire mid-form? | TS-INTAKE-009 |
| 8 | OQ-s3-05 | AC-EPIC-INTAKE-US-001.4 | Does an earlier visit keep its own allergy/medication snapshot after a later update? | TS-INTAKE-012 |
| 9 | OQ-s3-06 | AC-EPIC-INTAKE-US-001.2 | Free-text length limits (allergies, medications, supplements) | BVA on free text |
| 10 | OQ-s3-08 | AC-EPIC-INTAKE-US-003.1 | Is a mid-questionnaire 911 screen wanted, and for which answers per condition (incl. HTN chest pain, HLD dark urine)? | TS-INTAKE-018–423, 457, 472 |
| 11 | OQ-s3-09 | AC-EPIC-INTAKE-US-003.2 | Emergency screen wording | TS-INTAKE-018 |
| 12 | OQ-s3-10 | AC-EPIC-INTAKE-US-003.3 | Does the visit end at the emergency screen or continue to the In-Person Care Recommendation? | TS-INTAKE-021 |
| 13 | OQ-s3-18 | AC-EPIC-INTAKE-US-006.3 | Do dropdowns replace the Refill CIF free text? Is "Other (not listed)" kept? | TS-INTAKE-042 |
| 14 | OQ-s3-19 | AC-EPIC-INTAKE-US-007.1 | Label photo slot labels per refill condition <br>**Partly resolved (E-1029-03):** Example slot labels: patient name on label; dose and directions; last refill. Per-condition labels not stated. | TS-INTAKE-047 |
| 15 | OQ-s3-20 | AC-EPIC-INTAKE-US-007.3 | Are all three label photos required? <br>**Partly resolved (E-1029-03):** Multiple label images with guided slots (1 name on label, 2 dose/directions, 3 last refill — "an example"); required vs optional not stated. | TS-INTAKE-049 |
| 16 | OQ-s3-22 | AC-EPIC-INTAKE-US-008.1 | A second reading under 1 minute: blocked or flagged? Message? | TS-INTAKE-055 |
| 17 | OQ-s3-24 | AC-EPIC-INTAKE-US-008.3 | Is exactly 12 months overdue? Is the "one refill cycle" a system limit? | TS-INTAKE-063 |
| 18 | OQ-s3-26 | AC-EPIC-INTAKE-US-014.2 | Off-medication and last-fill thresholds | TS-INTAKE-068 |
| 19 | OQ-s3-27 | AC-EPIC-INTAKE-US-015.2 | Thyroid palpitations: red (CIF) or yellow (SRS)? | TS-INTAKE-072 |
| 20 | OQ-s3-36 | AC-EPIC-FUL-US-007.1, .2 | Photo step before or after screening; PRD photo conditions without CIF photo questions | TS-FUL-026, 403 |
| 21 | OQ-s3-38 | AC-EPIC-REF-US-003.3 | Final levels of care; level for unlisted flags; non-urgent exclusions <br>**Partly resolved (E-1106-11):** CIF v7 has a referral-urgency column per answer; final level names still to be read from v7. | TS-REF-014 |
| 22 | OQ-s3-46 | AC-EPIC-INTAKE-US-011.2 | Do the General/Clinical format and template apply to add-on notes? | TS-INTAKE-108 |
| 23 | OQ-s3-48 | AC-EPIC-INTAKE-US-011.1 | Is the note question asked on return and refill visits? | TS-INTAKE-111 |
| 24 | OQ-s3-50 | AC-EPIC-RET-US-001.3 | Refill limit enforced by the system, the Physician (C3 template), or both? | Open AC |
| 25 | OQ-s3-51 | AC-EPIC-REF-US-003.4 | Can a Physician approve a red-flag visit after a "genuine mistake" message? | No scenario until decided |
| 26 | OQ-s3-52 | all (Enterprise NFR) | Accessibility criteria (keyboard, labels, screen reader, WCAG level) for the questionnaire and uploads | Accessibility dimension |
| 27 | OQ-s4-01 | AC-EPIC-MED-US-002.1 | What happens when "I'd like to choose my medication" is picked but no option is selected (block + message?) | Expected result of TS-MED-004 |
| 28 | OQ-s4-02 | AC-EPIC-MED-US-002.2 | Display rule for a CIF medication with no NDC or discontinued in ScriptSure (11-02 O12) | Expected result of TS-MED-010 |
| 29 | OQ-s4-07 | AC-EPIC-MED-US-003.2 | Source of side-effect and "when to seek care" text per medication <br>**Resolved (E-1106-07):** Source is the Medication Master List v7 / CIF v7 "Medication information": how to take it, common side effects, important precautions, when to stop and seek care, for all 252 options. | Expected result of TS-MED-021 |
| 30 | OQ-s4-09 | AC-EPIC-MED-US-004.1 | Allergy prompt and validation message wording (SRS only) | Expected result of TS-MED-026 |
| 31 | OQ-s4-10 | AC-EPIC-MED-US-004.1 | Exclusivity of "No known drug allergies" vs. a declared allergy <br>**Resolved (E-1102-08):** "No known drug allergies" is not preselected and is mutually exclusive with all reported allergies. | Expected result of TS-MED-027 |
| 32 | OQ-s4-11 | AC-EPIC-MED-US-004.1 | Max length and duplicate handling for typed "other" allergy | Expected result of TS-MED-028 |
| 33 | OQ-s4-12 | AC-EPIC-MED-US-004.2 | Is the current-medications question required (empty answer)? | Expected result of TS-MED-031 |
| 34 | OQ-s4-15 | AC-EPIC-MED-US-005.2 | Per-condition pregnancy gray-out list (being added to CIF) <br>**Resolved (E-1106-02):** Per-condition pregnancy rules are the HIDES rules listed under each question in CIF v7. | Expected result of TS-MED-039 |
| 35 | OQ-s4-16 | AC-EPIC-MED-US-005.2 | Does pregnancy gray out (Req Summary, 11-02) or red-flag (SRS, prototypes)? <br>**Resolved (E-1106-02):** Neither grey-out nor red flag: pregnancy-unsafe options are HIDDEN (medical-safety rule). | Expected result of TS-MED-039 |
| 36 | OQ-s4-17 | AC-EPIC-MED-US-005.1 | Reason text when allergy and pregnancy both rule out the same option <br>**Partly resolved (E-1106-02):** Pregnancy hides the option, so no grey reason applies when both trigger (inferred — confirm). | Expected result of TS-MED-042 |
| 37 | OQ-s4-19 | AC-EPIC-MED-US-005.3 | Gray out vs. hide for Flight Anxiety propranolol / Vaginal Dryness flags <br>**Resolved (E-1106-02):** Health-condition / medical-safety flags hide the option (propranolol, Vaginal Dryness flags → hidden). | Expected result of TS-MED-045 |
| 38 | OQ-s4-22 | EPIC-MED-US-008 | Is a visit/draft record retained when no option is safe (hard stop vs. red flag)? Is it a hard stop? <br>**Partly resolved (E-1106-02):** No safe option → message and the patient cannot submit. Draft retention still open. | Expected result of TS-MED-054 |
| 39 | OQ-s4-40 | AC-EPIC-MSG-US-010.3 | Is the 988 self-harm stop logged and flagged like 911? | Expected result of TS-MSG-045 |
| 40 | OQ-s4-41 | EPIC-MSG-US-019 | Routing/reply for "Update my medications"; does it update the profile list (no AC written)? | Expected result of TS-MSG-048 |
| 41 | OQ-s5-01 | AC-EPIC-PORTAL-US-001.1 | One patient-facing label for the 72 h closure ("Closed – No Patient Response" vs B7 "Visit expired"), and can an unreviewed visit also expire (DP 53)? | Label asserted in TS-PORTAL-004 / TS-CLAR-012; unreviewed expiry has no scenario |
| 42 | OQ-s5-06 | AC-EPIC-PORTAL-US-008.3 | Which medication details the confirmation shows; state the selection is a preference. | TS-PORTAL-030 detail level |
| 43 | OQ-s5-08 | AC-EPIC-PORTAL-US-003.1 | Visit type values (Acute / Refill / "New visit" / Work-School Note). <br>**Partly resolved (E-1102-01):** Refill is treated like a condition (category); the visit-type label values are still open. | EP of visit type |
| 44 | OQ-s5-20 | AC-EPIC-REF-US-004.3 | Levels other than Urgent Care / Emergency (e.g. OB/GYN)? <br>**Partly resolved (E-1106-11):** Levels come from the CIF v7 referral-urgency column. | Level-of-care EP |
| 45 | OQ-s5-24 | AC-EPIC-PORTAL-US-007.3 | May a "Start a refill visit" link appear on Prescriptions? <br>**Partly resolved (E-1102-01):** No separate refill section in the patient portal; whether Prescriptions may link to a refill visit is still open. | TS-PORTAL-072 expectation |
| 46 | OQ-s5-35 | EPIC-INTAKE-US-018 (dev feedback) | Who picks Clinical vs General: patient or Physician? | Precondition for TS-INTAKE-124 / TS-INTAKE-126 |
| 47 | OQ-s6-27 | NOTIF-003.2 | May emails name condition/medication/pharmacy (B-templates vs SRS DP 55)? | TS-NOTIF-023 |
| 48 | OQ-PB-20 | AC-EPIC-MED-US-002.4 | The acknowledgement "I understand my physician may change the medication…" was not visible in the captured treatment step; Submit questionnaire stayed disabled after a medication was chosen. Confirm the acknowledgement control and wording. <br>**Partly resolved (E-1106-06):** Consent statement wording supplied (see OQ-s4-05); visibility/Submit defect still to be retested. | visit flow (Treatment preference) |
| 49 | OQ-PB-21 | AC-EPIC-MED-US-003.1, AC-EPIC-MED-US-003.2 | Captured option labels show strength only (e.g. "Cephalexin 500 mg"); form/directions and the details (side effects, when to seek care) were not visible. <br>**Partly resolved (E-1102-07, E-1106-07):** Cards must show name, strength, dosage instructions, duration, formulation and extra info, plus the Medication information panel. Design must change. | visit flow (Treatment preference) |
| 50 | OQ-PB-23 | AC-EPIC-MED-US-005.2 | Pregnancy answers include "Possibly" and "Trying to conceive"; which gray-out applies to each? <br>**Partly resolved (E-1106-02):** Pregnancy answers drive HIDES rules in CIF v7; the mapping for "Possibly" / "Trying to conceive" must be read from v7. | visit flow (pregnancy question) |
| 51 | OQ-PB-24 | AC-EPIC-MED-US-004.1 | The walk typed an allergy and also ticked "No known drug allergies" and could continue; confirm how the contradiction is handled (TS-MED-027). <br>**Resolved (E-1102-08):** Contradiction must not be allowed: NKDA is mutually exclusive with any allergy. | visit flow (Drug allergies) |
| 52 | OQ-PC-01 | AC-EPIC-INTAKE-US-001.2 | The step total changes mid-form (HTN "Step 5 of 21" → "Step 6 of 22" after choosing Home blood pressure monitor). Is a changing total acceptable, or should the count be fixed per condition? | /portal?new-visit=htn-refill |

### Limits, timings & thresholds (41)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-s1-06 | AC-EPIC-ELIG-US-001.1 | Exact contact fields, which are required, format rules (email, US mobile), max lengths and error text. | TS-ELIG-002, TS-ELIG-005, TS-ELIG-007, TS-ELIG-008 |
| 2 | OQ-s1-22 | AC-EPIC-WEB-US-010.1 | Intake time 1–3 vs 3–5 minutes; "no account needed" copy vs account created at eligibility. | TS-WEB-024 |
| 3 | OQ-s1-24 | AC-EPIC-WEB-US-010.3 | Client approval of FAQ, review-hours and states wording. <br>**Partly resolved (E-1028-04, E-1028-06):** Client supplied the review-hours FAQ and the states sentence (10 launch states, "with additional states to follow"); legal/other FAQ wording still open. | TS-WEB-026 |
| 4 | OQ-s1-25 | AC-EPIC-WEB-US-011.2 | Are licence numbers, NPI, expiry dates, launch-state badges shown? | TS-WEB-030 |
| 5 | OQ-s1-28 | AC-EPIC-ELIG-US-006.3 | Review-time wording and review hours (needed for BVA). <br>**Resolved (E-1028-02, E-1028-04):** Wording "typically within 2 hours"; hours 7am–1am ET, 7 days. | TS-ELIG-048, TS-ELIG-049 |
| 6 | OQ-s1-36 | AC-EPIC-ELIG-US-002.2 | Leap-day birthday: 18 on 28 Feb or 1 Mar in non-leap years? (new) | TS-ELIG-027 |
| 7 | OQ-s2-01 | AUTH-006.2, AUTH-014.1, WEB-004.3 | Maximum password length and allowed characters (spaces, Unicode)? Password rules are SRS-only; confirm with Dr. Perez. | Upper-bound BVA |
| 8 | OQ-s2-03 | AUTH-005.3, WEB-004.3/.4 | 2FA method (SMS/email/app), whether it is set up at activation, wrong-code text, code expiry/attempt limits. | TS-AUTH-001, 209, TS-WEB-054 detail; 2FA BVA |
| 9 | OQ-s2-09 | AUTH-007.2 | Email-change code: expiry, attempt limit, wrong-code text. | BVA on email-change code |
| 10 | OQ-s2-14 | AUTH-016.1 | Does a resent code invalidate the earlier one? Resend limit? Does a resend clear the 15-min code lock? | Resend security scenarios |
| 11 | OQ-s2-18 | IDV-001.4 | Re-verification period: 2 years (Dev Spec) or 12 months (SRS)? | BVA on period |
| 12 | OQ-s2-19 | FUL-001.1 | Search radius and sort order. | Radius BVA, sort scenario |
| 13 | OQ-s2-25 | AUTH-010.2 | Warning before timeout or option to extend? Are unfinished visit answers kept on timeout? | AC .2 entirely (Open) |
| 14 | OQ-s2-31 | AUTH-010.1 | Does activity in another tab keep the session alive? | Multi-tab timeout EG |
| 15 | OQ-s3-07 | AC-EPIC-INTAKE-US-001.2 | Answers saved on Continue? Resume point after refresh / session expiry? | TS-INTAKE-016, 430 |
| 16 | OQ-s3-13 | AC-EPIC-INTAKE-US-019.1 | After-hours notice wording <br>**Partly resolved (E-1028-04):** Client FAQ text: "If you submit after 1am, your visit waits in line and is reviewed when we open at 7am. Visits are reviewed in the order they were submitted." Notice wording itself not given. | TS-INTAKE-031 |
| 17 | OQ-s3-14 | AC-EPIC-INTAKE-US-019.3 | Review hours and days, boundary inclusivity, closed days <br>**Partly resolved (E-1028-04):** Hours and days confirmed (7am–1am ET, 7 days); boundary inclusivity and closed days still open. | TS-INTAKE-032 |
| 18 | OQ-s3-15 | AC-EPIC-INTAKE-US-019.3 | Where does "starting a visit" happen (website or portal), and which time zone does the notice show? | TS-INTAKE-036 |
| 19 | OQ-s3-21 | AC-EPIC-INTAKE-US-007.2, AC-EPIC-FUL-US-007.3 | File types, size limit, minimum resolution, blur rejection | TS-INTAKE-051, TS-FUL-031 |
| 20 | OQ-s3-23 | AC-EPIC-INTAKE-US-008.1 | BP numeric ranges and elevated / severe thresholds | TS-INTAKE-056, 457 |
| 21 | OQ-s3-31 | AC-EPIC-RET-US-001.2 | Limit message per condition; is a visit record created? | TS-RET-005, 406 |
| 22 | OQ-s3-32 | AC-EPIC-RET-US-003.1 | Thresholds per condition; count from Ecura visits or patient answer | TS-RET-009 |
| 23 | OQ-s3-39 | AC-EPIC-INTAKE-US-009.3 | Is a future first day of absence allowed? | TS-INTAKE-088 |
| 24 | OQ-s3-40 | AC-EPIC-INTAKE-US-009.3, AC-EPIC-INTAKE-US-011.2 | How the 5 days are counted (return date inclusive?) and "5 days from submission" vs 5 consecutive days | TS-INTAKE-089, 509 |
| 25 | OQ-s3-42 | AC-EPIC-INTAKE-US-017.2 | Is an acknowledgement checkbox required on the limits step? | TS-INTAKE-100 |
| 26 | OQ-s3-43 | AC-EPIC-INTAKE-US-017.1 | Calendar or rolling windows for note limits | TS-INTAKE-101–503 |
| 27 | OQ-s3-44 | AC-EPIC-INTAKE-US-017.1 | Do add-on notes count toward the limits? | TS-INTAKE-105 |
| 28 | OQ-s4-20 | AC-EPIC-MED-US-007.2 | Maximum number of add-ons (1 / as configured / 2 prescriptions per visit) | Expected result of TS-MED-052 |
| 29 | OQ-s4-31 | AC-EPIC-FUL-US-006.3 | Review hours and days (7am–1am ET draft, 11-02 O8) <br>**Resolved (E-1028-04):** Review hours 7am–1am ET, 7 days a week. | No scenario asserts it (Open) |
| 30 | OQ-s4-34 | AC-EPIC-MSG-US-007.3 | 7-day window start point: approval vs. submission (10-29 O2, O10) | No scenario asserts it (Open) |
| 31 | OQ-s4-35 | AC-EPIC-MSG-US-007.3 | Meaning of "(and no other visit is in review)" for closing a visit's window | Expected result of TS-MSG-015 |
| 32 | OQ-s5-02 | AC-EPIC-PORTAL-US-001.2 | Actual review hours and days (7am–1am ET unconfirmed). <br>**Resolved (E-1028-04):** Review hours 7am–1am ET, 7 days a week. | Boundary times in TS-PORTAL-009 are parametric |
| 33 | OQ-s5-29 | AC-EPIC-PORTAL-US-011.2 | Messaging window start: approval or submission (MOM 10-29 O2)? | Window BVA (owned by MSG stories) |
| 34 | OQ-s5-30 | AC-EPIC-PORTAL-US-011.2 | Messaging behaviour when the window ended on one visit while another visit is in review. | TS-PORTAL-096 expectation |
| 35 | OQ-s5-36 | AC-EPIC-PORTAL-US-012.2 | Empty-state message; how many recent prescriptions, visits and messages home lists. | TS-PORTAL-105 / TS-PORTAL-101 / TS-PORTAL-077 BVA |
| 36 | OQ-s5-38 | AC-EPIC-PORTAL-US-013.2 | Unfinished-visit expiry period and message (SRS proposes 14 days). | Expiry BVA |
| 37 | OQ-s5-39 | AC-EPIC-PORTAL-US-013.2 | Is the current-state question re-asked when resuming on a later day? | Resume-day scenario |
| 38 | OQ-s5-42 | PORTAL-001.3, 009.1, INTAKE-018.2 | Time zone for displayed timestamps and dates (patient state vs ET). | Date-boundary cases |
| 39 | OQ-s6-17 | PAY-011.1.2 | Details required? Character limit? | TS-PAY-052 BVA values |
| 40 | OQ-s6-22 | NOTIF-002.3.1 | Rolling 24 h or calendar day for the cap | TS-NOTIF-009 data |
| 41 | OQ-s6-26 | NOTIF-003.1.1 | Review-hours schedule and closed days; boundary inclusivity | TS-NOTIF-014…1017 |

### Messages, wording & notifications (50)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-s1-07 | AC-EPIC-ELIG-US-001.1 | DOB validation: oldest accepted DOB, input format/picker, error text. (new) | TS-ELIG-006 |
| 2 | OQ-s1-17 | AC-EPIC-WEB-US-008.2 | Legal text from Dr. Perez's lawyers (A20); entity "Ecura Health LLC" vs "PLLC". <br>**Partly resolved (E-1028-05):** Entity is "Ecura Health PLLC"; legal text from the lawyers still open. | TS-WEB-022 |
| 3 | OQ-s1-32 | AC-EPIC-WEB-US-001.1, AC-EPIC-WEB-US-006.1 | No-results text for search; page shown for non-live/unknown condition links. (new) | TS-WEB-003, TS-WEB-040, TS-WEB-011 |
| 4 | OQ-s1-33 | AC-EPIC-ELIG-US-001.3 | Eligibility with an email that already has an account: sign-in prompt, error, or new visit on existing account? (new) | TS-ELIG-018, TS-ELIG-016 |
| 5 | OQ-s1-35 | AC-EPIC-WEB-US-010.4 | List of services not yet offered (for the present-tense copy rule). (new) | TS-WEB-028 |
| 6 | OQ-s2-02 | AUTH-005.1 | Validation behaviour/text for empty email or password; sign-in message texts are SRS-only. | TS-AUTH-006 exact text |
| 7 | OQ-s2-04 | WEB-004.1 | What may the activation email contain (condition name or other PHI)? | TS-WEB-045 content check |
| 8 | OQ-s2-05 | AUTH-006.1 | Exact forgot-password confirmation text. | TS-AUTH-015/216 text |
| 9 | OQ-s2-06 | AUTH-006.3 | Message for a used or invalid link; does a new reset request invalidate the earlier link? 60-min validity is SRS-only. | TS-AUTH-021, 222 |
| 10 | OQ-s2-07 | AUTH-007.1, FUL-008.2 | Allowed characters in address fields; is a separate message shown for a missing street or city? ZIP rule is SRS-only. | TS-AUTH-026, TS-FUL-023 |
| 11 | OQ-s2-12 | AUTH-015.2, AUTH-007.2 | Is the duplicate-email check case-insensitive and whitespace-trimmed? | Duplicate-email EG |
| 12 | OQ-s2-13 | WEB-004.2/.4 | Message for a malformed code; behaviour when the activation link or code is reused after the account is Active. | TS-WEB-048, 211 |
| 13 | OQ-s2-15 | IDV-001.2 | Accepted file types (HEIC, PDF?) and ID types; confirm 10 MB; messages for refused or failed uploads. | TS-IDV-007, 208, 216 |
| 14 | OQ-s2-17 | IDV-001.2 | Compliance review of "Federal telemedicine law requires…" text. | TS-IDV-006 text |
| 15 | OQ-s2-28 | AUTH-005.2 | Does the failed-attempt counter reset on success? Is an unknown email locked? Does a password reset end the lockout? | Lockout EG scenarios |
| 16 | OQ-s3-02 | AC-EPIC-INTAKE-US-001.2 | Message text when a required question is unanswered | TS-INTAKE-006 assertion |
| 17 | OQ-s3-12 | AC-EPIC-INTAKE-US-013.1 | Submit error wording | TS-INTAKE-029 |
| 18 | OQ-s3-25 | AC-EPIC-INTAKE-US-014.1 | Future last-prescribed date error text | TS-INTAKE-066 |
| 19 | OQ-s3-29 | AC-EPIC-INTAKE-US-016.3 | Bridge acknowledgement wording | TS-INTAKE-081 |
| 20 | OQ-s3-33 | AC-EPIC-RET-US-003.2 | Explanation text, check point, link to REF-003 | TS-RET-011 |
| 21 | OQ-s4-05 | AC-EPIC-MED-US-002.4 | Acknowledgement wording (SRS only) to be confirmed by Dr. Perez <br>**Partly resolved (E-1106-06):** Consent at submission: "I understand my clinician may adjust my treatment". Treatment-step acknowledgement wording not restated. | Expected result of TS-MED-015 |
| 22 | OQ-s4-13 | AC-EPIC-MED-US-005.1 | Unavailable-option reason and summary wording (SRS/prototype only) <br>**Partly resolved (E-1106-02):** Labels: "Allergy on file", "Caused side effects before". Summary wording still open. | Expected result of TS-MED-037 |
| 23 | OQ-s4-14 | AC-EPIC-MED-US-005.1 | Summary line wording/visibility for 0 and 1 unavailable options | Expected result of TS-MED-038 |
| 24 | OQ-s4-21 | EPIC-MED-US-008 | No-safe-option message wording and care advice (no AC written) | Expected result of TS-MED-053 |
| 25 | OQ-s4-23 | AC-EPIC-FUL-US-005.1 | Disabled submit vs. enabled with message (dev feedback 11-04); message wording (SRS only) | Expected result of TS-FUL-035 |
| 26 | OQ-s4-25 | AC-EPIC-FUL-US-005.2 | Final legal consent list and wording (A20); is agree-to-all allowed? | Expected result of TS-FUL-039 |
| 27 | OQ-s4-26 | AC-EPIC-FUL-US-005.2 | Prior-authorization policy wording and placement | Expected result of TS-FUL-040 |
| 28 | OQ-s4-30 | AC-EPIC-FUL-US-006.2 | Blocking-message wording and step names (SRS only) | Expected result of TS-FUL-054 |
| 29 | OQ-s4-36 | AC-EPIC-MSG-US-007.4 | Review-time target for follow-up messages | Expected result of TS-MSG-019 |
| 30 | OQ-s4-37 | AC-EPIC-MSG-US-009.1 | Fields matched by message search | Expected result of TS-MSG-026 |
| 31 | OQ-s4-42 | EPIC-MSG-US-019 | How the records recipient is captured without free text; verification and fulfilment owner (no AC written) | Expected result of TS-MSG-049 |
| 32 | OQ-s4-44 | EPIC-MSG-US-017 | Story has no AC: confirm the scenarios (A1 reply states review time; no placeholder; no "handled without physician" wording) are the intended acceptance | No scenario asserts it (Open) |
| 33 | OQ-s5-07 | AC-EPIC-PORTAL-US-008.4 | Built visit-status emails vs Part B template wording (DP 55). | Exact email text |
| 34 | OQ-s5-10 | AC-EPIC-PORTAL-US-004.2 | Full AVS field list (template ecura-avs-template-generic.html missing). | AVS field checklist |
| 35 | OQ-s5-12 | AC-EPIC-CLAR-US-001.3 | Is B6 used for both the 24 h and 48 h reminders? | Reminder text |
| 36 | OQ-s5-18 | AC-EPIC-REF-US-002.3 | What reason text, if any, appears on physician declines and referrals (Req Summary vs R33)? | Privacy scenario for REF-002 |
| 37 | OQ-s5-28 | AC-EPIC-PORTAL-US-010.1 | Button vs message topic; confirmation step; is cancel available while Clarification requested? | TS-PORTAL-085 scope |
| 38 | OQ-s5-40 | AC-EPIC-PORTAL-US-013.2 | Is there drop-off follow-up for unfinished visits? | Notification scenario |
| 39 | OQ-s5-43 | PORTAL-008.1, CLAR-001, PORTAL-010 | Error texts: submit failure, 301st character, reply after closure, cancel unavailable. | Message assertions |
| 40 | OQ-s6-20 | NOTIF-002.2.5 | Rejection SMS wording | TS-NOTIF-004 |
| 41 | OQ-s6-24 | NOTIF-007 | Over-cap updates: held or sent by email? | TS-NOTIF-012 |
| 42 | OQ-s6-25 | NOTIF-007 | SMS retry count and interval; do retries count toward the cap? | TS-NOTIF-013 |
| 43 | OQ-s6-28 | NOTIF-003.2 | AVS PDF attached to the approval email or linked in the portal only | TS-NOTIF-023 |
| 44 | OQ-s6-29 | NOTIF-005.3.2 | Patient notification on a post-transmission correction | TS-NOTIF-028 |
| 45 | OQ-s6-30 | NOTIF-006.1.4 | Where the SMS consent question is asked; is it required? | TS-NOTIF-029 |
| 46 | OQ-s6-31 | NOTIF-006.2.4 | Which emails are still sent when email updates are off | TS-NOTIF-032 |
| 47 | OQ-s6-34 | NOTIF-003.2 | Built visit-status email wording or the Part B wording? | Email text assertions |
| 48 | OQ-PA-12 | AC-EPIC-ELIG-US-002.1 | ED is stopped in South Carolina, which is not on the restricted list. Is this a per-condition block or an unlicensed state? The message says "not currently available in South Carolina". | /visit/ed (South Carolina) |
| 49 | OQ-PA-17 | AC-EPIC-WEB-US-001.4 | The Coming soon page has a "Notify me" email form with a consent checkbox, but no story covers it. Is it in scope? If so, it needs a story and AC. | /coming-soon |
| 50 | OQ-PD-06 | AC-EPIC-NOTIF-US-006.1 | The in-queue visit says 'We'll text you when there's a decision.' For a patient without SMS consent no text is sent; should this copy change by consent? | /portal/visits drawer (in queue) |

### Accessibility & non-functional (6)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-s1-30 | All s1 stories | No accessibility criteria stated (WCAG level, keyboard, screen-reader) for website and eligibility form — accessibility scenarios not written. (new) | None |
| 2 | OQ-s1-31 | AC-EPIC-REF-US-001.3 | Supported browsers/devices (print, pages). (new) | TS-REF-003 |
| 3 | OQ-s2-29 | All (Enterprise) | Accessibility target (WCAG level, keyboard, screen reader) for sign-in, activation, ID capture, address and pharmacy forms. No AC or NFR states it. | Accessibility scenarios |
| 4 | OQ-s4-43 | All s4 stories | Accessibility criteria (keyboard, screen reader, contrast) are not stated in any AC/NFR for these screens — level and scope? | No scenario asserts it (Open) |
| 5 | OQ-s5-41 | All s5 stories | Accessibility criteria (keyboard, screen reader, WCAG level) for portal screens: none stated. | No accessibility scenarios |
| 6 | OQ-s5-44 | AC-EPIC-PORTAL-US-013.1 | Is the draft saved server-side (resume on another device)? Two tabs editing one draft? | Cross-device / concurrency scenarios |

### Other (71)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-s1-02 | AC-EPIC-WEB-US-001.2 | 6 or 7 category tiles (Musculoskeletal & Joints hidden "being finalised")? | TS-WEB-006 |
| 2 | OQ-s1-03 | AC-EPIC-WEB-US-001.4 | Final live condition list and count (45 / 50 / 51)? | TS-WEB-009 |
| 3 | OQ-s1-08 | AC-EPIC-ELIG-US-001.3 | Is an under-18 DOB stored (MOM 2026-11-02 O4)? Conflicts with "nothing stored on stop". | TS-ELIG-014 |
| 4 | OQ-s1-09 | AC-EPIC-ELIG-US-002.1 | Updated restricted-state list from Dr. Perez (A7). | TS-ELIG-020 |
| 5 | OQ-s1-10 | AC-EPIC-ELIG-US-002.2 | Condition-specific age bands (ED 30–65): exist? checked from DOB at eligibility? | TS-ELIG-029 |
| 6 | OQ-s1-11 | AC-EPIC-ELIG-US-002.3 | Sex-to-condition fit mapping (UTI/yeast/BV = female, ED = male) and handling of options other than female/male. (new) | TS-ELIG-030, TS-ELIG-031, TS-ELIG-032 |
| 7 | OQ-s1-12 | AC-EPIC-ELIG-US-002.4 | Is "Change my answer" allowed after a categorical stop? | TS-ELIG-035 |
| 8 | OQ-s1-13 | AC-EPIC-ELIG-US-002.4 | Which reason is shown when several checks fail at once? (new) | TS-ELIG-033 |
| 9 | OQ-s1-14 | AC-EPIC-ELIG-US-002.5 | Is a config change applied to a form already open (rule set at load vs at submit)? (new) | TS-ELIG-038 |
| 10 | OQ-s1-15 | AC-EPIC-ELIG-US-003.1 | What is stored when an existing patient is stopped on a return visit? | TS-ELIG-042 |
| 11 | OQ-s1-16 | AC-EPIC-ELIG-US-003.2 | Returning patient whose sex was never asked choosing a sex-specific condition. | TS-ELIG-044 |
| 12 | OQ-s1-18 | AC-EPIC-WEB-US-008.3 | Which practice contact details are shown? | TS-WEB-023 |
| 13 | OQ-s1-20 | AC-EPIC-REF-US-001.1 | Care recommended for eligibility stops: primary care + ≥2 urgent cares (call 10-29) vs no automatic urgent-care referral (QS R33). | TS-REF-001 |
| 14 | OQ-s1-21 | AC-EPIC-REF-US-001.4 | Source of nearby urgent-care locations; behaviour when location access is denied (MOM 11-02 O10). | TS-REF-005 |
| 15 | OQ-s1-23 | AC-EPIC-WEB-US-010.2 | Client approval of comparison figures. | TS-WEB-025 |
| 16 | OQ-s1-27 | AC-EPIC-WEB-US-012.2 | Final sub-category list per category; does a category index page exist? | TS-WEB-042 |
| 17 | OQ-s1-34 | AC-EPIC-WEB-US-011.2, AC-EPIC-ELIG-US-002.5 | Do the credentials page and eligibility read the same licence-state configuration? (new — D4 Inferred) | TS-ELIG-037 |
| 18 | OQ-s1-37 | AC-EPIC-ELIG-US-001.1 | Does the state list include DC and US territories? (new) | TS-ELIG-021 |
| 19 | OQ-s1-38 | AC-EPIC-WEB-US-012.2 | Display of a category/sub-category with no live conditions. (new) | TS-WEB-043 |
| 20 | OQ-s2-08 | AUTH-007.1 | Can sex at birth be edited? Do profile changes apply to an open visit? | Profile scenarios for sex/open visit |
| 21 | OQ-s2-10 | AUTH-007.3 | DOB edit giving under 18: what happens? Does the edit update the stored eligibility? Do only name and DOB trigger re-verification? | TS-AUTH-032; under-18 scenario |
| 22 | OQ-s2-11 | AUTH-014.1 | Current password or 2FA required before change? Other sessions ended? Is reusing the current password allowed? | Change-password security scenarios |
| 23 | OQ-s2-16 | IDV-001.2 | Is ID back required (29-Oct call: front + selfie only)? | TS-IDV-004 rules |
| 24 | OQ-s2-20 | FUL-001.2 | First-visit patient who denies location before the address step: what is the fallback? | Fallback scenario |
| 25 | OQ-s2-22 | FUL-003.1/.2 | Saved as preferred when unticked? Does choosing another pharmacy on a later visit change the preferred one? | TS-FUL-009, 211 |
| 26 | OQ-s2-23 | FUL-004.1 | Self-service change or patient request? Which wins when a change races the Rx send? Can the pharmacy change on rejected, referred or cancelled visits? | TS-FUL-014, 218 |
| 27 | OQ-s2-27 | IDV-001.1 | Does a standalone work or school note visit need ID + selfie? Verification method may change (A32). | Work-note ID scenario |
| 28 | OQ-s2-30 | FUL-001.1 | Behaviour when ScriptSure search fails or is slow. | Error/recovery scenario |
| 29 | OQ-s3-03 | AC-EPIC-INTAKE-US-001.2 | What "top progress bar and step count change with the selected condition" means <br>**Partly resolved (E-1102-09):** A horizontal progress bar at the top shows the current step and overall progress (no left vertical nav). Step-count behaviour still open. | TS-INTAKE-007 |
| 30 | OQ-s3-16 | AC-EPIC-INTAKE-US-006.1 / EPIC-INTAKE-US-021 | Are methimazole / PTU excluded for hypothyroidism? (story says yes; no client source) | TS-INTAKE-039 |
| 31 | OQ-s3-17 | AC-EPIC-INTAKE-US-006.2 | Outcome of "No" to the diagnosis question | TS-INTAKE-041 |
| 32 | OQ-s3-28 | AC-EPIC-INTAKE-US-016.2 | Supply options (30/60/90 vs 30 + 90 with BMP) <br>**Partly resolved (E-1029-04):** 90-day supply is offered when a BMP is uploaded; whether 60 days is offered is still open. | TS-INTAKE-079 |
| 33 | OQ-s3-30 | AC-EPIC-RET-US-001.1 | Rolling 12 months or calendar year; which outcomes count | TS-RET-003, 404 |
| 34 | OQ-s3-34 | EPIC-RET-US-005 | Entry point for resubmission; how other declined visits count | TS-RET-014, 415 |
| 35 | OQ-s3-35 | EPIC-RET-US-004, AC-EPIC-INTAKE-US-001.4 | Short follow-up questionnaire content and look-back value | TS-RET-016, 417 |
| 36 | OQ-s3-37 | AC-EPIC-REF-US-003.1 | Confirm the Requirements Summary "under review" rule is replaced | TS-REF-009 |
| 37 | OQ-s3-41 | AC-EPIC-INTAKE-US-009.1 | ID + selfie for a standalone note visit? | TS-INTAKE-097 |
| 38 | OQ-s3-49 | AC-EPIC-INTAKE-US-020.1, .2 | Note on the same visit or a separate record; partial outcomes | TS-INTAKE-112 |
| 39 | OQ-s3-53 | AC-EPIC-INTAKE-US-009.2 | Is the condition + two-symptom questionnaire still required (no proof of illness per Dr. Perez 10-29)? | TS-INTAKE-085 |
| 40 | OQ-s4-03 | AC-EPIC-MED-US-002.3 | When a hidden form (pill) is restored after the liquid form is deselected | Expected result of TS-MED-012 |
| 41 | OQ-s4-04 | AC-EPIC-MED-US-002.3 | Per-condition single vs. combination rule (Angular cheilitis, Facial Acne max 2, yeast oral+topical) | Expected result of TS-MED-014 |
| 42 | OQ-s4-06 | AC-EPIC-MED-US-002.2 | API contract for saving treatment preference (endpoint, error format) — no API evidence yet | Expected result of TS-MED-019 |
| 43 | OQ-s4-08 | AC-EPIC-MED-US-003.2 | Hover vs. expand on touch screens (dev feedback 11-04) | Expected result of TS-MED-023 |
| 44 | OQ-s4-18 | AC-EPIC-MED-US-005.1 | Is a chosen option deselected when a later answer change rules it out? | Expected result of TS-MED-043 |
| 45 | OQ-s4-32 | AC-EPIC-MSG-US-007.1 | How emoji/multi-byte characters count toward 300; whitespace-only detail handling | Expected result of TS-MSG-005 |
| 46 | OQ-s4-33 | AC-EPIC-MSG-US-007.1 | Final topic and sub-option list | Expected result of TS-MSG-007 |
| 47 | OQ-s4-38 | AC-EPIC-MSG-US-009.3 | Can a Resolved thread be reopened; state model for threads | Expected result of TS-MSG-032 |
| 48 | OQ-s4-39 | AC-EPIC-MSG-US-009.4 | The four "This did not answer my question" reasons | Expected result of TS-MSG-034 |
| 49 | OQ-s4-45 | AC-EPIC-MED-US-007.3 | Is the add-on offered in the intake treatment step (08-23 call, SRS) or post-approval only (Req Summary §7)? Launch scope of bundles? | No scenario asserts it (Open); TS-MED add-on scenarios assume the treatment step |
| 50 | OQ-s5-04 | AC-EPIC-PORTAL-US-001.4 | Pharmacy status values and their patient-facing explanations. | EP per status value |
| 51 | OQ-s5-05 | EPIC-PORTAL-US-001 (story) | Where identity verification status is shown and its values; no AC covers it. | No scenario possible |
| 52 | OQ-s5-09 | AC-EPIC-PORTAL-US-003.2 | Visit-history filter values and searchable fields. | TS-PORTAL-042 / TS-PORTAL-045 classes |
| 53 | OQ-s5-11 | AC-EPIC-CLAR-US-001.2 | Can the patient attach a photo to a clarification reply? | File EP/BVA not derivable |
| 54 | OQ-s5-13 | AC-EPIC-CLAR-US-001.2 | Are replies sent after each question's Next or all together after the last? | TS-CLAR-006 / TS-CLAR-018 expectation |
| 55 | OQ-s5-14 | AC-EPIC-CLAR-US-001.2 | Is an answer required for each question? What happens with a blank or whitespace-only answer? | TS-CLAR-008 expected result |
| 56 | OQ-s5-15 | AC-EPIC-CLAR-US-001.3 | Do reminders stop after a reply? Can the Physician request a second clarification round, and does the 72 h timer restart? | TS-CLAR-016; 2-switch path |
| 57 | OQ-s5-16 | AC-EPIC-REF-US-002.2 | Fallback when location is denied; urgent-care data source. | TS-REF-029 / TS-REF-028 |
| 58 | OQ-s5-17 | AC-EPIC-REF-US-002.2 | Is a "Specialist" next step allowed? | Extra DT rule |
| 59 | OQ-s5-19 | AC-EPIC-REF-US-004.1 | Does the PDF replace the page-only rule, and do physician referrals/declines also get a PDF? | PDF scope |
| 60 | OQ-s5-22 | AC-EPIC-PORTAL-US-006.2 | Can a patient start a new visit for a condition that already has an open visit? | Rule not testable |
| 61 | OQ-s5-23 | AC-EPIC-PORTAL-US-007.2 | Prescription filter values and searchable fields. | AC Open |
| 62 | OQ-s5-25 | AC-EPIC-PORTAL-US-009.1 | Final consent list (forms with lawyers). | TS-PORTAL-079 data |
| 63 | OQ-s5-26 | AC-EPIC-PORTAL-US-009.2 | Can a signed form be downloaded, and can a consent be withdrawn or updated? | No scenario |
| 64 | OQ-s5-27 | AC-EPIC-PORTAL-US-010.1 | Is visit cancellation allowed at all (DP 54)? | All PORTAL-010 scenarios conditional |
| 65 | OQ-s5-31 | AC-EPIC-INTAKE-US-018.1 | Provider note flow not yet shown (MOM 11-02 A2). | Cross-portal note scenarios |
| 66 | OQ-s5-34 | AC-EPIC-INTAKE-US-018.4 | Can an issued note be corrected or reissued? | State guard |
| 67 | OQ-s5-45 | All s5 stories | API contract (endpoints, status codes) for visit, AVS, Rx, note, PDF, consent, clarification and cancel. | API Endpoint column blank; API-only negative cases |
| 68 | OQ-s6-13 | PAY-010.1.4 | Automatic retry before alerting (SRS assumes one) | TS-PAY-041 timing |
| 69 | OQ-s6-32 | NOTIF-006.2 | Can settings re-enable texts after a carrier STOP, or is START needed? | TS-NOTIF-035 |
| 70 | OQ-PA-05 | AC-EPIC-WEB-US-008.1 | Browse all conditions and the condition pages show no footer. Must the footer appear on every public page? | /conditions, /conditions/* |
| 71 | OQ-PA-13 | AC-EPIC-ELIG-US-001.1 | The DOB picker starts at 1920. Confirm the oldest allowed date of birth (links OQ-s1-07). | /visit/<condition> DOB picker |

## Provider Portal

### Design vs AC conflict (17)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-VA-01 | AC-EPIC-RPT-US-002.1 | Design vs AC conflict: the signed-in user labelled "Physician" sees the Dashboard tab and its figures. The AC says a user with the Physician role cannot. Is Dr. Perez shown as Super Admin + Physician, or does the design need the tab hidden for Physicians? TS-DSH-014 stays on the AC. <br>**Partly resolved (E-1102-06):** Dr. Perez asked for analytics in the physician dashboard, so the design showing Dashboard to her is intended; confirm as Super Admin + Physician. | /physician/dashboard |
| 2 | OQ-VA-02 | AC-EPIC-RPT-US-003.1 | Design shows a "Referral rate" figure in Outcomes, plus the outcomes "Clarification requested" and "Closed – No Patient Response". None are in the AC. Confirm whether they ship. | /physician/dashboard |
| 3 | OQ-VA-03 | AC-EPIC-QUEUE-US-002.2 | Design shows the visit type "Work or school note" with a sub-label "School note" / "Work note". The AC says the type is "Work note". Confirm the label. | /physician (Pending review) |
| 4 | OQ-VA-04 | AC-EPIC-DEC-US-012.1 | Design vs AC conflict: the Refer dialog's confirm button is enabled with no level of care chosen, and the decision panel then shows an empty Care level. The AC requires a choice of level. TS-VIS-067 stays on the AC. | /physician/cases/EH-Q-1001 › Refer — In-Person |
| 5 | OQ-VA-05 | AC-EPIC-DEC-US-012.2 | Still not in the 2026-11-06 design: the Refer dialog has no pre-filled or editable patient message and no optional clarifying note. TS-VIS-013 stays on the AC. | /physician/cases/* › Refer — In-Person |
| 6 | OQ-VA-06 | AC-EPIC-DEC-US-011.2 | Still not in the 2026-11-06 design: the Reject dialog has only reasons and an internal chart note, with no pre-filled or editable patient message. The confirmation still says "Message released to the patient". TS-VIS-009 stays on the AC. | /physician/cases/* › Reject Visit |
| 7 | OQ-VA-07 | AC-EPIC-ERX-US-005.3 | Design adds a "Confirm it's you" step (password + 6-digit authenticator code) after Approve & transmit prescription, but AC-EPIC-DEC-US-009.1 says one confirmation runs the approval. Confirm that re-authentication is required, how often (every approval or per session), and the method (also AC-EPIC-AUTH-US-001.3). | /physician/cases/* › Approve & transmit prescription |
| 8 | OQ-VA-08 | AC-EPIC-QUEUE-US-006.5 | Design Escalate / Flag lists 8 reasons (Refer to covering physician, Flag for quality review, Complex clinical picture, Specialist review needed, Flag for follow-up in 7 days, Potential safety concern, Unusual drug interaction, Protocol edge case) and confirms "Escalated and flagged.". Which tab lists escalated visits, who is notified for "Refer to covering physician", and is the chart note left unlocked (AC-EPIC-DEC-US-014.3)? | /physician/cases/* › Escalate / Flag |
| 9 | OQ-VA-09 | AC-EPIC-CASE-US-001.1 | Design vs AC conflict: the standalone note visit header shows no sex and no identity state (and has no Photos tab). AC-EPIC-CASE-US-001.1/.2 require both on the header. Does identity verification apply to note-only visits? | /physician/cases/EH-Q-1035 |
| 10 | OQ-VA-10 | AC-EPIC-CDS-US-006.1 | Design shows "Refill limit: 1 of 2 used this year", while the AC says approved bridge refills "in the last 12 months". Is it rolling 12 months or the calendar year, and is a refill exactly 365 days old counted? The same case's Visit History shows "Medications prescribed via Ecura: None", which contradicts "1 of 2 used" (demo data). | /physician/cases/EH-Q-1004 |
| 11 | OQ-VA-11 | AC-EPIC-CLAR-US-002.1 | How is time left shown near expiry (under 1 hour: minutes, "less than 1 hour", or "0 h")? Design shows "42 h left" in the row and "Expires in about 42 hours" on the case. | /physician (Awaiting clarification), /physician/cases/EH-Q-1010 |
| 12 | OQ-VB-01 | AC-EPIC-AUTH-US-001.2 | Design vs AC conflict: the design asks "Confirm it's you" (password + 6-digit authenticator code) before an approved or edited prescription is transmitted. The AC leaves re-authentication before prescribing open. Is it required, and is the method password + authenticator code? | /physician/cases/* → Approve & Prescribe → Approve & transmit; Edit Rx → Confirm & send |
| 13 | OQ-VB-03 | AC-EPIC-USR-US-001.1 | Design vs AC conflict: the profile shows photo, name, credentials, board certification, signature and bio, but no NPI field (NPI is shown only in Team & access). The AC says the clinician edits name, credentials and NPI on the profile. Where is the NPI edited? | /physician/account#profile |
| 14 | OQ-VB-04 | AC-EPIC-USR-US-002.1, AC-EPIC-USR-US-002.2 | The design now has a Practice profile screen (legal name, website, email, phone, fax, street address, city, state, ZIP). Confirm these are the fields, and that the prescription's practice contact and fax come from here. | /admin#practice |
| 15 | OQ-VB-06 | AC-EPIC-AUDIT-US-004.4 | Not yet in design: no Export control was found on the Audit log tab, but the AC requires exporting the current filter. Where is export offered? | /admin#audit |
| 16 | OQ-VB-07 | AC-EPIC-CFG-US-011.1 | Design vs AC conflict: the design lists restriction types not in the AC (Trying to conceive, Age 65+, BMI, Medical condition, Current medication), and Add restriction has only Name and Answer type, with no patient-facing short reason (AC item 5). Confirm the types, and where the reason is set. | /admin#restrictions |
| 17 | OQ-VB-10 | AC-EPIC-AUTH-US-001.1 | Sign-in & security shows Authenticator app (On / Set up again) and Recovery codes. Confirm the second-factor method is an authenticator app, and whether recovery codes are in scope (no story covers them). | /physician/account#security |

### Roles & permissions (32)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-w1-03 | AC-EPIC-RPT-US-002.1 | Can Staff see the Dashboard (A9)? | DSH-018 |
| 2 | OQ-w1-17 | AC-EPIC-QUEUE-US-003.4 / CASE-002.4 / CASE-003.3 / DEC-008 | What can Staff see in a case (questionnaire, clarification, referrals)? A9 | QUE-009, CHT-006, 038, REF-010 |
| 3 | OQ-w1-21 | AC-EPIC-QUEUE-US-006.5 | Which roles see Refunds and approve refunds? | QUE-018 |
| 4 | OQ-w1-29 | AC-EPIC-CASE-US-002.2 | Are per-patient payments shown, and to which roles? | CHT-005 |
| 5 | OQ-w2-02 | DEC-009.4, DEC-017.1, DEC-021.3 | Staff access to Approve & Prescribe, addenda and reopen requests; whether only Super Admin may override (A9) | Permission scenarios |
| 6 | OQ-w3-13 | AC-EPIC-ERX-US-008.1 | Who can edit the pharmacy note (Super Admin only?) (A9); editable vs hard-coded per condition |  |
| 7 | OQ-w3-30 | AC-EPIC-PAY-US-002.5 | Which roles can decide and issue refunds (R6, A9) (retired TS-PAY-020) |  |
| 8 | OQ-w3-32 | AC-EPIC-PAY-US-003.1 | Whether Staff can open the ledger |  |
| 9 | OQ-w3-34 | AC-EPIC-PAY-US-008.2 | Whether a staff-entered card becomes default; is the patient notified |  |
| 10 | OQ-w4-15 | AC-EPIC-MSG-US-018.2 | Which roles can configure routing; confirm a Physician cannot (A9). |  |
| 11 | OQ-w4-43 | AC-EPIC-CFG-US-004.2 / AC-EPIC-USR-US-005.2 | Which roles can edit the condition catalogue (permissions pending A9). |  |
| 12 | OQ-w4-03 | AC-EPIC-MSG-US-002.3 / AC-EPIC-USR-US-005.3 | Whether Staff can see the Messages inbox (permissions pending A9). |  |
| 13 | OQ-w5-10 | AC-EPIC-USR-US-003.4 | More than one Super Admin? Nurse practitioner role? Second Physician vs "one physician reviews every case". |  |
| 14 | OQ-w5-11 | AC-EPIC-USR-US-003.4 | Are invites, role changes and disables audit-logged under Configuration? |  |
| 15 | OQ-w5-13 | AC-EPIC-USR-US-005.1 | Confirm Staff have no visit-decision or prescription actions (permissions pending A9). |  |
| 16 | OQ-w5-14 | AC-EPIC-USR-US-005.1 | Does the Super Admin account also hold clinician permissions (Erica is both)? <br>**Partly resolved (E-1102-06, E-1030-01):** Dr. Perez (the physician) wants Analytics in her dashboard and keeps Team & Access, so she holds both clinician and admin rights; role model for future physicians still open. |  |
| 17 | OQ-w5-15 | AC-EPIC-USR-US-005.2 | Can Staff see the Dashboard and ledger? Which roles see and approve refunds? |  |
| 18 | OQ-w5-16 | AC-EPIC-USR-US-005.3 | Are questionnaire answers hidden from Staff; which patient fields, messages, payments Staff see. |  |
| 19 | OQ-w5-17 | AC-EPIC-USR-US-005.4 | Permissions per role or per user (design shows five switches per user); does a Physician see all patients or only assigned (EMR Dev Spec §7.1)? |  |
| 20 | OQ-w5-22 | AC-EPIC-USR-US-004.1 | Which contact fields Staff may edit; does changing email change the sign-in; is the patient notified? |  |
| 21 | OQ-w5-23 | AC-EPIC-USR-US-004.2 | Do Staff pick from the same ScriptSure-registered pharmacy list the patient sees? |  |
| 22 | OQ-w5-24 | AC-EPIC-USR-US-004.3 | Is Staff resend the same email/code as the patient Resend code (EPIC-AUTH-US-016), and does it invalidate the earlier code? |  |
| 23 | OQ-w5-25 | AC-EPIC-CFG-US-018.1 | Does the Super Admin manage licences for other Physicians? |  |
| 24 | OQ-w5-29 | AC-EPIC-CFG-US-021.2 | Who may change limits and timers: Provider (story) or Super Admin (MOM 2026-11-02 §13)? |  |
| 25 | OQ-w5-34 | AC-EPIC-CFG-US-008.4 | Staff access to hard-stop, flag, state-list, restriction and content-library configuration (permissions pending A9). |  |
| 26 | OQ-w5-41 | AC-EPIC-CFG-US-011.3 | Do changes apply to new visits only (open visits keep their snapshot)? Roles that can edit restrictions. Gray out vs hide (CIF "should not appear"). <br>**Partly resolved (E-1106-02):** Grey vs hide answered (safety → hidden; allergy / side-effect history → greyed). Snapshot and edit-role parts still open. |  |
| 27 | OQ-w5-46 | AC-EPIC-CFG-US-015.2 | Who can edit library wording and is a publish step needed (design shows read-only)? Free-text reply invitation vs no-free-text rule. |  |
| 28 | OQ-w5-04 | AC-EPIC-USR-US-001.1 | Can a clinician change their own NPI, or only the Super Admin? |  |
| 29 | OQ-w5-07 | AC-EPIC-USR-US-002.1 | Who may edit the practice profile: Provider (story) or Super Admin (MOM 2026-11-02 §13)? |  |
| 30 | OQ-w6-06 | AC-EPIC-AUTH-US-002.4, AC-EPIC-NFR-US-005.2 | Full role permissions (A9), incl. Staff prescribing and questionnaire access | Role matrix for Staff |
| 31 | OQ-w6-21 | AC-EPIC-AUDIT-US-004.5, AC-EPIC-AUDIT-US-008.3 | Which roles may view/export the audit log (Physician, Staff) | TS-AUD-013, 026 |
| 32 | OQ-VB-09 | AC-EPIC-USR-US-003.2, AC-EPIC-USR-US-003.4 | Invited users have Resend invite, Open invite email and Cancel invite actions. The roles shown include Owner, Practice admin and (in the audit log) Nurse practitioner. Confirm the invite actions and the role names against Super Admin / Physician / Staff. | /admin#team |

### Pricing, payments & refunds (23)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-w1-05 | AC-EPIC-RPT-US-002.3 | Approval rate denominator; is Revenue net of refunds; do intake referrals count as submitted? | DSH-004, 008 |
| 2 | OQ-w1-09 | AC-EPIC-RPT-US-003.2 | Are refunds deducted from revenue by visit type? | DSH-010 |
| 3 | OQ-w1-24 | AC-EPIC-QUEUE-US-008.1 | Exact failure messages; transmission failure handling after charge | QUE-024 |
| 4 | OQ-w1-43 | AC-EPIC-QUEUE-US-006.5 | Refund filters (requested/refunded/declined vs design); tab for escalated visits | QUE-018 |
| 5 | OQ-w2-01 | DEC-009.2, DEC-019.2 | Refill visit price ($39.99 vs $49.99), and the add-on note amount, including whether it is charged when the Rx is approved but the note is not <br>**Partly resolved (E-1029-02):** Refill price $39.99; add-on note amount and charge rule still open. | Refill price check in TS-VIS-051; add-on charge |
| 6 | OQ-w2-03 | PAY-014.2 | Queue tab holding a payment-failed visit, and how long it stays open | TS-VIS-006 |
| 7 | OQ-w2-04 | PAY-014.3 | Is a failed charge retried automatically; must the acknowledgment be ticked again before re-running payment | TS-VIS-006, 007 |
| 8 | OQ-w2-05 | PAY-014.3 | Control on the case to charge the updated card (design has only the badge) | TS-VIS-007 |
| 9 | OQ-w2-18 | DEC-022.2 | Declining the note while approving the Rx on an acute visit; add-on charge | — |
| 10 | OQ-w3-11 | AC-EPIC-ERX-US-007.1 | Whether one automatic retry applies under charge-first |  |
| 11 | OQ-w3-12 | AC-EPIC-ERX-US-007.3 | Cancel after failure: automatic refund or approval; visit outcome recorded; Dev Spec conflict |  |
| 12 | OQ-w3-17 | AC-EPIC-ERX-US-010.2 | Whether the eRx vendor supports cancellation messages; any charge or refund on correction (DP 56) |  |
| 13 | OQ-w3-27 | AC-EPIC-PAY-US-001.1 | Full provider-side payment status list |  |
| 14 | OQ-w3-28 | AC-EPIC-PAY-US-002.2 | Partial refunds (A11) |  |
| 15 | OQ-w3-31 | AC-EPIC-PAY-US-003.2 | Ledger columns, failed charges, export, totals and reconciliation with Dashboard (retired TS-PAY-009) |  |
| 16 | OQ-w3-33 | AC-EPIC-PAY-US-008.1 | Payment vendor (A3); what the portal user sees after saving a card; card validation (retired TS-PAY-013) <br>**Partly resolved (E-1102-14):** Vendor is Stripe; post-save card view and validation still open. |  |
| 17 | OQ-w3-35 | AC-EPIC-PAY-US-012.2 | How long a failed-payment visit stays open; is the charge the original amount |  |
| 18 | OQ-w3-36 | AC-EPIC-PAY-US-013.1 | Refund reason list |  |
| 19 | OQ-w3-37 | AC-EPIC-PAY-US-013.3 | Whether the patient is notified of a refund without a request |  |
| 20 | OQ-w4-29 | AC-EPIC-CFG-US-005.2 | Whether a price change applies to visits already submitted or only to new visits. |  |
| 21 | OQ-w4-30 | AC-EPIC-CFG-US-005.1 | Price validation: minimum, maximum, decimals, zero. |  |
| 22 | OQ-w4-31 | AC-EPIC-CFG-US-005.1 | Refill visit price ($49.99 vs $39.99) and work/school note add-on price (A21). <br>**Partly resolved (E-1029-02):** Refill price $39.99; note add-on price still open. |  |
| 23 | OQ-w6-31 | AC-EPIC-NFR-US-004.1 | Exact "does not store your card number" copy | TS-NFR-029 |

### Clinical rules & CIF (39)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-w1-12 | AC-EPIC-QUEUE-US-002.1 | Are flagged visits pinned to the top by default? | QUE-001 |
| 2 | OQ-w1-13 | AC-EPIC-QUEUE-US-002.2 | Does an acute/refill visit with a note add-on show a note indicator? | QUE-002 |
| 3 | OQ-w1-18 | AC-EPIC-QUEUE-US-005.2 | How are several flags shown in one queue row? | QUE-012 |
| 4 | OQ-w1-20 | AC-EPIC-QUEUE-US-005.4 | Can a red-flag visit return to Pending review under the override (DEC-021)? | QUE-038 |
| 5 | OQ-w1-22 | AC-EPIC-QUEUE-US-007.1 | Final status list and labels | QUE-019 |
| 6 | OQ-w1-30 | AC-EPIC-CASE-US-004.2 | Do allergies/meds carry forward from earlier visits? | CHT-011 (D13) |
| 7 | OQ-w1-31 | AC-EPIC-CASE-US-005.2 | Final outcome labels in Visit History | CHT-040 |
| 8 | OQ-w1-32 | AC-EPIC-CASE-US-006.3 | Source of the clinician note text per flag (CIF A6) | CHT-015, 016 |
| 9 | OQ-w1-33 | AC-EPIC-CASE-US-007.3 | Where are refill label photos shown? | CHT-018 |
| 10 | OQ-w1-35 | AC-EPIC-CASE-US-010.1 | Brief on all cases or zero-flag only; pinned or inside Intake tab? | CHT-022 |
| 11 | OQ-w1-41 | AC-EPIC-QUEUE-US-001.2 | Which flags count as Flagged; does Rejected include referrals; can a Physician see Revenue today? <br>**Partly resolved (E-1102-06):** The physician owner sees business analytics (incl. revenue); flag definitions still open. | DSH-001 |
| 12 | OQ-w2-11 | DEC-013.1–2 | One checkbox or a checklist; final wording incl. "pregnancy status" | TS-VIS-072 |
| 13 | OQ-w2-12 | DEC-014.2 | List of red-flag internal notes per condition; data field | TS-VIS-019 |
| 14 | OQ-w2-20 | DEC-021.1 | Must red-flag visits without a reopen request be reviewed; override scope and which red flags | TS-VIS-092 |
| 15 | OQ-w2-31 | CDS-003.1 | Pregnancy/lactation gray-out list per condition (A6) <br>**Resolved (E-1106-02):** Pregnancy/lactation rules per condition are the CIF v7 HIDES rules. | TS-CDS-006, 043 |
| 16 | OQ-w2-32 | CDS-003.2 | Condition-to-medication contraindication mapping | TS-CDS-007 |
| 17 | OQ-w2-33 | CDS-004.1 | Any age-specific dose (retired TS-CDS-010, 030) | TS-CDS-009 |
| 18 | OQ-w2-35 | CDS-005.2 | Which refill flags reach the provider vs auto-decline; chest pain; 200/150 vs 150/95 and 180/110 | TS-CDS-011, 014 |
| 19 | OQ-w2-38 | CDS-007.2 | Lab upload in Phase 1 refills <br>**Resolved (E-1029-04):** Lab (BMP) upload is in Phase 1 for HTN refills and is optional; uploading unlocks the 90-day option. | TS-CDS-018 |
| 20 | OQ-w2-39 | CDS-007.2 | "Superseded" and confirmed/verified lab status; audit of lab changes (retired TS-CDS-020, 021, 033, 034) | — |
| 21 | OQ-w2-41 | DEC-013.1 | The "Escalate / Flag" action has no story in this section; confirm its owner | — |
| 22 | OQ-w3-15 | AC-EPIC-ERX-US-008.2 | Block or guideline for a note naming a drug, dose or quantity |  |
| 23 | OQ-w3-20 | AC-EPIC-CFG-US-001.1 | Which steps are built-in and locked; "Allergy checklist" and "Conditional" types |  |
| 24 | OQ-w3-01 | AC-EPIC-ERX-US-001.2 | What the order shows when the patient chose "Let my physician choose" (no pre-fill or a default medication) |  |
| 25 | OQ-w3-02 | AC-EPIC-ERX-US-001.2 | NDC IDs pending (A6); handling of a listed medication with no NDC or discontinued in ScriptSure (O12) <br>**Partly resolved (E-1104-01, E-1106-14):** NDCs supplied (v7 list, changes marked); handling of a missing or discontinued NDC still open. |  |
| 26 | OQ-w3-04 | AC-EPIC-ERX-US-002.2 | Whether an off-list substitute medication can ever be prescribed <br>**Resolved (E-1106-06):** Yes: at approval the physician can choose any medication from a searchable formulary; off-list needs a short reason, recorded on the visit, patient notified, End of Visit Summary updated. |  |
| 27 | OQ-w4-16 | AC-EPIC-MSG-US-018.2 | Whether emergency outcomes are configurable, and whether routing changes are versioned (annual review). |  |
| 28 | OQ-w4-17 | AC-EPIC-MSG-US-012.1 | Whether the 988 self-harm stop is recorded and flagged. |  |
| 29 | OQ-w4-33 | AC-EPIC-CFG-US-007.1 | Whether clinical wording edits need Dr. Perez's approval before publishing. |  |
| 30 | OQ-w4-40 | AC-EPIC-CFG-US-020.2 | Validation for quantity, refills and duration. |  |
| 31 | OQ-w4-41 | AC-EPIC-CFG-US-020.3 | Effect of deactivation on submitted visits; whether a deactivated medication can be reactivated. |  |
| 32 | OQ-w5-32 | AC-EPIC-CFG-US-008.2 | CIF state warnings all say "Alaska"; confirm wording with the visitor's state inserted. |  |
| 33 | OQ-w5-35 | AC-EPIC-CFG-US-009.1 | Final per-answer outcome list (design: Green / Hard stop / Recommended care / Urgent care / Emergency; no yellow option in edit panel). |  |
| 34 | OQ-w5-36 | AC-EPIC-CFG-US-009.2 | How the linked rejection message is used when the system declines at submit; can a provider approve a red-flag visit after a "genuine mistake" message (A13)? |  |
| 35 | OQ-w5-37 | AC-EPIC-CFG-US-009.3 | Do in-progress visits finish on the version they started (SRS)? Flag logic without a release (KD 17 vs A12). |  |
| 36 | OQ-w5-38 | AC-EPIC-CFG-US-025.1 | Clinical threshold for "multiple symptoms" (Refill CIF Form 3 §1); threshold validation (0, negative, above option count). |  |
| 37 | OQ-w5-39 | AC-EPIC-CFG-US-025.1 | Can a count-based flag be red, yellow or advisory, or only one type? |  |
| 38 | OQ-w5-49 | AC-EPIC-CFG-US-019.3 | Does the system block a pharmacy note naming a drug, dose or quantity, or is it guidance only? |  |
| 39 | OQ-VB-12 | AC-EPIC-CFG-US-020.2 | Add medication also has Variant, Labeler, Sent with, OTC, Brand only and Notes, which are not in the AC. Confirm these fields and what they do. <br>**Partly resolved (E-1104-01):** OTC medicines are still sent as prescriptions (labelled directions); other fields not addressed. | /admin#medications |

### Limits, timings & thresholds (44)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-w1-02 | AC-EPIC-QUEUE-US-001.2 | Which time zone defines "today"? | DSH-016 boundary |
| 2 | OQ-w1-04 | AC-EPIC-RPT-US-002.2 | Are 30 days and "Current" periods in scope; what is "Current"? | DSH-005 |
| 3 | OQ-w1-10 | AC-EPIC-RPT-US-003.3 | How many top conditions are listed? | DSH-011 |
| 4 | OQ-w1-44 | AC-EPIC-DEC-US-004.4 | Which tab lists recurrence-limit visits? | REF-001 |
| 5 | OQ-w2-14 | DEC-017.1 | Addendum author/time, signing, edit/delete, length limit, audit | TS-VIS-021 |
| 6 | OQ-w2-26 | AUTH-011 (draft) | Idle period; warning before timeout; unsaved work | TS-VIS-036 |
| 7 | OQ-w2-36 | CDS-006.2 | Where the twice-a-year limit is enforced; acute applicability; "similar condition"; rolling vs calendar; approved-only count (retired TS-CDS-031, 032) | TS-CDS-016 |
| 8 | OQ-w3-14 | AC-EPIC-ERX-US-008.2 | Whether the 210-character limit includes the statute and universal footer |  |
| 9 | OQ-w3-29 | AC-EPIC-PAY-US-002.4 | Inclusive 48 h boundary; other qualifying reasons; duplicate-visit 48 h limit (O5) |  |
| 10 | OQ-w3-03 | AC-EPIC-ERX-US-002.2 | Which fields are editable in Edit Rx (strength, directions, quantity, duration) and their limits <br>**Partly resolved (E-1106-03, E-1106-06):** Strength, form, dose and quantity are editable at approval in every case; limits still open. |  |
| 11 | OQ-w4-10 | AC-EPIC-MSG-US-005.1 | Content of a structured request, maximum questions per request, and clarification rounds per visit (DP 19). |  |
| 12 | OQ-w4-12 | AC-EPIC-MSG-US-011.3 | "4 hours" counted from submission or from prescription sent time. |  |
| 13 | OQ-w4-13 | AC-EPIC-MSG-US-011.3 | "Not improving" threshold: < 24 hours (call) vs Day 1–2 (Messaging System Reference); route at 24 h or more. |  |
| 14 | OQ-w4-21 | AC-EPIC-MSG-US-020.2 | B6 used for both the 24 h and 48 h reminders; how long an unreviewed visit waits before it expires. |  |
| 15 | OQ-w4-22 | AC-EPIC-MSG-US-020.2 | What happens to a 4th SMS within 24 hours (held, sent by email, or dropped). |  |
| 16 | OQ-w4-24 | AC-EPIC-MSG-US-021.2 | Whether 1am and 7am are inclusive ends of the review hours, and which days the hours apply (O8). <br>**Partly resolved (E-1028-04):** Days confirmed (7 days); whether 1am and 7am are inclusive still open. |  |
| 17 | OQ-w4-28 | AC-EPIC-CFG-US-004.2 | Required fields for a new condition, name rules (length, characters, duplicates), and validation messages. |  |
| 18 | OQ-w4-35 | AC-EPIC-CFG-US-022.2 | Whether the simplified return period boundary is inclusive. |  |
| 19 | OQ-w4-36 | AC-EPIC-CFG-US-022.1/.2/.3 | Validation for photo count, return period and recurrence limit values. |  |
| 20 | OQ-w4-37 | AC-EPIC-CFG-US-022.3 | Which conditions have a recurrence limit and its value; counted from Ecura visits or the patient's answer. |  |
| 21 | OQ-w4-38 | AC-EPIC-CFG-US-023.1 | Duplicate search terms, term length/count limits, and terms shared by several conditions. |  |
| 22 | OQ-w4-06 | AC-EPIC-MSG-US-003.2 | Length limit on a clinician reply (300 characters is stated for the patient detail only). |  |
| 23 | OQ-w4-08 | AC-EPIC-MSG-US-004.2 | Start of the 7-day messaging window: visit approval or submission (O2). |  |
| 24 | OQ-w5-18 | AC-EPIC-CFG-US-016.1 | Which days the 7am–1am ET hours apply to (MOM 2026-11-02 O8). <br>**Resolved (E-1028-04):** The 7am–1am ET hours apply 7 days a week. |  |
| 25 | OQ-w5-19 | AC-EPIC-CFG-US-016.1 | Are the from/to times inclusive or exclusive at the boundary minute? |  |
| 26 | OQ-w5-21 | AC-EPIC-CFG-US-016.3 | ETA text ("typically within 2 hours") and how {review_eta} is calculated. |  |
| 27 | OQ-w5-26 | AC-EPIC-CFG-US-018.2 | Expiring threshold in days; does an expired licence automatically stop counting; licence field validation. |  |
| 28 | OQ-w5-27 | AC-EPIC-CFG-US-021.1 | Full list of configurable limits and timers (message window, unreviewed-visit expiry, session timeouts). |  |
| 29 | OQ-w5-28 | AC-EPIC-CFG-US-021.2 | Do changes apply to running items (e.g., clarification already sent)? Allowed range per value; boundary inclusivity. |  |
| 30 | OQ-w5-08 | AC-EPIC-USR-US-003.2 | Invite rules incl. NPI/licence requirement are design only; invite expiry and resend not stated. |  |
| 31 | OQ-w6-08 | AC-EPIC-AUTH-US-003.2 | Password rule, mismatch text, reset link validity and single use, expired-link text for provider users | TS-AUT-008, 010, 017, 029, 031 |
| 32 | OQ-w6-10 | AC-EPIC-AUTH-US-004.3 | Invitation validity period, expired message, used-link behaviour, old link after resend | TS-AUT-011, 032, 033 |
| 33 | OQ-w6-11 | AC-EPIC-AUTH-US-011.1 | Idle period (30 min vs 4 h) and whether set in Configure limits and timers (CFG-US-021) | TS-AUT-012, 034 |
| 34 | OQ-w6-12 | AC-EPIC-AUTH-US-011.1 | Timeout warning, extend option, unsaved chart note / prescription edit handling | TS-AUT-035 |
| 35 | OQ-w6-15 | AC-EPIC-AUTH-US-001.2 | Wrong-code message, code expiry, number of wrong codes allowed; re-auth before approving a prescription | TS-AUT-019, 039 (retired TS-AUT-020) |
| 36 | OQ-w6-18 | AC-EPIC-AUDIT-US-004.2 | Date-range options other than Last 30 days | TS-AUD-005 |
| 37 | OQ-w6-23 | AC-EPIC-AUDIT-US-008.2 | Audit retention: ≥ 6 years or permanent | TS-AUD-014 |
| 38 | OQ-w6-34 | AC-EPIC-NFR-US-006.1 | State-specific longer retention; end-of-period action and approver | TS-NFR-034 |
| 39 | OQ-w6-36 | AC-EPIC-NFR-US-006.3 | SMS log retention beyond 1 year under TCPA | TS-NFR-013 |
| 40 | OQ-w6-37 | AC-EPIC-NFR-US-007.1 | Minimum width 375 px and tablet/desktop widths to test | TS-NFR-014, 037 |
| 41 | OQ-VA-12 | AC-EPIC-RPT-US-002.2 | For the period edges: does "7 days" include today, and which time zone defines midnight for Today? (Extends the existing period clarification.) | /physician/dashboard |
| 42 | OQ-VB-02 | AC-EPIC-ERX-US-008.2, AC-EPIC-CFG-US-019.3 | The approve dialog counts the whole pharmacy note, including the state statute and the 110-character universal footer, as "199/210". Does the 210-character limit include the auto-added statute and footer? If so, the physician has about 100 characters left. | /physician/cases/* → Confirm & approve dialog |
| 43 | OQ-VB-05 | AC-EPIC-AUDIT-US-004.2 | Do Last 7 / 30 / 90 days count calendar days (from midnight) or a rolling window from now, and in which timezone? | /admin#audit |
| 44 | OQ-VB-11 | AC-EPIC-CFG-US-016.1, AC-EPIC-CFG-US-016.2 | The closure calendar disables past dates, and hours are chosen in 30-minute steps with an on/off switch per day. Confirm that a closure cannot start in the past, and confirm the 30-minute granularity. | /admin#hours |

### Messages, wording & notifications (25)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-w1-14 | AC-EPIC-QUEUE-US-002.3 / 003.2 | Empty-state and no-match wording | QUE-004, 007, 030 |
| 2 | OQ-w2-07 | DEC-011.2 | Where the message is edited; how generic reasons map to library messages; message for several reasons; "you may reply" conflict | TS-VIS-009 |
| 3 | OQ-w2-08 | DEC-011.3 | Rejection SMS wording | TS-VIS-065 |
| 4 | OQ-w2-10 | DEC-012.2–3 | Source of the pre-filled referral text; referral email text; whether an In-Person Care Recommendation PDF is produced | TS-VIS-013, 014 |
| 5 | OQ-w2-17 | DEC-022.1 | Note-decline reasons and message text | TS-VIS-024 |
| 6 | OQ-w2-25 | QUEUE-007.2 | Concurrent review: in-review lock and the message to the second user | TS-VIS-035 |
| 7 | OQ-w3-10 | AC-EPIC-ERX-US-006.1 | Full transmission status list and wording; pickup tracking in Phase 1 (DP 41) |  |
| 8 | OQ-w3-16 | AC-EPIC-ERX-US-008.3 | Statute text per state and universal footer wording |  |
| 9 | OQ-w3-26 | AC-EPIC-CFG-US-001.1 | Required fields and validation messages in the builder (retired TS-FRM-007) |  |
| 10 | OQ-w4-11 | AC-EPIC-MSG-US-011.3 / AC-EPIC-MSG-US-016.1 | Whether every auto-replied message also reaches the physician queue or only a notification (O7). |  |
| 11 | OQ-w4-18 | AC-EPIC-MSG-US-016.2 | How a sent auto-reply is "corrected": a follow-up message or editing the stored reply. |  |
| 12 | OQ-w4-23 | AC-EPIC-MSG-US-020.2 | Channel per stage (email vs SMS); whether Thinkitive status emails replace the templates. |  |
| 13 | OQ-w4-25 | AC-EPIC-MSG-US-021.3 | What is sent when a variable has no value (drop the sentence, alternative text, or physician review). |  |
| 14 | OQ-w4-02 | AC-EPIC-MSG-US-002.2 | Empty-state text for an inbox search with no match. |  |
| 15 | OQ-w4-05 | AC-EPIC-MSG-US-003.1 | Message shown when a reply still has an unfilled variable. |  |
| 16 | OQ-w4-07 | AC-EPIC-MSG-US-003.3 | Whether prohibited wording typed into an own reply is blocked or only avoided in templates. |  |
| 17 | OQ-w5-44 | AC-EPIC-CFG-US-013.4 | Warning when a published list leaves no allowed state, and its text. |  |
| 18 | OQ-w5-47 | AC-EPIC-CFG-US-019.4 | No editor for FAQs, legal pages, consents or AVS templates in the design; which story owns them (019 vs 024)? Re-consent on consent change? |  |
| 19 | OQ-w5-48 | AC-EPIC-CFG-US-019.2 | Is an auto-sent reply still escalated (O7)? What are per-course variants? Starting template set (A7). <br>**Partly resolved (E-1028-12, E-1102-12):** Starting template set = client Autoresponder Templates + corrections PDFs; escalation and variants still open. |  |
| 20 | OQ-w5-51 | AC-EPIC-CFG-US-017.1 | Message text "Controlled substances can't be added." (SRS only); how the schedule is known (ScriptSure/NDC). |  |
| 21 | OQ-w5-09 | AC-EPIC-USR-US-003.2 | Invite field validation (required fields, email/mobile format, duplicate email) not stated. |  |
| 22 | OQ-w6-02 | AC-EPIC-AUTH-US-002.1 | Error text for wrong email/password and whether it hides which field is wrong ("Email or password is incorrect." SRS proposal) | TS-AUT-003, 023 message |
| 23 | OQ-w6-07 | AC-EPIC-AUTH-US-003.1 | Reset confirmation message text | TS-AUT-006, 007 |
| 24 | OQ-w6-09 | AC-EPIC-AUTH-US-004.1 | Invitation email wording and sender | TS-AUT-009 |
| 25 | OQ-w6-14 | AC-EPIC-AUTH-US-001.1 | Second-factor method (SMS, email, authenticator) and resend-code behaviour | TS-AUT-018 (retired TS-AUT-021) |

### Accessibility & non-functional (6)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-w1-46 | — | Accessibility criteria for provider screens | Accessibility dimension |
| 2 | OQ-w2-40 | — | Accessibility criteria for Visit Actions and CDS screens | Accessibility dimension |
| 3 | OQ-w3-38 | All | Accessibility criteria for the Provider Portal (none stated; no WCAG level assumed) |  |
| 4 | OQ-w6-25 | AC-EPIC-NFR-US-002.2 | Encryption algorithm (AES-256 vs SSE-S3/KMS) and key management | TS-NFR-003 |
| 5 | OQ-w6-39 | AC-EPIC-NFR-US-008.1 | WCAG 2.1 AA confirmation; Provider Portal in scope; audit report deliverable | TS-NFR-018 |
| 6 | OQ-w6-40 | AC-EPIC-NFR-US-008.2 | iOS/Android versions; unsupported-browser behaviour | TS-NFR-019, 020 |

### Other (98)

| # | OQ | AC | Question | Affects / route |
|---|---|---|---|---|
| 1 | OQ-w1-01 | AC-EPIC-QUEUE-US-001.1 | Do the queue KPI tiles stay (2026-10-29 removed them, A11/A22; 2026-11-03 design still shows them)? | DSH-001 expected set |
| 2 | OQ-w1-06 | AC-EPIC-RPT-US-002.4 | How is approval rate or change shown when the period or previous period has 0 visits? | DSH-022, 023 |
| 3 | OQ-w1-07 | AC-EPIC-RPT-US-002.4 | Which of the 5 layouts ship? | DSH-024 |
| 4 | OQ-w1-08 | AC-EPIC-RPT-US-003.1 | Are "Clarification requested" and "Closed – No Patient Response" Dashboard outcomes? | DSH-009 |
| 5 | OQ-w1-11 | AC-EPIC-RPT-US-003.4 | Launch states list (A7); is the state the eligibility state? | DSH-025 |
| 6 | OQ-w1-15 | AC-EPIC-QUEUE-US-003.2 | Partial-match rules and accepted DOB format | QUE-006 |
| 7 | OQ-w1-16 | AC-EPIC-QUEUE-US-003.3 / CASE-005.2 | How does the user open an earlier visit? | QUE-008; retired CHT-013 |
| 8 | OQ-w1-19 | AC-EPIC-QUEUE-US-006.2 | Which tab lists "Closed – No Patient Response" visits? | QUE-037, 040 |
| 9 | OQ-w1-23 | AC-EPIC-QUEUE-US-007.2 | Concurrent review: "in review" lock; can two users decide the same case? | QUE-048 |
| 10 | OQ-w1-25 | AC-EPIC-QUEUE-US-008.3 | Which visit is "Next case"? | QUE-022 |
| 11 | OQ-w1-26 | AC-EPIC-QUEUE-US-008.4 | Live refresh method and interval | QUE-023 |
| 12 | OQ-w1-27 | AC-EPIC-CASE-US-001.4 | Is time in queue shown in the header? | CHT-033 |
| 13 | OQ-w1-28 | AC-EPIC-CASE-US-002.1 | Where is the facesheet? | CHT-004 |
| 14 | OQ-w1-34 | AC-EPIC-CASE-US-007.3 | Are non-image documents (PDF) accepted and how do they open? | CHT-021 |
| 15 | OQ-w1-36 | AC-EPIC-CASE-US-010.3 | Who writes "Rules cannot assess" content, and where is it configured? | CHT-044 |
| 16 | OQ-w1-37 | AC-EPIC-CASE-US-011.2 | Final consent list; is approval blocked when a consent is missing? | CHT-026; retired CHT-028 |
| 17 | OQ-w1-38 | AC-EPIC-DEC-US-004.4 | Provider override after a "genuine mistake" (A13): Reopen visit / Decline | REF-014 |
| 18 | OQ-w1-39 | AC-EPIC-DEC-US-008.3 | Final list of care levels | REF-016 |
| 19 | OQ-w1-40 | AC-EPIC-DEC-US-008.3 | Can the provider open the patient-facing In-Person Care Recommendation PDF? | retired REF-008 |
| 20 | OQ-w1-42 | AC-EPIC-QUEUE-US-002.3 | Are status / category / urgency filters required (Dev Spec §3.1)? | QUE-028 |
| 21 | OQ-w1-45 | AC-EPIC-DEC-US-008.2 | Is a per-patient referral list needed beyond Visit History? | REF-015 |
| 22 | OQ-w2-06 | DEC-011.1 | Is at least one rejection reason mandatory ("No reason specified" in the prototype) | TS-VIS-061 |
| 23 | OQ-w2-09 | DEC-012.1 | Allowed levels of care | TS-VIS-012 |
| 24 | OQ-w2-13 | DEC-014.3 | How the note is signed; does clarification/escalation save without locking | TS-VIS-020 |
| 25 | OQ-w2-15 | DEC-019.1 | Can the physician change note dates/content before issuing | TS-VIS-022 |
| 26 | OQ-w2-16 | DEC-019.4 | Can an issued note be corrected or reissued | — |
| 27 | OQ-w2-19 | CLAR-002.3 | Which tab shows closed visits; reply after closure blocked or new visit | TS-VIS-026, 091 |
| 28 | OQ-w2-21 | DEC-011.3, 012.3, CLAR-002.3 | Confirm that Declined / Referred / Closed visits are final (no further decision) | TS-VIS-095–097 |
| 29 | OQ-w2-22 | — (retired TS-VIS-040) | Can a visit awaiting clarification be declined, and what happens to the open clarification | — |
| 30 | OQ-w2-23 | — (retired TS-VIS-043) | Physician view of note requests with out-of-range absence dates (EPIC-INTAKE-US-023 has no AC) | — |
| 31 | OQ-w2-24 | — (retired TS-VIS-045) | Decision on a pending visit whose patient account was deactivated | — |
| 32 | OQ-w2-27 | ERX-001.2 | Order behaviour for "Let my physician choose" | TS-VIS-042 |
| 33 | OQ-w2-28 | CDS-001.2 | Interaction source and severities shown (retired TS-CDS-026) | TS-CDS-001 |
| 34 | OQ-w2-29 | CDS-001.2 | Does a severe interaction block or warn; reason and audit when proceeding (retired TS-CDS-024, 025) | TS-CDS-022 |
| 35 | OQ-w2-30 | CDS-002.2 | Can the physician override a grayed option <br>**Partly resolved (E-1106-06):** Physician may prescribe outside the patient-visible list through the formulary with a reason; whether a greyed (allergy) option can be overridden directly is not stated. | TS-CDS-041 |
| 36 | OQ-w2-34 | CDS-005.2 | Period for "last fill too long ago" | TS-CDS-046 |
| 37 | OQ-w2-37 | CDS-006.3 | "Too soon" interval for duplicate therapy | TS-CDS-015 |
| 38 | OQ-w3-18 | AC-EPIC-ERX-US-010.2 | How the locked chart note documents a correction (addendum?) |  |
| 39 | OQ-w3-19 | AC-EPIC-ERX-US-010.2 | Whether and how the patient is notified of a correction; can a correction go to a different pharmacy |  |
| 40 | OQ-w3-21 | AC-EPIC-CFG-US-001.2 | Show-if rule format (several conditions, AND/OR) |  |
| 41 | OQ-w3-22 | AC-EPIC-CFG-US-001.3 | Final outcome list and what advisory, redirect and exit do; can the client add hard-stop logic without code (A23) |  |
| 42 | OQ-w3-23 | AC-EPIC-CFG-US-001.4 | Photo requirements edited in the questionnaire or in the condition's visit rules |  |
| 43 | OQ-w3-24 | AC-EPIC-CFG-US-003.1 | Whether the preview runs show-if rules and outcomes |  |
| 44 | OQ-w3-25 | AC-EPIC-CFG-US-003.3 | Whether an older version can be viewed in full or restored |  |
| 45 | OQ-w3-05 | AC-EPIC-ERX-US-002.3 | Whether "Confirm & send updated prescription" approves and transmits in one step or returns to the order |  |
| 46 | OQ-w3-06 | AC-EPIC-ERX-US-003.2 | Whether Request Clarification is required or optional for a material change |  |
| 47 | OQ-w3-07 | AC-EPIC-ERX-US-004.2 | Whether the pharmacy fax number is shown to the physician (A24) |  |
| 48 | OQ-w3-08 | AC-EPIC-ERX-US-011.2 | Search area for the physician's pharmacy list; request vs self-service patient pharmacy change |  |
| 49 | OQ-w3-09 | AC-EPIC-ERX-US-005.3 | Re-authentication before approval and licensure check before transmission in Phase 1 (Dev Spec §7.1, §7.4) |  |
| 50 | OQ-w4-14 | AC-EPIC-MSG-US-011.3 | Orange/red urine with Pyridium: auto-reply or physician review. |  |
| 51 | OQ-w4-19 | AC-EPIC-MSG-US-016.3 | Sample size when a month has fewer than 20 auto-replied threads. |  |
| 52 | OQ-w4-20 | AC-EPIC-MSG-US-016.3 | How the monthly sample is drawn and how a review is recorded. |  |
| 53 | OQ-w4-26 | — (retired TS-MSG-013) | Is approval or prescribing blocked while a clarification request is pending? No AC states it. |  |
| 54 | OQ-w4-27 | AC-EPIC-CFG-US-004.3 | Whether an archived condition can be restored; which status moves are allowed. |  |
| 55 | OQ-w4-32 | AC-EPIC-CFG-US-006.1 | Whether a Live condition must have a published questionnaire; meaning of "Standard". |  |
| 56 | OQ-w4-34 | AC-EPIC-CFG-US-022.1 | Editor for photo count, views and guidance (the design has only the on/off switch). |  |
| 57 | OQ-w4-39 | AC-EPIC-CFG-US-020.2 | What NDC look-up queries and fills in; handling of a missing or discontinued NDC (O12, A6). |  |
| 58 | OQ-w4-42 | AC-EPIC-CFG-US-014.2 | Whether a category can be removed or hidden, and what happens to its conditions. |  |
| 59 | OQ-w4-01 | AC-EPIC-MSG-US-002.2 | Inbox sort order (oldest first or priority first) and which topics are marked Priority. |  |
| 60 | OQ-w4-04 | AC-EPIC-NFR-US-005.3 | Physician scope: all patients or only assigned ones (affects which threads a second physician sees). |  |
| 61 | OQ-w4-09 | AC-EPIC-MSG-US-004.1 | Whether Resolve without a reply needs a reason, and its options. |  |
| 62 | OQ-w5-12 | AC-EPIC-USR-US-003.3 | Can a disabled user be re-enabled? Do a disabled Physician's open visits move? Does disabling end an open session? |  |
| 63 | OQ-w5-20 | AC-EPIC-CFG-US-016.2 | Validation of closure dates (end before start, past dates, overlaps) not stated. |  |
| 64 | OQ-w5-30 | AC-EPIC-CFG-US-021.3 | Does the audit entry hold old and new values (AUDIT-US-001.2 says yes for changes — confirm for settings)? |  |
| 65 | OQ-w5-31 | AC-EPIC-CFG-US-008.1 | Condition-specific age bands (ED 30–65): configurable here and checked from DOB? New hard-stop types need a release (SRS issue 15)? |  |
| 66 | OQ-w5-33 | AC-EPIC-CFG-US-008.3 | Can hard-stop rules be edited without a release (KD 17 vs A12)? |  |
| 67 | OQ-w5-40 | AC-EPIC-CFG-US-011.1 | Weight ranges (design: Under 40 kg / Over 120 kg) and reason texts; edge inclusivity. |  |
| 68 | OQ-w5-42 | AC-EPIC-CFG-US-013.1 | Updated restricted-state list pending from Dr. Perez (A7). |  |
| 69 | OQ-w5-43 | AC-EPIC-CFG-US-013.3 | Launch list values (Req Summary vs design) and where the list is used. |  |
| 70 | OQ-w5-45 | AC-EPIC-CFG-US-015.1 | Header says 50 conditions but 46 sections; which library version (attorney-reviewed) loads at go-live. |  |
| 71 | OQ-w5-50 | AC-EPIC-CFG-US-024.2 | Can an earlier FAQ version be restored? FAQ editor not in design; FAQ content not in any client document. |  |
| 72 | OQ-w5-52 | AC-EPIC-CFG-US-017.2 | Lorazepam (Pharmacy Toolkit, Flight Anxiety) and benzodiazepines (Rejection Library) to be removed. |  |
| 73 | OQ-w5-01 | AC-EPIC-USR-US-001.1 | Final profile field list (design adds photo, board certification, bio; NPI only in Team & access) and which fields are required; NPI format/validation rule. |  |
| 74 | OQ-w5-02 | AC-EPIC-USR-US-001.2 | Signature file types and size; whether the per-approval signature pad replaces or uses the stored image (EPIC-DEC-US-019). |  |
| 75 | OQ-w5-03 | AC-EPIC-USR-US-001.3 | Do documents already issued keep the details they were issued with? Are profile changes audit-logged (Configuration)? |  |
| 76 | OQ-w5-05 | AC-EPIC-USR-US-002.1 | Practice profile fields (no source lists them; no design screen). |  |
| 77 | OQ-w5-06 | AC-EPIC-USR-US-002.2 | Are the fax number and contact details held in the practice profile rather than the physician profile? |  |
| 78 | OQ-w6-01 | AC-EPIC-AUTH-US-002.1 | Landing page after sign-in (page requested vs portal home) | TS-AUT-001 expected landing |
| 79 | OQ-w6-03 | AC-EPIC-AUTH-US-002.1 | Whether disabling a user ends that user's open sessions | TS-AUT-004 |
| 80 | OQ-w6-04 | AC-EPIC-AUDIT-US-001.1 | Whether failed sign-in attempts are recorded in the audit log | TS-AUT-025 |
| 81 | OQ-w6-05 | AC-EPIC-AUTH-US-002.1 | Lockout rule for failed sign-ins (SRS: 15 min after 5) | TS-AUT-026 |
| 82 | OQ-w6-13 | AC-EPIC-AUTH-US-012.1 | Location of change password; current password / 2FA required; other sessions ended | TS-AUT-015, 016 |
| 83 | OQ-w6-16 | AC-EPIC-AUDIT-US-001.2 | Whether previous/new values of PHI fields are stored in full | TS-AUD-015 |
| 84 | OQ-w6-17 | AC-EPIC-AUDIT-US-001.3 | Category of sign-in events and patient-data changes | TS-AUD-004, 015, 020 |
| 85 | OQ-w6-19 | AC-EPIC-AUDIT-US-004.3 | Previous/new value display (design gap) | TS-AUD-006 |
| 86 | OQ-w6-20 | AC-EPIC-AUDIT-US-004.4 | Export format (CSV?) and design | TS-AUD-007 |
| 87 | OQ-w6-22 | AC-EPIC-AUDIT-US-006.1 | Where the visit trail is shown; is it the audit log filtered to the visit | TS-AUD-008 |
| 88 | OQ-w6-24 | AC-EPIC-NFR-US-002.1 | Plain HTTP redirected or refused; HSTS max-age and subdomains | TS-NFR-001, 002 |
| 89 | OQ-w6-26 | AC-EPIC-NFR-US-002.2 | HIPAA-eligible hosting + BAA verification ownership | TS-NFR-023 |
| 90 | OQ-w6-27 | AC-EPIC-NFR-US-003.2 | Signed-link behaviour at exactly 15:00 | TS-NFR-004 |
| 91 | OQ-w6-28 | AC-EPIC-NFR-US-003.3 | Removing a photo before submit vs no-delete rule | TS-NFR-005 |
| 92 | OQ-w6-29 | AC-EPIC-NFR-US-003.3 | Earlier ID kept as prior version on re-verification | TS-NFR-027 |
| 93 | OQ-w6-30 | AC-EPIC-NFR-US-003.4 | 7-year start point, file types covered, end-of-period handling | TS-NFR-006 |
| 94 | OQ-w6-32 | AC-EPIC-NFR-US-004.3 | PCI scope (SAQ A) and authorization hold vs no hold | TS-NFR-031 |
| 95 | OQ-w6-33 | AC-EPIC-NFR-US-005.3 | Physician patient scope (all vs assigned) and assignment | TS-NFR-011; W6-D10 |
| 96 | OQ-w6-35 | AC-EPIC-NFR-US-006.2 | Whether an inactive patient can sign in or be found in search | TS-NFR-012 |
| 97 | OQ-w6-38 | AC-EPIC-NFR-US-007.3 | Which provider screens must work on a phone | TS-NFR-016 |
| 98 | OQ-VB-08 | AC-EPIC-CFG-US-018.4 | Each licence has a "Show on the public credentials page" switch. The AC says the public page lists the licensed states from the record. May a licensed state be hidden from the public page? | /physician/account#profile (Medical licences) |
