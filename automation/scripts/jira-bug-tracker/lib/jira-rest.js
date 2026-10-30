'use strict';
/**
 * jira-rest.js — Tracker's approved REST fallback (used only after the Jira MCP failed twice).
 * READ-ONLY: every request is an HTTP GET to a search endpoint; there is no code path that sends
 * POST/PUT/PATCH/DELETE. Credentials come from JIRA_URL / JIRA_EMAIL / JIRA_API_TOKEN in .env and
 * are never logged or written to any output.
 *
 * Endpoint: Jira Cloud `GET /rest/api/3/search/jql` (nextPageToken paging). If the instance answers
 * 404/410 on the first page (Server/Data Center), it falls back to `GET /rest/api/2/search` (startAt
 * paging). Pagination is complete only when Jira says the last page was reached (isLast / total).
 */

const PROJECT_KEY_RE = /^[A-Z][A-Z0-9_]{0,49}$/;
const PAGE_SIZE = 100;

function buildJql(projectKey) {
  if (!PROJECT_KEY_RE.test(projectKey || '')) {
    const e = new Error(
      `Invalid project key "${projectKey}" — expected an upper-case Jira key such as PROJ`
    );
    e.code = 'INVALID_KEY';
    throw e;
  }
  return `issuetype = Bug AND project = ${projectKey} ORDER BY priority ASC, created DESC`;
}

function fieldList(cfg = {}) {
  const f = [
    'summary',
    'status',
    'priority',
    'assignee',
    'created',
    'updated',
    'resolutiondate',
    'issuetype',
    // release-note contract (snapshot schema tracker-snapshot/2) — read-only detail fields
    'resolution',
    'labels',
    'components',
    'issuelinks',
    'description',
  ];
  if (cfg.releaseField && !f.includes(cfg.releaseField)) f.push(cfg.releaseField);
  if (cfg.severityField && !f.includes(cfg.severityField)) f.push(cfg.severityField);
  return f;
}

// Request paths — also printed by `tracker.js plan` so the MCP path issues the identical query.
function searchPath({ jql, fields, changelog, nextPageToken, startAt, legacy }) {
  const q = new URLSearchParams({ jql, fields: fields.join(','), maxResults: String(PAGE_SIZE) });
  if (changelog) q.set('expand', 'changelog');
  if (legacy) {
    q.set('startAt', String(startAt || 0));
    return `/rest/api/2/search?${q}`;
  }
  if (nextPageToken) q.set('nextPageToken', nextPageToken);
  return `/rest/api/3/search/jql?${q}`;
}

function fail(code, message) {
  const e = new Error(message);
  e.code = code;
  return e;
}

async function getJson(fetchImpl, url, auth, sleep) {
  const opts = {
    method: 'GET',
    headers: { Authorization: `Basic ${auth}`, Accept: 'application/json' },
  };
  let res;
  try {
    res = await fetchImpl(url, opts);
  } catch {
    await sleep(2000); // one retry on a network error
    try {
      res = await fetchImpl(url, opts);
    } catch (e2) {
      throw fail('NETWORK', `Network error reaching Jira (after 1 retry): ${e2.message}`);
    }
  }
  if (res.status === 429 || res.status >= 500) {
    await sleep(2000); // one retry on throttling / server error
    res = await fetchImpl(url, opts);
  }
  if (res.status === 401 || res.status === 403) {
    throw fail(
      'AUTH',
      `Jira authentication/permission failed (${res.status}) — check JIRA_EMAIL / JIRA_API_TOKEN in .env`
    );
  }
  if (res.status === 400) {
    let body = {};
    try {
      body = await res.json();
    } catch {
      /* not JSON */
    }
    throw fail(
      'INVALID_QUERY',
      `Jira rejected the query (400): ${JSON.stringify(body.errorMessages || body)}`
    );
  }
  if (res.status === 404 || res.status === 410) return { notFound: true, status: res.status };
  if (!res.ok) throw fail('HTTP', `Jira API error ${res.status}`);
  return { data: await res.json() };
}

/**
 * Fetch every Bug of the project. Returns { issues, meta } where meta.complete is true only when the
 * last page was confirmed. Stops (complete=false) after maxPages so the governance call budget holds.
 */
async function fetchAllBugs({
  baseUrl,
  email,
  token,
  projectKey,
  cfg = {},
  changelog = false,
  maxPages = 10,
  fetchImpl = fetch,
  sleep = (ms) => new Promise((r) => setTimeout(r, ms)),
}) {
  if (!baseUrl || !email || !token)
    throw fail('CONFIG', 'Missing JIRA_URL, JIRA_EMAIL or JIRA_API_TOKEN in .env');
  const jql = buildJql(projectKey);
  const fields = fieldList(cfg);
  const auth = Buffer.from(`${email}:${token}`).toString('base64');
  const root = baseUrl.replace(/\/+$/, '');
  const issues = [];
  let legacy = false;
  let pages = 0;
  let nextPageToken = null;
  let expectedTotal = null;
  let complete = false;

  while (pages < maxPages) {
    const p = searchPath({ jql, fields, changelog, nextPageToken, startAt: issues.length, legacy });
    const r = await getJson(fetchImpl, root + p, auth, sleep);
    if (r.notFound) {
      if (pages === 0 && !legacy) {
        legacy = true;
        continue;
      }
      throw fail('HTTP', `Jira search endpoint returned ${r.status}`);
    }
    const d = r.data || {};
    const batch = Array.isArray(d.issues) ? d.issues : [];
    issues.push(...batch);
    pages++;
    if (legacy) {
      expectedTotal = Number.isInteger(d.total) ? d.total : null;
      if (expectedTotal === null)
        throw fail('HTTP', 'Legacy search response has no total — cannot verify pagination');
      if (issues.length >= expectedTotal || batch.length === 0) {
        complete = issues.length >= expectedTotal;
        break;
      }
    } else {
      if (d.isLast === true || !d.nextPageToken) {
        // per the API contract the last page has isLast=true / no nextPageToken; isLast=false without a token is inconsistent
        complete = d.isLast === true || (d.isLast === undefined && !d.nextPageToken);
        break;
      }
      nextPageToken = d.nextPageToken;
    }
  }
  const reason = complete
    ? null
    : pages >= maxPages
      ? `stopped at --max-pages ${maxPages} before the last page`
      : 'Jira did not confirm the last page';
  return {
    issues,
    meta: {
      source: 'rest',
      endpoint: legacy ? '/rest/api/2/search' : '/rest/api/3/search/jql',
      jql,
      projectKey,
      pages,
      expectedTotal,
      isLast: complete,
      complete,
      reason,
    },
  };
}

module.exports = { PAGE_SIZE, PROJECT_KEY_RE, buildJql, fieldList, searchPath, fetchAllBugs };
