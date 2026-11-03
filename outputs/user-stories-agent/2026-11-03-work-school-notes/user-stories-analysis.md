# User Story Analysis — Ecura Health — Work & School Notes (incremental, 2026-11-03)

Sheet: Deviation_Telemedicine Feature list -Erica (`1AKTvbah9IkOgGZ0bMxzzMFxuAkVNVjvbs7snZV3px84`), baseline read 2026-11-03 → `baseline.json`.
Scope: incremental. These are the client documents added on 2026-11-03, and all of them cover work and school notes.

## 1. Source Summary

| # | File | Location | Source Type | Date or Version |
|---|---|---|---|---|
| 1 | Ecura-Work-School-Note-Template-Fields.pdf | project-docs/client-documents/ | Client template: field map with conditional rules | Added 2026-11-03 |
| 2 | Ecura-Sample-Work-Note-General.pdf | project-docs/client-documents/ | Client sample (synthetic patient) | Issued 2 Nov 2026 |
| 3 | Ecura-Sample-Work-Note-Clinical.pdf | project-docs/client-documents/ | Client sample (synthetic patient) | Issued 2 Nov 2026 |
| 4 | Ecura-Sample-School-Note-General.pdf | project-docs/client-documents/ | Client sample (synthetic patient) | Issued 2 Nov 2026 |
| 5 | Ecura-Sample-School-Note-Clinical.pdf | project-docs/client-documents/ | Client sample (synthetic patient) | Issued 2 Nov 2026 |
| — | ecura-work-note.html (existing) | project-docs/client-documents/03-prototypes/ | HTML prototype, used for comparison | Existing |
| — | Live design /visit/worknote | erica-khaki.vercel.app | Design, crawled 2026-11-02 | Live |

Unavailable: none. Only the local folder was checked; the Drive client folder was not.

## 2. Coverage Summary

What the new documents establish:

- **Two note formats.** A General note gives dates only. A Clinical note also shows the condition, at least 2 symptoms and the symptom status (Improving or Resolved). The template marks these rows "CLINICAL FORMAT ONLY – OMIT FOR GENERAL".
- **Fixed note content.** The system fills: Note ID, issued date (= approval date), patient legal name, DOB, Employer/School and ATTN (optional, row hidden when blank), submission date, absence start and end dates, return date, physician signature image, physician name, NPI, and the licence state and number for the patient's state. The Telehealth Disclosure, Scope Limitation and "NOT FOR USE WITH" footer are fixed text.
- **Note ID format.** The samples use `EH-YYYY-NNNN`, which differs from the visit ID format `EH-YYYYMMDD-NNNN`.

