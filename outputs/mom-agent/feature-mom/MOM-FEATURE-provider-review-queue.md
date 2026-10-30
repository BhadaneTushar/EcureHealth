# Feature MOM — Provider Review Queue (Approve / Edit / Decline)

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Feature:** Provider Review Queue (Physician Dashboard)
**Sessions Covered:** 2026-08-18, 2026-08-22, 2026-08-23, 2026-09-04
**Last Updated:** 2026-10-27

---

## Feature Overview

The provider gets an alert, opens the patient queue and reviews a colour-coded summary of the visit (green = cleared, red = e.g. drug allergy, yellow = needs judgement), then approves and prescribes in one click, edits the prescription, or rejects / refers to in-person care. Visit notes are auto-generated with a digital sign. The flow has stayed the same since 2026-08-18, with detail added each session. The 2026-10-26 session is not yet appended.

---

## Discussion Timeline

### 2026-08-18 — Pre-Discovery

**Participants:** Dr. Erica Perez, Anita, Thinkitive (speaker not named)

- `[00:08:01]` Email or SMS alert for a new patient in the queue.
- `[00:08:30]` Patient detail: pharmacy, selected medications, responses, previous visits.
- `[00:08:49]` Approve → prescription goes straight to the pharmacy; standard dose for all patients `[00:09:17]`.
- `[00:09:27]` Edit — remove a contraindicated medication, then approve.
- `[00:09:52]` Decline → submit and refund.
- **Decision:** One-click approval without re-entering the prescription.

---

### 2026-08-22 — Pre-Discovery

**Participants:** Dr. Erica Perez, Anita

- `[00:06:24]` Summarized responses, visit history, photos; system auto-populates the visit.
- `[00:06:50]` "Mostly green"; contraindicated antibiotic greyed out.
- `[00:07:05]` Confirm reviewed → edit, reject or approve; patient SMS on approval.

---

### 2026-08-23 — Phase 1 Scoping

**Participants:** Dr. Erica Perez, Anita Kankate, Mojib Patel, Rishab, Ganesh

- `[00:19:32]` Green = cleared; drug allergies red.
- `[00:20:12]` Checks consent and permitted state, ticks "I have reviewed", "approve and prescribe".
- `[00:21:40]` Reject with reason (e.g., requires in-person evaluation) → no charge, SMS.
- `[00:22:12]` Edit Rx (e.g., Macrobid → amoxicillin for breastfeeding) → SMS; consent allows changes.
- `[00:35:48]` User stories: metrics, notifications, queue (pending, search, wait time, urgency, red flags, disposition, status), patient chart (demographics, location, face sheet, history, alerts, ID, licence eligibility), condition-based rejection templates `[00:38:48]`, refer to in-person care, auto-generated visit note / digital sign `[00:41:12]`, clinical decision support (allergy) `[00:41:20]`.

---

### 2026-09-04 — Feature List Walkthrough

**Participants:** Dr. Erica Perez, Anita, Ganesh

- `[00:01:20]` Dashboard with pending requests; patient queue — "or we can remove that as well" `[00:01:27]` (Thinkitive aside).
- `[00:02:31]` Personalized view before approval; visit note generation with digital sign.
- `[00:02:52]` Approve / deny / decline prescription requests.

---

## Current Feature Status

| Aspect | Status | Last Updated |
|--------|--------|-------------|
| Requirements | In Progress (queue keep/remove aside open) | 2026-09-04 |
| Design | Pending | 2026-09-04 |
| Development | Not Started | 2026-09-04 |
| Testing | Not Started | 2026-09-04 |

---

## Consolidated Decisions

| # | Decision | Session Date | Status |
|---|----------|-------------|--------|
| 1 | One-click approve and prescribe with standard dose | 2026-08-18 | Confirmed |
| 2 | Provider can edit the prescription; consent covers changes | 2026-08-18 | Confirmed (2026-08-23) |
| 3 | Reject / refer with condition-based messages; rejected not charged | 2026-08-23 | Confirmed |

---

## Consolidated Action Items

| # | Action Item | Owner | Deadline | Session | Status |
|---|-------------|-------|----------|---------|--------|
| 1 | Reconcile "patient queue — we can remove that" with the agreed flow | Anita | — | 2026-09-04 | Open |

---

## Open Items / Unresolved

| # | Item | First Raised | Sessions Discussed | Notes |
|---|------|-------------|-------------------|-------|
| 1 | Scope of Edit (remove vs substitute vs dose change) | 2026-08-18 | 08-18, 08-23 | User stories list "add a substitute" `[00:41:52]` on 08-23 |
| 2 | Keep or remove the patient queue | 2026-09-04 | 09-04 | Thinkitive aside |

---

## Change Request History

| # | Meeting Date @ Timestamp | Classification | Previous Behavior (Agreed On) | Requested Behavior | Evidence | Status | Linked Action / CR | MOM Link |
|---|--------------------------|----------------|-------------------------------|--------------------|----------|--------|--------------------|----------|
| 1 | 2026-08-18 @ 00:08:16 | New | — | Queue, detail, approve / edit / decline + refund | "I just want to click approve and then it goes straight to the pharmacy" | Proposed — pending client confirmation / impact assessment | — | MOM-2026-08-18-pre-discovery.md (not yet published) |
| 2 | 2026-08-22 @ 00:06:24 | Clarified | Same flow (2026-08-18) | Colour indicators, photos, auto-populated visit | "everything is mostly green" | — | — | MOM-2026-08-22-pre-discovery.md (not yet published) |
| 3 | 2026-08-23 @ 00:19:32 | Clarified | Same flow (2026-08-22) | Reviewed acknowledgement, rejection templates, visit note, CDS | "I click approve and… the approve and prescribe" | — | — | MOM-2026-08-23-phase1-scoping.md (not yet published) |
| 4 | 2026-09-04 @ 00:02:31 | Clarified | Same flow (2026-08-23) | Visit note with digital sign; queue removal raised by Thinkitive | "we can remove that as well" | — | — | MOM-2026-09-04-feature-list-costing.md (not yet published) |

---

*Generated by MOM Agent — Feature MOM | Last updated: 2026-10-27*
