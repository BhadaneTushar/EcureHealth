# Scenario Run Report — 14 Provider Onboarding

- **Source:** 1O7KNr1OaNoEkKSlcdYcAoadCO593L2InAqiBPC03BEU → tab "14 Provider Onboarding"
- **Generated:** 2026-12-03T12:31:07.169Z
- **Scenarios:** 50 · executed 50 · not run / incomplete 0

## 1. Execution outcomes

| Status | Count |
|---|---|
| Pass | 9 |
| Fail | 1 |
| Unable to Execute | 40 |
| Invalid | 0 |
| Not run / incomplete | 0 |
| **Total** | **50** |

## 2. Diagnostics

| Measure | Count |
|---|---|
| Confirmed application failures (product defects) | 1 |
| Application failures seen once (awaiting review) | 0 |
| Flaky — passed on retry | 0 |
| Scenarios retried | 1 |
| Partial / inconclusive (required point untested) | 4 |
| Page not ready | 0 |
| Navigation failures | 0 |
| Session / auth blockers | 0 |
| Environment blockers | 6 |
| Test-data / prerequisite blockers | 30 |
| Locator / automation problems | 0 |
| Unresolved | 0 |
| Invalid scenarios | 0 |
| Verdicts awaiting evidence review | 0 |
| Untested verification points | 50 |

Only confirmed application failures are product defects. Automation problems, environment blockers and documentation discrepancies are listed separately.

## 3. All scenarios

