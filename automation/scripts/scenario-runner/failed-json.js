// Build failed-scenarios.json from failed-scenarios.md (same run folder).
//   node failed-json.js <run-folder>
const fs = require('fs');
const path = require('path');

const dir = path.resolve(process.argv[2] || '.');
const md = fs.readFileSync(path.join(dir, 'failed-scenarios.md'), 'utf8');
const field = (block, name) => {
  const line = block.split('\n').find((l) => l.trim().startsWith(`- **${name}:**`));
  return line ? line.split(`**${name}:**`)[1].trim() : null;
};
const header = md.split('\n## #')[0];
const failed = md
  .split('\n## #')
  .slice(1)
  .map((block) => {
    const [first] = block.split('\n');
    const steps = block
      .split('\n')
      .filter((l) => /^\s+\d+\.\s/.test(l))
      .map((l) => l.trim().replace(/^\d+\.\s/, ''));
    return {
      id: first.match(/^(\S+)/)[1],
      title: first.replace(/^\S+\s+—\s+/, ''),
      moduleTypePriority: field(block, 'Module / Type / Priority'),
      userStory: field(block, 'User Story'),
      role: field(block, 'Role / account'),
      diagnosis: field(block, 'Diagnosis'),
      attempts: field(block, 'Attempts'),
      pageUrl: field(block, 'Page URL'),
      consoleErrors: field(block, 'Console errors'),
      failedRequests: field(block, 'Failed requests'),
      httpErrors: field(block, 'HTTP errors'),
      results: field(block, 'Results'),
      steps: steps.length ? steps : [field(block, 'Steps')].filter(Boolean),
      expected: field(block, 'Expected'),
      actual: field(block, 'Actual'),
      evidence: [...(field(block, 'Evidence') || '').matchAll(/`([^`]+)`/g)].map((m) => m[1]),
      related: field(block, 'Related'),
      note: field(block, 'Note'),
      jira: field(block, 'Jira'),
    };
  });
const out = {
  source: (header.match(/\*\*Source:\*\* (.+)/) || [])[1],
  totals: (header.match(/\*\*Run totals:\*\* (.+)/) || [])[1],
  failed,
};
fs.writeFileSync(path.join(dir, 'failed-scenarios.json'), JSON.stringify(out, null, 2));
console.log(`${failed.length} failures -> ${path.join(dir, 'failed-scenarios.json')}`);
failed.forEach((f) =>
  console.log(
    `#${f.id}: ${f.steps.length} steps, expected=${!!f.expected}, actual=${!!f.actual}, evidence=${f.evidence.length}`
  )
);
