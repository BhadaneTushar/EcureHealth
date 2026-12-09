# Bug Count Agent Implementation Plan

**Goal:** Post the open bug count to Google Chat, on demand and Monday to Friday.
**Architecture:** One Node script (preview by default) used by both the agent and a Windows scheduled task.
**Tech Stack:** Node 24, built-in `fetch`, no new dependencies.
**Spec:** `docs/superpowers/specs/2026-12-08-bug-count-agent-design.md`

## Global Constraints

- Nothing is posted during the build. Tests use a fake `fetch`.
- No webhook URL or token in output, logs, state or git.
- Webhook setting: `BUG_COUNT_CHAT_WEBHOOK_URL`. The real group's URL stays parked until the test group is approved.
- The timer is registered only after Tushar approves the test message.
- No commits unless asked.

## Review Focus

- Jira returns a partial page set: send nothing.
- A test post must not change the real group's "since last message" or one-per-day record.
- Missed Friday run starting on Saturday: skip.
- Chat send fails: not recorded as posted.
- Error text containing the webhook URL: redacted.

## Task 1: Script and tests

- Create `automation/scripts/bug-count/bug-count.js`, test `tests/bug-count/test-bug-count.js`.
- `buildMessage({ issues, now, previousKeys, baseUrl }) -> string`
- `run({ argv, env, now, fetchImpl, dir, log }) -> Promise<{ code, result }>`; flags `--send`, `--scheduled`; codes 0 ok/skipped, 1 config, 2 Jira, 3 Chat.
- Verify: `node tests/bug-count/test-bug-count.js` fails first, then passes.

## Task 2: Agent and timer

- Agent YAML, knowledge file, skill wrapper, both manifests, governance mirror, `shared.md` exception.
- `automation/scripts/bug-count/register-task.ps1` (created, not run).
- Verify: `node tests/run-all.js` all suites pass; a live preview (no `--send`) matches Jira.
