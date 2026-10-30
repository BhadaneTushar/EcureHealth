# EMR Developer Specification: digest

**Source:** `02-specifications/Ecura_EMR_Dev_Spec.docx` (43,935 bytes), read in full (380 paragraphs/rows). The title block reads:

- "ECURA HEALTH / EMR Developer Specification / Phase 1 · Phase 2 · Phase 3 — Full Platform Architecture"
- "Ecura Health · Confidential · For Development Team Only · 2025"

**Precedence:** this document ranks third, below Dr. Perez's written instruction and the Requirements Summary, and above the CIF Library. On clinical matters the CIF Library outranks it (`project-context.md` → "Requirements Source Authority").

## Phase model (header, §1)

| Phase   | Header text                                       | Content (§1)                                                                                                                                                                                     |
| ------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Phase 1 | "New acute visits $39.99/visit MVP — build first" | "46 conditions at launch", patient portal and physician EMR dashboard, CIFs, e-prescribing, Stripe, "SMS notification on decision", "Same physician every visit"                                 |
| Phase 2 | "Chronic refills $39.99/refill +3–4 weeks dev"    | HTN, Hyperlipidemia, Hypothyroidism. Refill-only ("No new diagnosis — refill only"). Lab currency, "Clonidine hard-stop exclusion logic", "Same workflow as Phase 1 — different visit_type flag" |
| Phase 3 | "Subscriptions $99–499/quarter +8–12 weeks dev"   | Quarterly or annual subscription, automated check-ins, monitoring panel with traffic lights, lab tracking, outreach queue. PHQ-9/GAD-7 and HbA1c are marked "(future)"                           |

The document's key sentence: "Build the Phase 1 EMR as if Phases 2 and 3 already exist. Add the fields, tables, and flags now — even if they are null for all current patients."

## §2 Core database schema

The rule is one extensible schema with nullable [P2]/[P3] fields: "Do not create separate tables for different phases".

- **PATIENTS:**
  - `date_of_birth` is "Used for 18+ age verification at every visit".
  - `state` is "checked against licensed states list".
  - `sms_consent` defaults to FALSE and "must be TRUE before any SMS is sent".
  - `identity_verified` is "Set TRUE after ID document review". `id_document_url` is "S3 URL of uploaded government ID (encrypted at rest)".
  - Pharmacy name, address and NCPDP are stored.
  - `drug_allergies` / `current_medications` are free text.
  - Subscription fields are [P3]. `assigned_physician_id` is "same physician always".
- **VISITS:** "This is the most important table… Use one visits table with a visit_type field."
  - `visit_type` values: acute | refill | subscription_checkin.
  - `status` values: submitted | under_review | approved | rejected | referred | clarification_requested | escalated | expired.
  - `cif_responses` JSONB: "never alter after submission".
  - `cif_version`, e.g. "UTI_v2".
  - `rejection_codes` TEXT[]. `chart_note` is an "Auto-generated SOAP note — editable before finalizing".
  - Up to two prescriptions per visit: prescription_1 and prescription_2 ("Add-on medication (e.g. Pyridium)").
  - `charge_amount` is "always 39.99 for Phase 1 and 2".
  - `sms_content` stores the "Exact SMS text sent — for audit".
  - `flags` TEXT[].
  - `expires_at`: "for clarification non-response after 72 hours".
  - **No field exists for red-flag/yellow-flag answers or for the pre-written "Internal Physician Notes" that the CIF legend requires.** The `flags` example values are refill codes only.
- **PATIENT_LABS:** build it "from day one". Lab types: TSH | BMP | CMP | LIPID_PANEL | HbA1c | LFT | CK | PHQ9 | GAD7 | OTHER.
- **MESSAGES:**
  - `sender_type`: patient | physician | system | autoresponder.
  - `message_type`: patient_message | physician_reply | autoresponse | clarification_request | system_notification.
  - `topic`: rx_status | side_effect | not_improving | medication_question | general.
  - Other fields: `auto_resolved` BOOLEAN ("Whether autoresponder handled without physician") and `escalated_to_physician`.
  - **There is no thread-lock, window or reference-number field.** Compare the Messaging Reference §1: "Thread locked after delivery", "ESC- reference number".
