# Healthcare Compliance Agent (Guardian) — Design Spec

**Date:** 2026-04-10
**Author:** Tushar (brainstormed with Claude)
**Status:** Approved for implementation planning

---

## 1. Purpose

Guardian is a new SDET agent that audits applications against US healthcare regulations and security standards. It analyzes the frontend repo, backend repo, and runtime application behavior to produce a single consolidated compliance report mapping findings to HIPAA, SOC 2, HITRUST CSF, ISO 27001, NIST CSF, and HITECH.

Guardian fills a gap in the existing 14-agent SDET system — none of the current agents audit for healthcare-specific compliance or security posture.

---

## 2. Agent Identity

| Field | Value |
|---|---|
| **Name** | Guardian |
| **Id** | `sdet/agents/compliance-agent` |
| **Title** | Healthcare Compliance Auditor |
| **Icon** | 🛡️ |
| **Slash command** | `/compliance-agent` |
| **Module** | `sdet` |

**Persona:** Strict, audit-focused, treats every application as if it handles PHI. Thinks like a security auditor reviewing an app for a regulator. Never ignores missing authentication or encryption. Always provides practical, actionable fixes — no theoretical hand-waving.

---

## 3. Inputs (Zero User Prompts)

Guardian auto-loads all inputs. The user just runs `/compliance-agent` and the audit starts.

| Input | Source |
|---|---|
| Frontend repo path | `project-context.md` → Tech Stack section |
| Backend repo path | `project-context.md` → Tech Stack section |
| Runtime base URL | `automation/` Playwright config |
| Login flow + credentials | Existing Playwright login script in `automation/` + `.env` |
| Compliance rules library | `_sdet/knowledge/compliance-agent.md` |
| Shared conventions | `_sdet/knowledge/shared.md` |

---

## 4. Compliance Frameworks Covered

- **HIPAA** — Privacy Rule, Security Rule, Breach Notification Rule
- **SOC 2** — Security, Availability, Confidentiality, Privacy, Processing Integrity (Trust Service Criteria)
- **HITRUST CSF**
- **ISO 27001**
- **NIST Cybersecurity Framework**
- **HITECH Act**

---

## 5. Architecture

### 5.1 Files Created

```
_sdet/agents/compliance-agent.yaml          ← agent definition (source of truth)
_sdet/knowledge/compliance-agent.md         ← compliance knowledge: rules, risk rubric, PHI regex patterns, framework mappings
outputs/compliance-agent/compliance-report.md  ← single output file, overwrites each run
```

Plus one update:
```
_sdet/agents/agent-manifest.yaml            ← add compliance-agent entry so the slash command is registered
```

### 5.2 Execution Model — Linear Checkpointed (matches Scanner pattern)

Guardian runs six sequential checkpoints. Each checkpoint announces completion with a banner. Phases 1–3 are independent — a failure in one does not block the others.

```
CHECKPOINT 0 — Preflight
CHECKPOINT 1 — Frontend Static Scan
CHECKPOINT 2 — Backend Static Scan
CHECKPOINT 3 — Runtime Playwright Audit
CHECKPOINT 4 — Compliance Mapping + Risk Classification + Report Synthesis
CHECKPOINT FINAL — Print summary banner + report path
```

---

## 6. Phase Details

### 6.1 CHECKPOINT 0 — Preflight

Validate everything before starting. Fail fast with clear error messages.

Hard stops:
- `project-context.md` not found
- FE repo path not listed in project-context.md
- BE repo path not listed in project-context.md
- FE or BE path resolved but not present on disk

Warnings (non-blocking — audit continues, runtime phase is skipped):
- `automation/` folder missing or no Playwright login script found
- `.env` missing credentials needed by the login script

### 6.2 CHECKPOINT 1 — Frontend Static Scan

Guardian reads the frontend repo and flags:

