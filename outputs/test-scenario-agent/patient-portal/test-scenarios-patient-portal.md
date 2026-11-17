# Test Scenarios — Patient Portal

**Agent:** Strategist (test-scenario-agent) · **Mode:** [FS] Feature Scenarios · **Scale:** Enterprise · **Date:** 2026-11-06
**Scope:** "Patient Portal" tab of *Deviation_Telemedicine Feature list -Erica* (11 sheet sections, 100 stories)
**Google Sheet:** https://docs.google.com/spreadsheets/d/1BIIMzz35yZv-DSY4zYb4KH1vLFELw5PfBEYcyx9Dy6E/edit (workbook "Patient Portal Test Scenario": 10 module tabs 01–10 + Summary + QA Dashboard, loaded 2026-11-06; template columns A–N + User Story in O)
**Status:** Draft. Not finalized; Scriptor (test-case-agent) will refuse it until `gsheet.js finalize` has run.

## 1. Executive Summary

| Metric | Value |
|---|---|
| Final scenarios | **758** (sheet check passed: User Story on every row, every AC cited with its parent story, unique IDs) |
| Scenario flow | Phase A initial 532 → Phase B added 257 → merged inside sections 23 → merged across sections 8 → **758** |
| Priority | P1 315 · P2 342 · P3 95 · P4 6 |
| Category | Positive 289 · Negative 151 · Edge Case 143 · Integration 90 · Security 56 · Permission 29 |
| Test layer | UI 506 · UI + API 230 · API 14 · DB 8 (every API Endpoint is blank, because no API contract exists yet) |
| Automation feasibility | Automatable 481 · Partially Automatable 254 · Manual 23 |
| Technique tags | EP 265 · EG 159 · DT 109 · UC 102 · ST 95 · BVA 65 · EX 16 · SY 4 · CE 4 |
| Stories | 100 in the sheet: 79 with AC, 13 Covered (Not Applicable), 8 New with no AC (scenarios from the story text, marked Open). **0 stories in scope without scenarios** |
| AC coverage | 240 AC sections: **229 Covered**, **11 Open** (clarification-only ACs, listed in §9) |
| Open Questions | 247 (OQ-s1-xx to OQ-s6-xx, kept per section in §10) |
| White-box | Not assessed. No source code or repo analysis exists yet |

**Inputs, in precedence order:**
1. Live User Stories sheet, AC column M, read 2026-11-06 (`input/pp-stories-ac.json`). This is the source of truth for AC wording, including the 2026-11-04 simplification.
2. `outputs/acceptance-criteria-agent/AC-patient-portal-2026-11-03.md` (G. Traceability evidence).
3. `project-context.md`.
4. User decisions of 2026-11-03: an unlicensed state is a hard stop; on a portal refund the provider decides; patient 2FA is mandatory; notes are backdated by up to 3 days.

**Not available:** SRS, repo analysis, API contract, DB schema, bug history. Consequences: the API Endpoint column is blank; "UI + API" rows mark server-enforced rules whose endpoint is TBD; Error Guessing (EG) relies on the generic checklist, with no defect history.
**Scope note:** EPIC-FUL-US-009 (mail-order pharmacy) is in the 2026-11-03 AC file but no longer in the live sheet, so it has no scenarios.

## 2. Module Inventory

| Module | Sheet section(s) | Stories | Covered | New, no AC | AC sections | Scenarios | P1 |
|---|---|---|---|---|---|---|---|
| WEB | Website Flow; Account Management | 12 | 2 | 0 | 31 | 56 | 11 |
| ELIG | Website Flow | 4 | 0 | 0 | 15 | 50 | 25 |
| REF | Website Flow; Condition Selection & Assessment; Visit Management | 4 | 0 | 0 | 15 | 44 | 22 |
| AUTH | Account Management | 7 | 0 | 0 | 21 | 52 | 33 |
| IDV | Identity Verification | 1 | 0 | 0 | 4 | 16 | 10 |
| FUL | Location & Pharmacy; Condition Selection & Assessment; Consent & Acknowledgments | 8 | 1 | 0 | 23 | 64 | 24 |
| INTAKE | Condition Selection & Assessment; Visit Management | 20 | 3 | 2 | 46 | 127 | 59 |
| RET | Condition Selection & Assessment | 4 | 0 | 2 | 5 | 18 | 7 |
| MED | Medication Management | 7 | 1 | 1 | 15 | 55 | 17 |
| MSG | Structured Messaging | 7 | 2 | 2 | 11 | 49 | 18 |
| PAY | Payment Processing | 6 | 1 | 0 | 12 | 61 | 32 |
| PORTAL | Visit Management | 13 | 2 | 0 | 29 | 111 | 34 |
| CLAR | Visit Management | 1 | 0 | 0 | 3 | 19 | 7 |
| NOTIF | Communication & Notifications | 6 | 1 | 1 | 10 | 36 | 16 |

Risk: P1 is assigned to legal hard stops (state, age, sex, licence), nothing-stored rules, auth and 2FA, horizontal access to another patient's records, PHI in SMS, email and URLs, charging (only on approval and eRx transmission), refunds, emergency and 911 routing, and prescription correctness.

## 3–7. Test Surface Maps, Shared Data and Dependency Map, Scenarios, Technique Design, Coverage Evaluation

Each part is kept per section (§ s1–s6 below), one Test Surface Map per story. The full scenario rows are in `scenarios-patient-portal.json` and the Google Sheet. Section phase flows:

| Section file | Sheet sections | Phase A | Phase B added | Merged in section | Final in section | OQs |
|---|---|---|---|---|---|---|
| s1 | Website Flow | 73 | 34 | 5 | 102 | 38 |
| s2 | Account Management · Identity Verification · Location & Pharmacy | 67 | 43 | 4 | 106 | 31 |
| s3 | Condition Selection & Assessment | 105 | 53 | 8 | 150 | 53 |
| s4 | Medication Management · Consent & Acknowledgments · Structured Messaging | 107 | 30 | 2 | 135 | 45 |
| s5 | Visit Management | 122 | 55 | 2 | 175 | 45 |
| s6 | Payment Processing · Communication & Notifications | 58 | 42 | 2 | 98 | 35 |
| **Total** | | **532** | **257** | **23** | **766 → 758 after the cross-section merge** | **247** |

**Whole-tab coverage roll-up (12 dimensions; black-box only):**

| # | Dimension | Result |
|---|---|---|
| 1 | Requirements & AC | 229 / 240 Covered · 11 Open (clarification-only) · 8 stories with no AC Open |
| 2 | Functional & rules | Every stated rule has ≥1 scenario (per-section tables) |
| 3 | Pos/Neg/Edge/Boundary | 289 / 151 / 143; boundaries only where the AC states a value (e.g. 18+, ED 30–65, 300 characters, 210 characters, 7 days, 72 h, 3 SMS per 24 h, work-note limits, 365-day labs) |
| 4 | API & service | 244 server-enforced rows (UI + API / API); contract-level checks Open until an API contract exists |
| 5 | Security & permission | 56 Security + 29 Permission: horizontal access by ID or link on every patient-owned record type, XSS in free text, PHI in URL/SMS/email, session and 2FA |
| 6 | Cross-portal/module | 90 Integration rows (Patient → Provider queue, case, eRx, payments, admin configuration); Unresolved dependency rows carry OQs |
| 7 | Data mapping & persistence | Nothing-stored on hard stop (DB), saved profile, allergies, pharmacy and card reuse, consent records |
| 8 | State & workflow | Visit state model (s5: 10 valid + 6 invalid transitions, clarification loop, 72 h expiry), eligibility, refill/recurrence limits, message thread window |
| 9 | Errors/recovery/concurrency | Double submit, back/refresh, session expiry, upload failure, card decline, and SMS cap per flow |
| 10 | Technique conditions | Derived per section (Technique Design tables); pairwise not used, no sampling claimed |
| 11 | Regression | Config-driven destinations (catalogue, restricted states, pricing, templates) |
| 12 | Surface map & traceability | Every scenario has a User Story; every in-scope story has ≥1 scenario; no orphans |
| — | Accessibility (Enterprise) | **Open**: no AC or NFR states accessibility criteria (OQ-s1-30, OQ-s3-52, OQ-s4-43, OQ-s5-41); no WCAG level was assumed |

## 8. Optimization Log (cross-section)

Inside-section merges are logged in each section. Cross-section merges are listed below; the survivor keeps every parent story and AC.

| Removed (pre-merge ID) | Survivor | Reason | Parents added to survivor |
|---|---|---|---|
| PORTAL submission email B1 (review hours) | TS-NOTIF-014 | Same email and the same time-of-day rule | EPIC-PORTAL-US-008 · AC-EPIC-PORTAL-US-008.4 |
| PORTAL submission email A2 (after hours) | TS-NOTIF-015 | Same | EPIC-PORTAL-US-008 · AC-EPIC-PORTAL-US-008.4 |
| PORTAL submission email A3 (closed day) | TS-NOTIF-016 | Same | EPIC-PORTAL-US-008 · AC-EPIC-PORTAL-US-008.4 |
| MED returning-patient pre-filled allergies and medications | TS-INTAKE-011 | Same screen and the same pre-fill behaviour | EPIC-MED-US-004 · AC-EPIC-MED-US-004.3 |
| FUL prescription has no print/download | TS-PORTAL-073 | Same prescription view and the same restriction | EPIC-FUL-US-004 · AC-EPIC-FUL-US-004.2 |
| REF another patient's In-Person Care Recommendation | TS-REF-017 | Same document and the same access check | EPIC-REF-US-004 · AC-EPIC-REF-US-004.1 |
| INTAKE another patient's note PDF | TS-INTAKE-113 | Same document and the same access check | EPIC-INTAKE-US-018 · AC-EPIC-INTAKE-US-018.1 |
| NOTIF another patient's prescription | TS-PORTAL-078 | Same resource and the same access check | EPIC-NOTIF-US-005 · AC-EPIC-NOTIF-US-005.2 |

**Kept as distinct**, even though titles were similar:
- Password rules on activation, reset and change-password (3 screens).
- ZIP in the profile vs the home address.
- Horizontal-access checks on different record types: visit, profile, questionnaire, clarification, pharmacy, cancel, AVS, consent, payment, refund, thread.
- Website vs portal referral print.
- Bridge-refill wording in the intake vs the AVS.
- Refill vs recurrence limits.
- Separate decision-table rules (B1/A2/A3 emails, urgency levels, monthly vs 6-month note limits, work vs school title, pay-recovery paths A/B).

After the merge, dimensions 1, 5 and 12 were re-checked: no AC or story lost coverage.

## 9. Final Coverage Audit (whole tab)

- **Covered:** 229 AC sections. The per-AC rows with scenario IDs are in each section's audit.
- **Not Applicable:** the 13 Covered stories (WEB-002, WEB-005, FUL-002, INTAKE-002/004/005, MED-001, MSG-008, MSG-014, PAY-006, PORTAL-002, PORTAL-005, NOTIF-004), each covered by its named parent story. Also EPIC-FUL-US-009, which is not in the live sheet.
- **Open: ACs with only clarification text (11):**

| AC | Blocking question |
|---|---|
| AC-EPIC-WEB-US-009.2 | New name for the refill option (s1) |
| AC-EPIC-AUTH-US-010.2 | Timeout warning and unsaved answers (s2) |
| AC-EPIC-AUTH-US-016.3 | Re-entry, wrong email, staff resend (s2) |
| AC-EPIC-RET-US-001.3 | OQ-s3-50 |
| AC-EPIC-INTAKE-US-020.2 | OQ-s3-47, OQ-s3-49 |
| AC-EPIC-MED-US-007.3 | When the add-on is offered (OQ-s4-45) |
| AC-EPIC-REF-US-002.3 | Referral reason text (s5) |
| AC-EPIC-PORTAL-US-007.2 | Prescription search/filter (s5) |
| AC-EPIC-INTAKE-US-018.3 | Note charge timing and fee (s5) |
| AC-EPIC-INTAKE-US-018.4 | Note reissue (s5) |
| AC-EPIC-PORTAL-US-013.2 | Unfinished-visit expiry (s5) |

- **Open: stories with no AC written (8):** RET-004, RET-005, INTAKE-021, INTAKE-023, MED-008, MSG-017, MSG-019, NOTIF-007. Their scenarios are derived from the story text, and every unstated rule has an OQ.
- **Open: other:**
  - Accessibility criteria (see §3–7).
  - Identity-verification status in the EPIC-PORTAL-US-001 story text (OQ-s5-05).
  - Unresolved dependency rows (e.g. 988 self-harm logging; whether a medication update sent by message syncs to the profile).
- **Conditional:** the 8 cancellation scenarios (EPIC-PORTAL-US-010) apply only if Discussion Point 54 allows cancelling a waiting visit.

Coverage is **not complete** while these Open items remain.

**Remaining risks:**
- No API contract, so server-side enforcement is only partly specified.
- No accessibility target.
- Pricing conflict: refill $49.99 vs $39.99, and the note add-on price.
- Restricted-state list update pending (A7).
- Message 7-day window vs thread locking conflict (project-context Open Conflicts).

## 10–11. Open Questions and Recommendations

Open Questions are listed in each section below (247 in total).

**Recommendations:**
1. Raise the 11 clarification-only ACs and the 8 no-AC stories with the client first. They are the only items keeping the AC dimension Open.
2. Get an accessibility target (e.g. a WCAG level) for the Patient Portal, then add the accessibility scenarios.
3. When repo or API analysis exists, fill in API Endpoint and re-run [CR] on the UI + API rows.
4. Run the P1 set (315) first in any smoke/regression plan. The horizontal-access and nothing-stored checks need API-level automation.
5. After review, finalize with `gsheet.js finalize`, then hand off to Scriptor.

---

## Website Flow (s1)

Scope: 16 sheet stories in section "Website Flow" — 14 with AC (46 AC sections), 2 Covered (EPIC-WEB-US-002 → EPIC-WEB-US-006 .3; EPIC-WEB-US-005 → EPIC-WEB-US-001 .3). AC wording: live sheet read 2026-11-06 (identical to AC-patient-portal-2026-11-03.md for this section). Evidence: AC file G. Traceability tables (Req Summary, PRD, MOMs 2026-10-26/10-29/11-02, Questions Sheet) + user decisions 2026-11-03 (unlicensed state = hard stop). No API contract, repo or DB schema exists: API Endpoint is blank on every row; "UI + API" rows mark server-enforced rules whose endpoint is TBD.

**Phase flow:** Phase A initial: 73 · Phase B added: 34 · merged: 5 · final: 102

**Counts** — Priority: {"P3":22,"P2":43,"P1":35,"P4":2} · Category: {"Positive":39,"Negative":23,"Edge Case":23,"Integration":12,"Security":4,"Permission":1} · Layer: {"UI":90,"UI + API":8,"DB":4} · Technique (multi-tag): {"EP":50,"EG":24,"UC":12,"ST":4,"DT":17,"SY":2,"BVA":6,"EX":2}

### Test Surface Maps

**EPIC-WEB-US-001 — Find my condition**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Entry question + search bar + chips | UI element | Not a condition-name list | UI | .1 | TS-WEB-001 |
| Search input | Field | Matches condition names; scope for meds/symptoms TBD; no stated length | UI | .1 | TS-WEB-002, TS-WEB-003, TS-WEB-005, TS-WEB-013 |
| Suggestion chips | Action | Chip → matching condition; chip list TBD | UI | .1 | TS-WEB-004 |
| Category tiles (7 named) | List | 6 vs 7 TBD | UI | .2 | TS-WEB-006, TS-WEB-007 |
| Browse all conditions | List | Flat list, name + short description | UI | .3 | TS-WEB-008, TS-WEB-009 |
| Admin condition catalogue | Shared entity | Change appears without release | UI/integration | .4 | TS-WEB-010, TS-WEB-011 |
| "Coming soon" label rule | Business rule | Not driven by absence of red/yellow flags | UI | .4 | TS-WEB-012 |

**EPIC-WEB-US-003 — Know the cost upfront**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Visit fee $39.99 + pay-on-approval + $0 if not approved | Business rule | On first screen, not only pricing/footer | UI | .1 | TS-WEB-014, TS-WEB-015 |
| Medication-cost statement | Content | Paid at pharmacy; wording TBD | UI | .2 | TS-WEB-016 |
| Configured visit price per condition | Shared entity | Same on condition/category/eligible screens; no tiers or return discount | UI/integration | .3 | TS-WEB-017, TS-WEB-018, TS-WEB-019 |

**EPIC-ELIG-US-001 — Complete the eligibility check**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Start visit → eligibility form | Action | Before any account | UI | .1 | TS-ELIG-001 |
| Contact fields (name, email, mobile) | Fields | Exact set/required/format TBD | UI | .1 | TS-ELIG-002, TS-ELIG-005, TS-ELIG-007, TS-ELIG-008, TS-ELIG-009 |
| Current state | Field (enum) | Physical location now; not home address | UI | .1/.2 | TS-ELIG-002, TS-ELIG-011 |
| Date of birth | Field (date) | Age derived; no yes/no 18 question | UI | .1 | TS-ELIG-004, TS-ELIG-006 |
| Sex assigned at birth | Field (enum) | Only for UTI, yeast, BV, ED | UI | .1 | TS-ELIG-003 |
| Evaluation order | Business rule | Before account, clinical questions, payment | UI/API | .2 | TS-ELIG-010, TS-ELIG-019 |
| Pass → account + eligible screen + state on visit | State/entity | — | UI/API/DB | .3 | TS-ELIG-012, TS-ELIG-015, TS-ELIG-016, TS-ELIG-018 |
| Stop → nothing stored, no email, referral page | Business rule | — | DB | .3 | TS-ELIG-013, TS-ELIG-014, TS-ELIG-017 |

**EPIC-ELIG-US-002 — Eligibility hard stops**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Restricted-state list (15 states) | Rule/config | Stop before clinical/payment | UI | .1 | TS-ELIG-020, TS-ELIG-021, TS-ELIG-022 |
| Per-condition state block | Rule/config | Stops that condition only | UI | .1 | TS-ELIG-023 |
| Home vs current state | Rule | Current wins | UI | .1 | TS-ELIG-024, TS-ELIG-011 |
| Unlicensed state | Rule | Hard stop (decision 2026-11-03) | UI | .1 | TS-ELIG-025 |
| Age < 18 from DOB + message | Rule (BVA) | 18 on the day passes | UI | .2 | TS-ELIG-026, TS-ELIG-027, TS-ELIG-028, TS-ELIG-029 |
| Sex fit for 4 conditions | Rule (DT) | — | UI | .3 | TS-ELIG-030, TS-ELIG-031, TS-ELIG-032 |
| Stop behaviour (no payment, no case, no queue) | Rule | Change-my-answer TBD | UI/DB | .4 | TS-ELIG-034, TS-ELIG-033, TS-ELIG-035, TS-ELIG-013 |
| Eligibility configuration (admin) | Shared config | No code release; new checks only | UI/API | .5 | TS-ELIG-036, TS-ELIG-037, TS-ELIG-038, TS-ELIG-039 |

**EPIC-ELIG-US-003 — Confirm state on return**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Current-state question each visit | Field | Recorded per visit | UI/API | .1 | TS-ELIG-040, TS-ELIG-041, TS-ELIG-024, TS-ELIG-042 |
| Stored DOB/sex reuse | Shared entity | Not re-asked | UI | .2 | TS-ELIG-043, TS-ELIG-044 |
| No re-entry of stored info | Rule | — | UI | .3 | TS-ELIG-045 |

**EPIC-WEB-US-008 — Footer and legal pages**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Footer links ×5 | Navigation | No empty anchors | UI | .1 | TS-WEB-020, TS-WEB-021 |
| Legal text pages | Content | Client text pending | UI | .2 | TS-WEB-022 |
| Contact page | Content | Details TBD | UI | .3 | TS-WEB-023 |

**EPIC-WEB-US-009 — Choose my visit type**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Get Treatment Now → 3 options | Action | New / Refill / Note | UI | .1 | TS-WEB-031, TS-WEB-032 |
| Refill option name | Content | Pending (A27) | — | .2 | Open — OQ-s1-19 |

**EPIC-REF-US-001 — See why I cannot be treated**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Referral page reason + care type + no charge | Content per stop | — | UI | .1 | TS-REF-001, TS-REF-002, TS-ELIG-022 |
| Nothing stored / no file / no email | Rule | — | DB | .2 | TS-ELIG-013, TS-REF-006, TS-REF-007 |
| Print stylesheet | Output | One legible page; no nav/buttons/background | UI | .3 | TS-REF-003, TS-REF-004 |
| Nearby care locations | Integration (TBD) | Source/denied location TBD | UI | .4 | TS-REF-005 |

**EPIC-WEB-US-010 — Learn how Ecura works**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| How it works steps | Content | 4 steps | UI | .1 | TS-WEB-024 |
| Comparison | Content | Urgent care + telemedicine | UI | .2 | TS-WEB-025 |
| FAQ | Action | Question → answer | UI | .3 | TS-WEB-026 |
| Copy rules ("cure", present tense, no Ask AI) | Rule | — | UI | .4 | TS-WEB-027, TS-WEB-028 |

**EPIC-WEB-US-011 — See physician credentials**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Profile (name, title, specialty, bio) | Content | From footer | UI | .1 | TS-WEB-029, TS-WEB-020 |
| Licence states + disclaimer | Shared config | No release; exact disclaimer | UI | .2 | TS-WEB-030, TS-ELIG-037 |

**EPIC-WEB-US-006 — View a condition page**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Open without account/intake/payment | Access rule | Live conditions only | UI | .1 | TS-WEB-035, TS-WEB-040, TS-WEB-013 |
| Page content + info icon | Content | Who-it-is-for source TBD | UI | .2 | TS-WEB-036 |
| Medication list (CIF), no controlled meds, ungated | Shared entity/rule | — | UI | .3 | TS-WEB-037, TS-WEB-038 |
| Start visit → eligibility for condition | Action | — | UI | .4 | TS-ELIG-001, TS-WEB-044 |
| Catalogue + CIF source | Shared entity | — | UI/integration | .5 | TS-WEB-039, TS-WEB-027 |

**EPIC-WEB-US-012 — View a category page**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Category page structure (2-level for Skin, Hair & Nails) | List | — | UI | .1 | TS-WEB-041, TS-WEB-007 |
| Configured names, no merging, no release | Shared entity | — | UI/integration | .2 | TS-WEB-042, TS-WEB-043 |

**EPIC-WEB-US-013 — Find bridge refills**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Refill section (HTN, HLD, Hypothyroidism) | List | From Get Treatment Now | UI | .1 | TS-WEB-032 |
| Bridge statement + exclusions (clonidine, PCSK9) | Rule/content | Before questionnaire; price/supply TBD | UI | .2 | TS-WEB-033, TS-WEB-034, TS-WEB-019 |

**EPIC-ELIG-US-006 — See I am eligible**

| Element | Type | Limits / Rule | Layer | AC | Covered By |
|---|---|---|---|---|---|
| Eligible confirmation + next steps + email instruction | Content | — | UI | .1/.2 | TS-ELIG-046, TS-ELIG-047 |
| Review time + outside-hours warning | Rule (time) | Hours TBD | UI | .3 | TS-ELIG-048, TS-ELIG-049 |
| Payment note | Rule | Nothing charged now | UI | .4 | TS-ELIG-050, TS-WEB-017 |

### Shared Data and Dependency rows

| # | Entity / field | Source | Destinations | Direction / timing | Status | Stories / AC | Covered By |
|---|---|---|---|---|---|---|---|
| D1 | Condition catalogue (categories, sub-categories, conditions, descriptions) | Admin & Configuration (CFG) | Home tiles, search, browse-all, category page, condition page | Admin → website, without release | Confirmed | WEB-US-001.4, WEB-US-012.2, WEB-US-006.5 | TS-WEB-010, TS-WEB-011, TS-WEB-042, TS-WEB-039, TS-WEB-009 |
| D2 | Visit price per condition | Admin price config | Condition, category, eligible screens | Admin → website | Confirmed | WEB-US-003.3, ELIG-US-006.4 | TS-WEB-017, TS-WEB-019 |
| D3 | Restricted-state list, per-condition blocks, licence states | Admin eligibility config | Eligibility check (new + returning) | Admin → website, new checks only | Confirmed | ELIG-US-002.5, ELIG-US-003.1 | TS-ELIG-036, TS-ELIG-037, TS-ELIG-038, TS-ELIG-039, TS-ELIG-023 |
| D4 | Physician licence states | Admin licence config | Physician Credentials page AND eligibility | Admin → website | Inferred (same name in both ACs — OQ-s1-34) | WEB-US-011.2, ELIG-US-002.5 | TS-ELIG-037, TS-WEB-030 |
| D5 | Medications per condition (CIF) | Admin medication config / CIF | Condition page medication list | Admin → website | Confirmed | WEB-US-006.3 | TS-WEB-037, TS-WEB-038 |
| D6 | Eligibility pass → account + visit (current state) | Website eligibility | Patient account, visit record, Patient Portal | One-way at pass | Confirmed | ELIG-US-001.3 | TS-ELIG-012, TS-ELIG-015, TS-ELIG-040 |
| D7 | Activation email (sign-in link + code) | Eligibility pass | Patient email inbox → account activation (s2) | Immediate on pass | Confirmed | ELIG-US-006.2 | TS-ELIG-047, TS-WEB-044 |
| D8 | Stored DOB / sex | Patient account | Return-visit eligibility | Account → new visit | Confirmed | ELIG-US-003.2 | TS-ELIG-043, TS-ELIG-044, TS-ELIG-045 |
| D9 | Hard stop → physician queue (must NOT flow) | Eligibility stop | Provider Portal queue | None (negative) | Confirmed | ELIG-US-002.4 | TS-ELIG-034 |
| D10 | Selected condition | Condition page | Eligibility form (sex question, blocks, price) | Page → form | Confirmed | WEB-US-006.4, ELIG-US-001.1 | TS-ELIG-001, TS-ELIG-003, TS-ELIG-023 |
| D11 | Nearby urgent-care locations | Unknown | Referral page | Unknown | Unresolved — OQ-s1-21 | REF-US-001.4 | No scenario asserts the relationship; TS-REF-005 records behaviour only |

### Category Applicability

Legend: ✓ applicable and covered · N/A reasons — a: public read-only content, no input · b: no API contract; server enforcement covered by UI + API rows · c: no state/workflow · d: unauthenticated public page (no role boundary) · e: no list/search · f: no cross-portal data.

| Story | Functional | Validation | Interruptions | States | Lists/Search | API | Security | Permission | Integration | Data integrity | UI messages | Accessibility |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| WEB-US-001 | ✓ | ✓ | N/A a | ✓ (catalogue live/removed) | ✓ | N/A b | ✓ | N/A d | ✓ | ✓ | ✓ | Open OQ-s1-30 |
| WEB-US-003 | ✓ | N/A a | N/A a | N/A c | N/A e | N/A b | N/A a | N/A d | ✓ | ✓ | ✓ | Open OQ-s1-30 |
| ELIG-US-001 | ✓ | ✓ | ✓ | ✓ | N/A e | ✓ (UI + API) | ✓ | N/A d | ✓ | ✓ | ✓ | Open OQ-s1-30 |
| ELIG-US-002 | ✓ | ✓ | ✓ | ✓ | N/A e | ✓ (UI + API) | ✓ | ✓ | ✓ | ✓ | ✓ | Open OQ-s1-30 |
| ELIG-US-003 | ✓ | N/A (no new input except state) | N/A c | ✓ | N/A e | N/A b | N/A (covered via e-bypass) | N/A (signed-in patient, own data) | ✓ | ✓ | ✓ | Open OQ-s1-30 |
| WEB-US-008 | ✓ | N/A a | N/A a | N/A c | N/A e | N/A b | N/A a | N/A d | N/A f | N/A a | ✓ | Open OQ-s1-30 |
| WEB-US-009 | ✓ | N/A a | N/A a | N/A c | ✓ | N/A b | N/A a | N/A d | N/A f | N/A a | ✓ | Open OQ-s1-30 |
| REF-US-001 | ✓ | N/A a | ✓ | N/A c | N/A e | N/A b | ✓ | N/A d | Open OQ-s1-21 | ✓ | ✓ | Open OQ-s1-30 |
| WEB-US-010 | ✓ | N/A a | N/A a | N/A c | ✓ (FAQ) | N/A b | N/A a | N/A d | N/A f | N/A a | ✓ | Open OQ-s1-30 |
| WEB-US-011 | ✓ | N/A a | N/A a | N/A c | N/A e | N/A b | N/A a | N/A d | ✓ | ✓ | ✓ | Open OQ-s1-30 |
| WEB-US-006 | ✓ | N/A a | N/A a | ✓ (live/non-live) | N/A e | N/A b | ✓ | N/A d | ✓ | ✓ | ✓ | Open OQ-s1-30 |
| WEB-US-012 | ✓ | N/A a | N/A a | N/A c | ✓ | N/A b | ✓ (via w-xss) | N/A d | ✓ | ✓ | ✓ | Open OQ-s1-30 |
| WEB-US-013 | ✓ | N/A a | N/A a | N/A c | ✓ | N/A b | N/A a | N/A d | N/A f | N/A a | ✓ | Open OQ-s1-30 |
| ELIG-US-006 | ✓ | N/A a | ✓ | ✓ (review hours) | N/A e | N/A b | N/A a | N/A d | ✓ | ✓ | ✓ | Open OQ-s1-30 |

### Technique Design

| Trait | Evidence | Technique | Conditions Derived | Scenarios |
|---|---|---|---|---|
| Hard stops driven by 5 independent conditions (restricted, per-condition block, unlicensed, under 18, sex misfit) | ELIG-US-002.1–.4 | DT | Collapsed table: R1 all pass → pass; R2 restricted → stop; R3 condition block → stop (that condition only); R4 unlicensed → stop; R5 <18 → stop; R6 sex misfit → stop; R7 ≥2 failing → single stop. Don't-care collapsing: any single Y → stop. | TS-ELIG-021, TS-ELIG-020, TS-ELIG-023, TS-ELIG-025, TS-ELIG-026, TS-ELIG-030, TS-ELIG-033, TS-ELIG-012 |
| Sex question shown per condition type; sex fit per condition | ELIG-US-001.1, ELIG-US-002.3 | DT + EP | 4 sex-specific × {fit, misfit} = 8 rules + non-specific class (question hidden) + other-option class | TS-ELIG-003, TS-ELIG-031, TS-ELIG-030, TS-ELIG-032 |
| Age from DOB (date range) | ELIG-US-002.2 | BVA (3-value) on EP | 18th birthday −1 day / on day / +1 day; interior 16; leap-day; ED band 29/30/65/66 (TBD) | TS-ELIG-026, TS-ELIG-027, TS-ELIG-029 |
| State field: valid vs invalid classes | ELIG-US-002.1 | EP | Valid: served+licensed; invalid: each of 15 restricted, unlicensed, condition-blocked; home≠current | TS-ELIG-021, TS-ELIG-020, TS-ELIG-025, TS-ELIG-023, TS-ELIG-024, TS-ELIG-011 |
| Structured-format input (email, mobile, DOB) | ELIG-US-001.1 | SY + EP | One valid per production; one per malformed form (missing @, missing domain, space, 7-digit, letters, impossible date, future date) | TS-ELIG-007, TS-ELIG-006 |
| Required fields | ELIG-US-001.1 | EP | One invalid class per empty field + whitespace-only | TS-ELIG-005 |
| Search input | WEB-US-001.1 | EP + EG | Match / no match / partial / case / whitespace / long / emoji / script | TS-WEB-002, TS-WEB-003, TS-WEB-005, TS-WEB-013 |
| Catalogue / config entities with live ↔ removed states | WEB-US-001.4, WEB-US-012.2, ELIG-US-002.5 | ST | Live → removed → restored; config add/remove applied to new checks | TS-WEB-011, TS-WEB-040, TS-ELIG-036 |
| Eligibility attempt states (form → pass/stop; stop → change answer) | ELIG-US-001.3, ELIG-US-002.4 | ST | Valid: form→eligible, form→referral; invalid: referral→(back)→eligible with same facts; eligible→refresh→duplicate | TS-ELIG-012, TS-ELIG-013, TS-ELIG-035, TS-ELIG-016 |
| Create action (account at pass) | ELIG-US-001.3 | EG (interruptions) | Double submit, refresh/back, abandon, duplicate email | TS-ELIG-015, TS-ELIG-016, TS-ELIG-017, TS-ELIG-018 |
| End-to-end visitor journeys | Section B workflow | UC | Main (eligible) + exception (stopped) paths | TS-WEB-044, TS-REF-008 |
| Review-hours time window | ELIG-US-006.3 | BVA + EP | inside / outside; close−1, close, close+1, open−1, open (values TBD) | TS-ELIG-048, TS-ELIG-049 |
| Copy rules over all pages | WEB-US-010.4 | EG + EX | Whole-word "cure" variants, false positives (secure); exploratory charter for present-tense claims | TS-WEB-027, TS-WEB-028 |
| Security of public inputs / PHI exposure | Enterprise scale; ELIG-US-001.3 nothing-stored | EG | Reflected XSS, injection, PHI in URL/analytics, server-side bypass | TS-WEB-013, TS-ELIG-009, TS-REF-006, TS-ELIG-019 |

### Combinatorial Reduction Log

| Area | Exhaustive | Strategy | Executed | Residual risk |
|---|---|---|---|---|
| Eligibility inputs: state class (4) × age class (4) × sex (fit/misfit/n-a) × condition type (sex-specific / general / ED) | 4×4×3×3 = 144 | Decision-table collapse (any failing condition → stop) — each rule once + one 2-failure combination | 8 DT rules + 1 multi-stop (TS-ELIG-033) | Interaction defects between two failing checks other than restricted+under-18 untested — **sampled** |
| Restricted states | 15 | All 15 enumerated in one scenario (no sampling) | 15 | None |
| Browsers / devices for print and pages | Unknown (support matrix not defined) | Sample Chrome/Safari/Edge/Firefox pending OQ-s1-31 | — | Browser-specific print defects — **sampled** |

### Coverage Evaluation

Black-box only (no source code — white-box not assessed).

| Dimension | Items | Covered | N/A | Open | Gaps found | Gaps fixed |
|---|---|---|---|---|---|---|
| 1 Requirements & AC | 46 AC | 45 | 0 | 1 | WEB-US-012.1.3, WEB-US-008.1.3 had only merged coverage | Survivors cite them |
| 2 Functional & rules | 38 rules | 38 | 0 | 0 | Visit-type options only partly checked | Enumerated in TS-WEB-031 |
| 3 Pos/Neg/Edge/Boundary | 39/23/23 | all ACs with inputs | — | — | DOB, email/mobile, required fields lacked negatives | Added TS-ELIG-006, TS-ELIG-007, TS-ELIG-005 |
| 4 API & service | 5 server-enforced rules | 5 (UI + API, endpoint TBD) | Contract-level checks N/A (no contract) | 0 | Hard stops UI-only | Added TS-ELIG-019, TS-ELIG-039 |
| 5 Security & permission | 6 | 6 | RBAC on public pages N/A | 0 | No XSS/PHI-in-URL/permission checks | Added TS-WEB-013, TS-ELIG-009, TS-REF-006, TS-ELIG-039 |
| 6 Cross-portal/module | 11 dependency rows | 10 | 0 | 1 (D11) | Queue isolation, licence-state sharing | Added TS-ELIG-034, TS-ELIG-037 |
| 7 Data mapping & persistence | 6 (D6–D8, nothing-stored, names) | 6 | 0 | 0 | Name characters, state per visit | Added TS-ELIG-008, TS-ELIG-040 |
| 8 State & workflow | 3 state models | 3 | 0 | 0 | Change-my-answer, catalogue removal | Added TS-ELIG-035, TS-WEB-011 |
| 9 Errors/recovery/concurrency | 6 interruptions | 6 | 0 | 0 | Double submit, refresh, abandon, mid-flow config | Added TS-ELIG-015, TS-ELIG-016, TS-ELIG-017, TS-ELIG-038 |
| 10 Technique conditions | 14 technique rows | 14 | 0 | 0 | Leap day, ED band boundaries | Added TS-ELIG-027, TS-ELIG-029 |
| 11 Regression | Config-driven destinations D1–D5 | 5 | 0 | 0 | — | — |
| 12 Surface map & traceability | 56 map rows | 55 | 0 | 1 (WEB-US-009 .2 name) | Rows without Covered By | Filled |

