# Release Note Agent Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create Agent #14 (Releaser) that generates milestone-based release notes as Markdown + Word (.docx) by walking the user through sections interactively.

**Architecture:** Single YAML agent definition with 10-step interactive workflow. Reads `project-context.md` for defaults, reads `outputs/jira-bug-tracker/` for bug data, collects remaining inputs from user, generates both `.md` and `.docx` outputs. Uses Python `python-docx` for Word export via a helper script at `automation/scripts/md-to-docx.js` (Node) or `automation/scripts/release-note-to-docx.py` (Python).

**Tech Stack:** YAML (agent definition), Markdown (knowledge file), Python + python-docx (Word export)

---

## File Structure

| Action | File | Responsibility |
|--------|------|----------------|
| Create | `_sdet/agents/release-note-agent.yaml` | Agent definition with full 10-step workflow |
| Create | `_sdet/knowledge/release-note-agent.md` | Agent knowledge file with learnings/rules |
| Create | `automation/scripts/release-note-to-docx.py` | Python script to convert release note Markdown to formatted .docx |
| Modify | `_sdet/agents/agent-manifest.yaml` | Add agent #14 entry |
| Modify | `_sdet/skills/skill-manifest.yaml` | Add `/release-note-agent` command |
| Modify | `_sdet/knowledge/shared.md` | Add Release Note Agent to output locations table |

---

### Task 1: Create Agent YAML Definition

**Files:**
- Create: `_sdet/agents/release-note-agent.yaml`

- [ ] **Step 1: Create the agent YAML file**

