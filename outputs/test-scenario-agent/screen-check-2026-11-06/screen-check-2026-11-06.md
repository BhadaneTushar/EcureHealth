# Screen check — design vs scenarios (2026-11-06)

Design: https://erica-khaki.vercel.app, captured fresh 2026-11-06: 76 pages, 1,899 controls, 1,156 clicks; 11 questionnaire walks; hard-stop, ID, note and DOB flows; provider case actions, messaging matrix, admin config. Evidence is in capture/.

Rule applied: AC > design. The design is UI evidence only. A conflict became an open question; no expected result was changed to match the design.

| Worker | Workbook / tabs | Updates | Adds | OQs | Design-only |
|---|---|---|---|---|---|
| PA | Patient 01 | 9 | 7 | 19 | 9 |
| PB | Patient 02, 03, 05, 06 | 14 | 8 | 26 | 8 |
| PC | Patient 04 | 11 | 7 | 15 | 4 |
| PD | Patient 07–10 | 6 | 7 | 13 | 6 |
| VA | Provider 01–06 | 2 | 6 | 12 | 6 |
| VB | Provider 07–16 | 3 | 8 | 12 | 8 |
| **Total** | | 45 | 43 | 97 | 41 |

Also: 47 QA-review rows in Patient tabs 01–08 (dropped by the first rewrite at 10:06) were restored from Drive revision 153 with their original IDs. NEW-PC-01 was dropped as a duplicate of TS-INTAKE-129.

Result: Patient Portal 835 scenarios (sheet), Provider Portal 768.

## All open questions from the screen check

