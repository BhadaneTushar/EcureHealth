# Screen check — worker spec (2026-11-06)

Goal: check every scenario against the **live design** (https://erica-khaki.vercel.app, captured fresh on 2026-11-06) and close the gaps. Output is a **delta**: updates to existing scenarios and new scenarios. Never a full rewrite.

## Evidence (all under `outputs/test-scenario-agent/screen-check-2026-11-06/capture/`)
| File | What it holds |
|---|---|
| `inventory.md` | Per route: TEXT, LINKS, and every control clicked → effect (URL / dialog / ADDED text). Grep it by route (`^# /portal/visits`, `^# /physician/cases/`, `^# /admin#eligibility` …). Do not read it whole (435 KB). |
| `explore.json` | The same data as `inventory.md`, in JSON |
| `extras.log`, `extras2.log` | Patient dialogs (refund, AVS, cards, security, consents, reopen, new-visit chooser, pay again), clarification stepper, provider patients list, queue tabs |
| `admin-explore.log` | Admin/config screens, field level |
| `case-actions.log` | Provider case actions (approve / clarify / refer / decline dialogs, CDS, eRx) |
| `msg-matrix.log` | Provider messaging: topics, templates, thread actions |
| `qwalks.log`, `qwalk-*.json` | In-portal visit questionnaire walks (UTI, HTN refill, acne, work note; safe/flag/last/first answers; New York) |
| `hardstop.log`, `idstep.log`, `notestep.log`, `dob.log` | Eligibility hard stops, ID upload step, work/school note step, DOB entry |
| `routes.json` | All routes found |

## Rules
1. **Precedence:** AC > design. The design is **UI evidence only** (labels, fields, controls, messages, layout, navigation, states as shown). It never creates or changes a business rule.
   - **Screen matches the AC but no scenario checks that UI element or flow** → add a scenario (or extend an existing one), citing the AC.
   - **Screen contradicts the AC or a scenario** (different text, extra or missing field, different flow) → keep the scenario on the AC, and log `OQ-<worker>-NN` "Design vs AC conflict: <route> shows X; AC says Y". Do **not** change the expected result to the design. Put the conflict in the scenario's comment field only if a tester would otherwise fail it wrongly.
   - **Scenario expects an element or flow the screen does not have** → keep it if the AC states it; log an OQ "not yet in design".
   - **Screen element no story covers at all** → no scenario (every scenario needs a story). List it under "Design-only elements (no story)" for the BA.
2. Exact UI text may be quoted in Expected Result **only** when the AC gives that text or the screen text matches the AC. Otherwise describe the behaviour, not the wording.
3. Also add the **boundary-value gaps** for your tabs:
   - Patient: ELIG-003.2 (18th birthday vs stored DOB on a return visit).
   - Provider: QUEUE-008.2 (72 h expiry shown), CDS-006.1 (12-month window edge), RPT-002.2 (Today / 7 / 30 / 90-day inclusion edges), AUDIT-004.2 (30-day filter edge), AUDIT-008.2 / NFR-003.4 / NFR-006.1 / NFR-006.3 (retention as configuration/purge rule; no wall-clock wait).
   - Where the screens show a filter, date range, character counter or list limit that an AC states, add BVA.
4. Same field rules, house style and synthetic data as the workbook you are updating:
   - Patient workbook: titles like the existing ones; `userStory` "EPIC-… · AC-…".
   - Provider workbook: titles "Verify that …"; numbered steps and numbered expected results.
   - No URLs in steps; use screen names ("Visit queue › Awaiting clarification tab").
5. New IDs: give every added row the temporary ID `NEW-<worker>-<NN>` (e.g. NEW-PA-07).
   - The apply step assigns the final ID:
     - Patient: the module prefix of the first story in `userStory`, continuing from the max.
     - Provider: the tab's prefix, continuing from max + 1 and skipping retired IDs.
   - Never invent final IDs yourself.

## Delta output → `outputs/test-scenario-agent/screen-check-2026-11-06/deltas/<worker>.json`
```json
{ "workbook": "patient" | "provider",
  "updates": [ { "scenarioId": "TS-…", "tab": "<tab>", "set": { "<field>": "<new value>" }, "why": "<route + what>" } ],
  "adds":    [ { "tab": "<tab>", "afterId": "TS-… (insert after this row)", "row": { …full scenario object as in that workbook's JSON… , "change": "new", "source": "design <route>" } } ],
  "oq":      [ { "id": "OQ-<worker>-NN", "route": "…", "ac": "AC-…", "question": "…" } ],
  "designOnly": [ { "route": "…", "element": "…", "note": "…" } ],
  "screensChecked": [ "<route>", … ] }
```
- Patient row fields: `scenarioId, subModule, userStory, category, scenario, preconditions, testSteps, testData, expectedResult, testLayer, apiEndpoint, priority, automation, technique`. `testType` is derived at load time.
- Provider row fields: as in `provider-portal/scenarios-provider-portal.json`, including `testType`.
- `set` may change any content field except `scenarioId`.

Also write `deltas/<worker>.md`:
- a screen-by-screen checklist: route → checked elements → covered by (IDs) / gap fixed (new IDs) / conflict (OQ)
- the counts: updates, adds, OQs, design-only items

Validate that the JSON parses, every add has `userStory` citing each AC with its parent story, and IDs are unique. Do not write to Google Sheets or any external service. Do not edit any file other than your own two delta files.
