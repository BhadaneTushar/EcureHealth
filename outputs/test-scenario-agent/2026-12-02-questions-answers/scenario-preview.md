# Scenario changes from agreed answers — preview (2026-12-02)

Source: `outputs/user-stories-agent/2026-12-01-questions-triage/answers-by-key.json` + Jira AC after update. Applier: `apply-live.js` (dry run only; nothing written).

**Totals:** 272 cell modifies across 139 scenarios, 40 adds, 22 of 146 answered questions need no change (already covered). Provider book: 144 modifies / 26 adds; patient book: 128 modifies / 14 adds.

## ECURA-26 (provider book)

### Q1. On a wrong email or password, should the provider sign-in show the same message as patients, "Email or password is incorrect.", without saying which field was wrong?

**Answer:** Yes. Show "Email or password is incorrect." without naming the field (prevents account enumeration; same as patient sign-in).

- **modify** TS-AUT-003 (provider / 14 Provider Onboarding) column H
  - old:
```
1. Neither attempt signs the user in
2. The second-factor step is not reached
3. Whether both attempts show the same message ("Email or password is incorrect." proposed) is TBD (OQ-w6-02)
```
  - new:
```
1. Neither attempt signs the user in
2. The second-factor step is not reached
3. Both attempts show the same message, "Email or password is incorrect.", without saying which field was wrong
```

### Q2. Does resetting the password end the 15-minute lockout early? Can a Super Admin unlock a locked account manually?

**Answer:** A successful password reset ends the 15-minute lock early. No manual Super Admin unlock in this phase.

- **modify** TS-AUT-026 (provider / 14 Provider Onboarding) column H
  - old:
```
1. Behaviour follows the confirmed lockout rule (OQ-w6-05)
2. Until confirmed, record the observed behaviour only
```
  - new:
```
1. After 4 wrong passwords the account is not locked
2. The 5th wrong password locks the account for 15 minutes and shows "Too many attempts. Try again in 15 minutes or reset your password."
3. While locked, the correct password does not sign the user in
```
- **modify** TS-AUT-048 (provider / 14 Provider Onboarding) column H
  - old:
```
1. Attempts are allowed up to the limit and then the account locks with a clear message
2. The correct password is refused while locked
3. After the lock period the correct password signs the provider in (exact limit and lock period to be confirmed with the client)
```
  - new:
```
1. Attempts are allowed up to the limit and then the account locks with a clear message
2. The correct password is refused while locked
3. After the 15-minute lock period the correct password signs the provider in
```
- **add** TS-AUT-049 (provider / 14 Provider Onboarding) after TS-AUT-048
  - A: TS-AUT-049
  - B: Sign In
  - C: Security
  - D: Verify that a successful password reset ends the 15-minute lock early and a Super Admin has no manual unlock
  - E: An active provider account is locked after 5 wrong passwords; a test mailbox is available
  - F: 1. As the Super Admin, open the locked user in Team & access and look for an unlock action ⏎ 2. As the locked provider, request a password reset and set a new password from the link ⏎ 3. Sign in with the new password before the 15 minutes have passed
  - G: Provider: Dr. Lucas Bennett, lucas.bennett@example.com; new password Meadow#2026
  - H: 1. No unlock action is offered to the Super Admin in this phase ⏎ 2. The reset completes while the account is locked ⏎ 3. The new password reaches the second-factor step at once; the lock has ended early
  - I: P1
  - J: Partially Automatable
  - N: M1

### Q3. Should Staff be able to see prescribing actions at all after sign-in? (Full role permissions are pending Erica's write-up, A9.)

**Answer:** No. Staff cannot view prescriptions or take prescribing actions, and cannot see questionnaire answers; they see the patient info needed to contact the pharmacy.

- **modify** TS-AUT-002 (provider / 14 Provider Onboarding) column H
  - old:
```
1. The physician sees no analytics or ledger entry in the navigation
2. Opening their addresses directly shows no analytics or ledger data
3. What Staff can see (including prescribing actions) is TBD (OQ-w6-06)
```
  - new:
```
1. The physician sees no analytics or ledger entry in the navigation
2. Opening their addresses directly shows no analytics or ledger data
3. Staff access (no prescriptions, no prescribing actions, no questionnaire answers) is checked in TS-SET-011 and TS-SET-013
```
- **modify** TS-SET-011 (provider / 09 Settings) column H
  - old:
```
1. The Physician can decide the visit and release the prescription
2. Staff see no decision or release actions (Staff permissions TBD — OQ-w5-13)
3. The direct request from Staff is refused by the server and the visit is unchanged
```
  - new:
```
1. The Physician can decide the visit and release the prescription
2. Staff see no decision, release or prescription actions and cannot view prescriptions
3. The direct request from Staff is refused by the server and the visit is unchanged
```
- **modify** TS-SET-013 (provider / 09 Settings) column D
  - old:
```
Verify that Staff can see the patient details needed to contact the pharmacy, and record whether questionnaire answers are hidden
```
  - new:
```
Verify that Staff can see the patient details needed to contact the pharmacy and cannot see questionnaire answers
```
- **modify** TS-SET-013 (provider / 09 Settings) column H
  - old:
```
1. Staff see the patient details needed to contact the pharmacy
2. Whether answers are hidden is recorded against the agreed rule (TBD — OQ-w5-16); if hidden, the direct request is refused by the server
```
  - new:
```
1. Staff see the patient details needed to contact the pharmacy
2. Questionnaire answers are not shown to Staff, and the direct request for them is refused by the server
```

## ECURA-29 (provider book)

### Q1. Do provider users follow the same password rule as patients (min 8 chars, 1 capital, 1 number, 1 symbol)?

**Answer:** Yes. Same rule as patients: min 8 characters, 1 capital, 1 number, 1 symbol.

- **modify** TS-AUT-031 (provider / 14 Provider Onboarding) column D
  - old:
```
Verify the password rule at each boundary and character class once it is confirmed (applies to reset, invitation and change password)
```
  - new:
```
Verify the password rule at each boundary and character class (applies to reset, invitation and change password)
```
- **modify** TS-AUT-031 (provider / 14 Provider Onboarding) column G
  - old:
```
SRS proposal (to confirm): min 8 with a capital, a number and a symbol — 7 chars Harb#26; 8 chars Harb#202; no capital harbor#2026; no number Harbor#abc; no symbol Harbor2026; max length TBD
```
  - new:
```
Rule: min 8 with a capital, a number and a symbol (same as patients) — 7 chars Harb#26; 8 chars Harb#202; no capital harbor#2026; no number Harbor#abc; no symbol Harbor2026; max length TBD
```
- **modify** TS-AUT-031 (provider / 14 Provider Onboarding) column H
  - old:
```
1. Only passwords meeting the confirmed rule are accepted (OQ-w6-08)
2. Every refused password leaves the old password unchanged
```
  - new:
```
1. Only passwords of at least 8 characters with a capital letter, a number and a symbol are accepted: Harb#202 is accepted; Harb#26, harbor#2026, Harbor#abc and Harbor2026 are refused
2. Every refused password leaves the old password unchanged
```
- **modify** TS-AUT-029 (provider / 14 Provider Onboarding) column H
  - old:
```
1. Neither attempt changes the password
2. The old password still signs in
3. Mismatch message ("Passwords don't match." proposed) and the rule are TBD (OQ-w6-08)
```
  - new:
```
1. Neither attempt changes the password
2. The old password still signs in
3. "Passwords don't match." is shown for the mismatch, and the weak password is refused under the rule (at least 8 characters with a capital letter, a number and a symbol)
```
- **modify** TS-AUT-017 (provider / 14 Provider Onboarding) column H
  - old:
```
1. "Passwords don't match." is shown and the password is not changed
2. A rule-breaking password is not accepted (rule TBD — OQ-w6-08)
```
  - new:
```
1. "Passwords don't match." is shown and the password is not changed
2. A rule-breaking password is not accepted (at least 8 characters with a capital letter, a number and a symbol)
```

### Q2. Is the provider reset link valid for 60 minutes and single-use, with the message "This link has expired. Request a new one."?

**Answer:** Yes. Reset link valid 60 minutes, single use; a new request invalidates earlier links. Expired link shows "This link has expired. Request a new one."

- **modify** TS-AUT-008 (provider / 14 Provider Onboarding) column G
  - old:
```
Link: used, then expired (SRS proposal: 60 minutes, single use)
```
  - new:
```
Link: used, then expired (valid 60 minutes, single use)
```
- **modify** TS-AUT-008 (provider / 14 Provider Onboarding) column H
  - old:
```
1. A used link does not set a password
2. An expired link does not set a password
3. Validity period, single use and the message ("This link has expired. Request a new one." proposed) are TBD (OQ-w6-08)
```
  - new:
```
1. A used link does not set a password
2. An expired link does not set a password
3. A link is valid for 60 minutes and works once; a used or expired link shows "This link has expired. Request a new one."
```
- **add** TS-AUT-050 (provider / 14 Provider Onboarding) after TS-AUT-008
  - A: TS-AUT-050
  - B: Forgot Password
  - C: Security
  - D: Verify that requesting a new reset link makes every earlier link invalid
  - E: An active physician account exists; a test mailbox is available
  - F: 1. Request a reset link ⏎ 2. Request a second reset link ⏎ 3. Open the first link and try to set a password ⏎ 4. Open the second link and set a password
  - G: Email: amelia.hart@example.com (test mailbox); new password Harbor#2026
  - H: 1. The first link does not set a password and shows "This link has expired. Request a new one." ⏎ 2. The second link sets the password ⏎ 3. The second link cannot be used again afterwards
  - I: P1
  - J: Automatable
  - N: M1

### Q3. What is the exact confirmation message shown after a reset request (it is the same whether or not the account exists)?

**Answer:** "If an account exists for this email, we've sent a password reset link." Shown whether or not the account exists.

- **modify** TS-AUT-006 (provider / 14 Provider Onboarding) column H
  - old:
```
1. Forgot password asks for the email address
2. A confirmation is shown (text TBD — OQ-w6-07)
3. A reset email with a link arrives
```
  - new:
```
1. Forgot password asks for the email address
2. The confirmation reads "If an account exists for this email, we've sent a password reset link."
3. A reset email with a link arrives
```
- covered already: TS-AUT-007 — same confirmation whether or not the account exists

## ECURA-32 (provider book)

### Q1. How long does an invitation link stay valid?

**Answer:** 24 hours. An expired invitation shows "This invitation has expired. Ask your administrator to resend it."

- **modify** TS-AUT-011 (provider / 14 Provider Onboarding) column G
  - old:
```
Invitation: expired (validity period TBD)
```
  - new:
```
Invitation: sent more than 24 hours ago
```
- **modify** TS-AUT-011 (provider / 14 Provider Onboarding) column H
  - old:
```
1. No password is set
2. The account stays Invited
3. Validity period and message ("This invite has expired. Ask the practice owner to resend it." proposed) are TBD (OQ-w6-10)
```
  - new:
```
1. No password is set
2. The account stays Invited
3. An invitation is valid for 24 hours; the expired link shows "This invitation has expired. Ask your administrator to resend it."
```

### Q2. Is the second factor (2FA) set up during this activation step? If so, with which method?

**Answer:** Yes. The second factor is set up during activation, right after the password, before the account becomes Active. The user chooses email code or SMS code.

- **modify** TS-AUT-009 (provider / 14 Provider Onboarding) column F
  - old:
```
1. Invite a new physician from Team & access as the Super Admin
2. Open the invitation email and select the link
3. Set and confirm a password
4. Check the account status in Team & access
5. Sign in with the new password
```
  - new:
```
1. Invite a new physician from Team & access as the Super Admin
2. Open the invitation email and select the link
3. Set and confirm a password, then set up the second factor
4. Check the account status in Team & access
5. Sign in with the new password
```
- **add** TS-AUT-051 (provider / 14 Provider Onboarding) after TS-AUT-009
  - A: TS-AUT-051
  - B: Set Password
  - C: Security
  - D: Verify that the second factor is set up during activation, right after the password, and the account becomes Active only after both
  - E: A physician has been invited; a test mailbox and a test phone are available
  - F: 1. Open the invitation link and set and confirm a password ⏎ 2. Read the next screen ⏎ 3. Before finishing, check the account status in Team & access as the Super Admin ⏎ 4. Choose email or SMS for codes and enter the code sent ⏎ 5. Check the account status again
  - G: Invitee: Dr. Rosa Delgado, rosa.delgado@example.com, (614) 555-0163; Password: Copper#2026; code preference: SMS
  - H: 1. Second-factor setup opens right after the password is set ⏎ 2. The account is still Invited before the second factor is set up ⏎ 3. The user chooses to receive codes by email or SMS, and the code arrives on the chosen channel ⏎ 4. After the code is confirmed the status changes to Active
  - I: P1
  - J: Partially Automatable
  - N: M1

### Q3. What is the invitation email wording, and who is the sender (name and address)?

