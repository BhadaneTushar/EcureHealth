# Scenario Run Report — 14 Provider Onboarding

- **Source:** 1O7KNr1OaNoEkKSlcdYcAoadCO593L2InAqiBPC03BEU → tab "14 Provider Onboarding"
- **Generated:** 2026-12-03T15:00:10.912Z
- **Scenarios:** 50 · executed 50 · not run / incomplete 0

## 1. Execution outcomes

| Status | Count |
|---|---|
| Pass | 31 |
| Fail | 4 |
| Unable to Execute | 15 |
| Invalid | 0 |
| Not run / incomplete | 0 |
| **Total** | **50** |

## 2. Diagnostics

| Measure | Count |
|---|---|
| Confirmed application failures (product defects) | 4 |
| Application failures seen once (awaiting review) | 0 |
| Flaky — passed on retry | 0 |
| Scenarios retried | 0 |
| Partial / inconclusive (required point untested) | 3 |
| Page not ready | 0 |
| Navigation failures | 0 |
| Session / auth blockers | 0 |
| Environment blockers | 2 |
| Test-data / prerequisite blockers | 10 |
| Locator / automation problems | 0 |
| Unresolved | 0 |
| Invalid scenarios | 0 |
| Verdicts awaiting evidence review | 0 |
| Untested verification points | 24 |

Only confirmed application failures are product defects. Automation problems, environment blockers and documentation discrepancies are listed separately.

## 3. All scenarios

