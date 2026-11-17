# PROTO-PATIENT — extraction notes

Group: PROTO-PATIENT (client HTML prototypes: landing, conditions navigation, browse-all, intake placeholder, patient portal, patient messaging). Output: `PROTO-PATIENT.json` (165 rows, REQ-PROTO-PATIENT-001 … 165). Mapped against `stories-live.txt` (2026-11-03 evening dump). Precedence applied: Questions Sheet > Requirements Summary > Dev Spec > CIF > Messaging System Reference > prototypes; later MOM decisions (2026-10-26, 10-29, 11-02) and Dr. Perez 27-Oct corrections are recorded in `superseded` / `conflictsWith`, never resolved by me. Row numbers below are the last three digits of the REQ id.

## (a) Inventory

| File (project-docs/client-documents/03-prototypes/) | Size | Screens / blocks | Read status |
|---|---|---|---|
| ecura-slate.html | 2,735,157 B (1,142 lines; ~2.7 MB is 8 base64 images) | 1 page: sticky header, hero, How it works (3 steps), What we treat, Why Ecura + urgent-care table, telemedicine table, FAQ (14), CTA, footer; 2 scripts | Read in full (markup + both scripts) after stripping base64 `src` data and the `<style>` block into a scratch copy (498 lines). Images not viewed (alt text read). |
| ecura-conditions.html | 103,873 B (954 lines) | 1 page: nav, hero + search + chips, 9 category tiles, 4 sub-tiles, 14 panels, search panel, modal (3 phase variants); JS data PHASE1 (51) / PHASE2 (3) / PHASE3 (3), routing table, dead code | Read in full (stripped copy 611 lines). `node --check` on the script: parses. |
| ecura-all-conditions.html | 127,725 B (978 lines) | 1 page: header, hero, phase toggle (3), phase description, stats bar, search, 12 category filters, grouped grid, modal (3 variants), footer | Read in full (stripped copy 561 lines). Script parses. |
| ecura-intake-placeholder.html | 9,688 B (184 lines) | 1 page: nav, status badge, condition name/sub (URL params), What to expect (3), notify-me form, 2 links, dev note, footer | Read in full (123 lines stripped). Script parses. |
| ecura-patient-portal.html | 100,339 B (1,564 lines) | 5 screens (Home, My Visits, Messages wizard, My Prescriptions, Account), bottom tab bar, 3 overlay sheets, toast; script with OVERLAYS, THREADS, dead compose flow, duplicated wizard | Read in full (1,125 lines stripped). **Script does not parse** (see (d)). |
| ecura-patient-messaging.html | 41,644 B (588 lines) | 1 page: nav, visit card, 3-step wizard, urgent panel, auto-response panel, submitted panel | Read in full (448 lines stripped). Script parses. |

Digest `project-docs/client-documents/digests/prototypes.md` sections for these six files were read as a checklist after the HTML; every item in the digest was found in the source. Browser verification via Playwright MCP was attempted but `file://` navigation is blocked in this session; interactive behaviour is therefore established by reading every handler and by `node --check` on the extracted `<script>` blocks (all six files; only the portal fails).

## (b) Screen-by-screen walk log

Format: screen → elements → behaviour → rows.