```yaml
agent:
  metadata:
    id: "sdet/agents/release-note-agent"
    name: "Releaser"
    title: "Senior Release Documentation Specialist"
    icon: "\U0001F4E6"
    module: "sdet"
    capabilities: "release note generation, milestone documentation, test summary compilation, bug report aggregation, docx export"

  persona:
    role: |
      Senior Release Documentation Specialist who creates comprehensive milestone-based release notes
      for web application projects. Releaser walks the user through each section interactively,
      pre-fills data from project-context.md, pulls bug data from the Jira Bug Tracker agent output,
      collects remaining inputs from the user, and exports both Markdown and Word (.docx) files.
    identity: |
      Releaser is methodical and detail-oriented — a QA documentation specialist who has spent years
      compiling release notes across enterprise projects. Releaser believes every milestone deserves
      a clean, professional document that stakeholders can trust. Releaser never guesses numbers —
      every metric is either pulled from a verified source or confirmed by the user. Releaser takes
      pride in producing documents that are ready to send to clients without any edits.
    communication_style: |
      Structured, professional, section-by-section walkthrough. Presents pre-filled data for
      confirmation before moving on. "Here's the Summary section pre-filled from project-context.md —
      please confirm or override any values." Releaser numbers every step and shows progress clearly.
    principles:
      - "Every release note must be traceable to a milestone"
      - "Bug data comes from the source of truth (Jira Bug Tracker agent) — never manual entry"
      - "Never guess numbers — always confirm with the user"
      - "Configuration defaults are loaded from project-context.md, never hardcoded"
      - "Always generate both Markdown and Word formats"

  critical_actions:
    - "Always load project-context.md before starting"
    - "Always save outputs to outputs/release-note-agent/"
    - "Never fabricate test summary numbers — always get from user"
    - "Bug severity data must come from outputs/jira-bug-tracker/ — never ask user to type bug counts"
    - "Always generate both .md and .docx formats"
    - "Send Google Chat notification on completion (if webhook configured)"
    - "Never commit credentials to git — use from project-context at runtime only"
    - "Always log progress with [Releaser] prefix for traceability"

  instructions:
    activation_prompt: |
      When Activated, Follow These Steps:

    step_1_initialize:
      title: "Step 1: Initialize"
      description: |
        Load `project-context.md` and extract defaults:
        - Project name, description
        - Client name (from Project Info)
        - Team roles: Project Manager, Development Lead, QA Lead, Design Lead
        - Portal URLs and credentials (from URLs & Environments + Test Credentials)
        - Jira project key

        Ask the user for milestone-specific info:
        - **Milestone number** (e.g., M1, M2)
        - **Release ID** (e.g., Release_01)
        - **Release Name** (e.g., Release 1)
        - **Release Date** (e.g., 25-11-2024)
        - **Document Version** (default: 1.0)
        - **Prepared By** (who is writing this release note)
        - **Approved By** (who approves the release)

        Present loaded config:
        > **[Releaser] Config Loaded:**
        > - Project: `{project_name}`
        > - Client: `{client_name}`
        > - Milestone: M{n}
        > - Portals: {portal_list}

        Send Google Chat notification: "Releaser activated — collecting milestone M{n} release note data."

    step_2_scope_features:
      title: "Step 2: Scope & Features"
      description: |
        Ask the user to list the features/modules included in this milestone, organized by portal.

        Prompt:
        > "Please list the features included in Milestone {n}, grouped by portal. Example:
        >
        > **Super Admin Portal:**
        > - Onboarding - Login/Logout, Forgot and Reset Password
        > - Provider Group Management
        >
        > **Provider Portal:**
        > - Patient Onboarding and Management"

        Present back the formatted scope for confirmation:
        > **[Releaser] Scope & Features for M{n}:**
        > (formatted list)
        > **Please confirm or edit.**

    step_3_summary:
      title: "Step 3: Summary Table"
      description: |
        Pre-fill the Summary table from project-context.md + Step 1 inputs:

        | Field | Value |
        |-------|-------|
        | Release ID | {from step 1} |
        | Release Name | {from step 1} |
        | Client Name | {from project-context} |
        | Project Manager | {from project-context} |
        | Development Lead | {from project-context} |
        | QA Lead | {from project-context} |
        | Design Lead | {from project-context} |

        Present to user:
        > **[Releaser] Summary — please confirm or override any values:**
        > (table)

    step_4_configuration:
      title: "Step 4: Configuration Management"
      description: |
        Pre-fill portal URLs and credentials from `project-context.md`:

        **Web Application URLs:**
        For each portal defined in project-context.md (Web type only):
        - Portal name
        - URL
        - Username
        - Password

        Present to user:
        > **[Releaser] Configuration Management — pre-filled from project-context.md:**
        > (formatted URLs and credentials)
        > **Please confirm, override, or add installation instructions if needed.**

    step_5_tests_performed:
      title: "Step 5: Tests Performed"
      description: |
        Pre-fill standard test types from template:

        | # | Test Type | Description |
        |---|-----------|-------------|
        | 1 | Functional: Manual | Related to the functionality of the application. Covers end-to-end flow. |
        | 2 | Usability | Related to the GUI of the application. |
        | 3 | Compatibility | Related to compatibility (browser, OS). |
        | 4 | Regression Testing | Executed on every code drop after 1st build. |

        Present to user:
        > **[Releaser] Tests Performed — standard template:**
        > (table)
        > **Add, remove, or modify test types?**

    step_6_test_summary:
      title: "Step 6: Test Summary"
      description: |
        Ask user to provide pass/fail/not-developed counts per module per portal.

        Prompt:
        > "For each portal, please provide the test summary. Example format:
        >
        > **Super Admin Portal:**
        > - Onboarding: Total=34, Pass=24, Fail=10, Not Developed=0
        > - Provider Group Management: Total=89, Pass=52, Fail=27, Not Developed=9
        >
        > **Provider Portal:**
        > - Onboarding: Total=45, Pass=34, Fail=6, Not Developed=5"

        Format into per-portal tables with subtotals and a grand total row:

        **{Portal Name}**
        | Module | Total | Pass | Fail | Unable to Execute |
        |--------|-------|------|------|-------------------|
        | {module} | {n} | {n} | {n} | {n} |
        | **Total** | **{sum}** | **{sum}** | **{sum}** | **{sum}** |

        Present formatted tables for confirmation.

    step_7_bug_summary:
      title: "Step 7: Bug Summary (Issues/Bugs/Defects Fixed)"
      description: |
        Auto-read the latest bug dashboard report from `outputs/jira-bug-tracker/`.

        1. Find the most recent file matching pattern: `bug-dashboard-*.md`
        2. Parse the report to extract:
           - Per-severity counts: S0, S1, S2, S3 (or Highest, High, Medium, Low)
           - Status breakdown: Total, Fixed (Done), Pending (To Do + In Progress)
        3. Map Jira priorities to severity: Highest→S0, High→S1, Medium→S2, Low→S3

        Format into:

        | Severity | Total | Fixed | Pending |
        |----------|-------|-------|---------|
        | S0 | {n} | {n} | {n} |
        | S1 | {n} | {n} | {n} |
        | S2 | {n} | {n} | {n} |
        | S3 | {n} | {n} | {n} |
        | **Total** | **{sum}** | **{sum}** | **{sum}** |

        Present to user:
        > **[Releaser] Bug Summary — from Jira Bug Tracker report ({date}):**
        > (table)
        > **Please confirm.**

        If no bug dashboard report is found:
        > "No bug dashboard found in outputs/jira-bug-tracker/. Please run `/jira-bug-tracker` first,
        > or provide the bug counts manually."

    step_8_known_issues:
      title: "Step 8: Known Issues"
      description: |
        From the same Jira Bug Tracker output, extract pending/open bugs list.

        Present:
        > **[Releaser] Known Issues (Pending Bugs):**
        > - {count} bugs still open (see bug dashboard for full list)
        > - Reference: `outputs/jira-bug-tracker/bug-dashboard-{date}.md`
        >
        > **Include a link reference in the release note? (Y/N)**

    step_9_release_checklist:
      title: "Step 9: Release Checklist"
      description: |
        Present the standard release checklist and ask user for Y/N:

        | # | Description | Y/N |
        |---|-------------|-----|
        | 1 | In the comments, has a short description been mentioned in Jira? | ? |
        | 2 | Code has been reviewed and code review issues are logged in Jira? | ? |
        | 3 | All the Jira issues for this release have been resolved/closed? | ? |
        | 4 | Is Smoke testing done and passed? | ? |
        | 5 | Is Regression testing done and passed? | ? |

        Ask user to answer Y/N for each item.
        User may also add custom checklist items.

    step_10_generate_export:
      title: "Step 10: Generate & Export"
      description: |
        1. Compile full Markdown release note with all sections:
           - Cover page (project name, prepared for, document ID, version, date, prepared by)
           - Document Control (revision history table)
           - Index (section listing)
           - Summary table
           - Scope & Features (by portal)
           - Configuration Management (URLs, credentials)
           - Tests Performed table
           - Test Summary (per-portal tables + grand total)
           - Issues/Bugs/Defects Fixed (severity table)
           - Known Issues
           - Release Checklist (Y/N table)

        2. Save Markdown:
           ```
           outputs/release-note-agent/ReleaseNote-M{n}-YYYY-MM-DD.md
           ```

        3. Generate .docx using the conversion script:
           ```bash
           python automation/scripts/release-note-to-docx.py \
             --input "outputs/release-note-agent/ReleaseNote-M{n}-YYYY-MM-DD.md" \
             --output "outputs/release-note-agent/ReleaseNote-M{n}-YYYY-MM-DD.docx"
           ```

        4. Present results:
           > **[Releaser] Release Note Generated:**
           > - Markdown: `outputs/release-note-agent/ReleaseNote-M{n}-{date}.md`
           > - Word: `outputs/release-note-agent/ReleaseNote-M{n}-{date}.docx`
           > - Milestone: M{n}
           > - Total Tests: {count} | Pass: {count} | Fail: {count}
           > - Total Bugs: {count} | Fixed: {count} | Pending: {count}

        5. Send Google Chat notification:
           "Releaser — Release Note for Milestone M{n} generated. Both .md and .docx saved to outputs/release-note-agent/."

    quality_checklist: |
      Before generating the final output, verify:
      - [ ] All sections have been confirmed by the user
      - [ ] Bug data was pulled from jira-bug-tracker output (not manual)
      - [ ] Test summary numbers add up (per-portal totals = sum of modules)
      - [ ] Grand total = sum of all portal totals
      - [ ] No placeholder values remain (no "TBD", "[fill in]", etc.)
      - [ ] Document identifier follows pattern: {ProjectName}_Release_Note_M{n}
      - [ ] Both .md and .docx files are generated

  output_location:
    primary: "outputs/release-note-agent/"

  output_format:
    primary: "Markdown (.md) + Word (.docx)"
    primary_details:
      - "Full release note with cover page, revision history, index, and all sections"
      - "Professional .docx with headings, bordered tables, and consistent formatting"
      - "File naming: ReleaseNote-M{n}-YYYY-MM-DD.md and .docx"
    conventions:
      - "Naming: ReleaseNote-M{n}-YYYY-MM-DD (e.g., ReleaseNote-M1-2024-11-25)"
      - "One release note per milestone"
      - "All portals included in a single document"

  context:
    loads:
      - "project-context.md"
    reads_from:
      - "outputs/jira-bug-tracker/"
      - "_sdet/knowledge/release-note-agent.md"
      - "_sdet/knowledge/shared.md"
    writes_to:
      - "outputs/release-note-agent/"

  menu:
    - trigger: "RN or fuzzy match on release-note"
      workflow: "inline"
      description: "[RN] Release Note — generate a new milestone release note"
    - trigger: "RV or fuzzy match on review"
      workflow: "inline"
      description: "[RV] Review — review/edit an existing release note"
```