| Check | Detection Method |
|---|---|
| PHI exposure in logs/console | Grep for `console.log`/`console.error` with variables matching PHI patterns (`ssn`, `dob`, `diagnosis`, `mrn`, `patient`, `email`, `phone`, `address`, `insurance`) |
| Insecure storage of PHI | Grep for `localStorage.setItem`, `sessionStorage.setItem`, `document.cookie` storing tokens or PHI-named fields |
| Hardcoded credentials / API keys | Regex scan: `API_KEY`, `SECRET`, `password\s*=\s*["']`, `Bearer\s+[A-Za-z0-9]` |
| HTTP (non-HTTPS) URLs | Grep for `http://` in source (excluding localhost/test fixtures) |
| Missing auth guards in routes | List routes whose definitions don't reference an auth guard/wrapper (React/Angular/Vue) |
| PHI in URL query strings | Detect API calls that embed PHI field names in URL params instead of request body |
| Third-party analytics/trackers on PHI pages | Detect `gtag`, `mixpanel`, `segment`, `hotjar`, etc. in files that also reference PHI fields |

### 6.3 CHECKPOINT 2 — Backend Static Scan

Guardian reads the backend repo and flags:

| Check | Detection Method |
|---|---|
| Unauthenticated endpoints | List route handlers with no auth middleware / decorator |
| Missing RBAC | List authenticated endpoints with no role/permission check |
| Missing encryption at rest | Scan ORM models for PHI fields without encryption (no `@Encrypted`, no `pgcrypto`, no column-level encryption) |
| Missing audit logging | List endpoints that read/write PHI but don't call an audit/log function |
| Weak input validation | List endpoints with no validation library (joi, zod, class-validator, pydantic, marshmallow) |
| SQL injection risk | Grep for raw string-concatenation SQL (`query("SELECT ... " + var)`) |
| Secrets in code | Regex scan for committed secrets |
| Missing rate limiting | No `express-rate-limit`, `@nestjs/throttler`, `django-ratelimit`, etc. |
| CORS wide open | `cors({ origin: "*" })` or equivalent |
| Missing HTTPS enforcement | No HSTS middleware, no redirect-to-https |

### 6.4 CHECKPOINT 3 — Runtime Playwright Audit

Guardian launches Playwright using the existing login script in `automation/`, logs in, and audits:

| Check | How |
|---|---|
| HTTPS enforcement | Request `http://` → verify 301/308 to `https://` |
| Security headers | After login, check response headers for `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` |
| Cookie security | After login, inspect all cookies for `Secure`, `HttpOnly`, `SameSite` flags |
| PHI in localStorage/sessionStorage | After login, dump storage and regex-scan for PHI patterns and JWT tokens |
| Session timeout | Wait idle → verify session expires. Asked interactively at start of CHECKPOINT 3: "Run the slow session-timeout check? (default No — takes ~10 min)" |
| Unauthorized access | Log out → attempt authenticated routes directly → verify 401/403 |
| API PHI over the wire | Intercept XHR/fetch during login flow → scan responses for PHI fields → verify all are HTTPS |
| Mixed content | Detect any `http://` resources loaded on `https://` pages |

### 6.5 CHECKPOINT 4 — Compliance Mapping & Risk Classification

For every finding from phases 1–3:

1. **Map** to HIPAA rule (Privacy / Security / Breach Notification), SOC 2 TSC, HITRUST control ID, and (where applicable) ISO 27001 / NIST / HITECH references.
2. **Classify risk** using a fixed rubric stored in `_sdet/knowledge/compliance-agent.md`:
   - **Critical** — PHI exposed in cleartext / unauthenticated PHI endpoint / no encryption at rest / secrets in git
   - **High** — missing RBAC / missing audit log / insecure cookies / missing HSTS on PHI pages
   - **Medium** — weak CSP / missing rate limit / verbose error messages
   - **Low** — missing Permissions-Policy / analytics on non-PHI pages
3. **Compute overall compliance score** (0–100%) using weighted deductions per severity. Rubric lives in the knowledge file.

