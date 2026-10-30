# HTML prototypes: behaviour digest

**Source:** 21 `.html` files in `03-prototypes/`, from Drive "Ecura Files.zip". The client's note "000 READ FIRST.txt" says: "To review the website, you can start with ecura-slate.html, which is the hero page or you can go straight to ecura-conditions.html. From there most, pages will open from the folder with the interactive pages."

**How they were read:** Every file was read in full as text, covering both markup and JavaScript, after embedded base64 images and `<style>` blocks were stripped into scratch copies. Nothing was executed or opened in a browser. Line numbers ("L…") are approximate and refer to those stripped copies, not to the originals in `03-prototypes/`.

**Precedence reminder:** The prototypes rank lowest in `project-context.md` → "Requirements Source Authority". The Messaging System Reference (§1) adds: "When the HTML implementation and this document conflict, this document governs intent." Treat prototype behaviour as illustrative, and log any conflicts instead of resolving them.

**Order below:**

1. Public site and catalog: slate, conditions, all-conditions, ccm-htn.
2. Acute questionnaires: acne, melasma, BV, yeast, UTI.
3. ED and the refill questionnaires: ED, HTN, HLD, thyroid, intake-placeholder.
4. Physician and Phase 3 dashboards, and the work note.
5. Messaging and the patient portal.

## Cross-prototype summary

