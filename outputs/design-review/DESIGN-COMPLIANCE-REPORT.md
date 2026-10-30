# Ecura Health: Design Compliance Review against All Project Documents

**Date:** 30-Oct-2026 · **Design:** https://erica-khaki.vercel.app (latest build, re-captured 30-Oct-2026). Screens covered: Landing, All Conditions (`/conditions`), Patient Portal (`/portal?demo=patient`), Provider Portal (`/physician`, `/admin`)
**Reviewer:** QA (Tushar Bhadane). The comparison was agent-assisted and split into 14 workstreams. The lead re-checked each workstream's headline findings against the source document and the shipped code, and an independent scan was run on the CIF portion.
**Supersedes:** `CIF-DESIGN-COMPLIANCE-REPORT.md` (CIF-only). Its findings are carried forward unchanged, apart from the v2 updates noted in §1.

---

## 1. Latest build check (30-Oct-2026)

The latest build was compared with the 29-Oct build: all 84 captured routes, 49 condition pages, 15 extra states, 10 demo-portal pages, a new-patient UTI walk-through and the app's shipped code.

**Result: no findings were fixed.** The condition catalogue and intake data module are byte-identical to the 29-Oct build, and the messaging/rejection and portal chunks are also identical. Page differences were dates, times and review-hours text, apart from the items below.

| Area | Change | Effect on findings |
|---|---|---|
| Physician case actions | The "More actions" menu is gone. Approve, Edit Rx, Request Clarification, Refer — In-Person, Escalate / Flag and Reject are now all visible, and still need the acknowledgment first | No requirement affected |
| New-patient "Pay" screen | New "Treatment approved · Pay $39.99" screen, reached through the "Preview after approval" button. The patient's click charges the card and sends the prescription | **New finding BA-058 (High, Fail).** It conflicts with charge-on-approval and with the physician flow, which charges automatically |
| First-visit portal gate | Not new, but missed earlier: "Your portal opens once your provider reviews your visit." | **New finding BA-059 (Medium, Needs Clarification)** against KD15 |
| Re-authentication | The case history logs "Re-authenticated before signing", yet no such step exists | Extra evidence for SPEC-001 |

**Headline findings retested on this build, all still open:**
- **Live:** approve is enabled on restricted-state case EH-Q-1030 and unverified-ID case EH-Q-1023; the reject dialog's internal note is empty and it has no patient message field.
- **In the shipped code:** "pregnancy status" is missing from the acknowledgment; "Rules cannot assess" is absent; "Change my answer" and "Pay for your visit" remain; the rejection library is UTI only; the charge-after-pharmacy text, 3-day Work Note backdating and generic skeleton remain; no Ledger, Analytics, Privacy or Terms routes; no SMS consent in the intake; the messaging hard stops for heavy rectal bleeding and tarry stools are absent.

Findings that weren't individually retested are carried forward because the data or code behind them is unchanged. The new-patient walk-through stopped before Submit, as in earlier rounds.

## 1a. Changes in the 29-Oct update

The updated build was compared with the earlier capture at the data, code and rendered-text level. Earlier evidence is kept in `v1/`.

| Area | Change | Effect on findings |
|---|---|---|
| Red-flag intake | A red-flag visit now **ends at "Submit questionnaire"** with "Your visit needs an in-person exam… you haven't been charged". There is no ID or payment step. Earlier, the patient continued to Payment. | Matches the 26-Oct decision (KD5/7). New issue: possible kidney infection is referred to **Primary care**, not urgent care (BA-013, PRI-005, CIF-UTI-006) |
| Physician case review | Redesigned: Open items panel; Reject / Edit Rx / Approve, enabled only after the acknowledgment; reject reasons plus an internal note; logged override; auto-drafted chart note | Internal note is not auto-filled (CIF-UTI-014). The editable patient rejection message and the pharmacy-note field from the earlier build were **removed** (REJ-006, REJ-024). The chart note on a red-flag case drafts a treatment plan (CIF-UTI-036) |
| Refill price | $49.99 → **$39.99** | Contradicts the Requirements Summary (GOV-008) |
| Work / School Note | Absence may now start **up to 3 days before today** | Contradicts the prototype's "No backdating" (PRI-027) |
| UTI intake | `singleTreatment` flag | Consistent with the CIF |
| Catalogue, generic intake, condition pages | No change | Earlier CIF findings stand |

