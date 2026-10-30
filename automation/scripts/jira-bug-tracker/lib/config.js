'use strict';
/**
 * config.js — reads Tracker's settings from the "Jira / Project Management" section of
 * project-context.md. Placeholders such as "[PROJ]" count as unset. Nothing is guessed:
 * a status is mapped to a reporting category only when the project says so (explicit
 * "Bug Status Mapping", or one of the documented canonical names listed in "Bug Workflow").
 */
const fs = require('fs');

const CATEGORIES = ['open', 'in_progress', 'ready_for_testing', 'completed'];
const CATEGORY_LABEL = {
  open: 'Open',
  in_progress: 'In Progress',
  ready_for_testing: 'Ready for Testing',
  completed: 'Completed',
  unmapped: 'Unmapped',
};
// Documented default (knowledge file): applies only to statuses named in the Bug Workflow line.
const CANONICAL = {
  open: 'open',
  'to do': 'open',
  'in progress': 'in_progress',
  'ready for testing': 'ready_for_testing',
  done: 'completed',
};

function isPlaceholder(v) {
  return !v || /^\[.*\]$/.test(v.trim()) || /^(none|n\/a|-)$/i.test(v.trim());
}

function jiraSection(text) {
  const m = text.match(/^##\s+Jira\s*\/\s*Project Management\s*$([\s\S]*?)(?=^##\s|$(?![\s\S]))/im);
  return m ? m[1] : '';
}

function field(section, label) {
  const re = new RegExp(
    `^\\s*-\\s*\\*\\*${label.replace(/[()]/g, '\\$&')}\\*\\*\\s*:\\s*(.+)$`,
    'im'
  );
  const m = section.match(re);
  if (!m) return null;
  const v = m[1].trim();
  return isPlaceholder(v) ? null : v;
}

// "A=x · B=y" or "A=x, B=y"
function pairs(v) {
  const out = {};
  if (!v) return out;
  for (const part of v.split(/\s*[·,;]\s*/)) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 1).trim();
  }
  return out;
}

function parseContext(text) {
  const s = jiraSection(text || '');
  const workflow = field(s, 'Bug Workflow');
  const workflowStatuses = workflow ? workflow.split(/\s*(?:→|->)\s*/).filter(Boolean) : [];
  const explicit = pairs(field(s, 'Bug Status Mapping'));
  const statusMap = {};
  const problems = [];
  if (Object.keys(explicit).length) {
    for (const [status, cat] of Object.entries(explicit)) {
      if (CATEGORIES.includes(cat)) statusMap[status.toLowerCase()] = cat;
      else
        problems.push(
          `Bug Status Mapping: "${status}=${cat}" — category must be one of ${CATEGORIES.join(', ')}`
        );
    }
  } else {
    for (const st of workflowStatuses) {
      const cat = CANONICAL[st.toLowerCase()];
      if (cat) statusMap[st.toLowerCase()] = cat;
    }
  }
  const reopenedStatus = field(s, 'Bug Reopened Status');
  if (reopenedStatus && !statusMap[reopenedStatus.toLowerCase()])
    statusMap[reopenedStatus.toLowerCase()] = 'open';

  const sla = {};
  for (const [p, d] of Object.entries(pairs(field(s, 'Bug Age SLA (days)')))) {
    const n = Number(d);
    if (Number.isFinite(n) && n > 0) sla[p] = n;
    else problems.push(`Bug Age SLA (days): "${p}=${d}" is not a positive number`);
  }
  return {
    projectKey: field(s, 'Project Key'),
    workflowStatuses,
    statusMap,
    mappingSource: Object.keys(explicit).length
      ? 'Bug Status Mapping'
      : 'Bug Workflow (canonical names)',
    reopenedStatus,
    severityField: field(s, 'Bug Severity Field'),
    releaseField: field(s, 'Release Field') || 'fixVersions',
    timezone: field(s, 'Timezone'),
    sla,
    problems,
  };
}

function loadContext(file) {
  if (!file || !fs.existsSync(file)) return parseContext('');
  return parseContext(fs.readFileSync(file, 'utf8'));
}

module.exports = { CATEGORIES, CATEGORY_LABEL, parseContext, loadContext };