### ecura-slate.html (rows 001–037)
- **Sticky header** `#siteStickyHeader`: logo (`#`), anchors #how/#conditions/#why-ecura-health/#faq (`.hide-sm`), `.nav-cta` → ecura-conditions.html; `is-shrunk` after 24px scroll → 001.
- **Hero** `.brand-section`: h1 "under 2 hours", description, buttons Get treatment now (→ conditions) / How it works (scroll); empty `.hero-trust-badges`; 3 trust buttons; proof strip $39.99 / <2 hrs / 50+ / $0 → 002, 003, 004, 005; charge-only-when-approved-and-sent rule → 035.
- **How it works** `#how`: intro → 006; step 1 (1–3 min, 24/7) → 007; step 2 ($0 if not approved, no AI) → 008; step 3 (curated list or physician chooses; any retail/mail-order pharmacy) → 009.
- **What we treat** `#conditions`: 6 static tag groups (36 tags) → 010; "50+"/"52 conditions", refill + CCM "available separately", Browse all button → 011.
- **Why Ecura** `#why-ecura-health`: 4 boxes → 012; urgent-care comparison table (6 rows) → 013; "Available 7 days" claim → 037.
- **Telemedicine comparison** `#telemedicine-comparison`: 3 pills + 8-row table → 014.
- **FAQ** `#faq`: `toggleFaq(i)` one-open accordion, sidebar CTA → 015; items faq-0 … faq-13 → 016–029 (one row each); GoodRx mentions → 036.
- **CTA** `.cta-section`: copy, Browse conditions — $39.99 (→ conditions), Read the FAQ (scroll), note 18+/most states/HIPAA → 030.
- **Footer**: Privacy/Terms/HIPAA Notice/Contact (`#`), Patient portal (→ ecura-patient-portal.html) → 031; legal lines → 032.
- No sign-in control; portal opens without login → 033. Reveal animation script → 034 (no story needed).
- Links followed (both mine): ecura-conditions.html, ecura-patient-portal.html.

### ecura-conditions.html (rows 038–079)
- **Nav**: logo, Home → ecura-slate.html, Sign in → ecura-patient-portal.html, scroll shrink → 038.
- **Hero**: kicker/h1/sub → 039; `#searchInput` `handleSearch()` (name, tag, meds, features; all phases) → 040; `#searchX` / `clearSearch()` → 041; chips `setSearch()` → 042; `#panel-search` cards with phase badge, `openModal` on click → 043; `#spEmpty` message → 044.
- **Tiles** `.cat-row` (7) → 045; `.phase-row` (Refill Bridging, Chronic Care) → 046; browse-all link → 047; `.phase-legend` → 048; static counts vs data → 076.
- **Panels**: `#panel-skin` 4 sub-tiles with breadcrumbs → 049; `selectCat/selectSub/clearCat/clearSub` state rules, scroll to results → 077; `CAT_MAP` lacks `infections` → 050; `buildCard()` → 051.
- **Modal** `#modalOverlay`/`openModal(c,phase)`: phase 1 layout → 052; price row → 073; medication pills → 074; description pattern → 075; UTI banner → 053; worknote branch (banner, limits, 4 steps) → 054; CTA labels → 078; phase 2 layout → 055; refill eligibility/labs/exclusions shown → 079; PHASE2 entries htn-refill / lip-refill / thy-refill → 056, 057, 058; phase 3 modal + PHASE3 data → 059 (out of scope); dead `PHASE_DESCS`/`setPhase`/`renderConditions`/`filterConditions` → 060; `QUESTIONNAIRE_LINKS` ×2, `getLink` ×4 (last wins, drops `&id=`) → 061; close ×/overlay/Escape, body scroll lock → 062.
- **Catalogue data** `PHASE1_CONDITIONS`: womens → 063; mens (ED 30–65) → 064; acne → 065; inflam → 066; fungal (Jock Itch desc copy, duplicate Clotrimazole) → 067; viral → 068; infections → 069; digestive (GERD stub) → 070; allergy + situation ('Oloptadine' typo, Smoking Cessation placement) → 071.
- No eligibility/account/visit-type step before the questionnaire → 072.
- Links followed (not extracted, other groups): ecura-uti-questionnaire.html, ecura-work-note.html, ecura-bv/yeast/ed/acne/melasma-questionnaire.html, ecura-htn/hld/thyroid-questionnaire.html, ecura-ccm-htn.html; mine: ecura-intake-placeholder.html, ecura-all-conditions.html.

### ecura-all-conditions.html (rows 080–095)
- **Header** `#siteHeader`: logo/Back → ecura-slate.html, Sign in → **patient-portal.html** (file absent) → 080.
- **Hero**: 51 conditions, three phases → 081; 18+ line → 095; phase toggle `setPhase()` → 082; `#phaseDesc` per phase (P3 price range renders here) → 083; stats bar (`#visibleCount`, $39.99, 2 hrs, 8 specialties) → 084.
- **Search** `#searchBox` name/tag only → 085; `#catFilter` 12 buttons, `CAT_META` labels → 086; grouped sections with live counts, empty state → 094.
- **Cards** `renderPhase1` → 087; `openP1Modal` (2 hrs; short steps; worknote variant; CTA "Start visit <name> →") → 088; `renderPhase2`/`openP2Modal` (cards $39.99 "Start refill →", "Not included", modal adds "What your check-in covers") → 089; `renderPhase3`/`openP3Modal` (returns undefined → stat shows `undefined`; heading "chronic <name>") → 090 (out of scope).
- Data differences (Birth Control Refill, cold-sore tags, Smoking Cessation under allergy, lost em dashes) → 091; modal dismissal → 092; footer → 093.