### Optimization Log

| Phase A item | Merged into | Reason |
|---|---|---|
| Referral page: nothing stored, no file, no email (REF-US-001.2) | TS-ELIG-013 | Same behaviour, data, layer (DB) and outcome as the eligibility "nothing stored on stop" scenario; parents REF-US-001.2 and ELIG-US-002.4 added to the survivor. |
| Footer Physician Credentials link opens the credentials page (WEB-US-008.1.3) | TS-WEB-020 | Same action (footer link opens its page) on the same page set; kept as an enumerated check in the survivor. |
| Selecting a condition on a category page opens its page (WEB-US-012.1.3) | TS-WEB-041 | Same page, role and layer; the selection is the last step of the category page scenario. |
| Returning patient age computed from stored DOB (ELIG-US-003.2.2) | TS-ELIG-043 | Identical preconditions and run; age-from-stored-DOB is an expected-result item of the survivor. |
| Prescription Refill opens bridge refill conditions (WEB-US-009.1.3) | TS-WEB-031 | Same action set on the same screen; each option is an enumerated check in the survivor (bridge list detail kept in w-refill-section). |

Not merged (looked similar, kept): TS-WEB-010 vs TS-WEB-042 (different entity and destination page); TS-ELIG-013 vs TS-ELIG-017 (stop vs no submit); TS-ELIG-020 vs TS-ELIG-041 (new visitor vs returning patient — different precondition and stored data); TS-ELIG-015 vs TS-ELIG-016 (different interruption).

### Final Coverage Audit

| AC | Status | Scenarios / reason |
|---|---|---|
| AC-EPIC-WEB-US-001.1 | Covered | TS-WEB-001, TS-WEB-002, TS-WEB-003, TS-WEB-004, TS-WEB-005, TS-WEB-013, TS-WEB-044 · clarification items tracked in OQ-s1-01 |
| AC-EPIC-WEB-US-001.2 | Covered | TS-WEB-006, TS-WEB-007 · clarification items tracked in OQ-s1-02 |
| AC-EPIC-WEB-US-001.3 | Covered | TS-WEB-008, TS-WEB-009 |
| AC-EPIC-WEB-US-001.4 | Covered | TS-WEB-009, TS-WEB-010, TS-WEB-011, TS-WEB-012 · clarification items tracked in OQ-s1-03 |
| AC-EPIC-WEB-US-003.1 | Covered | TS-WEB-014, TS-WEB-015 |
| AC-EPIC-WEB-US-003.2 | Covered | TS-WEB-016 · clarification items tracked in OQ-s1-04 |
| AC-EPIC-WEB-US-003.3 | Covered | TS-WEB-017, TS-WEB-018, TS-WEB-019 · clarification items tracked in OQ-s1-05 |
| AC-EPIC-ELIG-US-001.1 | Covered | TS-ELIG-001, TS-ELIG-002, TS-ELIG-003, TS-ELIG-004, TS-ELIG-005, TS-ELIG-006, TS-ELIG-007, TS-ELIG-008, TS-ELIG-009, TS-WEB-044 · clarification items tracked in OQ-s1-06 |
| AC-EPIC-ELIG-US-001.2 | Covered | TS-ELIG-010, TS-ELIG-011, TS-ELIG-017, TS-ELIG-019 |
| AC-EPIC-ELIG-US-001.3 | Covered | TS-ELIG-012, TS-ELIG-013, TS-ELIG-014, TS-ELIG-015, TS-ELIG-016, TS-ELIG-017, TS-ELIG-018, TS-ELIG-047, TS-REF-006, TS-WEB-044 · clarification items tracked in OQ-s1-08 |
| AC-EPIC-ELIG-US-002.1 | Covered | TS-ELIG-011, TS-ELIG-019, TS-ELIG-020, TS-ELIG-021, TS-ELIG-022, TS-ELIG-023, TS-ELIG-024, TS-ELIG-025, TS-ELIG-041, TS-REF-008 · clarification items tracked in OQ-s1-09 |
| AC-EPIC-ELIG-US-002.2 | Covered | TS-ELIG-006, TS-ELIG-019, TS-ELIG-026, TS-ELIG-027, TS-ELIG-028, TS-ELIG-029 · clarification items tracked in OQ-s1-10 |
| AC-EPIC-ELIG-US-002.3 | Covered | TS-ELIG-030, TS-ELIG-031, TS-ELIG-032 |
| AC-EPIC-ELIG-US-002.4 | Covered | TS-ELIG-013, TS-ELIG-019, TS-ELIG-020, TS-ELIG-033, TS-ELIG-034, TS-ELIG-035, TS-REF-008 · clarification items tracked in OQ-s1-12 |
| AC-EPIC-ELIG-US-002.5 | Covered | TS-ELIG-036, TS-ELIG-037, TS-ELIG-038, TS-ELIG-039 |
| AC-EPIC-ELIG-US-003.1 | Covered | TS-ELIG-011, TS-ELIG-024, TS-ELIG-040, TS-ELIG-041, TS-ELIG-042 · clarification items tracked in OQ-s1-15 |
| AC-EPIC-ELIG-US-003.2 | Covered | TS-ELIG-043, TS-ELIG-044 · clarification items tracked in OQ-s1-16 |
| AC-EPIC-ELIG-US-003.3 | Covered | TS-ELIG-045 |
| AC-EPIC-WEB-US-008.1 | Covered | TS-WEB-020, TS-WEB-021 |
| AC-EPIC-WEB-US-008.2 | Covered | TS-WEB-022 · clarification items tracked in OQ-s1-17 |
| AC-EPIC-WEB-US-008.3 | Covered | TS-WEB-023 · clarification items tracked in OQ-s1-18 |
| AC-EPIC-WEB-US-009.1 | Covered | TS-WEB-031, TS-WEB-032 |
| AC-EPIC-WEB-US-009.2 | Open | OQ-s1-19 (AC is only a naming clarification; no testable rule) |
| AC-EPIC-REF-US-001.1 | Covered | TS-ELIG-022, TS-REF-001, TS-REF-002, TS-REF-008 · clarification items tracked in OQ-s1-20 |
| AC-EPIC-REF-US-001.2 | Covered | TS-ELIG-013, TS-REF-006, TS-REF-007, TS-REF-008 |
| AC-EPIC-REF-US-001.3 | Covered | TS-REF-003, TS-REF-004, TS-REF-008 |
| AC-EPIC-REF-US-001.4 | Covered | TS-REF-005 · clarification items tracked in OQ-s1-21 |
| AC-EPIC-WEB-US-010.1 | Covered | TS-WEB-024 · clarification items tracked in OQ-s1-22 |
| AC-EPIC-WEB-US-010.2 | Covered | TS-WEB-025 · clarification items tracked in OQ-s1-23 |
| AC-EPIC-WEB-US-010.3 | Covered | TS-WEB-026 · clarification items tracked in OQ-s1-24 |
| AC-EPIC-WEB-US-010.4 | Covered | TS-WEB-027, TS-WEB-028 |
| AC-EPIC-WEB-US-011.1 | Covered | TS-WEB-029 |
| AC-EPIC-WEB-US-011.2 | Covered | TS-ELIG-037, TS-WEB-030 · clarification items tracked in OQ-s1-25 |
| AC-EPIC-WEB-US-006.1 | Covered | TS-WEB-013, TS-WEB-035, TS-WEB-040 |
| AC-EPIC-WEB-US-006.2 | Covered | TS-WEB-036, TS-WEB-044 · clarification items tracked in OQ-s1-26 |
| AC-EPIC-WEB-US-006.3 | Covered | TS-WEB-037, TS-WEB-038 |
| AC-EPIC-WEB-US-006.4 | Covered | TS-ELIG-001, TS-WEB-044 |
| AC-EPIC-WEB-US-006.5 | Covered | TS-WEB-027, TS-WEB-039 |
| AC-EPIC-WEB-US-012.1 | Covered | TS-WEB-007, TS-WEB-013, TS-WEB-041, TS-REF-008 |
| AC-EPIC-WEB-US-012.2 | Covered | TS-WEB-042, TS-WEB-043 · clarification items tracked in OQ-s1-27 |
| AC-EPIC-WEB-US-013.1 | Covered | TS-WEB-032 |
| AC-EPIC-WEB-US-013.2 | Covered | TS-WEB-019, TS-WEB-033, TS-WEB-034 · clarification items tracked in OQ-s1-05 |
| AC-EPIC-ELIG-US-006.1 | Covered | TS-ELIG-012, TS-ELIG-016, TS-ELIG-046, TS-WEB-044 |
| AC-EPIC-ELIG-US-006.2 | Covered | TS-ELIG-015, TS-ELIG-046, TS-ELIG-047, TS-WEB-044 |
| AC-EPIC-ELIG-US-006.3 | Covered | TS-ELIG-048, TS-ELIG-049 · clarification items tracked in OQ-s1-28 |
| AC-EPIC-ELIG-US-006.4 | Covered | TS-WEB-017, TS-ELIG-050 · clarification items tracked in OQ-s1-29 |

Covered stories (no AC, no scenarios): EPIC-WEB-US-002 — Not Applicable, covered by EPIC-WEB-US-006 (AC .3: TS-WEB-037, TS-WEB-038); EPIC-WEB-US-005 — Not Applicable, covered by EPIC-WEB-US-001 (AC .3: TS-WEB-008).

Totals: 45 Covered · 1 Open · 0 Not Applicable (of 46 AC). Covered ACs that still hold [Needs Clarification] items carry the OQ id; their scenarios assert only the stated rule.

### Open Questions

| ID | AC | Question | Blocks / affects |
|---|---|---|---|
| OQ-s1-01 | AC-EPIC-WEB-US-001.1 | Does search match medication names and symptoms? Partial/case-insensitive matching? Which chips are shown? | TS-WEB-003, TS-WEB-005, TS-WEB-004 |
| OQ-s1-02 | AC-EPIC-WEB-US-001.2 | 6 or 7 category tiles (Musculoskeletal & Joints hidden "being finalised")? | TS-WEB-006 |
| OQ-s1-03 | AC-EPIC-WEB-US-001.4 | Final live condition list and count (45 / 50 / 51)? | TS-WEB-009 |
| OQ-s1-04 | AC-EPIC-WEB-US-003.2 | Exact medication-cost wording. | TS-WEB-016 |
| OQ-s1-05 | AC-EPIC-WEB-US-003.3, AC-EPIC-WEB-US-013.2 | Refill visit price ($49.99 vs $39.99), note add-on price, bridge supply length (30/60/90), whether exclusions show per condition or on the section. | TS-WEB-019, TS-WEB-034 |
| OQ-s1-06 | AC-EPIC-ELIG-US-001.1 | Exact contact fields, which are required, format rules (email, US mobile), max lengths and error text. | TS-ELIG-002, TS-ELIG-005, TS-ELIG-007, TS-ELIG-008 |
| OQ-s1-07 | AC-EPIC-ELIG-US-001.1 | DOB validation: oldest accepted DOB, input format/picker, error text. (new) | TS-ELIG-006 |
| OQ-s1-08 | AC-EPIC-ELIG-US-001.3 | Is an under-18 DOB stored (MOM 2026-11-02 O4)? Conflicts with "nothing stored on stop". | TS-ELIG-014 |
| OQ-s1-09 | AC-EPIC-ELIG-US-002.1 | Updated restricted-state list from Dr. Perez (A7). | TS-ELIG-020 |
| OQ-s1-10 | AC-EPIC-ELIG-US-002.2 | Condition-specific age bands (ED 30–65): exist? checked from DOB at eligibility? | TS-ELIG-029 |
| OQ-s1-11 | AC-EPIC-ELIG-US-002.3 | Sex-to-condition fit mapping (UTI/yeast/BV = female, ED = male) and handling of options other than female/male. (new) | TS-ELIG-030, TS-ELIG-031, TS-ELIG-032 |
| OQ-s1-12 | AC-EPIC-ELIG-US-002.4 | Is "Change my answer" allowed after a categorical stop? | TS-ELIG-035 |
| OQ-s1-13 | AC-EPIC-ELIG-US-002.4 | Which reason is shown when several checks fail at once? (new) | TS-ELIG-033 |
| OQ-s1-14 | AC-EPIC-ELIG-US-002.5 | Is a config change applied to a form already open (rule set at load vs at submit)? (new) | TS-ELIG-038 |
| OQ-s1-15 | AC-EPIC-ELIG-US-003.1 | What is stored when an existing patient is stopped on a return visit? | TS-ELIG-042 |
| OQ-s1-16 | AC-EPIC-ELIG-US-003.2 | Returning patient whose sex was never asked choosing a sex-specific condition. | TS-ELIG-044 |
| OQ-s1-17 | AC-EPIC-WEB-US-008.2 | Legal text from Dr. Perez's lawyers (A20); entity "Ecura Health LLC" vs "PLLC". | TS-WEB-022 |
| OQ-s1-18 | AC-EPIC-WEB-US-008.3 | Which practice contact details are shown? | TS-WEB-023 |
| OQ-s1-19 | AC-EPIC-WEB-US-009.2 | New name for "Prescription Refill" (A27). | None (AC Open) |
| OQ-s1-20 | AC-EPIC-REF-US-001.1 | Care recommended for eligibility stops: primary care + ≥2 urgent cares (call 10-29) vs no automatic urgent-care referral (QS R33). | TS-REF-001 |
| OQ-s1-21 | AC-EPIC-REF-US-001.4 | Source of nearby urgent-care locations; behaviour when location access is denied (MOM 11-02 O10). | TS-REF-005 |
| OQ-s1-22 | AC-EPIC-WEB-US-010.1 | Intake time 1–3 vs 3–5 minutes; "no account needed" copy vs account created at eligibility. | TS-WEB-024 |
| OQ-s1-23 | AC-EPIC-WEB-US-010.2 | Client approval of comparison figures. | TS-WEB-025 |
| OQ-s1-24 | AC-EPIC-WEB-US-010.3 | Client approval of FAQ, review-hours and states wording. | TS-WEB-026 |
| OQ-s1-25 | AC-EPIC-WEB-US-011.2 | Are licence numbers, NPI, expiry dates, launch-state badges shown? | TS-WEB-030 |
| OQ-s1-26 | AC-EPIC-WEB-US-006.2 | Source of "who it is for" text (CIF scope) and review-time wording. | TS-WEB-036 |
| OQ-s1-27 | AC-EPIC-WEB-US-012.2 | Final sub-category list per category; does a category index page exist? | TS-WEB-042 |
| OQ-s1-28 | AC-EPIC-ELIG-US-006.3 | Review-time wording and review hours (needed for BVA). | TS-ELIG-048, TS-ELIG-049 |
| OQ-s1-29 | AC-EPIC-ELIG-US-006.4 | Where the card is captured (MOM 11-02 O3); does the fee shown change by visit type? | TS-ELIG-050 |
| OQ-s1-30 | All s1 stories | No accessibility criteria stated (WCAG level, keyboard, screen-reader) for website and eligibility form — accessibility scenarios not written. (new) | None |
| OQ-s1-31 | AC-EPIC-REF-US-001.3 | Supported browsers/devices (print, pages). (new) | TS-REF-003 |
| OQ-s1-32 | AC-EPIC-WEB-US-001.1, AC-EPIC-WEB-US-006.1 | No-results text for search; page shown for non-live/unknown condition links. (new) | TS-WEB-003, TS-WEB-040, TS-WEB-011 |
| OQ-s1-33 | AC-EPIC-ELIG-US-001.3 | Eligibility with an email that already has an account: sign-in prompt, error, or new visit on existing account? (new) | TS-ELIG-018, TS-ELIG-016 |
| OQ-s1-34 | AC-EPIC-WEB-US-011.2, AC-EPIC-ELIG-US-002.5 | Do the credentials page and eligibility read the same licence-state configuration? (new — D4 Inferred) | TS-ELIG-037 |
| OQ-s1-35 | AC-EPIC-WEB-US-010.4 | List of services not yet offered (for the present-tense copy rule). (new) | TS-WEB-028 |
| OQ-s1-36 | AC-EPIC-ELIG-US-002.2 | Leap-day birthday: 18 on 28 Feb or 1 Mar in non-leap years? (new) | TS-ELIG-027 |
| OQ-s1-37 | AC-EPIC-ELIG-US-001.1 | Does the state list include DC and US territories? (new) | TS-ELIG-021 |
| OQ-s1-38 | AC-EPIC-WEB-US-012.2 | Display of a category/sub-category with no live conditions. (new) | TS-WEB-043 |


---

## s2 — Account Management · Identity Verification · Location & Pharmacy Management

Source of truth: live sheet AC column (read 2026-11-06, `input/pp-stories-ac.json`); evidence refs from `AC-patient-portal-2026-11-03.md` G tables. User decision 2026-11-03: patient 2FA is mandatory. EPIC-FUL-US-009 (mail order) is not in the sheet and is out of scope. EPIC-FUL-US-002 is Covered (by EPIC-FUL-US-001).
No API contract, repo or DB evidence exists, so API Endpoint is blank everywhere. "UI + API" rows assert server-side enforcement against an endpoint still TBD.

**Phase A initial: 67 · Phase B added: 43 · merged: 4 · final: 106**

Stories in scope: 14 with AC (AUTH-005, 006, 007, 010, 014, 015, 016; WEB-004; IDV-001; FUL-001, 003, 004, 008) + 1 Covered (FUL-002). 41 AC sections.

### Test Surface Maps

**EPIC-AUTH-US-005 — Sign in and sign out**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Email, Password, Forgot password link | Fields/link | Shown on sign-in | UI | .1.1 | TS-AUTH-001 |
| Redirect to requested page / home | Rule | Deep link kept | UI | .1.2 | TS-AUTH-001, 202 |
| Generic credential error | Message | "Email or password is incorrect.", no field hint | UI+API | .1.3 | TS-AUTH-003, 204, 206, 214 |
| Not-activated message | Message/state | Pending activation | UI | .1.4 | TS-AUTH-005 |
| Lockout | Count/time | 5 attempts → 15 min | UI+API | .2 | TS-AUTH-007, 208 |
| 2FA | State/rule | Mandatory, no opt-out | UI+API | .3 | TS-AUTH-001, 209, 210, 211 |
| Log out, session end | Action/state | Back/URL → sign-in | UI+API | .4 | TS-AUTH-012, 213 |

**EPIC-AUTH-US-006 — Password reset**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Forgot-password email field | Field | Same confirmation either way | UI | .1 | TS-AUTH-015, 216 |
| Reset email | Notification | Only if the account exists | Integration | .1.3 | TS-AUTH-015, 216 |
| New/confirm password | Fields | WEB-004 rule; mismatch text | UI | .2 | TS-AUTH-017, 218, 219 |
| Link validity | Time/state | 60 min, single use | UI+API | .3 | TS-AUTH-020, 221, 222 |

**EPIC-AUTH-US-007 — Manage my profile**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| 6 profile fields displayed | View | Name, DOB, sex, address, mobile, email | UI | .1.1 | TS-AUTH-023 |
| Address, mobile edit | Fields | ZIP 5 digits; "Enter a valid US address." | UI | .1.2 | TS-AUTH-024, 225, 226, 235, 236 |
| Email change | Field/flow | Code to new email; unique | UI+API | .2 | TS-AUTH-027, 228, 229 |
| Name/DOB change → re-verify ID | Rule | Physician approval blocked until Verified | UI+API | .3 | TS-AUTH-030, 231, 232 |
| Audit trail | Persistence | Old, new, user, time | API/DB | .4 | TS-AUTH-033 |
| Record ownership | AuthZ | Own record only | UI+API | .1 (implied by auth) | TS-AUTH-034 |

**EPIC-AUTH-US-010 — Idle timeout**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Idle timer | Time | 2 h | UI+API | .1.1 | TS-AUTH-037, 239 |
| Return to page after sign-in | Rule | Same page | UI | .1.3 | TS-AUTH-038 |
| Warning / extend / unsaved answers | Rule | Not specified | — | .2 | Open — OQ-s2-25 |

**EPIC-AUTH-US-014 — Change Password**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Change password in Sign-in & security | Action | WEB-004 rule; mismatch text | UI | .1 | TS-AUTH-040, 241, 242 |
| Current password / 2FA / other sessions | Rule | Not specified | — | .1.4 | OQ-s2-11 |
| Forgotten current password → reset | Flow | AUTH-006 | UI | .2 | TS-AUTH-017 |

**EPIC-WEB-US-004 — Activate my account**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Activation email (link + 6-digit code) | Notification | After account creation | Integration | .1 | TS-WEB-045 |
| Code field | Field | 6 digits; wrong-code text; 5 tries → 15 min lock | UI+API | .2 | TS-WEB-046–206 |
| Password + confirm, show/hide | Fields | ≥8, capital, number, symbol; mismatch text | UI | .3 | TS-WEB-051, 208, 209 |
| Account status → Active; questionnaire opens | State | Pending → Active | UI+API | .4 | TS-WEB-054, 211, 212 |

**EPIC-AUTH-US-015 — Create my account**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Hard-stop gate | Rule | All pass → account; any stop → nothing | UI+API/DB | .1 | TS-AUTH-043, 244, 245 |
| Carried-over contact fields + DOB | Shared data | Not asked again | UI | .2.1–.2.2 | TS-AUTH-023, 246 |
| Unique email | Rule | Duplicate text | UI+API | .2.3 | TS-AUTH-047 |
| Home address timing | Rule | Conflict | — | .2.4 | OQ-s2-24 |
| Records: patient, account (Pending), Draft visit + state | DB | Created on submit | DB | .3 | TS-AUTH-043, 248, TS-WEB-054 |

**EPIC-AUTH-US-016 — Resend activation code**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Resend code | Action/time | Enabled at 30 s | UI | .1 | TS-AUTH-049, 250, 252 |
| Code expiry | Time | 24 h; expired text + Resend | UI+API | .2 | TS-AUTH-051, 252 |
| Re-entry / wrong email / staff resend | Flow | Not specified | — | .3 | Open — OQ-s2-26 |

**EPIC-IDV-US-001 — Verify my identity**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Step placement | Rule | After screening pass; never for referred | UI | .1.1 | TS-IDV-001, 205 |
| ID front, ID back, selfie | Files | All mandatory; camera or upload; retake/delete | UI | .1.2, .2.2, .2.3 | TS-IDV-001–204 |
| Law statement | Content | Fixed text | UI | .2.1 | TS-IDV-006 |
| File type/size | Files | Conflicting sources | UI+API | .2.5 | TS-IDV-007, 208, 216 (partial) + OQ-s2-15 |
| Identity status | State | Pending → Verified / Doesn't match | UI+API | .3 | TS-IDV-009, 210, 211 |
| ID retention, no delete, reuse | Persistence | Skip step while valid | UI+API | .4 | TS-IDV-012, 213, 214, 215 |

**EPIC-FUL-US-001 — Find a pharmacy**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Nearby list + map (ScriptSure) | Integration/list | Name, address, distance; no partner filter | Integration | .1 | TS-FUL-001, 202 |
| Geolocation denied → home address | Rule | Fallback | UI | .2 | TS-FUL-003 |
| Search by name / ZIP / address | Field | Refresh list + map; no-result text | UI | .3 | TS-FUL-004, 205, 206 |
| One pharmacy per visit | Rule | Required; on case + Rx | UI+API | .4 | TS-FUL-007, 208 |

**EPIC-FUL-US-003 — Preferred pharmacy**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| "Save as my preferred pharmacy" | Checkbox | Stored on patient record | UI | .1 | TS-FUL-009 |
| Preselect on later visit | Rule | Keep or change | UI | .2 | TS-FUL-010, 211 |
| Account > Pharmacy | View/edit | Does not change a submitted visit | UI | .3 | TS-FUL-012, 213 |

**EPIC-FUL-US-004 — Change pharmacy**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Change option while Rx not sent | State/action | Replaces on case; logged | UI+API | .1 | TS-FUL-013, 214, 218, 219 |
| After Rx sent | State | Option hidden; transfer guidance; "Change pharmacy" message; no print | UI | .2 | TS-FUL-015, 216, 217 |

**EPIC-FUL-US-008 — Home address**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Timing | Rule | Not before portal; before card | UI | .1 | TS-FUL-019, 221 |
| Street, apt (opt), city, state, ZIP | Fields | Street/city/ZIP required; ZIP 5 digits | UI | .2 | TS-FUL-021, 223, 224, 225 |
| Not used for eligibility; pharmacy fallback | Rule | Current state decides | UI+API | .3 | TS-FUL-003, 226 |

### Shared Data and Dependency rows
| Entity/field | Source | Destinations | Direction/timing | Status | Stories/AC | Covered By |
|---|---|---|---|---|---|---|
| Legal name, email, mobile | Website eligibility form | Account, Profile, Provider case | One-way at account creation | Confirmed | AUTH-015.2, AUTH-007.1 | TS-AUTH-023, 246 |
| Date of birth | Eligibility form | Patient record, Profile, eligibility age check | One-way; DOB edit triggers re-verification | Confirmed | AUTH-015.2, AUTH-007.3 | TS-AUTH-023, 231 |
| Current state | Eligibility form | Draft visit record | At creation | Confirmed | AUTH-015.3 | TS-AUTH-043 |
| Login email | Account | Sign-in, reset, profile change | Email change by code → sign-in uses new email | Confirmed | AUTH-007.2, AUTH-005.1 | TS-AUTH-027 |
| Account status | System | Sign-in gate, activation | Pending activation → Active | Confirmed | AUTH-015.3, WEB-004.4, AUTH-005.1 | TS-AUTH-005, 243, TS-WEB-054, 211 |
| Activation email/code | System | Patient inbox | On creation / resend | Confirmed | WEB-004.1, AUTH-016 | TS-WEB-045, TS-AUTH-050 |
| Home address | Visit address step / Profile | Patient record, Profile, pharmacy fallback | Two-way edit (visit step and Profile write the same record) | Inferred (same record named in .2.3 and AUTH-007.1) | FUL-008.2/.3, AUTH-007.1 | TS-AUTH-024, TS-FUL-003, 225 |
| Home address vs eligibility | — | Not used for the hard stop | — | Confirmed | FUL-008.3 | TS-FUL-025 |
| ID images | Patient ID step | Physician case; patient record (pharmacy verification) | Patient → Provider | Confirmed | IDV-001.3/.4 | TS-IDV-009, 213, 214, 215 |
| Identity status | Physician | Approve/Rx gate; patient re-upload request | Provider → Patient | Confirmed | IDV-001.3 | TS-IDV-010, 211 |
| ID re-verification flag | Profile name/DOB edit | Next visit ID step; Physician gate | Patient → next visit | Confirmed | AUTH-007.3 | TS-AUTH-030, 231, 232 |
| Preferred pharmacy | Pharmacy step / Account | Patient record; next visit preselect | One-way into later visits; not into submitted visits | Confirmed | FUL-003 | TS-FUL-009–213 |
| Visit pharmacy | Pharmacy step / change | Physician case, prescription (ScriptSure) | Patient → Provider until Rx sent | Confirmed | FUL-001.4, FUL-004.1 | TS-FUL-008, 214, 218 |
| Pharmacy change activity | Patient change | Visit activity log | On change | Confirmed | FUL-004.1 | TS-FUL-014 |
| "Change pharmacy" message | Patient | Physician message center (MSG) | Patient → Provider; no auto-reply | Confirmed | FUL-004.2 | TS-FUL-016 |
| Profile audit entries | Profile changes | Audit trail (Admin RPT) | On save | Confirmed | AUTH-007.4 | TS-AUTH-033 |
| Pharmacy directory | ScriptSure | Pharmacy step list/map | Read | Confirmed (source); failure behaviour Unresolved | FUL-001.1 | TS-FUL-001; OQ-s2-30 |
| Pharmacy state vs patient state | — | Physician flag / block | — | Unresolved | FUL-001.4 | OQ-s2-21 (no scenario asserts it) |

### Category Applicability
| Story | Functional | Validation | Flow interruption | State | List/search | API | Security | Permission | Integration | Data integrity | Messages | A11y |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| AUTH-005 | ✓ | ✓ | N/A (no create) | ✓ lockout/2FA/session | N/A (no list) | ✓ server gate | ✓ | N/A (own session only; no role choices) | N/A | N/A | ✓ | OQ-s2-29 |
| AUTH-006 | ✓ | ✓ | ✓ used/tampered link | ✓ link state | N/A | ✓ | ✓ enumeration | N/A (pre-auth) | ✓ email | N/A | ✓ | OQ-s2-29 |
| AUTH-007 | ✓ | ✓ | ✓ leave unsaved | ✓ re-verify flag | N/A | ✓ | ✓ XSS | ✓ IDOR | ✓ Provider, audit | ✓ audit | ✓ | OQ-s2-29 |
| AUTH-010 | ✓ | N/A (no input) | ✓ timeout | ✓ | N/A | ✓ | ✓ | N/A | N/A | Open (unsaved answers) | N/A | N/A |
| AUTH-014 | ✓ | ✓ | N/A beyond mismatch | ✓ | N/A | N/A (no contract) | Open (re-auth) | N/A | N/A | N/A | ✓ | OQ-s2-29 |
| WEB-004 | ✓ | ✓ code + password | ✓ double submit, reuse | ✓ Pending→Active | N/A | ✓ | ✓ brute force, cross-account | N/A | ✓ email, intake | ✓ | ✓ | OQ-s2-29 |
| AUTH-015 | ✓ | ✓ duplicate email | ✓ double submit | ✓ Draft visit | N/A | ✓ server gate | ✓ | N/A (pre-auth) | ✓ ELIG | ✓ nothing stored | ✓ | — |
| AUTH-016 | ✓ | N/A | ✓ expired → resend | ✓ | N/A | N/A | Open (resend limit) | N/A | ✓ email | N/A | ✓ | — |
| IDV-001 | ✓ | ✓ files | ✓ network drop | ✓ identity status | N/A | ✓ | ✓ file access | ✓ other patient, no delete | ✓ Provider | ✓ retention | ✓ | OQ-s2-29 |
| FUL-001 | ✓ | ✓ search | N/A | N/A | ✓ list/map/search | N/A (ScriptSure contract unknown) | ✓ XSS | N/A | ✓ ScriptSure, case, Rx | ✓ one per visit | ✓ | OQ-s2-29 |
| FUL-003 | ✓ | N/A | N/A | N/A | N/A | N/A | N/A (no free text) | N/A | ✓ | ✓ submitted visit unchanged | N/A | — |
| FUL-004 | ✓ | N/A | ✓ concurrent Rx send | ✓ Rx sent | N/A | ✓ | N/A | ✓ IDOR | ✓ case, MSG | ✓ | ✓ | — |
| FUL-008 | ✓ | ✓ | N/A | N/A | N/A | N/A | N/A (covered by TS-AUTH-035 on the same field) | N/A | ✓ Profile, ELIG | ✓ | ✓ | OQ-s2-29 |

### Technique Design
| Trait | Evidence | Technique | Conditions Derived | Scenarios |
|---|---|---|---|---|
| Password rule (length + 3 classes) on 3 screens | WEB-004.3.2, AUTH-006.2.2, AUTH-014.1.2 | EP + BVA | len 7/8/9; no capital; no number; no symbol; empty; mismatch | TS-WEB-052/209, TS-AUTH-018/219, 241/242 |
| Failed-attempt lockouts | AUTH-005.2, WEB-004.2.4 | BVA + ST | attempts 4/5; time 14/15 min; locked → correct refused | TS-AUTH-007, 208, TS-WEB-049 |
| Time windows | AUTH-006.3 (60 min), AUTH-010.1 (2 h), AUTH-016.1 (30 s), AUTH-016.2 (24 h) | BVA | 59/61 min; 1:59/2:00 h; 29/30 s; 23:59/24:01 h | TS-AUTH-020, 237, 249, 251 |
| 6-digit code format | WEB-004.2 | SY + BVA | 5/6/7 digits; letters; empty; padded | TS-WEB-047, 204 |
| ZIP 5 digits | AUTH-007.1, FUL-008.2 | EP + BVA | 4/5/6 digits; letters; empty | TS-AUTH-025, TS-FUL-021 |
| Required ID items | IDV-001.2.3 | DT (collapsed: any missing → block) | none; front; front+back; back+selfie; all | TS-IDV-001, 204 |
| Identity status | IDV-001.3 | ST | Pending→Verified; Pending→Doesn't match→Pending; approve while Pending (invalid) | TS-IDV-009, 210, 211 |
| Account status | AUTH-015.3, WEB-004.4, AUTH-005.1.4 | ST | Pending→Active; sign-in while Pending (invalid); re-activate when Active (invalid) | TS-AUTH-005, 243, TS-WEB-054, 211 |
| Session | AUTH-005.3/.4, AUTH-010 | ST + EG | password-only → portal (invalid); signed out → portal (invalid); timed out → portal (invalid) | TS-AUTH-010, 212, 213, 239 |
| Re-verification trigger | AUTH-007.3 | DT | name changed; DOB changed; neither | TS-AUTH-030, 231, 232 |
| Hard-stop gate for account creation | AUTH-015.1 | DT | all pass; state stop; age stop; sex stop; UI bypass | TS-AUTH-043, 244, 245 |
| Home vs current state | FUL-008.3, ELIG-002.1.4 | DT | home restricted + current served → pass | TS-FUL-025 (the inverse is owned by s1 ELIG) |
| Pharmacy change by Rx state | FUL-004 | ST | Rx not sent → change; Rx sent → no change, message; race | TS-FUL-014, 215, 216, 218 |
| Pharmacy search | FUL-001.3 | EP | name; ZIP; address; no result; injection text | TS-FUL-004, 205, 206 |
| Upload type/size | IDV-001.2.5 | EP + BVA | JPG; PNG; 9.9/10.0/10.1 MB; renamed exe; 0 byte | TS-IDV-007, 208 |
| Auth journeys | AUTH-005/006/015, WEB-004 | UC | main + alternate (expired code → resend; forgot → reset) | TS-AUTH-001, 217, 252, TS-WEB-054 |
| Enumeration, IDOR, XSS, token tamper, double submit | Error-guessing checklist | EG | per field / record | TS-AUTH-004, 214, 216, 222, 234, 235, 248, TS-WEB-050, 212, TS-IDV-014, 215, TS-FUL-006, 219 |

### Combinatorial Reduction Log
| Area | Strategy | Reason | Residual risk |
|---|---|---|---|
| Hard-stop types for "nothing created" (TS-AUTH-044) | One scenario with 3 enumerated stops (state, age, sex) | Same action, same expected effect; the stop logic itself is owned by s1 ELIG | A stop type that creates a record only in combination with another (e.g. age + sex) is not tested here — **sampled** |
| ID-missing combinations (TS-IDV-004) | 4 of 7 missing-item combinations | DT collapses to "any missing → block"; front-only, two-of-three and none are representative | Untested: back only, selfie only, front+selfie — **sampled** |
| Password partitions | Same 7 values on all 3 screens | One shared rule (AC cross-references) | Max length and Unicode not tested (OQ-s2-01) |

