# Jira ECURA: client source documents linked to user stories

**Date:** 2026-11-24 · **Jira:** project ECURA, 201 stories (27 epics) · **Status:** DONE. **361 remote links on 167 stories**, verified (§7 and §8). Approved by Tushar Bhadane 2026-11-24.

## 1. How the mapping was built

| Step | Source | What was used |
|---|---|---|
| Stories | Jira ECURA, all 201 stories | Key, summary and the **"Source documents"** section of each description. The sources each story was written from are its primary mapping. |
| Client emails | Gmail (local MCP), all threads with Dr. Perez from 26 Oct to 24 Nov 2026 | Read in full: 1 Nov (11 design and workflow items), 2 Nov (6 specs, 5 note PDFs, Stripe), 3 Nov (Medication List), 6 Nov (v7 spec set and 7 answers), 28 Oct (design review, templates), 29 Oct (UTI, refill price, backdating), 30 Oct (Team & Access), 23 Nov (config answers). Stories cite email items by ID `E-MMDD-nn` (index: `outputs/test-scenario-agent/2026-11-06-email-sync/scenario-mapping.md`). |
| Drive | Ecura root folder 18NIMvveiZQf6Ia5prQc2MROsoTE--u_R | Original client files. Email attachments live in **Shared by client / shared in mail**. |
| Cross-check | `outputs/traceability-agent/2026-11-03-client-doc-coverage-audit` register (3,065 requirements) | Used for flagged candidates only, never for a link. |

**Link mechanism:** Jira **remote links (Web links)**, one per story per document. The title is `Client source: <document> — <sections>`. Each link has a stable globalId (`ecura-client-src:<KEY>:<DOC>`), so a re-run updates the link instead of duplicating it. No description, acceptance criteria, status, priority, assignee, estimate or other field is touched. No stories are created.

**Not linked:** Thinkitive-derived sources (MOM, SRS, PRD, live design build, Deviation sheet, Visit Flow), because they are not client documentation. Call transcripts are also left out until you decide (see §6).

## 2. Links written: 361 links on 167 stories (331 in the first pass + 30 in §8)

Full list: [links-written.csv](links-written.csv) (key, story, link title, URL), read back from Jira after writing.

**v7 set (39 links on 25 stories).** The 6 attachments of Dr. Perez's 6 Nov email were saved unchanged (same bytes, original names, no conversion) to Drive *Shared by client / shared in mail* on 2026-11-24, then linked by citation. CIF page numbers from the older CIF PDF were removed from link titles because they may not match v7.

| v7 document | Stories | Linked where the story cites | URL |
|---|---|---|---|
| CIF Library v7 – New Visit | 21 | "CIF Library", or E-1106-08/09/10/11 | https://drive.google.com/file/d/1JeirYPrVeL3TxPG8PiZTgJxnkTdgJhfa/view |
| CIF Library v7 – Returning Visit | 5 | returning-visit stories ECURA-294, 470; questionnaire config ECURA-68, 77, 83 | https://drive.google.com/file/d/1FJ9qk68ldHE7N0vAP6vNGJPjtHAwNq0M/view |
| Adaptive Questionnaires v7 (.zip) | 5 | E-1106-02/05 (hide/grey rules, allergy keywords) | https://drive.google.com/file/d/1mdSllgHrHmu9OHuCtiuVIPebNROC4_93/view |
| Medication Master List v7 (.xlsx) | 4 | E-1106-01/03/04/06/07 | https://drive.google.com/file/d/1Qq_oNlP3jrNtsh3qNxEjeFk4Nf2Wn3Eb/view |
| Medication List NDC v7 (.pdf) | 4 | E-1104-01 / E-1106-14, and ECURA-62 | https://drive.google.com/file/d/1N3L7U8U-JO79B28xDW8HCFj6eD6RBCC1/view |
| Ask-for-Clarification Library (.xlsx) | 0 | Not cited by any story; uploaded but **not linked** (see §4 M5) | https://drive.google.com/file/d/1eufp28AwWZO-vIuD8CRFhZcQari_AJyC/view |

**Other client documents (292 links on 162 stories):**

