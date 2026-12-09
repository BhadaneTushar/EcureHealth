# Project Context

> This file is loaded by ALL SDET agents to maintain consistency across the QA lifecycle.
> Configured for **Ecura Health**. Values marked `[TBD]` are not yet decided or not yet shared with QA. Fill them in as Discovery closes; never guess them.

## Project Info

- **Name**: Ecura Health ("Where Care Meets Clarity")
- **Description**: Asynchronous, store-and-forward, cash-pay telemedicine platform. A patient picks a condition, completes a condition-specific intake, chooses a medication from a physician-curated list and a pharmacy, and one physician (Dr. Erica Perez, DO) reviews and signs every case. Prescriptions go electronically to the pharmacy; the patient is charged only on approval. No video, no insurance, no controlled substances.
- **Repository**: Frontend https://github.com/ecura-health/ecura-health-portal.git / Backend https://github.com/ecura-health/ecura-service.git (both read from branch `code-review`, which holds the latest code)
- **Team**: Thinkitive Technologies. CTO: Mojib Patel · Project Manager: Pranali Tanpure · BA / PRD owner: Rushabh Deshmukh · Design: Shubham Patil · FE: Nilesh Chavare · BE: Chhagan Raut · QA Manager: Agam Mishra · QA/SDET: Tushar Bhadane, Manish Mohdure
- **Client**: Ecura Health (Dr. Erica Perez, DO, Connecticut; Eastern time). Legal entity LLC or PLLC [TBD — kick-off call is titled "Ecura Health PLLC"; PRD §12 still lists it as open]
- **Build scope**: Phase 1 only — acute/situational visits + refill ("bridging") visits for HTN, HLD and hypothyroidism (refill confirmed in Phase 1 on the 26-Oct-2026 call; the client wants a new patient-facing name for "refill" [TBD]). Phase 3 (chronic care subscription, ~1 year out) is architected for, not built
- **Target go-live**: January 2027
- **Client calls**: Monday 10:00 AM ET (2 h, workflows) and Thursday 1:00 PM ET (designs), per kick-off. Last held: 26-Oct-2026 discovery / workflow confirmation. Next: Thursday 29-Oct-2026, 9:00 AM ET
- **Project Drive folder**: https://drive.google.com/drive/folders/18NIMvveiZQf6Ia5prQc2MROsoTE--u_R (read through the local `.gdrive-mcp`)
- **Shared by client folder**: https://drive.google.com/drive/folders/1whuTjdRT3EyUxaL1ecxIkOY-LPEXmPZQ (client-provided requirement documents)
- **BA Deliverables folder**: https://drive.google.com/drive/folders/1EmxrJPytF2rSWMtVZnFwelrYMxwe-LPy (publish target for generated documents, incl. MOMs)
- **Design source (live)**: https://erica-khaki.vercel.app/ — the current Ecura Health design and the **starting source for all design-based work** (test scenarios, test cases, UI automation, design review). Design changes are published to this same URL, so always re-check it rather than relying on an earlier snapshot. As of 2026-10-27: public website (How it works, Conditions, Why us, FAQ, Sign in, Get treatment now; "48 conditions"; $39.99 only if approved), with a footer link to the Patient portal. The HTML prototypes in `project-docs/client-documents/03-prototypes/` remain the client's behaviour reference.

### Requirement sources (Drive)

