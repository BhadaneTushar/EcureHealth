# Feature MOM — Platform Scope, Phasing and Delivery Plan

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Feature:** Platform Scope, Phasing and Delivery Plan
**Sessions Covered:** 2026-08-18, 2026-08-22, 2026-08-23, 2026-09-04, Kick-off (undated)
**Last Updated:** 2026-10-27

---

## Feature Overview

Ecura is an asynchronous, questionnaire-based urgent-care service with no video or audio, built as a fully custom application that Ecura owns (code and IP). Phase 1 is the MVP, web-based (mobile friendly, no downloadable app); labs and other features come later, so the build must be extensible. Target go-live is 1 January / January 2027. Delivery: proposal → MSA + 10% → discovery → two milestones → UAT → post-production support. The kick-off set discovery calls on Monday 10:00 AM ET and Thursday 1:00 PM ET. The 2026-10-26 session is not yet appended.

---

## Discussion Timeline

### 2026-08-18 — Pre-Discovery

**Participants:** Dr. Erica Perez, Anita, Thinkitive (speaker not named)

- `[00:01:09]` No video, no audio — relationship established through the questionnaire.
- `[00:12:54]` Fully custom build, client owns code and IP — not SaaS.
- `[00:13:21]` Indicative cost "10k to 15 or 20k".
- `[00:13:47]` Mobile friendly is the major requirement.

---

### 2026-08-22 — Pre-Discovery

**Participants:** Dr. Erica Perez, Anita

- `[00:13:36]` Launch in January 2027; start in ~2 weeks (lawyers).
- `[00:14:30]` Thinkitive: 2–3 months to build; ready by January.
- `[00:15:33]` This is the first phase / MVP; labs later — build must allow it `[00:16:32]`.

---

### 2026-08-23 — Phase 1 Scoping

**Participants:** Dr. Erica Perez, Anita Kankate, Mojib Patel, Rishab, Ganesh

