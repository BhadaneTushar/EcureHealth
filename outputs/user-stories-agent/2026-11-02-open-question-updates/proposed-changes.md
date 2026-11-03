# User story updates from the 20 Answered open questions

Sheet: Deviation_Telemedicine Feature list -Erica. Draft; nothing written.

## EPIC-AUTH-US-015 (Patient Portal, row 29) - Q52
- Story was: As an eligible Visitor, I should be able to create my patient account with my date of birth and home address, so that I can continue my visit in the Patient Portal.
- Story now: As an eligible Visitor, I should be able to create my patient account with my date of birth, so that I can continue my visit in the Patient Portal.
- Notes now: Home address removed: it is taken later, see EPIC-FUL-US-008 (29-Oct call)

## EPIC-FUL-US-008 (Patient Portal, row 38) - Q52
- Story: unchanged
- Notes now: Confirmed on the 29-Oct call: taken after the visit is verified and before payment, not at account creation. Exact screen order is open (DP 3)

## EPIC-FUL-US-001 (Patient Portal, row 34) - Q52
- Story was: As a Patient, I should be able to see a list and map of pharmacies near my home address and search by name, ZIP or address, so that I can use the pharmacy I want.
- Story now: As a Patient, I should be able to see a list and map of pharmacies near my current location and search by name, ZIP or address, so that I can use the pharmacy I want.
- Notes now: Name and address search restored. Uses current location because home address is not yet collected; patient can search another area; Combined EPIC-FUL-US-002 (SRS US-5.3). Estimates added together; re-estimate

## EPIC-MSG-US-007 (Patient Portal, row 74) - Q53
- Story was: As a Patient, I should be able to send a message about a visit within its 7-day messaging window by choosing a topic and reason, such as a records request, with an optional short detail, and be told when the window has closed, so that I get the right help quickly.
- Story now: As a Patient, I should be able to send a message about a visit once I have submitted my questionnaire and payment, including while it is under review, and for up to one week, by choosing a topic and reason, such as a records request, with an optional short detail, and be told when the window has closed and to see someone in person if I still need help, so that I get the right help quickly.
- Notes now: Opens on submission, including during review (29-Oct call). Whether the week is counted from approval is not confirmed; Combined EPIC-MSG-US-013, EPIC-MSG-US-014 (SRS US-9.1).

## EPIC-MED-US-002 (Patient Portal, row 64) - Q25
- Story was: As a Patient, I should be able to choose exactly one medication option, including its form, from my condition's curated list, or let the Physician choose, so that my preference is known.
- Story now: As a Patient, I should be able to choose one medication option, including its form, or a combination where the condition's CIF allows it, from my condition's curated list, or let the Physician choose, so that my preference is known.
- Notes now: One option by default; combination only where the CIF marks the question Multi-select. SRS US-4.4 needs updating; Combined EPIC-MED-US-006 (SRS US-4.4).

## EPIC-ERX-US-003 (Provider Portal, row 58) - Q15
- Story was: As a Physician, I should be able to change the patient's selected medication during review without their confirmation, or request clarification first when the change differs materially from their preference or needs further consent, so that I keep final clinical authority without delaying the visit.
- Story now: As a Physician, I should be able to change the patient's selected medication, dosage or treatment duration during review without their confirmation, or request clarification first when the change differs materially from their preference or needs further consent, so that I keep final clinical authority without delaying the visit.
- Notes now: Rewritten to the story format (actual role + benefit); scope unchanged; Was same-class substitution when contraindicated. The patient's selection is a preference, not a guarantee. Closes the consent part of DP 18. Dose is editable (written answer overrides the 18-Aug "standard guideline" comment); off-list substitutes still open

## EPIC-DEC-US-009 (Provider Portal, row 36) - Q21
- Story was: As a Physician, I should be able to approve a visit and send its prescription in one action, so that straightforward cases close quickly.
- Story now: As a Physician, I should be able to approve a visit in one action, with the card charged first and the prescription sent once the charge succeeds, so that straightforward cases close quickly.
- Status: Retained -> Modified
- Notes now: Rewritten to the story format (actual role + benefit); scope unchanged. Design enables Approve with no checklist and with identity unverified (K12) — see EPIC-DEC-US-013; Charge runs first; prescription goes out only if it succeeds (29-Oct call)

## EPIC-PAY-US-010 (Patient Portal, row 84) - Q22
- Story was: As a Patient, I should be able to be told when my payment fails and update my card to complete my visit, so that my care is not blocked by a card problem.
- Story now: As a Patient, I should be able to be told when my payment fails and update my card, with my prescription held until the charge succeeds, so that I can complete my visit.
- Notes now: Prescription cannot go out on a failed charge (29-Oct call). One retry is an SRS assumption

