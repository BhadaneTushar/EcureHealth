# Failed Scenarios — 14 Provider Onboarding

- **Source:** 1O7KNr1OaNoEkKSlcdYcAoadCO593L2InAqiBPC03BEU → tab "14 Provider Onboarding"
- **Run date:** 2026-12-03
- **Run totals:** Pass 9 · Fail 1 · Unable to Execute 40 · Invalid 0 · Not run 0
- **Failed:** 1 (confirmed application failures only)

| # | Priority | Scenario | Related Jira |
|---|---|---|---|
| TS-AUT-006 | P1 | Verify that a provider can request a password reset link by email from the sign-in page | No existing bug — story ECURA-29 |

## #TS-AUT-006 — Verify that a provider can request a password reset link by email from the sign-in page

- **Module / Type / Priority:** Forgot Password / P1
- **Role / account:** Logged out
- **Diagnosis:** APPLICATION_FAILURE (held-for-full-wait)
- **Attempts:** 1
- **Steps:**
   1. Open the sign-in page and select Forgot password?
   2. Enter amelia.hart@example.com and select Send reset link
- **Expected:** If an account exists for this email, we've sent a password reset link.
- **Actual:** If an account exists for amelia.hart@example.com, we've sent a link to reset your password.
- **Evidence:** `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-006-a1-confirmation-text.png`, `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/evidence/ts-aut-006-a1-confirmation-text.aria.yml`
- **Page URL:** https://provider.qa.ecurahealth.com/forgot-password (title "Provider portal · Ecura Health")
- **Console errors:** none
- **Failed requests:** none
- **HTTP errors:** none
- **Results:** `outputs/scenario-runner-agent/14-provider-onboarding-2026-12-03/results.json` (id TS-AUT-006)
- **Jira:** No existing bug found (JQL text "reset link" in ECURA, read-only). Parent story: ECURA-29 (Provider/Staff password reset by email).
- **Notes:** Screen heading is "Check your email". The message echoes the entered email instead of "this email" and words the link differently ("a link to reset your password" vs "a password reset link"). It still does not reveal whether the account exists (TS-AUT-028 showed the same template for an invited account). The reset email itself could not be checked: QA did not deliver any email during this run.
