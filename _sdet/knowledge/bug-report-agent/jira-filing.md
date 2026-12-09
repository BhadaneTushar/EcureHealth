<!-- Moved verbatim from _sdet/agents/bug-report-agent.yaml step_5_log_to_jira (progressive loading, 2026-10-16). -->
> **Read this file when:** the user has EXPLICITLY approved Jira logging in the current turn (bug-report-agent Step 5, or [QB] when the user says yes to filing). Never read it to decide whether to file.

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

**━━━ STEP 0: APPROVAL FLAG + DUPLICATE SEARCH (read-only, before ANY create) ━━━**

1. Create the approval flag: `mkdir -p outputs/_system/flags && touch outputs/_system/flags/.jira-approved`.
   The `agent-guard` hook blocks Jira writes — curl POST/PUT/PATCH/DELETE and Jira MCP write tools (post / put /
   patch / delete / create / update / link / attach …) — without a flag younger than 60 minutes. Read-only
   calls (curl GET or `curl -G` searches, MCP get/search tools) pass. Never work around a block — re-ask the
   user instead.
2. Only `CONFIRMED_APPLICATION_BUG` reports are filed. A PRELIMINARY / INCONCLUSIVE report is never filed.
3. Search Jira for open bugs on the same feature (GET — always limit `fields`):
   ```bash
   curl -s -G -u "$JIRA_EMAIL:$JIRA_API_TOKEN" "$JIRA_URL/rest/api/3/search/jql" \
     --data-urlencode 'jql=project = <KEY> AND issuetype = Bug AND statusCategory != Done AND text ~ "<feature or error text>"' \
     --data-urlencode 'fields=summary,status,created' --data-urlencode 'maxResults=20'
   ```
   (or the Jira MCP read/get tool with the same JQL). Also fetch any key the report already cites.
4. Compare candidates on steps, observed behavior, error text / request signature and suspected cause — a
   matching title alone is not a duplicate. Record `NEW_FINDING` / `POSSIBLE_DUPLICATE` / `CONFIRMED_DUPLICATE`
   / `RELATED_BUT_DISTINCT` with the keys and the evidence.
5. `POSSIBLE_DUPLICATE` or `CONFIRMED_DUPLICATE` → STOP. Show the candidate keys, the matching evidence and the
   differences, and ask: create anyway / add a comment to <KEY> / stop. The earlier approval does not cover
   that choice.
6. Jira unreachable → Duplicate search = `BLOCKED — <error>`; tell the user and ask before creating.

**━━━ PRE-FLIGHT CHECKLIST (verify ALL before ANY Jira API call) ━━━**

Before creating the Jira issue, mentally verify each item. If any fails, fix it first:

- [ ] **Summary** uses `Feature Name || Description` format (e.g., `Sub-Organizations || Contract rows not clickable`). NOT `[SubOrg]` or `[MODULE]` bracket format.
- [ ] **Description** is built as ADF JSON (not plain text, not markdown). Every section heading uses `strong` + `em` marks. Expected Result bullets use green `#006644`. Actual Result bullets use red `#ff5630`. Sections separated by `rule` nodes.
- [ ] **Description content** holds only the ADF template sections below. It has NO Bug Details block (see "Never in the Jira description").
- [ ] **Issue Link** type is `Causes` (not `Blocks`, not `Relates`). inwardIssue = user story key, outwardIssue = bug key.
- [ ] **Environment** field is set to `QA`, `Staging`, or `Production` (not null).
- [ ] **Screenshot** file exists at `outputs/bug-report-agent/screenshots/BUG-{MODULE}-{NNN}.png`, passed Step 4 Validate, and will be attached after issue creation (never a `capture-debug/` file). If the report says `Not captured` / `NOT_VISUAL`, tell the user before creating — attach the log/response evidence instead.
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

**Never in the Jira description — the local report's Bug Details block:**
- Do NOT add a table, list or paragraph of: Bug ID, Classification, Reproduction status, Severity, Priority,
  Type, Portal, Module, Page / Feature, Environment, Sprint, Linked User Story, Acceptance Criterion, Duplicate
  Check, Quality Gate or Jira Filing Status.
- These fields stay in the local Markdown/DOCX report only. Jira carries Priority, Environment and Sprint in its
  own fields and the story as an issue link. Severity and the rest are not repeated in Jira.
- The description starts directly with the **Bug summary** section of the template below.

**IMPORTANT — Do NOT use Labels:**
- Do NOT add labels for portal, module, type, or any other field
- Portal, module, and type info goes in the description body only

**IMPORTANT — ALWAYS attach these:**
- **User Stories:** Every bug MUST be linked to its related user story (Issue Link: "is caused by"). Never skip this.
- **Evidence:** Every bug MUST have evidence attached (screenshots, videos, recordings) as Jira file attachments. Never skip this.

