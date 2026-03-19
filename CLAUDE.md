# SDET Multi-Agent QA System

## Project Overview
- BMAD-inspired multi-agent QA testing system
- 10 specialized agents — each independent, no inter-agent handoffs
- Built for Claude Code in VSCode
- Agents: Recorder, Narrator, Specifier, Scanner, Strategist, Scriptor, Automator, Requester, Catcher, Gatekeeper

## Git Rules (CRITICAL)
- **NEVER push to `main`** — main is frozen
- ALL work goes to `sdet-agents-dev` branch
- Branch from main, push to sdet-agents-dev only
- Tushar merges to main when ready
- Use: `git push origin sdet-agents-dev`

## Workflow Conventions
- When asked to review or process items one-by-one, DO NOT batch-process all items at once. Wait for user feedback/discussion on each item before proceeding to the next.
- When asked to write a bug report or file a Jira ticket, START WRITING the report immediately after minimal analysis. Do not spend excessive time analyzing code, asking clarifying questions, or loading context before producing the deliverable.
- When the user shares a design preference or rejects an approach (e.g., 'I don't like this flow'), immediately pivot to asking what they want instead. Do not re-explain or defend the rejected approach.
- When MCP servers fail to connect, immediately fall back to CLI workarounds (e.g., curl for Jira API, gcloud CLI for Google Drive) rather than repeatedly retrying the MCP connection.
- When working with Git branches, always confirm the target branch name with the user before pushing to any branch other than `sdet-agents-dev`.

## Agent System (`_sdet/`)
- `_sdet/agents/` — 10 YAML agent definitions (source of truth)
- `_sdet/knowledge/` — 11 MD knowledge files (one per agent + shared.md)
- `_sdet/workflows/` — 7 workflow packages (workflow.yaml + instructions.md + checklist.md)
- `_sdet/teams/` — 5 team configs for party mode
- `_sdet/tasks/` — 2 task files (project-state-scan, scale-check)
- `_sdet/config/` — sdet-config.yaml + scale-profiles.yaml
- `_sdet/data/` — templates, checklists, project-context template
- `_sdet/skills/` — skill-manifest.yaml (internal mapping)

## Project Context (`project-context.md`)
- Single source of truth for project-specific settings loaded by ALL agents
- **Portals section** — defines application portals (e.g., Super Admin Portal, Provider Portal); agents read portal names from here
- **Tech Stack** — frontend/backend repo paths for Bug Reporter and Repo Analysis agents
- **Jira / Project Management** — project key, sprint duration, bug workflow
- **Test Credentials** — role-based credentials for automation
- **Conventions** — ID formats, locator strategy, branch strategy

## Google Chat Notifications
- ALL agents send Google Chat webhook notifications when waiting for user approval
- Webhook URL read from `automation/config/qa-retest-config.json` or `.env` (`GOOGLE_CHAT_WEBHOOK_URL`)
- If no webhook configured, agents skip silently (no blocking)

## Automation Framework Conventions
- **Language:** JavaScript (ES6+), CommonJS (`require`/`module.exports`)
- **Framework:** Playwright (in `automation/`)
- **Pattern:** Page Object Model (POM) — all pages extend BasePage.js
- **Locator priority:** data-testid > getByRole > getByText > CSS (last resort)
- **NEVER** hardcode credentials — always use `process.env` via `.env`
- **NEVER** use `page.waitForTimeout()` — use Playwright auto-waiting
- **Test files:** `automation/tests/e2e/feature-name.spec.js` (kebab-case)
- **Page objects:** `automation/pages/PageName.js` (PascalCase, extends BasePage)
- **Fixtures:** `automation/fixtures/` (test-data.js, auth.setup.js)
- **Test naming:** `should [expected behavior] when [condition]`
- **Test tags:** `@smoke`, `@regression`, `@critical` for suite building

## Protected Files (DO NOT MODIFY unless user explicitly asks)
- `automation/playwright.config.js` — browser projects pre-configured
- `automation/package.json` — dependencies pre-configured
- `automation/explorer/` — site crawler is pre-built (entire directory)
- `automation/config/qa-retest-config.json` — Gatekeeper config
- `.env` files — never commit credentials

## Key Paths
| Purpose | Path |
|---------|------|
| Agent definitions | `_sdet/agents/<name>.yaml` |
| Agent knowledge | `_sdet/knowledge/<name>.md` |
| Shared knowledge | `_sdet/knowledge/shared.md` |
| Workflows | `_sdet/workflows/<name>/` |
| Agent manifest | `_sdet/agents/agent-manifest.yaml` |
| System config | `_sdet/config/sdet-config.yaml` |
| Scale profiles | `_sdet/config/scale-profiles.yaml` |
| Templates | `_sdet/data/templates/` |
| Checklists | `_sdet/data/checklists/` |
| Automation code | `automation/` |
| Agent outputs | `outputs/<agent-name>/` |
| Project context | `project-context.md` (root) |

## Workflow Order (recommended for new projects)
1. `/mom-agent` — capture meeting notes
2. `/user-stories-agent` — extract user stories
3. `/srs-agent` — generate SRS document
4. `/repo-analysis-agent` — analyze codebase architecture
5. `/test-scenario-agent` — create high-level test scenarios
6. `/test-case-generator` — generate detailed test cases
7. `/automation-agent` — write Playwright E2E tests
8. `/api-test-agent` — write API tests
9. `/bug-reporter` — report bugs found
10. `/retest-agent` — verify bug fixes & release gate

## Running Tests
```bash
cd automation
npm test                    # all tests
npm run test:e2e           # E2E tests only
npm run test:headed        # with visible browser
npm run test:ui            # interactive Playwright UI
npm run test:chromium      # chromium only
npm run test:firefox       # firefox only
npm run test:webkit        # webkit only
npm run report             # view HTML report
```

## Scale System
- **quick** — smoke test level, 3-5 test cases per feature, ~30 min
- **standard** — balanced depth, 8-12 test cases per feature, 2-4 hours (default)
- **enterprise** — full regression + security + performance, 15-25 test cases, 1-2 days
