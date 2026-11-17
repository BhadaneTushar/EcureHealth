# VISION group — extraction notes (2026-11-03)

Sources: `project-docs/client-documents/04-client-vision/`. Output: `VISION.json` (265 rows, REQ-VISION-001 … 265). Stories mapped against `.work/stories-live.txt` (2026-11-03 evening dump). Removed/Covered story IDs are never listed in `storyIds`; where an original line maps to a Removed story the merged-into live story is cited and the Removed ID is named in `evidence`.

## (a) Inventory

| File | Size / extent | Read status | Rows |
|---|---|---|---|
| `ERICA - Asynchronous Telemedicine.md` | 198 lines: intro, prescription-workflow idea, budget/timeline, Must-Haves §1–5 + Summary, 8-step Workflow, Key Features, 6 ">>" notes, closing note | Read in full | 50 (REQ-VISION-001–050) |
| `ERICA Telemeds .drawio` (+ `erica-telemeds-drawio-nodes.txt`, `.work/doc-text/…drawio.txt`) | 1 page "Patient Journey", 36 nodes, 40 edges | Read in full (nodes + edges text; diagram image not rendered) | 14 (051–064) — nodes already carried by a brief or feature-list row are referenced there, see walk log |
| `Telemedicine Idea questionnaire.pptx` (+ `.work/doc-text/…pptx.txt` 766 lines; digest `telemedicine-idea-questionnaire.md`) | 63 slides | Text of every slide read; **slide images not readable** (only click-through markers A/B/C/D/X/z survive). Slides 1, 47 title only; slide 5 speaker notes only | 43 (065–107) |
| `Telemedicine Feature list -Erica.xlsx` (+ `.work/doc-text/…xlsx.txt` 247 lines; `outputs/design-review/doc-text/telemedicine-feature-list.md`) | 5 sheets: Overview (A1:F34), Provider Portal (A1:I94), Patient Portal (A1:I59), Third party Integrations (A1:I11), Discussion Points (A1:D54) | Read in full. **No "Milestones" or "Data Migration" sheet exists in the workbook** (sheet names verified from `xl/workbook.xml`); the task brief's mention of those tabs does not match the file | 158 (108–265) |
| `04-client-vision/README.md` | 33 lines, "How the vision evolved" table | Read in full; used only for `superseded` refs (not governing) | — |

Supporting reads: MOM 2026-08-26, 2026-10-26, 2026-10-29, 2026-11-02 Key Decisions tables (for `superseded`); `AC-patient-portal-2026-11-03.md` greps (emergency, ETA, free text, consent) to avoid false "missing AC" findings.

## (b) Walk logs

### drawio "Patient Journey" — node → row
| Node(s) | Handled by |
|---|---|
| 1 Patient Visits Website, 2 Select Medical Condition | REQ-VISION-002 (brief) / 217, 231 (feature list) |
| 3 Has Account? / 4 Create Account / 5 Login | REQ-VISION-051 |
| 6 Upload ID + Selfie | REQ-VISION-018, 070, 225 |
| 7 Verification Approved? / 8 Verification Failed – Retry | REQ-VISION-052 (patient retry path: Partially Covered) |
| 9 Select Current State/Location | REQ-VISION-053 (order superseded, KD 2/3) |
| 10 Select/Search Pharmacy | REQ-VISION-024, 227–228 |
| 11 Complete Condition-Specific Questionnaire | REQ-VISION-022 |
| 12 Red Flag Symptoms? → 13 Refer → 14 Visit Ended – Refunded | REQ-VISION-054 (and 020) |
| 15 Sufficient Symptoms? → 16 No Treatment Needed → 14 refunded | REQ-VISION-055 (Partially Covered) |
| 17 Review Medication History via Surescripts | REQ-VISION-056 (Not Covered — never adopted) |
| 18 Select Preferred Medication from Approved List | REQ-VISION-003 |
| 19 Review & Accept Consent | REQ-VISION-057 |
| 20 Enter Payment Information $49.99 | REQ-VISION-058 (price superseded $39.99), 041 (pay at submit superseded) |
| 21 Payment Successful? / 22 Payment Failed (dead end) | REQ-VISION-059 |
| 23 Enter Provider Queue | REQ-VISION-026 |
| 24 Provider Notified (email) | REQ-VISION-143 (feature list r6) |
| 25 Provider Reviews (patient info, questionnaire, medication, pharmacy) | REQ-VISION-060 |
| 26 Provider Decision → 27 One-Click Approve / 28 Edit Prescription / 29 Decline with Reason | REQ-VISION-027, 028, 029; edge 28→27: REQ-VISION-062 |
| 30 Process Refund → 31 Patient Notified of Decline → 14 | REQ-VISION-061 (superseded: no charge) |
| 32 Send e-Prescription | REQ-VISION-027 |
| 33 Generate Visit Note & Documentation | REQ-VISION-045 |
| 34 Patient Notified: Prescription Sent (SMS) | REQ-VISION-256 (feature list r53) |
| 35 After-Care Instructions | REQ-VISION-046 |
| 36 Visit Complete | REQ-VISION-063 (Partially — no patient "completed" status) |
| Edge order ID → state → pharmacy → questionnaire | REQ-VISION-064 (superseded KD 7) |

