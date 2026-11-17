# Adversarial scan: AC-provider-portal-2026-11-04.md

Scanned the whole file (3,640 lines), read in chunks. Spot-checked about 25 specific claims against their cited sources. Report only: the AC file was not edited.

## Counts
- Sections: 17 headings. The run summary (line 7) says 16.
- Stories: 134 headings. 21 are [Removed] and 113 have AC. The run summary says "108 active stories". 113 AC status lines, 113 G tables and 349 AC sections.
- Needs Clarification bullets: 292.
- No placeholder residue (TODO/FIXME/[Project Name]). The only "TBD" is quoted project-context text at line 3494.
- No Given/When/Then.
- No tables inside AC blocks.
- No malformed AC IDs. All 349 headings match `AC-EPIC-XXX-US-NNN.N`.
- No real PHI. Only the test card "Visa •••• 4242" (line 3150).

## Spot-check results
Verified against source (no issue):
- $39.99 acute / $49.99 refill (Requirements Summary L67).
- Approved, rejected and referred SMS wording (EMR Dev Spec digest L82-85).
- BP_ELEVATED / BP_CRITICAL / TSH 4.5 and 0.3 / LAB 365 days / flag codes (EMR Dev Spec digest L104-115).
- 72 h and 24/48 h reminders (Questions Sheet R24 and R25).
- 48 h refund window (MOM 2026-11-02 §3).
- 3-day backdating and 5-day request window (MOM 2026-10-29 §11).
- 10 rejection reasons and "No reason specified" (prototypes digest L2091-2104).
- 46 sections / 271 rows / "50 conditions" (rejection library digest L5 and L15).
- Monthly audit sample, 10% or 20 threads (messaging reference digest L125).
- Launch states list (Requirements Summary L210).
- 4 h and 24 h auto-reply routes (MOM 2026-11-02 L306-307).
- Staff / Physician role statements (MOM 2026-11-02 L290-293; transcript L303).

Sources are generally strong. The weaknesses are internal consistency, hedged client statements restated as fact, and SRS-only values used as AC text.

## Findings, ranked

### HIGH

1. **Refill price stated as fact and used inconsistently (lines 776, 1300, 1425, 1483, 2455).**
   - EPIC-DEC-US-009.2 bullet 4 says "$39.99 for an acute visit and $49.99 for a refill visit". Bullet 5 of the same AC then calls the refill price unconfirmed.
   - EPIC-ERX-US-005.1 bullet 2 charges "$39.99" with no visit type.
   - EPIC-ERX-US-007.3 bullet 1 gives a "full refund of $39.99".
   - The Payments section (line 2455) says "charged $39.99".
   - EPIC-CFG-US-005 treats $49.99 as Needs Clarification.
   - The prototypes digest says $49.99 appears nowhere. Only Requirements Summary L67 has it.
   - Fix: use "the visit price" in ERX-005, ERX-007 and Payments. Move $49.99 in DEC-009.2 bullet 4 to Needs Clarification, consistent with CFG-005.

2. **Staff and Physician restrictions restated more strongly than Erica's words, and the same rule is firm in some stories and open in others.**
   - Erica said Staff "probably shouldn't have access to like questioners" (transcript L303).
   - Firm statements:
     - EPIC-CASE-US-002.4 bullet 2 (line 429): "A Staff user does not see the patient's questionnaire answers."
     - EPIC-USR-US-005.3 bullet 2 (line 2012): "Staff cannot see questionnaire answers."
     - EPIC-USR-US-004.4 (line 2079).
   - Open statement: EPIC-CASE-US-003.4 (line 457) asks to "confirm the Intake Form tab is hidden from Staff".
   - Fix: make all of these "[Needs Clarification — confirm]" and keep only what the source states ("probably").

3. **Staff exclusion from the Dashboard, ledger and prescribing is invented, and it contradicts other stories.**
   - EPIC-USR-US-005.2 bullet 2 (line 2007): "Only the Super Admin can see the analytics Dashboard and the ledger (transactions and refunds)".
   - EPIC-PAY-US-003.1 bullet 1 (line 2525): "a Physician and Staff cannot".
   - Erica excluded only the Physician, so Staff is inferred.
   - The parenthetical "(and refunds)" has no source. The ledger is not defined as including refunds.
   - EPIC-RPT-US-002.1 bullet 4 (line 59) correctly leaves Staff open.
   - EPIC-USR-US-005.1 bullet 2 (line 2002) says "Staff have no visit-decision or prescription actions". EPIC-AUTH-US-002.4 bullet 1 (line 2985) says "Staff cannot see prescribing actions". EPIC-DEC-US-009.4 (line 789) leaves the same point open.
   - The traceability row for USR-005.1 cites only "design 'Staff makes no clinical decisions'".
   - Fix: move the Staff exclusions to Needs Clarification in USR-005, PAY-003 and AUTH-002.4. Drop "(and refunds)".

