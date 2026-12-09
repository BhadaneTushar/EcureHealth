# Failed Scenarios — 02 Account & Identity

- **Source:** 1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E → tab "02 Account & Identity"
- **Run date:** 2026-12-07
- **Run totals:** Pass 66 · Fail 19 · Unable to Execute 41 · Invalid 0 · Not run 0
- **Failed:** 19 (confirmed application failures only)

| # | Priority | Scenario | Related Jira |
|---|---|---|---|
| TS-AUTH-005 | P2 | A Pending activation account has no password yet, so signing in with its email and any password gets the generic error and no hint that the account exists | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-027 | P1 | New email is saved only after the code sent to it is entered, and sign-in then uses the new email | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-088 | P1 | Account creation has a required checkbox acknowledging the prior-authorization policy, and the account cannot be created until it is ticked | ECURA-504 (Review by QA) - Prior-authorization acknowledgement checkbox is missing on account creation; still reproduced on QA 2026-12-07 |
| TS-AUTH-047 | P1 | Eligibility submit with an email that already has an account is refused with the duplicate-email message | None found (ECURA bugs searched 2026-12-07) |
| TS-WEB-054 | P1 | After the password is set the patient sets up the second factor (email or SMS code), then the account becomes Active and the chosen condition's questionnaire opens | None found (ECURA bugs searched 2026-12-07) |
| TS-WEB-056 | P3 | Double-clicking "Set password & continue" activates once with no error | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-049 | P2 | Resend code is disabled until 60 seconds after the last code was sent | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-086 | P2 | "Wrong email? Change it" on the code screen sends a new code to the corrected email and the old code stops working | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-083 | P2 | Resend code works up to 5 times per hour; a 6th request within the hour sends no code | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-053 | P2 | Sign-in page shows the Email field, the Password field, the Forgot password link and the "Resend activation code" link, each labelled | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-057 | P1 | Date of birth can be corrected only through Ecura support; a corrected date that makes the patient under 18 is a hard stop at the next submission | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-058 | P2 | Sex assigned at birth is read-only in Profile | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-060 | P3 | A patient who does not know the current password is routed to Forgot password and regains access | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-062 | P2 | Answers in an unfinished visit are kept as a draft on idle timeout and restored after the next sign-in | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-064 | P3 | A patient who closed the activation page or lost the email gets a new code through "Resend activation code" on Sign in | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-085 | P1 | "Resend activation code" shows the same message for a pending, an active and an unknown email, and sends a code only to the pending account | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-066 | P1 | A date of birth in the future is refused, while today's date is accepted | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-067 | P2 | An implausibly old date of birth is refused or warned rather than silently saved | None found (ECURA bugs searched 2026-12-07) |
| TS-AUTH-076 | P1 | Signing up with an email that already has an account shows only the approved duplicate-email message and reveals no other account details | None found (ECURA bugs searched 2026-12-07) |

## #TS-AUTH-005 — A Pending activation account has no password yet, so signing in with its email and any password gets the generic error and no hint that the account exists

- **Module / Type / Priority:** Sign in / P2
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the sign-in page
   2. Enter the email of a Pending activation account with any password and select Sign in
   3. Open the sign-in page again
- **Expected:** same "Email or password is incorrect." as an unregistered email
- **Actual:** 403 ACCOUNT_NOT_ACTIVATED | Activate your account Enter the 6-digit code we sent to <user>+ecura-w1207b1206. Activation code Verify code Resend code in 30s Back to sign in
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-005-a1-pending-activation-email-with-any-passwo.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-005-a1-pending-activation-email-with-any-passwo.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/sign-in (title "Patient portal · Ecura Health")
- **Console errors:** Failed to load resource: the server responded with a status of 403 ()
- **Failed requests:** none
- **HTTP errors:** 403 POST https://api.qa.ecurahealth.com/api/v1/auth/login
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-005)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-027 — New email is saved only after the code sent to it is entered, and sign-in then uses the new email

- **Module / Type / Priority:** Change email / P1
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Signed in; open Settings > Profile and select Edit
- **Expected:** a way to change the email
- **Actual:** Email address is a disabled (read-only) field in Edit personal information; “change email” controls in Settings: 0
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-027-a1-the-patient-can-change-the-email-saved-a.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-027-a1-the-patient-can-change-the-email-saved-a.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/account (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-027)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-088 — Account creation has a required checkbox acknowledging the prior-authorization policy, and the account cannot be created until it is ticked

