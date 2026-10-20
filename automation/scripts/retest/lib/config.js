'use strict';
/**
 * config.js — validates automation/config/qa-retest-config.json for Gatekeeper's retest sweep.
 * Nothing is guessed: a missing or placeholder value is reported, never filled in. Secrets
 * (QA_PASSWORD, GOOGLE_CHAT_WEBHOOK_URL) are never returned — only "configured" / "missing".
 *
 * Mandatory (execution): JIRA_PROJECT_KEY, QA_ENV_URL, at least one complete repo mapping
 *   (FE_REPO_URL + FE_REPO_BRANCH and/or BE_REPO_URL + BE_REPO_BRANCH), and login credentials
 *   (QA_USERNAME + QA_PASSWORD in the config, or role credentials in automation/.env).
 * Optional (reporting / notification): GOOGLE_CHAT_WEBHOOK_URL.
 * Optional extensions (read when present, otherwise confirmed with the user in Phase 1):
 *   JIRA_JQL, READY_FOR_TESTING_STATUS, PASS_TRANSITION, FAIL_TRANSITION, QA_BUILD_INFO_URL.
 */
const fs = require('fs');

const CORE_KEYS = [
  'JIRA_PROJECT_KEY',
  'QA_ENV_URL',
  'QA_USERNAME',
  'QA_PASSWORD',
  'FE_REPO_BRANCH',
  'BE_REPO_BRANCH',
  'GOOGLE_CHAT_WEBHOOK_URL',
  'FE_REPO_URL',
  'BE_REPO_URL',
];
const EXTENSION_KEYS = [
  'JIRA_JQL',
  'READY_FOR_TESTING_STATUS',
  'PASS_TRANSITION',
  'FAIL_TRANSITION',
  'QA_BUILD_INFO_URL',
];
const SECRET_KEYS = new Set(['QA_PASSWORD', 'GOOGLE_CHAT_WEBHOOK_URL']);
const PROJECT_KEY_RE = /^[A-Z][A-Z0-9_]{0,49}$/;
const BRANCH_RE = /^(?!\/)(?!.*\.\.)(?!.*\/\/)[A-Za-z0-9._\/-]+(?<![\/.])$/;

function isPlaceholder(v) {
  if (v === undefined || v === null) return true;
  const s = String(v).trim();
  return (
    !s ||
    /^\[.*\]$/.test(s) ||
    /^<.*>$/.test(s) ||
    /^\{.*\}$/.test(s) ||
    /REPLACE_WITH|YOUR_|CHANGE_?ME|TODO|PLACEHOLDER|example\.(com|org)/i.test(s) ||
    /^(none|n\/a|-|\.\.\.)$/i.test(s)
  );
}

function isHttpUrl(v) {
  try {
    const u = new URL(v);
    return (u.protocol === 'https:' || u.protocol === 'http:') && !!u.hostname;
  } catch {
    return false;
  }
}

