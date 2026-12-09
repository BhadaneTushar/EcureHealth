# Task: draft scenario changes (batch 8), DRY ONLY

Write nothing to Google Sheets or Jira. Never run apply-live.js without --dry-run (you do not need to run it at all).

Input: input-8X.json (your letter): per story key, summary, AC paragraphs removed/added today, and the current AC.
Live scenarios: live-snapshot.json (books "patient" and "provider"; tabs of rows; columns A ID, B..J content, K Status, L JIRA, M Comments, N Milestone). Read the header row of a tab for column meanings.
Output: stories-8X.js in this folder, same module shape as stories-7.js (read its head, the first story entries, and build-changes-7.js for the exact structure of {key,title,qs:[{q,items:[...]}]} and the M / A / C / cell / rowsOf helpers). You may copy the R (find-and-replace) helper from stories-7.js. Every input story needs one entry; use C(ids, note) when nothing changes.

How:
- For each AC change, search BOTH books for scenarios about that behaviour (grep all content cells, not only one tab). Modify scenarios that now contradict the AC or state it as unknown/open; add a scenario only for new testable behaviour that no scenario covers; otherwise C(...).
- Add no behaviour that the AC does not state. Expected results must be concrete and use the AC wording; clinical terms verbatim. Synthetic data only.
- Removed behaviour (e.g. pay from portal, SMS retry, ledger export, changed-medication notice, partial refunds, extra patient refund reasons) must not survive in any scenario. Where a scenario only tests removed behaviour, rewrite it to test the new rule (rows are never deleted).
- Open items ([Needs Clarification]) get no invented values.
- Never touch columns A, K, L, M. Match the style of neighbouring rows. Added rows need B..J all filled.

Check with:  node build-changes-8.js X   (writes scenario-changes.8X.json and scenario-preview-8X.md; throws on missing text, duplicate or no-op modify). Fix until it passes.

Final report (short): counts; anything ambiguous or contradictory; scenarios you noticed that contradict an AC but belong to a story outside your list.
