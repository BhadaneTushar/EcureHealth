import csv, glob, re
from collections import Counter

SOURCES = {
    'GLOBAL': 'CIF Library', 'UTI': 'CIF Library', 'A': 'CIF Library', 'B': 'CIF Library', 'C': 'CIF Library',
    'D1': 'CIF Library', 'D2': 'CIF Library', 'GOV': 'Requirements Summary & governing docs', 'SPEC': 'EMR Dev Spec',
    'MSG': 'Messaging System Reference & templates', 'REJ': 'Rejection Response Library & Pharmacy Toolkit', 'PRI': 'Intake HTML prototypes',
    'PRP': 'Page HTML prototypes', 'BA': 'PRD, Visit Flow & MOMs',
}
COLS = ['ID', 'Reviewed against', 'Module / Screen', 'Condition', 'Check', 'Requirement', 'Design actual',
        'Discrepancy', 'Severity', 'Status', 'Recommendation / clarification']
SEV = ['Critical', 'High', 'Medium', 'Low']
STA = ['Fail', 'Needs Clarification', 'Not Verified', 'Pass']


def cells(line):
    return [c.strip() for c in re.split(r'(?<!\\)\|', line.strip()[1:-1])]


rows = []
for path in glob.glob('findings-*.md'):
    part = path[len('findings-'):-len('.md')]
    for line in open(path, encoding='utf-8'):
        if not re.match(r'^\| *[A-Z0-9-]+-\d+ *\|', line):
            continue
        c = cells(line)
        if len(c) == 10:
            r = c[:2] + [c[2], c[3]] + c[4:]
        elif len(c) == 8:
            r = c[:2] + ['', ''] + c[2:]
        else:
            raise SystemExit(f'{path}: {len(c)} columns: {c[0]}')
        r.insert(1, SOURCES[part])
        rows.append(r)


def key(r):
    sev = SEV.index(r[8]) if r[8] in SEV else len(SEV)
    return (STA.index(r[9]), sev, r[0])


rows.sort(key=key)
assert len({r[0] for r in rows}) == len(rows), 'duplicate IDs'

status = Counter(r[9] for r in rows)
sev = Counter(r[8] for r in rows if r[9] in ('Fail', 'Needs Clarification'))
print(len(rows), status, sev, Counter(r[8] for r in rows if r[9] in ('Pass', 'Not Verified')))

with open('ALL-FINDINGS.csv', 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f)
    w.writerow(COLS)
    w.writerows(rows)

with open('ALL-FINDINGS.md', 'w', encoding='utf-8') as f:
    f.write('# Ecura Health: All Design Compliance Findings\n\n')
    f.write('**Design build:** 30-Oct-2026 · https://erica-khaki.vercel.app\n\n')
    f.write(f'**Total:** {len(rows)} findings. ' + ', '.join(f'{status[s]} {s}' for s in STA) + '.\n\n')
    f.write('Sorted by status, then severity. Coverage, limitations and client questions are in `DESIGN-COMPLIANCE-REPORT.md`.\n')
    for s in STA:
        f.write(f'\n## {s} ({status[s]})\n\n')
        f.write('| ' + ' | '.join(COLS) + ' |\n|' + '---|' * len(COLS) + '\n')
        for r in rows:
            if r[9] == s:
                f.write('| ' + ' | '.join(r) + ' |\n')