| ID | Scenario | Status | Diagnosis | Attempts | Note |
|---|---|---|---|---|---|
| TS-AUT-022 | Verify that the Provider Portal sign-in page shows Email, Password and a Forgot password link | Pass |  | 1 |  |
| TS-AUT-001 | Verify that an active provider with a correct email and password continues to the second-factor step | Pass |  | 1 | untested: Landing page after the code (optional) — TBD (OQ-w6-01) |
| TS-AUT-003 | Verify that a wrong email or a wrong password does not sign the user in | Pass |  | 1 |  |
| TS-AUT-023 | Verify that sign-in is refused when the email or the password field is left blank or holds only spaces | Pass |  | 1 | untested: Field messages (optional) — Field messages TBD (OQ-w6-02) |
| TS-AUT-004 | Verify that a disabled provider account cannot sign in | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an active provider account to disable; only the shared Super Admin is active |
| TS-AUT-024 | Verify that script or SQL-shaped text in the email and password fields is not executed and does not sign anyone in | Pass |  | 1 |  |
| TS-AUT-025 | Verify that each sign-in and each sign-out is recorded in the audit log | Unable to Execute | ENVIRONMENT_FAILURE | 1 | Blocked (ENVIRONMENT_FAILURE): setup: Configuration → Audit log shows "This tab is not built yet." on QA |
| TS-AUT-026 | Verify that repeated failed sign-in attempts are handled by the agreed lockout rule | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Lockout test needs an active throwaway provider account; not run on the shared Super Admin |
| TS-AUT-027 | Verify that Sign out is available from the header menu | Pass |  | 1 |  |
| TS-AUT-005 | Verify that signing out ends the session and Back does not show patient data | Pass |  | 1 |  |
| TS-AUT-002 | Verify that after sign-in a Physician cannot see analytics or the ledger | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: No physician account in automation/.env |
| TS-AUT-006 | Verify that a provider can request a password reset link by email from the sign-in page | Fail | APPLICATION_FAILURE | 1 | Confirmation text failed (held-for-full-wait). |
| TS-AUT-007 | Verify that the same confirmation shows whether or not the account exists | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an active account whose reset email can be read; reset email to Super Admin not approved |
| TS-AUT-028 | Verify that no reset email is sent to a disabled or invited (not yet active) account | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (1/3 points verified, none failed). Untested: Disabled account: same confirmation, no email — no disabled test account (needs an activated throwaway account to disable); No reset email arrives for the invited account — mailbox check after the run (Gmail) |
| TS-AUT-029 | Verify that the reset screen does not change the password when the new and confirm passwords differ or break the password rule | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an active non-shared provider account with a readable mailbox; the throwaway invite is not yet activated (invitation email pending) (needs a reset link) |
| TS-AUT-030 | Verify that after a reset only the new password works and the second factor is still required | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an active non-shared provider account with a readable mailbox; the throwaway invite is not yet activated (invitation email pending) (needs a completed reset) |
| TS-AUT-008 | Verify that a used or expired reset link cannot set a password | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an active non-shared provider account with a readable mailbox; the throwaway invite is not yet activated (invitation email pending) (needs reset links; 60-minute expiry) |
| TS-AUT-050 | Verify that requesting a new reset link makes every earlier link invalid | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an active non-shared provider account with a readable mailbox; the throwaway invite is not yet activated (invitation email pending) (needs two reset links) |
| TS-AUT-031 | Verify the password rule at each boundary and character class (applies to reset, invitation and change password) | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an active non-shared provider account with a readable mailbox; the throwaway invite is not yet activated (invitation email pending) (needs a set-password screen) |
| TS-AUT-009 | Verify that an invited user can set a password from the invitation and the account changes from Invited to Active | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (1/6 points verified, none failed). Untested: Invitation email (sender, subject, body, Set password, 24 h) — mailbox check after the run (Gmail); Link opens the set-password screen — needs the emailed invitation link; Status changes Invited → Active after password + second factor — needs the emailed invitation link; Sign-in with the new password reaches the second-factor step — needs the emailed invitation link; Sender is a no-reply address on Ecura domain (optional) — exact address to be provided |
| TS-AUT-051 | Verify that the second factor is set up during activation, right after the password, and the account becomes Active only after both | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs the emailed invitation link and a test phone for SMS codes |
| TS-AUT-010 | Verify that a mismatched or rule-breaking password is not accepted on the invitation set-password screen | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs the emailed invitation link (set-password screen) |
| TS-AUT-011 | Verify that an expired invitation cannot be used to set a password | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an invitation older than 24 hours |
| TS-AUT-032 | Verify that the Super Admin can resend an invitation and the invitee can then set a password | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an expired invitation and the resent email |
| TS-AUT-033 | Verify what happens when an already used invitation link is opened again | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs a used invitation link |
| TS-AUT-012 | Verify that a provider session with no activity for the set idle period ends automatically | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs a 4-hour idle wait with a physician session; not feasible in this run |
| TS-AUT-013 | Verify that refreshing after a timeout shows no patient data | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs a timed-out physician session (4-hour idle) |
| TS-AUT-034 | Verify the idle-timeout boundary: activity just before the idle period keeps the session, inactivity at the period ends it | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs idle waits around the confirmed idle period (OQ-w6-11) |
| TS-AUT-035 | Verify what happens to an unsaved chart note or prescription edit when the session times out | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs a physician with unsaved chart note/prescription edits; case review not built on QA |
| TS-AUT-015 | Verify that a signed-in provider can change the password and then sign in only with the new one | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Password change needs an active throwaway provider account; not run on the shared Super Admin |
| TS-AUT-052 | Verify that a password change signs out all of the user's sessions, including the current one | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Password change needs an active throwaway provider account on two browsers |
| TS-AUT-017 | Verify that change password shows "Passwords don't match." when the confirm password differs, and refuses a rule-breaking password | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Change-password checks need an active throwaway provider account; not run on the shared Super Admin |
| TS-AUT-016 | Verify that the current password, and no second-factor code, is required before the password changes | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Change-password checks need an active throwaway provider account; not run on the shared Super Admin |
| TS-AUT-036 | Verify that a password change is recorded in the audit log | Unable to Execute | ENVIRONMENT_FAILURE | 1 | Blocked (ENVIRONMENT_FAILURE): setup: Configuration → Audit log shows "This tab is not built yet." on QA |
| TS-AUT-018 | Verify that a second factor is required to complete a provider sign-in and no data is shown before the correct code | Pass |  | 1 |  |
| TS-AUT-053 | Verify that the one-time code is sent by email or by SMS according to the user's preference | Unable to Execute | ENVIRONMENT_FAILURE | 1 | Blocked (ENVIRONMENT_FAILURE): setup: Code delivery by email/SMS preference not testable: QA accepts any 6-digit code until SES is set up; no SMS test phone |
| TS-AUT-037 | Verify that the second factor is required for every provider-portal role: Super Admin, Physician and Staff | Unable to Execute | PARTIAL_EXECUTION | 1 | Partial (2/4 points verified, none failed). Untested: Physician is asked for a code — no physician account in automation/.env; Staff is asked for a code — no active staff account in automation/.env |
| TS-AUT-038 | Verify that no setting turns the second factor off | Unable to Execute | PARTIAL_EXECUTION | 2 | Partial (1/2 points verified, none failed). Untested: No option for the physician — no physician account in automation/.env |
| TS-AUT-019 | Verify that a wrong second-factor code does not complete sign-in and the user can try again | Pass |  | 1 | untested: Attempt limit (optional) — TBD (OQ-w6-15) |
| TS-AUT-039 | Verify that an expired second-factor code does not complete sign-in | Unable to Execute | ENVIRONMENT_FAILURE | 1 | Blocked (ENVIRONMENT_FAILURE): setup: Code expiry not testable: QA accepts any 6-digit code until SES is set up |
| TS-AUT-040 | Verify that the shortest and longest allowed passwords are both accepted and work at sign-in | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs invited accounts with emailed invitation links; max password length TBD |
| TS-AUT-041 | Verify that a password reset link works right up to its expiry moment and is refused from then on | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an active non-shared provider account with a readable mailbox; the throwaway invite is not yet activated (invitation email pending) (needs reset links at expiry) |
| TS-AUT-042 | Verify that wrong second-factor codes are allowed up to the stated limit and then locked | Unable to Execute | ENVIRONMENT_FAILURE | 1 | Blocked (ENVIRONMENT_FAILURE): setup: Code attempt limit not testable: QA accepts any 6-digit code until SES is set up |
| TS-AUT-043 | Verify that a second-factor code is accepted right up to its expiry moment and refused after it | Unable to Execute | ENVIRONMENT_FAILURE | 1 | Blocked (ENVIRONMENT_FAILURE): setup: Code expiry not testable: QA accepts any 6-digit code until SES is set up |
| TS-AUT-044 | Verify that the session ends at exactly the stated idle timeout, not earlier or later | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs a physician session idle past the stated timeout |
| TS-AUT-045 | Verify that an invitation cannot be used twice and the same person cannot be onboarded twice | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs a used invitation link |
| TS-AUT-046 | Verify that a provider who leaves onboarding part-finished can return and complete it | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs the emailed invitation link (part-completed onboarding) |
| TS-AUT-047 | Verify that a reset link expires at the right real moment whatever time zone it is opened in | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs an active non-shared provider account with a readable mailbox; the throwaway invite is not yet activated (invitation email pending) (needs reset links across time zones) |
| TS-AUT-048 | Verify that repeated wrong passwords are limited and the account unlocks only as the rule allows | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Lockout test needs an active throwaway provider account; not run on the shared Super Admin |
| TS-AUT-049 | Verify that a successful password reset ends the 15-minute lock early and a Super Admin has no manual unlock | Unable to Execute | TEST_DATA_FAILURE | 1 | Blocked (TEST_DATA_FAILURE): setup: Needs a locked active throwaway account and its reset email |

