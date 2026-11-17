# CALLS-A — extraction notes (sourceType `call`)

Group: CALLS-A · Output: `.work/req/CALLS-A.json` (153 rows, REQ-CALLS-A-001 … 153) · Built 2026-11-03.
Stories mapped against `.work/stories-live.txt` (read in full, all tabs incl. Discussion Points DP 1–61). Every cited story ID was checked programmatically: all 119 distinct IDs exist and none has status Removed or Covered.

## (a) Inventory

| # | File (`project-docs/transcripts/`) | Size | Date label used in `reference` | Read status |
|---|---|---|---|---|
| 1 | `01-18-aug-pre-discovery-erica-perez.txt` | 14,021 B, 392 lines, ~15:46 | "18 August" (year unconfirmed; MOM dates it 2025-08-28) | Read in full. Speakers unlabelled (`>>`); Thinkitive speakers attributed from context. 47 rows |
| 2 | `02-22-aug-pre-discovery-erica-perez.txt` | 16,238 B, ~18:35 | "22 August" (year unconfirmed; MOM dates it 2026-08-22) | Read in full. Speakers unlabelled. 30 rows |
| 3 | `03-23-aug-phase1-scoping-erica-perez.txt` | 59,974 B, 779 lines, ~52:32 | "23 August" (year unconfirmed; MOM dates it 2026-08-26) | Read in full. Speaker-labelled but interleaved (two speakers per line). **Ends mid-sentence at 52:32 before costing was discussed.** 68 rows |
| 4 | `04-04-sep-feature-list-costing-erica-perez.txt` | 6,310 B, ~07:07 | "4 Sept" (year unconfirmed; MOM dates it 2025-09-04) | Read in full. **Partial: starts and ends mid-sentence; costing/timeline (Ganesh) not captured.** 6 rows |
| 5 | `05-kick-off-call-ecura-thinkitive.txt` | 6,699 B, ~05:28 | Kick-Off Call (undated; MOM dates it 2026-10-24) | Read in full. Logistics only; no product requirement discussed. 2 rows |
| — | `README.md` | 1,193 B | — | Read in full; dating note applied ("exact years unconfirmed") |

Cross-check MOMs read (Discussion Summary headings, Feature Change Tracking, Key Decisions Recap, Action Items, Open Items): `MOM-2025-08-28-pre-discovery.md`, `MOM-2026-08-22-pre-discovery.md`, `MOM-2026-08-26-phase1-scoping.md`, `MOM-2025-09-04-feature-list-costing.md`, `MOM-2026-10-24-kick-off-call.md`. Later-decision sources read: `MOM-2026-10-26`, `MOM-2026-10-29`, `MOM-2026-11-02` (Feature Change Tracking, Key Decisions, Action Items, Open Items), `digests/00-index.md` (full), Questions Sheet text (full).

Not transcribed in this audit (video, `project-docs/recordings/`):

| Recording | Size | Best mapping | Uncertainty |
|---|---|---|---|
| `2025-08-28 Erica Perez Demo call.wmv` | 226 MB | Transcript 1 appears to correspond (slide walkthrough; Labor Day "this week" and "Thursday, same time" fit 28 Aug 2025 → 4 Sep 2025) | Drive title of transcript 1 says "18 August"; the MOM re-dated it to 28 Aug with user confirmation — day unverified against the video |
| `2025-09-04 Erica Perez 2nd call.mp4` | 169 MB | Transcript 4 appears to correspond (feature list + costing; "2nd call") | Low; but the transcript is partial, so the recording likely holds the costing/timeline segment that is missing |
| `2026-08-22 Erica follow up.wmv` | 201 MB | Transcript 2 appears to correspond (title "22 August"; refined prototype) | Low; year unconfirmed in the transcript itself |
| `2026-08-26 Follow-Up Call.mp4` | 574 MB | Transcript 3 appears to correspond (phase-1 scoping; "meeting after one year" since 28 Aug 2025) | Transcript title says "23 August"; the nearest recording is 26 Aug — day uncertain. The recording probably contains the costing discussion the transcript cuts off |
| `2026-10-24 Kick-Off Call.mp4` | 15 MB | Transcript 5 appears to correspond (kick-off; same participants) | Low; the transcript carries no date |