4. **Auto-reply escalation stated as fact, but the Messaging section says it is an open conflict.**
   - EPIC-CFG-US-019.2 bullet 5 (line 2874): "An auto-sent reply is still escalated to the physician."
   - The Messaging section (line 1595, conflict 1; MSG-011.4, line 1751) treats this as unresolved: MOM 2026-11-02 O7 against the "4 h: auto-reply only" routes in MSG-011.3.
   - EPIC-MSG-US-016.1 bullet 3 (line 1824): "The clinician is notified of every automatic determination." This is stated as fact on the same basis.
   - Fix: in CFG-019.2 bullet 5 and MSG-016.1 bullet 3, change to Needs Clarification, or say "per the Messaging System Reference; O7 open".

5. **Refund role and visibility are contradictory across sections.**
   - The Refunds tab and refund approval sit in the Physician's visit queue (QUEUE-US-006.1 and 006.5, PAY-US-002, PAY-US-013 bullet 1, "the user can issue a refund").
   - USR-US-005.2 bullet 2 and PAY-US-003 put "refunds" in the Super Admin-only ledger.
   - Questions Sheet R6 says only an authorised administrator.
   - Payments B (line 2454) says "clinician decides refunds (user decision 2026-11-03)".
   - Needs Clarification appears only in PAY-002.5 and PAY-013.4. The firm statements elsewhere are not marked as conflicting.
   - Fix: add a Needs Clarification to QUEUE-US-006.5 and USR-US-005.2. Remove "refunds" from the ledger parenthetical.

6. **Count mismatches in the run summary (lines 7, 1-12).**
   - Line 7: "16 sections, 108 active stories; 21 Removed". Actual: 17 sections and 113 stories with AC.
   - Line 6 says "Status: see H", but there is no section H.
   - Fix: change to 17 sections and 113 active stories (134 total, 21 Removed). Remove "see H" or add the section.

7. **Values from the Thinkitive SRS and EMR Dev Spec presented as AC fact for provider users.**
   - These are flagged in a later Needs Clarification bullet, but the testable bullet already asserts them:
     - EPIC-AUTH-US-002.1 bullet 3 (line 2969): error text "Email or password is incorrect."
     - EPIC-AUTH-US-002.2 (line 2975): 5 attempts, 15-minute lock, with the message text.
     - EPIC-AUTH-US-003.2 (lines 3009-3011): 8 characters, 60-minute link, message texts.
     - EPIC-AUTH-US-001.2 (lines 3099-3100): 10-minute code expiry and message text.
     - EPIC-AUTH-US-004.3 (line 3036): invitation expiry message text.
   - The SRS entries are patient stories. The brief forbids unsourced error messages and numbers.
   - Fix: rewrite the bullets as Needs Clarification, or phrase them as "proposed (Thinkitive SRS, patient stories)".

8. **Retry-once and notification asserted as fact from the Dev Spec section the same stories reject.**
   - EPIC-ERX-US-007.1 bullet 1 (line 1472) and INT-US-002.3 bullet 1 (line 3545): "retries it once automatically", "the Physician is notified".
   - Both rely on EMR Dev Spec §6.1, which assumes transmit-then-charge. EPIC-ERX-US-007.3 bullet 3 and INT-US-002.3 bullet 3 flag that order as overridden.
   - ERX-007.2 bullet 4 says the clinician alert mechanism is unknown.
   - Fix: mark retry-once as "per Dev Spec §6.1, pending confirmation under charge-first" and drop "the Physician is notified" from the INT bullet.

### MEDIUM

9. **Unsourced behaviour in EPIC-DEC-US-021.1 bullet 3 (line 1085).**
   - "The Provider is not required to review red-flag visits that have no reopen request."
   - No match in MOM 2026-11-02 and nothing cited in G.
   - Fix: delete it, or move it to Needs Clarification.

10. **AC sections with no testable bullet (Needs Clarification only).**
    - Lines: 41 (QUEUE-001.3), 309 (QUEUE-007.3), 457 (CASE-003.4), 482 (CASE-004.3), 506 (CASE-005.3), 690 (DEC-004.5), 1210 (CDS-004.2), 1751-1752 (MSG-011.4), 2531-2534 (PAY-003.3), 3058 (AUTH-011.2), 3103 (AUTH-001.3).
    - These are valid gaps, but they count as AC sections with nothing to test.
    - Fix: fold each into the previous AC as a trailing Needs Clarification, or tag the title "[Gap]".

11. **Terminology collision: "declined" versus the Declined tab (lines 242, 640, 1706, 2706).**
    - A red flag is "declined at submit" but the visit "appears in Referral issued, not in Declined".
    - A reader or tester can read this either way.
    - Fix: state the rule once in B: "system decline at submit = disposition Referral issued; Declined tab = physician rejections only".

12. **Inline Needs Clarification inside a testable bullet (line 3141).**
    - AUDIT-001.1 bullet 6 mixes a requirement and a Needs Clarification.
    - Fix: split it into two bullets.

### LOW

13. **Story ID or heading anomalies.**
    - Line 352: story ID "66" is not in EPIC-... form.
    - EPIC-CDS-US-002 and -003 share the title "Medicine Greyed Out".
    - EPIC-PAY-US-002 and -013 share the title "Issue a refund".
    - Removed stories merged into another are marked [Removed] with "Covered by …" text, where the brief says [Covered].
    - Fix: use the sheet ID and suffix a disambiguator, or confirm the sheet really has these duplicates.

