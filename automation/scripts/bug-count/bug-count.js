#!/usr/bin/env node
'use strict';
/**
 * Open bug count → Google Chat. Read-only toward Jira.
 *
 *   node automation/scripts/bug-count/bug-count.js                      preview only
 *   node automation/scripts/bug-count/bug-count.js --send               post the message
 *   node automation/scripts/bug-count/bug-count.js --send --scheduled   timer: weekdays, once a day
 *
 * Exit codes: 0 ok or skipped · 1 settings missing · 2 Jira read failed · 3 Chat send failed.
 * Settings come from the root .env. The webhook URL and Jira token are never printed or stored.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const ZONE = 'Asia/Kolkata';
const PRIORITIES = ['Highest', 'High', 'Medium', 'Low', 'Lowest'];
const DOTS = { Highest: '🔴', High: '🟠', Medium: '🟡', Low: '🟢', Lowest: '🔵' };
const TIMEOUT_MS = 30000;

const rank = (p) => PRIORITIES.indexOf(p) + 1 || PRIORITIES.length + 1;
const priorityOf = (i) => i.fields.priority?.name || 'No priority';

function parts(now) {
  const f = new Intl.DateTimeFormat('en-GB', {
    timeZone: ZONE,
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  return Object.fromEntries(f.formatToParts(now).map((p) => [p.type, p.value]));
}

function tally(items, keyOf) {
  const counts = new Map();
  for (const i of items) counts.set(keyOf(i), (counts.get(keyOf(i)) || 0) + 1);
  return counts;
}

const byCount = (a, b) => b[1] - a[1] || a[0].localeCompare(b[0]);

const escapeHtml = (v) =>
  String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const unescapeHtml = (v) => v.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const assigneeOf = (i) => i.fields.assignee?.displayName || 'Unassigned';
const openJql = (project) =>
  `project = "${project}" AND issuetype = Bug AND statusCategory != Done AND status != "Not an Issue"`;
const paragraph = (text) => ({ textParagraph: { text } });

function buildCard({ issues, now, previousKeys, baseUrl, project = 'ECURA' }) {
  const d = parts(now);
  const reopen = issues.filter((i) => i.fields.status.name.toLowerCase() === 'reopen').length;
  const subtitle = `${issues.length} open · ${reopen} reopen · ${d.weekday}, ${d.day} ${d.month} ${d.year} · ${d.hour}:${d.minute} IST`;

  const sections = [];
  const people = tally(issues, assigneeOf);
  for (const [name, total] of [...people].sort(byCount)) {
    const mine = issues.filter((i) => assigneeOf(i) === name);
    const split = [...tally(mine, priorityOf)]
      .sort((a, b) => rank(a[0]) - rank(b[0]))
      .map(([p, n]) => `${DOTS[p] || '⚪'} ${escapeHtml(p)} ${n}`);
    sections.push({
      widgets: [paragraph(`<b>${escapeHtml(name)}</b> · ${total}<br>${split.join('   ')}`)],
    });
  }

  const footer = [];
  if (!issues.length) footer.push(paragraph('<b>0 open bugs</b>'));
  else {
    const statuses = [...tally(issues, (i) => i.fields.status.name)].sort(byCount);
    footer.push(paragraph(statuses.map(([s, n]) => `${escapeHtml(s)} ${n}`).join(' · ')));
  }
  if (previousKeys) {
    const current = new Set(issues.map((i) => i.key));
    const previous = new Set(previousKeys);
    const added = [...current].filter((k) => !previous.has(k)).length;
    const closed = [...previous].filter((k) => !current.has(k)).length;
    footer.push(paragraph(`Since last message: +${added} new, ${closed} closed`));
  }
  if (issues.length) {
    const button = (text, jql) => ({
      text,
      onClick: { openLink: { url: `${baseUrl}/issues/?jql=${encodeURIComponent(jql)}` } },
    });
    const buttons = [button('View open bugs', openJql(project))];
    if (issues.some((i) => rank(priorityOf(i)) <= 2)) {
      buttons.push(
        button('View High priority', `${openJql(project)} AND priority in (Highest, High)`)
      );
    }
    footer.push({ buttonList: { buttons } });
  }
  sections.push({ widgets: footer });

  return {
    cardsV2: [
      {
        cardId: 'bug-count',
        card: { header: { title: `${project} Bug Count`, subtitle }, sections },
      },
    ],
  };
}

// Plain-text rendering of the card, for the terminal preview.
function cardText(payload) {
  const { header, sections } = payload.cardsV2[0].card;
  const widget = (w) =>
    w.textParagraph
      ? unescapeHtml(w.textParagraph.text.replace(/<br>/g, '\n').replace(/<\/?b>/g, ''))
      : w.buttonList.buttons.map((x) => `[ ${x.text} ]`).join('  ');
  const blocks = sections.map((s) => s.widgets.map(widget).join('\n'));
  return [`${header.title}\n${header.subtitle}`, ...blocks].join('\n──────────\n');
}

async function fetchBugs({ env, project, fetchImpl }) {
  const auth = Buffer.from(`${env.JIRA_EMAIL}:${env.JIRA_API_TOKEN}`).toString('base64');
  const issues = [];
  let token;
  for (let page = 0; page < 50; page++) {
    const query = new URLSearchParams({
      jql: `${openJql(project)} ORDER BY key`,
      fields: 'assignee,priority,status',
      maxResults: '100',
      ...(token && { nextPageToken: token }),
    });
    const res = await fetchImpl(`${env.JIRA_BASE_URL}/rest/api/3/search/jql?${query}`, {
      headers: { Authorization: `Basic ${auth}`, Accept: 'application/json' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`Jira HTTP ${res.status}`);
    const body = await res.json();
    if (!Array.isArray(body.issues)) throw new Error('Jira response has no issue list');
    issues.push(...body.issues);
    if (body.isLast) return issues;
    token = body.nextPageToken;
    if (!token) break;
  }
  throw new Error('Jira results are incomplete');
}

async function withRetry(fn, delayMs) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === 3) throw err;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') return {};
    throw err; // a damaged state file must not silently allow a second post
  }
}

async function run({
  argv = [],
  env,
  now = new Date(),
  fetchImpl = globalThis.fetch,
  dir = path.join(ROOT, 'outputs', 'bug-count-agent'),
  log = console.log,
  retryDelayMs = 60000,
}) {
  const send = argv.includes('--send');
  const scheduled = argv.includes('--scheduled');
  const project = env.BUG_COUNT_PROJECT_KEY || 'ECURA';
  const hook = env.BUG_COUNT_CHAT_WEBHOOK_URL;
  const secrets = [hook, env.JIRA_API_TOKEN].filter(Boolean);
  const redact = (text) => secrets.reduce((s, v) => s.split(v).join('***'), String(text));

  fs.mkdirSync(dir, { recursive: true });
  const finish = (code, result, detail) => {
    const line = redact(`${now.toISOString()} ${result} ${detail}`);
    log(line);
    if (send) fs.appendFileSync(path.join(dir, 'run.log'), `${line}\n`);
    return { code, result };
  };

  const missing = ['JIRA_BASE_URL', 'JIRA_EMAIL', 'JIRA_API_TOKEN'].filter((k) => !env[k]);
  if (send && !hook) missing.push('BUG_COUNT_CHAT_WEBHOOK_URL');
  if (missing.length) return finish(1, 'FAILED', `missing in .env: ${missing.join(', ')}`);

  const d = parts(now);
  const today = `${d.year}-${d.month}-${d.day}`;
  if (scheduled && ['Sat', 'Sun'].includes(d.weekday)) return finish(0, 'SKIPPED', 'weekend');

  // One record per destination, so a test group never affects the real group.
  const target = hook
    ? crypto.createHash('sha256').update(hook).digest('hex').slice(0, 12)
    : 'none';
  const stateFile = path.join(dir, 'state.json');
  const state = readJson(stateFile);
  const last = state[target];
  if (scheduled && last?.date === today) return finish(0, 'SKIPPED', 'already posted today');

  const jiraEnv = { ...env, JIRA_BASE_URL: env.JIRA_BASE_URL.replace(/\/+$/, '') };
  let issues;
  try {
    const read = () => fetchBugs({ env: jiraEnv, project, fetchImpl });
    issues = scheduled ? await withRetry(read, retryDelayMs) : await read();
  } catch (err) {
    return finish(2, 'FAILED', `nothing sent, Jira read failed: ${err.message}`);
  }

  const card = buildCard({
    issues,
    now,
    previousKeys: last?.keys,
    baseUrl: jiraEnv.JIRA_BASE_URL,
    project,
  });
  log(cardText(card));
  if (!send) return finish(0, 'PREVIEW', 'nothing sent');

  try {
    const res = await fetchImpl(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=UTF-8' },
      body: JSON.stringify(card),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return finish(3, 'FAILED', `Chat HTTP ${res.status}`);
    state[target] = { date: today, keys: issues.map((i) => i.key) };
    fs.writeFileSync(stateFile, `${JSON.stringify(state, null, 2)}\n`);
    return finish(0, 'DELIVERED', `HTTP ${res.status}, ${issues.length} open bugs`);
  } catch (err) {
    return finish(3, 'FAILED', `Chat send failed: ${err.message}`);
  }
}

function loadEnv(file = path.join(ROOT, '.env')) {
  const env = {};
  if (fs.existsSync(file)) {
    for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z_0-9]+)\s*=\s*(.*?)\s*$/);
      if (m) env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
    }
  }
  return { ...env, ...process.env };
}

module.exports = { buildCard, cardText, run, loadEnv };

if (require.main === module) {
  run({ argv: process.argv.slice(2), env: loadEnv() })
    .then(({ code }) => {
      process.exitCode = code;
    })
    .catch((err) => {
      console.error(`FAILED ${err.code || err.name}`);
      process.exitCode = 1;
    });
}
