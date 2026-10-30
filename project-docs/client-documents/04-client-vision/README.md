# 04 — Client Vision (early concept material from Dr. Perez)

These are the earliest documents: what Dr. Perez first asked for, in 2025, before the Requirements Summary, CIF Library and calls. They explain *why* the product looks the way it does. They are **not** governing: where they differ from the Requirements Summary, CIF Library, Dev Spec or a later instruction from Dr. Perez, the later source wins (00-START-HERE §2).

| File | Source (Drive root) | What it is |
|---|---|---|
| `ERICA - Asynchronous Telemedicine.md` | Google Doc 1Vb0Yv5tKixDaC-kYI23oD4Dc9j3hqPC3BTeshYkxJAE (text export) | Dr. Perez's original brief to vendors: vision, must-haves, 8-step workflow, budget, timeline |
| `ERICA Telemeds .drawio` + `erica-telemeds-drawio-nodes.txt` | 1oTLr4yIZAkM9hh0u0J9DiGs9OKAMuRsq | "Patient Journey" flowchart (36 nodes), linked from the brief. Open the .drawio in diagrams.net |
| `Telemedicine Idea questionnaire.pptx` + `telemedicine-idea-questionnaire.md` | 1Oz9IqIQvzBVZ8sRHFvNoKkBJyHO4OaPt | 63-slide "Quickselect Care" click-through mockup (UTI) — see its own digest |

## ERICA - Asynchronous Telemedicine (the original brief)
- **Model:** asynchronous urgent care for low-complexity acute needs (UTIs, mild respiratory, travel, medication refills). Cash pay, no insurance, a "quick fix" bridge until in-person care. Dr. Perez is the only provider.
- **Patient:** condition-specific questionnaire (form or AI) with "hard stop for red flag symptoms", dynamic, minimal free text (checkboxes, multiple choice, sliders); picks a medication from a curated list and a pharmacy; pays.
- **Provider:** prescription arrives pre-filled (drug, dose, frequency, duration, pharmacy). The provider only reviews and clicks **Approve**, **Edit**, or **Decline** ("to cancel visit/refund patients due to contraindication"). eRx sends it to the pharmacy.
- **Technology:** HIPAA, cloud, mobile-first, eRx APIs (Surescripts), FHIR/HL7 for future integrations, audit trail, reporting. Identity verification "i.e. uploading ID/taking selfie".
- **Workflow (8 steps):** entry with a "Not for emergencies" disclaimer and account creation → questionnaire (red flags → automatic referral) → medication + pharmacy + **payment** → structured prescription auto-populated → provider review (Approve / Edit / Reject-Refer) → patient notified by message/email/text → auto-generated visit note and audit trail → after-visit instructions, optional follow-up at 48–72 hours.
- **Other notes:** the website shows the expected provider response time; Patient Queue → select patient → charting.
- **Business:** vendor quotes of about $8,000–$10,000/year were her budget range; asked about flat, subscription or hybrid pricing. Original start target **January 2026** (now January 2027).

## ERICA Telemeds .drawio — "Patient Journey"
Website → select condition → has account? (create / login) → **upload ID + selfie** → verification approved? (no → retry) → select current state/location → select/search pharmacy → condition questionnaire → **red flag symptoms? yes → refer to emergency/in-person care → visit ended, refunded** → sufficient symptoms? (no → no treatment needed → refunded) → review medication history via Surescripts → select medication from approved list → consent → **enter payment $49.99** → payment successful? → provider queue → provider notified (email) → provider reviews patient info, questionnaire, medication, pharmacy → decision: **one-click approve / edit / decline with reason → refund → patient notified** → e-prescription sent → visit note → patient notified (SMS) → after-care instructions → visit complete.

## How the vision evolved (vision → current)
| Topic | 2025 vision (these files) | Current position | Source of current position |
|---|---|---|---|
| Red-flag symptoms | Immediate hard stop / referral mid-form | Patient finishes; flagged for the physician | Requirements Summary §2; Aug-2026 and 26-Oct-2026 calls |
| Payment | Paid at submit, refunded on decline | Card saved at intake, charged only on approval | Requirements Summary; PRD §6.6 |
| Price | $49.99 per visit | $39.99 acute / $49.99 refill | Requirements Summary §1 |
| Account vs eligibility | Account and ID before state/location | 26-Oct call: state/age/sex hard stops before account creation | MOM 2026-10-26 |
| Identity | ID **and** selfie | Call: ID + selfie; Dev Spec/PRD: ID upload, any reliable method | Conflict — open (MOM O5) |
| Provider decisions | Approve / Edit / Decline | Treat / Request clarification / Refer | Requirements Summary §5; PRD §8.4 |
| Refills | Listed as a use case | Phase 1 refill visit type (HTN, HLD, thyroid), bridge only | Requirements Summary §1 |
| Questionnaire "AI" | Form or AI | "Ask AI" on hold pending attorney review | Requirements Summary §3 |
