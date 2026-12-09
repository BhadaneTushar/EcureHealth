# Bug Count Agent (Counter) — Knowledge

- Script: `automation/scripts/bug-count/bug-count.js` (preview by default; `--send`, `--scheduled`).
- Settings in root `.env`: `JIRA_BASE_URL`, `JIRA_EMAIL`, `JIRA_API_TOKEN`, `BUG_COUNT_CHAT_WEBHOOK_URL`; optional `BUG_COUNT_PROJECT_KEY`.
- Message is a Chat card (`cardsV2`); the terminal preview is rendered from the same card.
- Open = type Bug, status category not Done, status not "Not an Issue". Reopen = status "Reopen".
- State is kept per destination, so test posts do not affect another group's history.
- Timed run: weekdays in IST, at most one post per day per destination; retries the Jira read, never the Chat send.
- Exit codes: 0 ok/skipped · 1 settings missing · 2 Jira read failed · 3 Chat send failed.
- Tests: `node tests/bug-count/test-bug-count.js`.
