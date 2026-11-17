# APP — Application (live design build) three-way comparison: notes

Group: APP · sourceType `application` · Output: `APP.json` (226 rows, REQ-APP-001…226). Section 5 of the audit: client documents (A) vs client HTML prototypes (B) vs the Thinkitive design build at https://erica-khaki.vercel.app (C), each judged against the live stories in `stories-live.txt` (222 story IDs; 2026-11-03 evening dump).

No re-crawl of the live site was done. All application evidence comes from `outputs/design-review/` (captures 29/30-Oct-2026) and `outputs/user-stories-agent/2026-10-28-incremental/evidence-design.md` (28-Oct walk). Nothing outside `AUD/.work/req/` was modified.

## (a) Inventory of design evidence used

| Source | What it is | Size | Read status |
|---|---|---|---|
| `design-review/DESIGN-COMPLIANCE-REPORT.md` | Coverage matrix, 30-Oct retest, key concerns, client questions, limitations | 178 lines | Read in full |
| `design-review/ALL-FINDINGS.csv` (= `.md`) | 611 findings: 311 Fail (62 Critical, 71 High, 117 Medium, 61 Low), 182 Needs Clarification (13 Critical, 21 High, 68 Medium, 80 Low), 8 Not Verified, 110 Pass | 611 rows | Read in full via a UTF-8 digest (all 300 non-CIF rows read line by line; 311 CIF rows read grouped by status + check, every Critical/High/NC row individually) |
| `design-review/capture/_index.tsv` | Route index of the 30-Oct crawl | 84 routes (80 × 200, 2 × 404: /categories, /visit; portal routes redirect to /sign-in) | Read in full |
| `design-review/capture/*.txt` | Visible text + inputs/buttons/links per route: home, conditions, 6 categories, 6 coming-soon, 49 condition pages, 3 visit eligibility forms, sign-in, physician queue, 2 cases, messages, patients, admin, physician-credentials, worknote | 83 files | Read: home, sign-in, physician, physician_patients, physician_messages, admin, 2 cases, visit_uti/htn-refill/worknote, conditions, conditions_type_refill, conditions_uti, conditions_worknote, categories_womens, coming-soon_ed, physician-credentials. Condition pages (49) read through the CIF findings groups, not individually |
| `design-review/capture-extra/*.txt` | 15 extra states: 6 admin tabs, 3 more cases, physician profile, 4 portal redirects, coming-soon ED | 15 | Read in full |
| `design-review/capture-portal/*.txt` | 10 demo-patient portal pages (`?demo=patient`) | 10 | Read in full |
| `design-review/capture-uti/*.txt` | New-patient UTI walk-through (8 steps to password creation) + 4 case tabs × 4 seeded cases + portal AVS | 25 | Read: all 8 intake steps, case EH-Q-1001 (brief, intake, history, chart note), EH-Q-1012 brief, portal AVS. Cases 1004/1021 not read (same layout) |
| `design-review/capture-v3-physician/*.txt` | 30-Oct retest: EH-Q-1001 top + reject dialog, EH-Q-1023 approve dialog, EH-Q-1030 top | 6 | Read in full |
| `design-review/app-catalog.json` | 54 conditions with category, sub-category, visit type, status, photoRequired, summary, medications, symptoms, synonyms, price, eligibility, cifId | 54 objects | Structure read (UTI object in full); content checked through the CIF findings |
| `design-review/app-questionnaires.txt` | Questionnaire definitions: only `uti` (UTI-CIF v1.4) and `htn-refill` (HTN-RFL v1.1) have real question sets; actions HARD_STOP (levels primary-care / urgent-care / emergency), RED_FLAG (codes PREGNANCY, SYSTEMIC, RECURRENT, SYMPTOMS_INCONSISTENT, COMPLEX_HISTORY, BP_SYMPTOM…), YELLOW_FLAG (14), PATIENT_WARNING (3) | 147 lines | Read: shared steps, action/level/code inventory; per-question text sampled |
| `user-stories-agent/2026-10-28-incremental/evidence-design.md` | 28-Oct Playwright walk: 48 screens inventoried, 99 capability rows, 16 conflicts (K1–K16), label glossary | 248 lines | Read in full (used for dialogs, steps and screens the 30-Oct text captures do not show) |
| `user-stories-agent/2026-11-03-work-school-notes/line-check-2026-11-03.md` | Dev comments, stale notes, decision conflicts | 60 lines | Read in full |

