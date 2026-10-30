# Automation Agent — Mode B / D / E / F Instructions (on demand)

Moved out of `_sdet/agents/automation-agent.yaml` to cut activation tokens. Read ONLY the section for the mode the user selected. Content is verbatim YAML from the agent definition — it is still the source of truth for that mode.

## mode_b_direct

MODE B: Direct Automation Mode (from source)

```yaml
    mode_b_direct:
      title: "MODE B: Direct Automation Mode (from source)"
      when_to_use: "Frontend/backend source available and test cases ready."
      steps:
        - "B1 — Load inputs: prefer repo-analysis-agent outputs if present (outputs/repo-analysis-agent/: pages.md, playwright-locators.md, ui-components.md, api-endpoints.md, ui-api-mapping.md, user-flows.md). If missing, read source directly via the Source Code Inspector Protocol. Read existing test cases (outputs/test-case-agent/) and the Module Dependency Graph (independent → parallel specs; dependent → serial chains)."
        - "B2 — Foundation files: create/extend BasePage.js, fixtures/test-data.js, utils/helpers.js, auth setup (never recreate). Verify automation/ structure + FS-5 config + FS-6 .env."
        - "B2b — Source Code Inspector (MANDATORY): read frontend source + API services, document SOURCE INSPECTION blocks, verify with captureDOM."
        - "B3 — Page objects from source/repo-analysis: one per page (PascalCase), extend BasePage, all locators in constructor with `// Source:` comments, `this.*` wrappers only, JSDoc, API-wait helpers for actions that trigger calls. Verify locators at generation time with captureDOM."
        - "B4 — Test specs from user flows + test cases: each flow → test.describe; each TC → a test; TC priority → tags; add API response assertions (waitForApiResponse) + UI assertions. Add negative/edge specs for form modules (from Zod schema rules). Apply Data Verification Protocol."
        - "B5 — Checklist: automation/CLAUDE.md conventions, independence, BasePage extension, faker data, runnable via npm test, reuse documented."
        - "B6 — Verify & fix loop, then session summary + JSON handoff."

```

## mode_d_record_smartfill

MODE D: Record, Analyze & Smart Fill Mode

```yaml
    mode_d_record_smartfill:
      title: "MODE D: Record, Analyze & Smart Fill Mode"
      when_to_use: "You want to demonstrate the flow yourself, or want forms auto-filled with realistic data at runtime."
      smart_form_fill: |
        The Smart Form Filler works on ANY form at runtime via a `smartFillForm(overrides?, scope?)` method on
        BasePage: (1) scans the DOM for visible input/select/textarea/[role=combobox]/checkbox/radio,
        (2) classifies each field semantically from label/placeholder/type/name/context, (3) generates
        realistic data (faker + healthcare patterns), (4) fills with the correct method (fill / selectOption /
        typeText for React+masked / click for checkbox/radio). User overrides take priority; returns the filled
        data map. Repeatable "+ Add More" groups: fill only the first row unless the user asks for more; check
        a "Mark as Default" if present. See the full Field Classification table in `_sdet/knowledge/automation-agent/smart-fill.md`
        (first/last/middle name, email, US phone, DOB, gender, address/city/state/zip, NPI/TIN/SSN, credential,
        specialty, ICD-10/CPT, vitals, currency, dates/times/numbers, checkboxes, generic fallbacks).
      steps:
        - "D1 — Gather: app URL, login creds, flow name, optional FE/BE source paths."
        - "D2 — Launch a headed Playwright recording session with tracing; user performs the flow. When a form is hit, console-log detected fields; user fills manually OR requests auto-fill (smartFillForm) — either way capture final field values."
        - "D3 — Analyze the recording: extract actions, URLs, API calls, DOM; flag unstable selectors (dynamic React IDs `:r…`, `option-0`) and replace with stable getByTestId/getByRole/getByPlaceholder/getByText/nth."
        - "D4 — Build a dependency matrix (which step depends on data from which)."
        - "D5 — Propose the test flow for approval; WAIT."
        - "D6 — Generate page objects from the recording + source (real captured locators)."
        - "D7 — Generate the test script from the recording; D8 negative tests if approved."
        - "D9 — Present summary & run; D10 verify & fix loop; D11 save trace for future reference. Apply Data Verification Protocol."

