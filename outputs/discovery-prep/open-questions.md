# Ecura Health — Discovery Open Questions (running log)

Updated after each call by `/discovery-prep`. Mark answered items with the date answered and the answer; never delete rows.

- **Priority:** Critical / Important / Nice-to-have
- **Owner:** who must provide the answer (Erica = Dr. Erica Perez; Thinkitive names for internal items)
- **Status:** Open · Answered · Partly answered · Parked
- **Refs:** MOM open items (O#) and action items (A#) — 2026-10-29 MOM unless marked "10-26"; digest conflicts (#); PRD §12; prep conflicts (X#)

Last updated: 2026-10-30 (after the 2026-10-29 call; prep for the 2026-11-02 call). Baseline built from all Ecura transcripts and MOMs up to 2026-10-29.

## Open

| ID | Topic | Question | Priority | Raised | Refs | Owner | Status | Answered (date — answer) |
|---|---|---|---|---|---|---|---|---|
| DQ-01 | Business | Expected visit volume (launch, 6, 12 months) and review routine/device | Critical | 2026-10-28 | — | Erica | Open | Not asked on 2026-10-29 |
| DQ-02 | Business | Launch success criteria | Critical | 2026-10-28 | — | Erica | Open | Not asked on 2026-10-29 |
| DQ-03 | Payment | When the card is collected and when charged; card declined at approval; eRx failure | Critical | 2026-10-26 | 10-26 O9, O3, X1 | Erica | Partly answered | 2026-10-29 — Charged at Erica's approval; Rx sent only after payment approved; declined → no Rx. Open: collection point, patient experience on decline, eRx failure |
| DQ-04 | Visit flow | Questionnaire on website or in portal; resume after abandonment | Critical | 2026-10-26 | 10-26 O1 | Erica | Partly answered | 2026-10-29 — In the portal after email invite + password (design accepted). Open: resume after abandonment |
| DQ-05 | Visit flow | Drop-off follow-up after account creation | Critical | 2026-08-26 | 10-26 O3, X11 | Erica | Open | Not discussed on 2026-10-29 |
| DQ-06 | Identity | ID + selfie final? Handling of ID mismatch / unreadable / under 18 | Critical | 2026-10-26 | 10-26 O5, A28, #5 | Erica | Open | 2026-10-29 — ID + selfie shown in design, no comment |
| DQ-07 | Red flags | Red-flag visit in queue (pre-marked) vs separate log; sign/close needed? | Critical | 2026-10-27 | #2, X5 | Erica | Open | 2026-10-29 — design queue has a "referral issued" tab; not confirmed |
| DQ-08 | Notifications | Exact rejection SMS text | Critical | 2026-10-26 | 10-26 O4, #14 | Erica | Partly answered | Docs: Dev Spec §3.4 text. Call contradictory. Not discussed on 2026-10-29 |
| DQ-09 | Messaging | 7 days vs 7 weeks; thread lock vs window vs "you may reply" | Critical | 2026-10-26 | O2, X4, #1 | Erica | Partly answered | 2026-10-29 — One week; opens at submission (payment + questionnaire), also under review; then locked with in-person disclaimer. Open: start event of the week (submission / approval / completion) |
| DQ-10 | Messaging | "Customizable replies" = edit template or free text | Critical | 2026-10-26 | 10-26 O11 | Erica | Open | Not discussed on 2026-10-29 |
| DQ-11 | Repeat visits | Twice-a-year limit: chronic refills, acute repeats or both; 3rd-attempt message; reset rule | Important | 2026-10-26 | 10-26 O2, #13 | Erica | Answered | 2026-10-29 — Bridge refills (HTN, HLD, hypothyroidism) for new patients with a previous doctor, up to 2×/year; acute has no refills. 3rd-attempt message / reset rule still unspecified |
| DQ-12 | Pricing | Refill visit price $39.99 vs $49.99 | Important | 2026-10-27 | #6, PRD §12 | Erica | Open | |
| DQ-13 | Scope | Two-condition visits: launch or later; price; allowed pairs; partial approval charge | Important | 2026-08-26 | 10-26 O7, O8, A20 | Erica / Rushabh (feasibility) | Open | Not reported on 2026-10-29 |
| DQ-14 | Roles | Who is "staff"; own login; permissions; audit of card entry | Important | 2026-10-28 | 10-26 KD 14 | Erica | Partly answered | 2026-10-29 — One physician user (Erica), no other users now, no roles & permissions this version. Open: who enters cards as "staff" |
| DQ-15 | Operations | Coverage when Erica is away; review promise 2 h vs 24 h; SLA breach handling | Important | 2026-10-28 | PRD §12, O10 | Erica | Open | 2026-10-29 — design shows "review hours" (example 7 AM–1 AM); not confirmed |
| DQ-16 | Clarification | Outcome after 72-h clarification expiry (visit, card, reminders) | Important | 2026-10-28 | — | Erica | Open | |
| DQ-17 | Payment | Refund policy (who, full/partial, window, reasons) | Important | 2026-10-28 | A14, O12, X13 | Erica | Partly answered | 2026-10-29 — Rare cases (no alternative Rx / no pharmacy nearby); one-click provider refund; Erica to define. Conflicts with "refunds for dissatisfied patients" (2026-08-26) |
| DQ-18 | Clinical | Updated condition sheet; classify CIF "Soft flag"/"Soft redirect" | Important | 2026-10-26 | A23, #3 | Erica | Open | 2026-10-29 — Data is real production content; Erica updating "this weekend" |
| DQ-19 | Clinical | Launch condition list (44–52); ED and Work Note without CIF | Important | 2026-10-27 | #4 | Erica | Open | |
| DQ-20 | Clinical | Remove lorazepam (Flight Anxiety) — controlled substance | Important | 2026-10-27 | #8 | Erica | Open | |
| DQ-21 | Clinical | Pregnancy: grey out vs stop/refer; which conditions relaxed | Important | 2026-10-26 | #12, A23 | Erica | Open | |
| DQ-22 | Content | New name for the refill section | Important | 2026-10-26 | A19 | Erica | Open | 2026-10-29 — "still trying to fix the nomenclature" |
| DQ-23 | Reporting | Daily/monthly reports wanted | Nice-to-have | 2026-10-28 | KD 26 | Erica | Open | |
| DQ-24 | NFR | Languages and accessibility | Nice-to-have | 2026-10-28 | — | Erica | Open | |
| DQ-25 | NFR | Device/browser mix; physician review on phone | Nice-to-have | 2026-10-28 | — | Erica | Open | |
| DQ-26 | Data | Retention period; account deletion | Nice-to-have | 2026-10-28 | — | Erica | Open | 2026-10-29 — portal access never revoked; deletion still open |
| DQ-27 | Integrations | Vendor accounts (payment, eRx, SMS, email); BAAs | Nice-to-have | 2026-08-26 | PRD §12 | Erica / Pranali | Partly answered | 2026-10-29 — Twilio (SMS), AWS SES (email), ScriptSure (eRx), Stripe (pending). Open: accounts, BAAs |
| DQ-28 | Legal | LLC vs PLLC; terms/privacy/PA-policy text owner; attorney review | Nice-to-have | 2026-10-27 | PRD §12, A6 | Erica | Partly answered | 2026-10-29 — Consent forms with Erica's lawyers; placeholders until delivered |
| DQ-29 | Repeat visits | Follow-up questions for returning acute patients | Nice-to-have | 2026-08-26 | 10-26 O6, A29 | Erica | Open | |
| DQ-30 | Referral | "Nearby urgent cares" radius and data source | Nice-to-have | 2026-10-28 | O7 | Erica | Partly answered | 2026-10-29 — Primary care + ≥ 2 urgent cares at current device location. Open: radius, data source |
| DQ-31 | Payment | Is Stripe acceptable for telemedicine, or which alternative? | Critical | 2026-10-29 | A2, O1 | Pranali (Thinkitive) | Open | |
| DQ-32 | eRx | ScriptSure fit: approve → transmit flow, transmission failure, pharmacy directory, fill/delivery status | Critical | 2026-10-29 | A1 | Pranali (Thinkitive) / Erica | Open | |
| DQ-33 | Visit flow | Final order of ID, card capture (saved, not charged), address, and charge at approval | Critical | 2026-10-29 | O3, X1 | Erica / Shubham | Open | |
| DQ-34 | Config | Hard-stop / red-flag logic: configurable in portal (10-29 design) vs code change (10-26) | Critical | 2026-10-29 | A12, O9, X8 | Pranali / Rushabh (internal) | Open | |
| DQ-35 | Eligibility | Age re-ask "unless under 18 when they started" vs under-18 hard stop with no data stored | Important | 2026-10-29 | O4, X14 | Erica | Open | |
| DQ-36 | Security | 2FA mandatory — method (SMS/email/app) for patients and provider; client agreement | Important | 2026-10-29 | A9, O5 | Erica / Thinkitive | Open | |
| DQ-37 | Work notes | Add-on price; standalone price; 3-day backdate vs 5-day window; school notes for under-18 students; note template | Important | 2026-10-29 | A8, O6, X15 | Erica | Open | |
| DQ-38 | Location | Fallback when location permission is denied; ZIP vs "area code" search; geolocation provider | Important | 2026-10-29 | O7 | Erica / Thinkitive | Open | |
| DQ-39 | Pharmacy | Stock-out / rejection workflow: fax intake into the chart, matching, patient notification | Important | 2026-10-29 | A15, O8 | Erica | Open | |
| DQ-40 | Messaging | Disclaimer wording on the message lock; who writes it | Important | 2026-10-29 | A4 | Erica | Open | |
| DQ-41 | Operations | Actual review hours; what patients see outside them; weekends | Important | 2026-10-29 | O10 | Erica | Open | |
| DQ-42 | Payment | Card declined at approval: patient notice, retry window, visit status, re-approval | Critical | 2026-10-29 | DQ-03 | Erica | Open | |
| DQ-43 | Data | Which address before payment (home / current / mail-order delivery); validation; unserved state | Important | 2026-10-29 | A3 | Erica | Open | |
| DQ-44 | Accounts | Email invite not received / expired; resend; wrong email | Important | 2026-10-29 | — | Erica / Shubham | Open | |
| DQ-45 | Consent | List of consent forms; re-consent when forms change; text-message opt-in wording | Nice-to-have | 2026-10-29 | A6, O11 | Erica | Open | |
| DQ-46 | Approvals | Partial approval (medication edited): patient re-consent before charge? | Important | 2026-10-29 | — | Erica | Open | |
| DQ-47 | Config | Questionnaire/medication edits: which version applies to in-flight visits | Nice-to-have | 2026-10-29 | — | Erica / Thinkitive | Open | |
| DQ-48 | Visit flow | Return visit: reuse saved card and on-file data without re-consent? | Nice-to-have | 2026-10-29 | — | Erica | Open | |

## Answered

| ID | Topic | Question | Raised | Answered (date — answer) |
|---|---|---|---|---|
| DQ-A1 | Scope | Is refill in Phase 1? | 2026-08-26 ("no refills") | 2026-10-26 — Yes, acute + refill are Phase 1 |
| DQ-A2 | Eligibility | Where are hard stops checked? | PRD / Dev Spec | 2026-10-26 — Website, before account creation; state = current location |
| DQ-A3 | Eligibility | Sex stop location | 2026-08-26 | 2026-10-26 — Website, for UTI, yeast, BV, ED |
| DQ-A4 | Data | Store under-18 / hard-stopped visitor data? | 2026-10-26 | 2026-10-26 — No, nothing stored |
| DQ-A5 | Tech | Backend stack | Dev Spec §8.4 | 2026-10-26 — Java + Spring Boot |
| DQ-A6 | Payment | Can staff enter card details? | 2026-10-26 | 2026-10-26 — Yes, from provider portal |
| DQ-A7 | Payment | Charge at submit or on approval? | 2025-08-28 (pay at submit) | 2026-08-26 — Charge only on approval; 2026-10-29 — Rx sent only after payment succeeds |
| DQ-A8 | Red flags | Stop mid-questionnaire or refer at end? | 2025-08-28 | 2026-08-22 — Refer at end, silently |
| DQ-A9 | Roles | Multiple providers / RBAC needed? | 2026-08-26 | 2026-08-26 — Not now (solo); 2026-10-29 — one physician user, no roles & permissions this version |
| DQ-A10 | Notifications | SMS only, or email too? | 2025-08-28 ("email or text") | 2026-10-29 — Both; Twilio (SMS) + AWS SES (email); patient chooses text/email in settings |
| DQ-A11 | Data | Home address at account creation? | 2026-10-26 | 2026-10-29 — No; collected before payment, after visit verification |
| DQ-A12 | Portal | Revoke portal access after a visit? | 2026-10-29 | 2026-10-29 — No; portal is the patient's chart, new visits start from it |
| DQ-A13 | Eligibility | Repeat hard stops on return visits? | 2026-10-29 | 2026-10-29 — State only; sex and age not repeated (see DQ-35) |
| DQ-A14 | Work notes | Proof required? | 2026-10-29 | 2026-10-29 — No proof of illness; identity and age still verified |
| DQ-A15 | Clinical | Is the client's condition data real or sample? | 2026-10-29 | 2026-10-29 — Real production content |
| DQ-A16 | Pharmacy | Filter the pharmacy list? Source? | 2026-10-29 | 2026-10-29 — No filter; map lookup at current location; option to search another area |
| DQ-A17 | Consent | Where are consents captured? | 2026-10-29 | 2026-10-29 — Checkboxes with form links before payment |
