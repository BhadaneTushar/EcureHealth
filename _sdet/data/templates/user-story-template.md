# User Story Analysis — [Project Name] — [Scope / Feature]

**Baseline Sheet:** [Google Sheet title + URL] (read [YYYY-MM-DD HH:MM])
**Scope:** [Full / Feature-specific: <feature> / Incremental]
**Date:** [Date]
**Author:** Narrator (User Stories Agent)

---

## 1. Source Summary

| # | File or Resource | Location or Link | Source Type | Date or Version | Analyzed |
|---|---|---|---|---|---|
| 1 | [name] | [path / link] | [Transcript / MOM / Client doc / Screenshot / Figma / HTML prototype / Sheet] | [date] | [Yes / Partial — why] |

**Limitations / inaccessible sources:** [list, or "None"]

## 2. Coverage Summary

| Classification | Count |
|---|---|
| Covered | [n] |
| Partially covered | [n] |
| Missing | [n] |
| Conflicting | [n] |
| Unclear | [n] |

**Counting basis:** [one row per distinct requirement after de-duplicating across sources]

| Feature / Workflow / Screen | Roles | Covered | Partial | Missing | Conflicting | Unclear |
|---|---|---|---|---|---|---|
| [feature] | [roles] | [n] | [n] | [n] | [n] | [n] |

## 3. Proposed User Story Changes

> Story tables use the SAME columns as the user-story sheet: one table per portal tab, with section rows as a bold name in the first column. If the supplied sheet has different columns, use that sheet's columns in its order.

### 3.1 New

#### [Portal Tab]
| User Story ID | Category | Capability | User Story | Status | Required? | Priority | Frontend | Backend | Source Reference | Notes or Change Rationale |
|---|---|---|---|---|---|---|---|---|---|---|
| **[Section]** |  |  |  |  |  |  |  |  |  |  |
| [ID] | [Category] | [3-6 words] | As a [role], I should be able to [capability], so that [benefit]. | New |  |  |  |  | [document §section / meeting + date / Figma frame] | [why no existing story covers it] |

### 3.2 Modified

#### [Portal Tab]
| User Story ID | Category | Capability | User Story | Status | Required? | Priority | Frontend | Backend | Source Reference | Notes or Change Rationale |
|---|---|---|---|---|---|---|---|---|---|---|
| **[Section]** |  |  |  |  |  |  |  |  |  |  |
| [existing ID] | [Category] | [Capability] | [proposed story text] | Modified | [kept] | [kept] | [kept] | [kept] | [source of the change] | Was: [current story]. Changed: [original → latest confirmed] |

### 3.3 Potential Duplicates
| Rows / IDs | Overlap | Recommended Action |
|---|---|---|

### 3.4 Removed (needs separate approval)
| Row / ID | Story | Evidence It Is No Longer Required | Recommended Action |
|---|---|---|---|

### 3.5 Conflicts & Clarification Questions
| # | Topic | Source A (date) | Source B (date) | Impact on Story | Question |
|---|---|---|---|---|---|

### 3.6 Retained & Covered
[Count per tab and section; list only items that need a note]

### 3.7 Status Change Table
| User Story ID / Row | Current Status | Proposed Status | Reason | Evidence | Recommended Action |
|---|---|---|---|---|---|

### 3.8 INVEST Check
<!-- One row per New and Modified story. ✅ = passes, ⚠️ = flag (give the reason in Flags & Proposed Fix).
     A story that fails S lists its proposed split; the split stories also appear in §3.1 New. Not a sheet column. -->
| User Story ID | I | N | V | E | S | T | Flags & Proposed Fix |
|---|---|---|---|---|---|---|---|
| [ID] | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | — |
| [ID] | ⚠️ | ✅ | ✅ | ⚠️ | ⚠️ | ✅ | I: depends on [ID]. E: [unknown rule] → question §3.5 #[n]. S: bundles [workflow A] and [workflow B] → split into [ID-a] (by workflow step), [ID-b] |

**Summary:** [N] stories checked — [N] pass all six · [N] flagged ([N] split proposed, [N] questions raised)

## 4. Gap Analysis

| # | Type | Feature or Workflow | Finding | Evidence | Existing Story ID | Recommended Action |
|---|---|---|---|---|---|---|

## 5. Traceability Matrix

| Requirement | Coverage | Story (Row / ID) | Source(s) |
|---|---|---|---|

## 6. Sheet Hygiene Findings (report only — not fixed unless approved)

[Status values outside the dropdown, inconsistent dropdowns, missing traceability columns]

## 7. Update Summary

**Approved:** [all / partial — which / none]
**Applied:** [n added, n modified, n retained, n removed] · **Verification:** [all OK / failures]
**Sheet:** [URL]

[If no changes were applied, say so here.]

## 8. User Stories File

`user-stories.md` (same folder) is the full story list in the sheet's exact format. It is generated with `gsheet.js md`, from the sheet after the update or from `stories.json` for a new sheet.

## 9. Next Step

Acceptance Criteria Agent for the New and Modified stories, then Test Scenario Agent and Test Case Agent per the configured pipeline.
