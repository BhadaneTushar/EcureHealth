# Builds changes.json + proposed-changes.md from the 20 Answered open questions, against before.json.
import json

L = json.load(open('flat.json', encoding='utf8'))
by = {v['storyId']: (tab, row, v) for tab, row, v in L}
SRC = 'Ecura Health Open Questions (2-Nov-2026) '

# id, questions, new story (or None), [(old note fragment, new fragment)], new status (or None)
E = [
 ('EPIC-AUTH-US-015', 'Q52', 'As an eligible Visitor, I should be able to create my patient account with my date of birth, so that I can continue my visit in the Patient Portal.',
  [('Replaces EPIC-FUL-US-008 and reverses the 29-Oct move. To confirm', 'Home address removed: it is taken later, see EPIC-FUL-US-008 (29-Oct call)')], None),
 ('EPIC-FUL-US-008', 'Q52', None,
  [('Moved out of account creation.', 'Confirmed on the 29-Oct call: taken after the visit is verified and before payment, not at account creation.')], None),
 ('EPIC-FUL-US-001', 'Q52', 'As a Patient, I should be able to see a list and map of pharmacies near my current location and search by name, ZIP or address, so that I can use the pharmacy I want.',
  [('Name and address search restored. To confirm', 'Name and address search restored. Uses current location because home address is not yet collected; patient can search another area')], None),
 ('EPIC-MSG-US-007', 'Q53', 'As a Patient, I should be able to send a message about a visit once I have submitted my questionnaire and payment, including while it is under review, and for up to one week, by choosing a topic and reason, such as a records request, with an optional short detail, and be told when the window has closed and to see someone in person if I still need help, so that I get the right help quickly.',
  [('Removes messaging while under review; opens on approval. To confirm', 'Opens on submission, including during review (29-Oct call). Whether the week is counted from approval is not confirmed')], None),
 ('EPIC-MED-US-002', 'Q25', "As a Patient, I should be able to choose one medication option, including its form, or a combination where the condition's CIF allows it, from my condition's curated list, or let the Physician choose, so that my preference is known.",
  [('Replaces per-condition selection rules. Conflicts with the CIF combination rule. To confirm', 'One option by default; combination only where the CIF marks the question Multi-select. SRS US-4.4 needs updating')], None),
 ('EPIC-ERX-US-003', 'Q15', "As a Physician, I should be able to change the patient's selected medication, dosage or treatment duration during review without their confirmation, or request clarification first when the change differs materially from their preference or needs further consent, so that I keep final clinical authority without delaying the visit.",
  [('Closes the consent part of DP 18;', 'Closes the consent part of DP 18. Dose is editable (written answer overrides the 18-Aug "standard guideline" comment);')], None),
 ('EPIC-DEC-US-009', 'Q21', 'As a Physician, I should be able to approve a visit in one action, with the card charged first and the prescription sent once the charge succeeds, so that straightforward cases close quickly.',
  [], 'Modified'),
 ('EPIC-PAY-US-010', 'Q22', 'As a Patient, I should be able to be told when my payment fails and update my card, with my prescription held until the charge succeeds, so that I can complete my visit.',
  [('SRS Open Issue 3: one retry, then ask the patient to update the card', 'Prescription cannot go out on a failed charge (29-Oct call). One retry is an SRS assumption')], None),
 ('EPIC-REF-US-003', 'Q5', 'As a Patient, I should be able to see a standard In-Person Care Recommendation immediately after I submit a questionnaire my answers flag red, with the recommended level of care, advice to see my primary care physician and at least two urgent cares near my current location, without naming the answer that caused it or asking for ID, pharmacy or payment, so that I know where to go and am not charged.',
  [('"At least two urgent cares" dropped; ', ''), ('Urgent-care search and primary care physician are not in the client field list; kept until DP 57 is answered', 'Primary care and at least two nearby urgent cares confirmed on the 29-Oct call; location is current device location, not home address')], None),
 ('EPIC-INT-US-006', 'Q5', 'As a Patient, I should be able to see pharmacies from the e-prescribing network on a map and urgent-care centres near my current location, so that I can choose where to go.',
  [('Urgent-care search depends on DP 57', 'Urgent-care list confirmed on the 29-Oct call; maps vendor still open')], None),
 # notes only
 ('EPIC-PAY-US-005', 'Q21, Q22', None, [('SRS Open Issue 3: hold or send on failed charge', 'Failed charge: prescription held (29-Oct call)')], None),
 ('EPIC-PAY-US-002', 'Q2', None, [('Partial refund rules open (DP 53)', 'No partial refund')], None),
 ('EPIC-MSG-US-005', 'Q11', None, [('Channel SMS vs portal open (Q9)', 'Email and SMS with no clinical detail; patient replies in the portal')], None),
 ('EPIC-NOTIF-US-005', 'Q20', None, [('Details assumed to sit in the portal, with SMS and email carrying no PHI (DP 59)', 'SMS says log in only; email follows template B2, which names condition, medication and pharmacy; dosing and precautions are in the portal')], None),
 ('EPIC-DEC-US-011', 'Q36', None, [('Rejection SMS wording open (O4)', 'SMS wording from the dashboard prototype: "Your Ecura Health visit has been reviewed. We were unable to approve your request at this time. Please log in to your portal for details and next steps."')], None),
 ('EPIC-CDS-US-004', 'Q15, Q16', None, [('Sources say the dose is the standard guideline for every patient; weight-based options are discrete medication choices (DP 17)', 'Weight-based dosing kept where the CIF sets it, e.g. Influenza Exposure: Xofluza 40 mg or 80 mg by weight. Doses are editable'), ('; value still open (DP 17)', '')], None),
 ('EPIC-ERX-US-010', 'Q66', None, [('Vendor cancel support, charge and chart note handling open (DP 56)', 'Correction is recorded as a chart addendum. Vendor cancel support and any second charge still open (DP 56)')], None),
 ('EPIC-INTAKE-US-009', 'Q45', None, [('SRS Open Issue 13: in scope. To confirm', 'Phase 1 confirmed on the 29-Oct call; no proof of illness document, identity still required')], None),
 ('EPIC-DEC-US-019', 'Q45', None, [('SRS Open Issue 13: in Phase 1 scope, note PDF allowed', 'Phase 1 confirmed on the 29-Oct call; backdating now up to 3 days, so the design needs updating')], None),
 ('EPIC-MED-US-007', 'Q46', None, [('SRS Open Issue 14: optional extras in the treatment step.', 'Optional extras in the treatment step, confirmed by the 23-Aug call.')], None),
]