| Document (original on Drive) | Stories | URL |
|---|---|---|
| EMR Dev Spec (email attachment, 2 Nov) | 75 | https://drive.google.com/file/d/1eI0aywpEwfINyhAu3EY8MDW4ZjkKZ2Ld/view |
| Requirements Summary (governing) | 65 | https://docs.google.com/document/d/1t6rAh3CojPfK5NFIZdTd3kdNwiFLEFk4uDYs3J-gt5w/edit |
| Questions Sheet (Dr. Perez written answers) | 54 | https://docs.google.com/spreadsheets/d/1CL2nt8cN8SGHpnaktleZG3-kWHKFn1BSGiaGJGjTNWw/edit |
| New Auto-Response Templates (email attachment, 28 Oct) | 24 | https://drive.google.com/file/d/1ZyKXaJRSgVQBLZVAEe6lpQHQ0W8I_KWf/view |
| HTML prototypes, inside Ecura Files.zip | 16 | https://drive.google.com/file/d/1smiLFOztDHhjPajoxgpQZbSybZ2OzqDs/view |
| Telemedicine Feature list -Erica (original) | 13 | https://docs.google.com/spreadsheets/d/1TaJM0_94G2QwfmmNBkwpSRnWDhBuaVQerAoGF-8pU7I/edit |
| Messaging System Reference (email attachment, 2 Nov) | 13 | https://drive.google.com/file/d/1JnC_m_Yj2oqtf5mN8sT6Le1ZJ7POFvsr/view |
| Corrections to the Auto-Response Template Library (email attachment, 28 Oct) | 11 | https://drive.google.com/file/d/1i2ZEZnpFbTGltwnOvpIusfV4O1f5Ygjg/view |
| Refill CIF (email attachment, 2 Nov) | 8 | https://drive.google.com/file/d/1rlIzyD62OP5y_mMplYdUn41QF3pLCvjT/view |
| Medication List by Condition (email attachment, 3 Nov) | 4 | https://drive.google.com/file/d/1G4pZJnJ7vEhcu8nLiwraYPeD2mSXuCkA/view |
| Rejection Response Library (email attachment, 2 Nov) | 4 | https://drive.google.com/file/d/15I_6nYf6Pq9AsclL4oZyuLsOeOGuHP-Q/view |
| Pharmacy Toolkit (email attachment, 2 Nov) | 3 | https://drive.google.com/file/d/18ZAJqnXJCkZ2ENKm70o_7Jiq-mTETWCU/view |
| Requirements from Dr Erica (sheet) | 1 | https://docs.google.com/spreadsheets/d/1i2arlPKWGT9zcvVrqFlKYmAZadvWC0lKLqBokdRn8l4/edit |
| ERICA - Asynchronous Telemedicine (client brief) | 1 | https://docs.google.com/document/d/1Vb0Yv5tKixDaC-kYI23oD4Dc9j3hqPC3BTeshYkxJAE/edit |

Email-cited links: E-1104-01 / E-1106-14 → Medication List; E-1028-12 → New Templates and Corrections; E-1102-13 → note samples.

## 3. Unclear mappings (flagged, not linked)

### 3a. 39 stories cite no client document of their own

Their own sources are only MOM, SRS, live design or transcripts. The 3 Nov audit lists client documents that *may* relate. Those are candidates for a BA to confirm; they are not linked.

