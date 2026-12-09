# Scenario Run Report — 02 Account & Identity

- **Source:** 1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E → tab "02 Account & Identity"
- **Generated:** 2026-12-07T14:54:39.187Z
- **Scenarios:** 126 · executed 126 · not run / incomplete 0

## 1. Execution outcomes

| Status | Count |
|---|---|
| Pass | 66 |
| Fail | 19 |
| Unable to Execute | 41 |
| Invalid | 0 |
| Not run / incomplete | 0 |
| **Total** | **126** |

## 2. Diagnostics

| Measure | Count |
|---|---|
| Confirmed application failures (product defects) | 19 |
| Application failures seen once (awaiting review) | 0 |
| Flaky — passed on retry | 0 |
| Scenarios retried | 1 |
| Partial / inconclusive (required point untested) | 0 |
| Page not ready | 0 |
| Navigation failures | 0 |
| Session / auth blockers | 0 |
| Environment blockers | 0 |
| Test-data / prerequisite blockers | 41 |
| Locator / automation problems | 0 |
| Unresolved | 0 |
| Invalid scenarios | 0 |
| Verdicts awaiting evidence review | 0 |
| Untested verification points | 11 |

Only confirmed application failures are product defects. Automation problems, environment blockers and documentation discrepancies are listed separately.

## 3. All scenarios