- `[00:17:48]` Web-based; downloadable app possibly in future at additional cost.
- `[00:27:32]` No video call at all.
- `[00:48:32]` MSA + 10% → discovery ~1 week (Figma from Erica's HTML) → two milestones of 4–6 weeks → UAT → go-live 1 January.
- `[00:51:36]` Team: BA, PM, dev lead / UI engineer, 2 FE + 2 BE, 2 QA, 1 designer; weekly / twice-weekly progress calls.
- Transcript ends before costing `[00:52:32]`.

---

### 2026-09-04 — Feature List Walkthrough

**Participants:** Dr. Erica Perez, Anita, Ganesh

- `[00:05:17]` Estimation and timeline → MSA → 10% → discovery (~2 weeks) → milestones (~2 months) paid per milestone → 4–5 weeks support; client owns the system.
- Transcript ends before costing `[00:07:07]`.

---

### Undated — Kick-Off

**Participants:** Dr. Erica Perez, Mojib Patel, Anita Kankate, Pranali Tanpure, Agam Mishra, Shubham Patil, Stephen S

- `[00:00:16]` Pranali Tanpure (PM) leads; Agam Mishra (QA manager); Shubham Patil (designer).
- `[00:01:04]` Daily workflow-by-workflow discovery, ~1 week, 5–6 hours of Erica's time per week; milestones planned after.
- `[00:04:40]` Discovery calls Monday 10:00 AM ET (2 hours) and Thursday 1:00 PM ET.

---

## Current Feature Status

| Aspect | Status | Last Updated |
|--------|--------|-------------|
| Requirements | In Progress (discovery started after kick-off) | Kick-off |
| Design | In Progress (from Erica's HTML) | Kick-off |
| Development | Not Started | Kick-off |
| Testing | Not Started | Kick-off |

---

## Consolidated Decisions

| # | Decision | Session Date | Status |
|---|----------|-------------|--------|
| 1 | Asynchronous only — no video / audio | 2026-08-18 | Confirmed (restated 2026-08-23) |
| 2 | Fully custom, client-owned code and IP | 2026-08-18 | Confirmed |
| 3 | Mobile friendly | 2026-08-18 | Confirmed |
| 4 | Launch January 2027 | 2026-08-22 | Confirmed |
| 5 | Phase 1 = MVP; labs later; extensible build | 2026-08-22 | Confirmed |
| 6 | Web-based in Phase 1; app later at extra cost | 2026-08-23 | Confirmed |
| 7 | Discovery calls Monday 10:00 AM ET and Thursday 1:00 PM ET | Kick-off | Confirmed |

---

## Consolidated Action Items

| # | Action Item | Owner | Deadline | Session | Status |
|---|-------------|-------|----------|---------|--------|
| 1 | Share costing / proposal and MSA | Mojib Patel | — | 2026-08-23 | Open (kick-off held — status not recorded) |
| 2 | Present estimation and timeline; align discovery / milestone durations | Ganesh | — | 2026-09-04 | Open |
| 3 | Sign MSA and pay 10% | Dr. Erica Perez | Before discovery | 2026-08-23 | Open (kick-off held — status not recorded) |
| 4 | Set up Monday / Thursday discovery calls | Anita Kankate | Before Monday | Kick-off | Open |
| 5 | Plan and share milestones after discovery | Thinkitive (owner suggested: Pranali Tanpure) | After discovery | Kick-off | Open |

---

## Open Items / Unresolved

| # | Item | First Raised | Sessions Discussed | Notes |
|---|------|-------------|-------------------|-------|
| 1 | Costing figures | 2026-08-18 | 08-18, 08-23, 09-04 | Only the indicative 10k–20k is recorded; both costing discussions are cut off in the transcripts |
| 2 | Discovery and milestone durations | 2026-08-23 | 08-23, 09-04, kick-off | 1 week vs 2 weeks; 4–6 weeks vs ~2 months |
| 3 | Meeting years and kick-off date | — | all | Years inferred; kick-off undated |

---

## Change Request History

| # | Meeting Date @ Timestamp | Classification | Previous Behavior (Agreed On) | Requested Behavior | Evidence | Status | Linked Action / CR | MOM Link |
|---|--------------------------|----------------|-------------------------------|--------------------|----------|--------|--------------------|----------|
| 1 | 2026-08-18 @ 00:12:54 | New | — | Async model; custom client-owned build; mobile friendly | "complete I mean to my own custom" | Proposed — pending client confirmation / impact assessment | — | MOM-2026-08-18-pre-discovery.md (not yet published) |
| 2 | 2026-08-22 @ 00:13:36 | New | — | Launch January 2027; MVP now, labs later | "I would like to launch in January of 2027" | Confirmed in meeting [00:16:32 – 00:16:45] (MVP-first) — impact not yet assessed | — | MOM-2026-08-22-pre-discovery.md (not yet published) |
| 3 | 2026-08-23 @ 00:17:48 | Clarified | Mobile friendly; "website or application" (2026-08-18) | Web-based Phase 1; app later | "it's web-based… right now, not a downloadable app" | — | — | MOM-2026-08-23-phase1-scoping.md (not yet published) |
| 4 | 2026-08-23 @ 00:48:32 | Clarified | 2–3 months build (2026-08-22) | Detailed delivery plan to 1 January go-live | "as you want to go live by the 1st of Jan" | — | — | MOM-2026-08-23-phase1-scoping.md (not yet published) |
| 5 | 2026-09-04 @ 00:06:12 | Clarified | ~1 week discovery, 4–6-week milestones (2026-08-23) | ~2 weeks discovery, ~2-month milestones (Thinkitive variance) | "it takes like two weeks of time" | — | — | MOM-2026-09-04-feature-list-costing.md (not yet published) |
| 6 | Kick-off @ 00:01:04 | Clarified | Discovery ~1 week (2026-08-23); ~2 weeks (2026-09-04) | Daily discovery, ~1 week if Erica is available all week (5–6 h/week); Monday / Thursday calls | "the plan will be like in a week only if you are… available for whole week" | Proposed — duration depends on Erica's availability | — | MOM-undated-kick-off-call.md (not yet published) |

---

*Generated by MOM Agent — Feature MOM | Last updated: 2026-10-27*