## Fix log
Applied 2026-11-05 to `AC-provider-portal-2026-11-04.md` (local edits only, LF kept). No `## Story:` prefix, C/G heading or surviving AC ID was changed.

1. **Refill price (HIGH 1): fixed.** DEC section B, DEC-009.2 bullet 4 ("configured visit price; acute $39.99") with bullet 5 as the single refill-price Needs Clarification ($39.99 Dev Spec/design vs $49.99 Requirements Summary L67) and its G row. ERX section B workflow, ERX-005.1 bullet 2, ERX-007.3 bullet 1 and Payments B now say "the configured visit price". CFG-005 was already consistent. DEC-017 note visit $39.99 left (note-visit price, not refill).
2. **Staff and questionnaires (HIGH 2): fixed.** CASE-002.4 bullet 2, USR-005.3 bullet 2 and USR-004.4 (split, new bullet 3) are now Needs Clarification citing MOM 2026-11-02 §13 / A9 ("probably"). Section B role lines (Case, Decisions, CDS, Users, Questionnaires, NFR) and NFR-005 Needs Clarification reworded to "probably shouldn't… — not confirmed". G rows updated. CASE-003.4 was already Needs Clarification (folded, see 10). QNR "Only the Super Admin can edit questionnaires" left (editing, not viewing; Super Admin holds all configuration).
3. **Staff exclusions (HIGH 3): fixed.** USR-005.1 bullet 2, USR-005.2 bullet 2 (dropped "(and refunds)" and "Only"; Staff added as new Needs Clarification bullet 4), PAY-003.1 bullet 1 (Staff moved to new Needs Clarification bullet 2) and AUTH-002.4 bullet 1 (Staff prescribing moved into the Needs Clarification). PAY-003 G row updated.
4. **Auto-reply escalation (HIGH 4): fixed.** CFG-019.2 bullet 5 and MSG-016.1 bullet 3 are now Needs Clarification citing MOM 2026-11-02 O7; G rows updated.
5. **Refund roles (HIGH 5): fixed.** Needs Clarification (Questions Sheet R6 "authorised administrator" vs Physician queue) added to QUEUE-006.5 (bullet 3; later bullets renumbered) and USR-005.2 (bullet 5). "(and refunds)" removed from the ledger.
6. **Run summary (HIGH 6): fixed.** 17 sections (16 + Third party Integrations), 134 stories: 113 with AC (108 + 5), 21 Removed; Status "draft — awaiting approval"; destination names both tabs.
7. **SRS-only values (HIGH 7): fixed.** AUTH-002.1 (error text, landing page), AUTH-002.2 (5 attempts / 15-min lock), AUTH-003.2 (8-char rule, mismatch text, 60-min link, expired text), AUTH-004.3 (invite expiry text), AUTH-001.2 (wrong-code text, 10-min expiry): testable bullets kept value-free, values moved into one "SRS proposes …; confirm for provider users" Needs Clarification merged with the existing one. AUTH-002.2 then held only a Needs Clarification, so it was folded into AUTH-002.1 (heading removed, G row relabelled .1).
8. **Retry-once / Physician notified (HIGH 8): fixed.** ERX-007.1 bullet 1 and INT-002.3 bullet 1 are now Needs Clarification pending charge-first confirmation; ERX-007.1 bullet 2 reworded; ERX section B workflow and both G rows annotated.
9. **DEC-021.1 bullet 3 (MEDIUM 9): fixed.** Now a Needs Clarification; G row notes "no source".
10. **NC-only AC sections (MEDIUM 10): fixed.** Folded into the previous AC of the same story, heading deleted, no renumbering (gaps left), bullet prefixed with the old title, G row relabelled: QUEUE-001.3, QUEUE-007.3, CASE-002.3, CASE-003.4, CASE-004.3, CASE-005.3, CASE-006.4, CASE-011.3, DEC-004.5, DEC-017.2, CDS-004.2, CDS-005.3, ERX-006.2, ERX-010.3, MSG-011.4, MSG-018.3, NFR-005.4, PAY-003.3, AUTH-001.3, AUTH-011.2 (plus AUTH-002.2 from item 7). 21 headings removed; AC sections 349 → 328. No NC-only non-.1 section remains.
11. **Terminology "declined" (MEDIUM 11): skipped** — not in the requested fix list.
12. **Inline NC at AUDIT-001.1 (MEDIUM 12): fixed.** Split into its own bullet 9.
13. **Heading anomalies (LOW 13): fixed in part.** Story 66 heading annotated "(sheet User Story ID cell reads '66' — likely a data error)" (prefix unchanged). Duplicate titles made distinct: CDS-002 "(allergy conflict)", CDS-003 "(pregnancy or conflicting condition)", PAY-002 "(review patient refund requests)", PAY-013 "(provider-initiated)". [Removed] vs [Covered] wording: skipped — not requested.

check.js after edits: `stories in md 134 | with AC 113 | AC sections 328 | NC mentions 304` (no MISSING / NO AC / BAD lines).