## (b) Prototype walk log

Not applicable — no prototype files were assigned to this group. Where Dr. Perez demonstrated her HTML prototypes on screen during a call, the row's `prototype` field names the prototype generically (condition pages, physician dashboard, patient portal, messaging); the screens themselves are covered by the prototype groups.

## (c) Conflicts found (both sides recorded in `conflictsWith`; none resolved here)

1. **Pregnancy / breastfeeding** — T2 [00:04:22] breastfeeding → medication grayed out; T3 [00:08:36] pregnant/breastfeeding = red flag → referral; T3 [00:22:12] provider edits the Rx for a breastfeeding patient; CIF Library pregnancy hard stop; MOM 2026-10-26 KD 24 relax for dermatologic conditions (A7 pending). Rows 055, 085 → Needs Clarification.
2. **Decline/rejection notification wording** — T1 [00:10:02] message states the reason ("declined due to medication interaction"); T3 [00:21:56] "we can't treat you here"; MOM 2026-10-26 O4 generic "log in for details" vs stating non-approval; SMS carries no PHI (EPIC-INT-US-004). Row 040.
3. **Referral page content** — T3 [00:24:44] nearby urgent cares / primary care on the referral; MOM 2026-10-29 KD 16 ≥2 urgent cares near device location; Questions Sheet referral field list has no urgent-care list. DP 30, DP 57. Row 110.
4. **Dashboard KPIs** — T3 [00:35:48] metrics accepted; MOM 2026-10-29 A11 "remove the visit-queue KPIs"; EPIC-QUEUE-US-001 Retained; MOM 2026-11-02 KD 11 analytics dashboard accepted. Row 123.
5. **Provider-initiated messages** — T3 [00:36:04] "they can send message to the patient" accepted; EPIC-MSG-US-001 Removed (design has replies only). DP 61. Row 125.
6. **Refund reasons** — T3 [00:43:12] refunds for "dissatisfied" patients; Questions Sheet §1 duplicate charge / transmission failure / errors, admin-approved; MOM 2026-11-02 KD 3–6 patient request, 48 h, duplicate visit / not received; partial refunds and other reasons open (A11, DP 53). Row 137.
7. **Multiple conditions per visit** — T3 one condition per visit but wants bundles; MOM 2026-10-26 KD 22 max two at a reduced price, feasibility pending; EMR Dev Spec one condition per visit. DP 26. Row 079.
8. **Charge timing / card step** — T1 charged at submit + refund on decline; T3 [00:21:08] charged only on approval (card at submit); T3 [00:40:40] red-flag patients never reach the card step; MOM 2026-10-29 KD 23 charge at approval, Rx after payment; MOM 2026-11-02 O3 card-capture point still to confirm; Pharmacy Toolkit "pay a flat fee at time of visit"; SRS Open Issue 2. Rows 105, 132.
9. **Hard-stop / flag configurability** — T3 [00:43:56] configurable at provider level; MOM 2026-10-26 KD 17 needs a code change; MOM 2026-10-29 O9 design shows it configurable (A12/A23 pending). DP 23, DP 46. Rows 135, 140.
10. **Roles** — T1/T3/T4 single provider, no roles; MOM 2026-10-29 KD 22 no roles; MOM 2026-11-02 KD 18 three roles in Phase 1. Row 004 (classified against the current position: covered).
11. **Refills** — T3 [00:32:48] no refills in Phase 1; T4 [00:03:59] Thinkitive feature list has a refill request; MOM 2026-10-26 KD 11 Phase 1 = acute + refill; MOM 2026-10-29 KD 9 bridge refills only; EMR Dev Spec refills Phase 2. DP 28. Rows 118, 149.
12. **"Prescription not received" threshold** — T2 "over a day" → provider vs MOM 2026-11-02 §14 ">4 hours" → provider. Row 059.
13. **Message free text** — T2/T3 free text only under "something else" with a character limit vs MOM 2026-10-26 KD 18 300-character detail on every topic. Row 071 (superseded).
14. **Pharmacy-state rule vs mail order** — T3 [00:30:16] pharmacy must be in the declared state (EPIC-ERX-US-009) while EPIC-FUL-US-009 allows a mail-order pharmacy. Row 095.
15. **Dose** — T1 [00:09:17] one standard dose per medication vs EPIC-CDS-US-004 age-based dosing (DP 17). Row 036.
16. **Condition count / Phase 1 set** — prototype "51 condition" vs 44–52 across documents; DP 50 missing CIFs. Rows 003, 083.
17. **Drop-off follow-up vs no data on hard stop** — T3 [00:45:20] follow up abandoned visits; MOM 2026-10-26 KD 4 / O3. Row 093.
18. **Under-18 DOB storage** — T3 under-18 stop; MOM 2026-11-02 KD 14 DOB stored vs MOM 2026-10-26 KD 4 no data on hard stop (O4). Row 078.