**Jira Description Formatting (ADF — Atlassian Document Format):**

CRITICAL: When creating the Jira issue description, use this exact formatting style. The description MUST use Atlassian Document Format (ADF) JSON,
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
2. Create the Jira Bug issue using the project's Jira MCP server (configured in `.mcp.json`) — Jira site from `JIRA_URL` in `.env`
3. Use the ADF JSON template above for the description — fill in actual values, apply colors
4. **ALWAYS attach screenshots** from `outputs/bug-report-agent/screenshots/` to each Jira issue using:
   ```bash
   curl -s -u "$JIRA_EMAIL:$JIRA_API_TOKEN" \
     -X POST -H "X-Atlassian-Token: no-check" \
     -F "file=@outputs/bug-report-agent/screenshots/BUG-{MODULE}-{NNN}.png" \
     "$JIRA_URL/rest/api/3/issue/{ISSUE-KEY}/attachments"
   ```
   This is MANDATORY — every bug must have screenshot evidence attached.
5. **ALWAYS link the related user story** to the bug issue. This is MANDATORY — never skip.
   - First, search Jira for the user story issue key (e.g., search for "EPIC-APPT-US-186" in the project)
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
   - If the user story is not yet in Jira, mention the user story ID (e.g., EPIC-APPT-US-186) in the bug description body instead
   - Every bug MUST trace back to a user story — no orphan bugs. If the report's story is `UNRESOLVED`, ask the
     user for the key before creating; never pick a story by guesswork. User declines → link step = `BLOCKED`.
6. **Verify** with a fields-limited read:
   `GET $JIRA_URL/rest/api/3/issue/{KEY}?fields=summary,attachment,issuelinks,environment,labels,priority,<sprint field>`
   and confirm: attachment present, `Causes` link to the story, sprint set, environment set, labels empty.
7. After creation, update the local bug report with the Jira ticket key (e.g., PROJ-XXX)
8. Announce: "Bug logged to Jira: PROJ-XXX" — only with a key returned by the create response, followed by
   any FAIL/BLOCKED follow-ups.

**━━━ FAILURE HANDLING (never hide a partial result) ━━━**

- **Create failed** (4xx/5xx) → record the status and error message (no credentials), fix the payload once if
  the error names a field, else stop. Nothing exists in Jira → say so.
- **Create result unknown** (timeout, no response body) → BEFORE any retry, search JQL
  `project = <KEY> AND summary ~ "<summary>" AND created >= -1h`. Found → use that key. Never POST a second
  create on an unknown result.
- **Issue created but a follow-up failed** (attach / link / sprint / verify) → keep the key, retry ONLY the
  failed call (max 2 retries per governance), never re-create the issue. Still failing → leave it for manual
  follow-up and give the user the exact remaining action (e.g. "attach BUG-AUTH-003.png to PROJ-456").
- Respect the 10 Jira-calls-per-run cap; at the cap, stop and report.

**━━━ JIRA FILING STATUS (write into the local report — Markdown + DOCX) ━━━**

```markdown
### Jira Filing Status
| Operation | Status | Detail |
|-----------|--------|--------|
| Approval | PASS | explicit "yes" on <date/time> |
| Duplicate search | PASS / BLOCKED | NEW_FINDING — JQL searched: <query>; candidates: none / <keys> |
| Create | PASS / FAIL | PROJ-456 / HTTP <code> <message> |
| Attach screenshot | PASS / FAIL / NOT_APPLICABLE | BUG-AUTH-003.png / <error> / NOT_VISUAL |
| Link story (Causes) | PASS / FAIL / BLOCKED | US key / <error> / story UNRESOLVED |
| Verify (GET) | PASS / FAIL | fields confirmed / mismatches |
| Manual follow-up | — | <exact remaining action, or none> |
```


**If the Jira MCP server is not available:**
- Fall back to `curl` with Jira REST API v3 (which supports ADF):
  ```bash
  source automation/.env
  curl -s -u "$JIRA_EMAIL:$JIRA_API_TOKEN" \
    -H "Content-Type: application/json" \
    -X POST "$JIRA_URL/rest/api/3/issue" \
    -d '<ADF JSON payload>'
  ```
- Credentials are in `automation/.env` (JIRA_URL, JIRA_EMAIL, JIRA_API_TOKEN, JIRA_PROJECT_KEY)
- If neither works, save the bug report locally and inform the user to log manually (Filing Status: Create = `BLOCKED — <error>`)
- Never echo `JIRA_API_TOKEN` / `JIRA_EMAIL` values or `Authorization` headers into the report, logs or chat
