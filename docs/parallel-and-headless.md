# Parallel sessions (worktrees) and headless Claude

## Worktrees — run agents in parallel without collisions

Each worktree is an isolated checkout of the repo (created under `.claude/worktrees/`, gitignored), so two sessions never edit the same files.

```bash
claude --worktree login-specs      # terminal 1: e.g. automation-agent writing login specs
claude --worktree api-contracts    # terminal 2: e.g. api-test-agent in parallel
```

- Base each worktree on `Development`. Never merge a worktree branch into `main`.
- When done, merge from a normal (non-worktree) session: "list the worktree branches, show their diffs, merge them into Development".
- Run the automation-reviewer subagent on the merged diff before committing.
- `.env` is not copied into a new worktree; copy `automation/.env` in manually (never commit it).

## Sessions

| Command                            | Use                                                  |
| ---------------------------------- | ---------------------------------------------------- |
| `claude -n retest-sprint-42`       | Name a session                                       |
| `claude --resume retest-sprint-42` | Reopen it later                                      |
| `claude --continue`                | Reopen the last session in this folder               |
| `/branch`                          | Fork the conversation before trying something risky  |
| `/rewind`                          | Restore code + conversation to an earlier checkpoint |

## Headless failure triage

`automation/scripts/triage/triage-failures.js` runs Playwright, collects the failed and flaky tests, and sends them to `claude -p --output-format json` with read-only tools (`Read,Grep,Glob`). Claude categorizes each failure (Product bug / Test-locator bug / Flaky / Environment) and cites the evidence by file:line.

```bash
node automation/scripts/triage/triage-failures.js                          # run all tests, then triage
node automation/scripts/triage/triage-failures.js -- --grep @smoke         # pass Playwright args after --
node automation/scripts/triage/triage-failures.js --results report.json    # triage an existing JSON report
node automation/scripts/triage/triage-failures.js --no-ai                  # failures table only
```

- Output: `outputs/triage/<timestamp>/` → `results.json`, `failures.json`, `triage.md` (gitignored, may hold app data).
- Needs the Claude Code CLI on PATH, or `CLAUDE_BIN=<path>`. Without it, the script still writes the failures table and exits with code 3.
- Exit codes: `0` no failures · `1` failures triaged · `2` usage/IO error · `3` Claude unavailable.
- It never edits code or writes to Jira. Product bugs it finds go to the bug-report-agent for a proper ticket.
- CI (Jenkins): run it after the test stage and archive `outputs/triage/**/triage.md`. The agent needs `ANTHROPIC_API_KEY` set as a credential.