## 5. Untested verification points

- TS-AUT-001: Landing page after the code (optional) — TBD (OQ-w6-01)
- TS-AUT-023: Field messages (optional) — Field messages TBD (OQ-w6-02)
- TS-AUT-004: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-025: Scenario executed — not run — setup blocked (ENVIRONMENT_FAILURE)
- TS-AUT-026: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-002: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-006: Reset email with a link arrives — amelia.hart@example.com is not a QA account and has no readable mailbox; Super Admin reset email not approved
- TS-AUT-007: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-028: Disabled account: same confirmation, no email — no disabled test account (needs an activated throwaway account to disable)
- TS-AUT-028: No reset email arrives for the invited account — mailbox check after the run (Gmail)
- TS-AUT-029: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-030: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-008: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-050: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-031: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-009: Invitation email (sender, subject, body, Set password, 24 h) — mailbox check after the run (Gmail)
- TS-AUT-009: Link opens the set-password screen — needs the emailed invitation link
- TS-AUT-009: Status changes Invited → Active after password + second factor — needs the emailed invitation link
- TS-AUT-009: Sign-in with the new password reaches the second-factor step — needs the emailed invitation link
- TS-AUT-009: Sender is a no-reply address on Ecura domain (optional) — exact address to be provided
- TS-AUT-051: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-010: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-011: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-032: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-033: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-012: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-013: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-034: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-035: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-015: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-052: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-017: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-016: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-036: Scenario executed — not run — setup blocked (ENVIRONMENT_FAILURE)
- TS-AUT-053: Scenario executed — not run — setup blocked (ENVIRONMENT_FAILURE)
- TS-AUT-037: Physician is asked for a code — no physician account in automation/.env
- TS-AUT-037: Staff is asked for a code — no active staff account in automation/.env
- TS-AUT-038: No option for the physician — no physician account in automation/.env
- TS-AUT-019: Attempt limit (optional) — TBD (OQ-w6-15)
- TS-AUT-039: Scenario executed — not run — setup blocked (ENVIRONMENT_FAILURE)
- TS-AUT-040: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-041: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-042: Scenario executed — not run — setup blocked (ENVIRONMENT_FAILURE)
- TS-AUT-043: Scenario executed — not run — setup blocked (ENVIRONMENT_FAILURE)
- TS-AUT-044: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-045: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-046: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-047: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-048: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)
- TS-AUT-049: Scenario executed — not run — setup blocked (TEST_DATA_FAILURE)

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