- **[P3] SUBSCRIPTIONS:** build now and leave empty.
  - `tier`: quarterly | annual.
  - `status`: active | paused | cancelled | past_due | pending_review.
  - `cancel_reason`: patient_request | non_renewal | clinical_escalation | payment_failure.
- **PHYSICIANS:** `licensed_states` VARCHAR(2)[], e.g. {CT, MA}. `default_sla_hours` INTEGER DEFAULT 2. `phase3_enabled`.
- **AUDIT_LOG:** "Every clinical action must be logged here… The audit log is append-only. No row is ever updated or deleted." It uses server time, and records IP and user agent for physician actions.

## §3 Phase 1 EMR

- **§3.1 Queue:**
  - Order: "oldest first, with urgent flags surfaced to the top".
  - Display fields: name, age/sex, condition, Visit ID, submission time, time in queue, visit-type badge, urgency flags, new/returning indicator.
  - Filters: status, condition category, urgency.
  - Refresh: without page reload ("websocket or polling at 30-second intervals").
  - Empty state shows daily stats.
- **§3.2 Detail tabs:**
  - Intake Form: "with drug allergy flags, state eligibility badge, and identity verification status. All potential contraindications are surfaced with colored pills."
  - Visit History.
  - Photos: "government ID with verification detail".
  - Chart Note: auto SOAP note.
- **Pre-decision acknowledgment (exact wording required):** "I have reviewed this patient's responses, allergies, medications, medical history, pregnancy status, state eligibility, and identity verification — and I confirm this visit is appropriate for asynchronous treatment."
  - All five action buttons stay disabled until the box is checked.
  - The check is logged as `visit.acknowledged`; a reset is logged as `visit.acknowledgment_reset`.
- **§3.3 Actions:**
  - **Approve & Prescribe:** one confirm triggers (1) e-Rx, (2) "Stripe charge $39.99", (3) receipt, (4) chart note save, (5) status → approved, (6) SMS.
  - **Edit Rx:** pick an alternative medication.
  - **Reject Visit:** "rejection reason(s) from a preset grid. Optional internal chart note… patient notification (no charge)".
  - **Request Clarification:** "Visit auto-expires 72 hours after clarification is sent if patient does not respond."
  - **Refer — In-Person:** "No prescription issued. No charge… Patient receives portal message."
  - **Escalate / Flag:** "Eight reason options. Does not automatically resolve the visit." The eight reasons are not listed (not stated).
- **§3.4 SMS:** "Hard rule — no PHI in SMS ever… SMS text is limited to: visit status notification + portal URL only." Exact texts:
  - Approved: "Your Ecura Health visit is complete. Your prescription has been sent to your pharmacy. Log in to your portal for details. ecurahealth.com/portal"
  - Rejected: "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Log in to your portal for details and next steps."
  - Clarification: "Your Ecura Health physician has a follow-up question about your visit. Log in to your portal to respond."
  - Referred: "Your Ecura Health visit has been reviewed. Your physician recommends an in-person evaluation. Log in to your portal for details."
  - P3 Refill approved: "Your Ecura Health prescription has been renewed. Log in to your portal for details."
  - P3 Check-in due: "Your quarterly Ecura Health check-in is due. Log in to your portal to complete it. ecurahealth.com/portal"
  - P3 Check-in overdue: "Your Ecura Health check-in is overdue. Your refill cannot be processed until your check-in is complete. Log in now."
- **§3.5 Patient portal (P1):**
  - Home, My Visits, My Prescriptions, Account (consent records).
  - "Messages — structured message form with topic selection (5 categories), 3-step compose flow, autoresponder integration, inbox with thread view".
  - "Condition intake — linked from conditions page, 17-step questionnaire (UTI example)".

## §4 Phase 2 (refill)

