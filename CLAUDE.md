# SDET Multi-Agent QA System

## Project Overview
- BMAD-inspired multi-agent QA testing system
- 18 specialized agents + 1 orchestrator (Nexus) + 1 quality gate (Challenger) = 20 agents
- Built for Claude Code in VSCode
- Agents: Nexus, Planner, Scriptor, Automator, Requester, Feeder, Catcher, Recorder, Narrator, Specifier, Gatekeeper, Challenger, Scanner, Sentinel, Strategist, Guardian, Benchmark, Tracker, Auditor, Librarian

## Git Rules (CRITICAL)
- **NEVER push to `main`** — main is frozen
- ALL work goes to `sdet-agents-dev` branch
- Branch from main, push to sdet-agents-dev only
- Tushar merges to main when ready
- Use: `git push origin sdet-agents-dev`

## Agent System (`_sdet/`)
- `_sdet/agents/` — 20 YAML agent definitions (source of truth)
- `_sdet/knowledge/` — 21 MD knowledge files (one per agent + shared.md)
- `_sdet/workflows/` — 7 workflow packages (workflow.yaml + instructions.md + checklist.md)
- `_sdet/teams/` — 7 team configs for party mode
- `_sdet/tasks/` — 3 task files (adversarial-review, project-state-scan, scale-check)
- `_sdet/config/` — sdet-config.yaml + scale-profiles.yaml
- `_sdet/data/` — templates, checklists, project-context template
- `_sdet/skills/` — skill-manifest.yaml (internal mapping)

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
5. `/qa-architect` — create test strategy
6. `/risk-analysis-agent` — dedicated risk scoring per module
7. `/test-scenario-agent` — create high-level test scenarios
8. `/test-case-generator` — generate detailed test cases
9. `/test-data-agent` — generate test data & fixtures
10. `/automation-agent` — write Playwright E2E tests
11. `/api-test-agent` — write API tests
12. `/security-test-agent` — security testing (OWASP Top 10)
13. `/performance-test-agent` — load & performance testing
14. `/change-impact-agent` — analyze code changes for regression
15. `/bug-reporter` — report bugs found
16. `/retest-agent` — verify bug fixes & release gate
17. `/test-coverage-agent` — track coverage & detect gaps
18. `/knowledge-base-agent` — update knowledge base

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
