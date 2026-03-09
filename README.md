# SDET Multi-Agent QA System

A multi-agent QA testing system built for **Claude Code in VSCode**. Provide your application URL or source code, and these AI agents will plan, write, automate, and report on testing — end to end.

> **Maintained by:** [BhadaneTushar](https://github.com/BhadaneTushar) &nbsp;|&nbsp; **Last Updated:** March 2026

---

## Table of Contents

- [Quick Start](#quick-start)
- [Setup](#setup)
- [Project Structure](#project-structure)
- [Agents Overview](#agents-overview)
  - [Automation Agent](#1-automation-agent)
  - [API Test Agent](#2-api-test-agent)
  - [QA Architect](#3-qa-architect)
  - [Test Case Generator](#4-test-case-generator)
  - [Test Data Agent](#5-test-data-agent)
  - [Bug Reporter](#6-bug-reporter)
  - [MOM Agent](#7-mom-agent)
  - [User Stories Agent](#8-user-stories-agent)
  - [Retest Agent](#9-retest-agent)
  - [SRS Agent](#10-srs-agent)
  - [Repo Analysis Agent](#11-repo-analysis-agent)
  - [Risk Analysis Agent](#12-risk-analysis-agent)
  - [Test Scenario Agent](#13-test-scenario-agent)
  - [Security Test Agent](#14-security-test-agent)
  - [Performance Test Agent](#15-performance-test-agent)
  - [Change Impact Agent](#16-change-impact-agent)
  - [Test Coverage Agent](#17-test-coverage-agent)
  - [Knowledge Base Agent](#18-knowledge-base-agent)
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
#    /automation-agent
#    /api-test-agent
#    /test-case-generator
#    /qa-architect
#    /bug-reporter
#    /test-data-agent
#    /mom-agent
#    /user-stories-agent
#    /retest-agent
#    /srs-agent
#    /repo-analysis-agent
#    /risk-analysis-agent
#    /test-scenario-agent
#    /security-test-agent
#    /performance-test-agent
#    /change-impact-agent
#    /test-coverage-agent
#    /knowledge-base-agent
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
| `/automation-agent` | Automation Agent |
| `/api-test-agent` | API Test Agent |
| `/test-case-generator` | Test Case Generator |
| `/qa-architect` | QA Architect |
| `/test-data-agent` | Test Data Agent |
| `/bug-reporter` | Bug Reporter |
| `/mom-agent` | MOM Agent |
| `/user-stories-agent` | User Stories Agent |
| `/retest-agent` | Retest Agent |
| `/srs-agent` | SRS Agent |
| `/repo-analysis-agent` | Repo Analysis Agent |
| `/risk-analysis-agent` | Risk Analysis Agent |
| `/test-scenario-agent` | Test Scenario Agent |
| `/security-test-agent` | Security Test Agent |
| `/performance-test-agent` | Performance Test Agent |
| `/change-impact-agent` | Change Impact Agent |
| `/test-coverage-agent` | Test Coverage Agent |
| `/knowledge-base-agent` | Knowledge Base Agent |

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
├── BMAD.md                          # Master guide for the agent system
├── .claude/commands/                # Slash command definitions for Claude Code
│
├── agents/                          # Agent prompt definitions
│   ├── automation-agent.md          # Playwright test automation (dual-mode)
│   ├── qa-architect.md              # Test strategy and risk analysis
│   ├── test-case-generator.md       # Manual test case generation
│   ├── test-data-agent.md           # Test data and fixtures
│   ├── bug-reporter.md              # Bug report generation
│   ├── mom-agent.md                 # Minutes of Meeting
│   ├── user-stories-agent.md        # User story extraction
│   ├── retest-agent.md              # QA Retest Sentinel
│   └── srs-agent.md                 # SRS document generator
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
│   ├── automation-agent/            # Exploration reports, test coverage
│   ├── api-test-agent/              # API test summaries and coverage
│   ├── qa-architect/                # Test strategy documents
│   ├── test-case-generator/         # Manual test cases
│   ├── test-data-agent/             # Data model documentation
│   ├── bug-reporter/                # Bug reports
│   ├── mom-agent/                   # Minutes of Meeting (.md, .docx)
│   ├── user-stories-agent/          # User stories (.md, .xlsx)
│   ├── retest-agent/                # Retest sweep reports
│   ├── srs-agent/                   # SRS documents
│   ├── repo-analysis-agent/         # Architecture maps, component inventories
│   ├── risk-analysis-agent/         # Risk matrices, heat maps
│   ├── test-scenario-agent/         # High-level test scenarios
│   ├── security-test-agent/         # Security assessments, OWASP reports
│   ├── performance-test-agent/      # Performance plans, benchmarks
│   ├── change-impact-agent/         # Impact analysis, regression scope
│   ├── test-coverage-agent/         # Coverage reports, gap analysis
│   └── knowledge-base-agent/        # Patterns, trends, lessons learned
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

### 1. Automation Agent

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

**Hands off to:** Bug Reporter (bugs found), Test Data Agent (data needed), QA Architect (coverage gaps)

---

### 2. API Test Agent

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

**Hands off to:** Bug Reporter (API bugs), Test Data Agent (API fixtures), Adversarial Reviewer (coverage review)

---

### 3. QA Architect

> **Role:** Senior QA Architect — creates test strategies and risk assessments

**Accepts:**
- Frontend code (components, routes, state management, API calls)
- Backend code (controllers, services, models, routes, middleware)

**Produces:**
| Output | Location |
|--------|----------|
| Test strategy document | `outputs/qa-architect/` |
| Feature-to-test mapping table | `outputs/qa-architect/` |
| Risk assessment matrix | `outputs/qa-architect/` |
| Recommended test counts per area | `outputs/qa-architect/` |

**Invoke:** `/qa-architect`

**Hands off to:** Test Case Generator, Automation Agent, Test Data Agent

---

### 4. Test Case Generator

> **Role:** Senior QA Engineer — generates comprehensive manual test cases

**Accepts:**
- Frontend code (components, forms, validations)
- Backend code (API handlers, business logic)
- Requirements / user stories

**Produces:**
| Output | Location |
|--------|----------|
| Manual test cases (TC-MODULE-NNN format) | `outputs/test-case-generator/` |
| Summary table (by priority & category) | `outputs/test-case-generator/` |

**Coverage per feature:**
- 2-3 positive scenarios
- 3-4 negative scenarios
- 2-3 edge/boundary cases
- 1 security scenario
- 1 error handling scenario

**Invoke:** `/test-case-generator`

**Hands off to:** Automation Agent (automate cases), Test Data Agent (data needs)

---

### 5. Test Data Agent

> **Role:** Test Data Engineer — generates test data, fixtures, mocks, and factories

**Accepts:**
- Backend models/schemas (Mongoose, Sequelize, Prisma, SQL)
- Entity relationships, field types, constraints

**Produces:**
| Output | Location |
|--------|----------|
| TestDataFactory (Faker.js) | `automation/fixtures/test-data.js` |
| Mock API responses | `automation/fixtures/mock-responses.js` |
| Auth setup fixture | `automation/fixtures/auth.setup.js` |
| Per-entity data files | `automation/fixtures/[entity].data.js` |
| Data model documentation | `outputs/test-data-agent/` |

**Invoke:** `/test-data-agent`

**Hands off to:** Automation Agent (E2E fixtures), QA Architect (data gaps)

---

### 6. Bug Reporter

> **Role:** Senior QA Engineer — creates structured, actionable bug reports

**Accepts:**
- Error messages and stack traces
- Test failure output
- Relevant source code
- Screenshots / recordings

**Produces:**
| Output | Location |
|--------|----------|
| Bug reports (BUG-MODULE-NNN format) | `outputs/bug-reporter/` |
| Bug summary with trends | `outputs/bug-reporter/` |

**Each report includes:** Summary, environment, severity/priority, steps to reproduce, expected vs actual, root cause analysis, suggested fix, test evidence

**Invoke:** `/bug-reporter`

**Hands off to:** QA Architect (critical bugs), Automation Agent (test bugs)

---

### 7. MOM Agent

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

**Hands off to:** User Stories Agent (extractable stories), Test Case Generator (test scenarios), QA Architect (technical requirements)

---

### 8. User Stories Agent

> **Role:** Senior Business Analyst & Product Owner — extracts user stories from project documents

**Accepts:**
- Meeting transcripts, MOMs
- BA workflows, client documents
- Any project materials from `project-docs/`

**Produces:**
| Output | Location |
|--------|----------|
| User stories grouped by epic (`.md`) | `outputs/user-stories-agent/` |
| User stories spreadsheet (`.xlsx`, optional) | `outputs/user-stories-agent/` |

**Story format:** `As a [role], I want [feature], So that [benefit]` with Given/When/Then acceptance criteria

**Naming:** Epics as `EPIC-[MODULE]`, Stories as `[EPIC-ID]-US-[NUMBER]`

**Invoke:** `/user-stories-agent`

**Hands off to:** Test Case Generator, QA Architect, MOM Agent

---

### 9. Retest Agent

> **Role:** Senior Automation Engineer & Release Gatekeeper — validates bug fixes, verifies deployments, retests via browser, manages Jira lifecycle, reports to Google Chat

**5-Phase Workflow:**

| Phase | What it Does |
|-------|-------------|
| 1. Jira Query | Fetches "Ready for Testing" bug tickets |
| 2. Deploy Check | Verifies fix commits exist in deployed branches (FE + BE repos) |
| 3. Retest | Logs into QA env, replicates bug steps, verifies fix, checks for regressions |
| 4. Ticket Update | Transitions tickets to DONE (fixed) or REOPEN (still broken) with evidence |
| 5. Report | Sends Google Chat summary and saves detailed report |

**Accepts:**
- Jira project with "Ready for Testing" bug tickets
- Config file at `automation/config/qa-retest-config.json`

**Produces:**
| Output | Location |
|--------|----------|
| Retest sweep report | `outputs/retest-agent/retest-report-YYYY-MM-DD.md` |
| Screenshots (fix evidence) | `automation/explorer/screenshots/` |
| Google Chat notification | Sent to configured webhook |
| Jira comments + transitions | Updated directly on tickets |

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

**Hands off to:** Bug Reporter (reopened bugs), Automation Agent (regression test cases), QA Architect (strategy gaps)

---

### 10. SRS Agent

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

**Hands off to:** QA Architect (test strategy from SRS), Test Case Generator (test cases from requirements), Automation Agent (use cases for E2E tests)

---

### 11. Repo Analysis Agent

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

**Hands off to:** QA Architect (strategy input), Risk Analysis Agent (risk areas), Test Scenario Agent (module inventory)

---

### 12. Risk Analysis Agent

> **Role:** Senior Risk Assessment Engineer — performs dedicated risk scoring per module

**Accepts:**
- Outputs from QA Architect, Repo Analysis Agent
- Source code for complexity analysis
- Historical bug data

**Produces:**
| Output | Location |
|--------|----------|
| Risk priority matrix | `outputs/risk-analysis-agent/` |
| Risk heat map | `outputs/risk-analysis-agent/` |
| Module risk scores | `outputs/risk-analysis-agent/` |

**Invoke:** `/risk-analysis-agent`

**Hands off to:** Test Scenario Agent (risk-based scenarios), QA Architect (strategy refinement), Test Case Generator (priority input)

---

### 13. Test Scenario Agent

> **Role:** Senior Test Design Strategist — creates high-level test scenarios before detailed test cases

**Accepts:**
- Risk analysis outputs
- Architecture analysis
- User stories and SRS documents

**Produces:**
| Output | Location |
|--------|----------|
| Test scenarios by module (positive, negative, edge, security, permission, integration) | `outputs/test-scenario-agent/` |
| Traceability matrix | `outputs/test-scenario-agent/` |
| Coverage summary | `outputs/test-scenario-agent/` |

**Invoke:** `/test-scenario-agent`

**Hands off to:** Test Case Generator (detailed test cases), Adversarial Reviewer (coverage review)

---

### 14. Security Test Agent

> **Role:** Senior Security Test Engineer — tests authentication, authorization, and OWASP Top 10 coverage

**Accepts:**
- Application source code and architecture
- API endpoint inventory
- Risk analysis outputs

**Produces:**
| Output | Location |
|--------|----------|
| OWASP coverage matrix | `outputs/security-test-agent/` |
| Security test cases | `outputs/security-test-agent/` |
| Vulnerability findings | `outputs/security-test-agent/` |
| Hardening recommendations | `outputs/security-test-agent/` |

**Test categories:** Authentication, Authorization (RBAC), Input Validation (XSS, SQLi), API Security, CORS, Session Management

**Invoke:** `/security-test-agent`

**Hands off to:** Bug Reporter (security bugs), Automation Agent (automated security tests), Knowledge Base Agent (security patterns)

---

### 15. Performance Test Agent

> **Role:** Senior Performance Test Engineer — designs load tests, defines SLAs, identifies bottlenecks

**Accepts:**
- Application architecture and tech stack
- API endpoint inventory
- Performance requirements

**Produces:**
| Output | Location |
|--------|----------|
| Performance SLA definitions | `outputs/performance-test-agent/` |
| Load test scenarios | `outputs/performance-test-agent/` |
| API benchmark specs | `outputs/performance-test-agent/` |
| Frontend audit criteria | `outputs/performance-test-agent/` |

**Test types:** Load testing, stress testing, spike testing, soak testing, API benchmarks, Lighthouse audits

**Invoke:** `/performance-test-agent`

**Hands off to:** Automation Agent (automated perf tests), Bug Reporter (performance bugs), Knowledge Base Agent (baselines)

---

### 16. Change Impact Agent

> **Role:** Senior Regression Analyst — analyzes code changes to identify regression scope

**Accepts:**
- Git diffs, PRs, commit hashes
- Branch comparisons
- Source code for dependency analysis

**Produces:**
| Output | Location |
|--------|----------|
| Impact analysis report | `outputs/change-impact-agent/` |
| Affected module map | `outputs/change-impact-agent/` |
| Regression test recommendations | `outputs/change-impact-agent/` |

**Invoke:** `/change-impact-agent`

**Hands off to:** Test Case Generator (regression cases), Automation Agent (regression suite), Retest Agent (targeted retesting)

---

### 17. Test Coverage Agent

> **Role:** Senior Test Coverage Analyst — tracks coverage, detects gaps, and produces coverage reports

**Accepts:**
- Test cases from Test Case Generator
- Automation test results
- Requirements from SRS
- Risk analysis outputs

**Produces:**
| Output | Location |
|--------|----------|
| Coverage metrics report | `outputs/test-coverage-agent/` |
| Gap analysis | `outputs/test-coverage-agent/` |
| Requirements traceability | `outputs/test-coverage-agent/` |
| Coverage recommendations | `outputs/test-coverage-agent/` |

**Invoke:** `/test-coverage-agent`

**Hands off to:** Test Case Generator (gap filling), QA Architect (strategy update), Knowledge Base Agent (metrics history)

---

### 18. Knowledge Base Agent

> **Role:** QA Knowledge Manager — indexes QA artifacts, extracts patterns, and maintains the knowledge base

**Accepts:**
- All agent outputs from `outputs/` directories
- Bug reports, test results, coverage data
- Historical QA data

**Produces:**
| Output | Location |
|--------|----------|
| Pattern analysis | `outputs/knowledge-base-agent/` |
| Trend reports | `outputs/knowledge-base-agent/` |
| Lessons learned | `outputs/knowledge-base-agent/` |
| Knowledge updates to `_sdet/knowledge/` files | `_sdet/knowledge/` |

**Invoke:** `/knowledge-base-agent`

**Hands off to:** QA Architect (strategic insights), All agents (via updated knowledge files)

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
 /qa-architect ---------> Test Strategy & Risk Assessment
       |
       v
 /risk-analysis-agent --> Risk Priority Matrix & Heat Maps
       |
       v
 /test-scenario-agent --> High-Level Test Scenarios
       |
       v
 /test-case-generator --> Detailed Test Cases
       |
       +---> /test-data-agent -----> Fixtures, Mocks & Factory Data
       |
       +---> /automation-agent ----> Playwright E2E Tests
       |
       +---> /api-test-agent ------> Playwright API Tests
       |
       +---> /security-test-agent -> OWASP Security Tests
       |
       +---> /performance-test-agent -> Load & Performance Tests
              |
              v
       /change-impact-agent ------> Regression Scope Analysis
              |
              v
       /bug-reporter --------------> Structured Bug Reports
              |
              v
       /retest-agent --------------> Verify Fixes, Update Jira, Report
              |
              v
       /test-coverage-agent -------> Coverage Tracking & Gap Detection
              |
              v
       /knowledge-base-agent ------> Patterns, Trends, Lessons Learned
```

### Recommended Order for New Projects

1. `/mom-agent` — Document meetings and decisions
2. `/user-stories-agent` — Extract user stories and acceptance criteria
3. `/srs-agent` — Generate SRS from project documents
4. `/repo-analysis-agent` — Analyze codebase architecture
5. `/qa-architect` — Create test strategy and risk assessment
6. `/risk-analysis-agent` — Dedicated risk scoring per module
7. `/test-scenario-agent` — Create high-level test scenarios
8. `/test-case-generator` — Generate detailed test cases
9. `/test-data-agent` — Generate test data and fixtures
10. `/automation-agent` — Automate E2E test cases with Playwright
11. `/api-test-agent` — Write API tests from Swagger/Postman/source code
12. `/security-test-agent` — Security testing (OWASP Top 10)
13. `/performance-test-agent` — Load and performance testing
14. `/change-impact-agent` — Analyze code changes for regression
15. `/bug-reporter` — Report any bugs found
16. `/retest-agent` — Verify bug fixes and close the loop
17. `/test-coverage-agent` — Track coverage and detect gaps
18. `/knowledge-base-agent` — Update knowledge base with learnings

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
| `test-strategy-template.md` | QA Architect |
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
| `create-test-strategy.md` | Building a test strategy with QA Architect |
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

1. Keep agent definitions in `agents/` as Markdown files
2. Keep slash commands in `.claude/commands/` mirroring agent names
3. All agent outputs go to `outputs/<agent-name>/`
4. Automation code follows CommonJS (`require/module.exports`), JavaScript ES6+
5. Page Objects extend `BasePage.js` and use POM pattern
6. Test files named `feature-name.spec.js`
7. Page Objects named `PageName.js` (PascalCase)

---

Built with Claude Code and Playwright.
