#!/usr/bin/env node
'use strict';
/**
 * retest.js — Gatekeeper's (retest-agent) run-state CLI for the run-retest-sweep workflow.
 * It validates, records, plans and reports. It NEVER writes to Jira: Jira comments, attachments,
 * transitions and new issues are executed by the agent through the Jira MCP (or the curl
 * fallback), both gated by .claude/hooks/agent-guard.js — this CLI only tells it which approved
 * ops are ready and records the verified result of each one.
 *
 *   node automation/scripts/retest/retest.js config                       Phase 1: validate config (secrets redacted)
 *   node automation/scripts/retest/retest.js init --tickets t.json [--pass-transition X --fail-transition Y]
 *   node automation/scripts/retest/retest.js record   --run ID --file ticket.json   Phase 3/4: deployment + outcome
 *   node automation/scripts/retest/retest.js snapshot --run ID --ticket K --status S --transitions "A,B"
 *   node automation/scripts/retest/retest.js halt     --run ID --reason login_failure --detail "..."
 *   node automation/scripts/retest/retest.js preview  --run ID                      Phase 5.1: exact change preview
 *   node automation/scripts/retest/retest.js approve  --run ID (--all | --ops a,b | --reject)   after the user says so
 *   node automation/scripts/retest/retest.js precheck --run ID --ticket K --status S
 *   node automation/scripts/retest/retest.js next-ops --run ID
 *   node automation/scripts/retest/retest.js mark-op  --run ID --op OP --status SUCCESS|FAILED|SKIPPED|"NOT VERIFIED" [--verified "..."]
 *   node automation/scripts/retest/retest.js report   --run ID                      Phase 6: md + xlsx, reconciled
 *   node automation/scripts/retest/retest.js notify   --run ID --kind summary|message [--message "..."]
 *   node automation/scripts/retest/retest.js status   --run ID
 *
 * Common: --out <dir> (default outputs/retest-agent) · --config <file> · --env <automation/.env>
 * Exit codes: 0 ok · 1 usage/IO error · 2 validation refused · 3 nothing to do (no tickets).
 */
const fs = require('fs');
const path = require('path');
const { validateConfig, loadConfigFile, envHasCredentials, secretValues } = require('./lib/config');
const { validateRecord, reconcile, sweepStatus } = require('./lib/model');
const plan = require('./lib/plan');
const { writeReports } = require('./lib/report');
const notify = require('./lib/notify');

const REPO = path.resolve(__dirname, '../../..');

function args(argv) {
  const a = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const m = argv[i].match(/^--([\w-]+)$/);
    if (!m) a._.push(argv[i]);
    else if (i + 1 < argv.length && !argv[i + 1].startsWith('--')) a[m[1]] = argv[++i];
    else a[m[1]] = true;
  }
  return a;
}

function die(code, msg, extra) {
  console.log(JSON.stringify({ ok: false, error: msg, ...extra }, null, 2));
  process.exit(code);
}

function ok(obj) {
  console.log(JSON.stringify({ ok: true, ...obj }, null, 2));
}

function paths(a) {
  const out = path.resolve(a.out || path.join(REPO, 'outputs', 'retest-agent'));
  const config = path.resolve(a.config || path.join(REPO, 'automation', 'config', 'qa-retest-config.json'));
  const env = path.resolve(a.env || path.join(REPO, 'automation', '.env'));
  return { out, config, env };
}

function readEnv(file) {
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
}

function loadValidated(p) {
  const raw = loadConfigFile(p.config);
  return { raw, v: validateConfig(raw, { envCredentials: envHasCredentials(readEnv(p.env)) }) };
}

function runDir(p, id) {
  if (!/^[\w-]+$/.test(id || '')) die(1, '--run <id> is required');
  return path.join(p.out, 'runs', id);
}

function writeJson(file, obj) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2));
  fs.renameSync(tmp, file);
}

function load(p, id) {
  const dir = runDir(p, id);
  const sf = path.join(dir, 'state.json');
  if (!fs.existsSync(sf)) die(1, `No run state for ${id} at ${sf}`);
  const state = JSON.parse(fs.readFileSync(sf, 'utf8'));
  const pf = path.join(dir, 'plan.json');
  const pl = fs.existsSync(pf) ? JSON.parse(fs.readFileSync(pf, 'utf8')) : null;
  return { dir, state, plan: pl, save: () => writeJson(sf, state) };
}

function needPlan(pl) {
  if (!pl) die(2, 'No Jira change plan — run `preview` first');
  return pl;
}

