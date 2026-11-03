// Builds changes.json for the approved work/school note updates from baseline.json (expect = current cells).
const fs = require('fs');
const b = JSON.parse(fs.readFileSync(__dirname + '/baseline.json', 'utf8'));
const find = (id) => { for (const t of b.tabs) for (const r of t.rows || []) if (r.values && r.values.storyId === id) return { row: r.values, tab: t.name }; throw Error(id); };
const SRC = 'Ecura-Work-School-Note-Template-Fields.pdf; Ecura sample work and school notes, General and Clinical (2-Nov-2026)';
const spec = [
  { id: 'EPIC-INTAKE-US-009', from: 'through a separate $39.99 visit, so that I can document the absence.', to: 'through a separate $39.99 visit, choosing a general note with dates only or a clinical note that shows my condition and symptoms, so that I can document the absence while sharing only what my employer or school needs.', src: SRC,
    note: 'Note format per client template: Clinical adds condition, min. 2 symptoms and status Improving/Resolved; General omits them. Employer/school and supervisor optional, hidden when blank. Backdating up to 3 days applies to standalone notes too (Tushar, 3-Nov-2026, per MOM 29-Oct KD 14); prototype and design "No backdating" are out of date' },
  { id: 'EPIC-DEC-US-019', from: 'issue a signed, locked PDF note to the patient', to: 'issue a signed, locked PDF note built from the standard Ecura note template to the patient', src: 'Ecura-Work-School-Note-Template-Fields.pdf',
    note: 'For AC: template fields (Note ID, issued date = approval date, licence for the patient\'s state, NPI, signature image); disclosure, scope limitation and footer are fixed text' },
  { id: 'EPIC-USR-US-001', from: 'including NPI and credentials, so that prescriptions use my current credentials.', to: 'including NPI, credentials and the signature image used on notes, so that prescriptions and notes use my current credentials.', src: 'Ecura-Work-School-Note-Template-Fields.pdf ([Physician Signature Image])',
    note: 'Adds the signature image the note template needs. Design profile shows "Upload photo" only' },
];
const changes = spec.map((s) => {
  const { row, tab } = find(s.id);
  if (!row.userStory.includes(s.from)) throw Error(`${s.id}: text drifted`);
  return { op: 'modify', tab, match: { storyId: s.id }, expect: { userStory: row.userStory, sourceRef: row.sourceRef, notes: row.notes },
    set: { userStory: row.userStory.replace(s.from, s.to), sourceRef: `${row.sourceRef}; ${s.src}`, notes: `${row.notes}; ${s.note}` } };
});
fs.writeFileSync(__dirname + '/changes.json', JSON.stringify({ changes }, null, 1));
console.log(changes.map((c) => `${c.tab} ${c.match.storyId}`).join('\n'));