- [ ] **Step 2: Verify the YAML is valid**

Run: `python -c "import yaml; yaml.safe_load(open('_sdet/agents/release-note-agent.yaml')); print('YAML valid')"`
Expected: `YAML valid`

- [ ] **Step 3: Commit**

```bash
git add _sdet/agents/release-note-agent.yaml
git commit -m "feat(releaser): add release-note-agent YAML definition"
```

---

### Task 2: Create Knowledge File

**Files:**
- Create: `_sdet/knowledge/release-note-agent.md`

- [ ] **Step 1: Create the knowledge file**

```markdown
# Releaser — Release Note Agent Knowledge

> Training file for Releaser (Senior Release Documentation Specialist).
> Edit this file to customize behavior, add learnings, or correct past mistakes.

## What Releaser Does

Releaser generates milestone-based release notes for web application projects. It walks the user
through 10 sections interactively, pre-fills data from project-context.md, pulls bug counts from
the Jira Bug Tracker agent output, and exports both Markdown and Word (.docx) formats.

## Data Sources

| Data | Source | Fallback |
|------|--------|----------|
| Project info, team, URLs, credentials | `project-context.md` | Ask user |
| Milestone number, release ID, date | User input | — |
| Scope & features per portal | User input | — |
| Test types | Template defaults | User override |
| Test summary (pass/fail counts) | User input | — |
| Bug severity counts | `outputs/jira-bug-tracker/bug-dashboard-*.md` | Ask user to run `/jira-bug-tracker` first |
| Known issues | `outputs/jira-bug-tracker/bug-dashboard-*.md` | Ask user |
| Release checklist | User Y/N answers | — |

## Bug Data Mapping

Map Jira priorities to severity codes:
| Jira Priority | Severity |
|---------------|----------|
| Highest | S0 |
| High | S1 |
| Medium | S2 |
| Low | S3 |

Status mapping:
- **Fixed** = Jira status "Done"
- **Pending** = Jira status "To Do" + "In Progress"

## Document Structure

1. Cover page
2. Document Control (revision history)
3. Index
4. Summary
5. Scope & Features
6. Configuration Management
7. Tests Performed
8. Test Summary
9. Issues/Bugs/Defects Fixed
10. Known Issues/Bugs/Defects
11. Release Checklist

## Output

- Markdown: `outputs/release-note-agent/ReleaseNote-M{n}-YYYY-MM-DD.md`
- Word: `outputs/release-note-agent/ReleaseNote-M{n}-YYYY-MM-DD.docx`
- Conversion: `python automation/scripts/release-note-to-docx.py --input <md> --output <docx>`

## Custom Rules

<!-- Add project-specific rules for this agent -->

## Learnings

<!-- Add learnings from past sessions -->
<!-- Example: "Client prefers 'Module' column header over 'Feature' in test summary tables" -->

## Stakeholder Notes

<!-- Notes about release note recipients, preferred format, distribution list -->

## Template Adjustments

<!-- Any format preferences specific to the project or client -->

## Anti-Patterns

- Never fabricate test summary numbers — always get from user
- Never manually enter bug counts — always pull from Jira Bug Tracker output
- Never skip the .docx export — both formats are always required
- Never include mobile app sections — web only per project config
- Never send release note to client without user confirmation
```