### ecura-intake-placeholder.html (rows 096–102)
- **Nav**: logo → ecura-slate.html; "Back to conditions" → ecura-conditions-v2.html (missing) → 096.
- **Card**: badge, `#condName` from `?condition=`, `#condSub` from `?phase=` (1/2/3 mapping, default 1) → 097; What to expect (5–8 min, 2 hours, $39.99) → 098; notify-me (`#notifyEmail`, `submitNotify()`: trim, must contain "@", else focus; disable + `#notifyConfirm`; Enter key; no backend) → 099; "Browse other conditions" → conditions-v2 (missing); "Start a UTI visit now" → ecura-uti-questionnaire.html → 100; `#devNote` on localhost/`?dev=1` → 101; footer → 102.

### ecura-patient-portal.html (rows 103–135)
- **Nav**: bell (→ messages), greeting, avatar (→ account); no login → 103. **Tab bar** `showScreen()` (badge/dot removal; calls undefined `showStep`/`setProgress`; looks up `#submitted` which does not exist) → 104.
- **Home** `#screen-home`: welcome block → 105; active visit card (status, notice, 3-step progress) → 106; status label set (Under review / Completed / Pending / Prescription approved & sent; no declined/referred/clarification labels) → 107; previous visit card → 108; quick actions (visits, prescriptions, Messages → external ecura-patient-messaging.html, New visit → ecura-conditions.html) → 109; two messaging entry points → 135; "How Ecura Health works" card → 110.
- **My Visits** `#screen-visits`: + New visit, Active, Past (condition, date, $39.99 charged, Completed) → 111; visit ID formats → 130; charge on visit record → 131.
- **Overlays** `OVERLAYS`: active-detail (what you submitted, payment note) → 112; "No action needed on your part" → 132; prev-visit / uti-sept (Rx box, visit summary with Assessment, Charged) → 113; `showOverlay/closeOverlay` → 114.
- **My Prescriptions** `#screen-prescriptions`: pending Macrobid (warning, instructions, duration, refills, pharmacy block) → 115; pharmacy address/"Open 24 hrs" → 133; Pyridium add-on ("Turns urine orange") → 116; past Rx (Loratadine "Refills: 2 remaining", Macrobid) → 117.
- **Account** `#screen-account`: Personal information inputs + State of residence select (CT/MA/NY), Save changes (no handler) → 118; Preferred pharmacy + Change pharmacy (no handler) → 119; Notifications toggles SMS → 120, Email / Visit receipt emails → 121, defaults on + double handlers → 134; Privacy & consents (3 rows, "View consent documents" alert) → 122; Sign out (alert) → 123; absent-features checklist (IDV, cards, payments, refund, cancel, clarification, referral, note download, after-hours, timeout, lock, 2FA) → 124.
- **Messages** `#screen-messages`: embedded wizard identical to ecura-patient-messaging.html (same ids, options, auto replies, urgent texts, 10-char min, 500 counter) → 125 (context/visit card), 126 (after-send buttons, toast); wizard rules extracted once under the messaging file (136–165), not duplicated. `THREADS` (never rendered; "Automatic response" chip; "Your visit is complete" system message) → 127; dead compose flow (`openCompose`, `goStep2` v1 with pharmacist tip and rx_status notice, `goStep3msg`, `sendMessage`) → 128; script syntax failure → 129.

