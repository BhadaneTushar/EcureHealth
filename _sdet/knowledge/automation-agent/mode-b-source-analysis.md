<!-- Moved verbatim from _sdet/knowledge/automation-agent.md (progressive loading, 2026-10-16). -->
> **Read this file when:** running Mode B (Direct Automation from source / story) — these are the former "Mode C: Story-Driven Source Analysis" rules.

## Mode C: Story-Driven Source Analysis Rules

### When to Use Mode C
- User has a Jira ticket, user story, or epic with acceptance criteria
- Frontend and/or backend source code is available locally
- No need to pre-run `/repo-analysis-agent` or `/test-scenario-agent`
- Want tests written directly from story + codebase in a single session

### Mode C Checkpoint Flow
```
CHECKPOINT 0 → Scan automation/ framework
(Skip Step 1)
CHECKPOINT 2 → Mode C ("SD") selected
C1 → Receive & parse user story (Jira ID / pasted text / file / URL)
C2 → Analyze frontend source code (routes, components, locators, Zod schemas)
C3 → Analyze backend source + API endpoints (controllers, DTOs, services)
C4 → Generate inline test cases from AC + source analysis → user approval
C5 → Write foundation files (if needed) + page objects from source-derived locators
C6 → Write test specs from approved test cases
C7 → Best practices checklist + session summary
```

### Frontend Source Reading Cheat Sheet

| File | What to Extract |
|------|----------------|
| `routes/paths.ts` | Route constants (e.g., `PATHS.ORGANIZATIONS = 'organizations'`) |
| `routes/router.tsx` | Route-to-component mapping (which component renders at which route) |
| `components/[module]/[Feature].tsx` | JSX elements, locator candidates, table columns, actions |
| `components/[module]/AddEdit[Feature].tsx` | Form fields, drawer/modal structure, submit handlers |
| `schemas/formSchemas.ts` | Zod validation rules (required fields, regex, min/max) |
| `services/index.ts` | API endpoint base paths (e.g., `createService<T>('/master/resource')`) |
| `services/CreateService.ts` | CRUD pattern (getAll, getById, create, update, delete, toggleStatus, archive) |
| `hooks/query/index.ts` | Query hooks revealing which mutations exist |
| `shared/table/index.tsx` | CommonTable props (columns, actions, pagination) |
| `shared/Inputs/FormField.tsx` | Form field types (text, select, date, phone, etc.) |

### Locator Derivation from Source Code

| JSX Pattern | Playwright Locator |
|-------------|-------------------|
| `<AddButton label="Add Organization" />` | `page.getByRole('button', { name: /Add Organization/i })` |
| `<SearchField placeholder="Search" />` | `page.getByPlaceholder('Search')` |
| `<Typography>All Organizations</Typography>` | `page.getByText('All Organizations')` |
| `<TextField label="Organization Name" />` | `page.getByLabel('Organization Name')` |
| `<FormField config={{ label: 'Email', type: 'email' }} />` | `page.getByLabel('Email')` |
| `<Select label="Status" />` | `page.getByLabel('Status')` |
| `data-testid="org-table"` | `page.getByTestId('org-table')` |
| `<IconButton aria-label="edit">` | `page.getByRole('button', { name: 'edit' })` |
| `CommonTable actions [{ label: 'View' }]` | `page.getByRole('menuitem', { name: 'View' })` |
| `<Tab label="Overview" />` | `page.getByRole('tab', { name: 'Overview' })` |
| `<Checkbox label="Active" />` | `page.getByRole('checkbox', { name: 'Active' })` |
| `<Radio label="Percentage" />` | `page.getByRole('radio', { name: 'Percentage' })` |

### Test Case Generation from Zod Schemas

| Zod Rule | Test Case Type | Example Test |
|----------|---------------|-------------|
| `z.string().min(1, "Required")` | Negative | Submit with empty field → expect validation error |
| `z.string().email("Invalid email")` | Negative | Submit with "not-an-email" → expect error |
| `z.string().regex(phoneRegex)` | Negative | Submit with "12345" (too short) → expect error |
| `z.string().max(255, "Too long")` | Edge Case | Submit with 256-char string → expect error |
| `z.string().optional()` | Positive | Submit without this field → should succeed |
| `z.number().min(0)` | Edge Case | Submit with -1 → expect error; 0 → should pass |
| `z.array().min(1)` | Negative | Submit with empty array → expect error |
| `z.enum(["A", "B", "C"])` | Negative | Submit with "D" (invalid enum) → expect error |

### Mode C Edge Cases
- **Frontend source not available**: Ask user to clone repo or provide alternate path, or switch to Mode B
- **Backend source not available**: Use frontend service definitions to derive API endpoints instead
- **No Jira access**: Fall back to pasted text or file path
- **Vague acceptance criteria**: Use frontend component analysis to infer testable behaviors, confirm with user
- **Locators cannot be determined**: Use best-guess with `// TODO: Verify locator against live app` comment
- **Feature has no backend yet**: Skip C3, generate test cases from AC + frontend only, note API assertions pending