- **§4.1 Refill CIF content per condition:**
  - HTN: two BP readings with dates, a 7-item symptom screen, BMP, NSAIDs.
  - Hyperlipidemia: a 5-item statin screen, LDL, interaction medications, grapefruit/red yeast rice.
  - Hypothyroidism: 8 undertreated and 6 overtreated symptoms, TSH, pregnancy.
- **§4.2 System flags** ("informational, not blocking"; the physician can override):

  | Flag                | Trigger                         | Chip                                 |
  | ------------------- | ------------------------------- | ------------------------------------ |
  | LAB_OVERDUE         | lab > 365 days                  | Amber, "Labs 12+ months old"         |
  | LAB_MISSING         | no lab                          | Red                                  |
  | BP_ELEVATED         | either reading >150 / >95       | Amber                                |
  | BP_CRITICAL         | >180 / >110                     | Red, "BP critical — review urgently" |
  | STATIN_MUSCLE_SX    | muscle symptoms                 | Red                                  |
  | STATIN_DARK_URINE   | dark urine                      | Red, "Dark urine — refer in-person"  |
  | TSH_HIGH            | TSH > 4.5                       | Red                                  |
  | TSH_LOW             | TSH < 0.3 mIU/L                 | Red                                  |
  | CLONIDINE_REQUEST   | clonidine requested             | **Hard stop**                        |
  | PREGNANCY_DISCLOSED | pregnancy disclosed             | Amber                                |
  | NEW_INTERACTION_MED | new interaction-risk medication | Amber                                |
  | CARDIAC_EVENT       | cardiac event in 12 months      | Red                                  |

- **§4.3 Clonidine:**
  - The check is server-side, case-insensitive and a partial match. When it fires, the visit is not created and the patient is not charged.
  - Audit action: `visit.blocked_clonidine`.
  - Patient text: "We are unable to process a refill for clonidine through Ecura Health. Clonidine requires supervised management due to the risk of rebound hypertension on discontinuation. Please contact your prescribing physician for this refill."
  - **PCSK9 inhibitors are not mentioned.** The 26-Oct call added them as an exclusion.
- **§4.4 Lab currency:**
  - Maximum lab age is 365 days for BMP, LIPID_PANEL and TSH, and 90 days for HbA1c (P3).
- **§4.5 Portal:**
  - "Refill an existing prescription" section.
  - Lab upload.
  - Upsell after the third refill: "Did you know? Switch to a subscription and save on future refills while getting ongoing monitoring."
- **Refill proof-of-prescription images and dropdowns** (26-Oct call): not stated in this document.

## §5 Phase 3 (subscription)

- **§5.1 Monitoring panel:** traffic-light status.
  - Green = stable.
  - Amber = borderline.
  - Red = "critical value, significant score change, 30+ days silent, lab significantly overdue".
  - Auto-calculated; the physician can override.
  - Each row has a sparkline (5 points). Clicking a row opens a side panel.
- **§5.2 Lifecycle:**
  - Enrollment goes through an onboarding check-in followed by physician approval.
  - Reminders go out 30 and 7 days before the due date and on the due date. A patient 14 days overdue goes to the outreach queue; at 30 days overdue the physician is alerted.
  - Renewal and cancellation are handled through Stripe.
- **§5.3 Outreach triggers:**

  | Trigger                       | When                                             |
  | ----------------------------- | ------------------------------------------------ |
  | Check-in reminder             | 30 days before due                               |
  | Check-in reminder final       | 7 days before due                                |
  | Check-in overdue — mild       | 14 days past due                                 |
  | Check-in overdue — severe     | 30 days past due                                 |
  | Lab overdue reminder          | 14 days before the 12-month window closes        |
  | Lab result uploaded           | on upload                                        |
  | Flagged metric, no follow-up  | 3 days after a red flag with no physician action |
  | Subscription renewal upcoming | 30 days before renewal                           |
  | Payment failure               | day of the failed charge                         |

- **§5.4** introduces a `monitoring_readings` table. **§5.5 Portal:** "bi-weekly BP readings", plus pause/cancel/upgrade with a "your refills will stop" notice.

## §6 Integrations

