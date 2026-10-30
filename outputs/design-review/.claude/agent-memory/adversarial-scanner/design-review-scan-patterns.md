---
name: design-review-scan-patterns
description: Patterns found scanning outputs/design-review CIF compliance deliverable (findings-*.md tables + report)
metadata:
  type: project
---

Design-review CIF report: 310 rows, 10-column tables, IDs CIF-<GLB|UTI|A|B|C|D1|D2>-NNN (not TC/BUG format; do not flag).

- Totals reconcile only if compound statuses count as Fail: findings-D2.md has 7 rows with status "Fail (pregnancy: Needs Clarification)"; strict Fail count is 168, claimed 175.
- Report "~48 pages" for pregnancy stop vs 43 matches in cif-pages.txt (GLB-003 says 43).
- Report section 6 item 6 says additions not in CIF need client confirmation, but extra-drug rows (UTI-011, D2-008/017/044) are Fail.
- No shell tool in this agent: count rows with Grep output_mode=count; no look-ahead regex support; cif-pages.txt has doubled spaces so use \s+.
- CIF quotes spot-checked (UTI, B, C, D2, A) were accurate; app-catalog claims accurate.

**How to apply:** on re-scan, re-check status vocabulary and the 48-vs-43 figure first.