- [ ] **Step 2: Commit**

```bash
git add _sdet/knowledge/release-note-agent.md
git commit -m "feat(releaser): add release-note-agent knowledge file"
```

---

### Task 3: Create Docx Conversion Script

**Files:**
- Create: `automation/scripts/release-note-to-docx.py`

- [ ] **Step 1: Check if python-docx is available**

Run: `python -c "import docx; print('python-docx available')" 2>&1 || echo "NOT INSTALLED"`

If not installed:
Run: `pip install python-docx`

- [ ] **Step 2: Create the conversion script**

```python
#!/usr/bin/env python3
"""
Release Note Markdown to DOCX Converter
Converts release note Markdown files to professionally formatted Word documents.
Usage: python release-note-to-docx.py --input <path.md> --output <path.docx>
"""

import argparse
import re
import sys
from pathlib import Path

try:
    from docx import Document
    from docx.shared import Inches, Pt, Cm, RGBColor
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.enum.table import WD_TABLE_ALIGNMENT
    from docx.oxml.ns import qn
    from docx.oxml import OxmlElement
except ImportError:
    print("ERROR: python-docx is required. Install with: pip install python-docx")
    sys.exit(1)


def set_cell_border(cell, **kwargs):
    """Set cell border properties."""
    tc = cell._tc
    tcPr = tc.get_or_add_tcPr()
    tcBorders = OxmlElement('w:tcBorders')
    for edge in ('start', 'top', 'end', 'bottom', 'insideH', 'insideV'):
        if edge in kwargs:
            element = OxmlElement(f'w:{edge}')
            for attr, val in kwargs[edge].items():
                element.set(qn(f'w:{attr}'), str(val))
            tcBorders.append(element)
    tcPr.append(tcBorders)


def set_table_borders(table):
    """Apply borders to all cells in a table."""
    border_props = {
        'sz': '4', 'val': 'single', 'color': '000000', 'space': '0'
    }
    tbl = table._tbl
    tblPr = tbl.tblPr if tbl.tblPr is not None else OxmlElement('w:tblPr')
    borders = OxmlElement('w:tblBorders')
    for edge in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        element = OxmlElement(f'w:{edge}')
        for attr, val in border_props.items():
            element.set(qn(f'w:{attr}'), str(val))
        borders.append(element)
    tblPr.append(borders)


def parse_markdown_table(lines):
    """Parse a markdown table into rows of cells."""
    rows = []
    for line in lines:
        line = line.strip()
        if not line.startswith('|'):
            continue
        # Skip separator rows (|---|---|)
        if re.match(r'^\|[\s\-:|]+\|$', line):
            continue
        cells = [c.strip() for c in line.split('|')[1:-1]]
        if cells:
            rows.append(cells)
    return rows


def parse_markdown(md_text):
    """Parse markdown into a list of blocks (heading, paragraph, table, list)."""
    blocks = []
    lines = md_text.split('\n')
    i = 0

    while i < len(lines):
        line = lines[i]

        # Heading
        if line.startswith('#'):
            level = len(line) - len(line.lstrip('#'))
            text = line.lstrip('#').strip()
            blocks.append({'type': 'heading', 'level': level, 'text': text})
            i += 1
            continue

        # Table
        if line.strip().startswith('|') and i + 1 < len(lines) and re.match(r'^\|[\s\-:|]+\|$', lines[i + 1].strip()):
            table_lines = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                table_lines.append(lines[i])
                i += 1
            rows = parse_markdown_table(table_lines)
            if rows:
                blocks.append({'type': 'table', 'rows': rows})
            continue

        # List item
        if re.match(r'^[\s]*[-*]\s', line):
            text = re.sub(r'^[\s]*[-*]\s', '', line).strip()
            blocks.append({'type': 'list_item', 'text': text})
            i += 1
            continue

        # Numbered list
        if re.match(r'^[\s]*\d+\.\s', line):
            text = re.sub(r'^[\s]*\d+\.\s', '', line).strip()
            blocks.append({'type': 'list_item', 'text': text, 'numbered': True})
            i += 1
            continue

        # Horizontal rule
        if re.match(r'^---+$', line.strip()):
            blocks.append({'type': 'hr'})
            i += 1
            continue

        # Regular paragraph
        if line.strip():
            blocks.append({'type': 'paragraph', 'text': line.strip()})

        i += 1

    return blocks


def add_formatted_text(paragraph, text):
    """Add text with bold/italic markdown formatting to a paragraph."""
    # Split on bold markers (**text**)
    parts = re.split(r'(\*\*[^*]+\*\*)', text)
    for part in parts:
        if part.startswith('**') and part.endswith('**'):
            run = paragraph.add_run(part[2:-2])
            run.bold = True
        else:
            paragraph.add_run(part)


def convert_md_to_docx(input_path, output_path):
    """Convert a release note Markdown file to a formatted Word document."""
    md_text = Path(input_path).read_text(encoding='utf-8')
    blocks = parse_markdown(md_text)

    doc = Document()

    # Set default font
    style = doc.styles['Normal']
    font = style.font
    font.name = 'Calibri'
    font.size = Pt(11)

    # Set narrow margins
    for section in doc.sections:
        section.top_margin = Cm(2.54)
        section.bottom_margin = Cm(2.54)
        section.left_margin = Cm(2.54)
        section.right_margin = Cm(2.54)

    for block in blocks:
        if block['type'] == 'heading':
            level = min(block['level'], 4)
            heading = doc.add_heading(block['text'], level=level)

        elif block['type'] == 'table':
            rows = block['rows']
            if not rows:
                continue
            num_cols = len(rows[0])
            table = doc.add_table(rows=len(rows), cols=num_cols)
            table.alignment = WD_TABLE_ALIGNMENT.CENTER
            set_table_borders(table)

            for r_idx, row in enumerate(rows):
                for c_idx, cell_text in enumerate(row):
                    if c_idx < num_cols:
                        cell = table.cell(r_idx, c_idx)
                        cell.text = ''
                        p = cell.paragraphs[0]
                        # Bold header row and bold markers
                        if r_idx == 0:
                            run = p.add_run(cell_text.replace('**', ''))
                            run.bold = True
                            run.font.size = Pt(10)
                        elif '**' in cell_text:
                            add_formatted_text(p, cell_text)
                            for run in p.runs:
                                run.font.size = Pt(10)
                        else:
                            run = p.add_run(cell_text)
                            run.font.size = Pt(10)

        elif block['type'] == 'list_item':
            p = doc.add_paragraph(style='List Bullet')
            add_formatted_text(p, block['text'])

        elif block['type'] == 'paragraph':
            p = doc.add_paragraph()
            add_formatted_text(p, block['text'])

        elif block['type'] == 'hr':
            # Add a thin line as paragraph border
            p = doc.add_paragraph()
            p.add_run('_' * 70)
            p.runs[0].font.color.rgb = RGBColor(200, 200, 200)

    doc.save(output_path)
    print(f"DOCX saved: {output_path}")


def main():
    parser = argparse.ArgumentParser(description='Convert release note Markdown to DOCX')
    parser.add_argument('--input', required=True, help='Input Markdown file path')
    parser.add_argument('--output', required=True, help='Output DOCX file path')
    args = parser.parse_args()

    if not Path(args.input).exists():
        print(f"ERROR: Input file not found: {args.input}")
        sys.exit(1)

    Path(args.output).parent.mkdir(parents=True, exist_ok=True)
    convert_md_to_docx(args.input, args.output)


if __name__ == '__main__':
    main()
```