## 2. Documents reviewed (coverage matrix)

| # | Document | Source rank | Findings file | Rows | Fail | NC | NV | Pass |
|---|---|---|---|---|---|---|---|---|
| 1 | 00-START-HERE; **Requirements Summary** (.md + PDF, identical apart from formatting); Requirements from Dr Erica; Telemedicine Feature List (Drive sheet, incl. client comments) | Governing | [findings-GOV.md](findings-GOV.md) | 45 | 19 | 17 | 0 | 9 |
| 2 | **EMR Dev Spec** (§1–§8, full) | Contractual spec | [findings-SPEC.md](findings-SPEC.md) | 52 | 24 | 11 | 2 | 15 |
| 3 | **CIF Library** (349 pp; 44 conditions + Legend) | Wins on clinical | [GLOBAL](findings-GLOBAL.md) · [UTI](findings-UTI.md) · [A](findings-A.md) · [B](findings-B.md) · [C](findings-C.md) · [D1](findings-D1.md) · [D2](findings-D2.md) | 311 | 176 | 87 | 0 | 48 |
| 4 | **Messaging System Reference**; New Auto-Response Templates (27-Oct); Corrections to the Auto-Response Template Library | Messaging | [findings-MSG.md](findings-MSG.md) | 25 | 11 | 9 | 1 | 4 |
| 5 | **Rejection Response Library**; **Pharmacy Toolkit** | Content libraries | [findings-REJ.md](findings-REJ.md) | 33 | 12 | 13 | 1 | 7 |
| 6 | **Intake HTML prototypes** (11: UTI, acne, BV, yeast, ED, melasma, work note, placeholder, HTN, HLD, thyroid) | Behaviour reference | [findings-PRI.md](findings-PRI.md) | 39 | 19 | 11 | 2 | 7 |
| 7 | **Page HTML prototypes** (7: slate, conditions, all-conditions, patient portal, patient messaging, physician dashboard, message center) | Behaviour reference | [findings-PRP.md](findings-PRP.md) | 47 | 21 | 16 | 1 | 9 |
| 8 | **Thinkitive PRD** (32 modules); **Visit Flow** (53 steps); **MOM 26-Oct** (KD1–27, O1–O11); MOM 24-Oct kick-off | BA / latest client decisions | [findings-BA.md](findings-BA.md) | 59 | 29 | 18 | 1 | 11 |
| | **Total** | | | **611** | **311** | **182** | **8** | **110** |

NC = Needs Clarification, NV = Not Verified. Every row carries a quote and a reference into the source document, plus evidence from the design (capture file, probe output or bundle string).

**Deliberately not used as requirements:**
- The 2025 client-vision material (`04-client-vision/`). The project marks it as background only.
- Phase 3 prototypes (`ecura-ccm-htn`, `ecura-phase3-dashboard`). They were checked only to confirm that no Phase 3 feature appears; none does.
- Raw call transcripts. They were used through their MOMs.
- `MOM-2026-10-09` and `Existing-MoM/`, which belong to another client.

## 3. Results at a glance

| Severity (Fail + Needs Clarification) | Critical | High | Medium | Low |
|---|---|---|---|---|
| Rows | **75** | **92** | **185** | **141** |

The same defect often fails against several documents. For example, the missing re-authentication fails SPEC-001, BA-034 and PRP. Rows cross-reference each other with "(= ID)". The themes below count each defect once.

## 4. Key concerns for the development team (deduplicated by theme)