// Structural JQL check — catches obvious breakage (unbalanced quotes/parens, empty, trailing
// operator). Jira itself is the final authority: the agent still runs the query in Phase 2.
function jqlProblems(jql) {
  const out = [];
  const s = String(jql || '').trim();
  if (!s) return ['JQL is empty'];
  if ((s.match(/"/g) || []).length % 2) out.push('unbalanced double quotes');
  let depth = 0;
  for (const ch of s) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (depth < 0) break;
  }
  if (depth !== 0) out.push('unbalanced parentheses');
  if (/\b(AND|OR|NOT)\s*$/i.test(s) || /^\s*(AND|OR)\b/i.test(s))
    out.push('dangling AND/OR operator');
  if (/(=|!=|~)\s*(AND|OR|ORDER|$)/i.test(s)) out.push('operator without a value');
  return out;
}

function defaultJql(projectKey, status) {
  return `project = ${projectKey} AND issuetype = Bug AND status = "${status}"`;
}

/**
 * @param {object} raw parsed config JSON
 * @param {{envCredentials?: boolean}} ctx envCredentials = automation/.env holds role credentials
 * @returns {{ok:boolean, errors:string[], warnings:string[], needsConfirmation:string[], summary:object, values:object}}
 */
function validateConfig(raw, ctx = {}) {
  const errors = [];
  const warnings = [];
  const needsConfirmation = [];
  const cfg = raw && typeof raw === 'object' ? raw : {};
  const has = (k) => !isPlaceholder(cfg[k]);
  const val = (k) => (has(k) ? String(cfg[k]).trim() : null);

  for (const k of CORE_KEYS) {
    if (!(k in cfg)) warnings.push(`${k} is not present in the config file`);
  }

  const projectKey = val('JIRA_PROJECT_KEY');
  if (!projectKey) errors.push('JIRA_PROJECT_KEY is missing or a placeholder');
  else if (!PROJECT_KEY_RE.test(projectKey))
    errors.push(`JIRA_PROJECT_KEY "${projectKey}" is not a valid Jira key (expected e.g. PROJ)`);

  const qaUrl = val('QA_ENV_URL');
  if (!qaUrl) errors.push('QA_ENV_URL is missing or a placeholder');
  else if (!isHttpUrl(qaUrl)) errors.push('QA_ENV_URL is not a valid http(s) URL');

  const repos = {};
  for (const side of ['FE', 'BE']) {
    const url = val(`${side}_REPO_URL`);
    const branch = val(`${side}_REPO_BRANCH`);
    if (url && branch) {
      if (!BRANCH_RE.test(branch))
        errors.push(`${side}_REPO_BRANCH "${branch}" is not a valid branch name`);
      repos[side] = { url, branch };
    } else if (url || branch) {
      errors.push(
        `${side} repo mapping is incomplete — ${url ? `${side}_REPO_BRANCH` : `${side}_REPO_URL`} is missing (will not guess it)`
      );
    }
  }
  if (!repos.FE && !repos.BE && !errors.some((e) => /repo mapping/.test(e)))
    errors.push(
      'No repository mapping — set FE_REPO_URL + FE_REPO_BRANCH and/or BE_REPO_URL + BE_REPO_BRANCH'
    );

  const cfgCreds = has('QA_USERNAME') && has('QA_PASSWORD');
  if (has('QA_USERNAME') !== has('QA_PASSWORD'))
    errors.push(
      'QA credentials are incomplete in the config (username and password must both be set or both empty)'
    );
  else if (!cfgCreds && !ctx.envCredentials)
    errors.push(
      'No QA login credentials — set QA_USERNAME/QA_PASSWORD in the config or role credentials in automation/.env'
    );

  const webhook = val('GOOGLE_CHAT_WEBHOOK_URL');
  let notification = 'not configured (notifications will be skipped)';
  if (webhook) {
    if (isHttpUrl(webhook) && new URL(webhook).protocol === 'https:') notification = 'configured';
    else {
      notification = 'invalid (notifications will be skipped)';
      warnings.push(
        'GOOGLE_CHAT_WEBHOOK_URL is not a valid https URL — notifications will be skipped'
      );
    }
  }

  const rftStatus = val('READY_FOR_TESTING_STATUS');
  if (!rftStatus) needsConfirmation.push('READY_FOR_TESTING_STATUS (source status to fetch)');
  let jql = val('JIRA_JQL');
  let jqlSource = 'config';
  if (!jql && projectKey && rftStatus) {
    jql = defaultJql(projectKey, rftStatus);
    jqlSource = 'derived from JIRA_PROJECT_KEY + READY_FOR_TESTING_STATUS';
  }
  if (jql) {
    for (const p of jqlProblems(jql)) errors.push(`JQL: ${p}`);
  } else needsConfirmation.push('JIRA_JQL (or a confirmed Ready for Testing status to derive it)');

  const passTransition = val('PASS_TRANSITION');
  const failTransition = val('FAIL_TRANSITION');
  if (!passTransition)
    needsConfirmation.push('PASS_TRANSITION (Jira transition for a verified fix)');
  if (!failTransition)
    needsConfirmation.push('FAIL_TRANSITION (Jira transition to reopen a failed fix)');

  const buildInfoUrl = val('QA_BUILD_INFO_URL');
  if (
    buildInfoUrl &&
    !isHttpUrl(buildInfoUrl)
  )
    errors.push('QA_BUILD_INFO_URL is not a valid http(s) URL');
  if (!buildInfoUrl)
    warnings.push(
      'QA_BUILD_INFO_URL not set — deployment can only be proven with another deploy record (CI/CD, release notes) or user-confirmed evidence; otherwise tickets are UNKNOWN'
    );

  const summary = {
    'Jira project': projectKey || 'MISSING',
    'Ready for Testing status': rftStatus || 'NEEDS CONFIRMATION',
    JQL: jql ? `${jql} (${jqlSource})` : 'NEEDS CONFIRMATION',
    'Pass transition': passTransition || 'NEEDS CONFIRMATION',
    'Fail transition': failTransition || 'NEEDS CONFIRMATION',
    'QA environment': qaUrl || 'MISSING',
    'FE repo / branch': repos.FE ? `${repos.FE.url} @ ${repos.FE.branch}` : 'not mapped',
    'BE repo / branch': repos.BE ? `${repos.BE.url} @ ${repos.BE.branch}` : 'not mapped',
    'Deployment evidence source': buildInfoUrl
      ? 'QA build-info endpoint'
      : 'deploy record or user-confirmed evidence',
    Authentication: cfgCreds
      ? 'config credentials (configured)'
      : ctx.envCredentials
        ? 'automation/.env role credentials'
        : 'MISSING',
    'Google Chat': notification,
    'Evidence path': 'outputs/retest-agent/evidence/{TICKET_ID}/',
    'Report path': 'outputs/retest-agent/',
  };

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    needsConfirmation,
    summary,
    values: {
      projectKey,
      qaUrl,
      repos,
      jql,
      readyForTestingStatus: rftStatus,
      passTransition,
      failTransition,
      buildInfoUrl,
      notificationsEnabled: notification === 'configured',
    },
  };
}

function loadConfigFile(file) {
  if (!fs.existsSync(file)) {
    const e = new Error(`Config file not found: ${file}`);
    e.code = 'NO_CONFIG';
    throw e;
  }
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    const e = new Error(`Config file is not valid JSON: ${file} (${err.message})`);
    e.code = 'BAD_CONFIG';
    throw e;
  }
}

// Read-only presence check of role credentials in automation/.env — values are never returned.
function envHasCredentials(envText) {
  const keys = new Set(
    String(envText || '')
      .split(/\r?\n/)
      .map((l) => l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/))
      .filter((m) => m && !isPlaceholder(m[2].replace(/^["']|["']$/g, '')))
      .map((m) => m[1])
  );
  const pair = (u, p) => keys.has(u) && keys.has(p);
  if (
    pair('TEST_ADMIN_EMAIL', 'TEST_ADMIN_PASSWORD') ||
    pair('TEST_USER_EMAIL', 'TEST_USER_PASSWORD')
  )
    return true;
  return [...keys].some(
    (k) => /^ROLE_(.+)_EMAIL$/.test(k) && keys.has(k.replace(/_EMAIL$/, '_PASSWORD'))
  );
}

function secretValues(raw) {
  return [...SECRET_KEYS].map((k) => raw && raw[k]).filter((v) => v && !isPlaceholder(v));
}

module.exports = {
  CORE_KEYS,
  EXTENSION_KEYS,
  SECRET_KEYS,
  isPlaceholder,
  isHttpUrl,
  jqlProblems,
  validateConfig,
  loadConfigFile,
  envHasCredentials,
  secretValues,
};