### Coverage Evaluation
| # | Dimension | Items | Covered | N/A | Open | Gaps found | Gaps fixed |
|---|---|---|---|---|---|---|---|
| 1 | Requirements & AC | 41 AC | 39 | 0 | 2 (AUTH-010.2, AUTH-016.3) | 6 (014.2, 008.3 fallback, 007.4 audit, 004.1 eligible screen, 015.3 records, 001.2) | 6 |
| 2 | Functional & rules | 52 rules | 47 | 0 | 5 | 4 | 4 |
| 3 | Pos/Neg/Edge/Boundary | 13 fields/limits | 13 | 0 | 0 (max length → OQ) | 5 (BVA on time windows, code format) | 5 |
| 4 | API & service | 14 server-enforced rules | 14 (endpoint TBD) | 0 | 0 | 6 | 6 |
| 5 | Security & permission | 17 boundaries | 17 | 0 | 0 | 8 (enumeration, IDOR ×4, token, XSS ×3) | 8 |
| 6 | Cross-portal/module | 9 flows to Provider/MSG/ELIG/RPT | 9 | 0 | 0 | 2 | 2 |
| 7 | Data mapping & persistence | 18 dependency rows | 16 | 0 | 2 Unresolved (pharmacy state; ScriptSure failure) | 3 | 3 |
| 8 | State & workflow | 5 state models | 5 | 0 | 0 | 3 invalid transitions | 3 |
| 9 | Errors/recovery/concurrency | 7 | 6 | 0 | 1 (ScriptSure down — OQ-s2-30) | 4 | 4 |
| 10 | Technique conditions | 17 trait rows | 17 (2 sampled) | 0 | 0 | — | — |
| 11 | Regression | 3 shared fields (password rule, ZIP rule, address record) | 3 | 0 | 0 | — | — |
| 12 | Surface map & traceability | 66 map rows | 62 | 0 | 4 (OQ-linked) | 2 | 2 |

Accessibility (Enterprise): no AC or NFR in this section states criteria. Logged as OQ-s2-29, with no scenarios invented.

### Optimization Log
| Merged candidate | Into (survivor) | Reason | Parents kept |
|---|---|---|---|
| "Forgotten current password uses reset" (AUTH-014.2) | TS-AUTH-017 | Same flow, data and outcome as the AUTH-006 reset | AUTH-006.2, AUTH-014.2 |
| "Pharmacy fallback uses home address" (FUL-008.3.2) | TS-FUL-003 | Identical behaviour asserted from the FUL-001 side | FUL-001.2, FUL-008.3 |
| "Search by ZIP", "Search by address" | TS-FUL-004 | Valid EP classes of one field, same outcome; kept as enumerated sub-steps | FUL-001.3 |

No merge crosses a role, portal, layer, state or failure mode. Dimensions 1, 7 and 12 were re-checked after merging, with no loss.

### Final Coverage Audit
| AC | Status | Scenarios / reason |
|---|---|---|
| AC-EPIC-AUTH-US-005.1 | Covered | TS-AUTH-001, 202, 203, 204, 205, 206, 214, 238 |
| AC-EPIC-AUTH-US-005.2 | Covered | TS-AUTH-007, 208 |
| AC-EPIC-AUTH-US-005.3 | Covered | TS-AUTH-001, 209, 210, 211 |
| AC-EPIC-AUTH-US-005.4 | Covered | TS-AUTH-012, 213 |
| AC-EPIC-AUTH-US-006.1 | Covered | TS-AUTH-015, 216 |
| AC-EPIC-AUTH-US-006.2 | Covered | TS-AUTH-017, 218, 219 |
| AC-EPIC-AUTH-US-006.3 | Covered | TS-AUTH-020, 221, 222 |
| AC-EPIC-AUTH-US-007.1 | Covered | TS-AUTH-023, 224, 225, 226, 232, 234, 235, 236, TS-FUL-024 |
| AC-EPIC-AUTH-US-007.2 | Covered | TS-AUTH-027, 228, 229 |
| AC-EPIC-AUTH-US-007.3 | Covered | TS-AUTH-030, 231, 232 (under-18 DOB → OQ-s2-10) |
| AC-EPIC-AUTH-US-007.4 | Covered | TS-AUTH-033 |
| AC-EPIC-AUTH-US-010.1 | Covered | TS-AUTH-037, 238, 239 |
| AC-EPIC-AUTH-US-010.2 | **Open** | Only [Needs Clarification] content — OQ-s2-25 |
| AC-EPIC-AUTH-US-014.1 | Covered | TS-AUTH-011, 240, 241, 242 |
| AC-EPIC-AUTH-US-014.2 | Covered | TS-AUTH-017 |
| AC-EPIC-WEB-US-004.1 | Covered | TS-AUTH-005, TS-WEB-045 |
| AC-EPIC-WEB-US-004.2 | Covered | TS-WEB-046, 203, 204, 205, 206, 211 |
| AC-EPIC-WEB-US-004.3 | Covered | TS-WEB-051, 208, 209 |
| AC-EPIC-WEB-US-004.4 | Covered | TS-WEB-054, 211, 212 |
| AC-EPIC-AUTH-US-015.1 | Covered | TS-AUTH-043, 244, 245 |
| AC-EPIC-AUTH-US-015.2 | Covered | TS-AUTH-023, 246, 247 (address timing → OQ-s2-24) |
| AC-EPIC-AUTH-US-015.3 | Covered | TS-AUTH-043, 248, TS-WEB-054 |
| AC-EPIC-AUTH-US-016.1 | Covered | TS-AUTH-049, 250, 252 |
| AC-EPIC-AUTH-US-016.2 | Covered | TS-AUTH-051, 252 |
| AC-EPIC-AUTH-US-016.3 | **Open** | Only [Needs Clarification] content — OQ-s2-26 |
| AC-EPIC-IDV-US-001.1 | Covered | TS-IDV-001, 204, 205 (work-note visit → OQ-s2-27) |
| AC-EPIC-IDV-US-001.2 | Covered | TS-IDV-001, 202, 203, 204, 206, 207, 208, 214, 215, 216 |
| AC-EPIC-IDV-US-001.3 | Covered | TS-AUTH-030, TS-IDV-009, 210, 211 |
| AC-EPIC-IDV-US-001.4 | Covered | TS-AUTH-030, 231, 232, TS-IDV-012, 213, 214, 215 (period → OQ-s2-18) |
| AC-EPIC-FUL-US-001.1 | Covered | TS-FUL-001, 202 |
| AC-EPIC-FUL-US-001.2 | Covered | TS-FUL-003 (no-address case → OQ-s2-20) |
| AC-EPIC-FUL-US-001.3 | Covered | TS-FUL-004, 205, 206 |
| AC-EPIC-FUL-US-001.4 | Covered | TS-FUL-007, 208, 211 (state flag → OQ-s2-21) |
| AC-EPIC-FUL-US-003.1 | Covered | TS-FUL-009 |
| AC-EPIC-FUL-US-003.2 | Covered | TS-FUL-010, 211 |
| AC-EPIC-FUL-US-003.3 | Covered | TS-FUL-012, 213 |
| AC-EPIC-FUL-US-004.1 | Covered | TS-FUL-013, 214, 218, 219 |
| AC-EPIC-FUL-US-004.2 | Covered | TS-FUL-015, 216, 217, 218 |
| AC-EPIC-FUL-US-008.1 | Covered | TS-FUL-019, 221 |
| AC-EPIC-FUL-US-008.2 | Covered | TS-AUTH-023, TS-FUL-021, 223, 224, 225 |
| AC-EPIC-FUL-US-008.3 | Covered | TS-FUL-003, 226 (returning patients → OQ-s2-24) |
| EPIC-FUL-US-002 (Covered story) | Not Applicable | Covered by EPIC-FUL-US-001 (no AC in the sheet) |
| EPIC-FUL-US-009 | Not Applicable | Not in the live sheet (present only in the 2026-11-03 AC file) |

Totals: 39 Covered · 2 Open · 2 Not Applicable (stories). Coverage is **not** complete while the 2 Open ACs and the OQs below remain.
Cross-section ACs also cited here: AC-EPIC-ELIG-US-001.1, .3; AC-EPIC-ELIG-US-002.1; AC-EPIC-ELIG-US-006.1 (owned by s1), and story EPIC-REF-US-002 (owned by s5).

### Open Questions
| ID | AC | Question | Blocks |
|---|---|---|---|
| OQ-s2-01 | AUTH-006.2, AUTH-014.1, WEB-004.3 | Maximum password length and allowed characters (spaces, Unicode)? Password rules are SRS-only; confirm with Dr. Perez. | Upper-bound BVA |
| OQ-s2-02 | AUTH-005.1 | Validation behaviour/text for empty email or password; sign-in message texts are SRS-only. | TS-AUTH-006 exact text |
| OQ-s2-03 | AUTH-005.3, WEB-004.3/.4 | 2FA method (SMS/email/app), whether it is set up at activation, wrong-code text, code expiry/attempt limits. | TS-AUTH-001, 209, TS-WEB-054 detail; 2FA BVA |
| OQ-s2-04 | WEB-004.1 | What may the activation email contain (condition name or other PHI)? | TS-WEB-045 content check |
| OQ-s2-05 | AUTH-006.1 | Exact forgot-password confirmation text. | TS-AUTH-015/216 text |
| OQ-s2-06 | AUTH-006.3 | Message for a used or invalid link; does a new reset request invalidate the earlier link? 60-min validity is SRS-only. | TS-AUTH-021, 222 |
| OQ-s2-07 | AUTH-007.1, FUL-008.2 | Allowed characters in address fields; is a separate message shown for a missing street or city? ZIP rule is SRS-only. | TS-AUTH-026, TS-FUL-023 |
| OQ-s2-08 | AUTH-007.1 | Can sex at birth be edited? Do profile changes apply to an open visit? | Profile scenarios for sex/open visit |
| OQ-s2-09 | AUTH-007.2 | Email-change code: expiry, attempt limit, wrong-code text. | BVA on email-change code |
| OQ-s2-10 | AUTH-007.3 | DOB edit giving under 18: what happens? Does the edit update the stored eligibility? Do only name and DOB trigger re-verification? | TS-AUTH-032; under-18 scenario |
| OQ-s2-11 | AUTH-014.1 | Current password or 2FA required before change? Other sessions ended? Is reusing the current password allowed? | Change-password security scenarios |
| OQ-s2-12 | AUTH-015.2, AUTH-007.2 | Is the duplicate-email check case-insensitive and whitespace-trimmed? | Duplicate-email EG |
| OQ-s2-13 | WEB-004.2/.4 | Message for a malformed code; behaviour when the activation link or code is reused after the account is Active. | TS-WEB-048, 211 |
| OQ-s2-14 | AUTH-016.1 | Does a resent code invalidate the earlier one? Resend limit? Does a resend clear the 15-min code lock? | Resend security scenarios |
| OQ-s2-15 | IDV-001.2 | Accepted file types (HEIC, PDF?) and ID types; confirm 10 MB; messages for refused or failed uploads. | TS-IDV-007, 208, 216 |
| OQ-s2-16 | IDV-001.2 | Is ID back required (29-Oct call: front + selfie only)? | TS-IDV-004 rules |
| OQ-s2-17 | IDV-001.2 | Compliance review of "Federal telemedicine law requires…" text. | TS-IDV-006 text |
| OQ-s2-18 | IDV-001.4 | Re-verification period: 2 years (Dev Spec) or 12 months (SRS)? | BVA on period |
| OQ-s2-19 | FUL-001.1 | Search radius and sort order. | Radius BVA, sort scenario |
| OQ-s2-20 | FUL-001.2 | First-visit patient who denies location before the address step: what is the fallback? | Fallback scenario |
| OQ-s2-21 | FUL-001.4 | Is a pharmacy in another state flagged or blocked? | Pharmacy-state DT |
| OQ-s2-22 | FUL-003.1/.2 | Saved as preferred when unticked? Does choosing another pharmacy on a later visit change the preferred one? | TS-FUL-009, 211 |
| OQ-s2-23 | FUL-004.1 | Self-service change or patient request? Which wins when a change races the Rx send? Can the pharmacy change on rejected, referred or cancelled visits? | TS-FUL-014, 218 |
| OQ-s2-24 | FUL-008.1/.3, AUTH-015.2 | Where does the address step sit ("after verified")? Do returning patients skip or confirm it? Address at account creation (SRS) or before payment (29-Oct)? | TS-FUL-019; returning-patient scenario |
| OQ-s2-25 | AUTH-010.2 | Warning before timeout or option to extend? Are unfinished visit answers kept on timeout? | AC .2 entirely (Open) |
| OQ-s2-26 | AUTH-016.3 | How does a patient re-reach the code screen? How is a wrong email corrected? Can Staff resend? | AC .3 entirely (Open) |
| OQ-s2-27 | IDV-001.1 | Does a standalone work or school note visit need ID + selfie? Verification method may change (A32). | Work-note ID scenario |
| OQ-s2-28 | AUTH-005.2 | Does the failed-attempt counter reset on success? Is an unknown email locked? Does a password reset end the lockout? | Lockout EG scenarios |
| OQ-s2-29 | All (Enterprise) | Accessibility target (WCAG level, keyboard, screen reader) for sign-in, activation, ID capture, address and pharmacy forms. No AC or NFR states it. | Accessibility scenarios |
| OQ-s2-30 | FUL-001.1 | Behaviour when ScriptSure search fails or is slow. | Error/recovery scenario |
| OQ-s2-31 | AUTH-010.1 | Does activity in another tab keep the session alive? | Multi-tab timeout EG |


---

## Condition Selection & Assessment (s3)

Source: live User Stories sheet, Patient Portal tab, AC column (read 2026-11-06) + `AC-patient-portal-2026-11-03.md` traceability. 25 stories: 18 with AC (55 AC sections), 3 Covered (INTAKE-002, INTAKE-004, INTAKE-005), 4 New without AC (RET-004, RET-005, INTAKE-023, INTAKE-021).

**Phase A initial: 105 · Phase B added: 53 · merged: 8 · final: 150** (INTAKE 113 · RET 18 · FUL 9 · REF 10)

No API contract, repo analysis or DB schema exists: API Endpoint is blank everywhere; "UI + API" marks server-enforced rules whose endpoint is TBD.

### Test Surface Maps

**EPIC-INTAKE-US-001 — Condition-specific questionnaire**

| Element                                          | Type          | Limits / Rule                                    | Layer  | Evidence | Covered By              |
| ------------------------------------------------ | ------------- | ------------------------------------------------ | ------ | -------- | ----------------------- |
| Questionnaire per condition (CIF)                | Rule          | Loads after hard stops + activation; matches CIF | UI     | .1       | TS-INTAKE-001, 402, 404 |
| Conditional (branch) questions                   | Rule          | Shown only on trigger answer                     | UI     | .1.3     | TS-INTAKE-003           |
| Option-select answers / free text where CIF says | Field         | single/multi per CIF; free-text limits TBD       | UI     | .2.1     | TS-INTAKE-005, 414      |
| Required question                                | Rule          | Cannot continue unanswered                       | UI     | .2.3     | TS-INTAKE-006           |
| Progress bar + step count                        | UI            | per condition                                    | UI     | .2.2     | TS-INTAKE-007           |
| Hidden flags                                     | Rule          | no disclosure mid-form                           | UI     | .3.1     | TS-INTAKE-008, 409      |
| Answers + flags stored for Physician             | Shared entity | red/yellow highlight                             | UI+API | .3.2     | TS-INTAKE-010           |
| Returning-patient allergy/med review             | Field         | pre-filled, CIF wording                          | UI     | .4.1     | TS-INTAKE-011, 412      |
| Visit ownership                                  | Permission    | own visit only                                   | UI+API | .1/.2    | TS-INTAKE-013           |
| URL/PHI hygiene, interruptions, phone viewport   | NFR (EG)      | —                                                | UI     | .1/.2    | TS-INTAKE-015, 416, 417 |

**EPIC-INTAKE-US-003 — Emergency screen** (all conditional on OQ-s3-08)

| Element                                  | Type          | Rule                         | Layer  | Evidence | Covered By         |
| ---------------------------------------- | ------------- | ---------------------------- | ------ | -------- | ------------------ |
| Emergency-level trigger                  | Rule          | only emergency-level answers | UI     | .1.2     | TS-INTAKE-018, 419 |
| Call 911 action                          | Action        | tel:911 on phone             | UI     | .2.1     | TS-INTAKE-020      |
| No continue                              | State         | terminal                     | UI+API | .2.2     | TS-INTAKE-021      |
| No charge / no later steps               | Rule          | —                            | UI+API | .3.1     | TS-INTAKE-022      |
| Trigger + disposition for Physician only | Shared entity | hidden from patient          | UI+API | .3.2     | TS-INTAKE-023      |

**EPIC-INTAKE-US-013 — Submit questionnaire**

| Element                                | Type          | Rule                                   | Layer  | Evidence     | Covered By              |
| -------------------------------------- | ------------- | -------------------------------------- | ------ | ------------ | ----------------------- |
| Screening on submit                    | Rule (DT)     | red → referral; yellow/none → continue | UI+API | .1.1, .2, .3 | TS-INTAKE-024, 425, 426 |
| Answers locked after submit            | State         | read-only                              | UI+API | .1.2         | TS-INTAKE-027           |
| Submit interruptions                   | Flow          | double submit, failure, session expiry | UI     | .1.1, .1.3   | TS-INTAKE-028, 429, 430 |
| Declined visit stays for Physician, $0 | Shared entity | —                                      | UI+API | .2.2         | TS-REF-016              |

**EPIC-INTAKE-US-019 — After-hours notice**

| Element                            | Type   | Rule                       | Layer | Evidence | Covered By                   |
| ---------------------------------- | ------ | -------------------------- | ----- | -------- | ---------------------------- |
| Notice outside hours / none inside | Rule   | review hours from settings | UI    | .1       | TS-INTAKE-031, 432, 433, 436 |
| Continue after notice              | Flow   | —                          | UI    | .2       | TS-INTAKE-034                |
| Review-hours setting               | Config | no code change             | UI    | .3.1     | TS-INTAKE-035                |

**EPIC-INTAKE-US-006 / -021 — Refill medication & exclusions**

| Element                                 | Type          | Rule                          | Layer  | Evidence           | Covered By         |
| --------------------------------------- | ------------- | ----------------------------- | ------ | ------------------ | ------------------ |
| Refill conditions                       | Rule (EP)     | HTN, HLD, hypothyroid only    | UI     | 006.1.1            | TS-INTAKE-037      |
| Exclusions shown first                  | Rule          | clonidine; PCSK9; thyroid TBD | UI     | 006.1.2; 021 story | TS-INTAKE-038, 439 |
| Diagnosis confirmation                  | Field         | Yes / No (No TBD)             | UI     | 006.2              | TS-INTAKE-040, 441 |
| Medication → dose → frequency dropdowns | Field (DT)    | dose depends on med           | UI     | 006.3.1            | TS-INTAKE-042, 444 |
| Excluded meds not selectable            | Rule          | UI + server                   | UI+API | 006.3.2            | TS-INTAKE-043, 445 |
| Selection shown to Physician            | Shared entity | —                             | UI+API | 006.3.3            | TS-INTAKE-046      |

**EPIC-INTAKE-US-007 — Label photos**

| Element                             | Type           | Rule            | Layer  | Evidence | Covered By         |
| ----------------------------------- | -------------- | --------------- | ------ | -------- | ------------------ |
| 3 guided slots + required content   | Field          | 3               | UI     | .1       | TS-INTAKE-047      |
| Camera/upload/preview/retake/delete | Action / State | —               | UI     | .2.1     | TS-INTAKE-048, 450 |
| File rules                          | Field          | TBD (OQ-s3-21)  | UI+API | .2.2     | TS-INTAKE-051      |
| Required to continue                | Rule (BVA)     | 3 of 3          | UI     | .3.1     | TS-INTAKE-049      |
| Shown to Physician                  | Shared entity  | with medication | UI+API | .3.2     | TS-INTAKE-052      |
| Photo access control (PHI on label) | Security       | owner only      | UI+API | .1.2     | TS-INTAKE-053      |

**EPIC-INTAKE-US-008 — Readings & labs**

| Element                        | Type                | Rule                         | Layer  | Evidence   | Covered By                   |
| ------------------------------ | ------------------- | ---------------------------- | ------ | ---------- | ---------------------------- |
| Two BP readings + date/time    | Field (BVA)         | ≥1 min apart; ranges TBD     | UI     | .1.1, .1.4 | TS-INTAKE-054, 455, 456, 457 |
| Location + calibration         | Field (DT)          | calibration for home monitor | UI     | .1.3       | TS-INTAKE-058                |
| Labs per condition             | Field (EP)          | HTN / HLD / thyroid sets     | UI     | .2.1–.2.3  | TS-INTAKE-059, 460, 461      |
| Labs not done do not stop      | Rule                | —                            | UI     | .2.4       | TS-INTAKE-062                |
| Overdue-lab flag for Physician | Shared entity (BVA) | 12 months                    | UI+API | .3.1       | TS-INTAKE-063                |

**EPIC-INTAKE-US-014 / -015 / -016 — Continuous use, symptoms, bridge terms**

| Element                                   | Type       | Rule                             | Layer  | Evidence | Covered By              |
| ----------------------------------------- | ---------- | -------------------------------- | ------ | -------- | ----------------------- |
| Current use / last prescribed / days left | Field      | 3 options; future date TBD       | UI     | 014.1    | TS-INTAKE-064, 466      |
| HTN-only "ran out" question               | Rule (DT)  | HTN only                         | UI     | 014.1.3  | TS-INTAKE-065           |
| Stopped / old fill → red flag             | Rule (BVA) | thresholds TBD                   | UI     | 014.2    | TS-INTAKE-067, 468      |
| Symptom lists per condition               | Field      | 7 / 5 / 14 + pregnancy           | UI     | 015.1    | TS-INTAKE-069, 470, 471 |
| Refer vs review handling                  | Rule (DT)  | refer → referral; review → flag  | UI+API | 015.2    | TS-INTAKE-072, 473      |
| Adherence, thyroid timing, dose change    | Field (DT) | thyroid only; Yes → old/new dose | UI     | 016.1    | TS-INTAKE-074, 475, 476 |
| New meds / supplements / allergies        | Field      | free text                        | UI+API | 016.1.3  | TS-INTAKE-077, 478      |
| Supply choice                             | Field      | options TBD                      | UI     | 016.2    | TS-INTAKE-079           |
| Bridge statements                         | Rule (DT)  | all ticked                       | UI     | 016.3    | TS-INTAKE-080, 481      |

**EPIC-RET-US-001 — Refill limit**

| Element                              | Type       | Rule               | Layer  | Evidence | Covered By                     |
| ------------------------------------ | ---------- | ------------------ | ------ | -------- | ------------------------------ |
| Approved refills count per condition | Rule (BVA) | <2 opens; 2 blocks | UI+API | .1       | TS-RET-001, 402, 403, 404, 407 |
| Limit message, no charge             | Rule       | —                  | UI+API | .2       | TS-RET-005, 406                |
| System vs Physician limit            | Rule       | TBD                | —      | .3       | Open (OQ-s3-50)                |

**EPIC-RET-US-003 / -004 / -005 — Recurrence & return**

| Element                                | Type         | Rule               | Layer  | Evidence  | Covered By           |
| -------------------------------------- | ------------ | ------------------ | ------ | --------- | -------------------- |
| Recurrence threshold per condition     | Config (BVA) | values TBD         | UI+API | 003.1     | TS-RET-008, 409, 410 |
| Redirect explanation, no charge        | Rule         | not a system error | UI+API | 003.2     | TS-RET-011, 412      |
| Resubmit-declined visit not counted    | Rule (DT)    | story only         | UI+API | 005 story | TS-RET-013, 414, 415 |
| Short return questionnaire / look-back | Rule (BVA)   | story only         | UI     | 004 story | TS-RET-016, 417, 418 |

**EPIC-FUL-US-007 — Condition photos**

| Element                                         | Type          | Rule         | Layer  | Evidence   | Covered By           |
| ----------------------------------------------- | ------------- | ------------ | ------ | ---------- | -------------------- |
| Photo step only when "clinical photos required" | Config (DT)   | —            | UI     | .1.1       | TS-FUL-026, 409      |
| Slots/labels/instructions from CIF              | Field         | per CIF      | UI     | .1.2, .3.1 | TS-FUL-027           |
| Never shown after referral                      | State         | —            | UI+API | .2.1       | TS-FUL-028           |
| Capture/upload; file rules; required            | Field (BVA)   | all required | UI+API | .3         | TS-FUL-029, 405, 406 |
| Photos to Physician; access control             | Shared entity | —            | UI+API | .4.1       | TS-FUL-032, 408      |

**EPIC-REF-US-003 — Referral at submit**

| Element                           | Type          | Rule               | Layer  | Evidence   | Covered By           |
| --------------------------------- | ------------- | ------------------ | ------ | ---------- | -------------------- |
| Immediate display; no later steps | State         | —                  | UI+API | .1         | TS-REF-009, 402      |
| 8 content elements; same layout   | Content       | —                  | UI     | .2.1, .2.2 | TS-REF-011, 404, 410 |
| Trigger never named               | Security      | —                  | UI+API | .2.3       | TS-REF-013           |
| Level of care (highest wins)      | Rule (DT)     | Urgent / Emergency | UI     | .3         | TS-REF-014           |
| PDF; $0; Physician-only answers   | Shared entity | —                  | UI+API | .4         | TS-REF-015, 408, 409 |

**EPIC-INTAKE-US-009 / -023 / -017 / -011 / -020 — Work & school notes**

| Element                                    | Type          | Rule                                  | Layer  | Evidence          | Covered By                        |
| ------------------------------------------ | ------------- | ------------------------------------- | ------ | ----------------- | --------------------------------- |
| Standalone visit, $39.99 on approval       | Rule          | —                                     | UI     | 009.1             | TS-INTAKE-082, 483, 497           |
| Note type; condition; ≥2 symptoms          | Field (BVA)   | min 2                                 | UI     | 009.2             | TS-INTAKE-084, 485                |
| Symptom status                             | Rule (EP)     | Worsening ends                        | UI+API | 009.2.3–.2.4; 023 | TS-INTAKE-086, 487                |
| Absence dates                              | Field (BVA)   | T-3 earliest; ≤5 days; return > start | UI+API | 009.3; 023        | TS-INTAKE-088, 489                |
| Legal name, DOB, optional employer         | Field (EP)    | required / optional                   | UI     | 009.4.1           | TS-INTAKE-090, 491                |
| General vs Clinical template               | Rule (DT)     | 4 rules                               | UI     | 009.4.2–.4.3      | TS-INTAKE-092                     |
| Consents; queue; lock                      | Rule / State  | —                                     | UI+API | 009.5             | TS-INTAKE-093, 494, 495, 496      |
| Limits display + excluded uses             | Content       | 1/mo, 3/6 mo, 6/yr, 5 days            | UI     | 017.1, 017.2      | TS-INTAKE-098, 499, 500           |
| Limit reached                              | Rule (BVA)    | 3 limits                              | UI+API | 017.3             | TS-INTAKE-101, 502, 503, 504, 505 |
| Add-on note question, charge, dates, total | Field / Rule  | —                                     | UI+API | 011               | TS-INTAKE-106–511                 |
| Visit shows Rx + note; PDF access          | Shared entity | —                                     | UI+API | 020.1             | TS-INTAKE-112, 513                |

### Shared Data and Dependency rows

| Entity / field                             | Source                              | Destinations                              | Direction / timing             | Status                                                  | Stories / AC              | Covered By                   |
| ------------------------------------------ | ----------------------------------- | ----------------------------------------- | ------------------------------ | ------------------------------------------------------- | ------------------------- | ---------------------------- |
| Questionnaire answers + red/yellow flags   | Patient App questionnaire           | Physician Dashboard case review           | One-way, at submit             | Confirmed                                               | INTAKE-001.3.2            | TS-INTAKE-010, 425, 473      |
| Emergency trigger + disposition            | Patient App                         | Physician Dashboard (hidden from patient) | One-way, at screen             | Confirmed (conditional on OQ-s3-08)                     | INTAKE-003.3.2            | TS-INTAKE-023                |
| Refill medication / dose / frequency       | Patient App refill intake           | Physician Dashboard                       | One-way, at submit             | Confirmed                                               | INTAKE-006.3.3            | TS-INTAKE-046                |
| Label photos                               | Patient App                         | Physician Dashboard (with medication)     | One-way                        | Confirmed                                               | INTAKE-007.3.2            | TS-INTAKE-052, 453           |
| BP readings, lab answers, overdue-lab flag | Patient App                         | Physician Dashboard                       | One-way                        | Confirmed                                               | INTAKE-008.3.1            | TS-INTAKE-063                |
| Clinical photos                            | Patient App                         | Physician Dashboard visit detail          | One-way                        | Confirmed                                               | FUL-007.4.1               | TS-FUL-032, 408              |
| "Clinical photos required" flag            | Admin & Configuration (CFG)         | Patient App photo step                    | Config → new visits            | Inferred (MOM 10-29 §13)                                | FUL-007.1.1               | TS-FUL-026, 409              |
| Review hours                               | Settings (Admin/Provider)           | Patient App after-hours notice            | Config → new visits            | Confirmed                                               | INTAKE-019.3.1            | TS-INTAKE-035                |
| Prior allergies / medications              | Earlier visit                       | New visit (returning patient)             | Pre-fill on new visit          | Confirmed (snapshot of old visit Unresolved — OQ-s3-05) | INTAKE-001.4.1            | TS-INTAKE-011, 412           |
| Approved refill count per condition        | Visit history (Physician decisions) | Refill entry check                        | Read at refill start           | Confirmed (counted statuses Unresolved — OQ-s3-30)      | RET-001.1                 | TS-RET-001–404, 407          |
| Recurrence count / threshold               | Visit history + condition config    | Visit start check                         | Read at visit start            | Unresolved source (OQ-s3-32)                            | RET-003.1                 | TS-RET-008–410, 413, 415     |
| Resubmit-request decline                   | Physician decision                  | Recurrence count exclusion                | Read at visit start            | Inferred (story only)                                   | RET-005                   | TS-RET-013, 414              |
| Referral outcome, $0, decline reason       | Screening at submit                 | Patient portal visit + Physician          | One-way at submit              | Confirmed                                               | REF-003.4, INTAKE-013.2.2 | TS-REF-016                   |
| Note limit usage                           | Note history                        | Note visit first step                     | Read at start                  | Confirmed (add-on counting Unresolved — OQ-s3-44)       | INTAKE-017.1              | TS-INTAKE-098, 501–505       |
| Note request + issued note PDF             | Patient App → Physician             | Patient portal visit                      | Round trip; locked once issued | Confirmed (Provider flow not shown — OQ-s3-49)          | INTAKE-009.5, 020.1       | TS-INTAKE-094, 495, 512, 513 |
| Visit total with note charge               | Intake note answer                  | Payment step total                        | Before card entry              | Confirmed (charge timing Unresolved — OQ-s3-47)         | INTAKE-011.3.1            | TS-INTAKE-107, 510           |

### Category Applicability

| Story                      | Func/rules | Validation           | Flow interruptions                  | States | Lists/search                          | API               | Security/authZ        | Integration | Data integrity | UI messages | Accessibility   |
| -------------------------- | ---------- | -------------------- | ----------------------------------- | ------ | ------------------------------------- | ----------------- | --------------------- | ----------- | -------------- | ----------- | --------------- |
| INTAKE-001                 | ✓          | ✓                    | ✓                                   | ✓      | N/A — no list/search in questionnaire | ✓ (TBD endpoints) | ✓                     | ✓           | ✓              | ✓           | Open (OQ-s3-52) |
| INTAKE-003                 | ✓          | N/A — no input       | ✓                                   | ✓      | N/A                                   | ✓                 | ✓                     | ✓           | ✓              | ✓           | Open            |
| INTAKE-013                 | ✓          | N/A — screening only | ✓                                   | ✓      | N/A                                   | ✓                 | ✓                     | ✓           | ✓              | ✓           | Open            |
| INTAKE-019                 | ✓          | N/A                  | N/A — informational                 | N/A    | N/A                                   | N/A               | N/A — no data exposed | ✓           | N/A            | ✓           | Open            |
| INTAKE-006/021             | ✓          | ✓                    | covered by INTAKE-013 interruptions | N/A    | ✓ (dropdown lists)                    | ✓                 | ✓                     | ✓           | ✓              | ✓           | Open            |
| INTAKE-007                 | ✓          | ✓                    | ✓                                   | ✓      | N/A                                   | ✓                 | ✓                     | ✓           | ✓              | ✓           | Open            |
| INTAKE-008                 | ✓          | ✓                    | N/A — shared with 013               | N/A    | N/A                                   | N/A               | N/A — no free text    | ✓           | ✓              | ✓           | Open            |
| INTAKE-014/015/016         | ✓          | ✓                    | N/A — shared with 013               | N/A    | N/A                                   | N/A               | ✓ (016 free text)     | ✓           | ✓              | ✓           | Open            |
| RET-001                    | ✓          | N/A                  | N/A                                 | ✓      | N/A                                   | ✓                 | ✓                     | ✓           | ✓              | ✓           | Open            |
| RET-003/004/005            | ✓          | N/A                  | N/A                                 | ✓      | N/A                                   | ✓                 | N/A — check only      | ✓           | ✓              | ✓           | Open            |
| FUL-007                    | ✓          | ✓                    | ✓                                   | ✓      | N/A                                   | ✓                 | ✓                     | ✓           | ✓              | ✓           | Open            |
| REF-003                    | ✓          | N/A                  | ✓                                   | ✓      | N/A                                   | ✓                 | ✓                     | ✓           | ✓              | ✓           | Open            |
| INTAKE-009/023/017/011/020 | ✓          | ✓                    | ✓                                   | ✓      | N/A                                   | ✓                 | ✓                     | ✓           | ✓              | ✓           | Open            |

### Technique Design

| Trait                                                                                             | Evidence                                               | Technique | Conditions Derived                                       | Scenarios                                                                                                        |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | --------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Conditional CIF branching                                                                         | INTAKE-001.1.3                                         | DT        | Female→shown; Male→hidden                                | TS-INTAKE-003                                                                                                    |
| Screening outcome by flag mix                                                                     | INTAKE-013.2/.3, REF-003.1                             | DT        | R1 red (yellow −); R2 yellow only; R3 none (+photos Y/N) | TS-INTAKE-024, 425, 426                                                                                          |
| Emergency-level vs other flag levels                                                              | INTAKE-003.1.2                                         | DT        | emergency / urgent / other red / yellow                  | TS-INTAKE-018, 419                                                                                               |
| Level of care, highest wins                                                                       | REF-003.3                                              | DT        | U; E; U+E                                                | TS-REF-014                                                                                                       |
| Medication → dose dependency                                                                      | INTAKE-006.3.1                                         | DT        | med A doses; med B doses                                 | TS-INTAKE-042                                                                                                    |
| Required photo counts                                                                             | INTAKE-007.3.1, FUL-007.3.3                            | BVA       | 0,1,2,3 / 2,3                                            | TS-INTAKE-049, TS-FUL-030                                                                                        |
| Second BP reading timing                                                                          | INTAKE-008.1.1                                         | BVA       | −1, 0, 1, 2 min                                          | TS-INTAKE-055                                                                                                    |
| Overdue labs 12 months                                                                            | INTAKE-008.3.1                                         | BVA       | 11 m, 12 m, 12 m+1 d                                     | TS-INTAKE-063                                                                                                    |
| Refill limit 2 per 12 months                                                                      | RET-001.1/.2                                           | BVA       | 0, 1, 2; window 12 m / 12 m+1 d                          | TS-RET-001, 404                                                                                                  |
| Recurrence threshold                                                                              | RET-003.1                                              | BVA       | N−1, N; in/out window                                    | TS-RET-009, 410                                                                                                  |
| Look-back period                                                                                  | RET-004 story                                          | BVA       | inside / outside                                         | TS-RET-017                                                                                                       |
| Symptom count ≥2                                                                                  | INTAKE-009.2.2                                         | BVA       | 0, 1, 2, 3                                               | TS-INTAKE-085                                                                                                    |
| Absence start ≤3 days back                                                                        | INTAKE-009.3.1, 011.2.2                                | BVA       | T, T−1, T−3, T−4                                         | TS-INTAKE-088, 509                                                                                               |
| Note length ≤5 days; return > start                                                               | INTAKE-009.3.2                                         | BVA       | 4, 5, 6; = start; < start                                | TS-INTAKE-089                                                                                                    |
| Note limits 1/mo, 3/6 mo, 6/yr                                                                    | INTAKE-017.3                                           | BVA       | 0/1; 2/3; 5/6                                            | TS-INTAKE-101, 502, 503                                                                                          |
| Review-hours window                                                                               | INTAKE-019.1                                           | BVA       | open −1/0/+1 min; close −1/0/+1                          | TS-INTAKE-032                                                                                                    |
| Last-prescribed date                                                                              | INTAKE-014.1.4                                         | BVA       | today; tomorrow                                          | TS-INTAKE-066                                                                                                    |
| Off-med / last-fill thresholds                                                                    | INTAKE-014.2.3                                         | BVA       | below / above                                            | TS-INTAKE-068                                                                                                    |
| Answer classes (labs, adherence, days left, symptom status, note type)                            | INTAKE-008.2, 014.1.2, 016.1.1, 009.2                  | EP        | one per class                                            | TS-INTAKE-059–462, 464, 474, 484, 486, 487                                                                       |
| Condition-specific question sets                                                                  | INTAKE-014.1.3, 015.1, 016.1.2                         | DT        | condition × question shown                               | TS-INTAKE-065, 469–471, 475, 476                                                                                 |
| Refer vs review symptom handling                                                                  | INTAKE-015.2                                           | DT        | refer → referral; review → flag                          | TS-INTAKE-072, 473                                                                                               |
| Required ticks (bridge statements, note consents)                                                 | INTAKE-016.3.1, 009.5.1                                | DT        | each unticked; all ticked                                | TS-INTAKE-080, 493                                                                                               |
| General/Clinical × employer blank                                                                 | INTAKE-009.4.3                                         | DT        | 4 rules                                                  | TS-INTAKE-092                                                                                                    |
| Lifecycle states (submitted lock, emergency terminal, note locked, referral terminal, photo slot) | INTAKE-013.1.2, 003.2.2, 009.5.2, REF-003.1.2, 007.2.1 | ST        | valid + invalid transitions                              | TS-INTAKE-021, 422, 427, 450, 495; TS-REF-010; TS-FUL-028; TS-RET-006, 412                                       |
| BP reading format                                                                                 | INTAKE-008.1                                           | SY        | numeric / non-numeric / negative                         | TS-INTAKE-056                                                                                                    |
| Free-text and upload abuse, URL PHI, direct-link bypass, double submit                            | Risk (EG)                                              | EG        | script text; file types; IDOR; bypass; double click      | TS-INTAKE-013–416, 428–430, 445, 451, 453, 478, 491, 496, 504; TS-RET-007; TS-FUL-031, 408; TS-REF-013, 409, 410 |
| End-to-end journeys                                                                               | All                                                    | UC        | main + alternate paths                                   | TS-INTAKE-001, 410, 411, 426, 434, 446, 448, 452, 454, 482, 494, 512                                             |
| Thin-spec areas                                                                                   | INTAKE-009.1.4, 011.1.4, 017.1.4                       | EX        | charter: record observed                                 | TS-INTAKE-017, 497, 505, 511                                                                                     |

