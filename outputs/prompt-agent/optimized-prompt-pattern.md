# Optimized Prompt Pattern for SDET Agents

A compact template for new or refactored agents. It is based on what the automation-agent pilot
(2026-10-16) showed is safe to apply.

---

## Principles

1. **Always-loaded = rules needed in every mode.** Persona, critical_actions, mandatory protocols, governance and boundaries.
2. **Conditional = mode- or situation-specific detail.** Long code recipes, per-mode tables and component-specific implementations.
   - Each one lives in `_sdet/knowledge/<agent-id>/<topic>.md`.
   - Each one has an explicit trigger line where the content used to be.
3. **One definition of modes, in the YAML `menu:`.** Wrappers, workflows and checklists refer to it; they never redefine it.
4. **Never delete knowledge to save tokens.** Move it verbatim, and verify that no lines were lost.
5. **Cut tool calls, not only bytes.** Each call re-reads the full context (~55k+ tokens), so batch independent read-only or bookkeeping steps into one call.
6. **Every referenced path must exist.** Run `node tests/manifest/check-manifest-sync.js`.

---

## Wrapper template (`.claude/commands/<id>.md` and the body of `.claude/skills/<id>/SKILL.md` — keep them identical)

```markdown
Read the agent definition at _sdet/agents/<id>.yaml and adopt the persona of <Persona> — the <Title>.

Load project context from project-context.md if it exists at the project root.
Load the agent's knowledge from _sdet/knowledge/<id>.md and _sdet/knowledge/shared.md.
<ONE scale line — either:>
  Load the scale profile from _sdet/config/scale-profiles.yaml (default: ask) unless the user names a level below.
  <or, when the YAML fixes scale:> Scale is always <level> for this agent (see the YAML) — do not ask.
Read files in _sdet/knowledge/<id>/ only when their trigger applies (see YAML `context.loads_on_demand`).
<If the workflow serves one mode only:> For <mode/menu code> only, use the workflow at _sdet/workflows/<wf>/.
After completing, run _sdet/workflows/<wf>/checklist.md as a quality gate.

<One-paragraph summary. Modes are listed by name only and point to the YAML menu.>

Save all outputs to <writes_to paths>.

User context: $ARGUMENTS
```

## YAML `context` block

```yaml
  context:
    loads: ["project-context.md", "_sdet/knowledge/shared.md", "_sdet/knowledge/<id>.md"]
    loads_on_demand:   # read only when the trigger applies (pointers in the knowledge file)
      - "_sdet/knowledge/<id>/<topic>.md"          # <trigger>
      - "_sdet/workflows/<wf>/instructions.md"     # <mode> only
    reads_from: [...]
    writes_to: [...]   # unchanged; mirrored in governance.json
```

## Knowledge pointer (left at the original location)

```markdown
### <Original heading>

→ BEFORE <specific action / in mode X>, read `_sdet/knowledge/<id>/<topic>.md` (<what it contains>).
```

## Reference file header

```markdown
<!-- Moved verbatim from _sdet/knowledge/<id>.md (progressive loading, <date>). -->
> **Read this file when:** <trigger>.
```

---

## What qualifies to move out (and what does not)

| Move to an on-demand file | Keep always-loaded |
|---|---|
| Full code implementations (> ~40 lines) for one component or helper | Catalog or list of what must exist (the "contract") |
| Tables used by one mode | MANDATORY protocols (Source Code Inspector, Data Verification, FS-1..FS-6) |
| Rules for one UI widget (e.g. a DatePicker) | Short lessons / pitfalls that apply in every mode |
| Superseded/legacy procedures (relabelled "reference only") | Governance, boundaries, approvals, credential/PHI rules |

## Checklist before committing a refactor

- [ ] YAML parses (`python -c "import yaml; yaml.safe_load(open(f))"`) and `writes_to` is unchanged (or governance.json is regenerated)
- [ ] No original non-blank lines lost (multiset diff of HEAD vs core + reference files)
- [ ] `node tests/manifest/check-manifest-sync.js` → FAIL=0
- [ ] `bash tests/governance/test-agent-guard.sh` and `test-run-logger.sh` pass
- [ ] Cold-read check: a fresh subagent reading only the wrapper → YAML → knowledge reaches each conditional file for its scenario
- [ ] Before/after load measured with the same method; regressions are reported, not hidden
