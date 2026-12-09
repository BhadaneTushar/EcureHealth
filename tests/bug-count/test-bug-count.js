#!/usr/bin/env node
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const assert = require('assert');
const { buildCard, cardText, run } = require('../../automation/scripts/bug-count/bug-count');

const bug = (key, assignee, priority, status = 'Backlog') => ({
  key,
  fields: {
    assignee: assignee && { displayName: assignee },
    priority: { name: priority },
    status: { name: status },
  },
});
const ISSUES = [
  bug('ECURA-1', 'Asha Rao', 'High', 'Reopen'),
  bug('ECURA-2', 'Asha Rao', 'Medium'),
  bug('ECURA-3', null, 'Highest'),
];
const HOOK = 'https://chat.example/v1/spaces/X/messages?key=SECRETKEY&token=SECRETTOKEN';
const HOOK2 = 'https://chat.example/v1/spaces/Y/messages?token=OTHERTOKEN';
const ENV = {
  JIRA_BASE_URL: 'https://jira.example/',
  JIRA_EMAIL: 'qa@example.test',
  JIRA_API_TOKEN: 'JIRATOKEN',
  BUG_COUNT_CHAT_WEBHOOK_URL: HOOK,
};
const TUE = new Date('2026-12-08T05:30:00Z'); // 11:00 IST
const SAT = new Date('2026-12-12T05:30:00Z');

function fakeFetch({ pages = [{ issues: ISSUES, isLast: true }], jira = 200, chat = 200 } = {}) {
  const calls = { jira: 0, chat: [] };
  const fn = async (url, opts = {}) => {
    if (opts.method === 'POST') {
      const body = JSON.parse(opts.body);
      calls.chat.push({ url, body, text: cardText(body) });
      if (chat === 'throw') throw new Error(`connect failed ${url}`);
      return { ok: chat === 200, status: chat };
    }
    const page = pages[Math.min(calls.jira++, pages.length - 1)];
    return { ok: jira === 200, status: jira, json: async () => page };
  };
  fn.calls = calls;
  return fn;
}
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'bugcount-'));
const go = async (o = {}) => {
  const logs = [];
  const fetchImpl = o.fetchImpl || fakeFetch();
  const r = await run({
    argv: o.argv || [],
    env: o.env || ENV,
    now: o.now || TUE,
    fetchImpl,
    dir: o.dir || tmp(),
    log: (m) => logs.push(m),
    retryDelayMs: 0,
  });
  return { ...r, out: logs.join('\n'), calls: fetchImpl.calls };
};
const files = (dir) =>
  fs
    .readdirSync(dir)
    .map((f) => fs.readFileSync(path.join(dir, f), 'utf8'))
    .join('\n');