| Story | Summary | Audit candidates (unconfirmed) |
|---|---|---|
| ECURA-26 | Provider/Staff sign in | Dev Spec, client brief, Feature list, prototypes |
| ECURA-29 | Provider/Staff reset password | Feature list |
| ECURA-32 | Provider/Staff set password from invitation | Dev Spec, client brief, Feature list |
| ECURA-38 | Provider/Staff change password | Feature list |
| ECURA-95 | Edit FAQ with preview and version history | none; **23 Nov email item 3 applies** (§5, C3) |
| ECURA-104 | Practice profile | Pharmacy Toolkit, Feature list |
| ECURA-140 | Stopped on website by state/age/sex at birth | Dev Spec, Req Summary, prototypes, Rejection Library, drawio, Feature list, Refill CIF, Messaging Ref |
| ECURA-141 | Returning patient confirms current state | as ECURA-140, plus pptx |
| ECURA-158 | Physician credentials page | prototypes, Pharmacy Toolkit; **E-1028-07** |
| ECURA-159 | Condition page | Req Summary, prototypes, brief, pptx, Feature list, Dev Spec, drawio |
| ECURA-161 | Category page with sub-categories | Req Summary, START-HERE, prototypes, pptx, Rejection Library; **23 Nov email item 6** |
| ECURA-167 | Bridge refills as conditions | Req sheet, prototypes, Dev Spec, New Templates, Rejection Library; **E-1102-01** |
| ECURA-209 | Patient reset password | brief, Req Summary, prototypes, Feature list |
| ECURA-218 | Patient change password | brief, Req Summary, prototypes, Feature list |
| ECURA-220 | New patient enters code and sets password | brief, prototypes, drawio, pptx, Feature list, Dev Spec |
| ECURA-238 | Nearby pharmacy list | prototypes, Refill CIF, Dev Spec, brief, pptx, Feature list |
| ECURA-242 | Change pharmacy until approval | prototypes, Feature list, Messaging Ref |
| ECURA-245 | Home address before saving card | prototypes, brief, drawio, pptx, Feature list, Req Summary, Dev Spec, Refill CIF, Questions Sheet, Pharmacy Toolkit |
| ECURA-296 | Resubmit after decline without recurrence count | none |
| ECURA-303 | Request work or school note | prototypes, START-HERE, note samples, note template fields |
| ECURA-332 | Work/school note absence dates | none; E-1029-05 (backdate 3 days) |
| ECURA-344 | Patient list and search | prototypes, Feature list |
| ECURA-381 | Card declined at approval | Dev Spec, Refill CIF, Req Summary, prototypes, Rejection Library, brief, pptx, Feature list, drawio |
| ECURA-387 | Issue signed work/school note | START-HERE, prototypes, note template fields, note samples, Rejection Library |
| ECURA-390 | Override automatic red-flag referral | Dev Spec, prototypes, Refill CIF, Req Summary, Rejection Library, brief, pptx, Feature list, drawio |
| ECURA-391 | Queue metrics | prototypes, Dev Spec, Feature list, Req Summary, Rejection Library, brief |
| ECURA-399 | Recommended dose for age | Feature list |
| ECURA-408 | Prescription transmission status | prototypes, Dev Spec, Feature list |
| ECURA-431 | Charge updated card after failed payment | drawio |
| ECURA-434 | Audit log view/filter/export | prototypes, Req Summary, Dev Spec |
| ECURA-445 | Patient card management | prototypes, Dev Spec |
| ECURA-446 | Told when payment fails | prototypes, Dev Spec, drawio, pptx, Questions Sheet, brief, Feature list |
| ECURA-455 | New visit from portal without re-entry | prototypes, drawio, Dev Spec, Pharmacy Toolkit, Req Summary, Rejection Library, Messaging Ref |
| ECURA-459 | Portal after messaging window ends | as ECURA-455 |
| ECURA-461 | Active/unfinished visit on sign-in | Dev Spec, brief, Feature list, prototypes, Req Summary, drawio, New Templates, Questions Sheet |
| ECURA-470 | Returning patient shorter questionnaire | New Templates, Rejection Library, Refill CIF, Req Summary, prototypes |
| ECURA-471 | Resubmit after decline | prototypes, Req Summary, pptx, Rejection Library |
| ECURA-472 | Work/school note absence dates | none; E-1029-05 |
| ECURA-481 | WCAG 2.1 AA | none |

Five of these 39 now carry a v7 link: ECURA-140 and 141 (CIF v7 New Visit, E-1106-09), 296 and 471 (CIF v7 New Visit), and 470 (CIF v7 Returning Visit). **34 stories remain with no client-document link**, which is 201 − 167.

### 3b. Resolved: CIF Library and 6 Nov email citations

The 18 "CIF Library" stories and 15 E-1106 stories are linked to the v7 files (§2). The old CIF inside `Ecura Files.zip` was deliberately **not** linked. Section names in those titles come from the older CIF PDF. A BA should spot-check that the v7 section names match.

## 4. Missing documentation

