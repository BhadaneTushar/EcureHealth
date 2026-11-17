# Patient Portal scenario generation — section spec (Strategist [FS], Enterprise)

Run: 2026-11-06 · Scope: Patient Portal tab of "Deviation_Telemedicine Feature list -Erica" · Scale: Enterprise
(full coverage + security, accessibility, compliance, traceability).

## Inputs (read in this order)
1. `input/pp-stories-ac.json`: live sheet read 2026-11-06 (story text + AC column M). **Source of truth for AC wording.**
2. `outputs/acceptance-criteria-agent/AC-patient-portal-2026-11-03.md`: same ACs plus the G. Traceability tables (evidence refs). Use it for the evidence column only. If its wording differs from the sheet, the sheet wins.
3. `project-context.md`: Portals, Key Modules, Critical Rules, Open Conflicts. Read by section.
4. User decisions 2026-11-03 (memory): an unlicensed state is a hard stop; on a portal refund request the provider decides; **patient 2FA is mandatory**; notes are backdated by up to 3 days.

No SRS, repo analysis, API contract or DB schema exists, so:
- `apiEndpoint` is always "".
- `testLayer` is "UI" by default. Use "UI + API" only where the behaviour is server-enforced and must also hold when the UI is bypassed (authZ, hard stops, payment, nothing-stored rules), and say in the scenario that the endpoint is TBD. Use "DB" only for "nothing stored / record created" checks.

## Output per section (write to `outputs/test-scenario-agent/patient-portal/sections/`)
- `sN.json`: `{ "section": "<section name>", "rows": [ {section divider} | {scenario} ] }`
  - Divider: `{ "section": "<Module name — e.g. Eligibility (ELIG)>" }`
  - Scenario keys: `scenarioId, subModule, userStory, category, scenario, preconditions, testSteps, testData, expectedResult, testLayer, apiEndpoint, priority, automation, status, jiraLink, comments, technique`
- `sN.md`: Markdown fragment with these headings:
  `## <Section>`, then `### Test Surface Maps` (one compact table per story: Element | Type | Limits/Rule | Layer | Evidence (AC id) | Covered By),
  `### Shared Data and Dependency rows` (Entity/field | Source | Destinations | Direction/timing | Status Confirmed/Inferred/Unresolved | Stories/AC | Covered By),
  `### Category Applicability` (story × category, with N/A reasons),
  `### Technique Design` (Trait | Evidence | Technique | Conditions Derived | Scenarios),
  `### Combinatorial Reduction Log` (when sampling),
  `### Coverage Evaluation`: 12 dimensions (Items/Covered/N/A/Open/Gaps found/Gaps fixed),
  `### Optimization Log`,
  `### Final Coverage Audit`: one row per AC id (Covered + IDs / Not Applicable + reason / Open + OQ id),
  `### Open Questions`: OQ-sN-NN, with AC id and why it blocks a scenario.
- Phase flow counts line: `Phase A initial: X · Phase B added: Y · merged: Z · final: N`.

## Field rules
- **scenarioId**: `TS-<MODULE>-<NNN>`, where MODULE is the story's epic code (WEB, ELIG, REF, AUTH, IDV, FUL, INTAKE, RET, MED, MSG, PAY, NOTIF, PORTAL, CLAR…). Number from the section offset: s1 001, s2 201, s3 401, s4 601, s5 801, s6 1001 (temporary IDs).
- **Stories with no AC** (status New, added after the AC run): derive scenarios from the story text only. Cite only the story ID (no AC), mark the AC row in the audit "Open — no AC written", and log an OQ for every unstated rule.
- **Section map** (sheet sections → file): s1 Website Flow · s2 Account Management + Identity Verification + Location & Pharmacy Management · s3 Condition Selection & Assessment · s4 Medication Management + Consent & Acknowledgments + Structured Messaging · s5 Visit Management · s6 Payment Processing + Communication & Notifications. Filter `pp-stories-ac.json` by `section`. The merge step renumbers them; keep every reference in sN.md using the same IDs.
- **userStory**: `EPIC-X-US-NNN · AC-EPIC-X-US-NNN.k` (several ACs: `EPIC-X-US-NNN · AC-EPIC-X-US-NNN.1, AC-EPIC-X-US-NNN.2`; cross-story: list every parent story, each followed by its ACs). Every AC cited must be written with its parent story.
- **category**: Positive | Negative | Edge Case | Security | Permission | Integration.
- **scenario**: a specific, outcome-stating title ("Visitor in a restricted state (NY) is stopped before any clinical question and sees the referral page naming New York").
- **preconditions**: short.
- **testSteps**: 3–6 short numbered lines, separated by "\n" (navigate / enter / submit / check). Use screen names, never URLs, never credentials.
- **testData**: synthetic, domain-realistic US data (e.g. "Maya Thornton, DOB 1991-04-12, currently in Ohio, mobile (614) 555-0142, maya.thornton@example.com"). Never "Test User 1". Never real PHI. Credentials: "Patient role (project-context Test Credentials)".
- **expectedResult**: observable, and only what the AC states. Where the AC says [Needs Clarification], write the scenario against observable behaviour, say "(exact rule/text TBD — OQ-sN-NN)", and log the OQ.
- **priority**: P1 = PHI exposure, auth/authZ, payment/charging, hard-stop/eligibility (legal), emergency/911, prescription correctness, nothing-stored. P2 = core flow, shared data, state. P3 = secondary. P4 = cosmetic.
- **automation**: Automatable | Partially Automatable | Manual (emails/SMS/print/visual = Partially; accessibility screen reader = Manual).
- **status, jiraLink, comments**: "". **technique**: one or more of EP, BVA, DT, ST, UC, PW, EG, EX, CE, SY.

## Depth (Enterprise)
For every story: iterate the ACs. For each AC: positive scenarios plus every derivable negative, edge and boundary case. Fields get EP + BVA (grouped into one scenario per field, with sub-items enumerated in steps or data). Multi-condition rules get one scenario per collapsed decision-table rule. States get valid and invalid transitions. Create/submit actions get interruptions (double submit, back/refresh, session expiry, save failure) where meaningful. Authenticated features get permission scenarios (another patient's record by direct link or ID = horizontal escalation; signed-out access) and security scenarios (XSS/script text in free-text fields, PHI not in URL, email or SMS, session). Enterprise also covers accessibility (keyboard and labels on key forms, where the AC or NFR states it; otherwise log an OQ and do not invent WCAG levels), and audit and compliance where the AC states them.
Do not invent limits, messages, prices or timings. Use only the values the AC states (e.g. $39.99, 300 characters, 7 days, 72 hours, 18+, 3 SMS per 24 h, 210 characters).
Do not pad. One distinct condition per scenario; group one field's boundary values.
Covered stories (status "Covered", no AC) get no scenarios; list them in the audit as Not Applicable, "covered by <story>".