| ID | Scenario | Status | Diagnosis | Attempts | Note |
|---|---|---|---|---|---|
| TS-AUTH-001 | Activated patient signs in with correct email, password and two-factor code and lands on portal home | Pass |  | 1 | untested: Code delivery follows the channel the patient chose (email or SMS) (optional) — the portal offers no channel choice on QA; the code is sent by email |
| TS-AUTH-002 | Patient who opened a deep link while signed out is returned to the requested page after sign-in | Pass |  | 1 |  |
| TS-AUTH-003 | Wrong password for a registered email shows the generic credential error without naming the wrong field | Pass |  | 1 |  |
| TS-AUTH-004 | Sign-in with an unregistered email returns the same generic message as a wrong password (no account enumeration) | Pass |  | 1 |  |
| TS-AUTH-005 | A Pending activation account has no password yet, so signing in with its email and any password gets the generic error and no hint that the account exists | Fail | APPLICATION_FAILURE | 1 | Pending-activation email with any password shows the generic error and reveals nothing failed (held-for-full-wait). |
| TS-AUTH-006 | Sign-in with an empty email, empty password or both does not authenticate | Pass |  | 1 |  |
| TS-AUTH-007 | Five failed sign-in attempts lock the account; four failures followed by the correct password still sign in | Pass |  | 1 |  |
| TS-AUTH-008 | Correct password is refused while the account is locked, and sign-in works again once 15 minutes have passed | Pass |  | 1 |  |
| TS-AUTH-009 | Correct password with a wrong two-factor code does not complete sign-in | Pass |  | 1 |  |
| TS-AUTH-079 | A sign-in code works for 15 minutes; an expired code shows the expired message and a new code can be requested | Pass |  | 1 |  |
| TS-AUTH-080 | Five wrong sign-in codes lock the account for 15 minutes; four wrong then the correct code signs in | Pass |  | 1 |  |
| TS-AUTH-010 | Two-factor step cannot be bypassed by opening a portal URL or calling the portal API after the password step | Pass |  | 1 |  |
| TS-AUTH-011 | Account > Sign-in & security offers no setting to turn two-factor authentication off | Pass |  | 1 |  |
| TS-AUTH-012 | Log out from the account menu ends the session and Back shows the sign-in page, not portal data | Pass |  | 1 |  |
| TS-AUTH-013 | Bookmarked portal URL and the old session token are rejected after sign-out | Pass |  | 1 |  |
| TS-AUTH-014 | Script- and SQL-shaped text in the sign-in fields is treated as a failed sign-in with no technical error shown | Pass |  | 1 |  |
| TS-AUTH-015 | Forgot password for a registered email shows the confirmation and sends a reset link | Pass |  | 1 |  |
| TS-AUTH-016 | Forgot password for an unregistered email shows the same confirmation and sends no email | Pass |  | 1 | untested: No email is sent to the unregistered address (optional) — the example.org mailbox cannot be read; only the on-screen response can be compared |
| TS-AUTH-017 | Patient sets a new password from the reset link; the new password works with 2FA and the old one is refused | Pass |  | 1 |  |
| TS-AUTH-018 | Reset screen enforces the password rule at each boundary and character-class partition | Pass |  | 1 |  |
| TS-AUTH-019 | Reset screen shows "Passwords don't match." when confirm differs from new password | Pass |  | 1 |  |
| TS-AUTH-020 | Reset link works at 59 minutes and shows the expired message after 60 minutes | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a reset link aged 59 and 60 minutes; not waited for in this run (reset links state “This link expires in 60 minutes”) |
| TS-AUTH-021 | A reset link that was already used cannot set a password a second time | Pass |  | 1 |  |
| TS-AUTH-022 | A tampered or truncated reset token does not open the set-new-password screen | Pass |  | 1 |  |
| TS-AUTH-023 | Profile shows legal name, date of birth, sex at birth, home address, mobile and email carried from eligibility, account creation and address step | Pass |  | 1 | untested: Home address is carried from the address step of the visit (optional) — the visit journey on QA has no home-address step yet |
| TS-AUTH-024 | Patient edits home address and mobile phone; the new values persist after reload | Pass |  | 1 |  |
| TS-AUTH-082 | Profile changes apply to the next visit only; a visit already submitted keeps the details captured when it started | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a submitted visit shown with its captured details and a second visit; Visit details and New visit are placeholders in the patient portal |
| TS-AUTH-025 | Profile ZIP accepts exactly 5 digits and rejects 4, 6, letters and blank | Pass |  | 1 |  |
| TS-AUTH-026 | Profile address with a required part removed (street or city) is not saved | Pass |  | 1 |  |
| TS-AUTH-027 | New email is saved only after the code sent to it is entered, and sign-in then uses the new email | Fail | APPLICATION_FAILURE | 1 | The patient can change the email (saved after a code sent to the new address) failed (held-for-full-wait). |
| TS-AUTH-028 | Email change is not saved when the verification code is wrong or never entered | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: blocked by TS-AUTH-027: the patient portal has no change-email control (Email address is read-only in Settings > Profile) |
| TS-AUTH-029 | Changing to an email that already belongs to another account is refused | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: blocked by TS-AUTH-027: the patient portal has no change-email control (Email address is read-only in Settings > Profile) |
| TS-AUTH-030 | Changing legal name marks the ID for re-verification; the next visit asks for ID and selfie and the Physician cannot approve until verified | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved; the portal New visit page is a placeholder, so the next visit cannot be started |
| TS-AUTH-031 | A date of birth corrected through Ecura support (still 18+) marks the ID for re-verification on the next visit | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs a date-of-birth correction made by Ecura support, and a next visit; the portal New visit page is a placeholder and the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded  |
| TS-AUTH-032 | Changing only address or mobile does not re-trigger ID verification on the next visit | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved; the portal New visit page is a placeholder, so the next visit cannot be started |
| TS-AUTH-033 | Each profile change is written to the audit trail with old value, new value, user and time | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the Provider Portal Audit log is a placeholder on QA, so the audit entries for profile changes cannot be read |
| TS-AUTH-034 | Patient cannot view or edit another patient's profile by changing the ID in a link or request | Pass |  | 1 |  |
| TS-AUTH-035 | Script-shaped text saved in the street field is shown as plain text in Profile and on the Physician's case | Pass |  | 1 | untested: Shown as plain text on the Physician's case (optional) — the Provider Portal case review screen is a placeholder on QA |
| TS-AUTH-036 | Leaving Profile without saving keeps the stored values | Pass |  | 1 |  |
| TS-AUTH-037 | Session survives 1 h 59 min idle and ends at 2 hours idle; any action then shows sign-in and no data | Pass |  | 1 |  |
| TS-AUTH-038 | After an idle timeout the patient signs in again and returns to the page they were on | Pass |  | 1 |  |
| TS-AUTH-039 | After an idle timeout, browser Back and a replayed request return no patient data | Pass |  | 1 |  |
| TS-AUTH-040 | Patient changes password from Account > Sign-in & security; only the new password works afterwards | Pass |  | 1 |  |
| TS-AUTH-041 | Change password enforces the password rule at each boundary and character-class partition | Pass |  | 1 |  |
| TS-AUTH-042 | Change password shows "Passwords don't match." when confirm differs | Pass |  | 1 |  |
| TS-AUTH-081 | Changing the password signs out every session, including the current one | Pass |  | 1 |  |
| TS-AUTH-043 | Visitor who passes every hard stop gets a patient record, a Pending-activation account and a Draft visit with condition and current state | Pass |  | 1 | untested: Draft visit holds the current state (optional) — the visit list returned to the patient does not show the state; no screen on QA shows it (QA serves Alabama and Alaska, not Ohio) |
| TS-AUTH-044 | A visitor stopped by any hard stop (state, age or sex) gets no account, no visit record and no email | Pass |  | 1 |  |
| TS-AUTH-088 | Account creation has a required checkbox acknowledging the prior-authorization policy, and the account cannot be created until it is ticked | Fail | APPLICATION_FAILURE | 2 | A required prior-authorization acknowledgement checkbox is shown failed (held-for-full-wait). |
| TS-AUTH-045 | An account-creation request sent directly with a restricted state or under-18 DOB is refused by the server | Pass |  | 1 |  |
| TS-AUTH-046 | Name, email, mobile and date of birth from eligibility are carried into the account and not asked again | Pass |  | 1 |  |
| TS-AUTH-047 | Eligibility submit with an email that already has an account is refused with the duplicate-email message | Fail | APPLICATION_FAILURE | 1 | Sign in and Reset password links are offered failed (held-for-full-wait). |
| TS-AUTH-048 | Double-clicking submit at account creation creates one account, one Draft visit and one activation email | Pass |  | 1 |  |
| TS-WEB-045 | After account creation the eligible screen says to check email and the activation email holds a sign-in link and a 6-digit code | Pass |  | 1 |  |
| TS-WEB-046 | Correct unexpired activation code opens the password step | Pass |  | 1 |  |
| TS-WEB-047 | A wrong 6-digit activation code shows the wrong-code message | Pass |  | 1 |  |
| TS-WEB-048 | Malformed activation codes (5 digits, 7 digits, letters, blank) are not accepted | Pass |  | 1 |  |
| TS-WEB-049 | Five wrong activation codes lock code entry for 15 minutes; four wrong then the correct code succeeds | Pass |  | 1 |  |
| TS-WEB-050 | An activation code issued to one account cannot activate a different account | Pass |  | 1 |  |
| TS-WEB-051 | Password step accepts a valid password, show/hide reveals and masks it, and "Set password & continue" proceeds | Pass |  | 1 |  |
| TS-WEB-052 | Password step enforces the rule at each boundary and character-class partition | Pass |  | 1 | untested: Maximum length (optional) — maximum length is not stated (open question OQ-s2-01); a 200-character password was typed without any limit message |
| TS-WEB-053 | Password step shows "Passwords don't match." for mismatched entries | Pass |  | 1 |  |
| TS-WEB-054 | After the password is set the patient sets up the second factor (email or SMS code), then the account becomes Active and the chosen condition's questionnaire opens | Fail | APPLICATION_FAILURE | 1 | A second-factor set-up step (email, and SMS when consented) follows the password step failed (held-for-full-wait). |
| TS-AUTH-084 | SMS sign-in codes are offered only when SMS consent is on; without it only email codes are offered | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: blocked by TS-WEB-054: there is no second-factor set-up step, and sign-in codes are always sent by email with no SMS option |
| TS-WEB-055 | Reusing the activation link or code after the account is Active does not re-run activation or reset the password | Pass |  | 1 |  |
| TS-WEB-056 | Double-clicking "Set password & continue" activates once with no error | Fail | APPLICATION_FAILURE | 1 | Double-clicking "Set password & continue" activates once with no error failed (held-for-full-wait). |
| TS-AUTH-049 | Resend code is disabled until 60 seconds after the last code was sent | Fail | APPLICATION_FAILURE | 1 | Resend code is disabled with a countdown for 60 seconds failed (held-for-full-wait). |
| TS-AUTH-050 | Resend code sends a new activation email with a new 6-digit code that activates the account | Pass |  | 1 |  |
| TS-AUTH-086 | "Wrong email? Change it" on the code screen sends a new code to the corrected email and the old code stops working | Fail | APPLICATION_FAILURE | 1 | "Wrong email? Change it" is offered on the code screen failed (held-for-full-wait). |
| TS-AUTH-083 | Resend code works up to 5 times per hour; a 6th request within the hour sends no code | Fail | APPLICATION_FAILURE | 1 | The 6th request shows a clear message failed (held-for-full-wait). |
| TS-AUTH-051 | Activation code works just before 15 minutes and shows the expired message after 15 minutes with Resend code offered | Pass |  | 1 |  |
| TS-AUTH-052 | Patient with an expired code uses Resend code and completes activation | Pass |  | 1 |  |
| TS-IDV-001 | First-visit patient who passes screening uploads ID front, ID back and selfie and continues to pharmacy | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-018 | Each ID item opens its own photo guide (ID front, ID back, selfie) with numbered instructions and a choice to take or upload the photo | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-019 | Patient whose ID is a passport uses "skip this photo" for ID back; Continue follows the confirmed ID-back rule | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-002 | Patient takes ID front, ID back and selfie with the device camera on a phone | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-003 | Patient retakes or deletes an item and only the latest image is submitted | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-004 | Continue is blocked with the upload message whenever ID front, ID back or selfie is missing | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved; Continue is always enabled on the sample screen, so the missing-item block cannot be judged |
| TS-IDV-005 | A patient referred at submit is never shown the ID or selfie step | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved; a referred outcome cannot be told apart from the sample screen |
| TS-IDV-006 | ID step shows the identity-verification law statement | Pass |  | 1 |  |
| TS-IDV-007 | ID upload accepts a driver's licence, state ID or passport as JPG, PNG or HEIC, refuses PDF, and enforces the 10 MB size boundary | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-008 | A non-image file renamed to .jpg and a zero-byte file are refused at upload | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-009 | Uploaded ID and selfie appear on the Physician's case with status Pending | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved; the Provider Portal case review screen is a placeholder on QA, so the Physician side cannot be checked |
| TS-IDV-010 | Physician cannot approve the visit or issue a prescription while identity is Pending | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved; the Provider Portal case review screen is a placeholder on QA, so the Physician side cannot be checked |
| TS-IDV-011 | Identity status transitions: Pending → Verified enables approval; Pending → Doesn't match asks the patient for new photos, which return as Pending | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved; the Provider Portal case review screen is a placeholder on QA, so the Physician side cannot be checked |
| TS-IDV-012 | On a later visit the ID step is skipped while a verified ID is on file and within the re-verification period | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved; the portal New visit page is a placeholder, so a later visit cannot be started |
| TS-IDV-026 | Re-verification period boundary: an ID verified less than 2 years ago is reused; one verified more than 2 years ago brings the ID step back | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved; needs an ID verified more than 2 years ago |
| TS-IDV-013 | Patient cannot delete a verified ID from the record through the UI or a direct request | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-014 | Uploaded ID and selfie images cannot be opened by an unauthenticated user via their file URL | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-015 | Another patient cannot open a patient's ID or selfie by changing the file or record ID | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-016 | An upload interrupted by a network drop is not counted as uploaded and can be retried | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-AUTH-053 | Sign-in page shows the Email field, the Password field, the Forgot password link and the "Resend activation code" link, each labelled | Fail | APPLICATION_FAILURE | 1 | "Resend activation code" link is present failed (held-for-full-wait). |
| TS-AUTH-054 | Email typed in mixed case or with leading and trailing spaces signs in to the same account | Pass |  | 1 |  |
| TS-AUTH-055 | Signing out on one device behaves as confirmed for a session open on a second device | Pass |  | 1 | untested: Same behaviour on repeat (optional) — run once; each repeat needs two more emailed sign-in codes |
| TS-AUTH-056 | Requesting a second password reset link invalidates the first | Pass |  | 1 |  |
| TS-AUTH-057 | Date of birth can be corrected only through Ecura support; a corrected date that makes the patient under 18 is a hard stop at the next submission | Fail | APPLICATION_FAILURE | 1 | Date of birth can be corrected only through Ecura support failed (held-for-full-wait). |
| TS-AUTH-058 | Sex assigned at birth is read-only in Profile | Fail | APPLICATION_FAILURE | 1 | Sex assigned at birth is read-only with no edit control failed (held-for-full-wait). |
| TS-AUTH-059 | Change password requires the current password, and no two-factor code, before the new password is accepted | Pass |  | 1 |  |
| TS-AUTH-060 | A patient who does not know the current password is routed to Forgot password and regains access | Fail | APPLICATION_FAILURE | 1 | Forgot password is offered as the route failed (held-for-full-wait). |
| TS-AUTH-061 | No warning is shown before the idle timeout; an active patient stays signed in and an inactive one is signed out when the access token expires | Pass |  | 1 |  |
| TS-AUTH-062 | Answers in an unfinished visit are kept as a draft on idle timeout and restored after the next sign-in | Fail | APPLICATION_FAILURE | 1 | The patient re-confirms the current state on resuming failed (held-for-full-wait). |
| TS-AUTH-063 | The home address is collected at the confirmed point in the journey and asked only once | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the visit journey on QA has no home-address step: after the questionnaire the steps are ID, pharmacy, work/school note and payment, and ID and payment are static sample screens |
| TS-AUTH-064 | A patient who closed the activation page or lost the email gets a new code through "Resend activation code" on Sign in | Fail | APPLICATION_FAILURE | 1 | "Resend activation code" is offered on Sign in failed (held-for-full-wait). |
| TS-AUTH-087 | An account not activated within 7 days expires | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: needs an account left unactivated for 7 days |
| TS-AUTH-085 | "Resend activation code" shows the same message for a pending, an active and an unknown email, and sends a code only to the pending account | Fail | APPLICATION_FAILURE | 1 | "Resend activation code" is offered on Sign in failed (held-for-full-wait). |
| TS-AUTH-065 | Staff resending an activation from the Provider Portal sends the same activation email and its code works | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Staff resend of the activation email is not run from the patient side; to be covered with the Provider Portal tabs (Patients list) |
| TS-IDV-017 | A standalone work or school note visit asks for ID and selfie | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Work or school note visits are not available on QA; the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-AUTH-066 | A date of birth in the future is refused, while today's date is accepted | Fail | APPLICATION_FAILURE | 1 | Today's date is accepted failed (held-for-full-wait). |
| TS-AUTH-067 | An implausibly old date of birth is refused or warned rather than silently saved | Fail | APPLICATION_FAILURE | 1 | A date of birth 120 years ago is refused or warned, not silently saved failed (held-for-full-wait). |
| TS-AUTH-068 | The shortest allowed password is accepted and anything shorter is refused with the rule explained | Pass |  | 1 |  |
| TS-AUTH-069 | A password at the longest allowed length is stored in full and still signs the patient in | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the maximum password length is not defined (open question OQ-s2-01); a 200-character password showed every rule as met |
| TS-AUTH-070 | Name fields accept a single character and the longest allowed name without trimming it | Pass |  | 1 |  |
| TS-AUTH-071 | Only a ten-digit US mobile number is accepted, with nine and eleven digits refused | Pass |  | 1 |  |
| TS-AUTH-072 | An email address at the longest allowed length is accepted and still receives the activation email | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the test mailbox cannot receive mail for a 254-character address (the part before @ is limited to 64 characters), so delivery at the maximum length cannot be confirmed |
| TS-AUTH-073 | Wrong activation codes are allowed up to the stated limit and then locked, with the correct code also refused while locked | Pass |  | 1 |  |
| TS-AUTH-074 | An activation code is accepted right up to its expiry moment and refused from that moment on | Pass |  | 1 |  |
| TS-IDV-020 | A file that is not a supported image is refused at the ID upload with the allowed types named | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-021 | An ID photo larger than the allowed size is refused with the size limit shown, while one at the limit is accepted | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-022 | An empty or damaged image file is refused rather than saved as a blank ID | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-023 | An ID photo too dark or blurred to read is flagged to the patient or to the Physician rather than passing unnoticed | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-IDV-024 | The same image uploaded into the front, back and selfie slots is detected or clearly visible to the Physician | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-AUTH-075 | A patient who leaves account creation halfway and returns is not asked to retype what they already entered | Pass |  | 1 |  |
| TS-IDV-025 | A patient who uploads only the ID front and leaves can return and finish without re-uploading it | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: the ID step of the visit is a static sample screen on QA (“This step isn't connected yet”): the Add buttons for ID front, ID back and Selfie are disabled, nothing can be uploaded or saved |
| TS-AUTH-076 | Signing up with an email that already has an account shows only the approved duplicate-email message and reveals no other account details | Fail | APPLICATION_FAILURE | 1 | Sign in and Reset password links are offered failed (held-for-full-wait). |
| TS-AUTH-077 | The same person signing up twice under different emails is detected as a possible duplicate rather than becoming two patients | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: no duplicate flag is visible to the patient; two accounts with the same name, date of birth and mobile were both created in this run (p1207a and p1207c); whether Staff see a possible-duplicate flag needs the Provider Portal |
| TS-AUTH-078 | The account creation time is shown to the patient in their own time zone | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: no account creation time is shown to the patient; Settings shows only “Patient since December 2026” |

## 5. Untested verification points

- TS-AUTH-001: Code delivery follows the channel the patient chose (email or SMS) (optional) — the portal offers no channel choice on QA; the code is sent by email
- TS-AUTH-016: No email is sent to the unregistered address (optional) — the example.org mailbox cannot be read; only the on-screen response can be compared
- TS-AUTH-023: Home address is carried from the address step of the visit (optional) — the visit journey on QA has no home-address step yet
- TS-AUTH-035: Shown as plain text on the Physician's case (optional) — the Provider Portal case review screen is a placeholder on QA
- TS-AUTH-043: Draft visit holds the current state (optional) — the visit list returned to the patient does not show the state; no screen on QA shows it (QA serves Alabama and Alaska, not Ohio)
- TS-WEB-052: Maximum length (optional) — maximum length is not stated (open question OQ-s2-01); a 200-character password was typed without any limit message
- TS-AUTH-086: A new code goes to the corrected email and the old code stops working (optional) — blocked by the missing control
- TS-AUTH-083: Resend works again once the hour has passed (optional) — needs a one-hour wait
- TS-AUTH-053: No unlabelled control — not run — depends on ""Resend activation code" link is present" (failed)
- TS-AUTH-055: Same behaviour on repeat (optional) — run once; each repeat needs two more emailed sign-in codes
- TS-AUTH-064: A new code arrives and completes activation (optional) — blocked by the missing link (a pending patient who signs in with any password is taken to the activation code screen instead)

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
| Not checked | 126 |

## 8. Created data (clean up after the run)

- {"type":"QA patient accounts used or changed in tab 02","activated":"<user>+ecura-p1207a (profile address/mobile changed, password changed several times), +ecura-p1207b, +ecura-p1207c, +ecura-w1207k1206, +ecura-w1207m1206, +ecura-w1207e1212, +ecura-w1207i1212","pending":"+ecura-p1207old (DOB 1906, created by TS-AUTH-067), +ecura-w1207n1206, +ecura-w1207o1206, +ecura-w1207l1206, +ecura-w1207j1212 (code verified, password not set), +ecura-w1207h1212, +ecura-w1207f1212 (hourly resend limit used)","note":"all synthetic +alias patients on QA; p1207a and p1207c share name, date of birth and mobile (TS-AUTH-077)","at":"2026-12-07T14:54:26.537Z"}

## 9. Evidence index

- TS-AUTH-005: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-005-a1-pending-activation-email-with-any-passwo.png`
- TS-AUTH-005: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-005-a1-pending-activation-email-with-any-passwo.aria.yml`
- TS-AUTH-020: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-020-a1-test-data-failure.png`
- TS-AUTH-020: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-020-a1-test-data-failure.aria.yml`
- TS-AUTH-082: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-082-a1-test-data-failure.png`
- TS-AUTH-082: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-082-a1-test-data-failure.aria.yml`
- TS-AUTH-027: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-027-a1-the-patient-can-change-the-email-saved-a.png`
- TS-AUTH-027: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-027-a1-the-patient-can-change-the-email-saved-a.aria.yml`
- TS-AUTH-028: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-028-a1-test-data-failure.png`
- TS-AUTH-028: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-028-a1-test-data-failure.aria.yml`
- TS-AUTH-029: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-029-a1-test-data-failure.png`
- TS-AUTH-029: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-029-a1-test-data-failure.aria.yml`
- TS-AUTH-030: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-030-a1-test-data-failure.png`
- TS-AUTH-030: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-030-a1-test-data-failure.aria.yml`
- TS-AUTH-031: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-031-a1-test-data-failure.png`
- TS-AUTH-031: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-031-a1-test-data-failure.aria.yml`
- TS-AUTH-032: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-032-a1-test-data-failure.png`
- TS-AUTH-032: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-032-a1-test-data-failure.aria.yml`
- TS-AUTH-033: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-033-a1-test-data-failure.png`
- TS-AUTH-033: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-033-a1-test-data-failure.aria.yml`
- TS-AUTH-088: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-088-a1-locator-or-automation-failure.png`
- TS-AUTH-088: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-088-a1-locator-or-automation-failure.aria.yml`
- TS-AUTH-088: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-088-a2-a-required-prior-authorization-acknowled.png`
- TS-AUTH-088: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-088-a2-a-required-prior-authorization-acknowled.aria.yml`
- TS-AUTH-047: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-047-a1-sign-in-and-reset-password-links-are-off.png`
- TS-AUTH-047: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-047-a1-sign-in-and-reset-password-links-are-off.aria.yml`
- TS-WEB-054: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-web-054-a1-a-second-factor-set-up-step-email-and-sm.png`
- TS-WEB-054: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-web-054-a1-a-second-factor-set-up-step-email-and-sm.aria.yml`
- TS-AUTH-084: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-084-a1-test-data-failure.png`
- TS-AUTH-084: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-084-a1-test-data-failure.aria.yml`
- TS-WEB-056: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-web-056-a1-double-clicking-set-password-continue-ac.png`
- TS-WEB-056: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-web-056-a1-double-clicking-set-password-continue-ac.aria.yml`
- TS-AUTH-049: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-049-a1-resend-code-is-disabled-with-a-countdown.png`
- TS-AUTH-049: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-049-a1-resend-code-is-disabled-with-a-countdown.aria.yml`
- TS-AUTH-086: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-086-a1-wrong-email-change-it-is-offered-on-the-.png`
- TS-AUTH-086: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-086-a1-wrong-email-change-it-is-offered-on-the-.aria.yml`
- TS-AUTH-083: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-083-a1-the-6th-request-shows-a-clear-message.png`
- TS-AUTH-083: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-083-a1-the-6th-request-shows-a-clear-message.aria.yml`
- TS-IDV-001: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-001-a1-test-data-failure.png`
- TS-IDV-001: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-001-a1-test-data-failure.aria.yml`
- TS-IDV-018: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-018-a1-test-data-failure.png`
- TS-IDV-018: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-018-a1-test-data-failure.aria.yml`
- TS-IDV-019: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-019-a1-test-data-failure.png`
- TS-IDV-019: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-019-a1-test-data-failure.aria.yml`
- TS-IDV-002: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-002-a1-test-data-failure.png`
- TS-IDV-002: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-002-a1-test-data-failure.aria.yml`
- TS-IDV-003: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-003-a1-test-data-failure.png`
- TS-IDV-003: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-003-a1-test-data-failure.aria.yml`
- TS-IDV-004: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-004-a1-test-data-failure.png`
- TS-IDV-004: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-004-a1-test-data-failure.aria.yml`
- TS-IDV-005: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-005-a1-test-data-failure.png`
- TS-IDV-005: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-005-a1-test-data-failure.aria.yml`
- TS-IDV-007: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-007-a1-test-data-failure.png`
- TS-IDV-007: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-007-a1-test-data-failure.aria.yml`
- TS-IDV-008: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-008-a1-test-data-failure.png`
- TS-IDV-008: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-008-a1-test-data-failure.aria.yml`
- TS-IDV-009: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-009-a1-test-data-failure.png`
- TS-IDV-009: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-009-a1-test-data-failure.aria.yml`
- TS-IDV-010: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-010-a1-test-data-failure.png`
- TS-IDV-010: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-010-a1-test-data-failure.aria.yml`
- TS-IDV-011: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-011-a1-test-data-failure.png`
- TS-IDV-011: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-011-a1-test-data-failure.aria.yml`
- TS-IDV-012: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-012-a1-test-data-failure.png`
- TS-IDV-012: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-012-a1-test-data-failure.aria.yml`
- TS-IDV-026: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-026-a1-test-data-failure.png`
- TS-IDV-026: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-026-a1-test-data-failure.aria.yml`
- TS-IDV-013: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-013-a1-test-data-failure.png`
- TS-IDV-013: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-013-a1-test-data-failure.aria.yml`
- TS-IDV-014: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-014-a1-test-data-failure.png`
- TS-IDV-014: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-014-a1-test-data-failure.aria.yml`
- TS-IDV-015: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-015-a1-test-data-failure.png`
- TS-IDV-015: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-015-a1-test-data-failure.aria.yml`
- TS-IDV-016: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-016-a1-test-data-failure.png`
- TS-IDV-016: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-016-a1-test-data-failure.aria.yml`
- TS-AUTH-053: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-053-a1-resend-activation-code-link-is-present.png`
- TS-AUTH-053: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-053-a1-resend-activation-code-link-is-present.aria.yml`
- TS-AUTH-057: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-057-a1-date-of-birth-can-be-corrected-only-thro.png`
- TS-AUTH-057: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-057-a1-date-of-birth-can-be-corrected-only-thro.aria.yml`
- TS-AUTH-058: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-058-a1-sex-assigned-at-birth-is-read-only-with-.png`
- TS-AUTH-058: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-058-a1-sex-assigned-at-birth-is-read-only-with-.aria.yml`
- TS-AUTH-060: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-060-a1-forgot-password-is-offered-as-the-route.png`
- TS-AUTH-060: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-060-a1-forgot-password-is-offered-as-the-route.aria.yml`
- TS-AUTH-062: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-062-a1-the-patient-re-confirms-the-current-stat.png`
- TS-AUTH-062: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-062-a1-the-patient-re-confirms-the-current-stat.aria.yml`
- TS-AUTH-063: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-063-a1-test-data-failure.png`
- TS-AUTH-063: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-063-a1-test-data-failure.aria.yml`
- TS-AUTH-064: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-064-a1-resend-activation-code-is-offered-on-sig.png`
- TS-AUTH-064: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-064-a1-resend-activation-code-is-offered-on-sig.aria.yml`
- TS-AUTH-087: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-087-a1-test-data-failure.png`
- TS-AUTH-087: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-087-a1-test-data-failure.aria.yml`
- TS-AUTH-085: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-085-a1-resend-activation-code-is-offered-on-sig.png`
- TS-AUTH-085: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-085-a1-resend-activation-code-is-offered-on-sig.aria.yml`
- TS-AUTH-065: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-065-a1-test-data-failure.png`
- TS-AUTH-065: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-065-a1-test-data-failure.aria.yml`
- TS-IDV-017: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-017-a1-test-data-failure.png`
- TS-IDV-017: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-017-a1-test-data-failure.aria.yml`
- TS-AUTH-066: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-066-a1-today-s-date-is-accepted.png`
- TS-AUTH-066: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-066-a1-today-s-date-is-accepted.aria.yml`
- TS-AUTH-067: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-067-a1-a-date-of-birth-120-years-ago-is-refused.png`
- TS-AUTH-067: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-067-a1-a-date-of-birth-120-years-ago-is-refused.aria.yml`
- TS-AUTH-069: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-069-a1-test-data-failure.png`
- TS-AUTH-069: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-069-a1-test-data-failure.aria.yml`
- TS-AUTH-072: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-072-a1-test-data-failure.png`
- TS-AUTH-072: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-072-a1-test-data-failure.aria.yml`
- TS-IDV-020: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-020-a1-test-data-failure.png`
- TS-IDV-020: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-020-a1-test-data-failure.aria.yml`
- TS-IDV-021: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-021-a1-test-data-failure.png`
- TS-IDV-021: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-021-a1-test-data-failure.aria.yml`
- TS-IDV-022: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-022-a1-test-data-failure.png`
- TS-IDV-022: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-022-a1-test-data-failure.aria.yml`
- TS-IDV-023: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-023-a1-test-data-failure.png`
- TS-IDV-023: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-023-a1-test-data-failure.aria.yml`
- TS-IDV-024: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-024-a1-test-data-failure.png`
- TS-IDV-024: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-024-a1-test-data-failure.aria.yml`
- TS-IDV-025: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-025-a1-test-data-failure.png`
- TS-IDV-025: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-idv-025-a1-test-data-failure.aria.yml`
- TS-AUTH-076: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-076-a1-sign-in-and-reset-password-links-are-off.png`
- TS-AUTH-076: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-076-a1-sign-in-and-reset-password-links-are-off.aria.yml`
- TS-AUTH-077: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-077-a1-test-data-failure.png`
- TS-AUTH-077: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-077-a1-test-data-failure.aria.yml`
- TS-AUTH-078: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-078-a1-test-data-failure.png`
- TS-AUTH-078: `outputs/scenario-runner-agent/02-account-identity-2026-12-07/evidence/ts-auth-078-a1-test-data-failure.aria.yml`