| Topic              | What the prototypes do                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pricing            | Flat "$39.99", "charged only on approval", for new visits, refills and the work note. No $49.99 refill price, 2-condition price or discount exists anywhere. Phase 3 shows $99/$299 in data and "$99–149 per quarter · $299–399 per year" in text. The physician dashboard's Phase 3 plans show Quarterly $149/$199 and Annual $299/$349.                                                       |
| ID verification    | Government photo ID upload only (driver's license, state ID or passport) plus name and DOB (18+). **No selfie anywhere.** The upload is mandatory only in some flows (e.g., ED). The work note has no ID upload.                                                                                                                                                                                |
| Hard stops         | State (15 states, hardcoded per file; ED lists 16, including SC) and age are blocked up front. Clinical stops vary by file.                                                                                                                                                                                                                                                                     |
| Red flags          | The questionnaire is completed, then an **instant client-side redirect at submit** goes to a generic in-person referral page ("Your visit requires in-person evaluation… Your payment has not been processed."). There is no "under review" state, and the patient is not told which answer fired. The physician dashboard shows red-flag cases only in a Triage Log.                           |
| Yellow flags       | Stored silently (DOM `data-flags`). The patient sees "Your visit has been accepted" either way.                                                                                                                                                                                                                                                                                                 |
| Medication graying | Breastfeeding greys out some medications (acne, melasma, BV, UTI), with mislabelled reasons in places. Pregnancy does not grey out (it is caught as a red flag). ED nitrates disable every medication card.                                                                                                                                                                                     |
| Messaging          | Questionnaires have no messaging UI. The three messaging prototypes and the portal use predefined topic options and then **free text** (15 or 10 characters minimum, a 500-character counter not enforced). Physician replies are free text with editable templates. There is **no 7-day window and no thread lock**. Clarification requests have a 72-hour window, then the visit auto-closes. |
| Configurability    | Everything is hardcoded: states, medications, flags. There is no admin UI for flags or state lists.                                                                                                                                                                                                                                                                                             |
| SLA text           | "within 2 hours" for visits; "within 24 hours" for messages (portal).                                                                                                                                                                                                                                                                                                                           |

---

## Prototype digest, part 4: slate / conditions / all-conditions / ccm-htn

Source: client HTML prototypes, read as text only (CSS and base64 images were stripped first). Line numbers are approximate and refer to the stripped copies in `html-nocss/`. Nothing was executed.

---

### ecura-slate.html

#### Purpose / screens and navigation

- Marketing landing ("hero") page. Title: "Ecura Health — Physician-led telehealth, $39.99" (L6).
- Sections: sticky header (L14-33), hero (L36-84), How it works (L87-162), Conditions (L165-191), Why Ecura Health plus an urgent-care comparison table (L194-256), a typical-telemedicine comparison table (L259-296), FAQ with 14 items (L300-417), CTA (L420-439), footer (L442-460).
- Links:
  - Every "Get treatment now", "Browse all conditions" and "Browse conditions — $39.99" button goes to `ecura-conditions.html` (L27, 52, 183, 307, 430).
  - The footer "Patient portal" link goes to `ecura-patient-portal.html` (L452).
  - The Privacy, Terms, HIPAA Notice and Contact links are all `#` placeholders (L448-451).
- The page does not link to any questionnaire directly.

#### Condition catalog

The "What we treat" section has static tags only (L175-180). There are no prices or phases per tag.

- **Women's health:** UTI, Yeast infection, Bacterial vaginosis, Birth control, Emergency contraception, Menstrual cramps, Vaginal dryness
- **Skin & hair:** Acne, Rosacea, Eczema, Melasma, Facial wrinkles, Perioral dermatitis, Razor bumps, Dandruff
- **Infections:** Cold sores, Genital herpes, Shingles, Nail fungus, Ringworm, Thrush, Swimmer's ear
- **Everyday care:** Heartburn, Seasonal allergies, Hemorrhoids, Motion sickness, Nausea, Sunburn, Canker sores
- **Men's health:** Erectile dysfunction, Premature ejaculation, Male hair loss
- **Prevention:** Influenza exposure, **Tick bite prophylaxis**, Smoking cessation, Excessive sweating, Eyelash growth, Lice

Count claims on this page:

- "50+ conditions. One practice." (L169)
- "52 conditions. Refill bridging and chronic care management available separately." (L187)
- "50+ Visit options" (L74)

#### Pricing/payment

- "$39.99 Flat fee"; "$0 If not approved" (L70, 76)
- "no charge unless your visit is approved and a prescription is sent." (L49)
- "$39.99. No surprises. One flat fee, no insurance needed, no hidden charges, and you are only charged when your visit is approved." (L227-228)
- Urgent care comparison: "$150 to $250" vs "$39.99" (L245)
- FAQ on insurance (L346): "Not at this time. Ecura Health is a cash-pay service. We don't bill insurance, which is part of how we keep the visit fee at $39.99. ... may be covered by your insurance or a discount program like GoodRx."
- FAQ on prior authorization (L353-356): "Ecura Health does not process insurance prior authorizations." It recommends the "cash price" or "our mail-order pharmacy option".
- Refund policy: not present (only the "$0 if not approved" model).
- Refill, subscription, membership and bundle pricing: not present on this page. L187 only says refill and CCM are "available separately".

#### Marketing/regulatory claims (exact)

- "Get prescription treatment online in under 2 hours." (L46)
- "have your visit reviewed by a board certified physician. No appointment, no waiting room, no lengthy AI chat" (L49)
- Badges: "✔ Board certified physician", "✔ No AI chat", "✔ Only pay if approved" (L63-65)
- "A structured clinical intake reviewed by a physician within 2 hours." (L91)
- "Takes 1-3 minutes and is available 24 hours a day, 7 days a week." (L103)
- "makes an independent decision within 2 hours. No AI in the decision." (L125)
- "Fully private and HIPAA protected" (L213)
- FAQ: "Ecura Health is fully HIPAA-compliant. Your health information is encrypted, stored securely, and never sold or shared with third parties without your explicit consent." (L370)
- FAQ on review time: "Our review time is 2 hours or less, and most visits are completed much faster. You'll receive a notification as soon as your physician has finished reviewing ..., sent your prescription, or if any follow up questions are needed." (L332)
- FAQ on states: "Ecura Health is available in states that permit asynchronous (store-and-forward) telemedicine. When you begin your visit, we'll confirm eligibility based on your location. We are actively licensed across a large portion of the United States." (L339)
- CTA note: "18 years and older · Available across most U.S. states · HIPAA-protected" (L436)
- FAQ scope: "We are not able to treat emergencies, controlled substance requests, or conditions requiring physical examination." (L377)
- Solo practice: "Ecura Health is a solo physician practice, and every visit is reviewed by the same board certified physician every time." (L391)
- FAQ on AI: "Ecura Health does not use AI to diagnose or prescribe." (L318)
- Pharmacy: "it is typically ready for pickup within a few hours." (L363)
- Footer:
  - "© 2026 Ecura Health LLC"
  - "Not for emergencies — call 911 if you are experiencing a medical emergency."
  - "Services available to individuals 18 years of age and older only."
  - "Ecura Health is not affiliated with any insurance provider." (L455-458)
- LegitScript: not present.

#### Flow

- The page only says "Select your condition and answer a structured clinical questionnaire" (L101) and "choose your pharmacy" (L49).
- Account creation, ID verification and selfie: not present.
- State selection: described only as "we'll confirm eligibility based on your location" (L339).
- Age gate: stated as 18+ (FAQ L405, CTA L436, footer L457). Nothing here enforces it.
- The patient can choose from "a physician-curated medication list, including specific drugs, dosages, and quantities or let the physician choose" (L149-150).

#### ecura-ccm-htn.html items

Not present.

#### Messaging options

- FAQ L384: "You can message through the platform if you have follow up questions after your visit. Because Ecura Health is a solo practice, your follow up goes to the same physician who reviewed your case, not a random support agent. If your symptoms worsen or you experience an emergency, please call 911 or go to your nearest emergency room."
- FAQ L398: "There is no AI chatbot, no automated triage conversation, and no lengthy back and forth messaging."
- The page does not say whether messages are structured-only or free text. It mentions no thread lock and no 7-day window.

#### Notable / inconsistent

- **"Tick bite prophylaxis" is advertised (L180) but is absent from the JS catalogs in both conditions pages.**
- The condition count varies: 50+ / 52 (this page), 51 (all-conditions), 51 Phase 1 entries in the JS data.
- Wait-time wording varies: "Under 2 hrs" vs "2 hours or less" vs "within 2 hours".
- The "hero-trust-badges" div is empty (L59-61).
- The FAQ mentions halitosis (L377), which is not among this page's tags but is in the JS data.

---

### ecura-conditions.html

#### Purpose / screens and navigation

- Condition picker titled "What brings you in today?" (L28).
- The page has:
  - a search box that matches name, tag, medications and features (L516-521)
  - suggestion chips: Acne, UTI, Hair loss, Tretinoin, Macrobid, Herpes (L48-53)
  - category tiles (L58-59)
  - sub-tiles under Skin & Hair (L83)
  - a condition modal with a "Start … visit" CTA (L550-593)
- Navigation links:
  - "Home" goes to `ecura-slate.html`
  - "Sign in" goes to `ecura-patient-portal.html` (L16-20)
  - "Browse all conditions" goes to `ecura-all-conditions.html` (L61)
- **Questionnaire routing** (`QUESTIONNAIRE_LINKS`, L319-343, duplicated at L363-387):
  - Phase 1:
    - `uti` goes to `ecura-uti-questionnaire.html`
    - `worknote` goes to `ecura-work-note.html`
    - `bv` goes to `ecura-bv-questionnaire.html`
    - `yeast` goes to `ecura-yeast-questionnaire.html`
    - `ed` goes to `ecura-ed-questionnaire.html`
    - `acne` goes to `ecura-acne-questionnaire.html`
    - `melasma` goes to `ecura-melasma-questionnaire.html`
  - Phase 2:
    - `htn-refill` goes to `ecura-htn-questionnaire.html`
    - `lip-refill` goes to `ecura-hld-questionnaire.html`
    - `thy-refill` goes to `ecura-thyroid-questionnaire.html`
  - Phase 3:
    - `htn-sub` goes to `ecura-ccm-htn.html`
  - Placeholder (`ecura-intake-placeholder.html?condition=<name>[&phase=n]`): every other ID. That is bc, plan-b, cramps, vdry, pe, hair, performance, aging, razor, rosacea, sweat, lash, eczema, perioral, kp, sunburn, poison, intertrigo, angular, ringworm, jock-itch, toenail, versicolor, athletes, dandruff, thrush, shingles, cold-sore, cold-sore-suppressive, herpes, herpes-suppressive, canker, lice, scabies, halitosis, gerd, hemorrhoids, nausea, allergy, smoking, flu, ear, motion, flight, lip-sub and thy-sub.
  - The comment labels bv, yeast, ed, acne and melasma as "PENDING", but they do have files assigned.

#### Condition catalog

Source: JS data, PHASE1 at L103-179, PHASE2 at L183-221, PHASE3 at L225-262.

All Phase 1 entries show "$39.99 Per visit", "< 2 hrs Response time" and "$0 If not approved" (modal L555). The badge reads "Phase 1 — New Visit".

| Category (JS key → UI)                  | Conditions (name — tag)                                                                                                                                                                                                      |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| womens → Women's Health                 | UTI — Urinary tract infection; Bacterial Vaginosis; Yeast Infection; **Birth Control** — "Oral contraceptive prescription" (desc "Refill or starting contraception."); Plan B / Emergency; Menstrual Cramps; Vaginal Dryness |
| mens → Men's Health                     | Erectile Dysfunction (desc: "in men ages 30-65"); Premature Ejaculation; Male Pattern Baldness                                                                                                                               |
| acne → Skin & Hair › Acne & Complexion  | Facial Acne; Melasma; Fine Facial Wrinkles; Razor Bumps (PFB); Rosacea; Excessive Sweating; Eyelash Lengthening                                                                                                              |
| inflam → Rashes & Inflammation          | Eczema / Atopic Dermatitis; Periorificial Dermatitis; Keratosis Pilaris; Mild Sunburn; Poison Ivy; Intertrigo; Angular Cheilitis                                                                                             |
| fungal → Fungal Skin & Nail             | Ringworm; Jock Itch; Nail Fungus; Tinea Versicolor; Athlete's Foot; Dandruff; Thrush                                                                                                                                         |
| viral → Herpes & Shingles Care          | Shingles; Cold Sores Outbreak (HSV-1); Cold Sores Suppressive Therapy (HSV-1); Genital Herpes Outbreak; Genital Herpes Suppressive Therapy                                                                                   |
| infections → (**no tile; search-only**) | Canker Sores; Lice; Scabies                                                                                                                                                                                                  |
| digestive → Digestive & GI              | Halitosis; Heartburn / GERD; Hemorrhoids; Nausea / Vomiting                                                                                                                                                                  |
| allergy → Allergy & Respiratory         | Seasonal Allergies; Swimmer's Ear; Influenza Exposure                                                                                                                                                                        |
| situation → Travel & Lifestyle          | Motion Sickness; Flight Anxiety; Performance Anxiety; Smoking Cessation                                                                                                                                                      |
| medicalnote → Medical Note              | Work / School Note (no Rx; $39.99 on approval)                                                                                                                                                                               |

**Phase 2: Refill Bridging.** All three are "$39.99 Per refill", "< 2 hrs" and "$0 If not approved" (L568). The badge reads "Phase 2 — Refill Bridging".

- **Hypertension**
  - Meds: Lisinopril, Amlodipine, Losartan, Metoprolol, Hydrochlorothiazide, Atenolol, Valsartan
  - Excluded: "Clonidine (not available — rebound risk)"
  - Labs: "BMP within 12 months"
  - Who: "Existing HTN diagnosis · Stable on current medication · BMP within 12 months · No recent hospitalization"
  - CIF: "Two self-reported BP readings · Symptom screen · Medication adherence · New medications & supplements" (L184-195)
- **Hyperlipidemia**
  - Meds: Atorvastatin, Rosuvastatin, Pravastatin, Simvastatin, Ezetimibe (Zetia)
  - Excluded: PCSK9 inhibitors
  - Labs: "Fasting lipid panel within 12 months"
  - "CK level requested only if muscle symptoms are reported." (L196-208)
- **Hypothyroidism**
  - Meds: Levothyroxine (generic), Synthroid, Levoxyl, Tirosint, Liothyronine (Cytomel)
  - Excluded: Methimazole / PTU
  - Labs: "TSH within 12 months"
  - Who: "Stable on current dose for 6+ months" (L210-220)

**Phase 3: Chronic Care** (subscription). All three are quarterly $99 / annual $299, with "Unlimited Portal messages" (modal L580). The badge reads "Phase 3 — Chronic Care".

- **Hypertension** (`htn-sub`)
  - Features: "Bi-weekly BP reading tracking", "Proactive outreach if readings rise"
  - Safeguard: "Refill held if BMP overdue or BP consistently above 160/100"
  - Who: "Stable HTN · On medication 6+ months · BMP within 12 months · No recent hospitalization" (L226-237)
- **Hyperlipidemia**
  - Safeguard: "Refill review if muscle symptoms, dark urine, or lipid panel overdue" (L240-249)
- **Hypothyroidism**
  - Safeguard: "Refill held if TSH overdue, TSH >4.5 or <0.3, or pregnancy disclosed"
  - "Most stable thyroid patients need 2–4 minutes of physician review per quarter." (L251-261)

Phase legend (L72-74):

- "Phase 1 — New visit · $39.99 on approval"
- "Phase 2 — Refill bridging · $39.99 on approval"
- "Phase 3 — Chronic care · from $99/quarter"

The Chronic tile says "Subscription service: 3 programs" (L59).

Availability badges per condition: not present (only the phase badges).

Gender targeting:

- UTI modal banner: "This visit is designed for female patients. Male patients experiencing urinary symptoms should seek in-person evaluation." (L558)
- ED description: "men ages 30-65" (L114)
- Everything else is implied by category only.

#### Pricing/payment

- $39.99 per visit, refill and work note, charged on approval only.
- $99/quarter or $299/year for the Phase 3 cards.
- The dead-code `PHASE_DESCS[3]` text (L273) says "$99–149 per quarter · $299–399 per year · Saves vs. quarterly visits". That implies tiered pricing, but nothing renders it on this page.
- Not present: no $49.99, no multi-condition or bundle discount, no refund policy text.

#### Marketing/regulatory claims (exact)

- Modal steps (L563):
  - "Complete a structured clinical intake — 1 to 3 minutes"
  - "A board-certified physician reviews your intake within 2 hours"
  - "If approved, your prescription is sent to your chosen pharmacy"
  - "You are charged $39.99 only if approved — $0 if not"
- Work note:
  - Exclusion: "Not for FMLA, workers compensation, disability insurance, legal proceedings, or backdated notes"
  - Limits: "1 per month · 3 per 6 months · 6 per year · Maximum 5 consecutive days" (L560)
  - Description: "Available to adults regardless of phase of care. No prescription is issued with this service." (L177)
- State, HIPAA and LegitScript: not present.

#### Flow

- The page only routes the patient to a questionnaire or placeholder (L564, 576, 588).
- Phase 2 steps: "Complete a monitoring check-in form", "Upload or confirm your recent lab results", "Physician reviews and approves the refill", "Prescription refilled · $39.99 charged on approval" (L575).
- Phase 3 steps: "Enroll and complete onboarding check-in", "Physician reviews and approves enrollment", "Quarterly check-ins sent every 90 days", "Physician reviews each quarter and issues your refill" (L587).
- Account creation, ID verification, selfie, state selection and age gate: not present.

#### ecura-ccm-htn.html items

Only the catalog data above. The `htn-sub` entry links to `ecura-ccm-htn.html`.

#### Messaging options

- Phase 3 modal: "Unlimited / Portal messages" (L580).
- No other messaging details.

#### Notable / inconsistent

- **The Infections category (Canker Sores, Lice, Scabies) has no tile or `CAT_MAP` entry (L401-406), so those conditions are reachable only through search.**
- **Tile counts do not match the data:**
  - Skin & Hair says "18 conditions", but the data has 26 (7+7+7+5).
  - Fungal says "6", but the data has 7.
  - Travel & Lifestyle says "6", but the data has 4.
- Code problems:
  - **`QUESTIONNAIRE_LINKS` and `getLink` are each defined twice, so `getLink` has four copies.** The final copy (L396-399) drops the `&id=` parameter that the earlier copies add.
  - Dead code: `setPhase`, `renderConditions` and `filterConditions` reference elements that do not exist on this page (`phaseDesc`, `catFilter`, `conditionsArea`, `searchBox`) (L270-312).
- Birth Control differs between files:
  - Here: "Birth Control", "Refill or starting contraception."
  - all-conditions: "Birth Control Refill … Not for first-time prescriptions."
- Smoking Cessation is in `situation` here but in `allergy` in all-conditions.
- Data typos:
  - The Jock Itch description is a copy-paste of the Intertrigo text (L140).
  - Athlete's Foot lists "Clotrimazole cream" twice.
  - "Oloptadine" is misspelled.
  - Motion sickness description ends with "you..".
  - The GERD description is a stub: "Gastroesophageal reflux disease — maintenance or new PPI therapy."
- Phase 2 HTN "Stable on current medication" has no duration, while Phase 3 says "6+ months".
- The Phase 3 HTN safeguard uses "160/100", while the ccm-htn flow uses a 150/95 warning and a 180/110 stop.
- Phase 2 shows no "6 months" wording for HTN or HLD, only for thyroid.

---

### ecura-all-conditions.html

#### Purpose / screens and navigation

- Flat catalog with a phase toggle (Phase 1 New visits / Phase 2 Refills / Phase 3 Chronic care, L34-47).
- Search matches name and tag only, not medications (L358).
- Phase 1 has a category filter (L76-89), condition cards and modals.
- Navigation:
  - Logo and "Back" go to `ecura-slate.html`.
  - "Sign in" goes to **`patient-portal.html`** (L21), not `ecura-patient-portal.html` as on the other pages.
- `QUESTIONNAIRE_LINKS` is identical to conditions.html (L427-451). Its single `getLink` includes `&id=`.

#### Condition catalog

- Phase 1 is the same as in conditions.html (L108-185), with these differences:
  - `bc` is named **"Birth Control Refill"**, with tag "Oral contraceptive refill" and desc "Refill of existing oral contraceptive. Not for first-time prescriptions. Requires confirmation of current Rx." (L113)
  - Cold Sores tags are "Oral antiviral" and "Oral antiviral prevention".
  - Categories and labels: allergy is "Allergy & Respiratory" (Seasonal Allergies, **Smoking Cessation**, Swimmer's Ear, Influenza Exposure). situation is "Situation-specific Conditions" (Motion Sickness, Flight Anxiety, Performance Anxiety). infections is "Infections & Outbreaks" (Canker, Lice, Scabies). inflam is "Inflammatory Skin", fungal is "Fungal & Nail", and viral is "Viral Skin".
  - Total: 51 Phase 1 entries, which matches "51 conditions" (L28, 30, 61).
- Phase 2 and Phase 3 data are identical to conditions.html (L187-264).
- Phase 3 icons are the string `'chronic'`.
- Phase 2 cards show "$39.99" and "Start refill →" (L394). Phase 3 cards show "From $99/quarter · $299/year" (L416).
- Gender targeting: the ED desc says "ages 30-65". **The UTI female-only banner is absent here.**
- Availability badges: not present.

#### Pricing/payment

- Phase descriptions (L294-296):
  - P1: "$39.99 per visit · Pay only on approval"
  - P2: "$39.99 per refill · Same physician · Pay only on approval"
  - P3: **"$99–149 per quarter · $299–399 per year · Saves vs. quarterly visits"** (this one is rendered here, when Phase 3 is toggled)
- Stats bar: "$39.99 Flat visit fee", "2 hrs Max response time" (L62-63).
- Not present: refund policy, bundle or multi-condition pricing, $49.99.

#### Marketing/regulatory claims (exact)

- "51 conditions · Same physician every visit · $39.99" (L28)
- "Browse all 51 conditions across three phases of care. ... Physician review in under 2 hours." (L30)
- "Available to individuals 18 years of age and older." (L31)
- "8 Specialties covered" (L64)
- Footer: "© 2026 Ecura Health · Not for emergencies call 911 if you are experiencing a medical emergency. · Services for individuals 18 years and older." (L544)
- State, HIPAA and LegitScript claims: not present, apart from a footer "HIPAA" link to `#`.

#### Flow

- P1 modal steps: "Complete intake form / Physician reviews / Rx sent to pharmacy / Pay $39.99 on approval" (L477).
- Work note steps end with "Note delivered to portal · $39.99 charged on approval" (L475).
- P3 steps include "Quarterly check-ins sent automatically" (L515).
- Account creation, ID, selfie, state and age gate: not present.

#### ecura-ccm-htn.html items

Only the catalog data, which is the same as in conditions.html.

#### Messaging options

- P3 modal: "Unlimited / Portal messages" (L508).

#### Notable / inconsistent

- **Bug:** `renderPhase3` returns nothing (L407, L422), so the "Conditions treated" stat shows `undefined` on the Phase 3 tab.
- **Bug:** the P3 modal heading renders `c.icon + ' ' + c.name`, which displays as "chronic Hypertension" (L507).
- "8 Specialties" conflicts with the 11 category filters.
- Rendering differences from the other page:
  - The em dashes in the excluded strings were replaced with spaces ("Clonidine (not available rebound risk)").
  - The P1 modal says "2 hrs", while conditions.html says "< 2 hrs".
- **Phase 3 price ranges ($99–149 per quarter, $299–399 per year) contradict the hardcoded $99/$299.**
- The Sign-in link target differs from the other pages.

---

### ecura-ccm-htn.html

#### Purpose / screens and navigation

- Phase 3 Hypertension Chronic Care Management enrollment wizard: Login, then Steps 1-10, then Summary, with a progress bar (`PROG`, L734-747).
- Links:
  - Nav logo goes to **`ecura-conditions-v2.html`** (L13), a file not in this set.
  - The stability stop goes to `ecura-htn-questionnaire.html` (L121).
  - The summary links to `ecura-patient-portal.html` (L722).
  - The BP stop button opens `tel:911` (L379).

#### Condition catalog

Not present (single program). The medication list for Step 4 (L217-271) is:

- **ACE inhibitors:** Lisinopril, Enalapril, Ramipril, Benazepril, Fosinopril, Quinapril
- **ARBs:** Losartan, Valsartan, Olmesartan, Irbesartan, Candesartan, Telmisartan
- **CCBs:** Amlodipine, Nifedipine, Diltiazem, Verapamil, Felodipine
- **Diuretics:** HCTZ, Chlorthalidone, Furosemide, Spironolactone, Triamterene/HCTZ
- **Beta blockers:** Metoprolol Succinate, Metoprolol Tartrate, Atenolol, Carvedilol, Bisoprolol, Nebivolol
- **Combinations:** Amlodipine/Benazepril, Amlodipine/Valsartan, Losartan/HCTZ, Valsartan/HCTZ, Lisinopril/HCTZ
- **Other:** Hydralazine, Minoxidil (oral), Doxazosin, Terazosin, Other

Doses come from `HTN_DOSES` (L826-865). This list is much broader than the 7-drug Phase 2 refill list in the catalogs.

#### Pricing/payment

Step 3 (L155-188):

- **Quarterly: "$99 / quarter"**, "Billed every 3 months". Features: quarterly check-in form, physician reviews & refills each quarter, "Required lab tracking (BMP)", "Proactive outreach if readings change", "Unlimited portal messaging", "Same physician every quarter", **"Cancel anytime"**.
- **Annual: "$299 / year"**, "✓ Save $97 vs quarterly" (4×$99 = $396). Features: "Priority physician review", "Annual lab order included", "Year-round trend monitoring", "Locked-in pricing for 12 months", **"Cancel within 30 days for full refund"**.

Elsewhere:

- Billing consent: "I authorize Ecura Health to charge my payment method on the schedule I selected (quarterly or annually) until I cancel." (L595)
- Summary: "First charge: On physician approval" (L663)
- "Missing check-ins does not pause your billing — it pauses your refills." (L472)
- "Billing continues on schedule regardless of check-in status." (L689)

No payment-card capture step exists in the flow.

#### Marketing/regulatory claims (exact)

- "Ecura Health chronic care subscriptions are available in select states only." (L57)
- State stop: "Ecura Health does not currently offer chronic care subscriptions in <state>. Please contact your primary care physician for ongoing management." (L79)
- **"Federal telemedicine law requires identity verification before any prescription is issued."** (L566). The claim is unverified and worth flagging to compliance.
- "Your physician will review and confirm within 2 hours." (L656)
- "Ecura Health does not manage hypertensive emergencies." (L503)
- "Ecura Health supplements but does not replace in-person primary care." (L511)
- Lab ordering: "You take it to any Quest Diagnostics or LabCorp location — no appointment needed." "Results are typically available within 24–72 hours." (L411, 415)
- HIPAA consent: "I have read and agree to the Ecura Health HIPAA Privacy Notice and Terms of Service." (L594)
- LegitScript: not present.

#### Flow

**Login** (L27-48):

- Email and password fields.
- Buttons: "Sign in and start enrollment", "Continue as guest / new patient", and the link "No account? Create one free".
- **All three call `startVisit()`, which goes straight to Step 1. There is no validation and no real account creation.**

**Step 1: State** (L52-86):

- A dropdown of the 50 states (no DC).
- `BLOCKED` = Alaska, Arizona, Arkansas, Delaware, Indiana, Kansas, Kentucky, Minnesota, Mississippi, New Mexico, New York, Rhode Island, Tennessee, Vermont, West Virginia (15 states, L782-784).
- A blocked state shows the stop message and disables Continue.

**Step 2: Eligibility** (L90-143). Hard stops:

- Not diagnosed: "Diagnosis required … Phase 3 enrollment requires a prior physician diagnosis."
- Less than 6 months on the medication: "Not yet eligible … Please use our Phase 2 Refill Visit ($39.99) for now". This links to the HTN refill questionnaire.
- BP hospitalization or ER visit in the past 12 months: "In-person management recommended … working with your cardiologist or PCP for at least 12 months before enrolling".
- Continue requires all three answers to be eligible (L799-808).

**Step 3:** plan choice.

**Step 4: Current medication** (L205-335):

- Medication, then dose, then tablets per dose (½, 1, 1½, 2), then frequency (once AM, once PM, twice, three times).
- Clonidine warning: "Clonidine (Catapres) is not available through Ecura Health — it requires supervised management due to rebound hypertension risk on discontinuation."
- Prescription bottle photo upload (JPG/PNG, 10MB). It is **optional**: "Uploading is strongly recommended. Your physician may request this before approving enrollment if not provided."

**Step 5: Baseline BP** (L339-387):

- Two readings, each with a date: "Reading 1 — Most recent" and "Reading 2 — At least 1 minute later". The copy says to take them "while seated, arm at heart level".
- Logic (L924-938) uses the higher systolic and the higher diastolic of the two readings:
  - **If max systolic ≥ 180 or max diastolic ≥ 110:** hard stop. The message is "Blood pressure critically elevated … A reading above 180/110 requires immediate in-person evaluation … go to urgent care or the ER today", with a "Call 911" button. Continue stays disabled.
  - **If max systolic > 150 or max diastolic > 95:** soft warning. The message is "Elevated readings noted. Your physician will review these at enrollment and determine whether Phase 3 is appropriate or whether you need an in-person evaluation first." Continue is still allowed.

**Step 6: Labs** (L391-458):

- BMP annually (covers creatinine/eGFR and sodium/potassium). Self-reported BP each quarter.
- Lab order process: an electronic requisition, then Quest or LabCorp, then the patient uploads a PDF or authorizes release, then the physician reviews it before the next refill.
- "Do you have a current BMP within the past 12 months?" offers three answers: Yes (shows an optional upload), "No — I will get labs when Ecura Health sends me the order", and "Not sure". **All three let the patient continue.**

**Step 7: Check-in agreement** (L462-520). Five mandatory checkboxes:

1. Check-in "due every 90 days", reminders "by SMS and through the patient portal".
2. Annual BMP: "If my labs are more than 14 months old at the time of my quarterly check-in, my refill may be withheld".
3. Two dated BP readings each quarter.
4. When to seek in-person care: ">180/110, chest pain, shortness of breath, neurological symptoms … not an Ecura Health message".
5. See a PCP or cardiologist "at least once per year".

**Step 8: Medications & allergies** (L524-557):

- Other prescription medications: Yes/No, with free text if Yes. Required.
- Supplements and OTC (including NSAIDs): Yes/No, with free text if Yes. **Not required.**
- Drug allergies: free text ("type None if none"). Required.

**Step 9: Identity & consents** (L561-604):

- Full legal name.
- DOB, with an **age gate under 18**: "Must be 18 or older".
- **Government-issued photo ID upload ("driver's license or passport", JPG/PNG/PDF, 10MB).**
- **No selfie step.**
- **The ID upload is NOT required to continue.** `chk9` checks only name, DOB/age and the four consents (L976-985).
- Consents: telemedicine/async subscription, HIPAA Privacy Notice and ToS, recurring billing authorization, SMS notifications. All four are required, including the SMS consent.

**Step 10: Pharmacy** (L608-646):

- Retail chains: CVS, Walgreens, Walmart, Rite Aid, Costco, Other.
- Mail order: Express Scripts, Optum Rx, CVS Caremark, Amazon Pharmacy.
- "This becomes your default pharmacy for all quarterly refills."

**Summary** (L650-727):

- "Enrollment Submitted".
- Plan, "First charge: On physician approval", and the first check-in due date (today + 90 days, L1045).
- "Ecura Health will send your BMP order".

#### CCM / hypertension specifics

- **Enrollment:** the 10 steps above.
- **Monitoring and BP thresholds:**
  - Enrollment stop at ≥180/≥110 (the copy says "above 180/110"); warning above 150/95.
  - ER list: "Blood pressure above 180/110 on two readings", "Chest pain, pressure, or tightness", "Shortness of breath at rest", "Sudden severe headache unlike any before", "Vision changes or sudden loss of vision", "Weakness, numbness, or difficulty speaking — signs of stroke" (L713-718).
  - The catalog says "Bi-weekly BP reading tracking" and a "160/100" refill hold. This flow only asks for "two self-measured blood pressure readings … at each quarterly check-in".
- **Alerts and outreach:** "If your readings trend upward, your labs are flagged, or you go silent for more than 30 days past your check-in due date, your physician will reach out through the portal before any action is taken." (L685) Also: "If anything is out of range, you will be contacted before your refill is processed." (L423)
- **Follow-up cadence:**
  - Quarterly check-in every 90 days, taking "about 5 minutes".
  - Reminders "30 days before … 7 days before. And on the due date" by SMS and portal (L677).
  - The physician "approves your next 90-day refill" (L681).
- **Missed check-in:**
  - "If your check-in is more than 30 days overdue, your subscription will be paused and your refill will not be sent" (L472).
  - "Your refill is paused — not cancelled. You have 30 days after your due date before your prescription is held." (L689)
  - "You will receive 3 reminders before this happens." (L696)
- **Not covered** (L701-706):
  - Emergencies
  - New diagnoses ("In-person visit required")
  - "Medication changes (dose up): Requires physician review"
  - "Specialist referrals: We will refer; we do not coordinate"
  - "Annual in-person BP check: Still required with your PCP"
- **Pricing:** $99/quarter or $299/year, as above.

#### Messaging options

- "Unlimited portal messaging" (Quarterly plan feature, L167).
- Physician outreach "through the portal" (L685).
- Emergencies go to in-person care, "not an Ecura Health message" (L503).
- Summary: "Manage your subscription, view your check-in schedule, upload labs, and message your physician" (L723).
- The page does not say whether messaging is structured-only or free text. No thread lock and no 7-day window are mentioned.

#### Notable / inconsistent

- **Nothing enforces the ID upload (no selfie), the Rx photo upload or the login.** It is all front-end mock.
- **The BP stop logic triggers at ≥180 or ≥110 on either single reading.** The copy says "above 180/110", and the ER list says "on two readings".
- Thresholds disagree:
  - Warning threshold 150/95 (this flow) vs refill hold 160/100 (catalog).
  - Lab currency: 12 months (catalog eligibility, Step 6 question) vs 14 months (Step 7 agreement). Step 6 lets patients with no or unknown BMP continue, despite "BMP within 12 months" being listed as an eligibility criterion in the catalog.
- Step 2 says "**All four** must be true to enroll" but asks only three questions (L97).
- **Clonidine cannot be selected.** `clonStop` (L273-280) is dead UI, so the warning is informational only.
- Hardcoded demo pharmacies: "CVS Pharmacy #1042, 123 Main St, New Haven, CT 06510", "Walgreens, 456 Elm St, New Haven, CT 06511" and "CVS Pharmacy #2218, 789 Chapel St, New Haven, CT 06511" (L624-626). They appear for any chain and any zip code. Free-text "Other" is accepted after more than 3 characters.
- Refund and cancellation terms appear only here ("Cancel anytime" for quarterly; "Cancel within 30 days for full refund" for annual). There is no refund policy for quarterly.
- "Priority physician review" (annual) conflicts with "same 2-hour review" messaging elsewhere.
- "Annual lab order included" (annual only) conflicts with Step 6 and the summary, which say Ecura sends BMP orders to all subscribers.
- The flow has no payment-method capture step, even though there is a billing consent.
- The age is computed with 365.25-day years (L972). There may be edge cases on the 18th birthday.
- The blocked-state list applies to CCM only. Whether it applies to Phase 1 or 2 is unclear from these files.
- The nav links to `ecura-conditions-v2.html`, which was not supplied.
- SMS consent is mandatory to proceed (c4).


---

## Prototype digest — part 1 (acne, melasma)

Source: client HTML prototypes, read as text only (CSS and base64 stripped). Line numbers are approximate and refer to the stripped files in `html-nocss/`.

---

### ecura-acne-questionnaire.html

#### Purpose / screens and navigation

- Title: "Facial Acne Visit — Ecura Health" (L6). It is a single-page wizard where `goTo(id)` toggles `.step` divs (L726-742). The script starts at `goTo('login')` (L1195).
- Screens in order: `step-login` → `step-1`…`step-15` (questionnaire, treatment and consents) → triage overlay "Analyzing your responses" (1.8 s fake delay, L1170) → `step-photos` (GREEN/YELLOW) or `step-redirect` (RED) → `step-fulfill` (ID, pharmacy, payment) → `step-summary`.
- Login (L27-59) is mocked. "Continue with Google", "Continue with Apple", "Sign in" and "Create one free" all just call `goTo(1)`, with no validation. "Forgot password?" does nothing. The footer reads "HIPAA compliant · 256-bit encryption · Ages 18+ only".
- Links to other pages:
  - The logo, the hard-stop buttons, the redirect page and the no-safe-med box all go to `ecura-conditions-v2.html` (L18, 85, 100, 330-331, 525).
  - The summary links to `ecura-patient-portal.html` ("Go to my patient portal →", L642).
- External links on the redirect page: `https://www.aad.org/public/fad` and `https://www.citymd.com` (L521-522).
- The progress bar is hidden at 0% and 100% (L736).

#### Question order

1. **Step 1 – "What state are you currently in?"** (L60-87). Helper: "Ecura Health is not available in all states. We need to confirm your location before proceeding." The dropdown lists the 50 states and no DC. A blocked state triggers a hard stop (see below).
2. **Step 2 – "Are you 18 years of age or older?"** (L89-102). Options: "Yes — I am 18 years of age or older" / "No — I am under 18". "No" is a hard stop.
3. **Step 3 – "What was your biological sex assigned at birth?"** (L104-124). Helper: "Some acne treatments differ based on biological sex, particularly those that affect hormones." Options: Male / Female.
   - If **Female**, a sub-question appears: "Are you pregnant, breastfeeding, or trying to become pregnant?" Helper: "Please answer accurately. Pregnancy and breastfeeding affect which acne treatments are safe." Options:
     - "No — not pregnant, breastfeeding, or trying to conceive"
     - "Yes — I am currently pregnant"
     - "Possibly — I could be pregnant"
     - "Trying to conceive"
     - "I am breastfeeding, chestfeeding, or bottle feeding with breast milk"
   - Continue stays disabled until the sub-question is answered. Choosing Male resets `T.pregnant=null`.
4. **Step 4 – "How long have you been experiencing acne?"** (L126-136). Options: "Less than 2 weeks" / "2 to 6 weeks" / "More than 6 weeks" / "Chronic or recurring". No flag is attached.
5. **Step 5 – "Where is your acne located?"** Multi-select (L138-155): Forehead, Cheeks, Chin, Jawline, Nose, Entire face, Chest, Back, Scalp, Arms, Legs. Any body location triggers a yellow flag.
6. **Step 6 – "Which acne symptoms are you experiencing?"** Multi-select (L157-169):
   - Whiteheads
   - Blackheads
   - "Red, inflamed bumps"
   - "Pustules (bumps with white or yellow pus)"
   - "Deep, painful cysts or nodules" (RED flag)
   - "Dark spots or scarring from previous acne"
7. **Step 7 – "How would you describe the overall severity of your acne?"** (L170-179):
   - "**Mild** — a few blemishes, mostly surface-level"
   - "**Moderate** — more widespread, some inflamed bumps, affects daily confidence"
   - "**Severe** — extensive inflamed bumps, cysts, or nodules covering large areas" (YELLOW only, not RED)
8. **Step 8 – "Which treatments have you tried in the past?"** Multi-select (L181-199). "None" is exclusive. Options:
   - "Over-the-counter products (benzoyl peroxide, salicylic acid)"
   - "Prescription topical medications (retinoids, antibiotics)"
   - "Oral antibiotics (doxycycline, minocycline)"
   - "Birth control pills for acne"
   - Spironolactone
   - "Isotretinoin (Accutane)"
   - "None — I have not tried any treatments"

   **Branch:** for each treatment selected, the follow-up "How did these treatments work for you?" appears, with the options "Yes, it worked well" / "It helped partially" / "It did not help" / "I stopped because of side effects" (L789-834). Every selected treatment needs an answer before Continue is enabled. No flag is attached to these answers.

9. **Step 9 – "Are you currently using any acne medications?"** (L201-214). It uses the same 6 options as Step 8, plus "None — I am not currently using acne medication". Any medication selected triggers a yellow flag.
10. **Step 10 – "Do any skin conditions or sensitivity issues apply to you?"** (L216-227):
    - "Eczema or atopic dermatitis"
    - "Rosacea, flushing, or persistent facial redness"
    - Psoriasis
    - "Sensitive skin or reactions to skincare products"
    - "None of the above"

    Any condition selected triggers a yellow flag.

11. **Step 11 – "Do any of the following apply to you?"** (L229-241):
    - "Possible PCOS (irregular periods, excess facial hair, or acne along jawline/chin)"
    - "Current or recent steroid use (prednisone, steroid injections, anabolic steroids)"
    - "Testosterone or hormone therapy"
    - "Lithium or seizure medication"
    - "None of the above"

    Any item selected triggers a yellow flag.

12. **Step 12 – "Are you experiencing any of the following symptoms?"** (L243-256). Helper: "…help us determine if a different or more urgent condition may be present." Each of the first five options is a RED flag:
    - "Signs of skin infection (spreading redness, drainage, or warmth)"
    - "Fever or chills"
    - "Rapid worsening of skin over just a few days"
    - "Joint pain or joint swelling"
    - "Significant unexplained weight changes"
    - "None of the above"
13. **Step 13 – "Drug allergies"** (L258-292):
    - Part (a): "Are you allergic to any of the following acne treatment options?" Options: Tretinoin (Retin-A), Adapalene (Differin), Tazarotene (Tazorac), Clindamycin, Erythromycin, Minocycline, Benzoyl Peroxide, Azelaic Acid, Clascoterone (Winlevi).
    - Part (b): "List any other drug allergies". This is a free-text tag input that suggests from: Tretinoin, Retin-A, Adapalene, Differin, Tazarotene, Clindamycin, Erythromycin, Minocycline, Benzoyl Peroxide, Azelaic Acid, Clascoterone, Winlevi, Penicillin, Sulfa, Tetracycline (L674-676).
    - "No known drug allergies" button. Continue needs at least one allergy or NKDA.
14. **Step 14 – "Current medications"** (L294-310). Prompt: "What medications are you currently taking?" This is a free-text tag input that suggests from: Spironolactone, Doxycycline, Minocycline, Birth control, Metformin, Lisinopril, Sertraline, Escitalopram, Prednisone, Ibuprofen, Isotretinoin, Levothyroxine, Omeprazole, Vitamin D, Accutane. There is a "No current medications" button. Continue needs at least one entry or the button.
15. **Step 15 – "Treatment preference" + consents** (L311-464). See Medication selection and Consents below. The "Submit Form →" button runs the triage.

#### Hard stops

| Trigger                                                                                                                                                                                             | Exact message                                                                                                                                                                                                             | What happens                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A state in `BLOCKED` (L670-672): Alaska, Arizona, Arkansas, Delaware, Indiana, Kansas, Kentucky, Minnesota, Mississippi, New Mexico, New York, Rhode Island, Tennessee, Vermont, West Virginia (15) | Title "Not available in your state". Copy: "Ecura Health does not currently offer services in **{State}**. Please contact your dermatologist or primary care provider." (L81-86)                                          | Inline box. Continue stays disabled. A "Return to conditions" button links to the conditions page. Choosing another state clears the box.                                                                                                                                                                                                                                                                                                               |
| Age "No — I am under 18"                                                                                                                                                                            | Title "Age requirement not met". Copy: "Ecura Health services are available to patients 18 years of age and older only." (L97-101)                                                                                        | Inline box. Continue is disabled. The patient can re-pick "Yes".                                                                                                                                                                                                                                                                                                                                                                                        |
| ID DOB on the fulfillment page is under 18                                                                                                                                                          | Notice: "Ecura Health services are available to patients 18 years of age and older only." (L544)                                                                                                                          | The "Complete visit" button stays disabled (`ageOk` check, L1191). There is no redirect.                                                                                                                                                                                                                                                                                                                                                                |
| No safe medication option: every med card is disabled (allergies plus breastfeeding) (L1005-1026)                                                                                                   | "**No safe medication option available** Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in person care or contact your primary care physician." (L326-333) | Submit is disabled and **Back is disabled**. The back button's tooltip reads: "This visit cannot continue because no safe medication option is available based on your responses." The only exits are "Return to conditions" and "Cancel visit", both of which go to the conditions page. If the patient chose "My clinician will choose", the cards are forced open and a `window.alert` repeats the message with the wording "in-person care" (L988). |

#### Red flags and yellow flags

- **Red-flag model, per the file header (L648-654):** red flags are "silent". In the file's words: "Red flags allow completion and medication selection, then reject after submit with referral/redirect."
  - At submit, `triageEvaluate()` returns the first RED match (L1171), and any RED sends the patient to `step-redirect`.
  - The patient never sees which flag fired, and no flag reason is shown.
  - Flags are not stored anywhere in the prototype beyond the in-memory return value. For RED, nothing is persisted.
  - There is no "visit under review" state for RED. It is an immediate referral at submit, before photos, ID or payment.
- **RED flags** (key, label, and the reason string, which is internal and never shown) (L704-714):
  - `pregnant`. Label "Pregnancy reported". Reason: "Pregnancy requires referral or in-person evaluation under Ecura Health acne visit criteria".
  - `possibly_pregnant`. Label "Possible pregnancy reported". Reason: same wording, with "Possible pregnancy".
  - `trying_to_conceive`. Label "Trying to conceive reported". Reason: same wording.
  - `nodular_acne`. Label "Deep painful cysts or nodules reported". Reason: "Deep painful cysts or nodules may require in-person dermatology or treatments not available through this platform".
  - `skin_infection`. Reason: "Spreading redness, drainage, or warmth may indicate a skin infection requiring in-person evaluation and systemic treatment".
  - `fever`. Reason: "Fever with a skin condition may indicate a more serious infection requiring urgent in-person evaluation".
  - `rapid_worsening`. Reason: "Rapid worsening over days may indicate a different diagnosis or serious skin condition requiring in-person evaluation".
  - `joint_pain`. Reason: "Joint pain with skin findings may indicate a systemic condition such as inflammatory arthritis requiring in-person evaluation".
  - `weight_changes`. Reason: "Unexplained weight changes with skin findings may indicate a hormonal or systemic condition requiring in-person evaluation".
- **YELLOW flags** (L716-725). The visit continues to the photos step. The only trace is `body[data-triage="yellow"]` and `body[data-flags]` holding the list of keys (L1174-1176). The notes are clinician-facing text and are not shown to the patient. The patient sees the same "Your visit has been accepted" as a GREEN visit.
  - `breastfeeding`. Note: "Breastfeeding affects acne medication selection. Retinoids are unavailable and clinician review is required before treatment is approved".
  - `body_acne` (chest, back, scalp, arms or legs). Note: "Treatment designed for facial acne. Body acne may not respond as effectively to these topical treatments. Clinician should consider whether facial prescription is appropriate".
  - `severe_acne`. Note: "Severe acne may require closer review, in-person dermatology, or treatments not available through this platform, but this response alone should not automatically stop the visit".
  - `current_acne_meds`. Note: "Review for duplication or interaction with any new prescriptions".
  - `skin_condition_or_sensitivity`. Note: "Eczema, rosacea, psoriasis, or sensitive skin may affect treatment selection. Avoid strong retinoids if irritation risk is high".
  - `acne_contributors`. Note: "PCOS features, steroid use, hormone therapy, lithium, or seizure medication may contribute to acne. Review before prescribing".
  - `allergies_present`. Note: "Review allergy list before finalizing. Affected medications have been greyed out in patient selection".
  - `medications_present`. Note: "Review for interactions, particularly with oral antibiotics, hormonal therapies, and systemic medications".

#### Medication selection

- **Preference** (L316-321). Helper text: "You may select up to 2 treatments from different categories. Your physician will review and may adjust your selection." Options:
  - "My clinician will choose the best option for me". The cards stay hidden.
  - "I would like to choose from available treatment options".
- **Selection rules** (L1033-1062):
  - At most 2 categories, one medication per category.
  - Trying to pick a third category flashes the counter red for 1.2 s and does nothing else.
  - A tube or package size must be chosen for each selected medication. A medication with only one size option gets it auto-picked.
  - Counter text: "{n} of 2 treatment categories selected — {k} complete with size selected".
  - Panel note: "Your clinician may adjust the medication, amount, or refills based on your responses."
  - There is a "Clear medication selections" button.
- **Patient-visible EMR preview** (L1110, 1116). `emr` is stored as: "Medication preference: … / Sig: … / Quantity: … / Estimated duration: … / Refills: … / Clinician adjustment allowed: Yes". The card shows "EMR output: {name} | Quantity: … | Estimated duration: … | Refills: …".
- **Refills are '0' for every acne option** (L1064-1084).

| Cat                      | Med (badge)                                                  | Sig (exact, from onclick)                                                                                                                                                                                      | Sizes → est. duration                                       |
| ------------------------ | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 1 Retinoids (Choose one) | Tretinoin 0.025% gel (First-line)                            | "Apply a pea-sized amount to entire face once nightly. Start every other night for the first 1-2 weeks, then increase to nightly as tolerated. Apply to clean, dry skin. Use moisturizer and sunscreen daily." | 15 g (6-8 wk), 45 g (4-6 mo)                                |
|                          | Tretinoin 0.05% gel (First-line)                             | "Apply a pea-sized amount to entire face once nightly. Start every other night for the first 1-2 weeks, then increase to nightly as tolerated. Use moisturizer and sunscreen daily."                           | 45 g (4-6 mo)                                               |
|                          | Tretinoin 0.025% cream (First-line)                          | "Apply a pea-sized amount to entire face once nightly. Start every other night for 1-2 weeks then increase as tolerated. Use sunscreen daily."                                                                 | 15 / 45 / 60 g (6-8 wk / 4-6 mo / 6-8 mo)                   |
|                          | Tretinoin 0.05% cream (First-line)                           | "Apply a pea-sized amount to entire face once nightly. Start every other night for 1-2 weeks. Use sunscreen daily."                                                                                            | 15 / 45 / 60 g                                              |
|                          | Tretinoin 0.04% microsphere gel (First-line)                 | "…The microsphere formulation releases medication slowly to reduce irritation. Use moisturizer and sunscreen daily."                                                                                           | 20 g tube (8-10 wk), 45 g tube (4-6 mo), 50 g pump (5-6 mo) |
|                          | Adapalene 0.1% cream (First-line)                            | "Apply a pea-sized amount to entire face once daily, preferably at night. Can start every other night if sensitive. Apply to clean, dry skin. Use moisturizer and sunscreen daily."                            | 45 g (4-6 mo)                                               |
|                          | Adapalene 0.3% gel (First-line)                              | "Apply a pea-sized amount to entire face once daily at night. Apply to clean, dry skin. Use moisturizer and sunscreen daily."                                                                                  | 45 g                                                        |
|                          | Tazarotene 0.1% gel (Second-line)                            | "…This medication may be more irritating than other retinoids."                                                                                                                                                | 30 g (3-4 mo), 60 g (6-8 mo)                                |
|                          | Tazarotene 0.1% cream (Second-line)                          | "Apply a pea-sized amount to entire face once nightly. Start every other night and increase as tolerated. Apply to dry skin. Use moisturizer and sunscreen daily."                                             | 30 / 60 g                                                   |
| 2 Topical Antibiotics    | Clindamycin 1% gel (Adjunct)                                 | "Apply a thin layer to affected areas of the face twice daily."                                                                                                                                                | 30 g (4-6 wk), 60 g (8-12 wk)                               |
|                          | Clindamycin 1% pledgets (Adjunct)                            | "Apply one pledget to the affected area once or twice daily as directed."                                                                                                                                      | 60 single-use pads (30-60 days)                             |
|                          | Clindamycin 1% lotion (Adjunct)                              | "Shake well before use. Apply a thin film to affected areas twice daily."                                                                                                                                      | 60 mL (4-8 wk)                                              |
|                          | Erythromycin 2% gel (Alternative)                            | "Apply a thin layer to affected areas twice daily."                                                                                                                                                            | 30 / 60 g                                                   |
|                          | Minocycline 4% foam (Adjunct)                                | "Apply a thin layer to affected areas once daily, usually at night. Shake well before use. Apply to clean, dry skin."                                                                                          | 30 g canister (4-6 wk)                                      |
| 3 Antibacterial Agents   | Benzoyl Peroxide 2.5% gel / 5% gel / 2.5% cream (First-line) | "Apply a thin layer to affected areas once daily, then increase to twice daily as tolerated." The gels add a fabric-bleaching caution.                                                                         | 30 / 60 g                                                   |
|                          | Azelaic Acid 20% cream (First-line alt.)                     | "Apply a thin layer to affected areas twice daily, morning and evening. Can be used on the entire face. Follow with moisturizer if needed."                                                                    | 30 g (4-6 wk), 50 g (8-10 wk)                               |
| 4 Antihormone Agent      | Winlevi (clascoterone) 1% cream (Targeted)                   | "Apply a thin layer to affected areas twice daily, morning and evening. Apply to clean, dry skin. Use consistently for best results."                                                                          | 60 g (4-6 wk)                                               |

- **Graying logic** (`updateMedicationDisabling`, L916-955). A disabled card gets class `abx-disabled`, and its badge text is always **"Allergy on file"**, even when the cause is breastfeeding.
  - An allergy to **any one** of tretinoin, adapalene or tazarotene grays **all 9 retinoids** (cross-class block).
  - Free-text allergy keywords also block, matched by regex:
    - `tretinoin|retin.a`
    - `adapalene|differin`
    - `tazarotene|tazorac|retinoid|retinoids|vitamin a`, which maps to tazarotene and so blocks all retinoids
    - `clindamycin`
    - `erythromycin`
    - `minocycline`
    - `benzoyl`
    - `azelaic`
    - `clascoterone|winlevi`
  - **Breastfeeding** grays all retinoids.
  - Pregnant, possibly pregnant and TTC do **not** gray anything. The code comment says so explicitly (L931): "Pregnancy, possible pregnancy, and trying to conceive are red flags that reject after submit but do not block medication selection."
  - Clindamycin, erythromycin, minocycline, benzoyl peroxide, azelaic acid and clascoterone allergies each gray their own cards.
  - **Current medications have no effect on graying.**
  - Penicillin, Sulfa and Tetracycline are suggested allergies but block nothing. A tetracycline allergy does not gray minocycline foam.

#### Referral / ineligible text

- **RED redirect page** (L515-526):
  - H2: "Your visit requires in-person evaluation".
  - Body: "Based on the clinical details you provided, we are unable to safely manage this condition through telemedicine at this time. This decision is made to protect your health and safety. **Your payment has not been processed.** You owe nothing for this visit."
  - "Recommended care near you":
    - "Find a Dermatologist" ("American Academy of Dermatology — find a board-certified dermatologist near you")
    - "CityMD Urgent Care" ("Search results based on your location")
    - "Your Primary Care Physician" ("Contact your regular provider for evaluation and referral")
  - Button "← Return to conditions". The progress label is set to "Visit complete".
- State, age and no-safe-med texts are quoted in Hard stops above.

#### Pricing / payment, ID, photos, states / age, consents

- **Price:** a flat **$39.99**. The fulfillment page says "**You will only be charged $39.99 if your physician approves your prescription.**" (L533, 585, 595). The summary says "Charge: $39.99 on approval only" (L608).
  - Payment copy: "Your card will be saved securely. … If declined for any reason, no charge will be made." and "Encrypted and processed securely. Ecura Health does not store your card number."
  - **Not present:** discounts, multi-condition or tiered pricing, a refill price, $49.99, a subscription.
  - Card validation is length checks only (number ≥15 digits, expiry ≥4, CVC ≥3).
- **ID verification** (L535-554), on the fulfillment page after photos:
  - Helper: "Federal telemedicine law requires identity verification before a prescription can be issued."
  - Fields:
    - Full legal name, placeholder "As it appears on your government ID". Must be more than 2 characters.
    - Date of birth, which must give age ≥18.
    - "Government-issued photo ID": "Driver's license, state ID, or passport required." The upload box reads "Upload driver's license or passport", "JPG, PNG, or PDF · Max 10MB".
  - **No selfie or liveness capture.** ID **document upload only**. No size or type validation is performed beyond `accept`.
- **Photos** (L466-512): shown only after triage passes (GREEN or YELLOW).
  - Header: "Your visit has been accepted" / "Your questionnaire has passed the initial safety review. Please upload clear photos so your physician can assess your acne before final approval."
  - Required: **3 photos**: "Full face front view", "Right side profile" ("Turn head 90° to the right") and "Left side profile". Text: "All 3 photos are required to continue."
  - Instruction: "remove makeup, face masks, and any topical products".
  - Tips: "Use natural light or a well-lit room. Hold the camera at eye level. Keep a neutral expression. Pull hair back away from your face. No filters."
  - Limits: "JPG, PNG, or HEIC · Max 10MB per photo". These are not enforced.
- **Pharmacy** (L555-582):
  - Chain buttons: CVS, Walgreens, Walmart, Rite Aid, Costco, Other.
  - Search box. Results are **hard-coded**: "CVS Pharmacy #1042, 123 Main St, New Haven, CT 06510" and "Walgreens, 456 Elm St, New Haven, CT 06511".
  - Mail order: Express Scripts, Optum Rx, CVS Caremark (mail order), Amazon Pharmacy.
  - Typing more than 3 characters in "Other" or search accepts the text as the pharmacy.
- **States / age:** the 15 blocked states are listed above and are hard-coded in JS. They are not configurable in the prototype. Age is 18+ (login notice, Step 2, ID DOB).
- **Consents** (L454-458). All 5 are required, along with a med preference:
  1. "I confirm my answers are accurate and complete."
  2. "I understand this is not for emergency care. If I have a medical emergency I will call 911 or go to the nearest emergency room."
  3. "I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older."
  4. "I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings."
  5. "I understand my clinician may adjust my treatment based on my history, skin type, allergies, and questionnaire responses."

#### Messaging

- Not present in this file. The only reference is the summary line under the portal link: "Track your visit, view your prescription, and message your physician" (L643).
- The file says nothing on structured vs free text, message windows or thread lock.

#### Turnaround / SLA, visit statuses

- "Physician review within 2 hours · SMS notification on decision" (L595).
- "Your physician will review your information and respond within 2 hours." (L602).
- "Physician review: Within 2 hours", "Notification: SMS when decision is made" (L605-606).
- "A board-certified physician will review your visit and photos within 2 hours." (L645).
- Pharmacy: "ready within a few hours of physician approval" (L558).
- Statuses: there are no named visit statuses. Internal triage decisions are `RED` / `YELLOW` / `GREEN`. Progress labels include "Submitted" and "Visit complete" (redirect). The summary H2 is "Visit Submitted Successfully".

#### Notable / inconsistent

- **Step counter mismatch.** Steps 1-12 say "Step N of 14" (L61-245). Steps 13-15 say "of 15". The progress bar says "of 15" throughout (L683-697).
- **Badge mislabel.** "Allergy on file" is shown when a card is grayed for breastfeeding. A single retinoid allergy grays all retinoids, and the free text "vitamin a" or "retinoid" blocks all retinoids.
- **Severity vs symptom mismatch.** "Severe" (whose label mentions "cysts, or nodules") is only YELLOW, but ticking "Deep, painful cysts or nodules" in Step 6 is RED.
- **Red flags fire late.** Pregnant, possibly pregnant and TTC patients can complete the visit and choose retinoids, then get redirected at submit.
- **Redirect copy.** "Your payment has not been processed" is shown even though no payment has been collected at that point; RED occurs before the fulfillment step.
- **Copy and dead code.**
  - "Your card will be saved securely" contradicts "Ecura Health does not store your card number" (L585 vs L592).
  - The yellow flag `breastfeeding` note says "clinician review is required before treatment is approved", but it has no different flow from a GREEN visit.
  - Stale validator stubs reference non-existent fields: `chkStep4`, `chkStep9`, `chkStep10`, `chkStep11` use `T.currentTxItems`, `T.skinConds`, `T.contribs` (L752-755). They are unused or dead.
  - `chkStep12()` actually enables `btn13` (allergies) and `chkStep14()` enables `btn15` (submit). The function names are off by one.
  - The comment "Thinkitive clarity" appears at L751.
  - The no-safe-med text uses "in person care" on the page (L328) but "in-person care" in the alert (L988).
- **Hard-coded demo data:**
  - New Haven CT pharmacies.
  - The login accepts anything.
  - The triage delay is a `setTimeout` of 1800 ms.
  - The photo and ID uploads only check that a file was picked.

---

### ecura-melasma-questionnaire.html

#### Purpose / screens and navigation

- Title: "Melasma Visit — Ecura Health" (L6). It uses the same wizard pattern and the same mocked login (L30-62) as acne.
- Screens: `step-login` → `step-1`…`step-11` → `step-current-meds` (unnumbered) → `step-12` (treatment + consent) → triage overlay (1.8 s) → `step-photos` or `step-redirect` → `step-fulfill` → `step-summary`.
- Links:
  - `ecura-conditions-v2.html` from the logo, hard stops, redirect and no-safe-med box (L18, 93, 109, 340, 500).
  - `ecura-patient-portal.html` from the summary (L622).
  - External `aad.org` and `citymd.com` links on the redirect page (L496-497).

#### Question order

1. **Step 1 – State** (L68-95). Identical to acne, including the same 15 blocked states (L663-665).
2. **Step 2 – Age 18+** (L98-111). Identical to acne.
3. **Step 3 – "What was your biological sex assigned at birth?"** (L114-133). Helper: "Some melasma treatments are affected by pregnancy and hormonal status."
   - **Female** shows the pregnancy sub-question with the helper "Please answer accurately. Several melasma treatments are not safe during pregnancy or breastfeeding." Its 5 options are identical to acne.
4. **Step 4 – "What type of skin changes are you experiencing?"** Single select (L136-147):
   - "Dark patches on my face"
   - "Uneven skin tone or discoloration"
   - "Both dark patches and uneven skin tone"
   - "Red or inflamed rash" (RED)
   - "None of the above" (RED)
5. **Step 5 – "Where are the dark patches or discoloration located?"** Multi-select (L150-162):
   - Cheeks
   - Forehead
   - Upper lip
   - Chin
   - "Nose or sides of nose"
   - "Other area (neck, chest, arms)". This is RED only when it is the **sole** selection.
6. **Step 6 – "How long have you had these skin changes?"** (L165-174). Options: "Less than 1 month" / "1 to 6 months" / "More than 6 months". No flag is attached.
7. **Step 7 – "Have you noticed that your skin changes worsen with sun exposure?"** (L177-186):
   - "Yes — my skin looks darker after sun exposure"
   - "No — I have not noticed sun-related changes" (YELLOW)
   - "I am not sure" (no flag)
8. **Step 8 – "Do any of the following apply to you?"** Multi-select, "None" exclusive (L189-199). Each of the first three options is RED:
   - "History of skin cancer in or near the affected area"
   - "Active open sores, wounds, or broken skin in the area"
   - "Severe or active skin condition in the affected area (eczema flare, psoriasis, or similar)"
   - "None of the above"
9. **Step 9 – "Are you currently taking any hormonal medications?"** (L202-213). Any medication selected is YELLOW:
   - "Combined oral contraceptive pill (birth control pill)"
   - "Hormonal patch or vaginal ring"
   - "Hormonal IUD (e.g. Mirena)"
   - "Hormone replacement therapy (HRT)"
   - "None of the above"
10. **Step 10 – "Have you used any treatments for this skin condition before?"** (L216-278). Options: "No — I have not used any treatments" / "Yes — I have used treatments before".
    - **Branch on Yes:** "Which treatments have you used? Select all that apply." Options:
      - "Hydroquinone cream (Tri-Luma, EpiQuin, or generic)"
      - "Tretinoin cream (Retin-A, or generic)"
      - "Azelaic acid cream (Azelex, Finacea, or generic)"
      - "Kojic acid"
      - "Vitamin C serum or niacinamide"
      - "Sunscreen only"
      - "Other treatment (chemical peel, laser, or other)"
    - **Sub-branch:** only for hydroquinone, tretinoin or azelaic, the follow-up "How did the prescription treatment(s) work for you?" appears:
      - Hydroquinone: "Worked well — noticeable lightening" / "Partial improvement — some lightening but not enough" / "No improvement" / "I stopped due to irritation or side effects".
      - Tretinoin and azelaic: "Worked well — skin improved" / "Partial improvement" / "No improvement" / "I stopped due to irritation or side effects".
    - Once complete: "Treatment history recorded. You may continue."
11. **Step 11 – "Drug allergies"** (L281-304):
    - "Are you allergic to any of the following melasma treatments?" Options: Hydroquinone cream / Tretinoin cream (Retin-A) / Azelaic acid cream.
    - Plus free text "Any other drug allergies?", placeholder "e.g. Penicillin, Sulfa...". Suggestions: Hydroquinone, Tretinoin, Retin-A, Azelaic Acid, Benzoyl Peroxide, Kojic Acid, Penicillin, Sulfa, Aspirin, Ibuprofen.
    - Or "No known drug allergies".
12. **Current medications (unnumbered step)** (L307-321). Prompt: "What medications are you currently taking?" Subtitle: "Include prescriptions, over the counter products, supplements, and hormonal treatments."
    - Free-text tags. Suggestions: Birth control pill, Spironolactone, Hormone replacement therapy, Levothyroxine, Metformin, Lisinopril, Sertraline, Vitamin D, Prednisone, Ibuprofen.
    - Or "No current medications".
13. **Step 12 – Treatment preference + Consent** (L324-441). See below.

#### Hard stops

| Trigger                                                                                                                      | Exact message                                                                                                                                                                                  | What happens                                                                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Blocked state (same 15 states)                                                                                               | "Not available in your state" / "Ecura Health does not currently offer services in **{State}**. Please contact your dermatologist or primary care provider."                                   | Inline box. Continue is disabled. A "Return to conditions" button is shown.                                                                                                                                                   |
| Under 18                                                                                                                     | "Age requirement not met" / "Ecura Health services are available to patients 18 years of age and older only."                                                                                  | Inline box. Continue is disabled.                                                                                                                                                                                             |
| ID DOB under 18                                                                                                              | "Ecura Health services are available to patients 18 years of age and older only."                                                                                                              | Complete visit stays disabled.                                                                                                                                                                                                |
| No safe medication (all 3 cards disabled), e.g. breastfeeding plus an azelaic allergy, or allergic to all three (L1077-1095) | "**No safe medication option available** Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in-person dermatology care." (L337-341) | The box sits **outside** `medCards`, so it shows regardless of preference. Submit and **Back** are disabled. The only link is "Return to conditions". There is no "Cancel visit" button and no alert (both differ from acne). |

#### Red flags and yellow flags

- **Red-flag model:** silent, with the same mechanics as acne. At submit, the first RED sends the patient to `step-redirect` (L1153-1170). The patient is never told which flag fired.
- **RED flags** (L693-721), with internal reasons. Labels are given where the reasons do not restate them:
  - `pregnant`: "Hydroquinone and tretinoin are contraindicated in pregnancy. Requires in-person evaluation."
  - `possibly_pregnant`: "Cannot safely prescribe melasma treatments without confirming pregnancy status."
  - `trying_to_conceive`: "Hydroquinone and tretinoin carry fetal risk. Requires in-person evaluation before prescribing."
  - `red_inflamed_rash`: "Inflamed rash is inconsistent with melasma and may indicate contact dermatitis, rosacea, or lupus. Requires in-person dermatologic evaluation."
  - `none_of_above_skin`. Label "No melasma-consistent skin changes reported". Reason: "Reported skin changes are not consistent with melasma. In-person evaluation needed to determine diagnosis."
  - `other_location`. Label "Atypical location reported (non-facial only)". Reason: "Melasma in non-facial areas only (neck, chest, arms) is atypical and requires in-person evaluation to confirm diagnosis."
  - `skin_cancer_hx`: "Skin cancer history in the treatment area requires in-person dermatologic clearance before prescribing topical agents."
  - `open_sores`: "Active open sores are a contraindication to topical melasma treatments. Requires in-person evaluation."
  - `severe_skin_condition`: "Active eczema, psoriasis, or similar condition requires in-person evaluation before initiating melasma treatment."
- **YELLOW flags** (L723-736). They are stored only as `body[data-triage]` / `body[data-flags]`, and the patient sees nothing different:
  - `breastfeeding`: "Hydroquinone and tretinoin are not recommended during breastfeeding. Only azelaic acid is available for this patient. Note: medications have been automatically restricted."
  - `sun_not_worse` (only for "No", not for "Not sure"): "Typical melasma worsens with sun exposure. Absence of this pattern may suggest an alternative diagnosis — review photos carefully."
  - `hormonal_medications`: "Patient is using hormonal medication(s) which can trigger or worsen melasma. Counsel patient that melasma may recur or fail to fully respond while on hormonal therapy."
  - `prior_tx_irritation`: "Patient discontinued a prior melasma treatment due to side effects. Select the gentlest appropriate option and counsel on gradual introduction."
- **No yellow flags for allergies or current medications**, unlike acne.

#### Medication selection

- **Preference** (L332-335): "My clinician will choose the best option for me" / "I would like to choose from available treatment options". Helper: "Your physician will review your selection and adjust if needed based on your history, skin type, and allergies."
- **Single selection only.** Counter: "0 of 1 treatment selected" / "1 of 1 treatment selected". A tube size is required (`selectedMedQuantity`, L1099). There is a "Clear selection" button.
- **Patient-visible EMR preview** (L1017): "EMR output: Medication / Sig / Quantity / Estimated duration / Refills / Clinician may adjust: Yes".

| Category                                            | Med (badge)                              | Sig (exact)                                                                                                                                                                                                                                                                     | Sizes (label → est. duration, qty, refills)                                                                                      |
| --------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Hydroquinone — "First-line. Prescription strength." | Hydroquinone 4% cream (First-line)       | "Apply a thin layer to affected areas twice daily, morning and evening. Always use with SPF 30+ sunscreen. Avoid prolonged sun exposure."                                                                                                                                       | **28.35 gram tube**: "Estimated to last about 6 weeks when applied to affected areas twice daily." Qty 28.35 grams, **1 refill** |
| Tretinoin cream — "First-line adjunct."             | Tretinoin 0.05% cream (First-line)       | "Apply a pea-sized amount to the entire face once nightly. Start every other night for the first 1 to 2 weeks, then increase to nightly as tolerated. Apply to clean, dry skin. Avoid eyes, lips, and corners of nose. Use moisturizer after application. Use sunscreen daily." | 20 g (about 2 months), 45 g (about 4 to 5 months), 60 g (about 6 months). 0 refills                                              |
|                                                     | Tretinoin 0.1% cream (Second-line)       | Same sig as 0.05%                                                                                                                                                                                                                                                               | Same sizes. 0 refills                                                                                                            |
| Azelaic acid cream — "First-line alternative."      | Azelaic Acid 20% cream (First-line alt.) | "Apply a thin layer to affected areas twice daily, morning and evening. Can be used on the entire face. Follow with moisturizer if needed."                                                                                                                                     | 30 g (about 4 to 6 weeks), 50 g (about 6 to 10 weeks). 0 refills                                                                 |

- **Hydroquinone card note:** "**Important:** use continuously for no more than 3 months without a treatment break. Discontinue if ochronosis, or paradoxical darkening, occurs." (L355).
- **Graying logic** (L1044-1096). The disabled badge text is **"Not available"**.
  - Hydroquinone is grayed for a hydroquinone allergy (checkbox or free-text `hydroquinone`) **or breastfeeding**.
  - Tretinoin (both strengths) is grayed for a tretinoin allergy (free text `tretinoin|retin.a|retinoid|retinoids|vitamin a`) **or breastfeeding**.
  - Azelaic is grayed for an azelaic allergy only.
  - Pregnant, possibly pregnant and TTC do not gray anything; they are RED at submit.
  - Current and hormonal medications do not gray anything.

#### Referral / ineligible text

- The RED redirect page (L490-501) is word-for-word identical to acne: "Your visit requires in-person evaluation" / "Based on the clinical details you provided, we are unable to safely manage this condition through telemedicine at this time. This decision is made to protect your health and safety. **Your payment has not been processed.** You owe nothing for this visit." It has the same three care cards and "Return to conditions".

#### Pricing / payment, ID, photos, states / age, consents

- **Price:** a flat **$39.99**, charged on approval only (L510, 562, 572, 588), with the same wording as acne. **Not present:** multi-condition or tiered pricing, a refill price, $49.99, discounts.
- **ID:** identical to acne (L512-531). Full legal name, DOB 18+, and a government-issued photo ID upload ("Driver's license, state ID, or passport required."; JPG/PNG/PDF, max 10MB). **No selfie.**
- **Photos** (L447-486), after triage passes:
  - Header: "Your visit has been accepted" / "Your questionnaire has passed the initial safety review. Please upload a clear photo of the affected area so your physician can assess your melasma before final approval."
  - Slots: "Full frontal face — required" ("Look directly at camera, neutral expression, hair pulled back, full face visible including forehead and chin") and "Close-up detail" ("Closer view of the darkest or most affected patch").
  - Footer: "JPG, PNG, or HEIC · Max 10MB per photo · Both photos required to continue".
  - Tips: "Natural or bright indoor light. Hold the camera steady. No filters. Show the affected area clearly. If multiple areas are affected, upload the most prominent one."
- **Pharmacy:** identical to acne, including the hard-coded New Haven CT results and the same mail-order list.
- **States / age:** the same 15 blocked states, hard-coded. Age 18+.
- **Consents** (L431-435): the same 5 statements as acne, word for word. The card title is "Consent" (acne uses "Review & confirm").

#### Messaging

- Not present. Unlike acne, the melasma summary has no "message your physician" line. It has only the portal link (L622).

#### Turnaround / SLA, visit statuses

- "Physician review within 2 hours · SMS notification on decision" (L572).
- "Your physician will review your information and respond within 2 hours." (L582).
- "Within 2 hours" / "SMS when decision is made" (L585-586).
- "A board-certified physician will review your visit within 2 hours." (L624).
- Pharmacy: "ready within a few hours of physician approval" (L535).
- The fulfillment header reads "Visit accepted" (L509). Acne's reads "Photos received".
- No named statuses. Triage decisions are RED, YELLOW and GREEN.

#### Notable / inconsistent

- **Photo requirement contradicts itself.**
  - The header comment (L639) says "Photos: 1 required (front affected area), 1 optional (close-up)".
  - The status text after the first upload says "1 of 2 photos uploaded — required photo received. You may add a close-up or continue." (L1197).
  - But `chkPhotos()` requires **both** photos (L1180-1185), and the footer says "Both photos required to continue".
  - The step heading is also singular: "Upload a photo of the affected area".
- **Show-password bug.** `togglePassword()` looks up `loginPw` (L761), but the input id is `login-password` (L51). The Show button would throw a null error.
- **Refill inconsistency.** Hydroquinone is the only medication with "1 refill"; all others have 0. This is consistent with its "no more than 3 months" note (6-week tube plus 1 refill) but differs from acne, where everything is 0.
- **Step 10 stale state.** Answering "Yes", selecting treatments, then switching to "No" does not clear `priorTxItems` or `priorTxResults` (L221). The `prior_tx_irritation` yellow flag could still fire.
- **Stale-state risk on Step 4.** `T.priorTx` defaults to 'no', but btn10 starts disabled. This is fine. Separately, the Step 4 "None of the above" option is a RED flag, but nothing tells the patient that.
- **Atypical location rule.** "Other area" combined with any facial area is not flagged at all, not even yellow.
- **Step numbering.** The current-medications step is unnumbered ("Medication review") between Steps 11 and 12. There are duplicate headers: the static `ecura-card-head` plus `step-n`.
- **Unused stubs.** `chkStep2`, `chkStep4`, `chkStep6`, `chkStep7` are unused (L766-769).
- **Hard-coded demo data and gaps.** The same demo data and copy contradictions as acne apply: the card is "saved securely" vs "does not store your card number", and the "payment has not been processed" redirect appears before any payment was taken.

---

### Cross-file observations (both prototypes)

- **Price:** a single flat $39.99 per visit, charged only on approval. **There is no multi-condition or tiered pricing, no $49.99 refill price and no discount anywhere in either file.**
- **Red flags:** both use silent red flags. The patient finishes the questionnaire (and may pick medications), then gets an immediate in-person-referral page at submit. That page comes before photos, ID or payment, and it reads "Your payment has not been processed". There is no "visit under review" state, and the flag reasons are never shown.
- **Yellow flags:** the visit continues, and the patient sees the same "Your visit has been accepted" as a GREEN visit.
- **ID verification:** a government photo ID document upload, plus legal name and DOB (18+). **No selfie or liveness check** in either file.
- **Messaging:** no messaging UI in either file. Acne only mentions "message your physician" as a portal feature.
- **Configurability:** blocked states (15, identical lists), med catalogs, sizes, refills, flags and prices are all hard-coded JS constants. Nothing in the prototype is admin-configurable.
- **Turnaround:** every SLA statement says "within 2 hours", with an SMS notification on the decision.


---

## Prototype digest, part 2: BV, Yeast and UTI questionnaires

Source: client HTML prototypes, read as text only (CSS and base64 stripped). Line numbers refer to the stripped copies in `html-nocss/` and are approximate.

**Behaviour shared by all three files** (each file restates it in brief where it applies):

- **Login is a stub.** Google, Apple, email sign-in and "Create one — it's free" all call `goTo(1)` with no validation. "Forgot password?" does nothing.
- **Hard stops are inline**, shown on the question card. The Continue button stays disabled, and a "Return to conditions" button links to `ecura-conditions-v2.html`.
- **Triage is client-side.** It runs silently at the final Submit after a fake 1.8 s "Analyzing your responses…" overlay (`submitVisit`, `triageEvaluate`).
  - RED is first-match. It sends the patient to the `step-redirect` page.
  - YELLOW or GREEN sends the patient to fulfillment (ID, pharmacy, payment). Yellow flag keys are written only to `<body data-triage="yellow" data-flags='[...]'>`. **The patient never sees which flag fired, red or yellow.** The redirect page is generic.
- **Blocked states:** the `BLOCKED` list is identical in all 3 files: Alaska, Arizona, Arkansas, Delaware, Indiana, Kansas, Kentucky, Minnesota, Mississippi, New Mexico, New York, Rhode Island, Tennessee, Vermont, West Virginia (15 states). It is a hardcoded array, not configurable.
- **ID verification:** full legal name, DOB (an 18+ check blocks "Complete visit"), and upload of a "Government-issued photo ID" ("Driver's license, state ID, or passport required." / "JPG, PNG, or PDF · Max 10MB"). There is **no selfie** and no liveness check. Upload is accepted on any file selection.
- **Payment:** a flat **$39.99**, "only charged … if your physician approves your prescription." The card is captured only after triage. There is **no** tiered, multi-condition, discount or refill pricing in any of these files.
- **Pharmacy:** chains CVS / Walgreens / Walmart / Rite Aid / Costco / Other, plus mail order (Express Scripts, Optum Rx, CVS Caremark, Amazon Pharmacy). Hardcoded demo results: "CVS Pharmacy #1042, 123 Main St, New Haven, CT 06510" and "Walgreens, 456 Elm St, New Haven, CT 06511".
- **SLA:** "Physician review within 2 hours · SMS notification on decision". "Your prescription will be sent electronically and ready within a few hours of physician approval."
- **Messaging:** the only reference is the summary link text "Track your visit, view your prescription, and message your physician" (BV and UTI). There is no messaging UI, no structured vs free-text choice, no window and no thread lock in these files.
- **Free-text XSS risk:** allergy and medication tags are rendered via `innerHTML` (for example `tag.innerHTML=a+...`). This is a QA security test point.

---

### ecura-bv-questionnaire.html

#### Purpose / screens and navigation

- **Title and screens:** title "BV Visit — Ecura Health". Screens run Login, Steps 1–14, then `step-redirect` (RED), `step-fulfill`, `step-summary`.
- **Links:**
  - The logo goes to `ecura-slate.html` (l.19).
  - Hard stops, the redirect page and "Return home" go to `ecura-conditions-v2.html`.
  - The summary links to `ecura-patient-portal.html` (l.699).
  - The redirect page links externally to citymd.com and afcurgentcare.com.
- **Header comment (l.707-712):** "Silent triage: hard stops = state / age / sex (inline). Red flags (triage engine): pregnancy, STI concern, green discharge, pelvic pain. Yellow flags: dysuria, recurrent BV, risk factors, allergies present". This understates the actual code (see below).

#### Question order

1. **Step 1, state (l.69):** "What state are you currently in?" Dropdown of 50 states. A blocked state triggers a hard stop.
2. **Step 2, age (l.106):** "Are you 18 years of age or older?"
   - "Yes — I am 18 years of age or older"
   - "No — I am under 18 years of age" triggers a hard stop.
3. **Step 3, sex (l.133):** "What was your biological sex assigned at birth?"
   - Options: Female / Male. Male triggers a hard stop.
   - **Female reveals the sub-question (l.149):** "Are you pregnant, breastfeeding, or trying to become pregnant?"
     - "No — I am not pregnant, breastfeeding, and not trying to conceive"
     - "Possibly — I could be pregnant"
     - "Yes — I am currently pregnant"
     - "Trying to conceive — not currently pregnant"
     - "I am breastfeeding, chestfeeding, or bottle feeding with breast milk"
   - Continue is enabled only after the pregnancy answer.
4. **Step 4, prior diagnosis (l.180):** "Have you been diagnosed with BV before?"
   - "Yes — once before"
   - "Yes — multiple times (recurrent BV)"
   - "No — this is my first suspected BV episode"
   - "Unsure"
5. **Step 5, similarity (l.203):** "Are your current symptoms similar to a previous BV infection?"
   - Options: "Yes — very similar to a previous BV infection" / "Somewhat similar" / "No — this feels different than before" / "I have not had BV before or I am not sure".
   - **There is no branching.** This step shows even when Step 4 = "No".
6. **Step 6, STI concern (l.224):** "Do you have concerns about a sexually transmitted infection?" Helper text: "Such as trichomonas, chlamydia, or gonorrhea."
   - "Yes — I am concerned I may have an STI"
   - "No — I do not have concerns about an STI"
7. **Step 7, symptoms (l.243):** "Which symptoms are you experiencing?" Multi-select:
   - Thin gray or white discharge
   - Fishy odor (especially after intercourse)
   - Itching
   - Vaginal irritation or soreness
   - Burning with urination
   - None of the above (exclusive)
8. **Step 8, additional symptoms (l.266):** "Are you experiencing any of the following?" Multi-select:
   - Lower abdominal pain
   - Fever or chills
   - Pelvic pain
   - Abnormal vaginal bleeding
   - Blood in urine
   - Thick, white, clumpy discharge
   - Green, frothy, or bubbly discharge
   - None of the above
9. **Step 9, duration (l.291):** "When did your symptoms start?" Options: Less than 24 hours ago / 1 to 3 days ago / 4 to 7 days ago / More than 7 days ago.
10. **Step 10, medical conditions (l.312):** "Do you have any of the following medical conditions?" Multi-select: Diabetes / HIV / AIDS / Immunosuppression or taking immunosuppressive medications / Liver disease / Kidney disease / None of the above.
11. **Step 11, risk factors (l.335):** "Do any of the following apply to you?" Multi-select: Recent antibiotic use / New or multiple sexual partners / Use of vaginal products or douching / None of the above.
12. **Step 12, drug allergies (l.356):**
    - **Treatment allergies:** "Are you allergic to any of the treatment options listed below?" Metronidazole (Flagyl) / Clindamycin / Tinidazole / Secnidazole (Solosec) / Fluconazole.
    - **Other allergies:** a free-text tag input with autocomplete, plus a "No known drug allergies" toggle.
    - Continue requires at least one allergy or "No known drug allergies".
13. **Step 13, medications (l.405):** "What medications are you currently taking?" Tag input plus "No current medications".
14. **Step 14, treatment preference (l.435):** "Would you like to choose from recommended options, or let your clinician decide the best treatment for you?"
    - "**I would like to choose my preferred medication** — your physician may adjust if clinically needed"
    - "**Let my physician choose** — most appropriate based on my history, allergies, and responses"
    - This screen also holds the medication cards and 5 consents. The button is "Submit visit →".

#### Hard stops

| Trigger                                | Exact message                                                                                                                                                                                                                                              | Effect                                                                                                                              |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Blocked state (l.88-95)                | Title "Not available in your state". "Ecura Health does not currently offer asynchronous telemedicine services in <State>. Please contact your primary care provider or visit an urgent care clinic for treatment."                                        | Continue disabled; "Return to conditions" button                                                                                    |
| Under 18 (l.112-119)                   | Title "Age requirement not met". "Ecura Health services are available to patients 18 years of age and older only. Please see your pediatrician or primary care physician."                                                                                 | Same                                                                                                                                |
| Male (l.139-146)                       | Title "Not applicable". "Bacterial vaginosis occurs in individuals with a vagina. This condition cannot be treated through Ecura for biological males. Please see your primary care physician."                                                            | Same                                                                                                                                |
| Pregnancy box (l.158-165)              | Title "Not available during pregnancy". "This condition is not treated on Ecura if you are pregnant, possibly pregnant, or trying to become pregnant. Please seek in-person care from your OB/GYN or primary care physician."                              | **Dead markup.** Every pregnancy option calls `hide('pregStop')`. Pregnancy is handled as a RED flag at submit instead.             |
| No safe medication (l.443-447)         | "**No safe medication option available.** Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in-person care at a local urgent care or contact your primary care physician." Link: "Return home" | Submit disabled. Fires when every oral and topical card is greyed, **even if "Let my physician choose" is selected** (l.1171-1194). |
| ID DOB under 18 at fulfillment (l.584) | "Ecura Health services are available to patients 18 years of age and older only."                                                                                                                                                                          | "Complete visit" disabled                                                                                                           |

#### Red flags and yellow flags

**RED** (l.759-820; auto-decline to the redirect page; the patient sees only the generic redirect page):

| key                    | trigger                                    | label / reason (stored, not shown)                                                                                                               |
| ---------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| pregnant_or_ttc        | pregnant = yes / possibly / ttc            | "Pregnant, possibly pregnant, or trying to conceive" / "BV during pregnancy or while trying to conceive requires in-person obstetric management" |
| sti_concern            | Step 6 = Yes                               | "STI concern reported" / "STI symptoms require laboratory testing and in-person evaluation for proper diagnosis and treatment"                   |
| no_bv_symptoms         | Step 7 = None only                         | "Symptoms are not consistent with bacterial vaginosis. An in-person evaluation is recommended"                                                   |
| burning_urination_only | Burning with urination as the sole symptom | "Burning with urination alone may indicate a urinary tract infection or other condition requiring testing"                                       |
| irritation_only        | Irritation as the sole symptom             | "Vaginal irritation alone is not specific for BV and may require in-person evaluation for accurate diagnosis"                                    |
| abd_pain               | Lower abdominal pain                       | "Lower abdominal pain may indicate a more serious infection such as PID requiring in-person evaluation"                                          |
| fever_chills           | Fever or chills                            | "Fever or chills may indicate a more serious pelvic infection requiring in-person evaluation and treatment"                                      |
| pelvic_pain            | Pelvic pain                                | "Pelvic pain may indicate pelvic inflammatory disease or other serious condition requiring in-person evaluation"                                 |
| abnormal_bleeding      | Abnormal vaginal bleeding                  | "Abnormal vaginal bleeding requires in-person gynecologic evaluation for proper diagnosis"                                                       |
| blood_urine            | Blood in urine                             | "Hematuria is not typical for BV and requires evaluation for possible UTI or other condition"                                                    |
| green_discharge        | Green, frothy, or bubbly discharge         | "Green or frothy discharge is not typical for BV and may indicate trichomonas or other infection requiring testing"                              |
| hiv_aids               | HIV / AIDS                                 | "HIV/AIDS requires specialized consideration and may need in-person evaluation before BV treatment"                                              |
| immunosuppressed       | Immunosuppression                          | "Immunosuppression affects treatment selection and may require in-person evaluation"                                                             |
| liver_disease          | Liver disease                              | "Liver disease affects metronidazole and other antibiotic metabolism — requires physician evaluation before prescribing"                         |
| kidney_disease         | Kidney disease                             | "Kidney disease affects antibiotic dosing and requires physician evaluation before prescribing"                                                  |

The header comment lists "dysuria" as a yellow flag, but the code treats burning-only as RED, and there is no dysuria yellow flag.

**YELLOW** (l.823-856; "physician queue"; the visit proceeds to payment; stored only in `data-flags`; the patient sees nothing):

- **breastfeeding:** "Metronidazole is generally compatible with breastfeeding at standard doses. Clindamycin is also acceptable. Advise patient to discuss with their pediatrician if concerned"
- **recurrent_bv** (prior = recurrent): "Recurrent BV may benefit from extended course or suppressive therapy (boric acid or extended metronidazole). Review history carefully"
- **different_from_prior_bv:** "Symptoms that feel different from prior BV may need closer review before prescribing"
- **thick_discharge:** "Thick clumpy discharge is more consistent with yeast infection than BV. Consider whether BV diagnosis is confirmed before prescribing"
- **diabetes:** "Diabetic patients have higher risk for recurrent vaginal infections. Standard BV treatment is appropriate; consider follow-up"
- **long_duration** (over 7 days): "Prolonged symptoms may indicate recurrent infection or inadequate prior treatment. Review history before prescribing"
- **risk_factors** (any): "Risk factors noted. May inform treatment duration or follow-up recommendation"
- **allergies_present:** "Review allergy list before finalizing treatment. Affected medications have been greyed out in patient selection"

#### Medication selection (Step 14, "choose" path)

**Oral antibiotics** (single-select; header "Select one oral antibiotic. You may instead choose a topical treatment below, or select one of each."):

| Display                        | Sig (stored)                                                                                | Badge       |
| ------------------------------ | ------------------------------------------------------------------------------------------- | ----------- |
| Metronidazole 500mg            | "Take 1 tablet by mouth twice a day for 7 days"                                             | First-line  |
| Clindamycin 300mg              | "Take 1 capsule by mouth twice a day for 7 days"                                            | Second-line |
| Tinidazole 500mg               | "Take 2 tablets by mouth once a day for 5 days"                                             | Second-line |
| Secnidazole (Solosec) 2g       | "Take 1 packet by mouth once as a single dose (sprinkle on applesauce, yogurt, or pudding)" | Single dose |
| Metronidazole 500mg/5mL liquid | "Take 5mL by mouth twice a day for 7 days"                                                  | Liquid      |
| Clindamycin 75mg/5mL liquid    | "Take 20mL by mouth twice a day for 7 days"                                                 | Liquid      |

**Topical** (single-select, toggles; "You may choose topical therapy alone or together with an oral antibiotic above."):

| Display                         | Sig (stored)                                                   | Badge                                                      |
| ------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------- |
| Metronidazole 0.75% vaginal gel | "Apply 1 full applicator (5g) vaginally at bedtime for 5 days" | First-line topical                                         |
| Clindamycin 2% vaginal cream    | "Apply 1 full applicator (5g) vaginally at bedtime for 7 days" | Second-line topical; "may weaken latex condoms during use" |

**Optional add-on** (checkbox), "Yeast Infection Prevention — optional": "Fluconazole 150mg", "1 tablet by mouth once (single dose)".

There is **no qty and no refills** on any BV medication.

**Graying logic** (`updateMedicationDisabling`, l.1117-1170):

- **Allergy:** a treatment-allergy checkbox, or free-text matching `metronidazole|flagyl`, `clindamycin`, `tinidazole`, `secnidazole|solosec` or `fluconazole|diflucan`, greys the matching cards. This covers both oral forms; a metronidazole allergy also greys the metronidazole gel and a clindamycin allergy the cream.
- **Breastfeeding** greys oral **clindamycin, tinidazole and secnidazole**. Metronidazole and both topicals stay available.
- The greyed badge text is "Unavailable". There is no per-card explanatory tooltip.
- **Current medications do not affect graying.**

**Inconsistencies in the graying logic:**

- The breastfeeding yellow note says "Clindamycin is also acceptable", yet oral clindamycin is greyed for breastfeeding.
- Choosing an oral antibiotic (`selectAbx`) removes the `abx-sel` class from **all** `.abx-card`s, including the topical cards. The topical selection then looks cleared, but `selectedTopical` is still set, so the UI and the stored state disagree (l.1068).

**Submit rule:** consents c1-c5 are all required. If the patient chooses, at least one oral or topical medication is required; fluconazole alone is not enough.

#### Referral / ineligible text

**Redirect page (l.547-555):**

- Heading: "Your visit requires in-person evaluation"
- Body: "Based on the clinical details you provided, we are unable to safely manage this condition through telemedicine at this time. This decision is made to protect your health and safety."
- Then: "**Your payment has not been processed.** You owe nothing for this visit."
- Cards: CityMD Urgent Care ("Search results based on your location"), AFC Urgent Care ("Find a location near you"), Your Primary Care Physician ("Contact your regular provider for a same-day appointment").
- Button: "Return to conditions".

#### Pricing / ID / photos / states / age / consents

- **Pricing:** $39.99, "You will only be charged $39.99 if your physician approves your prescription." and "If declined for any reason, no charge will be made." Card: name, number (15+ digits), MM / YY, CVC. "Ecura Health does not store your card number" sits beside "Your card will be saved securely", a potential contradiction.
- **ID:** government photo ID document upload only, with the note "Federal telemedicine law requires identity verification before a prescription can be issued." No selfie.
- **Photo upload of the condition:** not present.
- **States and age:** the 15 blocked states above; 18+ only, by self-attestation and the ID DOB.
- **Consents (l.529-533):**
  1. "I confirm my answers are accurate and complete."
  2. "I understand this is not for emergency care. If I have a medical emergency I will call 911 or go to the nearest emergency room."
  3. "I confirm that this treatment is for the individual listed in this chart and that they are 18 years of age or older."
  4. "I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings."
  5. "I understand my clinician may adjust my treatment based on my medical history, allergies, and questionnaire responses."

#### Recurrence limits

There is no numeric cap. "Recurrent BV" is a yellow flag only.

#### Messaging

There is no messaging UI. The summary says "Track your visit, view your prescription, and message your physician" (l.700).

#### Turnaround / status names

- **After triage:** the fulfillment header reads "Your visit has been accepted".
- **Summary:**
  - Heading "Visit Submitted Successfully". Body: "Your physician will review your information and respond within 2 hours."
  - Rows: "Physician review: Within 2 hours", "Notification: SMS when decision is made", "Charge: $39.99 on approval only".
  - Closing line: "A board-certified physician will review your visit within 2 hours — no waiting rooms, no runaround, just real care."
- **Progress labels:** "Almost there", "Submitted", "Visit complete" (the redirect page). No formal status enum.

#### Notable / inconsistent

- **The redirect claims "Your payment has not been processed".** RED fires before any card is entered, so the claim is moot, and the copy implies a payment step that never happened.
- **"Your visit has been accepted" shows before any physician review.** It only means the visit passed the client-side triage.
- **The pregnancy hard-stop markup is dead.** Pregnancy is deferred to a silent RED at the end, so a pregnant patient answers all 14 steps before being declined.
- **The header comment does not match the code.** It says "dysuria" is yellow and lists only 4 red flags; the code has 15 red flags.
- **Step comments in the JS are off by one** ("STEP 6: SYMPTOMS" for Step 7, and so on).
- **The allergy card subtitle doesn't fit the allergy card.** It reads "Please read and check each statement before submitting.", copied from the consent card.
- **The Step 14 header card mixes copy.** It wraps the "Treatment preference" review-card header around the step header.
- **Pharmacy results and login are hardcoded demo data.**
- **The ID DOB age calculation** uses `new Date(dob)`, which is parsed as UTC, so the result can be off by a day around the 18th birthday.

---

### ecura-yeast-questionnaire.html

#### Purpose / screens and navigation

- **Title and screens:** title "Yeast Infection Visit — Ecura Health". Screens run Login, Steps 1–14, then redirect, fulfillment, summary.
- **Links:** logo goes to `ecura-slate.html`; hard stops go to `ecura-conditions-v2.html`. **The summary has no portal link, no print button and no "When to Seek Care" section** (l.556-589), unlike BV and UTI.
- **Header comment (l.592-600):**
  - RED: "pregnant/possibly/ttc, pelvic pain, fever, green discharge, STI concern, none-of-symptoms, 4+ yeast infections/yr, liver disease, HIV, immunosuppressed, kidney disease".
  - YELLOW: "burning only, BV-like discharge, first-time/unsure, diabetes, antibiotics, breastfeeding". The code adds 3 more yellow flags (see below).

#### Question order

1. **Step 1, state:** same as BV. Stop copy ends "...or visit an urgent care clinic." (l.94).
2. **Step 2, age:** same as BV.
3. **Step 3, sex (l.132):** helper text "Vaginal yeast infection treatment on this platform is intended for patients assigned female at birth." Female reveals the same 5-option pregnancy sub-question as BV (l.148-156). Male triggers a hard stop.
4. **Step 4 (l.176):** "Are your current symptoms similar to a previous yeast infection?"
   - "Yes — this feels like the same symptoms as before"
   - "No — this is my first time"
   - "I am not sure"
5. **Step 5, STI (l.193):** "Do you have concerns about a sexually transmitted infection?" Yes / No.
6. **Step 6, symptoms (l.209):** "Which symptoms are you experiencing?" Multi-select:
   - Thick, white, cottage cheese-like discharge
   - Vaginal itching
   - Burning with urination
   - Vaginal soreness or redness
   - Vulvar swelling
   - None of the above
7. **Step 7 (l.229):** "Do you have any of the following symptoms?" Helper: "These symptoms help us determine if a different condition may be present." Multi-select:
   - Thin, gray, or watery discharge with a fishy odor
   - Lower abdominal or pelvic pain
   - Fever or chills
   - Green or yellow discharge
   - None of the above
8. **Step 8, duration (l.248):** "How long have you had symptoms?" Options: Less than 3 days / 3 to 7 days / More than 7 days / Not sure.
9. **Step 9, recurrence (l.266):** "How many yeast infections have you had in the past 12 months?" Options: "This is my first" / "1 to 3" / "4 or more".
10. **Step 10, conditions (l.283):** Diabetes / Liver disease / HIV / AIDS / Immunosuppression or taking immunosuppressive medications / Kidney disease / None of the above.
11. **Step 11 (l.303):** "Are you currently taking antibiotics?"
    - "Yes — I am currently taking antibiotics"
    - "No — I am not taking antibiotics"
12. **Step 12, allergies (l.319):** "Are you allergic to any of the following yeast infection treatment options?" Fluconazole (Diflucan) / Miconazole (Monistat) / Clotrimazole (Gyne-Lotrimin) / Terconazole (Terazol). Plus a free-text tag input ("Type each allergy and press Enter.") and "No known drug allergies".
13. **Step 13, current medications (l.359):** tag input plus "No current medications".
14. **Step 14, "Treatment preference and consent" (l.391):**
    - "**My clinician will choose the best option for me**"
    - "**I would like to choose from recommended options**"
    - Then medication cards and 5 consents. The button is "Submit Form →".

#### Hard stops

- **State:** same as BV, with copy "Ecura Health does not currently offer asynchronous telemedicine services in <State>. Please contact your primary care provider or visit an urgent care clinic."
- **Age:** same as BV.
- **Male (l.139-145):** title "Service not applicable". "This visit is intended for vaginal yeast infection symptoms in patients assigned female at birth. Please seek in-person evaluation for appropriate care."
- **Pregnancy box (l.157-164):** same copy as BV and the same dead markup (never shown).
- **No safe medication (l.441-445):** "**No safe medication option available.** Based on your responses, there are no medications that can be safely prescribed through this visit. Please seek an in-person evaluation at a local urgent care or contact your primary care physician." Link: "Return home".
  - It triggers when all 4 antifungal keys are allergic, or all cards are greyed (l.936-975).
  - It clears the preference and disables **all** Step 14 buttons, including Back.
  - It applies even when "clinician will choose" is selected.
- **ID DOB under 18:** same as BV.

#### Red flags and yellow flags

**RED** (l.650-695; generic redirect; the patient sees nothing specific):

- **no_symptoms:** "Symptoms are not consistent with a vaginal yeast infection. An in-person evaluation is recommended"
- **pelvic_pain:** "Pelvic pain may indicate pelvic inflammatory disease or another condition requiring in-person evaluation"
- **fever:** "Fever or chills may indicate a more serious pelvic infection requiring in-person evaluation and treatment"
- **green_discharge** (green or yellow): "Green or yellow discharge is not typical for yeast infection and may indicate an STI or other infection requiring testing"
- **sti_concern:** "Symptoms or concern for a sexually transmitted infection require testing and in-person evaluation before treatment"
- **recurrent_4plus** (Step 9 = "4 or more"): label "4 or more yeast infections in the past 12 months". Reason: "Recurrent yeast infections (4+ per year) require in-person evaluation to identify underlying causes and consider suppressive therapy"
- **liver_disease:** "Fluconazole is contraindicated in liver disease. Alternative treatments require in-person evaluation"
- **hiv_aids:** "HIV/AIDS requires specialized management. Yeast infection treatment may require in-person evaluation"
- **immunosuppressed:** "Immunosuppression affects treatment response and may require broader evaluation"
- **kidney_disease:** "Kidney disease affects antifungal dosing and requires physician evaluation before prescribing"
- **pregnant_or_ttc:** "Yeast infection during pregnancy or while trying to conceive requires in-person obstetric evaluation before treatment"

**YELLOW** (l.698-738; stored in `data-flags` only):

- **burning_only:** "Burning with urination alone may indicate UTI rather than yeast infection. Consider whether diagnosis is confirmed before prescribing"
- **bv_like_discharge:** "Thin gray or watery discharge with fishy odor is more consistent with bacterial vaginosis. Review diagnosis before prescribing yeast treatment"
- **first_time_or_unsure:** "First-time yeast infection symptoms should ideally be confirmed with examination. Consider whether diagnosis is appropriate before prescribing"
- **symptoms_over_7_days** (over 7 days or not sure): "Persistent or unclear symptom duration may require further evaluation before treatment"
- **diabetes:** "Diabetes increases risk of recurrent yeast infections. Standard treatment appropriate; consider follow-up and glucose optimization"
- **antibiotics:** "Antibiotic use can cause yeast overgrowth. Standard antifungal treatment appropriate; consider fluconazole to co-prescribe with ongoing antibiotic course"
- **breastfeeding:** "Vaginal antifungals are preferred during breastfeeding. Oral fluconazole is generally considered compatible with breastfeeding at standard doses but review before prescribing"
- **allergies_present:** "Review allergy list before finalizing treatment. Affected medications are greyed out in patient selection"
- **medications_present:** "Review medication list for interactions. Pay attention to warfarin (fluconazole interaction) and immunosuppressants"

#### Medication selection

The patient can select **one oral and one vaginal** medication together (separate single-select groups).

| Display                         | Sig / qty / refills (stored)                                                                 | Badge           |
| ------------------------------- | -------------------------------------------------------------------------------------------- | --------------- |
| Fluconazole 150mg (single dose) | "Take 1 tablet by mouth as a single dose. 1 tablet. 0 refills."                              | First-line      |
| Fluconazole 150mg (2-dose)      | "Take 1 tablet by mouth on day 1, then another tablet 72 hours later. 2 tablets. 0 refills." | Moderate-severe |
| Miconazole 2% vaginal cream     | "Insert 1 full applicator (5g) vaginally at bedtime for 7 days. 1 kit. 0 refills."           | Vaginal         |
| Clotrimazole 1% vaginal cream   | "Insert 1 full applicator (5g) vaginally at bedtime for 7 days. 1 kit. 0 refills."           | Vaginal         |
| Terconazole 0.4% vaginal cream  | "Insert 1 full applicator (5g) vaginally at bedtime for 7 days. 1 kit. 0 refills."           | Vaginal — Rx    |

- **Graying:** allergy only, by checkbox or a free-text match on `fluconazole|diflucan`, `miconazole|monistat`, `clotrimazole|gyne.lotrimin` or `terconazole|terazol` (l.904-934). The greyed badge text is "Allergy on file".
- **No graying for:**
  - Breastfeeding. The yellow note says vaginal antifungals are preferred, but nothing is greyed.
  - Pregnancy (handled by RED instead).
  - Warfarin or other current medications (yellow note only).

#### Referral / ineligible text

The redirect page matches BV, including "**Your payment has not been processed.** You owe nothing for this visit." The only change is the primary care card: "Contact your regular provider for evaluation".

#### Pricing / ID / photos / states / age / consents

- **Pricing, ID and states:** identical to BV ($39.99 on approval; photo ID upload only; no selfie; same 15 blocked states).
- **Consents (l.450-454):** the same 5 statements as BV.
- **Photo upload of the condition:** not present.

#### Recurrence limits

**4 or more yeast infections in the past 12 months triggers a RED** (auto-decline at submit; the patient sees only the generic redirect). 1 to 3 is allowed.

#### Messaging

Not present. The summary has no portal link at all.

#### Turnaround / status names

- Fulfillment: "Your visit has been accepted".
- Summary: "Visit Submitted Successfully", "Your physician will review your information and respond within 2 hours."
- Same "What Happens Next" rows as BV.
- "What to Expect": "Symptoms usually begin improving within 1 to 2 days of starting treatment" and related tips.

#### Notable / inconsistent

- **Step 4's answers don't fit its question.** It asks about similarity to a previous infection, but the answers mix in "first time". Step 9 asks about recurrence separately; "This is my first" there does not cross-check Step 4.
- **Option-group IDs are reused confusingly** (`opts6` on Step 4, `opts7` on Step 9, `opts9` on Step 11, `opts12` on Step 14). Function names are also misnumbered (`chkStep13` is used for Step 14, `chkStep12` for Step 13).
- **The no-safe-medication lock disables every Step 14 button.** That includes the preference options and Back, so the patient cannot go back to fix the allergy answers.
- **The ID DOB check here** uses `new Date(dob+'T00:00:00')` (local time), unlike BV and UTI (UTC parse). Same feature, different implementation.
- **The summary omits the portal link, print button and "When to seek care"** that BV and UTI have.
- **Suggestion lists are hardcoded.** The medication suggestion click does not clear the medication input (l.1063; only the allergy input is cleared).

---

### ecura-uti-questionnaire.html

#### Purpose / screens and navigation

- **Title and screens:** title "UTI Visit — Ecura Health". Screens run Login, **Steps 1–11**, then redirect, fulfillment, summary.
- **Links:** logo goes to `ecura-slate.html`; stops go to `ecura-conditions-v2.html` ("Return to home menu" on the no-medication warning); the summary links to `ecura-patient-portal.html` (l.678).
- **Header comment:** "UTI QUESTIONNAIRE (Step 12 restructure + fixes)" (l.686).

#### Question order

1. **Step 1, state (l.88):** same 50-state list. Stop copy: title "Service not available in your state", "Ecura Health is not currently available in <State>. Please contact your primary care provider or visit an urgent care clinic."
2. **Step 2, age (l.125):** same question. Stop copy: "...Please see your pediatrician or primary care physician for treatment."
3. **Step 3, sex (l.153):** helper text "This determines which treatment protocols apply to your visit."
   - Male triggers a hard stop.
   - Female reveals the 5-option pregnancy sub-question (l.170-178), with helper text "Pregnancy, breastfeeding, and trying to become pregnant affect which treatments are safe for you."
4. **Step 4 (l.201):** "Have you been diagnosed with a UTI before?"
   - "Yes — I have had a UTI diagnosed before"
   - "No — this is my first suspected UTI"
   - "Not sure"
5. **Step 5 (l.221):** "Which symptoms are you experiencing right now?" ("At least one is required.") Multi-select:
   - Burning or pain when urinating
   - Urge to urinate frequently
   - Sudden strong urge to urinate
   - Feeling that bladder does not fully empty
   - Cloudy or foul smelling urine
   - Pelvic or lower abdominal pressure
   - Pink, red, or brown urine (blood in urine)
   - None of the above
6. **Step 6 (l.248):** "Are you experiencing any of the following?" Multi-select:
   - Fever (temperature above 100.4°F / 38°C)
   - Chills or shaking
   - Back pain, flank pain, or pain below the ribs
   - Nausea or vomiting
   - None of the above
7. **Step 7 (l.270):** "When did your symptoms start?" Same 4 options as BV.
8. **Step 8 (l.291):** "Do any of the following apply to you?" Multi-select:
   - Diabetes
   - Kidney disease or kidney transplant
   - Immunosuppression or chemotherapy
   - Recurrent UTIs (3+ per year)
   - Urinary tract abnormality or stent
   - Urinary catheter in place
   - Recent hospitalization (past 30 days)
   - Recent antibiotic use (past 3 months)
   - None of the above apply to me
9. **Step 9, allergies (l.317):** "Are you allergic to any of the treatment options listed below?" Nitrofurantoin / Macrobid; Bactrim / Trimethoprim Sulfamethoxazole; Cephalexin / Keflex; Amoxicillin / Augmentin; Cefdinir; Fosfomycin; Pyridium / Phenazopyridine; Fluconazole. Plus a free-text tag input and "No known drug allergies".
10. **Step 10, medication history (l.367):**
    - "In the last six months, have you taken any of these antibiotics?" Nitrofurantoin / Macrobid; Bactrim / Trimethoprim Sulfamethoxazole; Cephalexin / Keflex; Amoxicillin Clavulanate / Augmentin; Cefdinir; Fosfomycin; None of the above.
    - "What medications are you currently taking?" Tag input plus "No current medications".
    - Both parts are required.
11. **Step 11, treatment preference (l.414):** "Would you like to select a preferred medication?" Same two options as BV. Then medication cards, 4 consents and "Submit Form →".

#### Hard stops

- **State, age and male** are inline. Male copy (l.162-163): title "In person evaluation required". "UTI treatment through this questionnaire is only available for biological females. UTI symptoms in biological males require in person evaluation and usually urine testing."
- **The pregnancy box (l.179-186)** is dead markup, as in BV and Yeast.
- **No safe medication (l.509-513):** title "No safe medication option available". "Due to your responses, there are no medications that can be safely prescribed through this visit. Please seek in-person care or contact your primary care physician." Button: "Return to home menu".
  - It triggers when every oral antibiotic card is greyed; add-ons are ignored.
  - `setNoMedicationLock` disables every button and input in Step 11, including Back, except inside the warning (l.1126-1166).
- **ID DOB under 18:** same as BV.

#### Red flags and yellow flags

**RED** (l.736-756):

- **sex_male:** "UTIs in biological males require in-person evaluation and urine culture". Unreachable, because Continue is disabled for Male.
- **pregnant:** "UTI symptoms during pregnancy require in-person evaluation and urine testing"
- **possibly_pregnant:** "Possible pregnancy requires in-person evaluation before UTI treatment"
- **trying_to_conceive:** "Patients trying to become pregnant should receive in-person evaluation before UTI treatment"
- **severe_symptom** (any Step 6 item other than None): "Fever, chills, back/flank pain, or vomiting may indicate a kidney infection requiring urgent in-person care"
- **catheter:** "Catheter-associated UTIs require in-person evaluation and specialized management"

**YELLOW** (l.758-783; `data-flags` only):

- **kidney_disease:** "Avoid nitrofurantoin if CrCl <30. Review renal function before prescribing"
- **recurrent_uti:** "Consider prior culture history. Standard empiric treatment appropriate for this episode"
- **immunosuppressed:** "May require longer course or broader coverage. Consider urine culture before prescribing"
- **recent_antibiotics:** "Increased resistance risk. Avoid same antibiotic class if possible"
- **long_duration:** "May indicate resistant organism or non-infectious etiology. Consider urine culture"
- **diabetes:** "Higher risk for complicated UTI. Standard treatment appropriate; monitor clinical response"
- **urinary_abnormality:** "Structural abnormalities can harbor resistant organisms. Review history carefully"
- **recent_hospitalization:** "Hospital-acquired organisms may be more resistant. Consider culture-directed therapy"

**Not flagged at all:**

- Step 5 "None of the above". There is no no-symptoms red flag, so a patient with no UTI symptoms passes GREEN.
- Blood in urine.
- Pelvic pressure.
- The 6-month antibiotic history and current medications. Both are collected but unused by triage and graying.

**Patient-facing extra on the redirect page (l.543):** "For urgent symptoms such as fever, chills, or back pain, please visit an emergency room or call 911."

#### Medication selection

**Oral antibiotics** (single-select; "Select one antibiotic. Additional therapy options are available below."):

| Display                             | Sig (stored)                                     | Badge       |
| ----------------------------------- | ------------------------------------------------ | ----------- |
| Macrobid 100mg (nitrofurantoin)     | "Take 1 capsule by mouth twice a day for 5 days" | First-line  |
| Bactrim DS 800mg/160mg              | "Take 1 tablet by mouth twice a day for 3 days"  | First-line  |
| Cephalexin 500mg                    | "Take 1 capsule by mouth twice a day for 5 days" | Oral        |
| Fosfomycin 3g                       | "Take 1 packet by mouth once (single dose)"      | Single dose |
| Amoxicillin-Clavulanate 500mg/125mg | "Take 1 tablet by mouth twice a day for 7 days"  | Oral        |
| Cefdinir 300mg                      | "Take 1 capsule by mouth twice a day for 7 days" | Oral        |
| Macrobid 25mg/5ml liquid            | "Take 20ml by mouth twice a day for 5 days"      | Liquid      |
| Bactrim 200mg-40mg/5ml liquid       | "Take 20ml by mouth twice a day for 3 days"      | Liquid      |
| Cefdinir 250mg/5ml liquid           | "Take 6ml by mouth twice a day for 7 days"       | Liquid      |

**Additional therapy** (optional checkboxes; "These are not antibiotics. They can be added alongside your antibiotic for symptom relief or prevention. Both are optional."):

- Pyridium 200mg, "1 tablet three times daily for 2 days as needed for urinary pain". Copy: "causes orange or red urine — this is expected and harmless".
- Fluconazole 150mg, "1 tablet by mouth once (single dose)".

There is **no qty and no refills** on any UTI medication.

**Graying** (l.1047-1124):

- **Allergy:**
  - A checkbox, or free-text regex: `nitrofurantoin|macrobid`, `bactrim|trimethoprim|sulfamethoxazole|sulfa`, `cephalexin|keflex`, `augmentin|amoxicillin.clavulanate|amoxicillin`, `cefdinir`, `fosfomycin`, `pyridium|phenazopyridine`, `fluconazole`.
  - **Gap:** free-text "Penicillin" does **not** grey Augmentin.
- **Cephalosporin class rule:** an allergy to cephalexin or cefdinir, or free text containing "cephalosporin", greys both cephalexin and cefdinir.
- **Breastfeeding** greys **nitrofurantoin, Bactrim, fosfomycin and Pyridium**, leaving cephalexin, Augmentin, cefdinir and fluconazole.
- **Hover-tooltip explanations** (`title` attribute only):
  - "Not available while breastfeeding"
  - "Not available due to cephalosporin allergy"
  - "Not available based on allergy responses"
- The visible badge is "Allergy on file", even when the card is greyed for breastfeeding. **The visible text is misleading.**

**Submit rule:** all 4 consents are required. "Choose" requires an oral antibiotic; add-ons alone are not enough.

#### Referral / ineligible text

**Redirect page (l.535-545):**

- Same heading and body as BV, **without** the "Your payment has not been processed" line (l.537 is blank).
- Adds the ER/911 line quoted above.
- Primary care card: "Contact your regular provider for a same-day appointment".

#### Pricing / ID / photos / states / age / consents

- **Pricing, ID and states:** same as BV ($39.99 on approval; ID document only; no selfie; same 15 blocked states).
- **Consents (l.518-521), different from BV and Yeast:**
  1. "I consent to receive telemedicine services from Ecura Health and understand this is an asynchronous visit reviewed by a physician within 2 hours."
  2. "I confirm I am 18 years of age or older and the information I have provided is accurate and complete."
  3. "I have read and agree to the Ecura Health HIPAA Privacy Notice." (no link)
  4. "I consent to receive SMS notifications about my visit status."
- **Photo upload of the condition:** not present.

#### Recurrence limits

There is **no cap.** "Recurrent UTIs (3+ per year)" is a yellow flag only. The summary tip says "If you have 3 or more UTIs per year, discuss prophylactic options with your physician".

#### Messaging

There is no messaging UI. The summary says "Track your visit, view your prescription, and message your physician" (l.679).

#### Turnaround / status names

- Same 2-hour and SMS copy as BV, plus consent 1 states "reviewed by a physician within 2 hours".
- Summary heading "End of Visit Summary — Urinary Tract Infection". Body: "...select the most appropriate antibiotic based on your history, allergies, and breastfeeding status."
- "When to Seek Immediate Care":
  - "Fever, chills, or back or flank pain — may indicate kidney infection"
  - "Symptoms worsening or not improving after 2–3 days of antibiotics"
  - "Rash, facial swelling, or difficulty breathing after starting antibiotics — call 911"

#### Notable / inconsistent

- **No-symptoms bug:** the "None of the above" symptom answer is not a red flag, so the visit can be approved with zero UTI symptoms. BV and Yeast both red-flag this case.
- **The sex_male red flag is dead code,** because the Male answer is already hard-stopped.
- **Recent-antibiotic data is unused.** The 6-month history is captured, but there is no logic to "avoid same antibiotic class", even though the yellow note says to.
- **The breastfeeding badge is wrong.** Greyed cards say "Allergy on file"; the real reason appears only in the tooltip.
- **A display bug on the summary.** `'Ὀ9 Oral Antibiotic Selected'` (l.1313) is an invalid 5-hex escape. It renders as "ቈ9 Oral Antibiotic Selected", not the syringe emoji.
- **The selection confirmation sits outside the medication cards.** When "Let my physician choose" is picked, it shows "Selected: Physician will decide".
- **The no-medication lock disables Back,** so the patient cannot return to correct allergies. Same issue as Yeast.
- **Leftover variables:** `selectedMed` and `selectedMedInfo` are set but never used for submission; `allergies[]` is unused.
- **Shared demo data:** the same New Haven, CT pharmacy results and login stub as the other files.


---

## Prototype digest — part 3 (ED, HTN, HLD, Thyroid, Intake placeholder)

Source: client HTML prototypes (CSS/base64 stripped), read as text only. Line numbers are approximate and refer to the stripped files in `html-nocss/`.

Messaging (applies to all 5 files): **no messaging UI in any of these files.** The only reference is the summary-page caption under the portal link: "Track your visit, view your prescription, and message your physician" (ED ~L599) / "Track your visit status, view your prescription, and message your physician" (HTN ~L545, HLD ~L665, Thyroid ~L732). Nothing on free text vs structured, message windows, 7-day windows or thread lock.

---

### ecura-ed-questionnaire.html

#### Purpose / screens and navigation

- Title "ED Visit — Ecura Health"; nav tag "Erectile Dysfunction Visit" (L6, L22). A **new-visit** questionnaire (not a refill) with a triage engine, medication selection, and a combined ID + pharmacy + payment step.
- Screens: Login → Steps 1–12 → triage overlay ("Analyzing your responses", "This takes just a moment", L12-16, timeout 1800 ms L1075-1080) → either `step-redirect` (safety redirect) or `step-fulfill` (ID + pharmacy + payment) → `step-summary`.
- Links: logo and all "Return to conditions" / "Cancel visit" go to `ecura-conditions-v2.html` (L19, 95, 119, 145, 431-432, 465); summary links to `ecura-patient-portal.html` (L598). External urgent-care links: citymd.com, afcurgentcare.com (L461-462).
- Login: "Continue with Google", "Continue with Apple", email/password, "Forgot password?" (dead link), "Create a free account". All buttons just call `goTo(1)` (no auth) (L39-57).
- Login eligibility notice: "ED treatment on this platform is available to **men ages 30 to 65**. By creating an account, you confirm that you meet this requirement." (L37). Footer: "HIPAA compliant · 256 bit encryption · For men ages 30 to 65 only" (L60).
- Phase: **not labeled** in this file.

#### Question order

1. **Step 1** "What state are you currently in?" — help: "Ecura Health is not available in all states for ED medication prescribing." Dropdown of 50 states (no DC) (L71-89). Blocked state → hard stop (see below).
2. **Step 2** "Are you between the ages of 30 and 65?" — help: "ED treatment on this platform is available to men ages 30 to 65. Patients outside this range require in-person evaluation." Options: "Yes, I am between 30 and 65 years of age" / "No, I am outside this age range" (No → hard stop) (L108-121).
3. **Step 3** "What was your biological sex assigned at birth?" — Male / Female (Female → hard stop) (L135-147).
4. **Step 4** "What is your usual systolic blood pressure?" — help "Choose the top number from your most recent blood pressure reading." Options: "Under 140" / "140 to 179" / "180 or higher" (L161-167).
5. **Step 5** "What is your usual diastolic blood pressure?" — help "Choose the bottom number…". Options: "Under 90" / "90 to 109" / "110 or higher" (L181-187).
6. **Step 6** "Do you have any of the following cardiac history?" (Select all that apply) — "Heart attack", "Stroke", "Heart failure", "Significant arrhythmia", "Chest pain or angina with exertion", "None of the above" (None is mutually exclusive) (L201-210).
7. **Step 7** "Do any of the following apply to you?" — help "Select all that apply. Please answer accurately — your safety depends on it." Options: "I take nitrates such as nitroglycerin or isosorbide", "I take riociguat (Adempas)", "Prior sudden vision loss related to this medication class", "Penile deformity or history of priapism", "Recent fainting, severe dizziness, or unstable blood pressure", "None of the above" (L224-233).
8. **Step 8** "ED history and related symptoms" (L247-271):
   - "How often are you having difficulty getting or keeping an erection?" — Sometimes / Often / Almost always
   - "Has this been going on for at least 3 months?" — Yes / No
   - "Do you wake up with morning erections?" — Yes / No
   - "Do you have any of the following?" multi-select — "Diabetes", "High blood pressure", "Smoking", "Depression, anxiety, or major stress", "None of the above"
   - All four required (L823-828). None of these answers feed red flags except risk factors (yellow).
9. **Step 9** "How severe is your erectile dysfunction?" — "Mild — I can usually get an erection, but it is not as reliable as I want" / "Moderate — I often have trouble getting or keeping an erection firm enough for sex" / "Severe — I rarely or never get an erection firm enough for sex" (L285-290).
10. **Step 10** "Drug allergies" — "Are you allergic to any of the following ED treatment options?" multi: "Sildenafil (Viagra)", "Tadalafil (Cialis)", "Vardenafil (Levitra)", "Avanafil (Stendra)"; then "List any other drug allergies" tag input with autocomplete + "No known drug allergies" button (L304-323). Required: at least one allergy or NKDA (L886-889).
11. **Step 11** "Current medications" — "What medications are you currently taking?" "**Please answer accurately.**" Tag input with autocomplete or free entry + "No current medications" (L337-349). Required (L890-893). Free-text meds are regex-scanned for nitrates/riociguat/alpha blockers (L661-664).
12. **Step 12** "Treatment preference" + Consents (L364-449): "Would you like to choose from recommended options, or let your clinician decide the best treatment for you?" Options: "**My clinician will choose the best option for me**" / "**I would like to choose from recommended options**" (latter reveals med cards). Then 4 consents (see Consents). Button "Submit Form →".

#### Hard stops

| Trigger                                                                                                                                                                                                                  | Exact message                                                                                                                                                                                                                                                                                                                                                                                                   | What happens                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| State in BLOCKED list (L631-633): Alaska, Arizona, Arkansas, Delaware, Indiana, Kansas, Kentucky, Minnesota, Mississippi, New Mexico, New York, Rhode Island, **South Carolina**, Tennessee, Vermont, West Virginia (16) | Title "Not available in your state"; "Ecura Health does not currently offer ED medication prescribing in <State>. Please contact your primary care provider for evaluation and treatment." (L93-94, verified against source) | Continue disabled; button "Return to conditions" → ecura-conditions-v2.html. Patient can re-pick another state.                                          |
| Age "No" (Step 2)                                                                                                                                                                                                        | Title "Age range not eligible"; "ED treatment on this platform is only available to men ages 30 to 65. Patients outside this age range require in-person evaluation with a urologist or primary care physician." (L117-118)                                                                                                                                                                                     | Continue disabled; "Return to conditions".                                                                                                               |
| Sex = Female (Step 3)                                                                                                                                                                                                    | Title "Service not applicable"; "This ED visit is intended for male patients. Please seek appropriate care from your primary care physician or gynecologist." (L143-144)                                                                                                                                                                                                                                        | Continue disabled; "Return to conditions".                                                                                                               |
| DOB at fulfillment outside 30–65 (L1101-1112)                                                                                                                                                                            | "⚠️ ED treatment on this platform is only available for men ages 30 to 65. You are unable to proceed." (L490)                                                                                                                                                                                                                                                                                                   | "Complete visit" stays disabled (L1147).                                                                                                                 |
| No safe medication (all 4 cards disabled — nitrates/riociguat or PDE5-class/sildenafil+tadalafil allergies) (L984-996)                                                                                                   | "**No safe medication option available** Due to your responses, there are no erectile dysfunction medications that can be safely prescribed through this visit. Please seek in-person care or contact your primary care physician." Buttons "Cancel visit" / "Return to conditions" (L427-434)                                                                                                                  | Submit disabled (L1039), **Back button disabled** (L986-987), warning shown even if "clinician will choose" is picked (L367). Visit cannot be submitted. |

Exact state-stop copy (L93-94), verified: title "Not available in your state"; body "Ecura Health does not currently offer ED medication prescribing in <State>. Please contact your primary care provider for evaluation and treatment."

#### Red flags and yellow flags

Header comment (L606-612): "Hard stops (inline): state, age 30 to 65, sex not applicable to this visit / Red flags: continue through questionnaire, then reject after submission and send referral workflow / No safe medication: block submission if all formulary options are unavailable from allergy logic / Yellow flags: continue through questionnaire and flag for clinician review".

**Red flags** (`RED_FLAGS`, L667-703) — evaluated only at submit (`triageEvaluate`, L1082-1089); first match wins; patient is sent to `step-redirect`. Patient never sees the label/reason; label/reason are internal only (not stored anywhere in DOM).

| key                   | trigger                                                    | label                                                         | reason (internal)                                                                                                              |
| --------------------- | ---------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| sbp_high              | SBP "180 or higher"                                        | Systolic blood pressure 180 or higher                         | A systolic BP of 180 or higher may make ED medication unsafe. In-person cardiovascular evaluation required before prescribing  |
| dbp_high              | DBP "110 or higher"                                        | Diastolic blood pressure 110 or higher                        | A diastolic BP of 110 or higher may make ED medication unsafe. In-person cardiovascular evaluation required before prescribing |
| cardiac_history       | any of heart attack/stroke/heart failure/arrhythmia/angina | Significant cardiac history reported                          | PDE5 inhibitors are contraindicated or require careful in-person cardiovascular evaluation in patients with this history       |
| nitrates_or_riociguat | Step 7 nitrates/riociguat OR med list regex                | Nitrates or riociguat reported                                | Nitrates and riociguat are absolute contraindications with PDE5 inhibitors. ED medication cannot be prescribed safely          |
| vision_loss           | Step 7 vision loss                                         | Prior sudden vision loss from this medication class           | Non-arteritic AION associated with PDE5 inhibitors is a contraindication to continued use                                      |
| deformity_priapism    | Step 7 deformity                                           | Penile deformity or history of priapism                       | PDE5 inhibitors are relatively contraindicated with penile deformity (Peyronie's disease) or history of priapism               |
| syncope               | Step 7 syncope                                             | Recent fainting, severe dizziness, or unstable blood pressure | Hemodynamic instability contraindicates vasodilatory therapy. In-person evaluation required                                    |
| severity_severe       | Step 9 "Severe"                                            | Severe erectile dysfunction reported                          | Severe ED may indicate significant vascular or neurologic pathology requiring in-person urologic evaluation before treatment   |

Note: nitrates/riociguat practically never reach the red-flag path — they disable all med cards first, so the "No safe medication" block prevents submission (L958, L984).

**Red-flag patient screen** (`step-redirect`, L454-467): "Your visit requires in-person evaluation" / "Based on the clinical details you provided, we are unable to safely manage this condition through telemedicine at this time. This decision is made to protect your health and safety. **Your payment has not been processed.** You owe nothing for this visit." + "Recommended care near you": CityMD Urgent Care, AFC Urgent Care, "Your Primary Care Physician — Contact your regular provider for evaluation". Button "← Return to conditions". This is an **immediate referral at submit** (client-side), not a "visit under review" state; no clinician involved.

**Yellow flags** (`YELLOW_FLAGS`, L706-733) — patient sees nothing; keys written to `body[data-triage="yellow"]` and `body[data-flags]` JSON (L1090-1098), then proceeds to fulfillment.

| key                 | trigger                                                                                                | label                                                              | note                                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| sbp_elevated        | SBP 140–179                                                                                            | Systolic blood pressure 140–179                                    | Elevated BP noted. PDE5 inhibitors generally acceptable but advise blood pressure optimization. Consider lower starting dose  |
| dbp_elevated        | DBP 90–109                                                                                             | Diastolic blood pressure 90–109                                    | Mildly elevated DBP. PDE5 inhibitors generally acceptable. Advise blood pressure management                                   |
| risk_factors        | any Step 8 risk except None                                                                            | Risk factors present (diabetes, hypertension, smoking, depression) | Risk factors may contribute to ED and affect treatment response. Consider addressing underlying conditions                    |
| allergies_present   | any allergy                                                                                            | Drug allergies on file                                             | Review allergy list before finalizing treatment. Affected medications have been noted                                         |
| alpha_blocker_med   | med regex (tamsulosin, flomax, alfuzosin, doxazosin, terazosin, prazosin, silodosin…, "alpha blocker") | Alpha blocker or similar medication listed                         | Alpha blockers may increase dizziness or low blood pressure risk with PDE5 inhibitors. Clinician review is needed             |
| medications_present | any current med                                                                                        | Current medications on file                                        | Review medication list for interactions. Pay particular attention to alpha blockers, antihypertensives, and CYP3A4 inhibitors |

#### Medication selection (Step 12, L371-425)

Header "ED Medications" — "Select one. Your physician may adjust based on your history, blood pressure, and current medications." Supply sub-text: "Choose the supply amount you prefer. Your clinician may adjust this if needed."

| Card                     | Badge      | Sig (card)                                                   | 30-day option                                                                                                                                         | 90-day option                                                      |
| ------------------------ | ---------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Sildenafil 25mg (s25)    | As needed  | 1 tablet 30 to 60 minutes before activity · max 1 per 24 hrs | 10 tablets · 2 refills — "Take 1 tablet 30 to 60 minutes before sexual activity as needed. Max 1 tablet in 24 hours. Dispense 10 tablets. 2 refills." | 30 tablets · 0 refills (same sig, Dispense 30 tablets. 0 refills.) |
| Sildenafil 50mg (s50)    | First-line | same as 25mg                                                 | 10 tablets · 2 refills                                                                                                                                | 30 tablets · 0 refills                                             |
| Tadalafil 5mg daily (t5) | Daily      | 1 tablet once daily                                          | 30 tablets · 0 refills — "Take 1 tablet by mouth once daily. Dispense 30 tablets. 0 refills."                                                         | 90 tablets · 0 refills                                             |
| Tadalafil 10mg (t10)     | As needed  | 1 tablet before activity · max 1 per 24 hrs                  | 10 tablets · 2 refills — "Take 1 tablet before sexual activity as needed. Max 1 tablet in 24 hours. Dispense 10 tablets. 2 refills."                  | 30 tablets · 0 refills                                             |

Each card has "Why choose / Common side effects / When to seek care" text (e.g. s25 L377: "best starting dose if new to treatment or wanting to minimize side effects… When to seek care: chest pain, vision or hearing changes, erection lasting more than 4 hours.").

**Graying/disabling** (`updateMedicationDisabling`, L936-999):

- All 4 cards disabled if nitrates or riociguat (Step 7 checkbox OR current-med regex `nitroglycerin|nitrostat|nitro-dur|nitrolingual|isosorbide|imdur|monoket|dinitrate|mononitrate|nitrate` / `riociguat|adempas`).
- Allergy grayMap: sildenafil → s25, s50; tadalafil → t5, t10; PDE5 class (free-text match `pde5|pde-5|phosphodiesterase|erectile dysfunction medication|ed medication|ed meds`) → all; **vardenafil and avanafil → none** (no cards for them). Free-text "other allergies" also matched by keyword (viagra/cialis etc.).
- Disabled cards show badge text "**Allergy on file**" (L376, 388, 400, 412) — this badge is shown even when the disabling reason is nitrates/riociguat (badge text is static; CSS not available to confirm visibility rules).
- No pregnancy logic (male-only visit). No separate explanatory text other than the badge and the no-safe-med warning.
- Selection confirmation: "Selected: <Med> selected. Please choose a supply option." then "<Med> · <supply> · <qty> · <refills>" (L1017, L1032). Submit requires med + supply when "choose" picked (L1039).

#### Referral / ineligible text

See hard stops and red-flag redirect above (exact text quoted). Summary "When to Seek Immediate Care" (L583-586): "Chest pain, shortness of breath, or fainting"; "An erection lasting more than 4 hours — call 911 or go to an emergency room immediately"; "Sudden vision or hearing changes"; "Worsening ED with new cardiac symptoms".

#### Pricing / payment, ID, labs, vitals, uploads, states/age, consents

- **Pricing:** $39.99, charged on approval only. "Your visit has been accepted" / "Please verify your identity, select your pharmacy, and complete payment. **You will only be charged $39.99 if your physician approves your prescription.**" (L475-476). Payment card: "Your card will be saved securely. **You will only be charged $39.99 if your physician approves your prescription.** If declined for any reason, no charge will be made." (L539); "Encrypted and processed securely. Ecura Health does not store your card number." (L546); charge note L549; summary "Charge: $39.99 on approval only" (L566). No discounts, multi-condition pricing, refill or subscription price in this file.
- Payment fields: Name on card, Card number (≥15 digits), MM / YY, CVC (≥3) — client-only validation (L1143-1146). Payment is collected **after** triage (only GREEN/YELLOW reach it).
- **ID verification:** "Federal telemedicine law requires identity verification. For ED treatment, you must be between 30 and 65 years of age." Full legal name, DOB (age 30–65 recheck), "Government-issued photo ID — Driver's license, state ID, or passport required." Upload box "Upload driver's license or passport — JPG, PNG, or PDF · Max 10MB" (L482-501). **ID upload is mandatory** here (`idUploaded` in L1147). **No selfie.**
- Pharmacy: chains CVS, Walgreens, Walmart, Rite Aid, Costco, Other (free text >3 chars); hardcoded demo results "CVS Pharmacy #1042, 123 Main St, New Haven, CT 06510" and "Walgreens, 456 Elm St, New Haven, CT 06511"; mail order Express Scripts / Optum Rx / CVS Caremark (mail order) / Amazon Pharmacy (L505-533). "Your prescription will be sent electronically and ready within a few hours of physician approval." (L508)
- Labs: not present. Vitals: BP as categorical ranges only (Steps 4–5), no numeric entry. Photo uploads: ID only.
- States/age: 16 blocked states above; men 30–65.
- **Consents** (L440-443): "I confirm my answers are accurate and complete." / "I understand this is not for emergency care. If I have a medical emergency I will call 911 or go to the nearest emergency room." / "I have reviewed the medication information provided and understand and accept the potential side effects and any applicable warnings." / "I understand my clinician may adjust my treatment based on my history, blood pressure, and questionnaire responses."

#### Messaging

Not present (only portal caption, L599).

#### Turnaround / SLA, statuses

- "Physician review within 2 hours · SMS notification on decision" (L549); summary "Your physician will review your information and respond within 2 hours." (L559); "A board-certified physician will review your visit within 2 hours." (L601).
- Status/progress labels: "Visit Submitted Successfully", "Your visit has been accepted" (pre-payment), progress "Submitted", "Visit complete" (redirect). No formal status enum.
- Summary medication text default: "Your physician will choose the best medication based on your blood pressure, cardiac history, allergies, current medications, and questionnaire responses." (L1157)

#### Notable / inconsistent

- Step counters inconsistent: Steps 1–9 HTML say "of 11" (L70-284), Steps 10–12 say "of 12"; PROG map says "of 12" (L644-655). HTML comment for step 12 says "STEP 11" (L359).
- "Your payment has not been processed" on redirect, but no payment was captured yet (payment happens after triage).
- Red flags evaluated client-side with a fake 1.8 s "Analyzing" delay; red flag → instant patient-facing referral, not clinician review. Contradicts the "visit under review" model if that is the requirement.
- Severe ED is treated as a red flag (auto-referral).
- Vardenafil/avanafil allergy options exist but have no formulary cards; selecting them only adds a yellow flag.
- "Allergy on file" badge shown for nitrate/riociguat-disabled cards too (misleading reason).
- Age is self-attested at Step 2, then re-validated from DOB at fulfillment (after the full questionnaire).
- "Clinician will choose" path still shows med cards if noSafeMed (L367).
- Login/Forgot password are non-functional; no real auth.
- Demo pharmacy data hardcoded to New Haven, CT.
- Yellow flags only stored as DOM attributes; nothing persisted.

---

### ecura-htn-questionnaire.html

#### Purpose / screens and navigation

- Title "Hypertension Refill — Ecura Health"; nav tag "HTN Refill Visit" (L6, L14). **Refill-only** visit for existing diagnosis. Logo href is `#` (no link to conditions) (L13).
- Screens: Login → Steps 1–9 → `step-pharm` → `step-summary`. **No triage engine, no payment entry screen.**
- Login: "Sign in to start your Hypertension refill visit"; notice "For patients 18+ with an existing hypertension diagnosis currently on BP medication." Buttons "Sign in and start visit", "Continue as guest / new patient", "Create one free" — all just start the visit (L30-41).
- Links: summary → `ecura-patient-portal.html` (L544). No link to `ecura-conditions-v2.html`.
- Phase: not explicitly labeled (refill visit; HLD file names refill visits "Phase 2" — see HLD).

#### Question order

1. **Step 1 of 9** "What state are you currently in?" — help "We need to confirm your location. Ecura Health is not available in all states." (L51-69)
2. **Step 2** (badge "Refill Visit") "Has hypertension been diagnosed by a licensed physician?" — help "This service is for patients with an existing diagnosis. We do not provide new diagnoses." Options "**Yes** — I have a documented hypertension diagnosis" / "**No** — I have not been formally diagnosed" (L88-94).
3. **Step 3** "What blood pressure medication are you taking?" — help "Enter the name as it appears on your prescription label, including dose if known." Warning notice: "**Clonidine (Catapres) is not available through Ecura Health.** It requires supervised management due to rebound hypertension risk." (L115-119). Cascading: medication dropdown → dose → "How many tablets do you take per dose?" (½ / 1 / 1½ / 2 tablets) → "How often do you take it?" ("Once daily (every morning)", "Once daily (every evening)", "Twice daily (morning and evening)", "Three times daily") → summary "<med> <dose> — <tablets> — <freq>" (L120-208, L677-731). Then "Photo of your prescription bottle label" upload (optional). Footer: "Eligible: Lisinopril, Amlodipine, Losartan, Valsartan, Metoprolol, Atenolol, HCTZ, and other first-line antihypertensives." (L231)
   - Medication list (L123-174) + doses (L636-675):
     - ACE Inhibitors: Lisinopril (2.5/5/10/20/30/40mg), Enalapril (2.5/5/10/20mg), Ramipril (1.25/2.5/5/10mg), Benazepril (5/10/20/40mg), Fosinopril (10/20/40mg), Quinapril (5/10/20/40mg)
     - ARBs: Losartan (Cozaar) 25/50/100mg; Valsartan (Diovan) 40/80/160/320mg; Olmesartan (Benicar) 5/10/20/40mg; Irbesartan (Avapro) 75/150/300mg; Candesartan (Atacand) 4/8/16/32mg; Telmisartan (Micardis) 20/40/80mg
     - CCBs: Amlodipine (Norvasc) 2.5/5/10mg; Nifedipine (Procardia) 10/20/30/60/90mg; Diltiazem (Cardizem) 30–360mg; Verapamil (Calan) 40/80/120/180/240mg; Felodipine 2.5/5/10mg
     - Diuretics: Hydrochlorothiazide (HCTZ) 12.5/25/50mg; Chlorthalidone 12.5/25/50mg; Furosemide (Lasix) 20/40/80mg; Spironolactone (Aldactone) 12.5/25/50/100mg; Triamterene / HCTZ (Dyazide) 37.5/25mg, 75/50mg
     - Beta Blockers: Metoprolol Succinate (Toprol-XL) 25/50/100/200mg; Metoprolol Tartrate (Lopressor) 25/50/100mg; Atenolol (Tenormin) 25/50/100mg; Carvedilol (Coreg) 3.125/6.25/12.5/25mg; Bisoprolol (Zebeta) 2.5/5/10mg; Nebivolol (Bystolic) 2.5/5/10/20mg
     - Combination: Amlodipine / Benazepril (Lotrel); Amlodipine / Valsartan (Exforge); Losartan / HCTZ (Hyzaar); Valsartan / HCTZ (Diovan HCT); Lisinopril / HCTZ (Zestoretic) — with combo strengths
     - Other: Hydralazine 10/25/50/100mg; Minoxidil (oral) 2.5/5/10mg; Doxazosin (Cardura) 1/2/4/8mg; Terazosin (Hytrin) 1/2/5/10mg; Other (not listed) → "Custom dose"
4. **Step 4** "Provide two recent blood pressure readings" — help "Take readings while seated and rested, arm at heart level. Free machines available at most CVS and Walgreens locations." Reading 1 "Most recent" (systolic/diastolic mmHg + Date taken); Reading 2 "At least 1 minute later" (same) (L245-269). All 6 fields required.
5. **Step 5** "Are you experiencing any of these symptoms?" — help "These can be signs of uncontrolled blood pressure. Answer honestly." **Single-select** (radio-style `pickOpt`): "**None of the above** — I feel fine"; "Severe headache, especially on waking or at the back of the head" (warn); "Vision changes, blurring, or floaters" (warn); "Chest pain or pressure" (stop); "Shortness of breath at rest" (stop); "Ankle or leg swelling — new or worsening" (warn); "Palpitations or racing heart" (warn); "Nosebleed that was difficult to stop" (warn) (L293-304).
6. **Step 6** "Have you had a basic metabolic panel (BMP) in the past 12 months?" — help "Many BP medications require annual kidney monitoring. This is a routine safety check." Yes (→ optional "Approximate date of most recent BMP (optional)" month) / No (→ warning) / Not sure (L329-342).
7. **Step 7** "Medications, supplements, and allergies" — help "NSAIDs (ibuprofen, naproxen), decongestants, and some supplements can raise blood pressure or interact with antihypertensives."
   - "Any new prescription medications since your last refill?" Yes (textarea) / No — required
   - "Any new supplements or regular OTC medications (including ibuprofen)?" Yes (textarea) / No — **not required** (L366-373, chk7 L757-761)
   - "Drug allergies (type None if none)" free text — required (L374-375)
8. **Step 8** "Medication adherence and refill request" — "How often do you miss a dose?" ("Never or rarely — less than once per week" / "Occasionally — 1 to 2 times per week" / "Frequently — 3 or more times per week"); "Days of medication remaining?" ("14 days or fewer — running low" / "15 to 30 days remaining" / "More than 30 days remaining"). Refill policy box (L389-406).
9. **Step 9** "Identity verification and consents" — Full legal name, DOB, ID upload, 3 consents (L420-447).
10. Pharmacy (then "Submit visit →").

#### Hard stops

| Trigger                                                                                                                                                                                                                 | Exact message                                                                                                                                                                                                                                       | What happens                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| State in BLOCKED (L602-604): Alaska, Arizona, Arkansas, Delaware, Indiana, Kansas, Kentucky, Minnesota, Mississippi, New Mexico, New York, Rhode Island, Tennessee, Vermont, West Virginia (15 — **no South Carolina**) | "Not available in your state" / "Ecura Health does not offer async telemedicine in <State>. Please contact your primary care physician for your refill." (L73-74)                                                                                   | Continue disabled; button "Choose another state" resets.                                 |
| Diagnosis "No"                                                                                                                                                                                                          | "In-person visit required" / "A new hypertension diagnosis requires a physical examination. Please see your primary care provider for an initial evaluation." (L98-99)                                                                              | Continue disabled; no exit button.                                                       |
| Clonidine selected                                                                                                                                                                                                      | "Clonidine — not available" / "Please contact your prescribing physician directly for a clonidine refill." (L213-214)                                                                                                                               | Would block — **but clonidine is not an option in the dropdown**, so unreachable (L695). |
| Max BP ≥180 systolic or ≥110 diastolic (either reading) (L745-746)                                                                                                                                                      | "Blood pressure critically elevated" / "A reading above 180/110 requires immediate evaluation. Please go to urgent care or the ER now. Call 911 if you have severe headache, vision changes, or chest pain." Button "Call 911" (tel:911) (L276-278) | Continue disabled.                                                                       |
| Symptom "Chest pain or pressure" or "Shortness of breath at rest"                                                                                                                                                       | "Please seek emergency care now" / "Chest pain and shortness of breath can be signs of a cardiac emergency. Call 911 or go to your nearest emergency room immediately." "Call 911" (L311-313)                                                       | Continue disabled (L754).                                                                |
| Age <18 from DOB                                                                                                                                                                                                        | "Must be 18 or older" / "Ecura Health services are available to patients 18 and older only." (L429-430)                                                                                                                                             | Continue disabled.                                                                       |

#### Red flags and yellow flags

No RED_FLAGS/YELLOW_FLAGS engine. Inline warnings (patient sees them, nothing stored):

- BP max >150 systolic or >95 diastolic (and <180/110): "Your reading appears elevated. Your physician will review carefully. You may still continue." (L271, L747)
- Warn symptoms: "This symptom will be flagged for your physician. You may still continue." (L306) — no flag actually stored.
- BMP "No": "Your physician will note labs are overdue and will recommend getting them done. You may still proceed." (L341)
- Rx photo: "Uploading a photo is strongly recommended. If you cannot upload one, your physician may follow up before approving your refill." (L229)

#### Medication selection

Not a prescribing choice — patient reports current med/dose/tablets/frequency (see Q3). No graying logic other than unreachable clonidine stop.

#### Referral / ineligible text

See hard stops. Summary "When to Seek Immediate Care" (L534-541): "Go to the ER or call 911 if you experience:" "Blood pressure above 180/110 on two separate readings"; "Sudden severe headache unlike any you have had before"; "Vision changes or sudden loss of vision"; "Chest pain, pressure, or tightness"; "Shortness of breath at rest"; "Weakness, numbness, or difficulty speaking — signs of stroke". PCP box: "Follow up with your primary care physician — Hypertension requires regular in-person monitoring. Your PCP should check your blood pressure, review annual labs, and adjust medication as needed — at least once per year." (L519-520)

#### Pricing / payment, ID, labs, vitals, uploads, states/age, consents

- **Pricing:** only summary "Charge: $39.99 on approval only" (L510). **No payment card capture** anywhere in the flow. No refill-specific price ($49.99 not present), no subscription/multi-condition pricing.
- **Refill policy:** "Ecura Health provides a maximum of **two refills per condition per 12-month period**. This ensures you receive appropriate ongoing monitoring from your primary care physician." (L405); summary: "…This visit counts toward your hypertension refill limit. After two refills, please see your primary care physician for continued management." (L514). Not enforced in code.
- **ID:** "Federal telemedicine law requires identity verification before a prescription is issued." Full legal name, DOB, "Government-issued photo ID" upload "Upload driver's license or passport — JPG, PNG, or PDF · Max 10MB" (L421-442). **ID upload NOT required** to continue (chk9 L777-785 ignores it). No selfie.
- Labs: BMP within 12 months (self-report; optional month).
- Vitals: two numeric BP readings with dates (no date-recency validation).
- Photo uploads: prescription bottle label (optional; JPG/PNG, 10MB) + ID.
- States: 15 blocked; age 18+.
- **Consents** (L444-446): "I consent to receive telemedicine services from Ecura Health. I understand this is an asynchronous visit reviewed within 2 hours." / "I have read and agree to the Ecura Health HIPAA Privacy Notice." / "I consent to receive SMS notifications about my visit status." (all required).
- Pharmacy: same chains + 3 hardcoded New Haven CT results (CVS #1042, Walgreens, CVS #2218) + 4 mail-order (L463-485).

#### Messaging

Not present (portal caption only, L545).

#### Turnaround / SLA, statuses

"Your physician will review and respond within 2 hours."; "Physician review: Within 2 hours"; "Notification: SMS when decision is made" (L503-508). Progress labels only; "Visit Submitted Successfully".

#### Notable / inconsistent

- No payment step despite "$39.99 on approval only" on summary.
- BP hard-stop copy says "above 180/110" but code stops at ≥180 or ≥110 (L746); summary says "on two separate readings" while code uses max of either reading.
- Clonidine stop unreachable (not in dropdown) — "Other (not listed)" would allow entering nothing about clonidine.
- Step 5 is single-select though asking "any of these symptoms" — patient cannot report more than one.
- Blocked-state list differs from ED (South Carolina allowed here, blocked for ED).
- Logo link `#`; login is fake; demo pharmacy data hardcoded.
- No date validation for BP readings; DOB age computed with 365.25-day years.

---

### ecura-hld-questionnaire.html

#### Purpose / screens and navigation

- Title "Hyperlipidemia Refill — Ecura Health"; nav "Hyperlipidemia — Refill Visit" (L6, L14). Refill-only. Logo → `ecura-conditions-v2.html` (L13); summary → `ecura-patient-portal.html` (L664).
- Screens: Login → Steps 1–9 → Pharmacy → Summary. No triage engine, no payment capture.
- Login notice: "For patients 18+ with an existing hyperlipidemia diagnosis currently taking a statin or cholesterol-lowering medication." (L33)
- **Phase: labeled Phase 2** — "PCSK9 inhibitors (Repatha, Praluent) are not available through Ecura Health — they require specialist co-management and are not covered under **Phase 2 refill visits**." (L123)

#### Question order

1. **Step 1 of 9** state — help "We need to confirm your location. Ecura Health is not available in all states for asynchronous telemedicine." (L52-71)
2. **Step 2** (Refill Visit) "Has hyperlipidemia or high cholesterol been diagnosed by a physician?" — help "This service is for patients with an existing documented diagnosis. We do not provide new cholesterol diagnoses." Yes / No (L92-97).
3. **Step 3** "What cholesterol medication are you currently taking?" — help "Select your medication, dose, and how you take it. This must match your current prescription." PCSK9 warning (L123). Cascade med → dose → tablets (½ / 1 / 2) → frequency ("Once daily — evening (recommended for statins)", "Once daily — morning", "Once daily — with a meal", "Twice daily", "Every other day"). Rx bottle photo upload (optional). (L119-210)
   - Meds/doses (L129-155, L753-771): High-intensity statins: Atorvastatin (Lipitor) 5/10/20/40/80mg; Rosuvastatin (Crestor) 5/10/20/40mg. Moderate: Simvastatin (Zocor) 5/10/20/40/80mg; Pravastatin (Pravachol) 10/20/40/80mg; Lovastatin (Mevacor) 10/20/40mg; Fluvastatin (Lescol) 20/40/80mg; Pitavastatin (Livalo) 1/2/4mg. Non-statin: Ezetimibe (Zetia) 10mg; Fenofibrate (Tricor, Fenoglide) 48/54/107/120/145/160mg; Gemfibrozil (Lopid) 300/600mg; Niacin extended-release (Niaspan) 500/750/1000mg; Icosapentaenoic acid (Vascepa) 0.5g/1g; Omega-3 fatty acids (Lovaza) 1g. Combos: Ezetimibe / Simvastatin (Vytorin); Ezetimibe / Atorvastatin (Liptruzet); Amlodipine / Atorvastatin (Caduet). Other (not listed) → Custom dose.
4. **Step 4** "Statin side effect screening" — help "Some side effects of statin medications require prompt physician review or in-person evaluation. Please select any you are currently experiencing." Notice: "**Muscle symptoms and dark urine are the most important statin side effects** to report. Myopathy (muscle damage) is rare but serious and requires stopping the medication immediately pending physician review." Multi-select (None pre-selected): "**None of the above** — I feel well on my medication"; "Muscle pain, aching, or tenderness"; "Muscle weakness — difficulty with stairs or lifting"; "Dark, brown, or cola-colored urine — select if present"; "Yellowing of skin or eyes (jaundice)"; "Right upper abdomen pain"; "Nausea or stomach upset"; "Memory problems or confusion" (L225-258).
5. **Step 5** "Most recent lipid panel results" — help "A fasting lipid panel within the past 12 months is required for refill approval. This lets your physician assess whether your current medication is working." "Have you had a fasting lipid panel in the past 12 months?" Yes → LDL, Total cholesterol, HDL, Triglycerides (mg/dL, all optional), "Date of lipid panel" (month), "Leave blank any values you don't have. At minimum, enter your LDL if known." / No → overdue warning / "Not sure — I cannot remember" (L294-351).
6. **Step 6** "Grapefruit, supplements, and interactions" — notice about grapefruit and red yeast rice (L370). Q: "Do you regularly consume grapefruit or grapefruit juice?" Yes/No; "Do you take red yeast rice supplements?" Yes/No; "Do you take any CoQ10 supplements?" Yes/No + notice "CoQ10 is safe with statins and is sometimes recommended to reduce muscle-related side effects. No interaction concern." All required (L366-404).
7. **Step 7** "New medications and allergies" — interactions notice (azole antifungals, macrolides, cyclosporine, amiodarone, HIV meds) (L423). "Any new prescription medications since your last refill?" Yes (textarea)/No; "Have you recently taken any antifungal or antibiotic medications?" Yes/No; "Drug allergies (type None if none)" (L419-447).
8. **Step 8** adherence — "How consistently do you take your cholesterol medication?" ("Every day — I very rarely miss a dose" / "Most days — I occasionally miss 1 to 2 doses per week" / "Inconsistently — I frequently miss doses"); "How many days of medication do you have remaining?" (14 or fewer / 15 to 30 / More than 30). Refill policy (L462-482).
9. **Step 9** identity + consents (L496-527).
10. Pharmacy → "Submit visit →".

#### Hard stops

| Trigger                                   | Exact message                                                                                                                                                                                                                                                                               | What happens                                                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Blocked state (15, same as HTN; L722-724) | "Not available in your state" / "Ecura Health does not offer async telemedicine in <State>. Please contact your prescribing physician for your refill." (L75-76)                                                                                                                            | Continue disabled; "Choose another state".                                                                |
| Diagnosis No                              | "In-person evaluation required" / "A hyperlipidemia diagnosis requires a fasting lipid panel and physician evaluation. Please see your primary care provider for an initial workup." (L101-102)                                                                                             | Continue disabled.                                                                                        |
| PCSK9 med                                 | "PCSK9 inhibitors — not available" / "Repatha and Praluent require specialist co-management. Please contact your cardiologist or prescribing physician for your refill." (L161-162)                                                                                                         | Would block — **unreachable**: no PCSK9 option in dropdown (check L773-788 matches dropdown values only). |
| Dark urine selected                       | "Seek in-person care today" / "Dark or cola-colored urine while on a statin can be a sign of rhabdomyolysis — a serious breakdown of muscle tissue. **Stop taking your statin and go to urgent care or the emergency room today.** Do not wait for an online review." "Call 911" (L268-270) | Continue disabled (L855-858).                                                                             |
| Age <18                                   | "Must be 18 or older" / "Ecura Health services are available to patients 18 years and older only." (L507-508)                                                                                                                                                                               | Continue disabled.                                                                                        |

#### Red flags and yellow flags

No engine; inline patient-visible warnings, nothing stored:

- Muscle pain/weakness: "Muscle symptoms reported. Your physician will review this carefully. CK (creatine kinase) lab levels may be requested. You may still proceed but please mention when muscle symptoms started." (L262) — note: there is no field to "mention when" symptoms started.
- Jaundice / RUQ pain: "In-person evaluation recommended" / "Yellowing of skin or eyes or significant right upper abdomen pain may indicate liver involvement. Please see your physician in person before continuing this medication. Your physician will review your submission and may require lab work before approving a refill." (L276-277) — **does not block**.
- LDL feedback (L866-880): <70 "✓ LDL below 70 mg/dL — excellent control for high-risk patients."; <100 "✓ LDL below 100 mg/dL — at goal for most patients on statin therapy."; 100–129 "LDL 100–130 mg/dL — borderline. Your physician will assess whether your current dose is adequate."; ≥130 "LDL above 130 mg/dL — above goal for most patients on statin therapy. Your physician will review whether a dose adjustment is appropriate."
- Lipid panel No: "A lipid panel is required for refill approval. Your physician may approve a short bridge supply and will require labs before your next refill. Please plan to get a fasting lipid panel done soon." (L349) — not blocking.
- Grapefruit Yes: "Grapefruit significantly increases statin levels in your blood, especially for simvastatin and lovastatin. This increases the risk of muscle damage. Your physician will review this. We recommend avoiding grapefruit while on statin therapy." (L380)
- Red yeast rice Yes: "Red yeast rice — physician review required" / "Red yeast rice contains monacolin K, which is chemically identical to lovastatin. Taking it alongside a prescription statin doubles your effective statin dose, significantly increasing the risk of muscle damage (myopathy) and liver toxicity. Your physician will review this before approving your refill." (L392-393) — not blocking despite element id `ryrStop`.
- Antifungal/antibiotic Yes: "Some antifungals (azoles) and antibiotics (macrolides) can raise statin levels and increase side effect risk. Your physician will review the combination." (L442)
- Rx photo: "Uploading is strongly recommended. Your physician may request this before approving your refill if not provided." (L209)

#### Medication selection

Patient reports current med only. No graying except unreachable PCSK9.

#### Referral / ineligible text

Hard stops above. Summary "When to Seek Care Promptly" (L653-661): "Contact your physician or seek urgent care if you develop:" "Muscle pain, aching, or weakness — especially if widespread or severe"; "Dark, brown, or cola-colored urine — stop your statin and go to urgent care immediately"; "Yellowing of skin or eyes"; "Severe abdominal pain, especially upper right side"; "Chest pain, jaw pain, or left arm pain — call 911 immediately". PCP box (L604-605).

#### Pricing / payment, ID, labs, vitals, uploads, states/age, consents

- Pricing: summary "Charge: $39.99 on approval only" (L593) only; no payment capture; no $49.99/refill/subscription pricing.
- Refill policy: "maximum of **two refills per condition per 12-month period**… After two refills, please schedule an appointment with your prescribing physician for continued management." (L481); summary "This visit counts toward your hyperlipidemia refill limit." (L598). Not enforced.
- ID: same as HTN; upload **not required** (chk9 L913-921). No selfie.
- Labs: fasting lipid panel within 12 months (self-reported values optional).
- Vitals: none. Uploads: Rx bottle photo (optional), ID (optional).
- States: 15 blocked; 18+.
- Consents (L524-526): "I consent to receive telemedicine services from Ecura Health and understand this is an asynchronous visit reviewed within 2 hours." / "I have read and agree to the Ecura Health HIPAA Privacy Notice." / "I consent to receive SMS notifications about my visit status."

#### Messaging

Not present (portal caption L665).

#### Turnaround / SLA, statuses

"Your physician will review and respond within 2 hours."; "SMS when decision is made" (L585-591).

#### Notable / inconsistent

- Explicit "Phase 2 refill visits" label (L123) — evidence that HLD (and by extension the refill-style HTN/Thyroid flows) is Phase 2, not Phase 1.
- PCSK9 stop unreachable.
- Bug: after selecting dark urine (Continue disabled), clicking "None of the above" clears flags but does **not** re-enable Continue (`sym4None` L837-842 never sets `btn4.disabled=false`); patient must toggle another symptom to re-enable.
- Jaundice/RUQ copy says "Please see your physician in person before continuing this medication" but flow continues normally.
- "requires stopping the medication immediately pending physician review" (notice) vs muscle-symptom message "You may still proceed".
- No payment step despite charge line. Demo pharmacy data hardcoded.

---

### ecura-thyroid-questionnaire.html

#### Purpose / screens and navigation

- Title "Hypothyroidism Refill — Ecura Health"; nav "Hypothyroidism — Refill Visit" (L6, L14). Refill-only. Logo → `ecura-conditions-v2.html`; summary → `ecura-patient-portal.html` (L731).
- Screens: Login → Steps 1–10 → Pharmacy → Summary. No triage engine, no payment capture.
- Login notice: "For patients 18+ with an existing hypothyroidism diagnosis currently taking levothyroxine or liothyronine." (L35)
- Phase: not labeled in this file (refill visit, same template as HLD which says Phase 2).

#### Question order

1. **Step 1 of 10** state (L56-75).
2. **Step 2** (Refill Visit) "Has hypothyroidism been diagnosed by a licensed physician?" — help "This service is for patients with an existing documented diagnosis. We do not provide new thyroid diagnoses." "**Yes** — I have a diagnosed hypothyroidism from a physician" / "**No** — I have not been formally diagnosed" (L98-103).
3. **Step 3** "What thyroid medication are you currently taking?" — help "Enter the name exactly as it appears on your prescription label, including the dose." Notice "**Methimazole and PTU are not available through Ecura Health.** Anti-thyroid medications for hyperthyroidism require close specialist monitoring and cannot be managed asynchronously." (L131). Cascade med → dose → "How many tablets (or capsules) do you take per dose?" (½ / "1 tablet / capsule" / 1½ / 2) → frequency ("Once daily — morning on empty stomach (recommended)", "Once daily — bedtime (at least 3 hours after eating)", "Once daily — another time", "Twice daily"). Rx bottle photo (optional). Footer: "Eligible medications: Levothyroxine (generic), Synthroid, Levoxyl, Tirosint, Euthyrox, Liothyronine (Cytomel) for established T3 patients." (L218)
   - Meds/doses (L137-158, L828-841): Levothyroxine (generic) 12.5–300mcg (15 strengths); Synthroid 12.5–200mcg (with mg equivalents); Levoxyl 25–200mcg; Tirosint (gel cap) 13–200mcg; Euthyrox 25–200mcg; Unithroid 25–300mcg; Liothyronine (generic) / Cytomel (brand) 5/10/25/50mcg; Armour Thyroid (desiccated) 15mg (1/4 grain)–300mg (5 grain); Nature-Throid (desiccated) 16.25mg–195mg; NP Thyroid (desiccated) 15/30/60/90/120mg; Other → Custom dose.
4. **Step 4** "Symptoms of _undertreated_ hypothyroidism" — badge "↓ TOO LOW". Multi-select (None pre-selected): "None of these — I feel well controlled"; "Fatigue or low energy"; "Weight gain"; "Feeling cold when others are not"; "Constipation"; "Dry skin or brittle hair/nails"; "Brain fog or difficulty concentrating"; "Depressed mood"; "Muscle aches or cramps"; "Puffy face or eyes"; "Heavy or irregular periods"; "Slow heart rate" (L235-254).
5. **Step 5** "Symptoms of _overtreated_ hypothyroidism" — badge "↑ TOO HIGH". "None of these — I feel well controlled"; "Heart racing or palpitations"; "Feeling shaky or trembling"; "Excessive sweating"; "Weight loss despite normal eating"; "Anxiety or nervousness"; "Heat intolerance"; "Diarrhea or loose stools"; "Difficulty sleeping"; "Irritability" (L276-293).
6. **Step 6** "Most recent TSH lab result" — help "TSH (thyroid stimulating hormone) is the primary monitoring test for hypothyroidism. A result within the past 12 months is required for refill approval." "Have you had a TSH test in the past 12 months?" Yes → "TSH result value" (mIU/L, optional), "Normal range: 0.5 – 4.5 mIU/L (may vary by lab)", "Date of TSH test" (month) / No → overdue warning / Not sure (L322-377).
7. **Step 7** "Calcium, iron, and absorption interactions" — notice "**Key rule:** Take levothyroxine at least 4 hours apart from calcium carbonate, iron supplements, antacids (calcium-containing), and cholestyramine." Q: "Do you take any calcium supplements?" ("Yes — and I space them at least 4 hours from my thyroid medication" / "Yes — but I take them close together or at the same time" / "No — I do not take calcium supplements"); "Do you take any iron supplements?" ("Yes — spaced at least 4 hours apart" / "Yes — taken close together or at the same time" / "No"); "Do you take any antacids regularly? (Tums, Rolaids, proton pump inhibitors)" ("Yes — list below" → text input / "No") (L394-432).
8. **Step 8** "New medications, pregnancy, and allergies" — "Any new prescription medications since your last refill?" Yes (textarea)/No; "Are you pregnant or trying to become pregnant?" "**Yes** — I am pregnant or trying to conceive" / "**No**"; "Are you breastfeeding?" Yes/No; "Drug allergies (type None if none)". All required (L449-481, L958-964). No sex question — pregnancy asked of everyone.
9. **Step 9** adherence — "How consistently do you take your thyroid medication?" ("Every day — I very rarely miss a dose" / "Most days — I occasionally miss 1 to 2 days per week" / "Inconsistently — I frequently miss doses"); days remaining (same 3 options). Refill policy (L498-518).
10. **Step 10** identity + consents — help "Federal telemedicine law requires identity verification before a prescription is issued. **This is a one-time requirement.**" (L536)
11. Pharmacy → "Submit visit →".

#### Hard stops

| Trigger                                       | Exact message                                                                                                                                                                                                                     | What happens                                                                                                       |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Blocked state (15, same as HTN/HLD; L794-796) | "Not available in your state" / "Ecura Health does not currently offer async telemedicine in <State>. Please contact your prescribing physician for your refill." (L79-80)                                                        | Continue disabled; "Choose another state".                                                                         |
| Diagnosis No                                  | "In-person evaluation required" / "A hypothyroidism diagnosis requires blood work (TSH test) and physician evaluation done in person. Please see your primary care provider or endocrinologist for an initial workup." (L107-108) | Continue disabled.                                                                                                 |
| Methimazole/PTU                               | "Not available on this platform" / "Methimazole, PTU, and other anti-thyroid medications cannot be managed through Ecura Health. Please contact your endocrinologist for your refill." (L164-165)                                 | **Unreachable** — never shown; JS comment "handled in dropdown — no hyperthyroid meds available to select" (L879). |
| Age <18                                       | "Must be 18 or older" / "Ecura Health services are for patients 18 years and older." (L546-547)                                                                                                                                   | Continue disabled.                                                                                                 |

No symptom- or lab-based hard stops.

#### Red flags and yellow flags

No engine; inline patient-visible warnings, nothing stored, none block:

- ≥3 undertreated symptoms: "Multiple undertreated symptoms noted. Your physician will review these carefully. Your TSH result and absorption timing will also be considered. You may still proceed." (L257, L907)
- Overtreated with palpitations/heart text: "Heart symptoms — physician review required" / "Significant palpitations or rapid heart rate while on levothyroxine may indicate your dose is too high and needs urgent adjustment. Your physician will prioritize your review. You may still submit your visit." (L302-303); else ≥2 overtreated: "Symptoms of overtreatment noted. Your physician will assess whether a dose adjustment is appropriate. You may still proceed." (L296). "Your physician will prioritize your review" — no prioritization mechanism exists.
- TSH (L934-942): >10 "TSH significantly elevated" / "A TSH above 10 mIU/L requires careful physician review. You may still submit your visit — your physician will decide whether a dose adjustment or in-person evaluation is appropriate."; >4.5 "TSH above 4.5 mIU/L suggests undertreatment. Your physician will review whether a dose adjustment is appropriate."; <0.5 "TSH below normal range" / "A TSH below 0.5 mIU/L may indicate your dose is too high. Your physician will review this result. If you have palpitations or heart symptoms, please seek in-person care."; else "✓ TSH within the normal range. Your physician will confirm."
- TSH No: "A TSH test is required for thyroid medication refills. Your physician may approve a short bridge supply and require labs before your next refill. Please plan to get a TSH test soon." (L375)
- Calcium close together: "Taking calcium close to levothyroxine can significantly reduce how much medication your body absorbs. Your physician will note this as a potential cause of undertreated symptoms." (L409); iron: "Iron supplements taken within 4 hours of levothyroxine can reduce absorption. Your physician will note this." (L421)
- Pregnancy Yes: "Pregnancy requires closer monitoring" / "Thyroid hormone requirements often increase significantly during pregnancy, and TSH targets are tighter than in non-pregnant adults. Your physician will flag this for careful review. We recommend coordinating with your OB or endocrinologist alongside Ecura Health management." (L469-470) — not blocking.

#### Medication selection

Patient reports current med only. No graying (methimazole stop unreachable).

#### Referral / ineligible text

Hard stops above. Summary "When to Seek Immediate Care" (L720-728): "Contact your physician promptly or go to the ER if you experience:" "Chest pain, palpitations, or irregular heartbeat — may indicate overtreatment"; "Severe shortness of breath or swelling in legs — rare myxedema emergency"; "Extreme fatigue, confusion, or very low body temperature — signs of myxedema coma (rare, seek emergency care)"; "Rapid unexplained weight loss, excessive sweating, tremors — may indicate over-medication"; "New neck swelling, difficulty swallowing, or change in voice — see your physician promptly". PCP box (L659-660).

#### Pricing / payment, ID, labs, vitals, uploads, states/age, consents

- Pricing: summary "Charge: $39.99 on approval only" (L646) only; no payment capture; no refill/subscription pricing.
- Refill policy: "maximum of **two refills per condition per 12-month period**. Thyroid medication requires ongoing TSH monitoring that must be done in person. After two refills, please schedule an appointment with your prescribing physician or endocrinologist." (L517); summary "This visit counts toward your hypothyroidism refill limit." (L652). Not enforced.
- ID: name, DOB, ID upload (optional — chk10 L981-989 ignores upload). "This is a one-time requirement." No selfie.
- Labs: TSH within 12 months (value optional).
- Vitals: none. Uploads: Rx bottle photo (optional), ID (optional).
- States: 15 blocked; 18+.
- Consents (L563-565): "I consent to receive telemedicine services from Ecura Health. I understand this is an asynchronous visit reviewed within 2 hours." / "I have read and agree to the Ecura Health HIPAA Privacy Notice." / "I consent to receive SMS notifications about my visit status."

#### Messaging

Not present (portal caption L732).

#### Turnaround / SLA, statuses

"Your physician will review and respond within 2 hours."; "SMS when decision is made" (L638-644).

#### Notable / inconsistent

- Desiccated thyroid (Armour, Nature-Throid, NP Thyroid) and Unithroid are selectable, but "Eligible medications" text omits them (L218); login notice says "levothyroxine or liothyronine".
- Methimazole stop unreachable (dead code acknowledged in comment L879).
- Bug: calcium/iron warnings are not hidden when switching from "close together" to "spaced" (only the "No" option calls `hide`, L403, L415).
- Antacid "Yes" input shown via chk7 side effect; "No" hides it.
- Pregnancy/breastfeeding asked with no sex question; "Heavy or irregular periods" symptom likewise.
- "Your physician will prioritize your review" — no priority mechanism.
- No payment step. Demo pharmacy data hardcoded (New Haven CT).

---

### ecura-intake-placeholder.html

#### Purpose / screens and navigation

- Title "Coming Soon — Ecura Health" (L6). Generic "questionnaire in progress" page for conditions not yet wired. Reads URL params `condition`, `id`, `phase` (L78-81).
- Links: logo → `ecura-slate.html` (L13); "Back to conditions" and "Browse other conditions" → `ecura-conditions-v2.html` (L14, L59); "Start a UTI visit now — available today" → `ecura-uti-questionnaire.html` (L60).
- Badge "QUESTIONNAIRE IN PROGRESS" (L25); condition name default "This Condition"; subtitle default "Intake questionnaire launching soon" (L28-29).
- **Phase mapping** (L87-91): `'1': 'New visit — intake questionnaire launching soon'`, `'2': 'Prescription refill — check-in form launching soon'`, `'3': 'Chronic care subscription — enrollment form launching soon'`. So: **Phase 1 = new visit, Phase 2 = prescription refill, Phase 3 = chronic care subscription.**

#### Question order

Not present.

#### Hard stops

Not present.

#### Red flags and yellow flags

Not present.

#### Medication selection

Not present.

#### Referral / ineligible text

Not present.

#### Pricing / payment, ID, labs, vitals, uploads, states/age, consents

- "What to expect" (L35-46): 1. "**Complete a short intake form** — typically 5 to 8 minutes covering your symptoms, medical history, and any current medications." 2. "**Physician reviews your information** — asynchronously within 2 hours. No appointment needed." 3. "**Prescription sent to your pharmacy** — if treatment is appropriate. You are charged $39.99 on approval only. $0 if not approved."
- Footer: "© 2026 Ecura Health · Not for emergencies — call 911 if you are experiencing a medical emergency. · Services for individuals 18 years and older." (L73)
- Notify-me email capture: "Get notified when this launches" / "Leave your email and we will let you know the moment this questionnaire is available." Confirmation "✓ You are on the list. We will notify you when this launches." (L49-56). Comment: "In production: POST to your notification endpoint / For now, just show the confirmation" (L110-111) — no backend.
- ID, labs, vitals, uploads, states, consents: not present.

#### Messaging

Not present.

#### Turnaround / SLA, statuses

"asynchronously within 2 hours"; status badge "QUESTIONNAIRE IN PROGRESS".

#### Notable / inconsistent

- Developer note shown on localhost/127.0.0.1 or `?dev=1`: "Developer reference — Condition ID: <id> — To wire this questionnaire: set `QUESTIONNAIRE_LINKS['<id>'] = 'your-filename.html'` in `ecura-conditions-v2.html`." (L62-67, L95-101) — indicates routing config lives in the conditions page.
- Same $39.99 flat price regardless of phase (including "Chronic care subscription").
- Logo links to `ecura-slate.html` (different from other files).

---

### Cross-file observations

- **Blocked states**: ED blocks 16 (incl. South Carolina); HTN/HLD/Thyroid block 15 (South Carolina allowed). Lists are hardcoded per file (no shared config).
- **Age**: ED 30–65 men only (self-attested + DOB recheck); refill flows 18+ (DOB only).
- **ID**: all use government photo ID upload (driver's license / state ID / passport; JPG/PNG/PDF; 10MB). Mandatory only in ED; optional in HTN/HLD/Thyroid. **No selfie anywhere.**
- **Pricing**: $39.99 "on approval only" everywhere; card capture only in ED. No $49.99, tiered/2-condition, or subscription pricing in these files.
- **Red-flag model**: only ED has a triage engine; red flags → immediate patient-facing in-person referral screen at submit (no clinician review state). Refill flows use inline hard stops/warnings only; nothing persisted.
- **Refill policy**: "two refills per condition per 12-month period" (HTN, HLD, Thyroid) — display-only.
- **SLA**: physician review within 2 hours; SMS on decision; pharmacy ready "within a few hours of physician approval".
- **Messaging**: absent in all five.


---

## Prototype digest — part 5 (physician dashboard, phase 3 dashboard, work note)

Source: CSS-stripped HTML read as text only (not executed). Line numbers are approximate and refer to the stripped files in `html-nocss/`. All patient names, dates, IDs, NPIs and dollar figures in these prototypes are hardcoded demo data.

---

### ecura-physician-dashboard.html

#### Purpose / screens / navigation / phase

- Title "Ecura Health — Physician Dashboard"; top bar "Physician Portal", user "Dr. [Your Name]" (L6–13).
- Sidebar (L17–33):
  - **Clinical:** "UC Visit Queue" (badge 7), "Messages" (badge 4), "Patients".
  - **Phase 3:** "CCM Panel" (badge 12), which links to `ecura-phase3-dashboard.html` (L24).
  - **Finance:** "Ledger", "Analytics".
  - **System:** "Triage Log", "Settings".
  - "Sign out" only shows an alert.
- Screens: queue (L39), messages (L624), patients (L645), ledger (L664), analytics (L695), triage (L735), settings (L779). There is also a triage-log modal (L817).
- Phase label: no explicit phase label for the main dashboard. Only the CCM link is labelled "Phase 3". The UC queue is presumably the earlier phase (inferred, not stated).

#### Physician queue

- Header (L40): "Visit Queue", "Saturday Apr 11, 2026 · 7 visits pending review". Buttons "Sort: Oldest first" and "Batch review" have no handlers (non-functional).
- Stat tiles (L41–48): Pending 7, Flagged 2, Approved today 23, "Rejected today ↗" 3 (opens the triage modal), Revenue today $1,036, Avg review time 1h 12m.
- Filter chips (L52–55): "All (7)", "New (4)", "Photo (2)", "Urgent (1)". They are visual only and do no filtering.
- Queue card fields (L58–64) are a list, not a table: patient name + age/sex, submitted time, condition badge, sub-line (severity / first or returning visit / state), preview line (symptoms, allergies, pharmacy), and flag tags.
- Flag tags (exact): `NEW`, `URGENT`, `PHOTO`, `RETURNING`. An urgent item gets class `qi urg` (L59, James T. Shingles).
- Conditions shown: UTI, Shingles, Facial Acne, Male Hair Loss, Birth Control, BV, Genital Herpes.
- Visit detail tabs (L69–72): "Intake Form", "Visit History", "Photos", "Chart Note".
- Patient header tags (L80): "FIRST VISIT", "CT — ELIGIBLE", "ID VERIFIED", "SULFA ALLERGY", "PCN ALLERGY". It also shows "Submitted 9:04 AM / 9 min in queue".
- Intake answer pills (L84–113): `ELIGIBLE`, `CLEARED`, `BACTRIM CONTRAINDICATED`, `18+ CONFIRMED`, `ASYNC PERMITTED`, `VERIFIED`, `COMPLETE`, `CONSENTED`. These are green or red pills (`tg`/`tr`) next to each answer.
- **SLA timers:** none are shown in the queue (no countdowns). The only SLA is in Settings (L797): "Patient-facing SLA" with options "2 hours (current)", "4 hours", "Same business day".
- **Sorting/priority:** only the label "Sort: Oldest first". There is no priority logic in the JS.
- **Red/yellow/green flags:** no red/yellow/green traffic-light system exists in this file. Colour only appears in the green/red answer pills above and the Urgent styling.
- **"Internal Physician Notes":** not present by that name. The closest are:
  - "Internal chart note (not visible to patient)" textarea in the Reject panel (L552)
  - "Internal notes" textarea in the Escalate panel (L614)
- **Mandatory acknowledgment gate (L116–127):**
  - Title "Physician Chart Review Acknowledgment".
  - Checkbox text: "I have reviewed this patient's responses, allergies, medications, medical history, state eligibility, and identity verification — and I confirm this visit is appropriate for asynchronous treatment".
  - Warning: "Please confirm chart review above before taking action."
  - JS `ackToggle`/`resetAck` (L909–923) disables every decision button until the box is checked, and resets it each time a new visit is selected.

#### Visit review actions

- Decision panel label (L414): "Physician Decision — confirm acknowledgment before proceeding".
- Buttons (exact, L416–421): **"Approve & Prescribe"**, **"Edit Rx"**, **"Reject Visit"**, **"Request Clarification"**, **"Refer — In-Person"**, **"Escalate / Flag"**.

**Approve**

- Panel "Confirm & approve" (L424–442) lists:
  - Rx 1: Macrobid 100mg BID 5 days
  - Rx 2: Pyridium 200mg TID PRN 2 days
  - Pharmacy: CVS #1042
  - "Charge: $39.99 on approval"
- Confirm button: "✓ Approve & transmit prescription".
- Completion steps in JS (L984–991):
  1. "Charge $39.99 to patient's card on file"
  2. "When charge is authorized/approved, send e-prescription electronically to CVS Pharmacy #1042"
  3. "Issue a visit receipt to patient"
  4. "Generate and save chart note to EMR"
  5. "Move visit to Completed queue"
  6. "Send patient SMS confirmation (no clinical detail)"
- Charge happens before eRx.
- Approve SMS (L435): "Your Ecura Health visit is complete. Your prescription has been sent to your pharmacy. Log in to your portal for details and medication instructions. ecurahealth.com/portal". Footer: "Reply STOP to opt out". Note: "No condition name, medication name, or clinical detail in SMS."

**Edit Rx** (L444–535)

- Header "Select alternative antibiotic — UTI".
- Fixed list of alternatives, each with a warning label:
  - "Bactrim DS (TMP-SMX) 800/160mg" [Sulfa allergy]
  - "Cephalexin (Keflex) 500mg" [PCN cross-reactivity ~1%]
  - "Fosfomycin (Monurol) 3g" [Good alternative]
  - "Amoxiillin 250mg" (sic, typo) [PCN allergy]
  - "Nitrofurantoin (Macrobid) 100mg" [Original selection]
- Confirm button: "✓ Confirm & send updated prescription".
- SMS (L521): "Your Ecura Health prescription has been updated. A new prescription has been sent to your pharmacy. Log in to your portal for details."
- Completion steps (L962–967), exact text including typo: "Follow Approve & Prescribe protocol. But if replacing an already sent prescription, cancel original prescription at pharmacy and use the following protocal." Then:
  - transmit the new eRx
  - "Update chart note with prescription change and reason"
  - SMS
  - "Log change in EMR audit trail"
  - pharmacy notified
- **Medication editing rules:** the choice is limited to a predefined list. There is no free-text dose or sig editing. Contraindicated options (Bactrim with sulfa allergy, Amoxicillin with PCN allergy) are only labelled, not blocked.
- **Pharmacy selection:** none on the physician side. The pharmacy is fixed from intake (CVS #1042).

**Reject** (L537–568)

- Header "Select rejection reason(s)". Reasons are multi-select toggles; exact list (L541–550):
  1. Drug interaction identified
  2. Contraindication to requested Rx
  3. Requires in-person evaluation
  4. Poor photo quality
  5. Incomplete or inconsistent intake
  6. Red flag symptoms present
  7. Suspected misuse or diversion
  8. Outside scope of async care
  9. Pregnancy — Rx not safe
  10. State licensing issue
- Textarea: "Internal chart note (not visible to patient)".
- SMS (L558): "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Please log in to your portal for details and next steps." Note: "No rejection reason or clinical detail in SMS. Full explanation in patient portal only."
- Button: "Confirm rejection — no charge to patient".
- `confirmReject()` (L924–931) joins the selected reasons, or uses "No reason specified" if none are picked. A reason is not mandatory.
- Live-system steps:
  1. Mark rejected
  2. Notify patient
  3. No charge
  4. "Log rejection reason in EMR"
  5. SMS "Your visit has been reviewed. Please log in for details." (wording differs from the panel SMS)
  6. "Move visit to Rejected queue"
- The unused `showComp('reject')` config (L992) says "Portal message: Reason shown to patient in portal" and "Visit status: Rejected — closed".
- There are no templated free-text rejection responses beyond the reason chips.

**Request Clarification** (L570–598)

- Warning: "**Use sparingly.** Each clarification request pauses the visit, delays the patient, and adds time to your review. If this question recurs, flag it as an intake form improvement."
- Quick prompts are templates that fill a free-text textarea, "Message to patient":
  - "Please describe your allergy reaction type — rash, hives, or anaphylaxis"
  - "Please confirm the exact name and dosage of the medication you listed"
  - "Please upload a clearer photo of the affected area"
  - "Please confirm your current state of residence"
- SMS: "Your Ecura Health physician has a follow-up question about your visit. Please log in to your portal to respond."
- Button: "Send question to patient".
- Completion (L993):
  - "Visit status: Paused — awaiting patient response"
  - "Patient charge: $0.00 — held until decision"
  - **"Response window: Patient has 72 hours to respond"**
  - **"Auto-close: Visit closes if no response in 72 hours"**

**Refer — In-Person**

- This button goes straight to the completion card with no reason panel (L420, `showComp('refer')`).
- Card text (L994):
  - "Referral: In-person evaluation required"
  - "$0.00 — no charge"
  - "Visit status: Referred — closed"
- SMS: "Your Ecura Health visit has been reviewed. Your physician recommends an in-person evaluation. Please log in to your portal for details."

**Escalate / Flag** (L600–617)

- Description: "Escalation routes this case to a covering physician, flags it for quality review, or marks it for future follow-up…"
- Options:
  - "Refer to covering physician"
  - "Flag for quality review"
  - "Complex clinical picture"
  - "Specialist review needed"
  - "Flag for follow-up in 7 days"
  - "Potential safety concern"
  - "Unusual drug interaction"
  - "Protocol edge case"
- Also has an "Internal notes" textarea. Confirming only shows the alert "Escalated and flagged."

#### Messaging from physician side (L624–642)

- Header: "4 unread · 2 need physician reply · 18 auto-resolved today". Stats: Needs reply 2, Side effect 1, Auto-resolved 18, Auto-resolve rate 94%.
- Inbox filters: All / Needs reply / Auto. Message categories: "⚠ Side effect", "📅 Not improving", "✓ Auto-resolved", plus "Rx status" in history.
- Thread buttons: "Mark resolved" and "Reply" (no handlers).
- Templates bar: "Pyridium — orange urine", "Expected side effect", "Refer to urgent care", "Redirect to pharmacist". Template bodies are hardcoded in `TMPLS` (L1071). They are personalised with "Hi Sarah," and signed "Ecura Health".
- **Free text is allowed.** The textarea placeholder reads "Type reply or select a template above…", and templates simply prefill the editable textarea.
- Footer: "Logged in chart · HIPAA secure · Delivered to portal". Send shows the alert "Reply sent and logged."
- **Windows / thread lock:** no messaging window (7-day or otherwise) and no thread lock/close rules. The only related items are the "Mark resolved" button and the Escalate option "Flag for follow-up in 7 days".
- **Autoresponder controls** in Settings (L802–808):
  - "Rx status auto-resolve (<4 hrs)", with description "Send pharmacy info automatically"
  - "Drug interaction → pharmacist"
  - "Dosing questions auto-resolve", with description "Pull answer from visit record"
  - "Side effects always escalate", with description "Never auto-resolve side effects" (no onclick, so not toggleable)
  - "Emergency hard stop active", with description "911 screen for breathing/swelling" (no onclick)
- So message routing is shown as physician-configurable on/off toggles.

#### ID verification review / photos (L203–255)

- Photos tab note: "No clinical photos required for UTI. Photo submission is required for dermatology and skin conditions only…"
- "Identity Document" section:
  - "CT Driver License" with a `VERIFIED` tag. Clicking alerts "Secure ID document viewer would open here in the live system."
  - Name on ID with `MATCHES`, DOB on ID with `MATCHES`.
  - "Verification status: Uploaded and verified at intake".
- **There is no selfie anywhere.** Only a government ID document is checked, and the verification appears to happen at intake (not by the physician).
- "Photo Requirements by Condition" (marked "Developer reference"):

  | Condition                      | Requirement                                        |
  | ------------------------------ | -------------------------------------------------- |
  | Skin & Dermatology             | REQUIRED: Min. 2 photos — affected area + close-up |
  | Shingles                       | REQUIRED: Rash location + full affected dermatome  |
  | Lice / Scabies                 | REQUIRED: close-up                                 |
  | Facial Acne / Eczema           | REQUIRED: Frontal face + affected area             |
  | Fungal                         | REQUIRED: Toenail fungus: 3 photos minimum         |
  | UTI / BV / Yeast               | NOT REQUIRED: "Gov. ID only"                       |
  | Men's / Women's Health         | NOT REQUIRED: "Gov. ID only"                       |
  | Travel / Allergy / Respiratory | NOT REQUIRED: "Gov. ID only"                       |

- "Photo Quality Standards" (marked "Enforced at patient upload"):
  - min 1080px on shortest side
  - "Auto-reject blurry images — patient prompted to retake"
  - lighting check flag
  - 10MB per photo, JPEG or PNG only
  - "Poor photo quality" is available as a rejection reason

#### Chart note (L258–410)

- "Chart Note — Auto-Populated" / "Editable before finalizing".
- Fields: Date, Visit Type "Asynchronous telemedicine", Platform, Patient, Chief Complaint, HPI, Allergies, Current Medications, PMH, Pregnancy/Breastfeeding, Assessment, Plan.
- Fixed "Documentation note:" text: "This encounter was conducted via asynchronous telemedicine through the Ecura Health platform. Clinical assessment is based entirely on patient-submitted information through a structured intake form. No synchronous audio or video contact was made."
- Buttons "Edit note" and "Save to chart" only show alerts.
- Also on this tab:
  - Prior Chart Notes (expandable)
  - Prescription Record table (Medication / Sig / Qty / Refills / Status `PENDING`)

#### Triage Log (auto-redirects; L735–777, modal L817–902, data L1002–1024)

- Subtitle: "Auto-redirected visits · System screening decisions · Separate from physician queue". The tile "Physician actions required" shows 0.
- Modal: "Auto-redirected by intake screening · No physician action required · No charges processed". Footer: "This log is for audit purposes only…".
- Columns: Patient, Date & Time, Condition, Triggering Response, Action Taken. Export CSV uses the same fields plus Visit ID.
- **Red-flag behaviour** (hard stops at intake, all "No charge"; the physician never sees these visits):

  | Trigger                                        | Action                                                                                                 |
  | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
  | `fever: yes` (102.4°F, severe symptom cluster) | "Auto-redirected to urgent care"                                                                       |
  | `sex: male` (UTI)                              | "Auto-redirected to in-person care", with text "UTIs in biological males require in-person evaluation" |
  | `pregnant: yes` (BV)                           | "Auto-redirected to OB provider"                                                                       |
  | `rash_location: eye` (Shingles)                | "Emergency hard stop — ER referral", with text "911 screen shown immediately · No message queued"      |
  | `catheter: yes` (UTI)                          | "Auto-redirected to urologist"                                                                         |
  | `age: 16`                                      | "Auto-redirected — age requirement"                                                                    |
  | `severe: flank_pain`                           | "Auto-redirected to urgent care"                                                                       |

- So red flags at intake mean an auto-redirect (no physician review, no charge). At physician review, the physician has a "Red flag symptoms present" reject reason and the separate "Refer — In-Person" action.

#### Other screens

- **Patients** (L645–661): "47 total patients". Columns: Patient (+ ID like EH-2026-0047), Last visit, Condition, Visits, Status (IN QUEUE / ACTIVE), Pharmacy. Has "Export CSV" and "+ New patient" buttons.
- **Ledger** (L664–692):
  - MTD $7,482; 187 visits; "$39.99 Avg per visit"; Net $6,890 with "Stripe 2.9% + $0.30".
  - Every row is $39.99 gross, -$1.46 fee, $38.53 net, status Pending or Paid.
  - Export: CSV / XLSX / PDF Statement.
- **Analytics** (L695–730): visits, approval rate 94%, outcomes (Approved 94%, Rejected 4%, Referred 1%, Clarification 1%), "$0 Charged on reject", and a message-resolution breakdown.
- **Settings** (L779–811):
  - Profile: Full name, NPI "1234567890", State license(s) "CT, MA", email.
  - Notification toggles.
  - "Review & billing": SLA select, "Charge on approval only — No charge for rejected visits", "Visit fee $39.99" (an editable input), Stripe payout schedule (Daily automatic / Weekly / Manual).
  - Autoresponder controls (listed above).
  - There is no state list or flag configuration UI.

#### Pricing

- $39.99 per visit, flat across all conditions (L431, L674, L799, ledger rows).
- Charged on approval only; $0 on reject, refer, or auto-redirect. Charge is held during clarification.

#### Audit / compliance

- Mandatory chart-review attestation before any action.
- Live-system steps reference:
  - "Log rejection reason in EMR"
  - "Log change in EMR audit trail"
  - "Logged in chart · HIPAA secure"
- Triage log exists "for audit purposes only", with CSV export.
- SMS messages deliberately carry no clinical detail and include "Reply STOP to opt out".
- Consents shown at intake: HIPAA, Telemedicine, SMS notification.
- No e-signature or timestamp capture for physician decisions. The completion cards use `new Date().toLocaleTimeString()` for display only.

#### Notable / inconsistent

- `hideAll()` (L979) does not include `editrx-panel`, so the Edit Rx panel stays open when another action is chosen or on Cancel. This is a prototype bug.
- Settings toggles have both inline `onclick` toggling and an `addEventListener` toggle (L1076). Each click toggles twice, so the toggles appear not to change. Two toggles have no inline onclick and flip once.
- Dates are inconsistent:
  - The queue is dated Apr 11, 2026, but the triage modal says "Today, Saturday Apr 18, 2026" with IDs dated 20260418.
  - The message thread says the visit completed Apr 7 with Macrobid, while the same patient's UTI visit is still pending on Apr 11.
- Diane F. appears in the queue as a Birth Control (Sprintec) refill, but her message reads "Day 3 Bactrim — still have burning".
- The Reject panel SMS text differs from the live-system step 5 SMS text.
- The Refer action has no reason or notes capture.
- `TLOG_DATA` holds 7 records, but the stat tile says 47 this month.
- "CCM Panel" badge says 12, while the Phase 3 page says 34 enrolled.
- Typos: "Amoxiillin", "protocal".
- The Bactrim alternative is offered despite the documented sulfa allergy, with a label only and no hard block.
- Chips and sort controls are non-functional. All data is hardcoded demo data.

---

### ecura-phase3-dashboard.html

#### Purpose / screens / navigation / phase

- Title "Ecura Health — Phase 3 Chronic Care Dashboard". Badge "Phase 3 — Chronic Care" (L6, L16).
- "← Dashboard" button links back to `ecura-physician-dashboard.html` (L14).
- Sidebar (L28–41):
  - **Clinical:** "Patient Panel" (3), "Lab Tracking" (2), "Outreach Queue" (5).
  - **Insights:** "Analytics", "Renewals" (4).
- Patient detail is a slide-over overlay (L270–280) that closes on Escape.

#### Physician queue (chronic care panel, L46–115)

- "Chronic Care Panel", "Sunday Apr 12, 2026 · 34 enrolled patients · 3 require attention today".
- Stats: Stable 28, Needs review 3, Flagged 3, Labs overdue 8, Monthly MRR $8,420, Annual run rate $101k.
- Condition tabs: All (34), Hypertension (14), Hyperlipidemia (11), Hypothyroidism (9), Diabetes T2 (7), Anxiety/Depression (5). `filterCond` (L292) only toggles the highlight and does not filter.
- Columns: (traffic light) | Patient | Conditions | Last check-in | Key metric | Trend (sparkline) | Alert | Next refill | Plan | (action).
- **Red/amber/green traffic light per row** (`tl r` / `tl a` / `tl g`), grouped as "FLAGGED ROWS", "NEEDS REVIEW", and "STABLE ROWS".
- Alert chips (exact):
  - red: "⚠ BP elevated", "⚠ TSH elevated", "⚠ Score worsened"
  - amber: "Labs >21 days", "Labs 11 mo old", "LDL trending up", "HbA1c rising"
  - purple: "Silent 42 days"
  - green: "✓ Stable", "✓ Improving"
- Thresholds are only shown as display text: BP goal <130/80; TSH 0.5–4.5; LDL <100; HbA1c <7.0; GAD-7 severe ≥15. There is no configurable logic.
- Action buttons: "Review" for flagged rows, "View" for others.
- No SLA timers.

#### Visit review actions (patient detail overlay, PATIENTS object L298–466)

- Physician action buttons vary by patient:
  - "⚠ Flag & message patient"
  - "Refer — in-person today"
  - "Approve refill"
  - "Send portal message"
  - "Hold refill — TSH elevated"
  - "Refer to endocrinologist"
  - "Send urgent outreach"
  - "Refer — mental health eval"
  - "Portal message"
  - "Approve next refill"
  - "Request BMP labs"
  - "Auto-approve next refill"
  - "Send check-in message"
  - "Request lipid panel before refill"
  - "Approve thyroid refill now"
  - "Flag — HbA1c review"
  - "Approve HTN refill"
  - "Message re: diet/lifestyle"
  - "Auto-approve refill"
- None of these buttons have handlers.
- Hardcoded clinical guidance notes, for example (L342): "⚠ Clinical note: BP 162/98 with morning headache requires in-person evaluation before refill approval… Do not auto-approve this refill cycle."
- No rejection reasons, eRx steps, or pharmacy selection.

#### Messaging

- "Outreach Queue" (L139–203): "Patients who need a proactive message from Ecura Health".
  - Stats: Silent 30+ days, Labs reminder, Refill due, Sent this week.
  - Items with actions: "Send urgent outreach", "Flag for referral", "Send lab follow-up message", "Hold refill pending review", "Send lab reminder SMS", "Send portal message", "Send refill reminder", "Request lipid panel first", "Send proactive lab reminder", plus "Send all pending".
- No message content, templates, windows, or thread rules.

#### ID verification

Not present.

#### Phase 3 features shown

- Chronic care management (HTN, hyperlipidemia, hypothyroidism, DM2, anxiety/depression).
- Patient self-reported check-ins with timeline.
- Metric trend charts (BP, TSH, GAD-7).
- **Lab Tracking** (L118–136):
  - Columns: Patient, Condition, Lab required, Last result, Last date, Status, Next due.
  - Statuses: "⚠ Elevated", "⚠ Not submitted", "Overdue", "Due soon", "11 months old", "✓ Current".
  - "Send reminder" per row; "Send lab reminders" and "Export overdue list" at the top.
- **Outreach Queue** for silent patients, labs, and refills.
- **Refill gating by labs**: for example "next refill should be withheld until lab is received" (L171), and "Annual kidney function check required before renewing lisinopril" (L195).
- **Auto-approve refill eligibility** for stable patients.
- **Subscription Renewals** (L249–264):
  - Columns: Patient, Plan, Conditions, Renewal date, Annual value, Status.
  - Actions: "Contact patient", "Review before renewing", "Hold — TSH elevated", "Auto-renew".
- **Panel Analytics** (L206–246): enrollment by condition, plan mix revenue, clinical control rates, engagement/retention (check-in compliance 87%, lab submission 76%, renewal 94%, 8 physician min/patient/mo, "$31/hr" effective rate).

#### Pricing (Phase 3 subscriptions)

- Plans: "Quarterly" and "Annual".
- Panel row prices: Quarterly $149 / $199; Annual $299 / $349.
- Analytics labels: "Annual ($299–349)", "Quarterly ($99–199)" (L219–220). The $99 tier appears only there.
- Check-in history: "Quarterly check-in · Refill approved · $199 charged".

#### Audit / compliance

None shown beyond the "Self-reported" labels.

#### Notable / inconsistent

- James Torres:
  - The panel shows "Quarterly / $149" (L91), but the detail view and renewals show $199 (L300, L257).
  - His HbA1c was drawn Feb 14 per the lab table, but the check-in on Mar 1 cites HbA1c 7.4%.
- David Lee: "Quarterly · $149" shows an annual value of "$596/yr" (4×149), while other quarterly plans show $796 (4×199). This is consistent arithmetic but mixed tiers.
- Maria Rodriguez's annual plan shows an "Annual value" of $349/yr, and her renewal is "Due in 6 days" despite her Sep 2025 enrollment.
- Sarah Monroe has an HTN annual plan ($299) here, while she is a UTI first-visit patient in the UC queue (shared demo persona). Her "Next refill May 1" contradicts "next refill in August" in her clinical note (L438).
- The "Michael Reed" avatar text is "MR2".
- Amy Patel's row has no onclick, and Michael Reed's View button only stops propagation.
- The condition filter is non-functional, and "View all →" does nothing.
- All data is hardcoded.

---

### ecura-work-note.html

#### Purpose / screens / navigation / phase

- Patient-facing "Work Note Request — Ecura Health"; nav tag "Work / School Note Request" (L6, L14).
- The logo links to `ecura-patient-portal.html`. Login links to `ecura-register.html` ("Create a new account →") and `ecura-reset.html` ("Reset it here").
- At the end, "Go to my patient portal →" links to `ecura-patient-portal.html` (L465).
- Flow: Sign in, then Steps 1–8, then the Summary. The progress bar labels (L603–614) are "Note limits", "Note type", "Condition & symptoms", "Symptom status", "Absence dates", "Your details", "Note format", "Review & submit".
- No phase label.
- Login has no validation: `startVisit()` simply goes to step 1.

#### Questionnaire order (exact)

1. **Step 1 "Note usage and limits"** (L51–103)
   - Intro: "Ecura Health work and school notes are subject to the following limits per patient. Please confirm your usage before proceeding."
   - Meters: "Notes this month 0 of 1 used", "Notes this 6-month period 1 of 3 used", "Notes this year 1 of 6 used".
   - Notice: "Limits: **1 per month · 3 per 6 months · 6 per year** · Maximum **5 consecutive days** per note · No backdating".
   - "This service is not appropriate for:" FMLA leave documentation; Workers' compensation claims; Short-term or long-term disability insurance; State or federal disability programs; Legal proceedings or court documentation.
   - The hidden hard stop "Note limit reached" reads: "You have reached the maximum number of work notes allowed for this period. Please contact your primary care physician for additional documentation."
2. **Step 2 "What type of note do you need?"**
   - "Work Note": "For employer absence documentation. Excuses absence from work due to medical illness."
   - "School Note": "For school, college, or university absence documentation."
3. **Step 3 "What condition caused your absence?"**
   - Condition options:
     - Acute gastroenteritis — GI illness
     - Upper respiratory infection (URI / common cold)
     - Influenza-like illness
     - Acute sinusitis
     - Acute bronchitis
     - Viral pharyngitis — sore throat
     - Migraine
     - Acute back or musculoskeletal pain
     - Generalized viral illness or fever
   - The patient must then select **at least two** symptoms from a per-condition list (SYMPTOM_MAP, L658–668). Warning text: "Please select at least two symptoms to continue."
4. **Step 4 "How are your symptoms now?"**
   - Options: Improving / Resolved / Worsening.
   - Worsening is a hard stop, "In-person evaluation recommended": "Worsening symptoms require clinical evaluation that cannot be performed asynchronously. Please see your primary care physician or visit an urgent care clinic today. Work notes are not issued when symptoms are worsening."
   - Optional "Did you have a fever?": No fever / Yes — I had a fever / I did not take my temperature, plus an optional °F value (min 97, max 106).
5. **Step 5 "Absence dates"**
   - Fields: "First day of absence" and "Return-to-work date".
   - Text: "No backdating — the start date cannot be before today." Notice: "The first day of absence must be today or a future date. Retroactive notes covering past absences are not issued through this platform."
6. **Step 6 "Note details"**
   - Fields: full legal name ("As it appears on your ID"), DOB, Employer or school name (optional), Supervisor or administrator name (optional).
   - Under-18 hard stop: "Must be 18 or older — Work and school notes are available to patients 18 years of age and older only. Please contact your physician or school nurse for documentation."
7. **Step 7 "Note format preference"**
   - Notice: "General notes protect your privacy. Under HIPAA you are not required to disclose your diagnosis or symptoms to your employer…"
   - "General Note": "Dates only. No diagnosis or symptoms."
   - "Clinical Note": "Includes condition and symptoms."
   - A receipt summary appears after selection.
8. **Step 8 "Review and submit"**, with 5 mandatory consents (L368–372):
   - "I confirm that the symptoms I reported are accurate and that I am not knowingly misrepresenting my medical condition to obtain a work or school note."
   - "I understand that this note is issued based on my self-reported symptoms reviewed asynchronously by a licensed physician. No physical examination was performed."
   - "I confirm that this note is for standard employer or school absence documentation only and I will not use it for FMLA, workers' compensation, disability insurance, legal proceedings, or any insurance documentation."
   - "I understand that my note will be generated and placed in my patient portal after physician approval, and that I will be charged $39.99 at that time."
   - "I confirm that the absence dates I selected are accurate and that I am not requesting documentation for dates in the past."
   - Submit button: "Submit request →".

#### Eligibility / hard stops

- Age under 18 (step 6).
- Worsening symptoms (step 4).
- Fewer than 2 symptoms (step 3).
- Backdating (step 5): "Backdating is not permitted — The start date cannot be before today. If you missed work yesterday or earlier, please contact your primary care physician for documentation of past absences."
- More than 5 days (step 5): "Maximum 5 consecutive days — Work notes through Ecura Health cover a maximum of 5 consecutive days. For longer absences please see your primary care physician."
- Return date not after start: "Return date must be after the start date."
- Note-frequency limits: displayed but **not enforced**. The `limitOk` hard stop is never shown by any JS.
- Excluded uses (FMLA and the others listed in step 1) are covered by consent only.

#### Date limits

- Start date must be today or later. The `min` attribute is set only after the first `onchange` (L728), and the "today" comparison uses `toISOString()` (UTC), so it can be off by one day near midnight in US timezones.
- (return − start) must be ≤ 5 days (L745–750). The return date is treated as exclusive, so "5 consecutive days" means a return date up to 5 days after start (start Mon, return Sat is allowed).

#### Note content template (exact; L842–854 and L944–952)

- Title: "MEDICAL EXCUSE NOTE — WORK ABSENCE" or "MEDICAL EXCUSE NOTE — SCHOOL ABSENCE".
- Header: "Asynchronous Telemedicine Platform", NOTE ID `EH-<year>-<random 4 digits>` (generated client-side), ISSUED date.
- Fields: Patient Name, Date of Birth, optional "Employer / School", optional "Attn" (supervisor).
- **General format:** "This is to certify that **[Name]** contacted Ecura Health on [today] and reported a medical illness. A licensed physician reviewed the reported symptoms and determined that a medical excuse is appropriate. **[Name]** is excused from [work|school] for the period of **[Start] through [Return]**. Return to [work|school] is expected on [Return]. No physical examination was performed."
- **Clinical format:** same text, but "…reporting symptoms consistent with **[Condition]**." replaces "and reported a medical illness". It adds the rows Condition / Symptoms / Symptom Status.
- The fever and temperature answers are collected but not used in the note.
- Fixed footer:
  - "**Telehealth Disclosure:** This note was issued following a review of a structured symptom report submitted by the patient through Ecura Health, an asynchronous telemedicine platform. No physical examination was performed. The physician reviewed the patient's self-reported symptom history and issued this documentation based solely on that information."
  - "**Scope Limitation:** This note is issued for standard employer or school absence documentation only. It is not appropriate for FMLA leave, workers' compensation, short or long-term disability, insurance documentation, or legal proceedings."
  - Signature block "Physician Signature", "NPI: [Pending approval] · License: [Pending approval]".
  - "NOT FOR USE WITH: FMLA · Workers' Compensation · Disability Insurance · Legal Proceedings".
- The sample note is labelled "Sample Generated Work Note (To developers)", with the text "…The finalized note will contain the physician's name, NPI, and signature. Patients do not see this sample note here." (L421–423).

#### Pricing / delivery

- **$39.99**, charged on physician approval only (consent text, L383, L408).
- Summary (L399–414): "Your physician will review and respond within 2 hours."
  - Notification: "SMS when approved".
  - "Note available: Patient portal — download as PDF".
- Reminder: "Once your note is generated and placed in your portal it is **locked and cannot be modified**. If you need to make changes to the dates or details, please contact Ecura Health through the portal before the note is issued."
- Home care tips per condition are shown after submit (HOMECARE, L472–580). Example (URI): "Avoid returning to work or school until fever-free for 24 hours without fever-reducing medication".

#### Physician side / messaging / ID verification

- No physician review UI for work notes exists in any of the 3 files.
- No messaging.
- No ID or selfie upload in this flow. The legal name is self-entered "As it appears on your ID", and the DOB is self-entered and used only for the 18+ check.

#### Audit / compliance

- 5 attestation checkboxes.
- Telehealth disclosure and scope limitation on the note.
- The note is locked after issue.
- Physician NPI, license and signature are added on approval.
- No consent timestamps are captured in the prototype.

#### Notable / inconsistent

- The usage meters are hardcoded ("in production these pull from the patient record", L58), and the limit hard stop is never triggered.
- Name, condition and employer values are inserted with `innerHTML` in the certify text (L856, L954). This is fine for a prototype, but the build needs output escaping.
- `buildReceipt` and `buildNoteDisplay` each generate a different random note ID.
- `pickFormat` clears the `.sel` state on all `.note-type-grid .note-type-card` elements, including the step-2 type cards. This is visual only; the `noteType` variable is kept.
- The login does not authenticate.
- Fever data is captured but not used.
- School notes are also 18+ only, which may conflict with the student use case. Worth confirming with the client.


---

## Prototype digest, part 6: messaging and patient portal

Source: `html-nocss/` copies (CSS and base64 removed). The files were read as text only and never executed. Line numbers (L) refer to the `html-nocss` copies.

Across the files:

- **Thread model.** None of the four prototypes has a 7-day messaging window, 72-hour window, thread lock, close/reopen rule, attachment/photo upload, or ID verification (ID document or selfie).
- **Pricing.** No file has a refill price ($49.99), a 2-condition price, or a subscription. The only price anywhere is **$39.99 per visit**, in the patient portal.
- **Patient messaging style.** Patient messaging is **structured-first with free-text fallbacks**. The physician side (message-center) is **free text plus editable predefined templates**.

---

### ecura-enhanced-messaging.html

#### Purpose / screens / navigation / role

- Title "Message Your Physician — Ecura Health" (L6). **Role: patient.**
- The logo links to `ecura-conditions.html` (L13). The nav pill says "Physician on call" (L16).
- Condition tabs (L23-27): "Genital Herpes", "Shingles", "Birth Control", "ED / PE", "Facial Acne". Switching tabs resets the form (L191-225).
- Each condition has a hardcoded visit card (L34-73):
  - "Genital Herpes Treatment — Valacyclovir 500mg", "Visit date: Apr 5, 2026 · CVS Pharmacy #1042 · Day 4 of treatment"
  - "Shingles — Valacyclovir 1000mg", Walgreens #2210
  - "Birth Control — Sprintec (norgestimate/ethinyl estradiol)"
  - "Erectile Dysfunction — Sildenafil 50mg"
  - "Facial Acne — Tretinoin 0.025% cream"
- 3-step wizard, "Step 1 of 3" (L76-143):
  1. Topic
  2. Condition-specific intake
  3. "Review and send"
- Other panels: an urgency panel, an auto-response panel, and a submitted state.

#### Messaging model

- **Structured-first.**
  - Step 1 topics (L96-115):
    - "My symptoms are not improving"
    - "I am experiencing a side effect"
    - "I have a question about my medication"
    - "Something else"
  - The Step 1 notice (L92): "For prescription questions — dosing, interactions, refills — your pharmacist at [pharmacy] is available 24 hours a day. For emergencies, call 911."
- **Step 2 options per condition/topic, exact wording.**
  - **Herpes / not_improving** (L266-290):
    - "Is this your first ever outbreak or a recurrent one?" → "First outbreak" / "Recurrent outbreak"
    - "How many days have you been taking your medication?" → "1–2 days" / "3–5 days" / "I have finished my full course"
    - "How would you describe the lesions right now?" → "Getting better but not fully healed" / "No change since starting medication" / "Getting worse"
    - "Any new symptoms since starting treatment?" → "Fever or chills" / "Difficulty urinating" / "No new symptoms"
  - **Herpes / med_question** (L298-301):
    - "Can I switch to daily suppressive therapy?" (auto-resolves)
    - "Is this medication safe to take long-term?" (auto-resolves)
    - "Does my partner need to be tested or treated?"
    - "Something else"
  - **Shingles / not_improving** (L313-339):
    - "How many days since your rash first appeared?" → "1–3 days" / "4–7 days" / "More than 7 days"
    - "Where is the rash located?" → "Trunk or back" / "Arm or leg" / "Face or forehead" / "Near eye or ear" (tagged "Requires urgent review"; urgent)
    - "How is your pain level compared to when you started?" → "Improving" / "About the same" / "Worse than when I started"
    - "Any of these new symptoms?" → "Vision changes or eye pain" (tagged "Seek care today"; urgent) / "Rash spreading to new areas" / "None of the above"
  - **Birth control / not_improving or side_effect** (L351-354):
    - "I missed one or more pills"
    - "Unexpected bleeding or spotting"
    - "Nausea after taking my pill"
    - "I want to switch to a different formulation"
  - **Birth control / med_question** (L361-363):
    - "What time of day should I take my pill?" (auto)
    - "Can I take this with another medication?" (auto)
    - "Something else"
  - **ED / not_improving** (L375-393):
    - "How many times have you used your medication so far?" → "Once" / "2–3 times" / "More than 3 times"
    - "How are you taking it?" → "30–60 minutes before, without a heavy meal" / "With or shortly after a heavy or fatty meal" / "I am not sure of the correct timing"
    - "Have you used alcohol before taking the medication?" → "No" / "Yes — a small amount" / "Yes — a significant amount"
  - **ED / med_question** (L400-403):
    - "When is the best time to take it?" (auto)
    - "Can I drink alcohol while taking this?" (auto)
    - "Can I take more than one dose?" (auto)
    - "Something else"
  - **Acne / not_improving** (L415-433):
    - "How many weeks have you been using your medication?" → "1–3 weeks" / "4–7 weeks" / "8 weeks or more"
    - "How would you describe your skin compared to when you started?" → "Worse than when I started — more breakouts" / "About the same — no noticeable improvement" / "Slightly better but not where I hoped"
    - "Are you experiencing any skin irritation?" → "Dryness, peeling, or redness" / "Significant burning or stinging" / "No irritation"
- **Free text.**
  - Any condition/topic without a branch falls back to a textarea (L439-444) with the hint "Your physician will review this message within 24 hours."
  - Fallback cases include: herpes side_effect/other, shingles side_effect/med_question/other, ED side_effect/other, acne side_effect/med_question/other, and BC other.
  - Continue stays disabled until there are **at least 15 characters** (L444). There is no maximum.
  - Step 3 also has an optional textarea, "Add any additional detail (optional)" (L695-697).
- **Who can initiate:** the patient only.
- **Attachments/photos:** not present.
- **Character limit:** 15-character minimum only.
- **Time windows / thread lock / close / reopen:** not present.
- **Auto-replies (`AUTO_RESPONSES`, L488-524, plus inline functions).** Each appears in a panel tagged "Sent to your portal" (L160).
  - Keys: herpes_suppressive, herpes_longterm, bc_timing, bc_interaction, ed_timing, ed_alcohol, ed_dose.
  - Acne "purge" (L600-610) fires when weeks = 1–3, or weeks = 4–7 and skin is worse (L568-577).
  - BC nausea (L612-619).
  - BC missed pills, a 3rd question with options "I missed 1 pill" / "I missed 2 pills in a row" / "I missed 3 or more pills" (L621-649).
  - BC bleeding:
    - "Less than 3 months" → auto-response.
    - "3 months or more" → physician review (L651-679).
  - ED "With or shortly after a heavy or fatty meal" → ed_timing auto-response (L591-594).
  - Notes shown to the patient include:
    - "This response was generated automatically. No physician review required."
    - "Automatically resolved based on standard missed pill protocol. No physician review required."
  - Example text (ed_dose, L521): "one 50mg tablet as needed, and no more than once in any 24-hour period".
- **Escalation / red flags (L538-552).** Only 2 urgent triggers exist:
  - Shingles rash "Near eye or ear": "A shingles rash near the eye or ear requires same-day in-person evaluation. ... Please go to an urgent care clinic, emergency room, or ophthalmologist immediately."
  - Shingles "Vision changes or eye pain": "Vision changes or eye pain during a shingles outbreak require emergency evaluation. Please go to an emergency room or ophthalmologist today — do not wait."
  - Generic fallback: "This symptom requires prompt in-person evaluation. Please seek care today."
  - Buttons: "Call 911 now" (tel:911) and "← I am not in an emergency — go back" (L149-150).
- **Response SLA:** "within 24 hours" (L170, L441, L699).
- **Notifications:** "Your physician has been notified" (L170). No email/SMS wording.
- **Reference ID:** generated as `MSG-` plus the last 8 digits of Date.now() (L708).

#### Patient portal items

Not present: dashboard, visit statuses, refills/prices, ID verification, profile, payment, subscriptions, deletion.

#### Exact patient-facing / regulatory wording

- L92: "For emergencies, call 911."
- L170: "Message sent to your physician" / "Your physician has been notified and will review your message. You can expect a response within 24 hours through your Ecura Health portal. If your symptoms worsen significantly, please seek in-person care or call 911."
- L373 (ED): "All responses are completely confidential and protected by HIPAA."
- L264: "These questions help your physician understand your situation before reviewing your message — so they can respond without needing to ask you anything further."
- Consent text: not present.

#### Notable / inconsistent

- **Weak red-flag coverage.**
  - The herpes options "Fever or chills" and "Difficulty urinating" (L288-289) are **not** flagged urgent.
  - The ED answer "Yes — a significant amount" (alcohol) is not escalated.
  - Acne "Significant burning or stinging" goes to normal review.
- **Urgent panel title mismatch.** The static title is "Seek immediate care" (L147), but JS overwrites it with "Seek in-person care today" (L549).
- **`hideUrgency()` side effects (L554-563).** It deselects **all** selected options on the page and only deletes `rash_location`/`new_sx`. Earlier answers are visually cleared but kept in `answers`.
- **Send button stays visible during extra questions.** On the BC missed-pill and bleeding question screens, the static "Send message" button (L141) remains visible below the injected options. A patient could submit without answering.
- **Malformed markup.** The bleeding options (L657-658) are missing a closing `</div>` on `opt-radio`.
- **Auto-resolve buttons record no answer.** BC and ED med-question auto buttons do not call `setA`.
- **Stub.** `checkAcneAutoResolve()` (L480-485) is an empty stub.
- **Demo data.** All visit data is hardcoded (VISITS, L182-188).
- **Different condition set.** This prototype covers herpes, shingles, BC, ED/PE and acne. The other two messaging prototypes are UTI-only.

---

### ecura-message-center.html

#### Purpose / screens / navigation / role

- **Role: physician.** Header: "Ecura Health — Message Center", "Physician Dashboard", "Dr. [Your Name]" (placeholder, L13-15).
- Sidebar (L23-51):
  - Clinical: "Pending Visits" (badge 7), "Messages" (badge 4, active), "Completed", "Referred"
  - Admin: "Templates", "Settings"
  - All items except Messages just call `alert('Navigate to: …')`.
- No links to other `ecura-*.html` files.
- Stats tiles (L59-63): "4 Unread", "2 Needs reply", "1 Side effect", "18 Auto-resolved", "94% Auto-resolve rate".
- Filter tabs: "All" / "Needs reply" / "Auto-resolved" (L73-75).
- Layout: message list, detail thread, and a patient sidebar.

#### Messaging model

- **Physician replies are free text** in a textarea, "Type your reply, or select a template above…" (L173).
- **Templates fill the textarea, and the text stays editable before sending.** This is the "customizable replies" pattern (`useTemplate`, L378-385). Template buttons by message:
  - Sarah (side effect, L155-158):
    - "Pyridium — orange urine (normal)"
    - "Side effect is expected"
    - "Recommend in-person care"
    - "Refer to pharmacist"
  - James (refill, L203-205):
    - "Start a new visit for refill"
    - "Not eligible — in-person needed"
    - "Contact pharmacy directly"
  - Diane (not improving, L284-286):
    - "Seek urgent care now"
    - "Day 3 — still within normal"
    - "Recommend urine culture"
  - Full template text is at L356-376.
- **Message categories shown:**
  - "⚠ Side effect concern"
  - "↺ Refill request"
  - "✓ Auto-resolved"
  - "⚠ Symptoms not improving"
  - "Prescription status"
- **Auto-resolved thread example (Linda, L253-257).** Labeled "Ecura Health (automated)", "Auto-response", "Sent automatically · No physician review needed". It is followed by a patient follow-up message in the same thread, so threads appear to stay open after auto-resolution.
- **Actions:**
  - "Mark resolved" (alert: "This would remove it from the "Needs reply" queue and update the chart.", L401-403)
  - "Reply"
  - "Flag urgent" (Diane only, L278; **no handler**)
  - "View chart" (Linda; no handler)
- **`sendReply` alert (L397):** "Reply sent to patient. In the live system, this would: • Deliver the message to the patient's secure portal • Log the reply in the medical record • Update the message status to Resolved". So **sending a reply auto-resolves** the message.
- **Empty reply:** blocked with "Please type a reply or select a template first." (L396).
- Reply footer: "Reply goes to patient's secure portal · Logged in chart" (L175).
- **Who can initiate:** only patient-initiated threads are shown. There is no physician "new message" control.
- Not present: attachments/photos, character limits, time windows, thread lock/reopen, response SLA, email/SMS wording.
- **Escalation:** the "Flag urgent" button only, which is non-functional. The template `seek_care` text: "...seek in-person evaluation at an urgent care or emergency room. This is not something that can be safely managed through our platform at this time. Please do not delay — if your symptoms are severe, call 911 or go to your nearest emergency room." (L361).

#### Patient portal items

- **Patient sidebar (Sarah only, L310-348):**
  - "DOB: Aug 14, 1992 · Age 33"
  - Current visit
  - Allergies: "Sulfa drugs", "Penicillin"
  - Current meds: "Loratadine 10mg"
  - Visit history with status "Treated"
- Everything else listed in the task: not present.

#### Exact wording

- Templates (L357-375). Examples:
  - `refill_start_new_visit`: "To request a refill, please start a new visit through the Ecura Health portal and select your condition. The follow-up form is shorter than the initial intake..."
  - `refill_pharmacist`: "...your pharmacy can request a refill authorization on your behalf..."
- Consent / disclaimer: not present.

#### Notable / inconsistent

- **Templates hardcode patient first names** ("Hi Sarah," "Hi James," "Hi Diane,"). Real templates would need merge fields.
- **Clinical date error in a template.** `no_improve_urgent` says "you completed a 3-day course of Bactrim DS", but Diane is "Day 3 of treatment" (L289, L371).
- **Missing details.** Michael R., Tom W. and Amy L. have list items but **no detail panels**, so clicking shows nothing. Only Sarah has a patient sidebar.
- **Stats don't match the list.** "4 Unread" vs 3 unread items; "18 Auto-resolved" vs 4 listed.
- **Medication mismatch for Sarah.** Her header says "Pyridium 200mg prescribed" (L141), while the system message says "Macrobid 100mg + Pyridium 200mg" (L162).
- **Uncovered condition set.** Conditions here are UTI, Male Hair Loss (Finasteride 1mg, 30-day supply) and Yeast Infection (Fluconazole). None of them appears in enhanced-messaging.
- **Diane lacks "Mark resolved".**
- **Fragile code.** `showMsg` relies on the global `event` (L416).

---

### ecura-patient-messaging.html

#### Purpose / screens / navigation / role

- **Role: patient** ("Sarah M."). Title "Message Your Physician — Ecura Health".
- The back/logo link goes to `ecura-patient-portal.html` (L13).
- Visit card: "UTI Visit — Apr 7, 2026", "Macrobid 100mg · Pyridium 200mg · CVS Pharmacy #1042", status "Prescription sent" (L29-31).
- 3-step wizard plus urgent, auto-response and submitted panels. The wording matches enhanced-messaging, but the content is UTI-specific.

#### Messaging model

- **Structured-first. Step 1 topics (L49-101):**
  - "My prescription hasn't arrived at the pharmacy"
  - "I have a question about my medication"
  - "I'm experiencing a side effect"
  - "My symptoms are not improving"
  - "I need a refill"
  - "Something else"
- **Step 2 by topic:**
  - **rx_status** (L196-201), "When did you submit your visit?":
    - "Today — less than 4 hours ago"
    - "Today — more than 4 hours ago"
    - "Yesterday or earlier"
  - **medication_q** (L210-213):
    - "Can I take this with another medication?"
    - "Dosing or how to take it"
    - "How long to take it / do I need to finish it?"
    - "Something else about my medication"
  - **side_effect** symptom cards (L222-229):
    - "Orange or red urine"
    - "Nausea or upset stomach"
    - "Rash or skin reaction"
    - "Trouble breathing or chest pain"
    - "Facial swelling"
    - "Yellowing of skin or eyes"
    - "Headache or dizziness"
    - "Something else"
  - **not_improving** (L238-241):
    - "Less than 24 hours"
    - "1–2 days"
    - "3 days"
    - "I've finished the full course"
  - **refill** (L250-251):
    - "Macrobid 100mg or Pyridium 200mg"
    - "A medication from a previous visit"
  - **other** → free text (L256-262).
- **Free text and character limit.**
  - The "other" topic uses a textarea. Continue enables at **≥10 characters**.
  - A counter shows "**0/500 characters**", but there is **no `maxlength`**, so the 500 limit is display-only (L260-261).
  - Step 3 adds an optional or descriptive textarea on review paths (L378-393).
- **Auto-resolve (L301-350).** Panel tag "Response sent to your portal" (L150). Auto-resolved selections:
  - today_recent, interaction, dosing, duration
  - refill_this, refill_other (**refills always auto-redirect to "start a new visit"**; no refill purchase flow)
  - day1, day2
  - Detail line for refill_other: "All refill requests require a new clinical intake for patient safety."
- **Physician-review paths (L377-395):**
  - orange_urine
  - nausea
  - rash ("Your message will be prioritized", "priority review")
  - day3 / finished
  - today_old / yesterday ("Prescription status — delay beyond 4 hours")
  - everything else ("General inquiry")
- **Escalation (L281-292).** These symptom cards are urgent:
  - breathing: "Difficulty breathing or chest pain after starting a medication can be a sign of a serious allergic reaction. Do not wait — call 911 or go to your nearest emergency room immediately."
  - swelling: "Swelling of the face, lips, or throat is a sign of a potentially life-threatening allergic reaction called anaphylaxis. Call 911 immediately."
  - yellow_skin: "Yellowing of the skin or eyes (jaundice) can indicate a serious liver reaction. Stop your medication and seek in-person care today — go to urgent care or the emergency room."
  - Panel title "Seek immediate care". Buttons: "Call 911" and "I'm not in an emergency — go back" (L136-140).
- **Time windows:** a **4-hour** pharmacy-receipt threshold, with "1–3 hours" processing (L199-200, L304). No 7-day or 72-hour windows.
- **SLA:** "Expected response: within 24 hours" (L398).
- Not present: attachments, thread lock/reopen, email/SMS.

#### Patient portal items

Not present, apart from the visit card.

#### Exact wording

- Submitted (L417): "Your physician has been notified and will review your message. You can expect a response within 24 hours through your Ecura Health portal. In the meantime, if your symptoms worsen significantly or you experience a medical emergency, please call 911 or go to your nearest emergency room."
- Review summary rows: "Related visit: UTI — April 7, 2026", "Physician: Ecura Health MD" (L402-403).

#### Notable / inconsistent

- **Stale-state bug.** `step2Data` is never reset when the topic changes, and `key = sel || sym` (L354). Example: a patient picks "Can I take this with another medication?", goes back, and picks the "Orange or red urine" side effect. They get the **interaction auto-reply** instead of physician review.
- **Raw filename shown to the patient.** The refill auto-text includes "Start a new visit at: ecura-conditions.html" (L328).
- **Demo data.** The reference and date are hardcoded: "Message logged · April 9, 2026 · Reference: MSG-20260409-SM-001" (L418). Rx ref is "EH-20260407-SM".
- **Unrouted symptoms.** "Headache or dizziness" and the side-effect "Something else" have no tailored path. They fall to "General inquiry" with an empty textarea.
- **Red-flag gap.** A rash is not escalated even though the patient's record (portal) shows a sulfa allergy.
- **Comparison with enhanced-messaging:**
  - Here: 6 topics (adds rx-status and refill), a 10-character minimum with a 500 counter, and urgent triggers for anaphylaxis/jaundice.
  - Enhanced: 4 topics, a 15-character minimum, and shingles eye-only urgency.
  - The same urgent panel says "Call 911" here vs "Call 911 now" there.

---

### ecura-patient-portal.html

#### Purpose / screens / navigation / role

- **Role: patient** ("Hello, Sarah"; "Sarah Monroe"; "Patient since September 2025 · New Haven, CT"; L20, L36-37).
- Badge: "Same physician · Every visit" (L40).
- Screens (L31-534), with a bottom tab bar (L540-563):
  - Home
  - My Visits
  - Messages (embedded copy of the patient-messaging wizard)
  - My Prescriptions
  - Account
- Links:
  - Quick action "Messages" → `ecura-patient-messaging.html` (L115). This is inconsistent with the bell/tab, which open the in-page messages screen.
  - "New visit" / "+ New visit" → `ecura-conditions.html` (L120, L150).

#### Messaging model

- The Messages screen embeds the same wizard as `ecura-patient-messaging.html` (L204-360, JS L843-1121), with identical options, auto-replies, urgent text, the 10-character minimum and the 500 counter.
- **Dead code: a second compose flow.** The `openCompose`/`goStep3msg` code (L765-837) references elements that do not exist (`composeSheet`, `cs-next1`, `cs-step2-content`, `cs-summary`). Its unique text includes the pharmacist tip: "Your pharmacist is your fastest resource for medication questions. CVS Pharmacy #1042 is available 24 hours a day ... at no cost. CVS Pharmacy: (203) 555-0100 · 123 Main St, New Haven" (L793-795).
- **Thread data defined but never rendered.** `THREADS` (L688-732) is defined, but `msg-list-view`/`thread-view` do not exist in the markup. Thread titles:
  - "Re: Question about my medication"
  - "Your visit is complete — Seasonal Allergies"
  - "Re: Orange urine after Pyridium"
  - Auto messages carry the chip "Automatic response".
- Badge: "1 unread message". The badge clears when Messages is opened (L591-592).
- Not present: attachments, thread lock, 7-day window.

#### Patient portal

- **Dashboard (Home):**
  - Active visit card: "UTI Visit", "Submitted today at 9:04 AM · Visit #EH-0411-047", status "Under review".
  - Notice: "Your physician is reviewing your information. You will receive a text message as soon as a decision is made. Most visits are completed within 2 hours." (L59)
  - Progress "Step 2 of 3" with steps (L71-82):
    - "Your information was submitted successfully"
    - "Your physician is reviewing your chart"
    - "Prescription sent to pharmacy — pending"
  - "Previous visit" card, quick actions, and a "How Ecura Health works" card (L133-137):
    - "Who reviews your visit: The same physician, every time"
    - "Response time: Within 2 hours"
    - "Payment: Only charged on approval"
    - "Cost per visit: $39.99"
    - "Prescription delivery: Sent directly to your pharmacy"
- **Visit statuses (exact):** "Under review", "Completed", "Pending" (Rx), "Prescription approved" / "Prescription approved & sent".
  - Rejected/referred is mentioned only in the payment note and SMS settings. There is no status badge for it.
- **Visits list:**
  - Active: UTI April 11, 2026, "Physician reviewing · Expected response within 2 hours"
  - Past: Seasonal Allergies (Jan 12, 2026, "$39.99 charged") and UTI (Sep 3, 2025, "$39.99 charged")
  - Overlays at L606-670.
- **Prescriptions (L367-448).**
  - Pending: Macrobid 100mg, "1 capsule twice daily with food", "5 days · #10 capsules", "Refills: None", with the note "This prescription will be sent to your pharmacy once your physician approves your visit. You will be charged $39.99 at that time." (L387)
  - Pending: Pyridium 200mg, "2 days only · #6 tablets", "Turns urine orange — this is normal".
  - Past: Loratadine 10mg ("Refills: 2 remaining") and Macrobid (Sep 2025).
  - **No refill request button, refill price, or order history.**
- **ID verification (document vs selfie):** not present.
- **Profile fields (L470-475):**
  - Full name
  - Date of birth
  - Email address
  - Mobile number
  - State of residence (select: Connecticut / Massachusetts / New York)
  - Button: "Save changes" (no handler)
- **Pharmacy:** "Preferred pharmacy" CVS Pharmacy #1042, 123 Main St, New Haven, CT 06510, with a "Change pharmacy" button (no handler, L489).
- **Payment:**
  - $39.99 per visit, "Only charged on approval".
  - Overlay (L648): "Your card will only be charged ($39.99) if your physician approves this visit and issues a prescription. There is no charge if your visit is rejected or if you are referred for in-person care."
  - Payment method management: not present.
  - Subscriptions: not present.
- **Notifications (L496-516):** toggles, all on by default:
  - "SMS notifications — Text when your visit is approved, rejected, or needs a response"
  - "Email notifications — Email copy of all visit summaries and receipts"
  - "Visit receipt emails — Automatically email receipt after each approved visit"
- **Privacy & consents (L523-526):**
  - "HIPAA consent: Signed · Sep 3, 2025"
  - "Telemedicine consent: Signed · Sep 3, 2025"
  - "SMS opt-in: Opted in · Sep 3, 2025"
  - Button "View consent documents" → alert "Contact support to update consent records."
- **Account deletion / records request:** not present. Only "Sign out" (alert).

#### Exact patient-facing / regulatory wording

- Payment note (L648), quoted above.
- "You will receive a text message when a decision is made." (L637)
- Messaging submitted text (L1093), the same as patient-messaging, including "please call 911 or go to your nearest emergency room."
- Urgent texts: the same as patient-messaging (L960-962).

#### Notable / inconsistent

- **The script block has JS syntax errors in the original file too** (checked against `html/ecura-patient-portal.html`, L1132/L1188):
  - `THREADS` strings use single quotes containing literal line breaks and an unescaped apostrophe ("It's a bit alarming", L693-704).
  - The regex `/\n/` is split across lines (L749-750).
  - Any one of these would stop the whole `<script>` from parsing, so none of the portal's JS would work: tabs, overlays and the messaging wizard. This is my reading of the code; I did not execute it.
- **Undefined calls and duplicates.**
  - `showScreen('messages')` calls `showStep()` and `setProgress()`, which are **not defined** in this file (L598-599). It also looks up an `id="submitted"` element that does not exist (the real id is `submittedState`).
  - `selectTopic`, `goStep2` and `goStep` are declared twice. The later messaging-form versions override the compose ones.
- **Date and visit mismatches.**
  - Home/visits/Rx say the current UTI visit was submitted **April 11, 2026** (#EH-0411-047) and is "Under review" with the Rx "Pending".
  - The Messages screen says "UTI Visit — Apr 7, 2026 … Prescription sent", ref EH-20260407-SM.
  - The dead compose code says the Rx was "sent … today at 9:22 AM".
  - The pyridium thread says the patient "started my medication this morning" on April 11 while the visit is still under review.
- **SLA mismatch.** Visits are "within 2 hours" vs messages "within 24 hours".
- **Not wired up.** The Account "Save changes" and "Change pharmacy" buttons have no handlers.
- **Duplicate toggle handlers.** Toggles get both an inline `onclick` toggle and an `addEventListener` toggle (L501, L840), so each click toggles twice and appears not to change.
- **Demo data everywhere:** a synthetic-looking patient (Sarah Monroe, DOB, phone +1 (203) 555-0142, sarah.monroe@email.com), visit numbers, and a pharmacy phone.