changes, md = [], ['# User story updates from the 20 Answered open questions', '', 'Sheet: Deviation_Telemedicine Feature list -Erica. Draft; nothing written.', '']
for sid, q, story, notes, status in E:
    tab, row, v = by[sid]
    n = v.get('notes') or ''
    for old, new in notes:
        assert old in n, (sid, old, n)
        n = n.replace(old, new)
    if sid == 'EPIC-DEC-US-009':
        n = (n + '; ' if n else '') + 'Charge runs first; prescription goes out only if it succeeds (29-Oct call)'
    src = (v.get('sourceRef') or '')
    s = {'notes': n, 'sourceRef': f"{src}; {SRC}{q}" if src else SRC + q}
    if story: s['userStory'] = story
    if status: s['status'] = status
    expect = {'status': v['status'], 'userStory': v['userStory']}
    changes.append({'op': 'modify', 'tab': tab, 'match': {'storyId': sid}, 'expect': expect, 'set': s})
    md += [f"## {sid} ({tab}, row {row}) - {q}"]
    if story: md += [f"- Story was: {v['userStory']}", f"- Story now: {story}"]
    else: md += ['- Story: unchanged']
    if status: md += [f"- Status: {v['status']} -> {status}"]
    md += [f"- Notes now: {n}", '']
json.dump({'changes': changes}, open('changes.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
open('proposed-changes.md', 'w', encoding='utf8').write('\n'.join(md))
print(len(changes), 'changes;', sum('userStory' in c['set'] for c in changes), 'story rewrites')
