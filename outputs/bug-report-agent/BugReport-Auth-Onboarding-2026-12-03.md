# Bug Reports: Provider Onboarding & Password (2026-12-03)

**Reported by**: Catcher (Bug Reporter) for Tushar Bhadane, QA
**Date**: 2026-12-03
**Source**: Scenario Runner, tab "14 Provider Onboarding" (`outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/failed-scenarios.md`). Failed scenarios TS-AUT-009, TS-AUT-051, TS-AUT-015 and TS-AUT-052 come down to **3 bugs**:

| Bug | Summary | Scenarios | Story |
|---|---|---|---|
| BUG-AUTH-002 | Set Password \|\| Account becomes Active without second-factor setup during invitation activation | TS-AUT-051, TS-AUT-009 (point 3) | ECURA-32 (related ECURA-41) |
| BUG-AUTH-003 | Change Password \|\| User sessions are not signed out after a password change | TS-AUT-015, TS-AUT-052 | ECURA-38 |
| BUG-AUTH-004 | Invitation Email \|\| Email does not name the inviter or role and says the link expires in 7 days instead of 24 hours | TS-AUT-009 (point 1) | ECURA-32 |

---

# [BUG-AUTH-002] Set Password || Account becomes Active without second-factor setup during invitation activation

## Bug Details

| Field | Value |
|-------|-------|
| **Classification** | CONFIRMED_APPLICATION_BUG |
| **Reproduction** | REPRODUCED: 4 of 4 invitations on QA, 2026-12-03 13:47–13:55 UTC (2 Staff, 2 Physician) |
| **Severity** | S2 (Major): the activation step that sets up the second factor and the code channel (email/SMS) is missing, and the account is Active before it. Sign-in still asks for an emailed code, so the second factor is not bypassed |
| **Priority** | P2 (High) |
| **Type** | Functional / Security |
| **Sprint** | ECURA Sprint 1 |
| **Linked User Story** | ECURA-32 (set password from invitation); related ECURA-41 (second factor) |
| **Acceptance Criterion** | ECURA-32 AC-EPIC-AUTH-US-004.2 #3: "The second factor is set up during activation, right after the password is set; the account becomes Active only after both. The user chooses to receive codes by email or SMS." |
| **Duplicate Check** | NEW_FINDING. Jira ECURA bugs searched (password / invitation / invite / reset / second factor / sign out): only ECURA-491 (refresh token), unrelated |
| **Portal / Module** | Provider Portal / Auth: accept invitation |
| **Environment** | QA (`https://provider.qa.ecurahealth.com`) |
| **Browser** | Chromium (Playwright), Windows 11 |

## Summary

After an invited user sets a password from the invitation link, the app goes straight to **Sign in** ("Password set. Sign in to continue.") and Team & access shows the user as **Active**. No second-factor setup screen appears, and the user is never asked to choose email or SMS for codes.

## Steps to Reproduce

1. Sign in as the Super Admin and open Configuration → Team & access.
2. Select **Add user**, choose Provider (or Staff), fill in the details and select **Send invite**.
3. Open the invitation email and select the Set password link.
4. Enter and confirm a valid password, then select **Continue**.
5. Look at the next screen.
6. As the Super Admin, check the user's Status in Team & access.

## Expected Result

- After the password is set, a second-factor setup step opens, where the user chooses email or SMS and confirms a code.
- The account stays **Invited** until the second factor is set up, then becomes **Active**.

## Actual Result

- The next screen is **Sign in** with the toast "Password set. Sign in to continue."; no second-factor setup is shown.
- Team & access shows the user as **Active** right after the password is set.
- The code channel is never chosen; every invited user gets `contactChannel: EMAIL`.

## Technical Analysis (from codebase)

- `backend/src/main/java/com/ecura/module/team/TeamService.java` `acceptInvitation()` (~line 303, `qa` @ 20eb76c): uses the invite token, creates the Keycloak login, then `user.setStatus(UserStatus.ACTIVE)` in one step. Its Javadoc says "Next step: sign in (with the 2FA code)". There is no second-factor enrolment step.
- **Root cause confidence**: CONFIRMED (the code matches the observed behaviour).