| # | Item | Where it is | Impact |
|---|---|---|---|
| M1–M4 | CIF Library v7 (New/Returning), Medication Master List v7, NDC v7, Adaptive Questionnaires v7 | **Fixed 2026-11-24:** uploaded from the 6 Nov email to *shared in mail* and linked | — |
| M5 | **Ecura Ask-for-Clarification Library.xlsx** | Uploaded 2026-11-24; no story cites it | Probably belongs on the clarification stories (e.g. ECURA-389), but no story names it, so it was not linked. BA to confirm the target stories |
| M6 | **Full CIF Google Doc** (11GHkPWaA_-28PbSY8c92d2eArxavmxl7ufRci9feHQY, "work in progress") | Linked in the 6 Nov email | Returns 404 for the team account: not shared with us |
| M7 | Separate HTML prototypes | Only inside `Ecura Files.zip` | Developers have to download and unzip; individual files cannot be deep-linked |
| M8 | Privacy Policy, Terms & Conditions, consent form content; work-note charge; refund process | Asked 29 Oct (Pranali); no client reply in email | Open inputs |
| M9 | AVS template; `ecura-conditions-v2.html` | Never received (3 Nov audit) | Unchanged |
| M10 | 3 identical copies of Requirements Summary (24 Oct; 4 Nov ×2) | Shared by client | Link uses the 24 Oct original; the 4 Nov copies are redundant |
| M11 | No client document for ECURA-296, 332, 472, 481, 95 | — | §3a |

Also: 23 Nov email answers (config screens) have no `E-` ID and are not reflected in any story (§5).

## 5. Conflicts and discrepancies

| # | Topic | Jira | Client email / document | Note |
|---|---|---|---|---|
| C1 | Count-based flag rules | **ECURA-80** "define a flag that fires when the number of selected options ≥ threshold" | 23 Nov email item 5: "No, we don't need count-based rules. Each answer option should carry its own flag (green, yellow or red)." | Direct conflict; story basis is Refill CIF Form 3 §1 ("multiple symptoms") |
| C2 | Medication strengths | **ECURA-62** library row has one strength; ECURA-50/53 condition-level med list | 23 Nov item 1: library holds every strength; each condition selects which it offers; dosing set per condition | Model conflict |
| C3 | FAQ versions | **ECURA-95** "[Needs Clarification — whether an earlier version can be restored]" | 23 Nov item 3: delete = archive; edits stay in draft until Publish; previous published versions restorable | Answered in email; Jira still open |
| C4 | Website categories | **ECURA-128** tiles: "Skin, Hair & Nails; Mouth, Digestive & GI; Chronic Medication Refill; Musculoskeletal & Joints" | 23 Nov item 6: "Skin & Hair", "Mouth, Digestion & GI", "General Health" (Anxiety & habits; Joints: gout), "Separate services: Bridge Refills, Work & School Notes" | Names differ |
| C5 | Refill placement (client vs client) | ECURA-44/128/167 follow E-1102-01 | 1 Nov: refills are a "Chronic Medication Refill" category treated like a condition. 23 Nov: "Separate services – Bridge Refills" | Dr. Perez's two emails disagree; confirm |
| C6 | Number of conditions | ECURA-89: Rejection Library header says 50, has 46 sections | 3 Nov Medication List and 6 Nov v7: **52** conditions; 23 Nov subcategory list: **51** conditions + 2 services; website "50+" | Confirm count |
| C7 | Number of medication options | — | 3 Nov Medication List: **256** options; 6 Nov email: "all **252** options" | v7 Master List likely current; confirm |
| C8 | Medication-level restrictions and shared questions | ECURA-83: restrictions maintained per medication per condition; not found in any story | 23 Nov: a restriction set once in the Medication Library applies to every condition (e.g., pregnancy → finasteride); shared questions (allergies, current meds, pregnancy/breastfeeding) written once | New requirement not in Jira |
| C9 | Medication forms | ECURA-62 "form" with no list | 23 Nov item 2: 27 named forms; admin can add new forms | New detail not in Jira |
| C10 | Answer outcomes | ECURA-68 already notes 3 different lists (story / 29 Oct call / design) | 23 Nov items 4–5: per-answer green/yellow/red; red → referral at Submit, visit saved and flagged in dashboard, not charged | Email settles part of ECURA-68's open question |
| C11 | Hidden vs greyed | ECURA-259/83 match E-1106-02 | 3 Nov Medication List "Notes column explains when an option should be hidden or shown" (hide only) | Superseded by the 6 Nov email (hide for safety, grey for allergy/side effects); Jira is current |
| C12 | Likely duplicate stories | ECURA-332 ≈ 472; 338 ≈ 473; 294 ≈ 470; 296 ≈ 471 | — | Same summaries; not modified |