const tests = {
  'should build a card with totals, people, status and buttons when bugs are open': () => {
    const card = buildCard({ issues: ISSUES, now: TUE, baseUrl: 'https://jira.example' });
    const { header, sections } = card.cardsV2[0].card;
    assert.strictEqual(header.title, 'ECURA Bug Count');
    assert.strictEqual(header.subtitle, '3 open · 1 reopen · Tue, 08 Dec 2026 · 11:00 IST');
    const m = cardText(card);
    assert.match(m, /Asha Rao · 2\n🟠 High 1 {3}🟡 Medium 1/);
    assert.match(m, /Unassigned · 1\n🔴 Highest 1/);
    assert.match(m, /Backlog 2 · Reopen 1/);
    assert.doesNotMatch(m, /Since last message|Low| 0\b {3}/);
    assert.strictEqual(sections.length, 3); // two people + footer, divided by Chat
    const buttons = sections.at(-1).widgets.at(-1).buttonList.buttons;
    assert.deepStrictEqual(
      buttons.map((x) => x.text),
      ['View open bugs', 'View High priority']
    );
    const [open, high] = buttons.map((x) => decodeURIComponent(x.onClick.openLink.url));
    assert.match(
      open,
      /^https:\/\/jira\.example\/issues\/\?jql=project = "ECURA" AND issuetype = Bug/
    );
    assert.match(high, /priority in \(Highest, High\)/);
  },
  'should leave out the High button when no high bugs are open': () => {
    const m = cardText(
      buildCard({ issues: [bug('ECURA-2', 'Asha Rao', 'Medium')], now: TUE, baseUrl: 'x' })
    );
    assert.doesNotMatch(m, /View High priority/);
  },
  'should escape markup when a name contains it': () => {
    const card = buildCard({
      issues: [bug('ECURA-2', 'A <b> & Co', 'Low')],
      now: TUE,
      baseUrl: 'x',
    });
    assert.match(JSON.stringify(card), /A &lt;b&gt; &amp; Co/);
  },
  'should say 0 open bugs when there are none': () => {
    const m = cardText(
      buildCard({ issues: [], now: TUE, baseUrl: 'x', previousKeys: ['ECURA-9'] })
    );
    assert.match(m, /0 open bugs/);
    assert.match(m, /\+0 new, 1 closed/);
  },
  'should not post when --send is absent': async () => {
    const r = await go();
    assert.deepStrictEqual([r.code, r.result, r.calls.chat.length], [0, 'PREVIEW', 0]);
    assert.match(r.out, /ECURA Bug Count/);
  },
  'should post once and report changes when sending again later': async () => {
    const dir = tmp();
    const a = await go({ argv: ['--send'], dir });
    assert.deepStrictEqual([a.code, a.result, a.calls.chat.length], [0, 'DELIVERED', 1]);
    const next = fakeFetch({
      pages: [{ issues: [ISSUES[0], bug('ECURA-4', 'Asha Rao', 'Low')], isLast: true }],
    });
    const b = await go({ argv: ['--send'], dir, fetchImpl: next });
    assert.match(b.calls.chat[0].text, /Since last message: \+1 new, 2 closed/);
  },
  'should skip the timed run when already posted today': async () => {
    const dir = tmp();
    await go({ argv: ['--send'], dir });
    const r = await go({ argv: ['--send', '--scheduled'], dir });
    assert.deepStrictEqual([r.code, r.result, r.calls.chat.length], [0, 'SKIPPED', 0]);
  },
  'should skip the timed run when it is a weekend': async () => {
    const r = await go({ argv: ['--send', '--scheduled'], now: SAT });
    assert.deepStrictEqual([r.result, r.calls.chat.length], ['SKIPPED', 0]);
  },
  'should keep each group separate when the webhook changes': async () => {
    const dir = tmp();
    await go({ argv: ['--send'], dir });
    const r = await go({
      argv: ['--send', '--scheduled'],
      dir,
      env: { ...ENV, BUG_COUNT_CHAT_WEBHOOK_URL: HOOK2 },
    });
    assert.strictEqual(r.result, 'DELIVERED');
    assert.doesNotMatch(r.calls.chat[0].text, /Since last message/);
  },
  'should read every page when Jira paginates': async () => {
    const f = fakeFetch({
      pages: [
        { issues: [ISSUES[0]], isLast: false, nextPageToken: 'p2' },
        { issues: [ISSUES[1]], isLast: true },
      ],
    });
    const r = await go({ fetchImpl: f });
    assert.match(r.out, /2 open ·/);
  },
  'should send nothing when Jira results are incomplete or fail': async () => {
    for (const f of [
      fakeFetch({ pages: [{ issues: [ISSUES[0]], isLast: false }] }),
      fakeFetch({ jira: 401 }),
    ]) {
      const r = await go({ argv: ['--send'], fetchImpl: f });
      assert.deepStrictEqual([r.code, r.calls.chat.length], [2, 0]);
    }
  },
  'should not record a post when Chat rejects it': async () => {
    const dir = tmp();
    const a = await go({ argv: ['--send'], dir, fetchImpl: fakeFetch({ chat: 500 }) });
    assert.deepStrictEqual([a.code, a.result], [3, 'FAILED']);
    const b = await go({ argv: ['--send', '--scheduled'], dir });
    assert.strictEqual(b.result, 'DELIVERED');
  },
  'should hide secrets when the send throws': async () => {
    const dir = tmp();
    const r = await go({ argv: ['--send'], dir, fetchImpl: fakeFetch({ chat: 'throw' }) });
    assert.doesNotMatch(r.out + files(dir), /SECRET|JIRATOKEN/);
  },
  'should stop when the webhook is missing and sending was asked': async () => {
    const r = await go({
      argv: ['--send'],
      env: { ...ENV, BUG_COUNT_CHAT_WEBHOOK_URL: '', BUG_COUNT_CHAT_WEBHOOK_URL_GROUP: HOOK },
    });
    assert.deepStrictEqual([r.code, r.calls.chat.length], [1, 0]);
  },
};

(async () => {
  let pass = 0;
  let fail = 0;
  for (const [name, fn] of Object.entries(tests)) {
    try {
      await fn();
      pass++;
    } catch (e) {
      fail++;
      console.log(`FAIL ${name}: ${e.message.split('\n')[0]}`);
    }
  }
  console.log(`${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