### pptx — slide-by-slide
| Slide | Content inspected | Row |
|---|---|---|
| 1 | Title "Telemedicine Idea" | 107 (Not Verifiable / non-requirement) |
| 2 | Brand + tagline; 4 category tiles; live wait clock "2 h 14 min"; intro copy; "$49.99 per visit" | 065 brand; 066 tiles; 067 clock (Not Covered); 068 copy; 058 price |
| 3 | Select Your Condition (UTI, Yeast, BV) | 066 |
| 4 | UTI info modal, medication list, Close/Continue | 069 |
| 5 | Speaker notes "ID verification, pharmacy of choice" | 070 |
| 6–8 | Verification page: upload ID card + selfie, Reset/Submit (3 states) | 070 |
| 9 | Demographics review (name, DOB, address, phone, email; correct? No/Yes) | 071 (Partially) |
| 10 | Pharmacy near home / another location | 072 |
| 11–12 | Pharmacy cards with open/closed hours; select different / continue | 073 (Partially — hours) |
| 13 | Search by pharmacy name / ZIP | 074 |
| 14 | "Where are you currently?" | 075 |
| 15–22 | Symptom multi-select (6 + none), markers A/B/C/D/X; slide 20 "None of the above" → cancel message | 076; stop message → 055 |
| 23–24 | Duration single-select | 077 |
| 25–28 | Fever/flank pain/nausea; slide 26 mid-form stop "follow up at your local urgent care" | 078 |
| 29–30 | Antibiotic allergy options (two variants: Penicillins vs Pyridium) | 079 |
| 31 | Current medication via Surescripts history | 056 |
| 32 | Confirm current medications (Dicyclomine 10 mg), Add/Continue | 080 |
| 33–34 | Pregnant / Breastfeeding / Neither | 081 |
| 35–36 | Diabetes / Kidney disease / Immunocompromised | 081 |
| 37–40 | Medication selection with SIG; "?" info; Add Pyridium; "I prefer the provider to decide"; markers z/X | 082, 083, 084 (info popup s38), 085 (markers — Not Verifiable) |
| 41–44 | Consent & Acknowledgement, 3 checkboxes ticked progressively | 086 (Partially — condition-specific acknowledgement), 057 |
| 45 | Payment: scan card front/back; name, number, expiry, CVC | 087 |
| 46 | Thank-you page: provider will review; home remedies; Macrobid/Pyridium info | 088, 089 (Partially — self-care tips) |
| 47 | Title "Provider's view" | 107 |
| 48 | Provider email/text "You have a new patient in your queue" | 143 |
| 49 | Patient Queue (Name, Condition, Wait Time; longest first) | 090 |
| 50–51 | Chart: narrative HPI, Assessment, Plan with SIG/refills, attestation, signature on tick, Decline/Approve/Edit, pharmacy, current location, home address, contact, previous visits | 091, 092, 093, 094, 095, 096, 097 |
| 52–54 | Edit screen: add/remove meds with SIG, EDIT pharmacy, Submit/Decline/Return to chart | 098, 099 |
| 55–56 | Chart again (A/X markers) — same as 50–51 | 091–097 |
| 57–58 | Decline reasons (interaction, >4 visits/12 months, other), Submit and Refund | 100, 101 |
| 59 | Decline notification "…You have been refunded." | 102 (Needs Clarification — SMS wording / no refund) |
| 60 | Approval notification "allow pharmacy 1-2 hours" | 103 (Partially) |
| 61 | Changed-medication notification | 104 |
| 62 | Chart with "Please check before approving" | 093 |
| 63 | Software/EHR MUST HAVES list (12 bullets) | 067 (clock), 105, 106; remaining bullets map to 002, 019, 020, 041, 090, 143, 026, 027 |

### Feature list — original line → live story trace
Every original line on Provider Portal (r4–r89), Patient Portal (r4–r53), Third party Integrations (r3–r6) and Overview (r3–r33) has a row (REQ-VISION-108–265) naming a live story (Retained/Modified/New) or, for lines whose story is now Removed/Covered, the merged-into story: Provider r23→CASE-US-007, r26/27/28→DEC-US-011, r30/31/32→DEC-US-012, r36→ERX-US-002, r41→DEC-US-014, r68→CFG-US-003, r83→CFG-US-009, r85→CFG-US-013; Patient r5→WEB-US-006, r18→FUL-US-001, r22→WEB-US-001, r25/27/28→INTAKE-US-001, r30→MED-US-004, r39→MSG-US-002/003/004, r42→PAY-US-007, r45→PORTAL-US-001, r48→PORTAL-US-004, r52→MSG-US-009. **One original line has no live trace:** Provider r7 "Send secure messages" → EPIC-MSG-US-001 Removed with DP 61 still open (REQ-VISION-144, Needs Clarification). Client comments (Overview r4, r10, r12, r15; Provider r38, r67; Patient r53; Integrations ×4) each have their own row. Estimate-total rows (Provider r91–94, Patient r55–58, Integrations r8–11) and the Discussion Points sheet are recorded as non-requirement rows.