The 3 Nov audit's `07-conflicting-requirements-report.md` catalogues document-vs-document conflicts. This table covers only email ↔ Jira ↔ document items found today.

## 6. Decisions (2026-11-24, Tushar Bhadane)

1. Write all 292 client-document links: **yes**.
2. v7 attachments: **upload originals unchanged, then link** (39 links).
3. Call transcripts (47 stories cite them): **left out**. Only client-authored documents and email attachments are linked.
4. §3a candidates: left flagged for BA confirmation.

Email *bodies* are not linked: a Gmail link opens only for the people the email was sent to. The clarifications they contain are already quoted in the stories' AC by `E-` ID. The 23 Nov answers are not yet in any story (§5).

## 7. Verification (2026-11-24)

| Check | Result |
|---|---|
| Field snapshot of all 201 stories (summary, description, status, priority, assignee, labels, parent, type, story points, estimate, due date, fix versions, components, reporter) before vs after | **0 stories changed** |
| Remote links read back from Jira vs plan (globalId, URL, title) | **331 / 331 match**, 0 missing, 0 unexpected, 0 duplicate globalIds; 0 links existed before |
| Each of the 19 distinct linked Drive files opened via the Drive API | **19 / 19 resolve** to the expected file; none trashed |
| Stories with no client-document link | 34 (the 39 in §3a less 140, 141, 296, 470, 471) |

Scripts and intermediate files are in the session scratchpad. Re-running the write is safe: the stable globalId updates a link instead of duplicating it.

## 8. Follow-up from the "Erica : Telehealth Platform" chat (2026-11-24)

Pranali (11:12–14:23 UTC) asked for Erica's documents in the Drive ("shared in mail" folder and `Ecura Files.zip`) to be attached to the stories, and named **ECURA-92** (Automated Response Template Library) and **ECURA-89** (Rejection Response Library).

| Item | Action |
|---|---|
| ECURA-92 lacked the base **Autoresponder Templates library** (`Ecura_Autoresponder_Templates.docx.pdf`, 2 Nov email): no story named it, so the citation-only rule had linked it nowhere | **Added** to ECURA-92 and to the 29 other stories already linked to its Corrections / New Templates PDFs: **30 links** |
| ECURA-89 | Already linked to the Rejection Response Library and Requirements Summary §5; title cleaned |
| 17 link titles carried export leftovers ("digest", "doc-text", empty brackets, line numbers, a MOM reference) | **Cleaned** in place (same globalId) |
| `Ecura Files.zip` contents | Dev Spec, Messaging Reference, Pharmacy Toolkit and Rejection Library are the same documents as the 2 Nov email PDFs, which are linked individually. The HTML prototypes are linked via the zip (16 stories). The zip's CIF Library is the superseded Aug version, so it is **not linked**; CIF v7 is linked instead |
| Manish's "attached the drive/document link to all user stories" | Nothing found in Jira: no remote links, attachments, comments or description edits by anyone else on any story, epic or subtask on 2026-11-24 |
| "Attach" vs link | Decision (Tushar): Web links to the originals, no file copies in Jira |

Re-verification after §8: 0 field changes on all 201 stories against the original pre-task snapshot; 361 / 361 links match the plan; 0 titles with leftovers; all 20 linked Drive files resolve.

## 9. Change log

- 2026-11-26: **ECURA-472 deleted** at Tushar's request. It duplicated ECURA-332 (work/school note absence dates): Backlog, unassigned, no subtasks, links, comments or attachments. ECURA-332 is kept (Ready to Work, Vishal Kamble). Stories are now 200 and the unmapped list (§3a) is 33. The other likely duplicates (338/473, 294/470, 296/471) are unchanged.