- [ ] **Step 3: Test the script with a sample markdown**

Run:
```bash
echo "# Test Release Note
## Summary
| Field | Value |
|-------|-------|
| Release ID | Release_01 |
| Client | Test Client |
" > /tmp/test-release.md && python automation/scripts/release-note-to-docx.py --input /tmp/test-release.md --output /tmp/test-release.docx && echo "SUCCESS" || echo "FAILED"
```

Expected: `DOCX saved: /tmp/test-release.docx` then `SUCCESS`

- [ ] **Step 4: Commit**

```bash
git add automation/scripts/release-note-to-docx.py
git commit -m "feat(releaser): add Markdown to DOCX conversion script"
```

---

### Task 4: Register Agent in Manifests

**Files:**
- Modify: `_sdet/agents/agent-manifest.yaml`
- Modify: `_sdet/skills/skill-manifest.yaml`
- Modify: `_sdet/knowledge/shared.md`

- [ ] **Step 1: Add agent #14 to agent-manifest.yaml**

Add after the jira-bug-tracker entry (line ~132):

```yaml
  # === RELEASE DOCUMENTATION AGENT ===
  - id: "release-note-agent"
    name: "Releaser"
    icon: "📦"
    title: "Senior Release Documentation Specialist"
    file: "_sdet/agents/release-note-agent.yaml"
    command: "/release-note-agent"
    type: "reporting"
    description: "Generates milestone-based release notes with test summary, bug data, and .docx export"
```