| Requirement | Coverage | Existing story |
|---|---|---|
| Patient requests a work or school note | Covered | EPIC-INTAKE-US-009 |
| Patient chooses General or Clinical format | **Partially covered**: in the note only ("format required"), not in the story | EPIC-INTAKE-US-009 |
| Employer/school and supervisor optional | Partially covered: in the prototype, not in the sheet | EPIC-INTAKE-US-009 |
| Physician issues a signed, locked PDF from a fixed template | **Partially covered**: story says "signed, locked PDF", no template | EPIC-DEC-US-019 |
| Physician signature image stored for the note | **Missing** | none (EPIC-USR-US-001 has NPI and credentials only) |
| Licence shown = physician's licence for the patient's state | Covered (data) | EPIC-CFG-US-018 |
| Download the note as PDF | Covered | EPIC-INTAKE-US-018, EPIC-INT-US-005 |
| Scope limitation (not FMLA, workers' comp, disability, insurance, legal) | Covered | EPIC-INTAKE-US-017 |

## 3. Proposed User Story Changes

### 3.1 New

None. Every item fits an existing story.

### 3.2 Modified

Status values stay as they are: New stories stay New, and Modified stays Modified.

#### Patient Portal

| ID | Field | Current | Proposed |
|---|---|---|---|
| EPIC-INTAKE-US-009 | User Story | As a Patient, I should be able to request a work or school note for an absence caused by illness, through a separate $39.99 visit, so that I can document the absence. | As a Patient, I should be able to request a work or school note for an absence caused by illness, through a separate $39.99 visit, **choosing a general note with dates only or a clinical note that shows my condition and symptoms**, so that I can document the absence **while sharing only what my employer or school needs**. |
| | Source Reference | + | Ecura-Work-School-Note-Template-Fields.pdf; Ecura sample work/school notes, General and Clinical (2-Nov-2026) |
| | Notes | + | Note format choice per client template (Clinical rows: condition, min. 2 symptoms, status Improving/Resolved; omitted for General). Employer/school and supervisor are optional and hidden when blank. Prototype: Worsening → in-person evaluation |

#### Provider Portal

| ID | Field | Current | Proposed |
|---|---|---|---|
| EPIC-DEC-US-019 | User Story | …review a work or school note request and issue a signed, locked PDF note to the patient's portal, so that the patient has valid documentation. | …review a work or school note request and issue a signed, locked PDF note **built from the standard Ecura note template** to the patient's portal, so that the patient has valid documentation. |
| | Source Reference | + | Ecura-Work-School-Note-Template-Fields.pdf |
| | Notes | + | For AC: template fields (Note ID, issued = approval date, licence for the patient's state, NPI, signature image); disclosure, scope limitation and footer are fixed text |
| EPIC-USR-US-001 | User Story | …view and edit my profile details, including NPI and credentials, so that prescriptions use my current credentials. | …view and edit my profile details, including NPI, credentials **and the signature image used on notes**, so that prescriptions **and notes** use my current credentials. |
| | Source Reference | + | Ecura-Work-School-Note-Template-Fields.pdf ([Physician Signature Image]) |
| | Notes | + | Adds the signature image the note template needs. Design profile shows "Upload photo" only |

### 3.3 Potential Duplicates

None.

### 3.4 Removed

None.

### 3.5 Conflicts & Clarification Questions

1. **Backdating.** On 29 Oct Dr. Perez allowed backdating up to 3 days, and that is recorded on EPIC-INTAKE-US-011. The prototype and the live design still say "No backdating". The new samples start on the submission date, so they don't settle it. Which applies to standalone notes?
2. **Physician name.** The template has "Erica Perez, DO" as fixed text. If a covering physician (EPIC-DEC-US-018) issues a note, should the name be a field instead?
3. **Note ID format.** `EH-2026-0001` differs from visit IDs (`EH-20261029-0951`). Is a separate note numbering series intended?
4. **Add-on notes (EPIC-INTAKE-US-011).** Does the same template and format choice apply to a note added to an acute visit? The documents don't say.

### 3.6 Retained & Covered

The following stories are unchanged: EPIC-INTAKE-US-011, EPIC-INTAKE-US-017, EPIC-INTAKE-US-018, EPIC-INT-US-005, EPIC-CFG-US-018 and EPIC-WEB-US-009.

### 3.7 Status Change Table

| ID | Status before | Status after |
|---|---|---|
| EPIC-INTAKE-US-009 | New | New |
| EPIC-DEC-US-019 | New | New |
| EPIC-USR-US-001 | Modified | Modified |

### 3.8 INVEST Check

| ID | I | N | V | E | S | T | Note |
|---|---|---|---|---|---|---|---|
| EPIC-INTAKE-US-009 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | The format choice is one variation of one capability, so no split is needed |
| EPIC-DEC-US-019 | depends on EPIC-USR-US-001 (signature) and EPIC-CFG-US-018 (licence) | ✓ | ✓ | ✓ | ✓ | ✓ | |
| EPIC-USR-US-001 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | |

## 4. Gap Analysis

- The physician signature image had no story; it is folded into EPIC-USR-US-001.
- There is still no physician screen in any prototype or design for issuing a note. This was already noted on EPIC-DEC-US-019.

## 5. Traceability Matrix

| Source | Stories |
|---|---|
| Template-Fields.pdf | EPIC-INTAKE-US-009, EPIC-DEC-US-019, EPIC-USR-US-001 |
| 4 sample notes | EPIC-INTAKE-US-009 |

## 6. Sheet Hygiene Findings

None new.

## 7. Update Summary

Pending approval. No changes have been applied.

## 9. Next Step

After approval and update, the Acceptance Criteria Agent can turn the template field list into AC for EPIC-DEC-US-019 and EPIC-INTAKE-US-009.