### ecura-patient-messaging.html (rows 136–165)
- **Nav / visit card** → 136. **Progress** `goStep(n)` 33/66/100, titles → 137; single-select behaviour / Continue gating → 159.
- **Step 1** `#step-1` 6 topics → 138.
- **Step 2** `goStep2()` branches: rx_status (3 options; <4 h auto, else physician "delay beyond 4 hours") → 139, auto text → 140, transmission time/reference disclosed → 165; medication_q (4 options) → 141, interaction auto → 142, dosing/duration auto → 143; side_effect `#sideEffectCards` (8 cards) → 144, urgent branch `selectSymCard` (3 triggers, texts, go back) → 145, Call 911 tel: → 160, jaundice = urgent-care level → 161; not_improving (4 options; day3/finished physician) → 147, day1/day2 auto → 148; refill (2 options) → 149, refill_this → 150, refill_other → 151; other `#other-msg` (≥10 chars, 0/500 counter unenforced) → 152.
- **Step 3** `goStep3()`: autoResolve branch → `#autoPanel` (steps hidden, "Response sent to your portal", "What happens next", no escalation path) → 155; physician paths orange_urine/nausea/rash (priority) → 146; General inquiry fallback (med_other, headache, other_se, other) → 163; summary rows Topic / Related visit / Physician "Ecura Health MD" → 153, 162; "within 24 hours" → 153; `key = sel || sym` stale-state defect → 156.
- **Submitted** `submitMessage()` text + hardcoded reference → 154.
- Absent: 7-day window, lock, resolve/reopen, thread list → 157; attachments → 164; `VISIT` constant → 158.
- Links followed: ecura-patient-portal.html (mine); "ecura-conditions.html" appears as raw text inside an auto-reply (row 150).

## (c) Conflicts found (both sides recorded; none resolved here)