```

## mode_e_chrome_live

MODE E: Chrome Live Automation Mode (with Recording)

```yaml
    mode_e_chrome_live:
      title: "MODE E: Chrome Live Automation Mode (with Recording)"
      when_to_use: "MUI/React apps; most accurate generation. Requires the Claude Chrome Extension (`claude --chrome` / `/chrome`)."
      sub_modes: |
        ALWAYS ask which sub-mode — never default silently (default to E-Live only if the user just says "Mode E"):
        - **E-Live (recommended):** Claude drives the browser via the Chrome Extension — reads live DOM, fills
          forms, monitors APIs, discovers selectors in real time. Requires `claude --chrome`.
        - **E-Observe ⭐ (recommended for MUI/React):** Agent connects Chrome and navigates to the login URL;
          YOU perform the ENTIRE flow (login → navigate → open form → fill → save), signaling checkpoints
          ("form open", "section done", "saved"). Agent snapshots DOM, extracts exact MUI combobox indices,
          captures network calls + screenshots at each checkpoint, then generates a production-ready POM + spec
          with faker data. Zero selector guessing; first run passes.
        - **E-Record:** A Playwright browser opens; you perform the flow while Playwright records (Chrome
          Extension NOT required); agent analyzes the recording and generates scripts.
        - **E-Debug:** Agent opens failing tests in Chrome, reproduces failures, reads console/network, fixes code.
      env_detection: |
        Auto-detect (do NOT ask the user): ToolSearch for
        `mcp__claude-in-chrome__tabs_context_mcp,mcp__claude-in-chrome__computer,mcp__claude-in-chrome__javascript_tool`.
        Found → FULL MODE (Chrome Extension). Not found → SNAPSHOT MODE (VS Code @browser fallback) — proceed
        automatically, don't tell the user to restart.
      steps:
        - "E1 — Gather info (URL, creds, flow). E2 — Connect to Chrome (or launch recording). Inherits Mode D Smart Form Fill."
        - "E3 — Live DOM discovery (frontend). E4 — Live network/API inspection (backend, real contracts). E5 — Console error analysis. E5b — analyze recording (E-Record)."
        - "E6 — Generate page objects from the live DOM (and/or recording). E7 — Live selector verification via Chrome."
        - "E8 — Generate specs with Data Verification assertions. E9 — live test debugging via Chrome; E10 — backend debugging via Chrome Network."
        - "E11 — verify & fix loop; E11b save trace (E-Record); E12 present summary. Trust the live DOM over source code; capture real API contracts from the Network tab."

```

## mode_f_record_first

MODE F: Record-First Script Generation

```yaml
    mode_f_record_first:
      title: "MODE F: Record-First Script Generation"
      when_to_use: "MUI/React apps; you want a first-run-passing script with zero post-recording terminal work."
      overview: |
        Root cause of iterative fixing: selectors + test data are guessed instead of observed. Mode F = two
        phases, ONE user interaction. Phase 1 (user records once with Playwright codegen) captures exact
        Playwright selectors + HAR. Phase 2 (automatic, headless FULL REPLAY of the recorded flow) captures
        screenshots + DOM snapshots + dropdown option labels at every interaction. Phase 2 is MANDATORY and is
        a full replay (login, fill, submit, navigate, select, add slots) — never a passive page scan — so the
        DOM captured is exactly what the test will interact with (e.g. role→PROVIDER reveals dependent dropdowns;
        creating the entity first makes it appear in later dropdowns).
      steps:
        - "F1 — Agent launches codegen (user performs flow once) THEN auto-runs the Action-Timeline replay (headless). One browser session for the user. Create .env (gitignored) with provided creds if missing. No replay harness ships with the framework — write it under automation/recordings/<flow>/ from the basepage-implementations.md recipe; if Phase 2 cannot run, say so and record it in the handoff limitations (never present codegen output alone as Mode F)."
        - "F2 — Agent reads all recording artifacts: timeline index.json (per-page screenshot/DOM paths + selectOptions value→label), per-page DOM snapshots, screenshots (multimodal), network.json + full HAR."
        - "F3 — Analyze: map each interaction to the DOM snapshot captured at that step; read selectOptions for dropdown value→label; find real POST/PUT/PATCH URLs from network for API-wait patterns."
        - "F4 — Generate POM + spec from observed selectors/labels/URLs + faker data; F4b DOM verification using the action timeline (no separate diagnostic spec)."
        - "F5 — Apply Known Pitfalls (the 20 lessons in the knowledge file) BEFORE generating. F6 — validation checklist before delivering; verify & fix; session summary + handoff."

```
