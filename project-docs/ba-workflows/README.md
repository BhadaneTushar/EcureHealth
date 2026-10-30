# BA Workflows — Thinkitive BA artefacts for Ecura Health

Thinkitive's own analysis documents (not client-supplied). Client documents are in `../client-documents/`.

| File | Source | What it is |
|---|---|---|
| `Ecura Health - Product Requirements Document.pdf` + `prd-text.txt` | Drive root, file 1XSVWtIl-a_O9HCjDrxXDkPLPA2HSuBNp | PRD, 23 pages, by Rushabh, dated **26 Oct 2026**. Status: "Baseline for Discovery. Section 12 is unresolved and must not be built" |
| `Ecura Visit Flow.html` + `visit-flow-steps.txt` | BA Deliverables (1PtmFdVNoHKuAJMR6-PGpV-9NxL2y-mnr); Google Doc version in the Drive root (1KFXgXIuAXWc4tmpSBqRmYYJAKlGTMcofiFbWXDfF7mw, legend only) | Interactive Phase 1 swimlane "From condition page to pharmacy: who does what, and where" — 53 steps. Each step has who, what, details and the mapped feature-list item. Open the HTML in a browser |

## PRD — key content
- **Scope:** 4 surfaces, **32 modules**: public website (4), patient application (12 — intake 7, portal 5), physician dashboard (9), admin & configuration (7). Phase 1 = acute ($39.99) + refill ($49.99); Phase 3 architected for, not built. Go-live January 2027.
- **Fixed rules:** one physician reviews every case; medications visible before signup; charge on approval only; no controlled substances; no free-text messaging to the physician; clinical logic is configuration, not code; exact patient-facing wording; never infer a clinical rule.
- **Six engineering priorities:** (1) CIF-driven configurable intake engine, (2) silent triage (hard stop / red / yellow / medication narrowing), (3) physician review with Physician Brief and a pre-filled order, (4) e-prescribing with pharmacy-note rules, (5) charge-on-approval payment, (6) structured messaging with thread locking.
- **End-to-end flow (§1):** find condition → condition page (price, medications) → **start visit and sign in / create account** → **state, then age 18+** → questionnaire with silent triage → medication (graying) → photos, ID (first visit), pharmacy, card saved (not charged) → consent, case created → physician Brief and acknowledgment → Treat / Clarify / Refer → on Treat: eRx, charge, AVS, SMS → on Refer or red flag: portal referral page, $0 → afterwards structured messaging only.
- **Notable detail:** ED gates on age 30–65; ID re-verification after 2 years; patient session 2 h, physician 4 h; clarification expires after 72 h; work note limited to 1/month, 3 per 6 months, 6/year; refill labs older than 365 days raise a flag; HTN 911 screen above 180/110; SMS max 3 per 24 h, no PHI; records kept 7+ years; escalations reviewed within 2 h; physician audits 10% or 20 intake-routed threads a month.
- **Section 12 (do not build until resolved):** 6 scope items (CIF engine re-estimate, Phase 3 extension pricing, refill visit type missing from the feature list, AVS/referral/Brief/clarification missing, admin reporting/QA/audit missing, multi-physician routing). 14 client questions (refill price, payment timing, final condition list, red-flag definition, medication conflicts incl. controlled drugs in the Pharmacy Toolkit, missing CIFs, AVS template, pharmacy notes, selector labels, "you may reply" vs locked threads, Physician Brief placement, bundles, photo requirements, CIF authoring). 7 technical/commercial unknowns (eRx vendor, payment processor, licensed states, legal entity, commercial model, timeline 14–18 weeks, attorney review).

## Visit Flow — key content
Lanes: setup (physician onboarding with 2FA; everything as configuration; vendors under BAA: Stripe, DoseSpot/DrFirst, Twilio, SendGrid) → website (no login; price and pay-if-approved on the first screen; search/tiles/browse-all; medication transparency) → patient intake → system triage → physician review → pharmacy → portal and structured messaging. Notes recorded in it:
- "Aug 2026 call: Dr. Perez moved red-flag symptoms from mid-form stops to a referral at the end."
- "Dr. Perez asked for photo upload on the Aug 2026 call because she will treat rashes."
- Identity: "Client accepts any reliable verification method; an ID card is not mandatory."
- Card is charged only after approval **and** successful e-prescription transmission.

## Both documents predate the 26-Oct-2026 call decisions
The PRD is dated 26 Oct 2026, the same day as the discovery call, and neither document reflects that call. Differences to reconcile (see `outputs/mom-agent/date-mom/MOM-2026-10-26-discovery-workflow-confirmation.md`):

| Topic | PRD / Visit Flow | 26-Oct call | MOM ref |
|---|---|---|---|
| Account vs hard stops | Account first, then state and age (PRD §1 steps 3–4; Visit Flow p1→p2) | Hard stops (state, age, sex) on the website **before** account creation; nothing stored | KD 2, 4 |
| Sex hard stop | Inside the questionnaire (e.g., male on UTI form) | Moved to the website with state and age | KD 2 |
| Identity | ID upload; any reliable method | ID **and** selfie mandatory | KD 8, O5 |
| Red flag at submit | "Told it is under review"; physician confirms rejection | Erica described a referral shown at submit | KD 5, FCT 3 |
| Messaging | Structured only, thread locks, no time window | 7-day window after approval; customizable replies | KD 18–19, O10, O11 |
| Multiple conditions | One condition per visit, flat price | Up to 2 conditions, reduced price (feasibility pending) | FCT 10, O7, O8 |
| Card entry by staff | Not mentioned | Provider/staff can enter card details | KD 14 |
| Configurability of hard stops / red flags | Configuration, no deployment | Pranali: code change needed | KD 17 |
| Tech stack | Not stated | Java + Spring Boot | KD 21 |
| Questionnaire location | Patient portal (after sign-in) | Website vs portal unresolved | O1 |
| Payment timing (O9) | Card saved at intake, charged on approval (+ transmission) | "Only when approved" | Answers O9 |