### A. Patient safety and clinical gating
1. **The CIF intake is not built for 43 of 44 acute conditions, and the HLD and thyroid refills are also missing** (CIF-GLB-001, SPEC-035, PRI-024/025). These conditions run a generic "Standard skeleton (prototype)", so their CIF hard stops, red/yellow flags and refill screens don't exist. The gaps include the HLD rhabdomyolysis ("dark urine") emergency stop and the HLD/thyroid diagnosis gates.
2. **Breastfeeding has no effect anywhere.** No stop, no flag and no medication graying (CIF-GLB-002, CIF-UTI-001, PRI-008).
3. **There is no allergy graying outside UTI** (PRI-009). Patients can choose drugs they reported an allergy to.
4. **Missing sex gates.** None for Male Pattern Baldness or Menstrual Cramps (CIF-C-032/043).
5. **Missing contraindication screens.** Propranolol, NSAIDs, ondansetron, fluconazole, estrogen and bupropion have none (CIF-B-012 and others).
6. **Hard stops can be bypassed** with "Change my answer" (GOV-015, BA-010). The stop text is cut to its first sentence, which drops the "where to go" advice (PRI-001).
7. **Red-flag referrals send possible kidney infection to Primary care**, with no urgent-care options (BA-013, PRI-005/006).
8. **The UTI triage is weaker than the CIF.** Resistant UTIs are not asked about; hospitalization is only a yellow flag; the symptom gate is missing (CIF-UTI-002/003/008).
9. **Messaging emergency paths are incomplete** (MSG-001/002/003):
   - The heavy rectal bleeding, black/tarry stool and ED chest-pain hard stops cannot be reached.
   - Condition-specific emergency screens are replaced by generic "allergic reaction" text.
   - The 988 screen lacks "Text 988" and "Find ER".

### B. Prescribing controls and physician safeguards
1. **Prescriptions can be approved when they should be blocked:**
   - for restricted-state visits (RI, AZ, MN, TN in the queue);
   - while the patient's ID is still "pending verification";
   - without re-authentication.
   
   (SPEC-011/006/001, GOV-032, BA-034/043)
2. **The acknowledgment wording omits "pregnancy status"**, which the Dev Spec and PRD require verbatim (SPEC-020, BA-048).
3. **The Physician Brief lacks "Patient-reported condition", "Treatment selected by patient" and "Rules cannot assess"** (GOV-031/034, BA-047).
4. **Order editing is limited.** The physician cannot edit sig, quantity or refills; Edit Rx only substitutes the drug; the chart note records "#Standard quantity" (SPEC-022/023/032, BA-050, REJ-025).
5. **There is no pharmacy note on prescriptions**, which is a regression (REJ-024, GOV-042).
6. **The charge/eRx order is reversed.** The prototype charges first, then sends the prescription; the design sends first, then charges (PRP-033). Needs a ruling.
7. **There is no physician override or reply on auto-sent message threads**, which is a CDSS-exemption criterion (MSG-017).
8. **Auto-drafted chart notes on red-flag cases propose treatment** (CIF-UTI-036, PRP-035).

### C. Payment, pricing and consent
1. **Refill price is $39.99; the Requirements Summary says $49.99.** The change came in the 29-Oct update (GOV-008).
2. **"Pay for your visit" reads as a charge at submit** (GOV-016, BA-024). **A new post-approval "Pay $39.99" screen** makes the charge and prescription depend on a patient click (BA-058).
3. **SMS consent is not respected.** It is never captured in the intake, every case shows "Not consented", yet approvals text the patient (SPEC-041, PRI-012).
4. **No refund action and no transactions view** (GOV-033, BA-053). **No provider-side card entry** (BA-040, KD14).

### D. Rejection, referral and messaging content
1. **The rejection library is UTI only:** 7 of 271 rows (REJ-001).
2. **The reject dialog has 10 generic reasons and no patient message field.** The patient receives a message chosen by triage code; non-UTI cases get only the opening sentence (REJ-005/006/007, GOV-030, BA-049).
3. **Most of Messaging Ref §4 is not built** (MSG-004). **No 7-day messaging window** (MSG-005, BA-028). **Threads reopen instead of locking** (GOV-024, MSG-013).
4. **Referral pages and hard stops have no print layout** (GOV-019, BA-026).

### E. Missing screens and modules
- Physician/admin sign-in, MFA and invite screens; the returning-patient sign-in and password reset (SPEC-002/003, BA-016/017).
- Reporting, QA case review and the audit log viewer (GOV-041, SPEC-050, BA-055).
- Ledger and Analytics (PRP-027).
- Privacy, Terms, HIPAA and Contact pages, which Dr. Perez requested in writing (GOV-002).
- The Work Note can't be found from the catalogue or search (PRP-008).

### F. Content and copy
- **Licensure exposure:** coming-soon pages make present-tense "we treat…" claims (GOV-001).
- **Condition text:** Jock Itch shows the Intertrigo text (CIF-C-017). Both suppressive-therapy pages describe the wrong regimen (CIF-A-032, CIF-B-025).
- **Intros:** introductions are rewritten rather than taken from the CIF on most pages.
- **Inconsistent facts:** intake time is "1–3" vs "3–5 min" (PRP-001); the account creation step lacks DOB and address (BA-015); visit type shows "New visit" instead of Acute/Refill (GOV-025).

