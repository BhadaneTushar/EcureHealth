# Accessibility Test Plan — Ecura Health (dev QA environment)

| Item | Value |
|---|---|
| Agent | Advocate (accessibility-agent), mode **[FA] Full A11y Test** |
| Run date | 2026-12-02 |
| Environment | Dev QA: Website, Patient Portal, Provider Portal (URLs from `automation/.env`) |
| Frontend build | `frontend/` @ `a428d2d` (2026-12-01): pnpm/Turborepo, React + Vite + react-router-dom, MUI. **Light theme only** (28-Oct-2026 decision in `packages/ui/src/theme/theme.ts`) |
| Target | **WCAG 2.2 Level AA** (AAA items reported as Low only) |
| Scale | standard |
| Role used | Super Admin (Provider Portal). No other role credentials are in `automation/.env` |

## 1. Inputs used

| Input | Used? | Notes |
|---|---|---|
| `project-context.md` | Yes | Portals, URLs, credentials model, module list |
| `outputs/repo-analysis-agent/` | **Not available** | Agent not run yet. Scope came from route constants in `frontend/apps/*/src/routes/paths.ts` |
| `frontend/` source | Yes | Route lists, theme tokens (`packages/ui/src/theme/tokens.ts`), `CodeField.tsx` |

## 2. Scope

### In scope (tested)

| Portal | Screens |
|---|---|
| Public Website (12) | Home · Conditions (browse all) · Conditions (category filter) · Condition detail (Birth Control Refill) · Start visit / eligibility gate · Physician credentials · Coming soon · Privacy · Terms · HIPAA notice · Contact · 404. The last five render the not-found page: their routes aren't built yet (comment in `paths.ts`) |
| Patient Portal (5) | Sign in · Forgot password · Reset password (no token: "link expired") · Activate (redirects to Sign in) · Home unauthenticated (redirects to Sign in) |
| Provider Portal (23) | Sign in · Forgot password · Sign-in code step · Visit queue · Dashboard · Messages · Patients · Configuration → Conditions, Questionnaires, Questionnaire category, Eligibility, Review hours, Content libraries, Message routing, Rejection library, Pharmacy notes, FAQ, Medication library, Practice, Team & access, Audit log · Account. **Plus 10 dialogs**: Add condition, Add category, Add closure, New template, New topic, New reason, New question, Add medication, Add user (and the DOB date-picker dialog on the website) |

### Not covered in this run (and why)

| Gap | Reason | What closes it |
|---|---|---|
| **Patient Portal signed in**: home, visits, visit panel, questionnaire, messages and conversation pop-up, prescriptions, payments, account, new-visit pop-up | No `PATIENT_EMAIL`/`PATIENT_PASSWORD` in `automation/.env` | Add a dev patient account to `.env` and rerun `scan/a11y-scan.cjs patient` |
| Provider **Case review** / Physician Brief | Visit queue was empty, so there was no case to open | Seed a submitted visit on dev and rerun |
| Provider **Questionnaire builder** | The Questionnaire category page showed "We couldn't load the conditions" | Retest when the API responds |
| Provider **Eligibility** contents | The page showed "We couldn't load the eligibility lists" (backend). Only the error state was tested | Retest when the API responds |
| Physician / Administrator / Clinic-staff role views | Only Super Admin credentials exist | Add role credentials |
| **Real screen reader** (NVDA / JAWS / VoiceOver) | None available (user choice). Substitute: Playwright accessibility-tree (ARIA) snapshots plus programmatic name/role/state checks | Run the Screen-Reader Test Procedure (knowledge file) with NVDA on the 6 Medium findings and the eligibility gate |
| Dark theme | The product is light-only by design | n/a |
| Zoom 200% / text-spacing override (1.4.4, 1.4.12) | Not run in this pass | Next run |
| Reduced-motion behaviour of the carousel | Not run | Next run |
| Writes (submitting forms, saving config) | Dev QA env, but Advocate never submits data | Functional suites |

