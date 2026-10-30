import re
def sub(path, old, new):
    s = open(path, encoding='utf-8').read()
    assert s.count(old) >= 1, (path, old[:50])
    open(path, 'w', encoding='utf-8').write(s.replace(old, new, 1))

# New BA rows, placed directly after BA-057.
s = open('findings-BA.md', encoding='utf-8').read()
m = re.search(r'^\| BA-057 .*$', s, re.M)
rows = (
    '| BA-058 | PAY › new-patient "Treatment approved" screen (new 30-Oct) | PRD §6.6: "Card details are collected and saved but not charged"; '
    'Req Summary §6: "the charge executes only on physician approval"; Dev Spec §6.2 capture on approval | '
    '"Preview after approval" leads to "Treatment approved… Pay $39.99"; the patient\'s click sets the card charged and sends the prescription '
    '("Payment received. Your prescription is on its way."; `bundle3/3xl29o7q5vbua.js`). The physician Approve flow separately charges with no patient step ("charged after the pharmacy confirmed receipt"; `bundle3/2_pkf4l55_4ag.js`) | '
    'Two conflicting payment endings: this screen makes the charge and Rx release depend on a patient click, while the docs and the physician flow charge on approval | High | Fail | Remove the Pay click and show a confirmation of the charge, or get Dr. Perez\'s written decision (see PRP-033, O9). Read from code; not driven live |\n'
    '| BA-059 | PORTAL › first-visit gate | KD15: "portal access starts at account creation, which happens right after the hard stops" | '
    '"Your portal opens once your provider reviews your visit."; a new patient sees only the waiting screen until a decision (`bundle3/1-ugrq3lo_n68.js`) | '
    'Portal is locked during first review; Messages, Visits and Account are not reachable (the same text is in the earlier build) | Medium | Needs Clarification | Confirm the intended first-visit access. Read from code; not driven live |\n'
)
s = s[:m.end() + 1] + rows + s[m.end() + 1:]
open('findings-BA.md', 'w', encoding='utf-8').write(s)

sub('findings-SPEC.md',
    '"Confirm & approve… Approve & transmit prescription" with no password/code step |',
    '"Confirm & approve… Approve & transmit prescription" with no password/code step; the case history still logs "Re-authenticated before signing" (`bundle3/2_pkf4l55_4ag.js`) |')
