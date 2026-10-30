# Minutes of Meeting (MOM)

**Project:** Team Discussion
**Session:** Client Review – Treatment Modification, Data Migration, Clinical Reports
**Date:** 2026-10-09 (21:29 IST)
**Duration:** 01:47:39
**Participants:**
- Shannon Smith (Client)
- Jason Shopshear (Client)
- Carrie Shinske (Client – clinical)
- Ashutosh Patil (Thinkitive)
- Karan Adekar (Thinkitive)
- Tushar Bhadane (Thinkitive – QA)
- Saurabh Gambhire (Thinkitive – data migration)
- Aarya Jadhav, Maroti Pawar, Sofiya Taherali Hussain (Thinkitive – attendees, did not speak)

**Meeting Type:** Functional Deep Dive / Scope & Priority Review
**Sources:** Google Meet transcript "Team DIscussion - 2026/10/09 21:29 IST – Transcript" — transcript coverage 1532/1532 lines
**Timestamps:** the transcript only has 5-minute markers; `[00:05:00 – 00:10:00]` means "discussed within that block"
**Google Doc:** https://docs.google.com/document/d/14e95yGOBzRcYQvsrjyxv4wLiAt57jXz6pDdLO0pI1n8/edit (Drive folder: https://drive.google.com/drive/folders/1ozJdhEZkBqRf-mJh_m3sUVjII3V1EXqu)
**Version:** 1.0

---

## Executive Summary

The client stated that treatment modification automation is a Phase 1 requirement and that the platform cannot be used without it. The team had understood it to be Phase 2. The team agreed to make it the top priority, estimating 1–2 days for development and testing; whether it is billed as a change request or a new milestone was not settled. The client defined data migration as the full client file (documents, calendar events, progress notes, assessments), not the basic client details migrated so far. Next steps are a read-only exploration of Treat Anyone (TA) through a California-based computer and a migration plan from Thinkitive. The client directed a reset of the clinical reports build so that templates mirror TA exactly, pull complete assessments and scores, and print as modern, court-ready PDFs. RingCentral integration and an AI IVR were added to the final scope for Phase 2.

---

## Discussion Summary

### 1. Phase 1 / Phase 2 Scope Email and New Integrations [00:00:00 – 00:05:00]

- Shannon asked Ashutosh to resend the email covering the full Phase 1 development and the items moving to Phase 2. Jason asked that it include the "final scope features" attachment; Shannon noted the milestone in it.
- Shannon will reply and schedule a Phase 2 kickoff. She wants Thinkitive to propose what is possible with AI rather than receive a fixed feature list.
- **RingCentral integration** (Jason): show the client's information when staff call clients.
- **AI IVR** (Jason, Shannon): callers identify themselves (name, ID, date of birth) and look up appointment times or events, where to go, or make a payment without an agent. Shannon: "We absolutely want that."

**Decision:**
- ✅ RingCentral integration and AI IVR are added to the final scope document (Ashutosh) [00:00:00 – 00:05:00]

---

### 2. Treatment Modification – Phase and Priority [00:00:00 – 00:10:00]

- Karan raised that the client (Carrie, Jason) had asked for treatment modification automation in the last call. The team understood this to be Phase 2 and asked whether to treat it as a new milestone, a change request, or Phase 2.
- Shannon: she understood it to be an agreed Phase 1 need, shown in earlier demos. "We can't proceed without it." It must be automated and must save roughly two full-time roles' worth of research, audit and matching work.
- Jason: the client cannot use the platform as it stands without this functionality.
- Shannon deferred the commercial question (new milestone vs change request) until she has reviewed the milestone documentation and demos.
- Karan estimated 1–2 days for development and testing, and proposed handling it within the current Phase 1 milestone.

**Decision:**
- ✅ Treatment modification automation is the top build priority for the Phase 1 release [00:05:00 – 00:15:00]

---

### 3. Data Migration – Scope and Approach [00:05:00 – 00:25:00]