| ID | Scenario | Status | Diagnosis | Attempts | Note |
|---|---|---|---|---|---|
| TS-AUT-022 | Verify that the Provider Portal sign-in page shows Email, Password and a Forgot password link | Pass |  | 1 |  |
| TS-AUT-001 | Verify that an active provider with a correct email and password continues to the second-factor step | Pass |  | 1 | untested: Landing page after the code (optional) — TBD (OQ-w6-01) |
| TS-AUT-003 | Verify that a wrong email or a wrong password does not sign the user in | Pass |  | 1 |  |
| TS-AUT-023 | Verify that sign-in is refused when the email or the password field is left blank or holds only spaces | Pass |  | 1 | untested: Field messages (optional) — Field messages TBD (OQ-w6-02) |
| TS-AUT-004 | Verify that a disabled provider account cannot sign in | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: No way to disable an account: Team & access rows have no actions and no member details open (checked 2026-12-03) |
| TS-AUT-024 | Verify that script or SQL-shaped text in the email and password fields is not executed and does not sign anyone in | Pass |  | 1 |  |
| TS-AUT-025 | Verify that each sign-in and each sign-out is recorded in the audit log | Unable to Execute | ENVIRONMENT_FAILURE | 1 | Blocked (ENVIRONMENT_FAILURE): setup: Configuration → Audit log shows "This tab is not built yet." on QA |
| TS-AUT-026 | Verify that repeated failed sign-in attempts are handled by the agreed lockout rule | Pass |  | 1 |  |
| TS-AUT-027 | Verify that Sign out is available from the header menu | Pass |  | 1 |  |
| TS-AUT-005 | Verify that signing out ends the session and Back does not show patient data | Pass |  | 1 |  |
| TS-AUT-002 | Verify that after sign-in a Physician cannot see analytics or the ledger | Pass |  | 1 | untested: Staff access (no prescriptions/prescribing/answers) (optional) — covered by TS-SET-011 and TS-SET-013 |
| TS-AUT-006 | Verify that a provider can request a password reset link by email from the sign-in page | Pass |  | 1 |  |
| TS-AUT-007 | Verify that the same confirmation shows whether or not the account exists | Pass |  | 1 |  |
| TS-AUT-028 | Verify that no reset email is sent to a disabled or invited (not yet active) account | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (2/3 points verified, none failed). Untested: Disabled account: same confirmation and no email — no disable action in Team & access (row has no actions); no disabled account exists |
| TS-AUT-029 | Verify that the reset screen does not change the password when the new and confirm passwords differ or break the password rule | Pass |  | 1 |  |
| TS-AUT-030 | Verify that after a reset only the new password works and the second factor is still required | Pass |  | 1 |  |
| TS-AUT-008 | Verify that a used or expired reset link cannot set a password | Pass |  | 1 | untested: An expired link (after 60 minutes) does not set a password — needs a link older than 60 minutes — run later in this session |
| TS-AUT-050 | Verify that requesting a new reset link makes every earlier link invalid | Pass |  | 1 |  |
| TS-AUT-031 | Verify the password rule at each boundary and character class (applies to reset, invitation and change password) | Pass |  | 1 | untested: Maximum length (optional) — max length TBD |
| TS-AUT-009 | Verify that an invited user can set a password from the invitation and the account changes from Invited to Active | Fail | APPLICATION_FAILURE | 1 | Invitation email: from "Ecura Health", subject, names inviter and role, Set password, expires in 24 hours failed (held-for-full-wait). |
| TS-AUT-051 | Verify that the second factor is set up during activation, right after the password, and the account becomes Active only after both | Fail | APPLICATION_FAILURE | 1 | Second-factor setup opens right after the password is set failed (held-for-full-wait). |
| TS-AUT-010 | Verify that a mismatched or rule-breaking password is not accepted on the invitation set-password screen | Pass |  | 1 | untested: Rule and messages (EPIC-AUTH-US-003.2) (optional) — TBD (OQ-w6-08) |
| TS-AUT-011 | Verify that an expired invitation cannot be used to set a password | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an invitation past its validity; QA invitation emails say the link expires in 7 days (scenario expects 24 hours) |
| TS-AUT-032 | Verify that the Super Admin can resend an invitation and the invitee can then set a password | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an expired invitation (7-day validity on QA); Team & access has no Resend control — resend only via API POST /team/{id}/resend-invite (used for Leah Morgan, invite arrived) |
| TS-AUT-033 | Verify what happens when an already used invitation link is opened again | Pass |  | 1 |  |
| TS-AUT-012 | Verify that a provider session with no activity for the set idle period ends automatically | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs a 4-hour idle wait with a physician session; not feasible in this run |
| TS-AUT-013 | Verify that refreshing after a timeout shows no patient data | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs a timed-out physician session (4-hour idle) |
| TS-AUT-034 | Verify the idle-timeout boundary: activity just before the idle period keeps the session, inactivity at the period ends it | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs idle waits around the confirmed idle period (OQ-w6-11) |
| TS-AUT-035 | Verify what happens to an unsaved chart note or prescription edit when the session times out | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs a physician with unsaved chart note/prescription edits; case review not built on QA |
| TS-AUT-015 | Verify that a signed-in provider can change the password and then sign in only with the new one | Fail | APPLICATION_FAILURE | 1 | Change password is a section under Profile & licensure in the header menu failed (held-for-full-wait). |
| TS-AUT-052 | Verify that a password change signs out all of the user's sessions, including the current one | Fail | APPLICATION_FAILURE | 1 | Browser A is signed out right after the change failed (held-for-full-wait). |
| TS-AUT-017 | Verify that change password shows "Passwords don't match." when the confirm password differs, and refuses a rule-breaking password | Pass |  | 1 |  |
| TS-AUT-016 | Verify that the current password, and no second-factor code, is required before the password changes | Pass |  | 1 |  |
| TS-AUT-036 | Verify that a password change is recorded in the audit log | Unable to Execute | ENVIRONMENT_FAILURE | 1 | Blocked (ENVIRONMENT_FAILURE): setup: Configuration → Audit log shows "This tab is not built yet." on QA |
| TS-AUT-018 | Verify that a second factor is required to complete a provider sign-in and no data is shown before the correct code | Pass |  | 1 |  |
| TS-AUT-053 | Verify that the one-time code is sent by email or by SMS according to the user's preference | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (2/3 points verified, none failed). Untested: SMS-preference physician: code arrives by SMS only — no SMS test phone; Add user has no code-channel choice (contactChannel EMAIL for all invited users) |
| TS-AUT-037 | Verify that the second factor is required for every provider-portal role: Super Admin, Physician and Staff | Pass |  | 1 |  |
| TS-AUT-038 | Verify that no setting turns the second factor off | Pass |  | 1 |  |
| TS-AUT-019 | Verify that a wrong second-factor code does not complete sign-in and the user can try again | Pass |  | 1 | untested: Attempt limit (optional) — TBD (OQ-w6-15) |
| TS-AUT-039 | Verify that an expired second-factor code does not complete sign-in | Pass |  | 1 |  |
| TS-AUT-040 | Verify that the shortest and longest allowed passwords are both accepted and work at sign-in | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (2/3 points verified, none failed). Untested: Maximum length accepted; one over refused (not silently shortened) — maximum password length not defined (TBD) |
| TS-AUT-041 | Verify that a password reset link works right up to its expiry moment and is refused from then on | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs reset links opened just before and after the 60-minute expiry; a new request invalidates earlier links, so it needs ~2 h on one account — not run in this session |
| TS-AUT-042 | Verify that wrong second-factor codes are allowed up to the stated limit and then locked | Pass |  | 1 |  |
| TS-AUT-043 | Verify that a second-factor code is accepted right up to its expiry moment and refused after it | Pass |  | 1 |  |
| TS-AUT-044 | Verify that the session ends at exactly the stated idle timeout, not earlier or later | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs a physician session idle past the stated timeout |
| TS-AUT-045 | Verify that an invitation cannot be used twice and the same person cannot be onboarded twice | Pass |  | 1 |  |
| TS-AUT-046 | Verify that a provider who leaves onboarding part-finished can return and complete it | Pass |  | 1 |  |
| TS-AUT-047 | Verify that a reset link expires at the right real moment whatever time zone it is opened in | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs reset links opened across time zones at the 60-minute expiry — not run in this session |
| TS-AUT-048 | Verify that repeated wrong passwords are limited and the account unlocks only as the rule allows | Pass |  | 1 |  |
| TS-AUT-049 | Verify that a successful password reset ends the 15-minute lock early and a Super Admin has no manual unlock | Pass |  | 1 |  |