| Source                                                         | Where                               | Notes                                                                                                                |
| -------------------------------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Ecura Health – Product Requirements Document (PRD)             | Drive root (PDF)                    | Thinkitive PRD, 23 pages, 32 modules. Section 12 = open items, do not build/test as final                            |
| Requirements Summary (`ecura-thinkitive-requirements-summary`) | Shared by client/                   | Governing client document: phases, screening outcomes, website, dashboards                                           |
| `00-START-HERE`                                                | Shared by client/                   | Reading order, source precedence, prototype index                                                                    |
| Client handoff files (`Ecura Files.zip`)                       | Shared by client/                   | EMR Dev Spec, CIF Library, Messaging System Reference, Rejection Response Library, Pharmacy Toolkit, HTML prototypes |
| Ecura Helath : Requirements from Dr Erica                      | Shared by client/ (Sheet)           | 2 rows: new patient-facing name for "refill"; privacy and terms & conditions content on the public website           |
| Telemedicine Feature list - Erica                              | Drive root (Sheet)                  | Patient portal, provider portal, integration modules with client comments                                            |
| ERICA - Asynchronous Telemedicine                              | Drive root (Doc)                    | Original client vision and workflow (2025, not governing)                                                            |
| Ecura Visit Flow                                               | Drive root (Doc + HTML)             | Condition page to pharmacy flow, 53 steps                                                                            |
| MOM                                                            | BA Deliverables/                    | Date-wise MOM Google Docs (QA Artifact/MOM doc is empty)                                                             |
| Call recordings                                                | Call recording/pre- discovery call/ | Pre-discovery calls                                                                                                  |

### Local copies (`project-docs/`, `outputs/`)

| Path                                                                           | Contents                                                                                                                      |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `project-docs/client-documents/01-governing/`                                  | 00-START-HERE, Requirements Summary, Requirements from Dr Erica                                                               |
| `project-docs/client-documents/02-specifications/`                             | EMR Dev Spec, CIF Library (PDF, 349 pp), Messaging System Reference, Rejection Response Library, Pharmacy Toolkit             |
| `project-docs/client-documents/03-prototypes/`                                 | 21 HTML prototypes (`INDEX.md`). `ecura-ccm-htn` and `ecura-phase3-dashboard` are Phase 3 — context only, do not test against |
| `project-docs/client-documents/04-client-vision/`                              | 2025 vision brief, patient-journey drawio, "Quickselect Care" pptx — background only                                          |
| `project-docs/client-documents/digests/`                                       | Text digests of every client document; `00-index.md` lists the 15 ranked conflicts and gaps                                   |
| `project-docs/ba-workflows/`                                                   | PRD (PDF + `prd-text.txt`), Visit Flow (HTML + `visit-flow-steps.txt`); README lists where both differ from the 26-Oct call   |
| `project-docs/transcripts/`                                                    | 5 Ecura calls: 18-Aug, 22-Aug, 23-Aug (phase-1 scoping), 4-Sep (feature list/costing), kick-off                               |
| `outputs/mom-agent/date-mom/MOM-2026-10-26-discovery-workflow-confirmation.md` | Latest client decisions (KD 1–27), feature change tracking, action items A1–A14, open items O1–O11                            |

- **Not Ecura material — do not use as a source**: `project-docs/Existing-MoM/` (2025-10-27, 2025-11-11), `outputs/mom-agent/date-mom/MOM-2026-10-09-team-discussion.md`, and everything in `outputs/mom-agent/feature-mom/` belong to another client.

## Tech Stack