## 9. Evidence index

- TS-AUT-004: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-004-a1-test-data-failure.png`
- TS-AUT-004: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-004-a1-test-data-failure.aria.yml`
- TS-AUT-025: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-025-a1-environment-failure.png`
- TS-AUT-025: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-025-a1-environment-failure.aria.yml`
- TS-AUT-026: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-026-a1-test-data-failure.png`
- TS-AUT-026: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-026-a1-test-data-failure.aria.yml`
- TS-AUT-002: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-002-a1-test-data-failure.png`
- TS-AUT-002: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-002-a1-test-data-failure.aria.yml`
- TS-AUT-006: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-006-a1-confirmation-text.png`
- TS-AUT-006: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-006-a1-confirmation-text.aria.yml`
- TS-AUT-007: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-007-a1-test-data-failure.png`
- TS-AUT-007: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-007-a1-test-data-failure.aria.yml`
- TS-AUT-028: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-028-a1-partial-execution.png`
- TS-AUT-028: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-028-a1-partial-execution.aria.yml`
- TS-AUT-029: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-029-a1-test-data-failure.png`
- TS-AUT-029: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-029-a1-test-data-failure.aria.yml`
- TS-AUT-030: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-030-a1-test-data-failure.png`
- TS-AUT-030: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-030-a1-test-data-failure.aria.yml`
- TS-AUT-008: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-008-a1-test-data-failure.png`
- TS-AUT-008: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-008-a1-test-data-failure.aria.yml`
- TS-AUT-050: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-050-a1-test-data-failure.png`
- TS-AUT-050: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-050-a1-test-data-failure.aria.yml`
- TS-AUT-031: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-031-a1-test-data-failure.png`
- TS-AUT-031: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-031-a1-test-data-failure.aria.yml`
- TS-AUT-009: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-009-a1-partial-execution.png`
- TS-AUT-009: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-009-a1-partial-execution.aria.yml`
- TS-AUT-051: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-051-a1-test-data-failure.png`
- TS-AUT-051: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-051-a1-test-data-failure.aria.yml`
- TS-AUT-010: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-010-a1-test-data-failure.png`
- TS-AUT-010: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-010-a1-test-data-failure.aria.yml`
- TS-AUT-011: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-011-a1-test-data-failure.png`
- TS-AUT-011: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-011-a1-test-data-failure.aria.yml`
- TS-AUT-032: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-032-a1-test-data-failure.png`
- TS-AUT-032: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-032-a1-test-data-failure.aria.yml`
- TS-AUT-033: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-033-a1-test-data-failure.png`
- TS-AUT-033: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-033-a1-test-data-failure.aria.yml`
- TS-AUT-012: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-012-a1-test-data-failure.png`
- TS-AUT-012: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-012-a1-test-data-failure.aria.yml`
- TS-AUT-013: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-013-a1-test-data-failure.png`
- TS-AUT-013: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-013-a1-test-data-failure.aria.yml`
- TS-AUT-034: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-034-a1-test-data-failure.png`
- TS-AUT-034: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-034-a1-test-data-failure.aria.yml`
- TS-AUT-035: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-035-a1-test-data-failure.png`
- TS-AUT-035: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-035-a1-test-data-failure.aria.yml`
- TS-AUT-015: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-015-a1-test-data-failure.png`
- TS-AUT-015: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-015-a1-test-data-failure.aria.yml`
- TS-AUT-052: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-052-a1-test-data-failure.png`
- TS-AUT-052: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-052-a1-test-data-failure.aria.yml`
- TS-AUT-017: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-017-a1-test-data-failure.png`
- TS-AUT-017: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-017-a1-test-data-failure.aria.yml`
- TS-AUT-016: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-016-a1-test-data-failure.png`
- TS-AUT-016: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-016-a1-test-data-failure.aria.yml`
- TS-AUT-036: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-036-a1-environment-failure.png`
- TS-AUT-036: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-036-a1-environment-failure.aria.yml`
- TS-AUT-053: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-053-a1-environment-failure.png`
- TS-AUT-053: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-053-a1-environment-failure.aria.yml`
- TS-AUT-037: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-037-a1-partial-execution.png`
- TS-AUT-037: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-037-a1-partial-execution.aria.yml`
- TS-AUT-038: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-038-a1-navigation-failure.png`
- TS-AUT-038: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-038-a1-navigation-failure.aria.yml`
- TS-AUT-038: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-038-a2-partial-execution.png`
- TS-AUT-038: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-038-a2-partial-execution.aria.yml`
- TS-AUT-039: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-039-a1-environment-failure.png`
- TS-AUT-039: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-039-a1-environment-failure.aria.yml`
- TS-AUT-040: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-040-a1-test-data-failure.png`
- TS-AUT-040: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-040-a1-test-data-failure.aria.yml`
- TS-AUT-041: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-041-a1-test-data-failure.png`
- TS-AUT-041: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-041-a1-test-data-failure.aria.yml`
- TS-AUT-042: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-042-a1-environment-failure.png`
- TS-AUT-042: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-042-a1-environment-failure.aria.yml`
- TS-AUT-043: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-043-a1-environment-failure.png`
- TS-AUT-043: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-043-a1-environment-failure.aria.yml`
- TS-AUT-044: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-044-a1-test-data-failure.png`
- TS-AUT-044: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-044-a1-test-data-failure.aria.yml`
- TS-AUT-045: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-045-a1-test-data-failure.png`
- TS-AUT-045: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-045-a1-test-data-failure.aria.yml`
- TS-AUT-046: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-046-a1-test-data-failure.png`
- TS-AUT-046: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-046-a1-test-data-failure.aria.yml`
- TS-AUT-047: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-047-a1-test-data-failure.png`
- TS-AUT-047: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-047-a1-test-data-failure.aria.yml`
- TS-AUT-048: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-048-a1-test-data-failure.png`
- TS-AUT-048: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-048-a1-test-data-failure.aria.yml`
- TS-AUT-049: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-049-a1-test-data-failure.png`
- TS-AUT-049: `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-049-a1-test-data-failure.aria.yml`