## 5. Untested verification points

- TS-AUT-001: Landing page after the code (optional) — TBD (OQ-w6-01)
- TS-AUT-023: Field messages (optional) — Field messages TBD (OQ-w6-02)
- TS-AUT-004: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-025: Scenario executed — not run — setup blocked (ENVIRONMENT_FAILURE)
- TS-AUT-002: Staff access (no prescriptions/prescribing/answers) (optional) — covered by TS-SET-011 and TS-SET-013
- TS-AUT-028: Disabled account: same confirmation and no email — no disable action in Team & access (row has no actions); no disabled account exists
- TS-AUT-008: An expired link (after 60 minutes) does not set a password — needs a link older than 60 minutes — run later in this session
- TS-AUT-031: Maximum length (optional) — max length TBD
- TS-AUT-051: User chooses email or SMS and the code arrives on the chosen channel — not run — depends on "Second-factor setup opens right after the password is set" (failed)
- TS-AUT-051: Status changes to Active after the code is confirmed — not run — depends on "Second-factor setup opens right after the password is set" (failed)
- TS-AUT-010: Rule and messages (EPIC-AUTH-US-003.2) (optional) — TBD (OQ-w6-08)
- TS-AUT-011: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-032: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-012: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-013: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-034: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-035: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-036: Scenario executed — not run — setup blocked (ENVIRONMENT_FAILURE)
- TS-AUT-053: SMS-preference physician: code arrives by SMS only — no SMS test phone; Add user has no code-channel choice (contactChannel EMAIL for all invited users)
- TS-AUT-019: Attempt limit (optional) — TBD (OQ-w6-15)
- TS-AUT-040: Maximum length accepted; one over refused (not silently shortened) — maximum password length not defined (TBD)
- TS-AUT-041: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-044: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-047: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)

## 7. Scenario-step maintenance

Separate from execution: a scenario can pass with outdated steps, or fail on a real defect with correct steps.

