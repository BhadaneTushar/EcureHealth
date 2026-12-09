# Patient Portal — verified app notes (QA, 2026-12-07)

Facts verified while running tab "02 Account & Identity". Proposed for `automation/scripts/scenario-runner/APP-NOTES.md`.

## Getting a patient session

- A patient account is created only by passing eligibility on the website (`/visit/<conditionId>`); QA serves Alabama and Alaska.
- Activation: `https://patient.qa.ecurahealth.com/activate#email=<encoded email>` → "Activation code" + "Verify code" → "Create your password" (New password, Confirm password, "Set password & continue") → signed in on `/visit` (assessment). There is no second-factor set-up step.
- Sign-in (`/sign-in`): Email, Password, "Sign in" → "Enter your code" step ("Verification code", "Verify") → portal. A 6-digit code is emailed on every sign-in ("Your Ecura Health sign-in code"). Each sign-in costs one mailbox read.
- A patient whose first visit is still a Draft is locked into `/visit`; every other portal route redirects there until the questionnaire is submitted.
- Tokens live in `localStorage` (`ecura.accessToken`, `ecura.refreshToken`). Refresh tokens rotate: a saved `storageState` reused in a second browser context is signed out. Keep one live context per session.
- Account menu: button named "Account. <name>" opens a dialog "Account" with links Settings, Payments and a button "Log out" (not a menu / menuitem).
- Settings (`/account`, tabs Profile, Pharmacy, Cards, Notifications, Sign-in & security, Consents; `?section=security` opens the security tab).

## Timers and limits observed

- Sign-in code and activation code: accepted at 14 min 50 s, refused as expired after 15 min.
- Wrong password ×5 → "Too many attempts. Try again in 15 minutes or reset your password."; wrong activation code ×5 → locked 15 min.
- Resend (activation code, reset link): the screen counts down 30 s, but a request less than about 60 s after the previous email sends nothing (the reply is still 200). Space test requests at least 65 s apart.
- Activation resends: 5 emails in the hour, later requests send nothing and show no message.
- Idle timeout: 2 h, no warning, notice "You were signed out after 2 hours of inactivity." Test with `page.clock.install()` + `fastForward`; under an installed clock use `keyboard.press` / `el.click()` via `evaluate` instead of `locator.click()` (pointer clicks hang).
- Password change ends every session (the changing browser is sent to sign-in on its next action).

## Mailbox

- All activation emails share one Gmail thread and all sign-in codes another, so a search by recipient returns only the newest message of the thread. Read the code straight after triggering it, or read the thread with a small per-message limit.

## Not built on QA

- Visit ID step, payment step: static sample screens ("This step isn't connected yet").
- Patient portal: Visit details, New message, New visit are placeholders. Portal Home, Visits, Prescriptions, Messages show sample data.
- No change-email control, no "Resend activation code" link on Sign in, no "Wrong email? Change it" on the code screen.

## Added at run end (2026-12-07 14:55 UTC)
- Activation code screen for an email with no account: wrong codes return 400 INVALID_OTP every time and never lock, while a real pending account locks on the 5th (429 OTP_LOCKED). The two cases can be told apart.
- While activation code entry is locked the Verify code button is not usable on the same screen; after reopening the link the code is refused with 429 OTP_LOCKED.
- Sign-in code lock (5 wrong codes) also blocks the password step: 429 OTP_LOCKED "Too many wrong codes. Try again in 15 minutes." Refused at 13.7 min, works at 15.5 min.
- Portal home is `/` ("Good evening, <first name>", Latest visit card).