### Combinatorial Reduction Log

| Area                                                    | Full space         | Strategy                                                 | Reason                                     | Residual risk                                                |
| ------------------------------------------------------- | ------------------ | -------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------ |
| Refer-level symptom triggers (6 answers × 3 conditions) | each trigger alone | one trigger per run, all in one scenario (TS-INTAKE-072) | rule is "any refer answer → referral" (OR) | trigger combinations not run (sampled)                       |
| Invalid file types (photos)                             | unbounded          | 4 representative invalid classes                         | file rules TBD                             | rules may add classes (OQ-s3-21)                             |
| Note limits                                             | 3 windows × counts | each window boundary with others below limit             | independent limits                         | combined-limit interactions sampled                          |
| Condition coverage of questionnaires                    | ~45–51 conditions  | UTI, Facial Acne, Canker sores + 3 refill conditions     | CIF-driven engine; final list TBD          | per-condition CIF content not exhaustively checked (sampled) |

### Coverage Evaluation

| #   | Dimension                       | Items                                                                                               | Covered                                 | N/A | Open                                             | Gaps found | Gaps fixed |
| --- | ------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------- | --- | ------------------------------------------------ | ---------- | ---------- |
| 1 | Requirements & AC | 55 AC (18 stories) + 4 no-AC stories | 53 AC + 4 stories (story-level) | 0   | 2 AC (RET-001.3, INTAKE-020.2)                   | 6          | 6          |
| 2 | Functional & rules | all rules in the Test Surface Maps | all (each map row has scenario IDs) | 0   | rules marked TBD tracked via OQ                  | 4          | 4          |
| 3   | Pos/Neg/Edge/Boundary           | 58 Pos · 39 Neg · 25 Edge; 23 BVA sets                                                              | all derived sets                        | —   | thresholds TBD (OQ-s3-14, 22–26, 30, 32, 35, 40) | 9          | 9          |
| 4   | API & service                   | 14 server-enforced rules                                                                            | 14 (endpoint TBD)                       | —   | endpoints unknown                                | 3          | 3          |
| 5   | Security & permission           | 13 surfaces (free text ×3, uploads ×2, PDFs ×2, visit IDOR, URL PHI, bypass ×3, trigger disclosure) | 13                                      | —   | 0                                                | 5          | 5          |
| 6   | Cross-portal / module           | 16 dependency rows                                                                                  | 16                                      | 0   | 5 rows partly Unresolved                         | 2          | 2          |
| 7   | Data mapping & persistence      | 9 stored items                                                                                      | 9                                       | 0   | snapshot rule (OQ-s3-05)                         | 1          | 1          |
| 8   | State & workflow                | 9 state elements                                                                                    | 9                                       | 0   | 0                                                | 2          | 2          |
| 9   | Errors / recovery / concurrency | 6                                                                                                   | 6                                       | 0   | error texts TBD                                  | 2          | 2          |
| 10 | Technique conditions | every condition in the Technique Design table | all (combinations sampled where logged) | 0   | 0                                                | 3          | 3          |
| 11  | Regression                      | Shared rows reused by Provider Portal                                                               | covered by integration scenarios        | —   | 0                                                | 0          | 0          |
| 12  | Surface map & traceability      | 76 map rows; 150 scenarios                                                                          | every row has IDs or Open               | 0   | 1 (RET-001.3)                                    | 0          | 0          |

Accessibility (Enterprise): no AC or NFR in scope states accessibility criteria → Open (OQ-s3-52). Phone-viewport completion is covered (TS-INTAKE-017, 420).

### Optimization Log

| Merged (Phase A candidate)                                           | Into (survivor)       | Reason                                       | Parents kept               |
| -------------------------------------------------------------------- | --------------------- | -------------------------------------------- | -------------------------- |
| "Declined visit stays visible to Physician with reason, not charged" | TS-REF-016            | Same behaviour, data, role and layer         | INTAKE-013.2, REF-003.4    |
| "Limits shown first in note visit"                                   | TS-INTAKE-098         | Same screen and assertion                    | INTAKE-017.1, INTAKE-009.1 |
| "Changing note answer to no reverts total"                           | TS-INTAKE-110         | Same state toggle                            | INTAKE-011.3               |
| "Limit reached → not charged"                                        | TS-INTAKE-101/502/503 | No charge asserted in each boundary scenario | INTAKE-017.3               |
| "Yellow flags shown to Physician only"                               | TS-INTAKE-025         | Same run and outcome                         | INTAKE-013.3               |
| "Review-level answers visible to Physician"                          | TS-INTAKE-073         | Same run                                     | INTAKE-015.2               |
| INTAKE-023 standalone date/status scenarios (×2)                     | TS-INTAKE-085–489     | Identical rules to INTAKE-009.2/.3           | INTAKE-009, INTAKE-023     |

Re-evaluated after merges: dimensions 1, 3, 6 — no coverage loss.

### Final Coverage Audit

| AC | Title | Status | Scenarios / reason |
|---|---|---|---|
| AC-EPIC-INTAKE-US-001.1 | Questionnaire loads for the selected condition | Covered | TS-INTAKE-001, TS-INTAKE-002, TS-INTAKE-003, TS-INTAKE-004, TS-INTAKE-013, TS-INTAKE-015, TS-INTAKE-017 |
| AC-EPIC-INTAKE-US-001.2 | Answering questions | Covered | TS-INTAKE-005, TS-INTAKE-006, TS-INTAKE-007, TS-INTAKE-013, TS-INTAKE-014, TS-INTAKE-015, TS-INTAKE-016, TS-INTAKE-017, TS-INTAKE-044, TS-INTAKE-056 |
| AC-EPIC-INTAKE-US-001.3 | Flags stay hidden while answering | Covered | TS-INTAKE-008, TS-INTAKE-009, TS-INTAKE-010 |
| AC-EPIC-INTAKE-US-001.4 | Returning patient | Covered | TS-INTAKE-011, TS-INTAKE-012, TS-RET-016 |
| AC-EPIC-INTAKE-US-003.1 | When the emergency screen is shown | Covered | TS-INTAKE-018, TS-INTAKE-019 |
| AC-EPIC-INTAKE-US-003.2 | Emergency screen content and action | Covered | TS-INTAKE-018, TS-INTAKE-020, TS-INTAKE-021 |
| AC-EPIC-INTAKE-US-003.3 | Visit outcome after an emergency screen | Covered | TS-INTAKE-022, TS-INTAKE-023 |
| AC-EPIC-INTAKE-US-006.1 | Refill conditions and exclusions shown first | Covered | TS-INTAKE-037, TS-INTAKE-038, TS-INTAKE-039 |
| AC-EPIC-INTAKE-US-006.2 | Confirm the existing diagnosis | Covered | TS-INTAKE-040, TS-INTAKE-041 |
| AC-EPIC-INTAKE-US-006.3 | Pick medication, dose and frequency from lists | Covered | TS-INTAKE-042, TS-INTAKE-043, TS-INTAKE-044, TS-INTAKE-045, TS-INTAKE-046, TS-INTAKE-052 |
| AC-EPIC-INTAKE-US-007.1 | Three guided label photos | Covered | TS-INTAKE-047, TS-INTAKE-053 |
| AC-EPIC-INTAKE-US-007.2 | Capture and upload | Covered | TS-INTAKE-048, TS-INTAKE-050, TS-INTAKE-051, TS-INTAKE-053 |
| AC-EPIC-INTAKE-US-007.3 | Required to continue | Covered | TS-INTAKE-049, TS-INTAKE-050, TS-INTAKE-052 |
| AC-EPIC-INTAKE-US-008.1 | Hypertension blood pressure readings | Covered | TS-INTAKE-054, TS-INTAKE-055, TS-INTAKE-056, TS-INTAKE-057, TS-INTAKE-058 |
| AC-EPIC-INTAKE-US-008.2 | Labs per condition | Covered | TS-INTAKE-059, TS-INTAKE-060, TS-INTAKE-061, TS-INTAKE-062 |
| AC-EPIC-INTAKE-US-008.3 | Physician sees lab status | Covered | TS-INTAKE-063 |
| AC-EPIC-RET-US-001.1 | Limit check before refill questions | Covered | TS-RET-001, TS-RET-002, TS-RET-003, TS-RET-004, TS-RET-007 |
| AC-EPIC-RET-US-001.2 | Limit reached | Covered | TS-RET-001, TS-RET-005, TS-RET-006 |
| AC-EPIC-RET-US-001.3 | System limit vs physician decision | Open | OQ-s3-50 — clarification-only AC |
| AC-EPIC-RET-US-003.1 | Recurrence threshold per condition | Covered | TS-RET-008, TS-RET-009, TS-RET-010, TS-RET-013, TS-RET-015 |
| AC-EPIC-RET-US-003.2 | Redirect at the limit | Covered | TS-RET-009, TS-RET-011, TS-RET-012 |
| AC-EPIC-FUL-US-007.1 | Only for conditions that need photos | Covered | TS-INTAKE-026, TS-FUL-026, TS-FUL-027, TS-FUL-034 |
| AC-EPIC-FUL-US-007.2 | When the photo step appears | Covered | TS-FUL-028 |
| AC-EPIC-FUL-US-007.3 | Capture and upload | Covered | TS-FUL-027, TS-FUL-029, TS-FUL-030, TS-FUL-031, TS-FUL-033 |
| AC-EPIC-FUL-US-007.4 | Physician sees the photos | Covered | TS-FUL-032, TS-FUL-033 |
| AC-EPIC-INTAKE-US-009.1 | Start a standalone note visit | Covered | TS-INTAKE-082, TS-INTAKE-083, TS-INTAKE-097, TS-INTAKE-098 |
| AC-EPIC-INTAKE-US-009.2 | Note type, condition and symptoms | Covered | TS-INTAKE-084, TS-INTAKE-085, TS-INTAKE-086, TS-INTAKE-087 |
| AC-EPIC-INTAKE-US-009.3 | Absence dates | Covered | TS-INTAKE-088, TS-INTAKE-089 |
| AC-EPIC-INTAKE-US-009.4 | Details and note format | Covered | TS-INTAKE-090, TS-INTAKE-091, TS-INTAKE-092 |
| AC-EPIC-INTAKE-US-009.5 | Review and submit | Covered | TS-INTAKE-093, TS-INTAKE-094, TS-INTAKE-095, TS-INTAKE-096 |
| AC-EPIC-INTAKE-US-011.1 | Note question during intake | Covered | TS-INTAKE-105, TS-INTAKE-106, TS-INTAKE-107, TS-INTAKE-111, TS-INTAKE-112 |
| AC-EPIC-INTAKE-US-011.2 | Note dates | Covered | TS-INTAKE-108, TS-INTAKE-109 |
| AC-EPIC-INTAKE-US-011.3 | Charge added to the visit total | Covered | TS-INTAKE-107, TS-INTAKE-110 |
| AC-EPIC-REF-US-003.1 | Shown immediately after submit | Covered | TS-INTAKE-024, TS-INTAKE-057, TS-INTAKE-067, TS-INTAKE-072, TS-REF-009, TS-REF-010 |
| AC-EPIC-REF-US-003.2 | Standard document content | Covered | TS-REF-011, TS-REF-012, TS-REF-013, TS-REF-018 |
| AC-EPIC-REF-US-003.3 | Recommended level of care | Covered | TS-REF-014 |
| AC-EPIC-REF-US-003.4 | Stored, downloadable and not charged | Covered | TS-REF-015, TS-REF-016, TS-REF-017, TS-REF-018 |
| AC-EPIC-INTAKE-US-013.1 | Screening runs on submit | Covered | TS-INTAKE-024, TS-INTAKE-027, TS-INTAKE-028, TS-INTAKE-029, TS-INTAKE-030 |
| AC-EPIC-INTAKE-US-013.2 | Red flag outcome | Covered | TS-INTAKE-024, TS-INTAKE-057, TS-FUL-028, TS-REF-016 |
| AC-EPIC-INTAKE-US-013.3 | No red flag outcome | Covered | TS-INTAKE-025, TS-INTAKE-026 |
| AC-EPIC-INTAKE-US-019.1 | Notice outside review hours | Covered | TS-INTAKE-031, TS-INTAKE-032, TS-INTAKE-033, TS-INTAKE-036 |
| AC-EPIC-INTAKE-US-019.2 | Questionnaire stays available | Covered | TS-INTAKE-034 |
| AC-EPIC-INTAKE-US-019.3 | Review hours source | Covered | TS-INTAKE-032, TS-INTAKE-035, TS-INTAKE-036 |
| AC-EPIC-INTAKE-US-014.1 | Current use questions | Covered | TS-INTAKE-064, TS-INTAKE-065, TS-INTAKE-066 |
| AC-EPIC-INTAKE-US-014.2 | Stopped medication or old last fill | Covered | TS-INTAKE-067, TS-INTAKE-068 |
| AC-EPIC-INTAKE-US-015.1 | Condition-specific symptom questions | Covered | TS-INTAKE-069, TS-INTAKE-070, TS-INTAKE-071 |
| AC-EPIC-INTAKE-US-015.2 | How answers are handled | Covered | TS-INTAKE-072, TS-INTAKE-073 |
| AC-EPIC-INTAKE-US-016.1 | How I take my medication | Covered | TS-INTAKE-074, TS-INTAKE-075, TS-INTAKE-076, TS-INTAKE-077, TS-INTAKE-078 |
| AC-EPIC-INTAKE-US-016.2 | Choose my supply | Covered | TS-INTAKE-079 |
| AC-EPIC-INTAKE-US-016.3 | Accept the bridge terms | Covered | TS-INTAKE-080, TS-INTAKE-081 |
| AC-EPIC-INTAKE-US-017.1 | Limits shown before the request | Covered | TS-INTAKE-098, TS-INTAKE-099, TS-INTAKE-101, TS-INTAKE-102, TS-INTAKE-103, TS-INTAKE-105 |
| AC-EPIC-INTAKE-US-017.2 | What notes cannot be used for | Covered | TS-INTAKE-100 |
| AC-EPIC-INTAKE-US-017.3 | Limit reached | Covered | TS-INTAKE-101, TS-INTAKE-102, TS-INTAKE-103, TS-INTAKE-104 |
| AC-EPIC-INTAKE-US-020.1 | One visit shows both outputs | Covered | TS-INTAKE-112, TS-INTAKE-113 |
| AC-EPIC-INTAKE-US-020.2 | Partial outcomes | Open | OQ-s3-47, OQ-s3-49 — clarification-only AC |

Totals: 53 Covered · 0 Not Applicable · 2 Open.

Covered stories (no AC): EPIC-INTAKE-US-002 (symptom checklist), EPIC-INTAKE-US-004 (symptom duration), EPIC-INTAKE-US-005 (medical history) — Not Applicable, covered by EPIC-INTAKE-US-001 (TS-INTAKE-001–406).

Stories with no AC (New): EPIC-RET-US-004 (TS-RET-016–418), EPIC-RET-US-005 (TS-RET-013–415), EPIC-INTAKE-US-023 (TS-INTAKE-085–489), EPIC-INTAKE-US-021 (TS-INTAKE-038, 439) — Open: no AC written; scenarios derived from the story text.

### Open Questions

| ID       | AC                                               | Question                                                                                                              | Blocks                            |
| -------- | ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| OQ-s3-01 | AC-EPIC-INTAKE-US-001.1                          | Which CIF version is loaded at launch, and is the version stored on the visit?                                        | Expected content of TS-INTAKE-001 |
| OQ-s3-02 | AC-EPIC-INTAKE-US-001.2                          | Message text when a required question is unanswered                                                                   | TS-INTAKE-006 assertion           |
| OQ-s3-03 | AC-EPIC-INTAKE-US-001.2                          | What "top progress bar and step count change with the selected condition" means                                       | TS-INTAKE-007                     |
| OQ-s3-04 | AC-EPIC-INTAKE-US-001.3                          | Does any CIF "Hard Stop" answer end the questionnaire mid-form?                                                       | TS-INTAKE-009                     |
| OQ-s3-05 | AC-EPIC-INTAKE-US-001.4                          | Does an earlier visit keep its own allergy/medication snapshot after a later update?                                  | TS-INTAKE-012                     |
| OQ-s3-06 | AC-EPIC-INTAKE-US-001.2                          | Free-text length limits (allergies, medications, supplements)                                                         | BVA on free text                  |
| OQ-s3-07 | AC-EPIC-INTAKE-US-001.2                          | Answers saved on Continue? Resume point after refresh / session expiry?                                               | TS-INTAKE-016, 430                |
| OQ-s3-08 | AC-EPIC-INTAKE-US-003.1                          | Is a mid-questionnaire 911 screen wanted, and for which answers per condition (incl. HTN chest pain, HLD dark urine)? | TS-INTAKE-018–423, 457, 472       |
| OQ-s3-09 | AC-EPIC-INTAKE-US-003.2                          | Emergency screen wording                                                                                              | TS-INTAKE-018                     |
| OQ-s3-10 | AC-EPIC-INTAKE-US-003.3                          | Does the visit end at the emergency screen or continue to the In-Person Care Recommendation?                          | TS-INTAKE-021                     |
| OQ-s3-11 | AC-EPIC-INTAKE-US-013.3                          | Exact step order after screening (address, consents, card)                                                            | TS-INTAKE-026                     |
| OQ-s3-12 | AC-EPIC-INTAKE-US-013.1                          | Submit error wording                                                                                                  | TS-INTAKE-029                     |
| OQ-s3-13 | AC-EPIC-INTAKE-US-019.1                          | After-hours notice wording                                                                                            | TS-INTAKE-031                     |
| OQ-s3-14 | AC-EPIC-INTAKE-US-019.3                          | Review hours and days, boundary inclusivity, closed days                                                              | TS-INTAKE-032                     |
| OQ-s3-15 | AC-EPIC-INTAKE-US-019.3                          | Where does "starting a visit" happen (website or portal), and which time zone does the notice show?                   | TS-INTAKE-036                     |
| OQ-s3-16 | AC-EPIC-INTAKE-US-006.1 / EPIC-INTAKE-US-021     | Are methimazole / PTU excluded for hypothyroidism? (story says yes; no client source)                                 | TS-INTAKE-039                     |
| OQ-s3-17 | AC-EPIC-INTAKE-US-006.2                          | Outcome of "No" to the diagnosis question                                                                             | TS-INTAKE-041                     |
| OQ-s3-18 | AC-EPIC-INTAKE-US-006.3                          | Do dropdowns replace the Refill CIF free text? Is "Other (not listed)" kept?                                          | TS-INTAKE-042                     |
| OQ-s3-19 | AC-EPIC-INTAKE-US-007.1                          | Label photo slot labels per refill condition                                                                          | TS-INTAKE-047                     |
| OQ-s3-20 | AC-EPIC-INTAKE-US-007.3                          | Are all three label photos required?                                                                                  | TS-INTAKE-049                     |
| OQ-s3-21 | AC-EPIC-INTAKE-US-007.2, AC-EPIC-FUL-US-007.3    | File types, size limit, minimum resolution, blur rejection                                                            | TS-INTAKE-051, TS-FUL-031         |
| OQ-s3-22 | AC-EPIC-INTAKE-US-008.1                          | A second reading under 1 minute: blocked or flagged? Message?                                                         | TS-INTAKE-055                     |
| OQ-s3-23 | AC-EPIC-INTAKE-US-008.1                          | BP numeric ranges and elevated / severe thresholds                                                                    | TS-INTAKE-056, 457                |
| OQ-s3-24 | AC-EPIC-INTAKE-US-008.3                          | Is exactly 12 months overdue? Is the "one refill cycle" a system limit?                                               | TS-INTAKE-063                     |
| OQ-s3-25 | AC-EPIC-INTAKE-US-014.1                          | Future last-prescribed date error text                                                                                | TS-INTAKE-066                     |
| OQ-s3-26 | AC-EPIC-INTAKE-US-014.2                          | Off-medication and last-fill thresholds                                                                               | TS-INTAKE-068                     |
| OQ-s3-27 | AC-EPIC-INTAKE-US-015.2                          | Thyroid palpitations: red (CIF) or yellow (SRS)?                                                                      | TS-INTAKE-072                     |
| OQ-s3-28 | AC-EPIC-INTAKE-US-016.2                          | Supply options (30/60/90 vs 30 + 90 with BMP)                                                                         | TS-INTAKE-079                     |
| OQ-s3-29 | AC-EPIC-INTAKE-US-016.3                          | Bridge acknowledgement wording                                                                                        | TS-INTAKE-081                     |
| OQ-s3-30 | AC-EPIC-RET-US-001.1                             | Rolling 12 months or calendar year; which outcomes count                                                              | TS-RET-003, 404                   |
| OQ-s3-31 | AC-EPIC-RET-US-001.2                             | Limit message per condition; is a visit record created?                                                               | TS-RET-005, 406                   |
| OQ-s3-32 | AC-EPIC-RET-US-003.1                             | Thresholds per condition; count from Ecura visits or patient answer                                                   | TS-RET-009                        |
| OQ-s3-33 | AC-EPIC-RET-US-003.2                             | Explanation text, check point, link to REF-003                                                                        | TS-RET-011                        |
| OQ-s3-34 | EPIC-RET-US-005                                  | Entry point for resubmission; how other declined visits count                                                         | TS-RET-014, 415                   |
| OQ-s3-35 | EPIC-RET-US-004, AC-EPIC-INTAKE-US-001.4         | Short follow-up questionnaire content and look-back value                                                             | TS-RET-016, 417                   |
| OQ-s3-36 | AC-EPIC-FUL-US-007.1, .2                         | Photo step before or after screening; PRD photo conditions without CIF photo questions                                | TS-FUL-026, 403                   |
| OQ-s3-37 | AC-EPIC-REF-US-003.1                             | Confirm the Requirements Summary "under review" rule is replaced                                                      | TS-REF-009                        |
| OQ-s3-38 | AC-EPIC-REF-US-003.3                             | Final levels of care; level for unlisted flags; non-urgent exclusions                                                 | TS-REF-014                        |
| OQ-s3-39 | AC-EPIC-INTAKE-US-009.3                          | Is a future first day of absence allowed?                                                                             | TS-INTAKE-088                     |
| OQ-s3-40 | AC-EPIC-INTAKE-US-009.3, AC-EPIC-INTAKE-US-011.2 | How the 5 days are counted (return date inclusive?) and "5 days from submission" vs 5 consecutive days                | TS-INTAKE-089, 509                |
| OQ-s3-41 | AC-EPIC-INTAKE-US-009.1                          | ID + selfie for a standalone note visit?                                                                              | TS-INTAKE-097                     |
| OQ-s3-42 | AC-EPIC-INTAKE-US-017.2                          | Is an acknowledgement checkbox required on the limits step?                                                           | TS-INTAKE-100                     |
| OQ-s3-43 | AC-EPIC-INTAKE-US-017.1                          | Calendar or rolling windows for note limits                                                                           | TS-INTAKE-101–503                 |
| OQ-s3-44 | AC-EPIC-INTAKE-US-017.1                          | Do add-on notes count toward the limits?                                                                              | TS-INTAKE-105                     |
| OQ-s3-45 | AC-EPIC-INTAKE-US-011.1                          | Add-on note price                                                                                                     | TS-INTAKE-106                     |
| OQ-s3-46 | AC-EPIC-INTAKE-US-011.2                          | Do the General/Clinical format and template apply to add-on notes?                                                    | TS-INTAKE-108                     |
| OQ-s3-47 | AC-EPIC-INTAKE-US-011.3, AC-EPIC-INTAKE-US-020.2 | When is the note charged; charged if the note is declined but the Rx approved?                                        | TS-INTAKE-110                     |
| OQ-s3-48 | AC-EPIC-INTAKE-US-011.1                          | Is the note question asked on return and refill visits?                                                               | TS-INTAKE-111                     |
| OQ-s3-49 | AC-EPIC-INTAKE-US-020.1, .2                      | Note on the same visit or a separate record; partial outcomes                                                         | TS-INTAKE-112                     |
| OQ-s3-50 | AC-EPIC-RET-US-001.3                             | Refill limit enforced by the system, the Physician (C3 template), or both?                                            | Open AC                           |
| OQ-s3-51 | AC-EPIC-REF-US-003.4                             | Can a Physician approve a red-flag visit after a "genuine mistake" message?                                           | No scenario until decided         |
| OQ-s3-52 | all (Enterprise NFR)                             | Accessibility criteria (keyboard, labels, screen reader, WCAG level) for the questionnaire and uploads                | Accessibility dimension           |
| OQ-s3-53 | AC-EPIC-INTAKE-US-009.2                          | Is the condition + two-symptom questionnaire still required (no proof of illness per Dr. Perez 10-29)?                | TS-INTAKE-085                     |


---

## Medication Management · Consent & Acknowledgments · Structured Messaging (s4)

Phase A initial: 107 · Phase B added: 30 · merged: 2 · final: 135

Stories in scope: EPIC-MED-US-001 [Covered] · EPIC-MED-US-002 [Modified] · EPIC-MED-US-003 [Retained] · EPIC-MED-US-004 [Modified] · EPIC-MED-US-005 [New] · EPIC-MED-US-007 [New] · EPIC-MED-US-008 [New] · EPIC-FUL-US-005 [Modified] · EPIC-FUL-US-006 [Modified] · EPIC-MSG-US-007 [Modified] · EPIC-MSG-US-008 [Covered] · EPIC-MSG-US-009 [New] · EPIC-MSG-US-010 [New] · EPIC-MSG-US-017 [New] · EPIC-MSG-US-014 [Covered] · EPIC-MSG-US-019 [New]

Source: live sheet AC column (read 2026-11-06) — wording authority; evidence references from `AC-patient-portal-2026-11-03.md` §G. No API contract, DB schema or repo analysis exists: API Endpoint is blank, and "UI + API" rows mark server-enforced behaviour whose endpoint is TBD (OQ-s4-06).

### Test Surface Maps

#### EPIC-MED-US-001 — Confirm or update my current medications [Covered]

Covered story (no AC on the sheet) — no own surface; see Final Coverage Audit.

