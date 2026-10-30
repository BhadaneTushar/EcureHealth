# Feature MOM — Payment and Refunds

**Project:** Ecura Health — Asynchronous Telemedicine Platform
**Feature:** Payment and Refunds
**Sessions Covered:** 2026-08-18, 2026-08-23, 2026-09-04
**Last Updated:** 2026-10-27

---

## Feature Overview

Patients pay a flat $39.99 per visit (one condition) by card. Two earlier agreements changed on 2026-08-23: the fee does not include medication (patients pay the pharmacy; Ecura is cash-only, no insurance), and the card is charged only when the provider approves (rejected and referred patients are not charged). Refund management stays for dissatisfied patients after a charge. Stripe is the named payment provider. The 2026-10-26 session is not yet appended.

---

## Discussion Timeline

### 2026-08-18 — Pre-Discovery

**Participants:** Dr. Erica Perez, Anita, Thinkitive (speaker not named)

- `[00:07:35]` Credit card payment before submit.
- `[00:09:58]` Decline → "submit and refund"; patient told they have been refunded.
- `[00:10:32]` Per-visit charge "can be included with the medication" — Erica: "Exactly. Yes."
- **Decision:** Per-visit charge, may include medication.

---

### 2026-08-23 — Phase 1 Scoping

**Participants:** Dr. Erica Perez, Anita Kankate, Mojib Patel, Rishab, Ganesh

- `[00:06:20]` $39.99 per visit, one condition per visit; a second condition is a second paid visit.
- `[00:21:08]` "I want them to only be charged if I approve the visit"; card collected at submit, charged on approval.
- `[00:40:16]` Referral patients are not charged and do not reach the card step.
- `[00:41:04]` Anita restated: collect card before, charge on approval — Erica: "Yes."
- `[00:26:36]` Patients pay for their own medications at the pharmacy; cash only, no insurance.
- `[00:43:12]` Refund management included — for dissatisfied patients after the charge.
- `[00:43:44]` Transaction history; configurable price per service.
- `[00:47:20]` Stripe or Square.
- **Changed:** Fee excludes medication (Proposed); charge only on approval (Confirmed in meeting).

---

### 2026-09-04 — Feature List Walkthrough

**Participants:** Dr. Erica Perez, Anita, Ganesh

- `[00:00:58]` Provider approves, then patient pays.
- `[00:01:51]` Card payments via Stripe.

---

## Current Feature Status

| Aspect | Status | Last Updated |
|--------|--------|-------------|
| Requirements | In Progress (card-step position open) | 2026-09-04 |
| Design | Pending | 2026-09-04 |
| Development | Not Started | 2026-09-04 |
| Testing | Not Started | 2026-09-04 |

---

## Consolidated Decisions

| # | Decision | Session Date | Status |
|---|----------|-------------|--------|
| 1 | Per-visit charge may include medication | 2026-08-18 | Changed (2026-08-23 — fee excludes medication, Proposed) |
| 2 | Charge at submit; refund on decline | 2026-08-18 | Changed (2026-08-23) |
| 3 | Flat $39.99 per visit, one condition | 2026-08-23 | Confirmed |
| 4 | Card collected before approval, charged only on approval | 2026-08-23 | Confirmed |
| 5 | Refund management for post-charge refunds | 2026-08-23 | Confirmed |

---

## Consolidated Action Items

| # | Action Item | Owner | Deadline | Session | Status |
|---|-------------|-------|----------|---------|--------|
| 1 | Update user stories with charge-on-approval and refund management | Anita Kankate | — | 2026-08-23 | Open |

---

## Open Items / Unresolved

| # | Item | First Raised | Sessions Discussed | Notes |
|---|------|-------------|-------------------|-------|
| 1 | Card step position vs red-flag check | 2026-08-23 | 08-23 | Demo had card before submit; Erica said referral patients are not asked for a card |
| 2 | Fee excludes medication — confirm | 2026-08-23 | 08-23 | Change request, Proposed |
| 3 | Bundled price for multiple conditions | 2026-08-23 | 08-23 | See MOM-FEATURE-condition-catalogue.md |
| 4 | Feature list reads as "pay after approval" | 2026-09-04 | 09-04 | Conflicts with card-before-approval (08-23) |
| 5 | Cash-only scope | 2026-08-23 | 08-23 | Visit fee is cash (no insurance); medication may use insurance at the pharmacy |

---

## Change Request History

| # | Meeting Date @ Timestamp | Classification | Previous Behavior (Agreed On) | Requested Behavior | Evidence | Status | Linked Action / CR | MOM Link |
|---|--------------------------|----------------|-------------------------------|--------------------|----------|--------|--------------------|----------|
| 1 | 2026-08-18 @ 00:10:32 | New | — | Per-visit charge incl. medication; card payment; refund on decline | "it can be included with the medication as well, right?" — "Exactly. Yes." | Proposed — pending client confirmation / impact assessment | — | MOM-2026-08-18-pre-discovery.md (not yet published) |
| 2 | 2026-08-23 @ 00:26:36 | Modified | Fee may include medication (2026-08-18) | $39.99 covers the visit only; patient pays the pharmacy; cash only | "patients pay for their own medications… This is only cash" | Proposed — pending client confirmation / impact assessment | — | MOM-2026-08-23-phase1-scoping.md (not yet published) |
| 3 | 2026-08-23 @ 00:21:08 | Modified | Charged at submit; refund on decline (2026-08-18) | Card collected, charged only on approval; rejected / referred not charged | "I want them to only be charged if I approve the visit" | Confirmed in meeting [00:41:04] — impact not yet assessed | — | MOM-2026-08-23-phase1-scoping.md (not yet published) |
| 4 | 2026-08-23 @ 00:43:12 | Modified | Refund on decline (2026-08-18) | Refunds for dissatisfied patients after a charge | "we could add the refund aspect… after we charge them" | Confirmed in meeting [00:43:36] — impact not yet assessed | — | MOM-2026-08-23-phase1-scoping.md (not yet published) |
| 5 | 2026-09-04 @ 00:01:04 | Clarified | Card collected before approval, charged on approval (2026-08-23) | Feature list wording: patient pays after provider approval | "approve that and from there they can uh pay the payment" | — (Thinkitive wording, to reconcile) | — | MOM-2026-09-04-feature-list-costing.md (not yet published) |

---

*Generated by MOM Agent — Feature MOM | Last updated: 2026-10-27*