| # | Prototype says | Other source says | Rows |
|---|---|---|---|
| C1 | Review "under 2 hours", "2 hrs max", available 24/7 / any day | Dr. Perez 27-Oct: 2-hour target only within review hours 7am–1am ET, fixed promises removed; after-hours notice (EPIC-INTAKE-US-019); closed days (EPIC-CFG-US-016) | 002, 005, 006, 018, 030, 037, 084, 106 |
| C2 | Intake takes 1–3 minutes (slate, conditions modal) | 5–8 minutes (placeholder); 3–5 minutes (live design, AC-EPIC-WEB-US-010.1 open) | 007, 052, 098 |
| C3 | Condition count 50+ / 52 (slate) | 51 (all-conditions, JS data); final list open (AC-EPIC-WEB-US-001.4) | 005, 011, 081 |
| C4 | Category set: Skin & Hair (4 subs), Women's, Men's, Digestive & GI, Allergy & Respiratory, Travel & Lifestyle, Medical Note (conditions page); 11 flat filters with different names (all-conditions); 6 tag groups (slate) | Requirements Summary §3 / AC-EPIC-WEB-US-001.2: 7 named categories incl. Musculoskeletal & Joints | 010, 045, 086 |
| C5 | "Tick bite prophylaxis" advertised | Absent from both catalogues; no CIF (DP 50) | 010 |
| C6 | Phase 2 = refills, Phase 3 = chronic subscription with prices $99/$299 (and "$99–149 / $299–399" text); "Unlimited portal messages" | MOM 2026-10-26 KD 11 refill is Phase 1; KD 12 chronic care deferred ~1 year; 7-day messaging window | 046, 048, 059, 060, 082, 083, 090 |
| C7 | Get treatment now → condition picker → questionnaire directly | MOM 2026-10-29 §3 / EPIC-WEB-US-009: three visit-type options first; MOM 2026-10-26 KD 2: eligibility hard stops on the website before account; questionnaire runs in the portal after activation | 001, 003, 072, 078, 082 |
| C8 | Work note limits: no backdated notes; 1/month, 3 per 6 months, 6/year, max 5 consecutive days | MOM 2026-10-29 KD 14 / O6: backdating ≤ 3 days, request within 5 days of submission; limits to confirm | 054, 088 |
| C9 | Birth Control "Refill or starting contraception" (conditions) | "Birth Control Refill — Not for first-time prescriptions" (all-conditions); no CIF (DP 50) | 063, 091 |
| C10 | Smoking Cessation under Travel & Lifestyle | Under Allergy & Respiratory (all-conditions) | 071, 091 |
| C11 | ED "men ages 30-65" | EPIC-ELIG-US-002 only stops under-18; no per-condition age story | 064 |
| C12 | Only UTI carries a female-only banner | Sex hard stop applies to UTI, yeast, BV, ED (MOM 2026-10-26 KD 2, DP 24) | 053 |
| C13 | "Any retail or mail-order pharmacy", "our mail-order pharmacy option" | MOM 2026-11-02 KD 15: ScriptSure-registered pharmacies, no partners | 009, 021, 022 |
| C14 | "Same physician every time" | Covering Provider (EPIC-DEC-US-018); three roles (MOM 2026-11-02 KD 18); DP 40 | 026, 105, 162 |
| C15 | Charged only when approved AND prescription sent | MOM 2026-10-29 KD 23: charge at approval, prescription sent after payment succeeds; transmission failure → refund (SRS Open Issue 2) | 035 |
| C16 | Portal profile edits Full name and Date of birth freely; "State of residence" select | EPIC-AUTH-US-007 requires ID re-verification for name/DOB; state = current physical location re-asked each visit (MOM 2026-10-26 KD 3, DP 11) | 118 |
| C17 | Consents updated only via support ("Contact support to update consent records") | EPIC-NOTIF-US-006: patient withdraws SMS consent in the portal | 122 |
| C18 | SMS text says visit "approved, rejected, or needs a response"; email copies of visit summaries | SMS/email carry no PHI (EPIC-INT-US-004, Requirements Summary §2); rejection SMS wording open (MOM 2026-10-26 O4; DP 59) | 120, 121 |
| C19 | Visit summary shows Condition (clinical name) and physician "Assessment" | DP 9 / DP 10: avoid "diagnosis" wording in the visit summary; AVS template not received (DP 36) | 113 |
| C20 | Requested medication listed as a "Pending" prescription before approval | Questions Sheet §7 Q2: selection is a preference; physician may change it (DP 18) | 115 |
| C21 | Past acute prescription shows "Refills: 2 remaining" | MOM 2026-10-29 KD 9 no acute refills; EPIC-CFG-US-020 library has a refills field | 117 |
| C22 | Status labels Under review / Completed / Pending / Prescription approved & sent | EPIC-PORTAL-US-001 status set; DP 16; EPIC-QUEUE-US-007 note (status sets differ) | 107 |
| C23 | Past-visit list pairs the charge with the condition name | Questions Sheet §4 Q2: receipts say "Telemedicine Consultation" (DP 60) | 131 |
| C24 | Message detail 10-char minimum, 500-char counter (unenforced) | MOM 2026-10-26 KD 18: 300 characters | 152 |
| C25 | Message response "within 24 hours" | Dr. Perez 27-Oct: follow-up message timing TBD, fixed promises removed | 153, 154 |
| C26 | Not-improving auto-reply at <24 h AND 1–2 days | MOM 2026-11-02 §14: auto only <24 h, later to physician | 147 |
| C27 | Topics: Rx not arrived / medication question / side effect / not improving / refill / other | Overview row 10 client list (change pharmacy, change medication, prescription lost, worsening symptoms, allergic reaction); pharmacy change request in portal (MOM 2026-11-02 KD 9); Messaging System Reference governs | 138 |
| C28 | Refill auto-reply: "follow-up form is shorter", pharmacy "can request a refill authorization directly from us" | Shorter return form not drafted (MOM 2026-10-26 O6/A14); no acute refills (MOM 2026-10-29 KD 9); pharmacy fax workflow undecided (O8) | 151 |
| C29 | No messaging window, lock, resolve/reopen | MOM 2026-10-26 KD 19, 2026-10-29 KD 5/6 (7 days, lock + disclaimer; start point open O2) | 157 |
| C30 | Interaction questions auto-replied; patient told to start a new visit for physician review; no escalation from the auto panel | Whether auto-replied messages also reach the physician is open (MOM 2026-11-02 O7) | 142, 155 |
| C31 | Messaging urgent panel always says "Call 911", including jaundice ("urgent care or emergency room") | Red-flag urgency classes Urgent Care vs Emergency (Questions Sheet Referral Flow Clarification; DP 58); EPIC-MSG-US-010 has 911/988 only | 145, 161 |
| C32 | Hardcoded routing (`QUESTIONNAIRE_LINKS`), states, flags | Configuration without a release (EPIC-CFG-US-006, MOM 2026-10-29 KD 21) | 061, 101 |
| C33 | Link targets: Sign in → patient-portal.html (all-conditions), Back → ecura-conditions-v2.html (placeholder) | Files do not exist in the package; other pages use ecura-patient-portal.html / ecura-conditions.html | 080, 096 |

