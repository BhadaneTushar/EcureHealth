# Findings: governing documents vs design

**Documents compared:** 00-START-HERE, the Requirements Summary (.md and PDF, identical apart from formatting), Requirements from Dr Erica, and the Telemedicine Feature List.

**Lead verification:**
- **GOV-008:** the Summary line 67 gives "$49.99 refill visits". The MOM's $39.99 refers to acute visits only. The design moved refills from $49.99 to $39.99 in the 29-Oct update.
- **GOV-015:** "Change my answer" is in the bundle and on the probed New York hard stop.

| ID | Module / Screen | Requirement (quote + doc + section) | Design actual (quote + evidence) | Discrepancy | Severity | Status | Recommendation / clarification |
|---|---|---|---|---|---|---|---|
| GOV-001 | Coming-soon pages, home | Req Summary §3: "Present-tense claims about services not yet offered are a licensure exposure" | ED/PE/Performance/Shingles: "At Ecura Health, we treat mild to moderate erectile dysfunction…"; BC/EC "Medications your physician can prescribe"; "50+ conditions" / "All conditions 50" count coming-soon | Present-tense claims for unoffered services | High | Fail | Future tense; count live conditions only |
| GOV-002 | Footer | Dr. Perez written #2: "Privacy, terms and conditions content on public website" | Privacy, Terms, HIPAA Notice and Contact link to empty anchors (#privacy…) | Pages missing | Medium | Fail | Add the pages |
| GOV-003 | Conditions entry | Req Summary §3: "Entry question is 'What brings you in today?' — a dominant search bar with suggestion chips" | No search on home; /conditions "What do you need help with?", no chips | Wrong entry question; no chips | Medium | Fail | Implement as specified |
| GOV-004 | Categories | Req Summary §3: "Seven patient-facing categories… Musculoskeletal & Joints" | 6 shown; MSK defined but hidden ("being finalised") | 7th category hidden | Medium | Needs Clarification | Ask for MSK conditions (00-index #4) |
| GOV-005 | Website states / admin | Req Summary §3: "Proposed launch states: CT, FL, GA, NC, OH, PA, IL, MI, CO, WA" | CA, CT, FL, PA, IL, IA, ME, MI, NC, WI | 4 of 10 differ | Medium | Needs Clarification | Confirm the list (MOM A7) |
| GOV-006 | Brand | Req Summary §3: "Navy #1b3558… Fraunces for display, DM Sans for body, Nunito on login screens" | GeistSans everywhere; h1 #06375F | Typefaces and navy differ | Low | Needs Clarification | MOM KD13 accepted the design-system drafts; confirm they supersede |
| GOV-007 | Public website | §3 price on first screen, no "cure", browse-all, bundled categories, no Ask AI | Present | Matches | — | Pass | — |
| GOV-008 | Refill pricing | Req Summary §1: "Pricing: $39.99 acute/situational; $49.99 refill visits" | All 3 refills "$39.99" (changed from $49.99 in the 29-Oct update) | Refill price contradicts the governing doc; no written decision found for $39.99 | Critical | Fail | Restore $49.99, or get Dr. Perez's written confirmation of $39.99 |
| GOV-009 | Refill naming | Dr. Perez #1: "Need different name for refill to avoid confusion…" | "refill" used throughout | Pending client name (KD23) | Medium | Needs Clarification | Rename when decided |
| GOV-010 | Add-ons | Req Summary §7: bundles "post-approval only, maximum one add-on, never shown during clinical questions" | UTI Pyridium + Fluconazole add-ons chosen in the intake, before approval; 2 allowed | Contradicts if bundles stay in scope | Medium | Needs Clarification | Confirm scope |
| GOV-011 | Condition detail | Meds visible pre-signup; "not a transfer of care"; no controlled substances | Present | Matches | — | Pass | — |
| GOV-012 | Coming-soon page | START-HERE §3: "captures a notify-me email" | "Leave your email…" | Matches | — | Pass | — |
| GOV-013 | Provider sign-in | Feature List Provider #1: "securely log in using two-factor authentication" | /physician opens without sign-in or 2FA | Screen missing (see SPEC-002) | Medium | Needs Clarification | Add, or confirm prototype scope |
| GOV-014 | Patient account | §4 email/password + optional 2FA; consents; notifications | Present | Matches | — | Pass | — |
| GOV-015 | Intake › hard stop | Req Summary §2: "The questionnaire terminates immediately… used only where the answer is categorical" | State stop (New York) offers "Return to conditions" and "Change my answer" | Patient can bypass a categorical stop | High | Fail | Remove "Change my answer" (also KD27) |
| GOV-016 | Intake › payment step | Constraint: "no pre-authorization hold that reads as a charge"; §6 "charge executes only on physician approval" | "Pay for your visit — Paying sends your visit to your physician…" | Copy reads as a charge at submit | High | Fail | e.g. "Add a payment card — $0 now, $39.99 only if approved" |
| GOV-017 | Intake › clinical hard stops | §2: hard stop "No account exists, no visit record exists, and no email is sent" | Account and activation email are created after eligibility; condition hard stops run later in the portal | Clinical stops occur after account/email | High | Needs Clarification | KD2/KD15 vs Summary (O1, O3) |
| GOV-018 | Intake › red-flag path | §2: red flag "completes the entire form… under review… No charge is initiated" | Red-flag case reached the queue with ID and pharmacy collected | Summary vs KD5/KD7 (referral at submit, no ID/payment) | High | Needs Clarification | One ruling (00-index #2) |
| GOV-019 | Hard stop + referral page › print | §2: printed referral "legible one-page document: Ecura identification, date, the clinical reason, and the recommended level of care, with no navigation, buttons…" | Hard-stop modal shows no level of care; print shows the modal over a blurred form; portal referral has no print control | No clean print layout; level of care missing | Medium | Fail | One referral component + print stylesheet |
| GOV-020 | Intake › flag text | §2: flags are "Clinician-facing only"; KD5 "Red flags hidden from patient" | HTN refill: "This symptom will be flagged for your physician…" | Tells patients a flag was raised | Medium | Fail | Remove, or confirm |
| GOV-021 | Intake › identity | §4 "Identity document upload…"; Feature List #2 client comment: "any form of verification process can be used it does not have to use an ID card" | ID + selfie mandatory (KD8) | Method open (O5) | Medium | Needs Clarification | Confirm |
| GOV-022 | Intake › confirmation | START-HERE §5: "Preserve exact patient-facing wording" | "Your urinary tract infection (uti) visit was sent." | Lower-cased abbreviation | Low | Fail | Use the display name |
| GOV-023 | Intake | §3 state/age first; Feature List #3, #7, #8 | State, age and sex first; "nothing you entered was saved"; pharmacy save/change; typed card; consents | Matches | — | Pass | — |
| GOV-024 | Portal › messaging thread | §4: "Threads lock permanently after a response is delivered… only two onward options are 'Start a new visit' or 'This didn't answer my question'" | "Resolved… Reopen conversation"; no "This didn't answer my question" | Reopenable; required option missing | High | Fail | Lock; add the option (see MSG-013; reconcile with KD19) |
| GOV-025 | Portal › visit type | §4: "visit type (acute or refill)" | "Type: New visit" | Wrong vocabulary | Medium | Fail | Show Acute/Refill |
| GOV-026 | Portal › AVS | §4: "condition-specific AVS PDF, viewable and downloadable… attached to the approval notification" | Modal with "Print or save as PDF" | Browser print vs generated PDF | Medium | Needs Clarification | Confirm; add Download PDF |
| GOV-027 | Portal › Prescriptions | §4: "Read-only — patients cannot request a refill from this screen" | "Start a refill visit" button there | Placement | Low | Needs Clarification | Confirm |
| GOV-028 | Portal › message topics | Feature List #10 client comment: "change pharmacy… prescription lost… worsening symptoms, allergic reaction" | Topic list lacks these as separate topics | Coverage differs | Low | Needs Clarification | Messaging Ref governs; confirm coverage |
| GOV-029 | Patient portal | §4 history, referral, Rx, payments, structured messaging, 911 | Present | Matches | — | Pass | — |
| GOV-030 | Physician › reject (red flag) | §5: "the applicable message from the Rejection Response Library already populated in an editable field… writing from scratch should never be necessary" | Reasons + internal note only; no patient message field | Missing pre-filled editable message (= REJ-006) | High | Fail | Pre-fill the library message |
| GOV-031 | Physician › Brief | §5: "Include a 'Rules cannot assess' row… A brief that only summarizes what passed trains the physician to trust it too much" | Only "Open items" and "N checks passed"; phrase absent from the bundle | Row missing | High | Fail | Add the row |
| GOV-032 | Physician › queue | §5: "Hard-stopped encounters never appear here… If a hard stop is reaching the queue, that is a bug" | MN, RI and TN patients in Pending with "Green flag"; RI case is ED (coming soon) | Seeds contradict the rule (see SPEC-011) | High | Fail | Fix seeds and approval block |
| GOV-033 | Physician › refunds | §5: "Refund capability available from the dashboard for denied or referred cases"; Feature List #12 refunds + transaction history | No refund action or payments view | Missing | High | Fail | Add refund action and payments view |
| GOV-034 | Physician › Brief labels | §5: "'Patient-reported condition,' never 'Diagnosis'"; "'Treatment selected by patient,' never 'Recommendation'" | Brief has no condition/medication rows; intake says "Medication selected" | Required rows/labels missing | Medium | Fail | Add the rows |
| GOV-035 | Physician › queue order | §5: "Pending cases sorted by submission time" | Not in order (see SPEC-015) | Order | Medium | Fail | Sort oldest first |
| GOV-036 | Physician › pharmacy note | §5: "state telemedicine statute is auto-injected… by geofence" | Code template "${state} telehealth statute applies…" | Placeholder, not a statute | Low | Needs Clarification | Confirm statute text |
| GOV-037 | Physician › clarification | §5: "Structured clarification request… same structured-messaging constraints" | Free-text question box | Free text | Low | Needs Clarification | Confirm (O11) |
| GOV-038 | Physician › Brief placement | §5 open item: all cases or zero-flag only; pinned above tabs? | First tab on all cases | Implemented without a recorded decision | Low | Needs Clarification | Get sign-off |
| GOV-039 | Physician › referral docs | Feature List #5 "generates referral documents… portal/email/SMS" vs Summary §2 "referrals are pages, not files" | Portal page only | Client docs conflict | Low | Needs Clarification | Confirm |
| GOV-040 | Physician portal | §5 queue/brief/decision | Visit type, condition label, licensure alert, flags with jump, ack gating, override, decisions, footer | Matches | — | Pass | — |
| GOV-041 | Admin › reporting & QA | §6: "Visit volume reporting… revenue reporting by date range"; "Quality assurance case review interface" | Not present; only a "Revenue today" tile | Missing | High | Fail | Add reports and QA review |
| GOV-042 | Admin › pharmacy note config | §6: "pharmacy note text per condition"; §5 "210-character limit enforced at the field level" | No such field anywhere | Missing (see REJ-024) | Medium | Fail | Add a per-condition field, 210-char limit |
| GOV-043 | Admin › Team & access | §6: "User management for physician and administrator roles" | "Providers / Staff"; "1 provider · 0 staff" yet edits by "Maya Chen", "Jordan Reyes" | Naming; inconsistent seeds | Low | Needs Clarification | Confirm Staff = administrator; fix seeds |
| GOV-044 | Admin | §3/§6 config without deployment; two state lists | Conditions table, questionnaire editor, 2 independent state lists, per-condition blocks, library, review hours | Matches | — | Pass | — |
| GOV-045 | Phase scope | §1 "Do not build Phase 3 now"; no insurance, video, controlled substances, free-text messaging | None present | Matches | — | Pass | — |

## Limitations
- Out of scope (backend): hosting/BAA, encryption, audit logging, PDF generation, eRx and Stripe mechanics, delivery.
- Not verified: the return-visit engine, the patient clarification view, CDS alerts, form-builder drag-and-drop, and the printed red-flag rejection.
- Print checks used print-media emulation.
- The reviewer accidentally submitted one visit in **client-side demo state only**: the returning-patient demo's "Continue" button submits the visit. No backend write occurred.

## Documents reviewed
00-START-HERE (full); Requirements Summary .md and PDF (full; identical apart from formatting; both cite "Section 3" for messaging, which is in §4); Requirements from Dr Erica (both items); Feature List (all rows and comments); MOM 26-Oct KD1–27, O1–O11; 00-index conflicts.
