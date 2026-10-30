# HTML Prototypes — Index

Source: `Ecura Files.zip` in the Drive folder "Shared by client". All prototypes stay in this one folder because they link to each other by relative path.
Start with `ecura-slate.html` (hero page) or `ecura-conditions.html` (see `000 READ FIRST.txt`).
These are behaviour specifications, not production code (00-START-HERE). Source precedence: they rank lowest, and the CIF Library governs clinical rules.
Behaviour notes per file: `../digests/prototypes.md`.

## Phase 1 — acute and situational intake
| File | Notes (00-START-HERE §3) |
|---|---|
| ecura-uti-questionnaire.html | Reference implementation: state/age gates, pregnancy branching, hard stops, silent triage, medication graying |
| ecura-acne-questionnaire.html | Photo upload, multi-medication selection |
| ecura-bv-questionnaire.html | Pregnancy acts as a hard stop (contrast with yeast) |
| ecura-yeast-questionnaire.html | Oral and topical paths are independent; allergy/pregnancy graying |
| ecura-ed-questionnaire.html | Critical drug interaction; extra per-condition state restrictions |
| ecura-melasma-questionnaire.html | Photo requirement, periodic reassessment |
| ecura-work-note.html | Non-prescription visit type |
| ecura-intake-placeholder.html | Coming-soon page for conditions not yet built |

## Phase 1 — refill intake
| File | Notes |
|---|---|
| ecura-htn-questionnaire.html | Hypertension refill; patient-reported BP |
| ecura-hld-questionnaire.html | Hyperlipidemia refill |
| ecura-thyroid-questionnaire.html | Hypothyroidism refill |

## Patient-facing pages
| File | Notes |
|---|---|
| ecura-slate.html | Landing / hero page (large, embedded assets) |
| ecura-conditions.html | Primary conditions navigation: search, category tiles, subcategories (confirm with Dr. Perez that this is the current version) |
| ecura-all-conditions.html | Flat browse-all fallback |
| ecura-patient-portal.html | Patient dashboard |
| ecura-patient-messaging.html | Patient-side structured messaging |

## Physician-facing and messaging
| File | Notes |
|---|---|
| ecura-physician-dashboard.html | Case review: queue, intake display, flags, acknowledgment checklist, decisions |
| ecura-message-center.html | Physician-side message handling |
| ecura-enhanced-messaging.html | Structured intake applied to messaging (Messaging System Reference governs) |

## Phase 3 — out of scope (context only; do not build)
| File | Notes |
|---|---|
| ecura-ccm-htn.html | Chronic care enrollment and quarterly check-in |
| ecura-phase3-dashboard.html | Panel view (panel model, not queue) |