## Evidence

- Screenshot: `outputs/bug-report-agent/screenshots/BUG-AUTH-002.png` (Sign in page with the "Password set. Sign in to continue." toast right after Continue).
- Scenario Runner results: TS-AUT-051 (Physician Rosa Delgado: next screen "Sign in", Team & access "Active") and TS-AUT-009 (Physician Priya Nair: Invited before, Active right after the password).

## Suggested Fix

- After `acceptInvitation`, keep the user **Invited** (or "pending 2FA") and send the provider portal to a second-factor setup step: choose email or SMS, send a code, verify it. Set ACTIVE only after the code is verified.
- Frontend: after a successful set-password, route to the setup step instead of `/sign-in`.

---

# [BUG-AUTH-003] Change Password || User sessions are not signed out after a password change

## Bug Details

| Field | Value |
|-------|-------|
| **Classification** | CONFIRMED_APPLICATION_BUG |
| **Reproduction** | REPRODUCED: 3 password changes on QA, 2026-12-03 13:59, 14:02 (Staff, two browsers) and 14:05 UTC (Physician) |
| **Severity** | S2 (Major): after a password change, sessions opened with the old password stay usable, so someone who knew the old password keeps access |
| **Priority** | P2 (High) |
| **Type** | Security / Functional |
| **Sprint** | ECURA Sprint 1 |
| **Linked User Story** | ECURA-38 (change password) |
| **Acceptance Criterion** | ECURA-38 AC-EPIC-AUTH-US-012.1 #7: "After a successful change, all sessions of the user are signed out, including the current one; the user signs in again with the new password." |
| **Duplicate Check** | RELATED_BUT_DISTINCT: ECURA-491 (refresh token still accepted after rotation) is about token rotation, not password change. No other bug found |
| **Portal / Module** | Provider Portal / Account → Sign-in & security → Change password |
| **Environment** | QA (`https://provider.qa.ecurahealth.com`) |
| **Browser** | Chromium (Playwright), two separate browser contexts, Windows 11 |

## Summary

Changing the password shows "Password changed", but neither the current session nor any other session of the user is signed out. The user stays in the portal, and a second browser signed in with the old password can still open Patients.

## Steps to Reproduce

1. Sign in as a Provider or Staff user in browser A and in browser B (separate sessions).
2. In browser A, open the account menu → **Account** → **Sign-in & security** → **Change password**.
3. Enter the current password and a new valid password twice, then select **Update password**.
4. Look at browser A.
5. In browser B, open **Patients**.

## Expected Result

- Browser A is signed out right after the change and shows the sign-in page.
- Browser B is signed out too: opening any page shows the sign-in page and no patient data.
- The user signs in again with the new password and the code.

## Actual Result

- Browser A shows the toast "Password changed" and stays on `/account`, still signed in.
- Browser B still opens `/patients` with the portal menu, still signed in.
- (Correct) The old password is refused at sign-in and the new password reaches the code step.

## Technical Analysis (from codebase)

- `backend/src/main/java/com/ecura/module/auth/PasswordService.java` `changePassword()` (~line 94, `qa` @ 20eb76c), Javadoc: "Other sessions stay signed in (assumption)." After the current password is checked it only logs out its own check session (`keycloakAuthClient.logout(checkSession.refreshToken())`), then calls `keycloakAdminClient.setPassword(...)`.
- `resetPassword()` in the same class does end every session: `userSessionService.endAllSessions(user)` and `keycloakAdminClient.logoutAllSessions(...)`. `changePassword()` is missing both calls.
- **Root cause confidence**: CONFIRMED.

## Evidence

- Screenshot: `outputs/bug-report-agent/screenshots/BUG-AUTH-003.png` (browser A, Staff user still signed in on Account → Sign-in & security after the change).
- Scenario Runner results: TS-AUT-052 (two browsers; A stays on /account, B opens /patients), TS-AUT-015 (Physician; stays signed in after "Password changed").