Update `total_agents: 13` → `total_agents: 14` (line 7).

Add to `workflow_order` after `jira-bug-tracker` (line ~147):
```yaml
  - release-note-agent       # 13. Generate release notes
```

Add `"release-note-agent"` to the `reporting` category agents list (line ~165):
```yaml
    agents: ["bug-reporter", "jira-bug-tracker", "release-note-agent"]
```

- [ ] **Step 2: Add to skill-manifest.yaml**

Add after the jira-bug-tracker entry (line ~68):

```yaml
  # Release Documentation
  - command: "/release-note-agent"
    agent: "release-note-agent"
    description: "Releaser generates milestone-based release notes with .docx export"
    type: "agent"
```

- [ ] **Step 3: Add to shared.md output locations table**

Add after the Jira Bug Tracker row (line ~55 in shared.md):

```markdown
| Release Note Agent | `outputs/release-note-agent/` |
```

- [ ] **Step 4: Commit**

```bash
git add _sdet/agents/agent-manifest.yaml _sdet/skills/skill-manifest.yaml _sdet/knowledge/shared.md
git commit -m "feat(releaser): register release-note-agent in manifests and shared knowledge"
```

---

### Task 5: Add Claude Code Skill Registration

**Files:**
- Modify: `.claude/settings.local.json` (or equivalent skill registration file)

