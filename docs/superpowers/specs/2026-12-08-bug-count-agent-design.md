# ECURA Bug Count Agent — Short Design (2026-12-08)

## Intent

Post the ECURA open bug count to a Google Chat group, on demand (agent call) and automatically Monday to Friday.

## Goals / non-goals / anti-goals

- **Goals:** one script used by both the agent and the timer; short, readable message.
- **Non-goals:** changing anything in Jira; holiday calendar; running while the laptop is off.
- **Anti-goals:** duplicate daily posts; wrong counts; the webhook URL or token appearing in chat, logs or git.

## Approaches

| Approach                               | Trade-off                                                          |
| -------------------------------------- | ------------------------------------------------------------------ |
| 1. Windows Task Scheduler (**chosen**) | Simplest, secrets stay in `.env`; laptop must be on and signed in  |
| 2. GitHub scheduled job                | Laptop can be off; needs the job file on `main` and GitHub secrets |
| 3. Google Apps Script                  | Laptop can be off; second copy of the logic outside the repo       |

Tushar picked option 1.

## Message
A Google Chat card (layout B, chosen by Tushar after the plain-text test on 2026-12-08):
header with open and reopen totals and time; one block per person with priority counts and colour dots;
footer with status counts, "Since last message", and the buttons "View open bugs" and "View High priority"
(these replace the list of bug IDs).

- Open = type Bug, not in the Done category, not "Not an Issue".
- Reopen = bugs in the "Reopen" status.
- Zero values are hidden. Bugs with no assignee show as "Unassigned".
- Only counts and Jira links, never bug titles or descriptions.
- No open bugs: post "0 open bugs".
- The first message has no "Since last message" line.

## Parts

- **Script:** `automation/scripts/bug-count/` (Node, no new dependencies). Preview by default; sends only with `--send`.
- **Agent:** `/bug-count-agent`, registered per `_sdet/CLAUDE.md`. Shows the preview and sends after approval.
- **Timer:** Windows task, Monday to Friday 11:00 laptop time (IST). A missed run starts when the laptop is next available, on weekdays only, at most one post per day.
- **Settings:** `.env` holds `JIRA_BASE_URL`, `JIRA_EMAIL`, `JIRA_API_TOKEN` (already present) and `BUG_COUNT_CHAT_WEBHOOK_URL` (new, added by Tushar).
- **State and log:** `outputs/bug-count-agent/` (last posted bug IDs, run result).

## Sending rule (exception that needs Tushar's approval)

The project rule is that every Chat message is approved before sending. Approving this design allows **only the timed run** to send **only this message format** to **only the group behind `BUG_COUNT_CHAT_WEBHOOK_URL`** without asking. Agent calls still ask first. The exception is noted in `_sdet/knowledge/shared.md`.

## Errors

Jira read fails or returns incomplete results: send nothing and log the reason. Chat send fails: log it, report not delivered. The log never contains the webhook URL or token.

## Left to the builder

File layout, tests, task registration command.