## Suggested Fix

- In `changePassword()`, after `setPassword`, call `userSessionService.endAllSessions(user)` and `keycloakAdminClient.logoutAllSessions(keycloakUserId)`, as `resetPassword()` does.
- Frontend: after a successful change, clear the local session and route to `/sign-in`.

---

# [BUG-AUTH-004] Invitation Email || Email does not name the inviter or role and says the link expires in 7 days instead of 24 hours

## Bug Details

| Field | Value |
|-------|-------|
| **Classification** | CONFIRMED_APPLICATION_BUG |
| **Reproduction** | REPRODUCED: 5 of 5 invitation emails on QA, 2026-12-03 13:39–14:15 UTC |
| **Severity** | S3 (Minor): content and expiry differ from the AC; invitations still work |
| **Priority** | P3 (Medium) |
| **Type** | Functional / Content |
| **Sprint** | ECURA Sprint 1 |
| **Linked User Story** | ECURA-32 (set password from invitation) |
| **Acceptance Criterion** | ECURA-32 AC-EPIC-AUTH-US-004.1 #3: "The body names the inviter and the role, has a Set password button and says the link expires in 24 hours." AC-EPIC-AUTH-US-004.3 #3: "An invitation link is valid for 24 hours." |
| **Duplicate Check** | NEW_FINDING (same Jira search as above) |
| **Portal / Module** | Provider Portal / Team & access invitation email |
| **Environment** | QA (emails from `no-reply@dev.ecurahealth.com`) |

## Summary

The invitation email body is "You're invited to the Ecura Health Provider Portal. Set your password to activate your account." plus the Set password link and "This link expires in 7 days." It does not say who invited the user or which role they were given, and both the email and the link use 7 days instead of 24 hours.

## Steps to Reproduce

1. As the Super Admin, open Configuration → Team & access → **Add user**.
2. Invite a Provider (Physician) with a mailbox you can read, then select **Send invite**.
3. Open the invitation email and read the sender, body and expiry text.

## Expected Result

- The body names the inviter and the role.
- The email says the link expires in **24 hours**, and the link stops working after 24 hours.
- Sender "Ecura Health" from a no-reply address on Ecura's domain.

## Actual Result

- The body does not name the inviter or the role.
- The email says "This link expires in **7 days**." The backend validity is 7 days.
- Sender shows "Ecura Health QA" `<no-reply@dev.ecurahealth.com>` (probably the QA environment's sender name; the exact sender address is still "Needs Clarification" in the AC).

## Technical Analysis (from codebase)

- `backend/src/main/java/com/ecura/common/enums/OneTimeCodePurpose.java:18-19`: `INVITE(Duration.ofDays(7))`, commented "link expires in 7 days" on the design site. The live design and the AC (24 hours) disagree.
- `backend/src/main/java/com/ecura/common/email/SesEmailSender.java` `sendInvite(toEmail, link)` (~lines 99-102) builds the body from fixed text plus the link; the inviter and role are never passed in.
- **Root cause confidence**: CONFIRMED.

## Evidence

- Email text: `outputs/bug-report-agent/evidence/BUG-AUTH-004-invitation-email.txt` (token masked).
- Scenario Runner result: TS-AUT-009.

## Suggested Fix

- Pass the inviter's name and the role label into `sendInvite` and add them to the HTML and text bodies.
- Confirm 24 hours vs 7 days with Dr. Perez (the AC says 24 hours, the design site says 7 days). Then align `INVITE` validity and the email text.

---

## Jira Filing Status

| Bug | Approval | Create | Attach | Link story (Causes) | Verify |
|---|---|---|---|---|---|
| BUG-AUTH-002 | pending | — | — | — | — |
| BUG-AUTH-003 | pending | — | — | — | — |
| BUG-AUTH-004 | pending | — | — | — | — |