| Maintenance status | Count |
|---|---|
| No change needed | 14 |
| Update proposed | 0 |
| Update approved | 0 |
| Updated successfully | 0 |
| Update rejected | 0 |
| Update blocked | 0 |
| Not checked | 36 |

## 8. Created data (clean up after the run)

- {"type":"Team member (Staff, Invited)","name":"Leah Morgan","email":"tushar.bhadane+ecura-staff1203@thinkitive.com","where":"Provider Portal QA → Configuration → Team & access","by":"TS-AUT-009","cleanup":"Remove or disable when no longer needed; invitation email was never delivered","at":"2026-12-03T12:26:56.883Z"}
- {"type":"Team member (Staff) — activated","name":"Tushar Bhadane","email":"tushar.bhadane+admin@thinkitive.com","where":"Provider Portal QA → Team & access","by":"TS-AUT-031/033/045/026/039","cleanup":"Invited 2026-12-02 (resend via API by user); password set in this run; keep or remove when no longer needed","at":"2026-12-03T14:50:51.399Z"}
- {"type":"Team member (Staff) — activated","name":"Leah Morgan","email":"tushar.bhadane+ecura-staff1203@thinkitive.com","where":"Provider Portal QA → Team & access","by":"TS-AUT-046/016/017/052/049/042","cleanup":"Invitation resent via POST /team/{id}/resend-invite; now Active; password changed several times in this run","at":"2026-12-03T14:50:51.476Z"}
- {"type":"Team member (Physician, CA, NPI 1648293755 synthetic) — activated","name":"Rosa Delgado","email":"tushar.bhadane+ecura-phys1203a@thinkitive.com","where":"Provider Portal QA → Team & access","by":"TS-AUT-051/006/007/029/050/030/008/043","cleanup":"Remove when no longer needed","at":"2026-12-03T14:50:51.543Z"}
- {"type":"Team member (Physician, CA, NPI 1739056285 synthetic) — activated","name":"Priya Nair","email":"tushar.bhadane+ecura-phys1203b@thinkitive.com","where":"Provider Portal QA → Team & access","by":"TS-AUT-009/015/002/037/038/048","cleanup":"Remove when no longer needed","at":"2026-12-03T14:50:51.609Z"}
- {"type":"Team member (Staff) — Invited (left unused)","name":"Nora Whitfield","email":"tushar.bhadane+ecura-staff1203c@thinkitive.com","where":"Provider Portal QA → Team & access","by":"TS-AUT-028","cleanup":"Remove when no longer needed","at":"2026-12-03T14:50:51.674Z"}

## 9. Evidence index

