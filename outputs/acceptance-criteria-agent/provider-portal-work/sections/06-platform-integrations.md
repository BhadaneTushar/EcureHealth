# Section: Platform & Non-Functional

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** platform-wide security, storage, retention, device and browser requirements. They apply to the website, Patient Portal and provider portal, not to one screen.
- **Workflow:** every request travels over TLS → the server checks the user's role and record access → PHI is read from encrypted storage (database, file storage) → documents are served through short-lived signed links → card data goes only to the payment processor → records are kept for the retention period and are never hard-deleted from the UI.
- **Roles:** Patient, Super Admin (Erica), Physician, Staff (MOM 2026-11-02 §13). Physician cannot modify questionnaires or see analytics or the ledger; Staff should not access questionnaires; detailed permissions pending Erica's write-up (A9, O9).
- **Confirmed business rules:**
  - HIPAA-eligible hosting with an executed BAA before launch; encryption in transit and at rest; role-based access separating patient, physician and administrator; audit logging of all PHI access (Requirements Summary §6 Cross-cutting).
  - TLS 1.2 minimum, no HTTP in production, HSTS, SSL database connections; database and S3 encryption at rest (EMR Dev Spec §7.1).
  - RBAC enforced at the API layer, not just the UI; patients reach only their own records; admin access logged (EMR Dev Spec §7.1).
  - Uploaded documents in S3 with server-side encryption, signed URLs expiring after 15 minutes, never public URLs (EMR Dev Spec §8.4 File storage).
  - Retention: medical records 7 years minimum from last patient contact, soft delete; ID and lab uploads 7 years, S3 versioning, no direct deletion from the UI; SMS logs 1 year minimum with content and delivery status (EMR Dev Spec §7.2).
  - Card details never stored by Ecura; tokenised by the processor (EMR Dev Spec §6.2; Requirements Summary §6 Payment).
  - Nothing is stored for a visitor who hits a hard stop (MOM 2026-10-26 §3).
  - Mobile-friendly / mobile-first (Dr. Perez: transcript 01-18-aug L335; client vision doc L75, L192; EMR Dev Spec §8.4 Frontend).
- **Thinkitive-only values (SRS Phase 1 NFR p66, not stated by Dr. Perez):** AES-256 at rest; 375 px minimum width; WCAG 2.1 AA; latest two versions of Chrome, Safari, Edge, Firefox plus iOS Safari and Android Chrome; PCI SAQ A.
- **Conflicts:**
  - Access scope: EMR Dev Spec §7.1 "Physicians can only access patients assigned to them" vs MOM 2026-11-02 §13, where a second Physician has "the same as Erica" clinical access (questionnaire and messaging).
  - Payment hold: EMR Dev Spec §6.2 creates a PaymentIntent at CIF submission (requires_capture, an authorization hold) vs project-context Critical Rules "no pre-authorisation hold that reads as a charge" (already open in Patient Portal AC-EPIC-PAY-US-005.1).
  - Document deletion: Patient Portal AC (EPIC-IDV-US-001, EPIC-INTAKE-US-007, EPIC-FUL-US-007) lets the patient "retake or delete" a photo while uploading; EPIC-NFR-US-003 says documents are "never deletable from the user interface".
  - Audit log retention: EMR Dev Spec §7.2 "Permanent — never purged" vs EPIC-AUDIT-US-008 "at least 6 years" (Audit Logs section; noted here, not resolved here).
  - Provider session timeout: EMR Dev Spec §7.1 4 hours vs SRS NFR p66 30 minutes (belongs to EPIC-AUTH-US-011; noted only).
- **Dependencies / downstream:** user roles (EPIC-USR-US-003, EPIC-USR-US-005), audit log (EPIC-AUDIT-US-001, -008), payments (EPIC-PAY-US-005, -008, -012), identity verification and photo uploads (EPIC-IDV-US-001, EPIC-INTAKE-US-007, EPIC-FUL-US-007), SMS (EPIC-NOTIF-US-002, EPIC-INT-US-004), chart notes (locked after approval, EMR Dev Spec §7.4).
- **Gaps:** these SRS NFRs have no story in this section: HIPAA hosting and BAA register, availability (99.5% monthly uptime, intake open 24/7), performance (pages under 3 s on 4G, queue updates within 10 s), PHI in payment descriptions and email subject lines, Phase 3 readiness, versioned JSON API (EMR Dev Spec §8.4 Backend). Not covered below.

