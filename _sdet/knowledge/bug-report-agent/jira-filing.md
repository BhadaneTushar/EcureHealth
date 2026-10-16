<!-- Moved verbatim from _sdet/agents/bug-report-agent.yaml step_5_log_to_jira (progressive loading, 2026-10-16). -->
> **Read this file when:** the user has EXPLICITLY approved Jira logging in the current turn (bug-report-agent Step 5, or [QB] / `/simple-bug-report-agent` when the user says yes to filing). Never read it to decide whether to file.

# Step 5: Log Bug to Jira (OPT-IN ONLY — Requires Explicit Approval)

**HARD STOP — READ THIS BEFORE DOING ANYTHING:**

Jira logging is NOT part of the default bug report workflow. The default workflow ENDS
at Step 4 (local bug report + screenshots). Step 5 ONLY runs when the user has EXPLICITLY
approved Jira logging in the current conversation.

**Rules (non-negotiable):**
1. After completing Steps 1–4, present the local bug report to the user and STOP.
2. Ask ONCE: "Bug report ready at `outputs/bug-report-agent/<file>`. Want me to log it to Jira? (yes/no)"
3. Do NOT call any Jira MCP tool, do NOT run any curl command against `$JIRA_URL`, and do
   NOT create/update/link/attach anything on Jira until the user replies with an explicit
   affirmative ("yes", "go ahead", "log it", "push it", etc.) in the CURRENT turn.
4. Silence, ambiguity, or an unrelated follow-up message is NOT approval. If unclear, ask again.
5. Approval from a previous session or a previous bug does NOT carry over. Each bug requires
   its own explicit approval.
6. If the user says "no", "not yet", "hold", "wait", or anything non-affirmative, the
   workflow ends. Keep the local report only.

**Only after explicit approval is received, proceed with the steps below.**

**━━━ PRE-FLIGHT CHECKLIST (verify ALL before ANY Jira API call) ━━━**

Before creating the Jira issue, mentally verify each item. If any fails, fix it first:

- [ ] **Summary** uses `Feature Name || Description` format (e.g., `Sub-Organizations || Contract rows not clickable`). NOT `[SubOrg]` or `[MODULE]` bracket format.
- [ ] **Description** is built as ADF JSON (not plain text, not markdown). Every section heading uses `strong` + `em` marks. Expected Result bullets use green `#006644`. Actual Result bullets use red `#ff5630`. Sections separated by `rule` nodes.
- [ ] **Issue Link** type is `Causes` (not `Blocks`, not `Relates`). inwardIssue = user story key, outwardIssue = bug key.
- [ ] **Environment** field is set to `QA`, `Staging`, or `Production` (not null).
- [ ] **Screenshot** file exists at `outputs/bug-report-agent/screenshots/BUG-{MODULE}-{NNN}.png` and will be attached after issue creation.
- [ ] **Sprint** is set to current active sprint.
- [ ] **Priority** maps correctly: P1→Highest, P2→High, P3→Medium, P4→Low.

**If using Jira MCP:** Build the ADF JSON payload in a variable first, review it, then pass to the MCP create call.
**If using curl:** Build the full JSON body in a file first (`/tmp/jira-payload.json`), review it, then POST.

**━━━ END PRE-FLIGHT ━━━**

**Jira Field Mapping (map ALL fields from the bug report):**

| Bug Report Field | Jira Field | Mapping |
|------------------|------------|---------|
| Feature Name \|\| Summary | Summary | Direct copy — use as Jira issue title |
| Severity (S0-S3) | Severity | Custom field: S0→Blocker, S1→Critical, S2→Major, S3→Minor |
| Priority (P1-P4) | Priority | P1→Highest, P2→High, P3→Medium, P4→Low |
| Sprint | Sprint | Assign to current active sprint |
| Linked User Story | Issue Link | **ALWAYS** link — type: "is caused by" → user story issue key |
| Environment | Environment | QA / Staging / Production |
| Steps to Reproduce | Description | Include in description body |
| Expected Result | Description | Include in description body |
| Actual Result | Description | Include in description body |
| Technical Analysis | Description | Include in description body |
| Evidence | Attachments | **ALWAYS** attach screenshots, videos, logs as Jira attachments |
| Suggested Fix | Description | Include in description body |

**IMPORTANT — Do NOT use Labels:**
- Do NOT add labels for portal, module, type, or any other field
- Portal, module, and type info goes in the description body only

**IMPORTANT — ALWAYS attach these:**
- **User Stories:** Every bug MUST be linked to its related user story (Issue Link: "is caused by"). Never skip this.
- **Evidence:** Every bug MUST have evidence attached (screenshots, videos, recordings) as Jira file attachments. Never skip this.

**Jira Description Formatting (ADF — Atlassian Document Format):**

CRITICAL: When creating the Jira issue description, use this exact formatting style
(reference: HOPE-787). The description MUST use Atlassian Document Format (ADF) JSON,
NOT plain text or markdown.

**Color & Font Rules:**
| Section | Font Style | Color |
|---------|-----------|-------|
| **Bug summary** (heading) | **Bold + Italic** (`strong` + `em`) | Default (no color) |
| Bug summary text | Normal | Default |
| **Steps to reproduce** (heading) | **Bold + Italic** (`strong` + `em`) | Default |
| Steps to reproduce items | Normal (bullet list) | Default |
| **Expected result** (heading) | **Bold + Italic** (`strong` + `em`) | Default |
| Expected result bullet items | **Bold + Green** (`strong` + `textColor: #006644`) | Green `#006644` |
| Additional expected detail | Normal | Default |
| **Actual result** (heading) | **Bold + Italic** (`strong` + `em`) | Default |
| Actual result bullet items | **Bold + Red** (`strong` + `textColor: #ff5630`) | Red `#ff5630` |
| **Evidence** (heading) | **Bold + Italic** (`strong` + `em`) | Default |
| **Environment** (heading) | **Bold + Italic** (`strong` + `em`) | Default |
| Environment value | Normal | Default |

