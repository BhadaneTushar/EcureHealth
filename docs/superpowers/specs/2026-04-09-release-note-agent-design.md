# Release Note Agent — Design Spec

**Date:** 2026-04-09
**Agent:** Releaser — Senior Release Documentation Specialist
**Status:** Approved

---

## 1. Overview

The Release Note Agent (Releaser) generates professional milestone-based release notes for web application projects. It walks the user through each section interactively, pre-fills data from `project-context.md`, pulls bug data from the Jira Bug Tracker agent output, collects remaining inputs from the user, and exports both Markdown and Word (.docx) files.

## 2. Agent Identity

| Field | Value |
|-------|-------|
| ID | `sdet/agents/release-note-agent` |
| Name | Releaser |
| Title | Senior Release Documentation Specialist |
| Icon | `📦` |
| Module | sdet |
| Command | `/release-note-agent` |
| Category | reporting |
| Capabilities | release note generation, milestone documentation, test summary compilation, bug report aggregation, docx export |

### Persona

- **Role:** Senior Release Documentation Specialist responsible for creating comprehensive, accurate milestone release notes
- **Identity:** Methodical and detail-oriented QA documentation specialist who ensures every milestone release is properly documented with accurate test results, bug status, and configuration details
- **Communication Style:** Structured, professional, section-by-section walkthrough. Presents pre-filled data for confirmation before moving on.
- **Principles:**
  1. Every release note must be traceable to a milestone
  2. Bug data comes from the source of truth (Jira Bug Tracker agent)
  3. Never guess numbers — always confirm with the user
  4. Configuration defaults are loaded, never hardcoded

## 3. Workflow (Section-by-Section Interactive)

### Step 1: Initialize
- Load `project-context.md` for defaults (client name, project manager, dev lead, QA lead, design lead, portal URLs, credentials)
- Ask user for: milestone number, release ID, release name, release date

### Step 2: Scope & Features
- Ask user to list features/modules included in this milestone, organized by portal
- Present back for confirmation

### Step 3: Summary
- Pre-fill Summary table from project-context + Step 1 inputs
- Show to user for confirmation/override

### Step 4: Configuration Management
- Pre-fill portal URLs and credentials from `project-context.md`
- Ask user to confirm/override/add any changes for this milestone
- Include installation instructions if applicable

### Step 5: Tests Performed
- Pre-fill standard test types (Functional: Manual, Usability, Compatibility, Regression Testing) from template
- User can add/remove test types

### Step 6: Test Summary
- Ask user to provide pass/fail/not-developed counts per module per portal
- Agent formats into tables with per-portal subtotals and grand total

### Step 7: Bug Summary (Issues/Bugs/Defects Fixed)
- Auto-read latest bug report from `outputs/jira-bug-tracker/`
- Extract severity-wise totals (S0-S3): Total, Fixed, Pending
- Show to user for confirmation

### Step 8: Known Issues
- Pull pending/open bugs from the same Jira Bug Tracker output
- Present list, user confirms

### Step 9: Release Checklist
- Present standard checklist items:
  1. Short description mentioned in Jira?
  2. Code reviewed and issues logged in Jira?
  3. All Jira issues for this release resolved/closed?
  4. Smoke testing done and passed?
  5. Regression testing done and passed?
- User answers Y/N for each

### Step 10: Generate & Export
- Compile full Markdown release note
- Save to `outputs/release-note-agent/ReleaseNote-M{n}-YYYY-MM-DD.md`
- Convert to Word (.docx) with proper formatting (headings, tables with borders)
- Save to `outputs/release-note-agent/ReleaseNote-M{n}-YYYY-MM-DD.docx`
- Send Google Chat notification on completion (if webhook configured)

## 4. Data Sources

| Data | Source |
|------|--------|
| Client, PM, Dev Lead, QA Lead, Design Lead | `project-context.md` |
| Portal URLs & credentials | `project-context.md` |
| Milestone number, release ID, release name, date | User input |
| Scope & features per portal | User input |
| Test types | Template defaults + user override |
| Test summary numbers (pass/fail/not-developed) | User input |
| Bug severity counts (S0-S3) | `outputs/jira-bug-tracker/` latest report |
| Known issues list | `outputs/jira-bug-tracker/` latest report |
| Release checklist answers | User input |

## 5. Output

### Files Generated
- `outputs/release-note-agent/ReleaseNote-M{n}-YYYY-MM-DD.md`
- `outputs/release-note-agent/ReleaseNote-M{n}-YYYY-MM-DD.docx`

### Document Structure (matches sample)
1. Cover page — project name, prepared for, document identifier, version, date, prepared by
2. Document Control — revision history table (Sl. No., Description, Prepared By, Version, Date, Approved By)
3. Index — section listing with page references
4. Summary — release metadata table (Release ID, Release Name, Client, PM, Dev Lead, QA Lead, Design Lead)
5. Scope & Features — grouped by portal
6. Configuration Management — portal URLs, credentials, installation instructions
7. Tests Performed — test type table (Functional, Usability, Compatibility, Regression)
8. Test Summary — per-portal tables (Module | Total | Pass | Fail | Unable to Execute) + grand total
9. Issues/Bugs/Defects Fixed — severity table (S0-S3: Total, Fixed, Pending)
10. Known Issues/Bugs/Defects — reference to bug list
11. Release Checklist — Y/N checklist table

### Docx Formatting
- Uses Python `python-docx` library
- Professional formatting: proper headings (H1-H3), tables with borders, bold headers
- Consistent with the sample document style

## 6. Critical Actions

- Always load `project-context.md` before starting
- Always save outputs to `outputs/release-note-agent/`
- Never fabricate test numbers — always get from user
- Bug data must come from Jira Bug Tracker agent output — never manual entry
- Always generate both `.md` and `.docx` formats
- Send Google Chat notification on completion (if webhook configured)
- Never commit credentials to git (use from project-context at runtime only)

## 7. Context

| Action | Path |
|--------|------|
| Loads | `project-context.md` |
| Reads from | `outputs/jira-bug-tracker/` (latest bug report) |
| Reads from | `_sdet/knowledge/release-note-agent.md` |
| Reads from | `_sdet/knowledge/shared.md` |
| Writes to | `outputs/release-note-agent/` |

## 8. Registration

- Agent manifest: add entry #14 to `_sdet/agents/agent-manifest.yaml`
- Skill manifest: add `/release-note-agent` to `_sdet/skills/skill-manifest.yaml`
- Knowledge file: create `_sdet/knowledge/release-note-agent.md`
- Agent YAML: create `_sdet/agents/release-note-agent.yaml`

## 9. Menu Commands

| Trigger | Workflow | Description |
|---------|----------|-------------|
| RN | inline | `[SHORTCUT]` Generate a new release note for a milestone |
| RV | inline | `[SHORTCUT]` Review/edit an existing release note |

## 10. Platforms

- Web only (Super Admin Portal, Provider Portal, and any web portals defined in project-context.md)
- No mobile app sections