- **Module / Type / Priority:** Create account / P1
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 2
- **Steps:**
   1. Open the UTI eligibility form (the only account-creation screen on QA) and fill it
- **Expected:** required checkbox stating Ecura Health does not complete prior authorization requests
- **Actual:** checkboxes on the form: 0; "prior authorization" text on the form: no; Check eligibility is enabled without any acknowledgement: true
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-088-a1-locator-or-automation-failure.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-088-a1-locator-or-automation-failure.aria.yml`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-088-a2-a-required-prior-authorization-acknowled.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-088-a2-a-required-prior-authorization-acknowled.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/visit/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "Online visit · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-088)
- **Jira:** ECURA-504 (Review by QA) - Prior-authorization acknowledgement checkbox is missing on account creation; still reproduced on QA 2026-12-07

## #TS-AUTH-047 — Eligibility submit with an email that already has an account is refused with the duplicate-email message

- **Module / Type / Priority:** Create account / P1
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the UTI eligibility form and fill it with the email of an existing patient account
   2. Select Check eligibility
- **Expected:** both links shown
- **Actual:** Sign in link: no; Reset password link: no (the message is plain text)
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-047-a1-sign-in-and-reset-password-links-are-off.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-047-a1-sign-in-and-reset-password-links-are-off.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/visit/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "Online visit · Ecura Health")
- **Console errors:** Failed to load resource: the server responded with a status of 409 ()
- **Failed requests:** none
- **HTTP errors:** 409 POST https://api.qa.ecurahealth.com/api/v1/auth/patients/register
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-047)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-WEB-054 — After the password is set the patient sets up the second factor (email or SMS code), then the account becomes Active and the chosen condition's questionnaire opens

- **Module / Type / Priority:** Activation / P1
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Set the password
   2. Choose SMS for sign-in codes and enter the code sent
   3. Check sign-in state and page shown
   4. Check the account status
- **Expected:** second-factor step after the password step
- **Actual:** no second-factor step: straight after Set password & continue the patient is signed in on /visit (Health questions UTI $39.99 Charged only if approved)
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-web-054-a1-a-second-factor-set-up-step-email-and-sm.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-web-054-a1-a-second-factor-set-up-step-email-and-sm.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/visit (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-WEB-054)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-WEB-056 — Double-clicking "Set password & continue" activates once with no error

- **Module / Type / Priority:** Set password / P3
- **Role / account:** Patient (pending activation)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the activation link, enter the emailed code and select Verify code
   2. Enter Harbor#2026 in both fields and double-click Set password & continue
- **Expected:** activated once; questionnaire opens once; no error shown
- **Actual:** activation requests: 400, 200; now on /visit; notifications shown: “That code isn't right. Check your email and try again.” and “Welcome, Daniel”
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-web-056-a1-double-clicking-set-password-continue-ac.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-web-056-a1-double-clicking-set-password-continue-ac.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/visit (title "Patient portal · Ecura Health")
- **Console errors:** Failed to load resource: the server responded with a status of 400 ()
- **Failed requests:** none
- **HTTP errors:** 400 POST https://api.qa.ecurahealth.com/api/v1/auth/activation/complete
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-WEB-056)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-049 — Resend code is disabled until 60 seconds after the last code was sent

- **Module / Type / Priority:** Resend code / P2
- **Role / account:** Patient (pending activation)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the activation link of a Pending activation account
   2. Watch Resend code until it becomes enabled
- **Expected:** disabled for 60 s (countdown from 60s), enabled at 60 s
- **Actual:** first shown as "Resend code in 30s" (disabled: true); became "Resend code" (enabled: true) about 30 s after the screen opened
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-049-a1-resend-code-is-disabled-with-a-countdown.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-049-a1-resend-code-is-disabled-with-a-countdown.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/activate (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-049)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-086 — "Wrong email? Change it" on the code screen sends a new code to the corrected email and the old code stops working

- **Module / Type / Priority:** Activation / P2
- **Role / account:** Patient (pending activation)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the activation code screen of a Pending activation account
- **Expected:** "Wrong email? Change it" control
- **Actual:** no such control; the code screen has only: Ecura Health home | Verify code | Resend code in 30s
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-086-a1-wrong-email-change-it-is-offered-on-the-.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-086-a1-wrong-email-change-it-is-offered-on-the-.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/activate (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-086)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-083 — Resend code works up to 5 times per hour; a 6th request within the hour sends no code

- **Module / Type / Priority:** Resend code / P2
- **Role / account:** Patient (pending activation)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. For one Pending activation account request Resend code 8 times, 33 to 66 seconds apart (13:43–13:54 UTC), then open its activation code screen
   2. On the code screen wait for Resend code and select it
- **Expected:** a clear message that the limit is reached
- **Actual:** resend → 200 CODE_SENT; the screen shows no limit message, only the countdown again: Verify code Resend code in 29s
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-083-a1-the-6th-request-shows-a-clear-message.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-083-a1-the-6th-request-shows-a-clear-message.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/activate (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-083)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-053 — Sign-in page shows the Email field, the Password field, the Forgot password link and the "Resend activation code" link, each labelled

- **Module / Type / Priority:** Sign in / P2
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the patient portal sign-in page
- **Expected:** "Resend activation code" link on Sign in
- **Actual:** no "Resend activation code" link on the page; controls: | Forgot password? | | Sign in
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-053-a1-resend-activation-code-link-is-present.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-053-a1-resend-activation-code-link-is-present.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/sign-in (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-053)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-057 — Date of birth can be corrected only through Ecura support; a corrected date that makes the patient under 18 is a hard stop at the next submission

- **Module / Type / Priority:** Profile / P1
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open Settings > Profile and select Edit
   2. Change Date of birth to 1991-04-13 and select Save changes
   3. Select Edit, enter a date of birth 17 years ago and select Save changes
   4. Set Date of birth back to 1991-04-12 and save
- **Expected:** patient cannot edit date of birth
- **Actual:** the dialog has an editable “Date of birth” field; changing it to 1991-04-13 and Save changes → 200 UPDATED saved=true; Profile then shows “Apr 13, 1991”
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-057-a1-date-of-birth-can-be-corrected-only-thro.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-057-a1-date-of-birth-can-be-corrected-only-thro.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/account (title "Patient portal · Ecura Health")
- **Console errors:** Failed to load resource: the server responded with a status of 400 ()
- **Failed requests:** none
- **HTTP errors:** 400 PUT https://api.qa.ecurahealth.com/api/v1/patient/profile
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-057)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-058 — Sex assigned at birth is read-only in Profile

- **Module / Type / Priority:** Profile / P2
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open Settings > Profile and select Edit
   2. Change Sex assigned at birth to Male and select Save changes
   3. Set Sex assigned at birth back to Female and save
- **Expected:** read-only field, no edit control
- **Actual:** the Edit personal information dialog has an enabled “Sex assigned at birth” drop-down; choosing Male and Save changes → 200 UPDATED saved=true; Profile then shows “Male”
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-058-a1-sex-assigned-at-birth-is-read-only-with-.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-058-a1-sex-assigned-at-birth-is-read-only-with-.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/account (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-058)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-060 — A patient who does not know the current password is routed to Forgot password and regains access

- **Module / Type / Priority:** Change password / P3
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Signed in; open Settings > Sign-in & security and select Change
   2. Leave Current password empty, enter a valid new password twice and select Update password
- **Expected:** a Forgot password route from Change password
- **Actual:** the Change password dialog has no Forgot password link or hint; the only route is to log out and use Forgot password? on the sign-in page
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-060-a1-forgot-password-is-offered-as-the-route.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-060-a1-forgot-password-is-offered-as-the-route.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/account (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-060)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-062 — Answers in an unfinished visit are kept as a draft on idle timeout and restored after the next sign-in

- **Module / Type / Priority:** Idle timeout / P2
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Sign in as a patient with an unfinished first visit: enter the email and password and select Sign in
   2. Enter the emailed code and select Verify
   3. Answer the first questions of the assessment
   4. Leave the assessment idle for 2 hours
   5. Sign in again: enter the email and password and select Sign in
   6. Enter the emailed code and select Verify
   7. Look at the assessment
   8. Go Back through the answered questions
- **Expected:** a current-state confirmation on resuming
- **Actual:** no state question is shown on resuming; the assessment opens directly on the health questions
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-062-a1-the-patient-re-confirms-the-current-stat.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-062-a1-the-patient-re-confirms-the-current-stat.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/visit (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** GET https://api.qa.ecurahealth.com/api/v1/public/review-hours — net::ERR_ABORTED
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-062)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-064 — A patient who closed the activation page or lost the email gets a new code through "Resend activation code" on Sign in

- **Module / Type / Priority:** Activation / P3
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the patient portal sign-in page
- **Expected:** "Resend activation code" link
- **Actual:** no "Resend activation code" link; the page offers only Email, Password, Forgot password? and Sign in
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-064-a1-resend-activation-code-is-offered-on-sig.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-064-a1-resend-activation-code-is-offered-on-sig.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/sign-in (title "Patient portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-064)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-085 — "Resend activation code" shows the same message for a pending, an active and an unknown email, and sends a code only to the pending account

- **Module / Type / Priority:** Activation / P1
- **Role / account:** Patient
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the patient portal sign-in page
   2. Enter the pending email with any password and select Sign in
   3. Enter the unknown email with any password and select Sign in
- **Expected:** "Resend activation code" link
- **Actual:** no "Resend activation code" link; the page offers only Email, Password, Forgot password? and Sign in
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-085-a1-resend-activation-code-is-offered-on-sig.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-085-a1-resend-activation-code-is-offered-on-sig.aria.yml`
- **Page URL:** https://patient.qa.ecurahealth.com/sign-in (title "Patient portal · Ecura Health")
- **Console errors:** Failed to load resource: the server responded with a status of 403 (); Failed to load resource: the server responded with a status of 401 ()
- **Failed requests:** none
- **HTTP errors:** 403 POST https://api.qa.ecurahealth.com/api/v1/auth/login; 401 POST https://api.qa.ecurahealth.com/api/v1/auth/login
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-085)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-066 — A date of birth in the future is refused, while today's date is accepted