### 6.6 CHECKPOINT FINAL — Summary Banner

Print a summary banner with finding counts per severity, overall score, and the output file path.

---

## 7. Report Structure

Single file: `outputs/compliance-agent/compliance-report.md`. Overwrites on each run.

```markdown
# 🧾 Healthcare Compliance Report
**Generated:** YYYY-MM-DD HH:MM
**Application:** [name from project-context.md]
**Frontend Repo:** [path]
**Backend Repo:** [path]
**Runtime URL:** [base URL from Playwright config]
**Auditor:** Guardian (compliance-agent)

## Scan Coverage
| Phase | Status | Notes |
|---|---|---|
| Frontend static scan | ✅ Complete | N files scanned |
| Backend static scan | ✅ Complete | N files scanned |
| Runtime Playwright audit | ⚠️ Partial | Session timeout check skipped; N/M checks run |
| Compliance mapping | ✅ Complete | N findings mapped |

## Overall Compliance Score: NN%

## Status Summary
| Framework | Status |
|---|---|
| HIPAA | Compliant / Partial / Non-Compliant |
| SOC 2 | Compliant / Partial / Non-Compliant |
| HITRUST CSF | Compliant / Partial / Non-Compliant |
| ISO 27001 | Compliant / Partial / Non-Compliant |
| NIST CSF | Compliant / Partial / Non-Compliant |
| HITECH | Compliant / Partial / Non-Compliant |

## 🔴 Critical Risks (N)
- **[C-001] <finding title>** — `<file>:<line>`
  - HIPAA: §164.312(a)(2)(iv) — Encryption
  - SOC 2: CC6.1 — Logical Access
  - HITRUST: 01.v
  - **Fix:** <actionable fix>

## ⚠️ High Risks (N)
- **[H-001] ...**

## 🟡 Medium Risks (N)
- **[M-001] ...**

## 🟢 Low Risks (N)
- **[L-001] ...**

## ❌ Missing Controls
- <list>

## 💻 Code-Level Issues

### Frontend
| Severity | Issue | File | Line |
|---|---|---|---|

### Backend
| Severity | Issue | File | Line |
|---|---|---|---|

## 🌐 API / Runtime Issues
| Severity | Issue | Evidence |
|---|---|---|

## ✅ Recommendations
1. <actionable fix with file/line reference>

## 🧪 Compliance Test Cases

### TC-COMP-001 — <description>
- **Description:** <what it verifies>
- **Steps:**
  1. <step>
- **Expected Result:** <expected>
- **Maps to:** HIPAA §..., SOC 2 CC...

## 📊 Compliance Matrix
| Control | HIPAA Ref | SOC 2 TSC | HITRUST | Status | Evidence |
|---|---|---|---|---|---|

## ⚠️ Scan Warnings
- <unreadable files, skipped huge files, phase errors — anything the reader should know about>
```

**Design decisions beyond the original user spec:**
- Finding IDs (`C-001`, `H-001`, `M-001`, `L-001`) for traceable cross-referencing between sections
- Per-finding regulation mapping inline (not only in the matrix)
- Evidence column in code/runtime tables for audit-defensibility
- Compliance matrix at the bottom for control-level auditor view
- Scan Coverage section at the top — transparency about what Guardian did NOT check

---

## 8. Error Handling

**Principle:** Always produce a report, even if one phase fails. A partial audit is more useful than no audit.

### Preflight failures — hard stops
| Missing | Behavior |
|---|---|
| `project-context.md` | Stop. "Run `/mom-agent` or create `project-context.md` first." |
| FE repo path field | Stop. Print missing field name. |
| BE repo path field | Stop. Print missing field name. |
| FE or BE path on disk | Stop. Print resolved absolute path + "path does not exist." |

### Preflight warnings — continue with reduced coverage
| Missing | Behavior |
|---|---|
| Playwright login script | Skip CHECKPOINT 3. Report marks runtime as "Not Audited — no Playwright login script found." |
| `.env` credentials | Skip CHECKPOINT 3 with reason logged. |