## 5. Questions for the client (Dr. Perez)

Source precedence puts Dr. Perez's written instruction first, so these need **written** answers:

1. **Hard stop vs red flag, per condition.** This covers pregnancy, and pregnancy on thyroid refills (PRI-026). The CIF says Hard Stop; the 26-Oct call said red flag with a referral at the end. The design now follows the call.
2. **Red-flag cases in the physician queue.** Should they appear and be overridable (PRP-026, CIF-UTI-021), or be auto-rejected and kept (KD27)?
3. **Order of charge and e-prescription, and whether the patient ever clicks Pay after approval** (PRP-033, BA-058; Dev Spec §6.2; O9). Also first-visit portal access during review (BA-059, KD15).
4. **Refill price, $39.99 or $49.99** (GOV-008), and the refill name (KD23).
5. **Work Note backdating of up to 3 days** (PRI-027).
6. **Messaging:**
   - the 7-day window vs thread lock vs reply (MSG-005, REJ-015; 00-index #1);
   - free-text physician replies (PRP-040, O11);
   - follow-up response time (MSG-014).
7. **Identity method** (O5) and launch states (A7). **Legal entity: LLC or PLLC** (PRP-003).
8. **Missing source content to supply:**
   - CIFs for BC, EC, ED, PE, Performance Anxiety, Tick-bite, Work Note and Shingles;
   - rejection texts for every condition except UTI;
   - SMS template wording (O4);
   - the Musculoskeletal conditions.
9. **CIF and library corrections** (typos and contradictions). Each is listed as a "CIF document" row with page references.

## 6. Conflicts between documents (raise, don't resolve)

| Topic | Conflict |
|---|---|
| Red flags | CIF says Hard Stop. Requirements Summary §2 says finish the form, "under review". KD5/7 says referral at submit. The prototype says Triage Log, never queued. |
| ID | Dev Spec §6.5: ID only. KD8: ID + selfie. Feature List comment: any method. |
| Refill price | Summary $49.99. Dev Spec $39.99 for all. PRD Q1 open. |
| Thread lock | Messaging Ref: lock. Rejection Library: "you may reply". KD19: 7-day window. |
| Rejection SMS | Dev Spec §3.4 fixed text vs O4 open |
| Referral documents | Feature List: generate and deliver documents. Summary: "pages, not files". |
| Medication lists | Pharmacy Toolkit cards (e.g. lorazepam, UTI options) differ from the CIF. The CIF wins on clinical content. |
| Charge timing | Pharmacy Toolkit: "flat fee at time of visit". Dev Spec and Summary: charge on approval. |

## 7. Limitations

- **Front-end prototype.** Backend-only requirements (encryption, BAAs, audit storage, Stripe/eRx/SMS delivery, session expiry) are out of scope and listed per file.
- **Read-only testing.** No Approve, Reject, Override, Pay, Send or Save was confirmed. Post-decision states, SMS/email, transmission and charge were read from code, not observed.
- **Two incidents during testing:**
  - One reviewer's click on the demo "Continue" button submitted a visit in client-side demo state only. No backend write occurred.
  - Uploading a test ID image was blocked by the permission classifier and not retried, so the rendered pharmacy and payment steps are Not Verified (PRI-018).
- **Partial colour reading.** The CIF's colour coding was read via the project digest.
- **Prototype scope:** non-UTI intakes were read from code, plus live runs of acne, HLD and thyroid.
- **Moving target.** The design is live and changing; findings reflect the 30-Oct-2026 build.

**Evidence folders:**
- Captures: `capture/`, `capture-conditions/`, `capture-extra/`, `capture-portal/`, `capture-uti/`, `capture-v2-physician/`
- Probes: `probes/<part>/`
- Data: `app-catalog.json`, `app-questionnaires.txt`, `bundle2/`
- Document text: `doc-text/`
- Previous builds: `v1/`, `v2/` (29-Oct evidence; paths such as `capture-v2-physician/` in the findings files now sit under `v2/`)
- Latest retest: `capture-v3-physician/`, `bundle3/`, `retest-v3.js`, `retest-strings.js`
