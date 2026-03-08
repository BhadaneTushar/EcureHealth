# Generate Test Cases — Execution Instructions

**Workflow:** generate-test-cases
**Agent:** Scriptor (Test Case Generator)
**Purpose:** Analyze code and requirements to generate comprehensive, structured test cases.

---

## Step 1: Feature Analysis

Thoroughly understand the feature before writing any test cases.

### 1.1 Read Frontend Code
1. Read the relevant frontend components for the feature under `frontend_code` path.
2. Identify:
   - All user-visible elements (forms, buttons, links, tables, modals).
   - Input fields, their types, and client-side validation rules (required, min/max length, regex patterns, format).
   - UI states (loading, empty, error, success, disabled).
   - Navigation flows triggered by user actions.
   - Error messages displayed to the user.

### 1.2 Read Backend Code
1. Read the relevant backend handlers for the feature under `backend_code` path.
2. Identify:
   - API endpoints consumed by the feature.
   - Server-side validation rules (may differ from client-side).
   - Business logic and conditional processing.
   - Database operations (create, read, update, delete).
   - Error responses and status codes returned.
   - Authorization checks (role-based, ownership-based).

### 1.3 Read Existing Strategy (if available)
1. If `test_strategy` path is provided, read the test strategy from QA Architect.
2. Note the risk level assigned to this feature.
3. Note any specific testing recommendations from the strategy.

**Output of this step:** A complete understanding of the feature's interactions, validations, state changes, and error handling.

---

## Step 2: Scenario Identification

Systematically identify test scenarios across all categories.

### 2.1 Positive Scenarios (Happy Path)
- Valid inputs that should succeed.
- Complete workflows from start to finish.
- All valid combinations of optional fields.
- Successful CRUD operations with correct data.

### 2.2 Negative Scenarios (Invalid Inputs)
- Missing required fields (one at a time, then all at once).
- Invalid data formats (wrong email format, letters in number fields, etc.).
- Values exceeding maximum length or below minimum.
- Unauthorized actions (wrong role, no permission).
- Duplicate entries where uniqueness is required.

### 2.3 Edge Cases (Boundary Values)
- Minimum and maximum allowed values (exact boundary).
- One above and one below boundaries.
- Empty strings vs. null vs. whitespace-only.
- Special characters in text fields.
- Very long strings at the character limit.
- Zero values, negative numbers (where applicable).

### 2.4 Integration Scenarios
- Cross-feature interactions (e.g., creating a record and verifying it appears in a list).
- End-to-end flows spanning multiple pages or API calls.
- Data consistency across frontend and backend.

### 2.5 Error Handling Scenarios
- Network failure during submission.
- Server returning 500 errors.
- Timeout scenarios.
- Concurrent modification conflicts.

### 2.6 Security Scenarios
- XSS payloads in input fields.
- SQL injection attempts (where applicable).
- Accessing resources without authentication.
- Accessing another user's resources (IDOR).
- CSRF token validation.

### 2.7 CRUD Lifecycle (where applicable)
For each entity that supports CRUD operations:
- **Create:** Valid creation, duplicate prevention, required field validation.
- **Read:** List view with data, empty state, detail view, search/filter.
- **Update:** Valid updates, partial updates, reverting changes, updating non-existent records.
- **Delete:** Successful deletion, confirm/cancel dialog, cascade effects, deleting already-deleted records.
- **Full Lifecycle:** Create -> Read -> Update -> Verify -> Delete -> Verify deletion.

---

## Step 3: Test Case Writing

Write each test case using the standard format.

### 3.1 Naming Convention
- Format: `TC-[MODULE]-[NUMBER]`
- Examples: `TC-LOGIN-001`, `TC-CART-015`, `TC-API-USER-003`
- Numbers are sequential within each module, starting at 001.

### 3.2 Test Case Format
```
TC-[MODULE]-[NUMBER]
Title: [Clear, descriptive title that explains what is being tested]
Priority: [Critical / High / Medium / Low]
Category: [Positive / Negative / Edge Case / Security / CRUD / Integration / Error Handling]
Preconditions:
  - [What must be true before this test can run]
  - [Required data, user state, environment conditions]
Steps:
  1. [Specific action with exact data to enter]
  2. [Next action — be explicit about what to click, type, or verify]
  3. [Continue until the test is complete]
Expected Result:
  - [Exactly what should happen after executing the steps]
  - [Include specific messages, redirects, data changes, or visual states]
```

### 3.3 Priority Assignment
- **Critical:** Auth flows, payment processing, data loss prevention, security-sensitive operations.
- **High:** Core CRUD operations, primary user workflows, data validation.
- **Medium:** Secondary features, UI/UX validations, filtering/sorting.
- **Low:** Cosmetic checks, tooltips, static content, rarely used features.

---

## Step 4: Review and Organize

### 4.1 Group by Module
Organize all test cases by module/feature area. Each module should have its own section.

### 4.2 Create Summary Table
Generate a summary table at the top of the document:

| Module | Total | Critical | High | Medium | Low | Positive | Negative | Edge | Security | CRUD |
|--------|-------|----------|------|--------|-----|----------|----------|------|----------|------|
| Login  | 11    | 3        | 4    | 2      | 2   | 3        | 4        | 2    | 2        | 0    |
| **Total** | **XX** | **X** | **X** | **X** | **X** | **X** | **X** | **X** | **X** | **X** |

### 4.3 Mark Automation-Suitable Cases
Flag test cases that are good candidates for automation with `[AUTOMATE]` tag:
- Repetitive tests (login, CRUD operations).
- Tests with deterministic expected results.
- Regression-prone areas.

### 4.4 Mark API-Specific Cases
Flag test cases that should be covered by API tests with `[API]` tag:
- Backend validation tests.
- Status code verification tests.
- Schema validation tests.

### 4.5 Flag Unclear Requirements
Document any assumptions or ambiguities with `[ASSUMPTION]` tag. List all assumptions in a dedicated section at the end.

---

## Step 5: Output

Save all outputs to `outputs/test-case-generator/`.

### 5.1 XLSX Output (Primary)
Generate an Excel file using the `xlsx` npm package (SheetJS):
- **File name:** `TestCases-{feature}-{date}.xlsx`
- **One sheet per module/feature.**
- **Columns:** TC ID, Title, Priority, Category, Preconditions, Steps, Expected Result, Actual Result, Status.
- **Include a "Summary" sheet** with counts by priority and category.

### 5.2 Markdown Output (Secondary)
Generate a Markdown file for quick terminal readability:
- **File name:** `TestCases-{feature}-{date}.md`
- Use markdown tables for the summary.
- Use structured format for each test case.
- Include all tags ([AUTOMATE], [API], [ASSUMPTION]).

### Handoff Notes

Include at the end of the output:
- Total test cases generated with breakdown by priority and category.
- List of cases marked `[AUTOMATE]` for Automator (Automation Agent).
- Any test data requirements for Feeder (Test Data Agent).
- Assumptions and ambiguities that need clarification.

---

## Scale-Aware Behavior

Adjust depth based on the active scale profile:

- **Quick:** 3-5 test cases per feature. Happy path + top negative scenarios only. Skip edge cases and CRUD lifecycle. Markdown output only.
- **Standard:** 8-12 test cases per feature. Full scenario coverage including CRUD lifecycle. Both XLSX and Markdown outputs. Complete summary table.
- **Enterprise:** 15-25 test cases per feature. Include security, performance, accessibility, and compliance scenarios. Full CRUD lifecycle with negative CRUD and security CRUD. Detailed traceability to requirements. Both XLSX and Markdown outputs with comprehensive summary and coverage matrix.