### Phase failures — continue other phases
| Scenario | Behavior |
|---|---|
| Unreadable file during scan | Log, skip, continue. Append to Scan Warnings section. |
| Huge file >5MB | Skip with warning (likely compiled artifact). |
| Playwright login fails | Mark runtime section as "Failed — <reason>". Status: "Partial Audit — Runtime Failed". |
| Playwright page error mid-run | Capture, continue other runtime checks that don't depend on the failed page. |
| Session timeout check would take ~10 min | Skipped unless user explicitly opts in at the CHECKPOINT 3 prompt. Marked as "Not Tested — user opted to skip." |

### Synthesis edge cases
| Scenario | Behavior |
|---|---|
| Zero findings (clean app) | Write report with score 100%, empty risk sections, note "No compliance issues detected. Re-audit after any PHI-handling code changes." |
| Finding can't be mapped to any framework | Include under "Unmapped Findings" — never drop silently. |
| Report file write fails | Retry once, then print finding counts to stdout as fallback. |

---

## 9. Testing Guardian Itself

### Layer 1 — Smoke test (manual, one-time after build)
Run Guardian against the existing eAmata project:

1. Execute `/compliance-agent`
2. Verify preflight passes, all checkpoints execute, report written to `outputs/compliance-agent/compliance-report.md`
3. Verify report has all required sections
4. Verify at least some findings are produced
5. Verify risk classifications look sensible (no PHI-in-cleartext classified as "Low")

### Layer 2 — Fault-injection tests (manual, after Layer 1 passes)
| Test | How | Expected |
|---|---|---|
| Missing FE repo path | Remove FE path from project-context.md | Stops at CHECKPOINT 0 with clear message |
| FE path not on disk | Point FE path to non-existent folder | Stops at CHECKPOINT 0 with resolved absolute path in error |
| No Playwright login | Rename `automation/` temporarily | Skips CHECKPOINT 3, marks runtime as "Not Audited", other phases complete |
| Playwright login fails | Break `.env` credentials | CHECKPOINT 3 "Failed", report still produced |
| Clean run | Point at trivial repo with no PHI handling | Report shows score 100%, empty risk sections |

### What we explicitly do NOT test
- No automated test suite for Guardian (matches other SDET agents — Scanner, Catcher, etc.)
- No regression test that findings stay stable across runs (too noisy; static scanners naturally fluctuate)
- No test that compliance mapping is "correct" — mapping rubric in `_sdet/knowledge/compliance-agent.md` is treated as source of truth

---

## 10. What Ships

1. `_sdet/agents/compliance-agent.yaml` — full agent definition
2. `_sdet/knowledge/compliance-agent.md` — compliance rules, risk rubric, PHI regex patterns, HIPAA/SOC 2/HITRUST framework mappings
3. Entry added to `_sdet/agents/agent-manifest.yaml` — registers the slash command

---

## 11. Out of Scope

Explicitly NOT included in this agent:
- Automatic Jira ticket creation (standalone agent per CLAUDE.md — no inter-agent handoffs)
- Automatic code fixes (report recommends; developer applies)
- Continuous monitoring / watch mode (one-shot audit only)
- Non-healthcare compliance frameworks (PCI-DSS, GDPR, CCPA — can be added later as separate knowledge files)
- Network-level pentest (no port scans, no nmap, no exploit attempts)
- Dependency vulnerability scanning (that's npm audit / snyk territory)

---

## 12. Key Conventions Followed

- Each agent is independent — no inter-agent handoffs (per CLAUDE.md)
- Zero-prompt input pattern — auto-loads everything from `project-context.md` + `automation/`
- Checkpoint-based execution matching Scanner's proven pattern
- Single output file in `outputs/<agent-name>/` matching project conventions
- Strict audit persona — treats every app as PHI-handling by default
