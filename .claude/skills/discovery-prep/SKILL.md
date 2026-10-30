---
name: discovery-prep
description: Prepares the question sheet for the next daily client discovery call from the latest transcript plus all earlier transcripts and MOMs.
disable-model-invocation: true
argument-hint: "[transcript file path, pasted transcript, or call focus]"
---

Prepare Tushar for the next client discovery call. Calls happen daily, so build on everything already captured. Do not start from scratch.

## 1. Save the new transcript
- If the user pasted a transcript, save it to `project-docs/transcripts/YYYY-MM-DD Discovery Call.txt` (use the call date; ask if unknown). If a file path was given, use it.
- Never invent transcript content. Keep the source terminology exactly as spoken.

## 2. Load prior context
- Read `project-context.md` (relevant sections only).
- List `project-docs/transcripts/`, `project-docs/Existing-MoM/` and `outputs/mom-agent/`. Read the newest transcript in full, line by line. Read older ones and the MOMs only for the topics needed.
- If `outputs/discovery-prep/open-questions.md` exists, read it. It is the running log from previous calls.

## 3. Analyse
Produce these sections, citing the call date for each point:
1. **Confirmed**: facts, decisions and business rules agreed so far.
2. **Real problem**: the business "why" behind the requested features. If it is still unknown, say so.
3. **Answered since last call**: open questions the newest transcript resolved.
4. **Gaps**: never discussed yet. Check users and roles, current process, edge cases, failure paths, approvals, permissions, data and validations, integrations, notifications, reporting, non-functional needs.
5. **Ambiguities and conflicts**: vague terms ("simple", "user-friendly", "fast") and points where stakeholders or calls disagree.

## 4. Question sheet for the next call
Group questions by topic, ordered Critical → Important → Nice-to-have. Tag each with the technique to use:
- **Interview**: problem before features ("What happens today that makes you need this?").
- **Observation**: ask for a screen-share walkthrough of the current process.
- **Document analysis**: ask for SOPs, policies, existing specs.
- **Existing system**: "Why does this work this way today? Does anyone still use it?"
- **Prototype**: show a rough screen or flow and ask what is missing or wrong.
- **Workshop**: put conflicting stakeholder views side by side and ask which rule applies.

Phrase questions as open questions ("How…", "Walk me through…", "What happens when…"). Add "what if" follow-ups for failure, missing data and missing permission. End the sheet with a short reminder: ask for a real example when an answer is vague, read back each rule before moving on, note owners for open items.

## 5. Save
- Write the sheet to `outputs/discovery-prep/YYYY-MM-DD-call-prep.md` (date of the upcoming call).
- Update `outputs/discovery-prep/open-questions.md`: mark answered items with the date they were answered, add new ones, and keep owner and status columns.
- In chat, show only the top Critical questions and the file paths.

## 6. Suggest next steps (do not run without approval)
- `/mom-agent` for the formal MOM of the call just held.
- `/requirements-agent` once enough is confirmed for source-traced requirements.

User context: $ARGUMENTS