## (d) Items not verifiable / not extracted

- **Dr. Perez's written comments on the 2025 feature list** (T4 [00:00:23]) — document not in `project-docs/`; the Overview-tab `C:` comments may be them (row 146, Not Verifiable).
- **Costing and timeline figures** — not captured in T3 (ends 52:32) or T4 (ends 07:07); only the indicative "10k to 15 or 20k" from T1 exists (row 045).
- **Erica's slide deck (T1)** — shown on screen, not in `project-docs/`; her later HTML prototypes are covered by the prototype groups.
- **Thinkitive's user-story / feature-list screens shown in T3 [00:35:48–00:47:44] and T4** — only what was spoken aloud was extracted; the screens are not in the repo.
- **Calendar logistics** (next-meeting times, time zone, call cadence) and **action items** (send the PPT, CIF, auto-response document, MSA) were not turned into requirement rows except where they state a product constraint (rows 152–153).
- Medication names are kept as spoken where the transcript garbles them ("macroid", "pydium", "Bactrum", "Fukconol") with the likely drug in brackets only where unambiguous.

## MOM cross-check — MOM content not found in its transcript

- **MOM-2025-08-28**: every requirement traced to T1. Only the date differs (transcript title "18 August"; MOM re-dated with evidence and user confirmation). Nothing in the MOM is absent from the transcript.
- **MOM-2026-08-22**: every requirement traced to T2. The MOM's "Erica's time zone not stated" is confirmed (ET only stated in T5).
- **MOM-2026-08-26**: every requirement traced to T3. The MOM's Open Item 1 (costing not captured) is confirmed — transcript ends mid-sentence. The MOM's reading of "51 condition flat visit 2 hours" as a 2-hour response is Anita's interpretation; Dr. Perez did not confirm it in the call (row 082 notes this).
- **MOM-2025-09-04**: FCT #4 says Thinkitive "cites Erica as saying roles & permissions are not required" — that statement is **not in T1 or T4**; it presumably came from her written feature-list comments (not available). Costing/timeline (Ganesh) is not in the transcript. Otherwise every item traced.
- **MOM-2026-10-24**: no product features; the MOM's date (2026-10-24) is not in the transcript — taken from the recording name. Stephen S's "10:30" is in the transcript but has no context.

## (e) Counts per coverage class

| Coverage | Rows |
|---|---|
| Fully Covered | 119 |
| Partially Covered | 11 |
| Not Covered | 11 (9 are scope/commercial "No action (out of scope …)"; 1 Add — mobile-friendly NFR; 1 No action — design input) |
| Needs Clarification | 10 |
| Duplicate Coverage | 1 (price per condition vs per visit type) |
| Not Verifiable | 1 |
| **Total** | **153** |

Actions: Add 2 (row 046 mobile-friendly NFR; row 119 shorter return-visit questionnaire) · Update 9 (rows 018, 059, 062, 088, 089, 094, 098, 099, 114) · Clarify 14 (rows 003, 040, 055, 079, 083, 085, 093, 109, 110, 123, 125, 137, 139, 146) · No action / out of scope 128.
Rows per transcript: T1 47 · T2 30 · T3 68 · T4 6 · T5 2. Row count is below the 150–300 expectation band's upper half because the five calls repeat the same flow; repeated statements were merged into one row with all references, per the brief.