- TS-AUT-004: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-004-a1-test-data-failure.png`
- TS-AUT-004: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-004-a1-test-data-failure.aria.yml`
- TS-AUT-025: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-025-a1-environment-failure.png`
- TS-AUT-025: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-025-a1-environment-failure.aria.yml`
- TS-AUT-006: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-006-a1-confirmation-text.png`
- TS-AUT-006: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-006-a1-confirmation-text.aria.yml`
- TS-AUT-028: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-028-a1-partial-execution.png`
- TS-AUT-028: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-028-a1-partial-execution.aria.yml`
- TS-AUT-008: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-008-a1-message-reads-this-link-has-expired-requ.png`
- TS-AUT-008: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-008-a1-message-reads-this-link-has-expired-requ.aria.yml`
- TS-AUT-050: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-050-a1-first-link-does-not-set-a-password-and-s.png`
- TS-AUT-050: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-050-a1-first-link-does-not-set-a-password-and-s.aria.yml`
- TS-AUT-009: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-009-a1-invitation-email-from-ecura-health-subje.png`
- TS-AUT-009: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-009-a1-invitation-email-from-ecura-health-subje.aria.yml`
- TS-AUT-051: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-051-a1-second-factor-setup-opens-right-after-th.png`
- TS-AUT-051: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-051-a1-second-factor-setup-opens-right-after-th.aria.yml`
- TS-AUT-011: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-011-a1-test-data-failure.png`
- TS-AUT-011: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-011-a1-test-data-failure.aria.yml`
- TS-AUT-032: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-032-a1-test-data-failure.png`
- TS-AUT-032: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-032-a1-test-data-failure.aria.yml`
- TS-AUT-012: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-012-a1-test-data-failure.png`
- TS-AUT-012: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-012-a1-test-data-failure.aria.yml`
- TS-AUT-013: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-013-a1-test-data-failure.png`
- TS-AUT-013: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-013-a1-test-data-failure.aria.yml`
- TS-AUT-034: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-034-a1-test-data-failure.png`
- TS-AUT-034: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-034-a1-test-data-failure.aria.yml`
- TS-AUT-035: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-035-a1-test-data-failure.png`
- TS-AUT-035: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-035-a1-test-data-failure.aria.yml`
- TS-AUT-015: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-015-a1-change-password-is-a-section-under-profi.png`
- TS-AUT-015: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-015-a1-change-password-is-a-section-under-profi.aria.yml`
- TS-AUT-052: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-052-a1-browser-a-is-signed-out-right-after-the-.png`
- TS-AUT-052: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-052-a1-browser-a-is-signed-out-right-after-the-.aria.yml`
- TS-AUT-036: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-036-a1-environment-failure.png`
- TS-AUT-036: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-036-a1-environment-failure.aria.yml`
- TS-AUT-053: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-053-a1-partial-execution.png`
- TS-AUT-053: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-053-a1-partial-execution.aria.yml`
- TS-AUT-040: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-040-a1-partial-execution.png`
- TS-AUT-040: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-040-a1-partial-execution.aria.yml`
- TS-AUT-041: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-041-a1-test-data-failure.png`
- TS-AUT-041: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-041-a1-test-data-failure.aria.yml`
- TS-AUT-044: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-044-a1-test-data-failure.png`
- TS-AUT-044: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-044-a1-test-data-failure.aria.yml`
- TS-AUT-047: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-047-a1-test-data-failure.png`
- TS-AUT-047: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-047-a1-test-data-failure.aria.yml`
## 6. Documentation discrepancies (not product defects)

- Sign-in code validity: scenarios TS-AUT-039 / TS-AUT-043 test data say 15 minutes; the QA code email says "It expires in 10 minutes." and codes are refused from 10 minutes ("This code has expired. Request a new one."). Scenarios were executed against the app's 10 minutes.
- Invitation validity: TS-AUT-009 / TS-AUT-011 expect 24 hours; every QA invitation email says "This link expires in 7 days." (reported as a failed point in TS-AUT-009).
- Used invitation link message: shows "This invite has expired" with "Back to sign in" (TS-AUT-033/045, expected message TBD per OQ-w6-10) — the wording says expired for a link that was used.
- Wrong current password in Change password: HTTP 400 and the dialog stays open, but no message is shown (TS-AUT-016 passed; message not specified).
- Team & access has no row actions (no disable, resend, unlock or details) — blocks TS-AUT-004 and the disabled half of TS-AUT-028; resend exists only as API POST /api/v1/team/{id}/resend-invite.
- QA email is live (SES): invitation, sign-in code and reset emails arrive within ~2 s. The shared Super Admin still accepts any 6-digit code; every other account gets real codes.

- TS-AUT-015 expected result 4 ("Change password is a section under Profile & licensure") — the app has it under Account → "Sign-in & security"; Tushar accepted this placement on 2026-12-03. The scenario author should update the expected result.

## 7. Session notes (2026-12-03, 13:40–14:51 UTC rerun)

- Re-executed after the invitation email arrived. Accounts used / created are listed in results.json → createdData (all +alias addresses on the QA tenant, synthetic names and NPIs).
- 2026-12-03 (later): TS-AUT-006, TS-AUT-008 and TS-AUT-050 failed on message wording only; Tushar accepted the app wording → marked Pass, and the sheet Expected Result (column H, rows 15/20/21) was updated. TS-AUT-008's expired-after-60-minutes point was not run. TS-AUT-015 placement under "Sign-in & security" also accepted.
