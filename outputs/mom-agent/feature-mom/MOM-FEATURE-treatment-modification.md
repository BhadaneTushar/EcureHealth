# Feature MOM — Treatment Modification

**Project:** Team Discussion
**Feature:** Treatment Modification
**Sessions Covered:** 2026-10-09
**Last Updated:** 2026-10-19

---

## Feature Overview

Treatment modification requests are being automated. The request carries the services to change, approval auto-updates the treatment plan for a start–end window, and the plan reverts to baseline at expiry. The client considers this a Phase 1 release blocker. No earlier MOM record exists; the transcript refers to a previous call and earlier demos.

---

## Discussion Timeline

### 2026-10-09 — Client Review (Team Discussion)

**Participants:** Shannon Smith, Jason Shopshear, Carrie Shinske, Ashutosh Patil, Karan Adekar, Tushar Bhadane, Saurabh Gambhire

- [00:05:00 – 00:10:00] The team understood automation to be Phase 2. Client: Phase 1, "we can't proceed without it". The client deferred the commercial question (CR vs milestone). Estimate: 1–2 days dev + test.
- [00:10:00 – 00:35:00] Design:
  - the request includes the services to change
  - the plan auto-updates when the referrer approves
  - start/end dates, with revert to baseline at expiry
  - notifications go to the primary clinician only
  - a new modification supersedes the previous one
- [00:30:00 – 00:45:00] The client requested a hard block on scheduling after expiry, with resubmit or dismiss/override options. Services outside the window fall off and people are notified. The current build shows a non-blocking warning. Override permissions are open.
- [00:35:00 – 00:45:00] The violation message should state the specific violation and link to the Treatment Plan tab.
- [00:45:00 – 01:05:00] Multiple services in one request (reconfirmed). Request history shows approver and reason, with an active/inactive filter.
- [00:50:00 – 01:00:00] The template auto-populates the Justification Title and a Standard Reason dropdown (contract values). Templates will be migrated from TA.

---

## Consolidated Decisions

| # | Decision | Session Date | Status |
|---|----------|-------------|--------|
| 1 | Top build priority for the Phase 1 release | 2026-10-09 | Confirmed |
| 2 | Auto-update on approval; start/end dates; revert to baseline | 2026-10-09 | Confirmed |
| 3 | Notifications to the primary clinician only | 2026-10-09 | Confirmed |
| 4 | A new modification supersedes the previous one | 2026-10-09 | Confirmed |
| 5 | Violation message links to the Treatment Plan tab | 2026-10-09 | Confirmed |
| 6 | Multiple services per request | 2026-10-09 | Confirmed |
| 7 | Standard Reason dropdown + Justification Title from template | 2026-10-09 | Confirmed |
| 8 | Active/inactive filter on request history | 2026-10-09 | Confirmed |

---

## Consolidated Action Items

| # | Action Item | Owner | Deadline | Session | Status |
|---|-------------|-------|----------|---------|--------|
| 1 | Build and test the automation | Karan Adekar | Before next call | 2026-10-09 | Open |
| 2 | Review milestone docs; decide CR vs new milestone | Shannon Smith | Not stated | 2026-10-09 | Open |
| 3 | Violation detail + Treatment Plan link; expiry-enforcement design for confirmation | Karan Adekar | Not stated | 2026-10-09 | Open |
| 4 | Share Standard Reason values | Carrie Shinske | Not stated | 2026-10-09 | Open |
| 5 | Add Standard Reason / Justification Title fields; migrate templates | Karan Adekar | Not stated | 2026-10-09 | Open |
| 6 | Active/inactive history filter | Karan Adekar | Not stated | 2026-10-09 | Open |

---

## Open Items / Unresolved

| # | Item | First Raised | Sessions Discussed | Notes |
|---|------|-------------|-------------------|-------|
| 1 | CR vs new milestone for the automation | 2026-10-09 | 2026-10-09 | Client deferred |
| 2 | Hard block vs warning after expiry; resubmit/dismiss options | 2026-10-09 | 2026-10-09 | Proposed |
| 3 | Override permissions (supervisor vs staff) | 2026-10-09 | 2026-10-09 | Not decided |
| 4 | Handling and notification when services fall off | 2026-10-09 | 2026-10-09 | Not decided |
| 5 | Rename "treatment plan" violations | 2026-10-09 | 2026-10-09 | Suggested |

---

## Change Request History

| # | Meeting Date @ Timestamp | Classification | Previous Behavior (Agreed On) | Requested Behavior | Evidence | Status | Linked Action / CR | MOM Link |
|---|--------------------------|----------------|-------------------------------|--------------------|----------|--------|--------------------|----------|
| 1 | 2026-10-09 @ 00:05:00 – 00:10:00 | Modified | Automation in Phase 2 (team's understanding from previous call — no MOM record) | Phase 1 release blocker, fully automated | "we can't proceed without it" | Proposed — pending client confirmation / impact assessment | Actions 3, 4 | [MOM-2026-10-09-team-discussion](https://docs.google.com/document/d/14e95yGOBzRcYQvsrjyxv4wLiAt57jXz6pDdLO0pI1n8/edit) |
| 2 | 2026-10-09 @ 00:10:00 – 00:35:00 | New | — | Auto-update on approval; start/end; revert to baseline; clinician notification; supersede | Design walkthrough | Confirmed in meeting | Action 3 | [MOM-2026-10-09-team-discussion](https://docs.google.com/document/d/14e95yGOBzRcYQvsrjyxv4wLiAt57jXz6pDdLO0pI1n8/edit) |
| 3 | 2026-10-09 @ 00:30:00 – 00:40:00 | New | Current build: non-blocking warning | Block scheduling until resubmitted or dismissed; out-of-window services fall off | "we have to build the system to where they can't proceed without addressing that expired treatment mod" | Proposed — pending client confirmation / impact assessment | Action 11 | [MOM-2026-10-09-team-discussion](https://docs.google.com/document/d/14e95yGOBzRcYQvsrjyxv4wLiAt57jXz6pDdLO0pI1n8/edit) |
| 4 | 2026-10-09 @ 00:35:00 – 00:45:00 | New | — | Violation detail + link to the Treatment Plan tab | "You click it and it takes you to resolve it" | Confirmed in meeting | Action 11 | [MOM-2026-10-09-team-discussion](https://docs.google.com/document/d/14e95yGOBzRcYQvsrjyxv4wLiAt57jXz6pDdLO0pI1n8/edit) |
| 5 | 2026-10-09 @ 00:50:00 – 01:00:00 | Clarified | Discussed earlier (no MOM record) | Justification Title + Standard Reason dropdown auto-populated | "we talked about that before too" | Confirmed in meeting | Actions 12, 13 | [MOM-2026-10-09-team-discussion](https://docs.google.com/document/d/14e95yGOBzRcYQvsrjyxv4wLiAt57jXz6pDdLO0pI1n8/edit) |
| 6 | 2026-10-09 @ 01:00:00 – 01:05:00 | New | — | Active/inactive filter on request history | "Will I be able to filter that to current and past?" | Confirmed in meeting | Action 14 | [MOM-2026-10-09-team-discussion](https://docs.google.com/document/d/14e95yGOBzRcYQvsrjyxv4wLiAt57jXz6pDdLO0pI1n8/edit) |

---

*Generated by MOM Agent — Feature MOM | Last updated: 2026-10-19*