- **Module / Type / Priority:** Create account / P1
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the UTI eligibility form and open the date-of-birth picker
   2. In the picker go to tomorrow's date
   3. In the picker go to today's date
- **Expected:** today can be chosen
- **Actual:** today's date is disabled in the calendar; the latest selectable date is yesterday
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-066-a1-today-s-date-is-accepted.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-066-a1-today-s-date-is-accepted.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/visit/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "Online visit · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-066)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-067 — An implausibly old date of birth is refused or warned rather than silently saved

- **Module / Type / Priority:** Create account / P2
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the UTI eligibility form
   2. Open the date-of-birth picker and look at the earliest year offered
   3. Fill the form with date of birth 1906-12-07 (120 years old) and select Check eligibility
- **Expected:** refused or warned
- **Actual:** accepted with no warning: the eligible screen is shown and an account is created for a 120-year-old (date of birth 1906-12-07)
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-067-a1-a-date-of-birth-120-years-ago-is-refused.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-067-a1-a-date-of-birth-120-years-ago-is-refused.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/visit/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "Online visit · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-067)
- **Jira:** None found (ECURA bugs searched 2026-12-07)

## #TS-AUTH-076 — Signing up with an email that already has an account shows only the approved duplicate-email message and reveals no other account details

- **Module / Type / Priority:** Create account / P1
- **Role / account:** Visitor (signed out)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the UTI eligibility form and fill it with the email of an existing patient account
   2. Select Check eligibility
- **Expected:** both links shown
- **Actual:** Sign in link: no; Reset password link: no (the message is plain text)
- **Evidence:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-076-a1-sign-in-and-reset-password-links-are-off.png`, `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-076-a1-sign-in-and-reset-password-links-are-off.aria.yml`
- **Page URL:** https://site.qa.ecurahealth.com/visit/5c245b42-4d26-4bfd-9eb6-d2a4bb1a2ee6 (title "Online visit · Ecura Health")
- **Console errors:** Failed to load resource: the server responded with a status of 409 ()
- **Failed requests:** none
- **HTTP errors:** 409 POST https://api.qa.ecurahealth.com/api/v1/auth/patients/register
- **Results:** `outputs/scenario-runner-agent/02-account-identity-2026-12-07/results.json` (id TS-AUTH-076)
- **Jira:** None found (ECURA bugs searched 2026-12-07)
