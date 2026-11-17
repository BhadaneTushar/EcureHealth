# Line-by-line check: all 213 stories (2026-11-03)

Sheet read live 2026-11-03 → `baseline-3.json`, dump `all-stories.txt`. Each story text, note and comment was checked against the confirmed decisions of MOM 2026-10-29 (24) and MOM 2026-11-02 (20), the work and school note documents, and the dev comments in the Patient Portal tab.

## A. Sheet structure change (not made by the agent)

The Patient Portal tab now has the columns `Design Links` (H) and `Dev comments for discussion` (K). It no longer has `Source Reference` or `Notes or Change Rationale`, so the source and notes written to Patient Portal rows on 3-Nov are no longer in the sheet. Story text changes are intact. Provider Portal now uses "As a Provider" throughout.

## B. Dev comments (Patient Portal, column K)

| Row | ID | Dev comment | Finding | Proposal |
|---|---|---|---|---|
| P8 | EPIC-ELIG-US-002 | Is this for second visit, because we do hard stops on public websites | It is the first-visit check on the public website (actor: Visitor). Return visits are EPIC-ELIG-US-003 (state only) | Text: "be stopped **on the website** when…" |
| P10 | EPIC-WEB-US-007 | Notified? | "so that I am told when it launches": channel and sender are not in any source | Discussion Point |
| P15 | EPIC-WEB-US-011 | No design for this | Confirmed: the footer link is an anchor only in the design (crawl 2-Nov) | Keep the story; design gap |
| P35 | EPIC-FUL-US-002 | Its not home address, its user's current location | Old text in a Covered row; EPIC-FUL-US-001 updated 3-Nov | Text: "near my **current location**" |
| P50 | EPIC-RET-US-002 | Not covered. Need to discuss | No design screen; 29-Oct #11 covers only the eligibility re-ask (state), not a shorter questionnaire | Discussion Point |

## C. Story text that conflicts with a confirmed decision

| ID | Current | Decision | Proposed |
|---|---|---|---|
| EPIC-ELIG-US-003 | "without repeating my sex or age" | DOB replaces age (2-Nov #14) | "without repeating my sex or date of birth" |
| EPIC-AUTH-US-015 | "create my patient account with my date of birth and home address" | Home address collected before payment, after the visit is verified (29-Oct #4); EPIC-FUL-US-008 | "create my patient account with my date of birth" |
| EPIC-QUEUE-US-006 | tabs: pending review, awaiting clarification, referred, declined, completed | Refund section in the visit queue (2-Nov #3; EPIC-PAY-US-002) | add "refund requests" |
| EPIC-ERX-US-005 | "send the prescription electronically … when I approve" | Charge at approval; prescription sent only after payment succeeds (29-Oct #23, 2-Nov #7) | "…when I approve and the visit fee is charged successfully" |
| EPIC-INT-US-002 | vendor "Surescript" | ScriptSure (29-Oct #2) | Vendor: ScriptSure (Surescripts-certified) |
| EPIC-INT-US-003 | vendor "sendgrid" | AWS SES (29-Oct #1) | Vendor: AWS SES |

## D. Provider Portal notes that are out of date

| ID | Stale note | Proposed note |
|---|---|---|
| EPIC-ERX-US-005 | "SRS Open Issue 2: moment of charge unconfirmed" | Charge at approval; prescription only after payment succeeds (29-Oct #23). Closes SRS Open Issue 2 |
| EPIC-ERX-US-007 | "'No charge' on cancel applies only if the charge happens after transmission" | Charge happens before transmission, so a cancelled charged visit needs a refund |
| EPIC-DEC-US-014 | "Red-flag handling itself open (DP 6)" | Red flag auto-declines the visit (2-Nov #13); override open (O2) |
| EPIC-QUEUE-US-005 | "Red flags in the queue vs a separate log is DP 13" | Red-flag visits auto-decline and stay visible to the provider (2-Nov #13) |
| EPIC-DEC-US-019 | design "no backdating" | Conflicts with the 3-day backdating decision (29-Oct #14; Tushar 3-Nov) |
| ~20 notes | "Role per SRS §1.4: no Administrator role" | Superseded by Super Admin / Physician / Staff (2-Nov #18). Left as is until the role decision |

## E. Checked, open, no change proposed

- EPIC-MSG-US-014 (Covered) "closed 7 days after approval": the window anchor is open (29-Oct O2: from submission vs after completed visit).
- EPIC-MSG-US-008 (Covered) "locked threads": 29-Oct says "locked"; EPIC-MSG-US-004 uses resolve and reopen. Low priority.
- EPIC-ELIG-US-001 "nothing is stored if I am stopped" vs DOB stored (2-Nov O4).
- EPIC-AUTH-US-008 optional patient 2FA vs mandatory (29-Oct pending).
- EPIC-INT-US-001 Stripe pending (2-Nov #22).
- EPIC-QUEUE-US-001 Key metrics: Covered decision pending.
- All other stories: no conflict found.