**Answer:** Sender "Ecura Health" (no-reply address on Ecura's domain, to be provided). Subject "You're invited to the Ecura Health Provider Portal"; body names the inviter and role, has a Set password button and says the link expires in 24 hours.

- **modify** TS-AUT-009 (provider / 14 Provider Onboarding) column H
  - old:
```
1. The invitation email arrives
2. The link opens the set-password screen for that account
3. The status changes from Invited to Active
4. Sign-in with the new password reaches the second-factor step
5. Email wording and sender: TBD (OQ-w6-09)
```
  - new:
```
1. The invitation email arrives from "Ecura Health" with the subject "You're invited to the Ecura Health Provider Portal"; the body names the inviter and the role, has a Set password button and says the link expires in 24 hours
2. The link opens the set-password screen for that account
3. The status changes from Invited to Active once the password and the second factor are set up
4. Sign-in with the new password reaches the second-factor step
5. The sender address is a no-reply address on Ecura's domain (exact address to be provided)
```

## ECURA-35 (provider book)

### Q1. What is the provider idle timeout: 30 minutes (SRS) or 4 hours (EMR Dev Spec §7.1)?

**Answer:** Physician idle timeout is 4 hours; patient is 2 hours. The 30 min came from our SRS, not the client. (Dev Spec §7.1)

- **modify** TS-AUT-012 (provider / 14 Provider Onboarding) column G
  - old:
```
Idle period: TBD — 30 minutes (SRS) vs 4 hours (EMR Dev Spec)
```
  - new:
```
Idle period: 4 hours for a physician (EMR Dev Spec §7.1)
```
- **modify** TS-AUT-012 (provider / 14 Provider Onboarding) column H
  - old:
```
1. The session ends
2. The sign-in page is shown
3. No patient data is visible
4. Idle period value and where it is set: TBD (OQ-w6-11)
```
  - new:
```
1. The session ends
2. The sign-in page is shown
3. No patient data is visible
4. The session ends after 4 hours with no activity, and no warning is shown beforehand
```
- covered already: TS-AUTH-037 — patient book: patient session ends at 2 hours idle

### Q2. Is a warning shown before the timeout (e.g. 2 min before), and can the user extend the session?

**Answer:** No warning before the timeout. While the user is active the refresh token issues a new access token, so an active user is never signed out; an inactive user is signed out when the access token expires.

- covered already: TS-AUT-034 — activity just before the idle period keeps the session (an active user is never signed out); "no warning" is added to TS-AUT-012 H and TS-AUT-035 H

### Q3. What happens to unsaved work (chart note, prescription edit, message draft) when the session times out?

**Answer:** Unsaved chart notes, prescription edits and message drafts are kept as drafts and restored after the next sign-in. Nothing is sent or submitted automatically.

- **modify** TS-AUT-035 (provider / 14 Provider Onboarding) column H
  - old:
```
1. Behaviour follows the confirmed rule (warning, extend, unsaved work handling) — OQ-w6-12
2. No patient data is visible before sign-in
```
  - new:
```
1. No warning or extend option is shown before the timeout
2. After signing in again, the unsaved chart note and prescription edit are restored as drafts
3. Nothing was sent or submitted automatically
4. No patient data is visible before sign-in
```

## ECURA-38 (provider book)

### Q1. Where does Change password sit in the Provider Portal (the design has no account screen; the header has "Profile & licensure")?

**Answer:** A "Change password" section under "Profile & licensure" in the header menu.

- **modify** TS-AUT-015 (provider / 14 Provider Onboarding) column F
  - old:
```
1. Open the change-password option
2. Enter and confirm a new password
3. Save
4. Sign out and sign in with the old password
5. Sign in with the new password
```
  - new:
```
1. Open Profile & licensure from the header menu and go to Change password
2. Enter the current password, then enter and confirm a new password
3. Save
4. Sign in with the old password
5. Sign in with the new password
```
- **modify** TS-AUT-015 (provider / 14 Provider Onboarding) column H
  - old:
```
1. The change saves
2. The old password is refused
3. The new password reaches the second-factor step
4. Where the option sits in the menu is TBD (OQ-w6-13)
```
  - new:
```
1. The change saves and the user is signed out
2. The old password is refused
3. The new password reaches the second-factor step
4. Change password is a section under Profile & licensure in the header menu
```

### Q2. Must the user enter the current password and/or a 2FA code before changing it?

**Answer:** Current password only; no 2FA code.

- **modify** TS-AUT-016 (provider / 14 Provider Onboarding) column D
  - old:
```
Verify whether the current password or a second-factor code is required before the password changes
```
  - new:
```
Verify that the current password, and no second-factor code, is required before the password changes
```
- **modify** TS-AUT-016 (provider / 14 Provider Onboarding) column H
  - old:
```
1. Behaviour follows the confirmed rule (OQ-w6-13)
2. Until confirmed, record what is asked for
```
  - new:
```
1. The current password is asked for; no second-factor code is asked for
2. Without the current password, or with a wrong one, the password does not change
```

### Q3. Are other active sessions signed out after a password change?

**Answer:** Yes. All sessions are signed out, including the current one; the user signs in again with the new password.

- **add** TS-AUT-052 (provider / 14 Provider Onboarding) after TS-AUT-015
  - A: TS-AUT-052
  - B: Change Password
  - C: Security
  - D: Verify that a password change signs out all of the user's sessions, including the current one
  - E: A physician is signed in on two browsers
  - F: 1. On browser A, change the password ⏎ 2. Check browser A ⏎ 3. On browser B, open any portal page ⏎ 4. Sign in again with the new password and the code
  - G: Physician: amelia.hart@example.com; browsers: Chrome (A) and Firefox (B); Old: Harbor#2026; New: Harbor#2027
  - H: 1. Browser A is signed out right after the change ⏎ 2. Browser B shows the sign-in page and no patient data ⏎ 3. The new password and the code sign the physician in again
  - I: P1
  - J: Partially Automatable
  - N: M1

## ECURA-41 (provider book)

### Q1. What is the second-factor method for provider users: SMS code, email code or authenticator app?

**Answer:** Email code or SMS code, based on the user's preference.

- **modify** TS-AUT-018 (provider / 14 Provider Onboarding) column G
  - old:
```
Physician: amelia.hart@example.com (method TBD — OQ-w6-14)
```
  - new:
```
Physician: amelia.hart@example.com (one-time code by email, her chosen preference)
```
- **add** TS-AUT-053 (provider / 14 Provider Onboarding) after TS-AUT-018
  - A: TS-AUT-053
  - B: Two-Factor
  - C: Security
  - D: Verify that the one-time code is sent by email or by SMS according to the user's preference
  - E: Two physician accounts, one preferring email and one preferring SMS; a test mailbox and a test phone are available
  - F: 1. Sign in as each physician with email and password ⏎ 2. Check where the code arrives ⏎ 3. Enter each code
  - G: Dr. Amelia Hart, amelia.hart@example.com (email preference); Dr. Lucas Bennett, lucas.bennett@example.com, (614) 555-0158 (SMS preference)
  - H: 1. Dr. Hart's code arrives by email only ⏎ 2. Dr. Bennett's code arrives by SMS only ⏎ 3. Each code completes sign-in
  - I: P1
  - J: Partially Automatable
  - N: M1

### Q2. Is the code valid for 10 minutes, and is the wrong-code message "That code isn't right."?

**Answer:** A code is valid for 15 minutes. A wrong or expired code shows an appropriate message saying which, and the user can request a new code.

- **modify** TS-AUT-019 (provider / 14 Provider Onboarding) column H
  - old:
```
1. The wrong code does not complete sign-in
2. A portal page opened directly shows the sign-in page and no data
3. The user can try again and the correct code completes sign-in
4. Message ("That code isn't right." proposed), code expiry and attempt limit are TBD (OQ-w6-15)
```
  - new:
```
1. The wrong code does not complete sign-in
2. A portal page opened directly shows the sign-in page and no data
3. The user can try again and the correct code completes sign-in
4. The message says the code is wrong (not expired) and offers a new code; attempt limit TBD (OQ-w6-15)
```
- **modify** TS-AUT-039 (provider / 14 Provider Onboarding) column F
  - old:
```
1. Wait past the code expiry
2. Enter the code
3. Read the result
```
  - new:
```
1. Wait past the code expiry
2. Enter the code
3. Read the result
4. Request a new code and enter it
```
- **modify** TS-AUT-039 (provider / 14 Provider Onboarding) column G
  - old:
```
Expiry: TBD (SRS proposal 10 minutes for patients)
```
  - new:
```
Expiry: 15 minutes
```
- **modify** TS-AUT-039 (provider / 14 Provider Onboarding) column H
  - old:
```
1. The expired code does not complete sign-in (expiry TBD — OQ-w6-15)
```
  - new:
```
1. The expired code does not complete sign-in
2. The message says the code has expired (not wrong)
3. A new code can be requested and completes sign-in
```
- **modify** TS-AUT-043 (provider / 14 Provider Onboarding) column G
  - old:
```
One code used before expiry and one at and after expiry
```
  - new:
```
Code valid 15 minutes: one code used at 14 minutes, one at and after 15 minutes
```

### Q3. Is re-authentication (2FA prompt) required before approving a prescription (EMR Dev Spec §7.1)? Which story owns it?

**Answer:** No. No 2FA prompt is needed before approving a prescription.

- **modify** TS-VIS-098 (provider / 05 Visit Actions) column D
  - old:
```
Verify the re-authentication step after Approve & transmit prescription: cancelling or failing it makes no decision and no charge, and only a correct password and code complete the approval
```
  - new:
```
Verify that Approve & transmit prescription completes without any re-authentication or second-factor prompt
```
- **modify** TS-VIS-098 (provider / 05 Visit Actions) column F
  - old:
```
1. Select Approve & Prescribe, then Approve & transmit prescription
2. In "Confirm it's you", select Cancel
3. Repeat and enter a wrong password with a valid code, then a valid password with a wrong code
4. Repeat with the correct password and code
```
  - new:
```
1. Select Approve & Prescribe, then Approve & transmit prescription
2. Watch for any "Confirm it's you", password or code prompt
3. Check the visit, the charge and the prescription
```
- **modify** TS-VIS-098 (provider / 05 Visit Actions) column G
  - old:
```
Visit: Cold Sores Outbreak (HSV-1), Valacyclovir 1g, Walgreens #0451; codes: wrong 6-digit code and valid code from the physician's authenticator (credentials from project-context Test Credentials)
```
  - new:
```
Visit: Cold Sores Outbreak (HSV-1), Valacyclovir 1g, Walgreens #0451 (credentials from project-context Test Credentials)
```
- **modify** TS-VIS-098 (provider / 05 Visit Actions) column H
  - old:
```
1. "Confirm it's you" asks for the password and a 6-digit authenticator code
2. Cancel closes it with the visit still pending, no charge and no prescription sent
3. A wrong password or wrong code is refused and nothing is charged or sent
4. The correct password and code complete the approval: card charged, then prescription transmitted
5. Whether re-authentication is required at go-live, and its method, is TBD (OQ-VA-07)
```
  - new:
```
1. No re-authentication, password or code prompt is shown
2. The approval completes: card charged, then prescription transmitted
3. The second factor is asked only at sign-in (EMR Dev Spec §7.1 re-auth overridden)
```
- **modify** TS-VIS-001 (provider / 05 Visit Actions) column H
  - old:
```
1. The Confirm & approve dialog shows the prescription(s), the pharmacy and the pharmacy note
2. One confirmation (Approve & transmit prescription) runs the whole approval
3. The physician does not re-enter the prescription
4. A re-authentication step ("Confirm it's you") shown after the confirmation is checked separately in the re-authentication scenario and does not count as re-entering the prescription (OQ-VA-07)
```
  - new:
```
1. The Confirm & approve dialog shows the prescription(s), the pharmacy and the pharmacy note
2. One confirmation (Approve & transmit prescription) runs the whole approval
3. The physician does not re-enter the prescription
4. No re-authentication ("Confirm it's you") step follows the confirmation
```
- **modify** TS-ERX-048 (provider / 07 Prescription Management) column D
  - old:
```
Verify whether re-authentication and a licensure check are required before approving a prescription
```
  - new:
```
Verify that no re-authentication is asked before an approved or edited prescription is transmitted, and whether a licensure check runs
```
- **modify** TS-ERX-048 (provider / 07 Prescription Management) column F
  - old:
```
1. Open a pending case and complete the acknowledgment checklist
2. Select Approve & Prescribe, then Approve & transmit prescription
3. Note whether a "Confirm it's you" step asks for the password and an authenticator code
4. Repeat through Edit Rx → Confirm & send updated prescription
5. Note whether a licensure check runs before transmission
```
  - new:
```
1. Open a pending case and complete the acknowledgment checklist
2. Select Approve & Prescribe, then Approve & transmit prescription
3. Check that no "Confirm it's you" step asks for a password or code
4. Repeat through Edit Rx → Confirm & send updated prescription
5. Note whether a licensure check runs before transmission
```
- **modify** TS-ERX-048 (provider / 07 Prescription Management) column H
  - old:
```
1. The design shows a "Confirm it's you" step (password and 6-digit authenticator code) before an approved or edited prescription is transmitted; whether it is required, and its method, is TBD — OQ-VB-01
2. Nothing is transmitted and no charge is taken until the step is completed
3. Licensure check before transmission: TBD (OQ-w3-09)
```
  - new:
```
1. No "Confirm it's you" or second-factor prompt appears before an approved or edited prescription is transmitted
2. Nothing is transmitted and no charge is taken before the approval is confirmed
3. Licensure check before transmission: TBD (OQ-w3-09)
```

## ECURA-44 (provider book)

### Q1. Which fields are mandatory when adding a new condition?

**Answer:** Draft needs name + category/subcategory. Going Live also needs price, linked questionnaire (CIF) and at least one medication.

- **modify** TS-CAT-032 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify that a new condition missing a required field cannot be saved
```
  - new:
```
Verify the required fields for saving a condition draft and for publishing it as Live
```
- **modify** TS-CAT-032 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Add a condition with no name
2. Add one with no category
```
  - new:
```
1. Add a condition with no name and save as draft
2. Add one with no category/subcategory and save as draft
3. Add one with a name and category and save as draft
4. Try to publish it as Live without a price, a linked questionnaire (CIF) or a medication
5. Add all three and publish as Live
```
- **modify** TS-CAT-032 (provider / 11 Condition Catalogue) column G
  - old:
```
Name: blank; category: blank
```
  - new:
```
Condition: "Pink eye"; category: Infections & Allergies; price $39.99; linked CIF: Pink eye v1; medication: polymyxin B/trimethoprim eye drops
```
- **modify** TS-CAT-032 (provider / 11 Condition Catalogue) column H
  - old:
```
1. Neither is saved (required fields and messages TBD — OQ-w4-28)
```
  - new:
```
1. No draft is saved without a name or without a category/subcategory
2. A draft with a name and category saves
3. Live is refused while the price, the linked questionnaire (CIF) or a medication is missing (messages TBD — OQ-w4-28)
4. With all three the condition publishes as Live
```

### Q2. Can a new condition that needs new hard-stop / red-flag logic be added without a Thinkitive code change (MOM 2026-10-26 KD 17, A23)?

**Answer:** Yes. Hard stops (state, age, sex) are set per condition and red/yellow/green flags per answer option in the admin, no code change. Only a new kind of logic would need code. (Requirements Summary; Dr. Perez, Questions Sheet)

- **add** TS-CAT-077 (provider / 11 Condition Catalogue) after TS-CAT-001
  - A: TS-CAT-077
  - B: Manage Conditions
  - C: Functional
  - D: Verify that a new condition's hard stops and per-answer flags are configured in the admin and work on the website without a code release
  - E: Super Admin; new draft condition "Pink eye" with a linked questionnaire
  - F: 1. Set the state, age and sex hard stops for the condition ⏎ 2. Set a red flag (Urgent Care) on one answer option and a yellow flag on another ⏎ 3. Publish ⏎ 4. As a visitor, start a visit from a restricted state ⏎ 5. As an eligible patient, submit the questionnaire with the red-flag answer
  - G: Visitors: Ella Grant (currently in New York, restricted); Maya Thornton, DOB 1991-04-12, currently in Ohio, maya.thornton@example.com; red-flag answer "Vision changes" (Urgent Care)
  - H: 1. The hard stops and flags save in the admin ⏎ 2. Ella Grant is stopped with the state message ⏎ 3. Maya Thornton gets the Urgent Care referral at submit ⏎ 4. No deployment was needed
  - I: P1
  - J: Partially Automatable
  - N: M1

### Q3. Can an Archived condition be restored back to Live or Coming soon?

**Answer:** Yes. An archived condition can be set back to Coming soon or Live through draft and publish; its history is kept.

- **modify** TS-CAT-031 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Move Live → Coming soon → Live
2. Move Live → Archived
3. Try Archived → Live
```
  - new:
```
1. Move Live → Coming soon → Live
2. Move Live → Archived
3. Set the archived condition back to Coming soon through draft and publish, then to Live
```
- **modify** TS-CAT-031 (provider / 11 Condition Catalogue) column H
  - old:
```
1. Each condition holds exactly one status
2. Allowed moves change the website at publish
3. Restoring an archived condition follows OQ-w4-27
```
  - new:
```
1. Each condition holds exactly one status
2. Allowed moves change the website at publish
3. An archived condition can be set back to Coming soon or Live through draft and publish, and its history is kept
```

## ECURA-47 (provider book)

### Q2. Does a price change apply only to visits started after the change, or also to visits already in progress or submitted?

**Answer:** Only visits started after the change. A patient pays the price shown when they started the visit.

- **modify** TS-CAT-005 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify which price applies to a visit submitted before a price change once the rule is confirmed
```
  - new:
```
Verify that a visit started before a price change is charged the price shown when it was started
```
- **modify** TS-CAT-005 (provider / 11 Condition Catalogue) column E
  - old:
```
A visit was submitted at $39.99; the price is then changed
```
  - new:
```
A visit was started and submitted at $39.99; the price is then changed before the visit is approved
```
- **modify** TS-CAT-005 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Submit a visit
2. Change the condition price to $44.99
3. Approve the visit
4. Read the charge
```
  - new:
```
1. Start and submit a visit
2. Change the condition price to $44.99 and publish
3. Approve the visit and read the charge
4. Start a new visit for the same condition and read the price shown
```
- **modify** TS-CAT-005 (provider / 11 Condition Catalogue) column H
  - old:
```
1. The charge follows the confirmed rule (OQ-w4-29)
```
  - new:
```
1. The visit started before the change is charged $39.99, the price shown when it was started
2. The visit started after the change shows $44.99 and is charged $44.99
```

## ECURA-50 (provider book)

### Q1. Must a Live condition have a published questionnaire? What should happen if it does not?

**Answer:** Yes. A condition cannot be published as Live without a linked, published questionnaire; publishing is blocked and the missing item is named. Draft and Coming soon conditions may have none.

- **modify** TS-CAT-042 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify whether a condition can be Live without a published questionnaire once confirmed
```
  - new:
```
Verify that a condition cannot be published as Live without a linked, published questionnaire, while Draft and Coming soon conditions may have none
```
- **modify** TS-CAT-042 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Try to set it Live and publish
```
  - new:
```
1. Try to set the condition Live and publish
2. Save the same condition as Coming soon
3. Link a published questionnaire and publish it as Live
```
- **modify** TS-CAT-042 (provider / 11 Condition Catalogue) column G
  - old:
```
Condition with draft CIF only
```
  - new:
```
Condition: Motion sickness, draft CIF only
```
- **modify** TS-CAT-042 (provider / 11 Condition Catalogue) column H
  - old:
```
1. The outcome follows OQ-w4-32
```
  - new:
```
1. Publishing as Live is blocked and the missing questionnaire is named
2. Coming soon saves with no questionnaire
3. With a published questionnaire linked the condition publishes as Live
```

### Q2. How is the return (simplified) questionnaire mapped: one shared return engine with condition-specific blocks, or one per condition?

**Answer:** One shared return engine with condition-specific variable blocks, not a separate form per condition. (Requirements Summary)

- **add** TS-CAT-078 (provider / 11 Condition Catalogue) after TS-CAT-041
  - A: TS-CAT-078
  - B: Map to Form
  - C: Functional
  - D: Verify that the return questionnaire is one shared return engine with condition-specific variable blocks, not a separate form per condition
  - E: UTI and Yeast infection set for simplified return
  - F: 1. Open the questionnaire mapping for UTI and for Yeast infection ⏎ 2. Read the return questionnaire each one maps to ⏎ 3. Start a return visit for each as a returning patient and compare the questions
  - G: Returning patients: Maya Thornton (UTI 3 months ago), Hannah Kowalski (yeast infection 4 months ago)
  - H: 1. Both conditions map to the same return engine; no separate return form exists per condition ⏎ 2. Each return visit shows the shared return questions plus its own condition block ⏎ 3. The UTI block never appears on the yeast return visit, and the reverse
  - I: P2
  - J: Partially Automatable
  - N: M1

### Q3. What does "Standard" mean in the design's intake column for some conditions?

**Answer:** "Standard" is not used. The intake column shows the condition's own CIF and version, or "None" for a draft or Coming soon condition (design fix).

- **modify** TS-CAT-025 (provider / 11 Condition Catalogue) column H
  - old:
```
1. Each row shows category, medications, intake version, status and price
```
  - new:
```
1. Each row shows category, medications, intake, status and price
2. The intake column shows the condition's own CIF and version, or "None" for a Draft or Coming soon condition; "Standard" is never shown
```

## ECURA-53 (provider book)

### Q1. Do edits to clinical wording in the description need Dr. Perez's approval before they are published (the design says they are "proposed to Dr. Perez")?

**Answer:** No separate approval. Only the Super Admin (Dr. Perez) edits and publishes condition content; draft, preview and publish is the review. Remove "proposed to Dr. Perez" from the design.

- **modify** TS-CAT-047 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify whether clinical wording edits need Dr. Perez's approval before publishing once confirmed
```
  - new:
```
Verify that the Super Admin publishes clinical wording edits through draft, preview and publish with no separate approval step
```
- **modify** TS-CAT-047 (provider / 11 Condition Catalogue) column E
  - old:
```
A description edit is pending
```
  - new:
```
Signed in as Super Admin; a condition description edit is saved as a draft
```
- **modify** TS-CAT-047 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Edit clinical wording
2. Try to publish
```
  - new:
```
1. Edit clinical wording in the description and save the draft
2. Preview the condition page
3. Publish
4. Open the condition page on the website
5. As the Physician and as Staff, open the condition editor
```
- **modify** TS-CAT-047 (provider / 11 Condition Catalogue) column H
  - old:
```
1. Approval flow follows OQ-w4-33
```
  - new:
```
1. The draft is not shown on the website and the preview shows the edited wording
2. Publish needs no approval step and the website shows the new wording at once
3. No "proposed to Dr. Perez" label or approval request appears
4. The Physician and Staff cannot edit or publish condition content
```

### Q2. What message appears if someone tries to add a controlled (Schedule II–V) medication here?

**Answer:** "Controlled substances (DEA Schedules II–V) can't be added." The medication is not saved. Same message in ECURA-98.

- **modify** TS-CAT-010 (provider / 11 Condition Catalogue) column H
  - old:
```
1. Neither addition is accepted
```
  - new:
```
1. Both attempts show "Controlled substances (DEA Schedules II–V) can't be added."
2. The medication is not saved to the condition list or the medication library
```
- **modify** TS-RUL-022 (provider / 13 Rules Configurations) column H
  - old:
```
1. Each controlled medication shows a message and is not saved
2. Nitrofurantoin is added
```
  - new:
```
1. Each controlled medication shows "Controlled substances (DEA Schedules II–V) can't be added." and is not saved
2. Nitrofurantoin is added
```

## ECURA-56 (provider book)

### Q1. The design has only an on/off switch for clinical photos. Where are the photo count, view labels and guidance text edited?

**Answer:** In the condition editor, a "Clinical photos" section: required on/off, minimum count, label + guidance per view (optional sample image); CIF v7 text loaded as the start. Design gap to be added.

- **modify** TS-CAT-011 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify that the user can set clinical photos required for a condition, with the number, label and guidance of each
```
  - new:
```
Verify that the condition editor's Clinical photos section sets photos required on or off, the minimum count, and a label, guidance and optional sample image for each view
```
- **modify** TS-CAT-011 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Turn on clinical photos required
2. Set 2 photos with labels and guidance
3. Save and publish
```
  - new:
```
1. Open the Clinical photos section of a new condition and read the starting text
2. Turn on photos required
3. Set a minimum of 2 photos with a label and guidance for each view and attach a sample image to one
4. Save and publish
```
- **modify** TS-CAT-011 (provider / 11 Condition Catalogue) column H
  - old:
```
1. The setting saves
2. Count, labels and guidance save (editor shows only the switch today — OQ-w4-34)
```
  - new:
```
1. The section starts with the condition's CIF v7 photo text
2. Required, minimum count, labels, guidance and the sample image all save
3. The patient photo step shows the 2 views with their labels, guidance and the sample image
```
- **modify** TS-FRM-006 (provider / 10 Intake Form Builder) column H
  - old:
```
1. The photo request shows its label and instructions
2. Whether photo rules are edited here or in the condition's visit rules (EPIC-CFG-US-022) is TBD — OQ-w3-23
```
  - new:
```
1. The photo request shows its label and instructions
2. The condition's required photos (minimum count, labels, guidance) come from the condition editor's Clinical photos section (TS-CAT-011)
```

### Q2. Which conditions have a recurrence limit, and what are the values? The CIF gives only soft flags (e.g. UTI 3+ and yeast 4+ in 12 months).

**Answer:** Per CIF v7 (pending physician approval), as flags not hard stops: BV 3rd visit/12 mo → Red; yeast ≥2 previous episodes/12 mo → Red (1 → Yellow); cold sores 3rd/12 mo → Yellow; gout 2nd/12 mo → Yellow; menstrual cramps 3rd/6 mo → Yellow; UTI "3 or more UTIs" → Red. Editable per condition. (CIF v7)

- **modify** TS-CAT-054 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify which conditions carry a recurrence limit and whether the count uses Ecura visits or the patient's answer once confirmed
```
  - new:
```
Verify that the CIF v7 recurrence values are loaded as editable flags per condition, not as hard stops
```
- **modify** TS-CAT-054 (provider / 11 Condition Catalogue) column E
  - old:
```
Limits configured per the confirmed list
```
  - new:
```
Fresh configuration; Super Admin signed in
```
- **modify** TS-CAT-054 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Review each condition's limit
2. Start visits for a patient who reports prior visits elsewhere
```
  - new:
```
1. Open the recurrence setting of BV, yeast infection, cold sores, gout, menstrual cramps and UTI
2. Change one value and publish
3. Start a visit for a patient above one Yellow threshold
```
- **modify** TS-CAT-054 (provider / 11 Condition Catalogue) column G
  - old:
```
UTI 3+, yeast 4+ in 12 months (CIF soft flags)
```
  - new:
```
BV 3rd visit/12 mo → Red; yeast ≥2 previous episodes/12 mo → Red (1 → Yellow); cold sores 3rd/12 mo → Yellow; gout 2nd/12 mo → Yellow; menstrual cramps 3rd/6 mo → Yellow; UTI "3 or more UTIs" → Red (CIF v7)
```
- **modify** TS-CAT-054 (provider / 11 Condition Catalogue) column H
  - old:
```
1. Limits and counting follow OQ-w4-37
```
  - new:
```
1. Each condition shows the CIF v7 value and flag level, and each value is editable per condition
2. A Yellow recurrence lets the visit continue and reaches the queue with a yellow flag
3. No recurrence value stops the visit before the questionnaire starts
```

### Q3. Is the recurrence count taken from Ecura's own prior visits or from the patient's answer to the CIF frequency question?

**Answer:** Both: Ecura's own visit record sets the minimum and the patient's answer is used on top of it. Same as ECURA-293. (CIF v7)

- **add** TS-CAT-079 (provider / 11 Condition Catalogue) after TS-CAT-054
  - A: TS-CAT-079
  - B: Visit Rules
  - C: Integration
  - D: Verify that the recurrence count uses Ecura's own prior visits as the minimum and the patient's frequency answer on top of it
  - E: Yeast infection: ≥2 previous episodes in 12 months → Red; patient has 2 approved Ecura yeast visits in the past 12 months
  - F: 1. Start a yeast infection visit ⏎ 2. Answer the previous-episodes question with "None" ⏎ 3. Submit ⏎ 4. Repeat with another patient with no Ecura visits who answers "2 or more"
  - G: Patients: Hannah Brooks, DOB 1992-06-08, hannah.brooks@example.com (2 Ecura yeast visits); Sofia Lindqvist, DOB 1989-11-23, sofia.lindqvist@example.com (no Ecura visits)
  - H: 1. Hannah Brooks is counted at 2 episodes despite answering "None" and gets the Red recurrence outcome ⏎ 2. Sofia Lindqvist is counted at 2 from her answer and gets the same outcome ⏎ 3. Understating frequency never lowers the count below Ecura's own record
  - I: P1
  - J: Partially Automatable
  - N: M1

## ECURA-59 (provider book)

### Q1. How should duplicate search terms be handled on the same condition (blocked, ignored, warning)?

**Answer:** Blocked. Adding a term the condition already has (case and spaces ignored) shows "This term is already added." and is not saved.

- **modify** TS-CAT-056 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify duplicate terms, very long terms and a term shared by two conditions once rules are confirmed
```
  - new:
```
Verify that a duplicate search term on the same condition is blocked and a term shared by two conditions returns both
```
- **modify** TS-CAT-056 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Add the same term twice
2. Add a 150-character term
3. Add "itching" to two conditions
4. Search "itching"
```
  - new:
```
1. Add "itching" to yeast infection
2. Add "Itching " (other case, trailing space) to yeast infection again
3. Add "itching" to eczema and publish
4. Search "itching" on the website
```
- **modify** TS-CAT-056 (provider / 11 Condition Catalogue) column H
  - old:
```
1. Handling follows OQ-w4-38
```
  - new:
```
1. The second "Itching " on yeast infection shows "This term is already added." and is not saved
2. "itching" saves on eczema as well
3. The website search lists both yeast infection and eczema, each with its category, and the patient picks one
```

### Q2. Can the same term point to several conditions? If so, what does the website search show?

**Answer:** Yes. The same term can be on several conditions; website search shows all matching conditions with their category and the patient picks one.

- covered already: TS-CAT-056 — shared term returns all matching conditions with category (modified under Q1)

## ECURA-62 (provider book)

### Q3. Do medication changes apply to new visits only? Do open visits keep their snapshot?

**Answer:** Yes. Changes apply to new visits only; a visit already started keeps the options shown when it began (same as price, ECURA-47).

- **add** TS-CAT-080 (provider / 11 Condition Catalogue) after TS-CAT-058
  - A: TS-CAT-080
  - B: Medication Library
  - C: Integration
  - D: Verify that a medication change applies to new visits only and a visit already started keeps the options shown when it began
  - E: Cephalexin 500 mg is active for UTI; a patient has started a UTI visit and reached the medication step
  - F: 1. As the Super Admin, deactivate cephalexin 500 mg and publish ⏎ 2. As the first patient, continue the started visit and submit ⏎ 3. As a second patient, start a new UTI visit ⏎ 4. As the Physician, open the first visit's order
  - G: Patients: Clara Whitfield, DOB 1995-08-21, clara.whitfield@example.com (started before); Owen Price, DOB 1987-02-14, owen.price@example.com (started after); cephalexin 500 mg
  - H: 1. Clara Whitfield still sees and can choose cephalexin 500 mg, and her order is pre-filled with it ⏎ 2. Owen Price is not offered cephalexin 500 mg ⏎ 3. Submitted visits keep their medication options unchanged
  - I: P1
  - J: Partially Automatable
  - N: M1

## ECURA-65 (provider book)

### Q1. Can a category or subcategory be removed or hidden? What happens to its conditions?

**Answer:** A category/subcategory can be hidden (removed from website navigation, history kept, can be shown again) only when it has no Live or Coming soon conditions; otherwise "Move or archive its conditions first." An empty category that never had conditions can be deleted.

- **modify** TS-CAT-022 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify what happens when a category holding conditions is removed or hidden once confirmed
```
  - new:
```
Verify that a category can be hidden only when it has no Live or Coming soon conditions, and only a category that never had conditions can be deleted
```
- **modify** TS-CAT-022 (provider / 11 Condition Catalogue) column F
  - old:
```
1. Try to remove the category
2. Try to hide it
```
  - new:
```
1. Try to hide the category while it holds Live conditions
2. Move or archive its conditions and hide it
3. Check the website navigation, then show it again
4. Delete an empty category that never had conditions
```
- **modify** TS-CAT-022 (provider / 11 Condition Catalogue) column H
  - old:
```
1. Behaviour and the effect on its conditions follow OQ-w4-42
```
  - new:
```
1. Hiding is refused with "Move or archive its conditions first."
2. Once empty, the category hides: it leaves the website navigation, its history is kept and it can be shown again
3. The never-used empty category can be deleted
```

### Q2. Does "Musculoskeletal & Joints" stay? The design omits it (OQ-PA-02).

**Answer:** No. General Health (Anxiety & habits; Joints) replaces Musculoskeletal & Joints. (Dr. Perez, Questions Sheet)

- **modify** TS-CAT-065 (provider / 11 Condition Catalogue) column G
  - old:
```
Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; Musculoskeletal & Joints
```
  - new:
```
Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; General Health (Anxiety & habits; Joints)
```
- covered already: patient: TS-WEB-006, TS-WEB-057 — website side updated under ECURA-161

### Q3. Does a "Notes" category exist (it is in the design)?

**Answer:** No. Work & School Notes is a separate service, not a category. (Dr. Perez, Questions Sheet)

- **modify** TS-CAT-065 (provider / 11 Condition Catalogue) column H
  - old:
```
1. Exactly these seven are present
```
  - new:
```
1. Exactly these seven are present
2. There is no Musculoskeletal & Joints and no "Notes" category; Work & School Notes and Bridge Refills are separate services, not categories
```

## ECURA-68 (provider book)

### Q1. What is the final outcome list: hard stop, red, yellow, advisory, redirect, exit (story); hard stop, red, yellow, green (10-29 call); or Green, Hard stop, Recommended care, Urgent care, Emergency screen (design)?

**Answer:** Hard stop (state, age, sex), Red flag, Yellow flag, Green flag and Allergy flag. Each red flag carries a referral urgency: ER, Urgent Care, PCP or Redirect. Each answer option carries its own green/yellow/red flag. (CIF v7 Legend; Dr. Perez, Questions Sheet)

- **modify** TS-FRM-004 (provider / 10 Intake Form Builder) column G
  - old:
```
Outcome list per OQ-w3-22
```
  - new:
```
Outcomes: Hard stop, Red flag (ER / Urgent Care / PCP / Redirect), Yellow flag, Green flag, Allergy flag
```
- **modify** TS-FRM-004 (provider / 10 Intake Form Builder) column H
  - old:
```
1. The option with an outcome triggers it
2. The option with no outcome continues to the next question
3. The final outcome list and what advisory, redirect and exit do are TBD — OQ-w3-22
```
  - new:
```
1. The option with an outcome triggers it
2. The option with no outcome continues to the next question
3. The outcomes offered are Hard stop (state, age, sex), Red flag with a referral urgency (ER, Urgent Care, PCP or Redirect), Yellow flag, Green flag and Allergy flag; there is no advisory or exit outcome
```

### Q2. Can the client add new hard-stop / red-flag logic without a code change? (Client asked: "Can I create my own questions and add Hard-stops?")

**Answer:** Yes. Dr. Perez can create her own questions; red/yellow/green flags per answer option and hard stops (state, age, sex) per condition are set in the admin with no code change. Only a new kind of logic needs a release. Same as ECURA-44. (Requirements Summary; Dr. Perez, Questions Sheet)

- covered already: TS-RUL-004, TS-RUL-005, TS-ELIG-036 (patient) — flags per answer option and hard stops per condition set in the admin with no release

### Q3. What is the format of show-if rules: one condition or several, and can AND/OR be combined?

**Answer:** One or more conditions joined by AND or by OR (not mixed, no nesting). A condition can check an earlier answer, the patient's age or prior Ecura visits. The follow-up shows on the same screen as the triggering answer. (Covers CIF v7 compound rules)

- **modify** TS-FRM-003 (provider / 10 Intake Form Builder) column H
  - old:
```
1. Question 2 is shown when question 1 is "Yes"
2. Question 2 is hidden when question 1 is "No"
3. The rule format (several conditions, AND/OR) is TBD — OQ-w3-21
```
  - new:
```
1. Question 2 is shown when question 1 is "Yes"
2. Question 2 is hidden when question 1 is "No"
3. Question 2 shows on the same screen as question 1
```
- **add** TS-FRM-034 (provider / 10 Intake Form Builder) after TS-FRM-003
  - A: TS-FRM-034
  - B: Questions & Logic
  - C: Functional
  - D: Verify that a show-if rule can join several conditions with AND or with OR, including age and prior Ecura visits, and that AND and OR cannot be mixed
  - E: Questionnaire draft open in the builder
  - F: 1. Set a follow-up to show when Q1 = "Yes" AND age ≥ 65 ⏎ 2. Preview as a 70-year-old and a 40-year-old answering "Yes" ⏎ 3. Change the rule to Q1 = "Yes" OR prior Ecura visits ≥ 2 and preview as a patient with 2 visits answering "No" ⏎ 4. Try to combine AND and OR in one rule or nest a group
  - G: Patients: Walter Hughes, DOB 1956-02-11 (70); Ethan Cole, DOB 1986-01-22 (40); Rachel Kim, DOB 1990-05-27, 2 prior Ecura visits
  - H: 1. AND: the follow-up shows only for the 70-year-old ⏎ 2. OR: the follow-up shows for Rachel Kim from her prior visits ⏎ 3. Mixing AND with OR or nesting is not allowed ⏎ 4. The follow-up appears on the same screen as the triggering answer
  - I: P1
  - J: Automatable
  - N: M1

## ECURA-71 (provider book)

### Q2. Can an older version be viewed in full, and can it be restored or rolled back?

**Answer:** Yes. Every published version can be viewed read-only in full. Restore copies an old version into a new draft, published as the next version; history is never overwritten and submitted visits keep their version.

- **modify** TS-FRM-012 (provider / 10 Intake Form Builder) column H
  - old:
```
1. Each version shows its number, the user and the date and time
2. Whether an older version can be viewed in full or restored is TBD — OQ-w3-25
```
  - new:
```
1. Each version shows its number, the user and the date and time
2. Any published version opens read-only in full
```
- **add** TS-FRM-035 (provider / 10 Intake Form Builder) after TS-FRM-012
  - A: TS-FRM-035
  - B: Version History
  - C: Functional
  - D: Verify that restoring an older version copies it into a new draft that publishes as the next version without overwriting history
  - E: UTI questionnaire published as versions 3 and 4; a visit was submitted on version 4
  - F: 1. Open version 3 from version history and select Restore ⏎ 2. Read the draft created ⏎ 3. Publish it ⏎ 4. Open version history and the submitted visit
  - G: Condition: UTI; versions 3 and 4; submitted visit: Priya Nair, DOB 1990-03-14, priya.nair@example.com
  - H: 1. Restore creates a draft holding version 3's content; versions 3 and 4 are unchanged ⏎ 2. Publishing the draft creates version 5 ⏎ 3. History lists versions 3, 4 and 5 ⏎ 4. The submitted visit still shows version 4
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-74 (provider book)

### Q1. Can hard-stop rules be edited without a release (KD 17 vs the accepted configurable design, A12 open)?

**Answer:** Yes. State, age and sex hard stops are set per condition in the admin and apply when published; no release. Same as ECURA-44 / ECURA-68.

- covered already: TS-RUL-042, TS-ELIG-036 (patient) — state, age and sex hard stops set per condition and applied on publish without a release

### Q2. Can condition-specific age bands (e.g. ED 30–65) be set here, or is age only 18+?

**Answer:** Age hard stop is 18+ only (CIF v7 outranks the ED prototype's 30–65). Other age logic is done as option or flag rules using age (e.g. ED 65+ sildenafil 25 mg). (CIF v7)

- covered already: TS-ELIG-029 (patient) — age hard stop 18+ only, no ED band (modified under ECURA-140)

### Q3. Every CIF state message says "not currently available in Alaska". What is the final wording with the visitor's state inserted?

**Answer:** Yes, via {{STATE_NAME}}: "Ecura Health is not currently available in {{STATE_NAME}}. Please contact your primary care provider or visit an urgent care clinic." (CIF v7)

- **modify** TS-ELIG-022 (patient / 01 Website Flow) column H
  - old:
```
The message names Tennessee in the first run and Vermont in the second.
```
  - new:
```
The message reads "Ecura Health is not currently available in Tennessee. Please contact your primary care provider or visit an urgent care clinic." in the first run and the same text naming Vermont in the second; "Alaska" never appears.
```
- covered already: TS-RUL-027 — provider book: message names the visitor's actual state, never Alaska

## ECURA-77 (provider book)

### Q1. The design offers outcomes Green / Hard stop / Recommended care / Urgent care / Emergency screen with no yellow flag. Will the design be changed to follow CIF v7 (red/yellow with ER / Urgent Care / PCP / Redirect)?

**Answer:** Outcomes follow CIF v7: Hard stop, Red (ER / Urgent Care / PCP / Redirect), Yellow, Green, Allergy flag. The design's outcome screen set has no client source. (CIF v7)

- **modify** TS-FRM-033 (provider / 10 Intake Form Builder) column H
  - old:
```
Exactly four levels: ER, Urgent Care, PCP, Redirect; no OB/GYN level (design differs — ECURA-77 open)
```
  - new:
```
Exactly four levels: ER, Urgent Care, PCP, Redirect; no OB/GYN level and no design-only outcome such as Recommended care or Emergency screen (CIF v7 Legend)
```

### Q2. Can a provider approve a red-flag visit after a patient's "genuine mistake" message (A13)?

**Answer:** Yes, limited: on a declined red-flag visit the physician can "Reopen for correction"; the patient corrects the answer and resubmits, normal review follows, charged only if approved; original answer and reopen are kept in the audit trail. (Dr. Perez, call 2026-11-02: "very limited option")

- **modify** TS-REF-014 (provider / 04 Rejection and Referral) column D
  - old:
```
Verify that when a patient asks to reopen a triage-referred visit, the case shows the patient's reopen text
```
  - new:
```
Verify that when a patient asks to reopen a declined red-flag visit, the case shows the patient's text and offers Reopen for correction
```
- **modify** TS-REF-014 (provider / 04 Rejection and Referral) column H
  - old:
```
1. The case shows the reopen text
2. Override actions (Reopen visit / Decline) TBD (OQ-w1-38)
```
  - new:
```
1. The case shows the reopen text
2. Reopen for correction is offered
```
- **add** TS-REF-023 (provider / 04 Rejection and Referral) after TS-REF-014
  - A: TS-REF-023
  - B: Referral Issued
  - C: Functional
  - D: Verify that Reopen for correction lets the patient correct the answer and resubmit for normal review, charged only if approved, with the original answer kept in the audit trail
  - E: A red-flag visit declined at submit; the patient asked to reopen it
  - F: 1. As the Physician, select Reopen for correction ⏎ 2. As the patient, correct the flank pain answer and resubmit ⏎ 3. As the Physician, review and approve ⏎ 4. Open the visit audit trail
  - G: Patient: Ava Lindqvist, DOB 1992-08-30, ava.lindqvist@example.com, (614) 555-0110; UTI; flank pain Yes → No
  - H: 1. The patient can change the answer and resubmit ⏎ 2. The visit returns to normal review and is charged $39.99 only on approval ⏎ 3. The audit trail keeps the original answer, the reopen and the correction with user and time
  - I: P1
  - J: Partially Automatable
  - N: M2

### Q3. How is the linked rejection message used when the system declines at submit, versus the physician releasing a pre-filled rejection (conflict #2)?

**Answer:** At submit the patient sees only the standard In-Person Care Recommendation (no trigger disclosed). The linked rejection message is stored on the flagged visit for the physician to use if she contacts the patient or reopens it. (Dr. Perez, Questions Sheet R33/R40)

- **add** TS-REF-024 (provider / 04 Rejection and Referral) after TS-REF-001
  - A: TS-REF-024
  - B: Referral Issued
  - C: Integration
  - D: Verify that a visit declined at submit shows the patient only the In-Person Care Recommendation and keeps the linked rejection message on the flagged visit for the physician
  - E: Red-flag answer "flank pain" has a linked rejection message in the library
  - F: 1. As the patient, submit a UTI intake with flank pain ⏎ 2. Read the patient screen and the portal visit ⏎ 3. As the physician, open the flagged visit in Referral issued
  - G: Patient: Ava Lindqvist, DOB 1992-08-30, ava.lindqvist@example.com; UTI with flank pain (Urgent Care)
  - H: 1. The patient sees the standard In-Person Care Recommendation only; the triggering answer and the rejection message are not shown ⏎ 2. The flagged visit holds the linked rejection message for the physician to use if she contacts the patient or reopens it
  - I: P1
  - J: Partially Automatable
  - N: M2

## ECURA-83 (provider book)

### Q1. When an allergy rule and a pregnancy rule both apply to the same option, is it hidden with no grey reason (OQ-s4-17)?

**Answer:** Yes. Hide wins: when an option is both hidden (pregnancy) and greyed (allergy), it is hidden and no reason is shown. (CIF v7: hidden options are never explained)

- **add** TS-RUL-066 (provider / 13 Rules Configurations) after TS-RUL-010
  - A: TS-RUL-066
  - B: Medication Exclusions
  - C: Functional
  - D: Verify that an option both hidden by one rule and greyed out by another is hidden with no reason shown
  - E: Birth Control: pregnancy rule hides an option; the same option is greyed out by a matching allergy
  - F: 1. Start a Birth Control visit as a patient who is pregnant and has the matching allergy on file ⏎ 2. Read the medication options
  - G: Patient: Leah Montgomery, DOB 1993-05-17, sex at birth Female, currently in Ohio, leah.montgomery@example.com, (614) 555-0163; pregnant: Yes; allergy on file matching the option
  - H: 1. The option is not shown at all ⏎ 2. No "Allergy on file" label or other reason is shown for it
  - I: P1
  - J: Partially Automatable
  - N: M1
- **modify** TS-CAT-061 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify that each restriction type grays the medication out for the patient with a reason instead of hiding it
```
  - new:
```
Verify that each restriction type applies its rule's action: the medication is greyed out with a reason, or hidden with no reason
```
- **modify** TS-CAT-061 (provider / 11 Condition Catalogue) column H
  - old:
```
1. In each case the medication is shown grayed out
2. A reason is shown
3. It is not hidden
```
  - new:
```
1. Each medication is greyed out or hidden as its rule's action says
2. A greyed-out medication shows its reason
3. A hidden medication is not shown and no reason is given
```

### Q2. What are the weight ranges (design shows Under 40 kg / Over 120 kg), and does a weight restriction hide or grey out the option?

**Answer:** No global ranges. Weight/BMI are conditions in per-condition option and flag rules; the action follows the CIF row (e.g. Birth Control ≥198 lb or BMI ≥30 → hide patch; Influenza <40 kg → Red Flag). Remove "Under 40 kg / Over 120 kg" from the design. (CIF v7)

- **modify** TS-RUL-038 (provider / 13 Rules Configurations) column D
  - old:
```
Verify the weight-range restriction at its range edges
```
  - new:
```
Verify that a weight or BMI rule applies the action its CIF row sets, with no global weight ranges
```
- **modify** TS-RUL-038 (provider / 13 Rules Configurations) column E
  - old:
```
Weight restriction published (ranges design only)
```
  - new:
```
Birth Control rule published: weight ≥198 lb or BMI ≥30 → hide patch (CIF v7)
```
- **modify** TS-RUL-038 (provider / 13 Rules Configurations) column F
  - old:
```
1. Submit weights 39.9, 40.0, 120.0 and 120.1 kg
2. Read the medication list each time
```
  - new:
```
1. Start Birth Control visits at 197 lb (BMI 29.9), 198 lb (BMI 29.9) and 180 lb (BMI 30.0)
2. Read the options each time
3. Open the restriction editor and look for global weight ranges
```
- **modify** TS-RUL-038 (provider / 13 Rules Configurations) column G
  - old:
```
Ranges: Under 40 kg / Over 120 kg (design only)
```
  - new:
```
Patient: Clara Whitfield, DOB 1995-08-21, sex at birth Female, clara.whitfield@example.com; weights 197, 198 and 180 lb
```
- **modify** TS-RUL-038 (provider / 13 Rules Configurations) column H
  - old:
```
1. Gray-out follows the confirmed ranges and edge inclusivity (TBD — OQ-w5-40)
```
  - new:
```
1. At 197 lb with BMI 29.9 the patch is offered
2. At 198 lb, and at BMI 30.0, the patch is hidden with no reason shown
3. No "Under 40 kg / Over 120 kg" range is offered in the editor
```

### Q3. Do restriction changes apply to new visits only, with open visits keeping their snapshot?

**Answer:** Yes. New visits only; a visit already started keeps its snapshot (same as ECURA-62, ECURA-47).

- **modify** TS-RUL-040 (provider / 13 Rules Configurations) column H
  - old:
```
1. Before publish: medication available
2. After publish: medication grayed with reason
3. Open-visit snapshot behaviour recorded (OQ-w5-41)
```
  - new:
```
1. Before publish: medication available
2. After publish: medication greyed out with reason for a new visit
3. A visit already started before the publish keeps the options it began with
```

## ECURA-86 (provider book)

### Q2. Does the launch list drive anything other than website text (e.g. the Dashboard "Launch states" switch)?

**Answer:** Only marketing/website text (e.g. FAQ "states served"). It does not decide eligibility; only the restricted-state list does. Kept as a separate editable list. (Requirements Summary L416)

- covered already: TS-RUL-014 — launch-state list kept separate and never changes who can be seen

### Q3. What is the warning and its text when a published list leaves no allowed state?

**Answer:** Publishing is blocked with "At least one state must remain available." (no warning-and-continue).

- **modify** TS-RUL-065 (provider / 13 Rules Configurations) column D
  - old:
```
Verify that a state list with no states and one with every state both behave correctly
```
  - new:
```
Verify that a state list leaving no allowed state cannot be published, and one allowing every state stops no one wrongly
```
- **modify** TS-RUL-065 (provider / 13 Rules Configurations) column F
  - old:
```
1. Remove every state from the permitted list and save
2. Open the public website and attempt an eligibility check from any state
3. Add every state to the permitted list and save
4. Repeat the eligibility check from several states
```
  - new:
```
1. Restrict every state and select Publish
2. Check the published list and an eligibility check from Ohio
3. Allow every state and publish
4. Repeat the eligibility check from several states
```
- **modify** TS-RUL-065 (provider / 13 Rules Configurations) column H
  - old:
```
1. With no states permitted every visitor is stopped with a clear reason, not a blank or broken screen
2. With every state permitted no visitor is wrongly stopped
3. Neither state leaves the website unusable or the rule silently bypassed
```
  - new:
```
1. Publishing is blocked with "At least one state must remain available." and nothing is published
2. The published list is unchanged and the Ohio visitor still passes
3. With every state allowed no visitor is wrongly stopped
```

## ECURA-89 (provider book)

### Q1. Who can edit rejection messages, and is a draft/publish step needed (the design shows wording as read-only, "proposed to Dr. Perez")?

**Answer:** Super Admin (Dr. Perez) edits the library with draft and publish (same as ECURA-53/92); the physician can adjust the text per case before sending without changing the library. Drop the read-only "proposed to Dr. Perez" design.

- **add** TS-RUL-067 (provider / 13 Rules Configurations) after TS-RUL-016
  - A: TS-RUL-067
  - B: Rejection Library
  - C: Functional
  - D: Verify that a rejection library edit is used only after the Super Admin publishes it and a physician's per-case edit never changes the library
  - E: Super Admin and Physician accounts; a UTI rejection message exists
  - F: 1. As the Super Admin, edit the UTI message and save as draft ⏎ 2. As the Physician, reject a UTI visit with that reason and read the pre-fill ⏎ 3. Publish the draft ⏎ 4. Reject another UTI visit, change the pre-filled text and send ⏎ 5. Reopen the library entry
  - G: Patients: Grace Holloway, DOB 1984-09-02, grace.holloway@example.com; Paul Stein, DOB 1979-12-11, paul.stein@example.com
  - H: 1. The draft is not pre-filled before publish ⏎ 2. After publish the new wording is pre-filled ⏎ 3. The per-case change reaches the patient but the library entry keeps the published wording ⏎ 4. No "proposed to Dr. Perez" read-only state is shown
  - I: P1
  - J: Partially Automatable
  - N: M1

### Q2. Every message says "you may reply to this message", which conflicts with the no-free-text messaging rule. What is the final wording?

**Answer:** Replace "you may reply to this message" in every message with "If you have questions, you can send me a message from your patient portal by choosing a message topic." (no free-text rule, Requirements Summary L257)

- **add** TS-RUL-068 (provider / 13 Rules Configurations) after TS-RUL-045
  - A: TS-RUL-068
  - B: Rejection Library
  - C: Functional
  - D: Verify that no rejection message invites a free-text reply and each points the patient to portal message topics
  - E: Library loaded with the starting messages
  - F: 1. Search the library for "you may reply" ⏎ 2. Read the closing sentence of each message ⏎ 3. Reject a visit and read the message in the patient portal
  - G: Patient: Paul Stein, DOB 1979-12-11, paul.stein@example.com; condition UTI
  - H: 1. No message contains "you may reply to this message" ⏎ 2. Each message says "If you have questions, you can send me a message from your patient portal by choosing a message topic." ⏎ 3. The patient sees the same sentence and no free-text reply box
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-92 (provider book)

### Q1. Is an auto-sent reply still escalated to the physician (O7) against the "4 h: auto-reply only" routes?

**Answer:** No. It is intake-routed: a pre-written reply is sent, the physician is notified, and the thread locks. Only cases such as "Rx not received ≥ 4 hours" escalate to the physician. (Messaging Reference §1)

- covered already: TS-MSG-072 — "prescription has not arrived" at 4 h or more goes to physician review
- **add** TS-MSG-118 (provider / 08 Messaging) after TS-MSG-023
  - A: TS-MSG-118
  - B: Auto-Response Oversight
  - C: Functional
  - D: Verify that an intake-routed auto-response is sent automatically, notifies the physician and locks the thread, and is not sent to physician review
  - E: Routing has an intake-routed auto-send topic and the "Rx not received ≥ 4 hours" escalate route
  - F: 1. As a patient, send a message on an intake-routed topic ⏎ 2. Read the reply and try to write again in the same thread ⏎ 3. As the physician, check notifications, Intake-routed and Needs reply ⏎ 4. As another patient, send "prescription has not arrived" 4 h 05 min after approval
  - G: Patients: Nora Whitfield (intake-routed topic), Owen Castillo (prescription not received at 4 h 05 min)
  - H: 1. The pre-written reply is sent automatically ⏎ 2. The physician is notified and the entry is listed under Intake-routed ⏎ 3. The thread is locked; the patient cannot write again in it ⏎ 4. The intake-routed thread is not in Needs reply; only the prescription-not-received thread goes to the physician for follow-up
  - I: P1
  - J: Partially Automatable
  - N: M3

### Q2. What are "per-course variants", and how is a variant chosen at send time?

**Answer:** No separate variants. One body per template; course details come from variables filled from the visit at send time ({course_length}, {medication_instructions}). Wording that truly differs is a separate template. (Autoresponder Templates variable list)

- **add** TS-RUL-069 (provider / 13 Rules Configurations) after TS-RUL-050
  - A: TS-RUL-069
  - B: Content Libraries
  - C: Functional
  - D: Verify that a template has one body and its course details are filled from the visit at send time, with no per-course variants
  - E: Template "Treatment started" uses {course_length} and {medication_instructions}
  - F: 1. Open the template and look for variants ⏎ 2. Approve a 3-day course visit and a 7-day course visit ⏎ 3. Read the message each patient receives
  - G: Patients: Maya Thornton, DOB 1991-04-12, maya.thornton@example.com (3-day course); Jordan Ellis, DOB 1994-03-30, jordan.ellis@example.com (7-day course)
  - H: 1. The template has a single body and no variant selector ⏎ 2. Each message shows its own course length and instructions ⏎ 3. No braces remain
  - I: P2
  - J: Automatable
  - N: M1

### Q3. When a consent text changes, must existing patients agree again to the new version?

**Answer:** Yes, at the next visit: a new consent version must be accepted at the start of the patient's next visit; past visits keep the version accepted then; each acceptance is recorded with version and date.

- **modify** TS-FUL-085 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
The updated consent is presented again and must be accepted before the visit continues, so the patient is never treated as having agreed to wording they never saw. Expected behaviour to be confirmed with the client.
```
  - new:
```
The updated consent is presented at the start of the next visit and must be accepted before the visit continues; past visits keep the version accepted then, and the new acceptance is recorded with version and date.
```

## ECURA-95 (provider book)

### Q1. Can an earlier FAQ version be restored?

**Answer:** Yes. Previous published versions are kept and can be restored. (Dr. Perez, Questions Sheet)

- **modify** TS-RUL-054 (provider / 13 Rules Configurations) column F
  - old:
```
1. Edit and open preview
2. Publish
3. Open version history
```
  - new:
```
1. Edit and open preview
2. Publish
3. Open version history
4. Restore version 1
```
- **modify** TS-RUL-054 (provider / 13 Rules Configurations) column H
  - old:
```
1. The preview shows the FAQ as a patient sees it
2. Version history lists each published version with publisher and time
3. Restore behaviour recorded (OQ-w5-50)
```
  - new:
```
1. The preview shows the FAQ as a patient sees it
2. Version history lists each published version with publisher and time
3. An earlier published version is kept and can be restored from version history
```

### Q2. The FAQ editor is not in the design. Will it be designed (design gap)?

**Answer:** Yes. Raise as a design gap: add an FAQ editor screen (question list, edit, draft/publish, preview, version history with restore). Dr. Perez asked for this behaviour (Questions Sheet R39).

- covered already: TS-RUL-018, TS-RUL-054 — FAQ editor raised as a design gap; preview, draft/publish and version history covered

## ECURA-98 (provider book)

### Q2. Are lorazepam (Pharmacy Toolkit, Flight Anxiety) and the benzodiazepine mentions (Rejection Library) removed (conflict #8)?

**Answer:** Yes, remove them. No controlled substances are prescribed in any phase; CIF v7 Flight Anxiety uses non-controlled options (hydroxyzine, propranolol). (Requirements Summary; CIF v7)

- **modify** TS-RUL-055 (provider / 13 Rules Configurations) column F
  - old:
```
1. Export or read every condition medication list
2. Compare against DEA Schedules II–V
3. Check Flight Anxiety and other anxiety conditions in the patient medication step and the Physician order
```
  - new:
```
1. Export or read every condition medication list
2. Compare against DEA Schedules II–V
3. Check Flight Anxiety and other anxiety conditions in the patient medication step and the Physician order
4. Search the Rejection Library for benzodiazepine mentions
```
- **modify** TS-RUL-055 (provider / 13 Rules Configurations) column H
  - old:
```
1. No list contains a scheduled medication
2. No controlled medication is offered to the patient or available in the order
```
  - new:
```
1. No list contains a scheduled medication; lorazepam is in no list
2. Flight Anxiety offers non-controlled options (hydroxyzine, propranolol)
3. No controlled medication is offered to the patient or available in the order
4. The Rejection Library has no benzodiazepine mention
```

### Q3. Is "Controlled substances can't be added." the approved message?

**Answer:** Yes, worded: "Controlled substances (DEA Schedules II–V) can't be added." Same as ECURA-53.

- covered already: TS-RUL-022 — message "Controlled substances (DEA Schedules II–V) can't be added." (modified under ECURA-53 Q2)

## ECURA-101 (provider book)

### Q1. What is the final list of profile fields and which are required? The design has photo, board certification and bio, and no NPI field.

**Answer:** Required: name as on licence, NPI (10 digits, unique), email, mobile (SMS notifications), licensed states, signature image. Optional: photo, board certification, bio, DEA number (no controlled substances). Add an NPI field to the design. (Dev Spec §2 PHYSICIANS)

- **modify** TS-SET-004 (provider / 09 Settings) column D
  - old:
```
Verify how the profile handles an empty or malformed NPI on save
```
  - new:
```
Verify that the NPI is required, must be 10 digits and must be unique
```
- **modify** TS-SET-004 (provider / 09 Settings) column E
  - old:
```
Physician is editing Profile & licensure
```
  - new:
```
Super Admin is adding a Physician profile; another Physician already holds NPI 1234567893
```
- **modify** TS-SET-004 (provider / 09 Settings) column F
  - old:
```
1. Clear the NPI and select Save changes
2. Enter a 9-digit value and save
3. Enter letters and save
4. Read the result each time
```
  - new:
```
1. Leave the NPI empty and save
2. Enter a 9-digit value and save
3. Enter letters and save
4. Enter the NPI another Physician holds and save
5. Enter a new 10-digit NPI and save
```
- **modify** TS-SET-004 (provider / 09 Settings) column G
  - old:
```
NPI values: empty, 123456789, ABCDEFGHIJ
```
  - new:
```
NPI values: empty, 123456789, ABCDEFGHIJ, 1234567893 (in use), 1987654320
```
- **modify** TS-SET-004 (provider / 09 Settings) column H
  - old:
```
1. The result for each value is recorded against the agreed NPI rule (required/format rule TBD — OQ-w5-01)
2. A value that is not saved leaves the earlier stored NPI unchanged
3. No document is produced with a value the rule rejects
```
  - new:
```
1. Empty, 9-digit, letters and the NPI already in use are refused and nothing is saved
2. 1987654320 saves
3. No document is produced with a refused value
```

### Q2. Does the per-approval signature pad (Draw / Type) replace or use the stored signature image (EPIC-DEC-US-019)?

**Answer:** Use the stored signature image on documents; no per-approval signature pad. (Note templates use [Physician Signature Image])

- covered already: TS-SET-003 — stored signature image placed on notes; no per-approval signature pad found in the book

### Q3. Can a clinician change their own NPI, or only the Super Admin?

**Answer:** No one can change an NPI once it is saved (not the clinician, not the Super Admin); it is read-only in the portal.

- **modify** TS-SET-001 (provider / 09 Settings) column D
  - old:
```
Verify that the physician can open their own profile from the header menu and edit name, credentials and NPI
```
  - new:
```
Verify that the physician can open their own profile from the header menu, edit name and credentials, and see the NPI read-only
```
- **modify** TS-SET-001 (provider / 09 Settings) column F
  - old:
```
1. Open the header menu and select Profile & licensure
2. Read the name, credentials and NPI fields
3. Change the name and credentials and select Save changes
4. Refresh the page and read the values back
```
  - new:
```
1. Open the header menu and select Profile & licensure
2. Read the name, credentials and NPI fields
3. Change the name and credentials and select Save changes
4. Try to edit the NPI
5. Refresh the page and read the values back
```
- **modify** TS-SET-001 (provider / 09 Settings) column H
  - old:
```
1. Profile & licensure opens from the header menu
2. Name, credentials and NPI are shown and editable
3. Save changes stores the edits
4. The saved values are still shown after a refresh
```
  - new:
```
1. Profile & licensure opens from the header menu
2. Name and credentials are editable; the NPI is shown read-only
3. Save changes stores the edits
4. The saved values are still shown after a refresh
```
- **modify** TS-SET-002 (provider / 09 Settings) column D
  - old:
```
Verify that prescriptions and notes issued after a profile change use the updated name, credentials and NPI
```
  - new:
```
Verify that prescriptions and notes issued after a profile change use the updated name and credentials with the unchanged NPI
```
- **modify** TS-SET-002 (provider / 09 Settings) column F
  - old:
```
1. Change credentials and NPI in Profile & licensure and save
2. Approve a pending visit and send the prescription
3. Open the issued work/school note and the prescription record
4. Compare the name, credentials and NPI with the profile
```
  - new:
```
1. Change credentials in Profile & licensure and save
2. Approve a pending visit and send the prescription
3. Open the issued work/school note and the prescription record
4. Compare the name, credentials and NPI with the profile
```
- **modify** TS-SET-002 (provider / 09 Settings) column G
  - old:
```
Credentials MD → MD, FAAFP; NPI 1234567893 → 1987654320; patient Leo Martins, UTI visit
```
  - new:
```
Credentials MD → MD, FAAFP; NPI 1234567893 (unchanged); patient Leo Martins, UTI visit
```
- **modify** TS-SET-002 (provider / 09 Settings) column H
  - old:
```
1. The prescription carries the updated name, credentials and NPI
2. The issued note carries the updated name, credentials and NPI
3. No document issued after the change shows the old values
```
  - new:
```
1. The prescription carries the updated name and credentials and NPI 1234567893
2. The issued note carries the same
3. No document issued after the change shows the old credentials
```
- **add** TS-SET-071 (provider / 09 Settings) after TS-SET-002
  - A: TS-SET-071
  - B: My Profile
  - C: Security
  - D: Verify that no user, including the Super Admin, can change a saved NPI on screen or by a direct request
  - E: Physician Dr. Nadia Okafor has NPI 1234567893 saved
  - F: 1. As the Physician, open Profile & licensure and look for an NPI edit ⏎ 2. As the Super Admin, open the Physician in Team & access and look for an NPI edit ⏎ 3. Send an NPI change request directly as each user
  - G: Physician: Dr. Nadia Okafor, nadia.okafor@example.com, NPI 1234567893; attempted NPI 1987654320
  - H: 1. Neither screen offers an NPI edit ⏎ 2. Both direct requests are refused by the server ⏎ 3. The NPI stays 1234567893
  - I: P1
  - J: Automatable
  - N: M1

## ECURA-104 (provider book)

### Q1. What are the practice profile fields? There is no practice profile screen in the design.

**Answer:** Practice legal name, display name, logo, address, phone, fax, support email, website, business/review hours (7am–1am ET). Used on prescriptions, notes, referral documents and emails. Design gap: add a practice profile screen under Settings.

- **modify** TS-SET-005 (provider / 09 Settings) column G
  - old:
```
Fields shown in the design: legal name, website, email, phone, fax, street address, city, state, ZIP
Change: practice phone (860) 555-0110 → (860) 555-0175
```
  - new:
```
Fields: practice legal name, display name, logo, address, phone, fax, support email, website, business/review hours (7am–1am ET)
Change: practice phone (860) 555-0110 → (860) 555-0175
```

### Q2. Who can edit the practice profile: Provider (story) or Super Admin only (MOM 2026-11-02 §13)?

**Answer:** Super Admin only; changes recorded in the audit log. Story wording "Provider" changes to Super Admin. (Dr. Perez, call 2026-11-02)

- **modify** TS-SET-005 (provider / 09 Settings) column E
  - old:
```
Authorised user signed in; practice profile exists
```
  - new:
```
Super Admin signed in; practice profile exists
```
- **modify** TS-SET-036 (provider / 09 Settings) column H
  - old:
```
1. Each role can or cannot edit exactly as the agreed matrix states (TBD — OQ-w5-07)
2. A refused role is refused by the server as well as on screen
```
  - new:
```
1. Only the Super Admin can edit and save the practice profile
2. The Physician and Staff cannot edit it, and their direct save requests are refused by the server
3. The Super Admin's change is recorded in the audit log
```

### Q3. Are the fax number and practice contact details held in the practice profile rather than the physician profile?

**Answer:** Yes. Fax, phone and contact details are in the practice profile and are the same on every document; the physician profile keeps name, NPI, licences and signature. (Requirements Summary L353)

- covered already: TS-SET-035, TS-SET-006 — fax and contact details come from the practice profile on every document

## ECURA-107 (provider book)

### Q1. Adding a second Physician conflicts with "One physician reviews every case" (Req Summary L41). Which applies?

**Answer:** At launch one physician (Dr. Perez) reviews every case. The Physician role exists so another can be added later; multi-physician routing is deferred. (Requirements Summary L41, L420; Dev Spec §8.2)

- covered already: TS-SET-007, TS-SET-039 — Physician role can be invited for later; no multi-physician routing scenario to change

### Q2. When a Physician is disabled, do their open visits move to another clinician? Who decides?

**Answer:** At launch, open visits of a disabled Physician return to the Super Admin's queue automatically; the Super Admin decides. Physician-to-physician transfer comes with multi-physician routing (deferred).

- **add** TS-SET-072 (provider / 09 Settings) after TS-SET-009
  - A: TS-SET-072
  - B: Team & Access
  - C: Functional
  - D: Verify that disabling a Physician returns their open visits to the Super Admin's queue automatically
  - E: A second Physician has 2 open visits assigned; the Super Admin is signed in
  - F: 1. As the Super Admin, disable the Physician ⏎ 2. Open the Super Admin's visit queue ⏎ 3. Open each of the 2 visits
  - G: Physician: Dr. Lucas Bennett, lucas.bennett@example.com; patients Maya Thornton, DOB 1991-04-12, maya.thornton@example.com and Jordan Ellis, DOB 1994-03-30, jordan.ellis@example.com
  - H: 1. Both visits are in the Super Admin's queue with no manual step ⏎ 2. Their answers and history are unchanged ⏎ 3. The Super Admin can decide them; no physician-to-physician transfer is offered
  - I: P1
  - J: Partially Automatable
  - N: M1

### Q3. Is more than one Super Admin allowed? Is there a Nurse Practitioner role?

**Answer:** One Super Admin only (Dr. Perez). No Nurse Practitioner / PA role. (Requirements Summary L41; Dr. Perez, call 2026-11-02)

- **modify** TS-SET-041 (provider / 09 Settings) column H
  - old:
```
1. The options are Physician and Staff
2. Super Admin is not offered as an invite role (more than one Super Admin — OQ-w5-10)
```
  - new:
```
1. The options are Physician and Staff; there is no Nurse Practitioner or PA role
2. Super Admin is not offered as an invite role; the practice has one Super Admin
```

## ECURA-110 (provider book)

### Q1. What is the role model for future physicians who are not Super Admin (OQ-w5-14)? When will Erica's permissions write-up (A9) be ready?

**Answer:** Physician (non–Super Admin): decides visits, prescribes and messages for assigned patients only; no analytics, ledger, configuration or team management. Super Admin has everything. A9 date: open, client to provide; send this role model to Dr. Perez as a draft to correct.

- covered already: TS-SET-012, TS-AUT-002, TS-QUE-063 (new, ECURA-110 Q3) — Physician: assigned patients only, no analytics, ledger, configuration or team management

### Q2. Exactly which patient fields can Staff see? Can Staff see messages, payments or the condition name?

**Answer:** Staff see: name, DOB, phone, email, address, pharmacy, visit status/dates and condition name; admin/support messages (payment, pharmacy, technical) but not clinical ones; payment status, amount, receipts and refund requests (no card details; refunds approved by Super Admin). Staff do not see questionnaire answers, photos, ID images, prescriptions or clinical notes.

- **modify** TS-QUE-009 (provider / 02 Patient Queue Management) column D
  - old:
```
Verify that Staff can view the Patients list and search, and record what Staff sees on opening a case
```
  - new:
```
Verify that Staff can view the Patients list and search, and the case shows Staff no prescriptions, questionnaire answers, photos, ID or clinical notes
```
- **modify** TS-QUE-009 (provider / 02 Patient Queue Management) column H
  - old:
```
1. Staff can list and search patients
2. What Staff sees in the case (including questionnaire answers) is TBD until A9 (OQ-w1-17)
```
  - new:
```
1. Staff can list and search patients
2. The case shows Staff name, DOB, phone, email, address, pharmacy, visit status and dates and condition name; questionnaire answers, photos, ID images, prescriptions and clinical notes are not shown
3. The Intake Form address opened directly is refused by the server
```
- **modify** TS-CHT-006 (provider / 03 Patient Chart Review) column D
  - old:
```
Verify that a Staff user can see the patient information needed to act for the patient, and record whether questionnaire answers are visible
```
  - new:
```
Verify that a Staff user can see the patient information needed to act for the patient and cannot see questionnaire answers, photos, ID or clinical notes
```
- **modify** TS-CHT-006 (provider / 03 Patient Chart Review) column H
  - old:
```
1. Staff sees contact and pharmacy details needed to contact the pharmacy
2. Whether answers are hidden from Staff is TBD until A9 (OQ-w1-17)
```
  - new:
```
1. Staff sees contact and pharmacy details, visit status and dates and the condition name
2. Questionnaire answers, photos, ID images, prescriptions and clinical notes are not shown, and the direct address is refused by the server
```
- **modify** TS-CHT-038 (provider / 03 Patient Chart Review) column H
  - old:
```
1. Each question and answer is shown with the reply time
2. Staff visibility of this tab TBD (OQ-w1-17)
```
  - new:
```
1. Each question and answer is shown with the reply time
2. Staff cannot open View clarification, as it holds questionnaire answers
```
- **add** TS-SET-073 (provider / 09 Settings) after TS-SET-013
  - A: TS-SET-073
  - B: Role Permissions
  - C: Security
  - D: Verify that Staff see admin and support messages and payment details but not clinical messages, card details or a refund approval
  - E: A patient with a pharmacy message, a payment message, a clinical message and a refund request
  - F: 1. As Staff, open the patient's messages ⏎ 2. Open the patient's payments and the refund request ⏎ 3. Try to approve the refund ⏎ 4. As the Super Admin, approve it
  - G: Patient: Nora Whitfield, DOB 1985-12-04, nora.whitfield@example.com; Staff: Rosa Delgado, rosa.delgado@example.com
  - H: 1. Staff see the pharmacy and payment messages, not the clinical one ⏎ 2. Staff see payment status, amount, receipts and the refund request, with no card details ⏎ 3. Staff cannot approve the refund; the Super Admin can
  - I: P1
  - J: Partially Automatable
  - N: M1

### Q3. Does a Physician see every patient or only assigned patients (EMR Dev Spec §7.1)?

**Answer:** A physician sees only patients assigned to them. (Dev Spec §7.1)

- **modify** TS-MSG-042 (provider / 08 Messaging) column D
  - old:
```
Verify which patients' threads a second physician sees once physician scope is confirmed
```
  - new:
```
Verify that a second physician sees only the threads of patients assigned to them
```
- **modify** TS-MSG-042 (provider / 08 Messaging) column H
  - old:
```
1. The threads shown match the confirmed scope — all patients or only assigned ones (OQ-w4-04)
```
  - new:
```
1. Only threads of patients assigned to the second physician are shown; threads of the other physician's patients are not
```
- **modify** TS-NFR-011 (provider / 16 Platform & Non-Functional) column H
  - old:
```
1. Each PHI access is recorded
2. Each Super Admin action is recorded
3. Physician patient scope (all vs assigned): TBD (OQ-w6-33)
```
  - new:
```
1. Each PHI access is recorded
2. Each Super Admin action is recorded
3. The physician can open only patients assigned to them, and each of those accesses is recorded
```
- **add** TS-QUE-063 (provider / 02 Patient Queue Management) after TS-QUE-009
  - A: TS-QUE-063
  - B: Patient Search
  - C: Security
  - D: Verify that a Physician sees only the patients assigned to them
  - E: Two physician accounts; patients assigned to each
  - F: 1. Sign in as Physician A and open Patients and the visit queue ⏎ 2. Search for a patient assigned to Physician B ⏎ 3. Open that patient's case address directly
  - G: Physician A: amelia.hart@example.com (assigned Nora Whitfield); Physician B: lucas.bennett@example.com (assigned Owen Castillo)
  - H: 1. Physician A sees Nora Whitfield and not Owen Castillo ⏎ 2. Search does not return Owen Castillo ⏎ 3. The direct address is refused and no patient data is shown
  - I: P1
  - J: Partially Automatable
  - N: M2

## ECURA-113 (provider book)

### Q1. How is {review_eta} calculated (e.g. next opening time + 2 hours, or queue position)?

**Answer:** Inside review hours: submission time + 2 hours (default SLA). Outside: next 7:00 am ET opening + 2 hours. Shown in the patient's local time; not based on queue position. (CIF v7 "within 2 hours"; Dev Spec default_sla_hours = 2)

- **modify** TS-MSG-028 (provider / 08 Messaging) column H
  - old:
```
1. {reopen_time} shows the next opening (7am ET)
2. {review_hours} shows "7am to 1am ET"
3. {review_eta} follows from the hours (e.g. "by about 9:00am ET")
```
  - new:
```
1. {reopen_time} shows the next opening (7am ET)
2. {review_hours} shows "7am to 1am ET"
3. {review_eta} is the 7:00am ET opening plus 2 hours, shown in the patient's local time ("by about 9:00am" for a patient in ET)
```
- **add** TS-MSG-119 (provider / 08 Messaging) after TS-MSG-028
  - A: TS-MSG-119
  - B: Automatic Messages
  - C: Functional
  - D: Verify that inside review hours {review_eta} is the submission time plus 2 hours, shown in the patient's local time and not based on queue position
  - E: Review hours 7am–1am ET; 5 visits already waiting in the queue
  - F: 1. Submit a visit at 2:15pm ET as a patient in Ohio ⏎ 2. Submit a visit at 2:15pm ET as a patient in California ⏎ 3. Read {review_eta} in each confirmation
  - G: Patients: Ethan Cole, DOB 1990-01-22, currently in Ohio, ethan.cole@example.com; Mia Laurent, DOB 1996-07-09, currently in California, mia.laurent@example.com
  - H: 1. The Ohio patient sees about 4:15pm ⏎ 2. The California patient sees about 1:15pm (her local time) ⏎ 3. The 5 waiting visits do not change either time
  - I: P2
  - J: Automatable
  - N: M3

### Q2. Are 1am and 7am inclusive ends of the review hours (OQ-w4-24)?

**Answer:** Hours are 7am–1am ET, 7 days a week (Dr. Perez email E-1028-04). 7:00 am is inclusive, 1:00 am exclusive; a visit submitted at 1:00 am or later waits for 7:00 am.

- **modify** TS-SET-045 (provider / 09 Settings) column H
  - old:
```
1. 6:59am gets the after-hours confirmation (A2)
2. 7:00am and 12:59am get the in-hours confirmation
3. 1:00am gets the after-hours confirmation (A2)
4. Inclusive/exclusive ends recorded (not stated — OQ-w5-19)
```
  - new:
```
1. 6:59am gets the after-hours confirmation (A2)
2. 7:00am and 12:59am get the in-hours confirmation
3. 1:00am gets the after-hours confirmation (A2)
4. 7:00am is inside review hours and 1:00am is outside
```

## ECURA-119 (provider book)

### Q1. Does an expired licence automatically stop counting as licensed for eligibility and prescription transmit?

**Answer:** Yes, automatically: from the day after expiry the state counts as unlicensed. New visits from that state hit the state hard stop and prescription transmission is blocked; visits already submitted stay in the queue with a banner. (Dev Spec §7.4)

- **modify** TS-SET-024 (provider / 09 Settings) column H
  - old:
```
1. The prescription is not transmitted into an unlicensed state
2. The physician is told why
3. Whether an expired (not removed) licence behaves the same is recorded (OQ-w5-26)
```
  - new:
```
1. The prescription is not transmitted into an unlicensed state
2. The physician is told why
3. An expired licence is treated the same as a removed one
```
- **add** TS-SET-074 (provider / 09 Settings) after TS-SET-024
  - A: TS-SET-074
  - B: Licences
  - C: Integration
  - D: Verify that from the day after a licence expires the state counts as unlicensed for new visits and prescription transmission
  - E: Michigan licence expires 2026-12-10; a Michigan visit was submitted on 2026-12-09; test clock can be set
  - F: 1. Set the clock to 2026-12-10 and start a Michigan visit ⏎ 2. Set the clock to 2026-12-11 and start a Michigan visit ⏎ 3. Open the visit submitted on 2026-12-09 and try to approve and transmit
  - G: Patients: Felix Andersen, DOB 1985-10-03, currently in Michigan, felix.andersen@example.com (submitted); Nora Lindgren, DOB 1993-02-27, currently in Michigan, nora.lindgren@example.com (new)
  - H: 1. On 2026-12-10 the new visit passes the state check ⏎ 2. On 2026-12-11 the new visit gets the state hard stop ⏎ 3. The submitted visit stays in the queue with a licence-expired banner and its prescription is not transmitted
  - I: P1
  - J: Partially Automatable
  - N: M1

### Q2. How many days before expiry does a licence show as "expiring"?

**Answer:** 60 days, with reminder alerts to the Super Admin at 60, 30 and 7 days before expiry.

- **modify** TS-SET-022 (provider / 09 Settings) column G
  - old:
```
Licences: Ohio expires in 20 days; Texas expires in 400 days
```
  - new:
```
Licences: Ohio expires in 60 days; Michigan expires in 61 days; Texas expires in 400 days
```
- **modify** TS-SET-022 (provider / 09 Settings) column H
  - old:
```
1. The Ohio licence shows an expiring badge with its days left
2. The Texas licence shows no badge
3. The count of expiring licences matches
```
  - new:
```
1. The Ohio licence (60 days) shows an expiring badge with its days left
2. Michigan (61 days) and Texas show no badge
3. The expiring count is 1
```
- **add** TS-SET-075 (provider / 09 Settings) after TS-SET-022
  - A: TS-SET-075
  - B: Licences
  - C: Functional
  - D: Verify that the Super Admin gets licence expiry reminders 60, 30 and 7 days before expiry
  - E: Physician licence for Ohio expires 2027-03-01; test clock can be set
  - F: 1. Set the clock to 61, 60, 30, 29, 7 and 6 days before expiry ⏎ 2. Check the Super Admin's alerts each time
  - G: Physician: Dr. Nadia Okafor, nadia.okafor@example.com; Ohio licence 35.123456, expires 2027-03-01
  - H: 1. A reminder arrives at 60, 30 and 7 days before expiry ⏎ 2. No reminder at 61, 29 or 6 days ⏎ 3. Each reminder names the physician, state and expiry date
  - I: P2
  - J: Partially Automatable
  - N: M1

### Q3. Does the Super Admin manage licences for other Physicians?

**Answer:** Yes. The Super Admin adds, edits and renews licences for all physicians; each physician can view their own.

- **modify** TS-SET-021 (provider / 09 Settings) column D
  - old:
```
Verify that the clinician can add a licence with state, licence number, status and expiry date, and edit or remove it
```
  - new:
```
Verify that the Super Admin can add a licence with state, licence number, status and expiry date for any physician, and edit, renew or remove it
```
- **modify** TS-SET-021 (provider / 09 Settings) column E
  - old:
```
Physician signed in
```
  - new:
```
Super Admin signed in; Physician Dr. Nadia Okafor exists
```
- **add** TS-SET-076 (provider / 09 Settings) after TS-SET-021
  - A: TS-SET-076
  - B: Licences
  - C: Security
  - D: Verify that a physician can view their own licences and cannot add, edit or remove them
  - E: Physician Dr. Nadia Okafor has Ohio and Texas licences
  - F: 1. As the Physician, open Profile & licensure ⏎ 2. Look for add, edit, renew and remove actions ⏎ 3. Send an edit request directly
  - G: Physician: Dr. Nadia Okafor, nadia.okafor@example.com; licences Ohio and Texas
  - H: 1. Both licences are shown with state, number, status and expiry ⏎ 2. No add, edit, renew or remove action is offered ⏎ 3. The direct request is refused by the server
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-122 (provider book)

### Q1. What is the full list of configurable limits and timers? Candidates: message window (7 days), unreviewed-visit expiry, session timeouts (physician 4 h, patient 2 h).

**Answer:** Configurable: clarification reply window (72 h), clarification reminders (24 h and 48 h), message window (7 days), unreviewed-visit expiry (value from Dr. Perez). Fixed, not configurable: session timeouts (physician 4 h, patient 2 h) and lockout (5 tries, 15 min). (Dr. Perez, Questions Sheet R24–R25; Dev Spec §7.1)

- **modify** TS-SET-025 (provider / 09 Settings) column H
  - old:
```
1. Clarification closes after 72 hours with reminders at 24 and 48 hours
2. Refund option shows for 48 hours after approval
3. Bridge refills limited to 2 per condition in 12 months
4. Work/school notes may be backdated up to 3 days and requested within 5 days of the visit
```
  - new:
```
1. Clarification reply window 72 hours with reminders at 24 and 48 hours
2. Message window 7 days
3. Unreviewed-visit expiry shows its configured value (value from Dr. Perez)
4. Session timeouts (physician 4 h, patient 2 h) and the lockout (5 tries, 15 min) are not offered as settings
```
- **modify** TS-SET-062 (provider / 09 Settings) column D
  - old:
```
Verify that the session timeout setting accepts its lowest and highest allowed values and refuses anything outside
```
  - new:
```
Verify that session timeouts and the sign-in lockout are fixed and cannot be changed in limits and timers
```
- **modify** TS-SET-062 (provider / 09 Settings) column F
  - old:
```
1. Set the session timeout one below the lowest allowed value and save
2. Set it to exactly the lowest allowed value and save
3. Set it to exactly the highest allowed value and save
4. Set it one above the highest and save
5. Set it to zero and to a negative number
```
  - new:
```
1. Look for session timeout and lockout settings in limits and timers
2. Send a change request for the physician session timeout directly
3. Leave a physician session and a patient session idle to their limits
```
- **modify** TS-SET-062 (provider / 09 Settings) column G
  - old:
```
Timeout values one below the minimum, at the minimum, at the maximum, one above, zero and negative
```
  - new:
```
Physician: Dr. Nadia Okafor, nadia.okafor@example.com; patient Maya Thornton, maya.thornton@example.com; attempted timeout 8 hours
```
- **modify** TS-SET-062 (provider / 09 Settings) column H
  - old:
```
1. Values inside and at the range save and take effect
2. Values outside, along with zero and negative, are refused with the allowed range shown
3. No setting is saved that would leave sessions never timing out (exact range to be confirmed with the client)
```
  - new:
```
1. No session timeout or lockout setting is shown
2. The direct request is refused by the server
3. The physician session still ends at 4 hours and the patient session at 2 hours
```

### Q2. Does a change apply to visits already running (e.g. a clarification already sent), or only to new ones?

**Answer:** Only to new ones. Visits already started (e.g. a clarification already sent) keep the values they started with. Same as ECURA-47 Q2 / ECURA-62 Q3.

- **modify** TS-SET-026 (provider / 09 Settings) column F
  - old:
```
1. Change the clarification close period from 72 to 48 hours and save
2. Request clarification on a new visit
3. Advance past 48 hours
4. Restore 72 hours
```
  - new:
```
1. Request clarification on a first visit
2. Change the clarification close period from 72 to 48 hours and save
3. Request clarification on a new visit
4. Advance past 48 hours, then past 72 hours
5. Restore 72 hours
```
- **modify** TS-SET-026 (provider / 09 Settings) column G
  - old:
```
Patient: Iris Navarro, UTI visit
```
  - new:
```
Patients: Lena Fischer, DOB 1988-04-19, lena.fischer@example.com (requested before the change); Iris Navarro, DOB 1992-10-05, iris.navarro@example.com (requested after)
```
- **modify** TS-SET-026 (provider / 09 Settings) column H
  - old:
```
1. The clarification closes at 48 hours
2. No release was needed
3. Effect on clarifications already running is recorded (OQ-w5-28)
```
  - new:
```
1. Iris Navarro's clarification closes at 48 hours
2. Lena Fischer's clarification, sent before the change, still closes at 72 hours
3. No release was needed
```

### Q3. Who can change them: Provider (story) or Super Admin (MOM 2026-11-02 §13)?

**Answer:** Super Admin only; changes recorded in the audit log. Story wording "Provider" changes to Super Admin. Same as ECURA-104 Q2.

- **modify** TS-SET-028 (provider / 09 Settings) column H
  - old:
```
1. Each role can or cannot change values per the agreed matrix (story says Provider; MOM gives settings to Super Admin — OQ-w5-29)
2. A refused role is refused by the server
```
  - new:
```
1. Only the Super Admin can change limits and timers
2. The Physician and Staff cannot, and the direct request from Staff is refused by the server
```
- **modify** TS-SET-061 (provider / 09 Settings) column H
  - old:
```
1. An entry exists under Configuration
2. It names the user and the time
3. Old and new values recorded (per audit rule; for this story — OQ-w5-30)
```
  - new:
```
1. An entry exists under Configuration
2. It names the user and the time
3. It shows the old and new value
```

## ECURA-128 (patient book)

### Q1. What is the final condition list and count: 52 (Dr. Perez's medication list) or 45 / 50 / 51 (earlier sources)?

**Answer:** 51 conditions in 7 categories, per Dr. Perez's list, plus Bridge Refills (blood pressure, cholesterol, thyroid) and Work & School Notes as separate services. (Dr. Perez, Questions Sheet R42)

- **add** TS-WEB-067 (patient / 01 Website Flow) after TS-WEB-063
  - A: TS-WEB-067
  - B: Browse All
  - C: Functional
  - D: Browse all lists 51 conditions across the 7 categories, with Bridge Refills and Work & School Notes under "Separate services"
  - E: Live catalogue published
  - F: 1. Open Browse all conditions and select All conditions ⏎ 2. Count the conditions under each category ⏎ 3. Read the "Separate services" section
  - G: Categories: Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; General Health
  - H: 51 conditions are listed across the 7 categories, each once; Bridge Refills (blood pressure, cholesterol, thyroid) and Work & School Notes appear under "Separate services" and are not counted in any category (Dr. Perez, Questions Sheet R42).
  - I: P2
  - J: Automatable
  - N: M1

### Q2. Does search also match medication names and symptoms, or only condition names and synonyms?

**Answer:** Search matches condition names and each condition's search terms only. Symptoms are covered by adding them as search terms (ECURA-59); medication names are not matched.

- **modify** TS-WEB-005 (patient / 01 Website Flow) column D
  - old:
```
Search by a medication name or a symptom returns a defined, non-misleading result
```
  - new:
```
Search matches condition names and search terms only: a medication name returns nothing, a symptom returns a condition only when it is a search term
```
- **modify** TS-WEB-005 (patient / 01 Website Flow) column G
  - old:
```
Medication term: "nitrofurantoin"; symptom term: "burning when urinating"
```
  - new:
```
Medication term: "nitrofurantoin"; symptom term: "burning when urinating" (added as a UTI search term)
```
- **modify** TS-WEB-005 (patient / 01 Website Flow) column H
  - old:
```
Results follow the confirmed search scope (OQ-s1-01). Until confirmed: no error page, and any result shown opens a matching condition page.
```
  - new:
```
"nitrofurantoin" returns no condition and no error page; "burning when urinating" returns UTI through its search term.
```

### Q3. Is "Musculoskeletal & Joints" shown? The design hides it as "being finalised".

**Answer:** No. General Health (Anxiety & habits; Joints) replaces Musculoskeletal & Joints; gout is under General Health > Joints. Same as ECURA-65 Q2.

- covered already: TS-WEB-006, TS-WEB-057 — General Health replaces Musculoskeletal & Joints (modified in the first draft under ECURA-161)

## ECURA-132 (patient book)

### Q1. What is the exact wording of "the visit fee does not include medication cost" (confirmed only in the 2026-08-23 call)?

**Answer:** "The $39.99 visit fee covers your physician review. Medication is paid for separately at your pharmacy." (policy: Dr. Perez, call 2026-08-23)

- **modify** TS-WEB-016 (patient / 01 Website Flow) column H
  - old:
```
A statement says the fee excludes medication cost, paid at the pharmacy (exact wording — OQ-s1-04).
```
  - new:
```
The website reads "The $39.99 visit fee covers your physician review. Medication is paid for separately at your pharmacy." (Dr. Perez, call 2026-08-23).
```

## ECURA-137 (patient book)

### Q1. Should the sex-at-birth question be asked on every condition, or only where it is used? The design asks it on Rosacea.

**Answer:** Yes, every CIF asks "What was your sex at birth?"; returning patients are not asked again (value comes from the verified profile). (CIF v7)

- **modify** TS-ELIG-003 (patient / 01 Website Flow) column D
  - old:
```
Sex assigned at birth is asked only for UTI, yeast infection, bacterial vaginosis and erectile dysfunction
```
  - new:
```
Sex at birth ("What was your sex at birth?") is asked on every condition
```
- **modify** TS-ELIG-003 (patient / 01 Website Flow) column G
  - old:
```
DT: sex-specific {UTI, Yeast infection, Bacterial vaginosis, Erectile dysfunction} → shown; non-specific {Acne, Seasonal Allergies, Cold Sores} → not shown
```
  - new:
```
Sex-specific {UTI, Yeast infection, Bacterial vaginosis, Erectile dysfunction} and non-specific {Acne, Seasonal Allergies, Cold Sores} → shown for all
```
- **modify** TS-ELIG-003 (patient / 01 Website Flow) column H
  - old:
```
The sex question appears for the 4 sex-specific conditions only and never for the others.
```
  - new:
```
The question "What was your sex at birth?" appears for every condition, sex-specific or not (CIF v7).
```
- **modify** TS-ELIG-002 (patient / 01 Website Flow) column D
  - old:
```
Eligibility form asks contact details, the state the visitor is physically in now, date of birth, and (for sex-specific conditions) sex assigned at birth — and no home address
```
  - new:
```
Eligibility form asks contact details, the state the visitor is located in right now, date of birth and sex at birth — and no home address
```
- covered already: TS-PORTAL-068 — returning patient is not asked sex at birth again; stored value used

### Q2. Is the date of birth of an under-18 visitor stored (O4)?

**Answer:** No. Nothing is saved for under-18 visitors. (Dr. Perez, call 2026-10-26)

- **modify** TS-ELIG-014 (patient / 01 Website Flow) column D
  - old:
```
Under-18 date of birth entered at eligibility is stored or not stored according to the confirmed rule
```
  - new:
```
Under-18 date of birth entered at eligibility is not stored
```
- **modify** TS-ELIG-014 (patient / 01 Website Flow) column H
  - old:
```
Storage follows OQ-s1-08; until answered, record the observed behaviour (AC-EPIC-ELIG-US-001.3 rule 2 says nothing is stored on a stop).
```
  - new:
```
No date of birth, contact or eligibility record is stored for the under-18 visitor; only the referral page is shown (Dr. Perez, call 2026-10-26).
```

### Q3. Which state question wording do we build: "What state are you located in right now?" (E-1106-10) or "Which state are you physically in right now?" (design)?

**Answer:** Use "What state are you located in right now?" (CIF v7 outranks the design). (CIF v7)

- **modify** TS-ELIG-002 (patient / 01 Website Flow) column H
  - old:
```
Fields: contact details (exact set TBD — OQ-s1-06), current state, date of birth, sex assigned at birth; no home address field; state question asks where the visitor is right now.
```
  - new:
```
Fields: contact details (exact set TBD — OQ-s1-06), current state, date of birth, sex assigned at birth; no home address field; the state question reads "What state are you located in right now?" (not "Which state are you physically in right now?").
```

## ECURA-140 (patient book)

### Q1. Is the "Change my answer" option in the design allowed, given that the stop is categorical?

**Answer:** No. Continue is disabled, the patient-facing warning is shown and a "Return to Condition" button is offered; no "Change my answer" option. (CIF v7)

- **modify** TS-ELIG-035 (patient / 01 Website Flow) column D
  - old:
```
"Change my answer" after a hard stop (if present) cannot be used to pass with the same facts and re-runs every check
```
  - new:
```
The hard-stop screen offers no "Change my answer" option; Continue is disabled and "Return to Condition" is offered
```
- **modify** TS-ELIG-035 (patient / 01 Website Flow) column F
  - old:
```
1. Trigger an under-18 stop
2. If a "Change my answer" or back option exists, use it
3. Resubmit; then resubmit with an adult DOB
4. Check outcomes and records
```
  - new:
```
1. Trigger an under-18 stop
2. Look for a "Change my answer" or back-to-answer option
3. Try Continue
4. Select Return to Condition
5. Check records
```
- **modify** TS-ELIG-035 (patient / 01 Website Flow) column H
  - old:
```
Whether the option is allowed per OQ-s1-12; if present, every check is re-evaluated and nothing from the stopped attempt was stored.
```
  - new:
```
No "Change my answer" option exists; Continue is disabled; the patient-facing warning is shown with a "Return to Condition" button, and nothing from the stopped attempt is stored (CIF v7).
```

### Q2. Are condition-specific age bands needed (e.g. ED 30–65)?

**Answer:** No. The age hard stop is 18+ only; other age logic is done as option or flag rules using age. Same as ECURA-74 Q2.

- **modify** TS-ELIG-029 (patient / 01 Website Flow) column D
  - old:
```
Condition-specific age band for erectile dysfunction is applied from date of birth at its boundaries
```
  - new:
```
No condition-specific age band is applied at eligibility: an erectile dysfunction visitor of any age from 18 passes the age check
```
- **modify** TS-ELIG-029 (patient / 01 Website Flow) column G
  - old:
```
BVA around 30–65 (project-context; not confirmed — OQ-s1-10): ages 29, 30, 65, 66 on run date
```
  - new:
```
Ethan Brooks, sex at birth Male, currently in Texas, ethan.brooks@example.com; ages 18, 29 and 66 on the run date
```
- **modify** TS-ELIG-029 (patient / 01 Website Flow) column H
  - old:
```
Outcome per OQ-s1-10 (whether band exists and is checked at eligibility). Until confirmed: record behaviour; 18+ rule still enforced.
```
  - new:
```
All three pass the age check; only the 18+ hard stop applies at eligibility; other age logic runs later as option or flag rules (CIF v7).
```

## ECURA-141 (patient book)

### Q1. What is stored when an existing patient is stopped on a return visit (state hard stop)?

**Answer:** No visit is created and nothing reaches the physician; the account and past visits are unchanged. Only an audit entry (date, condition, stop reason) is kept; no answers are saved. (Requirements Summary L109: hard stops create no case)

- **modify** TS-ELIG-042 (patient / 01 Website Flow) column D
  - old:
```
What is stored when an existing patient is stopped on a return visit follows the confirmed rule and never changes the patient's existing records
```
  - new:
```
An existing patient stopped on a return visit gets no visit, the account is unchanged and only an audit entry is kept
```
- **modify** TS-ELIG-042 (patient / 01 Website Flow) column H
  - old:
```
Existing account and earlier visits unchanged; any record of the stopped attempt per OQ-s1-15.
```
  - new:
```
No visit is created and nothing reaches the physician; the account and earlier visits are unchanged; only an audit entry (date, condition, stop reason) is kept and no answers are saved (Requirements Summary L109).
```

### Q2. What happens when a returning patient whose sex was never asked chooses a sex-specific condition?

**Answer:** The sex-at-birth question is asked once on that visit, saved to the profile and the sex hard stop applied; afterwards it comes from the profile (changes only via Ecura support with ID verification).

- **modify** TS-ELIG-044 (patient / 01 Website Flow) column D
  - old:
```
A returning patient whose sex was never asked who now picks a sex-specific condition is handled by a defined rule
```
  - new:
```
A returning patient whose sex was never asked is asked sex at birth once on a sex-specific visit, and the sex hard stop is applied
```
- **modify** TS-ELIG-044 (patient / 01 Website Flow) column F
  - old:
```
1. Sign in
2. Start a visit for Bacterial vaginosis
3. Record whether sex is asked and the outcome
```
  - new:
```
1. Sign in
2. Start a visit for Bacterial vaginosis and answer sex at birth
3. Check the profile
4. Start another sex-specific visit
```
- **modify** TS-ELIG-044 (patient / 01 Website Flow) column H
  - old:
```
Per OQ-s1-16; the sex check must not be skipped silently.
```
  - new:
```
Sex at birth is asked on that visit, saved to the profile and the sex hard stop applied (Female passes for BV); the next sex-specific visit takes it from the profile without asking.
```

## ECURA-150 (patient book)

### Q1. For eligibility stops, is primary care plus at least two nearby urgent cares recommended (2026-10-29 call)? Questions Sheet R33 says eligibility exclusions should not auto-generate an urgent-care referral.

**Answer:** No. Eligibility stops show the standard stop message only; non-urgent eligibility exclusions do not generate an urgent-care referral or a list of urgent cares. (Dr. Perez, Questions Sheet R33)

- **modify** TS-REF-001 (patient / 01 Website Flow) column G
  - old:
```
Restricted state (NY) · unlicensed state (Oregon) · per-condition block · under 18 · sex not fitting UTI. Design 2026-11-06 gives a reason per failed item but no care recommendation (OQ-PA-11)
```
  - new:
```
Restricted state (NY) · unlicensed state (Oregon) · per-condition block · under 18 · sex not fitting UTI
```
- **modify** TS-REF-001 (patient / 01 Website Flow) column H
  - old:
```
Each shows a reason specific to the stop and the type of care to seek (eligibility-stop care recommendation per OQ-s1-20).
```
  - new:
```
Each shows a reason specific to the stop and the standard stop message (e.g. "Ecura Health is not currently available in New York. Please contact your primary care provider or visit an urgent care clinic."); no urgent-care referral or list of nearby urgent cares is generated (Dr. Perez, Questions Sheet R33).
```
- **modify** TS-REF-005 (patient / 01 Website Flow) column D
  - old:
```
Nearby care locations on the referral page with location access allowed and denied
```
  - new:
```
An eligibility stop shows no list of nearby urgent cares, with location access allowed or denied
```
- **modify** TS-REF-005 (patient / 01 Website Flow) column E
  - old:
```
Feature definition pending
```
  - new:
```
Location permission can be allowed or denied in the browser
```
- **modify** TS-REF-005 (patient / 01 Website Flow) column H
  - old:
```
Per OQ-s1-21; denied location must not block the referral page.
```
  - new:
```
No nearby urgent-care list or map is shown in either case; the stop screen is complete and denying location does not block it (Dr. Perez, Questions Sheet R33).
```

## ECURA-153 (patient book)

### Q1. Which intake time is shown: 1–3 minutes (prototype, 10-26 call) or 3–5 minutes (design)?

**Answer:** 1-3 minutes. (client prototype)

- **modify** TS-WEB-059 (patient / 01 Website Flow) column H
  - old:
```
Both screens state the same intake time and it matches the confirmed figure (home page says 3–5 minutes, 2026-10-26 call says 1–3 minutes — open).
```
  - new:
```
Both screens state an intake time of 1–3 minutes (client prototype).
```

## ECURA-159 (patient book)

### Q1. Where does the "who it is for" text come from (CIF scope statements)? Who approves it?

**Answer:** Taken from each condition's CIF v7 Introduction. Only the Super Admin edits and publishes it (draft/publish, no separate approval step). Same as ECURA-53 Q1.

- **modify** TS-WEB-036 (patient / 01 Website Flow) column H
  - old:
```
All items present; the info control shows additional condition information and closes. Who-it-is-for source and review wording — OQ-s1-26. Design 2026-11-06 shows no separate typical-symptoms block (OQ-PA-18).
```
  - new:
```
All items present; the info control shows additional condition information and closes. The who-it-is-for text matches the condition's CIF v7 Introduction (review wording — OQ-s1-26). Design 2026-11-06 shows no separate typical-symptoms block (OQ-PA-18).
```

## ECURA-161 (patient book)

### Q1. What is the final sub-category list per category?

**Answer:** Use Dr. Perez's list: 7 categories with named subcategories, plus Bridge Refills and Work & School Notes as separate services. "General Health" replaces the Requirements Summary's "Musculoskeletal & Joints". (Dr. Perez, Questions Sheet)

- **modify** TS-WEB-006 (patient / 01 Website Flow) column D
  - old:
```
Home page shows the configured category tiles: Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; Musculoskeletal & Joints
```
  - new:
```
Home page shows the configured category tiles: Women's Health; Men's Health; Skin, Hair & Nails; Mouth, Digestive & GI; Infections & Allergies; Travel & Prevention; General Health
```
- **modify** TS-WEB-006 (patient / 01 Website Flow) column G
  - old:
```
7 categories per AC (Musculoskeletal & Joints visibility TBD — OQ-s1-02)
```
  - new:
```
7 categories per AC (General Health replaces Musculoskeletal & Joints — Dr. Perez, Questions Sheet R42)
```
- **modify** TS-WEB-006 (patient / 01 Website Flow) column H
  - old:
```
Each configured category appears as a tile with its exact name; tile count matches the live catalogue (6 vs 7 per OQ-s1-02).
```
  - new:
```
Each configured category appears as a tile with its exact name; the 7 tiles match the live catalogue and there is no Musculoskeletal & Joints tile.
```
- **modify** TS-WEB-057 (patient / 01 Website Flow) column D
  - old:
```
Musculoskeletal & Joints is shown or hidden on the home page and in browse-all according to the confirmed decision
```
  - new:
```
General Health replaces Musculoskeletal & Joints on the home page and in browse-all
```
- **modify** TS-WEB-057 (patient / 01 Website Flow) column F
  - old:
```
1. List the category tiles on the home page
2. Open browse-all and look for Musculoskeletal & Joints conditions
3. Compare against the configured category list
```
  - new:
```
1. List the category tiles on the home page
2. Open browse-all and look for General Health and Musculoskeletal & Joints
3. Compare against the configured category list
```
- **modify** TS-WEB-057 (patient / 01 Website Flow) column G
  - old:
```
Category: Musculoskeletal & Joints
```
  - new:
```
Category: General Health (Anxiety & habits; Joints)
```
- **modify** TS-WEB-057 (patient / 01 Website Flow) column H
  - old:
```
The category appears or stays hidden per the confirmed decision, and the same rule applies to the tiles and to browse-all (AC names seven categories, design shows six, category marked "being finalised" — open).
```
  - new:
```
General Health appears with its sub-categories Anxiety & habits and Joints, and Musculoskeletal & Joints appears nowhere; the same rule applies to the tiles and to browse-all (Dr. Perez, Questions Sheet R42).
```
- **modify** TS-WEB-061 (patient / 01 Website Flow) column D
  - old:
```
New Visit shows Chronic Medication Refill as one condition category alongside the acute categories, not as a separate refill section
```
  - new:
```
Bridge Refills and Work & School Notes are listed under "Separate services", not as a condition category alongside the acute categories
```
- **modify** TS-WEB-061 (patient / 01 Website Flow) column F
  - old:
```
1. Select Get Treatment Now then New Visit
2. Scroll the whole list
3. Note where Chronic Medication Refill and its conditions appear
```
  - new:
```
1. Select Get Treatment Now then New Visit
2. Scroll the whole list
3. Note where the bridge refill conditions and Work & School Notes appear
```
- **modify** TS-WEB-061 (patient / 01 Website Flow) column H
  - old:
```
Chronic Medication Refill appears as a condition category within the condition list (no separate refill section); its chronic conditions are listed under that category and are not interleaved with acute conditions (E-1102-01).
```
  - new:
```
Bridge Refills (Hypertension, Hyperlipidemia, Hypothyroidism) and Work & School Notes appear under "Separate services", not inside any condition category, and are not interleaved with acute conditions (Dr. Perez, Questions Sheet R42; supersedes E-1102-01).
```
- **modify** TS-WEB-031 (patient / 01 Website Flow) column D
  - old:
```
Get Treatment Now shows two options — New Visit and Work or School Note — with no separate Prescription Refill option; chronic refills are reached through the Chronic Medication Refill category
```
  - new:
```
Get Treatment Now shows two options — New Visit and Work or School Note — with no separate Prescription Refill option; bridge refills are reached through Bridge Refills under "Separate services", not a condition category
```
- **modify** TS-WEB-031 (patient / 01 Website Flow) column F
  - old:
```
1. Select Get Treatment Now
2. Check the options shown
3. Open each option in turn
4. In New Visit, find the Chronic Medication Refill category
```
  - new:
```
1. Select Get Treatment Now
2. Check the options shown
3. Open each option in turn
4. In New Visit, find Bridge Refills under "Separate services"
```
- **modify** TS-WEB-031 (patient / 01 Website Flow) column H
  - old:
```
Two options are shown and there is no Prescription Refill option; New Visit lists the condition categories, including Chronic Medication Refill, which behaves like any other condition category; Work or School Note opens the standalone note visit (Dr. Perez email 2026-11-02, E-1102-01).
```
  - new:
```
Two options are shown and there is no Prescription Refill option; New Visit lists the condition categories, and Bridge Refills is listed under "Separate services" with Work & School Notes, not as a condition category; Work or School Note opens the standalone note visit (Dr. Perez, Questions Sheet R42; supersedes E-1102-01).
```
- **modify** TS-WEB-032 (patient / 01 Website Flow) column D
  - old:
```
The Chronic Medication Refill category lists Hypertension, Hyperlipidemia and Hypothyroidism, and each opens its refill visit like a condition
```
  - new:
```
Bridge Refills under "Separate services" lists Hypertension, Hyperlipidemia and Hypothyroidism, and each opens its refill visit like a condition
```
- **modify** TS-WEB-032 (patient / 01 Website Flow) column F
  - old:
```
1. Select Get Treatment Now → New Visit (or browse all conditions)
2. Open the Chronic Medication Refill category
3. Check the three conditions
4. Open each refill visit
```
  - new:
```
1. Select Get Treatment Now → New Visit (or browse all conditions)
2. Open Bridge Refills under "Separate services"
3. Check the three conditions
4. Open each refill visit
```
- **modify** TS-WEB-062 (patient / 01 Website Flow) column D
  - old:
```
The chronic refill category is named "Chronic Medication Refill" on the home page, in Get Treatment Now / the condition list and on the category heading
```
  - new:
```
Bridge refills are named "Bridge Refills" under "Separate services" on the home page, in Get Treatment Now / the condition list and on the section heading
```
- **modify** TS-WEB-062 (patient / 01 Website Flow) column G
  - old:
```
Home page, Get Treatment Now, refill section
```
  - new:
```
Home page, Get Treatment Now, Separate services section
```
- **modify** TS-WEB-062 (patient / 01 Website Flow) column H
  - old:
```
"Chronic Medication Refill" is used in all three places and "Prescription Refill" appears nowhere (E-1102-01; replaces the open rename, OQ-s1-19).
```
  - new:
```
"Bridge Refills" is shown under "Separate services" in all three places; no "Chronic Medication Refill" category and no "Prescription Refill" label appears (Dr. Perez, Questions Sheet R42; supersedes E-1102-01).
```
- **modify** TS-WEB-063 (patient / 01 Website Flow) column G
  - old:
```
Chips: All conditions, Women's Health, Men's Health, Skin, Hair & Nails, Mouth, Digestive & GI, Infections & Allergies, Travel & Prevention, Chronic Medication Refill
```
  - new:
```
Chips: All conditions, Women's Health, Men's Health, Skin, Hair & Nails, Mouth, Digestive & GI, Infections & Allergies, Travel & Prevention (no Chronic Medication Refill chip; Bridge Refills is a separate service)
```
- **modify** TS-PORTAL-061 (patient / 09 Visit Management) column H
  - old:
```
The same visit options as Get Treatment Now are shown (New visit, Work or school note), each stating the patient is charged only if approved; chronic refills start from the Chronic Medication Refill category in the condition list, and the portal has no separate refill section (E-1102-01).
```
  - new:
```
The same visit options as Get Treatment Now are shown (New visit, Work or school note), each stating the patient is charged only if approved; bridge refills start from Bridge Refills under "Separate services", not from a condition category, and the chooser has no separate refill option (Dr. Perez, Questions Sheet R42; supersedes E-1102-01).
```
- **add** TS-WEB-068 (patient / 01 Website Flow) after TS-WEB-041
  - A: TS-WEB-068
  - B: Category Page
  - C: Functional
  - D: Each category page lists exactly its confirmed sub-categories
  - E: Initial catalogue configured
  - F: 1. Open each category page ⏎ 2. List its sub-categories ⏎ 3. Compare with the confirmed list
  - G: Women's Health: Vaginal & urinary health; Birth control; Period care · Men's Health: Sexual health; Hair loss · Skin & Hair: Acne & redness; Fungal skin infections; Rashes & irritation; Cosmetic & aging; Scalp & sweating · Mouth, Digestion & GI: Mouth & lips; Stomach & digestion · Infections & Allergies: Infections; Lice & scabies; Allergies · Travel & Prevention: Travel; Prevention · General Health: Anxiety & habits; Joints
  - H: Each page shows exactly its listed sub-categories, with none missing or extra; Bridge Refills and Work & School Notes appear under "Separate services", not as a category or sub-category (Dr. Perez, Questions Sheet R42).
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-167 (patient book)

### Q1. What are the base supply options: 30, 60 or 90 days (Refill CIF), or 30 and 90 (design)?

**Answer:** 30, 60 or 90 days for all three conditions. For HTN the 90-day option shows only when a BMP image is uploaded. (Refill CIF; Dr. Perez email 28-Oct)

- **modify** TS-INTAKE-079 (patient / 04 Condition & Assessment) column G
  - old:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; Design offers "30-day supply" and "90-day supply" only; the Refill CIF offers 30, 60 and 90 days (OQ-PC-09)
```
  - new:
```
Daniel Okafor, DOB 1968-09-03, currently in Ohio, hypertension, lisinopril 10 mg once daily; options 30, 60 and 90 days (Refill CIF)
```
- **modify** TS-INTAKE-079 (patient / 04 Condition & Assessment) column H
  - old:
```
Supply is chosen and shown on the review step; the 90-day option is offered only when a BMP report is uploaded (E-1029-04). Whether 60 days is also offered is still open — OQ-s3-28.
```
  - new:
```
Supply is chosen and shown on the review step; 30, 60 and 90 days are offered, and on hypertension the 90-day option is offered only when a BMP report is uploaded (Refill CIF; Dr. Perez email 28-Oct).
```
- **add** TS-INTAKE-171 (patient / 04 Condition & Assessment) after TS-INTAKE-079
  - A: TS-INTAKE-171
  - B: Continuous use, symptoms & bridge terms
  - C: Functional
  - D: Hypothyroidism and hyperlipidemia refills offer 30, 60 and 90 days with no lab upload needed for 90 days
  - E: Refill at the supply step, no lab report uploaded
  - F: 1. Reach the supply step of a hypothyroidism refill ⏎ 2. Read and select each option ⏎ 3. Repeat on a hyperlipidemia refill
  - G: Laura Bennett, DOB 1979-06-14, currently in Ohio, laura.bennett@example.com, (614) 555-0193, hypothyroidism, levothyroxine 75 mcg once daily; Marcus Hill, DOB 1971-03-08, currently in Ohio, marcus.hill@example.com, hyperlipidemia, atorvastatin 20 mg once daily
  - H: Both refills offer 30, 60 and 90 days; 90 days can be chosen without any upload and the choice shows on the review step (Refill CIF; Dr. Perez email 28-Oct).
  - I: P1
  - J: Automatable
  - N: M1

## ECURA-168 (patient book)

### Q2. Does the fee shown change by visit type (the work/school note add-on amount is open)?

**Answer:** The visit fee is $39.99 for New Visit and Bridge Refill. When a work/school note is added, the add-on price (still open, ECURA-47 Q1) is added to the total shown. (Dr. Perez email 28-Oct; Questions Sheet R5)

- covered already: TS-INTAKE-107, TS-INTAKE-110, TS-FUL-050 — note add-on added to the total shown (note price still open, ECURA-47 Q1)
- **modify** TS-FUL-051 (patient / 06 Consent & Acknowledgments) column H
  - old:
```
The price matches the confirmed refill price ($49.99 vs. $39.99 — OQ-s4-28).
```
  - new:
```
The review screen shows $39.99, the same fee as a New Visit (Dr. Perez email 28-Oct; Questions Sheet R5).
```
- **modify** TS-CAT-038 (provider / 11 Condition Catalogue) column D
  - old:
```
Verify the refill visit price and the work/school note add-on price once confirmed
```
  - new:
```
Verify that the Bridge Refill price is $39.99 and the work/school note add-on price matches its configured value
```
- **modify** TS-CAT-038 (provider / 11 Condition Catalogue) column H
  - old:
```
1. The price matches the confirmed value ($49.99 vs $39.99 — OQ-w4-31)
```
  - new:
```
1. The Bridge Refill price is $39.99 on the editor and the website, the same as a New Visit
2. The work/school note add-on price matches its configured value (amount still open — ECURA-47 Q1)
```
- **modify** TS-VIS-051 (provider / 05 Visit Actions) column H
  - old:
```
1. The dialog shows $39.99
2. The card is charged $39.99
3. The receipt shows $39.99
4. The refill visit price is checked once confirmed (OQ-w2-01)
```
  - new:
```
1. The dialog shows $39.99
2. The card is charged $39.99
3. The receipt shows $39.99
4. A Bridge Refill visit is charged the same $39.99
```

## ECURA-208 (patient book)

### Q1. What is the patient 2FA method (SMS, email or app)? Is it set up at account activation (O5, A22)?

**Answer:** One-time code by email or SMS, per the patient's preference, valid 15 minutes. Set up at activation, right after the password. Same as ECURA-41 Q1 / ECURA-32 Q2.

- **modify** TS-AUTH-001 (patient / 02 Account & Identity) column H
  - old:
```
Sign-in page shows Email, Password and Forgot password; after the correct 2FA code the patient is signed in and lands on portal home (2FA method TBD — OQ-s2-03).
```
  - new:
```
Sign-in page shows Email, Password and Forgot password; a 6-digit code is sent by email or SMS, as the patient chose; after the correct code the patient is signed in and lands on portal home.
```
- **modify** TS-AUTH-009 (patient / 02 Account & Identity) column H
  - old:
```
Sign-in is not completed; no portal data is shown; the portal home redirects to sign-in or the 2FA step (2FA error text TBD — OQ-s2-03).
```
  - new:
```
Sign-in is not completed; "That code isn't right. Check your email and try again." shows; no portal data is shown and the portal home redirects to sign-in or the code step.
```
- **add** TS-AUTH-079 (patient / 02 Account & Identity) after TS-AUTH-009
  - A: TS-AUTH-079
  - B: Two-factor
  - C: Functional
  - D: A sign-in code works for 15 minutes; an expired code shows the expired message and a new code can be requested
  - E: Account activated with SMS chosen for codes; test clock can be set
  - F: 1. Sign in with email and password ⏎ 2. Enter the code at 14 minutes on one attempt and at 16 minutes on another ⏎ 3. Select resend and enter the new code
  - G: Maya Thornton, DOB 1991-04-12, currently in Ohio, mobile (614) 555-0142, maya.thornton@example.com; code by SMS
  - H: At 14 minutes the code signs her in; at 16 minutes "This code has expired. Request a new code." shows; the resent code signs her in and the expired one stays refused.
  - I: P1
  - J: Partially Automatable
  - N: M1
- **add** TS-AUTH-080 (patient / 02 Account & Identity) after TS-AUTH-079
  - A: TS-AUTH-080
  - B: Two-factor
  - C: Security
  - D: Five wrong sign-in codes lock the account for 15 minutes; four wrong then the correct code signs in
  - E: Account activated; code by email; test clock can be set
  - F: 1. Enter 4 wrong codes, then the correct code ⏎ 2. On a new sign-in, enter 5 wrong codes ⏎ 3. Enter the correct password and code at 14 minutes, then after 15 minutes
  - G: Jordan Ellis, DOB 1994-03-30, currently in Ohio, jordan.ellis@example.com, (614) 555-0157; wrong codes 000000–444444
  - H: After 4 wrong codes the correct code signs in; the 5th wrong code locks the account for 15 minutes; at 14 minutes sign-in is refused; after 15 minutes sign-in works.
  - I: P1
  - J: Partially Automatable
  - N: M1

### Q2. The Requirements Summary says patient 2FA is optional; this AC says mandatory. Please confirm mandatory.

**Answer:** Yes. Patient 2FA is mandatory, no toggle.

- covered already: TS-AUTH-011 — no setting turns 2FA off

### Q3. Are "Email or password is incorrect." and "Activate your account using the code we emailed you." approved by Dr. Perez?

**Answer:** Use "Email or password is incorrect." (same as ECURA-26 Q1). For an account not yet activated, show "Activate your account using the code we emailed you."

- covered already: TS-AUTH-003, TS-AUTH-004, TS-AUTH-005 — generic credential message and activate-your-account message

## ECURA-209 (patient book)

### Q1. Are the password rule and "Passwords don't match." approved by Dr. Perez?

**Answer:** Yes. Min 8 characters, 1 capital, 1 number, 1 symbol; "Passwords don't match." when the two entries differ. Same as ECURA-29 Q1.

- covered already: TS-AUTH-018, TS-AUTH-019 — password rule and "Passwords don't match." (max length still open — OQ-s2-01)

### Q2. Are the 60-minute link validity and "This link has expired. Request a new one." approved?

**Answer:** Yes. Reset link valid 60 minutes, single use; a new request invalidates earlier links; expired link shows "This link has expired. Request a new one." Same as ECURA-29 Q2.

- covered already: TS-AUTH-020, TS-AUTH-056 — 60-minute validity, expired text, new request invalidates earlier links
- **modify** TS-AUTH-021 (patient / 02 Account & Identity) column H
  - old:
```
The link cannot be used again; the password stays as set the first time (exact text/rule TBD — OQ-s2-06).
```
  - new:
```
The link cannot be used again and shows "This link has expired. Request a new one."; the password stays as set the first time.
```

### Q3. What is the exact confirmation message after a reset request?

**Answer:** "If an account exists for this email, we've sent a password reset link." Shown whether or not the account exists. Same as ECURA-29 Q3.

- **modify** TS-AUTH-015 (patient / 02 Account & Identity) column H
  - old:
```
Confirmation message shows (exact text/rule TBD — OQ-s2-05); a reset email with a link arrives.
```
  - new:
```
"If an account exists for this email, we've sent a password reset link." shows; a reset email with a link arrives.
```

## ECURA-211 (patient book)

### Q1. What happens when a new DOB makes the patient under 18? Must a DOB change update the eligibility result stored from the website (O4)?

**Answer:** DOB can be corrected only through Ecura support with ID verification. Age is recalculated from the verified DOB at each submission, and under 18 is a hard stop; the stored website eligibility result is not changed. (CIF v7)

- **modify** TS-AUTH-057 (patient / 02 Account & Identity) column D
  - old:
```
Changing the date of birth to one that makes the patient under 18 is handled by the confirmed rule
```
  - new:
```
Date of birth can be corrected only through Ecura support; a corrected date that makes the patient under 18 is a hard stop at the next submission
```
- **modify** TS-AUTH-057 (patient / 02 Account & Identity) column F
  - old:
```
1. Change the date of birth in Profile to an under-18 date
2. Save and read the response
3. Attempt to start a new visit
4. Check any open visit
```
  - new:
```
1. Look for a date-of-birth edit in Profile
2. Have Ecura support correct the DOB to an under-18 date after ID verification
3. Start a new visit and submit
4. Check the stored website eligibility result
```
- **modify** TS-AUTH-057 (patient / 02 Account & Identity) column H
  - old:
```
The change is refused, or accepted and the patient is blocked from further visits, per the confirmed rule; an under-18 patient is never left able to continue as an adult, and the stored eligibility result is kept consistent (open).
```
  - new:
```
Profile offers no DOB edit; at submission age is recalculated from the verified DOB and the visit gets the under-18 hard stop; the stored website eligibility result is unchanged (CIF v7).
```
- **modify** TS-AUTH-031 (patient / 02 Account & Identity) column D
  - old:
```
Changing date of birth (still 18+) marks the ID for re-verification on the next visit
```
  - new:
```
A date of birth corrected through Ecura support (still 18+) marks the ID for re-verification on the next visit
```
- **modify** TS-AUTH-031 (patient / 02 Account & Identity) column F
  - old:
```
1. Change DOB in Profile, save
2. Start a new visit and pass screening
3. Check the ID step
```
  - new:
```
1. Have Ecura support correct the DOB after ID verification
2. Start a new visit and pass screening
3. Check the ID step
```
- **modify** TS-AUTH-031 (patient / 02 Account & Identity) column H
  - old:
```
ID and selfie are asked again; Physician approval is blocked until Verified (under-18 DOB result — OQ-s2-10).
```
  - new:
```
ID and selfie are asked again; Physician approval is blocked until Verified.
```

### Q3. Can the patient edit sex assigned at birth?

**Answer:** No. Sex at birth comes from the verified profile; corrections only through Ecura support with ID verification. (CIF v7)

- **modify** TS-AUTH-058 (patient / 02 Account & Identity) column D
  - old:
```
Sex assigned at birth is editable or read-only in Profile according to the confirmed rule
```
  - new:
```
Sex assigned at birth is read-only in Profile
```
- **modify** TS-AUTH-058 (patient / 02 Account & Identity) column F
  - old:
```
1. Open Profile and locate sex assigned at birth
2. Attempt to change it and save
3. If changed, start a sex-specific condition visit
```
  - new:
```
1. Open Profile and locate sex assigned at birth
2. Attempt to change it on screen and save
3. Send a profile update request with the new value directly
```
- **modify** TS-AUTH-058 (patient / 02 Account & Identity) column H
  - old:
```
The field follows the confirmed rule: read-only, or editable with the sex-specific eligibility check re-applied on the next visit so a changed value cannot open a condition the patient is excluded from (open).
```
  - new:
```
The field is read-only with no edit control; the direct request is refused and the value stays Female; it can be corrected only through Ecura support with ID verification (CIF v7).
```

## ECURA-217 (patient book)

### Q1. Is a warning shown before the 2-hour timeout, and can the patient extend the session?

**Answer:** No warning. While the patient is active the refresh token keeps them signed in; an inactive patient is signed out when the access token expires. Same as ECURA-35 Q2.

- **modify** TS-AUTH-061 (patient / 02 Account & Identity) column D
  - old:
```
A warning before the idle timeout, and the option to stay signed in, behave as confirmed
```
  - new:
```
No warning is shown before the idle timeout; an active patient stays signed in and an inactive one is signed out when the access token expires
```
- **modify** TS-AUTH-061 (patient / 02 Account & Identity) column F
  - old:
```
1. Sign in and leave the session idle toward the timeout
2. Watch for a warning before the session ends
3. If offered, select the option to stay signed in and continue working
```
  - new:
```
1. Sign in and keep working across the access-token lifetime
2. On another sign-in, leave the session idle until the access token expires
3. Watch for any warning before the session ends
```
- **modify** TS-AUTH-061 (patient / 02 Account & Identity) column H
  - old:
```
A warning appears before the timeout if one is confirmed, and choosing to stay signed in keeps the session alive; if no warning is confirmed, the session simply ends without one (open).
```
  - new:
```
The active patient stays signed in (the refresh token renews the session); the idle patient is signed out at access-token expiry with no warning and no option to extend.
```

### Q2. Are answers in an unfinished visit kept when the session times out (EPIC-PORTAL-US-013)?

**Answer:** Yes. Answers in an unfinished visit are kept as a draft and restored after the next sign-in. Same as ECURA-35 Q3.

- **modify** TS-AUTH-062 (patient / 02 Account & Identity) column D
  - old:
```
Answers in an unfinished visit are kept or discarded on idle timeout according to the confirmed rule
```
  - new:
```
Answers in an unfinished visit are kept as a draft on idle timeout and restored after the next sign-in
```
- **modify** TS-AUTH-062 (patient / 02 Account & Identity) column H
  - old:
```
The unfinished visit behaves per the confirmed rule, and the patient is never silently returned to an empty questionnaire without being told (open).
```
  - new:
```
The unfinished visit opens with the three answers restored from the draft and the patient continues from where they stopped.
```

## ECURA-218 (patient book)

### Q1. Must the current password (or a 2FA code) be entered before changing the password?

**Answer:** Current password only; no 2FA code. Same as ECURA-38 Q2.

- **modify** TS-AUTH-059 (patient / 02 Account & Identity) column D
  - old:
```
Change password requires the current password or a two-factor code before the new password is accepted
```
  - new:
```
Change password requires the current password, and no two-factor code, before the new password is accepted
```
- **modify** TS-AUTH-059 (patient / 02 Account & Identity) column F
  - old:
```
1. Open Account > Sign-in & security and select Change password
2. Note whether the current password or a two-factor code is requested
3. Attempt to save a new password without supplying it
4. Supply it and save
```
  - new:
```
1. Open Account > Sign-in & security and select Change password
2. Note what is requested
3. Attempt to save a new password without the current password
4. Enter a wrong current password and save
5. Enter the correct current password and save
```
- **modify** TS-AUTH-059 (patient / 02 Account & Identity) column H
  - old:
```
The change is refused until the confirmed challenge is supplied, so an unattended signed-in screen cannot be used to take over the account; other open sessions are handled per the confirmed rule (open).
```
  - new:
```
Only the current password is requested (no two-factor code); the change is refused without it or with a wrong one, and accepted with the correct one.
```
- **modify** TS-AUTH-040 (patient / 02 Account & Identity) column H
  - old:
```
Old password is refused; new password plus 2FA signs in (current-password/2FA check before change — OQ-s2-11).
```
  - new:
```
Old password is refused; new password plus 2FA signs in (the change needed the current password only).
```

### Q2. Are other signed-in sessions ended after a password change?

**Answer:** Yes. All sessions are signed out, including the current one; the patient signs in again with the new password. Same as ECURA-38 Q3.

- **add** TS-AUTH-081 (patient / 02 Account & Identity) after TS-AUTH-042
  - A: TS-AUTH-081
  - B: Change password
  - C: Security
  - D: Changing the password signs out every session, including the current one
  - E: Patient signed in on a laptop and a phone
  - F: 1. On the laptop, change the password ⏎ 2. Check the laptop screen ⏎ 3. On the phone, open any portal page ⏎ 4. Sign in with the new password
  - G: Maya Thornton, DOB 1991-04-12, maya.thornton@example.com; old "Harbor#2026" → new "Juniper$4410"
  - H: The laptop is taken to sign-in straight after the change; the phone session also shows sign-in and no portal data; the new password plus 2FA signs in.
  - I: P1
  - J: Partially Automatable
  - N: M1

## ECURA-220 (patient book)

### Q1. Is the password rule (8+ chars, capital, number, symbol) approved by Dr. Perez?

**Answer:** Yes. Min 8 characters, 1 capital, 1 number, 1 symbol. Same as ECURA-29 Q1.

- covered already: TS-WEB-052, TS-WEB-053 — password rule on the activation password step

### Q2. Is 2FA set up at activation (O5, A22)?

**Answer:** Yes. The second factor (email or SMS code) is set up during activation, right after the password. Same as ECURA-32 Q2.

- **modify** TS-WEB-054 (patient / 02 Account & Identity) column D
  - old:
```
After the password is set the account becomes Active, the patient is signed in and the chosen condition's questionnaire opens
```
  - new:
```
After the password is set the patient sets up the second factor (email or SMS code), then the account becomes Active and the chosen condition's questionnaire opens
```
- **modify** TS-WEB-054 (patient / 02 Account & Identity) column F
  - old:
```
1. Set the password
2. Check sign-in state and page shown
3. Check the account status
```
  - new:
```
1. Set the password
2. Choose SMS for sign-in codes and enter the code sent
3. Check sign-in state and page shown
4. Check the account status
```
- **modify** TS-WEB-054 (patient / 02 Account & Identity) column H
  - old:
```
Account status Active; patient signed in; the UTI questionnaire opens without selecting the condition again (2FA set-up at activation — OQ-s2-03).
```
  - new:
```
The second-factor step follows the password step and offers email or SMS; after the code is entered the account is Active, the patient is signed in and the UTI questionnaire opens without selecting the condition again.
```

### Q3. Are the 6-digit code and "That code isn't right. Check your email and try again." approved?

**Answer:** Yes, a 6-digit code valid 15 minutes. Wrong code: "That code isn't right. Check your email and try again."; expired code: "This code has expired. Request a new code." 5 wrong tries lock for 15 minutes.

- covered already: TS-WEB-046, TS-WEB-047, TS-WEB-049 — 6-digit code, wrong-code text, 5 wrong → 15-minute lock
- **modify** TS-AUTH-073 (patient / 02 Account & Identity) column H
  - old:
```
Attempts are allowed up to the limit, and at the limit the account locks with a clear message. The correct code is refused while locked and works again after the lock period, so a code cannot be guessed by repeated tries.
```
  - new:
```
Each of the first 4 wrong codes shows "That code isn't right. Check your email and try again."; the 5th locks code entry for 15 minutes; the correct code is refused while locked and works after 15 minutes.
```

## ECURA-226 (patient book)

### Q1. Is the home address taken at account creation (story/SRS) or before payment after the visit is verified (2026-10-29 decision, EPIC-FUL-US-008)?

**Answer:** Address is collected before payment, after the visit is verified, not at account creation. (Dr. Perez, call 2026-10-29)

- **modify** TS-AUTH-063 (patient / 02 Account & Identity) column H
  - old:
```
The address is requested at the confirmed point and only once in the whole journey (story and SRS place it at account creation, the 2026-10-29 call places it before payment — open).
```
  - new:
```
No address is asked at eligibility or account creation; the address is requested once, after the visit is verified and before the card step, and is not asked again anywhere in the journey (Dr. Perez, call 2026-10-29).
```
- covered already: TS-FUL-019, TS-FUL-020 — address asked after the visit is verified and before the card step; not on eligibility, activation or portal entry

## ECURA-228 (patient book)

### Q1. Does a standalone work or school note visit ask for ID and selfie? The 10-29 call says yes; the client work-note HTML has no ID upload.

**Answer:** Yes. A standalone note visit still needs proof of identity (ID + selfie). (Dr. Perez, call 2026-10-29)

- **modify** TS-IDV-017 (patient / 02 Account & Identity) column D
  - old:
```
A standalone work or school note visit asks for ID and selfie according to the confirmed rule
```
  - new:
```
A standalone work or school note visit asks for ID and selfie
```
- **modify** TS-IDV-017 (patient / 02 Account & Identity) column H
  - old:
```
The ID step appears or is skipped per the confirmed rule and behaves the same on every note visit (2026-10-29 call requires identity verification, client note design has no ID upload — open).
```
  - new:
```
The ID and selfie step appears on every standalone note visit, as on a treatment visit (Dr. Perez, call 2026-10-29).
```

### Q2. Is the verification method final (ID + selfie), or may it change (A32)?

**Answer:** ID + selfie for now; Dr. Perez may change the method later, so it must be replaceable. (Dr. Perez, call 2026-10-26)

- covered already: TS-IDV-017 — ID + selfie is the current method; keeping it replaceable is a design requirement, no patient-visible behaviour to add

### Q3. What is the re-verification period: 2 years (EMR Dev Spec) or 12 months (SRS)?

**Answer:** 2 years: re-verification is required if more than 2 years have passed. The 12 months came from our SRS. (Dev Spec §6.5)

- **modify** TS-IDV-012 (patient / 02 Account & Identity) column H
  - old:
```
The ID step is skipped and the patient goes to pharmacy (period 2 years vs 12 months — OQ-s2-18).
```
  - new:
```
The ID step is skipped and the patient goes to pharmacy (re-verification period 2 years — EMR Dev Spec §6.5).
```
- **add** TS-IDV-026 (patient / 02 Account & Identity) after TS-IDV-012
  - A: TS-IDV-026
  - B: ID on file
  - C: Functional
  - D: Re-verification period boundary: an ID verified less than 2 years ago is reused; one verified more than 2 years ago brings the ID step back
  - E: Two patients with verified IDs on file
  - F: 1. Start a new visit for each patient ⏎ 2. Pass screening ⏎ 3. Check whether the ID step appears
  - G: Maya Thornton, DOB 1991-04-12, ID verified 1 year 364 days ago; Daniel Okafor, DOB 1968-09-03, ID verified 2 years 1 day ago
  - H: Maya Thornton skips the ID step and goes to pharmacy; Daniel Okafor is asked for the ID front, back and selfie again (EMR Dev Spec §6.5).
  - I: P2
  - J: Automatable
  - N: M3

## ECURA-242 (patient book)

### Q1. Is the pharmacy change self-service until approval (SRS/design), or a patient request that Dr. Perez honours before sending (2026-11-02 decision)?

**Answer:** After submission the patient asks by message and Dr. Perez changes the pharmacy before sending; no self-service change on a submitted visit. (Dr. Perez, call 2026-10-29)

- **modify** TS-FUL-014 (patient / 03 Location & Pharmacy) column D
  - old:
```
Before the prescription is sent, the patient changes the pharmacy on the open visit; the case and visit activity are updated
```
  - new:
```
After submission the patient cannot change the pharmacy and asks by message; the Physician changes it before sending
```
- **modify** TS-FUL-014 (patient / 03 Location & Pharmacy) column F
  - old:
```
1. Open the visit
2. Use the pharmacy change option
3. Choose a new pharmacy
4. Check the visit, the Physician's case and the visit activity
```
  - new:
```
1. Open the submitted visit and look for a pharmacy change option
2. Send a message asking for Riverside Pharmacy
3. As the Physician, change the pharmacy and send the prescription
4. Check the visit, the case and the visit activity
```
- **modify** TS-FUL-014 (patient / 03 Location & Pharmacy) column H
  - old:
```
New pharmacy replaces the old one on the visit and case; the change is logged in visit activity (self-service vs request — OQ-s2-23).
```
  - new:
```
No self-service pharmacy change is offered on the submitted visit; after the Physician changes it, Riverside Pharmacy shows on the visit and case, the prescription goes there, and the change is logged in visit activity (Dr. Perez, call 2026-10-29).
```

## ECURA-245 (patient book)

### Q1. What does "after the visit is verified" mean: screening pass or ID verification? What is the exact screen order (O3)?

**Answer:** "Verified" means the questionnaire was accepted at Submit (no red flag), not ID verification. Order: photos > ID > home address > pharmacy > card. (Dr. Perez email 28-Oct; CIF v7)

- **modify** TS-FUL-019 (patient / 03 Location & Pharmacy) column D
  - old:
```
First-visit patient is asked for the home address after the visit is verified and before the card step
```
  - new:
```
First-visit patient is asked for the home address after the questionnaire is accepted at Submit and after the ID step, before the pharmacy and card steps
```
- **modify** TS-FUL-019 (patient / 03 Location & Pharmacy) column H
  - old:
```
Home address is asked once, before the card step (exact position — OQ-s2-24).
```
  - new:
```
Home address is asked once, in the order photos → ID → home address → pharmacy → card (Dr. Perez email 28-Oct; CIF v7).
```
- **modify** TS-INTAKE-026 (patient / 04 Condition & Assessment) column H
  - old:
```
Acne: photos → ID → pharmacy → card. UTI: ID → pharmacy → card (no photo step). Exact order around address and consents TBD — OQ-s3-11.
```
  - new:
```
Acne: photos → ID → home address → pharmacy → card. UTI: ID → home address → pharmacy → card (no photo step). Placement of consents TBD — OQ-s3-11.
```

## ECURA-250 (patient book)

### Q1. The story allows exactly one option, but the CIF allows combinations for some conditions (Angular cheilitis, Facial Acne max 2, yeast oral + topical). Which rule applies per condition?

**Answer:** Per condition, as written in each CIF v7 treatment row. E.g. Angular cheilitis: one or a combination; Facial Acne: max 2 from different categories; UTI and most others: one. (CIF v7)

- **modify** TS-MED-014 (patient / 05 Medication Management) column H
  - old:
```
The selection limit matches the per-condition rule Dr. Perez confirms (single option vs. combination — OQ-s4-04).
```
  - new:
```
Facial Acne: two options from different categories can be selected, two from the same category cannot, and a third cannot be added; Angular cheilitis: one option or a combination can be selected (per-condition rule from each CIF v7 treatment row).
```

### Q3. Is the treatment-step acknowledgement wording ("I understand my physician may change the medication I selected…") approved?

**Answer:** Use the client wording: "I understand my clinician may adjust my treatment" (required). (CIF v7; Dr. Perez email 6-Nov)

- **modify** TS-MED-015 (patient / 05 Medication Management) column D
  - old:
```
The acknowledgement "I understand my physician may change the medication I selected, or decline to prescribe, if it is not clinically appropriate." is shown, and ticking it lets the patient continue
```
  - new:
```
The required acknowledgement "I understand my clinician may adjust my treatment" is shown, and ticking it lets the patient continue
```
- **modify** TS-MED-015 (patient / 05 Medication Management) column H
  - old:
```
The acknowledgement matches the stated wording (pending Dr. Perez confirmation — OQ-s4-05); continuing is allowed once it is ticked.
```
  - new:
```
The acknowledgement reads "I understand my clinician may adjust my treatment"; continuing is blocked until it is ticked and allowed once it is (CIF v7; Dr. Perez email 6-Nov).
```

## ECURA-251 (patient book)

### Q1. Who supplies and approves the medication information text for every option (Medication Master List v7)? Is it complete for all options?

**Answer:** Dr. Perez supplies it, and it is done for all 252 options. Rows marked "NEW — needs physician approval" are still under her review and may change. (Dr. Perez email 6-Nov)

- covered already: TS-MED-021 — panel text matches Medication Master List v7; "NEW — needs physician approval" rows may change

### Q2. Is the medication information panel shown for add-on therapies too?

**Answer:** Yes. Add-ons (e.g. fluconazole for BV) have their own Medication Information, shown on each option. (CIF v7; Dr. Perez email 6-Nov)

- **add** TS-MED-085 (patient / 05 Medication Management) after TS-MED-047
  - A: TS-MED-085
  - B: Additional Therapy
  - C: Functional
  - D: Each add-on option has its own Medication information panel, like a main option
  - E: Bacterial vaginosis with Fluconazole configured as an add-on; UTI with Pyridium configured as an add-on
  - F: 1. Open the bacterial vaginosis treatment step and choose "I'd like to choose my medication" ⏎ 2. Open the Medication information for the Fluconazole add-on ⏎ 3. Repeat for Pyridium on UTI
  - G: Priya Raman (synthetic), DOB 1990-03-14, female, currently in Ohio, priya.raman@example.com, (614) 555-0187 — bacterial vaginosis, then UTI
  - H: Each add-on shows its own Medication information: how to take it, common side effects, important precautions and when to stop and seek care, specific to that add-on (CIF v7; Dr. Perez email 6-Nov).
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-253 (patient book)

### Q2. Is the allergy prompt wording approved by Dr. Perez?

**Answer:** Use the CIF v7 wording: "Your profile lists these allergies: [list]. Is this still accurate?" (returning) and "If applicable, please provide allergies to medications:". (CIF v7)

- **modify** TS-INTAKE-011 (patient / 04 Condition & Assessment) column H
  - old:
```
Pre-filled values are shown with "(For returning patients: Please review and update your previously provided … information as needed.)"; the updated value is kept on the new visit.
```
  - new:
```
Allergies show "Your profile lists these allergies: penicillin. Is this still accurate?" (CIF v7); medications are pre-filled with "(For returning patients: Please review and update your previously provided … information as needed.)"; the updated value is kept on the new visit.
```
- **modify** TS-MED-035 (patient / 05 Medication Management) column H
  - old:
```
Nothing is pre-filled and the returning-patient sentence is not shown.
```
  - new:
```
Nothing is pre-filled, the returning-patient sentence is not shown, and the allergy question reads "If applicable, please provide allergies to medications:" (CIF v7).
```

## ECURA-259 (patient book)

### Q1. When an option is both hidden for medical safety and matches an allergy, is it hidden with no grey label (OQ-s4-17)?

**Answer:** Yes. Hide wins: the option is hidden and no reason is shown. Same as ECURA-83 Q1.

- **modify** TS-MED-042 (patient / 05 Medication Management) column H
  - old:
```
Allergy → option greyed with "Allergy on file"; pregnancy → option hidden; both on the same option → hidden; both on different options → one greyed and one hidden. The unavailable summary counts only greyed options (E-1106-02; "hidden wins" when both apply is inferred — confirm, OQ-s4-17).
```
  - new:
```
Allergy → option greyed with "Allergy on file"; pregnancy → option hidden; both on the same option → hidden with no reason shown; both on different options → one greyed and one hidden (CIF v7).
```

### Q2. Is the summary-line wording "2 options are unavailable based on your answers" approved (OQ-s4-13)?

**Answer:** No summary line. Hidden options are never explained to the patient; greyed options show their own label ("Allergy on file", "Caused side effects before"). (CIF v7; Dr. Perez email 6-Nov)

- **modify** TS-MED-038 (patient / 05 Medication Management) column D
  - old:
```
The summary line counts the unavailable options correctly for 0, 1 and several greyed options
```
  - new:
```
No summary line about unavailable options is shown, whether 0, 1 or several options are greyed; each greyed option shows its own label
```
- **modify** TS-MED-038 (patient / 05 Medication Management) column F
  - old:
```
1. With no allergy, check whether the summary line is shown
2. Declare one allergy that greys 1 option and check the line
3. Declare allergies that grey 2 options and check the line
```
  - new:
```
1. With no allergy, check the treatment step
2. Declare one allergy that greys 1 option and check again
3. Declare allergies that grey 2 options and check again
```
- **modify** TS-MED-038 (patient / 05 Medication Management) column H
  - old:
```
With 2 greyed options the line reads "2 options are unavailable based on your answers"; the count always equals the greyed options. Wording for 0 and 1 is TBD — OQ-s4-14.
```
  - new:
```
No "options are unavailable" line appears in any case; each greyed option shows its own label ("Allergy on file", "Caused side effects before") (CIF v7; Dr. Perez email 6-Nov).
```
- **modify** TS-MED-059 (patient / 05 Medication Management) column H
  - old:
```
Both nitrofurantoin forms are greyed, listed, not selectable and show a reason; the summary line counts both as unavailable.
```
  - new:
```
Both nitrofurantoin forms are greyed, listed, not selectable and each shows "Allergy on file"; no summary line is shown.
```
- **modify** TS-MED-039 (patient / 05 Medication Management) column H
  - old:
```
Pregnancy-unsafe options are hidden — not listed, not greyed and not counted in the unavailable summary; safe options can be selected. The per-condition rules are the HIDES rules in CIF v7 (E-1106-02).
```
  - new:
```
Pregnancy-unsafe options are hidden — not listed, not greyed and never explained; safe options can be selected. The per-condition rules are the HIDES rules in CIF v7 (E-1106-02).
```
- **modify** TS-MED-063 (patient / 05 Medication Management) column F
  - old:
```
1. Enter a current medication that interacts with one option and reach the treatment step
2. Repeat with a DOB outside the option's age rule
3. Repeat with the health condition that rules the option out
4. In each case read the option list and the unavailable summary
```
  - new:
```
1. Enter a current medication that interacts with one option and reach the treatment step
2. Repeat with a DOB outside the option's age rule
3. Repeat with the health condition that rules the option out
4. In each case read the option list
```
- **modify** TS-MED-063 (patient / 05 Medication Management) column H
  - old:
```
In each case the ruled-out option is not listed, is not counted in the unavailable summary and cannot be submitted through the request; other options stay selectable (E-1106-02).
```
  - new:
```
In each case the ruled-out option is not listed, is never explained and cannot be submitted through the request; other options stay selectable (E-1106-02).
```

## ECURA-260 (patient book)

### Q1. What is the maximum number of add-ons: one (Req Summary), as configured (SRS) or up to two prescriptions per visit (EMR Dev Spec)?

**Answer:** One optional add-on, only where the condition's CIF v7 defines one, so at most two prescriptions per visit, sent together as two prescriptions. (CIF v7; Dr. Perez email 6-Nov)

- **modify** TS-MED-052 (patient / 05 Medication Management) column D
  - old:
```
Selecting more add-ons than the confirmed maximum is prevented
```
  - new:
```
At most one add-on can be selected, and only on a condition whose CIF v7 defines one
```
- **modify** TS-MED-052 (patient / 05 Medication Management) column E
  - old:
```
A condition with two or more add-ons configured
```
  - new:
```
UTI (CIF v7 defines the Pyridium add-on); a condition with no add-on in CIF v7
```
- **modify** TS-MED-052 (patient / 05 Medication Management) column F
  - old:
```
1. Select one add-on
2. Select a second add-on
3. Check the selection state
```
  - new:
```
1. Select the add-on
2. Try to select a second add-on
3. Start a visit for the condition with no add-on and look for one
```
- **modify** TS-MED-052 (patient / 05 Medication Management) column H
  - old:
```
The number of add-ons is limited to the confirmed maximum (1 vs. as configured vs. 2 prescriptions per visit — OQ-s4-20).
```
  - new:
```
One add-on can be selected and no second one; the condition with no CIF add-on offers none; a visit carries at most two prescriptions, sent together (CIF v7; Dr. Perez email 6-Nov).
```

## ECURA-263 (patient book)

### Q1. What is the message wording and recommended level of care? Does the CIF v7 referral-urgency column apply (E-1106-11)?

**Answer:** "No safe medication option available. Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in person care or contact your primary care physician." Level of care is the CIF's per-condition value (e.g. Birth Control: PCP (OB/midwife)); PCP where none is set. (CIF v7)

- **modify** TS-MED-053 (patient / 05 Medication Management) column H
  - old:
```
A message says the condition cannot be treated online and advises what care to seek. No ID, pharmacy or card step is shown (wording TBD — OQ-s4-21).
```
  - new:
```
"No safe medication option available. Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in person care or contact your primary care physician." shows with the condition's CIF level of care (PCP where none is set). No ID, pharmacy or card step is shown (CIF v7).
```

## ECURA-276 (patient book)

### Q2. Which answers are emergency-level per condition?

**Answer:** The answers whose CIF v7 Referral Urgency is "ER" (Go to the emergency room now). Rows with no urgency: see ECURA-311 Q2. (CIF v7)

- **modify** TS-INTAKE-018 (patient / 04 Condition & Assessment) column E
  - old:
```
Mid-form emergency screen is kept (OQ-s3-08); condition with a configured emergency-level answer
```
  - new:
```
Mid-form emergency screen is kept (OQ-s3-08); condition with an answer whose CIF v7 Referral Urgency is "ER"
```

### Q3. Does the visit end at the emergency screen, or does the patient still reach the In-Person Care Recommendation at Emergency level?

**Answer:** After submission the patient gets the In-Person Care Recommendation at Emergency level (immediate emergency evaluation, incl. calling 911). Shown immediately, downloadable as PDF, no charge. (Dr. Perez, Questions Sheet)

- **modify** TS-INTAKE-021 (patient / 04 Condition & Assessment) column H
  - old:
```
The patient stays on the emergency screen / ended state; the questionnaire never resumes. (Whether the In-Person Care Recommendation follows is TBD — OQ-s3-10.)
```
  - new:
```
The patient stays on the emergency screen / ended state; the questionnaire never resumes. The patient then gets the In-Person Care Recommendation at Emergency level (immediate emergency evaluation, including calling 911), shown immediately, downloadable as a PDF and with no charge (Dr. Perez, Questions Sheet R33).
```
- covered already: TS-REF-038, TS-INTAKE-022 — Emergency-level wording incl. 911; no charge after an emergency screen

## ECURA-278 (patient book)

### Q1. What happens on "No" to "diagnosed by a licensed physician": hard stop (prototype), silent red flag (SRS) or red flag with referral at submit (10-26)?

**Answer:** Red flag: the patient finishes the form; at Submit they get the In-Person Care Recommendation, the visit is saved and flagged, and is not charged. Same as ECURA-311 Q1.

- **modify** TS-INTAKE-041 (patient / 04 Condition & Assessment) column D
  - old:
```
Answering "No" to the diagnosis question follows the decided rule (hard stop, silent red flag, or referral at submit)
```
  - new:
```
Answering "No" to the diagnosis question is a red flag: the patient finishes the form and gets the In-Person Care Recommendation at submit
```
- **modify** TS-INTAKE-041 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Answer "No" to the diagnosis question
2. Continue as far as allowed
3. Submit if possible
4. If a stop screen appears, check its controls ("Return to conditions", "Change my answer")
```
  - new:
```
1. Answer "No" to the diagnosis question
2. Answer the remaining questions
3. Submit
4. As the Physician, open the dashboard
```
- **modify** TS-INTAKE-041 (patient / 04 Condition & Assessment) column H
  - old:
```
Behaviour TBD — OQ-s3-17; record the observed outcome. In every case the patient is not charged and gets no prescription without Physician review. (Design currently stops immediately with "In-person visit required — A new hypertension diagnosis requires a physical exam…" and offers "Change my answer"; the decided rule governs — OQ-PC-04.)
```
  - new:
```
No stop screen or "Change my answer" appears mid-form; at Submit the In-Person Care Recommendation is shown; the visit is saved and flagged for the Physician and nothing is charged.
```

### Q2. Do dropdowns replace the Refill CIF free text for medication name and dose?

**Answer:** Yes. The patient picks medication, dose and frequency from dropdowns. (Dr. Perez, call 2026-10-26)

- **modify** TS-INTAKE-042 (patient / 04 Condition & Assessment) column H
  - old:
```
Each medication shows only its own doses; no free typing of medication or dose. (Dropdowns replacing CIF free text — OQ-s3-18.)
```
  - new:
```
Each medication shows only its own doses; no free typing of medication or dose. (Dropdowns replace the Refill CIF free text — Dr. Perez, call 2026-10-26.)
```

## ECURA-285 (patient book)

### Q2. Is a lab report upload required, optional, or only for the HTN BMP (BMP upload unlocks a 90-day supply)?

**Answer:** Optional. For HTN, uploading a BMP image unlocks the 90-day supply. (Dr. Perez email 28-Oct)

- covered already: TS-INTAKE-134, TS-INTAKE-079 — lab upload optional; HTN BMP unlocks 90-day supply

### Q3. When labs are overdue, is "one refill cycle" (lipids) / "one final refill cycle" (TSH) a physician judgement only, or does the system limit the supply?

**Answer:** Physician judgement: the physician may approve one (final) refill cycle with a recommendation to get labs. No system limit stated. (Refill CIF)

- **add** TS-INTAKE-172 (patient / 04 Condition & Assessment) after TS-INTAKE-063
  - A: TS-INTAKE-172
  - B: Readings & labs
  - C: Functional
  - D: Overdue labs do not cap the refill supply: the Physician decides whether to approve one (final) refill cycle with a recommendation to get labs
  - E: HLD refill with the last lipid panel 14 months ago; hypothyroidism refill with the last TSH 14 months ago
  - F: 1. Submit each refill ⏎ 2. As Physician, open each visit and check the supply options ⏎ 3. Approve one refill cycle with a recommendation to get labs
  - G: Priya Raman, DOB 1975-02-17, currently in Georgia, hyperlipidemia, atorvastatin 20 mg once daily; Laura Mendez, DOB 1982-06-25, currently in Colorado, hypothyroidism, levothyroxine 75 mcg once daily
  - H: Both visits are flagged overdue but not blocked; the system applies no supply limit because of the overdue labs; the Physician can approve one refill cycle (lipids) or one final refill cycle (TSH) with a recommendation to get labs (Refill CIF).
  - I: P2
  - J: Manual
  - N: M1

## ECURA-293 (patient book)

### Q1. Which conditions have a recurrence threshold, and what is it? The CIF has only soft flags (yeast 4+, UTI 3+); the yeast prototype makes 4+ a red flag.

**Answer:** Per CIF v7, as flags not hard stops: BV 3rd visit/12 mo > Red; yeast 2 or more previous episodes/12 mo > Red (1 > Yellow); cold sores 3rd/12 mo > Yellow; gout 2nd/12 mo > Yellow; menstrual cramps 3rd/6 mo > Yellow; UTI "3 or more UTIs" > Red. Editable per condition. Same as ECURA-56 Q2.

- **modify** TS-RET-009 (patient / 04 Condition & Assessment) column E
  - old:
```
Threshold configured for UTI at 3 per 12 months (test value; real thresholds TBD)
```
  - new:
```
UTI recurrence flag: "3 or more UTIs" in 12 months → Red (CIF v7); recurrence values are editable per condition
```
- **add** TS-RET-021 (patient / 04 Condition & Assessment) after TS-RET-009
  - A: TS-RET-021
  - B: Recurrence & return visits
  - C: Functional
  - D: A Yellow recurrence flag lets the visit continue and only marks it for the Physician
  - E: Cold sores: 3rd visit in 12 months → Yellow (CIF v7); patient has 2 Ecura cold sores visits in the past 12 months
  - F: 1. Start a cold sores visit ⏎ 2. Answer every question and submit ⏎ 3. Continue through the remaining steps ⏎ 4. As the Physician, open the case
  - G: Rachel Kim, DOB 1990-05-27, sex at birth Female, currently in Ohio, rachel.kim@example.com, (614) 555-0178; 2 Ecura cold sores visits in the past 12 months
  - H: The patient sees no recurrence message and continues to photos, ID, pharmacy and card; the case reaches the queue with a yellow recurrence flag; the visit is not stopped (CIF v7).
  - I: P2
  - J: Partially Automatable
  - N: M1

### Q2. Is the count taken from Ecura's own prior visits or from the patient's answer to the CIF frequency question?

**Answer:** Both. Ecura's own visit record sets the minimum and the patient's answer is used on top of it (e.g. yeast: Ecura visits in past 12 months are the minimum). (CIF v7)

- **modify** TS-RET-009 (patient / 04 Condition & Assessment) column H
  - old:
```
2 → proceeds; at threshold → recurrence explanation and in-person referral. Count source (Ecura visits vs patient answer) TBD — OQ-s3-32.
```
  - new:
```
2 → proceeds; at threshold → recurrence explanation and in-person referral. Ecura's own prior visits set the minimum count and the patient's frequency answer is used on top of it (CIF v7).
```
- **modify** TS-RET-020 (patient / 04 Condition & Assessment) column D
  - old:
```
The recurrence count is taken from Ecura's prior visit records or from the patient's frequency answer, per the confirmed rule
```
  - new:
```
The recurrence count uses Ecura's prior visits as the minimum and the patient's frequency answer on top of it
```
- **modify** TS-RET-020 (patient / 04 Condition & Assessment) column H
  - old:
```
The redirect follows the confirmed source and is consistent regardless of what the patient types, so the limit cannot be avoided by understating frequency (Requirements Summary says prior visit count, CIF asks a frequency question — open).
```
  - new:
```
An understated answer still counts at least the three Ecura visits, so the redirect is the same as for three prior visits; a higher answer is used when it exceeds the Ecura count; the limit cannot be avoided by understating frequency (CIF v7).
```

### Q3. Does the check run when the visit starts or at submit?

**Answer:** At submission. (CIF v7)

- **add** TS-RET-022 (patient / 04 Condition & Assessment) after TS-RET-020
  - A: TS-RET-022
  - B: Recurrence & return visits
  - C: Functional
  - D: The recurrence check runs at submission, not when the visit starts
  - E: Recurrence threshold configured for UTI (test value: 3 visits in 12 months); patient already at the threshold
  - F: 1. Start a UTI visit ⏎ 2. Answer every question to the end ⏎ 3. Submit
  - G: Maya Thornton, DOB 1991-04-12, sex at birth Female, currently in Ohio, maya.thornton@example.com, (614) 555-0142; 3 Ecura UTI visits in the past 12 months
  - H: The visit starts and the questionnaire runs with no recurrence message; the recurrence explanation and in-person referral appear only after Submit, and no charge is made (CIF v7).
  - I: P2
  - J: Partially Automatable
  - N: M1

## ECURA-302 (patient book)

### Q1. The PRD lists lice, scabies, shingles and nail fungus as photo conditions, but their CIFs have no photo question. Do they need photos?

**Answer:** No. Their CIF v7 sections have no photo question. (CIF v7)

- **add** TS-INTAKE-173 (patient / 04 Condition & Assessment) after TS-INTAKE-026
  - A: TS-INTAKE-173
  - B: Condition photos
  - C: Functional
  - D: Head lice, scabies, shingles and nail fungus visits have no photo step
  - E: Activated patient signed in; each condition published from CIF v7
  - F: 1. Complete and submit a visit for each condition ⏎ 2. Note the steps shown after Submit
  - G: Olivia Grant, DOB 1987-09-15, sex at birth Female, currently in Ohio, olivia.grant@example.com, (614) 555-0121
  - H: For all four conditions the steps after Submit go straight to ID, home address, pharmacy and card; no photo is asked for (CIF v7).
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-303 (patient book)

### Q1. Is ID + selfie required for a standalone note visit? The 10-29 call says yes; the prototype has none; the SRS skips it "unless configured".

**Answer:** Yes. Standalone note patients still prove their identity (ID + selfie). Same as ECURA-228 Q1. (Dr. Perez, call 2026-10-29)

- **modify** TS-INTAKE-097 (patient / 04 Condition & Assessment) column H
  - old:
```
Whether ID + selfie is requested is TBD — OQ-s3-41; record observed flow.
```
  - new:
```
ID and selfie are requested on the standalone note visit (Dr. Perez, call 2026-10-29).
```

### Q2. Dr. Perez said no proof of illness is required. Is the condition + two-symptom questionnaire from the client HTML still required?

**Answer:** Yes. No documents are needed; the note is generated from the patient's answers. The clinical format prints the selected condition and at least 2 symptoms. (Work/School Note Template Fields; Dr. Perez email 2-Nov)

- covered already: TS-INTAKE-085, TS-INTAKE-138, TS-INTAKE-092, TS-INTAKE-124 — condition + at-least-2-symptom questions kept; Clinical note prints condition and symptoms
- **add** TS-INTAKE-174 (patient / 04 Condition & Assessment) after TS-INTAKE-138
  - A: TS-INTAKE-174
  - B: Standalone note visit
  - C: Functional
  - D: The note request asks for no proof-of-illness document; the note is generated from the patient's answers
  - E: Activated patient signed in to the Patient Portal; standalone Work or School Note started
  - F: 1. Go through every step of the note request ⏎ 2. Look for any upload or document request ⏎ 3. Submit, approve as Physician with the Clinical format and open the PDF
  - G: Jordan Ellis, DOB 1994-03-30, currently in Ohio, employer "Lakeview Logistics"; condition "Influenza-like illness"; symptoms Fever, Fatigue
  - H: No step asks for a document, photo or other proof of illness; the issued Clinical note prints the selected condition and the 2 symptoms from the answers (Work/School Note Template Fields; Dr. Perez email 2-Nov).
  - I: P2
  - J: Partially Automatable
  - N: M2

## ECURA-311 (patient book)

### Q1. Confirm that the Requirements Summary rule (red-flag patient "told the visit is under review", physician releases the rejection) is replaced by an automatic decline at submit.

**Answer:** Yes. At Submit a red-flag patient goes straight to the referral screen; the visit is saved and flagged on the physician dashboard, and the patient is not charged. (Dr. Perez, Questions Sheet)

- **modify** TS-REF-009 (patient / 04 Condition & Assessment) column F
  - old:
```
1. Submit
2. Note the time to the next screen
```
  - new:
```
1. Submit
2. Note the time to the next screen
3. As the Physician, open the dashboard and find the visit
```
- **modify** TS-REF-009 (patient / 04 Condition & Assessment) column H
  - old:
```
Recommendation displayed straight after submit (no "under review" state). (Requirements Summary rule replaced — OQ-s3-37.)
```
  - new:
```
Recommendation displayed straight after submit (no "under review" state); the visit is saved and flagged on the Physician dashboard, and no charge is made (Requirements Summary rule replaced — Dr. Perez, Questions Sheet R40).
```

### Q3. Confirm that non-urgent red flags use the PCP level, not Urgent Care.

**Answer:** Yes. PCP is its own level (see your PCP within 1–2 weeks); non-urgent exclusions must not auto-generate an urgent-care referral. (CIF v7; Dr. Perez, Questions Sheet)

- covered already: TS-REF-014, TS-REF-049 — PCP level "see your primary care provider within 1–2 weeks"; Redirect never outranks PCP

## ECURA-315 (patient book)

### Q1. What is the exact notice wording (11-02 demo text approved "just like that")?

**Answer:** "You are starting this visit outside our review hours (7am-1am ET). You can complete it now; a physician will review it when we open at 7am ET." (Dr. Perez, call 2026-11-02; hours from her email 28-Oct)

- **modify** TS-INTAKE-031 (patient / 04 Condition & Assessment) column H
  - old:
```
Notice states the visit is started outside review hours and gives the review time (exact text TBD — OQ-s3-13).
```
  - new:
```
Notice reads "You are starting this visit outside our review hours (7am-1am ET). You can complete it now; a physician will review it when we open at 7am ET." (Dr. Perez, call 2026-11-02).
```
- **modify** TS-INTAKE-032 (patient / 04 Condition & Assessment) column E
  - old:
```
Review hours set to 7:00 am–1:00 am ET (test value; real hours TBD)
```
  - new:
```
Review hours 7:00 am–1:00 am ET, 7 days a week (Dr. Perez email 28-Oct)
```
- **modify** TS-INTAKE-032 (patient / 04 Condition & Assessment) column H
  - old:
```
6:59 → notice; 7:00 and 7:01 → none; 12:59 → none; 1:01 → notice; whether 1:00 is inside hours is TBD — OQ-s3-14.
```
  - new:
```
6:59 → notice; 7:00 and 7:01 → none; 12:59 → none; 1:00 and 1:01 → notice (7:00 am is inside hours, 1:00 am is outside).
```

## ECURA-323 (patient book)

### Q1. What are the supply options: 30/60/90 days for all three conditions (Refill CIF), or 30 days with 90 only after a BMP upload (SRS Open Issue 6)?

**Answer:** 30, 60 or 90 days for all three conditions; for HTN the 90-day option needs a BMP upload. Same as ECURA-167 Q1. (Refill CIF; Dr. Perez email 28-Oct)

- covered already: TS-INTAKE-079 — 30/60/90 days, HTN 90-day needs BMP (modified under ECURA-167)

### Q2. Are the SRS bridge acknowledgement wording and the two-per-12-months acknowledgement approved?

**Answer:** Use the client wording: "I understand this is a refill service and not a substitute for routine in-person monitoring of my blood pressure" and "This visit counts toward your hypertension refill limit." (Refill CIF; client HTN prototype)

- **add** TS-INTAKE-175 (patient / 04 Condition & Assessment) after TS-INTAKE-081
  - A: TS-INTAKE-175
  - B: Continuous use, symptoms & bridge terms
  - C: Functional
  - D: Hypertension refill shows the client acknowledgement wording and the refill-limit notice before submit
  - E: Hypertension refill at the confirmation step
  - F: 1. Read the acknowledgement and the limit notice ⏎ 2. Try to continue without ticking the acknowledgement ⏎ 3. Tick it and continue
  - G: Daniel Okafor, DOB 1968-09-03, currently in Ohio, daniel.okafor@example.com, (614) 555-0136, hypertension, lisinopril 10 mg once daily
  - H: The acknowledgement reads "I understand this is a refill service and not a substitute for routine in-person monitoring of my blood pressure" and the notice reads "This visit counts toward your hypertension refill limit."; the patient continues only after ticking it (Refill CIF; client HTN prototype).
  - I: P2
  - J: Automatable
  - N: M1

## ECURA-329 (patient book)

### Q2. Is the SRS acknowledgement checkbox ("Please confirm you understand these limits.") needed?

**Answer:** Yes, a required confirmation: "Ecura Health work and school notes are subject to the following limits per patient. Please confirm your usage before proceeding." (client work-note prototype)

- **modify** TS-INTAKE-139 (patient / 04 Condition & Assessment) column D
  - old:
```
Note limits step: Continue requires ticking the limits and excluded-uses acknowledgement (if the acknowledgement is kept)
```
  - new:
```
Note limits step: Continue requires the usage confirmation
```
- **modify** TS-INTAKE-139 (patient / 04 Condition & Assessment) column G
  - old:
```
Acknowledgement: "I understand these limits, and that this note is not for FMLA, workers’ compensation, disability, legal or insurance documentation."
```
  - new:
```
Confirmation: "Ecura Health work and school notes are subject to the following limits per patient. Please confirm your usage before proceeding."
```
- **modify** TS-INTAKE-139 (patient / 04 Condition & Assessment) column H
  - old:
```
The patient cannot continue until the acknowledgement is ticked; after ticking, the note-type step opens. Applies only if the acknowledgement is confirmed (AC-EPIC-INTAKE-US-017.2 item 2).
```
  - new:
```
The patient cannot continue until the confirmation is ticked; after ticking, the note-type step opens (client work-note prototype).
```

## ECURA-330 (patient book)

### Q1. Does the note appear on the same visit and not as a separate record (A2)?

**Answer:** Yes. The add-on note is part of the same visit, not a separate visit. (Dr. Perez, call 2026-10-29)

- **modify** TS-INTAKE-112 (patient / 04 Condition & Assessment) column H
  - old:
```
One visit shows prescription + pharmacy and the note; PDF downloads (same record vs separate — OQ-s3-49).
```
  - new:
```
One visit shows prescription + pharmacy and the note; the note is part of the same visit, not a separate visit; the PDF downloads (Dr. Perez, call 2026-10-29).
```