## 3. Techniques and tools

| Layer | Tool / method | What it covers | Script |
|---|---|---|---|
| Automated | **axe-core 4.x**, injected into each page via Playwright, tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice` | DOM rules: names, labels, ARIA validity, contrast it can compute, landmarks, target size | `scan/a11y-scan.cjs` |
| Automated | Lighthouse / pa11y | **Not run.** They overlap axe-core, and adding them would mean new dependencies in protected `automation/package.json` | — |
| Keyboard (scripted, manual-equivalent) | Tab walk from the top of the page via a sentinel: focus order, a visible change on each stop, traps, hidden/zero-size stops, skip link | 2.1.1, 2.1.2, 2.4.1, 2.4.3, 2.4.7 | `scan/a11y-scan.cjs` |
| Keyboard (targeted) | Operated custom widgets with keys only: date picker, Autocomplete, Select, config tabs (Arrow/Home), calendar day grid, dialogs (focus in, Tab containment, Esc, focus return) | 2.1.1, 2.4.3, 4.1.2 | `scan/a11y-probe.cjs` |
| AT substitute | Accessibility-tree snapshots (`raw/*.aria.yml`), accessible name/role/state checks, live-region inventory | 1.3.1, 4.1.2, 4.1.3. **Not a real screen-reader test** | `scan/a11y-scan.cjs`, `scan/a11y-probe.cjs` |
| Contrast (measured) | Ratios from computed styles with alpha blending: all visible text, input boundaries, focus ring, status colours, `::placeholder` | 1.4.3, 1.4.11 | `scan/a11y-contrast.cjs` |
| Reflow | 320 px viewport: page horizontal scroll and overflowing elements | 1.4.10 | `scan/a11y-scan.cjs` |
| Forms | Empty submit: `aria-invalid`, `aria-describedby` → error text, live/alert, focus after submit | 3.3.1, 3.3.2, 1.3.1 | `scan/a11y-scan.cjs` |

### Environment workaround (affects reproducibility)

On dev, every website deep link (`/conditions`, `/privacy`, any unknown path) returns the S3 error **`403 AccessDenied` XML**. Only `/` loads, because the hosting has no SPA fallback. To test the website pages, the test browser served the app's own `index.html` for document requests (Playwright `page.route`), which is what the host should do. The pages rendered are the real deployed bundle. This is a functional/hosting defect and is listed in the findings report under *Out-of-scope observations*.

`bypassCSP` was enabled in the test browser so that axe-core could be injected. Nothing else was changed.

## 4. Coverage split (planned versus achieved)

| Category | Planned | Achieved |
|---|---|---|
| Automated scan (axe-core) | All 40 screens + dialogs | 40 screens + 10 dialogs |
| Keyboard walk | All 40 screens | 40 screens. Custom widgets on 4 screens operated by key |
| Screen reader | NVDA | **Substituted** with the accessibility tree (see gaps) |
| Contrast (measured) | Key screens per portal | 13 screens (website 5, patient 1, provider 7) + `::placeholder` on 2 website screens + all theme tokens |
| Reflow 320 px | All screens | 40 screens |
| Forms / error handling | All forms | Sign in, Forgot password (both portals), eligibility gate (keyboard completion). Config dialogs opened only, never submitted |

## 5. Re-running

```bash
# axe-core is installed outside the repo (automation/package.json is protected)
npm i axe-core@4 --prefix <scratch-dir>
node outputs/accessibility-agent/ecura-dev-all-portals/scan/a11y-scan.cjs <scratch-dir>/node_modules/axe-core/axe.min.js website patient provider
node outputs/accessibility-agent/ecura-dev-all-portals/scan/a11y-probe.cjs
node outputs/accessibility-agent/ecura-dev-all-portals/scan/a11y-contrast.cjs
```

Credentials are read from `automation/.env` and never printed. Raw output goes to `raw/` and evidence to `evidence/`. Staff email addresses captured in the snapshots are redacted.