- **§6.1 e-Prescribing:**
  - Provider: "Dosespot, DrFirst, or Surescripts-certified partner".
  - Failure handling: "If e-prescription transmission fails: visit status is NOT set to approved… Patient is NOT charged. System retries once automatically".
- **§6.2 Stripe:**
  - "Capture-on-approval pattern: create PaymentIntent when patient submits CIF (status: requires_capture) · Capture on physician approval · Cancel PaymentIntent on rejection — no charge."
  - Webhooks are listed. "Do not rely on Stripe dashboard as source of truth".
- **§6.3 Twilio:**
  - 10-DLC registration.
  - STOP is honoured immediately.
  - **"Do not send more than 3 SMS to a patient in a 24-hour period across all triggers."**
- **§6.4 Labs:** manual upload for Phase 2. Health Gorilla or Particle Health is optional ("$500–1,500/month… 4–8 weeks").
- **§6.5 Identity verification:**
  - "Government-issued ID must be verified before any prescription is issued."
  - Phase 1 MVP approach: "Patient uploads photo of government ID during intake. Physician reviews the uploaded image… marks as verified."
  - The automated option ("Stripe Identity or Persona.com… selfie is matched against ID photo") is "Recommended for Phase 3 enrollment automation".
  - Re-verification is required "if more than 2 years have passed".

## §7 Security and compliance

- **§7.1:**
  - Encryption at rest and in transit (TLS 1.2+, HSTS).
  - RBAC at the API layer. "Physicians can only access patients assigned to them".
  - **Read access to PHI must be logged.**
  - Session timeouts: physician 4 hours of inactivity, patient 2 hours.
  - Re-authentication before approving a prescription. MFA recommended for physicians.
  - BAA register.
- **§7.2 Retention:**
  - Medical records: at least 7 years, soft delete only.
  - Audit logs: permanent.
  - ID and lab documents: 7 years, S3 versioning, "Do not allow direct deletion from UI".
  - SMS logs: at least 1 year.
- **§7.3 State rules:** "The following states do not permit async telemedicine prescribing and must be blocked": the RESTRICTED_STATES constant lists AK, AZ, AR, DE, IN, KS, KY, MN, MS, NM, NY, RI, TN, VT, WV (15 states).
  - The comments add: "Check at CIF submission, not at account creation", "Store in cif_responses AND visits.patient_state_at_visit (add this column)", and "Physician licensed states… must also be checked".
  - The list is a code constant. Nothing here makes it configurable.
- **§7.4:**
  - The chart note documents the async store-and-forward encounter.
  - "Ryan Haight Act compliance: the platform is designed for non-controlled substances only. No Schedule II–V controlled substances. If a condition treatment would require a controlled substance, the visit must be declined and patient referred."
  - The licensure check is required before transmission.
  - Chart notes are locked after approval.

## §8 Scalability

- **§8.1:** PostgreSQL, specific indexes, and a 500-patient panel load test before launch.
- **§8.2:**
  - "Adding new Phase 1 conditions… Create a new CIF JSON schema… New condition live in 1–2 days of development per condition". New conditions are a development task, not an admin configuration task.
  - The platform is built for "one primary physician at launch".
  - Video, GLP-1 and mobile are future items.
- **§8.3 Timeline:** P1 14–18 weeks; P2 +3–4 weeks; P3 +8–12 weeks.
- **§8.4 Stack:** "Node.js with Express or Fastify, OR Python with FastAPI", React/Next.js and AWS.
  - **26-Oct decision #21 changes this to Java + Spring Boot.**
- **Closing:** "All changes to this document require physician review for clinical logic changes and attorney review for compliance-related changes."

## Not stated in this document

The following items are not stated:

- multi-condition visits or a 2-condition price;
- a $49.99 refill price;
- a message window (e.g., 7 days);
- the thread-lock rule;
- red-flag or yellow-flag handling, which is left to the CIF;
- hard-stop data retention;
- provider-side card entry;
- the PA-policy disclosure;
- the Escalate reason list;
- the rejection reason grid contents;
- the configurability of state lists and flag criteria.