async function main() {
  const a = args(process.argv.slice(2));
  const cmd = a._[0];
  const p = paths(a);
  const now = typeof a.now === 'string' ? a.now : new Date().toISOString();

  switch (cmd) {
    case 'config': {
      let res;
      try {
        res = loadValidated(p).v;
      } catch (e) {
        die(2, e.message, { prerequisite: 'qa-retest-config.json', fix: 'Create/fill automation/config/qa-retest-config.json (protected file — the user edits it)' });
      }
      const { values, ...shown } = res;
      console.log(JSON.stringify(shown, null, 2));
      process.exit(res.ok ? 0 : 2);
      break;
    }
    case 'init': {
      const { v } = loadValidated(p);
      if (!v.ok) die(2, 'Config is invalid — fix it before starting (Phase 1)', { errors: v.errors });
      if (!a.tickets || !fs.existsSync(a.tickets)) die(1, '--tickets <file> is required');
      const t = JSON.parse(fs.readFileSync(a.tickets, 'utf8'));
      const selected = t.selected || [];
      if (!selected.length) die(3, 'No tickets selected — the sweep stops cleanly; nothing was retested and no report was generated');
      const runId = a.run || now.replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
      const dir = runDir(p, runId);
      if (fs.existsSync(path.join(dir, 'state.json'))) die(2, `Run ${runId} already exists — resume it with --run ${runId}`);
      const tickets = {};
      for (const s of selected) tickets[s.key] = { ...s, excluded: false };
      for (const s of t.excluded || []) tickets[s.key] = { ...s, excluded: true, excludedReason: s.reason || 'excluded by user' };
      const state = {
        runId,
        createdAt: now,
        config: { qaUrl: v.values.qaUrl, projectKey: v.values.projectKey, repos: v.values.repos },
        configSummary: v.summary,
        statusMap: {
          passTransition: (typeof a['pass-transition'] === 'string' && a['pass-transition']) || v.values.passTransition || null,
          failTransition: (typeof a['fail-transition'] === 'string' && a['fail-transition']) || v.values.failTransition || null,
        },
        tickets,
        halt: null,
      };
      writeJson(path.join(dir, 'state.json'), state);
      ok({ runId, selected: selected.length, excluded: (t.excluded || []).length, statusMap: state.statusMap, stateFile: path.join(dir, 'state.json') });
      break;
    }
    case 'record': {
      const s = load(p, a.run);
      if (!a.file || !fs.existsSync(a.file)) die(1, '--file <ticket.json> is required');
      const rec = JSON.parse(fs.readFileSync(a.file, 'utf8'));
      const cur = s.state.tickets[rec.key];
      if (!cur) die(2, `${rec.key} is not in this run's ticket selection`);
      if (cur.excluded) die(2, `${rec.key} was excluded by the user`);
      const merged = { ...cur, ...rec, excluded: false };
      const { errors, record } = validateRecord(merged, { halted: !!s.state.halt, haltReason: s.state.halt && s.state.halt.reason });
      if (errors.length) die(2, `Record for ${rec.key} refused`, { errors });
      s.state.tickets[rec.key] = record;
      s.save();
      ok({ key: rec.key, deployment: record.deployment.state || null, outcome: record.retest.outcome, evidenceVerified: record.evidenceVerified.length, evidenceMissing: record.evidenceMissing });
      break;
    }
    case 'snapshot': {
      const s = load(p, a.run);
      const t = s.state.tickets[a.ticket];
      if (!t) die(2, `${a.ticket} is not in this run`);
      if (typeof a.status !== 'string') die(1, '--status is required');
      t.jiraSnapshot = {
        status: a.status,
        availableTransitions: typeof a.transitions === 'string' ? a.transitions.split(',').map((x) => x.trim()).filter(Boolean) : [],
        at: now,
      };
      s.save();
      ok({ key: a.ticket, snapshot: t.jiraSnapshot });
      break;
    }
    case 'halt': {
      const s = load(p, a.run);
      s.state.halt = { reason: typeof a.reason === 'string' ? a.reason : 'global blocker', detail: typeof a.detail === 'string' ? a.detail : '', at: now };
      for (const t of Object.values(s.state.tickets)) {
        if (t.excluded) continue;
        t.retest = t.retest || {};
        if (!t.retest.outcome) t.retest.outcome = 'NOT TESTED';
      }
      s.save();
      ok({ halted: s.state.halt, note: 'Untested tickets stay NOT TESTED; no Jira transition will be proposed for them. Generate the partial report next.' });
      break;
    }
    case 'preview': {
      const s = load(p, a.run);
      const pl = plan.buildPlan(s.state, { now });
      writeJson(path.join(s.dir, 'plan.json'), pl);
      const md = plan.renderPreview(pl);
      const pf = path.join(s.dir, 'jira-preview.md');
      fs.writeFileSync(pf, md);
      const stale = Object.keys(s.state.approvals || {}).filter((id) => {
        const op = pl.ops.find((o) => o.id === id);
        return op && s.state.approvals[id].hash !== op.hash && !((s.state.ledger || {})[id] || {}).status;
      });
      ok({ preview: pf, ops: pl.ops.map((o) => ({ id: o.id, hash: o.hash, explicit: o.requiresExplicitApproval })), tickets: pl.tickets, staleApprovals: stale });
      break;
    }
    case 'approve': {
      const s = load(p, a.run);
      const pl = needPlan(s.plan);
      const sel = a.reject ? 'reject' : a.all ? 'all' : typeof a.ops === 'string' ? a.ops.split(',').map((x) => x.trim()).filter(Boolean) : null;
      if (!sel) die(1, 'Pass --all, --ops <id,...|KEY,...> or --reject — exactly what the user approved');
      const r = plan.approve(s.state, pl, sel, now);
      s.save();
      ok(r);
      break;
    }
    case 'precheck': {
      const s = load(p, a.run);
      const pl = needPlan(s.plan);
      if (typeof a.status !== 'string') die(1, '--status <current Jira status> is required');
      const r = plan.precheck(s.state, pl, a.ticket, a.status, now);
      s.save();
      ok(r);
      break;
    }
    case 'next-ops': {
      const s = load(p, a.run);
      ok(plan.nextOps(s.state, needPlan(s.plan)));
      break;
    }
    case 'mark-op': {
      const s = load(p, a.run);
      const pl = needPlan(s.plan);
      let r;
      try {
        r = plan.markOp(s.state, pl, a.op, a.status, typeof a.verified === 'string' ? a.verified : '', now);
      } catch (e) {
        die(2, e.message);
      }
      s.save();
      ok(r);
      break;
    }
    case 'report': {
      const s = load(p, a.run);
      const r = writeReports(s.state, s.plan, p.out, { now, automationDir: path.join(REPO, 'automation') });
      s.state.reports = { markdown: r.markdown, xlsx: r.xlsx, at: now };
      s.save();
      ok({ status: r.status, totals: r.totals, markdown: path.relative(REPO, r.markdown), xlsx: r.xlsx.generated ? path.relative(REPO, r.xlsx.path) : null, xlsxNote: r.xlsx.generated ? r.xlsx.via : r.xlsx.reason, followUp: r.actions });
      break;
    }
    case 'notify': {
      const s = load(p, a.run);
      let raw = {};
      try {
        raw = loadConfigFile(p.config);
      } catch {
        /* notification is optional */
      }
      const envUrl = (readEnv(p.env).match(/^\s*GOOGLE_CHAT_WEBHOOK_URL\s*=\s*["']?([^"'\r\n]+)/m) || [])[1];
      const v = validateConfig(raw, {});
      const url = v.values.notificationsEnabled ? raw.GOOGLE_CHAT_WEBHOOK_URL : envUrl && /^https:\/\//.test(envUrl) ? envUrl : null;
      let text;
      if (a.kind === 'message') {
        if (typeof a.message !== 'string') die(1, '--message is required for --kind message');
        text = a.message;
      } else {
        const totals = reconcile(s.state);
        const rp = s.state.reports && s.state.reports.markdown ? path.relative(REPO, s.state.reports.markdown) : 'not generated';
        text = notify.summaryText(s.state, totals, sweepStatus(s.state, totals), rp, s.plan);
      }
      const r = await notify.send(url, text, { secrets: secretValues(raw) });
      s.state.notifications = s.state.notifications || [];
      s.state.notifications.push({ kind: a.kind || 'summary', result: r.result, detail: r.detail, at: now });
      s.save();
      ok({ notification: r.result, detail: r.detail, note: 'Notification result is recorded separately and does not change the sweep outcome' });
      break;
    }
    case 'status': {
      const s = load(p, a.run);
      const totals = reconcile(s.state);
      ok({ runId: s.state.runId, sweepStatus: sweepStatus(s.state, totals), totals, halt: s.state.halt, jira: s.plan ? plan.nextOps(s.state, s.plan) : 'no plan yet' });
      break;
    }
    default:
      die(1, `Unknown command "${cmd || ''}" — see the header of retest.js for usage`);
  }
}

main().catch((e) => die(1, e.message));