Screens counted: 84 routes + 15 extra states + 10 portal pages + 8 walk-through steps + 6 retest states = 123 captured states on the 29/30-Oct builds; 48 inventoried screens on the 28-Oct build.

**Not available as evidence:** the 3-Nov admin crawl cited by the stories (Conditions → Visit rules / Search synonyms, Restrictions, Medication library, Dashboard → Operations, Audit log, Team & access → Add user → Permissions). No capture of it exists in `outputs/`; `.playwright-mcp/` holds only 28-Oct–2-Nov console logs and page snapshots without those strings. Rows that rely on it say so (REQ-APP-087 and the RPT/AUDIT rows).

## (b) Module-by-module three-way table

Document = client documents (Req Summary, Dev Spec, CIF, Messaging Ref, RRL/Toolkit, Dr. Perez written); Prototype = client HTML prototypes; Application = design build 29/30-Oct; Story = live stories. Verdict is the coverage against the stories plus the app gap.

| Module | Document says | Prototype shows | Application shows | Story says | Verdict |
|---|---|---|---|---|---|
| WEB – home/catalogue | Entry 'What brings you in today?' with chips; 7 categories; tagline; launch states CT FL GA NC OH PA IL MI CO WA; no present-tense claims for unoffered conditions; Privacy/Terms content | Slate: 24/7, LLC, 52 conditions, 1–3 min; conditions.html: Work Note tile, search on meds | 'What do you need help with?', 6 categories, 50 conditions, 3–5 min, PLLC, 10 different states, coming-soon 'we treat…', footer anchors empty, Work Note unfindable | WEB-001/006/008/010/011/012/013 cover discovery, condition page, legal links, credentials | Stories Fully Covered; app content gaps (GOV-001/002/003/005, PRP-008); notify-me has no live story (Not Covered → Add); launch-state display Partially Covered |
| ELIG – eligibility | Hard stop terminates, nothing stored, no account/email; state → age → sex order; print layout with level of care | Stop text ends with where to go | One form (name, email, mobile, state, 18+ Yes/No, sex) → 'Change my answer' retry; account + email created on pass; first sentence only; no print | ELIG-001/002/003/006, REF-001 | Fully Covered; app: retry bypass, DOB not asked, no where-to-go/print (GOV-015, BA-011/015); order/timing conflicts Needs Clarification (GOV-017/018, BA-020) |
| AUTH | Patient + physician email/password login; physician 2FA/MFA, re-auth before approving; timeouts 4 h/2 h | Visit Flow a0 invite + 2FA; returning sign-in | Activation code + create password only; no returning sign-in, reset, provider sign-in, 2FA, re-auth; patient 2FA optional; 'signed out after 2 hours' | AUTH-001…016 (minus 008/009/013) | Stories Fully Covered except re-authentication (Not Covered → Add) and optional patient 2FA (Not Covered → Clarify); app has none of the provider auth screens |
| IDV | Dev Spec: ID only, verified before any Rx, date shown, re-verify 2 y (SRS: 12 mo) | ID only | ID front/back + headshot; physician Verify / Doesn't match; Approve enabled while pending; no date | IDV-001/002 | Fully Covered; Partially on re-verification interval; app allows approval with ID pending (SPEC-006 Critical); method conflict open (O5) |
| INTAKE – questionnaires | CIF: 44 condition questionnaires with hard stops/flags; pregnancy = Hard Stop; breastfeeding = pregnancy; flags clinician-only | 11 intake prototypes (UTI, acne, BV, yeast, ED, melasma, work note, HTN, HLD, thyroid, placeholder) with graying, consents, rules | Only UTI and HTN refill built; 43 acute + HLD/thyroid on a generic skeleton; pregnancy = red flag; breastfeeding ignored; hair/cramps sex gates missing; propranolol selectable | INTAKE-001…020, CFG-001/008/009/011, MED-002…007 | Stories Fully Covered at capability level (62 Critical CIF rows kept individually); pregnancy/breastfeeding class Needs Clarification (CIF vs 26-Oct verbal); refill proof/last-fill/clonidine notices Partially Covered |
| MED | Medication information shown; allergy/lactation graying; add-ons post-approval max one | Allergy checklist greys cards; acne 2 treatments; yeast oral + vaginal | Graying UTI-only; no side effects; add-ons during intake, 2 allowed; liquid formulations group | MED-002/003/004/005/007 | Fully Covered; add-on timing Needs Clarification (GOV-010, DP 8); 'exactly one' vs CIF two-treatment rules conflict |
| FUL – pharmacy/consents/submit | Pharmacy search by name/ZIP; 5 consents; SMS consent before any SMS; PA policy at registration | 4 mail-order chains; 'does not store your card number' | Nearby list + mail-order + save preferred; no search box; 5 versioned consents incl. PA; no SMS consent | FUL-001…010 | Fully Covered; app: no search box, no SMS consent (SPEC-041) |
| REF – referrals | Red flag → generic referral at submit (KD5/7) vs 'under review' (Req Summary); urgent-care list by geolocation; printable one-page; downloadable PDF (Dr. Perez) | UTI redirect: ER/911 text, care cards | 'In-person care recommended', level hard-coded Primary care, 911 box, no list, no print/PDF; portal referred page with note | REF-001…004, DEC-004/012 | Fully Covered; app: wrong level for pyelonephritis, no options, no PDF (BA-013, BA-026); PDF vs print and DP 57 Needs Clarification |
| PAY | Card saved not charged; charge on approval (Dev Spec/Summary) — prototype charges then eRx; refill $49.99; refunds + transactions; staff card entry; receipts 'Telemedicine Consultation' | Dashboard: charge → eRx; Ledger | 'Pay for your visit' step; 29-Oct: charged after pharmacy receipt; 30-Oct: '$39.99 on approval' but eRx first; new 'Treatment approved · Pay $39.99' patient screen; refills $39.99; no refunds/transactions/card entry; statement 'Ecura Health' | PAY-001…012, ERX-005, INT-001 | Stories Fully Covered (PAY-004 follows $39.99 decision); patient Pay screen and charge/eRx order Needs Clarification (BA-058, PRP-033); refund/transactions/card-entry screens missing in app |
| PORTAL | Visit statuses; AVS PDF; Prescriptions read-only; visit type acute/refill | Patient portal prototype: 'Under review', reassurance cards, 3 toggles | Home tracker, visits, Rx (with refill button), payments, messages, account; first-visit gate; 'New visit' type; AVS print only | PORTAL-001…013 | Fully Covered; refill button on Prescriptions and first-visit gate Needs Clarification; status vocabulary Needs Clarification |
| MSG | Ref §1/§4: ~70 templates, Step-2 clinical detail, condition emergency stops, lock after reply, physician override; KD19 7-day window; Corrections 27-Oct | patient-messaging.html 3 steps/6 topics/500 chars; message-center free-text reply | 5-step wizard, 11 topics, 300 chars; 15 condition templates; generic 911 text; resolve/reopen, no window; template-only replies; CDS audit 'Mark reviewed', no override | MSG-002…016 | Fully Covered (stories adopt reopen + 7-day window); app gaps MSG-001/002/017 Critical; auto-send rules and free-text reply Needs Clarification |
| QUEUE / CASE / DEC | Queue oldest-first, urgent top, Visit ID, filters; no hard-stopped cases; Brief labels + 'Rules cannot assess'; acknowledgment verbatim incl. pregnancy; reject = pre-filled editable library message; refer with level + note; edit sig/qty/refills; pharmacy note 210; red-flag note auto-populated | Dashboard: Oldest first, All/New/Photo/Urgent, batch review, SMS preview, Triage Log, Ledger/Analytics | 5 tabs, KPIs incl. Revenue today, Visit Type column, not oldest-first, restricted states in Pending with Approve enabled; Brief = open items + checks; ack gate works (K12 fixed), text lacks 'pregnancy status'; reject = 10 generic reasons + internal note, no message; refer hard-coded; Edit Rx substitute only; pharmacy note removed; chart note drafted, red-flag note empty | QUEUE-001…007, CASE-001…012, DEC-009…020, ERX-001…011, CDS-001…006 | Stories Fully Covered (several story notes stale: Visit Type column exists, ack gate fixed); app gaps SPEC-011/006/001 Critical, REJ-006/024 regressions; red-flag override model and Revenue KPI role Needs Clarification; case lock and re-auth Not Covered |
| CFG / USR / RPT / AUDIT | Config without deployment; two state lists; libraries; review hours; roles Super Admin/Physician/Staff; reports, QA review, audit log; pharmacy-note config | Dashboard Settings toggles, payout schedule | 6 admin tabs (Conditions, Questionnaires, Eligibility, Review hours, Content libraries, Team & access), draft/publish v1.4, profile & licences with Public toggle; 30-Oct: no reports/audit/ledger; 3-Nov crawl (per stories): Restrictions, Medication library, Operations, Audit log, Permissions | CFG-001…023, USR-001…005, RPT-002/003/006, AUDIT-001…008 | Fully Covered; Partially: emergency answer outcome + care level in editor, versioning of all config, per-licence Public toggle; editability (KD17) and role names Needs Clarification; 3-Nov screens not verifiable here |