## (d) Items not verifiable

1. **ecura-patient-portal.html script does not parse.** `node --check` on the extracted `<script>`: `SyntaxError: Unexpected identifier 's'` at the THREADS string `It's a bit alarming` (unescaped apostrophe in a single-quoted string); the same strings contain raw line breaks and the regex `/\n/` is split across two lines. A browser rejects the whole block, so tab switching, overlays, toggles and the embedded messaging wizard are inert in the file as delivered. Behaviour was extracted from code reading (row 129). Also: `showScreen('messages')` calls undefined `showStep()`/`setProgress()` and looks up `#submitted` (real id `submittedState`); `selectTopic`, `goStep2`, `goStep` are declared twice (wizard versions win); `openThread`/`closeThread` reference `#msg-list-view`/`#thread-view` which do not exist; each toggle has two click handlers.
2. **Dead code** (content readable, behaviour unreachable): portal compose flow with pharmacist tip (row 128); `THREADS` data (row 127); conditions page `PHASE_DESCS`/`setPhase`/`renderConditions`/`filterConditions` (row 060).
3. **Browser confirmation not done**: Playwright MCP blocks `file://` URLs in this session; no local HTTP server was started (read-only checks already covered by code reading + `node --check`).
4. **Images** in ecura-slate.html (8 base64 PNG/JPEG, incl. two app screenshots "visit accepted" and "visit submitted… $39.99 on approval only") were not viewed; alt text only. Any copy inside those screenshots is unextracted.
5. Rows are classified against story text only; acceptance criteria exist in `outputs/acceptance-criteria-agent/AC-patient-portal-2026-11-03.md` (the file covers Website Flow and further Patient Portal stories) — cited where an AC item is already open; no per-requirement "missing AC" findings raised.

## (e) Counts per coverage class

| Coverage | Rows |
|---|---|
| Fully Covered | 86 |
| Partially Covered | 60 |
| Needs Clarification | 8 (007, 011, 035, 045, 086, 091, 098, 151) |
| Not Covered | 8 — out of scope Phase 3: 059, 090; prototype defects recorded as rules: 050, 156; no story / confirm wanted: 099 notify-me, 164 message attachments; no story needed: 034 animation, 100 demo shortcut |
| Not Verifiable | 3 (060, 128, 129) |
| Duplicate Coverage | 0 |
| **Total** | **165** |

Per file: slate 37, conditions 42, all-conditions 16, placeholder 7, patient-portal 33, patient-messaging 30.

Stories most cited: EPIC-WEB-US-001/006/010/003, EPIC-MSG-US-007/011/010/009, EPIC-PORTAL-US-001/003/007/012, EPIC-CFG-US-007/020, EPIC-NOTIF-US-006. Covered-status IDs (WEB-002, WEB-005, PORTAL-002, PAY-006, MSG-014) were replaced by the live story that holds the content; Removed stories are never cited.

Recommended new stories (action = Add / Clarify): coming-soon notice for an unavailable condition (097); launch-notification email capture — confirm wanted (099); photo attachment on side-effect messages — confirm wanted (164). Updates most often requested: EPIC-WEB-US-010 AC (time/availability claims, FAQ content), EPIC-WEB-US-001 AC (categories, counts, search fields), EPIC-MSG-US-007/009/010/011 AC (300-char limit, escalation after auto-reply, priority flag, alert levels, routing thresholds), EPIC-PORTAL-US-001/004/007 AC (status labels, submitted-answers summary, summary wording, requested-vs-prescribed, refills field), EPIC-WEB-US-013 (refill eligibility shown before starting).