| ID | Route | AC | Question |
|---|---|---|---|
| OQ-PA-01 | / and /conditions | AC-EPIC-WEB-US-001.1 | Design conflict: the home page has no "What brings you in today?" search bar or suggestion chips and lists condition names under each category. Search ("Search a condition or symptom") exists only on Browse all conditions. Which is correct? |
| OQ-PA-02 | /, /conditions, /categories/* | AC-EPIC-WEB-US-001.2 | Design shows 8 categories including "Chronic Medication Refill" and no "Musculoskeletal & Joints". Confirm the category list. |
| OQ-PA-03 | /conditions | AC-EPIC-WEB-US-001.4 | Design shows "All conditions 53" (AC sources say 45 / 50 / 51). Confirm the launch condition count. |
| OQ-PA-04 | footer on /, /categories/*, /physician-credentials, /coming-soon | AC-EPIC-WEB-US-008.1 | Design conflict: Privacy, Terms, HIPAA Notice and Contact jump to in-page anchors (#privacy, #terms, #hipaa, #contact) instead of their own pages. |
| OQ-PA-05 | /conditions, /conditions/* | AC-EPIC-WEB-US-008.1 | Browse all conditions and the condition pages show no footer. Must the footer appear on every public page? |
| OQ-PA-06 | / "Get treatment now" | AC-EPIC-WEB-US-009.1 | Design conflict: the visit-type chooser shows two options (New visit, Work or school note). There is no Prescription Refill option; refills are reached through "See refill visits" and the Chronic Medication Refill category. Related to AC-EPIC-WEB-US-013.1. |
| OQ-PA-07 | all public pages | AC-EPIC-WEB-US-003.2 | Not yet in design: no public screen states that the visit fee excludes medication cost paid at the pharmacy. |
| OQ-PA-08 | /visit/acne step 1 | AC-EPIC-ELIG-US-001.1 | Design conflict: the acne eligibility step asks "What was your biological sex assigned at birth?". The AC asks sex only for UTI, yeast infection, BV and ED. |
| OQ-PA-09 | /visit/<condition> step 1, / FAQ | AC-EPIC-ELIG-US-006.3 | Design states review hours of 7am–1am ET, 7 days a week, and shows the outside-hours warning on the eligibility step. Confirm the hours (BVA basis) and where the warning appears. |
| OQ-PA-10 | /visit/uti stop (under 18) | AC-EPIC-ELIG-US-002.2 | Design conflict: the under-18 stop message omits the advice to see a pediatrician or primary care physician. |
| OQ-PA-11 | /visit/<condition> stop screen | AC-EPIC-REF-US-001.1 | Not yet in design: the stop screen gives no type of care to seek, and offers "Change my answer" (see AC-EPIC-ELIG-US-002.4 clarification). |
| OQ-PA-12 | /visit/ed (South Carolina) | AC-EPIC-ELIG-US-002.1 | ED is stopped in South Carolina, which is not on the restricted list. Is this a per-condition block or an unlicensed state? The message says "not currently available in South Carolina". |
| OQ-PA-13 | /visit/<condition> DOB picker | AC-EPIC-ELIG-US-001.1 | The DOB picker starts at 1920. Confirm the oldest allowed date of birth (links OQ-s1-07). |
| OQ-PA-14 | /physician-credentials | AC-EPIC-WEB-US-011.2 | Design shows "Licensed in 48 states and Washington, DC", licence expiry dates, Active / Launch-state badges and an All / Launch states filter. Confirm what is shown (the AC already asks this). |
| OQ-PA-15 | / FAQ | AC-EPIC-WEB-US-010.3 | "Which states are you available in?" opens no answer in the design. |
| OQ-PA-16 | / How it works | AC-EPIC-WEB-US-010.1 | The design steps are: complete intake (3–5 min, "no account needed"), physician reviews, sent to pharmacy. "Pay only if approved" is a label, not a step. Confirm the step list. |
| OQ-PA-17 | /coming-soon | AC-EPIC-WEB-US-001.4 | The Coming soon page has a "Notify me" email form with a consent checkbox, but no story covers it. Is it in scope? If so, it needs a story and AC. |
| OQ-PA-18 | /conditions/uti, /conditions/acne | AC-EPIC-WEB-US-006.2 | Not yet in design: condition pages have no separate "typical symptoms" block. |
| OQ-PA-19 | /conditions/* | AC-EPIC-WEB-US-003.1 | Condition pages say "$0 — Also if referred or expired". Confirm that the website should state $0 for referred and expired visits. |
| OQ-PB-01 | /portal/account#security | AC-EPIC-AUTH-US-005.3 | Design vs AC conflict: Sign-in & security says "Two-factor authentication · Optional. We text a 6-digit code each time you sign in."; AC says 2FA is mandatory with no setting to turn it off. Which is right? (The design also implies SMS as the method — confirm.) |
| OQ-PB-02 | /sign-in?returning=1 | AC-EPIC-AUTH-US-005.3 | Not yet in design: returning sign-in goes straight to the portal ("Welcome back, Sarah") with no two-factor code step. |
| OQ-PB-03 | /sign-in | AC-EPIC-AUTH-US-005.1, AC-EPIC-AUTH-US-006.1 | Not yet in design: no "Forgot password" link, reset-request or set-new-password screens were found. |
| OQ-PB-04 | /sign-in?returning=1 | AC-EPIC-AUTH-US-005.1 | The design prototype signs in on an empty email/password submit; the AC and TS-AUTH-006 expect refusal. Confirm the build validates. |
| OQ-PB-05 | /sign-in | AC-EPIC-WEB-US-004.2, AC-EPIC-WEB-US-004.3 | The design prototype accepts a wrong/empty activation code and a weak/short password (no "That code isn't right…" or password-rule message). Confirm the build validates. |
| OQ-PB-06 | /sign-in → /portal/visit | AC-EPIC-WEB-US-004.4 | Design vs AC conflict: after activation the design shows "Picking up where you left off · Your answers were saved." and opens the ID step; the questionnaire appears to be answered before the account exists (sign-in side panel "UTI visit · Question 3 of 6"). The AC says the questionnaire opens in the portal after activation. |
| OQ-PB-07 | /portal/account (Edit personal information) | AC-EPIC-AUTH-US-007.2 | Design vs AC conflict: email is edited directly in the profile dialog with "Save changes"; there is no verification-code step for the new email. |
| OQ-PB-08 | /portal/account (Edit personal information) | AC-EPIC-AUTH-US-007.1 | The design lets the patient edit Sex assigned at birth (Female/Male), legal name and DOB in one dialog; AC-007.1.3 leaves sex editing open — confirm. |
| OQ-PB-09 | /portal/account (Edit personal information) | AC-EPIC-FUL-US-008.2 | Design vs AC: one "Home address" line plus City, State, ZIP; no separate optional Apartment field. |
| OQ-PB-10 | visit flow (idstep / qwalks) | AC-EPIC-FUL-US-008.1 | Not yet in design: no home-address step in the first-visit flow (ID → pharmacy → note → payment). |
| OQ-PB-11 | visit pharmacy step | AC-EPIC-FUL-US-001.3 | Design vs AC: search offers device location or ZIP only; no pharmacy-name or street-address search. The result list/map and distance were not captured. |
| OQ-PB-12 | visit pharmacy step | AC-EPIC-FUL-US-001.4 | The design disables Continue until a pharmacy is chosen; the AC says Continue is blocked with "Choose a pharmacy for your prescription." Disabled button or message? |
| OQ-PB-13 | visit pharmacy step | AC-EPIC-FUL-US-003.1 | Not yet in design: the "Save as my preferred pharmacy" option is missing from the visit pharmacy step (Account › Pharmacy › Change exists). |
| OQ-PB-14 | visit pharmacy step | AC-EPIC-FUL-US-001.3 | ZIP search validation ("Enter a 5-digit ZIP code") is design-only; confirm the rule and text. |
| OQ-PB-15 | visit flow (qwalks acne/htn/uti) | AC-EPIC-FUL-US-005.1, AC-EPIC-FUL-US-005.2, AC-EPIC-FUL-US-005.3 | Not yet in design: no consent step ("Please confirm before submitting", the five statements, legal consent links, optional SMS consent) in the visit flow questionnaire → pharmacy → note → payment → submitted. |
| OQ-PB-16 | visit flow (payment step) | AC-EPIC-FUL-US-006.1, AC-EPIC-FUL-US-006.2 | Not yet in design: no review screen before submit; the payment step ("Pay for your visit · Paying sends your visit to your physician") submits the visit. |
| OQ-PB-17 | /portal/account#consents | AC-EPIC-FUL-US-005.4 | The design shows consent records with month/year only ("Signed September 2025"), with no document version or time; records: Telemedicine consent, HIPAA Privacy Notice, Asynchronous care disclosure, SMS opt-in. |
| OQ-PB-18 | visit flow (note step) | AC-EPIC-FUL-US-006.1 | The design shows "Work note +$15.00" (School note shows no price); no AC states the add-on price. Confirm the price(s) and the total shown. |
| OQ-PB-19 | visit flow (Drug allergies / Current medications) | AC-EPIC-MED-US-004.3 | Not yet in design: the returning-patient line "(For returning patients: Please review and update…)" is not shown; current medications are pre-filled. |
| OQ-PB-20 | visit flow (Treatment preference) | AC-EPIC-MED-US-002.4 | The acknowledgement "I understand my physician may change the medication…" was not visible in the captured treatment step; Submit questionnaire stayed disabled after a medication was chosen. Confirm the acknowledgement control and wording. |
| OQ-PB-21 | visit flow (Treatment preference) | AC-EPIC-MED-US-003.1, AC-EPIC-MED-US-003.2 | Captured option labels show strength only (e.g. "Cephalexin 500 mg"); form/directions and the details (side effects, when to seek care) were not visible. |
| OQ-PB-22 | visit flow (Treatment preference) | AC-EPIC-MED-US-005.1 | After a Macrobid allergy was declared, both Macrobid forms were still listed; the greyed state, the "Not available: …" reason and the "N options are unavailable" summary were not seen. Confirm the gray-out is designed. |
| OQ-PB-23 | visit flow (pregnancy question) | AC-EPIC-MED-US-005.2 | Pregnancy answers include "Possibly" and "Trying to conceive"; which gray-out applies to each? |
| OQ-PB-24 | visit flow (Drug allergies) | AC-EPIC-MED-US-004.1 | The walk typed an allergy and also ticked "No known drug allergies" and could continue; confirm how the contradiction is handled (TS-MED-027). |
| OQ-PB-25 | visit flow (Verify your identity) | AC-EPIC-IDV-US-001.2 | The design offers "Using a passport? It has no back, skip this photo" for ID back; the AC requires ID back (the ID-back requirement itself is open). Confirm the passport rule. |
| OQ-PB-26 | visit flow (Verify your identity) | AC-EPIC-IDV-US-001.2 | The design shows Selfie "After your ID · Locked" until the ID photos are added; confirm this ordering rule. |
| OQ-PC-01 | /portal?new-visit=htn-refill | AC-EPIC-INTAKE-US-001.2 | The step total changes mid-form (HTN "Step 5 of 21" → "Step 6 of 22" after choosing Home blood pressure monitor). Is a changing total acceptable, or should the count be fixed per condition? |
| OQ-PC-02 | /portal?new-visit=uti | AC-EPIC-INTAKE-US-001.2 | Confirm "None of the above" clears other choices on multi-select questions (AC item 4 is open); the design behaviour could not be confirmed from the walk. |
| OQ-PC-03 | /portal?new-visit=uti, acne, htn-refill | AC-EPIC-INTAKE-US-001.2 | The design accepts "No known drug allergies" / "No current medications" ticked together with a typed allergy or medication. Should the combination be blocked? |
| OQ-PC-04 | /portal?new-visit=htn-refill; worknote | AC-EPIC-INTAKE-US-006.2, AC-EPIC-INTAKE-US-009.2, AC-EPIC-INTAKE-US-001.3 | Design vs AC conflict: mid-form stop screens ("In-person visit required" when HTN is not diagnosed; "In-person evaluation recommended" on Worsening) offer "Change my answer". AC 009.2 says Worsening ends the request. May the patient change the answer and continue? |
| OQ-PC-05 | /portal?new-visit=worknote step 6 | AC-EPIC-INTAKE-US-009.3 | Design vs AC conflict: the design uses "First day / Last day of absence" (inclusive) and disables Continue when both are the same day; the AC uses a return date with the message "Return date must be after the start date." Is a one-day note allowed, and which wording applies? |
| OQ-PC-06 | /portal?new-visit=uti, add-on note step | AC-EPIC-INTAKE-US-011.2 | Design vs AC conflict: the add-on note calendar accepted a first day of absence four weeks ahead (Dec 4 on Nov 6). What are the latest allowed first and last days? |
| OQ-PC-07 | /portal?new-visit=htn-refill step 3 | AC-EPIC-INTAKE-US-007.3, AC-EPIC-INTAKE-US-007.2 | Design vs AC conflict: label photos are "Strongly recommended" (optional), with "JPG or PNG · Max 10 MB"; the AC says all three are required. Design slot labels: Patient name on label / Dose and directions / Last refill date — confirm. |
| OQ-PC-08 | /portal?new-visit=acne step 7 | AC-EPIC-FUL-US-007.1, AC-EPIC-FUL-US-007.2, AC-EPIC-FUL-US-007.3 | Design vs AC conflict: Facial Acne shows 2 photo slots ("Affected area", "Close-up") inside the questionnaire, before submit; the AC/CIF say 3 slots (front, right 90°, left 90°) and a step after screening. File hint "JPEG, PNG or HEIC · Max 10 MB · At least 1080 px" — confirm the rules. |
| OQ-PC-09 | /portal?new-visit=htn-refill step 22 | AC-EPIC-INTAKE-US-016.2 | The design offers 30-day and 90-day supply only; the Refill CIF offers 30, 60 and 90. Which options apply, and is 90 days conditional on a BMP? |
| OQ-PC-10 | /portal?new-visit=htn-refill step 7 | AC-EPIC-INTAKE-US-015.1 | The design shows the HTN symptoms as one checklist with "None of the above"; the AC says a Yes/No answer per symptom. Confirm the format. |
| OQ-PC-11 | /portal?new-visit=htn-refill steps 10, 14, 18–21 | AC-EPIC-INTAKE-US-016.1, AC-EPIC-INTAKE-US-008.2 | The design asks questions that are in no AC: pregnancy (HTN); "Any allergies changed or updated since your last visit?"; "Do you monitor your blood pressure at home regularly?"; "In the past 3 months, have most of your home readings been below 130/80?"; "Have you seen your primary care provider or cardiologist in the past 12 months?"; "Date of last in-person visit for blood pressure management". Add them to the AC, or remove them from the design? |
| OQ-PC-12 | /portal?new-visit=htn-refill steps 8–9 | AC-EPIC-INTAKE-US-008.2 | The design asks "Have you had a basic metabolic panel (BMP) in the past 12 months?" (Yes / No / Not sure) with an optional upload, instead of the BMP date. Which applies? |
| OQ-PC-13 | /portal?new-visit=htn-refill step 3 | AC-EPIC-INTAKE-US-006.3 | The design uses radio lists for frequency and adds "How many tablets per dose?" (½–2); the AC says dropdowns for medication, dose and frequency. Confirm the fields and control type. |
| OQ-PC-14 | /portal?new-visit=uti (walk "last") | AC-EPIC-INTAKE-US-003.1 | No mid-questionnaire emergency (911) screen appeared in any walk; "Feeling very unwell, confused, or faint" led to the In-Person Care Recommendation (Urgent Care) with a "Having a medical emergency?" block. Discussion Point 4 is still open. |
| OQ-PC-15 | /portal?new-visit=uti In-Person Care Recommendation | AC-EPIC-REF-US-003.2 | The "Condition" row on the recommendation shows a generic sentence ("Based on the information you provided…") instead of the condition name. Confirm the condition is named, as the AC requires. |
| OQ-PD-01 | /portal/visits, /portal (home), /portal/payments | AC-EPIC-PORTAL-US-001.1 | Design vs AC conflict: the design shows visit outcomes 'Treated', 'Not treated', 'Submitted', 'Referred' and a separate 'Payment failed' status; the AC list is Submitted, Under review, Clarification requested, Approved, Referred, Not approved, Closed – No Patient Response. Which patient-facing labels are final, and how does an approved visit with a failed payment appear? |
| OQ-PD-02 | /portal?new-visit=1, /portal/payments receipt | AC-EPIC-INTAKE-US-018.3 | Design vs AC conflict on the note fee: the visit chooser shows 'Work or school note $39.99' (standalone visit) while visit EH-20261020-0388 and its receipt show a 'Work/school note $15.00' add-on. Which pricing applies, and is the note both a standalone visit type and an add-on? |
| OQ-PD-03 | /portal?new-visit=1 | AC-EPIC-PORTAL-US-006.1 | Design vs AC conflict: AC says the portal New visit opens new visit and refill options; the design chooser offers 'New visit' and 'Work or school note', with refill reached through the 'Chronic Medication Refill' category. Is that acceptable as the refill option? |
| OQ-PD-04 | /portal/visits (EH-20261101-0274) | AC-EPIC-REF-US-004.2 | Design inconsistency: the Visits list shows 'In-person care · Primary care' while the recommendation shows 'Recommended level of care: Urgent Care'. AC levels are Urgent Care or Emergency only; should 'Primary care' appear at all? |
| OQ-PD-05 | /portal (home), /portal/prescriptions | AC-EPIC-PAY-US-010.1 | A prescription held by a failed payment is labelled 'Waiting for approval' although the physician already approved the visit. What label should the patient see for a held prescription? |
| OQ-PD-06 | /portal/visits drawer (in queue) | AC-EPIC-NOTIF-US-006.1 | The in-queue visit says 'We'll text you when there's a decision.' For a patient without SMS consent no text is sent; should this copy change by consent? |
| OQ-PD-07 | /portal/messages?thread=th-1 | AC-EPIC-MSG-US-009.4 | Design vs AC conflict: AC names the onward options 'Start a new visit' and 'This did not answer my question'; the design shows a 'Reopen' button with reasons 'The answer doesn't match my situation', 'I still have the same problem', 'I need my physician to look at this', 'I have a new problem' (marked as prototype labels pending MSG-05). Confirm the button label and the four reasons. |
| OQ-PD-08 | /portal/messages?new=1, /portal/messages?thread=th-1 | AC-EPIC-MSG-US-007.3, AC-EPIC-MSG-US-009.4 | Design vs AC conflict: the New message visit picker lists visits from Sep 2025 and a referred visit, and a Sep 2025 resolved thread can be reopened, although messaging and reopening are limited to the visit's 7-day window. Confirm that closed-window, referred and not-approved visits are excluded. |
| OQ-PD-09 | /portal?new-visit=1 → Work or school note | AC-EPIC-INTAKE-US-018.2 | The design lets the patient choose 'General note' or 'Clinical note' at the start of a note visit. Confirm the patient (not the Physician) picks the format (dev feedback question on EPIC-INTAKE-US-018). |
| OQ-PD-10 | /portal/account#notifications | AC-EPIC-NOTIF-US-006.2 | The captured Notifications section shows the descriptions of text and email updates but no visible on/off controls were recorded. Confirm the section has the on/off switches the AC requires. |
| OQ-PD-11 | /portal/payments | AC-EPIC-PAY-US-007.2 | The design shows no receipt action for $0 entries (referred, not charged). Confirms one option of the open AC question (receipt for $0 visits) — please confirm. |
| OQ-PD-12 | /portal (home) visit tracker | AC-EPIC-PORTAL-US-012.1 | Tracker steps in the design read Submitted → Under review → Decision → Prescription sent; the AC says '… → prescription received'. Which last step label applies? |
| OQ-PD-13 | clarification stepper | AC-EPIC-CLAR-US-001.2 | Design vs AC conflict: AC says the patient types a reply to each question; the design offers fixed choices (Yes / No / I'm not sure; 'The name and dose are correct' …) with an optional 'Add a detail', and free text only on some questions. Are physician questions structured choices, free text, or both? |
| OQ-VA-01 | /physician/dashboard | AC-EPIC-RPT-US-002.1 | Design vs AC conflict: the signed-in user labelled "Physician" sees the Dashboard tab and its figures. The AC says a user with the Physician role cannot. Is Dr. Perez shown as Super Admin + Physician, or does the design need the tab hidden for Physicians? TS-DSH-014 stays on the AC. |
| OQ-VA-02 | /physician/dashboard | AC-EPIC-RPT-US-003.1 | Design shows a "Referral rate" figure in Outcomes, plus the outcomes "Clarification requested" and "Closed – No Patient Response". None are in the AC. Confirm whether they ship. |
| OQ-VA-03 | /physician (Pending review) | AC-EPIC-QUEUE-US-002.2 | Design shows the visit type "Work or school note" with a sub-label "School note" / "Work note". The AC says the type is "Work note". Confirm the label. |
| OQ-VA-04 | /physician/cases/EH-Q-1001 › Refer — In-Person | AC-EPIC-DEC-US-012.1 | Design vs AC conflict: the Refer dialog's confirm button is enabled with no level of care chosen, and the decision panel then shows an empty Care level. The AC requires a choice of level. TS-VIS-067 stays on the AC. |
| OQ-VA-05 | /physician/cases/* › Refer — In-Person | AC-EPIC-DEC-US-012.2 | Still not in the 2026-11-06 design: the Refer dialog has no pre-filled or editable patient message and no optional clarifying note. TS-VIS-013 stays on the AC. |
| OQ-VA-06 | /physician/cases/* › Reject Visit | AC-EPIC-DEC-US-011.2 | Still not in the 2026-11-06 design: the Reject dialog has only reasons and an internal chart note, with no pre-filled or editable patient message. The confirmation still says "Message released to the patient". TS-VIS-009 stays on the AC. |
| OQ-VA-07 | /physician/cases/* › Approve & transmit prescription | AC-EPIC-ERX-US-005.3 | Design adds a "Confirm it's you" step (password + 6-digit authenticator code) after Approve & transmit prescription, but AC-EPIC-DEC-US-009.1 says one confirmation runs the approval. Confirm that re-authentication is required, how often (every approval or per session), and the method (also AC-EPIC-AUTH-US-001.3). |
| OQ-VA-08 | /physician/cases/* › Escalate / Flag | AC-EPIC-QUEUE-US-006.5 | Design Escalate / Flag lists 8 reasons (Refer to covering physician, Flag for quality review, Complex clinical picture, Specialist review needed, Flag for follow-up in 7 days, Potential safety concern, Unusual drug interaction, Protocol edge case) and confirms "Escalated and flagged.". Which tab lists escalated visits, who is notified for "Refer to covering physician", and is the chart note left unlocked (AC-EPIC-DEC-US-014.3)? |
| OQ-VA-09 | /physician/cases/EH-Q-1035 | AC-EPIC-CASE-US-001.1 | Design vs AC conflict: the standalone note visit header shows no sex and no identity state (and has no Photos tab). AC-EPIC-CASE-US-001.1/.2 require both on the header. Does identity verification apply to note-only visits? |
| OQ-VA-10 | /physician/cases/EH-Q-1004 | AC-EPIC-CDS-US-006.1 | Design shows "Refill limit: 1 of 2 used this year", while the AC says approved bridge refills "in the last 12 months". Is it rolling 12 months or the calendar year, and is a refill exactly 365 days old counted? The same case's Visit History shows "Medications prescribed via Ecura: None", which contradicts "1 of 2 used" (demo data). |
| OQ-VA-11 | /physician (Awaiting clarification), /physician/cases/EH-Q-1010 | AC-EPIC-CLAR-US-002.1 | How is time left shown near expiry (under 1 hour: minutes, "less than 1 hour", or "0 h")? Design shows "42 h left" in the row and "Expires in about 42 hours" on the case. |
| OQ-VA-12 | /physician/dashboard | AC-EPIC-RPT-US-002.2 | For the period edges: does "7 days" include today, and which time zone defines midnight for Today? (Extends the existing period clarification.) |
| OQ-VB-01 | /physician/cases/* → Approve & Prescribe → Approve & transmit; Edit Rx → Confirm & send | AC-EPIC-AUTH-US-001.2 | Design vs AC conflict: the design asks "Confirm it's you" (password + 6-digit authenticator code) before an approved or edited prescription is transmitted. The AC leaves re-authentication before prescribing open. Is it required, and is the method password + authenticator code? |
| OQ-VB-02 | /physician/cases/* → Confirm & approve dialog | AC-EPIC-ERX-US-008.2, AC-EPIC-CFG-US-019.3 | The approve dialog counts the whole pharmacy note, including the state statute and the 110-character universal footer, as "199/210". Does the 210-character limit include the auto-added statute and footer? If so, the physician has about 100 characters left. |
| OQ-VB-03 | /physician/account#profile | AC-EPIC-USR-US-001.1 | Design vs AC conflict: the profile shows photo, name, credentials, board certification, signature and bio, but no NPI field (NPI is shown only in Team & access). The AC says the clinician edits name, credentials and NPI on the profile. Where is the NPI edited? |
| OQ-VB-04 | /admin#practice | AC-EPIC-USR-US-002.1, AC-EPIC-USR-US-002.2 | The design now has a Practice profile screen (legal name, website, email, phone, fax, street address, city, state, ZIP). Confirm these are the fields, and that the prescription's practice contact and fax come from here. |
| OQ-VB-05 | /admin#audit | AC-EPIC-AUDIT-US-004.2 | Do Last 7 / 30 / 90 days count calendar days (from midnight) or a rolling window from now, and in which timezone? |
| OQ-VB-06 | /admin#audit | AC-EPIC-AUDIT-US-004.4 | Not yet in design: no Export control was found on the Audit log tab, but the AC requires exporting the current filter. Where is export offered? |
| OQ-VB-07 | /admin#restrictions | AC-EPIC-CFG-US-011.1 | Design vs AC conflict: the design lists restriction types not in the AC (Trying to conceive, Age 65+, BMI, Medical condition, Current medication), and Add restriction has only Name and Answer type, with no patient-facing short reason (AC item 5). Confirm the types, and where the reason is set. |
| OQ-VB-08 | /physician/account#profile (Medical licences) | AC-EPIC-CFG-US-018.4 | Each licence has a "Show on the public credentials page" switch. The AC says the public page lists the licensed states from the record. May a licensed state be hidden from the public page? |
| OQ-VB-09 | /admin#team | AC-EPIC-USR-US-003.2, AC-EPIC-USR-US-003.4 | Invited users have Resend invite, Open invite email and Cancel invite actions. The roles shown include Owner, Practice admin and (in the audit log) Nurse practitioner. Confirm the invite actions and the role names against Super Admin / Physician / Staff. |
| OQ-VB-10 | /physician/account#security | AC-EPIC-AUTH-US-001.1 | Sign-in & security shows Authenticator app (On / Set up again) and Recovery codes. Confirm the second-factor method is an authenticator app, and whether recovery codes are in scope (no story covers them). |
| OQ-VB-11 | /admin#hours | AC-EPIC-CFG-US-016.1, AC-EPIC-CFG-US-016.2 | The closure calendar disables past dates, and hours are chosen in 30-minute steps with an on/off switch per day. Confirm that a closure cannot start in the past, and confirm the 30-minute granularity. |
| OQ-VB-12 | /admin#medications | AC-EPIC-CFG-US-020.2 | Add medication also has Variant, Labeler, Sent with, OTC, Brand only and Notes, which are not in the AC. Confirm these fields and what they do. |

## Design-only elements (no story — for the BA)

| Worker | Route | Element | Note |
|---|---|---|---|
| PA | all pages | "Public website / Patient portal / Provider portal" demo navigator popup | Prototype navigation, not product |
| PA | /conditions/* | "What you'll need" list (photos, photo ID, pharmacy, card) | No AC; candidate for AC-EPIC-WEB-US-006.2 |
| PA | /conditions/uti, /conditions/htn-refill | "When to get in-person care" expandable red-flag guidance | No story on the website; clinical content would need CIF backing |
| PA | /coming-soon | Notify-me email form, consent checkbox, validation messages "Enter a valid email address." / "Please confirm you agree to receive email about this condition." | No story (OQ-PA-17) |
| PA | / | "Ecura Health plans to offer care in California, Connecticut, Florida, … Wisconsin" banner | No AC; future tense is consistent with AC-EPIC-WEB-US-010.4 |
| PA | /physician-credentials | All / Launch states filter and licence expiry badges | OQ-PA-14 |
| PA | /conditions | "Back" control returns to the previous browser page (blank on a direct load) | No AC |
| PA | /conditions/worknote | Note limits (1/month, 3/6 months, 6/year), "Not accepted for" list, General vs Clinical note choice | Not design-only: covered by INTAKE-017 / INTAKE-018 (tabs 04 and 09, other workers) |
| PA | /visit/htn-refill step 1 | "Has hypertension been diagnosed by a licensed physician?" gate with in-person stop | Not design-only: AC-EPIC-INTAKE-US-006 (tab 04, other worker) |
| PB | /portal/account | Header "Account holder · ID verified · Patient since September 2025 · 8 visits" | Patient-visible ID status has no AC (relates to EPIC-PORTAL-US-001, OQ-s5-05) |
| PB | /portal/account | "Your information is private · Protected under HIPAA · See consents" | Informational link to Consents |
| PB | /portal/account (Edit personal information) | "Use your legal name, as it appears on your ID." hint; Save changes disabled until a value changes | UI behaviour only |
| PB | /portal/account#pharmacy | Change dialog "Choose your preferred pharmacy · Search retail pharmacies near <home city>"; Save pharmacy disabled until a pharmacy is picked | UI behaviour only |
| PB | /portal/account#security | "Signed out after 2 hours of inactivity." text | Consistent with AC-EPIC-AUTH-US-010.1; display not required by any AC |
| PB | /sign-in | Marketing side panel (Intake / Physician review / Pharmacy / Pricing slides, Pause slides) | No story |
| PB | visit pharmacy step | "Your prescription will be sent electronically and ready within a few hours of physician approval." | Copy only; no AC |
| PB | visit flow (Verify your identity) | "Your ID stays on your record for pharmacy verification. No driver's license? Other reliable forms of ID are accepted." | Matches the intent of AC-IDV-001.4.1; ID types are open in AC-IDV-001.2.5 |
| PC | /portal?new-visit=<condition> step 1 | "Which state are you physically in right now?" is step 1 of every in-portal questionnaire, with "Ecura Health is not available in all states." | Belongs to EPIC-ELIG-US-003 (tab 01, worker PA) and AC-EPIC-PORTAL-US-013.2 item 2; not added here. |
| PC | /portal?new-visit=acne step 2 | "Do your symptoms match the description of Facial Acne?" (Yes / I'm not sure) | CIF question; covered generically by TS-INTAKE-002 (condition-specific CIF). |
| PC | /portal?new-visit=worknote intro | General / Clinical note choice on the intro card before the questions, plus "~2 hours", "After 3–5 min of questions", "$0 also if referred or expired" | Note-format rules are covered by TS-INTAKE-092; the timing figures are in no AC. |
| PC | add-on note step | Add-on note price "+$15.00" and total $54.99 | Price TBD in AC-EPIC-WEB-US-003.3; TS-INTAKE-110 checks the total update without fixing the amount. |
| PD | /portal/visits, /portal/payments | Sortable column headers (Visit, Submitted, Treatment, Outcome, Charged / Date, Card used, Payment status, Amount) | No story mentions sorting |
| PD | /portal/visits | '+ Note' badge on visits with a work/school note | Visit-type display is an open AC question (AC-EPIC-PORTAL-US-003.1.5) |
| PD | /portal/messages | 'How messages work' link | No story covers a messaging help page |
| PD | /portal/payments receipt | Statement number (RCT-…) and card authorization code on the receipt | Not in the AC receipt field list |
| PD | /portal/prescriptions | Rx reference number (RX-…) and 'Preferred pharmacy · all N prescriptions were sent here' panel with Change → Account | Not in AC-EPIC-PORTAL-US-007.1; the Change link edits the account's preferred pharmacy (tab 03 scope) |
| PD | /portal/visits drawer | 'About pharmacy status' explainer button | Possibly the fixed pharmacy explanation of AC-EPIC-PORTAL-US-001.4 — confirm |
| VA | /physician, /physician/dashboard (header) | Search patients ⌘K | Prototype defect: opening it shows "This page couldn't load". The behaviour is covered by TS-QUE-033 (AC-EPIC-QUEUE-US-003.2); report to design, not a story gap. |
| VA | /physician (profile menu) | "Decline card on approval" toggle | Demo control that simulates a declined card; not a product feature. |
| VA | /physician/cases/EH-Q-1001 | "Verify identity" action on a case with ID pending | Marks the ID verified and "Saved to the patient record for future visits". No Provider story covers a manual physician identity verification (no IDV story in the Provider Portal tab). |
| VA | /physician/cases/EH-Q-1001 › Reject Visit → confirm | Decision panel shows "Care level: Urgent care" after a rejection | A rejection carries no level of care in any AC. Likely demo carry-over; flag to design. |
| VA | /physician/cases/* (side panel) | Pharmacy "Change" on any pending case, and the "Pharmacy in CT · patient declared OH" flag | Out of scope for tabs 01–06. These belong to EPIC-ERX-US-004/007/011 in tab 07 (worker VB). |
| VA | /physician?tab=refunds | Refunds sub-filters Requested / Refunded / All, "Issue refund" and the request detail with Decline / Approve refund | Listing is covered by TS-QUE-018. Filters and actions belong to EPIC-PAY-US-002/013 in tab 12 (worker VB). The design has no "Declined" filter, although AC-EPIC-PAY-US-002.1 lists declined. |
| VB | /physician (user menu) | "Decline card on approval" toggle | Demo control in the prototype; not a product feature |
| VB | /physician/account#security | Recovery codes (View new codes) | No story; see OQ-VB-10 |
| VB | /physician/account#profile | Upload photo, Board certification, Bio | Not in AC-EPIC-USR-US-001.1; they may feed the public credentials page (EPIC-WEB-US-011, Patient Portal tab) |
| VB | /admin#team | Rows per page (10 / 25 / 50 / 100) and pagination | No AC |
| VB | /admin#medications | Variant, Labeler, Sent with, OTC, Brand only, Notes | See OQ-VB-12 |
| VB | /admin#restrictions | Restriction types Trying to conceive, Age, BMI, Medical condition, Current medication | See OQ-VB-07 |
| VB | /admin#team → Add user | Per-user permission switches ("4 of 5") | Already open in AC-EPIC-USR-US-005.4 item 2 |
| VB | /physician (header) → Search patients ⌘K | Opens "This page couldn't load" | Design defect; it belongs to EPIC-QUEUE-US-003 (tab 02, worker VA) |

---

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


---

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


---

# Screen check PC — Patient tab "04 Condition & Assessment" (2026-11-06)

Evidence: fresh capture of https://erica-khaki.vercel.app on 2026-11-06:
- `capture/qwalks.log` and `qwalk-*.json`: UTI ×5, HTN refill ×3, work note ×2, acne ×1
- `capture/notestep.log`
- the new-visit chooser in `capture/extras.log`

The AC wins over the design. Conflicts are logged as OQ-PC-NN; no scenario's expected result was changed to the design.

**Counts:** 11 updates · 8 adds (NEW-PC-01…08) · 15 OQs · 4 design-only items · 6 screen groups checked.

**Walk limitations:**
- The "uti-ny" walk selected Alabama: the state argument was split by the shell. Restricted-state behaviour is therefore not evidenced here; worker PA covers it with `hardstop.log`.
- HTN "flag" and "last" both stopped at the diagnosis question, so HTN red-flag answers further in the form were not walked.

## Screen-by-screen checklist

| Route / step | Elements checked | Covered by | Gap fixed | Conflict |
|---|---|---|---|---|
| UTI step 1 (state) + after-hours banner | state combobox, "not available in all states", banner "7am–1am ET, 7 days a week" | TS-INTAKE-031..036 | TS-INTAKE-032 test data (hours boundary) | state step → design-only (tab 01) |
| UTI steps 2–6 (history, symptoms, systemic, onset, risk factors) | radio/multi-select, "None of the above", step "n of 10" | TS-INTAKE-001, 003, 005, 006, 007 | NEW-PC-01 (None of the above exclusivity) | OQ-PC-02 |
| UTI step 7 (pregnancy) | conditional pregnancy question | TS-INTAKE-003 | — | — |
| UTI step 8 / Acne step 3 (drug allergies) | drug checkboxes, "No known drug allergies", free text | TS-INTAKE-011, 014 | NEW-PC-02 (contradictory answers) | OQ-PC-03 |
| UTI step 9 / Acne step 4 (medication history) | antibiotics in 6 months, "No current medications", free text | TS-INTAKE-011 | NEW-PC-02 | OQ-PC-03 |
| UTI step 10 (treatment preference) | choose medication / let physician choose | tab 05 (MED); not in scope | — | — |
| UTI submit → In-Person Care Recommendation | header, patient, date, condition row, level of care, no fee | TS-REF-009..014, TS-INTAKE-024 | — | OQ-PC-15 (condition not named); OQ-PC-14 (no 911 screen) |
| Every step: Close (x), Back | exit mid-form, back navigation | TS-INTAKE-016 (browser back/refresh) | NEW-PC-03 (Back + hidden conditional), NEW-PC-04 (Close → resume) | — |
| HTN step 2 (diagnosed?) "No" | immediate stop screen, "Return to conditions", "Change my answer" | TS-INTAKE-040, 041 | TS-INTAKE-041 updated | OQ-PC-04 |
| HTN step 3 (medication) | medication + dose dropdowns, tablets per dose, frequency radios, 3 label photos, "Strongly recommended", "JPG or PNG · Max 10 MB" | TS-INTAKE-042..052 | NEW-PC-05; TS-INTAKE-047, 049, 051 updated | OQ-PC-07, OQ-PC-13 |
| HTN step 4 (BP readings) | systolic/diastolic, mmHg, date + time, "At least 1 minute later", CVS/Walgreens hint | TS-INTAKE-054..056 | — | — |
| HTN steps 5–6 (location, calibration) | 4 locations; calibration only for home; step total 21→22 | TS-INTAKE-058, 007 | TS-INTAKE-007 updated; NEW-PC-03 | OQ-PC-01 |
| HTN step 7 (symptoms) | single checklist + None of the above | TS-INTAKE-069, 072 | — | OQ-PC-10 |
| HTN steps 8–9 (BMP) | "BMP in the past 12 months?" Yes/No/Not sure, optional upload, 4 result options | TS-INTAKE-059, 062 | — | OQ-PC-12 |
| HTN steps 10–21 | pregnancy, new meds/supplements, allergies + changed, missed doses, ran out in 3 months, days left, home monitoring, <130/80, PCP/cardiologist, last in-person date | TS-INTAKE-064, 065, 074, 077 | — | OQ-PC-11 (questions in no AC) |
| HTN step 22 (supply) | 30-day / 90-day | TS-INTAKE-079 | TS-INTAKE-079 test data | OQ-PC-09 |
| Acne step 2 | "Do your symptoms match the description?" | TS-INTAKE-002 | — | design-only |
| Acne step 7 (photos) | 2 slots (Affected area, Close-up), "Add the previous photo first", file hint, privacy line, submit inside the questionnaire | TS-FUL-026..031 | NEW-PC-06; TS-FUL-031 test data | OQ-PC-08 |
| Pharmacy & payment after submit (acne, HTN) | ZIP search, add-on note question, payment | tabs 03 / 08 / 04 (TS-INTAKE-106..110) | — | — |
| Add-on note (notestep.log) | +$15.00, total $54.99, first/last day calendars | TS-INTAKE-106..110 | TS-INTAKE-109 test data | OQ-PC-06; price → design-only |
| Note chooser + intro | New visit / Work or school note, $39.99, General/Clinical note | TS-INTAKE-082, 083, 092 | — | design-only (timings) |
| Note step 2 (limits) | acknowledgement checkbox | TS-INTAKE-098..100 | NEW-PC-08 | AC-017.2 item 2 (open) |
| Note step 3–4 (type, condition, symptoms) | Work/School; 9 conditions; 7 symptoms | TS-INTAKE-084, 085 | NEW-PC-07 | — |
| Note step 5 (status) Worsening | stop screen with "Change my answer" | TS-INTAKE-086, 087 | TS-INTAKE-087 updated | OQ-PC-04 |
| Note step 6 (dates) same day | First/Last day labels; Continue disabled | TS-INTAKE-088, 089 | TS-INTAKE-089 updated | OQ-PC-05 |

## Adds (temporary IDs; final IDs are assigned at apply)
| Temp ID | After | Scenario |
|---|---|---|
| NEW-PC-01 | TS-INTAKE-006 | "None of the above" is never stored together with a symptom |
| NEW-PC-02 | NEW-PC-01 | Contradictory allergy / medication answers are not silently stored as "none" (P1) |
| NEW-PC-03 | TS-INTAKE-016 | Back keeps answers; a hidden conditional question drops its answer |
| NEW-PC-04 | NEW-PC-03 | Close mid-questionnaire → unfinished visit → resume at the same step |
| NEW-PC-05 | TS-INTAKE-042 | Tablets-per-dose and frequency options reach the Physician |
| NEW-PC-06 | TS-FUL-030 | Photo slots fill in order; deleting an earlier photo blocks submit |
| NEW-PC-07 | TS-INTAKE-085 | Each absence condition and symptom can be selected |
| NEW-PC-08 | TS-INTAKE-100 | Limits acknowledgement gates Continue (if kept) |

## Open questions
See `PC.json` → `oq` (OQ-PC-01 … OQ-PC-15). The main ones:
- Mid-form stop screens with "Change my answer" (OQ-PC-04).
- Label photos optional in the design vs required in the AC (OQ-PC-07).
- Acne shows 2 photo slots vs 3 (OQ-PC-08).
- HTN questions that are in no AC (OQ-PC-11).
- The add-on note calendar accepts dates weeks in the future (OQ-PC-06).
- No 911 screen anywhere (OQ-PC-14).

## Design-only elements (no scenario)
See `PC.json` → `designOnly`:
- the state question as step 1 (tab 01 / PA)
- the acne description-match question
- the note intro timing copy
- the add-on note price

## Post-run note (2026-11-06)
- NEW-PC-01 dropped: duplicate of TS-INTAKE-129 (QA sheet review row, "None of the above" exclusivity, AC-EPIC-INTAKE-US-001.2). TS-INTAKE-129 survives.


---

# Screen check PD: Patient tabs 07 Structured Messaging, 08 Payment Processing, 09 Visit Management, 10 Communication & Notifications

Design captured fresh on 2026-11-06 from https://erica-khaki.vercel.app. The AC wins over the design; every conflict is logged as an OQ.

**Counts:** 6 updates · 7 adds (NEW-PD-01…07) · 13 OQs (OQ-PD-01…13) · 6 design-only items · 15 screens/dialogs checked.

## Screen-by-screen checklist

| Route / dialog | Elements checked | Covered by | Gap fixed | Conflict |
|---|---|---|---|---|
| /portal (home) | Latest-visit tracker; payment-failed banner with Try again; recent prescriptions, visits and messages; New visit; Message | TS-PORTAL-097, 099, 101, 102, 104 | — | OQ-PD-01 (status labels), OQ-PD-05, OQ-PD-12 |
| /portal/visits | Filters All / In progress / Treated / Not treated; search; list columns; drawer Details / Activity | TS-PORTAL-038–049, 010 | — | OQ-PD-01; filter and search fields remain the existing AC question |
| Visit drawer: in queue | "$39.99 only if approved", review-queue text, Change pharmacy, requested treatment | TS-PORTAL-005–009, 074, 030 | — | OQ-PD-06 |
| Visit drawer: payment failed → Try again → Add card | Saved cards with the failed card marked; Add card form (name, number, expiry, CVC); Proceed payment disabled until a card is chosen | TS-PAY-043 (updated), 044–049 | NEW-PD-03 (invalid card EP/BVA) | OQ-PD-05 |
| Visit drawer: charged → Request a refund | Two reasons, details box, Cancel, Submit disabled until a reason is chosen | TS-PAY-050–055 | NEW-PD-04 (Cancel) | — |
| Visit drawer: After-visit summary / Print or save as PDF | AVS content, print | TS-PORTAL-050–058 | — | — |
| Visit drawer: referred at intake | In-Person Care Recommendation, Download PDF | TS-REF-033–044 | NEW-PD-07 (level consistent in list, drawer and PDF) | OQ-PD-04 |
| /portal/prescriptions | All / Current / Past; search; preferred pharmacy panel; Rx status | TS-PORTAL-070–078, TS-PAY-040 (updated) | — | OQ-PD-05; search is the existing AC question |
| /portal/payments | Filters; search; View receipt; Download receipt; refunded and refund-declined receipts; work-note line item | TS-PAY-017–028, 056, 057 (updated), 023 (updated) | NEW-PD-02 (itemized receipt) | OQ-PD-02, OQ-PD-11 |
| /portal/messages | All / Waiting on reply / Answered with empty state; search | TS-MSG-024–027 | — | — |
| /portal/messages?new=1 | 5-step compose (Visit, Topic, Reason, Detail, Review); visit picker | TS-MSG-001–023 | NEW-PD-01 (picker excludes closed-window visits) | OQ-PD-08 |
| Thread → Reopen | 4 reasons, Continue disabled, Cancel, ESC- reference, holding reply | TS-MSG-033–036 (034 updated), 031 | — | OQ-PD-07, OQ-PD-08 |
| Clarification stepper | Question n of 3, choice answers plus Add a detail, Back / Next / Send reply, 72 h left / Reply by | TS-CLAR-005–019 | NEW-PD-05 (reply-by = request + 72 h), NEW-PD-06 (Back keeps answers) | OQ-PD-13 |
| /portal?new-visit=1 chooser | New visit / Work or school note with prices; note intro with General / Clinical format; condition list | TS-PORTAL-061 (updated) | — | OQ-PD-02, OQ-PD-03, OQ-PD-09 |
| /portal/account#notifications | Text and email update descriptions | TS-NOTIF-029–036 | — | OQ-PD-10 |

## Updates
- **TS-PAY-057:** the receipt now also shows refund-declined information (+ AC-EPIC-PAY-US-007.2).
- **TS-PAY-023:** checks both View receipt and Download receipt.
- **TS-PAY-043:** the modal content, the failed card marked, and Proceed payment disabled until a card is chosen.
- **TS-PAY-040:** the held prescription is checked on Home, the visit and Prescriptions.
- **TS-PORTAL-061:** steps use the visit-type chooser; the refill route is flagged.
- **TS-MSG-034:** Continue is disabled until a reason is chosen; Cancel leaves the thread unchanged; the label conflict is flagged.

## Open questions
OQ-PD-01 … OQ-PD-13. The full text is in PD.json, under `oq`.

## Design-only elements (no story)
- Sortable column headers on Visits and Payments.
- The "+ Note" badge on visits.
- The "How messages work" link.
- The statement number and auth code on receipts.
- The Rx reference number and preferred-pharmacy panel on Prescriptions.
- The "About pharmacy status" button.

## Not verified
- The Log out click timed out in the capture.
- The Notifications section's on/off switches were not recorded.
- The account Sign-in & security tab shows 2FA as "Optional", which conflicts with the 2026-11-03 decision that patient 2FA is mandatory. That tab is outside PD's scope (tab 02).


---

# Screen check VA: Provider tabs 01–06 (design captured 2026-11-06)

**Counts:** 13 screens checked · 2 updates · 6 adds (NEW-VA-01…06) · 12 OQs (OQ-VA-01…12) · 6 design-only items.

## Screen → element checklist

| Route | Elements checked | Covered by | Gap fixed | Conflict / note |
|---|---|---|---|---|
| /physician: KPI tiles | Pending, Flagged, Approved today, Rejected today, Revenue today | TS-DSH-001/002/003/016 | | |
| /physician: Pending review | Rows: name, age/sex, First visit/Returning, condition + summary, allergies, pharmacy, type, state, submitted, flag; sort by 6 columns; page size 10/25/50/100; search "Patient, condition or visit ID" | TS-QUE-001/002/027/028/029/030/011 | | OQ-VA-03 (type label "Work or school note") |
| /physician: Awaiting clarification | Expires in ("42 h left"), Question sent ("Asked 1 day ago" + text) | TS-QUE-039/040 | NEW-VA-02 (time-left BVA) | OQ-VA-11 |
| /physician: Referral issued | Decided, Referred to (level), "Screened at intake", flag | TS-QUE-041, TS-REF-001/006/007 | | |
| /physician: Declined | Decided, Reason ("Recurrence limit"), flag | TS-QUE-042, TS-VIS-092 | | |
| /physician: Completed | Decided, Outcome, Prescription; "Payment failed · Waiting for approval"; "Refunded"; "Emergency reported" | TS-QUE-044/047 | | |
| /physician: Refunds | Request ID, patient, visit, charged, reason, time, status | TS-QUE-018 | | Design-only (filters and actions belong to VB tab 12) |
| /physician: badges | "Clarification received" Q/A popup; "Card details updated" brand ·· last 4 · amount | TS-QUE-045/046 | | |
| Header ⌘K search | Placeholder "Search by name, date of birth, email or phone" | TS-QUE-033 | | Design-only (prototype error page) |
| /physician/dashboard | Today/7/30/90; Visits submitted, Revenue, Approval rate (pts); trend This/Previous period; Outcomes; Revenue by visit type + Refunds; Top conditions (Visits/Revenue switch); States (Launch/Other); message stats + Open messages | TS-DSH-004…026 | NEW-VA-01 (period BVA) | OQ-VA-01 (Physician sees Dashboard), OQ-VA-02 (Referral rate), OQ-VA-12 |
| /physician/patients | Columns Patient (age/sex, email · phone), DOB, State, Latest visit (· N earlier visits), Status; sort; paging (Previous disabled on page 1, "26–31 of 31"); search; row → latest case | TS-QUE-005/006/008/032/034 | | |
| Case header | Case ID, initials, First visit/Returning, "CT — Eligible", ID verified, DOB, age, sex, city/state, visit ID | TS-CHT-001/002/003/031/032 | NEW-VA-03 (note-visit header) | OQ-VA-09 |
| Case: Physician Brief | Patient-reported condition + View in intake, Treatment selected by patient, Open items (red/yellow lists), Resolved "N checks passed" (expandable), Rules cannot assess, Reopen requested (Reopen visit / Decline) | TS-CHT-022/023/024/025/044, TS-VIS-029, TS-REF-014 | | |
| Case: Intake Form (count) | Groups, status chips, BP readings with time, yellow flag | TS-CHT-007/036/037/041, TS-CDS-011/045 | | |
| Case: Visit History | Visit count, current visit, allergy & medication record, Medications prescribed via Ecura, Medication changes since last visit, message history | TS-CHT-011/012/014, TS-CDS-047 | TS-CDS-047 updated; NEW-VA-06 (12-month BVA) | OQ-VA-10 |
| Case: Photos (count) | Identity document Verified, Government ID, Selfie, Name on ID Matches, DOB on ID, Verification status; clinical photos + Zoom | TS-CHT-018/019/043 | | Design-only ("Verify identity" action) |
| Case: Chart Note | Auto-populated, Edit note, Save to chart → "Chart note saved" | TS-VIS-018/074 | | |
| Acknowledgment | All 6 buttons disabled until ticked (Approve & Issue Note on note visits) | TS-VIS-015/071 | | |
| Approve & Prescribe | Red-flag override dialog; Confirm & approve (Rx, pharmacy, note 199/210, note preview); "Confirm it's you" re-auth | TS-VIS-001/031/094/080 | TS-VIS-001 updated; NEW-VA-04 (re-auth) | OQ-VA-07 |
| Request Clarification | Templates with answer options, own questions, Send disabled until a question is chosen; result panel "Expires in about 72 hours…" | TS-QUE-051, TS-VIS-087 | NEW-VA-02 | Template content belongs to VB (EPIC-MSG-US-005) |
| Refer — In-Person | Levels (Urgent Care / Emergency / Emergency — call 911 / OB/GYN), "$0.00 — no charge", "Referred — closed"; result panel | TS-VIS-012/067/069, TS-QUE-051 | | OQ-VA-04 (confirm without level), OQ-VA-05 (no message) |
| Escalate / Flag | 8 reasons, internal notes, Confirm disabled until a reason is chosen, "Escalated and flagged." | none before this check | NEW-VA-05 | OQ-VA-08 |
| Reject Visit | 10 reasons, internal chart note, "Confirm rejection — no charge to patient"; result panel | TS-VIS-008/010/061/062, TS-QUE-051 | | OQ-VA-06 (no patient message); design-only (care level on a rejection) |
| Decision panel (after decision) | Back to queue / Next case, Decision, Care level, Payment, Chart "Signed and locked · addenda only" | TS-QUE-022, TS-VIS-069 | | |

## Updates
- **TS-VIS-001:** the expected result now says that the "Confirm it's you" step is tested separately and is not re-entry of the prescription (OQ-VA-07).
- **TS-CDS-047:** the steps now read the Brief's Resolved checks and Visit History. The expected result notes that the design labels the count "this year" (OQ-VA-10).

## Adds
| Temp ID | Tab | Title (short) | Technique |
|---|---|---|---|
| NEW-VA-01 | 01 Dashboard | Period inclusion edges for Today / 7 / 30 / 90 days | BVA |
| NEW-VA-02 | 02 Queue | Clarification time-left at send, mid, near expiry, expiry | BVA |
| NEW-VA-03 | 03 Chart Review | Note-visit header shows sex and ID state | EP |
| NEW-VA-04 | 05 Visit Actions | Re-authentication after Approve & transmit | ST, EP |
| NEW-VA-05 | 05 Visit Actions | Escalate / Flag needs a reason and decides nothing | EX, EP |
| NEW-VA-06 | 06 CDS | 12-month window edge for the bridge refill count | BVA |

## Open questions
OQ-VA-01 to OQ-VA-12 are listed in VA.json `oq`.

## Design-only elements (no story)
- ⌘K search error page (prototype defect)
- "Decline card on approval" demo toggle
- "Verify identity" action
- Care level shown on a rejection
- Pharmacy Change and the out-of-state pharmacy flag (VB, tab 07)
- Refunds filters and actions (VB, tab 12)


---

# Screen check — worker VB (Provider tabs 07–16)

Updates 3 · Adds 8 · Open questions 12 · Design-only items 8

Evidence: fresh capture 2026-11-06 (admin-explore.log, case-actions.log, msg-matrix.log, inventory.md). The design is UI evidence only; where it differs from an AC, the scenario stays on the AC and an OQ is logged.

## Screen-by-screen checklist

| Route | Checked elements | Covered by | Gap fixed | Conflict / OQ |
|---|---|---|---|---|
| /physician/cases/* Approve & Prescribe | Confirm & approve dialog (medication, pharmacy, note 199/210), Cancel | TS-ERX-009, TS-ERX-051, TS-ERX-022 | NEW-VB-01 | OQ-VB-02 |
| /physician/cases/* re-auth | "Confirm it's you" password + authenticator code before transmit | TS-ERX-048 (updated) | — | OQ-VB-01 |
| /physician/cases/* Edit Rx | Alternatives with directions/qty, "Original selection", confirm disabled until chosen | TS-ERX-003, TS-ERX-031, TS-ERX-005 | — | — |
| /physician/cases/* Change pharmacy | Closest first, name/address/phone/hours/distance, current marked | TS-ERX-010, TS-ERX-040 | — | — |
| /physician/messages | Quick filters, search (patient/ESC-/topic), Templates + variables, Resolve, Send reply (SMS, no health details), Open case, monthly CDS audit | TS-MSG-002/003/031/038, TS-MSG-005/007/043, TS-MSG-001/031/048, TS-MSG-047, TS-MSG-092/093 | — | — |
| /physician/account#profile | Photo, name, credentials, board certification, signature, bio, Save/Cancel | TS-SET-001/003/029/031/032/034 | — | OQ-VB-03 |
| /physician/account#profile licences | Add / Edit / Remove licence, expiring count, public switch | TS-SET-021/022/023/057/058 | — | OQ-VB-08 |
| /physician/account#security | Change password, Authenticator app, Recovery codes | TS-AUT-015/016/017 | — | OQ-VB-10 |
| /admin (Conditions) | Status chips, category filter, search, sort, editor (price, status, photos, return period, recurrence, description, synonyms, medications) | TS-CAT-025/026/011/013/014/015/050–052/017 | — | — |
| /admin#questionnaires | Categories list, Add category, per-category conditions (questions, stops, flags, version) | TS-CAT-020/021, TS-FRM-001/002/012/014/015 | — | — |
| /admin#eligibility | Restricted list, per-condition blocks, launch states, licensed states, Save draft/Publish, version | TS-RUL-012/013/014/041/042/043, TS-SET-057 | NEW-VB-07 | — |
| /admin#hours | Weekly schedule, per-day switches, after-midnight close, patient-facing text, closures | TS-SET-015/016/045–052 | — | OQ-VB-11 |
| /admin#libraries | Library filter, search, New template (title, type, auto-send, applies to, trigger, variables), read-only current wording | TS-RUL-017/018/019/049/050/053 | — | — |
| /admin#routing | Sub-option → outcome (physician review / automatic reply), rules, New sub-option | TS-MSG-017/018/079/081/082/084 | — | — |
| /admin#pharmacy-notes | Universal footer (110 chars), state statutes, condition notes, Edit | TS-ERX-022, TS-RUL-051 | — | OQ-VB-02 |
| /admin#faq | Published version, Preview, Version history, New question, Save draft, Publish | TS-RUL-020/054 | — | — |
| /admin#medications | List columns, search, Add/Edit medication (NDC look-up, Name *), Deactivate | TS-CAT-016/017/018/058/059/060/062 | NEW-VB-08 | OQ-VB-12 |
| /admin#restrictions | Restriction list, Add restriction (name, single/multi), Allergy groups | TS-RUL-009/010/038 | — | OQ-VB-07 |
| /admin#practice | Practice profile form | TS-SET-005 (updated), TS-SET-006/035/036 | — | OQ-VB-04 |
| /admin#team | Filters, search, Add user (type, contact, role, NPI, licensed states, signature, permissions), row actions | TS-SET-007/008/009/010/037–043 | — | OQ-VB-09 |
| /admin#audit | Category chips with counts, period options, search, sort, entry details (entry ID, card brand + last 4) | TS-AUD-005 (updated), TS-AUD-017/019/021/022/024 | NEW-VB-02 | OQ-VB-05, OQ-VB-06 |
| Retention (no screen) | AUDIT-008.2, NFR-003.4, NFR-006.1, NFR-006.3 boundaries | TS-AUD-014, TS-NFR-006/013/034 | NEW-VB-03/04/05/06 | — |

## Updates

- **TS-ERX-048**: /physician/cases/EH-Q-1002: Approve & Prescribe → Approve & transmit, and Edit Rx → Confirm & send, both open "Confirm it's you" (password + authenticator code)
- **TS-AUD-005**: /admin#audit period options: Last 7 days, Last 30 days, Last 90 days, All time
- **TS-SET-005**: /admin#practice now shows a Practice profile form (legal name, website, email, phone, fax, address, city, state, ZIP)

## Adds

- **NEW-VB-01** (07 Prescription Management, after TS-ERX-009, EP, P1): Verify that the Confirm & approve dialog shows the prescription, the pharmacy it will be sent to and the pharmacy note before anything is transmitted
- **NEW-VB-02** (15 Audit Logs, after TS-AUD-005, BVA, P2): Verify the audit-log date-range boundaries for Last 7 days, Last 30 days, Last 90 days and All time
- **NEW-VB-03** (15 Audit Logs, after TS-AUD-014, BVA, P1): Verify the audit retention boundary with seeded entries just inside and at 6 years
- **NEW-VB-04** (16 Platform & Non-Functional, after TS-NFR-006, BVA, P1): Verify the 7-year document retention boundary with seeded documents just inside and at 7 years
- **NEW-VB-05** (16 Platform & Non-Functional, after TS-NFR-034, BVA, ST, P1): Verify the 7-year medical-record retention boundary from the last-contact date, and that a new contact moves that date
- **NEW-VB-06** (16 Platform & Non-Functional, after TS-NFR-013, BVA, P2): Verify the 1-year SMS-log retention boundary with seeded log entries just inside and at 1 year
- **NEW-VB-07** (13 Rules Configurations, after TS-RUL-042, ST, P3): Verify that Eligibility-tab actions stay unavailable until there is something to save or add
- **NEW-VB-08** (11 Condition Catalogue, after TS-CAT-016, EP, P2): Verify that a medication cannot be saved to the library without a name

## Open questions

- **OQ-VB-01** · /physician/cases/* → Approve & Prescribe → Approve & transmit; Edit Rx → Confirm & send · AC-EPIC-AUTH-US-001.2: Design vs AC conflict: the design asks "Confirm it's you" (password + 6-digit authenticator code) before an approved or edited prescription is transmitted. The AC leaves re-authentication before prescribing open. Is it required, and is the method password + authenticator code?
- **OQ-VB-02** · /physician/cases/* → Confirm & approve dialog · AC-EPIC-ERX-US-008.2, AC-EPIC-CFG-US-019.3: The approve dialog counts the whole pharmacy note, including the state statute and the 110-character universal footer, as "199/210". Does the 210-character limit include the auto-added statute and footer? If so, the physician has about 100 characters left.
- **OQ-VB-03** · /physician/account#profile · AC-EPIC-USR-US-001.1: Design vs AC conflict: the profile shows photo, name, credentials, board certification, signature and bio, but no NPI field (NPI is shown only in Team & access). The AC says the clinician edits name, credentials and NPI on the profile. Where is the NPI edited?
- **OQ-VB-04** · /admin#practice · AC-EPIC-USR-US-002.1, AC-EPIC-USR-US-002.2: The design now has a Practice profile screen (legal name, website, email, phone, fax, street address, city, state, ZIP). Confirm these are the fields, and that the prescription's practice contact and fax come from here.
- **OQ-VB-05** · /admin#audit · AC-EPIC-AUDIT-US-004.2: Do Last 7 / 30 / 90 days count calendar days (from midnight) or a rolling window from now, and in which timezone?
- **OQ-VB-06** · /admin#audit · AC-EPIC-AUDIT-US-004.4: Not yet in design: no Export control was found on the Audit log tab, but the AC requires exporting the current filter. Where is export offered?
- **OQ-VB-07** · /admin#restrictions · AC-EPIC-CFG-US-011.1: Design vs AC conflict: the design lists restriction types not in the AC (Trying to conceive, Age 65+, BMI, Medical condition, Current medication), and Add restriction has only Name and Answer type, with no patient-facing short reason (AC item 5). Confirm the types, and where the reason is set.
- **OQ-VB-08** · /physician/account#profile (Medical licences) · AC-EPIC-CFG-US-018.4: Each licence has a "Show on the public credentials page" switch. The AC says the public page lists the licensed states from the record. May a licensed state be hidden from the public page?
- **OQ-VB-09** · /admin#team · AC-EPIC-USR-US-003.2, AC-EPIC-USR-US-003.4: Invited users have Resend invite, Open invite email and Cancel invite actions. The roles shown include Owner, Practice admin and (in the audit log) Nurse practitioner. Confirm the invite actions and the role names against Super Admin / Physician / Staff.
- **OQ-VB-10** · /physician/account#security · AC-EPIC-AUTH-US-001.1: Sign-in & security shows Authenticator app (On / Set up again) and Recovery codes. Confirm the second-factor method is an authenticator app, and whether recovery codes are in scope (no story covers them).
- **OQ-VB-11** · /admin#hours · AC-EPIC-CFG-US-016.1, AC-EPIC-CFG-US-016.2: The closure calendar disables past dates, and hours are chosen in 30-minute steps with an on/off switch per day. Confirm that a closure cannot start in the past, and confirm the 30-minute granularity.
- **OQ-VB-12** · /admin#medications · AC-EPIC-CFG-US-020.2: Add medication also has Variant, Labeler, Sent with, OTC, Brand only and Notes, which are not in the AC. Confirm these fields and what they do.

## Design-only elements (no story or no AC)

- /physician (user menu): "Decline card on approval" toggle (Demo control in the prototype; not a product feature)
- /physician/account#security: Recovery codes (View new codes) (No story; see OQ-VB-10)
- /physician/account#profile: Upload photo, Board certification, Bio (Not in AC-EPIC-USR-US-001.1; they may feed the public credentials page (EPIC-WEB-US-011, Patient Portal tab))
- /admin#team: Rows per page (10 / 25 / 50 / 100) and pagination (No AC)
- /admin#medications: Variant, Labeler, Sent with, OTC, Brand only, Notes (See OQ-VB-12)
- /admin#restrictions: Restriction types Trying to conceive, Age, BMI, Medical condition, Current medication (See OQ-VB-07)
- /admin#team → Add user: Per-user permission switches ("4 of 5") (Already open in AC-EPIC-USR-US-005.4 item 2)
- /physician (header) → Search patients ⌘K: Opens "This page couldn't load" (Design defect; it belongs to EPIC-QUEUE-US-003 (tab 02, worker VA))