## (c) Screens / features in the application with no story

| Feature (route) | Row | Verdict |
|---|---|---|
| Coming-soon 'Notify me when visits open' with email consent (`/coming-soon?condition=…`) | REQ-APP-008 | Not Covered → Add (EPIC-WEB-US-007 is not in the live dump) |
| Optional patient two-factor sign-in (Account → Sign-in & security) | REQ-APP-020 | Not Covered → Clarify (optional vs mandatory open) |
| 'In review · locked to you' case lock (queue, 28-Oct) | REQ-APP-047 | Not Covered → Add |
| Re-authentication before approve/sign (required by Dev Spec, logged by the app, not built) | REQ-APP-098 | Not Covered → Add |
| Launch-state list shown to visitors on the home page | REQ-APP-003 | Partially Covered → Update EPIC-WEB-US-010 |
| Condition page 'What you'll need' and 'When to get in-person care' | REQ-APP-007 | Partially Covered → Update EPIC-WEB-US-006 |
| Statement descriptor 'Ecura Health — never your condition' on Payments | REQ-APP-027 | Partially Covered → Update EPIC-PAY-US-007 (DP 60) |
| Photo size/blur validation at upload | REQ-APP-052 | Partially Covered → Update EPIC-FUL-US-007 |
| Monthly CDS audit sample of auto-sent threads (20 / 10%) | REQ-APP-068 | Partially Covered → Update EPIC-RPT-US-003 |
| Per-licence 'Public' toggle feeding the credentials page | REQ-APP-071 | Partially Covered → Update EPIC-CFG-US-018 |
| Refill rules: clonidine/PCSK9 exclusion notice, 90-day supply only with labs | REQ-APP-075 | Partially Covered → Update EPIC-INTAKE-US-006/016 (DP 28) |
| Questionnaire editor 'Emergency screen (call 911)' outcome and level of care per hard stop | REQ-APP-081 | Partially Covered → Update EPIC-CFG-US-001 |
| Draft/publish versioning of conditions and eligibility lists (not only questionnaires) | REQ-APP-083 | Partially Covered → Update EPIC-CFG-US-003 |
| Sign-in page marketing carousel; Appearance Light/Dark/Auto; prototype switcher, `?demo=patient`, `/inbox` | REQ-APP-019, 072, 089 | Not Covered, No action (chrome / demo scaffolding) |
| 'Revenue today' KPI visible to the Physician role | REQ-APP-043 | Needs Clarification (Super Admin-only analytics per 2-Nov) |
| First-visit portal gate 'Your portal opens once your provider reviews your visit' | REQ-APP-023 | Needs Clarification (KD15) |
| Patient 'Treatment approved · Pay $39.99' screen (30-Oct) | REQ-APP-040 | Needs Clarification (BA-058) |
| Red-flag case in Pending with pre-filled rejection and 'Approve anyway' override (29-Oct) | REQ-APP-060 | Needs Clarification (no override story; 2-Nov #13) |
| Batch review, SMS preview in decision modals, Patients 'Export CSV' / '+ New patient' (prototype only, not in the app) | REQ-APP-193/194 | Prototype features absent from both app and stories — No action unless the client asks |

## (d) Stories with no screen in the application (29/30-Oct builds)

From the `N:` 'Design:' remarks, the 28-Oct evidence table and the findings. "3-Nov" = the stories cite a 3-Nov admin crawl that is not in `outputs/`.

- **Provider Portal:** EPIC-AUTH-US-001/002/003/004/011/012 (no provider sign-in, invite, 2FA, reset, timeout notice or password change — SPEC-002, BA-016); EPIC-NOTIF-US-001 (no alert settings — SPEC-051); EPIC-DEC-US-018 (no coverage-physician screen; Escalate has no target — SPEC-030); EPIC-CDS-US-001/003/004 (no interaction, contraindication or dosing alerts seen; allergy screening shown only as a passed check — EPIC-CDS-US-002 note); EPIC-ERX-US-007/010 (failed transmission, resend, cancel/replace read from code only — PRP-031); EPIC-ERX-US-011 (3-Nov 'Change' button; not in 30-Oct capture); EPIC-USR-US-002 (no practice profile); EPIC-USR-US-004 (no Staff patient-edit / resend-activation screen); EPIC-PAY-US-001/002/003/004/008/012 (no payment status, refund, transactions, per-visit-type price or card-entry screens — GOV-033, BA-040, BA-053); EPIC-CFG-US-021 (no limits/timers screen); EPIC-RPT-US-002/003/006 and EPIC-AUDIT-US-004 (absent on 30-Oct — GOV-041, SPEC-050, PRP-027; 3-Nov only); EPIC-AUDIT-US-001/006/008 (backend, not observable); EPIC-CASE-US-002 (no facesheet page); EPIC-CASE-US-011 (consent record on the case shows only 'SMS … Not consented'); EPIC-CASE-US-012 (no provider-entered allergy/medication); EPIC-INTAKE-US-012 (earlier answers not shown); EPIC-DEC-US-017 (addendum control not seen); EPIC-DEC-US-019 (work-note issue dialog not captured; queue row only); EPIC-MSG-US-012 (only an 'Emergency reported' marker on Completed, 28-Oct); EPIC-MSG-US-016 (auto-sent threads visible but no correction action — MSG-017); EPIC-ERX-US-008 (pharmacy note removed 30-Oct — REJ-024); EPIC-CFG-US-011/020 (Restrictions, Medication library: 3-Nov only).
- **Patient Portal:** EPIC-AUTH-US-005/006 (no returning sign-in or reset — SPEC-003); EPIC-AUTH-US-007 (no ID re-verification on name/DOB change); EPIC-AUTH-US-015 (account creation lacks DOB — BA-015); EPIC-ELIG-US-003 (returning-patient state confirmation not seen); EPIC-WEB-US-008 (footer pages are empty anchors — GOV-002); EPIC-RET-US-003 (recurrence redirect: config only, no patient screen); EPIC-FUL-US-007 (clinical photo upload step not seen on the patient side; only the physician Photos tab); EPIC-INTAKE-US-011/018/020 (work note inside an intake, note download, combined outcome — not seen); EPIC-INTAKE-US-015 (refill symptom step not seen; HLD/thyroid flows absent — SPEC-035); EPIC-REF-US-004 (no referral PDF/print — BA-026); EPIC-PAY-US-010/011 (failed-card retry and refund request not seen; only the 30-Oct 'Pay $39.99' screen — BA-058); EPIC-CLAR-US-001 (patient answer screen not reached); EPIC-MSG-US-014 (window-closed message not seen — MSG-005); EPIC-NOTIF-US-002/003/005 (SMS/email not observable; templates mapped in the bundle — MSG-024, SPEC-042); EPIC-PORTAL-US-010 (cancel only as a message topic); EPIC-MED-US-003 (no side-effect information — CIF-GLB-015).
- **Third-party:** EPIC-INT-US-001…006 cannot be checked from the UI (the pharmacy distance list implies a maps/directory source; vendor names in the stories — Surescript/sendgrid — are stale per line-check C).

## (e) Conflicts found (both sides)

All conflicts are recorded in `conflictsWith` on the rows; the main ones:

1. Pregnancy / complicated UTI / pyelonephritis: CIF Hard Stop vs MOM 26-Oct verbal red flag vs app red flag + Primary-care referral (REQ-APP-222 and the Critical CIF rows; DP 4–6, 49).
2. Red-flag handling model: CIF stop vs Req Summary 'under review' vs KD5/7 referral at submit vs prototype Triage Log vs app (three coexisting models) (REQ-APP-060, 194; DP 6, 13).
3. Charge vs e-prescription order and the patient Pay screen: prototype/Dev Spec/MOM 29-Oct #23 charge first vs app eRx first + 'Pay $39.99' (REQ-APP-040, 057, 192; DP 9).
4. Refill price: Req Summary $49.99 vs SRS/MOM/app $39.99 (REQ-APP-095; DP 22).
5. Thread lock vs 7-day window vs 'you may reply' (REQ-APP-028, 133; DP 20, 31).
6. Identity method: Dev Spec/prototypes ID only vs KD8 ID + selfie vs client 'any method' (REQ-APP-034, 199; DP 1).
7. Launch states: PRD/Req Summary list vs app list (REQ-APP-003, 208; DP 27). Legal entity LLC vs PLLC (REQ-APP-198).
8. Role names: SRS §1.4 'no Administrator' vs 2-Nov Super Admin/Physician/Staff vs app Owner/Provider/Staff (REQ-APP-212; DP 12, 40).
9. Rule editability: KD17 code change vs stories/design self-service (REQ-APP-226; DP 23, 46).
10. Rejection Library one reason → one message vs story 'one or more reasons' / app multi-select (REQ-APP-120).
11. 'Exactly one medication' (EPIC-MED-US-002) vs CIF acne 'maximum of 2 treatments' / yeast oral + vaginal (REQ-APP-188).
12. Auto-send topics: 27-Oct templates (U-1/U-13 auto-send) vs MOM 26-Oct §15 (physician answers them) (REQ-APP-216).

## (f) Items not verifiable

- 3-Nov admin crawl screens (Restrictions, Medication library, Operations dashboard, Audit log, Permissions toggles): cited by stories, no capture in `outputs/` — rows marked accordingly (REQ-APP-087, 118, 193).
- Post-decision states, SMS/email delivery, transmission and charge: read from code, never executed (DESIGN-COMPLIANCE-REPORT §7; PRP-031, MSG-024, SPEC-042).
- Patient-side clinical photo step, clarification answer, refill symptom step, work-note issue dialog, pharmacy/payment rendering after ID upload (PRI-018): not reached.
- Integrations (EPIC-INT-US-001…006): UI cannot show vendor behaviour.
- Design is a moving target: 28-Oct, 29-Oct and 30-Oct builds differ (e.g. pharmacy note and editable rejection message removed on 30-Oct; acknowledgment gate fixed on 30-Oct; KPI set changed). Rows name the build they cite.

## (g) Counts

| Coverage | Rows |
|---|---|
| Fully Covered | 178 |
| Partially Covered | 12 |
| Not Covered | 6 |
| Needs Clarification | 30 |
| Duplicate Coverage | 0 |
| Not Verifiable | 0 (limitations recorded in `gap`; see (f)) |
| **Total** | **226** |

Actions: No action 178 · Clarify 31 · Update 13 · Add 4 (coming-soon notify-me; case lock; re-authentication before approve/sign; 'no present-tense claims' folded into the coming-soon story).

Sections: (a) application features vs stories = REQ-APP-001…094; (b) documented requirements not reflected in the app = REQ-APP-095…185 (7 non-CIF Critical, 54 CIF Critical one per finding, 25 grouped High/Medium/Low, 7 grouped CIF); (c) prototype vs application = REQ-APP-186…201; (d) terminology and conflicting requirements = REQ-APP-202…226.

Stale story notes found while comparing (for the sheet owner, not changed here): EPIC-QUEUE-US-002 'no acute/refill column' (30-Oct has Visit Type); EPIC-DEC-US-009/013 'K12: Approve works with no checklist' (fixed 30-Oct); EPIC-ERX-US-005 'moment of charge unconfirmed' (MOM 29-Oct #23); EPIC-DEC-US-019 'no backdating' (29-Oct #14: 3 days); ~20 notes 'Role per SRS §1.4: no Administrator role' (superseded 2-Nov KD18).