## (c) Conflicts found (both sides recorded in `conflictsWith`)
1. **Identity method** — Overview r4 comment "any form of verification… does not have to use an ID card" vs MOM 2026-10-26 KD 8 "ID AND selfie, both mandatory" (client research A13/A28 still open). Rows 018, 070, 110, 225. DP 1.
2. **Red-flag timing** — brief §2 / pptx slide 26 / Provider r38 comment "patient should not complete visits if they are stopped" and CIF legend (hard stop terminates) vs MOM 2026-10-26 KD 5 (hidden until submit, generic referral) and MOM 2026-11-02 KD 13. Rows 020, 078, 172. DP 4, 5.
3. **Hard-stop configurability** — Provider r67 comment / EPIC-CFG-US-001, -008 ("without a release") vs MOM 2026-10-26 KD 17 ("hard-stop/red-flag logic needs code change") and SRS Open Issue 15; Questions Sheet §2 Q1 closes it for flags only. Rows 196, 197. DP 23, 46.
4. **Price level** — Provider r72 per-condition price (EPIC-CFG-US-005) vs r79 / EPIC-PAY-US-004 per visit type; SRS §1.3 flat $39.99. Row 201. DP 22.
5. **Refund scope** — Provider r77 "full or partial refund on decline or referral" vs MOM 2026-11-02 KD 4 (full only) / KD 23 (partial pending); declines never charged (KD 20). Row 205. DP 7, 53.
6. **Decline/approval notification wording** — pptx slides 59–61 state the reason and refund in the message vs EMR Dev Spec §3.4 (no PHI in SMS/email; details in portal) and MOM 2026-10-26 KD 25 (rejection SMS wording open). Rows 102, 044. DP 59, 7.
7. **Provider-initiated messages** — Overview r14 / Provider r7 vs EPIC-MSG-US-001 Removed (reply-only). Rows 121, 144. DP 61.
8. **GDPR** — brief Summary "HIPAA/GDPR compliant" vs every later source (HIPAA only, US launch states). Row 012.
9. **Mobile-first** — brief "mobile-first… phones or tablets" vs MOM 2026-08-26 §16 (web-based Phase 1, app later at extra cost). Row 017.
10. **Two-way SMS** — Integrations r6 "two way messages" vs MOM 2026-10-26 KD 18 (in-portal asynchronous messaging only). Row 262.
11. **Recurrence rule** — pptx slide 57 "more than four visits for same condition in 12 months" (provider decline reason) vs per-condition recurrence limit at intake (EPIC-RET-US-003 / CFG-US-022) and 2×/year bridge refills (KD 9). Row 101. DP 29.
12. **Dosing** — Overview r20 / Provider r48 "age- and weight-based" vs EPIC-CDS-US-004 age only. Rows 128, 181. DP 17.

## (d) Could not verify
- pptx slide images (all 63): UI screenshots not extracted; only text and click markers. Behaviour of greyed/contraindicated medication option on slides 39–40 (marker "z") unverifiable (REQ-VISION-085). No text-stated requirement appears to be image-only.
- drawio rendered layout not viewed (nodes/edges text only) — complete, nothing lost.
- xlsx "Milestones" and "Data Migration" tabs named in the task brief: not present in the workbook; nothing to extract.
- The live sheet's acceptance criteria file has draft (unapproved) AC for non-Website-Flow sections; I cited them only as corroboration, never as coverage.

## (e) Counts
| Coverage | Rows |
|---|---|
| Fully Covered | 208 |
| Partially Covered | 32 |
| Not Covered | 15 |
| Needs Clarification | 8 |
| Not Verifiable | 2 |
| Duplicate Coverage | 0 |
| **Total** | **265** |

Actions: No action 221 (incl. 1 out-of-scope: Ask AI), Update 18, Clarify 21, Add 5.

Headline gaps (vision items never adopted, kept visible): live wait-time clock on the home page (067); automated 48–72 h follow-up (047); Surescripts medication-history pull (056); FHIR/HL7 interoperability (037); GDPR (012); mobile-first/usability NFRs (015, 017); HIPAA safeguards NFR (011). Story-text regressions vs the original sheet: "adapts based on my responses" dropped from EPIC-INTAKE-US-001 (021, 112, 233); "confirm information is accurate" dropped from EPIC-FUL-US-006 (040, 115, 243); patient verification-status tracking never written (109); patient retry after a failed ID match only in a note (052).
