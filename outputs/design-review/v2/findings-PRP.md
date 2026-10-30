# Findings: page prototypes (slate, conditions, all-conditions, patient-portal, patient-messaging, physician-dashboard, message-center) vs design

Probes (read-only) are in `probes/proto-p/`. The lead re-checked PRP-033 in the bundle ("The card is charged only after the pharmacy confirms it received the prescription."). Prototypes rank lowest in source precedence; where the design follows a later client decision, the row is Needs Clarification. No Phase 3 features appear in the design.

| ID | Module / Screen | Requirement (quote + doc) | Design actual (quote + evidence) | Discrepancy | Severity | Status | Recommendation / clarification |
|---|---|---|---|---|---|---|---|
| PRP-001 | Home + all condition pages | slate: "Takes 1-3 minutes…"; conditions modal: "1 to 3 minutes" | "About 3–5 minutes"; "After 3–5 min of questions" | Intake time differs | Medium | Fail | Confirm the duration; use it everywhere |
| PRP-002 | Home | slate: "available 24 hours a day, 7 days a week" | "within 2 hours during review hours, 7am to 1am ET" (per New Auto-Response Templates, 27-Oct) | Follows a later client doc | Medium | Needs Clarification | Confirm the public wording |
| PRP-003 | Footer (all public pages) | slate: "© 2026 Ecura Health LLC"; Pharmacy Toolkit: "ECURA HEALTH LLC" | "© 2026 Ecura Health PLLC" | Legal entity differs | Medium | Needs Clarification | Confirm the registered name |
| PRP-004 | Home › states | slate: "Available across most U.S. states" | "plans to offer care in California, Connecticut, Florida… Wisconsin" | Copy differs; state list pending (MOM A7) | Medium | Needs Clarification | Confirm launch-state copy |
| PRP-005 | Home › What we treat | slate: 6 groups incl. "Tick bite prophylaxis"; "52 conditions" | Different groups; no Tick bite | Taxonomy differs | Low | Needs Clarification | Confirm (see CIF-GLB-009) |
| PRP-006 | Home › claims | slate: "in under 2 hours", "Leave home? Never" | "typically within 2 hours", "No visit needed" | Softened claims | Low | Needs Clarification | Confirm marketing copy |
| PRP-007 | Home | slate hero, badges, steps, Why us, tables, FAQ, disclaimers | All present | Matches | — | Pass | — |
| PRP-008 | Conditions catalogue + search | conditions.html: "Medical Note: Work / School Note" tile | Not on /conditions, home or categories; search "note" → "No match"; /conditions/worknote exists | Live Work Note can't be found | High | Fail | Add a card or category; make it searchable |
| PRP-009 | Refill condition pages | conditions.html HTN: "Existing HTN diagnosis · Stable on current medication · BMP within 12 months · No recent hospitalization" | "Who it's for: Adults 18 and older…"; "Recent lab: BMP within 12 months · Overdue? You can still continue." | Eligibility criteria missing; lab presented as optional | High | Fail | Show the criteria; confirm the overdue-lab rule |
| PRP-010 | Conditions search | conditions.html search "matches name, tag, medications" | "Macrobid" / "Tretinoin" → "No match" | Medication names not searchable | Medium | Fail | Index medications |
| PRP-011 | Coming soon | conditions.html: ED links to a live intake | ED marked "Soon" | Status differs (no ED CIF) | Medium | Needs Clarification | Confirm launch status |
| PRP-012 | Refill section | conditions.html: "Phase 2 — Refill bridging" | "Prescription refills" (Phase 1 per KD11; rename pending KD23) | Follows a later decision | Medium | Needs Clarification | Confirm the name |
| PRP-013 | Conditions taxonomy | 10 tiles / 11 filters, "51 conditions" (prototypes disagree with each other) | 6 categories, "All conditions 50" | Structure and counts differ | Low | Needs Clarification | Confirm the final list |
| PRP-014 | Work Note page | "1 per month · 3 per 6 months · 6 per year · Maximum 5 consecutive days"; "…or backdated notes" | 3 limits only; no backdated note on the page | 2 limits missing | Low | Fail | Add them |
| PRP-015 | Coming-soon ED | Single strength shown | "Sildenafil 25mg 25mg", "Tadalafil 5mg 5mg" | Strength duplicated | Low | Fail | Fix |
| PRP-016 | Condition pages | Price, $0 if not approved, sex banner, refill exclusions | Present | Matches | — | Pass | — |
| PRP-017 | Portal › Visits | Prototype status "Under review" | List and Payments say "Submitted"; tracker says "Under review" for the same visit | Two labels for one status | Medium | Fail | One status vocabulary |
| PRP-018 | Portal › Home | "Same physician · Every visit" badge; "How Ecura Health works" card | Absent | Reassurance content missing | Low | Fail | Add, or confirm dropped |
| PRP-019 | Portal › Account | 3 toggles incl. "Visit receipt emails"; "Signed · Sep 3, 2025" | 2 toggles; "Signed September 2025" | Toggle missing; date loses the day | Low | Fail | Show full dates; confirm the toggle |
| PRP-020 | Portal › Prescriptions | "will be sent to your pharmacy once your physician approves" | "all 4 prescriptions were sent here" while one is waiting; "VALACYCLOVIR 1G" in capitals | Inaccurate banner; inconsistent casing | Low | Fail | Fix |
| PRP-021 | Patient portal | Prototype screens, payments, profile, consents | Present | Matches | — | Pass | — |
| PRP-022 | Patient messaging | MOM KD19: 7-day window | No window (see MSG-005) | — | Medium | Needs Clarification | Ruling needed |
| PRP-023 | Messaging › side effect | Prototype: 8 options incl. headache, "Something else" | 4 options | Option set differs | Medium | Needs Clarification | Defer to the Messaging Ref |
| PRP-024 | Messaging flow | Prototype: 3 steps, 6 topics, 500 characters | 5 steps, 10 topics, 300 characters (KD18) | Follows a later decision | Low | Needs Clarification | Confirm the topics |
| PRP-025 | Messaging | Visit-specific, urgent option, review step | Present | Matches | — | Pass | — |
| PRP-026 | Physician › queue / red flags | dashboard: "Triage Log — Auto-redirected visits · … Separate from physician queue"; "No physician action required · No charges processed" | No Triage Log; red-flag case in Pending; "Approve despite the red flag? … Override and continue" | Red-flag cases reach the queue and can be approved (KD5–7 differs from both) | High | Needs Clarification | One ruling (00-index #2; see CIF-UTI-021) |
| PRP-027 | Physician › navigation | dashboard: "Finance: Ledger, Analytics" | Nav has only Visit queue, Messages, Patients, Configuration; no Ledger or Analytics | Finance/analytics screens missing | High | Fail | Add, or confirm descoped |
| PRP-028 | Physician › queue order | dashboard: "Sort: Oldest first"; design copy: "Visits are reviewed oldest first" | Not oldest-first; no sort indicator | Order wrong | Medium | Fail | Default to oldest first (see SPEC-015) |
| PRP-029 | Physician › queue filters | "All / New / Photo / Urgent"; tags NEW, URGENT, PHOTO; "Batch review" | Status tabs + flag filter; no photo or urgent cue; no batch review | Cues missing | Medium | Fail | Add a photo indicator; confirm urgent/batch |
| PRP-030 | Physician › KPIs | 6 tiles | Same 6, internally consistent | Matches | — | Pass | — |
| PRP-031 | Case review › post-decision states | Prototype decision panel behaviour | Not triggered (read-only) | — | Medium | Not Verified | Verify in a test environment |
| PRP-032 | Case review › ID | "CT Driver License VERIFIED… Uploaded and verified at intake" | "ID and selfie… Pending verification"; condition pages say "A photo ID (first visit only)" | ID+selfie vs ID only (KD8 vs Dev Spec §6.5, O5) | Medium | Needs Clarification | Confirm; align page text |
| PRP-033 | Case review › Approve | dashboard: "Charge $39.99 to patient's card on file" then "When charge is authorized/approved, send e-prescription" | "Prescription queued → Sent… → Received by pharmacy → Card charged $39.99"; "The card is charged only after the pharmacy confirms it received the prescription." | Charge/eRx order reversed; an Rx could go out before the charge succeeds | Critical | Needs Clarification | Confirm with Dr. Perez (Dev Spec §6.2; O9) |
| PRP-034 | Decision modals | "SMS sent to patient on approval…", "No condition name… in SMS", "Reply STOP to opt out" | No SMS preview in any dialog | Physician can't see what the patient receives | Medium | Fail | Add SMS previews (O4) |
| PRP-035 | Chart note | Prototype assessment reflects findings ("No upper tract symptoms present") | Red-flag case: "non-urgent adult presentation"; "(uti)" | Duplicate of CIF-UTI-036 | Medium | Fail | See CIF-UTI-036 |
| PRP-036 | Edit Rx / Approve | "Nitrofurantoin (Macrobid) 100mg … Original selection"; "BID with food · 5 days" | EH-Q-1021: no Original tag; "As directed on the label" | Original not recognized; vague sig | Medium | Fail | Map generic/brand; require a sig |
| PRP-037 | Clarification dialog | "Use sparingly… pauses the visit"; "Patient has 72 hours" | Prompts + message only | Guidance missing | Low | Fail | Add it |
| PRP-038 | Acknowledgment | "Please confirm chart review above before taking action." | Buttons disabled with no explanation | Helper text missing | Low | Fail | Add it |
| PRP-039 | Case review | Tags, tabs, pills, verbatim ack text, decision lists, chart note | Present; prototype typos fixed | Matches | — | Pass | — |
| PRP-040 | Physician messages | message-center: "Type your reply, or select a template above…" | Template-only; no text input | No free-text reply | High | Needs Clarification | MOM O11 vs Messaging Ref |
| PRP-041 | Physician messages › stats/sidebar | "4 Unread · 2 Needs reply…"; sidebar meds and history | No stats; sidebar lacks current meds and history | Missing context | Low | Fail | Add meds and history |
| PRP-042 | Physician messages › filters | "All / Needs reply / Auto-resolved" | "All / Needs reply / Intake-routed / Templates" | Filter renamed | Low | Needs Clarification | Confirm (see MSG-018) |
| PRP-043 | Physician messages | Thread list, categories, resolve, reply | Present | Matches | — | Pass | — |
| PRP-044 | Physician › Patients | "47 total patients"; columns incl. ID, visits, pharmacy; "Export CSV", "+ New patient" | Columns: Patient, DOB, State, Latest visit, Status; no export or new patient | Columns and actions missing | Medium | Fail | Add, or confirm descoped (KD14) |
| PRP-045 | Physician › Settings | Notification toggles; "Stripe payout schedule"; autoresponder toggles | Admin tabs lack payout, notification and routing toggles | Settings missing | Medium | Fail | Add, or confirm descoped |
| PRP-046 | Profile + admin | NPI, licences, SLA, fee | NPI, licences, review hours, price | Matches; no Phase 3 | — | Pass | — |
| PRP-047 | Formats | "Apr 11, 2026", "9:04 AM", "$39.99" | Consistent | Matches | — | Pass | — |

## Limitations
- No decisions were confirmed, so post-decision states, the rejected-visit patient view and the acknowledgment reset were not seen.
- Truly empty queue and inbox states can't be reached because of seed data.
- FAQ answers were not expanded.