- Karan: migration is done from Thinkitive's side; only some field mapping remains, which needs Jason's help (a spreadsheet has been shared). He also said 3–5 high-priority bugs remained.
- Jason and Shannon clarified that only basic data has been migrated (client name and basic case information for the Hope and New Beginnings programs). Saurabh confirmed that documents and historical data are missing.
- **Client definition of data migration:** the entire client file — case file, documents, conversations, calendar events, progress notes, assessments. This is Phase 1.
- Sequence: treatment modification first, then data migration.
- Jason: after migration, run both systems **in parallel for at least one week** and refresh stale data. No cut-over straight from a Friday migration to a Monday go-live.
- Volume: more than 3,000 discharged/closed cases and about 5,000 active (Saurabh). Shannon asked whether closed cases could be migrated manually now. Jason said it is possible but it may be easier to do everything at once. **Not decided.**
- Saurabh's TA access was revoked (logins from India and the risk of automation being detected). Jason will set up a computer on AWS in California with a **new user**. Thinkitive will log in there to **look only — no scraping, no bots**, documenting how data is stored and the API calls and endpoints for a single client.
- Shannon: Thinkitive explores, then returns with a plan covering how data will be extracted, how it will be uploaded to Hope Notes, how long it will take, and what is needed. Actual migration starts only after the client confirms Hope Notes works end to end and the pilot is complete.
- Jason: the actual migration will run as scripts on AWS servers, with two servers running at the same time, one for each organization.

**Decisions:**
- ✅ TA access is for read-only exploration through the California AWS computer with a new user; no scraping until the client gives the go-ahead [00:20:00 – 00:25:00]
- ✅ Migration execution starts only after the pilot is confirmed working end to end [00:20:00 – 00:25:00]

---

### 4. Bug Status and Release Approach [00:20:00 – 00:25:00]

- Karan: high/highest-priority bugs and the production blockers are fixed. About 60–65 medium/low-priority bugs remain; Karan said they do not block any functionality or the release.
- Ashutosh proposed fixing these alongside the release, deploying 8–10 fixes to production every Friday. Shannon: "Okay."

**Decision:**
- ✅ Medium/low bugs are fixed in parallel with the release, with weekly Friday production deployments (client acknowledged) [00:25:00 – 00:30:00]

---

### 5. Client Walkthroughs [00:25:00 – 00:30:00]

- Shannon and Jason want more guided walkthroughs of everything (setting up a client, a schedule, and so on), because some behaviour isn't obvious and has no tooltips. They want to keep last week's momentum.
- Tushar: the client performs the actions and Thinkitive supports. The client schedules the sessions.

---

### 6. Treatment Modification – Design Walkthrough [00:10:00 – 00:35:00]