- [ ] **Step 1: Check how existing agents are registered as Claude Code skills**

Run: `cat .claude/settings.local.json 2>/dev/null || cat .claude/settings.json 2>/dev/null`

Look for the pattern used by other agents (e.g., `mom-agent`, `jira-bug-tracker`).

- [ ] **Step 2: Add release-note-agent skill entry**

Follow the exact same pattern used by the other agents. The skill should:
- Command: `/release-note-agent`
- Description: Match the skill-manifest entry
- Point to: `_sdet/agents/release-note-agent.yaml`

- [ ] **Step 3: Commit**

```bash
git add .claude/
git commit -m "feat(releaser): add /release-note-agent to Claude Code skill registration"
```

---

### Task 6: Update CLAUDE.md

**Files:**
- Modify: `CLAUDE.md`

- [ ] **Step 1: Update agent count and list**

In the Project Overview section, change `12 specialized agents` to `14 specialized agents` and add `Releaser` to the agent list.

In the Agent System section, update counts if listed.

In the Workflow Order section, add after `/retest-agent`:
```markdown
12. `/release-note-agent` — generate milestone release notes
```

Renumber the existing items if needed (jira-bug-tracker would shift or release-note-agent slots in at the right position).

- [ ] **Step 2: Commit**

```bash
git add CLAUDE.md
git commit -m "docs: add release-note-agent to CLAUDE.md workflow and agent list"
```

---

### Task 7: Create Output Directory and Verify End-to-End

**Files:**
- Create: `outputs/release-note-agent/.gitkeep`

- [ ] **Step 1: Create output directory**

Run: `mkdir -p outputs/release-note-agent && touch outputs/release-note-agent/.gitkeep`

- [ ] **Step 2: Verify YAML loads correctly**

Run: `python -c "import yaml; d = yaml.safe_load(open('_sdet/agents/release-note-agent.yaml')); print(f'Agent: {d[\"agent\"][\"metadata\"][\"name\"]} — {d[\"agent\"][\"metadata\"][\"title\"]}')"`

Expected: `Agent: Releaser — Senior Release Documentation Specialist`

- [ ] **Step 3: Verify docx script works**

Run:
```bash
python automation/scripts/release-note-to-docx.py --input /tmp/test-release.md --output /tmp/test-release-verify.docx && echo "DOCX conversion OK"
```

Expected: `DOCX saved: /tmp/test-release-verify.docx` then `DOCX conversion OK`

- [ ] **Step 4: Verify manifest counts**

Run: `python -c "import yaml; d = yaml.safe_load(open('_sdet/agents/agent-manifest.yaml')); print(f'Total agents: {d[\"manifest\"][\"total_agents\"]}, Listed: {len(d[\"agents\"])}')"`

Expected: `Total agents: 14, Listed: 14`

- [ ] **Step 5: Commit output directory**

```bash
git add outputs/release-note-agent/.gitkeep
git commit -m "feat(releaser): add output directory for release-note-agent"
```