## Story: EPIC-NFR-US-002 — Encryption
**Summary:** As a Patient, I should have all my health information encrypted in transit (TLS 1.2 or higher with HSTS) and at rest in the database and file storage, so that my data cannot be read if intercepted or stolen.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-002.1 — Encryption in Transit
1. Every website, Patient Portal, provider portal and API endpoint is served over HTTPS with TLS 1.2 or higher; connections offering only TLS 1.1 or lower are refused.
2. No endpoint in production serves content over plain HTTP.
3. Every HTTPS response carries a Strict-Transport-Security (HSTS) header.
4. Connections from the application to the database use SSL.
5. [Needs Clarification — whether a plain-HTTP request is redirected to HTTPS or refused; the HSTS max-age and whether subdomains are included]

#### AC-EPIC-NFR-US-002.2 — Encryption at Rest
1. All PHI stored in the database is encrypted at rest (database or storage-level encryption enabled).
2. All uploaded files (ID, selfie, clinical photos, prescription bottle photos, lab documents) are stored with server-side encryption enabled.
3. Database backups and the read replica are encrypted.
4. [Needs Clarification — the encryption standard: SRS states AES-256 (design footer also shows "256-bit encryption"); EMR Dev Spec allows SSE-S3 or SSE-KMS. Confirm the required algorithm and key management (provider-managed or customer-managed keys)]
5. [Needs Clarification — the platform must run on HIPAA-eligible infrastructure with an executed BAA before launch (Requirements Summary §6); confirm whether that is verified under this story or a separate story]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | TLS 1.2 minimum, no HTTP in production, HSTS, SSL DB connections | EMR Dev Spec §7.1 (doc-text L405); Requirements Summary §6 Cross-cutting (L363); SRS NFR p66 (srs-text L2097) |
| .2 | DB and S3 encrypted at rest; backups / replica | EMR Dev Spec §7.1 (doc-text L404), §8.4 Database and File storage (L455–L456); AES-256 SRS NFR p66 only; "256-bit encryption" design capture 2026-11-03 activation screen (inventory L92, design only) |

## Story: EPIC-NFR-US-003 — Document Storage
**Summary:** As a Patient, I should have my uploaded ID, selfie, photos and lab documents stored encrypted, served only through links that expire within 15 minutes, never deletable from the user interface and kept for at least 7 years, so that my documents stay private and available.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-003.1 — Private Encrypted Storage
1. Uploaded ID (front and back), selfie, clinical photos, prescription bottle photos and lab documents are stored in private file storage with server-side encryption.
2. No uploaded document is reachable through a public URL; a request for a stored file without a valid signed link is refused.

#### AC-EPIC-NFR-US-003.2 — Expiring Links
1. A document is shown or downloaded only through a signed link generated for the signed-in user who is allowed to see it.
2. A signed link stops working 15 minutes after it is generated; opening it after that returns an access error, not the file.
3. Each view or download of an ID document or lab document is logged in the audit log (see EPIC-AUDIT-US-001).

#### AC-EPIC-NFR-US-003.3 — No Deletion from the UI
1. No screen in the Patient Portal or provider portal offers a delete action for a stored document.
2. File storage keeps earlier versions of each document (versioning enabled), so an overwritten file can be recovered.
3. [Needs Clarification — the Patient Portal AC let the patient "retake or delete" a photo during upload (AC-EPIC-IDV-US-001.2, AC-EPIC-INTAKE-US-007.2, AC-EPIC-FUL-US-007.3). Confirm that removing a photo before the visit is submitted is allowed and that the rule applies once the document is saved to the record]
4. [Needs Clarification — when a patient replaces ID or selfie at re-verification (after 2 years), whether the earlier ID is kept as a prior version]

#### AC-EPIC-NFR-US-003.4 — Retention
1. Stored documents are kept for at least 7 years.
2. [Needs Clarification — whether the 7 years run from upload or from the last patient contact (as for medical records); the EMR Dev Spec names only ID documents and lab uploads — confirm selfie, clinical and bottle photos follow the same rule; what happens after the period]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | S3, server-side encryption, never public URLs | EMR Dev Spec §8.4 File storage (doc-text L456), §6.5 (encrypted S3 URL); SRS NFR p66 "files in private storage" |
| .2 | Signed URLs expire after 15 minutes; document views logged | EMR Dev Spec §8.4 File storage (L456); SRS NFR p66; EMR Dev Spec §7.1 Audit logging (L407) |
| .3 | No direct deletion from UI; S3 versioning | EMR Dev Spec §7.2 Uploaded documents (L414); re-verification after 2 years §6.5; delete-before-submit conflict: Patient Portal AC EPIC-IDV-US-001 (L671), EPIC-INTAKE-US-007.2 (L1017), EPIC-FUL-US-007 (L1132) |
| .4 | 7 years minimum | EMR Dev Spec §7.2 (L414); PRD p20 §11.2 (via coverage audit REQ-BA-154) |

