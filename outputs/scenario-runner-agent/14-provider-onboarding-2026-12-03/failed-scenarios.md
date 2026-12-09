# Failed Scenarios — 14 Provider Onboarding

- **Source:** 1O7KNr1OaNoEkKSlcdYcAoadCO593L2InAqiBPC03BEU → tab "14 Provider Onboarding"
- **Run date:** 2026-12-03
- **Run totals:** Pass 31 · Fail 4 · Unable to Execute 15 · Invalid 0 · Not run 0
- **Failed:** 4 (confirmed application failures only)
- **Accepted as Pass (text-only differences, 2026-12-03):** TS-AUT-006, TS-AUT-008, TS-AUT-050 — sheet Expected Result updated to the app wording

| # | Priority | Scenario | Related Jira |
|---|---|---|---|
| TS-AUT-009 | P1 | Verify that an invited user can set a password from the invitation and the account changes from Invited to Active | none found |
| TS-AUT-051 | P1 | Verify that the second factor is set up during activation, right after the password, and the account becomes Active only after both | none found |
| TS-AUT-015 | P1 | Verify that a signed-in provider can change the password and then sign in only with the new one | none found |
| TS-AUT-052 | P1 | Verify that a password change signs out all of the user's sessions, including the current one | none for this defect; related: ECURA-491 (refresh token still accepted after rotation, Backlog) |

## #TS-AUT-009 — Verify that an invited user can set a password from the invitation and the account changes from Invited to Active

- **Module / Type / Priority:** Set Password / P1
- **Role / account:** Super Admin + invitee (Physician, Dr. Priya Nair, +ecura-phys1203b)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Invitation already sent from Team & access → Add user (Provider) at 13:54 UTC
   2. Select the link in the invitation email
   3. Set and confirm a password, select Continue
   4. Check the account status in Team & access
   5. Sign in with the new password
- **Expected:** From "Ecura Health"; subject "You're invited to the Ecura Health Provider Portal"; body names inviter and role, has Set password, says link expires in 24 hours
- **Actual:** Email (Gmail message 1a23c2f76876ee2a) received Thu, 3 Dec 2026 13:54:32 +0000 from Ecura Health QA <no-reply@dev.ecurahealth.com>, subject "You're invited to the Ecura Health Provider Portal". Mismatches: sender name "Ecura Health QA"; body does not name the inviter; body does not name the role; expiry text "expires in 7 days"
- **Evidence:** `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-009-a1-invitation-email-from-ecura-health-subje.png`, `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-009-a1-invitation-email-from-ecura-health-subje.aria.yml`
- **Page URL:** https://provider.qa.ecurahealth.com/sign-in (title "Provider portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/results.json` (id TS-AUT-009)
- **Jira:** none found (JQL: project=ECURA AND issuetype=Bug, auth/password/invite terms, 2026-12-03)
- **Notes:** Two failed points: (1) invitation email body has no inviter and no role, and says "This link expires in 7 days" (expected 24 hours); sender name is "Ecura Health QA" (likely QA env label). Gmail message 1a23c2f76876ee2a. (2) account becomes Active right after the password with no second-factor setup step (same root cause as TS-AUT-051). Link opening, email binding and sign-in to the code step passed.

## #TS-AUT-051 — Verify that the second factor is set up during activation, right after the password, and the account becomes Active only after both

- **Module / Type / Priority:** Set Password / P1
- **Role / account:** Super Admin + invitee (Physician, Dr. Rosa Delgado, +ecura-phys1203a)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Team & access → Add user (Provider)
   2. Send invite
   3. Open the invitation link
   4. Set and confirm a password, select Continue
   5. Check status in Team & access (Super Admin)
- **Expected:** Second-factor setup screen (choose email or SMS for codes)
- **Actual:** Next screen: heading "Sign in" at https://provider.qa.ecurahealth.com/sign-in — no second-factor setup step
- **Evidence:** `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-051-a1-second-factor-setup-opens-right-after-th.png`, `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-051-a1-second-factor-setup-opens-right-after-th.aria.yml`
- **Page URL:** https://provider.qa.ecurahealth.com/sign-in (title "Provider portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/results.json` (id TS-AUT-051)
- **Jira:** none found (JQL: project=ECURA AND issuetype=Bug, auth/password/invite terms, 2026-12-03)
- **Notes:** No second-factor setup during activation: after Continue on the set-password screen the app goes straight to Sign in and Team & access already shows Active. Reproduced on Staff (+admin, Leah Morgan) and Physician (Rosa Delgado, Priya Nair) invitations.

## #TS-AUT-015 — Verify that a signed-in provider can change the password and then sign in only with the new one

- **Module / Type / Priority:** Change Password / P1
- **Role / account:** Physician (Dr. Priya Nair, +ecura-phys1203b)
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Header menu → Account
   2. Open the Sign-in & security tab
   3. Change password
   4. Update password
   5. Sign in with the old password
   6. Sign in with the new password
- **Expected:** The change saves and the user is signed out
- **Actual:** "Password changed" is shown but the user stays signed in on /account (not signed out)
- **Evidence:** `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-015-a1-change-password-is-a-section-under-profi.png`, `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-015-a1-change-password-is-a-section-under-profi.aria.yml`
- **Page URL:** https://provider.qa.ecurahealth.com/account (title "Provider portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/results.json` (id TS-AUT-015)
- **Jira:** none found (JQL: project=ECURA AND issuetype=Bug, auth/password/invite terms, 2026-12-03)
- **Notes:** The change saves ("Password changed") but the user stays signed in. Old password refused and new password reaches the code step (pass). Change password placement under Account → "Sign-in & security" accepted by Tushar on 2026-12-03 (not a defect; expected result 4 in the scenario needs updating by the scenario author).

## #TS-AUT-052 — Verify that a password change signs out all of the user's sessions, including the current one

- **Module / Type / Priority:** Change Password / P1
- **Role / account:** Staff (Leah Morgan, +ecura-staff1203) — two browser sessions
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Browser A: confirm signed in (open Patients)
   2. Browser B: confirm signed in (open Patients)
   3. On browser A, change the password (Update password)
   4. On browser B, open the Patients page
   5. Sign in again (fresh browser) with the new password and emailed code
- **Expected:** Browser A shows the sign-in page
- **Actual:** A still at https://provider.qa.ecurahealth.com/account (portal shown); dialog closed=false; message="Password changed"
- **Evidence:** `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-052-a1-browser-a-is-signed-out-right-after-the-.png`, `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-052-a1-browser-a-is-signed-out-right-after-the-.aria.yml`
- **Page URL:** https://provider.qa.ecurahealth.com/account (title "Provider portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/results.json` (id TS-AUT-052)
- **Jira:** none for this defect; related: ECURA-491 (refresh token still accepted after rotation, Backlog)
- **Notes:** Reproduced on two separate password changes (13:59 and 14:02 UTC): browser A stays on /account after "Password changed" and browser B still opens /patients with the portal nav. New password + emailed code sign in fine.