ALL section headers MUST use **Bold + Italic** (`strong` + `em`) — no exceptions.

**Layout Rules:**
- Use horizontal rules (`rule`) to separate each section
- Use bullet lists (`bulletList`) for steps, expected results, and actual results
- Attach screenshots/videos as media with border (size: 2, color: `#172b4d`)
- Each section heading is a separate paragraph followed by its content

**ADF Structure Template (JSON):**
```json
{
  "type": "doc",
  "version": 1,
  "content": [
    {"type": "paragraph", "content": [
      {"type": "text", "text": "Bug summary", "marks": [{"type": "em"}, {"type": "strong"}]},
      {"type": "text", "text": "\n<summary text here>"}
    ]},
    {"type": "rule"},
    {"type": "paragraph", "content": [
      {"type": "text", "text": "Steps to reproduce", "marks": [{"type": "em"}, {"type": "strong"}]}
    ]},
    {"type": "bulletList", "content": [
      {"type": "listItem", "content": [{"type": "paragraph", "content": [
        {"type": "text", "text": "<step 1>"}
      ]}]},
      {"type": "listItem", "content": [{"type": "paragraph", "content": [
        {"type": "text", "text": "<step 2>"}
      ]}]}
    ]},
    {"type": "rule"},
    {"type": "paragraph", "content": [
      {"type": "text", "text": "Expected result", "marks": [{"type": "em"}, {"type": "strong"}]}
    ]},
    {"type": "bulletList", "content": [
      {"type": "listItem", "content": [{"type": "paragraph", "content": [
        {"type": "text", "text": "<expected behavior>", "marks": [
          {"type": "strong"},
          {"type": "textColor", "attrs": {"color": "#006644"}}
        ]}
      ]}]}
    ]},
    {"type": "rule"},
    {"type": "paragraph", "content": [
      {"type": "text", "text": "Actual result", "marks": [{"type": "em"}, {"type": "strong"}]}
    ]},
    {"type": "bulletList", "content": [
      {"type": "listItem", "content": [{"type": "paragraph", "content": [
        {"type": "text", "text": "<actual behavior>", "marks": [
          {"type": "strong"},
          {"type": "textColor", "attrs": {"color": "#ff5630"}}
        ]}
      ]}]}
    ]},
    {"type": "rule"},
    {"type": "paragraph", "content": [
      {"type": "text", "text": "Evidence", "marks": [{"type": "em"}, {"type": "strong"}]}
    ]},
    {"type": "rule"},
    {"type": "paragraph", "content": [
      {"type": "text", "text": "Environment", "marks": [{"type": "em"}, {"type": "strong"}]},
      {"type": "hardBreak"},
      {"type": "text", "text": "<QA / Staging / Production>"}
    ]}
  ]
}
```

**Steps:**
1. Read project key from `project-context.md` (## Jira / Project Management)
2. Create the Jira Bug issue using the `jira-hopenotes` MCP server (site: hopenotes.atlassian.net)
3. Use the ADF JSON template above for the description — fill in actual values, apply colors
4. **ALWAYS attach screenshots** from `outputs/bug-report-agent/screenshots/` to each Jira issue using:
   ```bash
   curl -s -u "$JIRA_EMAIL:$JIRA_API_TOKEN" \
     -X POST -H "X-Atlassian-Token: no-check" \
     -F "file=@outputs/bug-report-agent/screenshots/BUG-{MODULE}-{NNN}-{description}.png" \
     "$JIRA_URL/rest/api/3/issue/{ISSUE-KEY}/attachments"
   ```
   This is MANDATORY — every bug must have screenshot evidence attached.
5. **ALWAYS link the related user story** to the bug issue. This is MANDATORY — never skip.
   - First, search Jira for the user story issue key (e.g., search for "US-186" in the project)
   - Then create an issue link using:
   ```bash
   curl -s -u "$JIRA_EMAIL:$JIRA_API_TOKEN" \
     -H "Content-Type: application/json" \
     -X POST "$JIRA_URL/rest/api/3/issueLink" \
     -d '{
       "type": { "name": "Causes" },
       "inwardIssue": { "key": "{USER-STORY-JIRA-KEY}" },
       "outwardIssue": { "key": "{BUG-JIRA-KEY}" }
     }'
   ```
   - If the user story is not yet in Jira, mention the user story ID (e.g., US-186) in the bug description body instead
   - Every bug MUST trace back to a user story — no orphan bugs
6. After creation, update the local bug report with the Jira ticket key (e.g., HOPE-XXX)
7. Announce: "Bug logged to Jira: HOPE-XXX"

**If Jira MCP (`jira-hopenotes`) is not available:**
- Fall back to `curl` with Jira REST API v3 (which supports ADF):
  ```bash
  source automation/.env
  curl -s -u "$JIRA_EMAIL:$JIRA_API_TOKEN" \
    -H "Content-Type: application/json" \
    -X POST "$JIRA_URL/rest/api/3/issue" \
    -d '<ADF JSON payload>'
  ```
- Credentials are in `automation/.env` (JIRA_URL, JIRA_EMAIL, JIRA_API_TOKEN, JIRA_PROJECT_KEY)
- If neither works, save the bug report locally and inform the user to log manually