- **Frontend**: pnpm + Turborepo monorepo (apps: website, patient-portal, provider-portal, gallery) — local path: `frontend/` (gitignored clone; `git -C frontend pull` before every use)
- **Backend**: Java + Spring Boot (agreed with the client on 26-Oct-2026, KD 21; the Dev Spec's Node.js/Python preference is superseded) — local path: `backend/` (gitignored clone; `git -C backend pull` before every use)
- **Database**: [TBD]
- **API Style**: REST, JSON-only, versioned (PRD §11.2, so a native app can follow)
- **Design**: Logo final; light and dark brand themes; design-system drafts accepted 26-Oct-2026 (live at the design source URL above)
- **Auth**: Email/password with optional 2FA for patients; MFA required for physicians; re-authentication before prescribing. Session timeout: patient 2 h, physician 4 h (PRD). Account fields: full name, DOB, mobile, home address, email, password. Social sign-in per prototype [TBD]
- **Hosting**: HIPAA-eligible cloud (AWS, Azure Healthcare or Google Cloud Healthcare API) [TBD]; separate dev, staging and production
- **Integrations**: e-Prescribing via Surescripts-certified partner (DoseSpot or DrFirst Rcopia [TBD]) · Payments: Stripe or HIPAA-eligible equivalent · SMS: Twilio · Email: SendGrid or equivalent · PDF: Puppeteer (AVS, Letter, `printBackground: true`, zero margin) · Identity verification: upload + physician review (Stripe Identity / Persona optional)

## URLs & Environments

| Environment           | URL                                                  | Notes                                                                         |
| --------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------- |
| Local                 | http://localhost:3000                                | Development                                                                   |
| Dev — Website         | https://site.dev.ecurahealth.com                     | Public website (dev)                                                          |
| Dev — Patient Portal  | https://patient.dev.ecurahealth.com                  | Patient portal (dev)                                                          |
| Dev — Provider Portal | https://provider.dev.ecurahealth.com                 | Provider portal incl. Super Admin (dev)                                       |
| QA — Website          | https://site.qa.ecurahealth.com                      | Public website (`WEBSITE_URL`) — **QA test environment** (since 2026-12-02)   |
| QA — Patient Portal   | https://patient.qa.ecurahealth.com                   | Patient portal (`PATIENT_PORTAL_URL`)                                         |
| QA — Provider Portal  | https://provider.qa.ecurahealth.com                  | Provider portal incl. Super Admin (`PROVIDER_PORTAL_URL`, default `BASE_URL`) |
| Staging               | [TBD]                                                | Pre-production — client-facing, no writes without confirmation                |
| Production            | [TBD]                                                | Live (read-only for testing)                                                  |
| QA — API Base         | https://api.qa.ecurahealth.com                       | Backend API (`API_BASE_URL`), bearer-token auth                               |
| QA — API Docs         | https://api.qa.ecurahealth.com/swagger-ui/index.html | Swagger UI; OpenAPI 3.1 JSON at `/v3/api-docs` (118 paths, 153 ops)           |

- Public marketing domain: www.ecurahealth.com. `guides.ecurahealth.com` is a separate WordPress site, out of scope.
- **Deployed branch** (what QA runs): [TBD]

## Test Credentials

> NEVER put real passwords in this file — reference `.env` keys and keep values in `automation/.env` (never committed).

| Role          | Email                          | Password                          | Notes                                                                                                        |
| ------------- | ------------------------------ | --------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Super Admin   | `process.env.TEST_ADMIN_EMAIL` | `process.env.TEST_ADMIN_PASSWORD` | Provider Portal (QA); sign-in code: any 6 digits until SES is set up (`TEST_ADMIN_OTP`); runner role `admin` |
| Physician     | `process.env.PHYSICIAN_EMAIL`  | `process.env.PHYSICIAN_PASSWORD`  | Reviews and signs every case; MFA required                                                                   |
| Administrator | `process.env.ADMIN_EMAIL`      | `process.env.ADMIN_PASSWORD`      | Catalogue, users, reports, refunds; cannot sign or prescribe                                                 |
| Patient       | `process.env.PATIENT_EMAIL`    | `process.env.PATIENT_PASSWORD`    | Adult (18+) in an allowed state                                                                              |

## Portals

| Portal Name           | Type               | Description                                                                                                                                                                                                               |
| --------------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Public Website        | Web                | Home & pricing, condition discovery, condition detail with medications visible before signup, coming-soon/notify                                                                                                          |
| Patient App           | Web (mobile-first) | Intake (account, ID, eligibility gate, dynamic intake, medication selection, fulfilment & consent, referral page) and portal (visit status, history & AVS, prescriptions & payments, structured messaging, return visits) |
| Physician Dashboard   | Web (mobile-first) | Queue, case review & Physician Brief, clinical decision support, decision & documentation, e-prescribing, rejection & referral, clarification, message center, payments & refunds                                         |
| Admin & Configuration | Web                | Condition & category catalogue, intake rules (CIF), medication & contraindication config, eligibility config, content libraries, users & practice, reporting/QA/audit                                                     |

- **Design names**: the design and calls say **Patient Portal** (= Patient App portal) and **Provider Portal** (= Physician Dashboard; also holds "high-level configuration"). Provider Portal screens: visit queue with KPIs and sub-tabs (e.g. past-review-SLA, Rejected), messaging ("Needs reply", quick filters, reply templates), patient listing, configuration, profile/licence. Patient Portal: home (open visits and status), visits, messages, prescriptions, payments, account, "Start new visit" (returns to the website).
- **Visit stepper** (design): eligibility → health questions → treatment → pharmacy → payment → review and confirm → submit visit.
- **Roles**: Patient · Physician · Administrator · Coverage Physician (backup for solo-provider absence; multi-physician routing at launch [TBD]) · Clinic staff (can enter a patient's card details in the Provider Portal — KD 14; separate role vs physician login [TBD]). Pharmacists are external recipients, not platform users.

## Key Modules

> Agents use these for ID prefixes (TC-MODULE-NNN) and coverage planning. Numbering follows PRD §2.

- **WEB** — Public website: Home & Pricing, Condition Discovery ("What brings you in today?", 7 category tiles, browse-all), Condition Detail, Coming-Soon & Notify
- **AUTH** — Account & sign-in, optional 2FA (patient), MFA (physician), session timeout, re-auth before prescribing
- **IDV** — Identity verification: government ID **and** selfie, both mandatory (26-Oct call, KD 8; client may revise — O5. Dev Spec/prototypes: ID only). Captured on first visit, re-verified after 2 years, retained for pharmacy verification; not requested from red-flag-referred patients
- **ELIG** — Eligibility hard stops on the website before account creation: state (current physical location), age 18+, sex for sex-specific conditions (UTI, yeast, BV, ED); ED also gates age 30–65; global and per-condition state blocks; nothing stored on a hard stop
- **INTAKE** — CIF-driven dynamic intake: branching, silent triage (hard stop / red / yellow / green), refill ("bridging") intakes for HTN, HLD, hypothyroidism (proof-of-prescription images, medication/dose/frequency dropdowns, clonidine and PCSK9 inhibitors excluded, labs older than 365 days flag)
- **MED** — Medication selection: curated list, allergy and pregnancy/lactation graying with reason, add-ons
- **FUL** — Fulfilment & consent: photos, pharmacy selection, card saved without charge, consents, submit
- **REF** — Referral page: hard-stop (on-screen only) and portal (red-flag rejection / in-person referral); print stylesheet
- **PORTAL** — Visit status & home, visit history & AVS, prescriptions & payments ($0 rows for declined visits)
- **MSG** — Structured messaging (patient and physician message center): visit-specific, asynchronous (no live chat); topic → sub-option → 300-char detail; auto-reply templates for some topics; 7-day window from visit approval (O10); thread locking (conflicts with the window — see Open Conflicts); 911 emergency routing
- **RET** — Return visits & recurrence limits: returning acute patients use the acute flow; work note 1/month, 3 per 6 months, 6/year; refill limit "no more than twice a year" (scope open — O2)
- **QUEUE** — Physician queue: submission-time order, flag highlighting, visit type, licensure alert
- **CASE** — Case review & Physician Brief ("Patient-reported condition", "Treatment selected by patient", "Rules cannot assess", jump-to-source)
- **CDS** — Clinical decision support: allergy, interaction, contraindication alerts
- **DEC** — Decision & documentation: acknowledgment gate, Treat / Request clarification / Refer, auto-drafted note, sign and lock; rejection records the reason in the chart, moves the visit to the Rejected queue and posts a specific portal message
- **ERX** — Prescription & e-prescribing: pre-filled order, edit/substitute, transmission status, 210-char pharmacy note, geofenced statute, universal footer
- **CLAR** — Clarification request with 72-hour expiry
- **PAY** — Payments & refunds: card saved at intake, charged on approval and successful eRx transmission only, receipts, refunds; staff card entry from the Provider Portal
- **CFG** — Admin configuration: catalogue, intake rules, medication config, eligibility config, content libraries
- **USR** — Users & practice settings
- **RPT** — Reporting, QA case review, audit log viewer; provider view of non-approved patients' answers and answer changes on retry (proposed — KD 26)
- **NOTIF** — SMS (Twilio, no PHI, max 3/patient/24h) and email notifications

## Conventions

- **Locator Strategy**: data-testid > getByRole > getByText > CSS selectors
- **Required API Headers**: [TBD]
- **Test Case IDs**: TC-MODULE-NNN (e.g., TC-ELIG-001)
- **Bug IDs**: BUG-MODULE-NNN (e.g., BUG-MED-003)
- **User Story IDs**: EPIC-MODULE / EPIC-ID-US-NNN (e.g. EPIC-INTAKE-US-001) — existing IDs in the sheet/Jira are used verbatim
- **Acceptance Criterion IDs**: AC-{User Story ID}.N (e.g. AC-EPIC-INTAKE-US-001.2) — parent story = the ID without `AC-` and `.N`; never renumbered (`_sdet/knowledge/shared.md` → Traceability IDs)
- **Test Scenario IDs**: TS-MODULE-NNN (e.g. TS-REF-002) — each cites `<Story ID> · <AC ID>`
- **User Story Sheet**: [TBD]
- **Roles per Portal**: Public Website — Visitor (no account) · Patient App — Patient · Physician Dashboard — Physician, Coverage Physician · Admin & Configuration — Administrator, Physician (clinical configuration)
- **Requirement IDs**: FR-MODULE-NNN / NFR-CATEGORY-NNN (SRS Agent) · REQ-MODULE-NNN (Requirements Agent)
- **Requirements Source Authority**: Written instruction from Dr. Perez > Requirements Summary > EMR Dev Spec > CIF Library > Messaging System Reference > HTML prototypes. Exception: on clinical matters (what stops a patient, what flags a case, which medication is offered) the CIF Library outranks everything except Dr. Perez. Raise conflicts; never resolve them silently. PRD §12 items stay Unresolved until closed. Dr. Perez's spoken decisions on calls are recorded in the date-wise MOMs; where they contradict a written document, list both and flag for confirmation.
- **Bug Severity / Priority / Pass Rate**: one canonical scale for all agents, defined in `_sdet/knowledge/shared.md`
- **Branch Strategy**: [TBD] (QA repo: work on `Development`)
- **Code Style**: [TBD]

## Critical Rules

> Healthcare defaults:

- Never test against the production database.
- Treat ALL patient data as PHI — never commit, log, or screenshot real patient data (HIPAA). Use synthetic test data only.
- All test data must be cleaned up after test runs.
- Never hardcode credentials — always `process.env` via `.env`.
- Never use `page.waitForTimeout()` — use Playwright auto-waiting.

> Ecura Health product rules (fixed constraints — test them, never "simplify" them):

- **One physician reviews every case.** No NP/PA routing, no unattended approval. "Pre-cleared" means pre-checked, never auto-released.
- **Medications are visible before signup, intake or payment.** Any gate in front of the medication list is a bug.
- **Charge on approval only.** $0 on hard stop, red-flag rejection, referral or expiry; no pre-authorisation hold that reads as a charge. Prices: acute $39.99, refill $49.99 (Requirements Summary §1; the Dev Spec's flat $39.99 is lower precedence). One condition per visit; up to 2 conditions at a reduced price is under feasibility review (O7, O8 — the Requirements Summary says no discounted pricing).
- **Hard stop ≠ red flag.** Hard stop: state, age and sex stops run on the website before account creation (26-Oct call); condition-specific stops end the questionnaire at that question; on-screen referral page, no account/visit/case, nothing stored or emailed, no charge. Red flag: patient finishes and is never told which answer flagged; a generic referral shows at submit; no ID or payment is requested; the submission is retained (prevents retry) and the provider sees the red-flag answers in red. Whether it also lands in the queue pre-marked with an editable rejection message is an open conflict (digests conflict #2). A hard-stopped encounter in the queue is a bug.
- **Yellow flag**: patient continues to payment; case shows yellow highlight and a clinician note. Multiple flags are all shown; highest severity drives the highlight.
- **Graying, not hiding.** Allergy- and pregnancy/lactation-ruled-out medications stay visible, disabled, with a short reason. Pregnancy is being relaxed for some (e.g. topical dermatologic) conditions — wait for the client's updated condition sheet (A7).
- **Eligibility order**: state, then age 18+, then sex (sex-specific conditions only), all on the website before account creation, clinical questions and payment. State = current physical location; a licence in a home state does not override. Block lists are configurable globally and per condition. Launch states (proposed, PRD): CT, FL, GA, NC, OH, PA, IL, MI, CO, WA — held separately from the 15-state async-restricted list. Updated state list pending from the client (A7).
- **No free-text patient-to-physician messaging.** Visit-specific only, no live chat; structured topic + sub-option; optional detail ≤300 chars; urgent selections go to a 911 screen. Messaging opens for 7 days from visit approval (O10: 7 days vs 7 weeks). Threads lock after a response (Messaging Ref) — the lock vs window vs "you may reply" conflict is open (digests conflict #1).
- **Physician Brief labels**: "Patient-reported condition" (never "Diagnosis"), "Treatment selected by patient" (never "Recommendation"); must include "Rules cannot assess".
- **Pharmacy note**: ≤210 characters, enforced at the field; never contains drug name, dosage or quantity.
- **No controlled substances** in any phase. No paediatric care. No insurance, video, prior authorisation, or "Ask AI" (on hold).
- **Clinical logic is configuration.** Conditions, categories, state blocks, flag criteria, medication lists and pharmacy notes are editable in admin without a deployment (Requirements Summary). Conflict: on 26-Oct Thinkitive said new hard-stop/red-flag logic needs a code change and Dr. Perez accepted it (KD 17); questions and new conditions stay client-configurable. Raise, don't resolve (digests conflict #9).
- **Exact wording.** Hard-stop text, rejection messages and clinical explanations are reproduced verbatim from the CIF / Rejection Response Library; "cure" never appears in copy.
- **Never infer a clinical rule.** If the CIF Library does not state it, ask Dr. Perez; do not carry rules across similar conditions.
- **Print**: referral page and AVS print cleanly as one legible document (no nav, buttons or background chrome).
- **Notifications carry no PHI.** SMS max 3 per patient per 24 h. Rejection SMS wording is open (O4): the Dev Spec fixes "We were unable to approve your request at this time. Log in to your portal for details and next steps."; the call was contradictory.

## Open Conflicts (Discovery)

> Do not build or test these as final. Full detail: `project-docs/client-documents/digests/00-index.md` (conflicts 1–15) and the 26-Oct MOM (O1–O11). Next review: 29-Oct-2026 call.

| Topic                  | Open question                                                               | Ref                   |
| ---------------------- | --------------------------------------------------------------------------- | --------------------- |
| Questionnaire location | Website or Patient Portal after account creation; where the card is entered | O1                    |
| Refill limit           | Does "twice a year" apply to acute repeats or chronic refills               | O2                    |
| Drop-off capture       | Follow up abandoned visits vs no data stored on hard stop                   | O3                    |
| Rejection SMS          | Names the rejection, or generic "log in for details"                        | O4                    |
| Identity method        | ID + selfie (call) vs ID only (Dev Spec, prototypes)                        | O5, conflict #5       |
| Two-condition visits   | Feasibility, cap (2 vs 3), reduced price                                    | O7, O8                |
| ID / card timing       | "Approved" = questionnaire pass (collect) vs provider approval (charge)     | O9                    |
| Messaging              | 7 days vs 7 weeks; thread lock vs window; customizable replies              | O10, O11, conflict #1 |
| Red-flag handling      | Referral at submit vs queue pre-marked "Ineligible"                         | conflict #2           |
| CIF flag classes       | Most CIF stops are unclassified; "soft flag"/"soft redirect" undefined      | conflict #3           |
| Condition count        | 44–52 depending on source; ED and Work Note have no CIF                     | conflict #4           |
| Controlled substances  | Pharmacy Toolkit lists lorazepam for Flight Anxiety                         | conflict #8           |
| PRD §12                | 6 scope items, 14 client questions, 7 technical/commercial unknowns         | PRD §12               |

## Jira / Project Management

- **Project Key**: [TBD]
- **Bug Workflow**: Open → In Progress → Ready for Testing → Done
- **Bug Status Mapping**: [optional]
- **Bug Reopened Status**: [optional]
- **Bug Severity Field**: [optional]
- **Bug Age SLA (days)**: [optional]
- **Release Field**: [optional — default fixVersions]
- **Timezone**: Asia/Kolkata
- **Sprint Duration**: [TBD]

## Release Notes

- **Project Manager**: Pranali Tanpure
- **Development Lead**: [TBD]
- **QA Lead**: Tushar Bhadane (QA Manager: Agam Mishra)
- **Design Lead**: Shubham Patil
- **Release Notes Folder**: [TBD]

## Scenario Runner

- Command: `/scenario-runner-agent <Google Sheet URL with #gid=> [tab]`
- Scenario workbook: [TBD] (one tab per module; Google Sheets only, read and written through the local `.gdrive-mcp` OAuth)
- Environment: QA only (site / patient / provider `.qa.ecurahealth.com`, see URLs & Environments) · timezone Asia/Kolkata · UI-only verdicts
- Helpers: `automation/scripts/scenario-runner/sheet.js` (sheet I/O, verified writes, approved step updates), `session.js` (role logins from `automation/.env`), `kit.js` (readiness, diagnosis, bounded retry, evidence), `results.js`, `steps.js`, `report.js`, `failed-json.js`
- Runner settings (`automation/.env`, optional): `RUNNER_READY_SELECTOR`, `RUNNER_LOADING_SELECTOR`, `RUNNER_APP_ERROR_TEXT`, `RUNNER_READY_TIMEOUT` (15000), `RUNNER_CHECK_TIMEOUT` (8000), `RUNNER_NAV_TIMEOUT` (30000), `RUNNER_MAX_RETRIES` (1 = one retry, 0 = none; hard cap 1), `RUNNER_TRACE` (off | on-failure)
- App notes (role accounts, readiness indicators, routes, quirks): `automation/scripts/scenario-runner/APP-NOTES.md`
- Step updates: written to the sheet's Steps cell only after explicit approval (`step-updates.json` in the run folder)
- Output for bug reporting: `outputs/scenario-runner-agent/<tab>-<date>/failed-scenarios.md` → give it to `/bug-report-agent` (Runner never writes to Jira)

## Agent System

- **Version**: SDET v4.1, with **66 agents** in 6 categories. The registry is `_sdet/agents/agent-manifest.yaml`.
- **Merged agents** (one command per agent; the old commands were removed, so run the destination agent in the mode shown. Outputs go to the destination agent's folder):

| Removed command                                                                                  | Use instead                                               |
| ------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| `/boundary-test-agent`, `/equivalence-agent`, `/decision-table-agent`, `/state-transition-agent` | `/test-scenario-agent` `[BVA]` / `[EP]` / `[DT]` / `[ST]` |
| `/stress-test-agent`, `/spike-test-agent`, `/soak-test-agent`                                    | `/load-test-agent` `[ST]` / `[SK]` / `[SO]`               |
| `/swagger-agent`                                                                                 | `/api-analysis-agent` `[SPEC]`                            |
| `/simple-bug-report-agent`                                                                       | `/bug-report-agent` `[QB]` (Quick Bug)                    |

## Current Phase

> Check the box for your current project phase. Agents use this to provide contextual guidance.

- [x] Discovery (MOM, User Stories, SRS) — PRD is the Discovery baseline (26 Oct 2026). The 26-Oct workflow-confirmation call changed several PRD/Visit Flow points (see Open Conflicts and `project-docs/ba-workflows/README.md`); PRD §12 and MOM O1–O11 pending client answers (next call 29-Oct-2026). Jira, environments and repos not yet recorded here
- [ ] Planning (Test Strategy, Risk Assessment)
- [ ] Test Design (Test Cases, Test Data)
- [ ] Automation (E2E Tests)
- [ ] Execution (Bug Reporting, Retesting, Release)
