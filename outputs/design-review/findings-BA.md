# Findings: PRD + Visit Flow (53 steps) + MOMs 24-Oct / 26-Oct vs design

Live walk-throughs (read-only) covered: UTI green path, red-flag path, 3 hard stops, HTN refill, case dialogs and the message wizard. Probes are in `probes/ba/`; the portal was checked in `?demo=patient` mode. The lead re-checked BA-013 / the red-flag referral (`probes/ba/out/walk-utired/17_step.txt`).

| ID | Module / Screen | Requirement (quote + doc + section) | Design actual (quote + evidence) | Discrepancy | Severity | Status | Recommendation / clarification |
|---|---|---|---|---|---|---|---|
| BA-001 | WEB › Home | MOM §12, KD15: "portal access starts at account creation, which happens right after the hard stops" | "About 3–5 minutes, no account needed."; an account is created at eligibility | Copy contradicts the flow | Medium | Fail | Reword step 1 |
| BA-002 | WEB › Discovery | PRD §5.2: "dominant search bar asking 'What brings you in today?'" | "What do you need help with?" on /conditions; no search on Home | Wording and placement (= GOV-003) | Low | Fail | Use the PRD prompt or get approval |
| BA-003 | WEB › Home | PRD §5.1: tagline "Where Care Meets Clarity" | Absent site-wide | Tagline missing | Low | Fail | Add it |
| BA-004 | WEB › "What you'll need" | KD8: ID and selfie; KD9: ~3 prescription-bottle photos for refills | "A photo ID (first visit only)"; refill page lists no label photos | Checklist incomplete | Low | Fail | Add selfie and label photos |
| BA-005 | WEB › Categories | PRD §5.2: 7 categories incl. Musculoskeletal | 6 | (= GOV-004) | Low | Needs Clarification | PRD §12.2 Q3 open |
| BA-006 | WEB › states | PRD §9.4: "CT, FL, GA, NC, OH, PA, IL, MI, CO, WA" | CA, CT, FL, IA, IL, ME, MI, NC, PA, WI | (= GOV-005) | Low | Needs Clarification | A7 pending |
| BA-007 | WEB › Footer | PRD §12.3 #4: entity "LLC or PLLC… Ecura to confirm" | "Ecura Health PLLC" | Assumed (= PRP-003) | Low | Needs Clarification | Confirm |
| BA-008 | WEB › Brand | PRD §5.1 typefaces/navy | GeistSans/Inter | (= GOV-006) | Low | Needs Clarification | KD13 supersedes? |
| BA-009 | WEB | PRD §5.1–5.4; Visit Flow w1–w4 | Price and $0 first screen; meds pre-signup; coming-soon notify; refill exclusions shown | Matches | — | Pass | — |
| BA-010 | ELIG › hard stop | KD2 hard stops "block the patient immediately"; PRD §6.4 "a system decision" | "Change my answer" next to "Return to conditions" | Retry bypass (= GOV-015) | High | Needs Clarification | Recommend removing |
| BA-011 | ELIG › hard-stop result | PRD §6.7: "sees why and where to go instead… print stylesheet… 'no charge was made'" | Only "…not currently available in Alaska." + "You haven't been charged"; no recommended care or print | Referral component not reused | Medium | Fail | Reuse referral with print |
| BA-012 | ELIG › form | KD4: "No visitor data is stored when a hard stop is hit"; O3 | Name, email and mobile are required before the eligibility result | PII collected before eligibility | Medium | Needs Clarification | Confirm O3; ask PII after a pass |
| BA-013 | REF › red-flag referral at submit | MOM §4 / FCT19: referral "lists nearby urgent cares based on geolocation, or primary care" | Fever + chills (UTI) → "Recommended level of care: Primary care." No urgent-care list; the library row for this reason says "Urgent care" | Possible pyelonephritis routed to primary care; list missing | High | Fail | Map care level from the reason; add nearby urgent cares |
| BA-014 | ELIG | KD2, 3, 4 | State/18+/sex before account; "nothing you entered was saved" | Matches | — | Pass | — |
| BA-015 | AUTH › account creation | MOM §12: account = "full name, date of birth, mobile, home address, email, password"; PRD §6.3 ED age 30–65 | Name, email, mobile, then code and password; no DOB or address; age is Yes/No | Demographics missing; age band can't be checked | High | Fail | Add DOB and address |
| BA-016 | AUTH › physician | Visit Flow a0: "invite, sets her password… two-factor authentication"; PRD §11.2 "MFA for physicians" | No physician sign-in, invite or 2FA screens | Missing (= SPEC-002) | High | Fail | Design them |
| BA-017 | AUTH › returning patient | Visit Flow p1: "returning patient signs in… Password reset by email" | /sign-in always "Activate your account"; reset strings exist in the bundle but aren't reachable | Not reachable | Medium | Not Verified | Expose the states for review |
| BA-018 | AUTH | KD15 | Eligibility → email code → password → portal intake | Matches | — | Pass | — |
| BA-019 | IDV | KD8, O5 | ID front/back + selfie; "Other reliable forms of ID are accepted"; kept for pharmacy verification | Matches | — | Pass | — |
| BA-020 | INTAKE › order/stepper | MOM §5: "ID + selfie → preferred pharmacy → payment → confirmation checkboxes → submit visit"; §10 stepper | Consents and "Submit questionnaire" come before ID → Pharmacy → Payment; stepper shows 4 steps | Order differs (likely deliberate for KD7) | Medium | Needs Clarification | Confirm with Dr. Perez (O9) |
| BA-021 | INTAKE › red-flag outcome | PRD §6.4: red flag "Completes the form; told it is under review" | Referral at submit, no ID/payment (follows KD5/7) | PRD outdated by KD5/7 | Medium | Needs Clarification | Update PRD; confirm case reaches queue (KD27) |
| BA-022 | INTAKE › two conditions | KD22, A4/A5 pending | Single condition | Pending | Low | Needs Clarification | Track |
| BA-023 | MED | PRD §6.5 | Choose or physician-choose; curated list; add-ons | Structure matches | — | Pass | — |
| BA-024 | PAY › step | PRD §6.6: "Card details are collected and saved but not charged" | "Pay for your visit — Paying sends your visit…" | Reads as a charge (= GOV-016) | High | Fail | Reword |
| BA-025 | FUL › Pharmacy | Visit Flow p11; PRD §6.6 | Nearby list, mail-order, search, save, change until approval | Matches | — | Pass | — |
| BA-026 | REF › printable | PRD §6.7: "Both versions carry a print stylesheet" | No print action on either referral | Not printable (= GOV-019) | Medium | Fail | Add print |
| BA-027 | PORTAL › Prescriptions | PRD §7.3: "read-only: there is no refill button, because a refill is a new visit" | "Start a refill visit" button | Contradicts PRD (= GOV-027) | Medium | Fail | Remove, or link "Start a new visit" |
| BA-028 | MSG › visit choice | KD19: "Patient can message for 7 days after visit approval" | Visits from Jan 2026 and Sep 2025 can be messaged | Window not enforced (= MSG-005) | High | Fail | Enforce (reconfirm O10) |
| BA-029 | PORTAL › visit type | PRD §7.2: "visit type (acute or refill)" | "Visit type: New visit" | (= GOV-025) | Medium | Fail | Show Acute/Refill |
| BA-030 | MSG › locked thread | PRD §7.4: "only 'Start a new visit' or 'This did not answer my question'… ESC- reference" | "Reopen conversation" | (= GOV-024, MSG-013) | Medium | Fail | Use PRD options |
| BA-031 | PORTAL | PRD §7.1–7.3 | Tracker, outcomes, AVS, $0 referred, consents | Matches | — | Pass | — |
| BA-032 | MSG | PRD §7.4; KD18 | Wizard, templates, 911/988, ESC refs | Matches | — | Pass | — |
| BA-033 | RET › refill proof | KD9: "must prove current use: images of the prescription bottle/label… about 3 photos" | "Prescription bottle label — Strongly recommended…" | Proof optional | High | Fail | Make required |
| BA-034 | ERX › re-auth | PRD §8.4: "Re-authentication is required before a prescription is approved" | Approve and Edit Rx transmit with no re-auth | (= SPEC-001) | High | Fail | Add re-auth |
| BA-035 | RET › last fill | KD9: no restart if off the medication > ~6 months; red flag "last fill too long ago" | No last-fill question (optional image only) | Required red flag missing | High | Fail | Add last-fill date + flag |
| BA-036 | RET › BP / chest pain | KD9: very high BP and chest pain/SOB are red flags; "the patient still finishes… referral letter at the end" | HARD_STOP emergency screens (>180/110; chest pain) per PRD §6.7 | Design follows PRD, not KD9 | High | Needs Clarification | Ask Dr. Perez |
| BA-037 | RET › price | PRD §12.2 Q1: refill "$49.99" (to confirm) | $39.99 | (= GOV-008) | Medium | Needs Clarification | Close Q1 |
| BA-038 | RET › refill limit | O2 unresolved | Consent: "maximum of two refills per condition per 12-month period" | Applied before O2 settled | Medium | Needs Clarification | Confirm O2 |
| BA-039 | RET › naming | FCT9 / A3 rename pending | "Prescription refills" | Pending (= GOV-009) | Low | Needs Clarification | Apply when decided |
| BA-040 | PAY › provider card entry | KD14: "Provider/staff can enter a patient's card details from the provider portal" | No card entry anywhere in the provider portal | Decided feature missing | High | Fail | Add on the patient record |
| BA-041 | RET › med step helper | KD9 dropdowns | "Enter the name as it appears on your prescription label" above dropdowns | Helper contradicts control | Low | Fail | Reword |
| BA-042 | RET | KD9; PRD refill | Med/dose/frequency dropdowns; 3 label slots; 2 BP readings; BMP; 30/90-day bridge; "not a transfer of care" | Matches | — | Pass | — |
| BA-043 | QUEUE | PRD §8.1: "A hard-stopped encounter appearing here is a defect" | RI (ED), MN, AZ, TN cases with "Green flag" | Seeds (= SPEC-011, GOV-032) | Medium | Fail | Fix seeds |
| BA-044 | QUEUE › sort/wait | PRD §8.1: "oldest first, urgent on top… wait time" | Not sorted; red flag near bottom; no wait column | (= SPEC-014/015) | Medium | Fail | Fix |
| BA-045 | QUEUE › tabs | KD20: visit "moves to the Rejected queue" | Tab "Declined"; KPI "Rejected today" | Terminology | Low | Fail | Rename "Rejected" |
| BA-046 | QUEUE | PRD §8.1 | Condition column, visit type, state, flags, KPIs, search; licensure alert | Matches | — | Pass | — |
| BA-047 | CASE › Brief | PRD §8.2: "'Patient-reported condition', never 'Diagnosis'… 'Treatment selected by patient'… 'Rules cannot assess' row" | Only "Open items" + "N checks passed"; a `cannotAssess` list exists in code but isn't rendered | (= GOV-031/034) | High | Fail | Add the 3 rows |
| BA-048 | DEC › acknowledgment | PRD §8.4: "…medical history, pregnancy status, state eligibility…" | "pregnancy status" missing | (= SPEC-020) | High | Fail | Exact text |
| BA-049 | REJ › reject dialog | PRD §8.6: red-flag cases "open with the matching message from the Rejection Response Library already filled in an editable field" | No patient-message field | (= REJ-006, GOV-030) | High | Fail | Pre-fill an editable message |
| BA-050 | ERX › Edit Rx | PRD §8.5: "edits the dose or duration, or substitutes an in-class alternative" | Substitution only | Dose/duration edit missing (= SPEC-022/023) | Medium | Fail | Add edit fields |
| BA-051 | CASE › Escalate / Flag | PRD §3: "No workflow may route a case to a non-physician reviewer"; §11.3 no dead UI | "Escalate or flag this visit"; target undefined | Purpose unclear for a solo practice | Low | Needs Clarification | Define or remove |
| BA-052 | DEC / CLAR | PRD §8.4, §8.7 | Ack gating; decisions; clarification with 72 h expiry | Matches | — | Pass | — |
| BA-053 | PAY › refunds | PRD §8.9: "issue a full or partial refund and view all transactions" | "Refunded" label only | (= GOV-033) | Medium | Fail | Add refund + transactions |
| BA-054 | CFG › eligibility | KD17: "new hard-stop/red-flag logic needs a Thinkitive code change" | Admin presents rules as client-editable ("Publish v1.4") | Editability expectation | Medium | Needs Clarification | Agree editable vs code |
| BA-055 | RPT | PRD §9.7: volume/revenue reports, QA sample, audit log viewer, CSV | Not designed | PRD §12.1 #5 unestimated (= GOV-041) | Medium | Needs Clarification | Confirm scope |
| BA-056 | CASE › non-approved answers | KD26, A12 pending | Not present | Pending | Low | Needs Clarification | Track A12 |
| BA-057 | USR › seed users | PRD §9.6 | "Updated by Jordan Reyes / Maya Chen" vs "1 provider · 0 staff" | Inconsistent (= GOV-043) | Low | Fail | Align seeds |
| BA-058 | PAY › new-patient "Treatment approved" screen (new 30-Oct) | PRD §6.6: "Card details are collected and saved but not charged"; Req Summary §6: "the charge executes only on physician approval"; Dev Spec §6.2 capture on approval | "Preview after approval" leads to "Treatment approved… Pay $39.99"; the patient's click sets the card charged and sends the prescription ("Payment received. Your prescription is on its way."; `bundle3/3xl29o7q5vbua.js`). The physician Approve flow separately charges with no patient step ("charged after the pharmacy confirmed receipt"; `bundle3/2_pkf4l55_4ag.js`) | Two conflicting payment endings: this screen makes the charge and Rx release depend on a patient click, while the docs and the physician flow charge on approval | High | Fail | Remove the Pay click and show a confirmation of the charge, or get Dr. Perez's written decision (see PRP-033, O9). Read from code; not driven live |
| BA-059 | PORTAL › first-visit gate | KD15: "portal access starts at account creation, which happens right after the hard stops" | "Your portal opens once your provider reviews your visit."; a new patient sees only the waiting screen until a decision (`bundle3/1-ugrq3lo_n68.js`) | Portal is locked during first review; Messages, Visits and Account are not reachable (the same text is in the earlier build) | Medium | Needs Clarification | Confirm the intended first-visit access. Read from code; not driven live |

Also confirmed as Pass (summary): the CFG screens. 15 restricted states plus ED→SC, separate launch and licensed lists, rejection library, templates, review hours "7am–1am ET", and condition price, status and version.

## Limitations
- No final submit, approve, reject, override or send was triggered. As a result, transmission, charge, sign/lock, the AVS on approval, the post-rejection message and the SMS/email notifications were not seen.
- Not confirmed: that a red-flag submit reaches the queue as a kept, auto-rejected case (KD27). Seeded EH-Q-1001 sits in Pending.
- Backend items are out of scope. Photo quality rules were not exercised. PRD §12 items were treated as open only.
