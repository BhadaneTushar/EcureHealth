# Call + email requirements vs Jira — gap check (2026-12-07)

Sources checked line by line: Dr. Perez email 2026-11-23 (config answers); call 2026-12-02 transcript.
Spot-checked: older email IDs (E-1102-14, E-1106-12).
Not re-checked here: calls up to 2026-11-02 (see 2026-11-03 coverage audit).
Jira snapshot: 237 non-subtask issues. Nothing was written to Jira.

## Draft changes (not applied)

### 1. NEW story — Shared questions (epic ECURA-21) [Email 23 Nov]
As a Provider, I should be able to write shared questions once and reuse them across conditions, so that their wording and restrictions are set in one place.

- The shared questions are allergies, current medications, and pregnancy and breastfeeding.
- A shared question is written once and used by every condition where it applies.
- Medication restrictions are set once on the shared question's answers and apply to every condition that uses it.
- Changes are saved as a draft and reach patients only when published; visits already started keep their version.
- Only the Super Admin can edit shared questions.

Note: ECURA-68 currently says these steps are "locked and not edited here". Add: "They are edited in Shared questions (new story)."

### 2. NEW story or ECURA-68 AC — Sub-questions per answer option [Call 2 Dec 00:25-00:30]
- Any answer option, in any condition's questionnaire, can have its own sub-question.
- The sub-question shows only when that option is selected.
- [Needs Clarification — one level or nested; which answer types; whether flags and medication restrictions apply to sub-question answers.]

Note: ECURA-68 show-if rules already cover part of this (follow-up on same screen, no nesting). Dr. Perez said "if possible"; dev assessment is still pending (MOM action A8).

### 3. ECURA-62 (Done) — add AC [Email 23 Nov]
- The Medication Library holds every available strength of a medication.
- Each condition selects which of those strengths it offers.
- Medication forms are an admin-managed list; the Super Admin can add a new form.
- Starting forms — By mouth: tablet, capsule, extended-release tablet, chewable tablet, orally disintegrating tablet, liquid (solution or suspension), lozenge or troche, gum, oral paste, mouth rinse. On the skin: cream, ointment, gel, lotion, foam, topical solution, shampoo, topical spray, powder, patch. Other: ear drops, eye drops, nasal spray, vaginal cream, vaginal gel or insert, rectal cream or ointment, suppository.
- A medication-level restriction set in the Medication Library applies to every condition that uses the medication (example: pregnancy restricting finasteride).

### 4. ECURA-95 (Done) — add AC [Email 23 Nov]
- The Super Admin can add, update and delete FAQ questions.
- Deleting a question archives it; it is not erased.
- Edits stay in draft until Publish.

### 5. ECURA-80 (Ready to QA) — CONFLICT [Email 23 Nov]
Dr. Perez: "No, we don't need count-based rules." The story is entirely about count-based rules. CIF v7.2 has none.
Proposal: move to "Not an Issue" with a comment quoting her answer. Add to ECURA-77: "Each answer option carries its own flag, including each box of a multi-select question; there are no count-based rules."

### 6. ECURA-315 (In Progress) — closed days [Call 2 Dec]
Dr. Perez asked whether patients see a notice on a closed day; Vishal Kamble answered yes.
- On a closed day, the patient sees a closure notice on the portal.
- Keep [Needs Clarification — notice wording].

### 7. Payment story (ECURA-443 or ECURA-477) — no PHI to Stripe [Email 2 Nov, E-1102-14]
- No PHI is sent to Stripe in any field (description, receipt, metadata); charges read for example "Ecura Health visit", never a condition, medication or symptom.

## Covered
- Per-physician licensed states: ECURA-86, 119, 137, 140, 158
- Launch states gate eligibility: ECURA-86, 137 (stop message open)
- Notification choice (text / email on-off): ECURA-466
- Red flag at Submit, saved, not charged: ECURA-311 and CIF v7.2 sync
- 51 conditions / subcategories: ECURA-128, 161, 65
- New prescription from a message: ECURA-426

## No Jira ticket (not product features; decide if needed)
- Data migration / seed list (action A4)
- Twilio account (action A2)

## Still open from 7 Dec
- Four CIF v7.2 topics with no story: refill check-in, "Continue your current medicine", dose-adjustment / kidney-stage rule, condition types.
