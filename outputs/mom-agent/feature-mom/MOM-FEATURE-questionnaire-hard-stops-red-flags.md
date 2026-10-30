# Feature MOM — Condition Questionnaires, Hard Stops and Red / Yellow Flags

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Feature:** Condition Questionnaires, Hard Stops and Red / Yellow Flags
**Sessions Covered:** 2026-08-18, 2026-08-22, 2026-08-23
**Last Updated:** 2026-10-27

---

## Feature Overview

Each condition has its own dynamic questionnaire (from Erica's CIF — condition intake form). As of 2026-08-23: three hard stops asked first (state, age under 18, sex for sex-specific conditions) end the questionnaire; every other disqualifier is a red flag that lets the patient finish and shows a printable referral page at submit; yellow flags (e.g., diabetes, recent hospitalization) go to the provider for judgement. Red-flag behaviour changed from a mid-questionnaire hard stop (2026-08-18) to an end-of-visit referral (2026-08-22). The 2026-10-26 session is not yet appended.

---

## Discussion Timeline

### 2026-08-18 — Pre-Discovery

**Participants:** Dr. Erica Perez, Anita, Thinkitive (speaker not named)

- `[00:01:54]` Different questionnaires per condition (UTI, upper respiratory infection, yeast infection).
- `[00:05:04]` States that prohibit asynchronous establishment of care are excluded.
- `[00:05:36]` No matching symptoms → hard stop ("you probably need to see someone in person").
- `[00:05:58]` Red-flag symptom → system says not appropriate; patient cannot proceed.
- `[00:06:07]` Patients select symptoms rather than typing.
- **Decision:** Dynamic, per-condition questionnaire with hard stops.

---

### 2026-08-22 — Pre-Discovery

**Participants:** Dr. Erica Perez, Anita

- `[00:01:50]` State hard stop — e.g., Alaska blocked, Alabama allowed.
- `[00:02:07]` Sex hard stop — male for a female-only condition.
- `[00:02:27]` Red flags → decision tree; patient completes the questionnaire and gets a referral to in-person care at the end.
- `[00:05:49]` Thinkitive: "we can do hard stop as well as dynamic questions."
- **Changed:** Red flags no longer stop the patient mid-questionnaire (Proposed).

---

### 2026-08-23 — Phase 1 Scoping

**Participants:** Dr. Erica Perez, Anita Kankate, Mojib Patel, Rishab, Ganesh

- `[00:04:28]` Questions per condition are in the CIF PDF (given to Rishab).
- `[00:07:48]` Three hard stops: state, age <18, sex (e.g., ED medication for a woman); "usually the first three questions" `[00:29:04]`.
- `[00:08:36]` Pregnant / breastfeeding = red flags, not hard stops — so patients cannot learn which answer disqualified them.
- `[00:24:44]` Referral page at submit: in-person evaluation, nearby urgent cares or primary care, printable.
- `[00:26:28]` Referred patients stay in the patient list.
- `[00:31:20]` Yellow flags (diabetes, hospitalized in last 3 months) for provider judgement; clarification via SMS or portal.
- `[00:29:52]` ID and pharmacy location stop patients from tricking the hard stops.
- `[00:38:16]` Erica: "this time I want three hard stops and a red flag."
- **Decision:** Three hard stops first; everything else is a red flag → referral page.

---

## Current Feature Status

| Aspect | Status | Last Updated |
|--------|--------|-------------|
| Requirements | In Progress (breastfeeding handling, state list open) | 2026-08-23 |
| Design | Pending | 2026-08-23 |
| Development | Not Started | 2026-08-23 |
| Testing | Not Started | 2026-08-23 |

---

## Consolidated Decisions

| # | Decision | Session Date | Status |
|---|----------|-------------|--------|
| 1 | Dynamic questionnaire per condition | 2026-08-18 | Confirmed |
| 2 | Red flag → hard stop during the questionnaire | 2026-08-18 | Changed (2026-08-22) |
| 3 | Red flag → referral at end of visit | 2026-08-22 | Confirmed (restated 2026-08-23) |
| 4 | Three hard stops — state, age <18, sex — asked first | 2026-08-23 | Confirmed |
| 5 | Referred patients kept in the patient list | 2026-08-23 | Confirmed |

---

## Consolidated Action Items

| # | Action Item | Owner | Deadline | Session | Status |
|---|-------------|-------|----------|---------|--------|
| 1 | Share the CIF (condition intake form) PDF | Dr. Erica Perez | — | 2026-08-23 | Done |

---

## Open Items / Unresolved

| # | Item | First Raised | Sessions Discussed | Notes |
|---|------|-------------|-------------------|-------|
| 1 | Full list of states that allow asynchronous care | 2026-08-18 | 08-18, 08-22, 08-23 | Only Alaska / Alabama examples |
| 2 | Breastfeeding — red flag, greyed-out medication, or provider edit? | 2026-08-22 | 08-22, 08-23 | Conflicting statements |
| 3 | Referral content and nearby-care source | 2026-08-22 | 08-22, 08-23 | Page at submit; data source not defined |
| 4 | Yellow-flag clarification channel (SMS vs portal) | 2026-08-23 | 08-23 | — |

---

## Change Request History

| # | Meeting Date @ Timestamp | Classification | Previous Behavior (Agreed On) | Requested Behavior | Evidence | Status | Linked Action / CR | MOM Link |
|---|--------------------------|----------------|-------------------------------|--------------------|----------|--------|--------------------|----------|
| 1 | 2026-08-18 @ 00:05:04 | New | — | Dynamic per-condition questionnaire; state exclusion; hard stop on no match / red flag | "If you really don't or if you have red flags, you really can't proceed" | Proposed — pending client confirmation / impact assessment | — | MOM-2026-08-18-pre-discovery.md (not yet published) |
| 2 | 2026-08-22 @ 00:02:27 | Modified | Red flag → hard stop during questionnaire (2026-08-18) | Decision tree; referral at end of visit | "now what I want is… a decision tree… red flags at the end of the visit they get… a referral… rather than getting like the hard stop during the questionnaire" | Proposed — pending client confirmation / impact assessment | — | MOM-2026-08-22-pre-discovery.md (not yet published) |
| 3 | 2026-08-22 @ 00:02:07 | New | — | Sex hard stop for sex-specific conditions | "If they're male… for this particular condition, they can't" | Proposed — pending client confirmation / impact assessment | — | MOM-2026-08-22-pre-discovery.md (not yet published) |
| 4 | 2026-08-23 @ 00:07:48 | Clarified | Hard stops state + sex; red flags → referral (2026-08-22) | State / sex hard stops first; printable referral page; patients kept in list | "this time I want three hard stops and a red flag" `[00:38:16]` | — | — | MOM-2026-08-23-phase1-scoping.md (not yet published) |
| 4b | 2026-08-23 @ 00:08:04 | New | — | Age under 18 hard stop | "If they select they're under 18 the questionnaire stops there" | Proposed — pending client confirmation / impact assessment | — | MOM-2026-08-23-phase1-scoping.md (not yet published) |
| 5 | 2026-08-23 @ 00:31:20 | New | — | Yellow / green flags for provider judgement | "we do have yellow flags, things for me to like consider" | Proposed — pending client confirmation / impact assessment | — | MOM-2026-08-23-phase1-scoping.md (not yet published) |

---

*Generated by MOM Agent — Feature MOM | Last updated: 2026-10-27*