## Story: EPIC-NFR-US-004 — Card Data
**Summary:** As a Patient, I should have my card details handled only by the payment processor as a token, never stored by Ecura, so that my payment data is never exposed.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-004.1 — Card Entry Through the Processor
1. Card number, expiry and CVC are entered only in the payment processor's secure fields, in the Patient Portal and when a provider enters a card for a patient (EPIC-PAY-US-008).
2. Card number and CVC are never sent to or through Ecura servers.
3. The payment screen states that Ecura Health does not store the card number.
4. [Needs Clarification — the exact copy; the client prototypes use "Encrypted and processed securely. Ecura Health does not store your card number."]

#### AC-EPIC-NFR-US-004.2 — What Ecura Stores
1. Ecura stores only the processor token for a card, with card brand, last 4 digits and expiry (and billing ZIP if collected).
2. No Ecura database table, log, audit entry or export contains a full card number or CVC.
3. Screens that show a saved card show only brand, last 4 digits and expiry.

#### AC-EPIC-NFR-US-004.3 — Charges Use the Token
1. Charges and refunds are made by the processor against the stored token; Ecura keeps its own record of each charge amount and processor payment reference.
2. [Needs Clarification — PCI scope: SRS states PCI SAQ A (processor-hosted fields only); confirm with the chosen processor (vendor pending, MOM 2026-11-02 O1)]
3. [Needs Clarification — EMR Dev Spec creates a PaymentIntent with status requires_capture at CIF submission (an authorization hold); project-context and the calls say no hold that reads as a charge. Hold or no hold? (open in Patient Portal AC-EPIC-PAY-US-005.1)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Processor secure fields; card data never touches Ecura servers; staff can add a card | SRS US-5.4 p28–29 (srs-text L940–L955, Thinkitive SRS); EMR Dev Spec §6.2 (doc-text L376); prototypes digest L740 (client prototype copy) |
| .2 | Token, brand, last 4, expiry only | SRS US-5.4 entity Payment Method; Requirements Summary §6 Payment; PRD L372 "Tokenised; card numbers never stored" |
| .3 | Own charge records; SAQ A; hold conflict | EMR Dev Spec §6.2 Revenue reporting (doc-text L380); SRS NFR p66 Payments; MOM 2026-11-02 §10, O1; project-context Critical Rules |

## Story: EPIC-NFR-US-005 — Access Control
**Summary:** As a Patient, I should be able to reach only my own records, with every permission enforced on the server and admin access logged, so that no other user can read my data through the interface or the API.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-005.1 — Patients Reach Only Their Own Records
1. A signed-in patient can open only their own visits, messages, documents, prescriptions, payments and account.
2. Changing a record ID in a portal URL or API request to another patient's record returns an access error and no data.
3. A patient account cannot call any provider portal or admin API.

#### AC-EPIC-NFR-US-005.2 — Server-Side Enforcement
1. Every API request is checked on the server for the user's role and their right to the requested record; hiding a button or menu in the UI is not the only control.
2. A request without a valid session returns an authentication error and no data.
3. A provider portal user calling an API outside their role's permissions gets an access error and no data.
4. [Needs Clarification — role permissions: Physician cannot modify questionnaires or see analytics or the ledger; Staff should not access questionnaires; the full list is pending Erica's write-up (MOM 2026-11-02 A9, O9; see EPIC-USR-US-005)]

#### AC-EPIC-NFR-US-005.3 — Access Is Logged
1. Every access to PHI is logged in the audit log, including reading a visit, viewing a patient record, downloading a lab document and viewing an ID document (see EPIC-AUDIT-US-001).
2. Every action taken by an admin (Super Admin) account is logged.

#### AC-EPIC-NFR-US-005.4 — Physician Scope
1. [Needs Clarification — EMR Dev Spec: "Physicians can only access patients assigned to them"; MOM 2026-11-02 §13: a second Physician has the same clinical access as Erica. Confirm whether Physicians see all patients or only assigned ones, and how a patient is assigned]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Patients access only their own records | EMR Dev Spec §7.1 Access controls (doc-text L406); Requirements Summary §6 Cross-cutting |
| .2 | RBAC at the API layer; role limits | EMR Dev Spec §7.1 (L406); MOM 2026-11-02 §13 [00:45:00–01:00:00], A9, O9 |
| .3 | PHI read access logged; admin access logged | EMR Dev Spec §7.1 Audit logging (L407), Access controls (L406); Requirements Summary §6 |
| .4 | Assigned-patient rule vs same access as Erica | EMR Dev Spec §7.1 (L406); MOM 2026-11-02 §13 |

## Story: EPIC-NFR-US-006 — Record Retention
**Summary:** As a Super Admin, I should have medical records and chart notes kept for at least 7 years from the last patient contact with soft delete only, and SMS content and delivery logs kept for at least 1 year, so that Ecura meets record-keeping law.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-006.1 — Medical Records and Chart Notes
1. Medical records (patient record, visits, questionnaire responses, chart notes, prescriptions) are kept for at least 7 years from the patient's last contact.
2. A patient's last-contact date is recorded so the retention period can be calculated.
3. Signed chart notes stay locked; retention does not allow them to be edited.
4. [Needs Clarification — some states require longer than 7 years (EMR Dev Spec §7.2); which states and periods apply, and whether the longest period is used for all patients]
5. [Needs Clarification — what happens when the period ends (kept, archived or purged) and who approves it]

#### AC-EPIC-NFR-US-006.2 — Soft Delete Only
1. No user, including the Super Admin, can permanently delete a patient record from the UI.
2. Removing a patient sets the record inactive; the medical record stays stored and readable by permitted roles.
3. [Needs Clarification — whether an inactive patient can still sign in or be found in patient search]

#### AC-EPIC-NFR-US-006.3 — SMS Logs
1. The exact content and delivery status of every SMS sent are stored.
2. SMS logs are kept for at least 1 year.
3. [Needs Clarification — EMR Dev Spec notes that TCPA may require longer than 1 year; confirm the period]

#### AC-EPIC-NFR-US-006.4 — Hard-Stopped Visitors
1. No record is created for a visitor who hits a hard stop, so nothing is retained for them.

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | 7 years from last contact; state variation; chart notes locked | EMR Dev Spec §7.2 Medical records (doc-text L412), §7.4 chart notes locked; SRS Open Issues p67 "kept per state law" |
| .2 | Soft delete (is_active = FALSE), not hard delete | EMR Dev Spec §7.2 (L412); SRS p67 "deleted accounts keep the medical record" |
| .3 | SMS content and delivery status, 1 year minimum | EMR Dev Spec §7.2 SMS logs (L415), §6.3 Delivery (L384) |
| .4 | No data stored on hard stop | MOM 2026-10-26 §3 [00:05:00–00:10:00] |

## Story: EPIC-NFR-US-007 — Responsive Design
**Summary:** As a Patient, I should be able to use the website and Patient Portal on a phone from 375 px wide, with camera capture for ID, selfie, bottle and clinical photos, and as a Provider use the key review screens on a phone, so that visits can be completed anywhere.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-007.1 — Website and Patient Portal on a Phone
1. Every website and Patient Portal screen renders correctly and every action can be completed at a viewport width of 375 px, as well as on tablet and desktop.
2. A patient can complete the whole visit on a phone: eligibility, account creation, questionnaire, uploads, pharmacy, card, submit, messages and payments.
3. [Needs Clarification — 375 px is from the Thinkitive SRS; Dr. Perez asked for "mobile friendly" / "mobile-first" without a width. Confirm 375 px as the minimum and the tablet and desktop widths to test]

#### AC-EPIC-NFR-US-007.2 — Camera Capture
1. On a phone, each upload for ID front, ID back, selfie, prescription bottle photos and clinical photos offers the device camera as well as choosing a file.
2. A photo taken with the camera goes through the same preview and retake steps as an uploaded file (EPIC-IDV-US-001, EPIC-INTAKE-US-007, EPIC-FUL-US-007).

#### AC-EPIC-NFR-US-007.3 — Provider Screens on a Phone
1. A provider can sign in to the provider portal on a phone.
2. [Needs Clarification — which provider portal screens are the "key review screens" that must work on a phone (dev feedback 2026-11-04); Dr. Perez's vision says "patients and I" use it on phones or tablets]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Mobile friendly; 375 px | Transcript 01-18-aug L335 (Dr. Perez "mobile friendly"); client vision doc L75, L192; EMR Dev Spec §8.4 Frontend (doc-text L457); SRS NFR p66 and US-1.1 AC4 (375 px, Thinkitive SRS) |
| .2 | Camera capture for ID, selfie, bottle, clinical photos | SRS NFR p66 Mobile; Patient Portal AC EPIC-IDV-US-001 (L671), EPIC-INTAKE-US-007 (L1017), EPIC-FUL-US-007 (L1132) |
| .3 | Key provider screens usable on phone | SRS NFR p66; PRD §11.2 (via coverage audit REQ-BA-149); dev feedback review.md L22 |

## Story: EPIC-NFR-US-008 — Accessibility & Browsers
**Summary:** As a Patient, I should be able to use the website and portal to WCAG 2.1 AA on the latest two versions of Chrome, Safari, Edge and Firefox and on iOS Safari and Android Chrome, so that the service is usable by everyone.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-NFR-US-008.1 — WCAG 2.1 AA
1. Website and Patient Portal screens meet the WCAG 2.1 Level A and AA success criteria.
2. Every flow (eligibility, account, questionnaire, uploads, pharmacy, payment, messages) can be completed with a keyboard only and with a screen reader.
3. Form fields have labels, errors are announced in text, and images that carry meaning have text alternatives.
4. [Needs Clarification — WCAG 2.1 AA is from the Thinkitive SRS only; confirm with Dr. Perez, whether the provider portal is in scope, and whether an accessibility audit report is a deliverable]

#### AC-EPIC-NFR-US-008.2 — Supported Browsers
1. The website and portals work on the latest two versions of Chrome, Safari, Edge and Firefox on desktop.
2. The website and Patient Portal work on iOS Safari and Android Chrome.
3. [Needs Clarification — the browser list is from the Thinkitive SRS only; which iOS and Android versions; what an unsupported browser shows]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | WCAG 2.1 AA | SRS NFR p66 Accessibility (srs-text L2114, Thinkitive SRS); no client source found |
| .2 | Latest two Chrome, Safari, Edge, Firefox; iOS Safari, Android Chrome | SRS NFR p66 Browsers (srs-text L2115–L2116); no client source found |

---

# Section: Third party Integrations

### B. Business Logic and Impacted Workflow (section level)
- **Feature / module:** external services — payment processor, e-prescribing partner, transactional email, SMS, maps / pharmacy directory.
- **Workflow:** patient picks a pharmacy (ScriptSure directory, located with Google Maps) → saves a card with the processor → submits → Physician approves → card charged through the processor → prescription sent through ScriptSure → patient told by SMS (Twilio) and email (AWS SES). Referred patients see nearby urgent cares.
- **Roles:** Patient (receives messages, chooses pharmacy, pays); Physician (sends prescriptions); Super Admin (Erica — vendor choice, ledger). Staff role in these flows not stated.
- **Confirmed business rules:**
  - SMS via Twilio and email via AWS SES (MOM 2026-10-29 §1 decision 1).
  - ScriptSure accepted for e-prescribing if it fits the workflow (MOM 2026-10-29 §1 decision 2; research and demo still open, MOM 2026-11-02 A17).
  - Stripe is the client's first choice; final payment vendor with Erica (MOM 2026-11-02 §10, A3, O1); alternatives Square, CardConnect, Stax.
  - Prescription is sent only after a successful payment; failed payment sends nothing and alerts the patient (MOM 2026-11-02 §4).
  - Pharmacies = ScriptSure-registered pharmacies near the patient's current location (Google Maps), different-address option, home-address fallback, about 5–10 miles, mail order regardless of location, no partner pharmacies (MOM 2026-11-02 §11).
  - Medication list = Erica's CIF list, linked to ScriptSure by NDC ID; no controlled medications, no EPCS (MOM 2026-11-02 §12).
  - Patients cannot print the prescription; e-prescription only (MOM 2026-11-02 §5).
  - Referral page: primary care plus at least two urgent cares near the patient's current device location (MOM 2026-10-29 §12).
  - SMS: no PHI, fixed templates, max 3 per patient per 24 h, STOP honoured immediately (EMR Dev Spec §6.3; project-context Critical Rules).
- **Conflicts:**
  - Email vendor: AWS SES (MOM 2026-10-29) vs SendGrid (project-context Tech Stack; PRD L374; original sheet vendor). The newer call wins; project-context is out of date.
  - Order of charge and transmission: EMR Dev Spec §6.1 "If e-prescription transmission fails… Patient is NOT charged" (transmit, then charge) vs MOM 2026-11-02 §4 "prescription sent only after a successful payment" (charge, then transmit).
  - e-Prescribing vendor: EMR Dev Spec §6.1 recommends Dosespot or DrFirst; project-context says DoseSpot or DrFirst [TBD]; the call chose ScriptSure (newer wins).
- **Dependencies / downstream:** EPIC-PAY-US-005/-008/-012/-013, EPIC-ERX-US-004/-005/-006/-007/-011, EPIC-FUL-US-001/-009, EPIC-NOTIF-US-002/-003/-006, EPIC-REF-US-002/-004, EPIC-NFR-US-004, EPIC-NFR-US-006 (SMS logs). BAAs with every vendor handling PHI (EMR Dev Spec §7.1).
- **Gaps:** urgent-care data source and denied-location fallback not discussed (MOM 2026-11-02 O10); missing or discontinued NDC in ScriptSure (O12); EPIC-INT-US-005 (PDF generation) is not in this section's input file and is not covered here.

## Story: EPIC-INT-US-001 — Credit card processor
**Summary:** As a Patient, I should be able to have my saved card charged securely by a payment processor, so that I pay only for approved care.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-INT-US-001.1 — Processor
1. Card saving, charges and refunds run through one payment processor that is Stripe or a HIPAA-eligible equivalent approved by Ecura.
2. [Needs Clarification — final vendor: Stripe is Erica's first choice; Square, CardConnect and Stax are backups; decision pending with Erica (MOM 2026-11-02 A3, O1). Payments development depends on it]

#### AC-EPIC-INT-US-001.2 — Charge Only on Approval
1. Saving a card at intake does not charge it.
2. The saved card is charged through the processor only when the Physician approves the visit.
3. No charge is made for a hard stop, red-flag referral, rejection, referral or expired visit.
4. The prescription is sent only after the charge succeeds.
5. [Needs Clarification — authorization hold at submission (EMR Dev Spec PaymentIntent requires_capture) or no hold (project-context); see AC-EPIC-NFR-US-004.3]

#### AC-EPIC-INT-US-001.3 — Failures, Refunds and Records
1. When a charge fails, no prescription is sent and the patient gets an alert explaining that the prescription was not sent and asking them to update the payment method.
2. After a failed charge, either the provider charges the updated card (EPIC-PAY-US-012) or the patient pays from the portal and the provider is notified.
3. Refunds are issued through the processor for the full amount (EPIC-PAY-US-002, EPIC-PAY-US-013).
4. Every charge and refund is stored in Ecura's own records with the amount and processor reference; processor webhook events are logged in the audit log.
5. Card data is handled only as a processor token (EPIC-NFR-US-004).

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Stripe or HIPAA-eligible equivalent; vendor pending | Requirements Summary §6 Payment (L367–L368); MOM 2026-10-29 §1 [00:00:00], O1; MOM 2026-11-02 §10 [00:30:00], A3, O1; transcript 2026-11-02 L180–L187 |
| .2 | Charge on approval only; no charge on decline; Rx after payment | Requirements Summary §6 Payment; MOM 2026-11-02 §4 [00:10:00–00:15:00]; project-context Critical Rules |
| .3 | Failed payment alert and recovery; full refund; own records; webhooks logged | MOM 2026-11-02 §4 [00:15:00], §3 [00:05:00–00:10:00]; EMR Dev Spec §6.2 (doc-text L376–L380) |

## Story: EPIC-INT-US-002 — E-prescriptions
**Summary:** As a Physician, I should be able to send prescriptions through a Surescripts-certified e-prescribing partner, so that pharmacies receive them electronically.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-INT-US-002.1 — Partner
1. Prescriptions are sent through ScriptSure, a Surescripts-certified e-prescribing partner.
2. [Needs Clarification — ScriptSure was accepted "as long as it works with the flow"; Thinkitive's research and demo are still open (MOM 2026-10-29 A1, carried as 2026-11-02 A17)]

#### AC-EPIC-INT-US-002.2 — Transmission
1. On approval, the system sends the prescription to the partner with patient demographics, prescriber NPI, medication name, sig, quantity, refills and the pharmacy NCPDP ID.
2. Prescriptions can be routed to retail and mail-order pharmacies.
3. The partner's transmission confirmation and reference number are stored on the visit.
4. Prescriptions are sent only electronically; the patient cannot print or download the prescription itself.
5. Only non-controlled medications are prescribed; no EPCS or identity proofing for controlled substances is set up.

#### AC-EPIC-INT-US-002.3 — Transmission Failure
1. If transmission fails, the Physician is notified and the system retries once automatically before the Physician must act (EPIC-ERX-US-007).
2. A failed transmission is not shown to the patient as sent.
3. [Needs Clarification — EMR Dev Spec: a failed transmission leaves the visit not approved and the patient not charged (transmit, then charge); MOM 2026-11-02 §4: the prescription is sent only after a successful payment (charge, then transmit). Confirm the order and whether a charged patient is refunded if transmission then fails]

#### AC-EPIC-INT-US-002.4 — Medications and Pharmacies from the Partner
1. Each medication in Erica's per-condition list is linked to the partner's medication by NDC ID; the live partner catalogue is not shown.
2. The pharmacy list shown to the patient contains only pharmacies registered with ScriptSure (EPIC-INT-US-006).
3. [Needs Clarification — what happens when an NDC is missing or discontinued in ScriptSure (MOM 2026-11-02 O12); NDC IDs pending from Erica (A6)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | ScriptSure, conditional; Surescripts-certified partner | MOM 2026-10-29 §1 decision 2 [00:00:00]; transcript 2026-10-29 L39–L49; MOM 2026-11-02 A17; EMR Dev Spec §6.1 (doc-text L368); sheet vendor column |
| .2 | Payload, NCPDP, mail order, reference stored; e-Rx only; no controlled meds | EMR Dev Spec §6.1 (L369–L370); MOM 2026-11-02 §5 [00:15:00], §12 [00:45:00]; transcript 2026-11-02 L241; EMR Dev Spec §7.4 Ryan Haight |
| .3 | Retry once, physician notified; order conflict | EMR Dev Spec §6.1 Failure handling (L371); MOM 2026-11-02 §4 [00:15:00] |
| .4 | Erica's list linked by NDC; ScriptSure-registered pharmacies | MOM 2026-11-02 §12 [00:40:00–00:45:00], §11 [00:35:00], O12; transcript 2026-11-02 L195–L197, L227 |

## Story: EPIC-INT-US-003 — email
**Summary:** As a Patient, I should be able to receive account and visit emails from a transactional email service, so that confirmations reach me reliably.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-INT-US-003.1 — Email Service
1. Account emails (activation code, password reset) and visit emails are sent through AWS SES.
2. Emails are sent from the server on trigger events, not from the browser.
3. Each email send is logged with its delivery status.
4. [Needs Clarification — the sender address and domain; whether a BAA is in place for the email service (EMR Dev Spec BAA list names Twilio, S3 and the e-prescribing vendor, not email)]

#### AC-EPIC-INT-US-003.2 — Content
1. Visit emails use the fixed templates in the auto-response template library (A2, A3, B1–B7), with every variable filled (EPIC-NOTIF-US-003).
2. Required account and visit emails are still sent when the patient turns SMS off.
3. [Needs Clarification — whether emails may name the condition, medication or pharmacy (open in Patient Portal AC-EPIC-NOTIF-US-003.2); what happens when an email bounces]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | AWS SES; server-side sends | MOM 2026-10-29 §1 decision 1 [00:00:00]; transcript 2026-10-29 L29; sheet vendor column; SendGrid conflict: project-context Tech Stack L60, PRD L374; delivery logging and BAA EMR Dev Spec §6.3 (L384, by analogy), §7.1 (L409) |
| .2 | Template emails; email kept when SMS off | Patient Portal AC EPIC-NOTIF-US-003 (New Auto-Response Templates); SRS US-8.11 AC p43 |

## Story: EPIC-INT-US-004 — Messaging
**Summary:** As a Patient, I should be able to receive SMS updates from fixed templates with no health details, and opt out, so that I stay informed without exposing PHI.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-INT-US-004.1 — Twilio and Fixed Templates
1. SMS are sent through Twilio from a registered 10-DLC number, with Ecura Health registered as the brand.
2. SMS are sent from the server on trigger events, never from the browser.
3. Every SMS uses a fixed template that contains only a visit status notice and the portal link; no condition, medication, pharmacy or other health detail.
4. [Needs Clarification — rejection SMS wording open (project-context O4; Patient Portal AC-EPIC-NOTIF-US-002.2)]

#### AC-EPIC-INT-US-004.2 — Consent and Opt-Out
1. No SMS is sent unless the patient has given SMS consent; consent is checked before every send.
2. A STOP reply is honoured immediately: SMS consent is set off, the change is logged in the audit log and no further SMS is sent.
3. The patient can also turn text updates off in account settings (EPIC-NOTIF-US-006).

#### AC-EPIC-INT-US-004.3 — Limits and Logs
1. No more than 3 SMS are sent to a patient in any 24-hour period across all triggers; the limit is checked before each send.
2. The exact message content and delivery status of each SMS are stored and kept at least 1 year (EPIC-NFR-US-006).
3. [Needs Clarification — what happens to an SMS blocked by the 3-per-24-hour limit (dropped, queued, or sent by email instead)]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Twilio, 10-DLC, server-side, no PHI, fixed templates | MOM 2026-10-29 §1 decision 1 [00:00:00]; transcript 2026-10-29 L27; EMR Dev Spec §6.3 (doc-text L383–L384); PRD L598–L601; project-context Critical Rules; design capture 2026-11-03 /portal/account#notifications (inventory L289, UI) |
| .2 | Consent before send; STOP immediately, logged | EMR Dev Spec §6.3 Opt-out (L385); Patient Portal AC EPIC-NOTIF-US-002.3, EPIC-NOTIF-US-006.2 |
| .3 | 3 per 24 h; SMS logs 1 year | EMR Dev Spec §6.3 Rate limiting (L386), §7.2 SMS logs (L415) |

## Story: EPIC-INT-US-006 — Maps and pharmacy directory
**Summary:** As a Patient, I should be able to see pharmacies from the e-prescribing network on a map and urgent-care centres by location or ZIP, so that I can choose where to go.
**AC status:** Draft

### C. Acceptance Criteria
#### AC-EPIC-INT-US-006.1 — Patient Location
1. The patient's current location is taken from the device (with the browser's permission) using Google Maps APIs.
2. The patient can enter a different address, and the results refresh for that address.
3. If geolocation is not available, the pharmacy search falls back to the patient's home address.
4. [Needs Clarification — the SRS and the Deviation sheet (Thinkitive) offer a ZIP search box when location is denied ("Enter your ZIP code to find care near you."); Dr. Perez gave home address as the fallback for pharmacies. Confirm the fallback for urgent cares]

#### AC-EPIC-INT-US-006.2 — Pharmacies from the e-Prescribing Network
1. The pharmacy list shows only pharmacies registered with ScriptSure, near the patient's location, as a list and on a map.
2. There are no partner pharmacies and no other filtering; the patient chooses.
3. Mail-order pharmacies are offered regardless of location.
4. [Needs Clarification — exact radius ("within like… 5 10 mile radius"), sort order and maximum results (open in Patient Portal AC-EPIC-FUL-US-001.1)]

#### AC-EPIC-INT-US-006.3 — Urgent Cares near the Patient
1. When the referral page is shown, it lists the patient's primary care and at least two urgent cares near the patient's current device location (EPIC-REF-US-002, EPIC-REF-US-004).
2. Location is where the patient is now, not the address on the ID.
3. [Needs Clarification — the data source for urgent cares (Google Maps / Places or another) and the denied-location fallback were not discussed (MOM 2026-11-02 O10)]
4. [Needs Clarification — Questions Sheet R33: non-urgent eligibility exclusions should not automatically generate an urgent-care referral; confirm which referral pages show urgent cares]

### G. Traceability
| AC | Rule | Source |
|---|---|---|
| .1 | Current location via Google Maps; other address; home-address fallback | MOM 2026-11-02 §11 [00:35:00]; transcript 2026-11-02 L200–L202; ZIP fallback SRS US-4.7 p25 (srs-text L812) and Deviation sheet "Maps / Places Service" L66 (Thinkitive) |
| .2 | ScriptSure-registered pharmacies, list and map, no partners, 5–10 miles, mail order | MOM 2026-11-02 §11 [00:35:00–00:40:00]; transcript 2026-11-02 L195–L197, L235; MOM 2026-10-29 §12 [01:05:00]; SRS US-5.3 p29; design capture 2026-11-03 provider Change pharmacy "Pharmacies near the patient, closest first" (inventory L1048, UI) |
| .3 | Primary care + ≥2 urgent cares at device location; source open | MOM 2026-10-29 §12 [00:40:00]; transcript 2026-10-29 L469; MOM 2026-11-02 O10; Questions Sheet R33 |