- Karan (demo): the Request Treatment Modification form will include the services and values to be changed. When the referrer approves, the treatment plan updates automatically in the database with no further steps.
- The modification has a start and end date. It applies only within that window, then **reverts to the baseline** treatment plan (Carrie's question; Karan confirmed).
- **Notifications:** sent when a treatment plan is updated and when a modification is about to expire. Recipient: **the primary clinician only** (Carrie confirmed).
- A new modification (for example, three months later) **replaces** the previous one; earlier modification terms are no longer valid (Jason; Karan confirmed).
- A treatment justification report exists under Billing (filter and download) for billing submission.

**Decisions:**
- ✅ Approved modification auto-updates the treatment plan; start/end dates; reverts to baseline at expiry [00:25:00 – 00:30:00]
- ✅ Expiry/update notifications go to the primary clinician only [00:25:00 – 00:30:00]
- ✅ A new modification supersedes the previous modification's terms [00:30:00 – 00:35:00]

---

### 7. Treatment Modification – Expiry Enforcement and Violation Message [00:30:00 – 00:45:00]

- Shannon: treatment modification denials drive billing denials, and she wants the system to reduce them.
- **Requested:** when a modification expires, the plan defaults to the baseline, the clinician is notified, and **services cannot be scheduled until the expired modification is addressed**, because clinicians will ignore alerts and notifications.
- Carrie needs flexibility: options to **resubmit a new modification** or **dismiss/override and continue at baseline** (for example, no new polygraph is needed).
- Jason: services scheduled after expiry that fall outside the modification window (for example, a polygraph) must **fall off**. Shannon: the people affected must then be notified.
- Current build (Karan demo): scheduling more sessions than the treatment plan allows shows a **non-blocking** violation warning on the compliance tab, and the user can continue.
- Permissions are **open**: can only supervisors override, with regular staff needing approval (Jason, Carrie)?
- Violation message (for example, "3 individual sessions allowed per week, 28 scheduled → 25 violations"):
  - Shannon: the message must state the specific violation.
  - Carrie: clicking it should open the treatment plan to resolve it.
  - Karan: will add navigation to the client chart's Treatment Plan tab.
  - Jason: a hover tooltip with details is an option.
- Shannon suggested renaming "treatment plan" violations (for example, to "treatment modification violations"), because "treatment plan" is also a separate document. **Not decided.**

**Decision:**
- ✅ The violation message links to the client chart's Treatment Plan tab to resolve it (Karan) [00:40:00 – 00:45:00]

---

### 8. Treatment Plan Tab, Multi-Service Modification, Request History [00:40:00 – 01:00:00]

- Carrie: the Treatment Plan tab should show all plan items like the current system does (for example, for an HRSO client: LSMI 1/year, STABLE 1/year, group twice a week, individual once a month, polygraphs). The modification records what changes.
- Karan: plan details exist (assessment, offerings, service type, frequency, service end date, contract enrollment), and a modification can be requested from there. Assessment items show counts only.
- **One modification can change several services** (for example, individual and group together) or a single one. Carrie: "we've just went over this before." Karan confirmed.
- Carrie does not want "Add item" used to add duplicate services (for example, a second polygraph).
- **Modification Requests tab:** lists approved/denied/cancelled requests with who acted and the reason. Carrie asked for a **filter for current/active vs past/inactive**. Karan: yes.

**Decisions:**
- ✅ Multiple services (individual + group) can be changed in one modification request [00:45:00 – 01:05:00]
- ✅ Modification history gets an active/inactive filter [01:00:00 – 01:05:00]

---

### 9. Justification Templates and Standard Reason [00:50:00 – 01:00:00]

- The clinician must not be able to "go rogue". The justification must use set language to reduce denials.
- Carrie (TA demo): applying a justification template auto-populates the **Justification Title** and **Standard Reason** (for example, risk responsivity, medical, distance teletherapy). Both appear in the report Natalyia runs.
- Carrie: "we talked about that before too." The justification type/reason must be a **dropdown**, with values fixed per contract.
- Karan: treatment modification templates exist (Master → Library → Templates) and selecting one fills the content. He will **add the Standard Reason field**; Carrie to share the dropdown values.
- Treatment modification templates will be migrated from TA. Shannon suggested template migration could start now.

**Decision:**
- ✅ Add a Standard Reason dropdown (contract values) and Justification Title, auto-populated by the selected template [00:55:00 – 01:00:00]

---

### 10. Goals and Compliance Tracking [01:00:00 – 01:05:00]

- Karan: the Goals section in client charting has title, domain, treatment area, target date, next review date, action steps, comments, and history.
- Shannon wants to see how the build handles expiring modifications, goal updates, and compliance alerts for treatment plan updates and progress reports. Examples: CDCR CTM, when parole says they are due; probation monthly or by risk level, with case conferences. **Walkthrough not completed.**

---

### 11. Clinical Reports – Rework Required [01:05:00 – 01:45:00]

- Clinical report templates (ITP, CITP, SOSC, discharge summary) must **mirror TA exactly** because those templates are already contract-compliant. Shannon: "we need to pause and reset on this build."
- Tushar: 38 clinical report templates were taken from TA, and the Individualized Treatment Plan exists. The dev environment does not have all templates. Some field mappings are unknown, so annotations show as raw text.
- **Assessments:** the report currently pulls only assessment name and status. It must pull the **complete assessment with scores and domains**, separated into **CDCR-administered** and **Hope / New Beginnings-administered**. Shannon referred to an earlier demo ("last summer") in which a bot would read PDF referral assessments such as COMPASS.
- **Initial Treatment Plan (federal)** and **Individualized Treatment Plan (CDCR)** are separate reports and must both transfer correctly.
- Data must auto-populate without clinicians typing `@` annotations. Clinical comments must be **templated with guidance**, not free text. Rich-text formatting exists.
- **PDF output:** reports are sent to stakeholders and can be subpoenaed, so they must print as professional reports for court. Required: header with company logo, a modern and compact layout (the current boxes are too blocky), Arial font. Homework must not appear in reports.
- Discharge summary (TA demo): radio buttons, required sections per contract, auto-save, a sessions pie chart, and a PDF view. Tushar: radio buttons and dropdowns are supported, but the templates must be redesigned.
- Report workflow (side panes for goals and comments then a final report, vs typing directly in the report): Shannon said "probably option B" and will discuss offline. **Open.**
- Shannon: a **full workshop** on reports is needed. Next week Thinkitive reviews TA reports and modifications through the California computer, then returns in the **third week** with a plan or completed changes. Carrie is travelling next week and not available.

**Decision:**
- ✅ Clinical report templates are reworked to mirror TA exactly, with complete assessment pull-in and modernized PDF output [01:20:00 – 01:45:00]

---

### 12. Priorities and Next Call [01:40:00 – 01:47:39]

- Karan: **treatment modification and data migration** are the priority until the next call. Other items will be logged in Jira and worked on at the same time.
- Shannon: priorities are treatment modifications and reports. She is concerned that a step-by-step review of the whole program is still needed to find other high-priority items.
- Tushar: the team will work on reports, the treatment plan and modifications, and come back next week. Schedules are to be coordinated.

**Decision:**
- ✅ Priority until next call: treatment modification automation and data migration; remaining items logged in Jira [01:40:00 – 01:45:00]

---

## Feature Change Tracking

| # | Feature | Classification | Earlier Agreement (Date) | Latest Client Requirement (Date @ Timestamp) | What Changed | Status | Linked Action / CR |
|---|---------|----------------|--------------------------|----------------------------------------------|--------------|--------|--------------------|
| 1 | Treatment Modification – phase | Modified | Automation planned for Phase 2 (team's understanding from the previous call; quoted in transcript — no MOM record found) | Phase 1 release blocker — "we can't proceed without it" (2026-10-09 @ 00:05:00 – 00:10:00) | Phase 2 → Phase 1; must be automated | Proposed — pending client confirmation / impact assessment (client to review milestone docs; CR vs new milestone not decided). Build priority confirmed | Actions 3, 4 |
| 2 | Treatment Modification – automation design | New (no earlier MOM record; transcript says it was "discussed in the last call") | — | Request carries the changed services; on approval the plan auto-updates; start/end dates; revert to baseline; primary clinician notified; new modification supersedes the old (2026-10-09 @ 00:10:00 – 00:35:00) | — | Confirmed in meeting [00:25:00 – 00:35:00] | Action 3 |
| 3 | Treatment Modification – expiry enforcement | New | — (current build: non-blocking violation warning, user can continue) | Block scheduling until the expired modification is resubmitted or dismissed/overridden; out-of-window services fall off and people are notified (2026-10-09 @ 00:30:00 – 00:40:00) | Warning → hard block with resubmit/override | Proposed — pending client confirmation / impact assessment (permission model open) | Action 11; Open Items 3, 4 |
| 4 | Treatment Modification – violation message | New | — | Show the specific violation; click opens the Treatment Plan tab (2026-10-09 @ 00:35:00 – 00:45:00) | — | Confirmed in meeting [00:40:00 – 00:45:00] | Action 11 |
| 5 | Treatment Modification – multiple services per request | Unchanged | Agreed in an earlier discussion (Carrie: "we've just went over this before" — no MOM record found) | Reconfirmed (2026-10-09 @ 01:00:00 – 01:05:00) | No change | Confirmed in meeting | Action 3 |
| 6 | Treatment Modification – justification / Standard Reason | Clarified | Discussed earlier (Carrie: "we talked about that before too" — no MOM record found) | Template auto-populates Justification Title + Standard Reason dropdown (contract values) (2026-10-09 @ 00:50:00 – 01:00:00) | Detail added — field and values | Confirmed in meeting [00:55:00 – 01:00:00] | Actions 12, 13 |
| 7 | Treatment Modification – history filter | New | — | Filter modification history by active/inactive (2026-10-09 @ 01:00:00 – 01:05:00) | — | Confirmed in meeting | Action 14 |
| 8 | Data Migration – scope | Clarified | Team reported migration done (basic client details only) | Full client file (documents, calendar events, progress notes, assessments) is Phase 1 (2026-10-09 @ 00:10:00 – 00:15:00) | Definition clarified — scope gap identified | Confirmed in meeting | Actions 6, 7, 8 |
| 9 | Data Migration – parallel run | New | — | Run both systems in parallel for at least one week, then refresh stale data (2026-10-09 @ 00:10:00 – 00:15:00) | — | Proposed — pending client confirmation / impact assessment | Action 8 |
| 10 | Clinical Reports – templates, assessments, PDF | New (unverified — client referred to an earlier demo "last summer"; no MOM record found) | Templates imported from TA; assessments pulled as name + status only | Mirror TA exactly; complete assessments with scores split CDCR vs Hope/New Beginnings; templated comments; modern court-ready PDF with logo, Arial (2026-10-09 @ 01:05:00 – 01:45:00) | Build reset and rework | Confirmed in meeting (direction); detailed plan due in the third week | Actions 15, 16 |
| 11 | RingCentral integration + AI IVR | New | — | Caller information display; AI IVR for appointment lookup, directions, payments (2026-10-09 @ 00:00:00 – 00:05:00) | Added to final scope (Phase 2) | Proposed — pending client confirmation / impact assessment | Actions 1, 2 |

**History searched:** `project-docs/Existing-MoM/` (2025-10-27 MOM, 2025-11-11 MoM): no overlapping features (they cover Verbal PA, DOL tracking, case insurance fields, AI progress notes). `outputs/mom-agent/date-mom/` and `feature-mom/`: empty. Google Docs folder: no MOM Docs. Earlier agreements in rows 1, 5, 6 and 10 come from what was said in this transcript, not from MOM records.

---

## Key Decisions Recap

| # | Timestamp | Decision | Status |
|---|-----------|----------|--------|
| 1 | 00:00:00 – 00:05:00 | ✅ RingCentral + AI IVR added to the final scope document | Confirmed |
| 2 | 00:05:00 – 00:15:00 | ✅ Treatment modification automation is the top build priority for the Phase 1 release | Confirmed (commercial treatment pending) |
| 3 | 00:20:00 – 00:25:00 | ✅ TA access is read-only exploration through the California AWS computer, new user, no scraping | Confirmed |
| 4 | 00:20:00 – 00:25:00 | ✅ Migration execution only after the pilot is confirmed working end to end | Confirmed |
| 5 | 00:25:00 – 00:30:00 | ✅ Medium/low bugs fixed in parallel; weekly Friday production deployments | Acknowledged by client |
| 6 | 00:25:00 – 00:30:00 | ✅ Approved modification auto-updates the plan; start/end dates; revert to baseline at expiry | Confirmed |
| 7 | 00:25:00 – 00:30:00 | ✅ Expiry/update notifications to the primary clinician only | Confirmed |
| 8 | 00:30:00 – 00:35:00 | ✅ A new modification supersedes the previous modification | Confirmed |
| 9 | 00:40:00 – 00:45:00 | ✅ Violation message links to the Treatment Plan tab | Confirmed |
| 10 | 00:45:00 – 01:05:00 | ✅ Multiple services in one modification request | Confirmed |
| 11 | 00:55:00 – 01:00:00 | ✅ Standard Reason dropdown + Justification Title auto-populated from template | Confirmed |
| 12 | 01:00:00 – 01:05:00 | ✅ Active/inactive filter on modification history | Confirmed |
| 13 | 01:20:00 – 01:45:00 | ✅ Clinical report templates reworked to mirror TA; full assessment pull; modern PDF | Confirmed |
| 14 | 01:40:00 – 01:45:00 | ✅ Priority until next call: treatment modification + data migration; rest logged in Jira | Confirmed |

---

## Action Items

| # | Timestamp | Action Item | Owner | Deadline | Status |
|---|-----------|-------------|-------|----------|--------|
| 1 | 00:00:00 – 00:05:00 | Resend the Phase 1 / Phase 2 scope email with the "final scope features" attachment and milestone; share the spreadsheet | Ashutosh Patil | Not stated | Open |
| 2 | 00:00:00 – 00:05:00 | Add RingCentral integration and AI IVR to the final scope | Ashutosh Patil | Not stated | Open |
| 3 | 00:05:00 – 00:15:00 | Build and test treatment modification automation (request with changed services, auto-update on approval, start/end, revert to baseline, notifications, supersede) | Karan Adekar | Before next call (estimate: 1–2 days dev + test) | Open |
| 4 | 00:05:00 – 00:10:00 | Review milestone documentation and demos for treatment modification (Phase 1 vs Phase 2); decide CR vs new milestone | Shannon Smith | Not stated | Open |
| 5 | 00:00:00 – 00:05:00 | Schedule the Phase 2 kickoff call | Shannon Smith | Not stated | Open |
| 6 | 00:05:00 – 00:10:00 | Complete the migration field mapping (spreadsheet shared) | Jason Shopshear (with Thinkitive) | Not stated | Open |
| 7 | 00:20:00 – 00:25:00 | Set up the California AWS computer with a new user for read-only TA access | Jason Shopshear | Not stated | Open |
| 8 | 00:15:00 – 00:25:00 | Explore TA (no scraping); document data locations and endpoints for one client; deliver the migration plan (extract, upload, duration, needs, parallel run) | Saurabh Gambhire | Not stated | Open |
| 9 | 00:25:00 – 00:30:00 | Fix medium/low bugs; deploy 8–10 fixes to production every Friday | Karan Adekar / Ashutosh Patil | Weekly (Fridays) | Open |
| 10 | 00:25:00 – 00:30:00 | Schedule guided walkthrough sessions | Shannon Smith (Tushar Bhadane supporting) | Not stated | Open |
| 11 | 00:35:00 – 00:45:00 | Violation message: show the specific violation and link to the Treatment Plan tab; design the expiry-enforcement options (block / resubmit / dismiss) for confirmation | Karan Adekar | Not stated | Open |
| 12 | 00:55:00 – 01:00:00 | Share the Standard Reason dropdown values (per contract) | Carrie Shinske | Not stated | Open |
| 13 | 00:55:00 – 01:00:00 | Add the Standard Reason and Justification Title fields, auto-populated by template; migrate treatment modification templates from TA | Karan Adekar | Not stated | Open |
| 14 | 01:00:00 – 01:05:00 | Add the active/inactive filter to modification history | Karan Adekar | Not stated | Open |
| 15 | 01:20:00 – 01:47:39 | Review TA reports (ITP, Individualized TP, discharge summary) through the California computer; rework templates to mirror TA, pull full assessments, modernize the PDF | Tushar Bhadane | Third week from 2026-10-09 (plan or completed changes) | Open |
| 16 | 01:30:00 – 01:40:00 | Schedule the clinical reports workshop | Shannon Smith (with Carrie Shinske) | After Carrie returns from travel | Open |
| 17 | 01:40:00 – 01:45:00 | Log remaining items from this review in Jira | Karan Adekar | Not stated | Open |

---

## Open Items / Parking Lot

| # | Item | Notes |
|---|------|-------|
| 1 | Treatment modification automation: Phase 1 change request vs new milestone | Client deferred the commercial discussion until she has reviewed the milestone docs and demos |
| 2 | Manually migrate closed cases now vs migrate everything at once | 3,000+ discharged and about 5,000 active cases; not decided |
| 3 | Expiry enforcement: hard block vs warning; resubmit/dismiss options | Proposed by client; needs confirmation and impact assessment |
| 4 | Who can override a violation (supervisor only? staff need approval?) | Raised by Jason and Carrie; not decided |
| 5 | Notification and handling when out-of-window services fall off (reschedule/cancel task?) | Raised by Shannon and Jason; not decided |
| 6 | Rename "treatment plan" violations (e.g. "treatment modification violations") | Suggested by Shannon; not decided |
| 7 | Clinical report workflow: side panes then final report vs typing directly in the report | Shannon: "probably option B"; to be discussed offline |
| 8 | Compliance alerts for treatment plan, goal and progress report updates (CDCR CTM, probation monthly) | Walkthrough not completed |
| 9 | Full step-by-step program review to find other high-priority items | Shannon's concern |
| 10 | Does Thinkitive have reference copies of the TA reports? | Carrie offered to download them to the Thinkitive drive |
| 11 | Data migration parallel run (at least one week) and stale-data refresh | Client requirement; plan to be included in Action 8 |

---

## Next Steps

- Next week: Thinkitive builds treatment modification automation and starts the TA exploration and reports review. Carrie is unavailable (travelling).
- Third week: Thinkitive presents the reports plan or progress and the migration plan.
- The client schedules the Phase 2 kickoff, walkthroughs and the reports workshop.

---

*Generated by MOM Agent | 2026-10-19*