## EPIC-REF-US-003 (Patient Portal, row 56) - Q5
- Story was: As a Patient, I should be able to see a standard In-Person Care Recommendation immediately after I submit a questionnaire my answers flag red, with the recommended level of care and without naming the answer that caused it or asking for ID, pharmacy or payment, so that I know where to go and am not charged.
- Story now: As a Patient, I should be able to see a standard In-Person Care Recommendation immediately after I submit a questionnaire my answers flag red, with the recommended level of care, advice to see my primary care physician and at least two urgent cares near my current location, without naming the answer that caused it or asking for ID, pharmacy or payment, so that I know where to go and am not charged.
- Notes now: Trigger is Submit questionnaire. One document for all conditions; only condition and level vary. Closes SRS Open Issue 1 and DP 6: instant, no Physician release. Primary care and at least two nearby urgent cares confirmed on the 29-Oct call; location is current device location, not home address

## EPIC-INT-US-006 (Third party Integrations, row 7) - Q5
- Story was: As a Patient, I should be able to see pharmacies from the e-prescribing network on a map and urgent-care centres by location or ZIP, so that I can choose where to go.
- Story now: As a Patient, I should be able to see pharmacies from the e-prescribing network on a map and urgent-care centres near my current location, so that I can choose where to go.
- Notes now: Urgent-care list confirmed on the 29-Oct call; maps vendor still open

## EPIC-PAY-US-005 (Patient Portal, row 80) - Q21, Q22
- Story: unchanged
- Notes now: Charged on approval, no hold. Failed charge: prescription held (29-Oct call)

## EPIC-PAY-US-002 (Provider Portal, row 96) - Q2
- Story: unchanged
- Notes now: Was dissatisfied patients; Generally the full $39.99. Never automatic. Declined and referred visits are never charged, so have nothing to refund. Role conflicts with SRS §1.4 and US-12.5 (DP 52). No partial refund

## EPIC-MSG-US-005 (Provider Portal, row 70) - Q11
- Story: unchanged
- Notes now: Split: automatic responses move to EPIC-MSG-US-011. Email and SMS with no clinical detail; patient replies in the portal; 72 h timer starts when the request is sent. Clarification rounds per visit still open (DP 19)

## EPIC-NOTIF-US-005 (Patient Portal, row 108) - Q20
- Story: unchanged
- Notes now: Client comment "Also notified if medication was changed" folded into the story; Citation fixed: the old transcript line was the Edit step, not the notice; SMS says log in only; email follows template B2, which names condition, medication and pharmacy; dosing and precautions are in the portal

## EPIC-DEC-US-011 (Provider Portal, row 38) - Q36
- Story: unchanged
- Notes now: Adds chart reason, Rejected queue, no charge. SMS wording from the dashboard prototype: "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Please log in to your portal for details and next steps."; Design: 11 reject reasons, multi-select, "No charge"; Rejected queue is now the Declined tab; Combined EPIC-DEC-US-001, EPIC-DEC-US-002, EPIC-DEC-US-003 (SRS US-11.9). Estimates added together; re-estimate

## EPIC-CDS-US-004 (Provider Portal, row 52) - Q15, Q16
- Story: unchanged
- Notes now: Weight-based dosing kept where the CIF sets it, e.g. Influenza Exposure: Xofluza 40 mg or 80 mg by weight. Doses are editable; Citation re-dated (was Transcript 2026-08-18); Status was TBD. Kept: no source validates removing it

## EPIC-ERX-US-010 (Provider Portal, row 65) - Q66
- Story: unchanged
- Notes now: Original prescription preserved; every change in the audit trail. Correction is recorded as a chart addendum. Vendor cancel support and any second charge still open (DP 56)

## EPIC-INTAKE-US-009 (Patient Portal, row 53) - Q45
- Story: unchanged
- Notes now: Illness, 2 or more symptoms, dates and format required; replaces "without proof of illness". Phase 1 confirmed on the 29-Oct call; no proof of illness document, identity still required

## EPIC-DEC-US-019 (Provider Portal, row 46) - Q45
- Story: unchanged
- Notes now: No physician UI in any prototype; no CIF (PRD §12.2-6); Design /visit/worknote shows limits (max 5 days, no backdating, 1/month, 3 per 6 months, 6/year); Phase 1 confirmed on the 29-Oct call; backdating now up to 3 days, so the design needs updating

## EPIC-MED-US-007 (Patient Portal, row 68) - Q46
- Story: unchanged
- Notes now: Optional extras in the treatment step, confirmed by the 23-Aug call. Replaces post-approval only
