# SDET Multi-Agent QA System

A multi-agent QA testing system built for **Claude Code in VSCode**. Provide your application URL or source code, and these AI agents will plan, write, automate, and report on testing — end to end.

> **Maintained by:** [BhadaneTushar](https://github.com/BhadaneTushar) &nbsp;|&nbsp; **Last Updated:** March 2026

---

## Table of Contents

- [Quick Start](#quick-start)
- [Setup](#setup)
- [Project Structure](#project-structure)
- [Agents Overview](#agents-overview)
  - [MOM Agent](#1-mom-agent)
  - [User Stories Agent](#2-user-stories-agent)
  - [SRS Agent](#3-srs-agent)
  - [Repo Analysis Agent](#4-repo-analysis-agent)
  - [Test Scenario Agent](#5-test-scenario-agent)
  - [Test Case Generator](#6-test-case-agent)
  - [Automation Agent](#7-automation-agent)
  - [API Test Agent](#8-api-test-agent)
  - [Bug Reporter](#9-bug-report-agent)
  - [Retest Agent](#10-retest-agent)
- [Agent Workflow](#agent-workflow)
- [Automation Framework](#automation-framework)
  - [Site Explorer (Mode A)](#site-explorer-mode-a)
  - [Direct Automation (Mode B)](#direct-automation-mode-b)
  - [Running Tests](#running-tests)
- [Templates & Checklists](#templates--checklists)
- [MCP Server Setup](#mcp-server-setup-jira-figma-github)
- [Configuration](#configuration)
- [Contributing](#contributing)

---

## Quick Start

```bash
# 1. Clone the repo
git clone git@github.com:BhadaneTushar/SDET.git
cd SDET

# 2. Install Python dependencies (for DOCX/XLSX generation)
pip install -r scripts/requirements.txt

# 3. Install automation dependencies
cd automation
npm install
npx playwright install
cp .env.example .env    # Edit with your app URL and credentials
cd ..

# 4. Open in VSCode with Claude Code extension
# 5. Invoke any agent using slash commands:
#    /mom-agent
#    /user-stories-agent
#    /srs-agent
#    /repo-analysis-agent
#    /test-scenario-agent
#    /test-case-agent
#    /automation-agent
#    /api-test-agent
#    /bug-report-agent
#    /retest-agent
```

---

## Setup

### Prerequisites

| Requirement | Version | Needed For |
|-------------|---------|------------|
| Node.js | 18+ | Automation framework (Playwright) |
| npm | 9+ | Automation framework |
| Python | 3.9+ | DOCX/XLSX generation (SRS, MOM, User Stories agents) |
| pip | Latest | Python dependency management |
| VSCode | Latest | IDE |
| Claude Code Extension | Latest | Agent execution |

### Installation

1. **Clone the repository**
   ```bash
   git clone git@github.com:BhadaneTushar/SDET.git
   cd SDET
   ```

2. **Install Python dependencies** (for DOCX/XLSX generation)
   ```bash
   pip install -r scripts/requirements.txt
   ```

3. **Install Playwright and automation dependencies**
   ```bash
   cd automation
   npm install
   npx playwright install        # Downloads browser binaries (Chromium, Firefox, WebKit)
   cd ..
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your values:
   ```env
   BASE_URL=http://localhost:3000          # Your app URL
   API_BASE_URL=http://localhost:3000/api  # Your API base URL
   TEST_USER_EMAIL=testuser@example.com    # Test user credentials
   TEST_USER_PASSWORD=TestPass123!
   TEST_ADMIN_EMAIL=admin@example.com      # Admin credentials
   TEST_ADMIN_PASSWORD=AdminPass123!
   CI=false
   ```

5. **Open in VSCode**
   - Open the `SDET` folder in VSCode
   - Ensure Claude Code extension is installed and active
   - Invoke agents using `/agent-name` slash commands

### Slash Commands

All agents are registered as Claude Code slash commands via `.claude/commands/`:

| Command | Agent |
|---------|-------|
| `/mom-agent` | MOM Agent |
| `/user-stories-agent` | User Stories Agent |
| `/srs-agent` | SRS Agent |
| `/repo-analysis-agent` | Repo Analysis Agent |
| `/test-scenario-agent` | Test Scenario Agent |
| `/test-case-agent` | Test Case Generator |
| `/automation-agent` | Automation Agent |
| `/api-test-agent` | API Test Agent |
| `/bug-report-agent` | Bug Reporter |
| `/retest-agent` | Retest Agent |
| `/scenario-runner-agent` | Scenario Runner |
| `/demo-video-agent` | Demo Video Producer |

### MCP Server Setup (Jira, Figma, GitHub)

Some agents (like **Retest Agent**) require MCP (Model Context Protocol) servers to interact with external services. Here's how to set them up in VSCode:

#### Step 1: Open MCP Search in VSCode

1. Open **Claude Code** in VSCode
2. Type `/` in the chat input to open the command menu
3. Select **MCP Server Search** (or press `Cmd+Shift+P` → search "Claude: MCP")
4. This opens the MCP marketplace where you can browse and install servers

#### Step 2: Install Atlassian (Jira) MCP

1. In the MCP search, search for **"Atlassian"**
2. Click **Install** on the **Atlassian Rovo MCP Server**
3. It will run:
   ```bash
   claude mcp add atlassian -- npx -y @anthropic-ai/mcp-remote@latest https://mcp.atlassian.com/v1/sse
   ```
4. A browser window will open — **log in with your Atlassian account** and authorize access
5. Once authorized, the Jira MCP tools will be available (query issues, update tickets, add comments, transition statuses)

**Used by:** Retest Agent (fetch "Ready for Testing" bugs, update ticket status, add verification comments)

#### Step 3: Install Figma MCP

1. In the MCP search, search for **"Figma"**
2. Click **Install** on the **Figma MCP Server**
3. You'll need a **Figma Personal Access Token**:
   - Go to Figma → **Settings** → **Personal access tokens**
   - Click **Create a new personal access token**
   - Copy the token
4. It will run:
   ```bash
   claude mcp add figma -- npx -y figma-developer-mcp --figma-api-key=YOUR_FIGMA_TOKEN
   ```
5. Replace `YOUR_FIGMA_TOKEN` with your actual token

**Used by:** Any agent that needs design context — extract components, styles, and layouts from Figma files for test case generation or UI validation

#### Step 4: Install GitHub MCP

1. In the MCP search, search for **"GitHub"**
2. Click **Install** on the **GitHub MCP Server**
3. It will run:
   ```bash
   claude mcp add github -- npx -y @anthropic-ai/mcp-remote@latest https://api.githubcopilot.com/mcp/
   ```
4. A browser window will open — **log in with your GitHub account** and authorize access
5. Once authorized, GitHub tools will be available (repos, PRs, issues, branches, commits)

**Used by:** Retest Agent (verify fix commits in deployed branches, read code diffs), Automation Agent (read source code from repos)

#### Verify MCP Servers

After installing, verify your MCP servers are active:

```bash
claude mcp list
```

You should see all three servers listed:

```
atlassian: npx -y @anthropic-ai/mcp-remote@latest https://mcp.atlassian.com/v1/sse
figma: npx -y figma-developer-mcp --figma-api-key=***
github: npx -y @anthropic-ai/mcp-remote@latest https://api.githubcopilot.com/mcp/
```

#### MCP Summary

| MCP Server | Auth Method | What It Enables |
|------------|-------------|-----------------|
| **Atlassian** | OAuth (browser) | Query Jira issues, update tickets, add comments, transition statuses |
| **Figma** | Personal Access Token | Read Figma designs, extract components, get design specs |
| **GitHub** | OAuth (browser) | Access repos, PRs, issues, read code, check branches & commits |

---

## Project Structure

```
SDET/
├── README.md                        # This file
├── CLAUDE.md                        # Claude Code configuration
├── .claude/commands/                # Slash command definitions for Claude Code
│
├── _sdet/                           # Agent system
│   ├── agents/                      # 10 YAML agent definitions (source of truth)
│   │   ├── mom-agent.yaml
│   │   ├── user-stories-agent.yaml
│   │   ├── srs-agent.yaml
│   │   ├── repo-analysis-agent.yaml
│   │   ├── test-scenario-agent.yaml
│   │   ├── test-case-agent.yaml
│   │   ├── automation-agent.yaml
│   │   ├── api-test-agent.yaml
│   │   ├── bug-report-agent.yaml
│   │   └── retest-agent.yaml
│   ├── knowledge/                   # 11 MD knowledge files (one per agent + shared.md)
│   ├── workflows/                   # Workflow packages
│   ├── config/                      # System config
│   └── data/                        # Templates, checklists, project-context template
│
├── automation/                      # Playwright test framework
│   ├── playwright.config.js         # Playwright configuration
│   ├── package.json                 # Dependencies and scripts
│   ├── .env.example                 # Environment template
│   ├── .env                         # Your environment (git-ignored)
│   ├── api/                         # API helper classes
│   │   ├── BaseApi.js               # Base API client (extend this)
│   │   └── [ResourceName]Api.js     # One per API resource (PascalCase)
│   ├── pages/                       # Page Object Model classes
│   │   ├── BasePage.js              # Base page with shared methods
│   │   └── LoginPage.js             # Login page object (sample)
│   ├── tests/
│   │   ├── api/                     # API test specs
│   │   ├── e2e/                     # End-to-end test specs
│   │   └── visual/                  # Visual regression tests
│   ├── fixtures/                    # Test data and auth setup
│   │   ├── test-data.js             # TestDataFactory with Faker.js
│   │   └── auth.setup.js            # Authentication setup fixture
│   ├── utils/                       # Helper utilities
│   │   ├── helpers.js               # General helpers
│   ├── config/                      # Agent config files
│   │   └── qa-retest-config.json   # Retest agent configuration
│   └── explorer/                    # Site Explorer module (Mode A)
│       ├── site-explorer.js         # Main entry point
│       ├── crawler.js               # BFS page crawler
│       ├── page-analyzer.js         # DOM analysis engine
│       ├── login-handler.js         # Auto-login handler
│       ├── report-generator.js      # JSON + Markdown report generator
│       ├── config.js                # Explorer configuration
│       └── screenshots/             # Captured screenshots (git-ignored)
│
├── outputs/                         # Agent output files
│   ├── mom-agent/                   # Minutes of Meeting (.md, .docx)
│   ├── user-stories-agent/          # User stories (.md, .xlsx)
│   ├── srs-agent/                   # SRS documents
│   ├── repo-analysis-agent/         # Architecture maps, component inventories
│   ├── test-scenario-agent/         # High-level test scenarios
│   ├── test-case-agent/         # Manual test cases
│   ├── automation-agent/            # Exploration reports, test coverage
│   ├── api-test-agent/              # API test summaries and coverage
│   ├── bug-report-agent/                # Bug reports
│   └── retest-agent/                # Retest sweep reports
│
├── project-docs/                    # Input documents for MOM & User Stories agents
│   ├── transcripts/                 # Meeting transcripts
│   ├── recordings/                  # Video recording references
│   ├── ba-workflows/                # BA workflow documents
│   ├── client-documents/            # Client-shared specs and docs
│   └── screenshots/                 # Wireframes, mockups
│
├── scripts/                         # Utility scripts
│   ├── md-to-docx.py               # Markdown to DOCX converter (python-docx)
│   └── requirements.txt            # Python dependencies
│
├── templates/                       # Output format templates
│   ├── test-strategy-template.md
│   ├── test-case-template.md
│   ├── bug-report-template.md
│   ├── mom-template.md
│   └── user-story-template.md
│
├── tasks/                           # Step-by-step task workflows
│   ├── create-test-strategy.md
│   ├── generate-test-cases.md
│   ├── write-automation-tests.md
│   ├── report-bugs.md
│   ├── run-retest-sweep.md
│   └── generate-srs.md
│
└── checklists/                      # Testing checklists
    ├── smoke-test.md
    ├── regression.md
    └── release-checklist.md
```

---

## Agents Overview

All 10 agents are **independent** — each agent saves outputs to its own folder and does not trigger other agents.

### 1. MOM Agent

> **Role:** Senior Business Analyst — generates structured Minutes of Meeting

**Accepts:**
- Meeting transcripts (`.md`, `.txt`, `.docx`)
- Call recordings / references
- BA workflow documents
- Client-shared documents
- All from `project-docs/` folder

**Produces:**
| Output | Location |
|--------|----------|
| MOM document (`.md`) | `outputs/mom-agent/MOM-YYYY-MM-DD-topic.md` |
| MOM document (`.docx`, optional) | `outputs/mom-agent/MOM-YYYY-MM-DD-topic.docx` |

**MOM includes:** Header, executive summary, discussion summary, key decisions, action items (with owners & deadlines), open items

**Invoke:** `/mom-agent`

---

### 2. User Stories Agent

> **Role:** Senior Business Analyst & Product Owner — extracts user stories from project documents

**Accepts:**
- Meeting transcripts, MOMs
- BA workflows, client documents
- Any project materials from `project-docs/`

**Produces:**
| Output | Location |
|--------|----------|
| User stories per portal (`.csv`) | `outputs/user-stories-agent/user-stories-[portal-name].csv` |
| User stories grouped by epic (`.md`) | `outputs/user-stories-agent/` |

**Story format:** `As a [role], I want [feature], So that [benefit]` with Given/When/Then acceptance criteria

**Naming:** Epics as `EPIC-[MODULE]`, Stories as `[EPIC-ID]-US-[NUMBER]`

**Portal names:** Read from `## Portals` section in `project-context.md`. If not defined, agent asks the user and updates project-context.md.

**Invoke:** `/user-stories-agent`

---

### 3. SRS Agent

> **Role:** Senior Business Analyst & Requirements Engineer — generates comprehensive SRS documents from project docs

**Accepts:**
- Documents from `project-docs/` only (MOMs, transcripts, BA workflows, client specs)
- Supported formats: `.md`, `.txt`, `.docx`
- Auto-scans `project-docs/` subfolders: `Existing-MoM/`, `transcripts/`, `ba-workflows/`, `client-documents/`, `screenshots/`

**Process:**
1. Scan `project-docs/` and ask user which documents to include
2. Analyze all selected documents — extract requirements, actors, features, constraints
3. Cross-reference across docs — flag conflicts and gaps
4. Generate full SRS (IEEE 830 standard)
5. Convert to DOCX using `python3 scripts/md-to-docx.py`
6. Present for review and iteration

**Produces:**
| Output | Location |
|--------|----------|
| SRS document (`.docx`) — primary | `outputs/srs-agent/SRS-{project}-{date}.docx` |
| SRS document (`.md`) — reference | `outputs/srs-agent/SRS-{project}-{date}.md` |

**SRS includes:** Introduction & scope, functional requirements (FR-MODULE-NNN), non-functional requirements (NFR-CATEGORY-NNN), data model, API interfaces, use cases (UC-NNN), traceability matrix, open items & gaps

**Requires:** `pip install -r scripts/requirements.txt` (python-docx)

**Invoke:** `/srs-agent`

---

### 4. Repo Analysis Agent

> **Role:** Senior Software Architect & Code Analyst — analyzes frontend and backend source code architecture

**Accepts:**
- Frontend source code (React, Vue, Angular, Next.js)
- Backend source code (Express, Django, Spring Boot, NestJS, FastAPI)

**Produces:**
| Output | Location |
|--------|----------|
| Architecture map | `outputs/repo-analysis-agent/` |
| Component inventory | `outputs/repo-analysis-agent/` |
| Dependency graph | `outputs/repo-analysis-agent/` |
| Testability assessment | `outputs/repo-analysis-agent/` |

**Invoke:** `/repo-analysis-agent`

---

### 5. Test Scenario Agent

> **Role:** Senior Test Design Strategist — creates high-level test scenarios before detailed test cases

**Accepts:**
- Architecture analysis outputs
- User stories and SRS documents

**Produces:**
| Output | Location |
|--------|----------|
| Test scenarios per portal (`.csv`) | `outputs/test-scenario-agent/milestone-N/test-scenarios-[portal-name].csv` |
| Traceability matrix | `outputs/test-scenario-agent/milestone-N/` |
| Coverage summary | `outputs/test-scenario-agent/milestone-N/` |

**Scenario categories:** Positive, Negative, Edge Case, Security, Permission, Integration, CRUD, Error Handling

**Portal names:** Read from `project-context.md`. One CSV per portal per milestone.

**Invoke:** `/test-scenario-agent`

---

### 6. Test Case Generator

> **Role:** Senior QA Engineer — generates comprehensive manual test cases from user stories

**Accepts:**
- User stories from `outputs/user-stories-agent/`
- Test scenarios from `outputs/test-scenario-agent/`
- Reference test cases from `project-docs/Milestone N/` (Excel format)
- SRS documents from `outputs/srs-agent/`

**Produces:**
| Output | Location |
|--------|----------|
| Test cases per portal (`.xlsx`) | `outputs/test-case-agent/milestone-N/[Portal-Name]_TestCases.xlsx` |
| Test cases per portal (`.md`) | `outputs/test-case-agent/milestone-N/TestCases-[Portal]-Milestone-N.md` |

**XLSX format (per portal):**
- **Dashboard sheet** — COUNTIF summary by Type (Functional/Validation/UI/API), Issue Status (Pass/Fail), Severity (S0-S3)
- **Feature sheets** — one sheet per feature/module with columns: Sr. No, MODULE, DESCRIPTION, TYPE, SEVERITY, PRE-REQUISITE, EXPECTATIONS/VERIFICATION POINTS, STATUS, Jira Link, Regression Status, Jira Link

**Coverage per feature:**
- 2-3 positive scenarios
- 3-4 negative scenarios
- 2-3 edge/boundary cases
- 1 CRUD lifecycle scenario (where applicable)
- 1 security scenario
- 1 error handling scenario

**Invoke:** `/test-case-agent`

---

### 7. Automation Agent

> **Role:** Senior QA Automation Engineer — writes Playwright tests using Page Object Model (POM)

**Supports two modes:**

| | Mode A: Exploratory | Mode B: Direct Automation |
|--|---------------------|--------------------------|
| **How** | Launches a real browser, logs in, crawls the app | Reads your source code directly |
| **Best for** | No source code available, want comprehensive discovery | Have source code, know what to test |
| **Input** | URL + credentials | Source code path + feature name |
| **Process** | Crawl -> Screenshot -> Analyze -> Test cases -> Review -> Automation | Read code -> Page objects -> Test specs |

**Accepts:**
- Application URL and login credentials (Mode A)
- Frontend/backend source code (Mode B)
- Existing test cases from Test Case Generator

**Produces:**
| Output | Location |
|--------|----------|
| Exploration report (JSON + MD) | `outputs/automation-agent/` |
| Screenshots | `automation/explorer/screenshots/` |
| Test cases from exploration | `outputs/automation-agent/test-cases-from-exploration.md` |
| Page Object classes | `automation/pages/` |
| E2E test specs | `automation/tests/e2e/` |

**Critical Rule:** If login fails, the agent takes a screenshot, saves a failure report, and **stops immediately**. No crawling or test generation occurs until credentials are fixed.

**Invoke:** `/automation-agent`

---

### 8. API Test Agent

> **Role:** Senior API Test Engineer — writes Playwright API tests from Swagger, Postman, source code, or manual specs

**Supports four input modes:**

| | Swagger/OpenAPI | Postman Collection | Source Code | Manual |
|--|-----------------|-------------------|-------------|--------|
| **How** | Parses JSON/YAML spec to discover endpoints | Converts collection to Playwright tests | Analyzes routes, controllers, models | User describes endpoints in chat |
| **Best for** | API-first projects with OpenAPI docs | Teams already using Postman | Have backend source code | Quick ad-hoc API testing |
| **Input** | Swagger JSON/YAML file or URL | Postman collection JSON | Backend source code path | Endpoint descriptions |

**Accepts:**
- Swagger/OpenAPI specs (JSON/YAML)
- Postman collections (JSON export)
- Backend source code (Express, Django, Spring Boot, NestJS, FastAPI)
- Manual endpoint descriptions

**Produces:**
| Output | Location |
|--------|----------|
| API helper classes | `automation/api/` |
| API test specs | `automation/tests/api/` |
| API test summary report | `outputs/api-test-agent/` |

**Test categories per endpoint:**
- CRUD Lifecycle (Create → Read → Update → Delete)
- Validation (missing fields, invalid types, boundaries)
- Auth (no token, invalid token, wrong role)
- Error handling (404, 409, 400)
- Query & filtering (pagination, sorting, search)

**Invoke:** `/api-test-agent`

---

### 9. Bug Reporter

> **Role:** Senior QA Bug Hunter — analyzes issues and creates comprehensive bug reports with Jira integration

**Three input modes:**

| Mode | Source | What Happens |
|------|--------|-------------|
| **User Description** | User describes the bug in chat | Agent searches frontend/backend repos for root cause |
| **Test Failure** | Automated Playwright test fails | Agent reads failed test, determines genuine bug vs flaky test |
| **Manual Testing** | User provides steps + evidence | Agent analyzes evidence and searches codebase |

**Produces:**
| Output | Location |
|--------|----------|
| Bug reports (`.docx` + `.md`) | `outputs/bug-report-agent/BugReport-[Module]-[Date].docx` |
| Bug summary with trends | `outputs/bug-report-agent/` |
| Jira ticket (after user confirmation) | Created via Jira MCP or curl fallback |

**Bug report template:**
- **Title:** `[BUG-MODULE-NNN] Feature Name || Summary`
- **Bug Details:** Severity (S0-S3), Priority (P1-P4), Type, Sprint, Linked User Story, Portal, Module, Environment
- **Steps to Reproduce** — specific, numbered steps
- **Expected Result / Actual Result**
- **Technical Analysis** — UI code analysis (component + line), API analysis (endpoint + response), Database analysis
- **Evidence** — Test Case ID, screenshots, video, console errors, network logs, server logs
- **Suggested Fix** — which files to change and why

**Jira Integration:** After user confirms, logs bug to Jira with full field mapping (severity, priority, sprint, user story link, portal labels, component, environment). Falls back to curl if MCP unavailable.

**Invoke:** `/bug-report-agent`

---

### 10. Retest Agent

> **Role:** Senior Automation Engineer & Release Gatekeeper — validates bug fixes, verifies deployments, retests via browser, manages Jira lifecycle, reports to Google Chat

**Two input modes:**
1. **User provides specific ticket(s)** — paste Jira numbers (e.g., PROJ-123) or URLs
2. **Auto-fetch** — agent fetches all bugs in "Ready for Testing" assigned to the current user

**6-Phase Workflow:**

| Phase | What it Does |
|-------|-------------|
| 1. Load Config | Reads and validates `qa-retest-config.json` |
| 2. Jira Query | Fetches tickets (user-provided or auto-fetch assigned to current user) |
| 3. Deploy Check | Verifies fix commits exist in deployed branches (FE + BE repos) |
| 4. Retest | Code analysis (diff review) → Browser retest (login → reproduce → verify) → Regression check → Evidence collection |
| 5. Ticket Update | Attaches evidence to Jira, transitions to DONE/REOPEN, creates regression tickets |
| 6. Report | Generates XLSX + MD report, sends Google Chat summary |

**Accepts:**
- Specific Jira ticket numbers/URLs OR auto-fetches assigned "Ready for Testing" bugs
- Config file at `automation/config/qa-retest-config.json`

**Produces:**
| Output | Location |
|--------|----------|
| Retest sweep report (`.xlsx` + `.md`) | `outputs/retest-agent/retest-report-YYYY-MM-DD.*` |
| Evidence per ticket | `outputs/retest-agent/evidence/{TICKET_ID}/` (screenshots, console errors, network logs, code diff) |
| Google Chat notifications | Sent to configured webhook (summary + approval requests) |
| Jira comments + transitions + attachments | Updated directly on tickets with evidence files attached |

**Config file** (`automation/config/qa-retest-config.json`):
```json
{
  "JIRA_PROJECT_KEY": "PROJ",
  "QA_ENV_URL": "https://your-qa-env.com/",
  "QA_USERNAME": "qa@example.com",
  "QA_PASSWORD": "password",
  "FE_REPO_BRANCH": "main",
  "BE_REPO_BRANCH": "qa",
  "GOOGLE_CHAT_WEBHOOK_URL": "https://chat.googleapis.com/...",
  "FE_REPO_URL": "https://github.com/org/frontend.git",
  "BE_REPO_URL": "https://github.com/org/backend.git"
}
```

**Critical Rule:** Login failure = STOP (same rule as Automation Agent). Takes screenshot, saves failure report, halts all retesting.

**Invoke:** `/retest-agent`

---

## Project Context (`project-context.md`)

Before using any agent, fill in `project-context.md` at the project root. This file is loaded by **ALL agents** and defines:

| Section | What it Configures |
|---------|--------------------|
| **Project Info** | Name, repo URL, team |
| **Tech Stack** | Frontend/backend frameworks, database, API style, auth, hosting |
| **URLs & Environments** | Local, QA, Staging, Production, API base URLs |
| **Test Credentials** | Role-based test accounts (user, admin, read-only) |
| **Portals** | Application portals (e.g., Super Admin Portal, Provider Portal, Patient App). Once set, ALL agents use these names consistently. |
| **Conventions** | ID formats, locator strategy, branch strategy |
| **Jira / Project Management** | Project key, bug workflow, sprint duration |
| **Current Phase** | Which phase the project is in (Discovery, Planning, Test Design, Automation, Execution) |

**Portal names are project-specific** — agents read them from project-context.md. If not defined, agents will ask you and update the file.

---

## Google Chat Notifications

All agents send **Google Chat webhook notifications** when they need your approval — so you get alerted even if you're not watching the terminal.

**Setup:** Add your webhook URL to `automation/config/qa-retest-config.json` or `.env`:
```json
{
  "GOOGLE_CHAT_WEBHOOK_URL": "https://chat.googleapis.com/v1/spaces/..."
}
```

**When notifications are sent:**
- Config or settings need confirmation
- Draft output ready for review (bug reports, test cases, SRS, etc.)
- Agent needs you to choose between options
- Any point where the agent is blocked waiting for your response

If no webhook is configured, agents skip notifications silently.

---

## Agent Workflow

```
Project Documents (transcripts, recordings, BA workflows)
       |
       +---> /mom-agent -----------> Minutes of Meeting ---+
       |                                                    |
       +---> /user-stories-agent --> Epics & User Stories --+
                |                                           |
                v                                           v
       /srs-agent ----------------> SRS Document
                |
                v
Your Application (URL or source code)
       |
       v
 /repo-analysis-agent --> Architecture Map & Component Inventory
       |
       v
 /test-scenario-agent --> High-Level Test Scenarios
       |
       v
 /test-case-agent --> Detailed Test Cases
       |
       +---> /automation-agent ----> Playwright E2E Tests
       |
       +---> /api-test-agent ------> Playwright API Tests
              |
              v
       /bug-report-agent --------------> Structured Bug Reports
              |
              v
       /retest-agent --------------> Verify Fixes, Update Jira, Report
```

### Recommended Order for New Projects

1. `/mom-agent` — Document meetings and decisions
2. `/user-stories-agent` — Extract user stories and acceptance criteria
3. `/srs-agent` — Generate SRS from project documents
4. `/repo-analysis-agent` — Analyze codebase architecture
5. `/test-scenario-agent` — Create high-level test scenarios
6. `/test-case-agent` — Generate detailed test cases
7. `/automation-agent` — Automate E2E test cases with Playwright
8. `/api-test-agent` — Write API tests from Swagger/Postman/source code
9. `/bug-report-agent` — Report any bugs found
10. `/retest-agent` — Verify bug fixes and close the loop

---

## Automation Framework

### Site Explorer (Mode A)

The Site Explorer launches a real browser, logs into your app, crawls pages, and generates a detailed report.

```bash
cd automation

# Basic exploration (no auth)
npm run explore -- --url https://myapp.com

# With authentication
npm run explore -- --url https://myapp.com --email user@test.com --password Pass123!

# Quick scan (depth 1, max 10 pages)
npm run explore:quick -- --url https://myapp.com

# Deep scan (depth 5, max 100 pages)
npm run explore:deep -- --url https://myapp.com

# Custom limits
npm run explore -- --url https://myapp.com --max-depth 2 --max-pages 20
```

**CLI Options:**

| Flag | Description | Default |
|------|-------------|---------|
| `--url` | Application URL (required) | — |
| `--email` | Login email/username | — |
| `--password` | Login password | — |
| `--login-path` | Explicit login page path | Auto-detected |
| `--max-depth` | Max crawl depth | 3 |
| `--max-pages` | Max pages to visit | 50 |
| `--headless` | Run headless (no visible browser) | false |
| `--output-dir` | Custom output directory | `outputs/automation-agent/` |

**What it extracts per page:**
- Links (navigation and content)
- Buttons (text, type, test IDs)
- Forms (fields, types, required, labels, validation attributes)
- Tables (headers, row counts)
- Interactive elements (dropdowns, tabs, modals, accordions)
- Headings (h1-h6 hierarchy)
- ARIA landmarks
- UI patterns (pagination, search, sorting, filters, breadcrumbs)

**Login failure behavior:**
If login fails, the explorer takes a screenshot, saves a failure report (JSON + MD), and exits with code 1. It does **not** continue crawling.

---

### Direct Automation (Mode B)

When you have source code, the agent reads it directly to:
1. Identify UI components, selectors, and user flows
2. Create Page Object classes in `automation/pages/`
3. Write test specs in `automation/tests/e2e/`

Page Objects follow the POM pattern extending `BasePage.js`.

---

### Running Tests

```bash
cd automation

# Run all tests
npm test

# Run E2E tests only
npm run test:e2e

# Run API tests only
npm run test:api

# Run with visible browser
npm run test:headed

# Run interactive UI mode
npm run test:ui

# Run specific browser
npm run test:chromium
npm run test:firefox
npm run test:webkit

# View HTML report
npm run report

# Record tests with codegen
npm run codegen
```

**Browser matrix** (configured in `playwright.config.js`):
- Chromium (Desktop Chrome)
- Firefox (Desktop Firefox)
- WebKit (Desktop Safari)
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

---

## Templates & Checklists

### Templates (`templates/`)

| Template | Used By |
|----------|---------|
| `test-strategy-template.md` | Test Scenario Agent |
| `test-case-template.md` | Test Case Generator |
| `bug-report-template.md` | Bug Reporter |
| `mom-template.md` | MOM Agent |
| `user-story-template.md` | User Stories Agent |

### Checklists (`checklists/`)

| Checklist | Purpose |
|-----------|---------|
| `smoke-test.md` | Quick verification after deployment |
| `regression.md` | Full regression before release |
| `release-checklist.md` | Pre-release sign-off checklist |

### Tasks (`tasks/`)

Step-by-step guided workflows:

| Task | Guides Through |
|------|----------------|
| `create-test-strategy.md` | Building test scenarios with Test Scenario Agent |
| `generate-test-cases.md` | Generating test cases with Test Case Generator |
| `write-automation-tests.md` | Writing Playwright tests with Automation Agent |
| `report-bugs.md` | Reporting bugs with Bug Reporter |
| `run-retest-sweep.md` | Running QA retest sweep with Retest Agent |
| `generate-srs.md` | Generating SRS document with SRS Agent |

---

## Configuration

### Environment Variables (`.env`)

```env
# Application URLs
BASE_URL=http://localhost:3000
API_BASE_URL=http://localhost:3000/api

# Test credentials
TEST_USER_EMAIL=testuser@example.com
TEST_USER_PASSWORD=TestPass123!
TEST_ADMIN_EMAIL=admin@example.com
TEST_ADMIN_PASSWORD=AdminPass123!

# CI/CD
CI=false
```

### Playwright Config

The `automation/playwright.config.js` is pre-configured with:
- Parallel test execution
- Retry on CI (2 retries)
- Screenshots on failure
- Video retained on failure
- Trace on first retry
- Auth setup project (runs before all tests)

---

## Contributing

1. Keep agent definitions in `_sdet/agents/` as YAML files
2. Keep slash commands in `.claude/commands/` mirroring agent names
3. All agent outputs go to `outputs/<agent-name>/`
4. Automation code follows CommonJS (`require/module.exports`), JavaScript ES6+
5. Page Objects extend `BasePage.js` and use POM pattern
6. Test files named `feature-name.spec.js`
7. Page Objects named `PageName.js` (PascalCase)

---

Built with Claude Code and Playwright.
