// Preload (node -r): registers the "Acceptance Criteria" header in gsheet.js ALIASES without editing the shared script.
const Module = require('module');
const orig = Module.prototype._compile;
Module.prototype._compile = function (src, file) {
  if (file.endsWith('gsheet.js')) {
    const out = src.replace("  notes: ['notes or change rationale'", "  acceptanceCriteria: ['acceptance criteria'],\n  notes: ['notes or change rationale'");
    if (out === src) throw new Error('ac-alias: ALIASES anchor not found in gsheet.js');
    src = out;
  }
  return orig.call(this, src, file);
};