#### EPIC-MED-US-002 — Choose my medication [Modified]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| EPIC-MED-US-002.1.1 The treatment step offers two choices: "I'd like to choose my medication" (hint "Your physician may adjust it … | Action / behaviour | as stated | UI + API | AC-EPIC-MED-US-002.1 | TS-MED-001, TS-MED-002, TS-MED-003, TS-MED-004, TS-MED-005, TS-MED-018 |
| EPIC-MED-US-002.1.2 Choosing "Let my physician choose" lets the patient continue without selecting a medication option. | Action / behaviour | as stated | UI + API | AC-EPIC-MED-US-002.1 | TS-MED-001, TS-MED-002, TS-MED-003, TS-MED-004, TS-MED-005, TS-MED-018 |
| EPIC-MED-US-002.1.3 The choice made is saved to the visit and shown to the Physician as the patient's treatment preference. | Shared data / persistence | as stated | UI + API | AC-EPIC-MED-US-002.1 | TS-MED-001, TS-MED-002, TS-MED-003, TS-MED-004, TS-MED-005, TS-MED-018 |
| EPIC-MED-US-002.2.1 The option list shows only the medications configured for the selected condition in Dr. Perez's CIF list; no o… | UI message / content | as stated | UI + API | AC-EPIC-MED-US-002.2 | TS-MED-006, TS-MED-007, TS-MED-008, TS-MED-009, TS-MED-010, TS-MED-019 |
| EPIC-MED-US-002.2.2 No controlled medication appears as an option for any condition. | Action / behaviour | as stated | UI | AC-EPIC-MED-US-002.2 | TS-MED-006, TS-MED-007, TS-MED-008, TS-MED-009, TS-MED-010, TS-MED-019 |
| EPIC-MED-US-002.2.3 Each option is one drug-and-form combination (e.g. Macrobid capsule or Macrobid liquid). | Action / behaviour | as stated | UI | AC-EPIC-MED-US-002.2 | TS-MED-006, TS-MED-007, TS-MED-008, TS-MED-009, TS-MED-010, TS-MED-019 |
| EPIC-MED-US-002.2.4 [Needs Clarification — the source document lists medication and dose per condition, but NDC IDs are still to b… | Open question | — | UI | AC-EPIC-MED-US-002.2 | OQ-s4-02, OQ-s4-06 |
| EPIC-MED-US-002.3.1 Only one main option can be selected at a time; selecting another option replaces the previous one. | Business rule | as stated | UI | AC-EPIC-MED-US-002.3 | TS-MED-003, TS-MED-011, TS-MED-012, TS-MED-013, TS-MED-014 |
| EPIC-MED-US-002.3.2 Selecting one form of a drug (e.g. liquid) deselects and hides the other form (e.g. pill). | Action / behaviour | as stated | UI | AC-EPIC-MED-US-002.3 | TS-MED-003, TS-MED-011, TS-MED-012, TS-MED-013, TS-MED-014 |
| EPIC-MED-US-002.3.3 Optional additional therapy is not counted as the main option (see EPIC-MED-US-007). | Action / behaviour | as stated | UI | AC-EPIC-MED-US-002.3 | TS-MED-003, TS-MED-011, TS-MED-012, TS-MED-013, TS-MED-014 |
| EPIC-MED-US-002.3.4 [Needs Clarification — the story allows exactly one option; the CIF allows combinations for some conditions (A… | Open question | — | UI | AC-EPIC-MED-US-002.3 | OQ-s4-03, OQ-s4-04 |
| EPIC-MED-US-002.4.1 Before continuing, the patient acknowledges: "I understand my physician may change the medication I selected, … | Action / behaviour | as stated | UI + API | AC-EPIC-MED-US-002.4 | TS-MED-005, TS-MED-015, TS-MED-016, TS-MED-017 |
| EPIC-MED-US-002.4.2 The Physician can change the selected medication during review without a patient confirmation step (patient no… | Action / behaviour | as stated | UI + API | AC-EPIC-MED-US-002.4 | TS-MED-005, TS-MED-015, TS-MED-016, TS-MED-017 |
| EPIC-MED-US-002.4.3 [Needs Clarification — the acknowledgement wording (Questions Sheet R30 supports the rule, not the text) come … | Open question | — | UI | AC-EPIC-MED-US-002.4 | OQ-s4-05 |

#### EPIC-MED-US-003 — View information [Retained]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| EPIC-MED-US-003.1.1 Each medication option shows its strength, form and directions (dose) on the selection screen. | UI message / content | as stated | UI | AC-EPIC-MED-US-003.1 | TS-MED-020 |
| EPIC-MED-US-003.1.2 Information is available before the patient selects the option. | Action / behaviour | as stated | UI | AC-EPIC-MED-US-003.1 | TS-MED-020 |
| EPIC-MED-US-003.2.1 The patient can open details for an option (hover or expand) showing its side effects and when to seek care. | Action / behaviour | as stated | UI | AC-EPIC-MED-US-003.2 | TS-MED-021, TS-MED-022, TS-MED-023 |
| EPIC-MED-US-003.2.2 Details can be opened for greyed-out options as well as available ones. | Action / behaviour | as stated | UI | AC-EPIC-MED-US-003.2 | TS-MED-021, TS-MED-022, TS-MED-023 |
| EPIC-MED-US-003.2.3 [Needs Clarification — the CIF lists medication and dose per condition, and the design shows dosing only; who … | Open question | — | UI | AC-EPIC-MED-US-003.2 | OQ-s4-07, OQ-s4-08 |

#### EPIC-MED-US-004 — Record allergies and medications [Modified]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| EPIC-MED-US-004.1.1 The allergy question lists the condition's platform medications as selectable options and allows other allergi… | Action / behaviour | as stated | UI | AC-EPIC-MED-US-004.1 | TS-MED-024, TS-MED-025, TS-MED-026, TS-MED-027, TS-MED-028, TS-MED-029, TS-MED-036 |
| EPIC-MED-US-004.1.2 A "No known drug allergies" option is available. | Action / behaviour | as stated | UI | AC-EPIC-MED-US-004.1 | TS-MED-024, TS-MED-025, TS-MED-026, TS-MED-027, TS-MED-028, TS-MED-029, TS-MED-036 |
| EPIC-MED-US-004.1.3 The patient cannot continue until at least one allergy or "No known drug allergies" is chosen; the message is … | UI message / content | as stated | UI | AC-EPIC-MED-US-004.1 | TS-MED-024, TS-MED-025, TS-MED-026, TS-MED-027, TS-MED-028, TS-MED-029, TS-MED-036 |
| EPIC-MED-US-004.1.4 A declared allergy greys out the matching medication options (see EPIC-MED-US-005). | Action / behaviour | as stated | UI | AC-EPIC-MED-US-004.1 | TS-MED-024, TS-MED-025, TS-MED-026, TS-MED-027, TS-MED-028, TS-MED-029, TS-MED-036 |
| EPIC-MED-US-004.1.5 [Needs Clarification — the allergy prompt wording come from the Thinkitive SRS only; confirm with Dr. Perez] | Open question | — | UI | AC-EPIC-MED-US-004.1 | OQ-s4-09, OQ-s4-10, OQ-s4-11 |
| EPIC-MED-US-004.2.1 The patient can enter current medications or choose "No current medications". | Action / behaviour | as stated | UI | AC-EPIC-MED-US-004.2 | TS-MED-029, TS-MED-030, TS-MED-031, TS-MED-032, TS-MED-036, TS-MSG-048 |
| EPIC-MED-US-004.2.2 Allergies and current medications are saved to the patient profile and shown to the Physician on the visit. | Shared data / persistence | as stated | UI + API | AC-EPIC-MED-US-004.2 | TS-MED-029, TS-MED-030, TS-MED-031, TS-MED-032, TS-MED-036, TS-MSG-048 |
| EPIC-MED-US-004.3.1 A returning patient sees the previously saved allergies and current medications pre-filled. | Shared data / persistence | as stated | UI + API | AC-EPIC-MED-US-004.3 | TS-INTAKE-011, TS-MED-033, TS-MED-034, TS-MED-035, TS-MED-036 |
| EPIC-MED-US-004.3.2 The question shows: "(For returning patients: Please review and update your previously provided allergy inform… | UI message / content | as stated | UI | AC-EPIC-MED-US-004.3 | TS-INTAKE-011, TS-MED-033, TS-MED-034, TS-MED-035, TS-MED-036 |
| EPIC-MED-US-004.3.3 The patient can confirm the saved lists or change them; changes are saved to the profile and earlier values ar… | Shared data / persistence | as stated | UI + API | AC-EPIC-MED-US-004.3 | TS-INTAKE-011, TS-MED-033, TS-MED-034, TS-MED-035, TS-MED-036 |
| EPIC-MED-US-004.3.4 [Needs Clarification — should the reaction type be captured for each allergy (an unknown reaction stays flagge… | Open question | — | UI + API | AC-EPIC-MED-US-004.3 | OQ |

#### EPIC-MED-US-005 — See why an option is unavailable [New]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| EPIC-MED-US-005.1.1 Every medication contraindicated by a reported allergy is shown grayed out and cannot be selected. | Business rule | as stated | UI | AC-EPIC-MED-US-005.1 | TS-MED-022, TS-MED-037, TS-MED-038, TS-MED-042, TS-MED-043, TS-MED-046, TS-MED-050 |
| EPIC-MED-US-005.1.2 The grayed option stays visible in the list; it is not hidden or removed. | Action / behaviour | as stated | UI | AC-EPIC-MED-US-005.1 | TS-MED-022, TS-MED-037, TS-MED-038, TS-MED-042, TS-MED-043, TS-MED-046, TS-MED-050 |
| EPIC-MED-US-005.1.3 The grayed option shows a short reason, e.g. "Not available: you reported a sulfa drugs allergy." | UI message / content | as stated | UI | AC-EPIC-MED-US-005.1 | TS-MED-022, TS-MED-037, TS-MED-038, TS-MED-042, TS-MED-043, TS-MED-046, TS-MED-050 |
| EPIC-MED-US-005.1.4 A summary line shows how many options are unavailable, e.g. "2 options are unavailable based on your answers". | UI message / content | as stated | UI | AC-EPIC-MED-US-005.1 | TS-MED-022, TS-MED-037, TS-MED-038, TS-MED-042, TS-MED-043, TS-MED-046, TS-MED-050 |
| EPIC-MED-US-005.1.5 [Needs Clarification — the unavailable-option messages come from the Thinkitive SRS and prototype UI only; con… | Open question | — | UI | AC-EPIC-MED-US-005.1 | OQ-s4-13, OQ-s4-14, OQ-s4-17, OQ-s4-18 |
| EPIC-MED-US-005.2.1 Where the condition remains treatable, options unsafe in pregnancy or breastfeeding are grayed out with a reas… | Action / behaviour | as stated | UI | AC-EPIC-MED-US-005.2 | TS-MED-039, TS-MED-040, TS-MED-041, TS-MED-042 |
| EPIC-MED-US-005.2.2 Where every option for the condition is unsafe, the answer is handled as defined for that condition in the CIF… | Action / behaviour | as stated | UI | AC-EPIC-MED-US-005.2 | TS-MED-039, TS-MED-040, TS-MED-041, TS-MED-042 |
| EPIC-MED-US-005.2.3 [Needs Clarification — the pregnancy gray-out list exists only in the UTI HTML; Dr. Perez is adding it to the … | Open question | — | UI | AC-EPIC-MED-US-005.2 | OQ-s4-15, OQ-s4-16 |
| EPIC-MED-US-005.2.4 [Needs Clarification — Requirements Summary and 11-02 call: pregnancy grays out unsafe options; SRS US-4.4 and… | Open question | — | UI | AC-EPIC-MED-US-005.2 | OQ-s4-15, OQ-s4-16 |
| EPIC-MED-US-005.3.1 Gray-out rules are read from configuration per medication (allergy, pregnancy, breastfeeding and other configu… | Action / behaviour | as stated | UI + API | AC-EPIC-MED-US-005.3 | TS-MED-044, TS-MED-045 |
| EPIC-MED-US-005.3.2 [Needs Clarification — Requirements Summary: ruled-out options are never hidden; CIF Flight Anxiety pp. 116–11… | Open question | — | UI | AC-EPIC-MED-US-005.3 | OQ-s4-19 |

#### EPIC-MED-US-007 — Add symptom relief [New]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| EPIC-MED-US-007.1.1 Additional therapy options appear only for conditions where they are configured (e.g. Pyridium or a yeast-infe… | Business rule | as stated | UI + API | AC-EPIC-MED-US-007.1 | TS-MED-013, TS-MED-047, TS-MED-048, TS-MED-049, TS-MED-050 |
| EPIC-MED-US-007.1.2 Each additional therapy option shows its name, purpose and directions. | UI message / content | as stated | UI | AC-EPIC-MED-US-007.1 | TS-MED-013, TS-MED-047, TS-MED-048, TS-MED-049, TS-MED-050 |
| EPIC-MED-US-007.1.3 Additional therapy is optional; the patient can continue without adding any. | Action / behaviour | as stated | UI | AC-EPIC-MED-US-007.1 | TS-MED-013, TS-MED-047, TS-MED-048, TS-MED-049, TS-MED-050 |
| EPIC-MED-US-007.1.4 Additional therapy follows the same gray-out rules as main options (see EPIC-MED-US-005). | Action / behaviour | as stated | UI | AC-EPIC-MED-US-007.1 | TS-MED-013, TS-MED-047, TS-MED-048, TS-MED-049, TS-MED-050 |
| EPIC-MED-US-007.2.1 A selected additional therapy is saved with the treatment preference and shown to the Physician as patient-sel… | Shared data / persistence | as stated | UI + API | AC-EPIC-MED-US-007.2 | TS-MED-051, TS-MED-052 |
| EPIC-MED-US-007.2.2 The Physician decides whether to prescribe the additional therapy; it is a second prescription on the same vis… | Action / behaviour | as stated | UI + API | AC-EPIC-MED-US-007.2 | TS-MED-051, TS-MED-052 |
| EPIC-MED-US-007.2.3 [Needs Clarification — maximum number of add-ons: Requirements Summary "maximum one add-on"; SRS "max as confi… | Open question | — | UI + API | AC-EPIC-MED-US-007.2 | OQ-s4-20 |
| EPIC-MED-US-007.3.1 [Needs Clarification — Requirements Summary §7: bundles are "post-approval only… never shown during clinical q… | Open question | — | UI | AC-EPIC-MED-US-007.3 | OQ |

#### EPIC-MED-US-008 — No safe medication option [New]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| No safe medication option (story text only) | Rule / flow | As a Patient whose answers rule out every medication for my condition, I should be told before I give ID, pharmacy or card details that Ecura cannot treat me online and what care to seek, and be able to go back and correct an answer, so that I am not charged and do not submit a visit that will be declined. | UI / UI + API | Story (no AC) | TS-MED-053, TS-MED-054, TS-MED-055; OQ-s4-21, OQ-s4-22 |

#### EPIC-FUL-US-005 — Review and consent to telemedicine treatment [Modified]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| EPIC-FUL-US-005.1.1 [Needs Clarification — placement conflicts: the story and SRS (citing a 28-Oct email from Dr. Perez) put conse… | Open question | — | UI | AC-EPIC-FUL-US-005.1 | OQ-s4-23, OQ-s4-24 |
| EPIC-FUL-US-005.1.2 The submit button on the consent step is disabled until every required statement is ticked; trying to continue… | UI message / content | as stated | UI | AC-EPIC-FUL-US-005.1 | TS-FUL-035, TS-FUL-036, TS-FUL-046 |
| EPIC-FUL-US-005.1.3 [Needs Clarification — "Please agree to the required statements to continue." come from the Thinkitive SRS onl… | Open question | — | UI | AC-EPIC-FUL-US-005.1 | OQ-s4-23, OQ-s4-24 |
| EPIC-FUL-US-005.2.1 Under "Please confirm before submitting" the patient must tick all of: "I confirm my answers are accurate"; "I… | Business rule | as stated | UI | AC-EPIC-FUL-US-005.2 | TS-FUL-037, TS-FUL-038, TS-FUL-039, TS-FUL-040, TS-FUL-046 |
| EPIC-FUL-US-005.2.2 Each legal consent (e.g. payment policy, condition forms) is a checkbox with a link that opens the form for re… | Action / behaviour | as stated | UI | AC-EPIC-FUL-US-005.2 | TS-FUL-037, TS-FUL-038, TS-FUL-039, TS-FUL-040, TS-FUL-046 |
| EPIC-FUL-US-005.2.3 [Needs Clarification — the legal consent forms are pending from Dr. Perez's lawyers (A20); placeholders are us… | Open question | — | UI | AC-EPIC-FUL-US-005.2 | OQ-s4-25, OQ-s4-26 |
| EPIC-FUL-US-005.2.4 [Needs Clarification — the prior-authorization policy must be disclosed ("Our patients are informed of this po… | Open question | — | UI | AC-EPIC-FUL-US-005.2 | OQ-s4-25, OQ-s4-26 |
| EPIC-FUL-US-005.3.1 An optional SMS consent asks whether the patient wants texts; it is unticked by default. | UI message / content | as stated | UI | AC-EPIC-FUL-US-005.3 | TS-FUL-041, TS-FUL-042, TS-FUL-043 |
| EPIC-FUL-US-005.3.2 No SMS is sent to a patient who has not given SMS consent; email notices are still sent. | Action / behaviour | as stated | UI | AC-EPIC-FUL-US-005.3 | TS-FUL-041, TS-FUL-042, TS-FUL-043 |
| EPIC-FUL-US-005.3.3 Changing SMS consent later is covered by EPIC-NOTIF-US-006. | Action / behaviour | as stated | UI | AC-EPIC-FUL-US-005.3 | TS-FUL-041, TS-FUL-042, TS-FUL-043 |
| EPIC-FUL-US-005.3.4 [Needs Clarification — where the optional SMS consent is collected (consent step here; unknown in EPIC-NOTIF-U… | Open question | — | UI | AC-EPIC-FUL-US-005.3 | OQ |
| EPIC-FUL-US-005.4.1 Each accepted consent is stored with its document version, date and time. | Shared data / persistence | as stated | UI + API | AC-EPIC-FUL-US-005.4 | TS-FUL-044, TS-FUL-045 |
| EPIC-FUL-US-005.4.2 Accepted consents appear in Account > Consents (EPIC-PORTAL-US-009). | Action / behaviour | as stated | UI | AC-EPIC-FUL-US-005.4 | TS-FUL-044, TS-FUL-045 |

#### EPIC-FUL-US-006 — Review and submit my visit [Modified]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| EPIC-FUL-US-006.1.1 Before submit, the patient sees the condition, treatment preference (chosen medication or "let my physician ch… | Business rule | as stated | UI + API | AC-EPIC-FUL-US-006.1 | TS-FUL-047, TS-FUL-048, TS-FUL-049, TS-FUL-050, TS-FUL-051, TS-FUL-052, TS-FUL-053 |
| EPIC-FUL-US-006.1.2 The price shows the visit price for the visit type ($39.99 for a new visit), charged only if the Physician app… | UI message / content | as stated | UI + API | AC-EPIC-FUL-US-006.1 | TS-FUL-047, TS-FUL-048, TS-FUL-049, TS-FUL-050, TS-FUL-051, TS-FUL-052, TS-FUL-053 |
| EPIC-FUL-US-006.1.3 Health answers cannot be edited here once the questionnaire was submitted. | Business rule | as stated | UI | AC-EPIC-FUL-US-006.1 | TS-FUL-047, TS-FUL-048, TS-FUL-049, TS-FUL-050, TS-FUL-051, TS-FUL-052, TS-FUL-053 |
| EPIC-FUL-US-006.1.4 [Needs Clarification — whether the patient can go back from the review to change pharmacy or card, and the fin… | Open question | — | UI | AC-EPIC-FUL-US-006.1 | OQ-s4-27, OQ-s4-28, OQ-s4-29 |
| EPIC-FUL-US-006.1.5 [Needs Clarification — refill visit price: $49.99 in the Requirements Summary vs $39.99 in the Dev Spec and de… | Open question | — | UI | AC-EPIC-FUL-US-006.1 | OQ-s4-27, OQ-s4-28, OQ-s4-29 |
| EPIC-FUL-US-006.2.1 Submit is blocked while any earlier step is unfinished, with a message naming the unfinished step | UI message / content | as stated | UI | AC-EPIC-FUL-US-006.2 | TS-FUL-054, TS-FUL-055, TS-FUL-056, TS-FUL-057, TS-FUL-058, TS-FUL-059, TS-FUL-060, TS-FUL-064 |
| EPIC-FUL-US-006.2.2 On submit the visit appears in the Physician's queue straight away and the card is not charged. | Shared data / persistence | as stated | UI + API | AC-EPIC-FUL-US-006.2 | TS-FUL-054, TS-FUL-055, TS-FUL-056, TS-FUL-057, TS-FUL-058, TS-FUL-059, TS-FUL-060, TS-FUL-064 |
| EPIC-FUL-US-006.2.3 The patient sees the submission confirmation (EPIC-PORTAL-US-008); its wording never says the visit is "accept… | UI message / content | as stated | UI | AC-EPIC-FUL-US-006.2 | TS-FUL-054, TS-FUL-055, TS-FUL-056, TS-FUL-057, TS-FUL-058, TS-FUL-059, TS-FUL-060, TS-FUL-064 |
| EPIC-FUL-US-006.2.4 The patient can message about the visit from submission onward (Structured Messaging stories). | UI message / content | as stated | UI | AC-EPIC-FUL-US-006.2 | TS-FUL-054, TS-FUL-055, TS-FUL-056, TS-FUL-057, TS-FUL-058, TS-FUL-059, TS-FUL-060, TS-FUL-064 |
| EPIC-FUL-US-006.2.5 [Needs Clarification — the blocking-message wording and the step names come from the Thinkitive SRS only; conf… | Open question | — | UI | AC-EPIC-FUL-US-006.2 | OQ-s4-30 |
| EPIC-FUL-US-006.3.1 A visit submitted during review hours triggers template B1 ("We've received your visit for {condition_name}. A… | Action / behaviour | as stated | UI + API | AC-EPIC-FUL-US-006.3 | TS-FUL-061, TS-FUL-062, TS-FUL-063 |
| EPIC-FUL-US-006.3.2 A visit submitted outside review hours triggers A2, and on a closed day A3 (see EPIC-INTAKE-US-019). | Action / behaviour | as stated | UI | AC-EPIC-FUL-US-006.3 | TS-FUL-061, TS-FUL-062, TS-FUL-063 |
| EPIC-FUL-US-006.3.3 [Needs Clarification — review hours days are not confirmed (7am to 1am ET; MOM 11-02 O8).] | Open question | — | UI | AC-EPIC-FUL-US-006.3 | OQ-s4-31 |

#### EPIC-MSG-US-007 — Raise an issue in a defined way [Modified]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| EPIC-MSG-US-007.1.1 The patient composes a message by choosing a visit, then a topic, then a sub-option/reason, then an optional d… | UI message / content | as stated | UI | AC-EPIC-MSG-US-007.1 | TS-FUL-057, TS-MSG-001, TS-MSG-002, TS-MSG-003, TS-MSG-004, TS-MSG-005, TS-MSG-006, TS-MSG-007, TS-MSG-020, TS-MSG-021, TS-MSG-022, TS-MSG-023 |
| EPIC-MSG-US-007.1.2 There is no free-text message box; the detail field is optional and limited to 300 characters. | UI message / content | as stated | UI | AC-EPIC-MSG-US-007.1 | TS-FUL-057, TS-MSG-001, TS-MSG-002, TS-MSG-003, TS-MSG-004, TS-MSG-005, TS-MSG-006, TS-MSG-007, TS-MSG-020, TS-MSG-021, TS-MSG-022, TS-MSG-023 |
| EPIC-MSG-US-007.1.3 The detail counter turns amber at 100 characters remaining and red at 50 remaining; input beyond 300 character… | Business rule | as stated | UI | AC-EPIC-MSG-US-007.1 | TS-FUL-057, TS-MSG-001, TS-MSG-002, TS-MSG-003, TS-MSG-004, TS-MSG-005, TS-MSG-006, TS-MSG-007, TS-MSG-020, TS-MSG-021, TS-MSG-022, TS-MSG-023 |
| EPIC-MSG-US-007.1.4 A message cannot be sent without a topic and reason. | UI message / content | as stated | UI | AC-EPIC-MSG-US-007.1 | TS-FUL-057, TS-MSG-001, TS-MSG-002, TS-MSG-003, TS-MSG-004, TS-MSG-005, TS-MSG-006, TS-MSG-007, TS-MSG-020, TS-MSG-021, TS-MSG-022, TS-MSG-023 |
| EPIC-MSG-US-007.1.5 [Needs Clarification — the final topic and sub-option list: the EMR Dev Spec names 5 topic categories; the 27-… | Open question | — | UI | AC-EPIC-MSG-US-007.1 | OQ-s4-32, OQ-s4-33 |
| EPIC-MSG-US-007.2.1 Every message is linked to one visit; there is no general message outside a visit. | UI message / content | as stated | UI | AC-EPIC-MSG-US-007.2 | TS-MSG-008, TS-MSG-009, TS-MSG-010, TS-MSG-011, TS-MSG-012, TS-MSG-020, TS-MSG-049 |
| EPIC-MSG-US-007.2.2 A message about a new or unrelated condition gets the reply directing the patient to start a new visit ({condi… | UI message / content | as stated | UI | AC-EPIC-MSG-US-007.2 | TS-MSG-008, TS-MSG-009, TS-MSG-010, TS-MSG-011, TS-MSG-012, TS-MSG-020, TS-MSG-049 |
| EPIC-MSG-US-007.2.3 A records request ("Send my records") is sent as a structured reason linked to the visit; a request for a copy… | Shared data / persistence | as stated | UI | AC-EPIC-MSG-US-007.2 | TS-MSG-008, TS-MSG-009, TS-MSG-010, TS-MSG-011, TS-MSG-012, TS-MSG-020, TS-MSG-049 |
| EPIC-MSG-US-007.2.4 Routing and replies per topic follow EPIC-MSG-US-011; emergency selections follow EPIC-MSG-US-010. | Action / behaviour | as stated | UI | AC-EPIC-MSG-US-007.2 | TS-MSG-008, TS-MSG-009, TS-MSG-010, TS-MSG-011, TS-MSG-012, TS-MSG-020, TS-MSG-049 |
| EPIC-MSG-US-007.3.1 The patient can message about a visit while it is under review. | UI message / content | as stated | UI | AC-EPIC-MSG-US-007.3 | TS-MSG-013, TS-MSG-014, TS-MSG-015, TS-MSG-016 |
| EPIC-MSG-US-007.3.2 After the 7-day window ends (and no other visit is in review), the new-message option for that visit is disabl… | UI message / content | as stated | UI | AC-EPIC-MSG-US-007.3 | TS-MSG-013, TS-MSG-014, TS-MSG-015, TS-MSG-016 |
| EPIC-MSG-US-007.3.3 When the window has closed, the messages screen shows a disclaimer recommending in-person follow-up if symptom… | UI message / content | as stated | UI | AC-EPIC-MSG-US-007.3 | TS-MSG-013, TS-MSG-014, TS-MSG-015, TS-MSG-016 |
| EPIC-MSG-US-007.3.4 [Needs Clarification — the 7-day start point: 2026-10-26 says 7 days from visit approval; 2026-10-29 says mess… | Open question | — | UI | AC-EPIC-MSG-US-007.3 | OQ-s4-34, OQ-s4-35 |
| EPIC-MSG-US-007.4.1 A message sent outside review hours that goes to the physician queue receives the after-hours reply (A1) with … | UI message / content | as stated | UI + API | AC-EPIC-MSG-US-007.4 | TS-MSG-017, TS-MSG-018, TS-MSG-019, TS-MSG-041 |
| EPIC-MSG-US-007.4.2 A message sent on a day marked closed receives the closed-day reply (A3). | UI message / content | as stated | UI | AC-EPIC-MSG-US-007.4 | TS-MSG-017, TS-MSG-018, TS-MSG-019, TS-MSG-041 |
| EPIC-MSG-US-007.4.3 No reply to the patient shows a fixed time promise; physician-review replies use {review_eta}. | UI message / content | as stated | UI + API | AC-EPIC-MSG-US-007.4 | TS-MSG-017, TS-MSG-018, TS-MSG-019, TS-MSG-041 |
| EPIC-MSG-US-007.4.4 [Needs Clarification — review-time target for follow-up messages is "[to be decided]".] | Open question | — | UI | AC-EPIC-MSG-US-007.4 | OQ-s4-36 |

#### EPIC-MSG-US-008 — Manage patient contact efficiently [Covered]

Covered story (no AC on the sheet) — no own surface; see Final Coverage Audit.

#### EPIC-MSG-US-009 — Resolve or reopen a thread [New]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| EPIC-MSG-US-009.1.1 The Messages page lists all the patient's message threads with their visit. | UI message / content | as stated | UI | AC-EPIC-MSG-US-009.1 | TS-MSG-023, TS-MSG-024, TS-MSG-025, TS-MSG-026, TS-MSG-027, TS-MSG-037 |
| EPIC-MSG-US-009.1.2 The patient can filter threads by All, Waiting on reply and Answered. | Action / behaviour | as stated | UI | AC-EPIC-MSG-US-009.1 | TS-MSG-023, TS-MSG-024, TS-MSG-025, TS-MSG-026, TS-MSG-027, TS-MSG-037 |
| EPIC-MSG-US-009.1.3 The patient can search threads. | Action / behaviour | as stated | UI | AC-EPIC-MSG-US-009.1 | TS-MSG-023, TS-MSG-024, TS-MSG-025, TS-MSG-026, TS-MSG-027, TS-MSG-037 |
| EPIC-MSG-US-009.1.4 [Needs Clarification — which fields search matches (visit, condition, topic, reference number)?] | Open question | — | UI | AC-EPIC-MSG-US-009.1 | OQ-s4-37 |
| EPIC-MSG-US-009.2.1 Opening a thread shows the patient's message, the auto-response or holding message, and any Physician reply, w… | UI message / content | as stated | UI + API | AC-EPIC-MSG-US-009.2 | TS-MSG-028, TS-MSG-029, TS-MSG-037 |
| EPIC-MSG-US-009.2.2 No reply shown to the patient contains an unfilled {variable} placeholder. | Action / behaviour | as stated | UI | AC-EPIC-MSG-US-009.2 | TS-MSG-028, TS-MSG-029, TS-MSG-037 |
| EPIC-MSG-US-009.3.1 The patient can mark a thread resolved. | Action / behaviour | as stated | UI | AC-EPIC-MSG-US-009.3 | TS-MSG-030, TS-MSG-031, TS-MSG-032 |
| EPIC-MSG-US-009.3.2 A holding message alone does not resolve a physician-review item; it stays in the physician queue until handle… | UI message / content | as stated | UI + API | AC-EPIC-MSG-US-009.3 | TS-MSG-030, TS-MSG-031, TS-MSG-032 |
| EPIC-MSG-US-009.4.1 After a reply, the patient's onward options are "Start a new visit" and "This did not answer my question". | Action / behaviour | as stated | UI | AC-EPIC-MSG-US-009.4 | TS-MSG-032, TS-MSG-033, TS-MSG-034, TS-MSG-035, TS-MSG-036 |
| EPIC-MSG-US-009.4.2 "This did not answer my question" opens a structured reason selector with four options and no free text. | UI message / content | as stated | UI | AC-EPIC-MSG-US-009.4 | TS-MSG-032, TS-MSG-033, TS-MSG-034, TS-MSG-035, TS-MSG-036 |
| EPIC-MSG-US-009.4.3 Three of the reasons escalate the concern to the physician queue with an ESC- reference number; the fourth sta… | Shared data / persistence | as stated | UI + API | AC-EPIC-MSG-US-009.4 | TS-MSG-032, TS-MSG-033, TS-MSG-034, TS-MSG-035, TS-MSG-036 |
| EPIC-MSG-US-009.4.4 Reopening is available only within the visit's messaging window (see EPIC-MSG-US-007). | Business rule | as stated | UI | AC-EPIC-MSG-US-009.4 | TS-MSG-032, TS-MSG-033, TS-MSG-034, TS-MSG-035, TS-MSG-036 |
| EPIC-MSG-US-009.4.5 [Needs Clarification — the four reason options are not listed in any source.] | Open question | — | UI | AC-EPIC-MSG-US-009.4 | OQ-s4-39 |

#### EPIC-MSG-US-010 — Emergency and crisis alerts [New]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| EPIC-MSG-US-010.1.1 Selecting an emergency symptom (trouble breathing, swelling, yellowing of skin or eyes, or a condition-specifi… | UI message / content | as stated | UI | AC-EPIC-MSG-US-010.1 | TS-MSG-038, TS-MSG-039, TS-MSG-040, TS-MSG-041, TS-MSG-046 |
| EPIC-MSG-US-010.1.2 The alert headline is "Seek emergency care now" and the body is "The symptom you selected may indicate a serio… | UI message / content | as stated | UI | AC-EPIC-MSG-US-010.1 | TS-MSG-038, TS-MSG-039, TS-MSG-040, TS-MSG-041, TS-MSG-046 |
| EPIC-MSG-US-010.1.3 The alert shows "Call 911 now" and "I am not in an emergency — go back". | UI message / content | as stated | UI | AC-EPIC-MSG-US-010.1 | TS-MSG-038, TS-MSG-039, TS-MSG-040, TS-MSG-041, TS-MSG-046 |
| EPIC-MSG-US-010.1.4 Condition-specific emergency screens use their own wording from the Messaging System Reference (e.g. UTI kidne… | UI message / content | as stated | UI | AC-EPIC-MSG-US-010.1 | TS-MSG-038, TS-MSG-039, TS-MSG-040, TS-MSG-041, TS-MSG-046 |
| EPIC-MSG-US-010.1.5 Emergency symptoms are checked before any other routing. | Action / behaviour | as stated | UI | AC-EPIC-MSG-US-010.1 | TS-MSG-038, TS-MSG-039, TS-MSG-040, TS-MSG-041, TS-MSG-046 |
| EPIC-MSG-US-010.2.1 Selecting thoughts of self-harm shows: "If you are having thoughts of harming yourself, please reach out right… | UI message / content | as stated | UI | AC-EPIC-MSG-US-010.2 | TS-MSG-042 |
| EPIC-MSG-US-010.2.2 The screen shows "Call 988", "Text 988" and "Find nearest ER", and the line "You are not alone. Help is availa… | UI message / content | as stated | UI | AC-EPIC-MSG-US-010.2 | TS-MSG-042 |
| EPIC-MSG-US-010.3.1 No message is sent to the patient or the queue when the alert is shown. | UI message / content | as stated | UI + API | AC-EPIC-MSG-US-010.3 | TS-MSG-043, TS-MSG-044, TS-MSG-045 |
| EPIC-MSG-US-010.3.2 The 911 emergency stop is recorded in the visit record and flagged on the physician dashboard for the next rev… | Shared data / persistence | as stated | UI + API | AC-EPIC-MSG-US-010.3 | TS-MSG-043, TS-MSG-044, TS-MSG-045 |
| EPIC-MSG-US-010.3.3 [Needs Clarification — does the same logging and flag apply to the 988 self-harm stop?] | Open question | — | UI | AC-EPIC-MSG-US-010.3 | OQ-s4-40 |

#### EPIC-MSG-US-017 — Safety guards on automatic replies [New]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Safety guards on automatic replies (story text only) | Rule / flow | As a Patient who sends a message outside review hours, I should receive an automatic reply stating when it will be reviewed, and never see an unfilled placeholder or wording that says my message was handled without a physician, so that automated replies are safe and accurate. | UI / UI + API | Story (no AC) | TS-MSG-017, TS-MSG-029, TS-MSG-047; OQ-s4-44 |

#### EPIC-MSG-US-014 — See messaging window closed [Covered]

Covered story (no AC on the sheet) — no own surface; see Final Coverage Audit.

#### EPIC-MSG-US-019 — Update medications and request records [New]

| Element | Type | Limits / Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Update medications and request records (story text only) | Rule / flow | As a Patient, I should be able to report a medication I did not list or have started since my visit, and ask for my records to be sent to another clinician, through message sub-options, so that the Physician reviews the change and records requests are handled. | UI / UI + API | Story (no AC) | TS-MSG-048, TS-MSG-049; OQ-s4-41, OQ-s4-42 |

### Shared Data and Dependency rows

| # | Entity / field | Source | Destinations | Direction / timing | Status | Stories / AC | Covered By |
|---|---|---|---|---|---|---|---|
| SD-s4-01 | Treatment preference (chosen option or "Let my physician choose") | Patient treatment step | Provider Portal case; review screen | Patient → Provider, on save/submit; one-way | Confirmed | MED-002.1, FUL-006.1 | TS-MED-003, TS-MED-005, TS-MED-051, TS-FUL-048 |
| SD-s4-02 | Drug allergies + current medications | Intake (allergy / current-med questions) | Patient profile; Provider case; history; next visit pre-fill | Patient → profile → Provider; pre-fill on return | Confirmed | MED-004.2, MED-004.3 | TS-MED-032, TS-INTAKE-011, TS-MED-034, TS-MED-035, TS-MED-036 |
| SD-s4-03 | Medication gray-out triggers | Admin CFG (EPIC-CFG-US-011) | Patient treatment step (main + add-on) | Admin → new visits, no release | Confirmed | MED-005.3, MED-007.1 | TS-MED-044, TS-MED-045 |
| SD-s4-04 | Curated medication list (CIF, controlled flag, NDC) | Admin catalogue / CIF | Patient treatment step; e-prescribing | Admin → patient | Confirmed (NDC handling Unresolved — OQ-s4-02) | MED-002.2 | TS-MED-006, TS-MED-008, TS-MED-010, TS-MED-019 |
| SD-s4-05 | Add-on selection | Patient treatment step | Provider case; 2nd prescription | Patient → Provider | Confirmed | MED-007.2 | TS-MED-051 |
| SD-s4-06 | Consent records (version, date, time) | Consent step | Account > Consents (PORTAL-009) | On accept; history kept | Confirmed | FUL-005.4 | TS-FUL-044, TS-FUL-045 |
| SD-s4-07 | SMS consent flag | Consent step | Notification service (NOTIF-002/006) | Patient → notifications; gates SMS | Confirmed | FUL-005.3 | TS-FUL-041, TS-FUL-042, TS-FUL-043 |
| SD-s4-08 | Submitted visit + saved card (not charged) | Review & submit | Physician queue; payment processor | Immediate on submit; charge only on approval | Confirmed | FUL-006.2 | TS-FUL-055, TS-FUL-058, TS-FUL-060 |
| SD-s4-09 | Submission email template (B1/A2/A3) ← review hours | Review-hours config (INTAKE-019) | Patient email | At submit | Confirmed (hours Unresolved — OQ-s4-31) | FUL-006.3 | TS-FUL-061, TS-FUL-062, TS-FUL-063 |
| SD-s4-10 | Patient message (visit, topic, reason, detail) | Patient Messages | Physician message center / queue (MSG-011) | Patient → Provider; routed by topic | Confirmed | MSG-007.1, MSG-007.2 | TS-MSG-006, TS-MSG-010, TS-MSG-012 |
| SD-s4-11 | Auto-replies A1/A3/{review_eta} | Messaging rules + review-hours config | Patient thread | System → patient on send | Confirmed | MSG-007.4, MSG-009.2, MSG-017 | TS-MSG-017, TS-MSG-018, TS-MSG-019, TS-MSG-029, TS-MSG-047 |
| SD-s4-12 | Escalation (ESC- reference) | Patient "This did not answer my question" | Physician queue | Patient → Provider | Confirmed | MSG-009.4 | TS-MSG-035 |
| SD-s4-13 | Holding message vs. queue item state | System | Physician queue | Queue item stays open | Confirmed | MSG-009.3 | TS-MSG-031 |
| SD-s4-14 | Emergency stop event (911) | Patient compose | Visit record; physician dashboard flag (MSG-012) | Logged, flagged for next review; no page | Confirmed | MSG-010.3 | TS-MSG-044 |
| SD-s4-15 | Self-harm stop event (988) | Patient compose | Visit record? dashboard? | Unknown | Unresolved — OQ-s4-40 | MSG-010.3 | TS-MSG-045 |
| SD-s4-16 | Medication update via message | Patient message sub-option | Physician; patient profile medication list? | Patient → Provider; profile sync unknown | Unresolved — OQ-s4-41 | MSG-019 | TS-MSG-048 |
| SD-s4-17 | Records request to another clinician | Patient message sub-option | Physician / staff handling | Patient → Provider | Inferred (story text only) | MSG-019, MSG-007.2 | TS-MSG-049 |
| SD-s4-18 | Physician change of selected medication | Provider case | Patient notice (NOTIF-005) | Provider → Patient | Confirmed (notice asserted in NOTIF section) | MED-002.4 | TS-MED-017 |

### Category Applicability

Y = applicable and generated · N/A = not applicable (reason given). Categories: Func = functional/business rules · Val = input validation · Flow = actions & interruptions · State · List = lists/search · API · Sec = security/authN/authZ · Int = integration/cross-portal · Data = data integrity/persistence · Msg = UI messages · A11y = accessibility.

| Story | Func | Val | Flow | State | List | API | Sec | Int | Data | Msg | A11y |
|---|---|---|---|---|---|---|---|---|---|---|---|
| EPIC-MED-US-002 | Y | Y (EG empty choose) | Y (refresh/back) | Y (single select ST) | N/A — fixed short list, no search | Y (tamper, endpoint TBD) | Y | Y (Provider case) | Y | Y (ack text) | Open OQ-s4-43 |
| EPIC-MED-US-003 | Y | N/A — display only, no input | N/A — no create/update | N/A — stateless | N/A | N/A — read-only content | N/A — public catalogue data, no PHI | N/A | N/A | Y (details content) | Y (touch) / OQ-s4-43 |
| EPIC-MED-US-004 | Y | Y (EP+BVA typed allergy) | Y | Y (history versions) | N/A | Y | Y (XSS, horizontal) | Y (profile→Provider) | Y (history) | Y (validation msg) | Open OQ-s4-43 |
| EPIC-MED-US-005 | Y (DT) | N/A — derived from earlier answers | Y (answer change) | Y | N/A | Y (tamper greyed) | Y | Y (Admin CFG) | N/A — no new data stored | Y (reason, count) | Open OQ-s4-43 |
| EPIC-MED-US-007 | Y | Y (BVA max add-ons) | N/A — covered by MED-002 flow scenarios | N/A | N/A | N/A — same save as MED-002 | N/A — same boundary as MED-002/005 tamper scenarios | Y (Provider, 2nd Rx) | Y | N/A — no messages stated | Open OQ-s4-43 |
| EPIC-MED-US-008 | Y | N/A | Y (go back/correct) | Y | N/A | Y (no queue entry) | Y (no card/charge) | Y (queue) | Y (nothing submitted) | Y (wording OQ) | Open OQ-s4-43 |
| EPIC-FUL-US-005 | Y (DT ticks) | N/A — checkboxes only | Y (link round-trip) | Y (version) | N/A | Y (skip consent) | Y | Y (Account > Consents, notifications) | Y | Y | Open OQ-s4-43 |
| EPIC-FUL-US-006 | Y | Y (unfinished steps) | Y (double submit, expiry, failure) | Y (answers locked) | N/A | Y | Y (PAN, horizontal) | Y (queue, payment, email) | Y | Y (no "approved") | Open OQ-s4-43 |
| EPIC-MSG-US-007 | Y | Y (BVA 300, EP topic/reason) | Y (double send, expiry) | Y (window ST/BVA) | N/A — list in MSG-009 | Y (closed window, horizontal) | Y (XSS, authZ) | Y (queue, replies) | Y | Y (A1/A3/disclaimer) | Open OQ-s4-43 |
| EPIC-MSG-US-009 | Y | Y (search input) | N/A — read/mark only; resolve idempotency in ST row | Y (thread ST) | Y (filters, search) | Y | Y (horizontal, signed-out) | Y (ESC → queue) | Y | Y (no placeholders) | Open OQ-s4-43 |
| EPIC-MSG-US-010 | Y | N/A — option selection only | Y (go back) | Y | N/A | Y (no message created) | N/A — no new input surface | Y (dashboard flag) | Y (event log) | Y (verbatim 911/988) | Open OQ-s4-43 |
| EPIC-MSG-US-017 | Y | N/A | N/A | N/A | N/A | N/A — system text | N/A | Y (review hours) | N/A | Y | N/A — no UI beyond thread |
| EPIC-MSG-US-019 | Y | Y (detail via MSG-007 BVA) | N/A — same send flow as MSG-007 | N/A | N/A | Y | Y (records verification — OQ-s4-42) | Y | Open OQ-s4-41 | Y | Open OQ-s4-43 |

### Technique Design

| Trait | Evidence | Technique | Conditions Derived | Scenarios |
|---|---|---|---|---|
| Single-select option list with forms | MED-002.3 | ST | none→A, A→B, capsule→liquid (hide), liquid→cleared (restore) | TS-MED-011, TS-MED-012 |
| Gray-out driven by allergy × pregnancy × breastfeeding | MED-005.1–.3 | DT | 5 collapsed rules (none / allergy / pregnancy / both same / both different) + all-unsafe → hard stop + breastfeeding | TS-MED-037, TS-MED-039, TS-MED-040, TS-MED-041, TS-MED-042 |
| Unavailable-count summary | MED-005.1 | BVA | 0, 1, 2 greyed | TS-MED-038 |
| Consent checkboxes gate submit | FUL-005.1 | DT | 0/5, 4/5, 5/5, 5→4 | TS-FUL-035 |
| Unfinished-step blocking | FUL-006.2 | EP | one invalid class per missing step (ID, pharmacy, card, consents) | TS-FUL-054 |
| Review-hours template choice | FUL-006.3 | DT + BVA | in-hours B1, out-of-hours A2, closed day A3; 06:59/07:00/00:59/01:00 | TS-FUL-061, TS-FUL-062, TS-FUL-063 |
| 300-character detail + counter | MSG-007.1 | BVA + EP | 0, 199, 200, 249, 250, 299, 300, 301, paste 350; whitespace; emoji | TS-MSG-003, TS-MSG-005 |
| Required topic + reason | MSG-007.1 | EP | missing topic; missing reason (separate invalid classes) | TS-MSG-004 |
| Messaging window | MSG-007.3 | ST + BVA | open (under review) → closed at 7d; 6d23:59 / 7d00:00 / 8d; multi-visit rule | TS-MSG-013, TS-MSG-014, TS-MSG-015 |
| Thread lifecycle | MSG-009.3/.4 | ST | Waiting→Answered→Resolved; Answered→Escalated; resolve twice; escalate after window | TS-MSG-032, TS-MSG-036 |
| Escalation reasons | MSG-009.4 | DT | 3 escalating reasons → queue + ESC-; 4th → new intake | TS-MSG-035 |
| Emergency routing precedence | MSG-010.1, .5 | DT + EP | each symptom class; emergency × after-hours; 911 vs 988 | TS-MSG-038, TS-MSG-039, TS-MSG-040, TS-MSG-041, TS-MSG-042, TS-MSG-043, TS-MSG-044, TS-MSG-045, TS-MSG-046 |
| End-to-end patient → provider flows | MED-002.1, MED-004.2, FUL-006.2, MSG-007.2 | UC | main flow + alternate (let physician choose) + exception (session expiry, network failure) | TS-MED-005, TS-MED-032, TS-FUL-055 |
| Free-text inputs, IDs in URLs, tamperable requests | Enterprise security scope; no API contract | EG | XSS payloads, horizontal ID swap, signed-out access, replayed requests, double submit | TS-MED-010, TS-MED-019, TS-MED-029, TS-MED-036, TS-MED-046, TS-MED-051, TS-FUL-046, TS-FUL-058, TS-FUL-064, TS-MSG-006, TS-MSG-016, TS-MSG-020, TS-MSG-021, TS-MSG-023, TS-MSG-027, TS-MSG-037 |
| Thin specs (PA policy, 988 logging) | FUL-005.2, MSG-010.3 | EX | charter: confirm placement/logging once OQ answered | TS-FUL-040, TS-MSG-045 |

### Combinatorial Reduction Log

| Area | Full space | Strategy | Reason | Residual risk |
|---|---|---|---|---|
| Gray-out triggers (allergy × pregnancy × breastfeeding × per-medication config) | per-condition × per-medication, unbounded until CIF lists arrive | Sampled: 5 collapsed DT rules on one representative condition (UTI / yeast) | Per-condition pregnancy list not yet in CIF (OQ-s4-15) | Condition-specific mappings untested until lists are confirmed — re-derive per condition (sampled) |
| Controlled-medication check across all conditions | all live conditions × options | Exhaustive over the catalogue export (one scenario) | Compliance-critical | None once the catalogue export is complete |
| Message topics × sub-options × review-hours window | final list TBD | Sampled: representative physician-review topic per window | Topic list not shortlisted (OQ-s4-33) | Per-topic routing untested — re-derive when list is final (sampled) |

### Coverage Evaluation

| # | Dimension | Items | Covered | N/A | Open | Gaps found | Gaps fixed |
|---|---|---|---|---|---|---|---|
| 1 | Requirements & AC | 33 AC + 3 no-AC stories | 32 AC; 3 stories via story text | 0 | 1 AC (clarification-only) + 3 no-AC stories | 4 | 0 (need client input) |
| 2 | Functional & rules | 71 rule/flow items | all | 0 | rules behind OQ-s4-01/04/10/12/18/20/22/35/38 | 9 | 9 (scenarios written against observable behaviour; rule TBD) |
| 3 | Pos/Neg/Edge/Boundary | Pos 51 · Neg 17 · Edge 35 · BVA 7 | every input field has EP+BVA where a limit is stated | Fields with no stated limit (typed allergy length) | OQ-s4-11, OQ-s4-32 | 4 | 4 |
| 4 | API & service | 46 server-enforced rows | all marked UI + API | — | endpoints/contracts TBD (OQ-s4-06) | 6 (tamper, replay) | 6 |
| 5 | Security & permission | Sec 9 · Perm 5 | XSS on every free-text field (allergy, current meds, message detail, search); horizontal ID swap on profile, visit, message, thread; signed-out; PAN masking | — | records-request verification (OQ-s4-42) | 9 | 9 |
| 6 | Cross-portal/module | 18 dependency rows | 16 rows with scenarios | 0 | 4 Unresolved (988 logging, medication update sync) | 2 | 0 (OQ) |
| 7 | Data mapping & persistence | profile, history, consent version, preference persistence | covered | 0 | current-med profile sync via message (OQ-s4-41) | 3 | 2 |
| 8 | State & workflow | option select, gray-out on answer change, consent version, window, thread lifecycle, emergency go-back | 14 ST scenarios | 0 | Resolved→reopen (OQ-s4-38) | 4 | 3 |
| 9 | Errors/recovery/concurrency | double submit/send, session expiry (submit, compose), network failure at submit, refresh/back | covered | consent-step refresh (rule not stated — logged, no scenario) | 1 | 6 | 5 |
| 10 | Technique conditions | 15 technique rows | all derived conditions have scenarios | 0 | sampled areas in Reduction Log (labelled sampled) | 3 | 3 |
| 11 | Regression | Shared-field destinations (Provider case, profile, Account > Consents, queue, email) | each destination has a scenario | 0 | 0 | 0 | 0 |
| 12 | Surface map & traceability | every AC bullet row | every non-clarification bullet maps to scenarios; clarification bullets map to OQs | 0 | see Final Audit | 0 | 0 |

Accessibility (Enterprise): no AC or NFR states accessibility criteria for these screens. No WCAG level is invented; logged as OQ-s4-43. TS for touch-access to details (OQ-s4-08) is the only accessibility-adjacent scenario.

### Optimization Log

| Merged (Phase A) | Survivor | Reason | Parents kept |
|---|---|---|---|
| MSG-017 draft "After-hours auto-reply states when the message will be reviewed" | TS-MSG-017 | Same trigger, data, outcome, layer and role as the MSG-007.4 A1 scenario | EPIC-MSG-US-007 · AC-.4, EPIC-MSG-US-017 |
| MSG-017 draft "Auto-reply never contains an unfilled placeholder" | TS-MSG-029 | Same assertion over the same templates as MSG-009.2 | EPIC-MSG-US-009 · AC-.2, EPIC-MSG-US-017 |

No other merges: the remaining similar pairs differ in role (patient vs. physician view), state, layer or failure mode (e.g. the XSS checks on allergy vs. message detail are different surfaces). Dimensions 1, 6 and 12 were re-run after the merge, with no change.

### Final Coverage Audit

| AC / Story | Title | Status | Scenarios | Linked OQ |
|---|---|---|---|---|
| EPIC-MED-US-001 | Confirm or update my current medications | Not Applicable — Covered story, covered by EPIC-MED-US-004 (AC .2, .3) | — | — |
| AC-EPIC-MED-US-002.1 | Choose own medication or let the physician choose | Covered | TS-MED-001, TS-MED-002, TS-MED-003, TS-MED-004, TS-MED-005, TS-MED-018 | OQ-s4-01 |
| AC-EPIC-MED-US-002.2 | Curated list for the condition only | Covered | TS-MED-006, TS-MED-007, TS-MED-008, TS-MED-009, TS-MED-010, TS-MED-019 | OQ-s4-02, OQ-s4-06 |
| AC-EPIC-MED-US-002.3 | Exactly one main option | Covered | TS-MED-003, TS-MED-011, TS-MED-012, TS-MED-013, TS-MED-014 | OQ-s4-03, OQ-s4-04 |
| AC-EPIC-MED-US-002.4 | Preference, not a guarantee | Covered | TS-MED-005, TS-MED-015, TS-MED-016, TS-MED-017 | OQ-s4-05 |
| AC-EPIC-MED-US-003.1 | Option summary | Covered | TS-MED-020 | — |
| AC-EPIC-MED-US-003.2 | Option details | Covered | TS-MED-021, TS-MED-022, TS-MED-023 | OQ-s4-07, OQ-s4-08 |
| AC-EPIC-MED-US-004.1 | Declare drug allergies | Covered | TS-MED-024, TS-MED-025, TS-MED-026, TS-MED-027, TS-MED-028, TS-MED-029, TS-MED-036 | OQ-s4-09, OQ-s4-10, OQ-s4-11 |
| AC-EPIC-MED-US-004.2 | Declare current medications | Covered | TS-MED-029, TS-MED-030, TS-MED-031, TS-MED-032, TS-MED-036, TS-MSG-048 | OQ-s4-12 |
| AC-EPIC-MED-US-004.3 | Returning patient confirms or updates | Covered | TS-INTAKE-011, TS-MED-033, TS-MED-034, TS-MED-035, TS-MED-036 | — |
| AC-EPIC-MED-US-005.1 | Allergy rules out an option | Covered | TS-MED-022, TS-MED-037, TS-MED-038, TS-MED-042, TS-MED-043, TS-MED-046, TS-MED-050 | OQ-s4-13, OQ-s4-14, OQ-s4-17, OQ-s4-18 |
| AC-EPIC-MED-US-005.2 | Pregnancy or breastfeeding rules out an option | Covered | TS-MED-039, TS-MED-040, TS-MED-041, TS-MED-042 | OQ-s4-15, OQ-s4-16 |
| AC-EPIC-MED-US-005.3 | Other intake answers | Covered | TS-MED-044, TS-MED-045 | OQ-s4-19 |
| AC-EPIC-MED-US-007.1 | Offer configured additional therapy | Covered | TS-MED-013, TS-MED-047, TS-MED-048, TS-MED-049, TS-MED-050 | — |
| AC-EPIC-MED-US-007.2 | Selection and limits | Covered | TS-MED-051, TS-MED-052 | OQ-s4-20 |
| AC-EPIC-MED-US-007.3 | When the add-on is offered | Open | — | OQ-s4-45 |
| EPIC-MED-US-008 | No safe medication option | Open — no AC written (scenarios from story text) | TS-MED-053, TS-MED-054, TS-MED-055 | OQ-s4-21, OQ-s4-22 |
| AC-EPIC-FUL-US-005.1 | Placement | Covered | TS-FUL-035, TS-FUL-036, TS-FUL-046 | OQ-s4-23, OQ-s4-24 |
| AC-EPIC-FUL-US-005.2 | Required statements | Covered | TS-FUL-037, TS-FUL-038, TS-FUL-039, TS-FUL-040, TS-FUL-046 | OQ-s4-25, OQ-s4-26 |
| AC-EPIC-FUL-US-005.3 | SMS consent | Covered | TS-FUL-041, TS-FUL-042, TS-FUL-043 | — |
| AC-EPIC-FUL-US-005.4 | Consent record | Covered | TS-FUL-044, TS-FUL-045 | — |
| AC-EPIC-FUL-US-006.1 | Review summary | Covered | TS-FUL-047, TS-FUL-048, TS-FUL-049, TS-FUL-050, TS-FUL-051, TS-FUL-052, TS-FUL-053 | OQ-s4-27, OQ-s4-28, OQ-s4-29 |
| AC-EPIC-FUL-US-006.2 | Submit the visit | Covered | TS-FUL-054, TS-FUL-055, TS-FUL-056, TS-FUL-057, TS-FUL-058, TS-FUL-059, TS-FUL-060, TS-FUL-064 | OQ-s4-30 |
| AC-EPIC-FUL-US-006.3 | Submission email | Covered | TS-FUL-061, TS-FUL-062, TS-FUL-063 | OQ-s4-31 |
| AC-EPIC-MSG-US-007.1 | Structured compose flow | Covered | TS-FUL-057, TS-MSG-001, TS-MSG-002, TS-MSG-003, TS-MSG-004, TS-MSG-005, TS-MSG-006, TS-MSG-007, TS-MSG-020, TS-MSG-021, TS-MSG-022, TS-MSG-023 | OQ-s4-32, OQ-s4-33 |
| AC-EPIC-MSG-US-007.2 | Visit-specific messages | Covered | TS-MSG-008, TS-MSG-009, TS-MSG-010, TS-MSG-011, TS-MSG-012, TS-MSG-020, TS-MSG-049 | — |
| AC-EPIC-MSG-US-007.3 | Messaging window | Covered | TS-MSG-013, TS-MSG-014, TS-MSG-015, TS-MSG-016 | OQ-s4-34, OQ-s4-35 |
| AC-EPIC-MSG-US-007.4 | Confirmation after sending | Covered | TS-MSG-017, TS-MSG-018, TS-MSG-019, TS-MSG-041 | OQ-s4-36 |
| EPIC-MSG-US-008 | Manage patient contact efficiently | Not Applicable — Covered story, covered by EPIC-MSG-US-009 and Provider Portal messaging stories | — | — |
| AC-EPIC-MSG-US-009.1 | Message list, search and filters | Covered | TS-MSG-023, TS-MSG-024, TS-MSG-025, TS-MSG-026, TS-MSG-027, TS-MSG-037 | OQ-s4-37 |
| AC-EPIC-MSG-US-009.2 | Read replies | Covered | TS-MSG-028, TS-MSG-029, TS-MSG-037 | — |
| AC-EPIC-MSG-US-009.3 | Mark resolved | Covered | TS-MSG-030, TS-MSG-031, TS-MSG-032 | OQ-s4-38 |
| AC-EPIC-MSG-US-009.4 | Reopen or start a new visit | Covered | TS-MSG-032, TS-MSG-033, TS-MSG-034, TS-MSG-035, TS-MSG-036 | OQ-s4-39 |
| AC-EPIC-MSG-US-010.1 | Emergency symptom shows the 911 screen | Covered | TS-MSG-038, TS-MSG-039, TS-MSG-040, TS-MSG-041, TS-MSG-046 | — |
| AC-EPIC-MSG-US-010.2 | Self-harm shows the 988 line | Covered | TS-MSG-042 | — |
| AC-EPIC-MSG-US-010.3 | No message sent; event recorded | Covered | TS-MSG-043, TS-MSG-044, TS-MSG-045 | OQ-s4-40 |
| EPIC-MSG-US-017 | Safety guards on automatic replies | Open — no AC written (scenarios from story text) | TS-MSG-017, TS-MSG-029, TS-MSG-047 | OQ-s4-44 |
| EPIC-MSG-US-014 | See messaging window closed | Not Applicable — Covered story, covered by EPIC-MSG-US-007 (AC .3) | TS-MSG-014 | — |
| EPIC-MSG-US-019 | Update medications and request records | Open — no AC written (scenarios from story text) | TS-MSG-048, TS-MSG-049 | OQ-s4-41, OQ-s4-42 |

Covered lines are covered for every bullet the evidence states. The OQs in the last column are open sub-rules that need re-derivation once answered; complete coverage is **not** claimed while those OQs are open.

### Open Questions

| ID | AC / Story | Question | Blocks |
|---|---|---|---|
| OQ-s4-01 | AC-EPIC-MED-US-002.1 | What happens when "I'd like to choose my medication" is picked but no option is selected (block + message?) | Expected result of TS-MED-004 |
| OQ-s4-02 | AC-EPIC-MED-US-002.2 | Display rule for a CIF medication with no NDC or discontinued in ScriptSure (11-02 O12) | Expected result of TS-MED-010 |
| OQ-s4-03 | AC-EPIC-MED-US-002.3 | When a hidden form (pill) is restored after the liquid form is deselected | Expected result of TS-MED-012 |
| OQ-s4-04 | AC-EPIC-MED-US-002.3 | Per-condition single vs. combination rule (Angular cheilitis, Facial Acne max 2, yeast oral+topical) | Expected result of TS-MED-014 |
| OQ-s4-05 | AC-EPIC-MED-US-002.4 | Acknowledgement wording (SRS only) to be confirmed by Dr. Perez | Expected result of TS-MED-015 |
| OQ-s4-06 | AC-EPIC-MED-US-002.2 | API contract for saving treatment preference (endpoint, error format) — no API evidence yet | Expected result of TS-MED-019 |
| OQ-s4-07 | AC-EPIC-MED-US-003.2 | Source of side-effect and "when to seek care" text per medication | Expected result of TS-MED-021 |
| OQ-s4-08 | AC-EPIC-MED-US-003.2 | Hover vs. expand on touch screens (dev feedback 11-04) | Expected result of TS-MED-023 |
| OQ-s4-09 | AC-EPIC-MED-US-004.1 | Allergy prompt and validation message wording (SRS only) | Expected result of TS-MED-026 |
| OQ-s4-10 | AC-EPIC-MED-US-004.1 | Exclusivity of "No known drug allergies" vs. a declared allergy | Expected result of TS-MED-027 |
| OQ-s4-11 | AC-EPIC-MED-US-004.1 | Max length and duplicate handling for typed "other" allergy | Expected result of TS-MED-028 |
| OQ-s4-12 | AC-EPIC-MED-US-004.2 | Is the current-medications question required (empty answer)? | Expected result of TS-MED-031 |
| OQ-s4-13 | AC-EPIC-MED-US-005.1 | Unavailable-option reason and summary wording (SRS/prototype only) | Expected result of TS-MED-037 |
| OQ-s4-14 | AC-EPIC-MED-US-005.1 | Summary line wording/visibility for 0 and 1 unavailable options | Expected result of TS-MED-038 |
| OQ-s4-15 | AC-EPIC-MED-US-005.2 | Per-condition pregnancy gray-out list (being added to CIF) | Expected result of TS-MED-039 |
| OQ-s4-16 | AC-EPIC-MED-US-005.2 | Does pregnancy gray out (Req Summary, 11-02) or red-flag (SRS, prototypes)? | Expected result of TS-MED-039 |
| OQ-s4-17 | AC-EPIC-MED-US-005.1 | Reason text when allergy and pregnancy both rule out the same option | Expected result of TS-MED-042 |
| OQ-s4-18 | AC-EPIC-MED-US-005.1 | Is a chosen option deselected when a later answer change rules it out? | Expected result of TS-MED-043 |
| OQ-s4-19 | AC-EPIC-MED-US-005.3 | Gray out vs. hide for Flight Anxiety propranolol / Vaginal Dryness flags | Expected result of TS-MED-045 |
| OQ-s4-20 | AC-EPIC-MED-US-007.2 | Maximum number of add-ons (1 / as configured / 2 prescriptions per visit) | Expected result of TS-MED-052 |
| OQ-s4-21 | EPIC-MED-US-008 | No-safe-option message wording and care advice (no AC written) | Expected result of TS-MED-053 |
| OQ-s4-22 | EPIC-MED-US-008 | Is a visit/draft record retained when no option is safe (hard stop vs. red flag)? Is it a hard stop? | Expected result of TS-MED-054 |
| OQ-s4-23 | AC-EPIC-FUL-US-005.1 | Disabled submit vs. enabled with message (dev feedback 11-04); message wording (SRS only) | Expected result of TS-FUL-035 |
| OQ-s4-24 | AC-EPIC-FUL-US-005.1 | Consent step placement (before questionnaire submit / before payment / before submit visit) | Expected result of TS-FUL-036 |
| OQ-s4-25 | AC-EPIC-FUL-US-005.2 | Final legal consent list and wording (A20); is agree-to-all allowed? | Expected result of TS-FUL-039 |
| OQ-s4-26 | AC-EPIC-FUL-US-005.2 | Prior-authorization policy wording and placement | Expected result of TS-FUL-040 |
| OQ-s4-27 | AC-EPIC-FUL-US-006.1 | Work or school note add-on price | Expected result of TS-FUL-050 |
| OQ-s4-28 | AC-EPIC-FUL-US-006.1 | Refill visit price ($49.99 vs $39.99) | Expected result of TS-FUL-051 |
| OQ-s4-29 | AC-EPIC-FUL-US-006.1 | Can the patient go back from review to change pharmacy/card; final screen order (11-02 O3) | Expected result of TS-FUL-053 |
| OQ-s4-30 | AC-EPIC-FUL-US-006.2 | Blocking-message wording and step names (SRS only) | Expected result of TS-FUL-054 |
| OQ-s4-31 | AC-EPIC-FUL-US-006.3 | Review hours and days (7am–1am ET draft, 11-02 O8) | No scenario asserts it (Open) |
| OQ-s4-32 | AC-EPIC-MSG-US-007.1 | How emoji/multi-byte characters count toward 300; whitespace-only detail handling | Expected result of TS-MSG-005 |
| OQ-s4-33 | AC-EPIC-MSG-US-007.1 | Final topic and sub-option list | Expected result of TS-MSG-007 |
| OQ-s4-34 | AC-EPIC-MSG-US-007.3 | 7-day window start point: approval vs. submission (10-29 O2, O10) | No scenario asserts it (Open) |
| OQ-s4-35 | AC-EPIC-MSG-US-007.3 | Meaning of "(and no other visit is in review)" for closing a visit's window | Expected result of TS-MSG-015 |
| OQ-s4-36 | AC-EPIC-MSG-US-007.4 | Review-time target for follow-up messages | Expected result of TS-MSG-019 |
| OQ-s4-37 | AC-EPIC-MSG-US-009.1 | Fields matched by message search | Expected result of TS-MSG-026 |
| OQ-s4-38 | AC-EPIC-MSG-US-009.3 | Can a Resolved thread be reopened; state model for threads | Expected result of TS-MSG-032 |
| OQ-s4-39 | AC-EPIC-MSG-US-009.4 | The four "This did not answer my question" reasons | Expected result of TS-MSG-034 |
| OQ-s4-40 | AC-EPIC-MSG-US-010.3 | Is the 988 self-harm stop logged and flagged like 911? | Expected result of TS-MSG-045 |
| OQ-s4-41 | EPIC-MSG-US-019 | Routing/reply for "Update my medications"; does it update the profile list (no AC written)? | Expected result of TS-MSG-048 |
| OQ-s4-42 | EPIC-MSG-US-019 | How the records recipient is captured without free text; verification and fulfilment owner (no AC written) | Expected result of TS-MSG-049 |
| OQ-s4-43 | All s4 stories | Accessibility criteria (keyboard, screen reader, contrast) are not stated in any AC/NFR for these screens — level and scope? | No scenario asserts it (Open) |
| OQ-s4-44 | EPIC-MSG-US-017 | Story has no AC: confirm the scenarios (A1 reply states review time; no placeholder; no "handled without physician" wording) are the intended acceptance | No scenario asserts it (Open) |
| OQ-s4-45 | AC-EPIC-MED-US-007.3 | Is the add-on offered in the intake treatment step (08-23 call, SRS) or post-approval only (Req Summary §7)? Launch scope of bundles? | No scenario asserts it (Open); TS-MED add-on scenarios assume the treatment step |

Note: EPIC-FUL-US-009 (mail-order pharmacy) is in the 2026-11-03 AC file but not on the live sheet; it is out of scope for s4 (sheet wins).


---

## Visit Management (s5)

Run 2026-11-06 · Strategist [FS] Enterprise · Source: live sheet AC column (pp-stories-ac.json), evidence from AC-patient-portal-2026-11-03.md lines 1953-2398.

**Phase A initial: 122 · Phase B added: 55 · merged: 2 · final: 175**

Stories: 17 in section · 15 with AC (43 AC sections) · 2 Covered (EPIC-PORTAL-US-002 → EPIC-PORTAL-US-001.2 / EPIC-PORTAL-US-008.2; EPIC-PORTAL-US-005 → EPIC-PORTAL-US-004.2), no scenarios of their own.

Layer note: no API contract, repo or DB evidence exists, so the API Endpoint column is blank. "UI + API" rows mark server-enforced rules (authZ, charging, state guards) whose endpoint is TBD.

### Test Surface Maps

**EPIC-PORTAL-US-001 — Visit status tracking**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Status label (7 values) | State | Exactly one of 7 labels | UI | .1 | TS-PORTAL-001, TS-PORTAL-022 |
| Live status update | Behaviour | No re-login | UI + API | .1 | TS-PORTAL-002 |
| Label consistency home/Visits/Payments | Shared data | Same label | UI | .1 | TS-PORTAL-003 |
| 72 h no-reply closure | Timer / state | 72 h, $0 | UI + API | .1 | TS-PORTAL-004, TS-CLAR-012 |
| Expected review time | Display rule | Submitted / Under review only | UI | .2 | TS-PORTAL-005 |
| Review-hours rule | Decision | in hours / after hours / closed day | UI | .2 | TS-PORTAL-006, TS-PORTAL-007, TS-PORTAL-008, TS-PORTAL-009 |
| Activity timeline | List | chronological, date+time | UI | .3 | TS-PORTAL-010, TS-PORTAL-011 |
| Pharmacy status + explanation | Display | after approval; fixed text | UI | .4 | TS-PORTAL-012, TS-PORTAL-013 |
| Payment failure at approval | Failure path | Rx not sent; update card | UI + API | .4 | TS-PORTAL-014 |
| Visit access control | Security/RBAC | own visit only; signed-in | UI + API | .1 | TS-PORTAL-015, TS-PORTAL-016, TS-PORTAL-017 |
| Identity verification status (story text) | Display | no AC | UI | — | Open — OQ-s5-05 |

**Visit state model (cross-story)**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Unfinished → Submitted → Under review | Transition | submit; physician opens | UI + API | PORTAL-001.1, 008.1 | TS-PORTAL-018 |
| Under review → Approved / Referred / Not approved | Transition | decision | UI + API | PORTAL-001.1 | TS-PORTAL-019, TS-PORTAL-020, TS-PORTAL-021 |
| Under review ⇄ Clarification requested | Transition | request / reply | UI + API | CLAR-001.1-.2 | TS-CLAR-002, TS-CLAR-006, TS-CLAR-001 |
| Clarification requested → Closed – No Patient Response | Transition | 72 h | UI + API | CLAR-001.3 | TS-CLAR-012, TS-CLAR-013 |
| Waiting → Cancelled | Transition | before decision (DP 54) | UI + API | PORTAL-010 | TS-PORTAL-085, TS-PORTAL-087 |
| Final-state guards | Invalid transitions | no cancel/reply/continue | UI + API | PORTAL-001.1, 010.1, CLAR-001.3 | TS-PORTAL-022, TS-PORTAL-086, TS-CLAR-014, TS-CLAR-015 |
| Unfinished never queued | Invalid transition | — | UI + API | PORTAL-013.1 | TS-PORTAL-023, TS-PORTAL-110 |

**EPIC-PORTAL-US-008 — Submission confirmation**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Confirmation screen text | Display | submitted / under review; charge sentence | UI | .1 | TS-PORTAL-024, TS-PORTAL-025 |
| Visit appears in portal | Shared data | Submitted / Under review | UI | .1 | TS-PORTAL-026 |
| Review-time line | Decision | 3 rules | UI | .2 | TS-PORTAL-027, TS-PORTAL-028, TS-PORTAL-029, TS-PORTAL-009 |
| Medication line | Display | selected / physician chooses | UI | .3 | TS-PORTAL-030, TS-PORTAL-031 |
| Pharmacy line | Display | selected pharmacy, e-Rx after approval | UI | .3 | TS-PORTAL-032 |
| Note in total | Display | with / without note | UI | .3 | TS-PORTAL-033 |
| Submission email B1/A2/A3 | Notification | 3 rules | API | .4 | TS-NOTIF-014, TS-NOTIF-015, TS-NOTIF-016 |
| Submit action | Action | double submit, refresh/back, session expiry, failure | UI + API | .1 | TS-PORTAL-034, TS-PORTAL-035, TS-PORTAL-036, TS-PORTAL-037 |

**EPIC-PORTAL-US-003 — Visit history**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Row fields | List | condition, date, type, outcome | UI | .1 | TS-PORTAL-038 |
| Outcome labels | Enum | patient-facing only | UI | .1 | TS-PORTAL-039 |
| $0 for declined/referred | Rule | $0 | UI | .1 | TS-PORTAL-040 |
| Hard-stopped encounter excluded | Rule | never listed | UI + API | .1 | TS-PORTAL-041 |
| Quick filter | Filter | outcome; All | UI | .2 | TS-PORTAL-042, TS-PORTAL-043 |
| Sort | Order | newest first | UI | .2 | TS-PORTAL-044 |
| Search | Input | fields TBD | UI | .2 | TS-PORTAL-045, TS-PORTAL-046 |
| Open visit → AVS / referral | Navigation | by outcome | UI | .3 | TS-PORTAL-048, TS-PORTAL-049 |
| Own visits only | RBAC | — | UI + API | .1 | TS-PORTAL-047 |

**EPIC-PORTAL-US-004 — After-visit summary**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| AVS generation on approval | Event | condition-specific | UI + API | .1 | TS-PORTAL-050 |
| View / PDF / print | Action | — | UI | .1 | TS-PORTAL-051, TS-PORTAL-052 |
| B2 {visit_link} | Notification | opens summary | UI + API | .1 | TS-PORTAL-053 |
| No AVS when not approved | Rule | 4 statuses | UI + API | .1 | TS-PORTAL-054 |
| Content blocks | Content | plan, dosing, signs | UI | .2 | TS-PORTAL-055 |
| CIF end-of-visit text | Shared data | verbatim | UI | .2 | TS-PORTAL-056 |
| Bridge statement (refill) | Rule | refill only | UI | .2 | TS-PORTAL-057 |
| No Rx print/download | Rule | — | UI | .2 | TS-PORTAL-058 |
| D7 records request | Notification | auto-reply | UI | .3 | TS-PORTAL-059 |
| Own AVS only | RBAC | — | UI + API | .1 | TS-PORTAL-060 |

**EPIC-CLAR-US-001 — Clarification**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Status Clarification requested | State | — | UI + API | .1 | TS-CLAR-002 |
| B3 message | Notification | question + reply link | UI + API | .1 | TS-CLAR-003 |
| SMS content | Notification / privacy | no clinical detail | API | .1 | TS-CLAR-004 |
| Stepper numbering | UI | per question; 1 and 3 questions | UI | .2 | TS-CLAR-005 |
| Reply + badge | Action / shared data | Next per question | UI + API | .2 | TS-CLAR-006 |
| Detail field | Input | ≤ 300 chars | UI + API | .2 | TS-CLAR-007, TS-CLAR-008, TS-CLAR-009, TS-CLAR-010 |
| Reply action interruptions | Action | double click, session expiry | UI + API | .2 | TS-CLAR-017, TS-CLAR-018 |
| 24 h / 48 h reminders | Timer | 24 h, 48 h | API | .3 | TS-CLAR-011, TS-CLAR-016 |
| 72 h closure + B7 | Timer / state | 72 h; $0; no Rx | UI + API | .3 | TS-CLAR-012, TS-CLAR-013, TS-CLAR-014, TS-CLAR-015 |
| Own clarification only | RBAC | — | UI + API | .2 | TS-CLAR-019 |

**EPIC-REF-US-002 — Portal referral**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Referral page (declined / referred) | Display | 2 classes | UI | .1 | TS-REF-019, TS-REF-020, TS-REF-031 |
| $0 statement | Rule | $0 | UI | .1 | TS-REF-021 |
| Physician note | Optional content | present / absent | UI | .1 | TS-REF-022, TS-REF-023 |
| B4 / B5 + SMS privacy | Notification | log in for details | UI + API | .1 | TS-REF-024 |
| Next step by decision | Decision | PCP-UC / UC today / ER | UI | .2 | TS-REF-025, TS-REF-026, TS-REF-027 |
| Nearby facilities | Integration | PCP + ≥ 2 UC; location | UI | .2 | TS-REF-028, TS-REF-029 |
| Reason text | Content | conflict | UI | .3 | Open — OQ-s5-18 |
| Print layout | Output | one page, no chrome | UI | .4 | TS-REF-030 |
| Own referral only | RBAC | — | UI + API | .1 | TS-REF-032 |

**EPIC-REF-US-004 — In-Person Care Recommendation**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Shown after red-flag submission | Flow | — | UI | .1 | TS-REF-033 |
| PDF download | Output | same as screen | UI | .1 | TS-REF-034 |
| No Rx, no charge | Rule | $0 | UI + API | .1 | TS-REF-035 |
| Document fields | Content | 8 fields | UI | .2 | TS-REF-036, TS-REF-044 |
| Level of care | Enum | Urgent Care / Emergency | UI | .2 | TS-REF-037, TS-REF-038 |
| Uniform layout | Rule | only condition + level vary | UI | .2 | TS-REF-043 |
| Highest urgency wins | Decision | mixed / all-UC | UI | .3 | TS-REF-039, TS-REF-040 |
| No trigger disclosure | Privacy | — | UI | .3 | TS-REF-041 |
| Non-urgent exclusion | Rule | no UC recommendation | UI | .3 | TS-REF-042 |
| Own PDF only | RBAC | — | UI + API | .1 | TS-REF-017 |

**EPIC-PORTAL-US-006 — New visit**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| New visit action | Action | same options as Get Treatment Now | UI | .1 | TS-PORTAL-061 |
| Same stepper + under review | Flow | — | UI | .1 | TS-PORTAL-062 |
| From not-approved visit | Flow | same / other condition | UI + API | .1 | TS-PORTAL-063, TS-PORTAL-064 |
| Current-state question | Input / rule | every visit; hard stops | UI + API | .2 | TS-PORTAL-065, TS-PORTAL-066, TS-PORTAL-067, TS-PORTAL-041 |
| DOB / sex not re-asked | Rule | stored DOB used | UI | .2 | TS-PORTAL-068 |
| On-file data not re-entered | Rule | list TBD | UI | .2 | TS-PORTAL-069 |

**EPIC-PORTAL-US-007 — Prescriptions**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Row fields | List | med, dose, date, pharmacy, status | UI | .1 | TS-PORTAL-070, TS-PORTAL-076 |
| Default current / see all | Filter | — | UI | .1 | TS-PORTAL-071 |
| Read-only; no print/download | Rule | — | UI + API | .1 | TS-PORTAL-072, TS-PORTAL-073 |
| Empty list | Edge | — | UI | .1 | TS-PORTAL-077 |
| Search / filter | Input | values TBD | UI | .2 | Open — OQ-s5-23 |
| Pharmacy change before / after Rx submit | State guard | — | UI + API | .3 | TS-PORTAL-074, TS-PORTAL-075 |
| Refill link | Navigation | conflict | UI | .3 | Open — OQ-s5-24 |
| Own prescriptions only | RBAC | — | UI + API | .1 | TS-PORTAL-078 |

**EPIC-PORTAL-US-009 — Consent records**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Consents list fields | List | name, status, full date | UI | .1 | TS-PORTAL-079, TS-PORTAL-080 |
| SMS opt-in | Enum | opted in / not | UI | .1 | TS-PORTAL-081, TS-PORTAL-082 |
| Link to form | Navigation | — | UI | .2 | TS-PORTAL-083 |
| Download / withdraw | Action | TBD | UI | .2 | Open — OQ-s5-26 |
| Own consents only | RBAC | — | UI + API | .1 | TS-PORTAL-084 |

**EPIC-PORTAL-US-010 — Visit cancellation (conditional)**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Cancel availability by state | State guard | before decision only | UI + API | .1 | TS-PORTAL-085, TS-PORTAL-086 |
| Queue removal, $0 | Rule | — | UI + API | .2 | TS-PORTAL-087, TS-PORTAL-088 |
| D2 message | Notification | exact text | UI + API | .2 | TS-PORTAL-089 |
| Interruptions / race | Action | double click; concurrent approve | UI + API | .1-.2 | TS-PORTAL-091, TS-PORTAL-090 |
| Own visit only | RBAC | — | UI + API | .1 | TS-PORTAL-092 |

**EPIC-PORTAL-US-011 — Portal access**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Sign-in after window | Access | — | UI | .1 | TS-PORTAL-093 |
| New visit after window | Action | — | UI | .1 | TS-PORTAL-094 |
| New-message disabled + disclaimer | Decision | window ended × other visit in review | UI | .2 | TS-PORTAL-095, TS-PORTAL-096 |

**EPIC-INTAKE-US-018 — Work / school note**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Note availability | State guard | approved only | UI + API | .1 | TS-INTAKE-114, TS-INTAKE-115, TS-INTAKE-116 |
| Ready notification + SMS | Notification | log in only | API | .1 | TS-INTAKE-117 |
| Title by note type | Enum | work / school | UI | .2 | TS-INTAKE-118, TS-INTAKE-119 |
| Fixed fields | Content | 8 fields; issued = approval date | UI | .2 | TS-INTAKE-120, TS-INTAKE-121, TS-INTAKE-122 |
| Optional rows | Content | Employer/School, ATTN | UI | .2 | TS-INTAKE-123 |
| Clinical vs General format | Decision | 2 formats; status enum | UI | .2 | TS-INTAKE-124, TS-INTAKE-125, TS-INTAKE-126 |
| Disclosures, signature, NPI, state licence | Content | per patient state | UI | .2 | TS-INTAKE-127 |
| Charge timing / fee | Rule | conflict | — | .3 | Open — OQ-s5-32, OQ-s5-33 |
| Reissue / correction | Rule | unknown | — | .4 | Open — OQ-s5-34 |
| Own note only | RBAC | — | UI + API | .1 | TS-INTAKE-113 |

**EPIC-PORTAL-US-012 — Portal home**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Active visit + steps + ETA | Display | — | UI | .1 | TS-PORTAL-097 |
| Waiting-on-patient actions | Display | clarification / payment failed | UI | .1 | TS-PORTAL-098, TS-PORTAL-099 |
| Unfinished visit | Display | Continue | UI | .1 | TS-PORTAL-100 |
| Recent records | List | newest first | UI | .2 | TS-PORTAL-101 |
| Pharmacy / card on file | Display | masked card | UI + API | .2 | TS-PORTAL-102, TS-PORTAL-103 |
| New visit / Message actions | Action | — | UI | .2 | TS-PORTAL-104 |
| Empty state | Edge | no visits | UI | .2 | TS-PORTAL-105 |
| Signed-out access | Security | — | UI | .1 | TS-PORTAL-106 |

**EPIC-PORTAL-US-013 — Unfinished visit**

| Element | Type | Limits / Rule | Layer | Evidence (AC) | Covered By |
|---|---|---|---|---|---|
| Draft save + remaining steps | Persistence | — | UI | .1 | TS-PORTAL-107 |
| Resume exact step | State | sampled steps | UI | .1 | TS-PORTAL-108, TS-PORTAL-109, TS-PORTAL-036 |
| Never charged / queued | Rule | — | UI + API | .1 | TS-PORTAL-110, TS-PORTAL-023 |
| Nothing saved on hard stop | Rule | — | DB | .1 | TS-PORTAL-111 |
| Draft expiry / state re-ask / drop-off | Rule | unknown | — | .2 | Open — OQ-s5-38, 39, 40 |

### Shared Data and Dependency rows

| Entity / field | Source | Destinations | Direction / timing | Status | Stories / AC | Covered By |
|---|---|---|---|---|---|---|
| Visit status | Physician decision (Provider Portal) | Patient home tracker, Visits, Payments, visit page | One-way, live | Confirmed | PORTAL-001.1, 012.1 | TS-PORTAL-002, TS-PORTAL-003 |
| Clarification question / reply | Physician (question) ↔ Patient (reply) | Patient stepper, B3; Physician queue badge | Two-way, per request | Confirmed | CLAR-001.1-.2 | TS-CLAR-003, TS-CLAR-006, TS-CLAR-009, TS-CLAR-010 |
| Charge amount / $0 | Payment on approval (PAY) | Visits list, Payments, referral page, confirmation | One-way on decision | Confirmed | PORTAL-003.1, 001.1, REF-002.1, 010.2 | TS-PORTAL-040, TS-REF-021, TS-PORTAL-088, TS-PORTAL-004 |
| Prescription + pharmacy status | eRx transmission (Provider Portal) | Visit page, Prescriptions, home | One-way after approval | Confirmed (status values Unresolved — OQ-s5-04) | PORTAL-001.4, 007.1 | TS-PORTAL-012, TS-PORTAL-070, TS-PORTAL-076 |
| Selected pharmacy | Patient intake (FUL) | Confirmation, Prescriptions, eRx | Editable until Rx submitted | Confirmed | PORTAL-008.3, 007.3 | TS-PORTAL-032, TS-PORTAL-074, TS-PORTAL-075 |
| AVS content | CIF end-of-visit content (Admin) | AVS view / PDF | Generated on approval | Confirmed | PORTAL-004.1-.2 | TS-PORTAL-050, TS-PORTAL-056 |
| Red-flag level | CIF triage config (Admin) | In-Person Care Recommendation PDF | At submission | Confirmed | REF-004.2-.3 | TS-REF-037, TS-REF-038, TS-REF-039, TS-REF-040 |
| Consent records | Consent step (FUL-005) | Account › Consents | On submit | Confirmed | PORTAL-009.1 | TS-PORTAL-080 |
| Stored DOB / sex | First eligibility check (ELIG) | New-visit eligibility | Reused, not re-asked | Confirmed | PORTAL-006.2 | TS-PORTAL-068 |
| Physician state licence | Provider profile / licence config | Work / school note | At issue | Inferred (licence per patient state) | INTAKE-018.2 | TS-INTAKE-127 |
| Note absence dates | Intake note request (INTAKE) | Note PDF | At issue | Confirmed | INTAKE-018.2 | TS-INTAKE-120, TS-INTAKE-122 |
| Unfinished draft | Patient intake | Portal home | Saved on leave | Confirmed (server-side vs device storage Unresolved — OQ-s5-44) | PORTAL-013.1 | TS-PORTAL-107, TS-PORTAL-108 |
| Device location → urgent cares | Browser geolocation + facility data source | Referral page | At page load | Unresolved (source — OQ-s5-16) | REF-002.2 | TS-REF-028, TS-REF-029 |

### Category Applicability

Y = scenarios generated; N/A has a reason below the table. Columns: Func/rules · Input validation · Actions/interruptions · States · Lists/search · API · Security · Permission · Integration/cross-portal · Data integrity · UI messages · Accessibility

| Story | Func | Input | Actions | States | Lists | API | Sec | Perm | Integ | Data | Msgs | A11y |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| PORTAL-001 | Y | N/A¹ | N/A² | Y | Y | Y | Y | Y | Y | Y | Y | Open⁹ |
| PORTAL-008 | Y | N/A¹ | Y | Y | N/A³ | Y | N/A⁴ | N/A⁴ | Y | Y | Y | Open⁹ |
| PORTAL-003 | Y | Y | N/A² | N/A⁵ | Y | Y | Y | Y | Y | Y | Y | Open⁹ |
| PORTAL-004 | Y | N/A¹ | Y | Y | N/A³ | Y | Y | Y | Y | Y | Y | Open⁹ |
| CLAR-001 | Y | Y | Y | Y | N/A³ | Y | Y | Y | Y | Y | Y | Open⁹ |
| REF-002 | Y | N/A¹ | Y | Y | Y | Y | Y | Y | Y | Y | Y | Open⁹ |
| REF-004 | Y | N/A¹ | Y | Y | N/A³ | Y | Y | Y | Y | Y | Y | Open⁹ |
| PORTAL-006 | Y | Y | Y | Y | N/A³ | Y | N/A⁶ | N/A⁶ | Y | Y | Y | Open⁹ |
| PORTAL-007 | Y | Open⁷ | Y | Y | Y | Y | Y | Y | Y | Y | Y | Open⁹ |
| PORTAL-009 | Y | N/A¹ | Open⁸ | N/A⁵ | Y | Y | N/A⁶ | Y | Y | Y | Y | Open⁹ |
| PORTAL-010 | Y | N/A¹ | Y | Y | N/A³ | Y | N/A⁶ | Y | Y | Y | Y | Open⁹ |
| PORTAL-011 | Y | N/A¹ | Y | Y | N/A³ | Y | N/A⁶ | N/A⁶ | Y | Y | Y | Open⁹ |
| INTAKE-018 | Y | N/A¹ | Y | Y | N/A³ | Y | Y | Y | Y | Y | Y | Open⁹ |
| PORTAL-012 | Y | N/A¹ | Y | Y | Y | Y | Y | N/A⁶ | Y | Y | Y | Open⁹ |
| PORTAL-013 | Y | N/A¹ | Y | Y | N/A³ | Y | N/A⁶ | N/A⁶ | Y | Y | Y | Open⁹ |

¹ No patient-entered field on this screen (input validation is owned by the intake/eligibility stories in other sections). ² Read-only display; no create/update action. ³ No list or search on this screen. ⁴ Same access rules as PORTAL-001 (TS-PORTAL-015, TS-PORTAL-016); not duplicated. ⁵ Status is that of the parent visit, covered in the state model. ⁶ Covered by the sibling story's own-record and signed-out scenarios (TS-PORTAL-015, TS-PORTAL-016, TS-PORTAL-106, TS-PORTAL-092); no new boundary. ⁷ Rx search/filter fields undefined (OQ-s5-23). ⁸ Withdraw/update action undefined (OQ-s5-26). ⁹ No AC or NFR states keyboard, screen-reader or WCAG criteria for portal screens (OQ-s5-41). No accessibility scenario is invented.

### Technique Design

| Trait | Evidence | Technique | Conditions Derived | Scenarios |
|---|---|---|---|---|
| Visit has 7 patient-facing states + unfinished + cancelled | PORTAL-001.1, CLAR-001.1-.3, PORTAL-010, PORTAL-013.1 | ST | 10 valid transitions (T1 unfinished→Submitted, T2 →Under review, T3 →Clarification, T4 Clarification→review, T5 →Closed NPR, T6 →Approved, T7 →Referred, T8 →Not approved, T9 waiting→Cancelled, T10 Approved→Rx sent / payment failed); 6 invalid (cancel after decision, reply after close, stale reply, draft→queue, final-state actions, pharmacy change after Rx); 1-switch clarification loop | TS-PORTAL-018, TS-PORTAL-019, TS-PORTAL-020, TS-PORTAL-021, TS-CLAR-002, TS-CLAR-006, TS-CLAR-012, TS-PORTAL-085, TS-PORTAL-087, TS-PORTAL-014, TS-PORTAL-022, TS-PORTAL-086, TS-CLAR-014, TS-CLAR-015, TS-PORTAL-023, TS-PORTAL-075, TS-CLAR-001 |
| Review-time message depends on time-of-day × open/closed day | PORTAL-001.2, 008.2, 008.4 | DT | 3 collapsed rules (open day in hours / open day out of hours / closed day — hours irrelevant) × 3 outputs (portal, confirmation, email) | TS-PORTAL-006, TS-PORTAL-007, TS-PORTAL-008, TS-PORTAL-027, TS-PORTAL-028, TS-PORTAL-029, TS-NOTIF-014, TS-NOTIF-015, TS-NOTIF-016 |
| Review-hours open/close times | PORTAL-001.2.4 | BVA | open−1, open, open+1, close−1, close, close+1 (values Open — OQ-s5-02) | TS-PORTAL-009 |
| 72 h clarification timer with 24 h / 48 h reminders | CLAR-001.3 | BVA | 23:59 / 24:00, 47:59 / 48:00, 71:59 / 72:00 / 72:01 | TS-CLAR-011, TS-CLAR-012 |
| 300-char optional detail | CLAR-001.2.4 | EP + BVA | empty (valid, optional), 1, 299, 300 valid; 301 invalid; whitespace-only; script text; Unicode | TS-CLAR-007, TS-CLAR-008, TS-CLAR-009, TS-CLAR-010 |
| Clarification question count | CLAR-001.2.1 | BVA | 1 question (min), 3 questions (example) | TS-CLAR-005 |
| Referral next step by decision type | REF-002.2 | DT | Not approved → PCP/UC; Referred-UC → UC today + 911; Referred-ER → ER + 911 | TS-REF-025, TS-REF-026, TS-REF-027 |
| Highest urgency of several red flags | REF-004.3.1 | DT | any Emergency → Emergency; all UC → UC; non-urgent exclusion → no UC rec (single flags via EP) | TS-REF-039, TS-REF-040, TS-REF-042, TS-REF-037, TS-REF-038 |
| Note format and optional rows | INTAKE-018.2 | DT + EP | Clinical / General; Improving / Resolved; Employer & ATTN (both / one / none); work / school title | TS-INTAKE-124, TS-INTAKE-126, TS-INTAKE-125, TS-INTAKE-123, TS-INTAKE-118, TS-INTAKE-119 |
| Note dates | INTAKE-018.2.2; user decision 2026-11-03 (3-day backdate) | BVA | approval on a later day than submission; absence start = submission − 3 days | TS-INTAKE-121, TS-INTAKE-122 |
| Messaging after the window | PORTAL-011.2 | DT | window ended × other visit in review (2 rules) | TS-PORTAL-095, TS-PORTAL-096 |
| New-visit current state | PORTAL-006.2, ELIG rules | DT | served / restricted / unlicensed | TS-PORTAL-065, TS-PORTAL-066, TS-PORTAL-067 |
| End-to-end journeys | PORTAL-008, 006, REF-004 | UC | submit → confirm → list; new visit; red-flag stop | TS-PORTAL-024, TS-PORTAL-026, TS-PORTAL-062, TS-REF-033 |
| Status / outcome enums | PORTAL-001.1, 003.1 | EP | 7 labels; Acute / Refill; $0 outcomes | TS-PORTAL-001, TS-PORTAL-038, TS-PORTAL-040, TS-PORTAL-039 |
| Authenticated records by ID (visit, AVS, Rx, note, PDF, consent, clarification, cancel) | Patient-only data; PHI | EG | horizontal escalation per record type; signed-out; PHI in URL / SMS | TS-PORTAL-015, TS-PORTAL-060, TS-PORTAL-078, TS-INTAKE-113, TS-REF-017, TS-PORTAL-084, TS-CLAR-019, TS-PORTAL-092, TS-REF-032, TS-PORTAL-047, TS-PORTAL-016, TS-PORTAL-106, TS-PORTAL-017, TS-CLAR-004, TS-REF-024, TS-INTAKE-117 |
| Create/submit actions | PORTAL-008, CLAR-001, PORTAL-010 | EG | double submit, refresh/back, session expiry, save failure, concurrent cancel/approve | TS-PORTAL-034, TS-PORTAL-035, TS-PORTAL-036, TS-PORTAL-037, TS-CLAR-017, TS-CLAR-018, TS-PORTAL-091, TS-PORTAL-090 |

### Combinatorial Reduction Log

| Area | Full space | Strategy | Kept | Residual risk |
|---|---|---|---|---|
| Resume at stepper step (PORTAL-013.1) | 6 stepper steps × 3 ways of leaving | Risk-based sample (sampled): early (Health questions), mid (Pharmacy), last (Review and confirm); leave methods covered separately | TS-PORTAL-108, TS-PORTAL-109 | A defect at Treatment or Payment step resume not exercised; Scriptor can expand per step |
| Status label consistency across 3 screens (PORTAL-001.1) | 7 statuses × 3 screens | Sampled: 3 statuses (open, positive final, negative final) on all screens | TS-PORTAL-003 | Clarification / Closed NPR / Referred labels checked per screen only by TS-PORTAL-001 and TS-PORTAL-039 |
| AVS absent per status (PORTAL-004.1) | 6 non-approved statuses | Sampled 4 (Not approved, Referred, Closed NPR, Under review) | TS-PORTAL-054 | Submitted and Cancelled not checked explicitly |

### Coverage Evaluation

| # | Dimension | Items | Covered | N/A | Open | Gaps found | Gaps fixed |
|---|---|---|---|---|---|---|---|
| 1 | Requirements & AC | 43 AC sections | 38 | 0 | 5 | 8 | 3 (PORTAL-012.1 consistency, PORTAL-011.2 other-visit rule, REF-004.3.3 non-urgent) |
| 2 | Functional & rules | 58 stated rules | 52 | 0 | 6 (charge timing, reissue, reason text, Rx search, refill link, draft expiry) | 8 | 2 |
| 3 | Pos/Neg/Edge/Boundary | 15 stories | 15 with Positive + Negative/Edge | 0 | 0 | 4 (empty states, same-day sort, 1-question stepper, issued date) | 4 |
| 4 | API & service | 32 server-enforced rules | 32 (as UI + API, endpoint TBD) | 0 | 0 — endpoint names Open under OQ-s5-45 | 0 | 0 |
| 5 | Security & permission | 9 record types + 3 notifications + URL/card | 15 | 0 | 0 | 5 (note, consent, cancel, clarification IDOR; card masking) | 5 |
| 6 | Cross-portal/module | 13 dependency rows | 11 | 0 | 2 (Unresolved source rows) | 2 | 0 |
| 7 | Data mapping & persistence | 9 persisted items | 9 | 0 | 0 | 1 (draft leave methods) | 1 |
| 8 | State & workflow | 10 valid + 6 invalid transitions + 1 1-switch | 17 | 0 | 0 (2nd clarification round Open — OQ-s5-15) | 3 (stale reply, race, draft→queue) | 3 |
| 9 | Errors/recovery/concurrency | 9 | 9 | 0 | 0 (error texts Open — OQ-s5-43) | 3 | 3 |
| 10 | Technique conditions | 16 technique rows | 15 | 0 | 1 (review-hours values) | 0 | 0 |
| 11 | Regression | Shared label, $0, pharmacy rows | 3 | 0 | 0 | 0 | 0 |
| 12 | Surface map & traceability | 135 map rows | 127 | 0 | 8 (Open map rows) | 0 | 0 |

Accessibility (Enterprise extra): 0 scenarios; Open (OQ-s5-41). White-box: not run (no source code).

### Optimization Log

| Candidate | Decision | Survivor | Reason |
|---|---|---|---|
| Home-tracker label check (PORTAL-012.1) vs three-screen label check (PORTAL-001.1) | Merged | TS-PORTAL-003 | Same behaviour, data and outcome; survivor cites both stories |
| Visit-history AVS link (PORTAL-003.3) vs AVS reachable from visit (PORTAL-004.1) | Merged | TS-PORTAL-048 | Same navigation and outcome; both ACs kept |
| 72 h closure status (PORTAL-001.1) vs closure boundary (CLAR-001.3) | Kept both | TS-PORTAL-004, TS-CLAR-012 | Different observable (labels across screens vs 71:59/72:00 boundary) |
| Referral $0 (REF-002.1) vs history $0 (PORTAL-003.1) | Kept both | TS-REF-021, TS-PORTAL-040 | Different screens and parent stories |
| Pharmacy status on visit vs on Prescriptions | Kept both + consistency | TS-PORTAL-012, TS-PORTAL-070, TS-PORTAL-076 | Different screens; consistency is its own condition |
| Record-ID IDOR per record type | Kept all | TS-PORTAL-015, TS-PORTAL-060, TS-PORTAL-078, TS-INTAKE-113, TS-REF-017, TS-PORTAL-084, TS-CLAR-019, TS-PORTAL-092, TS-REF-032 | Each record type is a distinct security boundary and API |

Dimensions re-checked after the merges: 1, 5, 12. No coverage lost.

### Final Coverage Audit

| AC | Title | Status | Scenarios / reason | Open sub-items |
|---|---|---|---|---|
| AC-EPIC-PORTAL-US-001.1 | Live visit status | Covered | TS-PORTAL-001, TS-PORTAL-002, TS-PORTAL-003, TS-PORTAL-004, TS-PORTAL-015, TS-PORTAL-016, TS-PORTAL-017, TS-PORTAL-018, TS-PORTAL-019, TS-PORTAL-020, TS-PORTAL-021, TS-CLAR-001, TS-PORTAL-022, TS-PORTAL-023, TS-PORTAL-026, TS-PORTAL-039, TS-CLAR-012 | item 5 label → OQ-s5-01 |
| AC-EPIC-PORTAL-US-001.2 | Expected review time | Covered | TS-PORTAL-005, TS-PORTAL-006, TS-PORTAL-007, TS-PORTAL-008, TS-PORTAL-009, TS-PORTAL-097 | hour values → OQ-s5-02 |
| AC-EPIC-PORTAL-US-001.3 | Activity timeline | Covered | TS-PORTAL-010, TS-PORTAL-011 | event list → OQ-s5-03 |
| AC-EPIC-PORTAL-US-001.4 | Pharmacy status explanation | Covered | TS-PORTAL-012, TS-PORTAL-013, TS-PORTAL-014, TS-PORTAL-019, TS-PORTAL-076 | status values → OQ-s5-04 |
| AC-EPIC-PORTAL-US-008.1 | Confirmation after submit | Covered | TS-PORTAL-018, TS-PORTAL-024, TS-PORTAL-025, TS-PORTAL-026, TS-PORTAL-034, TS-PORTAL-035, TS-PORTAL-036, TS-PORTAL-037 | — |
| AC-EPIC-PORTAL-US-008.2 | Review time on the confirmation | Covered | TS-PORTAL-009, TS-PORTAL-027, TS-PORTAL-028, TS-PORTAL-029 | — |
| AC-EPIC-PORTAL-US-008.3 | Medication and pharmacy information | Covered | TS-PORTAL-030, TS-PORTAL-031, TS-PORTAL-032, TS-PORTAL-033 | item 4 → OQ-s5-06 |
| AC-EPIC-PORTAL-US-008.4 | Confirmation message | Covered | TS-NOTIF-014, TS-NOTIF-015, TS-NOTIF-016, TS-PORTAL-034 | item 2 → OQ-s5-07 |
| AC-EPIC-PORTAL-US-003.1 | Visit list content | Covered | TS-PORTAL-038, TS-PORTAL-039, TS-PORTAL-040, TS-PORTAL-041, TS-PORTAL-047 | item 5 → OQ-s5-08 |
| AC-EPIC-PORTAL-US-003.2 | Filter and search | Covered | TS-PORTAL-042, TS-PORTAL-043, TS-PORTAL-044, TS-PORTAL-045, TS-PORTAL-046 | item 3 → OQ-s5-09 |
| AC-EPIC-PORTAL-US-003.3 | Open a past visit | Covered | TS-PORTAL-017, TS-PORTAL-048, TS-PORTAL-049 | — |
| AC-EPIC-PORTAL-US-004.1 | AVS availability | Covered | TS-PORTAL-048, TS-PORTAL-050, TS-PORTAL-051, TS-PORTAL-052, TS-PORTAL-053, TS-PORTAL-054, TS-PORTAL-060 | — |
| AC-EPIC-PORTAL-US-004.2 | AVS content | Covered | TS-PORTAL-055, TS-PORTAL-056, TS-PORTAL-057, TS-PORTAL-058 | item 5 → OQ-s5-10 |
| AC-EPIC-PORTAL-US-004.3 | Records request | Covered | TS-PORTAL-059 | — |
| AC-EPIC-CLAR-US-001.1 | Clarification request received | Covered | TS-CLAR-001, TS-CLAR-002, TS-CLAR-003, TS-CLAR-004 | — |
| AC-EPIC-CLAR-US-001.2 | Answer in the portal | Covered | TS-CLAR-001, TS-CLAR-005, TS-CLAR-006, TS-CLAR-007, TS-CLAR-008, TS-CLAR-009, TS-CLAR-010, TS-CLAR-017, TS-CLAR-018, TS-CLAR-019 | item 5 → OQ-s5-11 |
| AC-EPIC-CLAR-US-001.3 | Reminders and closure | Covered | TS-PORTAL-004, TS-PORTAL-022, TS-CLAR-011, TS-CLAR-012, TS-CLAR-013, TS-CLAR-014, TS-CLAR-015, TS-CLAR-016 | item 5 → OQ-s5-12 |
| AC-EPIC-REF-US-002.1 | Referral page in the portal | Covered | TS-PORTAL-020, TS-PORTAL-021, TS-PORTAL-049, TS-REF-019, TS-REF-020, TS-REF-021, TS-REF-022, TS-REF-023, TS-REF-024, TS-REF-031, TS-REF-032 | — |
| AC-EPIC-REF-US-002.2 | Next step | Covered | TS-REF-025, TS-REF-026, TS-REF-027, TS-REF-028, TS-REF-029 | items 4–5 → OQ-s5-16, OQ-s5-17 |
| AC-EPIC-REF-US-002.3 | Reason shown | Open | Open — OQ-s5-18 (reason text conflict: Req Summary vs Questions Sheet R33) | — |
| AC-EPIC-REF-US-002.4 | Print | Covered | TS-REF-030 | — |
| AC-EPIC-REF-US-004.1 | Download the recommendation | Covered | TS-REF-033, TS-REF-034, TS-REF-035, TS-REF-017 | item 4 → OQ-s5-19 |
| AC-EPIC-REF-US-004.2 | Document fields | Covered | TS-REF-036, TS-REF-037, TS-REF-038, TS-REF-043, TS-REF-044 | — |
| AC-EPIC-REF-US-004.3 | Level of care and privacy | Covered | TS-REF-039, TS-REF-040, TS-REF-041, TS-REF-042 | item 4 → OQ-s5-20 |
| AC-EPIC-PORTAL-US-006.1 | Start from the portal | Covered | TS-PORTAL-061, TS-PORTAL-062, TS-PORTAL-063, TS-PORTAL-064, TS-PORTAL-094 | — |
| AC-EPIC-PORTAL-US-006.2 | Information not re-asked | Covered | TS-PORTAL-041, TS-PORTAL-065, TS-PORTAL-066, TS-PORTAL-067, TS-PORTAL-068, TS-PORTAL-069 | items 4–5 → OQ-s5-21, OQ-s5-22 |
| AC-EPIC-PORTAL-US-007.1 | Prescription list | Covered | TS-PORTAL-058, TS-PORTAL-070, TS-PORTAL-071, TS-PORTAL-072, TS-PORTAL-073, TS-PORTAL-076, TS-PORTAL-077, TS-PORTAL-078 | — |
| AC-EPIC-PORTAL-US-007.2 | Search and filter | Open | Open — OQ-s5-23 (filter values and search fields undefined) | — |
| AC-EPIC-PORTAL-US-007.3 | Refill entry and pharmacy | Covered | TS-PORTAL-074, TS-PORTAL-075 | item 1 → OQ-s5-24 |
| AC-EPIC-PORTAL-US-009.1 | Consent list | Covered | TS-PORTAL-079, TS-PORTAL-080, TS-PORTAL-081, TS-PORTAL-082, TS-PORTAL-084 | item 4 → OQ-s5-25 |
| AC-EPIC-PORTAL-US-009.2 | Consent document | Covered | TS-PORTAL-083 | item 2 → OQ-s5-26 |
| AC-EPIC-PORTAL-US-010.1 | Cancel before a decision | Covered | TS-PORTAL-022, TS-PORTAL-085, TS-PORTAL-086, TS-PORTAL-090, TS-PORTAL-092 | items 1, 4 → OQ-s5-27, OQ-s5-28 (whole story conditional on DP 54) |
| AC-EPIC-PORTAL-US-010.2 | Result of cancelling | Covered | TS-PORTAL-087, TS-PORTAL-088, TS-PORTAL-089, TS-PORTAL-090, TS-PORTAL-091 | — |
| AC-EPIC-PORTAL-US-011.1 | Access is kept | Covered | TS-PORTAL-016, TS-PORTAL-093, TS-PORTAL-094 | — |
| AC-EPIC-PORTAL-US-011.2 | Messaging after the window | Covered | TS-PORTAL-095, TS-PORTAL-096 | item 2 → OQ-s5-29 |
| AC-EPIC-INTAKE-US-018.1 | Note available after approval | Covered | TS-PORTAL-033, TS-INTAKE-114, TS-INTAKE-115, TS-INTAKE-116, TS-INTAKE-117, TS-INTAKE-113 | item 4 → OQ-s5-31 |
| AC-EPIC-INTAKE-US-018.2 | Note content | Covered | TS-INTAKE-118, TS-INTAKE-119, TS-INTAKE-120, TS-INTAKE-121, TS-INTAKE-122, TS-INTAKE-123, TS-INTAKE-124, TS-INTAKE-125, TS-INTAKE-126, TS-INTAKE-127 | — |
| AC-EPIC-INTAKE-US-018.3 | Charge | Open | Open — OQ-s5-32, OQ-s5-33 (charge timing and fee) | — |
| AC-EPIC-INTAKE-US-018.4 | Note is fixed after issue | Open | Open — OQ-s5-34 (reissue / correction) | — |
| AC-EPIC-PORTAL-US-012.1 | Active visit first | Covered | TS-PORTAL-003, TS-PORTAL-014, TS-CLAR-002, TS-PORTAL-097, TS-PORTAL-098, TS-PORTAL-099, TS-PORTAL-100, TS-PORTAL-106 | — |
| AC-EPIC-PORTAL-US-012.2 | Recent records | Covered | TS-PORTAL-101, TS-PORTAL-102, TS-PORTAL-103, TS-PORTAL-104, TS-PORTAL-105 | item 4 → OQ-s5-36 |
| AC-EPIC-PORTAL-US-013.1 | Save and resume | Covered | TS-PORTAL-023, TS-PORTAL-036, TS-PORTAL-100, TS-PORTAL-107, TS-PORTAL-108, TS-PORTAL-109, TS-PORTAL-110, TS-PORTAL-111 | — |
| AC-EPIC-PORTAL-US-013.2 | Expiry of an unfinished visit | Open | Open — OQ-s5-38, OQ-s5-39, OQ-s5-40 (expiry, state re-ask, drop-off) | — |
| EPIC-PORTAL-US-002 | Covered story | Not Applicable | Covered by AC-EPIC-PORTAL-US-001.2 / AC-EPIC-PORTAL-US-008.2 | — |
| EPIC-PORTAL-US-005 | Covered story | Not Applicable | Covered by AC-EPIC-PORTAL-US-004.2 | — |
| EPIC-PORTAL-US-001 (story text) | Identity verification status | Open | No AC — OQ-s5-05 | — |

Totals: 43 AC sections, 38 Covered, 0 Not Applicable, 5 Open, plus 2 Covered stories (Not Applicable) and 1 story-level Open item. Coverage is not complete while Open items remain.

Remaining risks: cancellation (EPIC-PORTAL-US-010) may be dropped (DP 54), so its 8 scenarios are conditional. Review-hours values are unknown, so boundary times are parametric. Referral reason text is unresolved (privacy risk). The note charge timing is unresolved (payment risk).

### Open Questions

| OQ | AC / story | Question | Blocks |
|---|---|---|---|
| OQ-s5-01 | AC-EPIC-PORTAL-US-001.1 | One patient-facing label for the 72 h closure ("Closed – No Patient Response" vs B7 "Visit expired"), and can an unreviewed visit also expire (DP 53)? | Label asserted in TS-PORTAL-004 / TS-CLAR-012; unreviewed expiry has no scenario |
| OQ-s5-02 | AC-EPIC-PORTAL-US-001.2 | Actual review hours and days (7am–1am ET unconfirmed). | Boundary times in TS-PORTAL-009 are parametric |
| OQ-s5-03 | AC-EPIC-PORTAL-US-001.3 | Full list of timeline events (pharmacy change, payment failed, refund requested?). | Timeline completeness |
| OQ-s5-04 | AC-EPIC-PORTAL-US-001.4 | Pharmacy status values and their patient-facing explanations. | EP per status value |
| OQ-s5-05 | EPIC-PORTAL-US-001 (story) | Where identity verification status is shown and its values; no AC covers it. | No scenario possible |
| OQ-s5-06 | AC-EPIC-PORTAL-US-008.3 | Which medication details the confirmation shows; state the selection is a preference. | TS-PORTAL-030 detail level |
| OQ-s5-07 | AC-EPIC-PORTAL-US-008.4 | Built visit-status emails vs Part B template wording (DP 55). | Exact email text |
| OQ-s5-08 | AC-EPIC-PORTAL-US-003.1 | Visit type values (Acute / Refill / "New visit" / Work-School Note). | EP of visit type |
| OQ-s5-09 | AC-EPIC-PORTAL-US-003.2 | Visit-history filter values and searchable fields. | TS-PORTAL-042 / TS-PORTAL-045 classes |
| OQ-s5-10 | AC-EPIC-PORTAL-US-004.2 | Full AVS field list (template ecura-avs-template-generic.html missing). | AVS field checklist |
| OQ-s5-11 | AC-EPIC-CLAR-US-001.2 | Can the patient attach a photo to a clarification reply? | File EP/BVA not derivable |
| OQ-s5-12 | AC-EPIC-CLAR-US-001.3 | Is B6 used for both the 24 h and 48 h reminders? | Reminder text |
| OQ-s5-13 | AC-EPIC-CLAR-US-001.2 | Are replies sent after each question's Next or all together after the last? | TS-CLAR-006 / TS-CLAR-018 expectation |
| OQ-s5-14 | AC-EPIC-CLAR-US-001.2 | Is an answer required for each question? What happens with a blank or whitespace-only answer? | TS-CLAR-008 expected result |
| OQ-s5-15 | AC-EPIC-CLAR-US-001.3 | Do reminders stop after a reply? Can the Physician request a second clarification round, and does the 72 h timer restart? | TS-CLAR-016; 2-switch path |
| OQ-s5-16 | AC-EPIC-REF-US-002.2 | Fallback when location is denied; urgent-care data source. | TS-REF-029 / TS-REF-028 |
| OQ-s5-17 | AC-EPIC-REF-US-002.2 | Is a "Specialist" next step allowed? | Extra DT rule |
| OQ-s5-18 | AC-EPIC-REF-US-002.3 | What reason text, if any, appears on physician declines and referrals (Req Summary vs R33)? | Privacy scenario for REF-002 |
| OQ-s5-19 | AC-EPIC-REF-US-004.1 | Does the PDF replace the page-only rule, and do physician referrals/declines also get a PDF? | PDF scope |
| OQ-s5-20 | AC-EPIC-REF-US-004.3 | Levels other than Urgent Care / Emergency (e.g. OB/GYN)? | Level-of-care EP |
| OQ-s5-21 | AC-EPIC-PORTAL-US-006.2 | Exact fields reused vs re-confirmed on a new visit (allergies, meds, pharmacy, card, ID). | TS-PORTAL-069 classes |
| OQ-s5-22 | AC-EPIC-PORTAL-US-006.2 | Can a patient start a new visit for a condition that already has an open visit? | Rule not testable |
| OQ-s5-23 | AC-EPIC-PORTAL-US-007.2 | Prescription filter values and searchable fields. | AC Open |
| OQ-s5-24 | AC-EPIC-PORTAL-US-007.3 | May a "Start a refill visit" link appear on Prescriptions? | TS-PORTAL-072 expectation |
| OQ-s5-25 | AC-EPIC-PORTAL-US-009.1 | Final consent list (forms with lawyers). | TS-PORTAL-079 data |
| OQ-s5-26 | AC-EPIC-PORTAL-US-009.2 | Can a signed form be downloaded, and can a consent be withdrawn or updated? | No scenario |
| OQ-s5-27 | AC-EPIC-PORTAL-US-010.1 | Is visit cancellation allowed at all (DP 54)? | All PORTAL-010 scenarios conditional |
| OQ-s5-28 | AC-EPIC-PORTAL-US-010.1 | Button vs message topic; confirmation step; is cancel available while Clarification requested? | TS-PORTAL-085 scope |
| OQ-s5-29 | AC-EPIC-PORTAL-US-011.2 | Messaging window start: approval or submission (MOM 10-29 O2)? | Window BVA (owned by MSG stories) |
| OQ-s5-30 | AC-EPIC-PORTAL-US-011.2 | Messaging behaviour when the window ended on one visit while another visit is in review. | TS-PORTAL-096 expectation |
| OQ-s5-31 | AC-EPIC-INTAKE-US-018.1 | Provider note flow not yet shown (MOM 11-02 A2). | Cross-portal note scenarios |
| OQ-s5-32 | AC-EPIC-INTAKE-US-018.3 | When is the note fee charged, and is it charged if the visit is not approved? | Payment scenarios |
| OQ-s5-33 | AC-EPIC-INTAKE-US-018.3 | Note add-on fee (unset; prototype $39.99 standalone). | TS-PORTAL-033 total value |
| OQ-s5-34 | AC-EPIC-INTAKE-US-018.4 | Can an issued note be corrected or reissued? | State guard |
| OQ-s5-35 | EPIC-INTAKE-US-018 (dev feedback) | Who picks Clinical vs General: patient or Physician? | Precondition for TS-INTAKE-124 / TS-INTAKE-126 |
| OQ-s5-36 | AC-EPIC-PORTAL-US-012.2 | Empty-state message; how many recent prescriptions, visits and messages home lists. | TS-PORTAL-105 / TS-PORTAL-101 / TS-PORTAL-077 BVA |
| OQ-s5-37 | AC-EPIC-PORTAL-US-012.2 | Card display format (last 4, brand, expiry?); which active visit is shown first when there are several? | TS-PORTAL-103 / ordering |
| OQ-s5-38 | AC-EPIC-PORTAL-US-013.2 | Unfinished-visit expiry period and message (SRS proposes 14 days). | Expiry BVA |
| OQ-s5-39 | AC-EPIC-PORTAL-US-013.2 | Is the current-state question re-asked when resuming on a later day? | Resume-day scenario |
| OQ-s5-40 | AC-EPIC-PORTAL-US-013.2 | Is there drop-off follow-up for unfinished visits? | Notification scenario |
| OQ-s5-41 | All s5 stories | Accessibility criteria (keyboard, screen reader, WCAG level) for portal screens: none stated. | No accessibility scenarios |
| OQ-s5-42 | PORTAL-001.3, 009.1, INTAKE-018.2 | Time zone for displayed timestamps and dates (patient state vs ET). | Date-boundary cases |
| OQ-s5-43 | PORTAL-008.1, CLAR-001, PORTAL-010 | Error texts: submit failure, 301st character, reply after closure, cancel unavailable. | Message assertions |
| OQ-s5-44 | AC-EPIC-PORTAL-US-013.1 | Is the draft saved server-side (resume on another device)? Two tabs editing one draft? | Cross-device / concurrency scenarios |
| OQ-s5-45 | All s5 stories | API contract (endpoints, status codes) for visit, AVS, Rx, note, PDF, consent, clarification and cancel. | API Endpoint column blank; API-only negative cases |

Out of scope noted: EPIC-FUL-US-009 (mail-order pharmacy) is in the 2026-11-03 AC file but not in the live sheet, so it was not used.


---

## Payment Processing + Communication & Notifications (s6)

Sources: live sheet AC column read 2026-11-06 (`input/pp-stories-ac.json`), with evidence from `AC-patient-portal-2026-11-03.md` lines 1702-1952 and the user decision of 2026-11-03 (the provider decides portal refund requests). No API contract or repo exists, so API Endpoint is blank and "UI + API" / "API" rows say the endpoint is TBD.

**Phase A initial: 58 · Phase B added: 42 · merged: 2 · final: 98** (PAY 61, NOTIF 37)

Stories in scope: EPIC-PAY-US-005, 007, 009, 010, 011 · EPIC-NOTIF-US-002, 003, 005, 006, 007 (no AC). Covered, so no scenarios: EPIC-PAY-US-006 (receipt, covered by EPIC-PAY-US-007) and EPIC-NOTIF-US-004 (in-app messages, covered by Structured Messaging).

### Test Surface Maps

**EPIC-PAY-US-005: Pay via credit/debit card**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Card details form (number, expiry, CVC) | Field group | Valid card only; field rules are owned by the processor (TBD) | UI | .1.1 | TS-PAY-001, 1004 |
| Save card (no charge) | Action | Saving does not charge | UI + API | .1.1-2 | TS-PAY-001, 1005, 1006 |
| Card step skipped on hard stop / red flag | Rule | Not asked | UI + API | .1.3 | TS-PAY-002, 1003 |
| Authorization hold vs none | Rule | TBD | API | .1.5 | Open, OQ-s6-02 |
| Charge on approval | Action / integration | $39.99 new visit | UI + API | .2.1 | TS-PAY-008, 1015, 1016 |
| No charge: rejected / referred / expired | Rule (DT) | $0 | UI + API | .2.2 | TS-PAY-009, 1010, 1011 |
| Rx only after successful charge | Rule (CE) | Ordering | UI + API | .2.3 | TS-PAY-012 |
| "won't be charged unless…" copy | UI message | Exact text | UI | .2.4 | TS-PAY-013 |
| Refill price | Rule | $49.99 vs $39.99 TBD | UI + API | .2.6 | TS-PAY-014 (OQ-s6-05) |
| Card data exposure | Security | Brand, last 4, expiry only | UI + API | .1.1 + PAY-009.1.2 | TS-PAY-007 |

**EPIC-PAY-US-007: Payments and receipts**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Payments list incl. $0 rows | List | Every visit | UI | .1.1 | TS-PAY-017, 1022 |
| Entry fields | List columns | date, amount, status, card | UI | .1.2 | TS-PAY-018 |
| Refunded status | State | Refunded | UI | .1.3 | TS-PAY-056 |
| Filter (4 options) | Enum (EP) | All / Charged / Not charged yet / No charge | UI | .1.4 | TS-PAY-019 |
| Search | Text field | Searchable fields TBD | UI | .1.4 | TS-PAY-020, 1021 |
| Receipt download | Action | Auto-generated | UI | .2.1 | TS-PAY-023 |
| Receipt content | Document | 9 named fields + refund information | UI | .2.2 | TS-PAY-023, 1025 |
| Receipt has no condition | Security / compliance | "Telemedicine Consultation" | UI | .2.3 | TS-PAY-024 |
| Condition shown in the list | Rule | TBD | UI | .2.4 | Open, OQ-s6-06 |
| $0 receipt | Rule | TBD | UI | .2.5 | TS-PAY-026 (OQ-s6-08) |
| Access control | Permission | Owner only; signed in | UI + API | .1, .2 | TS-PAY-027, 1028 |

**EPIC-PAY-US-009: Manage my saved cards**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Add card | Action / field group | Valid card | UI | .1.1 | TS-PAY-029, 1030, 1031, 1039 |
| Card display | Display | Brand, last 4, expiry | UI | .1.2 | TS-PAY-029, 1007 |
| Default card (single) | State | One default | UI + API | .2.1 | TS-PAY-032, 1037 |
| Default card charged | Integration | Next visits | UI + API | .2.2 | TS-PAY-033 |
| Delete card | Action | — | UI | .3.1 | TS-PAY-034 |
| Delete the only card on an open visit | Rule (DT) | Blocked + message | UI + API | .3.2 | TS-PAY-035 |
| Delete with another card present | Rule | TBD | UI + API | .3.2 | TS-PAY-036 (OQ-s6-11) |
| Delete the default card | Rule | TBD | UI | .3.3 | TS-PAY-037 (OQ-s6-12) |
| Ownership | Permission | Owner only | API | .1-.3 | TS-PAY-038 |

**EPIC-PAY-US-010: Update a failed card**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Failed charge holds the Rx | Rule (CE) | No transmission | UI + API | .1.1 | TS-PAY-040, 1046 |
| Failure alert | Notification | Explains + asks to update | UI | .1.2 | TS-PAY-041 |
| Failure SMS without PHI | Security | Portal link only | UI | .1.3 | TS-PAY-042 |
| Auto-retry | Rule | TBD | API | .1.4 | Open, OQ-s6-13 |
| Decline modal | UI | Change method | UI | .2.1 | TS-PAY-043 |
| Path A: new card, physician runs payment | Integration | Cross-portal | UI + API | .2.2 | TS-PAY-044 |
| Path B: patient pays in portal, physician notified | Integration | Cross-portal | UI + API | .2.3 | TS-PAY-045, 1047 |
| Rx sent after recovery | State | sent + shown | UI + API | .2.4 | TS-PAY-044, 1045 |
| Failed-visit lifetime | State | TBD | UI | .2.5 | TS-PAY-048 (OQ-s6-15) |
| Ownership | Permission | Owner only | API | .1-.2 | TS-PAY-049 |

**EPIC-PAY-US-011: Request a refund**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Request refund button | Action | Charged visits only | UI | .1.1 | TS-PAY-050, 1055 |
| Reason (enum) + details | Fields | 2 reasons; details rules TBD | UI | .1.2-3 | TS-PAY-051, 1052 |
| Provider decides | Workflow | Approve / decline | UI + API | .1.4, .3.2 | TS-PAY-050, 1056, 1057 |
| 48-hour window | Boundary | From approval | UI + API | .2.1 | TS-PAY-053, 1054 |
| Full amount | Rule | Full charge | UI + API | .3.1 | TS-PAY-056 |
| Decline + message | Integration | Reviewer messages the patient | UI + API | .3.3 | TS-PAY-057 |
| Refunded in Payments / receipt | Shared data | Status Refunded | UI | .3.4 | TS-PAY-056, 1025 |
| Duplicate / double submit | Interruption | One request | UI + API | .1 | TS-PAY-058, 1059 |
| Ownership / self-approval | Permission | — | API | .1, .3 | TS-PAY-060 |
| Details free text | Security | XSS | UI | .1.2 | TS-PAY-061 |

**EPIC-NOTIF-US-002 / 007: SMS**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Triggers: approved+sent, not approved, referred, follow-up, Rx changed, card charged | Event (DT) | 6 triggers | UI | 002.1.1-2 | TS-NOTIF-001…1006 |
| Consent gate | Rule | No consent → no SMS | UI + API | 002.1.3 | TS-NOTIF-007 |
| Other events | Rule | TBD | UI | 002.1.4 | TS-NOTIF-011 (OQ-s6-23) |
| Exact wording: approved, clarification, referred | Message | Verbatim | UI | 002.2.2-4 | TS-NOTIF-001, 1002, 1003 |
| Rejection wording | Message | TBD | UI | 002.2.5 | TS-NOTIF-004 (OQ-s6-20) |
| No PHI | Security / compliance | Status + URL only | UI | 002.2.1 | TS-NOTIF-008, TS-PAY-042 |
| Cap of 3 per 24 h | Boundary | 3 | UI + API | 002.3.1 | TS-NOTIF-009 |
| STOP | State | Immediate | UI + API | 002.3.2 | TS-NOTIF-010 |
| Over-cap handling, retries | Rule (no AC) | TBD | API | NOTIF-007 story | TS-NOTIF-012, 1013 |

**EPIC-NOTIF-US-003: Email**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Submission emails B1 / A2 / A3 | Event (DT on time) | Review hours TBD | UI | .1.1 | TS-NOTIF-014, 1015, 1016, 1017 |
| Decision emails B2-B7 | Event | 6 templates | UI | .1 item 2 | TS-NOTIF-018, 1019, 1020 |
| Links, no unfilled variables | Rule | visit_link / conditions_link | UI | .1.3 | TS-NOTIF-014…1021, 1022 |
| Charge statements | Message | Verbatim | UI | .1.4 | TS-NOTIF-014, 1018 |
| Health details in email / AVS attachment / wording set | Rule | TBD | UI | .2 items 1-3 | TS-NOTIF-023 (OQ-s6-27, 28, 34) |

**EPIC-NOTIF-US-005: Prescription Status**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| Notice on transmission | Integration | SMS + email | UI + API | .1.1 | TS-NOTIF-024 |
| No premature "sent" notice | Rule (CE) | Only after success | UI + API | .1.2 | TS-NOTIF-025 |
| Final Rx in the portal | Display | med, dose, instructions, precautions | UI | .2.1 | TS-NOTIF-026 |
| Changed medication shown as final; no confirmation needed | Rule | — | UI + API | .2.2-3 | TS-NOTIF-027 |
| Changed-medication notice | Notification | Wording TBD | UI | .3.1, .3.3 | TS-NOTIF-027 (OQ-s6-21) |
| Post-transmission correction | Rule | TBD | UI + API | .3.2 | TS-NOTIF-028 (OQ-s6-29) |
| Ownership | Permission | — | UI + API | .2 | TS-PORTAL-078 |

**EPIC-NOTIF-US-006: Choose how I am contacted**
| Element | Type | Limits/Rule | Layer | Evidence | Covered By |
|---|---|---|---|---|---|
| SMS consent default off | State | Off | UI + API | .1.1 | TS-NOTIF-029 |
| Single consent question | Field (Y/N) | One question | UI | .1.2-3 | TS-NOTIF-030, 1007 |
| Placement / required | Rule | TBD | UI | .1.4 | Open, OQ-s6-30 |
| Text toggle | State | on ↔ off | UI + API | .2.1-2 | TS-NOTIF-031, 1010, 1036 |
| Email toggle | State | on ↔ off | UI | .2.1, .2.4 | TS-NOTIF-032 (OQ-s6-31) |
| Persistence | Data | Saved to the patient record | UI + API | .2.3 | TS-NOTIF-033, 1035 |
| Ownership | Permission | — | API | .2 | TS-NOTIF-036 |

### Shared Data and Dependency rows
| Entity/field | Source | Destinations | Direction/timing | Status | Stories/AC | Covered By |
|---|---|---|---|---|---|---|
| Saved card (token, brand, last 4, expiry) | Patient App card step / Cards section | Cards list, payment entry "card used", Provider Portal charge | One-way, on save | Confirmed | PAY-005.1, PAY-009.1-2, PAY-007.1.2 | TS-PAY-001, 1029, 1018, 1033 |
| Default card flag | Cards section | Charge at approval | On next approval | Confirmed | PAY-009.2.2 | TS-PAY-033 |
| Visit decision (approve/reject/refer/expire) | Provider Portal | Charge, Payments list, SMS, email | Event-driven | Confirmed | PAY-005.2, NOTIF-002.1, NOTIF-003.1-2 | TS-PAY-008…1011, TS-NOTIF-001…1004, 1018…1020 |
| Charge result | Payment processor (vendor TBD) | eRx transmission gate, Payments, receipt, SMS | Charge before Rx | Confirmed | PAY-005.2.3, PAY-010.1 | TS-PAY-012, 1040, TS-NOTIF-006 |
| Payment-failure state | Charge result | Patient alert/modal, Provider Portal "run payment", physician notification | Event-driven; both portals | Confirmed (notification on card-add only: Unresolved, OQ-s6-14) | PAY-010.1-2 | TS-PAY-041, 1043…1047 |
| Refund request | Patient App visit | Provider Portal review → Payments "Refunded", receipt, patient message | Patient → provider → patient | Confirmed | PAY-011.1-3, PAY-007.1.3, .2.2 | TS-PAY-050, 1056, 1057, 1025 |
| Final prescription (med/dose/instructions) | Provider Portal eRx | Patient portal Prescriptions/visit; SMS/email notice | After transmission | Confirmed | NOTIF-005.1-3 | TS-NOTIF-024…1027 |
| SMS consent / preferences | Patient consent question, Settings, STOP reply | Patient record → SMS sender | Immediate | Confirmed | NOTIF-006.1-2, NOTIF-002.1.3, .3.2 | TS-NOTIF-007, 1010, 1030…1034 |
| SMS counter (3 per 24 h) | SMS sender | All triggers across visits | Rolling vs calendar window TBD | Inferred | NOTIF-002.3.1, NOTIF-007 | TS-NOTIF-009, 1012 |
| Condition/medication in the Payments list | Visit | Payments list / search | — | Unresolved (OQ-s6-06); no scenario asserts it | PAY-007.2.4 | — |

### Category Applicability
| Story | Functional | Validation | Flow interruption | States | Lists/search | API | Security | Permission | Integration | Data integrity | Messages | Accessibility |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| PAY-005 | ✓ | ✓ | ✓ | ✓ | N/A (no list) | ✓ (TBD endpoint) | ✓ | ✓ | ✓ | ✓ | ✓ | Open, OQ-s6-33 |
| PAY-007 | ✓ | N/A (read-only, search only) | N/A (read-only) | ✓ | ✓ | via UI + API | ✓ | ✓ | ✓ | ✓ | N/A (no messages stated) | Open, OQ-s6-33 |
| PAY-009 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Open, OQ-s6-33 |
| PAY-010 | ✓ | N/A (reuses card form) | ✓ (concurrent pay) | ✓ | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Open, OQ-s6-33 |
| PAY-011 | ✓ | ✓ | ✓ | ✓ | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | N/A (no texts stated) | Open, OQ-s6-33 |
| NOTIF-002 / 007 | ✓ | N/A (no input) | N/A | ✓ | N/A | ✓ | ✓ | N/A (outbound only) | ✓ | ✓ (counter) | ✓ | N/A (SMS) |
| NOTIF-003 | ✓ | N/A | N/A | ✓ | N/A | N/A (no endpoint known) | ✓ | ✓ (link) | ✓ | ✓ | ✓ | N/A (email rendering not specified) |
| NOTIF-005 | ✓ | N/A | N/A | ✓ | N/A | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | Open, OQ-s6-33 |
| NOTIF-006 | ✓ | ✓ (Y/N) | ✓ (save failure) | ✓ | N/A | ✓ | N/A, covered by Permission | ✓ | ✓ | ✓ | N/A | Open, OQ-s6-33 |

### Technique Design
| Trait | Evidence | Technique | Conditions Derived | Scenarios |
|---|---|---|---|---|
| The charge outcome depends on the decision type | PAY-005.2.1-2 | DT | 4 rules: approve → charge; reject, refer, expire → $0 | TS-PAY-008, 1009, 1010, 1011 |
| The card step depends on the screening outcome | PAY-005.1.3 | DT | pass → ask; hard stop → skip; red flag → skip | TS-PAY-001, 1002, 1003 |
| Card input validity | PAY-005.1.1, PAY-009.1.1 | EP | Valid class + 5 invalid classes (length, Luhn, expired, missing CVC, declined) | TS-PAY-004, 1030 |
| Charge → transmission ordering | PAY-005.2.3, PAY-010.1.1, NOTIF-005.1.2 | CE | Cause: charge success/fail × transmission success/fail → effects: Rx sent, notice sent | TS-PAY-012, 1040, TS-NOTIF-024, 1025 |
| Payment filter enum | PAY-007.1.4 | EP | 4 option classes + empty result | TS-PAY-019 |
| Default card is a single-valued state | PAY-009.2 | ST | default A → B; delete default → ? | TS-PAY-032, 1037 |
| Delete rules | PAY-009.3 | DT | only card + open visit → block; other card + open visit → TBD; no open visit → allow | TS-PAY-034, 1035, 1036 |
| Failed-payment lifecycle | PAY-010 | ST | approved/charge-failed → paid → Rx sent; charge-failed → failed again (stays); charge-failed → unresolved/closed (TBD) | TS-PAY-040, 1044, 1045, 1046, 1048 |
| 48-hour window | PAY-011.2.1 | BVA | 47h59m, 48h00m, 48h01m (UI) + 49h via the service | TS-PAY-053, 1054 |
| Refund request lifecycle | PAY-011.3 | ST | none → pending → approved (Refunded) / declined (+message); pending → second request (invalid?) | TS-PAY-050, 1056, 1057, 1058 |
| Refund eligibility by visit state | PAY-011.1.1 | DT | charged → button; rejected/referred/undecided → no button | TS-PAY-050, 1055 |
| Refund reason enum | PAY-011.1.3 | EP | 2 valid reasons + excluded "dissatisfaction" + none | TS-PAY-051, 1052 |
| SMS trigger → message | NOTIF-002.1-2 | DT | 6 triggers × consent (Y/N) collapsed: consent N → no SMS for all | TS-NOTIF-001…1007 |
| SMS cap | NOTIF-002.3.1 | BVA | 3rd sent, 4th blocked, reset after window | TS-NOTIF-009 |
| Consent state | NOTIF-006, NOTIF-002.3.2 | ST | default off → on (consent); on → off (settings / STOP); off → on (settings) / after STOP (TBD) | TS-NOTIF-029, 1031, 1032, 1010, 1036 |
| Email template selection by submit time | NOTIF-003.1.1 | DT + BVA | review hours / after hours / closed day; boundaries at start/end | TS-NOTIF-014, 1015, 1016, 1017 |
| Email per decision | NOTIF-003.1.2 | DT | B2–B7 | TS-NOTIF-018, 1019, 1020 |
| End-to-end payment and refund journeys | PAY-005/010/011 | UC | Main + recovery paths A/B + refund approve/decline | TS-PAY-001, 1008, 1044, 1045, 1050, 1056, 1057 |
| Money, PHI and authZ risk | All | EG | Double approve, double submit, concurrent pay, IDOR, XSS, signed-out, unfilled variables, apostrophe names | TS-PAY-005, 1006, 1007, 1015, 1016, 1021, 1027, 1028, 1038, 1039, 1047, 1049, 1059, 1060, 1061, TS-NOTIF-008, 1021, 1022, 1029, 1035, 1037 |
| Thin specification (TBD rules) | Open items | EX | Charters on $0 receipt, failed-visit lifetime, other SMS events, over-cap handling, retries, email PHI, Rx correction, re-consent | TS-PAY-026, 1048, TS-NOTIF-011, 1012, 1013, 1023, 1028, 1036 |

### Combinatorial Reduction Log
| Area | Full space | Strategy | Reason | Residual risk |
|---|---|---|---|---|
| SMS trigger × consent | 6 triggers × 2 consent values = 12 | Consent=Yes: one scenario per trigger (6). Consent=No: one scenario covering 3 triggers (TS-NOTIF-007), sampled | Consent=No has the same action ("no SMS") for every trigger, a collapsed DT rule | Prescription-changed and card-charged triggers with consent=No are not exercised individually (sampled) |
| Decision emails B3/B4/B5 | 3 templates | Grouped in one scenario (TS-NOTIF-019) with 3 sub-checks | Same structure, each still asserted | None. Each template is checked |
| Payments filter | 4 options | One scenario, 4 sub-items | Grouping one field's classes per spec | None |

### Coverage Evaluation
| # | Dimension | Items | Covered | N/A | Open | Gaps found | Gaps fixed |
|---|---|---|---|---|---|---|---|
| 1 | Requirements & AC | 21 AC + NOTIF-007 story | 21 AC (sub-items .2.4 PAY-007, .1.5 PAY-005, .1.4 PAY-010, .1.4 NOTIF-006 Open) + NOTIF-007 partial | 0 | NOTIF-007 (no AC) + 4 sub-items | 5 | 5 (TS-PAY-013, 1026, 1048, TS-NOTIF-012, 1013) |
| 2 | Functional & rules | 42 rules | 37 | 0 | 5 (OQ-s6-02, 06, 13, 30, 31) | 6 | 6 |
| 3 | Pos/Neg/Edge/Boundary | 33 / 15 / 24 boundaries 3 | All derived | — | Boundary rule at exactly 48h and the review-hours edges (OQ-s6-18, 26) | 4 | 4 |
| 4 | API & service | 14 server-enforced rules | 14 (UI + API / API rows; endpoints TBD) | — | Contract (all endpoints) | 7 | 7 |
| 5 | Security & permission | 6 security + 9 permission | 15 | — | Card storage/tokenisation (OQ-s6-03) | 8 | 8 |
| 6 | Cross-portal/module | 10 dependency rows | 9 | — | 1 (OQ-s6-06) | 3 | 3 |
| 7 | Data mapping & persistence | Card, default, payment status, refund, prefs | All | — | — | 2 | 2 (TS-PAY-032 reload, TS-NOTIF-033) |
| 8 | State & workflow | 5 state models | 5 (valid + invalid) | — | Failed-visit closure, re-consent after STOP | 3 | 3 |
| 9 | Errors/recovery/concurrency | 9 | 9 | — | — | 6 | 6 (1005, 1006, 1015, 1047, 1059, TS-NOTIF-034) |
| 10 | Technique conditions | 20 rows above | 20 | — | Sampled: SMS × consent=No | 0 | 0 |
| 11 | Regression | Charge/consent shared with Visit Mgmt and the Provider Portal | Dependency rows covered | — | — | 0 | 0 |
| 12 | Surface map & traceability | 96 map rows | 90 | 0 | 6 (Open, linked OQ) | 0 | 0 |

### Optimization Log
| Merged | Into (survivor) | Reason | Parent IDs kept |
|---|---|---|---|
| "STOP reply withdraws consent" (NOTIF-006.2.2 draft) | TS-NOTIF-010 | Same trigger, data, outcome and layer as the NOTIF-002.3.2 STOP scenario | EPIC-NOTIF-US-002 · .3; EPIC-NOTIF-US-006 · .2 |
| "Approved refund shows Refunded in Payments" (PAY-007.1.3 draft) | TS-PAY-056 | Identical end state after the provider approves | EPIC-PAY-US-011 · .3; EPIC-PAY-US-007 · .1 |

Not merged (kept separate on purpose): TS-PAY-004 vs 1030 (different screen and flow: visit step vs account), TS-PAY-001 vs 1029 (different entry point), TS-NOTIF-007 vs 1030 (consent declined vs never answered), and the permission rows (different entity each).

### Final Coverage Audit
| AC | Status | Scenario IDs / reason |
|---|---|---|
| AC-EPIC-PAY-US-005.1 | Covered (.1.4 placement and .1.5 hold Open, OQ-s6-02, OQ-s6-35) | TS-PAY-001…1007 |
| AC-EPIC-PAY-US-005.2 | Covered (vendor and refill price Open, OQ-s6-04, 05) | TS-PAY-008…1016, 1033 |
| AC-EPIC-PAY-US-007.1 | Covered | TS-PAY-017…1022, 1027, 1028, 1056 |
| AC-EPIC-PAY-US-007.2 | Covered (.2.4 Open, OQ-s6-06; .2.5 OQ-s6-08) | TS-PAY-023…1028 |
| AC-EPIC-PAY-US-009.1 | Covered (.1.3 OQ-s6-09) | TS-PAY-007, 1029…1031, 1038, 1039 |
| AC-EPIC-PAY-US-009.2 | Covered | TS-PAY-032, 1033, 1038 |
| AC-EPIC-PAY-US-009.3 | Covered (.3.3/.3.4 OQ-s6-10, 12) | TS-PAY-034…1038 |
| AC-EPIC-PAY-US-010.1 | Covered (.1.4 retry Open, OQ-s6-13) | TS-PAY-040…1042, 1046 |
| AC-EPIC-PAY-US-010.2 | Covered (.2.5 OQ-s6-15) | TS-PAY-043…1049 |
| AC-EPIC-PAY-US-011.1 | Covered (.1.5 OQ-s6-16) | TS-PAY-050…1052, 1055, 1058…1061 |
| AC-EPIC-PAY-US-011.2 | Covered (.2.2 OQ-s6-18) | TS-PAY-053, 1054 |
| AC-EPIC-PAY-US-011.3 | Covered | TS-PAY-025, 1050, 1056, 1057, 1060 |
| AC-EPIC-NOTIF-US-002.1 | Covered (.1.4 OQ-s6-23) | TS-NOTIF-001…1007, 1011 |
| AC-EPIC-NOTIF-US-002.2 | Covered (.2.5 OQ-s6-20) | TS-NOTIF-001…1006, 1008, TS-PAY-042 |
| AC-EPIC-NOTIF-US-002.3 | Covered | TS-NOTIF-009, 1010 |
| AC-EPIC-NOTIF-US-003.1 | Covered (review hours OQ-s6-26; refill/add-on amount OQ-s6-05) | TS-NOTIF-014…1022 |
| AC-EPIC-NOTIF-US-003.2 | Open: every item is [Needs Clarification] | OQ-s6-27, 28, 34; observable check TS-NOTIF-023 |
| AC-EPIC-NOTIF-US-005.1 | Covered | TS-NOTIF-024, 1025 |
| AC-EPIC-NOTIF-US-005.2 | Covered | TS-NOTIF-026, 1027, 1029 |
| AC-EPIC-NOTIF-US-005.3 | Covered (.3.2/.3.3 OQ-s6-29, 21) | TS-NOTIF-027, 1028 |
| AC-EPIC-NOTIF-US-006.1 | Covered (.1.4 OQ-s6-30) | TS-NOTIF-007, 1030, 1031 |
| AC-EPIC-NOTIF-US-006.2 | Covered (.2.4 OQ-s6-31) | TS-NOTIF-010, 1032…1037 |
| EPIC-NOTIF-US-007 (no AC) | Open: no AC written | Story-derived TS-NOTIF-009, 1012, 1013; OQ-s6-24, 25 |
| EPIC-PAY-US-006 | Not Applicable | Covered by EPIC-PAY-US-007 (receipt) |
| EPIC-NOTIF-US-004 | Not Applicable | Covered by Structured Messaging stories (s4) |

Remaining risks: payment-vendor behaviour (hold, retry, tokenisation) is untested until the vendor is chosen; how emails handle PHI is undecided; refill and add-on prices are unconfirmed; and every API-layer row needs an endpoint before it can be automated.

### Open Questions
| ID | AC | Question | Blocks |
|---|---|---|---|
| OQ-s6-01 | PAY-005.1, PAY-009.1 | Card validation messages and which checks run client-side vs at the processor | Expected text in TS-PAY-004, 1030 |
| OQ-s6-02 | PAY-005.1.5 | Authorization hold (PaymentIntent requires_capture) or a saved card with no hold? | No-hold assertion in TS-PAY-001 |
| OQ-s6-03 | PAY-005.1, PAY-009.1 | Card storage approach (processor tokenisation; PCI scope) | Depth of TS-PAY-007 |
| OQ-s6-04 | PAY-005.2.5 | Payment vendor (Stripe pending) | Test cards, decline simulation |
| OQ-s6-05 | PAY-005.2.6, NOTIF-003.1.5 | Refill price $49.99 vs $39.99; amount for a note add-on visit | TS-PAY-014, TS-NOTIF-018 |
| OQ-s6-06 | PAY-007.2.4 | May the Payments list/search show the condition and medication (DP 60)? | List-content scenario |
| OQ-s6-07 | PAY-007.1.4 | Which fields the payment search matches | TS-PAY-020 terms |
| OQ-s6-08 | PAY-007.2.5 | Receipt for $0 visits or history entry only | TS-PAY-026 |
| OQ-s6-09 | PAY-009.1 | Behaviour when the same card is added twice | TS-PAY-031 |
| OQ-s6-10 | PAY-009.3.4 | Confirm wording "This card is used for an open visit. Add another card first." | TS-PAY-035 text |
| OQ-s6-11 | PAY-009.3.2 | Deleting a card linked to an open visit when another card exists: allowed? Which card is then charged? | TS-PAY-036 |
| OQ-s6-12 | PAY-009.3.3 | Which card becomes default when the default is deleted | TS-PAY-037 |
| OQ-s6-13 | PAY-010.1.4 | Automatic retry before alerting (SRS assumes one) | TS-PAY-041 timing |
| OQ-s6-14 | PAY-010.2.2 | Is the physician notified when the patient only adds a new card? | TS-PAY-044 |
| OQ-s6-15 | PAY-010.2.5 | How long a failed-payment visit stays open, and its status meanwhile | TS-PAY-048 |
| OQ-s6-16 | PAY-011.1.5 | Other qualifying refund reasons | TS-PAY-051 list |
| OQ-s6-17 | PAY-011.1.2 | Details required? Character limit? | TS-PAY-052 BVA values |
| OQ-s6-18 | PAY-011.2.2 | 48 h start point (approval?), inclusive at 48:00? Duplicate-visit refunds also limited? | TS-PAY-053 |
| OQ-s6-19 | PAY-011 | Second refund request on the same visit | TS-PAY-058 |
| OQ-s6-20 | NOTIF-002.2.5 | Rejection SMS wording | TS-NOTIF-004 |
| OQ-s6-21 | NOTIF-002.1.2, NOTIF-005.3.3 | Wording of the Rx-changed and card-charged SMS; does the changed-medication notice say "changed" or only "log in"? | TS-NOTIF-005, 1006, 1027 |
| OQ-s6-22 | NOTIF-002.3.1 | Rolling 24 h or calendar day for the cap | TS-NOTIF-009 data |
| OQ-s6-23 | NOTIF-002.1.4 | Do expiring-soon, payment failed, message reply and refund outcome send SMS? | TS-NOTIF-011 |
| OQ-s6-24 | NOTIF-007 | Over-cap updates: held or sent by email? | TS-NOTIF-012 |
| OQ-s6-25 | NOTIF-007 | SMS retry count and interval; do retries count toward the cap? | TS-NOTIF-013 |
| OQ-s6-26 | NOTIF-003.1.1 | Review-hours schedule and closed days; boundary inclusivity | TS-NOTIF-014…1017 |
| OQ-s6-27 | NOTIF-003.2 | May emails name condition/medication/pharmacy (B-templates vs SRS DP 55)? | TS-NOTIF-023 |
| OQ-s6-28 | NOTIF-003.2 | AVS PDF attached to the approval email or linked in the portal only | TS-NOTIF-023 |
| OQ-s6-29 | NOTIF-005.3.2 | Patient notification on a post-transmission correction | TS-NOTIF-028 |
| OQ-s6-30 | NOTIF-006.1.4 | Where the SMS consent question is asked; is it required? | TS-NOTIF-029 |
| OQ-s6-31 | NOTIF-006.2.4 | Which emails are still sent when email updates are off | TS-NOTIF-032 |
| OQ-s6-32 | NOTIF-006.2 | Can settings re-enable texts after a carrier STOP, or is START needed? | TS-NOTIF-035 |
| OQ-s6-33 | All UI stories | Accessibility target (WCAG level, keyboard and label requirements) for the payment, cards and settings screens: none stated, so no accessibility scenario was asserted | Accessibility coverage |
| OQ-s6-34 | NOTIF-003.2 | Built visit-status email wording or the Part B wording? | Email text assertions |
| OQ-s6-35 | PAY-005.1.4 | Card capture point and screen order (before questionnaire submit vs before the waiting screen) | Step order in TS-PAY-001 |
