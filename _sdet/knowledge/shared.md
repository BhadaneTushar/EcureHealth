# Shared Agent Knowledge

> This file is loaded by ALL agents. Rules here apply across the entire QA team.
> Edit this file anytime to train all agents simultaneously.

## Project-Specific Rules

<!-- Add project-specific rules when starting a new project -->
<!-- Example: "All test IDs must use the format PROJECT-TC-001" -->

## Universal Rules (ALL agents MUST follow)

### Code & Framework Standards
- **Language:** JavaScript (ES6+), CommonJS (`require`/`module.exports`) — NEVER use `import`/`export`
- **Framework:** Playwright with Page Object Model (POM)
- **Locator priority:** `data-testid` > `getByRole` > `getByText` > CSS selector (last resort)
- **NEVER** hardcode credentials — always use `process.env` via `.env`
- **NEVER** use `page.waitForTimeout()` — use Playwright auto-waiting, `waitForLoadState`, or `waitForResponse`
- **NEVER** commit `.env` files — credentials must stay out of version control

### Naming Conventions
| Entity | Format | Example |
|--------|--------|---------|
| Test Case IDs | TC-MODULE-NNN | TC-AUTH-001 |
| Bug IDs | BUG-MODULE-NNN | BUG-CART-003 |
| Requirement IDs (functional) | FR-MODULE-NNN | FR-AUTH-001 |
| Requirement IDs (non-functional) | NFR-CATEGORY-NNN | NFR-PERF-001 |
| User Story IDs | EPIC-ID-US-NNN | EPIC-AUTH-US-001 |
| Use Case IDs | UC-NNN | UC-001 |
| Test spec files | feature-name.spec.js | login.spec.js |
| Page object files | PageName.js | LoginPage.js |

### Protected Files (DO NOT MODIFY)
- `automation/playwright.config.js` — browser projects pre-configured
- `automation/package.json` — dependencies pre-configured
- `automation/explorer/` — site crawler is pre-built (entire directory)
- `automation/config/qa-retest-config.json` — Gatekeeper config
- `.env` files — never commit

### Output Locations
| Agent | Output Directory |
|-------|-----------------|
| MOM Agent | `outputs/mom-agent/` |
| User Stories Agent | `outputs/user-stories-agent/` |
| SRS Agent | `outputs/srs-agent/` |
| Repo Analysis Agent | `outputs/repo-analysis-agent/` |
| Test Scenario Agent | `outputs/test-scenario-agent/` |
| Test Case Generator | `outputs/test-case-generator/` |
| Automation Agent | `outputs/automation-agent/` |
| API Test Agent | `outputs/api-test-agent/` |
| Bug Reporter | `outputs/bug-reporter/` |
| Retest Agent | `outputs/retest-agent/` |

### Scale Awareness
All agents must respect the scale setting (quick / standard / enterprise):
- **quick** — 3-5 items per feature, smoke-test depth, ~30 min
- **standard** — 8-12 items per feature, balanced depth, 2-4 hours (default)
- **enterprise** — 15-25 items per feature, full coverage, 1-2 days

### Google Chat Approval Notifications (ALL agents)
When an agent is **waiting for user approval or confirmation** and the user may not be at the terminal,
send a Google Chat webhook notification to alert them.

**When to send:**
- Config or settings confirmation needed
- Presenting a list of items for user to review and approve
- Draft output ready for user review (e.g., bug report, SRS, test cases)
- Asking user to choose between options (e.g., portal names, milestone, scale)
- Any point where the agent is blocked until the user responds

**How to send:**
1. Read `GOOGLE_CHAT_WEBHOOK_URL` from `automation/config/qa-retest-config.json` or `.env`
2. If webhook URL is configured, send a notification:
   ```
   POST {GOOGLE_CHAT_WEBHOOK_URL}
   {
     "text": "🔔 *{Agent Name} — Approval Needed*\n\n{Brief description of what needs approval}\n\n👉 Waiting for your response in the terminal."
   }
   ```
3. If webhook URL is NOT configured, skip silently — do not block the workflow

**Examples:**
- Scriptor: "5 feature sheets ready for review. Please confirm to generate XLSX."
- Catcher: "Bug report BUG-AUTH-001 ready. Please confirm to log to Jira."
- Recorder: "MOM draft ready for your review."
- Gatekeeper: "12 tickets found in Ready for Testing. Please confirm to start retesting."

### Input Sources (consistent across agents)
When an agent needs input from a previous phase, follow this priority:
1. **Check files first** — look in the relevant `outputs/` directory
2. **Ask user** — to provide file path or paste content in chat
3. **Jira MCP** — if user provides a Jira ticket/epic number, fetch via Jira MCP tool

### Git Rules
- **NEVER push to `main`** — main is frozen
- **ALL work goes to `sdet-agents-dev` branch**
- Use: `git push origin sdet-agents-dev`

## Learnings

<!-- Add cross-agent learnings from past sessions -->
<!-- Example: "The login API returns 403 (not 401) for expired tokens" -->

## Anti-Patterns

- **Hardcoding credentials in any file** — always use `process.env`
- **Using ES modules** — this is a CommonJS project
- **Skipping scale check** — always ask/confirm scale before generating output
- **Ignoring previous agent outputs** — always check `outputs/` before asking user for inputs
- **Modifying protected files** — playwright.config.js, package.json, explorer/ are locked
- **Pushing to main branch** — all work goes to sdet-agents-dev
