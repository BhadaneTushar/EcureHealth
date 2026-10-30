---
name: mom-chain-patterns
description: Recurring defects found when scanning chained Ecura Date MOM files (mom-agent) - owner drift, weak Done evidence, Key Decisions vs FCT status mismatch
metadata:
  type: feedback
---

Ecura Date MOM chain scans (v1.1, 2026-10-28) found chain structure and chronology clean, but these recurring patterns:

- Owner silently changes when an item is carried forward (e.g. "Thinkitive (speaker not named)" -> Ganesh -> Anita -> Mojib) with no note.
- "Done" with weak evidence: "2025-08-28 MOM" (no quote), or "This meeting held" for a compound item; compound items truncated when carried (dropping a half) yet marked Done.
- Key Decisions Recap says "Confirmed" while Feature Change Tracking for the same feature says "Proposed - pending client confirmation" (first MOM, 2025-08-28).
- Linked Action / CR (AI-n) refs that point at a loosely related action (e.g. payment changes -> "sign MSA" AI).
- Every file keeps "**Google Doc:** [to be filled after publishing]" - bracket placeholder, intentional but flaggable.

**Why:** quick-scan checks 2, 3, 5 target these. **How to apply:** check owner column across the carry-forward, Done-evidence text, and Decisions-vs-FCT status first.
