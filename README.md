# Ecura Health — SDET Multi-Agent QA System

QA workspace for **Ecura Health**, an asynchronous, cash-pay telemedicine platform built by Thinkitive Technologies. This repository holds the **SDET multi-agent QA system** (built for **Claude Code in VSCode**), the Playwright automation framework, and all QA artifacts for the project.

**66 independent agents (v4.1)** in 6 categories: 📋 Requirements Engineering (13) · 🧪 Test Design (10) · 🤖 Test Automation (13) · 📊 Reporting & Documentation (9) · 🛡 Quality & Compliance (13) · ☁ DevOps & CI/CD (8). The registry is [`_sdet/agents/agent-manifest.yaml`](_sdet/agents/agent-manifest.yaml).

> **Client:** Ecura Health (Dr. Erica Perez, DO) &nbsp;|&nbsp; **Dev Team:** Thinkitive Technologies &nbsp;|&nbsp; **QA / SDET:** [Tushar Bhadane](https://github.com/BhadaneTushar) &nbsp;|&nbsp; **Last Updated:** October 2026

---

## This Workspace: Ecura Health

Full project details live in [`project-context.md`](project-context.md), which every agent loads.

**The product.** Ecura Health treats low-complexity urgent conditions and bridges maintenance refills with no video, phone or appointments. A patient picks a condition, completes a condition-specific intake, chooses a medication from a physician-curated list and a pharmacy, and one physician reviews and signs every case. The prescription goes to the pharmacy electronically, and the patient is charged only if the visit is approved.

| Item                        | Value                                                                                                                                                                                                                              |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Build scope                 | Phase 1: acute/situational visits ($39.99) and refill ("bridging") visits ($49.99, Requirements Summary §1). Phase 3 chronic-care subscription is architected for, not built                                                       |
| Target go-live              | January 2027                                                                                                                                                                                                                       |
| Current phase               | Discovery. PRD (26 Oct 2026) is the baseline; the 26-Oct workflow-confirmation call changed several points. PRD §12 and MOM open items O1–O11 pending (next call 29 Oct 2026)                                                      |
| Team                        | PM Pranali Tanpure · BA Rushabh Deshmukh · Design Shubham Patil · FE Nilesh Chavare · BE Chhagan Raut · QA Manager Agam Mishra · QA Tushar Bhadane, Manish Mohdure                                                                 |
| Tech stack                  | Backend Java + Spring Boot (agreed 26 Oct 2026); REST/JSON; frontend, database and hosting to be confirmed                                                                                                                         |
| Surfaces                    | Public Website · Patient App (intake + Patient Portal) · Physician Dashboard (Provider Portal in the design) · Admin & Configuration (32 modules)                                                                                  |
| Roles                       | Patient · Physician · Administrator · Coverage Physician (to confirm) · Clinic staff (card entry in the Provider Portal)                                                                                                           |
| Conditions                  | 44–52 depending on the source, across 7 categories, driven by the Clinical Intake Form (CIF) Library; refills at launch: hypertension, hyperlipidemia, hypothyroidism                                                              |
| Integrations                | Surescripts e-prescribing (DoseSpot or DrFirst) · Stripe · Twilio · SendGrid · Puppeteer (after-visit summary PDF)                                                                                                                 |
| Design source               | [erica-khaki.vercel.app](https://erica-khaki.vercel.app/) (live; re-check before design-based work). HTML prototypes in `project-docs/client-documents/03-prototypes/` define behaviour                                            |
| Environments / repos / Jira | To be confirmed. See [`project-context.md`](project-context.md)                                                                                                                                                                    |
| Requirements                | [Project Drive folder](https://drive.google.com/drive/folders/18NIMvveiZQf6Ia5prQc2MROsoTE--u_R): PRD, Requirements Summary, `00-START-HERE`, feature list, client handoff files. Local copies in [`project-docs/`](project-docs/) |

**Rules that drive the test design** (full list in [`project-context.md`](project-context.md) → Critical Rules):

- **Four screening outcomes.** A _hard stop_ ends the visit with an on-screen referral page: no account, no case, nothing stored, no charge. A _red flag_ lets the patient finish, shows a generic referral at submit, and shows the flagged answers in red to the physician. A _yellow flag_ adds a clinician note but the patient continues. _Green_ is normal.
- **Medication transparency.** Medications are visible before signup, intake or payment. Options ruled out by an allergy or by pregnancy/lactation are grayed out with a reason, never hidden.
- **Charge on approval only.** Declined, referred and hard-stopped visits show $0.
- **Eligibility first.** State (current physical location), then age 18+, then sex for sex-specific conditions, all on the website before account creation.
- **Identity.** Government ID and selfie, both mandatory (26-Oct call; may change).
- **Structured messaging only.** Visit-specific and asynchronous, no free text to the physician beyond a 300-character detail; open for 7 days after approval; urgent reasons route to a 911 screen.
- **Clinical logic is configuration.** Conditions, flags, state blocks, medication lists and pharmacy notes change in admin without a release. Clinical wording comes verbatim from the CIF and Rejection Response Library.

**Open conflicts.** Several of these rules differ between the client documents and the 26-Oct call (thread locking vs the messaging window, ID only vs ID + selfie, red-flag handling, configurability of hard-stop logic). They are listed in [`project-context.md`](project-context.md) → Open Conflicts and must not be built or tested as final.

**Source precedence when documents conflict:** written instruction from Dr. Perez > Requirements Summary > EMR Dev Spec > CIF Library > Messaging System Reference > HTML prototypes. On clinical matters the CIF Library outranks everything except Dr. Perez. Conflicts are raised, never resolved silently.

**Local folders:** client documents, BA workflows and call transcripts are in [`project-docs/`](project-docs/); Ecura MOMs are in `outputs/mom-agent/date-mom/` (latest: `MOM-2026-10-26-discovery-workflow-confirmation.md`); agent outputs go to `outputs/<agent-name>/`. `project-docs/Existing-MoM/`, `outputs/mom-agent/feature-mom/` and `MOM-2026-10-09-team-discussion.md` belong to another client — don't use them as Ecura sources.

---

## Table of Contents

- [This Workspace: Ecura Health](#this-workspace-ecura-health)
- [Quick Start](#quick-start)
- [Setup](#setup)
- [Project Structure](#project-structure)
- [Agent Catalog (all 66)](#agent-catalog-all-66)
- [Merged Agents](#merged-agents)
- [Agents Overview (core workflow)](#agents-overview-core-workflow)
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
git clone https://github.com/BhadaneTushar/EcureHealth.git
cd EcureHealth

# 2. Install Python dependencies (for DOCX/XLSX generation)
pip install -r scripts/requirements.txt

# 3. Install automation dependencies
cd automation
npm install
npx playwright install
cp .env.example .env    # Edit with your app URL and credentials
cd ..

# 4. Open in VSCode with Claude Code extension
# 5. Invoke any of the 66 agents with its slash command, e.g.:
#    /mom-agent  /test-case-agent  /automation-agent  /bug-report-agent
#    (full list: Agent Catalog section below)
# 6. Or let the orchestrator pick the next agent and run it after your approval:
#    /qa-orchestrator <your QA objective>   (guide: docs/qa-orchestrator.md)
```

---

## Setup

### Prerequisites

| Requirement           | Version | Needed For                                           |
| --------------------- | ------- | ---------------------------------------------------- |
| Node.js               | 18+     | Automation framework (Playwright)                    |
| npm                   | 9+      | Automation framework                                 |
| Python                | 3.9+    | DOCX/XLSX generation (SRS, MOM, User Stories agents) |
| pip                   | Latest  | Python dependency management                         |
| VSCode                | Latest  | IDE                                                  |
| Claude Code Extension | Latest  | Agent execution                                      |

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/BhadaneTushar/EcureHealth.git
   cd EcureHealth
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

Every agent is a Claude Code slash command in `.claude/commands/`. There are 67 command files: one for each of the 66 agents, plus `/qa-orchestrator`. There are no alias commands; merged agents are modes of their destination agent (see [Merged Agents](#merged-agents)). The full list is in the [Agent Catalog](#agent-catalog-all-66).

Persona names (Catcher, Scriptor, Automator, …) map to agent ids through the `name:` field in the manifest.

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

| MCP Server    | Auth Method           | What It Enables                                                      |
| ------------- | --------------------- | -------------------------------------------------------------------- |
| **Atlassian** | OAuth (browser)       | Query Jira issues, update tickets, add comments, transition statuses |
| **Figma**     | Personal Access Token | Read Figma designs, extract components, get design specs             |
| **GitHub**    | OAuth (browser)       | Access repos, PRs, issues, read code, check branches & commits       |

---

## Project Structure

```
SDET/
├── README.md                        # This file
├── CLAUDE.md                        # Claude Code configuration
├── .claude/commands/                # Slash command definitions for Claude Code
│
├── _sdet/                           # Agent system
│   ├── agents/                      # 67 YAML definitions (66 agents + qa-orchestrator) + agent-manifest.yaml (registry)
│   ├── knowledge/                   # 68 MD knowledge files (one per agent + qa-orchestrator + shared.md)
│   ├── workflows/                   # 13 workflow packages (workflow.yaml + instructions.md + checklist.md)
│   ├── teams/                       # 5 team configs for party mode
│   ├── tasks/                       # project-state-scan, promote-lessons
│   ├── config/                      # sdet-config.yaml, governance.yaml (+ governance.json)
│   ├── data/                        # templates/, checklists/, project-context.template.md
│   └── skills/                      # skill-manifest.yaml (slash command → agent mapping)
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
│   │   └── [PageName]Page.js        # One per page (PascalCase)
│   ├── tests/
│   │   ├── api/                     # API test specs
│   │   ├── e2e/                     # End-to-end test specs
│   │   └── visual/                  # Visual regression tests
│   ├── fixtures/                    # Test data and auth setup
│   │   ├── test-data.js             # TestDataFactory with Faker.js
│   │   └── auth.setup.js            # Authentication setup fixture
│   ├── utils/                       # Helper utilities
│   │   └── helpers.js               # General helpers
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
├── outputs/                         # Agent outputs (git-ignored)
│   ├── _system/                     # Governance runtime: memory, logs, flags (README tracked)
│   └── <agent-id>/                  # Created on first write by each agent
│
├── project-docs/                    # Input documents for MOM & User Stories agents
│   ├── transcripts/                 # Ecura call transcripts (pre-discovery, scoping, kick-off)
│   ├── recordings/                  # Video recording references
│   ├── ba-workflows/                # PRD and Visit Flow (Thinkitive BA)
│   ├── client-documents/            # Client handoff: 01-governing, 02-specifications,
│   │                                #   03-prototypes, 04-client-vision, digests
│   ├── Existing-MoM/                # Another client's MOMs (not Ecura)
│   └── screenshots/                 # Wireframes, mockups
│
├── docs/                            # Team docs
└── tests/                           # Repo-level tests (hooks, governance)
```

---

## Agent Catalog (all 66)

Each agent is **independent**: it saves outputs to `outputs/<agent-id>/` and never triggers another agent. Every agent follows the governance protocol in `_sdet/knowledge/shared.md`.

### 📋 Requirements Engineering (13)

| Command                      | Persona   | What it does                                                                                                                                                     |
| ---------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/mom-agent`                 | Recorder  | Generates Minutes of Meeting from transcripts and project documents                                                                                              |
| `/user-stories-agent`        | Narrator  | Reviews the existing user-story Google Sheet against project evidence and applies approved story changes                                                         |
| `/srs-agent`                 | Specifier | Generates IEEE 830 SRS documents from project materials                                                                                                          |
| `/knowledge-search-agent`    | Finder    | Searches MOMs, transcripts, and project docs to answer questions with date references                                                                            |
| `/acceptance-criteria-agent` | Definer   | Writes acceptance criteria for user stories and creates them in Jira epics                                                                                       |
| `/repo-analysis-agent`       | Scanner   | Analyzes frontend and backend source code architecture, components, and testability                                                                              |
| `/requirements-agent`        | Elicitor  | Analyzes discovery MOMs + client documents into source-traced, testable requirements with conflict detection, MoSCoW and an open-questions log                   |
| `/traceability-agent`        | Weaver    | Builds and maintains the Requirements Traceability Matrix linking requirements, stories, scenarios, test cases, and defects; detects coverage gaps and orphans   |
| `/dependency-analysis-agent` | Mapper    | Analyzes package/module/service dependencies for testing risk — dependency graph, outdated/vulnerable packages, coupling, and change blast-radius                |
| `/api-analysis-agent`        | Inspector | Inventories an application's API surface from Swagger/Postman/source code and analyzes it for testability gaps (distinct from api-test-agent which writes tests) |
| `/database-analysis-agent`   | Schemist  | Analyzes database schema/ERD for data-layer testability — table inventory, integrity risks, normalization, and needed validation/migration tests                 |
| `/architecture-agent`        | Blueprint | Documents and reviews system architecture from a QA lens — C4-style components, layers, trust boundaries, and a layer-to-test-type mapping                       |
| `/risk-analysis-agent`       | Assessor  | Builds a scored product/quality risk register (likelihood × impact) to drive risk-based test prioritization and mitigation tracking                              |

### 🧪 Test Design (10)

| Command                   | Persona     | What it does                                                                                                                                                                                                                                                            |
| ------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/test-plan-agent`        | Charter     | Authors IEEE 829-style test plans with scope, entry/exit criteria, resource & schedule planning, and risk & contingency                                                                                                                                                 |
| `/test-scenario-agent`    | Strategist  | Unified scenario generation + test design: generates every applicable scenario (incl. API, security, cross-portal shared data), applies formal techniques (EP, BVA, DT, ST, PW, ...), optimizes duplicates, and runs a per-dimension final coverage audit               |
| `/test-case-agent`        | Scriptor    | Expands finalized test scenarios into detailed, traceable manual test cases (Google Sheet + Markdown) and reviews existing test cases                                                                                                                                   |
| `/workflow-agent`         | Pathfinder  | Two-phase role-based E2E workflows: Phase 1 generates role-wise workflow docs (multi-sheet XLSX + markdown with Priority/Automatable/Route-API + Coverage Matrix); Phase 2 (after approval) builds API precondition fixtures, page objects, and serial Playwright specs |
| `/test-strategy-agent`    | Tactician   | Defines the org/project-level test strategy — test levels, automation pyramid, criteria, tooling, and metrics (the standing policy that test plans instantiate)                                                                                                         |
| `/test-estimation-agent`  | Estimator   | Estimates testing effort/schedule using WBS, PERT 3-point, Test Point Analysis, and %-of-dev, with assumptions, ranges, and buffer                                                                                                                                      |
| `/environment-agent`      | Provisioner | Plans and verifies test environments — tiers, config, dependencies, test doubles, and a go/no-go readiness checklist                                                                                                                                                    |
| `/test-data-agent`        | Fabricator  | Designs and generates test data — synthesis strategies, PII/PHI masking, integrity-preserving generation, and reusable fixtures                                                                                                                                         |
| `/exploratory-test-agent` | Explorer    | Designs and runs session-based exploratory testing (SBTM) — charters, tours, timeboxed sessions, and structured session notes                                                                                                                                           |
| `/negative-test-agent`    | Contrarian  | Designs negative and error-path tests — invalid/malformed/missing inputs and adverse conditions, verifying graceful rejection with no corruption                                                                                                                        |

### 🤖 Test Automation (13)

| Command                      | Persona    | What it does                                                                                                                                                                                                        |
| ---------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/automation-agent`          | Automator  | Writes Playwright E2E tests using POM across 6 modes (Exploratory, Direct-from-source, Workflow chains, Record+Smart-Fill, Chrome Live/Observe, Record-First codegen) with MUI/Keycloak mastery + data verification |
| `/api-test-agent`            | Requester  | Writes Playwright API tests from Swagger, Postman, source code, or manual specs                                                                                                                                     |
| `/performance-test-agent`    | Benchmark  | Records a workflow via Playwright, converts HAR to a correlated JMeter test plan, runs load/stress tests, and produces an HTML dashboard + verdict report                                                           |
| `/contract-test-agent`       | Pactkeeper | Designs consumer-driven contract tests (Pact-style) with matchers, provider states, broker workflow, and can-i-deploy checks                                                                                        |
| `/postman-agent`             | Courier    | Authors and manages Postman collections — requests, environments, pm.* test scripts, data-driven runs, and Newman CLI execution                                                                                     |
| `/playwright-agent`          | Stagehand  | Playwright framework engineering — config, fixtures, auth-state reuse, network mocking, trace/retry tuning, flaky-test de-flaking, POM architecture (never edits protected configs directly)                        |
| `/visual-testing-agent`      | Pixel      | Designs visual regression testing — target selection, baseline management, snapshot comparison tolerance, dynamic-content handling, and cross-viewport strategy                                                     |
| `/jmeter-agent`              | Meter      | JMeter tool specialist — authors and tunes .jmx test plans (thread groups, samplers, assertions, correlation) and non-GUI CLI + dashboard reporting                                                                 |
| `/k6-agent`                  | Surge      | k6 tool specialist — writes JavaScript k6 scripts with scenarios/executors, thresholds, checks, custom metrics, and CI integration                                                                                  |
| `/load-test-agent`           | Hauler     | Load testing discipline — workload modeling, ramp/steady/cooldown profiles, SLA/SLO definition, monitoring, and results interpretation (tool-agnostic)                                                              |
| `/sql-agent`                 | Querier    | Authors SQL for test verification — asserts data-layer state, reconciles UI/API against DB truth, and builds reusable verification query sets (SELECT-first discipline)                                             |
| `/database-validation-agent` | Verifier   | Designs data validation/integrity test suites — referential integrity, constraint enforcement, cross-table consistency, and ETL/data-load correctness                                                               |
| `/migration-agent`           | Migrator   | Plans and tests DB/data migrations — pre/post reconciliation, rollback testing, and expand-contract zero-downtime strategy                                                                                          |

### 📊 Reporting & Documentation (9)

| Command                   | Persona  | What it does                                                                                                                                   |
| ------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `/bug-report-agent`       | Catcher  | Creates structured, actionable bug reports with root cause analysis                                                                            |
| `/jira-bug-tracker-agent` | Tracker  | Fetches bug data from Jira and generates dashboard reports with status/priority metrics                                                        |
| `/release-note-agent`     | Releaser | Generates milestone-based release notes as a verified Google Doc + Markdown backup from project context and Jira Bug Tracker data              |
| `/root-cause-agent`       | Digger   | Performs root cause analysis on defects/incidents — 5 Whys, Fishbone (6M), timeline reconstruction, and corrective/preventive actions          |
| `/test-summary-agent`     | Digest   | Produces the IEEE 829 Test Summary Report at cycle/milestone/release close with a defect matrix and go/no-go recommendation                    |
| `/execution-report-agent` | Reporter | Generates run-level execution/cycle reports from run data (JUnit/Playwright JSON) — pass/fail/flaky counts, failure grouping, and trend deltas |
| `/qa-dashboard-agent`     | Gauge    | Designs and generates ongoing QA metrics dashboards — KPI catalog, cross-cycle aggregation, RAG status, and trend indicators                   |
| `/documentation-agent`    | Scribe   | Authors and maintains QA process & framework documentation — process guides, runbooks, onboarding, standards, and drift detection              |
| `/demo-video-agent`       | Director | Produces narrated client-facing feature walkthrough videos from the live QA app                                                                |

### 🛡 Quality & Compliance (13)

| Command                  | Persona    | What it does                                                                                                                                          |
| ------------------------ | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/retest-agent`          | Gatekeeper | Validates bug fixes via Jira, deployment checks, and browser retesting                                                                                |
| `/scenario-runner-agent` | Runner     | Executes a scenario sheet against the app via UI, records Pass/Fail in the sheet, then saves a summary of all failed scenarios for bug reporting      |
| `/compliance-agent`      | Sentinel   | Audits applications for HIPAA / BAA / SOC 2 / CCPA / California / FHIR / OWASP API / IaC compliance; produces consolidated compliance report          |
| `/security-test-agent`   | Shield     | Plans authorized security tests mapped to OWASP Top 10 / ASVS with STRIDE threat modeling and SAST/DAST/SCA integration guidance                      |
| `/penetration-agent`     | Breaker    | Plans and reports AUTHORIZED penetration tests (PTES methodology, CVSS findings) — requires written rules of engagement; refuses unauthorized testing |
| `/authentication-agent`  | Keymaster  | Designs authN/authZ tests — session/token security, OAuth2/OIDC, RBAC/ABAC matrices, privilege escalation, and IDOR                                   |
| `/accessibility-agent`   | Advocate   | Designs and runs accessibility testing — axe/Lighthouse scans, keyboard nav, screen readers, contrast, and ARIA correctness                           |
| `/wcag-agent`            | Auditor    | Audits WCAG 2.2 conformance by success criterion and level (A/AA/AAA) and produces a VPAT-style Accessibility Conformance Report                      |
| `/hipaa-agent`           | Guardian   | Deep HIPAA audit — Privacy/Security/Breach rules, PHI safeguards, 18 identifiers, and de-identification (distinct from Sentinel's broad sweep)        |
| `/soc2-agent`            | Attestor   | Deep SOC 2 readiness audit — five Trust Services Criteria, CC1–CC9 controls, Type I vs II, and an evidence/control matrix                             |
| `/ccpa-agent`            | Steward    | Deep CCPA/CPRA audit — consumer rights, verifiable-request workflow & timelines, sale/sharing classification, and required disclosures                |
| `/fhir-agent`            | Interop    | Tests HL7 FHIR (R4) conformance — profile/StructureDefinition validation, RESTful API, terminology bindings, US Core, and SMART-on-FHIR auth          |
| `/code-review-agent`     | Critic     | Reviews test code and app changes from a QA/testability lens with severity-rated findings (complements language-specific reviewers)                   |

### ☁ DevOps & CI/CD (8)

| Command             | Persona     | What it does                                                                                                                                     |
| ------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/pipeline-agent`   | Conductor   | Designs tool-agnostic CI/CD test pipelines — stage design, parallelization/sharding, quality gates, flaky quarantine, and test impact analysis   |
| `/github-agent`     | Octo        | Implements testing CI on GitHub Actions — workflow YAML, matrix builds, caching, artifacts/reports, OIDC, and required status checks             |
| `/jenkins-agent`    | Butler      | Implements testing CI on Jenkins — declarative/scripted Jenkinsfiles, parallel stages, credentials binding, and JUnit/HTML report publishing     |
| `/docker-agent`     | Stevedore   | Containerizes test environments with Docker — Dockerfiles, compose stacks, health checks, ephemeral test DBs, and Playwright-in-container        |
| `/kubernetes-agent` | Helmsman    | Runs and tests workloads on Kubernetes — Job/CronJob test runners, ephemeral namespaces per PR, Helm test hooks, and probe/resource verification |
| `/prompt-agent`     | Promptsmith | Engineers and refines prompts for QA/AI workflows — prompt patterns, guardrails, QA templates, and an evaluation rubric                          |
| `/refactor-agent`   | Sculptor    | Behavior-preserving refactoring of test code — POM extraction, DRY, flaky-pattern fixes, dead-test removal (never touches protected configs)     |
| `/learning-agent`   | Mentor      | Builds QA upskilling paths, hands-on katas, knowledge-check quizzes, and skills-gap assessments against a competency matrix                      |

---

## Merged Agents

In v4.1, 10 specialist agents were merged into destination agents as **modes**. `/test-scenario-agent` (Strategist) runs scenario generation and test design as one lifecycle, with technique design `[TD]`, coverage review `[CR]`, and white-box `[WB]` modes. Each agent has exactly **one** slash command, and the old commands were removed. To use a merged capability, run the destination agent and pick the mode.

| Removed command            | Use instead                         | Mode     |
| -------------------------- | ----------------------------------- | -------- |
| `/test-design-agent`       | `/test-scenario-agent` (Strategist) | `[TD]`   |
| `/boundary-test-agent`     | `/test-scenario-agent` (Strategist) | `[BVA]`  |
| `/equivalence-agent`       | `/test-scenario-agent` (Strategist) | `[EP]`   |
| `/decision-table-agent`    | `/test-scenario-agent` (Strategist) | `[DT]`   |
| `/state-transition-agent`  | `/test-scenario-agent` (Strategist) | `[ST]`   |
| `/stress-test-agent`       | `/load-test-agent` (Hauler)         | `[ST]`   |
| `/spike-test-agent`        | `/load-test-agent` (Hauler)         | `[SK]`   |
| `/soak-test-agent`         | `/load-test-agent` (Hauler)         | `[SO]`   |
| `/swagger-agent`           | `/api-analysis-agent` (Inspector)   | `[SPEC]` |
| `/simple-bug-report-agent` | `/bug-report-agent` (Catcher)       | `[QB]`   |

Outputs of a merged mode go to the destination agent's folder (for example, `[BVA]` writes to `outputs/test-scenario-agent/test-design/`). Bug severity, priority and pass-rate scales are defined once in `_sdet/knowledge/shared.md`.

---

## Agents Overview (core workflow)

The 10 agents below make up the main delivery workflow. The other agents are listed in the [Agent Catalog](#agent-catalog-all-66).

### 1. MOM Agent

> **Role:** Senior Business Analyst — generates structured Minutes of Meeting

**Accepts:**

- Meeting transcripts (`.md`, `.txt`, `.vtt`, `.srt`, `.docx`) — read line by line, end to end
- Meeting recordings — used only when no transcript exists and a transcription tool is available; otherwise the agent asks for a transcript
- Earlier MOMs (`Existing-MoM/`, previous outputs, MOM Google Docs) — history for change tracking
- BA workflow documents and client-shared documents (context)
- All from `project-docs/` (`transcripts/`, `recordings/`, `Existing-MoM/`, `ba-workflows/`, `client-documents/`)

**Produces:**

| Output                                | Location                                                                 |
| ------------------------------------- | ------------------------------------------------------------------------ |
| Date MOM (`.md`)                      | `outputs/mom-agent/date-mom/MOM-YYYY-MM-DD-session-topic.md`             |
| Date MOM (Google Doc) — primary       | Confirmed Drive folder, same title, via `automation/scripts/mom/gdoc.js` |
| Feature history / Feature MOM (`.md`) | `outputs/mom-agent/feature-mom/MOM-FEATURE-feature-name.md`              |

**MOM includes:** Header, executive summary, discussion summary, feature change tracking (Unchanged / Clarified / New / Modified / Superseded, earlier agreement vs latest request), key decisions, action items (with owners & deadlines), open items. Change requests stay "Proposed" until the client confirms; earlier MOMs are never overwritten. No DOCX output.

**Invoke:** `/mom-agent`

---

### 2. User Stories Agent

> **Role:** Senior Business Analyst & Product Owner — extracts user stories from project documents

**Accepts:**

- Meeting transcripts, MOMs
- BA workflows, client documents
- Any project materials from `project-docs/`

**Produces:**

| Output                                               | Location                                                             |
| ---------------------------------------------------- | -------------------------------------------------------------------- |
| Baseline snapshot of the supplied sheet              | `outputs/user-stories-agent/<date>-<scope>/baseline.json`            |
| Coverage, gap & change analysis (`.md`)              | `outputs/user-stories-agent/<date>-<scope>/user-stories-analysis.md` |
| Approved change set                                  | `outputs/user-stories-agent/<date>-<scope>/changes.json`             |
| Updated user-story Google Sheet (same supplied copy) | Google Drive — edited in place after approval, verified              |

**Flow:** read the existing sheet → analyze selected sources → classify coverage (Covered / Partially covered / Missing / Conflicting / Unclear) → propose Retained / Modified / New / Removed / TBD → approval → `automation/scripts/user-stories/gsheet.js apply` (dry run, apply, verify)

**Story format:** `As a [role], I should be able to [capability], so that [benefit].` — no acceptance criteria (Acceptance Criteria Agent owns them)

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

| Output                           | Location                                      |
| -------------------------------- | --------------------------------------------- |
| SRS document (`.docx`) — primary | `outputs/srs-agent/SRS-{project}-{date}.docx` |
| SRS document (`.md`) — reference | `outputs/srs-agent/SRS-{project}-{date}.md`   |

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

| Output                 | Location                       |
| ---------------------- | ------------------------------ |
| Architecture map       | `outputs/repo-analysis-agent/` |
| Component inventory    | `outputs/repo-analysis-agent/` |
| Dependency graph       | `outputs/repo-analysis-agent/` |
| Testability assessment | `outputs/repo-analysis-agent/` |

**Invoke:** `/repo-analysis-agent`

---

### 5. Test Scenario Agent

> **Role:** Senior Test Design Strategist — creates high-level test scenarios before detailed test cases

**Accepts:**

- Architecture analysis outputs
- User stories and SRS documents

**Produces:**

| Output                             | Location                                                                   |
| ---------------------------------- | -------------------------------------------------------------------------- |
| Test scenarios per portal (`.csv`) | `outputs/test-scenario-agent/milestone-N/test-scenarios-[portal-name].csv` |
| Traceability matrix                | `outputs/test-scenario-agent/milestone-N/`                                 |
| Coverage summary                   | `outputs/test-scenario-agent/milestone-N/`                                 |

**Scenario categories:** Positive, Negative, Edge Case, Security, Permission, Integration, CRUD, Error Handling

**Portal names:** Read from `project-context.md`. One CSV per portal per milestone.

**Invoke:** `/test-scenario-agent`

---

### 6. Test Case Generator

> **Role:** Senior QA Engineer — expands the finalized scenario set into detailed, traceable manual test cases

**Accepts:**

- Finalized test scenarios from `outputs/test-scenario-agent/milestone-N/` (`scenarios-milestone-N.json` + `test-scenarios-milestone-N.md`) — primary source
- Approved user stories / AC from `outputs/user-stories-agent/` and `outputs/acceptance-criteria-agent/` (story-driven fallback only when the user chooses it)
- SRS, API, and repo analysis outputs for rules, endpoints, and data
- Reference test cases from `project-docs/Milestone N/` (format reference)

**Modes:** `[GT]` generate test cases (scenario-driven / hybrid / story-driven) · `[RV]` adversarial review of existing test cases

**Produces:**

| Output                                 | Location                                                                                  |
| -------------------------------------- | ----------------------------------------------------------------------------------------- |
| Test cases per portal (Google Sheet)   | `[Portal]_TestCases - Milestone N` (created via `automation/scripts/test-case/gsheet.js`) |
| Sheet source data per portal (`.json`) | `outputs/test-case-agent/milestone-N/testcases-[Portal]-milestone-N.json`                 |
| Test cases per portal (`.md`)          | `outputs/test-case-agent/milestone-N/TestCases-[Portal]-Milestone-N.md`                   |
| Scenario coverage report (`.md`)       | `outputs/test-case-agent/milestone-N/scenario-coverage-milestone-N.md`                    |

No `.xlsx` or CSV files are generated.

**Google Sheet format (per portal):**

- **Dashboard tab** — live COUNTIF summary per module tab: Total, Type (Functional/Validation/UI/API), Severity (S0-S3), Execution Status, Regression Status, Technique, plus Scenario Coverage counts
- **Module tabs** — columns: Sr. No, Test Case ID, MODULE, DESCRIPTION (`[US][TS][TECHNIQUE]` prefix), TYPE, SEVERITY, PRE-REQUISITE, TEST DATA, TEST STEPS, EXPECTATIONS/VERIFICATION POINTS, STATUS, Jira Link, Regression Status, Jira Link, Comments
- **Scenario Coverage tab** — each scenario's test case IDs and status (Covered / Partial / Skipped / Blocked), orphan cases, requirements without a finalized scenario

**Coverage:** every applicable scenario is expanded into as many cases as its distinct conditions need (EP, BVA, DT, ST, UC, PW, EG, CE, SY at case level; CRUD lifecycle; cross-portal, API, security, and permission cases) — no fixed quota.

**Invoke:** `/test-case-agent`

---

### 7. Automation Agent

> **Role:** Senior QA Automation Engineer — writes Playwright tests using Page Object Model (POM)

**Supports two modes:**

|              | Mode A: Exploratory                                                  | Mode B: Direct Automation               |
| ------------ | -------------------------------------------------------------------- | --------------------------------------- |
| **How**      | Launches a real browser, logs in, crawls the app                     | Reads your source code directly         |
| **Best for** | No source code available, want comprehensive discovery               | Have source code, know what to test     |
| **Input**    | URL + credentials                                                    | Source code path + feature name         |
| **Process**  | Crawl -> Screenshot -> Analyze -> Test cases -> Review -> Automation | Read code -> Page objects -> Test specs |

**Accepts:**

- Application URL and login credentials (Mode A)
- Frontend/backend source code (Mode B)
- Existing test cases from Test Case Generator

**Produces:**

| Output                         | Location                                                  |
| ------------------------------ | --------------------------------------------------------- |
| Exploration report (JSON + MD) | `outputs/automation-agent/`                               |
| Screenshots                    | `automation/explorer/screenshots/`                        |
| Test cases from exploration    | `outputs/automation-agent/test-cases-from-exploration.md` |
| Page Object classes            | `automation/pages/`                                       |
| E2E test specs                 | `automation/tests/e2e/`                                   |

**Critical Rule:** If login fails, the agent takes a screenshot, saves a failure report, and **stops immediately**. No crawling or test generation occurs until credentials are fixed.

**Invoke:** `/automation-agent`

---

### 8. API Test Agent

> **Role:** Senior API Test Engineer — writes Playwright API tests from Swagger, Postman, source code, or manual specs

**Supports four input modes:**

|              | Swagger/OpenAPI                             | Postman Collection                      | Source Code                          | Manual                           |
| ------------ | ------------------------------------------- | --------------------------------------- | ------------------------------------ | -------------------------------- |
| **How**      | Parses JSON/YAML spec to discover endpoints | Converts collection to Playwright tests | Analyzes routes, controllers, models | User describes endpoints in chat |
| **Best for** | API-first projects with OpenAPI docs        | Teams already using Postman             | Have backend source code             | Quick ad-hoc API testing         |
| **Input**    | Swagger JSON/YAML file or URL               | Postman collection JSON                 | Backend source code path             | Endpoint descriptions            |

**Accepts:**

- Swagger/OpenAPI specs (JSON/YAML)
- Postman collections (JSON export)
- Backend source code (Express, Django, Spring Boot, NestJS, FastAPI)
- Manual endpoint descriptions

**Produces:**

| Output                  | Location                  |
| ----------------------- | ------------------------- |
| API helper classes      | `automation/api/`         |
| API test specs          | `automation/tests/api/`   |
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

| Mode                 | Source                          | What Happens                                                  |
| -------------------- | ------------------------------- | ------------------------------------------------------------- |
| **User Description** | User describes the bug in chat  | Agent searches frontend/backend repos for root cause          |
| **Test Failure**     | Automated Playwright test fails | Agent reads failed test, determines genuine bug vs flaky test |
| **Manual Testing**   | User provides steps + evidence  | Agent analyzes evidence and searches codebase                 |

**Produces:**

| Output                                | Location                                                  |
| ------------------------------------- | --------------------------------------------------------- |
| Bug reports (`.docx` + `.md`)         | `outputs/bug-report-agent/BugReport-[Module]-[Date].docx` |
| Bug summary with trends               | `outputs/bug-report-agent/`                               |
| Jira ticket (after user confirmation) | Created via Jira MCP or curl fallback                     |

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

> **Role:** Senior Automation Engineer & Release Gatekeeper — validates bug fixes, verifies deployments, retests via browser, manages Jira lifecycle, reports in the terminal (Google Chat only on request)

**Two input modes:**

1. **User provides specific ticket(s)** — paste Jira numbers (e.g., PROJ-123) or URLs
2. **Auto-fetch** — agent fetches all bugs in "Ready for Testing" assigned to the current user

**6-Phase Workflow:**

| Phase            | What it Does                                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------------------ |
| 1. Load Config   | Reads and validates `qa-retest-config.json`                                                                        |
| 2. Jira Query    | Fetches tickets (user-provided or auto-fetch assigned to current user)                                             |
| 3. Deploy Check  | Verifies fix commits exist in deployed branches (FE + BE repos)                                                    |
| 4. Retest        | Code analysis (diff review) → Browser retest (login → reproduce → verify) → Regression check → Evidence collection |
| 5. Ticket Update | Attaches evidence to Jira, transitions to DONE/REOPEN, creates regression tickets                                  |
| 6. Report        | Generates XLSX + MD report; Chat summary only on request                                                           |

**Accepts:**

- Specific Jira ticket numbers/URLs OR auto-fetches assigned "Ready for Testing" bugs
- Config file at `automation/config/qa-retest-config.json`

**Produces:**

| Output                                    | Location                                                                                            |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Retest sweep report (`.xlsx` + `.md`)     | `outputs/retest-agent/retest-report-YYYY-MM-DD.*`                                                   |
| Evidence per ticket                       | `outputs/retest-agent/evidence/{TICKET_ID}/` (screenshots, console errors, network logs, code diff) |
| Google Chat notifications                 | Only when you ask, after you approve the exact text                                                 |
| Jira comments + transitions + attachments | Updated directly on tickets with evidence files attached                                            |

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

| Section                       | What it Configures                                                                                                               |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **Project Info**              | Name, repo URL, team                                                                                                             |
| **Tech Stack**                | Frontend/backend frameworks, database, API style, auth, hosting                                                                  |
| **URLs & Environments**       | Local, QA, Staging, Production, API base URLs                                                                                    |
| **Test Credentials**          | Role-based test accounts (user, admin, read-only)                                                                                |
| **Portals**                   | Application portals (e.g., Super Admin Portal, Provider Portal, Patient App). Once set, ALL agents use these names consistently. |
| **Conventions**               | ID formats, locator strategy, branch strategy                                                                                    |
| **Jira / Project Management** | Project key, bug workflow, sprint duration                                                                                       |
| **Critical Rules**            | Product rules that tests must enforce (Ecura: screening outcomes, eligibility, charging, messaging)                              |
| **Open Conflicts**            | Unresolved Discovery items that must not be built or tested as final                                                             |
| **Current Phase**             | Which phase the project is in (Discovery, Planning, Test Design, Automation, Execution)                                          |

**Portal names are project-specific** — agents read them from project-context.md. If not defined, agents will ask you and update the file.

---

## Google Chat Notifications

Agents **do not send Google Chat messages on their own**. Approval requests, alerts and summaries stay in the terminal. A Chat message is sent only when you explicitly ask for one, after the agent shows you the exact text and you approve it.

**Setup (only needed if you want to ask for Chat messages):** add your webhook URL to `automation/config/qa-retest-config.json` or `.env`:

```json
{
  "GOOGLE_CHAT_WEBHOOK_URL": "https://chat.googleapis.com/v1/spaces/..."
}
```

If no webhook is configured and you ask for a message, the agent tells you it cannot send it.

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
2. `/user-stories-agent` — Extract user stories
3. `/srs-agent` — Generate SRS from project documents
4. `/acceptance-criteria-agent` — Write acceptance criteria and create Jira stories
5. `/repo-analysis-agent` — Analyze codebase architecture
6. `/test-scenario-agent` — Create high-level test scenarios
7. `/test-case-agent` — Generate detailed test cases
8. `/automation-agent` — Automate E2E test cases with Playwright
9. `/api-test-agent` — Write API tests from Swagger/Postman/source code
10. `/bug-report-agent` — Report any bugs found (`[QB]` for a quick bug)
11. `/retest-agent` — Verify bug fixes and close the loop
12. `/scenario-runner-agent` — Execute a scenario sheet via the UI, record Pass/Fail, and save `failed-scenarios.md` for the bug report agent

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

| Flag           | Description                       | Default                     |
| -------------- | --------------------------------- | --------------------------- |
| `--url`        | Application URL (required)        | —                           |
| `--email`      | Login email/username              | —                           |
| `--password`   | Login password                    | —                           |
| `--login-path` | Explicit login page path          | Auto-detected               |
| `--max-depth`  | Max crawl depth                   | 3                           |
| `--max-pages`  | Max pages to visit                | 50                          |
| `--headless`   | Run headless (no visible browser) | false                       |
| `--output-dir` | Custom output directory           | `outputs/automation-agent/` |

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
npx playwright test tests/e2e/

# Run API tests only
npm run test:api

# Run visual regression tests only
npm run test:visual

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

Agent-system tests (orchestrator, governance hooks, handoff contracts, per-agent scripts) run from the repo root:

```bash
node tests/run-all.js            # all suites
node tests/run-all.js <filter>   # only suites matching the filter
node tests/qa-orchestrator/test-qa-orchestrator.js
```

**Browser matrix** (configured in `playwright.config.js`):

- Chromium (Desktop Chrome)
- Firefox (Desktop Firefox)
- WebKit (Desktop Safari)
- Mobile Chrome (Pixel 5)
- Mobile Safari (iPhone 12)

---

## Templates, Checklists & Workflows

### Templates (`_sdet/data/templates/`)

| Template                    | Used By             |
| --------------------------- | ------------------- |
| `test-strategy-template.md` | Test Scenario Agent |
| `test-case-template.md`     | Test Case Generator |
| `bug-report-template.md`    | Bug Reporter        |
| `mom-template.md`           | MOM Agent           |
| `user-story-template.md`    | User Stories Agent  |

### Checklists (`_sdet/data/checklists/`)

| Checklist              | Purpose                             |
| ---------------------- | ----------------------------------- |
| `smoke-test.md`        | Quick verification after deployment |
| `regression.md`        | Full regression before release      |
| `release-checklist.md` | Pre-release sign-off checklist      |

### Workflows (`_sdet/workflows/`)

Each package has `workflow.yaml`, `instructions.md` and `checklist.md`:
`analyze-repo`, `elicit-requirements`, `generate-mom`, `generate-srs`, `generate-test-cases`, `generate-test-scenarios`, `generate-user-stories`, `report-bugs`, `run-retest-sweep`, `run-scenario-sheet`, `write-acceptance-criteria`, `write-api-tests`, `write-automation-tests`.

### Tasks (`_sdet/tasks/`)

| Task                    | Purpose                                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------------------------------- |
| `project-state-scan.md` | Report project progress and suggest the next step                                                         |
| `promote-lessons.md`    | Promote proven lessons from `outputs/_system/memory/` into knowledge files (one at a time, user-approved) |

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

1. Keep agent definitions in `_sdet/agents/` as YAML files (the source of truth)
2. When adding, merging or removing an agent, update `agent-manifest.yaml` (`total_agents`, categories), `_sdet/skills/skill-manifest.yaml` and `.claude/commands/` together
3. Keep slash commands in `.claude/commands/` mirroring agent ids
4. All agent outputs go to `outputs/<agent-id>/`
5. Automation code follows CommonJS (`require/module.exports`), JavaScript ES6+
6. Page Objects extend `BasePage.js` and use POM pattern
7. Test files named `feature-name.spec.js`
8. Page Objects named `PageName.js` (PascalCase)

---

Built with Claude Code and Playwright.
