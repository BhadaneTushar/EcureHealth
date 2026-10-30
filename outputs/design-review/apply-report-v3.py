p = 'DESIGN-COMPLIANCE-REPORT.md'
s = open(p, encoding='utf-8').read()
def sub(old, new):
    global s
    assert old in s, old[:60]
    s = s.replace(old, new, 1)

sub('**Date:** 29-Oct-2026 · **Design:** https://erica-khaki.vercel.app (updated build, re-captured 29-Oct-2026)',
    '**Date:** 30-Oct-2026 · **Design:** https://erica-khaki.vercel.app (latest build, re-captured 30-Oct-2026). Screens covered: Landing, All Conditions (`/conditions`), Patient Portal (`/portal?demo=patient`), Provider Portal (`/physician`, `/admin`)')

v3 = '''## 1. Latest build check (30-Oct-2026)

The latest build was compared with the 29-Oct build: all 84 captured routes, 49 condition pages, 15 extra states, 10 demo-portal pages, a new-patient UTI walk-through and the app's shipped code.

**Result: no findings were fixed.** The condition catalogue and intake data module are byte-identical to the 29-Oct build, and the messaging/rejection and portal chunks are also identical. Page differences were dates, times and review-hours text, apart from the items below.

| Area | Change | Effect on findings |
|---|---|---|
| Physician case actions | The "More actions" menu is gone. Approve, Edit Rx, Request Clarification, Refer — In-Person, Escalate / Flag and Reject are now all visible, and still need the acknowledgment first | No requirement affected |
| New-patient "Pay" screen | New "Treatment approved · Pay $39.99" screen, reached through the "Preview after approval" button. The patient's click charges the card and sends the prescription | **New finding BA-058 (High, Fail).** It conflicts with charge-on-approval and with the physician flow, which charges automatically |
| First-visit portal gate | Not new, but missed earlier: "Your portal opens once your provider reviews your visit." | **New finding BA-059 (Medium, Needs Clarification)** against KD15 |
| Re-authentication | The case history logs "Re-authenticated before signing", yet no such step exists | Extra evidence for SPEC-001 |

**Headline findings retested on this build, all still open:**
- **Live:** approve is enabled on restricted-state case EH-Q-1030 and unverified-ID case EH-Q-1023; the reject dialog's internal note is empty and it has no patient message field.
- **In the shipped code:** "pregnancy status" is missing from the acknowledgment; "Rules cannot assess" is absent; "Change my answer" and "Pay for your visit" remain; the rejection library is UTI only; the charge-after-pharmacy text, 3-day Work Note backdating and generic skeleton remain; no Ledger, Analytics, Privacy or Terms routes; no SMS consent in the intake; the messaging hard stops for heavy rectal bleeding and tarry stools are absent.

Findings that weren't individually retested are carried forward because the data or code behind them is unchanged. The new-patient walk-through stopped before Submit, as in earlier rounds.

## 1a. Changes in the 29-Oct update
'''
sub('## 1. What changed in the updated design\n', v3)
sub('| 57 | 28 | 17 | 1 | 11 |', '| 59 | 29 | 18 | 1 | 11 |')
sub('| **609** | **310** | **181** | **8** | **110** |', '| **611** | **311** | **182** | **8** | **110** |')
sub('| Rows | **75** | **91** | **184** | **141** |', '| Rows | **75** | **92** | **185** | **141** |')
sub('1. **Refill price is $39.99; the Requirements Summary says $49.99.** The change came in today\'s update (GOV-008).',
    '1. **Refill price is $39.99; the Requirements Summary says $49.99.** The change came in the 29-Oct update (GOV-008).')
sub('2. **"Pay for your visit" reads as a charge at submit** (GOV-016, BA-024).',
    '2. **"Pay for your visit" reads as a charge at submit** (GOV-016, BA-024). **A new post-approval "Pay $39.99" screen** makes the charge and prescription depend on a patient click (BA-058).')
sub('3. **Order of charge and e-prescription** (PRP-033; Dev Spec §6.2; O9).',
    '3. **Order of charge and e-prescription, and whether the patient ever clicks Pay after approval** (PRP-033, BA-058; Dev Spec §6.2; O9). Also first-visit portal access during review (BA-059, KD15).')
sub('findings reflect the 29-Oct-2026 build.', 'findings reflect the 30-Oct-2026 build.')
sub('- Previous build: `v1/`', '- Previous builds: `v1/`, `v2/` (29-Oct evidence; paths such as `capture-v2-physician/` in the findings files now sit under `v2/`)\n- Latest retest: `capture-v3-physician/`, `bundle3/`, `retest-v3.js`, `retest-strings.js`')
open(p, 'w', encoding='utf-8').write(s)
