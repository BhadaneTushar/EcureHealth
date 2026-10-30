# Generate MOM — Checklist

## Agent: Recorder (MOM Agent)

### Source Material
- [ ] project-docs/ scanned: transcripts/, recordings/, Existing-MoM/, ba-workflows/, client-documents/
- [ ] User confirmed source material, MOM type, project name, and Google Drive folder
- [ ] Meeting date confirmed (provided or extracted; asked if unknown)
- [ ] Date MOM: agenda taken from invite / agenda document / pasted / host's opening statement (asked once if none found)
- [ ] Input restricted to project-docs/, pasted text, outputs/mom-agent/, and MOM Google Docs
- [ ] No transcript → user asked for the recording; transcribed with an available tool, or limitation reported (nothing invented)

### Analysis
- [ ] Transcript read line by line to the last line (coverage 100%)
- [ ] All participants identified and listed
- [ ] Every discussion topic from the source is captured and mapped to a feature
- [ ] Timestamps extracted and normalized to [HH:MM:SS] format
- [ ] Analysis summary presented to user

### Agenda & Previous Minutes (Date MOM)
- [ ] Agenda section lists planned items only (never built from discussed topics), each Covered / Partially covered / Not covered; off-agenda topics listed; "No agenda recorded" when none
- [ ] Previous MOM located (date-mom, Existing-MoM, Google Docs) or "None found in <sources>" stated
- [ ] Approval / corrections of previous minutes recorded only with transcript evidence; earlier MOM not edited
- [ ] Every earlier open action item has a status with timestamp + quote, or "Not discussed — status unknown" (never assumed Done)
- [ ] Items not Done / Dropped carried forward into Action Items as "Carried forward (<date> #<n>)"; uncovered agenda items in Open Items

### Feature Change Tracking
- [ ] Earlier discussions retrieved for every feature (feature-mom, date-mom, Existing-MoM, Google Docs)
- [ ] Each feature classified Unchanged / Clarified / New / Modified / Superseded
- [ ] Modified / Superseded rows cite transcript evidence (timestamp + quote) and both meeting dates
- [ ] Clarifications and repeated discussions not logged as change requests
- [ ] No change request marked approved without transcript confirmation (default: Proposed — pending client confirmation / impact assessment)
- [ ] Unsearchable history sources stated in the MOM

### MOM Content — Structure
- [ ] MOM follows _sdet/data/templates/mom-template.md format
- [ ] Header complete (project, session, date, participants, meeting type, sources, Google Doc link)
- [ ] Executive summary accurately reflects the session
- [ ] Discussion topics numbered with timestamps on headings

### MOM Content — Decisions & Actions
- [ ] Decisions marked with checkmarks and consolidated in recap
- [ ] Every action item has an owner assigned
- [ ] Action items table includes Timestamp, Owner, and Deadline columns
- [ ] Decisions and open questions kept in separate sections
- [ ] Ambiguous, unresolved, and pending-confirmation items captured in Open Items / Parking Lot

### Output
- [ ] outputs/mom-agent/date-mom/ and feature-mom/ created before writing
- [ ] MOM saved as .md (new file per meeting date; no earlier MOM overwritten)
- [ ] Feature history appended in feature-mom/ for every non-Unchanged feature
- [ ] Counts presented (topics, decisions, actions, change requests, open items, participants, coverage)
- [ ] No Google Chat message sent unless the user asked for it and approved the exact text
- [ ] Next steps offered: review/feedback · hand off to /user-stories-agent · publish to Google Docs
- [ ] Google Doc published via automation/scripts/mom/gdoc.js after explicit approval; URL recorded in the .md header
- [ ] No DOCX generated
