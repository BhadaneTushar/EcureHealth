# Screen check PD: Patient tabs 07 Structured Messaging, 08 Payment Processing, 09 Visit Management, 10 Communication & Notifications

Design captured fresh on 2026-11-06 from https://erica-khaki.vercel.app. The AC wins over the design; every conflict is logged as an OQ.

**Counts:** 6 updates · 7 adds (NEW-PD-01…07) · 13 OQs (OQ-PD-01…13) · 6 design-only items · 15 screens/dialogs checked.

## Screen-by-screen checklist

| Route / dialog | Elements checked | Covered by | Gap fixed | Conflict |
|---|---|---|---|---|
| /portal (home) | Latest-visit tracker; payment-failed banner with Try again; recent prescriptions, visits and messages; New visit; Message | TS-PORTAL-097, 099, 101, 102, 104 | — | OQ-PD-01 (status labels), OQ-PD-05, OQ-PD-12 |
| /portal/visits | Filters All / In progress / Treated / Not treated; search; list columns; drawer Details / Activity | TS-PORTAL-038–049, 010 | — | OQ-PD-01; filter and search fields remain the existing AC question |
| Visit drawer: in queue | "$39.99 only if approved", review-queue text, Change pharmacy, requested treatment | TS-PORTAL-005–009, 074, 030 | — | OQ-PD-06 |
| Visit drawer: payment failed → Try again → Add card | Saved cards with the failed card marked; Add card form (name, number, expiry, CVC); Proceed payment disabled until a card is chosen | TS-PAY-043 (updated), 044–049 | NEW-PD-03 (invalid card EP/BVA) | OQ-PD-05 |
| Visit drawer: charged → Request a refund | Two reasons, details box, Cancel, Submit disabled until a reason is chosen | TS-PAY-050–055 | NEW-PD-04 (Cancel) | — |
| Visit drawer: After-visit summary / Print or save as PDF | AVS content, print | TS-PORTAL-050–058 | — | — |
| Visit drawer: referred at intake | In-Person Care Recommendation, Download PDF | TS-REF-033–044 | NEW-PD-07 (level consistent in list, drawer and PDF) | OQ-PD-04 |
| /portal/prescriptions | All / Current / Past; search; preferred pharmacy panel; Rx status | TS-PORTAL-070–078, TS-PAY-040 (updated) | — | OQ-PD-05; search is the existing AC question |
| /portal/payments | Filters; search; View receipt; Download receipt; refunded and refund-declined receipts; work-note line item | TS-PAY-017–028, 056, 057 (updated), 023 (updated) | NEW-PD-02 (itemized receipt) | OQ-PD-02, OQ-PD-11 |
| /portal/messages | All / Waiting on reply / Answered with empty state; search | TS-MSG-024–027 | — | — |
| /portal/messages?new=1 | 5-step compose (Visit, Topic, Reason, Detail, Review); visit picker | TS-MSG-001–023 | NEW-PD-01 (picker excludes closed-window visits) | OQ-PD-08 |
| Thread → Reopen | 4 reasons, Continue disabled, Cancel, ESC- reference, holding reply | TS-MSG-033–036 (034 updated), 031 | — | OQ-PD-07, OQ-PD-08 |
| Clarification stepper | Question n of 3, choice answers plus Add a detail, Back / Next / Send reply, 72 h left / Reply by | TS-CLAR-005–019 | NEW-PD-05 (reply-by = request + 72 h), NEW-PD-06 (Back keeps answers) | OQ-PD-13 |
| /portal?new-visit=1 chooser | New visit / Work or school note with prices; note intro with General / Clinical format; condition list | TS-PORTAL-061 (updated) | — | OQ-PD-02, OQ-PD-03, OQ-PD-09 |
| /portal/account#notifications | Text and email update descriptions | TS-NOTIF-029–036 | — | OQ-PD-10 |

## Updates
- **TS-PAY-057:** the receipt now also shows refund-declined information (+ AC-EPIC-PAY-US-007.2).
- **TS-PAY-023:** checks both View receipt and Download receipt.
- **TS-PAY-043:** the modal content, the failed card marked, and Proceed payment disabled until a card is chosen.
- **TS-PAY-040:** the held prescription is checked on Home, the visit and Prescriptions.
- **TS-PORTAL-061:** steps use the visit-type chooser; the refill route is flagged.
- **TS-MSG-034:** Continue is disabled until a reason is chosen; Cancel leaves the thread unchanged; the label conflict is flagged.

## Open questions
OQ-PD-01 … OQ-PD-13. The full text is in PD.json, under `oq`.

## Design-only elements (no story)
- Sortable column headers on Visits and Payments.
- The "+ Note" badge on visits.
- The "How messages work" link.
- The statement number and auth code on receipts.
- The Rx reference number and preferred-pharmacy panel on Prescriptions.
- The "About pharmacy status" button.

## Not verified
- The Log out click timed out in the capture.
- The Notifications section's on/off switches were not recorded.
- The account Sign-in & security tab shows 2FA as "Optional", which conflicts with the 2026-11-03 decision that patient 2FA is mandatory. That tab is outside PD's scope (tab 02).
